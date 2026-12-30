# Exportiert Rumpf, Arm und Bein als GLB-Pakete, nacheinander in einem einzigen Prozess.
# kb3.blend = Auszug aus Startup.blend (Z-Anatomy), Objekte mit Führungskurven sind darin bereits fertig berechnet.
# Aufruf: blender -b kb3.blend -P export-koerper.py -- <Paketnamen mit Komma oder alle> <Arbeitsordner>
import bpy, bmesh, json, sys, re, time, math
from mathutils import Matrix
S, NUR = sys.argv[-1], sys.argv[-2]; t0 = time.time()
LISTE = json.load(open(S + '/liste-koerper.json', encoding='utf8'))
KAPPE = {'knochen': 11000, 'gelenke': 1500, 'muskeln': 2600, 'hilfs': 2200, 'arterien': 2600, 'venen': 2600, 'lymphe': 1600, 'nerven': 2800, 'regionen': 2600, 'druesen': 2500, 'organe': 3000, 'gehirn': 3000}
EIGEN = {'schaedel': 16000, 'vertebrae-thoracicae': 26000, 'vertebrae-lumbales': 17000, 'costae': 26000, 'os-coxae': 17000, 'os-sacrum': 15000, 'scapula': 13000}
UA = 1100
# Nur die Objekte des Pakets behalten, das spart viel Arbeitsspeicher.
brauche = {n + e for s in LISTE if NUR == 'alle' or s['paket'] in NUR.split(',') for n in s['o'] for e in ('', '.l', '.r')}
def flaeche(n, art):
    # „Name“ = übliche Art (o Ursprung, e Ansatz), „Name.e*“ = alle e-Flächen, „Name.o4“ = nur diese eine.
    m = re.match(r'(.*)\.([oe])(\*|\d*)$', n)
    return (m[1], m[2], m[3]) if m else (n, 'o' if art == 'u' else 'e', '*')
basen = {flaeche(n, 'u')[0] for s in LISTE if NUR == 'alle' or s['paket'] in NUR.split(',') for n in s['uo'] + s['ao']}
weg = [o for o in bpy.data.objects if o.name not in brauche and not ((m := re.match(r'(.*)\.[oe]\d*[lr]?$', o.name)) and m[1] in basen)]
bpy.data.batch_remove(weg); bpy.data.orphans_purge(do_recursive=True)
for o in bpy.data.objects:
    for m in o.modifiers:
        if m.type == 'SUBSURF': m.levels = m.render_levels = min(1 if re.search(r'\.[oe]\d*[lr]?$', o.name) else 2, max(1, m.render_levels))
    if o.type == 'CURVE': o.data.resolution_u = 4; o.data.render_resolution_u = 0; o.data.bevel_resolution = 1
bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
alle = {o.name: o for o in bpy.data.objects}
flaechen = {}
for n in alle:
    m = re.match(r'(.*)\.([oe])(\d*)([lr]?)$', n)
    if m: flaechen.setdefault((m[1], m[2]), {}).setdefault(m[3], []).append(n)
SP = Matrix.Diagonal((-1, 1, 1, 1)); fehlt, bericht = [], []

def netz(n, spiegeln=False):
    e = alle[n].evaluated_get(dg); me = bpy.data.meshes.new_from_object(e); mat = (SP if spiegeln else Matrix()) @ e.matrix_world
    me.transform(mat)
    if mat.determinant() < 0: me.flip_normals()
    return me
def kasten(me):
    c = [v.co for v in me.vertices]; return [min(x[i] for x in c) for i in range(3)] + [max(x[i] for x in c) for i in range(3)]
def dazu(teile, schl, me):
    teile.setdefault(schl, bmesh.new()).from_mesh(me); bpy.data.meshes.remove(me)

