#pragma once
#include <cstdint>
#include <fstream>
#include <stdexcept>
#include <vector>

// PNG color type 6, one IDAT using stored DEFLATE blocks. WebP does the compression.
namespace png {
using Bytes=std::vector<uint8_t>;
void word(Bytes& b,uint32_t x) {
    for(int s=24;s>=0;s-=8) b.push_back(x>>s);
}
void chunk(Bytes& b,const char* tag,const Bytes& data) {
    word(b,data.size());
    size_t start=b.size();
    b.insert(b.end(),tag,tag+4);
    b.insert(b.end(),data.begin(),data.end());
    uint32_t crc=~0u;
    for(size_t i=start;i<b.size();++i) {
        crc^=b[i];
        for(int j=0;j<8;++j) crc=(crc>>1)^((crc&1)?0xedb88320u:0);
    }
    word(b,~crc);
}
void write(const char* path,int w,int h,const Bytes& pixels) {
    Bytes file{137,80,78,71,13,10,26,10},header;
    word(header,w); word(header,h);
    header.insert(header.end(),{8,6,0,0,0});
    chunk(file,"IHDR",header);
    Bytes raw;
    for(int i=0;i<h;++i) {
        raw.push_back(0);
        auto p=pixels.begin()+i*w*4;
        raw.insert(raw.end(),p,p+w*4);
    }
    Bytes z{120,1};
    uint32_t a=1,b=0;
    for(size_t i=0;i<raw.size();) {
        int n=std::min<size_t>(65535,raw.size()-i);
        z.push_back(i+n==raw.size());
        for(int x:{n,~n}) { z.push_back(x); z.push_back(x>>8); }
        for(int j=0;j<n;++j) {
            uint8_t x=raw[i++];
            z.push_back(x);
            a=(a+x)%65521; b=(a+b)%65521;
        }
    }
    word(z,(b<<16)|a);
    chunk(file,"IDAT",z); chunk(file,"IEND",{});
    std::ofstream out(path,std::ios::binary);
    out.write(reinterpret_cast<const char*>(file.data()),file.size());
    out.close();
    if(!out) throw std::runtime_error("PNG write failed");
}
}
