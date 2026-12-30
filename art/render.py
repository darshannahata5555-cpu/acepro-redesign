# blender -b -P render.py -- OUTDIR JOB[,JOB...]    jobs: spot:NAME  layer:NAME  sprite:NAME  night   (add ~ for a quick draft)
import sys, os, json, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit; from strategies import *
OUT, jobs = sys.argv[sys.argv.index('--')+1:][:2]; os.makedirs(OUT, exist_ok=True); FRAME = (2400, 1500, 72, (-8.79, -4.30, 4.49))
def begin(): fresh(); kit.THIN.clear(); kit.R.seed(7); kit.NIGHT.clear()
def catcher():
    group('catch'); o = box(0, 0, .06, 300, 300, .04, 'white'); o.is_shadow_catcher = True; kit.THIN.append(o)
def note(key, d):
    p = os.path.join(OUT, 'art.json'); j = json.load(open(p)) if os.path.exists(p) else {}; j[key] = d; json.dump(j, open(p, 'w'), indent=1)
for job in jobs.split(','):
    t = time.time(); draft = job.endswith('~'); job = job.rstrip('~'); kind, _, name = job.partition(':'); begin(); W, H, S, T = FRAME; k = .4 if draft else 1; spp = 16 if draft else 64
    tmp = os.path.join(OUT, f'_{kind}-{name}.png'); key = name or kind
    if kind == 'spot':
        f, S, zc = SPOTS[name]; group(name); f(); setup(int(1200*k), int(1050*k), S, (0, 0, zc), spp, True, thick=1.45*k)
    elif kind == 'st':  # strategy scenes share one frame, so they sit on one baseline
        group(name); STRATS[name](); setup(int(720*k), int(720*k), 13.6, (0, 0, 2.95), spp if draft else 90, True, thick=1.35*k)
    elif kind == 'layer':
        if name == 'base': group('g'); ground(); life(); bridge(); causeway(); parked()
        elif name == 'front': group('front'); near()
        else: catcher(); group(name); PLACES[name]()
        setup(int(W*k), int(H*k), S, T, spp, True, thick=1.35*k)
    elif kind == 'sprite':
        catcher(); group(name); z = .03
        dict(taxi_in=lambda: car(4.7, 0, z, 'y', 'navy', 'sun', rev=-1), taxi_out=lambda: car(3.3, 0, z, 'y', 'navy', 'sun'), car_in=lambda: car(4.7, 0, z, 'y', 'white', 'soft', rev=-1), car_out=lambda: car(3.3, 0, z, 'y', 'blue', 'white'), rick_in=lambda: rickshaw(4.7, 0, z, 'y', -1), bus_out=lambda: bus(3.3, 0, z, 'y'), boat=lambda: boat(0, 0, .1, 1.5))[name]()
        setup(int(W*k), int(H*k), S, T, spp, True, thick=1.35*k)
    elif kind == 'night':
        kit.NIGHT['swap'] = dict(sky='lit', mid='lit', sign='lit', leaf3='#2c4a9c', pool='#4668c8', leaf='#27428f', leaf2='#1f3880', white='#7f93cf', pale='#3c539f', soft='#2b438f', stone='#5c70b0', road='#1b2f73', grey='#8f9bc4', blue='#2f54c4', lawn='#2b438f')
        group('g'); ground(); life(); bridge(); causeway(); parked(); [f() for f in PLACES.values()]; s = setup(int(W*k), int(H*k), S, T, spp, True, thick=1.2*k)
        bpy.data.lights['sun'].energy = .75; bpy.data.lights['sun'].color = (.62, .74, 1); s.world.node_tree.nodes['Background'].inputs[1].default_value = .34; bpy.context.view_layer.freestyle_settings.linesets[0].linestyle.color = lin('#0a1536')[:3]
    if kind in ('layer', 'sprite') and name not in ('base', 'front'):
        from bpy_extras.object_utils import world_to_camera_view as wv
        sc = bpy.context.scene; bpy.context.view_layer.update(); q = [wv(sc, sc.camera, o.matrix_world @ Vector(c)) for o in bpy.data.collections[name].objects for c in o.bound_box]; r = sc.render; r.use_border = True
        r.border_min_x = max(0, min(p.x for p in q)-.01); r.border_max_x = min(1, max(p.x for p in q)+.17); r.border_min_y = max(0, min(p.y for p in q)-.01); r.border_max_y = min(1, max(p.y for p in q)+.04)
    shoot(tmp); d = crop(tmp, os.path.join(OUT, key), (1,) if draft or kind == 'st' else (1, .5), whole=kind in ('night', 'spot', 'st') or name in ('base', 'front'), trim=kind != 'st'); note(key, d); os.remove(tmp); print('DONE', job, round(time.time()-t, 1), 's', os.path.getsize(os.path.join(OUT, key+'.webp'))//1024, 'KB', flush=True)
