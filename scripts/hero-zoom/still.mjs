// Browser-free supersampled CPU render of the same GLB, lens and opening pose.
// Pass a time in seconds and a local PNG path to inspect other poses.
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { Color, Matrix4, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import sharp from 'sharp';
import { prepare } from '../../src/components/hero-zoom/scene.js';

const asset = name => new URL('../../public/hero/'+name, import.meta.url);
const output = asset('dc-zoom-still.webp');
const missingOnly = process.argv[2] === '--if-missing';
if (missingOnly && existsSync(output)) process.exit(0);
const glb = await readFile(asset('dc-zoom.glb'));
const { scene } = await new GLTFLoader().parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.length), '');
const { camera, pose } = prepare(scene);
pose(missingOnly ? 0 : Number(process.argv[2] ?? 0));
const debug = process.argv[3];
const width = debug ? 1500 : 3000, height = width*.8;
const pixels = Buffer.alloc(width*height*4);
const depth = new Float32Array(width*height).fill(Infinity);
const clip = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
const lights = scene.children.filter(l=>l.isDirectionalLight);
const ambient = scene.children.find(l=>l.isHemisphereLight);
const p = new Vector3(), n = new Vector3(), eye = new Vector3(), half = new Vector3();
const c = new Color(), diffuse = new Color(), spec = new Color();
function draw(mesh, world) {
  const { material: m, geometry: g } = mesh;
  const { position, normal, color } = g.attributes;
  const vertices = [];
  for (let i=0; i<position.count; i++) {
    p.fromBufferAttribute(position,i).applyMatrix4(world);
    c.fromBufferAttribute(color,i);
    if (!m.isMeshBasicMaterial) {
      n.fromBufferAttribute(normal,i).transformDirection(world);
      eye.subVectors(camera.position,p).normalize();
      diffuse.copy(ambient.groundColor).lerp(ambient.color,.5+.5*n.y).multiplyScalar(ambient.intensity/Math.PI);
      spec.setScalar(0);
      for (const l of lights) {
        const direction = l.position.clone().normalize();
        const strength = l.intensity*Math.max(0, direction.dot(n))/Math.PI;
        diffuse.add(l.color.clone().multiplyScalar(strength));
        half.copy(direction).add(eye).normalize();
        spec.add(l.color.clone().multiplyScalar(strength*(m.shininess+2)*.125*Math.max(0,half.dot(n))**m.shininess));
      }
      c.multiply(diffuse).add(spec.multiply(m.specular));
    }
    c.convertLinearToSRGB();
    p.applyMatrix4(clip);
    vertices.push({ x:(p.x+1)*width/2, y:(1-p.y)*height/2, z:p.z,
      rgb:[c.r,c.g,c.b].map(v=>Math.min(255,v*255)), alpha:m.opacity*(color.itemSize===4 ? color.getW(i) : 1) });
  }
  const idx = g.index.array;
  for (let i=0; i<idx.length; i+=3) {
    const a=vertices[idx[i]], b=vertices[idx[i+1]], c=vertices[idx[i+2]];
    const bx=b.x-a.x, by=b.y-a.y, cx=c.x-a.x, cy=c.y-a.y;
    const det=bx*cy-cx*by;
    if (det>=0 || Math.max(a.z,b.z,c.z)>1) continue;
    const left=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x))), right=Math.min(width,Math.ceil(Math.max(a.x,b.x,c.x)));
    const top=Math.max(0,Math.floor(Math.min(a.y,b.y,c.y))), bottom=Math.min(height,Math.ceil(Math.max(a.y,b.y,c.y)));
    for (let y=top; y<bottom; y++) for (let x=left; x<right; x++) {
      const dx=x+.5-a.x, dy=y+.5-a.y;
      const v=(dx*cy-dy*cx)/det, w=(dy*bx-dx*by)/det, u=1-v-w;
      if (u<0 || v<0 || w<0) continue;
      const k=y*width+x, z=a.z*u+b.z*v+c.z*w;
      if (z>depth[k]) continue;
      if (m.depthWrite) depth[k]=z;
      const alpha=a.alpha*u+b.alpha*v+c.alpha*w;
      if (!alpha) continue;
      const behind=pixels[k*4+3]/255*(1-alpha);
      for (let j=0; j<3; j++) {
        const value=a.rgb[j]*u+b.rgb[j]*v+c.rgb[j]*w;
        pixels[k*4+j]=Math.round((value*alpha + pixels[k*4+j]*behind)/(alpha+behind));
      }
      pixels[k*4+3]=Math.round(255*(alpha+behind));
    }
  }
}
const meshes=[];
scene.traverseVisible(obj=>{ if (obj.isMesh) meshes.push(obj); });
for (const mesh of meshes.sort((a,b)=>a.material.transparent-b.material.transparent)) {
  if (!mesh.isInstancedMesh) draw(mesh,mesh.matrixWorld);
  else for (let i=0; i<mesh.count; i++) {
    const matrix=new Matrix4();
    mesh.getMatrixAt(i,matrix);
    draw(mesh,matrix.premultiply(mesh.matrixWorld));
  }
}
const image=sharp(pixels,{raw:{width,height,channels:4}}).resize(width/2);
if (debug) await image.flatten({background:'#080a09'}).png().toFile(debug);
else await image.webp({quality:86,alphaQuality:85}).toFile(fileURLToPath(output));
