import * as THREE from 'three';
import { swarmFragment, swarmVertex } from './shaders';

export interface MorphTarget {
  /** n * 3 positions. */
  positions: Float32Array;
  /** n * 3 linear RGB, one colour per particle. */
  colors: Float32Array;
}

const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/**
 * One cloud of n points that reforms into any of its targets.
 *
 * Only two shapes live on the GPU at a time (A → B, positions and colours); the
 * vertex shader does the easing, stagger and swirl. When the target changes
 * mid-flight, `snapshot()` recomputes where every particle currently is (same
 * math as the shader) and uses that as the new start, so nothing ever jumps.
 */
export class ParticleMorph {
  readonly points: THREE.Points;
  readonly material: THREE.ShaderMaterial;
  target = 0;
  duration = 1.8;

  private readonly geometry = new THREE.BufferGeometry();
  private readonly posA: THREE.BufferAttribute;
  private readonly posB: THREE.BufferAttribute;
  private readonly colA: THREE.BufferAttribute;
  private readonly colB: THREE.BufferAttribute;
  private readonly rand: Float32Array;
  private tStart = 0;
  private time = 0;

  constructor(
    private readonly targets: MorphTarget[],
    private readonly count: number,
    intro: { from: Float32Array; delay: number; duration: number },
  ) {
    const dyn = (arr: Float32Array) => new THREE.BufferAttribute(arr, 3).setUsage(THREE.DynamicDrawUsage);
    this.posA = dyn(intro.from.slice());
    this.posB = dyn(targets[0].positions.slice());
    this.colA = dyn(targets[0].colors.slice());
    this.colB = dyn(targets[0].colors.slice());

    this.rand = new Float32Array(count * 4);
    for (let i = 0; i < this.rand.length; i++) this.rand[i] = Math.random();

    this.geometry.setAttribute('position', this.posA);
    this.geometry.setAttribute('posB', this.posB);
    this.geometry.setAttribute('colA', this.colA);
    this.geometry.setAttribute('colB', this.colB);
    this.geometry.setAttribute('aRand', new THREE.BufferAttribute(this.rand, 4));
    this.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);

    this.tStart = intro.delay;
    this.duration = intro.duration;

    this.material = new THREE.ShaderMaterial({
      vertexShader: swarmVertex,
      fragmentShader: swarmFragment,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uT: { value: 0 },
        uTime: { value: 0 },
        uSize: { value: 2.1 },
        uPixelRatio: { value: 1 },
        uPxPerUnit: { value: 40 },
        uBrightness: { value: 0.75 },
        uMotion: { value: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.15 : 1 },
        uAmp: { value: 1 },
        uShockCenter: { value: new THREE.Vector2(1e4, 1e4) },
        uShockStart: { value: -100 },
        uShockR: { value: 3 },
        uOrigin: { value: new THREE.Vector2() },
        uMouse: { value: new THREE.Vector2(1e4, 1e4) },
        uRepelR: { value: 1 },
        uMouseStrength: { value: 0 },
      },
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.points.frustumCulled = false;
  }

  get uniforms() {
    return this.material.uniforms;
  }

  /** 0 → 1 progress of the current reform. */
  get progress() {
    return THREE.MathUtils.clamp((this.time - this.tStart) / this.duration, 0, 1);
  }

  setTarget(index: number) {
    if (index === this.target) return;
    this.target = index;
    this.play(this.targets[index], 1.6);
  }

  /** Reform into any target (not one of the indexed steps), e.g. a frame of an animated scene. */
  play(t: MorphTarget, duration: number) {
    this.snapshot();
    (this.posB.array as Float32Array).set(t.positions);
    (this.colB.array as Float32Array).set(t.colors);
    for (const a of [this.posA, this.posB, this.colA, this.colB]) a.needsUpdate = true;
    this.tStart = this.time;
    this.duration = duration;
  }

  /** Blast particles away from a world point; they spring back over ~2s. */
  shock(x: number, y: number, radius: number) {
    this.uniforms.uShockCenter.value.set(x, y);
    this.uniforms.uShockR.value = radius;
    this.uniforms.uShockStart.value = this.time;
  }

  update(time: number) {
    this.time = time;
    this.uniforms.uTime.value = time;
    this.uniforms.uT.value = this.progress;
  }

  /** Writes each particle's current position (pre-scatter) and colour into the A buffers. */
  private snapshot() {
    const A = this.posA.array as Float32Array;
    const B = this.posB.array as Float32Array;
    const CA = this.colA.array as Float32Array;
    const CB = this.colB.array as Float32Array;
    const R = this.rand;
    const T = this.time;
    const uT = this.progress;
    const motion = (this.uniforms.uMotion.value as number) * (this.uniforms.uAmp.value as number);
    for (let i = 0; i < this.count; i++) {
      const i3 = i * 3;
      const i4 = i * 4;
      const t = Math.min(1, Math.max(0, (uT - R[i4] * 0.4) / 0.6));
      if (t <= 0) continue; // hasn't left yet: still at A
      const e = easeInOutCubic(t);
      let x = A[i3] + (B[i3] - A[i3]) * e;
      let y = A[i3 + 1] + (B[i3 + 1] - A[i3 + 1]) * e;
      let z = A[i3 + 2] + (B[i3 + 2] - A[i3 + 2]) * e;
      const amp = Math.sin(Math.PI * t) * (0.6 + R[i4 + 3] * 1.6) * motion;
      if (amp > 0) {
        // same as the shader: all three use the pre-swirl position
        const sx = Math.sin(R[i4 + 1] * 6.2831 + T * 0.6 + y * 0.45);
        const sy = Math.cos(R[i4 + 2] * 6.2831 + T * 0.5 + x * 0.35);
        const sz = Math.sin(R[i4 + 3] * 6.2831 + T * 0.7) * 1.6;
        x += sx * amp;
        y += sy * amp;
        z += sz * amp;
      }
      A[i3] = x;
      A[i3 + 1] = y;
      A[i3 + 2] = z;
      for (let c = 0; c < 3; c++) CA[i3 + c] += (CB[i3 + c] - CA[i3 + c]) * e;
    }
  }
}
