#include<bits/stdc++.h>
using namespace std;
struct V{
 float x,y,z;
 V operator+(V a)const{return{x+a.x,y+a.y,z+a.z};}
 V operator-(V a)const{return{x-a.x,y-a.y,z-a.z};}
 V operator*(float r)const{return{x*r,y*r,z*r};}
 float len(){return sqrt(x*x+y*y+z*z);}
};
const int W=91,H=113,N=W*H;
V p[N],v[N],o[N],b[N];
struct Link{int a,b;float len,st;};
vector<Link> links;
int main(){
 mt19937 gen(278);
 for(int j=0;j<H;j++)for(int i=0;i<W;i++){
 int n=i+j*W;
 float x=i-45,y=j-56;
 p[n]=b[n]={x,y,float(1.9*sin(.12*x+.07*y)*cos(.18*y)+.45*sin(.16*x+.11*y)+.5*cos(.23*y-.035*x)+.4*sin(.24*x-.18*y)+.1*sin(.32*y-.43*x)+.03*(gen()%100)/100)};
 for(auto [a,d]:vector<pair<int,int>>{{1,0},{0,1},{1,1},{-1,1},{2,0},{0,2},{3,0},{0,3}}){
 if(i+a<0||i+a>=W||j+d>=H)continue;
 links.push_back({n,n+a+d*W,float(hypot(a,d)),a+d==3?.025f:max(a,d)==2?.21f:.92f});}
 }
 shuffle(links.begin(),links.end(),gen);

 V end[N],target[N];
 FILE *fp=fopen("ball.bin","rb");fseek(fp,-long(sizeof(end)),SEEK_END);fread(end,sizeof(end),1,fp);fclose(fp);
 for(int t=0;t<=400;t++){
 float f=t/400.f;
 for(int k=0;k<N;k++){
 float x=b[k].x,y=b[k].y;
 float wave=sin(M_PI*f);
 // Overlapping bends travel across the sheet on different axes.
 float u=clamp(f+wave*(.062*sin(.069*x+.032*y+2*f)+.066*cos(.083*y-.03*x)+.05*sin(.118*x-.085*y-2*f)),0.,1.);
 float a=.226*x+.105*y+1.4*f+.5*sin(.145*y);
 float c=.178*y-.115*x-1.9*f+.6*cos(.128*x);
 float e=.29*y+.21*x+.7*sin(.2*x)+2.7*f;
 float ridge=4.9*sin(a)+4.0*sin(c)+2.1*cos(e)+1.8*sin(.38*x-.08*y+f);
 float pinch=wave*(.66+.34*sin(.103*x+.06*y-4*f));
 V bend={float(2.5*cos(a)+1.25*sin(c)),float(2.3*cos(c)-1.5*cos(e)),ridge};
 target[k]=b[k]*(1-u)+end[k]*u+bend*pinch;
 // Keep the broad curvature of the final ball out of the loose sheet.
 target[k].z+=end[k].z*(u*u*u*u-u)+wave*float(2.4*sin(.16*x-.13*y+f*3));
 o[k]=p[k];p[k]=p[k]+v[k]*.72f;
 }
 for(int l=0;l<7;l++){
 for(auto [i,j,d,s]:links){
 auto a=p[i]-p[j];auto q=a*(.5f*s*(1-d/max(.00001f,a.len())));
 p[i]=p[i]-q;p[j]=p[j]+q;
 }
 float weight=.037+.97*pow(f,24)+.25*pow(1-f,30);
 for(int k=0;k<N;k++)p[k]=p[k]+(target[k]-p[k])*weight;
 }
 for(int k=0;k<N;k++)v[k]=p[k]-o[k];
 if(t%5==0)fwrite(p,sizeof(V),N,stdout);
 }
}
