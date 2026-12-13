import { Color, DirectionalLight, HemisphereLight, MeshPhongMaterial, PerspectiveCamera, Vector3 } from 'three';

// Seconds, aim (m), azimuth, elevation, distance. The optical axis travels
// along the aisle before swinging around to follow the extending rails.
const keys = [
  [0.55, -.46, -.5, .6, 51, 35, 14.95],
  [1.65, -.25, .02, .44, 60, 29, 9.2],
  [2.65, -.27, .01, .04, 78, 13, 4.45],
  [3.4, -.19, -.04, -.04, 60, 7, 2.85],
  [4.15, 0, -.02, -.04, 19, 5, 2.24],
  [4.95, 0, -.04, .21, 29, 12, 1.94],
  [5.9, 0, 0, .64, 51, 22, 1.98],
  [7.6, 0, .064, .64, 48, 24, 2.64],
];
const ramp = (t, start, end) => {
  const x = Math.max(0, Math.min(1, (t-start)/(end-start)));
  return x*x*(3-2*x);
};
function track(t, col) {
  const i = keys.findIndex(k => t < k[0]);
  if (i < 0) return keys.at(-1)[col];
  if (!i) return keys[0][col];
  const a = keys[i-1], b = keys[i];
  const span = b[0]-a[0], x = (t-a[0])/span;
  const speed = j => {
    const l = keys[j-1], r = keys[j+1];
    return l && r ? (r[col]-l[col])/(r[0]-l[0]) : 0;
  };
  return a[col]+(b[col]-a[col])*x*x*(3-2*x)
    + span*x*(1-x)*((1-x)*speed(i-1)-x*speed(i));
}

// Offsets from the installed positions, in server coordinates.
const offsets = {
  Lid: [0, .409, -.035], Board: [0, .135, 0], GPU: [.045, .327, -.042],
  CPU: [-.112, .306, .007], Memory: [-.256, .19, .073],
  Fans: [0, .128, .155], NVMe: [.064, .074, .26], PSU: [.333, .165, -.067],
  Bezel: [0, -.128, .006],
};
export const labels = [
  // Name, left/right, screen height in %, local attachment point
  ['Lid', -1, 10, [-.216,0,.32]], ['CPU', -1, 27, [-.06,.04,0]],
  ['Memory', -1, 40, [-.19,.014,0]], ['Fans', -1, 53, [-.167,0,.022]],
  ['NVMe', -1, 75, [0,0,.07]], ['GPU', 1, 27, [.15,.05,0]],
  ['PSU', 1, 49, [.05,.019,.04]], ['Board', 1, 63, [.208,0,0]],
];

export function prepare(scene) {
  const get = name => scene.getObjectByName(name);
  const camera = new PerspectiveCamera(29, 1.25, .025, 35);
  const aim = new Vector3();
  const light = (color, power, x,y,z) => {
    const l = new DirectionalLight(color, power);
    l.position.set(x,y,z);
    scene.add(l);
  };
  scene.add(new HemisphereLight(0xe4f6ff, 0x829694, 1.42));
  light(0xfff5e5, 2.1, -3, 5, 4);
  light(0xa6ffdc, 2.4, 2, 2, -4);

  const server = get('Server'), door = get('Door');
  const rest = server.position.z;
  const parts = Object.entries(offsets).map(([name, offset]) => {
    const part = get(name);
    return { part, start: part.position.clone(), delta: new Vector3(...offset) };
  });
  // Independent finishes for each cutaway. Leave the geometry buffers shared.
  function finish(name) {
    const root = get(name);
    const materials = new Map();
    root.traverse(obj => {
      if (!obj.isMesh) return;
      const source = obj.material;
      if (!materials.has(source)) {
        const glass = source.name === 'Glass';
        const material = source.name === 'Shadow' ? source.clone() : new MeshPhongMaterial({
          name: source.name, vertexColors: true, transparent: glass, opacity: source.opacity,
          specular: new Color(glass ? 0xb3ffef : 0x45535b), shininess: glass ? 20 : 32,
        });
        material.depthWrite = !source.transparent;
        materials.set(source, material);
      }
      obj.material = materials.get(source);
    });
    return alpha => {
      root.visible = alpha > 0;
      for (const [source, material] of materials) {
        const blended = source.transparent || alpha < 1;
        if (material.transparent !== blended) {
          material.transparent = blended;
          material.needsUpdate = true; // Three compiles opaque shaders with alpha fixed at one.
        }
        material.opacity = source.opacity * alpha;
      }
    };
  }
  const rear = finish('RowB'), hall = ['Floor','CRAH','RowA','Door'].map(finish);
  finish('Server');
  return {
    camera,
    pose(seconds) {
      const t = seconds % 17;
      const time = Math.min(t,17-t);
      aim.set(track(time,1),track(time,2),track(time,3));
      const yaw = track(time,4)*Math.PI/180, pitch = track(time,5)*Math.PI/180;
      camera.position.setFromSphericalCoords(track(time,6), Math.PI/2-pitch, yaw).add(aim);
      camera.lookAt(aim);
      camera.updateMatrixWorld();
      rear(1-ramp(time, 2.67, 3.32));
      for (const fade of hall) fade(1-ramp(time, 4.67, 5.79));
      door.rotation.y = -1.78*ramp(time, 3.68, 4.6);
      server.position.z = rest+(.64-rest)*ramp(time,4.42,5.93);
      for (const { part, start, delta } of parts) {
        const begin = part.name === 'Lid' ? 5.7 : part.name === 'Board' ? 6.24 : 5.99;
        part.position.copy(start).addScaledVector(delta, ramp(time, begin, 7.55));
      }
      scene.updateMatrixWorld();
      return ramp(time, 7.15, 7.62);
    },
    anchor(name, point) {
      return new Vector3(...point).applyMatrix4(get(name).matrixWorld).project(camera);
    },
  };
}
