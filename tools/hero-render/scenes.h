#pragma once
#include "studio.h"

namespace stock {
constexpr Material steel{{.55,.61,.68},.88,.32,brushed}, alloy{{.255,.32,.39},.87,.29,brushed},
    powder{{.043,.056,.073},.54,.48,grain}, black{{.012,.016,.023},.12,.34},
    rubber{{.008,.011,.015},0,.72,grain}, fin{{.36,.41,.47},.93,.19},
    copper{{.89,.32,.105},.89,.25,brushed}, gold{{1,.62,.13},.92,.23},
    pcb{{.009,.12,.064},.25,.36,mask}, grid{{.09,.11,.14},.7,.32,vent},
    ceramic{{.77,.8,.82},.18,.34}, emerald{{.008,.44,.16},.58,.26},
    orange{{.98,.17,.014},.3,.28}, amber{{1,.47,.02},.42,.25},
    greenLED{{.02,.92,.35},0,.25,plain,{.025,5,1.3}},
    orangeLED{{1,.14,.01},0,.25,plain,{6,.6,.015}},
    amberLED{{1,.54,.04},0,.25,plain,{6,2,.05}},
    acrylic{{.42,1,.76},0,.13,pipe,{.01,.22,.07}};
}
using namespace stock;

struct Hardware {
    Studio& s;
    float e;
    void box(V p,V size,Material m,float bevel=.018f,Frame f={}) {
        V h=size*.5f;
        s.scene.parts.push_back({p,h,f,m,std::min({bevel,h.x,h.y,h.z}),boxShape});
    }
    void disc(V p,float r,float length,Material m,Frame f={}) {
        s.scene.parts.push_back({p,{r,r,length*.5f},f,m,std::min(.012f,length*.48f),cylinder});
    }
    void bead(V p,float r,Material m) {
        s.scene.parts.push_back({p,one*r,{},m,0,ball});
    }
    void cable(V a,V b,V c,V d,float r,Material m) {
        V last=a;
        for(int i=1;i<=28;++i) {
            float t=i/28.f,u=1-t;
            V p=a*(u*u*u)+b*(3*u*u*t)+c*(3*u*t*t)+d*(t*t*t);
            V v=p-last;
            disc((p+last)*.5f,r,sqrtf(dot(v,v)),m,basis(unit(v)));
            bead(p,r,m);
            last=p;
        }
    }
    void screw(V p,Frame f,float scale=1) {
        disc(p,.095f*scale,.085f*scale,steel,f);
        for(float t:{0.f,pi/2}) box(p+f.z*(.045f*scale),V{.145,.028,.012}*scale,black,.003,f*rz(t));
        disc(p-f.z*(.17f*scale),.047f*scale,.3f*scale,alloy,f);
        for(int i=0;i<5;++i) disc(p-f.z*((.075f+.05f*i)*scale),.061f*scale,.022f*scale,steel,f);
    }
    void fan(V p,float w) {
        auto panel=[&](V d,V size,Material m,Frame f=Frame{}) {
            box(p+d*w,size*w,m,.024f,f);
        };
        panel({0,0,-.22},{1,1,.4},powder);
        disc(p,.47*w,.07*w,black);
        for(int b=0;b<9;++b) {
            Frame spin=rz(2*pi*b/9);
            panel(spin.world({.27,0,.056}),{.33,.115,.045},alloy,spin*rz(.47)*rx(.35));
        }
        disc(p+Z*(.07*w),.166*w,.13*w,rubber);
        disc(p+Z*(.14*w),.11*w,.018*w,powder);
        for(float x:{-.42f,.42f}) for(float y:{-.42f,.42f})
            disc(p+V{x,y,-.015}*w,.04*w,.035*w,steel);
    }
    void port(V p,float w,Material led) {
        box(p,{w,w*.8f,.14},steel);
        box(p+Z*.074f,{w*.81f,w*.56f,.03},rubber,.006);
        for(int i=-3;i<=3;++i)
            box(p+V{i*w*.092f,-w*.16f,.093f},{.018f,w*.15f,.012},gold,.003);
        box(p+V{-.34f*w,.32f*w,.083},{w*.19f,.037,.04},led);
    }
    void sink(V p) {
        box(p,{1.71,.12,2.4},copper,.045);
        box(p+Y*.1f,{1.67,.11,2.32},alloy);
        for(int i=-13;i<=13;++i)
            box(p+V{.06f*i,.51,0},{.033,.76,2.25},fin,.009);
        for(float z:{-.76f,.76f}) {
            box(p+V{0,.903f,z},{1.68,.04,.09},steel);
            for(float x:{-.76f,.76f}) screw(p+V{x,.93f,z},rx(-pi/2),.68);
        }
        for(float x:{-.51f,-.21f,.21f,.51f})
            disc(p+V{x,.16f,1.18},.086,.16,copper);
    }
    void dimm(V p) {
        box(p,{.085,.84,2.12},pcb);
        for(int i=-3;i<=3;++i) {
            box(p+V{.057,.07,.27f*i},{.057,.43,.22},black);
            for(int j=0;j<4;++j)
                box(p+V{.045,-.35f,.27f*i+.06f*j-.09f},{.015,.13,.039},gold,.003);
        }
        box(p+Y*.425f,{.1,.035,2.14},emerald);
    }
    void dc();
    void homelab();
    void calculator();
};

