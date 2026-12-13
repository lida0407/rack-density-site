// Run with Node 24, or Node 22.12+ --experimental-strip-types. No DOM or DC Sim runtime.
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import * as T from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const packages = pathToFileURL(resolve(process.env.DCSIM_ROOT ?? '/Users/dali/coldmail/dcsim', 'packages') + '/');
const { smalldc } = await import(new URL('model/src/demo/smalldc.ts', packages));
const { rackHeight, RACK, U, deviceSize } = await import(new URL('web/src/twin/dims.js', packages));
const { partGeometry } = await import(new URL('web/src/twin/partGeometry.js', packages));
const site = smalldc();
const focus = site.racks.find(r => r.id === 'A3');
const height = rackHeight(focus.u);
const { y: h, z: depth } = deviceSize({ type: 'gpu', h: 4 });
const front = focus.z + focus.d / 2;
const floor = -RACK.base - 22 * U;
const scene = new T.Scene();
function group(parent, name, x = 0, y = 0, z = 0) {
  const part = new T.Group();
  part.name = name;
  part.position.set(x, y, z);
  parent.add(part);
  return part;
}
const metal = new T.MeshStandardMaterial({ name: 'Metal', vertexColors: true, metalness: .34, roughness: .33 });
const glass = new T.MeshStandardMaterial({ name: 'Glass', vertexColors: true, opacity: .27, transparent: true });
const shadow = new T.MeshBasicMaterial({ name: 'Shadow', vertexColors: true, transparent: true });
const ink = 0x101b23, dark = 0x253440, steel = 0x647988, trim = 0xbcd4dc, white = 0xe7fff9;
const mint = 0x5effa1, green = 0x22c55e, cyan = 0x6adcf7, copper = 0xf6a052;

// One batch per moving assembly and finish. Keep the repeated fittings instanced.
function paint(g, rgb) {
  g.deleteAttribute('uv');
  const c = new T.Color(rgb);
  const a = new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3);
  for (let i = 0; i < a.count; i++) a.setXYZ(i, c.r, c.g, c.b);
  return g.setAttribute('color', a);
}
function box(x, y, z, w, h, d, rgb) {
  const g = paint(new T.BoxGeometry(w, h, d), rgb);
  // A soft bottom falloff and a bright upper lip, baked into the vertex colours.
  const { position, color } = g.attributes;
  for (let i=0; i<color.count; i++) {
    const factor = position.getY(i) < 0 ? .43 : position.getZ(i) > 0 ? 1.24 : .96;
    color.setXYZ(i, ...new T.Color(rgb).multiplyScalar(factor).toArray());
  }
  return g.translate(x, y, z);
}
function batch(parent, shapes, material = metal, positions) {
  const g = mergeGeometries(shapes);
  const color = g.attributes.color;
  g.setAttribute('color', new T.Uint8BufferAttribute(Uint8Array.from(color.array, v => Math.min(255,Math.round(v * 255))), color.itemSize, true));
  const mesh = positions ? new T.InstancedMesh(g, material, positions.length) : new T.Mesh(g, material);
  positions?.forEach(([x, y, z], i) => mesh.setMatrixAt(i, new T.Matrix4().makeTranslation(x, y, z)));
  parent.add(mesh);
}
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
const sides = [-1, 1];
function shade(parent, x, y, z, w, d) {
  const g = new T.PlaneGeometry(w, d, 16, 16).rotateX(-Math.PI / 2);
  const colors = [];
  for (let i = 0; i < g.attributes.position.count; i++) {
    const u = g.attributes.position.getX(i) / w, v = g.attributes.position.getZ(i) / d;
    colors.push(0, .003, .005, .87 * Math.max(0, 1 - (u * 2) ** 4 - (v * 2) ** 4) ** 2);
  }
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 4));
  batch(parent, [g.translate(x, y, z)], shadow);
}

