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
    void row();
    void services();
    void patch();
    void tower();
    void tube(V a,V b,float r,Material m) {
        V v=b-a;
        disc((a+b)*.5f,r,sqrtf(dot(v,v)),m,basis(unit(v)));
    }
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

void Hardware::row() {
    s.target={.47,3.98,.2}; s.span=18.45; s.pitch=.32; s.yaw=.65; s.distance=32;
    s.rim={.12,.97,.55}; s.lights[1].radiance={2,8,5};
    s.shadowY=.87; s.shadowWidth=.263;

    // Five adjacent cabinets. Alternate closed mesh doors with exposed sleds.
    for(int i=-2;i<=2;++i) {
        float x=i*2.39f;
        box({x,3.54,0},{2.32,7.08,4.12},powder,.069);
        for(float end:{-1.f,1.f}) {
            box({x,3.54f+end*3.39f,0},{2.36,.24,4.28},black,.04);
            box({x+end*1.07f,3.54,2.1},{.15,6.6,.15},alloy);
            disc({x+end*.96f,-.1f,1.76},.13,.22,rubber,rx(pi/2));
            disc({x+end*.96f,-.1f,-1.76},.13,.22,rubber,rx(pi/2));
        }
        box({x,6.68,2.11},{2,.28,.13},black);
        box({x,6.68,2.18},{.83,.07,.02},greenLED);
        box({x,7.11,0},{1.68,.06,3.22},grid);
        if(i%2) {
            box({x,3.43,2.1},{1.97,6.12,.14},grid);
            box({x+.86f,3.41,2.23},{.12,1,.16},black);
            box({x-.88f,3.43,2.18},{.035,5.98,.02},emerald);
        } else for(int j=0;j<16;++j) {
            V p{x,.56f+.38f*j,2.11};
            box(p,{1.98,.34,.15},j%5==4?alloy:black);
            for(int k=-1;k<=1;++k) {
                V q=p+V{.59f*k,0,.09};
                box(q,{.54,.22,.07},grid);
                box(q+V{-.17,.04,.05},{.078,.044,.036},(j+k)%5?greenLED:steel);
            }
            box(p+V{.91,0,.1},{.07,.23,.09},steel);
        }
    }
    // Removable end panel, latch and two vertical service drops.
    box({5.98,3.54,0},{.09,6.46,3.79},alloy,.045);
    box({6.03,3.54,0},{.06,6.33,3.65},powder);
    for(int i=0;i<8;++i) box({6.07f,.67f+i*.12f,.58},{.025,.059,1.65},black);
    box({6.08,4.12,1.57},{.08,.64,.19},black);

    float h=7.68f+.87f*e;
    for(float x:{-5.62f,-2.38f,0.f,2.38f,5.62f}) {
        for(float z:{-1.6f,1.59f}) box({x,(h+7)/2,z},{.09,h-7,.1},steel);
        box({x,h-.21f,0},{.14,.12,3.58},alloy);
    }
    // Slotted ladder tray with cable bundles peeling off into each roof.
    for(int j=-16;j<=16;++j) box({j*.35f,h-.12f,1.11},{.093,.085,1.12},steel);
    for(float z:{.58f,1.64f}) {
        for(float dy:{-.08f,.23f}) box({0,h+dy,z},{11.66,.08,.08},steel);
        for(int j=-14;j<=14;++j) box({j*.41f,h+.065f,z},{.09,.29,.076},alloy);
    }
    for(int j=0;j<5;++j) {
        float z=.75f+j*.17f;
        Material jacket=j%2 ? rubber : emerald;
        tube({-5.8f,h+.03f,z},{5.8f,h+.03f,z},.074,jacket);
        V a{(j-2)*2.39f-.53f,h+.03f,z};
        cable(a,a+X*1.14f,a+V{1.18,.79,1.57f-z},a+V{1.18,7.05f-h,1.57f-z},.059,jacket);
    }
    for(int j=0;j<2;++j) {
        V p{6.5f+j*.36f,h+.09f,-1.21f+j*.83f};
        Material finish=j ? copper : emerald;
        tube({-6.46f,p.y,p.z},p,.213,finish);
        bead(p,.213,finish);
        tube(p,{p.x,1.02f,p.z},.213,finish);
        for(float x:{-6.31f,-5.61f,-2.38f,0.f,2.38f,5.62f,p.x-.37f})
            disc({x,p.y,p.z},.265,.17,steel,ry(pi/2));
        for(float y:{1.23f,3.3f,6.51f,h-.3f})
            disc({p.x,y,p.z},.256,.18,steel,rx(pi/2));
        V elbow{p.x,1.02f,p.z};
        bead(elbow,.213,finish);
        tube(elbow,{6,elbow.y,p.z},.213,finish);
    }
}

