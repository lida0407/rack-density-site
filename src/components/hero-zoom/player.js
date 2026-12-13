import { WebGLRenderer } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { labels, prepare } from './scene.js';

function callouts(root, anchor) {
  const panel = root.querySelector('.labels');
  const svg = panel.querySelector('svg');
  const leaders = labels.map(([name, side, top, point]) => {
    const label = document.createElement('span');
    label.textContent = name;
    label.style.top = top+'%';
    label.style[side < 0 ? 'right' : 'left'] = '85%';
    panel.append(label);
    const line = document.createElementNS(svg.namespaceURI, 'path');
    line.setAttribute('stroke', 'currentColor');
    line.setAttribute('vector-effect', 'non-scaling-stroke');
    const dot = document.createElementNS(svg.namespaceURI, 'circle');
    dot.setAttribute('fill', 'currentColor');
    dot.setAttribute('r', '3.5');
    svg.append(line, dot);
    return () => {
      const p = anchor(name, point);
      const x = (1+p.x)*375, y = (1-p.y)*300;
      const start = 375 + side*251;
      line.setAttribute('d', `M${start} ${top*6} H${start-side*24} L${x} ${y}`);
      dot.setAttribute('cx', x);
      dot.setAttribute('cy', y);
    };
  });
  let previous = 0;
  return alpha => {
    if (previous === alpha) return;
    previous = alpha;
    panel.style.opacity = alpha;
    if (alpha) leaders.forEach(update => update());
  };
}

export async function createPlayer(root, context) {
  const canvas = root.querySelector('canvas');
  const { scene } = await new GLTFLoader().loadAsync(root.dataset.model);
  const { camera, pose, anchor } = prepare(scene);
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearColor(0, 0);
  const annotate = callouts(root, anchor);
  let frame = 0, elapsed = 0, last, phone;
  function draw() {
    annotate(pose(elapsed));
    renderer.render(scene, camera);
  }
  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    phone = width <= 500 || matchMedia('(max-width: 930px) and (pointer: coarse)').matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, phone ? 1.5 : 2));
    renderer.setSize(width, height, false);
    scene.getObjectByName('FrontsB').visible = !phone;
    draw();
  }
  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (last !== undefined && now-last < (phone ? 31 : 15)) return;
    if (last !== undefined) elapsed += Math.min(now-last, 100)/1000;
    last = now;
    draw();
  }
  const observer = new ResizeObserver(resize);
  return {
    start() {
      if (frame) return;
      resize();
      observer.observe(canvas);
      frame = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      frame = 0;
      last = undefined;
    },
  };
}