def sammle(s):
    teile, paare, gleich = {}, [], True
    for n in s['o']:
        l, r, m = n + '.l' in alle, n + '.r' in alle, n in alle
        if n.startswith(('Left ', 'Right ')) and l != r: m = n + ('.l' if l else '.r'); l = r = False  # Einseitige Gefäße nicht spiegeln.
        if not (l or r or m): fehlt.append(s['id'] + ': ' + n); continue
        if m:
            me = netz(m if isinstance(m, str) else n)
            if len(me.polygons): dazu(teile, 'm', me)
            else: fehlt.append(s['id'] + ': ohne Flächen ' + n)
        if l or r:
            a = netz(n + ('.l' if l else '.r')); b = netz(n + '.r') if l and r else None
            if not len(a.polygons): fehlt.append(s['id'] + ': ohne Flächen ' + n); continue
            ka = kasten(a)
            if b is not None and len(b.polygons):
                kb = kasten(b); kg = [-kb[3], kb[1], kb[2], -kb[0], kb[4], kb[5]]
                if max(abs(p - q) for p, q in zip(ka, kg)) > 0.006: gleich = False
            else: b = None; fehlt.append(s['id'] + ': nur eine Seite ' + n)
            paare.append((a, b, ka))
    for a, b, ka in paare:
        links = ka[0] + ka[3] > 0  # Es gilt die tatsächliche Lage, einige Namen sind vertauscht.
        if b is None or gleich:
            if not links: a.transform(SP); a.flip_normals()
            dazu(teile, 's', a)
            if b is not None: bpy.data.meshes.remove(b)
        else: dazu(teile, 'l' if links else 'r', a); dazu(teile, 'r' if links else 'l', b)
    aus = [(s['id'] + '__' + sd, bm, EIGEN.get(s['id'], KAPPE[s['sys']]) / (1 if sd in 'ms' else 1.25)) for sd, bm in teile.items()]
    for art, feld in (('u', 'uo'), ('a', 'ao')):
        t = {}
        for basis in s.get(feld) or []:
            stamm, buchstabe, nummer = flaeche(basis, art)
            for nr, namen in flaechen.get((stamm, buchstabe), {}).items():
                if nummer not in ('*', nr): continue
                me = netz(sorted(namen)[0])
                if not len(me.polygons): bpy.data.meshes.remove(me); continue
                k = kasten(me)
                if k[0] + k[3] < 0: me.transform(SP); me.flip_normals()
                dazu(t, 's', me)
        for sd, bm in t.items(): aus.append((f"{s['id']}__{art}__{sd}", bm, UA))
    return aus

pakete = sorted({s['paket'] for s in LISTE}) if NUR == 'alle' else NUR.split(',')
for paket in pakete:
    aus = bpy.data.collections.new('AUS'); bpy.context.scene.collection.children.link(aus); neu, vorher = [], 0
    for s in LISTE:
        if s['paket'] != paket: continue
        for name, bm, kap in sammle(s):
            bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.00001); me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
            o = bpy.data.objects.new(name, me); aus.objects.link(o); me.calc_loop_triangles(); n = len(me.loop_triangles); vorher += n; k = kasten(me)
            if n > kap: o.modifiers.new('d', 'DECIMATE').ratio = kap / n
            bericht.append({'n': name, 'paket': paket, 'tri': n, 'k': [round(x, 4) for x in k]}); neu.append(o)
    bpy.context.view_layer.update(); d2 = bpy.context.evaluated_depsgraph_get(); summe = 0
    for o in neu:
        me = bpy.data.meshes.new_from_object(o.evaluated_get(d2)); alt = o.data; o.modifiers.clear(); o.data = me; bpy.data.meshes.remove(alt); me.materials.clear()
        me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.set_sharp_from_angle(angle=math.radians(52))
        for u in list(me.uv_layers): me.uv_layers.remove(u)
        for a in list(me.color_attributes): me.color_attributes.remove(a)
        me.calc_loop_triangles(); summe += len(me.loop_triangles)
    bpy.ops.object.select_all(action='DESELECT')
    for o in neu: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=f'{S}/roh-{paket}.glb', export_format='GLB', use_selection=True, export_materials='NONE', export_texcoords=False, export_animations=False, export_yup=True, export_apply=False, export_attributes=False, export_skins=False, export_morph=False)
    for o in neu: me = o.data; bpy.data.objects.remove(o); bpy.data.meshes.remove(me)
    bpy.data.collections.remove(aus); print('N', paket, 'Netze', len(neu), 'Dreiecke', vorher, '->', summe, round(time.time() - t0, 1), 's', flush=True)
json.dump({'fehlt': fehlt, 'netze': bericht}, open(S + '/bericht-' + NUR + '.json', 'w', encoding='utf8'), ensure_ascii=False)
print('DONE', round(time.time() - t0, 1), 'Hinweise', len(fehlt))
