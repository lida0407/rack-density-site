#pragma once
#include "geometry.h"

struct Softbox {
    V center,u,v,radiance;
};
struct Studio {
    BVH scene;
    V target{0,1.8f,0}, rim{.52f,.8f,1};
    float yaw=.64f,pitch=.48f,span=16,distance=30,exposure=1,roughness=1;
    float shadowY=.87f, shadowWidth=.25f, shadowHeight=.052f;
    std::array<Softbox,3> lights{{
        {{-7,10,6},X*4,Z*3,{9,9.3f,10}},
        {{7,5,-5},Z*3,Y*4,{5,6.6f,9}},
        {{-3,7,-9},X*5,Y*1.6f,{12,13,15}}
    }};

    // A continuous studio dome plus long bright reflection cards.
    V sky(V d) const {
        float strip=sat(1-fabsf(d.y-.21f-d.x*.2f)*10);
        return mix({.125,.135,.16},{.65,.76,.9},sat(.25f+d.y*.8f))
             + one*(strip*1.4f)+rim*(3*sat((-d.z-.68f)*4));
    }
    static float fract(float x) { return x-floorf(x); }
    static float noise(float x,float y) {
        return fract(52.982f*fract(floorf(x)*.06711f+floorf(y)*.005837f));
    }
    Material surface(const Part& part,V p) const {
        Material m=part.mat;
        V q=part.f.local(p-part.center);
        if(m.finish==mask) {
            // Fan out bundles of parallel traces at 45 degrees, with plated vias.
            float a=fabsf(q.x)*14, b=fabsf(q.z)*14;
            float line=fract(a+std::min(5.f,fabsf(b-15)));
            if(line<.19f) m.color={.13,.29,.12};
            if(sq(fract(a*.32f)-.5f)+sq(fract(b*.7f)-.5f)<.007f)
                m={{.86,.46,.12},.91f,.28f};
        } else if(m.finish==brushed) {
            float s=noise(q.x*4,(q.y+q.z)*290);
            m.color=m.color*(.87f+.26f*s);
            m.rough+=.09f*(s-.5f);
        } else if(m.finish==grain) {
            m.color=m.color*(.82f+.36f*noise((q.x+q.y)*224,(q.z-q.y)*197));
        } else if(m.finish==vent) {
            float y=(q.y+q.z)*10,x=q.x*9+floorf(y)*.5f;
            if(sq(fract(x)-.5f)+sq(fract(y)-.5f)<.158f)
                m={{.002,.003,.004},.1f,.88f};
        }
        m.rough=std::clamp(m.rough*roughness,.12f,1.f);
        return m;
    }
    static V fresnel(V f0,float c) { return mix(f0,one,sq(sq(1-c))*(1-c)); }
    static float smith(float cosine,float a2) {
        return 2*cosine/(cosine+sqrtf(a2+(1-a2)*sq(cosine)));
    }
    // One uniformly selected rectangular light per vertex. GGX and Lambert
    // are both evaluated here. The cards themselves are invisible to bounce rays.
    V direct(V p,V n,V view,float nv,V f0,V diffuse,float a2,RNG& rnd) const {
        const auto& l=lights[int(rnd()*lights.size())];
        V delta=l.center+l.u*(2*rnd()-1)+l.v*(2*rnd()-1)-p;
        float len=sqrtf(dot(delta,delta));
        V wi=delta/len;
        float nl=dot(n,wi);
        if(nl<=0 || scene.trace({p,wi},len,true)) return {};
        V h=unit(wi+view);
        float nh=sat(dot(n,h)),vh=sat(dot(view,h));
        float D=a2/(pi*sq(1+(a2-1)*nh*nh));
        V F=fresnel(f0,vh);
        V brdf=diffuse*(one-F)*(nl/pi)+F*(D*smith(nl,a2)*smith(nv,a2)/(.0001f+4*nv));
        return brdf*l.radiance*(12*fabsf(dot(wi,cross(l.u,l.v)))/sq(len));
    }
    V path(Ray ray,RNG& rnd,bool& covered) const {
        V sum{}, weight=one;
        for(int depth=0;depth<4;++depth) {
            float dist=1e5f;
            const Part* hit=scene.trace(ray,dist);
            if(!hit) {
                if(depth) sum=sum+weight*sky(ray.d);
                break;
            }
            covered=true;
            V p=ray.o+ray.d*dist, n=hit->normal(p), view=-ray.d;
            bool inside=dot(view,n)<0;
            if(inside) n=-n;
            Material m=surface(*hit,p);
            sum=sum+weight*m.emission;
            float nv=sat(dot(n,view));
            if(m.finish==pipe) {
                float eta=inside ? 1.49f : 1/1.49f;
                float k=1-eta*eta*(1-nv*nv);
                if(k>0 && rnd()>fresnel(one*.04f,nv).x) {
                    V dir=ray.d*eta+n*(eta*nv-sqrtf(k));
                    ray={p-n*eps,unit(dir+V{rnd()-.5f,rnd()-.5f,rnd()-.5f}*m.rough)};
                    weight=weight*m.color;
                    continue;
                }
            }
            p=p+n*eps;
            V f0=mix(one*.04f,m.color,m.metal), diffuse=m.color*(1-m.metal);
            float a2=sq(sq(m.rough));
            sum=sum+weight*low(one*5,direct(p,n,view,nv,f0,diffuse,a2,rnd));
            if(depth==3) break;
            float ps=.18f+.8f*m.metal;
            float u=rnd(),phi=2*pi*rnd();
            Frame frame=basis(n);
            if(rnd()<ps) {
                float c=sqrtf((1-u)/(1+(a2-1)*u)),s=sqrtf(1-c*c);
                V h=frame.world({cosf(phi)*s,sinf(phi)*s,c});
                float vh=dot(view,h);
                V wi=h*(2*vh)-view;
                float nl=dot(n,wi);
                if(nl<=0 || vh<=0) break;
                weight=weight*fresnel(f0,sat(vh))*(smith(nl,a2)*smith(nv,a2)*vh/(ps*nv*c+.00001f));
                ray={p,wi};
            } else {
                float s=sqrtf(u);
                ray={p,frame.world({cosf(phi)*s,sinf(phi)*s,sqrtf(1-u)})};
                weight=weight*diffuse*(one-fresnel(f0,nv))/(1-ps);
            }
            if(std::max({weight.x,weight.y,weight.z})<.004f) break;
        }
        return low(sum,one*9);
    }
};