void Hardware::dc() {
    s.target={0,.52f,0}; s.span=17.7; s.pitch=.47; s.yaw=.63; s.distance=30;
    s.rim={.12,.97,.55}; s.shadowY=.881; s.shadowWidth=.262;
    s.lights[1].radiance={2,8,5};
    // Folded base pan and hot-swap drive caddies.
    box({0,-1.47,0},{9,.18,9.3},steel,.055);
    box({0,-1.355,0},{8.9,.07,9.1},powder);
    for(float side:{-1.f,1.f}) {
        box({4.45f*side,-.84,0},{.13,1.22,9.2},alloy);
        box({4.54f*side,-.67,0},{.06,.36,8.85},steel);
        for(int j=0;j<7;++j) screw({4.58f*side,-.67f,1.34f*j-4},ry(side*pi/2),.74);
        box({4.45f*side,-.9,4.69},{.37,1.46,.44},black,.085);
        box({4.45f*side,-.84,4.92},{.21,1.08,.06},emerald);
        box({4.45f*side,-.54,4.96},{.095,.4,.04},greenLED);
    }
    box({0,-.93,4.48},{8.74,1.21,.48},black);
    for(int i=0;i<8;++i) {
        V p{(i-3.5f)*1.045f,-.91f,4.74f+(i==2 ? .74f*e : 0)};
        box(p-Z*.49f,{1,1.04,1.1},alloy);
        box(p+Z*.072f,{.96,.97,.107},grid);
        box(p+V{0,-.295,.145},{.93,.25,.13},black,.041);
        box(p+V{.31,-.295,.216},{.19,.13,.026},emerald);
        box(p+V{-.27,-.29,.217},{.18,.038,.023},greenLED);
    }
    for(int i=-3;i<=3;++i) fan({1.21f*i,-.69f+.77f*e,3.98f},1.15);
    // Logic plane with visible traces, regulators, chip packages and capacitors.
    float y=-1.22f+1.75f*e;
    box({0,y,-.34},{8.56,.105,6.51},pcb);
    for(int i=0;i<18;++i) for(int j=0;j<10;++j) {
        V p{(i-8.5f)*.456f,y+.09f,(j-5)*.608f};
        if((i*3+j)%5==0) {
            disc(p+Y*.09,.115,.24,alloy,rx(pi/2));
            disc(p+Y*.217,.105,.02,steel,rx(pi/2));
        } else {
            box(p,{.29,.075,.29},black);
            for(int k=-2;k<=2;++k) box(p+V{.052f*k,0,.153},{.024,.033,.1},gold,.004);
        }
    }
    for(float side:{-1.f,1.f}) {
        for(int i=0;i<4;++i) {
            V slot{side*(2.62f+.34f*i),y+.23f,.94f};
            box(slot,{.19,.22,2.3},black);
            dimm(slot+Y*(.37f+e*(.095f*i+(i==2?.4f:0.f))));
            for(float end:{-1.f,1.f}) box(slot+Z*(end*1.14f),{.21,.36,.15},ceramic);
        }
        for(int i=0;i<2;++i) {
            // GPU module, die and two banks of onboard memory under the cold plate.
            V p{side*1.13f,y+.19f,1.18f-3.15f*i};
            box(p,{1.78,.11,1.97},black);
            box(p+Y*.09,{1.72,.1,1.88},pcb);
            box(p+Y*.14,{.98,.08,1.28},gold);
            box(p+Y*.17,{.91,.1,1.21},steel);
            for(float edge:{-.68f,.68f}) for(int j=-1;j<=1;++j)
                box(p+V{edge,.176f,.46f*j},{.29,.073,.38},black);
            float lift=i ? .54f : side>0 ? 1.16f : .45f;
            sink(p+Y*(.3f+e*lift));
        }
        V ps{side*(3.28f+1.19f*e),y+.47f,-2.36};
        box(ps,{1.95,1.26,3.78},steel,.054);
        box(ps+Z*1.91f,{1.91,1.24,.17},powder);
        fan(ps+V{-.3,.02,2.04},1.08);
        box(ps+V{.6,.02,2.04},{.62,.68,.26},rubber);
        for(int k=-1;k<=1;++k) box(ps+V{.6f+k*.145f,0,2.18},{.065,.23,.05},gold);
        box(ps+V{.59,.48,2.03},{.43,.072,.077},greenLED);
        for(int i=-6;i<=6;++i) box(ps+V{0,.635f,i*.18f},{1.35,.025,.089},powder);
        for(int i=0;i<2;++i) {
            V a{side*(3.9f+.17f*i),y+.1f,2.37};
            cable(a,a+V{side*2.7f,1.15,0},ps+V{side*2.65f,1.95,1.72},ps+V{side*.9f,.24,1.67},
                  .065f,i?rubber:emerald);
        }
    }
    for(int i=0;i<5;++i) port({i*.61f-1.22f,y+.28f,2.8f},.56,greenLED);
    box({2.27f,y+.14f,2.81},{1.24,.14,.12},greenLED);
    box({2.27f,y+.14f,2.91},{1.29,.19,.1},acrylic);
    // A withdrawn optical transceiver, with a pair of fibre leads.
    V optic{-2.19f-e*2.7f,y+.29f+e*1.26f,3.04f};
    Frame axis=ry(-.38f*e)*rx(.34f*e);
    box(optic,{.54,.34,1.48},steel,.035,axis);
    box(optic+axis.z*.76,{.55,.37,.24},black,.029,axis);
    for(float side:{-1.f,1.f}) {
        V tip=optic+axis.z*.96f+axis.x*(side*.127f);
        disc(tip,.103,.31,emerald,axis);
        cable(tip+axis.z*.12f,tip+axis.z*1.64f,tip+V{1.55,-1.15,1.83},
              {-3.51f+side*.13f,y+.21f,2.76},.043,side>0?emerald:rubber);
    }

    // Tilt the cover to expose the processor bank. Pressed ribs and vent fields.
    Frame lid=rz(-.055f*e)*rx(-.215f*e);
    V center{-.32f*e,.08f+5.23f*e,-1.38f*e};
    auto cover=[&](V q,V size,Material m) { box(center+lid.world(q),size,m,.028,lid); };
    cover({},{9,.126,9.12},powder);
    for(float side:{-1.f,1.f}) {
        cover({4.44f*side,-.1,0},{.12,.25,9.11},steel);
        cover({side*2.7f,.072,1.7},{2.54,.035,3.89},grid);
        for(float z:{-3.9f,4.f}) screw(center+lid.world({side*4.19f,.1f,z}),lid*rx(-pi/2));
    }
    for(int j=-2;j<=2;++j) cover({j*.46f,.09,-.28},{.21,.08,7.23},alloy);
    cover({0,-.082,4.53},{8.9,.19,.09},powder);
    cover({0,-.062,4.586},{1.61,.062,.032},emerald);

    RNG random{812};
    for(float side:{-1.f,1.f}) for(int i=0;i<12;++i) {
        V p{side*(4.42f+e*(.78f+random()*1.7f)),y+e*(random()*5.4f-.78f),random()*6.85f-3.1f};
        float a=random()*4,b=random()*5,c=random()*6;
        Frame f=rx(a)*ry(b)*rz(c);
        if(side<0 && i%4==0 && p.y>4.5f) p.y-=1.1f*e;
        if(i%4==0) {
            box(p,{.49,.08,.51},i==0?emerald:ceramic,.015,f);
        } else if(i%4==1) {
            box(p,{.48,.14,.24},black,.024,f);
            box(p+f.y*.09,{.41,.054,.21},gold,.01,f);
        } else screw(p,f,1.62);
    }
}

