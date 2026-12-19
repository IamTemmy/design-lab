import bpy as B,numpy as np,math,sys
from mathutils import Vector
B.ops.wm.read_factory_settings(use_empty=True)
s=B.context.scene;s.render.engine="CYCLES";s.cycles.samples=7;s.cycles.max_bounces=2;s.cycles.use_denoising=False
s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=800;s.render.image_settings.color_mode='RGBA'
s.world=B.data.worlds.new("studio");s.world.color=(.32,.37,.51)
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
B.ops.object.camera_add(location=(0,0,180));cam=B.context.object;s.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=132
B.ops.object.light_add(type='AREA',location=(-60,80,105));a=B.context.object;a.rotation_euler=(-a.location).to_track_quat('-Z','Y').to_euler();a.data.energy=330000;a.data.size=49;a.data.color=(1,.93,.82)
W,H=91,113
p=np.fromfile('mesh.bin','f').reshape(-1,W*H,3)
faces=[(i,i+1,i+1+W,i+W) for i in range(W*(H-1)) if i%W<W-1]
me=B.data.meshes.new("vellum");me.from_pydata(p[0],[],faces)
ob=B.data.objects.new("sheet",me);s.collection.objects.link(ob)
for f in me.polygons:f.use_smooth=True
sub=ob.modifiers.new("bend","SUBSURF");sub.render_levels=1
sol=ob.modifiers.new("edge","SOLIDIFY");sol.thickness=.045
mat=B.data.materials.new('cotton');mat.diffuse_color=(.95,.925,.85,1);me.materials.append(mat)
for i in map(int,sys.argv[sys.argv.index('--')+1:]):
 s.cycles.samples=44 if i==80 else 24 if i==0 else 7
 s.render.resolution_x=s.render.resolution_y=1050 if i in (0,80) else 680
 t=i/80
 q=p[round(80*t)].copy()
 q[:,2]+=np.fromfile('z.bin','f')*(1.25*(1-t)**2+.39*t)
 q[:,2]+=np.minimum(1,t*4+0.32)*.31*np.random.default_rng(2).normal(size=len(q))
 q*=1+.43*t*t*t*t
 ob.rotation_euler=(-.58*t*t,.78*t*t,-.055+.81*t)
 me.vertices.foreach_set('co',q.flatten());me.update()
 s.render.filepath='/tmp/newpaper%02d.png'%i
 B.ops.render.render(write_still=True)