const hall = group(scene, 'Hall');
const slab = group(hall, 'Floor', -.47, floor, .6);
const w = 6, d = 4.8, tile = site.rooms[0].tile;
batch(slab, [box(0, -.09, 0, w, .17, d, 0x49726f)], glass);
batch(slab, [
  ...repeat(11, i => box((i - 5) * tile, 0, 0, .009, .008, d, steel)),
  ...repeat(9, i => box(0, 0, (i - 4) * tile, w, .008, .009, steel)),
  ...sides.flatMap(s => [
    box(s*w/2, -.15, 0, .018, .014, d, trim), box(0, -.15, s*d/2, w, .014, .018, trim),
    box(s*w/2, 0, 0, .022, .022, d, trim), box(0, 0, s*d/2, w, .022, .022, trim),
    box(0, .017, s*.41, 3.1, .005, .022, mint),
  ]),
]);
shade(slab, -.15, .009, 0, 5.9, 4.55);
shade(slab, 0, -.22, 0, 7.3, 5.85);

const rack = [
  box(0, height/2, -.655, .569, height-.04, 1.07, ink),
  box(0, height-.03, -.6, .596, .06, 1.19, steel),
  box(0, height+.002, -.6, .51, .01, 1.05, dark),
  box(0, .05, -.6, .59, .09, 1.19, dark),
  ...repeat(14, i => box(0, height+.01, -.34-.042*i, .4, .008, .016, steel)),
  ...sides.flatMap(s => [
    box(s*.285, height/2, -.61, .016, height-.1, 1.15, dark),
    box(s*.278, height/2, -.064, .034, height, .1, steel),
    box(s*.295, height/2, -1.16, .008, height, .049, trim),
    box(s*.25, height/2, -.079, .01, height-.12, .02, trim),
    box(s*.29, height/2, -.02, .009, height-.04, .016, white),
    box(s*.29, height, -.6, .01, .012, 1.19, trim),
    box(s*.28, height/2, -1.197, .02, height-.12, .02, steel),
  ]),
  ...repeat(20, i => box(0, .145 + i*.09, -1.194, .5, .012, .012, steel)),
  ...repeat(20, i => box(.218, .171 + i*.09, -1.194, .026, .009, .012, mint)),
  ...sides.flatMap(s=>[
    box(s*.295, height*.52, -.65, .006, height*.89, .82, 0x384c59),
    box(s*.299, height*.52, -.65, .004, height*.88, .8, dark),
    ...repeat(9, i=>box(s*.302, .293+i*.036, -.63, .004, .011, .46, ink)),
    box(s*.301, 1.78, -.37, .006, .04, .125, trim),
    box(s*.301, 1.78, -.49, .006, .04, .048, mint),
  ]),
];
const door = [
  ...sides.flatMap(s => [
    box(s*.263, 0, 0, .024, height-.06, .028, dark),
    box(s*.271, 0, .018, .006, height-.08, .006, trim),
    box(0, s*(height/2-.055), 0, .54, .046, .032, steel),
  ]),
  box(.235, 0, .028, .023, .26, .037, trim),
  box(.235, 0, .05, .016, .21, .012, ink),
  box(-.192, height/2-.055, .019, .096, .015, .006, mint),
];
const panel = box(0, 0, 0, .51, height-.12, .012, 0x729daa);
const blade = [
  box(0, 0, -.093, .482, 2*U-.005, .073, steel),
  box(0, 0, -.054, .444, .072, .008, ink),
  ...repeat(8, i => box((i-3.5)*.046, 0, -.049, .039, .047, .004, dark)),
  ...repeat(4, i => box(.088*i-.125, -.017, -.045, .016, .006, .004, i===1 ? copper : mint)),
  ...sides.map(s => box(s*.226, 0, -.043, .012, .047, .024, trim)),
  box(-.202, .009, -.045, .014, .019, .004, mint),
];
for (const row of ['A', 'B']) {
  const units = site.racks.filter(r => r.row === row);
  const { z, rot } = units[0];
  const line = group(hall, 'Row'+row, 0, floor, z-front);
  line.rotation.y = T.MathUtils.degToRad(rot);
  const xs = units.map(r => (r.x-focus.x) * (rot ? -1 : 1));
  batch(line, rack, metal, xs.map(x => [x, 0, .6]));
  const closed = xs.filter(x => row !== 'A' || x !== 0).map(x => [x, height/2, .6]);
  batch(line, door, metal, closed);
  batch(line, [panel], glass, closed);
  // Only the opaque backs of row B are visible at phone scale.
  const fronts = group(line, 'Fronts'+row);
  batch(fronts, blade, metal, xs.flatMap(x => repeat(21, i =>
    row === 'A' && x === 0 && (i === 10 || i === 11) ? null : [x, RACK.base+(2*i+1)*U, .6]).filter(Boolean)));
  shade(line, 0, .012, 0, 4.65, 1.9);

  // The cutaway pairs each row PDU with a busway and five taps.
  const pdu = site.power.find(p => p.kind === 'pdu' && p.feed === row);
  const px = (pdu.x-focus.x) * (rot ? -1 : 1);
  batch(line, [
    box(px, .87, 0, .51, 1.74, .82, dark),
    box(px, .91, .418, .46, 1.57, .02, steel),
    box(px, 1.35, .435, .34, .25, .02, ink),
    box(px, 1.35, .45, .22, .08, .01, mint),
    ...repeat(11,i => box(px, .25+i*.06, .437, .38, .022, .01, dark)),
    ...sides.flatMap(s => {
      const feed = s===1 ? mint : copper;
      return [
        box(px, 2.125, s*.09, .052, .77, .052, feed),
        box(px*.27, 2.49, s*.09, Math.abs(px)*1.48, .052, .052, feed),
        box(px*.27, 2.43, s*.09, Math.abs(px)*1.48, .045, .07, steel),
        ...xs.flatMap(x => [
          box(x, 2.25, s*.09, .043, .48, .043, feed),
          box(x, 2.48, s*.09, .109, .1, .1, white),
          box(x, 2.08, s*.09, .11, .13, .11, dark),
        ]),
      ];
    }),
  ]);
}
const hinge = group(hall, 'Door', -.276, floor+height/2, 0);
batch(hinge, door, metal, [[.276,0,0]]);
batch(hinge, [panel], glass, [[.276,0,0]]);