void Hardware::homelab() {
    s.target={0,3.54,.9}; s.span=15; s.distance=26; s.yaw=.59; s.pitch=.345;
    s.rim={1,.49,.21}; s.lights[1].radiance={10,4.7,1.9};
    s.shadowY=.898; s.shadowWidth=.204;
    // Open 10-inch frame. Four separate uprights retain the square cage-nut holes.
    box({0,0,0},{6.6,.24,5.86},powder,.065);
    float top=6.37f+1.23f*e;
    box({0,top,0},{6.6,.22,5.86},powder,.07);
    for(int i=-1;i<=1;++i) {
        box({i*1.83f,top+.118f,0},{1.59,.04,4.43},grid);
        for(int j=-7;j<=7;++j)
            box({i*1.83f,top+.144f,j*.28f},{1.41,.03,.095},black);
    }
    for(float side:{-1.f,1.f}) for(float end:{-1.f,1.f}) {
        V p{side*(3.04f+(end>0?.89f:.25f)*e),3.16f,end*2.7f};
        box(p,{.47,6.11,.41},powder,.051);
        box(p+Z*.208,{.37,6.02,.024},alloy);
        for(int i=-10;i<=10;++i) box(p+V{0,.282f*i,.231},{.172,.174,.031},black);
        box(p+X*(side*.239f),{.032,5.86,.11},orange);
        disc({side*2.98f,-.21f,end*2.62f},.23,.23,rubber,rx(pi/2));
        screw({side*3,top+.12f,end*2.64f},rx(-pi/2));
        screw(p+V{side*(.32f+e*.72f),2.37,0},ry(side*pi/2),1.68);
        screw(p+V{side*(.32f+e*.45f),-1.94,0},ry(side*pi/2),1.68);
    }
    for(float side:{-1.f,1.f}) {
        for(float y:{.25f,5.97f}) box({side*3.13f,y,0},{.22,.28,5.37},alloy);
        for(float z:{-1.8f,1.8f}) {
            screw({side*3.34f,.23f,z},ry(side*pi/2));
            screw({side*3.34f,5.96f,z},ry(side*pi/2));
        }
    }

    // UPS with intake slats, charge gauge and power switch.
    float z=2.86f+.59f*e;
    box({0,.91f,z-2.57f},{5.52,1.48,5.14},black,.092);
    box({0,.92f,z},{5.54,1.43,.22},powder,.081);
    for(int i=-12;i<=12;++i)
        box({1.07f+.121f*i,.92f,z+.113f},{.074,.96,.04},rubber);
    box({-1.62f,.92f,z+.12f},{1.57,.79,.07},rubber,.06);
    for(int i=0;i<5;++i)
        box({-2.18f+.15f*i,.92f,z+.166f},{.093,.27,.036},i<4?orangeLED:alloy);
    disc({-1.19f,.92f,z+.155f},.18,.06,orange);
    disc({-1.19f,.92f,z+.2f},.132,.05,black);
    box({0,1.9,0},{5.97,.115,5.52},alloy);

    // Two mini PCs on staggered slides, brushed cases with inset front bezels.
    for(float side:{-1.f,1.f}) {
        V p{side*(1.34f+.19f*e),2.65f+(side>0?.4f:0.f)*e,2.78f+(side>0?2.23f:1.04f)*e};
        box(p+V{0,-.565,-1.59},{2.64,.077,3.51},powder,.045);
        box(p-Z*1.57,{2.52,1,3.22},steel,.154);
        box(p+Z*.038f,{2.34,.83,.135},black,.092);
        for(int j=-8;j<=8;++j)
            box(p+V{j*.117f,.5f,-2.14},{.073,.024,1.27},alloy);
        for(int j=0;j<2;++j) {
            box(p+V{-.72f,.141f-.28f*j,.11},{.52,.185,.045},steel);
            box(p+V{-.72f,.141f-.28f*j,.14},{.44,.113,.024},rubber);
            box(p+V{-.72f,.168f-.28f*j,.154},{.38,.043,.012},orange);
        }
        for(int j=-2;j<=2;++j) box(p+V{.11f*j,0,.112},{.062,.45,.027},alloy);
        disc(p+V{.78,0,.12},.19,.056,orangeLED);
        disc(p+V{.78,0,.158},.146,.052,powder);
    }

    // Patch field and switch. Short patch leads bow out of the ports.
    float highY=5.52f+.83f*e, lowY=4.26f, patchZ=2.83f+e*.34f, switchZ=2.83f+e*1.59f;
    box({0,highY,patchZ-.31f},{6.51,.94,.54},powder);
    box({0,lowY,switchZ-1.66f},{5.51,.91,3.3},steel,.075);
    box({0,lowY,switchZ},{5.59,.88,.17},alloy);
    for(int i=0;i<8;++i) {
        float x=(i-3.5f)*.626f;
        V a{x,highY,patchZ}, b{x,lowY,switchZ+.095f};
        port(a,.55,orangeLED); port(b,.55,orangeLED);
        box(a+Y*.326f,{.4,.091,.077},ceramic);
        if(i==2 || i==5 || i==6) continue;
        Material jacket=i%3==0 ? orange : i==4 ? rubber : ceramic;
        for(V end:{a,b}) {
            box(end+Z*.2,{.31,.24,.43},jacket,.055);
            disc(end+Z*.445,.118,.24,jacket);
        }
        float arc=1.62f+.14f*i;
        cable(a+Z*.5,a+V{.18,.05,arc+1.5f},b+V{-.24,-.36,arc},b+Z*.5,.074,jacket);
    }
    for(float side:{-1.f,1.f}) screw({side*2.94f,highY,patchZ},Frame{},1.21);
}
void Hardware::calculator() {
    constexpr float U=.26f, H=42*U;
    s.target={0,5.68,1.34}; s.span=18.45; s.distance=28; s.pitch=.32; s.yaw=.78;
    s.shadowY=.921; s.shadowWidth=.186; s.shadowHeight=.036;
    s.rim={1,.61,.1}; s.lights[1].radiance={8,6,3};
    // Open side, rear screen and two pairs of full-height posts.
    for(float y:{-.13f,H+.13f}) {
        box({0,y,0},{3.92,.26,6.12},powder,.049);
        for(float side:{-1.f,1.f}) box({side*1.95f,y,0},{.042,.059,5.8},alloy);
    }
    box({0,H*.5f,-2.95},{3.62,H,.14},grid);
    for(float x:{-1.81f,1.81f}) for(float z:{-2.85f,2.85f}) {
        box({x,H*.5f,z},{.3,H,.35},powder,.048);
        for(int j=0;j<42;++j) {
            box({x,(j+.5f)*U,z+.173f},{.117,.12,.021},black);
            box({x+.154f,(j+.5f)*U,z},{.021,.067,.135},alloy);
        }
        disc({x,-.32f,z},.145,.18,rubber,rx(pi/2));
        screw({x,H+.26f,z},rx(-pi/2));
    }
    for(float z:{-1.23f,1.23f}) box({0,H+.274f,z},{2.54,.04,2.11},grid);
    // 21 two-unit chassis on rails, including partially withdrawn sleds.
    for(int i=0;i<21;++i) {
        float y=(i*2+1)*U;
        float slide=0;
        switch(i) {
            case 4: slide=2.27; break;
            case 10: slide=4.18; break;
            case 15: slide=1.86; break;
            case 19: slide=3.34; break;
        }
        float z=3.07f+slide*e;
        box({0,y,z-2.57f},{3.28,.455,5.1},i%3==0?steel:alloy,.029);
        for(float x:{-1.64f,1.64f}) {
            box({x,y,.11},{.046,.245,5.48},powder);
            box({x,y,z-2.56f},{.052,.106,4.87},steel);
            box({x,y,z+.064f},{.16,.464,.214},black);
            box({x,y,z+.18f},{.088,.235,.041},slide>0?amberLED:steel);
        }
        box({0,y,z},{3.15,.496,.18},black);
        if(slide>0) {
            for(float x:{-.76f,.76f}) {
                box({x,y+.226f,z-.91f},{1.19,.022,.78},grid);
                for(float a:{-.56f,.56f}) screw({x+a,y+.244f,z-.23f},rx(-pi/2),.53);
            }
            box({1.68f,y,z-2.52f},{.025,.045,4.6},amber);
        }
        for(int j=-2;j<=2;++j) {
            V p{.59f*j,y,z+.108f};
            box(p,{.556,.392,.066},i%4==0 ? alloy : grid);
            box(p+V{0,-.091,.049},{.499,.103,.057},powder);
            box(p+V{-.139,.066,.042},{.13,.043,.027},slide>0 || (i+j)%3==0 ? amberLED : steel);
            box(p+V{.17,-.09,.087},{.079,.054,.022},amber);
        }
    }
    // Side-mounted power distribution bar with two banks of outlets and cord loops.
    box({1.93f,H*.5f,-1.47},{.44,H-.21f,1.02},black,.076);
    box({2.162f,H*.5f,-1.47},{.051,H-.42f,.93},powder);
    for(float z:{-1.95f,-.99f})
        box({2.181f,H*.5f,z},{.042,H-.38f,.06},amberLED);
    for(int i=0;i<18;++i) {
        V p{2.2f,.51f+i*.53f,-1.46};
        box(p,{.12,.421,.56},rubber);
        for(int j=-1;j<=1;++j)
            box(p+V{.069,.023f*(j%2),j*.149f},{.035,.16,.048},alloy);
        box(p+V{.08,0,.346},{.046,.115,.057},amberLED);
        if(i%3==0) {
            box(p+X*.167f,{.32,.32,.43},black,.04);
            cable(p+X*.32,p+V{1.3,-.17,0},p+V{1.19,-.95,1.89},p+V{-.48,.16,2.36},.056,rubber);
        }
    }
    for(int i=0;i<5;++i)
        box({2.22f,9.78f+i*.145f,-1.47},{.067,.081,.58},amberLED);
}