void Hardware::services() {
    s.target={.24,3.88,.21}; s.span=18.5; s.pitch=.36; s.yaw=.57; s.distance=32;
    s.rim={.12,.97,.55}; s.lights[1].radiance={2,8,5}; s.shadowY=.883;
    float level=2.57f+.99f*e;
    // Sectioned floor plates, perimeter beams, columns and recessed strip lights.
    for(int i=0;i<3;++i) {
        float y=i*level;
        box({0,y,0},{9.52,.31,5.74},alloy,.046);
        box({0,y+.18f,0},{9.58,.09,5.8},steel);
        box({0,y-.15f,0},{9.28,.13,5.56},powder);
        for(float z:{-2.57f,2.57f}) {
            box({0,y-.226f,z},{8.99,.048,.095},greenLED);
            if(i<2) for(float x:{-4.45f,4.45f})
                box({x,y+level/2,z},{.22,level,.22},steel);
        }
        if(i<2) box({0,y+level/2,-2.68},{8.91,level,.14},grid);
    }
    // Data hall below switchgear and air handlers.
    for(int row=0;row<2;++row) for(int j=-3;j<=3;++j) {
        V p{1.08f*j-.2f,1.28f,1.17f-row*2.3f};
        box(p,{1.01,2.13,1.48},powder,.034);
        box(p+Z*.75f,{.88,1.91,.042},grid);
        for(int i=-4;i<=4;++i) {
            V q=p+V{0,.198f*i,.785};
            box(q,{.82,.149,.04},black);
            box(q+V{-.28,0,.028},{.13,.045,.02},greenLED);
        }
    }
    for(int i=0;i<4;++i) {
        V p{-3.39f+i*.98f,level+1.23f,1.21f};
        box(p,{.95,2,1.28},steel);
        box(p+Z*.65,{.83,1.87,.05},alloy);
        box(p+V{0,.35,.69},{.55,.47,.045},black);
        box(p+V{0,.42,.72},{.39,.16,.03},greenLED);
        for(int j=0;j<6;++j) box(p+V{0,-.75f+.083f*j,.68},{.61,.042,.04},powder);
    }
    for(int j=0;j<2;++j) {
        V p{2,level+.98f,1.18f-j*2.35f};
        box(p,{3.38,1.5,1.63},powder);
        for(float x:{-.81f,.81f}) fan(p+V{x,0,.81},1.42);
    }
    // Rooftop chillers with fan grilles and a shared manifold.
    for(int i=0;i<2;++i) {
        V p{-1.32f,2*level+.93f,-1.27f+i*2.31f};
        box(p,{5.31,1.41,1.93},steel,.072);
        box(p+Z*.98,{5.07,1.06,.06},grid);
        for(int j=-2;j<=2;++j) box(p+V{1.08f*j,0,1.02},{.095,1.21,.087},alloy);
        for(float x:{-1.68f,0.f,1.68f}) {
            V vent=p+V{x,.724,0};
            disc(vent,.763,.13,powder,rx(pi/2));
            disc(vent+Y*.07,.653,.03,black,rx(pi/2));
            for(int k=0;k<8;++k) {
                Frame f=ry(k*pi/4);
                box(vent+f.world({.36,.098,0}),{.51,.046,.16},alloy,.018,f);
            }
            disc(vent+Y*.12,.21,.091,steel,rx(pi/2));
        }
    }
    // Continuous coloured risers branch across both occupied floors.
    constexpr Material blue{{.014,.29,.88},.41,.27,plain,{.01,.08,.33}};
    for(int j=0;j<3;++j) {
        float x=4.08f-.38f*j,z=2.59f-.34f*j;
        Material route=j==0?blue:j==1?orange:emerald;
        float top=2*level+.64f+.31f*j;
        V bend{x,top,1.76f-.45f*j};
        tube({x,.24f,z},{x,top,z},.131,route);
        bead({x,top,z},.131,route);
        tube({x,top,z},bend,.131,route);
        bead(bend,.131,route);
        tube(bend,{1.32f,top,bend.z},.131,route);
        for(float b:{1.66f,2.85f}) disc({b,top,bend.z},.166,.12,steel,ry(pi/2));
        // Return lines on the exposed side of the building.
        V back{4.51f,top,-1.92f+.43f*j};
        tube({back.x,.21f,back.z},back,.128,route);
        bead(back,.128,route);
        tube(back,{1.32f,top,back.z},.128,route);
        for(int i=0;i<3;++i) disc({back.x,i*level+.34f,back.z},.163,.118,steel,rx(pi/2));
        for(int i=0;i<2;++i) {
            float y=(i+1)*level-.51f-.31f*j;
            V a{x,y,z};
            tube(a,{-4.09f,y,z},.112,route);
            bead(a,.145,route);
            disc(a+Y*.24,.164,.094,steel,rx(pi/2));
            for(float b:{-3.68f,-.12f,2.76f})
                disc({b,y,z},.143,.098,steel,ry(pi/2));
            V end{-4.09f,y,z};
            bead(end,.112,route);
            tube(end,{-4.09f,y,-2.62f},.112,route);
        }
    }
}

