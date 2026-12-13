#include "studio.h"
#include "scenes.h"
#include "png.h"
#include <atomic>
#include <chrono>
#include <iostream>
#include <string>
#include <thread>

struct Pixel {
    V rgb;
    float alpha;
};
float film(float x) {
    // Filmic shoulder and sRGB transfer.
    x=sat((x*(2.51f*x+.03f))/(x*(2.43f*x+.59f)+.14f));
    return x<=.0031308f ? 12.92f*x : 1.055f*powf(x,1/2.4f)-.055f;
}

void render(Studio& studio,int width,int grid,const char* file) {
    auto start=std::chrono::steady_clock::now();
    int height=width*4/5;
    std::vector<Pixel> pixels(width*height);
    studio.scene.build(0,studio.scene.parts.size());
    Frame camera=ry(studio.yaw)*rx(-studio.pitch);
    V eye=studio.target+camera.z*studio.distance;
    std::atomic<int> next{0};
    auto worker=[&] {
        while(true) {
            int y=next++;
            if(y>=height) return;
            for(int x=0;x<width;++x) {
                int id=y*width+x;
                RNG rnd{(uint32_t(id)+1)*2654435761u};
                V color{};
                int hits=0;
                for(int j=0;j<grid;++j) for(int i=0;i<grid;++i) {
                    float u=(x+(i+rnd())/grid-width*.5f)/width;
                    float v=(height*.5f-y-(j+rnd())/grid)/width;
                    V aim=studio.target+(camera.x*u+camera.y*v)*studio.span;
                    bool covered=false;
                    color=color+studio.path({eye,unit(aim-eye)},rnd,covered);
                    hits+=covered;
                }
                // A soft studio shadow on an otherwise transparent matte. Keep
                // coverage premultiplied until the final PNG conversion.
                float d=sq((float(x)/width-.51f)/studio.shadowWidth)
                       +sq((float(y)/height-studio.shadowY)/studio.shadowHeight);
                float fade=sat(std::min({x,width-1-x,height-1-y})/(.04f*width));
                float shadow=.42f*std::max(0.f,expf(-d)-.004f)*fade*fade*(3-2*fade);
                float coverage=float(hits)/(grid*grid);
                V c=color*(studio.exposure/std::max(1,hits));
                pixels[id]={V{film(c.x),film(c.y),film(c.z)}*coverage,coverage+(1-coverage)*shadow};
            }
        }
    };
    unsigned cores=std::max(1u,std::thread::hardware_concurrency());
    std::cerr<<studio.scene.parts.size()<<" solids, "<<cores<<" threads, "<<width<<"x"<<height<<", "<<grid*grid<<" spp\n";
    std::vector<std::thread> pool;
    for(unsigned i=0;i<cores;++i) pool.emplace_back(worker);
    for(auto& thread:pool) thread.join();

    png::Bytes out;
    out.reserve(4*pixels.size());
    for(int y=0;y<height;++y) for(int x=0;x<width;++x) {
        Pixel p=pixels[y*width+x];
        V sum=p.rgb;
        float total=1;
        if(p.alpha==1) {
            for(int j=std::max(y-2,0);j<=std::min(y+2,height-1);++j)
                for(int i=std::max(x-2,0);i<=std::min(x+2,width-1);++i) {
                    Pixel q=pixels[j*width+i];
                    if(q.alpha<1) continue;
                    V delta=p.rgb-q.rgb;
                    float w=expf(-.36f*(sq(x-i)+sq(y-j))-dot(delta,delta)*29);
                    sum=sum+q.rgb*w;
                    total+=w;
                }
        }
        V c=sum/(total*std::max(.0001f,p.alpha));
        for(float k:{c.x,c.y,c.z,p.alpha}) out.push_back(uint8_t(255*sat(k)+.5f));
    }
    png::write(file,width,height,out);
    std::cerr<<file<<" in "<<std::chrono::duration<double>(std::chrono::steady_clock::now()-start).count()<<" s\n";
}

int main(int argc,char** argv) try {
    if(argc<3 || argc>10) throw std::invalid_argument(
        "render dc|homelab|calculator|dc-row|dc-services|homelab-patch|homelab-tower out.png [width [sampleGrid [explode [yawDegrees [pitchDegrees [exposure [roughness]]]]]]]");
    Studio studio;
    Hardware parts{studio,argc>5 ? std::stof(argv[5]) : 1.f};
    std::string scene=argv[1];
    if(scene=="dc") parts.dc();
    else if(scene=="homelab") parts.homelab();
    else if(scene=="calculator") parts.calculator();
    else if(scene=="dc-row") parts.row();
    else if(scene=="dc-services") parts.services();
    else if(scene=="homelab-patch") parts.patch();
    else if(scene=="homelab-tower") parts.tower();
    else throw std::invalid_argument("Unknown scene");
    if(argc>6) studio.yaw=std::stof(argv[6])*pi/180;
    if(argc>7) studio.pitch=std::stof(argv[7])*pi/180;
    if(argc>8) studio.exposure=std::stof(argv[8]);
    if(argc>9) studio.roughness=std::stof(argv[9]);
    int width=argc>3 ? std::stoi(argv[3]) : 1500;
    int grid=argc>4 ? std::stoi(argv[4]) : 7;
    if(width<10 || width>8192 || grid<1 || grid>128) throw std::invalid_argument("Invalid width or sample grid");
    render(studio,width,grid,argv[2]);
} catch(const std::exception& e) {
    std::cerr<<e.what()<<"\n";
    return 1;
}
