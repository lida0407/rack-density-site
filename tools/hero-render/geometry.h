#pragma once
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <vector>

constexpr float pi = 3.14159265f, eps = .00008f;
float sq(float a) { return a*a; }
float sat(float a) { return std::clamp(a,0.f,1.f); }

struct V {
    float x=0,y=0,z=0;
    float operator[](int i) const { return i==0 ? x : i==1 ? y : z; }
    V operator+(V b) const { return {x+b.x,y+b.y,z+b.z}; }
    V operator-(V b) const { return {x-b.x,y-b.y,z-b.z}; }
    V operator-() const { return {-x,-y,-z}; }
    V operator*(V b) const { return {x*b.x,y*b.y,z*b.z}; }
    V operator*(float s) const { return {x*s,y*s,z*s}; }
    V operator/(float s) const { return *this*(1/s); }
};
constexpr V X{1,0,0}, Y{0,1,0}, Z{0,0,1}, one{1,1,1};
float dot(V a,V b) { return a.x*b.x+a.y*b.y+a.z*b.z; }
V cross(V a,V b) { return {a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x}; }
V unit(V a) { return a/std::sqrt(dot(a,a)); }
V low(V a,V b) { return {std::min(a.x,b.x),std::min(a.y,b.y),std::min(a.z,b.z)}; }
V high(V a,V b) { return {std::max(a.x,b.x),std::max(a.y,b.y),std::max(a.z,b.z)}; }
V mag(V a) { return {fabsf(a.x),fabsf(a.y),fabsf(a.z)}; }
V mix(V a,V b,float t) { return a+(b-a)*t; }

struct Frame {
    V x=X,y=Y,z=Z;
    V world(V p) const { return x*p.x+y*p.y+z*p.z; }
    V local(V p) const { return {dot(p,x),dot(p,y),dot(p,z)}; }
    Frame operator*(Frame f) const { return {world(f.x),world(f.y),world(f.z)}; }
};
Frame rx(float t) { return {X,{0,cosf(t),sinf(t)},{0,-sinf(t),cosf(t)}}; }
Frame ry(float t) { return {{cosf(t),0,-sinf(t)},Y,{sinf(t),0,cosf(t)}}; }
Frame rz(float t) { return {{cosf(t),sinf(t),0},{-sinf(t),cosf(t),0},Z}; }
Frame basis(V n) {
    V t=unit(cross(fabsf(n.y)>.9f ? X : Y,n));
    return {t,cross(n,t),n};
}
struct RNG {
    uint32_t s;
    float operator()() {
        s ^= s<<13; s ^= s>>17; s ^= s<<5;
        return float(s>>8)*0x1p-24f;
    }
};

enum Finish { plain, brushed, grain, mask, vent, pipe };
struct Material {
    V color;
    float metal=0, rough=.42f;
    Finish finish=plain;
    V emission{};
};

struct Ray {
    V o,d,inv;
    Ray(V p,V v):o(p),d(v),inv{1/v.x,1/v.y,1/v.z} {}
};
struct Bounds {
    V lo=one*1e8f, hi=-lo;
    void include(Bounds b) { lo=low(lo,b.lo); hi=high(hi,b.hi); }
    bool hit(const Ray& r,float limit) const {
        V a=(lo-r.o)*r.inv,b=(hi-r.o)*r.inv,l=low(a,b),h=high(a,b);
        return std::max(std::max(l.x,l.y),std::max(l.z,eps))
            <= std::min(std::min(h.x,h.y),std::min(h.z,limit));
    }
};
enum Shape { boxShape, cylinder, ball };
struct Part {
    V center,half;
    Frame f;
    Material mat;
    float bevel;
    Shape shape;
    Bounds bounds() const {
        V d=mag(f.x)*half.x+mag(f.y)*half.y+mag(f.z)*half.z;
        return {center-d,center+d};
    }
    float intersect(const Ray& ray) const {
        V p=f.local(ray.o-center), v=f.local(ray.d);
        float near,far;
        if(shape==boxShape) {
            V inv={1/v.x,1/v.y,1/v.z}, a=(-half-p)*inv,b=(half-p)*inv;
            V l=low(a,b),h=high(a,b);
            near=std::max(l.x,std::max(l.y,l.z));
            far=std::min(h.x,std::min(h.y,h.z));
        } else {
            float a=1,b=dot(v,p),c=dot(p,p)-sq(half.x);
            if(shape==cylinder) { a=v.x*v.x+v.y*v.y; b=v.x*p.x+v.y*p.y; c=sq(p.x)+sq(p.y)-sq(half.x); }
            float disc=b*b-a*c;
            if(disc<0) return -1;
            float s=sqrtf(disc);
            near=(-b-s)/a; far=(-b+s)/a;
            if(shape==cylinder) {
                float t=(-half.z-p.z)/v.z,u=(half.z-p.z)/v.z;
                near=std::max(near,std::min(t,u)); far=std::min(far,std::max(t,u));
            }
        }
        if(near>far) return -1;
        return near>eps ? near : far;
    }
    // Rounded shading normals on the machined edges, with a sharp silhouette.
    V normal(V p) const {
        V q=f.local(p-center);
        if(shape==ball) return unit(p-center);
        if(shape==cylinder) {
            float r=sqrtf(sq(q.x)+sq(q.y));
            float w=std::max(0.f,r-half.x+bevel)/std::max(eps,r);
            return unit(f.world({q.x*w,q.y*w,q.z-std::clamp(q.z,bevel-half.z,half.z-bevel)}));
        }
        V h=half-one*bevel;
        return unit(f.world(q-high(-h,low(h,q))));
    }
};

struct BVH {
    struct Node { Bounds bounds; int first,count,split,axis; };
    std::vector<Part> parts;
    std::vector<Node> nodes;
    int build(int first,int end) {
        Node node{{},first,end-first,0,0};
        Bounds centers;
        for(int i=first;i<end;++i) {
            node.bounds.include(parts[i].bounds());
            centers.include({parts[i].center,parts[i].center});
        }
        int id=nodes.size();
        nodes.push_back(node);
        if(end-first>4) {
            V d=centers.hi-centers.lo;
            int k=d.x>d.y ? 0 : 1;
            if(d.z>d[k]) k=2;
            int m=(first+end)/2;
            std::nth_element(parts.begin()+first,parts.begin()+m,parts.begin()+end,
                [k](const Part& a,const Part& b){ return a.center[k]<b.center[k]; });
            build(first,m);
            int right=build(m,end);
            nodes[id].axis=k;
            nodes[id].split=right;
        }
        return id;
    }
    const Part* trace(const Ray& r,float& limit,bool shadow=false) const {
        const Part* hit=nullptr;
        int stack[64]={0}, n=1;
        while(n) {
            int i=stack[--n];
            const Node& b=nodes[i];
            if(!b.bounds.hit(r,limit)) continue;
            if(b.split) {
                bool pos=r.d[b.axis]>0;
                stack[n++]=pos ? b.split : i+1;
                stack[n++]=pos ? i+1 : b.split;
            } else for(int j=b.first;j<b.first+b.count;++j) {
                float t=parts[j].intersect(r);
                if(t>eps && t<limit) {
                    hit=&parts[j];
                    if(shadow) return hit;
                    limit=t;
                }
            }
        }
        return hit;
    }
};