// Wider chilled-water air handlers in the demo's row-end cooling positions.
const coolers = site.air.filter(a => a.kind === 'inrow' && a.x < focus.x);
const crah = group(hall, 'CRAH');
const fanRing = (radius, rgb) => paint(new T.TorusGeometry(radius,.012,6,36),rgb).rotateX(-Math.PI/2);
const rotor = [
  paint(new T.CylinderGeometry(.296,.296,.024,40),ink),
  fanRing(.298,trim), fanRing(.245,steel),
  paint(new T.CylinderGeometry(.06,.06,.062,24),cyan),
  ...repeat(9,i => box(.057,.014,.134,.09,.015,.185,steel).rotateY(i*2*Math.PI/9)),
];
const centers = coolers.map(c => [c.x-focus.x-.45, floor, c.z-front]);
batch(crah, [
  box(0,.96,0,.79,1.92,1.52,steel),
  box(0,1.927,0,.74,.018,1.47,dark),
  box(.397,1.05,0,.025,1.56,1.36,ink),
  ...repeat(16,i => box(.416,.38+i*.09,0,.045,.03,1.31,trim)),
  ...sides.flatMap(s=>[
    box(0,.96,s*.769,.73,1.84,.022,dark),
    box(0,1.43,s*.786,.43,.21,.019,ink),
    box(0,1.43,s*.8,.32,.052,.01,cyan),
    ...repeat(11,i=>box(0,.27+i*.074,s*.79,.58,.023,.02,steel)),
    box(.398,1,s*.718,.028,1.8,.025,cyan),
  ]),
], metal, centers);
batch(crah, rotor, metal, centers.flatMap(([x,y,z])=>sides.map(s=>[x,y+1.958,z+s*.362])));

