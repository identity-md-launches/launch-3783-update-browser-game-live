// The last step of the picture: a colour grade for a wet city at night.
// Cool shadows and warm lamplight, a lens vignette, a little fringing at the
// edges of the glass, and film grain. A hit drains the colour for a moment.
// It runs after the output pass, so it works on the final sRGB image.
import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const vertexShader = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const fragmentShader = /* glsl */ `
uniform sampler2D tDiffuse;
uniform vec2 uRes;
uniform float uTime;
uniform float uGrain;
uniform float uHurt;
uniform float uFringe;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 c = vUv - 0.5;
  vec2 a = c * vec2(uRes.x / uRes.y, 1.0);
  float r2 = dot(a, a);
  float shift = (uFringe + uHurt * 0.004) * r2 * 3.0;
  vec3 col;
  col.r = texture2D(tDiffuse, vUv + c * shift).r;
  col.g = texture2D(tDiffuse, vUv).g;
  col.b = texture2D(tDiffuse, vUv - c * shift).b;
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  // Split tone: teal in the shadows, sodium amber in the highlights.
  col += vec3(-0.012, 0.006, 0.03) * (1.0 - l) + vec3(0.035, 0.012, -0.025) * smoothstep(0.35, 1.0, l);
  col = mix(vec3(l), col, 1.1 - uHurt * 0.6);
  // Lens vignette.
  col *= mix(0.62, 1.0, smoothstep(0.95, 0.12, r2));
  col += (hash(vUv * uRes + uTime) - 0.5) * uGrain;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;

export interface Grade {
  pass: ShaderPass;
  /** Per frame: the drawing size, the clock, how hurt the courier is (0..1), and whether motion is reduced. */
  update(width: number, height: number, time: number, hurt: number, reducedMotion: boolean): void;
}

export function createGrade(): Grade {
  const tDiffuse: { value: THREE.Texture | null } = { value: null };
  const uniforms = {
    tDiffuse,
    uRes: { value: new THREE.Vector2(1280, 720) },
    uTime: { value: 0 },
    uGrain: { value: 0.035 },
    uHurt: { value: 0 },
    uFringe: { value: 0.0012 },
  };
  const pass = new ShaderPass(new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader }));
  return {
    pass,
    update(width, height, time, hurt, reducedMotion) {
      uniforms.uRes.value.set(width, height);
      // Reduced motion: the grain holds still and a hit does not smear the edges.
      uniforms.uTime.value = reducedMotion ? 0 : (time * 60) % 1000;
      uniforms.uHurt.value = reducedMotion ? 0 : Math.min(1, hurt);
    },
  };
}