void Hardware::patch() {
    s.target={0,2.52,.68}; s.span=14.85; s.distance=25; s.yaw=.54; s.pitch=.375;
    s.rim={1,.49,.21}; s.lights[1].radiance={10,4.7,1.9};
    s.shadowY=.862; s.shadowWidth=.262;
    // Low cabinet with brushed side cheeks, rubber feet and vented roof.
    for(float side:{-1.f,1.f}) {
        box({0,2.74f+side*2.67f,0},{9,.23,5.74},powder,.065);
        box({side*4.34f,2.74,0},{.27,5.26,5.67},alloy,.049);
        box({side*4.49f,2.74,0},{.06,5.02,5.33},steel);
        box({side*4.14f,2.74,2.92},{.58,5.28,.34},black,.058);
        box({side*4.36f,2.74,3.09},{.086,5.05,.034},orange);
        for(float end:{-1.f,1.f}) {
            disc({side*4,-.17f,end*2.42f},.33,.26,rubber,rx(pi/2));
            screw({side*4.54f,2.74f+end*2.21f,-2.36},ry(side*pi/2));
            screw({side*4.54f,2.74f+end*2.21f,2.36},ry(side*pi/2));
        }
        for(int i=-8;i<=8;++i) {
            box({side*4.528f,1.78f,.24f*i},{.028,1.74,.116},powder);
            box({side*2,5.54f,.229f*i},{3.47,.038,.119},black);
        }
        for(float y:{.69f,2.2f,3.47f,4.78f}) screw({side*4.04f,y,3.11f},{},1.26);
    }
    // Slide-out UPS: recessed screen, battery segments, power button and intake.
    float z=3+.76f*e;
    box({0,1.43f,z-2.45f},{7.65,2.24,5.08},powder,.094);
    box({0,1.43f,z+.1f},{7.54,2.09,.21},black,.07);
    for(int i=0;i<24;++i)
        box({-.35f+.16f*i,1.43f,z+.23f},{.097,1.72,.116},alloy,.026);
    box({-2.29f,1.43f,z+.23f},{2.31,1.06,.091},alloy,.044);
    box({-2.29f,1.43f,z+.29f},{2.13,.91,.055},rubber);
    for(int i=0;i<7;++i) {
        box({-3.1f+.186f*i,1.43f,z+.33f},{.126,.42,.04},i<6?amberLED:powder);
        box({-3.1f+.186f*i,1.14f,z+.33f},{.126,.054,.04},orange);
    }
    disc({-1.6f,1.43f,z+.35f},.236,.118,orangeLED);
    disc({-1.6f,1.43f,z+.43f},.193,.076,powder);
    // Two banks of keystones. Leads cross between banks at staggered depths.
    box({0,3.4,.51},{7.67,1.19,4.97},steel,.051);
    box({0,4.72,2.69},{7.73,1.13,.66},powder);
    for(int i=0;i<12;++i) {
        float x=(i-5.5f)*.615f;
        port({x,4.65,3.05},.55,amberLED);
        port({x,3.45,3.05},.55,orangeLED);
        box({x,5.08,3.034},{.45,.113,.048},ceramic);
        box({x,3.02,3.007},{.32,.08,.04},black);
    }
    for(int i:{0,1,2,4,5,7,8,9}) {
        float direction=i==7?-1.f:1.f;
        V a{(i-5.5f)*.615f,4.65,3.14};
        V b=a+V{direction*1.23f,-1.2,0};
        Material jacket=i==2||i==8?ceramic:i==4||i==7?rubber:orange;
        for(V end:{a,b}) {
            box(end+Z*.13,{.35,.27,.39},jacket,.055);
            disc(end+Z*.38,.126,.22,jacket);
            for(int j=0;j<3;++j) disc(end+Z*(.34f+.058f*j),.135,.024,jacket);
        }
        float arc=1.96f+.38f*(i%3)+(i==7?.77f:0.f)+.33f*e;
        cable(a+Z*.46,a+V{0,.073,arc},b+V{0,-.8,arc},b+Z*.46,.088,jacket);
    }
}