// Generic service castings from the inspector. Replace its canvas atlas with solid
// vertex colours so no textures, inventory, identifiers or UI copy enter the GLB.
function casting(kind, ...args) {
  const g = partGeometry(true, kind, ...args);
  const { color, uv } = g.attributes;
  const c = new T.Color();
  for (let i = 0; i < color.count; i++) {
    c.fromBufferAttribute(color,i);
    if (uv.getY(i) > .25) c.setHex(0x087151);
    else if (uv.getX(i) < .95) c.setHex(0x374855);
    if (kind === 'chip' && args[1] > 100 && g.attributes.position.getY(i) > .008)
      c.setHex(c.getHex() === 0xd7e2e8 ? 0xffb15a : 0xbf6326);
    if (kind === 'chassis') c.multiplyScalar(.56);
    if (g.attributes.normal.getY(i) > .9) c.multiplyScalar(.68 + g.attributes.position.getX(i));
    if (c.getHex() === 0x289bde) c.setHex(green);
    color.setXYZ(i,c.r,c.g,c.b);
  }
  g.deleteAttribute('uv');
  return g;
}
const tray = group(scene, 'Server', 0, 0, -depth/2-.066);
batch(tray, [casting('chassis',h*1000,depth*1000,true),
  ...sides.flatMap(s=>[
    box(s*.22,-.058,0,.005,.004,depth,trim),
    box(s*.221,.083,0,.005,.005,depth,trim),
    ...repeat(16,i=>box(s*.222,-.025,(i-7.5)*.041,.004,.012,.026,ink)),
  ]),
  ...repeat(13,i=>box((i-6)*.026,-.084,.229,.013,.002,.21,steel)),
]);
shade(tray,0,-.081,-.07,.42,.64);
const face = group(tray,'Bezel',0,0,depth/2-.006);
batch(face, [casting('bezel',h*1000,'vent',8),
  ...repeat(8,i=>box((i-3.5)*.047,.012,.014,.035,.081,.008,ink)),
  ...repeat(8,i=>box((i-3.5)*.047,.046,.02,.023,.004,.006,mint)),
  ...repeat(8,i=>box((i-3.5)*.047,-.023,.019,.027,.008,.004,steel)),
  box(0,-.077,.009,.42,.004,.005,mint), box(0,.077,.009,.42,.004,.005,mint),
]);
const lid = group(tray,'Lid',0,h/2,0);
batch(lid,[casting('lid',h*1000,depth*1000)],glass);
batch(lid, sides.flatMap(s=>[
  box(s*.219,0,0,.004,.005,depth,trim), box(0,0,s*depth/2,.44,.005,.004,trim),
  ...repeat(12,i=>box(0,.003,s*(.22+i*.012),.36,.002,.003,steel)),
]));
const board = group(tray,'Board',0,-.068,-.071);
batch(board,[casting('board',420,423,'host'),
  ...sides.flatMap(s=>repeat(13,i=>box(s*(.012+i*.009),.002,-.09,.0016,.001,.137,i%3 ? 0x4ab589 : copper))),
]);
batch(group(tray,'CPU',0,-.055,.052),[casting('chip',89,89,33,false)],metal,sides.map(s=>[s*.061,0,0]));
batch(group(tray,'GPU',0,-.054,-.138),[casting('chip',85,137,45,false)],metal,repeat(4,i=>[(i-1.5)*.1,0,0]));
batch(group(tray,'Memory',0,-.038,.052),[casting('dimm')],metal,sides.flatMap(s=>repeat(5,i=>[s*(.122+i*.017),0,0])));
batch(group(tray,'Fans',0,0,.197),[casting('fan'),casting('rotor')],metal,repeat(6,i=>[(i-2.5)*.067,0,0]));
batch(group(tray,'PSU',0,.024,-.311),[casting('psu')],metal,sides.map(s=>[s*.05,0,0]));
batch(group(tray,'NVMe',0,-.033,.315),[casting('drive')],metal,repeat(5,i=>[(i-2)*.08,0,0]));
shade(tray,0,-.107,0,.74,1.13);

// GLTFExporter uses only FileReader.readAsArrayBuffer for texture-free GLB.
globalThis.FileReader ??= class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer();
    this.onloadend();
  }
};
const binary = await new GLTFExporter().parseAsync(scene, { binary: true });
if (binary.byteLength > 3_000_000) throw Error('GLB exceeds 3 MB');
await writeFile(new URL('../../public/hero/dc-zoom.glb', import.meta.url), new Uint8Array(binary));
console.log('dc-zoom.glb', binary.byteLength, 'bytes');
