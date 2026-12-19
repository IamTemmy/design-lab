#include<algorithm>
#include<cmath>
#include<vector>
using namespace std;
struct V{float x,y,z;};
extern "C" void paint(V* p,unsigned char* rgb,int w,int h,unsigned char*tex){
 vector<float> depth(w*h,-1e5);
 for(int n=0;n<91*112;n++){
 if(n%91==90)continue;
 for(int j=0;j<2;j++){
 int i=n+92*j,step=1-2*j;
 V a=p[i],b=p[i+step],c=p[i+91*step];
 float X=b.x-a.x,Y=b.y-a.y,U=c.x-a.x,T=c.y-a.y,D=X*T-Y*U;
 if(abs(D)<1e-6)continue;
 for(int y=max(0,(int)min({a.y,b.y,c.y}));y<=min(h-1,(int)max({a.y,b.y,c.y}));y++)
 for(int x=max(0,(int)min({a.x,b.x,c.x}));x<=min(w-1,(int)max({a.x,b.x,c.x}));x++){
 float dx=x+.5-a.x,dy=y+.5-a.y;
 float u=(dx*T-dy*U)/D,v=(dy*X-dx*Y)/D;
 if(u<0||v<0||u+v>1)continue;
 int k=y*w+x;
 float z=a.z+u*(b.z-a.z)+v*(c.z-a.z);
 if(z<depth[k])continue;
 depth[k]=z;
 int ix=clamp(int((i%91+step*u)*16),0,1439),iy=clamp(int((112-i/91-step*v)*16),0,1791);
 for(int l=0;l<3;l++)rgb[k*3+l]=D<0?tex[3*(iy*1440+ix)+l]:255;
 }
 }
 }
}