void Hardware::tower() {
    s.target={0,5.48,.53}; s.span=20.4; s.distance=28; s.yaw=.85; s.pitch=.33;
    s.rim={1,.49,.21}; s.lights[1].radiance={10,4.7,1.9};
    s.shadowY=.891; s.shadowWidth=.204;
    s.lights[1].center={9,6,-1};
    // Open side with a steel skeleton and an orange gasket around the intake.
    for(float side:{-1.f,1.f}) {
        box({0,4.3f+side*4.3f,0},{4.24,.24,7.94},powder,.075);
        for(float end:{-1.f,1.f}) {
            V p{1.96f*side,4.3f,3.8f*end};
            box(p,{.31,8.48,.29},alloy,.049);
            box(p+Z*.16f,{.23,8.49,.044},orange);
            disc({p.x*.87f,-.21f,p.z*.91f},.236,.25,rubber,rx(pi/2));
            for(float y:{.33f,8.25f}) screw({side*2.15f,y,p.z},ry(side*pi/2));
        }
        box({1.99f*side,4.3f,4.26},{.29,8.59,.78},black,.065);
    }
    box({-2,4.3,0},{.17,8.4,7.48},powder);
    box({0,4.3,-3.84},{3.72,8.42,.13},grid);
    for(int i=-10;i<=10;++i) box({0,8.74f,i*.286f},{3.22,.04,.153},black);
    box({0,8.13,4.29},{3.84,.93,.69},powder);
    disc({1.36,8.13,4.67},.243,.091,orangeLED);
    disc({1.36,8.13,4.73},.184,.054,black);
    for(int i=0;i<2;++i) {
        box({-1.3f+i*.79f,8.13,4.65},{.61,.268,.056},steel);
        box({-1.3f+i*.79f,8.13,4.69},{.54,.19,.04},rubber);
        box({-1.3f+i*.79f,8.16,4.72},{.46,.06,.021},orange);
    }
    for(float y:{2.04f,5.75f}) {
        fan({0,y,4.28f},3.64);
        disc({0,y,4.816f},.45,.082,orange);
        for(int i=0;i<4;++i)
            box({0,y,4.91},{.063,3.59,.066},black,.016,rz(i*pi/4));
        disc({0,y,4.97},.199,.11,powder);
    }
    // Motherboard, tower cooler, graphics card, PSU shroud and harness.
    box({-1.67,4.92,-.42},{.14,6.6,6.27},pcb);
    for(int i=0;i<4;++i) {
        box({-1.15f,6.41f,.59f+.38f*i},{.98,3.2,.21},black);
        box({-.65f,6.41f,.59f+.38f*i},{.095,3.16,.22},i%2?steel:orange);
    }
    for(int i=0;i<5;++i) {
        V p{-1.58f,5.76f,-2.36f+i*.41f};
        tube(p,p+X*2.73f,.12,copper);
        disc(p+X*2.74f,.154,.14,copper,ry(pi/2));
    }
    for(int i=0;i<21;++i)
        box({i*.105f-1.17f,6.23,-1.56},{.054,2.52,2.28},fin);
    fan({-.14,6.23,.073},2.52);
    box({-.19,3.41,-.5},{2.91,1.12,6.13},black,.07);
    for(int i=-16;i<=16;++i)
        box({1.28f,3.41f,-.5f+.166f*i},{.06,.87,.088},alloy);
    box({1.31,3.53,-1.81},{.081,.19,2.63},orangeLED);
    box({0,.98,0},{3.93,1.74,7.48},powder,.063);
    box({1.98,.97,-1.64},{.048,1.17,3.21},grid);
    for(int i=0;i<5;++i) {
        V p{.56f,.92f,2.06f+i*.18f};
        cable(p,p+V{2.69,1.49,0},p+V{2.18,3.1,-.23},p+V{.44,2.89,-.64},.081,i%2?rubber:orange);
    }
    // A lifted exhaust panel and three bent heat trails above it.
    float top=8.87f+.82f*e;
    box({0,top,0},{4.19,.18,7.85},alloy,.054);
    for(float z:{-1.8f,1.8f}) {
        disc({0,top+.11f,z},1.66,.08,grid,rx(pi/2));
        for(int i=-5;i<=5;++i) {
            float half=sqrtf(2.62f-sq(.287f*i));
            box({i*.287f,top+.19f,z},{.091,.085,2*half},black);
        }
        for(float x:{-1.81f,1.81f}) screw({x,top+.117f,z},rx(-pi/2));
    }
    for(int j=-1;j<=1;++j) {
        V a{0,top+.29f,j*1.76f}, b=a+V{0,1.85f-.32f*std::abs(j),-1.79};
        cable(a,a+Y*1.38,b+Z*1.16,b,.081,powder);
        for(float sign:{-1.f,1.f}) tube(b,b+V{0,sign*.31f,.42},.089,powder);
        bead(b,.09,powder);
    }
}
