/* Зверята. Кадры: 0 стоит, 1 моргнул, 2–3 шаг, 4 руки вверх, 5 руки в стороны, 6 поёт */
var ITEMS=window.ITEMS||{};
const ANI={frame:[-140,-250,280,262],H:1.5,D:11,bounces:3,exp:.66,sat:1.1};
const KIT=`
#define FUR
const float WALK=POSE==2||POSE==3?1.:0.;const float STEP=POSE==2?1.:POSE==3?-1.:0.;const float OPEN=POSE==4?OPEN4:POSE==5?.75:POSE==6?1.:0.;
const float ARM=POSE==4?2.45:POSE==5?1.45:POSE==6?.95:.30;
vec3 loc(vec3 p){p.xz*=ro(WALK*.62);return p;}
vec3 adir(float s,float a,float f){return normalize(vec3(s*sin(a),-cos(a),f));}
float lid(vec3 q,float r){return POSE==1?q.y+r*.9:(POSE==4||POSE==6)?-q.y-r*.35:1.;}
/* глаз: блестящий шар, радужка и зрачок по направлению взгляда */
vec3 iris(vec3 q,float r,vec3 c1,vec3 pup){vec2 u=q.xy/r-pup.xy*.22;float l=length(u);vec3 c=mix(vec3(.82,.80,.76),c1*(.55+.6*smoothstep(.75,.35,abs(l-.52)))*(.8+.4*ns(vec3(atan(u.y,u.x)*9.,l*3.,1.))),smoothstep(.80,.74,l));return mix(c,vec3(.004),smoothstep(pup.z+.04,pup.z,l));}
`;
Object.assign(ITEMS,{
dog:{...ANI,glsl:`\n#define OPEN4 0.`+KIT+`
/* 1 шерсть 2 уши 3 нос 4 глаз 5 рот 6 язык 7 ошейник 8 медаль */
float fur(int i){return i==1?.056:i==2?.075:0.;}float furF(int i){return i==2?74.:88.;}
vec3 comb(int i,vec3 p){p=loc(p);return i==2?vec3(0,-1.,.1):p.y>.92?vec3(p.x*1.4,-.35+.9*(p.y-1.2),-.5):vec3(p.x*.4,-1.,.1);}
vec3 HD(vec3 p){p-=vec3(0,1.30,.02);p.xy*=ro(POSE==6?.10:0.);return p;}
vec2 map(vec3 p){p=loc(p);vec3 h=HD(p);vec3 a=vec3(abs(h.x),h.yz);
 float b=ell(p-vec3(0,.56,-.04),vec3(.335,.42,.30));b=smin(b,ell(p-vec3(0,.74,.05),vec3(.29,.27,.25)),.16);
 for(int k=0;k<2;k++){float s=k==0?-1.:1.;float lf=max(0.,s*STEP);vec3 A=vec3(s*.17,.36,0.),B=vec3(s*.20,.10+lf*.12,.04+s*STEP*.16);b=smin(b,cap(p,A,B,.155,.095),.10);b=smin(b,ell(p-B-vec3(s*.01,-.03,.075),vec3(.115,.075,.165)),.05);
  vec3 d=adir(s,ARM,.28+s*STEP*.5),S0=vec3(s*.25,.84,.02),E=S0+d*(POSE==4?.33:.23),Hh=E+normalize(d+vec3(0,.10,.35))*(POSE==4?.29:.22);b=smin(b,min(cap(p,S0,E,.105,.085),cap(p,E,Hh,.085,.085)),.09);b=smin(b,length(p-Hh)-.10,.04);}
 vec3 t=p-vec3(.16,.40,-.26);float w=cap(t,vec3(0),vec3(.26,.22,-.10),.07,.085);w=smin(w,cap(t,vec3(.26,.22,-.10),vec3(.32,.52,-.06),.095,.03),.10);b=smin(b,w,.06);
 float hd=ell(h,vec3(.415,.385,.375));hd=smin(hd,ell(a-vec3(.20,-.12,.14),vec3(.21,.19,.20)),.14);
 float mz=ell(h-vec3(0,-.135,.36),vec3(.175,.135,.21));mz=smin(mz,ell(a-vec3(.075,-.165,.42),vec3(.095,.085,.13)),.05);
 float jaw=ell(h-vec3(0,-.245-.115*OPEN,.30-.02*OPEN),vec3(.125,.055,.17));
 hd=smin(hd,mz,.10);hd=smin(hd,jaw,.045);hd=smax(hd,-ell(a-vec3(.155,.055,.385),vec3(.082,.080,.075)),.04);b=smin(b,hd,.05);
 vec2 r=vec2(b*.85,1);
 r=U(r,vec2(ell(h-vec3(0,-.225-.035*OPEN,.335),vec3(.130,.018+.085*OPEN,.185))+(OPEN>.1?0.:.02),5));
 if(OPEN>.1)r=U(r,vec2(ell(h-vec3(0,-.268-.05*OPEN,.40),vec3(.070,.024,.150)),6));
 vec3 e=a-vec3(.370,.06,-.02);e.xy*=ro(-.05);float er=ell(e-vec3(.03,-.16,.02),vec3(.085,.30,.17));er=smin(er,ell(e-vec3(-.03,.10,.0),vec3(.10,.10,.13)),.12);r=U(r,vec2(er*.8,2));
 r=U(r,vec2(smin(ell(h-vec3(0,-.050,.562),vec3(.075,.050,.048)),ell(h-vec3(0,-.085,.56),vec3(.035,.04,.035)),.03),3));
 vec3 q=a-vec3(.155,.050,.318);r=U(r,vec2(length(q)-.077,4));
 vec3 c=p-vec3(0,.925,.0);c.yz*=ro(.20);r=U(r,vec2(length(vec2(length(c.xz*vec2(1.,1.08))-.295,c.y*.62))-.030,7));vec3 m=p-vec3(0,.80,.345);m.yz*=ro(.2);r=U(r,vec2(cyl(m.xzy,.012,.062,.010),8));return r;}
M mat(int i,vec3 w,vec3 n){vec3 p=loc(w),h=HD(p);M m;m.ro=.7;m.f=.04;m.sss=0.;m.e=vec3(0);vec3 gold=vec3(.66,.36,.125),cream=vec3(.90,.74,.50);
 if(i==1){float k=.16*(fb3(p*7.)-.5);float sm=OPEN>.1?0.:smoothstep(.018,.006,abs(h.y+.232-6.5*(abs(h.x)-.065)*(abs(h.x)-.065)))*smoothstep(.19,.15,abs(h.x))*step(.3,h.z)+smoothstep(.014,.005,abs(h.x))*step(.4,h.z)*smoothstep(-.22,-.2,h.y)*step(h.y,-.09);float bl=smoothstep(.10,-.06,abs(p.x)-.17+k)*step(p.y,.95)*smoothstep(-.05,.1,p.z);float mz=smoothstep(.30,.18,length((h-vec3(0,-.17,.40))*vec3(1.,1.15,.9))+k*.6);float bz=smoothstep(.065,.03,abs(h.x)+k*.3)*smoothstep(-.1,.05,h.y)*smoothstep(.36,.22,h.y)*step(.1,h.z);float ft=smoothstep(.17,.10,p.y+k);m.c=mix(gold*(.85+.4*fb3(p*4.)),cream,clamp(max(max(bl,mz),max(bz,ft)),0.,1.));float br=smoothstep(.05,.02,length((vec2(abs(h.x),h.y)-vec2(.15,.185))*vec2(.6,1.3)));m.c=mix(m.c,cream,br*step(.1,h.z)*.7);m.c=mix(m.c,gold*.3,smoothstep(.105,.085,length(vec3(abs(h.x),h.yz)-vec3(.155,.05,.33)))*.75);m.c*=1.-.88*clamp(sm,0.,1.);}
 if(i==2)m.c=vec3(.36,.16,.048)*(.8+.5*fb3(p*6.));if(i==3){m.c=vec3(.012,.010,.011)*(1.+.8*ns(p*90.));m.ro=.30;m.f=.06;vec2 u=vec2(abs(h.x)-.032,h.y+.062);if(length(u*vec2(1.,1.4))<.017)m.c=vec3(.001);}
 if(i==4){vec3 q=vec3(abs(h.x),h.yz)-vec3(.155,.050,.318);m.ro=.04;m.f=.06;q.x*=sign(h.x);m.c=iris(q,.077,vec3(.16,.062,.018),vec3(sign(h.x)*-.12,.05,.50));if(POSE==1){m.c=gold*.8;m.ro=.8;}}
 if(i==5){m.c=mix(vec3(.02,.006,.008),vec3(.28,.04,.05),OPEN>.1?.7:0.);m.ro=.35;}if(i==6){m.c=vec3(.80,.20,.22);m.ro=.3;m.sss=.2;}
 if(i==7){m.c=vec3(.62,.03,.025)*(.8+.3*ns(p*80.));m.ro=.5;}if(i==8){m.c=vec3(.95,.62,.16);m.ro=.18;m.f=.65;}return m;}`},

monkey:{...ANI,glsl:`\n#define OPEN4 0.`+KIT+`
/* 1 шерсть 2 кожа 4 глаз 5 рот 6 язык */
float fur(int i){return i==1?.052:0.;}float furF(int i){return 92.;}
vec3 comb(int i,vec3 p){p=loc(p);return p.y>1.05?vec3(p.x*1.6,.5*(p.y-1.1),-.8):vec3(p.x*.6,-1.,-.1);}
vec3 HD(vec3 p){p-=vec3(0,1.30,.02);p.xy*=ro(POSE==6?-.10:0.);return p;}
vec2 map(vec3 p){p=loc(p);vec3 h=HD(p);vec3 a=vec3(abs(h.x),h.yz);float sk=1e3;
 float b=ell(p-vec3(0,.55,-.03),vec3(.30,.40,.265));b=smin(b,ell(p-vec3(0,.78,.0),vec3(.25,.22,.21)),.14);
 for(int k=0;k<2;k++){float s=k==0?-1.:1.;float lf=max(0.,s*STEP);vec3 A=vec3(s*.15,.36,0.),B=vec3(s*.21,.11+lf*.12,.03+s*STEP*.16);b=smin(b,cap(p,A,B,.125,.075),.09);
  vec3 F0=B+vec3(s*.01,-.045,.08);sk=min(sk,ell(p-F0,vec3(.085,.05,.165)));for(int j=0;j<4;j++)sk=smin(sk,ell(p-F0-vec3((float(j)-1.5)*.043,-.012,.145),vec3(.024,.026,.045)),.012);sk=smin(sk,cap(p,F0+vec3(-s*.06,0,.0),F0+vec3(-s*.12,0.,.08),.030,.026),.02);
  vec3 d=adir(s,ARM,.22+s*STEP*.5),S0=vec3(s*.23,.86,0.),E=S0+d*.31,Hh=E+normalize(d+vec3(-s*.12,.05,.35))*.29;b=smin(b,min(cap(p,S0,E,.085,.068),cap(p,E,Hh,.068,.060)),.07);
  vec3 v=normalize(Hh-E),u=normalize(cross(v,vec3(0,0,1))),C=Hh+v*.075;float hn=ell(p-C,vec3(.066,.066,.05));for(int j=0;j<4;j++)hn=smin(hn,cap(p,C+u*(float(j)-1.5)*.036,C+u*(float(j)-1.5)*.052+v*.105+vec3(0,0,.03),.021,.017),.018);hn=smin(hn,cap(p,C,C-u*s*.085+v*.03+vec3(0,0,.03),.024,.019),.02);sk=min(sk,hn);}
 vec3 P0=vec3(.12,.36,-.24),P1=vec3(.52,.30,-.30),P2=vec3(.66,.66,-.26),P3=vec3(.50,.86,-.24);float w=min(cap(p,P0,P1,.045,.042),cap(p,P1,P2,.042,.038));w=smin(w,cap(p,P2,P3,.038,.032),.06);w=smin(w,cap(p,P3,vec3(.40,.74,-.22),.032,.026),.05);b=smin(b,w,.05);
 float hd=ell(h,vec3(.385,.375,.35));vec3 tf=h-vec3(0,.36,.05);hd=smin(hd,cap(tf,vec3(0),vec3(.03,.10,.03),.07,.015),.08);
 float fm=smin(length(vec2(a.x-.125,h.y-.065))-.180,ell(vec3(h.x,h.y+.15,0.),vec3(.245,.165,1.)),.10);
 float fc=ell(h-vec3(0,0,.012),vec3(.385,.375,.362));fc=max(fc,fm);hd=max(hd,-max(fm+.0,-h.z));
 b=smin(b,hd,.04);
 float mz=ell(h-vec3(0,-.165,.25),vec3(.225,.150,.165));fc=smin(fc,mz,.09);
 fc=smin(fc,ell(h-vec3(0,-.055,.385),vec3(.055,.034,.035)),.035);fc=max(fc,-(length((a-vec3(.024,-.066,.425))*vec3(1.,1.3,1.))-.0125));
 fc=smax(fc,-ell(a-vec3(.135,.040,.375),vec3(.073,.070,.055)),.025);
 float my=-.235+2.6*h.x*h.x;fc=max(fc,-(max(ell(h-vec3(0,-.185-.02*OPEN,.40),vec3(.17,OPEN>.1?.084*OPEN:.09,.12)),OPEN>.1?-1.:abs(h.y-my)-.0105)));
 sk=min(sk,fc);
 vec3 e=a-vec3(.415,.01,-.03);float er=ell(e,vec3(.135,.155,.055));er=smax(er,-ell(e-vec3(.01,0,.06),vec3(.09,.11,.045)),.03);sk=min(sk,er);
 vec2 r=vec2(b*.85,1);r=U(r,vec2(sk*.85,2));r=U(r,vec2(ell(h-vec3(0,-.195-.02*OPEN,.30),vec3(.14,.02+.075*OPEN,.095)),5));if(OPEN>.1)r=U(r,vec2(ell(h-vec3(0,-.245-.02*OPEN,.335),vec3(.075,.028,.075)),6));
 r=U(r,vec2(length(a-vec3(.135,.040,.302))-.073,4));return r;}
M mat(int i,vec3 w,vec3 n){vec3 p=loc(w),h=HD(p);M m;m.ro=.7;m.f=.04;m.sss=0.;m.e=vec3(0);
 if(i==1){float k=.12*(fb3(p*7.)-.5);float bl=smoothstep(.06,-.06,length((p.xy-vec2(0,.55))*vec2(1.3,.75))-.22+k)*smoothstep(.0,.12,p.z)*step(p.y,.98);m.c=mix(vec3(.20,.088,.036)*(.75+.6*fb3(p*4.)),vec3(.62,.38,.20),bl);}
 if(i==2){m.c=vec3(.74,.43,.275)*(.9+.2*fb(p*14.));m.ro=.45;m.f=.035;m.sss=.12;if(h.y>-.5){float bl=exp(-pow(length(vec2(abs(h.x)-.205,h.y+.10))/.07,2.));m.c=mix(m.c,vec3(.80,.28,.21),bl*.35);}if(abs(h.x)>.33&&h.y>-.3)m.c*=vec3(.92,.80,.76);}
 if(i==4){vec3 q=vec3(abs(h.x),h.yz)-vec3(.135,.040,.302);q.x*=sign(h.x);m.ro=.04;m.f=.06;m.c=iris(q,.073,vec3(.20,.085,.024),vec3(sign(h.x)*-.12,.05,.48));if(POSE==1){m.c=vec3(.66,.36,.22);m.ro=.6;}}
 if(i==5){m.c=mix(vec3(.10,.02,.02),vec3(.26,.035,.045),OPEN);m.ro=.4;}if(i==6){m.c=vec3(.80,.20,.22);m.ro=.3;}return m;}`},

bird:{...ANI,glsl:`\n#define OPEN4 .75`+KIT+`
/* 1 пух 2 крыло 3 клюв 4 глаз 5 рот 7 лапки */
float fur(int i){return i==1?.044:0.;}float furF(int i){return 64.;}vec3 comb(int i,vec3 p){return vec3(p.x*.5,-1.,-.2);}
float WA(){return POSE==4?2.5:POSE==5?1.35:POSE==6?.75:.20;}
float wing(vec3 p,float s,out float tt){p.x*=s;p-=vec3(.40,1.02,-.02);float a=WA();p.xy*=ro(-(a));p.y=-p.y;float L=POSE>=4?.98:.82;tt=clamp(p.y/L,0.,1.);
 float ww=mix(.16,.25,sin(min(1.,tt*1.4)*PI*.5))*sqrt(max(0.,1.-pow(tt,4.)));p.z+=.06*sin(tt*3.)-(POSE>=4?0.:.10*tt);
 float row=p.y*8.5+abs(p.x)*1.6+.4*sin(p.x*18.);float fe=.016*abs(fract(row)-.5)+.010*abs(sin(p.x*36.+tt*3.));float sc=.035*abs(sin(p.x*22.+.6))*smoothstep(.55,1.,tt);
 vec2 q=vec2(abs(p.x)-ww+sc,abs(p.z)-.035+fe);float d=length(max(q+.03,0.))+min(max(q.x+.03,q.y+.03),0.)-.03;return max(d,max(-p.y-.12,p.y-L))*.7;}
vec2 map(vec3 p){p=loc(p);vec3 h=p-vec3(0,1.22,.06);vec3 a=vec3(abs(h.x),h.yz);
 float b=ell(p-vec3(0,.82,-.02),vec3(.50,.54,.45));b=smin(b,ell(h,vec3(.43,.40,.39)),.22);
 for(int k=0;k<3;k++){float z=float(k)-1.;b=smin(b,cap(h,vec3(z*.03,.36,-.03),vec3(z*.11-.02,.53-.05*abs(z),-.12),.050,.004),.07);}
 b=smax(b,-ell(a-vec3(.19,.06,.395),vec3(.088,.088,.06)),.04);vec2 r=vec2(b*.85,1);
 vec3 t=p-vec3(0,.52,-.42);t.yz*=ro(.5);float tl=1e3;for(int k=0;k<3;k++){vec3 u=t;u.xy*=ro((float(k)-1.)*.35);tl=min(tl,bx(u-vec3(0,-.30,0),vec3(.085,.36,.02),.02));}r=U(r,vec2(tl,2));
 float tt;r=U(r,vec2(min(wing(p,1.,tt),wing(p,-1.,tt)),2));
 float o=OPEN;vec3 u=h-vec3(0,-.055+.03*o,.36);float up=max(ell(u,vec3(.125,.085,.25)),-u.y-.012+.0*u.z);vec3 lw=h-vec3(0,-.075-.01*o,.35);lw.yz*=ro(-.42*o);float lo=max(ell(lw,vec3(.100,.070,.20)),lw.y-.004);r=U(r,vec2(min(up,lo)*.8,3));
 if(o>.1)r=U(r,vec2(ell(h-vec3(0,-.09,.36),vec3(.075,.045,.12)),5));
 r=U(r,vec2(length(a-vec3(.19,.06,.318))-.084,4));
 for(int k=0;k<2;k++){float s=k==0?-1.:1.;float lf=max(0.,s*STEP)*.12+(POSE==4?.03:0.);vec3 A=vec3(s*.17,.36,.02),B=vec3(s*.18,.05+lf,.05+s*STEP*.12);float l=cap(p,A,B,.030,.026);for(int j=0;j<3;j++){float z=float(j)-1.;l=smin(l,cap(p,B,B+vec3(z*.10,-.022,.16-.03*abs(z)),.026,.018),.02);}l=smin(l,cap(p,B,B+vec3(0,-.02,-.10),.024,.016),.02);r=U(r,vec2(l,7));}return r;}
M mat(int i,vec3 w,vec3 n){vec3 p=loc(w),h=p-vec3(0,1.22,.06);M m;m.ro=.7;m.f=.04;m.sss=0.;m.e=vec3(0);
 if(i==1){float k=.14*(fb3(p*6.)-.5);vec3 bl=mix(vec3(.055,.24,.56),vec3(.12,.40,.74),fb3(p*3.));float wh=smoothstep(.06,-.06,length((p.xy-vec2(0,.62))*vec2(1.,.86))-.335+k)*smoothstep(-.05,.1,p.z);float br=smoothstep(.07,-.05,length((p.xy-vec2(0,.92))*vec2(.8,1.5))-.22+k)*smoothstep(0.,.1,p.z);m.c=mix(bl,vec3(.84,.40,.13),br);m.c=mix(m.c,vec3(.88,.87,.83),wh*(1.-br));float ey=smoothstep(.135,.10,length(vec3(abs(h.x),h.yz)-vec3(.19,.06,.33)));m.c=mix(m.c,vec3(.85,.88,.9),ey*.8);}
 if(i==2){float s=p.x<0.?-1.:1.;vec3 q=p;q.x*=s;q-=vec3(.40,1.02,-.02);q.xy*=ro(-WA());float t=-q.y;float row=t*8.5+abs(q.x)*1.6+.4*sin(q.x*18.);m.c=mix(vec3(.06,.24,.58),vec3(.018,.065,.20),smoothstep(.40,.85,t))*(.70+.55*fract(row));m.c*=.85+.3*ns(vec3(q.x*70.,t*8.,1.));m.ro=.5;if(p.z<-.3&&p.y<.7)m.c=vec3(.03,.12,.34)*(.8+.4*ns(p*vec3(60,6,6)));}
 if(i==3){m.c=mix(vec3(.92,.42,.05),vec3(.98,.60,.10),smoothstep(-.1,.0,h.y))*(.9+.15*fb(p*12.));m.ro=.28;m.f=.05;m.sss=.1;}
 if(i==4){vec3 q=vec3(abs(h.x),h.yz)-vec3(.19,.06,.318);q.x*=sign(h.x);m.ro=.03;m.f=.06;m.c=iris(q,.084,vec3(.09,.035,.012),vec3(sign(h.x)*-.1,.05,.56));if(POSE==1){m.c=vec3(.12,.36,.66);m.ro=.8;}}
 if(i==5){m.c=vec3(.40,.05,.06);m.ro=.4;}if(i==7){m.c=vec3(.80,.36,.07)*(.8+.35*ns(p*vec3(20,60,20)));m.ro=.45;}return m;}`},

frog:{...ANI,glsl:`\n#define OPEN4 .75`+KIT+`
/* 1 кожа 4 глаз 5 рот 6 язык */
float fur(int i){return 0.;}float furF(int i){return 1.;}vec3 comb(int i,vec3 p){return vec3(0);}
vec3 HD(vec3 p){p-=vec3(0,1.12,.06);p.xy*=ro(POSE==6?.08:0.);return p;}
float toes(vec3 p,vec3 C,vec3 v,vec3 u,float L){float d=ell(p-C,vec3(.07));for(int j=0;j<4;j++){float z=float(j)-1.5;vec3 T=C+normalize(v+u*z*.42)*L;d=smin(d,cap(p,C,T,.026,.018),.03);d=smin(d,length(p-T)-.031,.015);}return d;}
vec2 map(vec3 p){p=loc(p);vec3 h=HD(p);vec3 a=vec3(abs(h.x),h.yz);
 float b=ell(p-vec3(0,.56,-.05),vec3(.36,.44,.31));
 for(int k=0;k<2;k++){float s=k==0?-1.:1.;float lf=max(0.,s*STEP);vec3 A=vec3(s*.22,.36,-.06),K=vec3(s*.50,.44+lf*.14,.14+s*STEP*.10),B=vec3(s*.36,.09+lf*.16,-.04+s*STEP*.14);b=smin(b,cap(p,A,K,.165,.10),.09);b=smin(b,cap(p,K,B,.10,.055),.05);b=smin(b,toes(p,B+vec3(s*.03,-.04,.06),vec3(s*.25,-.02,1.),vec3(1,0,0),.22),.03);
  vec3 d=adir(s,ARM+.1,.30+s*STEP*.5),S0=vec3(s*.28,.80,.04),E=S0+d*.25,Hh=E+normalize(d+vec3(-s*.10,.05,.40))*.22;b=smin(b,min(cap(p,S0,E,.078,.056),cap(p,E,Hh,.056,.046)),.06);vec3 v=normalize(Hh-E),u=normalize(cross(v,vec3(0,0,1)));b=smin(b,toes(p,Hh+v*.03,v,u,.135),.03);}
 float hd=ell(h,vec3(.56,.335,.42));hd=smin(hd,ell(h-vec3(0,-.07,.08),vec3(.54,.24,.40)),.08);vec3 E1=vec3(.275,.285,.12);hd=smin(hd,length(a-E1+vec3(0,.02,.03))-.185,.09);
 hd=smax(hd,-(length(a-E1-vec3(0,.005,.05))-.158),.02);b=smin(b,hd,.10);b-=.010*smoothstep(.45,.1,wo(p*8.))*smoothstep(.3,-.2,p.z-abs(p.x)*.2);
 float my=-.10+.42*h.x*h.x+.02;float o=OPEN;if(o>.1){b=smax(b,-ell(h-vec3(0,-.135,.36),vec3(.34,.135*o,.22)),.025);}else b=smax(b,-(max(abs(h.y-my)-.012,max(abs(h.x)-.47,.36-length(h*vec3(.75,1.,1.))))),.012);
 b=max(b,-(length(a-vec3(.052,.085,.425))-.016));
 vec2 r=vec2(b*.8,1);if(o>.1){r=U(r,vec2(ell(h-vec3(0,-.135,.27),vec3(.35,.15*o,.16)),5));r=U(r,vec2(ell(h-vec3(0,-.235*o-.01,.34),vec3(.18,.045,.12)),6));}
 r=U(r,vec2(length(a-E1-vec3(0,0,.0))-.160,4));return r;}
M mat(int i,vec3 w,vec3 n){vec3 p=loc(w),h=HD(p);M m;m.ro=.24;m.f=.05;m.sss=.10;m.e=vec3(0);
 if(i==1){float k=.12*(fb3(p*6.)-.5);vec3 g=mix(vec3(.10,.34,.035),vec3(.25,.55,.07),fb(p*3.5));float sp=smoothstep(.34,.22,wo(p*3.1+2.));g=mix(g,vec3(.035,.155,.02),sp*.75*smoothstep(.45,.1,p.z));
  float bl=smoothstep(.07,-.05,length((p.xy-vec2(0,.55))*vec2(1.25,.8))-.30+k)*smoothstep(.0,.12,p.z)*step(p.y,.95);float ch=smoothstep(.03,-.05,h.y+.11-.38*h.x*h.x+k*.3)*step(.80,p.y)*smoothstep(.0,.2,p.z);m.c=mix(g,vec3(.76,.80,.42),max(bl,ch));m.c*=.88+.22*ns(p*38.);}
 if(i==4){vec3 q=vec3(abs(h.x),h.yz)-vec3(.275,.285,.12);m.ro=.03;m.f=.06;vec2 u=q.xy/.16;u.x+=.06;float l=length(u);vec3 ir=mix(vec3(.85,.52,.06),vec3(.40,.20,.02),smoothstep(.25,.72,l))*(.7+.5*ns(vec3(atan(u.y,u.x)*8.,l*4.,0.)));m.c=mix(ir,vec3(.80,.80,.70),smoothstep(.74,.80,l));float pu=length(u*vec2(.80,1.15));m.c=mix(m.c,vec3(.004),smoothstep(.42,.37,pu));if(POSE==1){m.c=vec3(.16,.42,.05);m.ro=.3;}}
 if(i==5){m.c=vec3(.36,.045,.055);m.ro=.3;}if(i==6){m.c=vec3(.84,.24,.26);m.ro=.25;}return m;}`},

/* рыбка плывёт вправо; кадры 0–1 стоит/моргает, 2–3 и 4–5 машет хвостом, 6 открыт рот */
fish:{...ANI,frame:[-100,-250,280,262].map((v,i)=>i==0?-140:v),glsl:`\n#define OPEN4 .75`+KIT+`
float fur(int i){return 0.;}float furF(int i){return 1.;}vec3 comb(int i,vec3 p){return vec3(0);}
const float SW=POSE==2||POSE==4?1.:POSE==3||POSE==5?-1.:.25;
vec3 FP(vec3 p){p-=vec3(.03,.70,0.);p.xz*=ro(-.36);p.z+=SW*.16*smoothstep(.1,-.95,p.x)*(-p.x);return p;}
float bh(float x){float t=clamp((x+.56)/1.14,0.,1.);return .40*pow(sin(PI*pow(t,.80)),.72)+.055*smoothstep(.35,0.,t);}
float fin(vec3 p,float e,float ry){return (length(max(vec2(e,abs(p.z)-.006-.010*abs(sin(ry))),0.))+min(max(e,abs(p.z)-.012),0.)-.008)*.6;}
vec2 map(vec3 w){vec3 p=FP(w);float hh=max(bh(p.x),.02);float d=(length(vec2(p.y/hh,p.z/(hh*.62+.02)))-1.)*hh*.62;d=max(d,max(p.x-.585,-.60-p.x));d=smin(d,ell(p-vec3(.40,-.04,0.),vec3(.20,.20,.15)),.08);
 vec2 sc=vec2(p.x*17.+p.y*0.,p.y*17.);d+=.0045*abs(sin(sc.x+sin(sc.y)*1.))*step(p.x,.2);
 float o=.35+OPEN*1.;d=smax(d,-ell(p-vec3(.60,-.07,0.),vec3(.085,.030+.06*OPEN,.075)),.02);
 vec3 a=vec3(p.xy,abs(p.z));d=smax(d,-(length(a-vec3(.315,.085,.235))-.098),.015);vec2 r=vec2(d*.6,1);
 vec3 t=p-vec3(-.52,0.,0.);float an=atan(t.y,-t.x),l=length(t.xy);float e=max(l-.44-.05*cos(an*3.6),abs(an)-.80);r=U(r,vec2(fin(t,e*.8,an*26.),2));
 vec3 q=p-vec3(-.05,.24,0.);float top=.26*pow(max(0.,sin(clamp((q.x+.42)/.80,0.,1.)*PI)),.5)*(.82+.28*cos(q.x*9.+.6));e=max(q.y-top,max(-q.y,abs(q.x+.02)-.40));r=U(r,vec2(fin(q,e*.6,q.x*44.+q.y*10.),2));
 q=p-vec3(-.18,-.28,0.);float bt=.22*pow(max(0.,sin(clamp((q.x+.22)/.42,0.,1.)*PI)),.6);e=max(-q.y-bt,max(q.y,abs(q.x)-.21));r=U(r,vec2(fin(q,e*.6,q.x*44.),2));
 q=a-vec3(.06,-.08,.215);q.xz*=ro(.75+.25*SW);an=atan(q.y,-q.x);l=length(q.xy);e=max(l-.26,abs(an+.35)-.62);r=U(r,vec2(fin(q,e*.8,an*24.),2));
 r=U(r,vec2(length(a-vec3(.315,.085,.195))-.095,4));r=U(r,vec2(ell(p-vec3(.52,-.07,0.),vec3(.07,.05,.06)),5));return r;}
M mat(int i,vec3 w,vec3 n){vec3 p=FP(w);M m;m.ro=.22;m.f=.06;m.sss=.06;m.e=vec3(0);vec3 org=mix(vec3(.92,.21,.012),vec3(1.,.38,.03),fb(p*4.)+.3*p.y);
 if(i<=2){float x=p.x+.06*sin(p.y*5.)-.10*p.y*p.y;float b1=abs(x-.12-.0)-.085+.05*abs(p.y),b2=abs(x+.28)-.065,b3=abs(x+.53)-.04;float b=min(b1,min(b2,b3));m.c=mix(vec3(.90,.90,.88),vec3(.012),smoothstep(-.008,.004,b));m.c=mix(m.c,org,smoothstep(.022,.036,b));
  if(i==2){vec3 t=p-vec3(-.52,0.,0.);float ed=length(t.xy)-.39-.05*cos(atan(t.y,-t.x)*3.6);if(p.x<-.56)m.c=mix(org,vec3(.015),smoothstep(-.02,.01,ed));m.sss=.4;m.c*=.8+.3*abs(sin(p.y*50.+p.x*20.));}else m.c*=.9+.2*abs(sin(p.x*17.+sin(p.y*17.)))*step(p.x,.2);}
 if(i==4){vec3 q=vec3(p.xy,abs(p.z))-vec3(.315,.085,.195);m.ro=.03;m.f=.07;float l=length((q.xy-vec2(.018,.0))/.095);m.c=mix(vec3(.85,.40,.05),vec3(.88,.86,.80),smoothstep(.66,.72,l));m.c=mix(m.c,vec3(.004),smoothstep(.54,.49,l));if(POSE==1){m.c=org*.85;m.ro=.4;}}
 if(i==5){m.c=vec3(.22,.03,.03);m.ro=.4;}return m;}`}
});
