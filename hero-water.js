(() => {
  'use strict';

  const FULLSCREEN_VERTEX = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `;

  const WAVE_FRAGMENT = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uState;
    uniform vec2 uTexel;
    uniform vec2 uDrop;
    uniform vec2 uDropPrev;
    uniform float uDropRadius;
    uniform float uDropStrength;
    uniform float uDropTrail;
    uniform float uAspect;
    uniform float uDamping;

    float decodeHeight(vec2 uv) {
      return texture2D(uState, clamp(uv, vec2(0.0), vec2(1.0))).r * 2.0 - 1.0;
    }

    float segmentDistance(vec2 point, vec2 start, vec2 end) {
      vec2 segment = end - start;
      float lengthSquared = max(dot(segment, segment), 0.000001);
      float amount = clamp(dot(point - start, segment) / lengthSquared, 0.0, 1.0);
      return length(point - (start + segment * amount));
    }

    void main() {
      vec4 state = texture2D(uState, vUv);
      float current = state.r * 2.0 - 1.0;
      float previous = state.g * 2.0 - 1.0;
      float leftHeight = decodeHeight(vUv - vec2(uTexel.x, 0.0));
      float rightHeight = decodeHeight(vUv + vec2(uTexel.x, 0.0));
      float downHeight = decodeHeight(vUv - vec2(0.0, uTexel.y));
      float upHeight = decodeHeight(vUv + vec2(0.0, uTexel.y));
      float nextHeight = ((leftHeight + rightHeight + downHeight + upHeight) * 0.5 - previous) * uDamping;
      // A small current-state blend behaves like viscosity and removes the brittle trampoline edge.
      nextHeight = mix(nextHeight, current, 0.035);

      float distanceToDrop = distance(vUv, uDrop);
      float radialDrop = 1.0 - smoothstep(0.0, uDropRadius, distanceToDrop);
      radialDrop = 0.5 - 0.5 * cos(radialDrop * 3.14159265);

      // The reference interaction injects a continuous mouse segment, not isolated circles.
      // Aspect-corrected segment stamping turns pointer motion into a silky connected wake.
      vec2 aspectScale = vec2(uAspect, 1.0);
      vec2 point = vUv * aspectScale;
      vec2 trailStart = uDropPrev * aspectScale;
      vec2 trailEnd = uDrop * aspectScale;
      float trailDistance = segmentDistance(point, trailStart, trailEnd);
      float trailDrop = 1.0 - smoothstep(uDropRadius * 0.18, uDropRadius, trailDistance);
      trailDrop = trailDrop * trailDrop * (3.0 - 2.0 * trailDrop);
      vec2 trailDirection = normalize(trailEnd - trailStart + vec2(0.00001, 0.0));
      vec2 trailNormal = vec2(-trailDirection.y, trailDirection.x);
      float trailSide = clamp(dot(point - trailEnd, trailNormal) / max(uDropRadius, 0.0001), -1.0, 1.0);
      float previousHead = 1.0 - smoothstep(0.0, uDropRadius * 1.25, distance(vUv, uDropPrev));
      float flowDrop = trailDrop * (0.78 + trailSide * 0.22) - previousHead * 0.12;
      float drop = mix(radialDrop, flowDrop, uDropTrail);
      nextHeight += drop * uDropStrength;
      nextHeight = clamp(nextHeight, -0.42, 0.42);

      gl_FragColor = vec4(nextHeight * 0.5 + 0.5, current * 0.5 + 0.5, 0.0, 1.0);
    }
  `;

  const FLUID_VELOCITY_FRAGMENT = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uVelocity;
    uniform vec2 uTexel;
    uniform vec2 uMouse;
    uniform vec2 uPrevMouse;
    uniform vec2 uMouseVelocity;
    uniform float uMouseRadius;
    uniform float uForce;
    uniform float uViscosity;
    uniform float uInject;
    uniform float uAspect;

    vec2 decodeVelocity(vec4 packed) {
      return packed.rg * 2.0 - 1.0;
    }

    vec4 encodeVelocity(vec2 velocity) {
      return vec4(clamp(velocity * 0.5 + 0.5, 0.0, 1.0), 0.0, 1.0);
    }

    float segmentDistance(vec2 point, vec2 start, vec2 end) {
      vec2 segment = end - start;
      float lengthSquared = max(dot(segment, segment), 0.000001);
      float amount = clamp(dot(point - start, segment) / lengthSquared, 0.0, 1.0);
      return length(point - (start + segment * amount));
    }

    void main() {
      vec2 velocity = decodeVelocity(texture2D(uVelocity, vUv));
      vec2 backtrace = clamp(vUv - velocity * uTexel * 8.0, vec2(0.002), vec2(0.998));
      velocity = decodeVelocity(texture2D(uVelocity, backtrace));

      vec2 aspectScale = vec2(uAspect, 1.0);
      float distanceToStroke = segmentDistance(vUv * aspectScale, uPrevMouse * aspectScale, uMouse * aspectScale);
      float mask = 1.0 - smoothstep(uMouseRadius * 0.2, uMouseRadius, distanceToStroke);
      mask = mask * mask * (3.0 - 2.0 * mask);
      vec2 impulse = uMouseVelocity * uForce;
      float impulseLength = length(impulse);
      if (impulseLength > 0.24) impulse *= 0.24 / impulseLength;
      velocity += impulse * mask * uInject;
      velocity *= uViscosity;
      velocity = clamp(velocity, vec2(-0.32), vec2(0.32));
      gl_FragColor = encodeVelocity(velocity);
    }
  `;

  const FLUID_DIVERGENCE_FRAGMENT = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uVelocity;
    uniform vec2 uTexel;
    vec2 decodeVelocity(vec4 packed) { return packed.rg * 2.0 - 1.0; }
    void main() {
      float left = decodeVelocity(texture2D(uVelocity, vUv - vec2(uTexel.x, 0.0))).x;
      float right = decodeVelocity(texture2D(uVelocity, vUv + vec2(uTexel.x, 0.0))).x;
      float down = decodeVelocity(texture2D(uVelocity, vUv - vec2(0.0, uTexel.y))).y;
      float up = decodeVelocity(texture2D(uVelocity, vUv + vec2(0.0, uTexel.y))).y;
      float divergence = clamp((right - left + up - down) * 0.5, -0.5, 0.5);
      gl_FragColor = vec4(divergence * 0.5 + 0.5, 0.0, 0.0, 1.0);
    }
  `;

  const FLUID_PRESSURE_FRAGMENT = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uPressure;
    uniform sampler2D uDivergence;
    uniform vec2 uTexel;
    float decodeScalar(vec4 packed) { return packed.r * 2.0 - 1.0; }
    void main() {
      float left = decodeScalar(texture2D(uPressure, vUv - vec2(uTexel.x, 0.0)));
      float right = decodeScalar(texture2D(uPressure, vUv + vec2(uTexel.x, 0.0)));
      float down = decodeScalar(texture2D(uPressure, vUv - vec2(0.0, uTexel.y)));
      float up = decodeScalar(texture2D(uPressure, vUv + vec2(0.0, uTexel.y)));
      float divergence = decodeScalar(texture2D(uDivergence, vUv));
      float pressure = clamp((left + right + down + up - divergence) * 0.25, -0.5, 0.5);
      gl_FragColor = vec4(pressure * 0.5 + 0.5, 0.0, 0.0, 1.0);
    }
  `;

  const FLUID_PROJECT_FRAGMENT = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uVelocity;
    uniform sampler2D uPressure;
    uniform vec2 uTexel;
    vec2 decodeVelocity(vec4 packed) { return packed.rg * 2.0 - 1.0; }
    float decodeScalar(vec4 packed) { return packed.r * 2.0 - 1.0; }
    void main() {
      float left = decodeScalar(texture2D(uPressure, vUv - vec2(uTexel.x, 0.0)));
      float right = decodeScalar(texture2D(uPressure, vUv + vec2(uTexel.x, 0.0)));
      float down = decodeScalar(texture2D(uPressure, vUv - vec2(0.0, uTexel.y)));
      float up = decodeScalar(texture2D(uPressure, vUv + vec2(0.0, uTexel.y)));
      vec2 velocity = decodeVelocity(texture2D(uVelocity, vUv));
      velocity -= vec2(right - left, up - down) * 0.5;
      velocity = clamp(velocity, vec2(-0.32), vec2(0.32));
      gl_FragColor = vec4(velocity * 0.5 + 0.5, 0.0, 1.0);
    }
  `;

  const REFRACTION_FRAGMENT = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uScene;
    uniform sampler2D uWave;
    uniform sampler2D uFluid;
    uniform vec2 uWaveTexel;
    uniform float uStrength;
    uniform float uFluidStrength;
    uniform float uTime;

    float waveHeight(vec2 uv) {
      return texture2D(uWave, clamp(uv, vec2(0.002), vec2(0.998))).r * 2.0 - 1.0;
    }

    void main() {
      float leftHeight = waveHeight(vUv - vec2(uWaveTexel.x, 0.0));
      float rightHeight = waveHeight(vUv + vec2(uWaveTexel.x, 0.0));
      float downHeight = waveHeight(vUv - vec2(0.0, uWaveTexel.y));
      float upHeight = waveHeight(vUv + vec2(0.0, uWaveTexel.y));
      vec2 closeSlope = vec2(leftHeight - rightHeight, downHeight - upHeight);
      float wideLeft = waveHeight(vUv - vec2(uWaveTexel.x * 2.5, 0.0));
      float wideRight = waveHeight(vUv + vec2(uWaveTexel.x * 2.5, 0.0));
      float wideDown = waveHeight(vUv - vec2(0.0, uWaveTexel.y * 2.5));
      float wideUp = waveHeight(vUv + vec2(0.0, uWaveTexel.y * 2.5));
      vec2 wideSlope = vec2(wideLeft - wideRight, wideDown - wideUp) * 0.46;
      vec2 slope = mix(closeSlope, wideSlope, 0.42);
      float slopeEnergy = smoothstep(0.002, 0.115, length(slope));
      vec2 fluidVelocity = texture2D(uFluid, vUv).rg * 2.0 - 1.0;
      float fluidSpeed = length(fluidVelocity);
      float fluidEnergy = smoothstep(0.002, 0.19, fluidSpeed);
      vec2 fluidDirection = fluidVelocity / max(fluidSpeed, 0.0001);
      vec2 fluidRefraction = -fluidDirection * uFluidStrength * fluidEnergy;
      vec2 refraction = slope * uStrength * mix(0.72, 1.08, slopeEnergy) + fluidRefraction;

      vec2 redUv = clamp(vUv + refraction * 1.035, vec2(0.002), vec2(0.998));
      vec2 greenUv = clamp(vUv + refraction, vec2(0.002), vec2(0.998));
      vec2 blueUv = clamp(vUv + refraction * 0.965, vec2(0.002), vec2(0.998));
      vec3 sceneColor = vec3(
        texture2D(uScene, redUv).r,
        texture2D(uScene, greenUv).g,
        texture2D(uScene, blueUv).b
      );

      float height = waveHeight(vUv);
      float curvature = abs(leftHeight + rightHeight + downHeight + upHeight - height * 4.0);
      float ridge = smoothstep(0.008, 0.09, curvature);
      float highlight = pow(clamp(dot(normalize(vec3(slope * 8.0, 1.0)), normalize(vec3(-0.36, 0.56, 1.0))), 0.0, 1.0), 9.0);
      float silk = sin((vUv.x * 1.55 + vUv.y) * 9.0 + uTime * 0.14 + height * 7.0) * 0.5 + 0.5;
      vec3 waterLight = mix(vec3(0.18, 0.31, 0.72), vec3(0.64, 0.95, 1.0), silk);
      sceneColor += waterLight * slopeEnergy * 0.12;
      sceneColor += vec3(0.82, 0.97, 1.0) * highlight * slopeEnergy * 0.23;
      sceneColor += vec3(0.42, 0.68, 0.92) * ridge * 0.045;
      vec3 flowLight = mix(vec3(0.46, 0.76, 1.0), vec3(0.76, 0.58, 1.0), silk);
      sceneColor += flowLight * fluidEnergy * 0.085;

      gl_FragColor = vec4(sceneColor, 1.0);
    }
  `;

  class HeroWaterRipple {
    constructor(renderer, THREE, options = {}) {
      this.renderer = renderer;
      this.THREE = THREE;
      this.enabled = Boolean(renderer && THREE);
      this.reducedMotion = Boolean(options.reducedMotion);
      this.readbackEnabled = options.readback !== false;
      this.baseWaveWidth = Number(options.waveWidth) || 0;
      this.baseFluidWidth = Number(options.fluidWidth) || 0;
      this.sceneScale = Math.max(0.6, Math.min(1, Number(options.sceneScale) || 1));
      this.refractionStrength = Number(options.strength) || 0.16;
      this.fluidStrength = Number(options.fluidStrength) || 0.022;
      this.fluidForce = Number(options.fluidForce) || 36;
      this.fluidViscosity = Math.max(0.965, Math.min(0.9995, Number(options.fluidViscosity) || 0.9985));
      this.pressureIterations = Math.max(1, Math.min(4, Number(options.pressureIterations) || 2));
      // A slightly under-damped field reads as viscous silk: ripples remain visible,
      // but adjacent waves merge instead of snapping like a trampoline.
      this.damping = Math.max(0.94, Math.min(0.995, Number(options.damping) || 0.979));
      this.readbackInterval = Math.max(42, Number(options.readbackInterval) || 64);
      this.drops = [];
      this.readback = null;
      this.readbackAvailable = true;
      this.lastReadbackAt = 0;
      this.lastFrameAt = performance.now();
      this.accumulator = 0;
      this.lastAmbientAt = performance.now();
      this.waveWidth = 0;
      this.waveHeight = 0;
      this.front = null;
      this.back = null;
      this.sceneTarget = null;
      this.fluidWidth = 0;
      this.fluidHeight = 0;
      this.fluidFront = null;
      this.fluidBack = null;
      this.pressureFront = null;
      this.pressureBack = null;
      this.divergenceTarget = null;

      if (!this.enabled) return;
      this.fullscreenCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      this.fullscreenGeometry = new THREE.PlaneGeometry(2, 2);
      this.simulationScene = new THREE.Scene();
      this.outputScene = new THREE.Scene();
      this.velocityScene = new THREE.Scene();
      this.divergenceScene = new THREE.Scene();
      this.pressureScene = new THREE.Scene();
      this.projectScene = new THREE.Scene();
      this.simulationMaterial = new THREE.ShaderMaterial({
        vertexShader: FULLSCREEN_VERTEX,
        fragmentShader: WAVE_FRAGMENT,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uState: { value: null },
          uTexel: { value: new THREE.Vector2(1, 1) },
          uDrop: { value: new THREE.Vector2(-10, -10) },
          uDropPrev: { value: new THREE.Vector2(-10, -10) },
          uDropRadius: { value: 0.03 },
          uDropStrength: { value: 0 },
          uDropTrail: { value: 0 },
          uAspect: { value: 1 },
          uDamping: { value: this.damping }
        }
      });
      this.outputMaterial = new THREE.ShaderMaterial({
        vertexShader: FULLSCREEN_VERTEX,
        fragmentShader: REFRACTION_FRAGMENT,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uScene: { value: null },
          uWave: { value: null },
          uFluid: { value: null },
          uWaveTexel: { value: new THREE.Vector2(1, 1) },
          uStrength: { value: this.refractionStrength },
          uFluidStrength: { value: this.fluidStrength },
          uTime: { value: 0 }
        }
      });
      this.velocityMaterial = new THREE.ShaderMaterial({
        vertexShader: FULLSCREEN_VERTEX,
        fragmentShader: FLUID_VELOCITY_FRAGMENT,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uVelocity: { value: null },
          uTexel: { value: new THREE.Vector2(1, 1) },
          uMouse: { value: new THREE.Vector2(-10, -10) },
          uPrevMouse: { value: new THREE.Vector2(-10, -10) },
          uMouseVelocity: { value: new THREE.Vector2(0, 0) },
          uMouseRadius: { value: 0.02 },
          uForce: { value: this.fluidForce },
          uViscosity: { value: this.fluidViscosity },
          uInject: { value: 0 },
          uAspect: { value: 1 }
        }
      });
      this.divergenceMaterial = new THREE.ShaderMaterial({
        vertexShader: FULLSCREEN_VERTEX,
        fragmentShader: FLUID_DIVERGENCE_FRAGMENT,
        depthTest: false,
        depthWrite: false,
        uniforms: { uVelocity: { value: null }, uTexel: { value: new THREE.Vector2(1, 1) } }
      });
      this.pressureMaterial = new THREE.ShaderMaterial({
        vertexShader: FULLSCREEN_VERTEX,
        fragmentShader: FLUID_PRESSURE_FRAGMENT,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uPressure: { value: null },
          uDivergence: { value: null },
          uTexel: { value: new THREE.Vector2(1, 1) }
        }
      });
      this.projectMaterial = new THREE.ShaderMaterial({
        vertexShader: FULLSCREEN_VERTEX,
        fragmentShader: FLUID_PROJECT_FRAGMENT,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uVelocity: { value: null },
          uPressure: { value: null },
          uTexel: { value: new THREE.Vector2(1, 1) }
        }
      });
      this.simulationScene.add(new THREE.Mesh(this.fullscreenGeometry, this.simulationMaterial));
      this.outputScene.add(new THREE.Mesh(this.fullscreenGeometry, this.outputMaterial));
      this.velocityScene.add(new THREE.Mesh(this.fullscreenGeometry, this.velocityMaterial));
      this.divergenceScene.add(new THREE.Mesh(this.fullscreenGeometry, this.divergenceMaterial));
      this.pressureScene.add(new THREE.Mesh(this.fullscreenGeometry, this.pressureMaterial));
      this.projectScene.add(new THREE.Mesh(this.fullscreenGeometry, this.projectMaterial));
      this.resize(window.innerWidth, window.innerHeight);
    }

    makeWaveTarget(width, height) {
      const THREE = this.THREE;
      return new THREE.WebGLRenderTarget(width, height, {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
        type: THREE.UnsignedByteType,
        depthBuffer: false,
        stencilBuffer: false
      });
    }

    resetWaveTargets() {
      const THREE = this.THREE;
      const previousTarget = this.renderer.getRenderTarget();
      const previousColor = new THREE.Color();
      this.renderer.getClearColor(previousColor);
      const previousAlpha = this.renderer.getClearAlpha();
      this.renderer.setClearColor(0x808000, 1);
      this.renderer.setRenderTarget(this.front);
      this.renderer.clear(true, true, true);
      this.renderer.setRenderTarget(this.back);
      this.renderer.clear(true, true, true);
      this.renderer.setRenderTarget(previousTarget);
      this.renderer.setClearColor(previousColor, previousAlpha);
    }

    resetFluidTargets() {
      if (!this.fluidFront) return;
      const THREE = this.THREE;
      const previousTarget = this.renderer.getRenderTarget();
      const previousColor = new THREE.Color();
      this.renderer.getClearColor(previousColor);
      const previousAlpha = this.renderer.getClearAlpha();
      this.renderer.setClearColor(0x808000, 1);
      [this.fluidFront, this.fluidBack, this.pressureFront, this.pressureBack, this.divergenceTarget].forEach(target => {
        this.renderer.setRenderTarget(target);
        this.renderer.clear(true, true, true);
      });
      this.renderer.setRenderTarget(previousTarget);
      this.renderer.setClearColor(previousColor, previousAlpha);
    }

    resize(width, height) {
      if (!this.enabled) return;
      const aspect = Math.max(0.7, width / Math.max(1, height));
      const nextWidth = this.baseWaveWidth || (width < 700 ? 112 : 192);
      const nextHeight = Math.max(72, Math.min(144, Math.round(nextWidth / aspect)));
      const nextFluidWidth = this.baseFluidWidth || (width < 700 ? 128 : 224);
      const nextFluidHeight = nextFluidWidth;
      const drawingSize = this.renderer.getDrawingBufferSize(new this.THREE.Vector2());
      const sceneWidth = Math.max(1, Math.round(drawingSize.x * this.sceneScale));
      const sceneHeight = Math.max(1, Math.round(drawingSize.y * this.sceneScale));

      if (this.sceneTarget) this.sceneTarget.setSize(sceneWidth, sceneHeight);
      else this.sceneTarget = new this.THREE.WebGLRenderTarget(sceneWidth, sceneHeight, {
        minFilter: this.THREE.LinearFilter,
        magFilter: this.THREE.LinearFilter,
        format: this.THREE.RGBAFormat,
        depthBuffer: true,
        stencilBuffer: false
      });

      if (nextWidth !== this.waveWidth || nextHeight !== this.waveHeight) {
        this.front?.dispose();
        this.back?.dispose();
        this.waveWidth = nextWidth;
        this.waveHeight = nextHeight;
        this.front = this.makeWaveTarget(nextWidth, nextHeight);
        this.back = this.makeWaveTarget(nextWidth, nextHeight);
        this.readback = new Uint8Array(nextWidth * nextHeight * 4);
        this.simulationMaterial.uniforms.uTexel.value.set(1 / nextWidth, 1 / nextHeight);
        this.outputMaterial.uniforms.uWaveTexel.value.set(1 / nextWidth, 1 / nextHeight);
        this.resetWaveTargets();
      }
      this.simulationMaterial.uniforms.uAspect.value = aspect;

      if (nextFluidWidth !== this.fluidWidth || nextFluidHeight !== this.fluidHeight) {
        [this.fluidFront, this.fluidBack, this.pressureFront, this.pressureBack, this.divergenceTarget].forEach(target => target?.dispose());
        this.fluidWidth = nextFluidWidth;
        this.fluidHeight = nextFluidHeight;
        this.fluidFront = this.makeWaveTarget(nextFluidWidth, nextFluidHeight);
        this.fluidBack = this.makeWaveTarget(nextFluidWidth, nextFluidHeight);
        this.pressureFront = this.makeWaveTarget(nextFluidWidth, nextFluidHeight);
        this.pressureBack = this.makeWaveTarget(nextFluidWidth, nextFluidHeight);
        this.divergenceTarget = this.makeWaveTarget(nextFluidWidth, nextFluidHeight);
        const fluidTexel = new this.THREE.Vector2(1 / nextFluidWidth, 1 / nextFluidHeight);
        this.velocityMaterial.uniforms.uTexel.value.copy(fluidTexel);
        this.divergenceMaterial.uniforms.uTexel.value.copy(fluidTexel);
        this.pressureMaterial.uniforms.uTexel.value.copy(fluidTexel);
        this.projectMaterial.uniforms.uTexel.value.copy(fluidTexel);
        this.resetFluidTargets();
      }
      this.velocityMaterial.uniforms.uAspect.value = aspect;
    }

    inject(u, v, strength = 0.045, radius = 0.032, options = {}) {
      if (!this.enabled || this.reducedMotion) return;
      const previousU = Number.isFinite(options.previousU) ? options.previousU : u;
      const previousV = Number.isFinite(options.previousV) ? options.previousV : v;
      this.drops.push({
        u: Math.max(0.01, Math.min(0.99, u)),
        v: Math.max(0.01, Math.min(0.99, v)),
        previousU: Math.max(0.01, Math.min(0.99, previousU)),
        previousV: Math.max(0.01, Math.min(0.99, previousV)),
        strength: Math.max(-0.13, Math.min(0.13, strength)),
        radius: Math.max(0.008, Math.min(0.09, radius)),
        trail: options.trail ? 1 : 0
      });
      if (this.drops.length > 18) this.drops.splice(0, this.drops.length - 18);
    }

    simulateStep(drop = null) {
      const uniforms = this.simulationMaterial.uniforms;
      uniforms.uState.value = this.front.texture;
      uniforms.uDrop.value.set(drop ? drop.u : -10, drop ? drop.v : -10);
      uniforms.uDropPrev.value.set(drop ? drop.previousU : -10, drop ? drop.previousV : -10);
      uniforms.uDropRadius.value = drop ? drop.radius : 0.02;
      uniforms.uDropStrength.value = drop ? drop.strength : 0;
      uniforms.uDropTrail.value = drop ? drop.trail : 0;
      this.renderer.setRenderTarget(this.back);
      this.renderer.render(this.simulationScene, this.fullscreenCamera);
      const swap = this.front;
      this.front = this.back;
      this.back = swap;
      this.simulateFluidStep(drop);
    }

    simulateFluidStep(drop = null) {
      if (!this.fluidFront) return;
      const velocityUniforms = this.velocityMaterial.uniforms;
      velocityUniforms.uVelocity.value = this.fluidFront.texture;
      velocityUniforms.uMouse.value.set(drop ? drop.u : -10, drop ? drop.v : -10);
      velocityUniforms.uPrevMouse.value.set(drop ? drop.previousU : -10, drop ? drop.previousV : -10);
      velocityUniforms.uMouseVelocity.value.set(
        drop ? drop.u - drop.previousU : 0,
        drop ? drop.v - drop.previousV : 0
      );
      velocityUniforms.uMouseRadius.value = drop ? Math.max(0.008, drop.radius * .72) : 0.012;
      velocityUniforms.uInject.value = drop && drop.trail ? 1 : 0;
      this.renderer.setRenderTarget(this.fluidBack);
      this.renderer.render(this.velocityScene, this.fullscreenCamera);
      let swap = this.fluidFront;
      this.fluidFront = this.fluidBack;
      this.fluidBack = swap;

      this.divergenceMaterial.uniforms.uVelocity.value = this.fluidFront.texture;
      this.renderer.setRenderTarget(this.divergenceTarget);
      this.renderer.render(this.divergenceScene, this.fullscreenCamera);

      this.pressureMaterial.uniforms.uDivergence.value = this.divergenceTarget.texture;
      for (let iteration = 0; iteration < this.pressureIterations; iteration += 1) {
        this.pressureMaterial.uniforms.uPressure.value = this.pressureFront.texture;
        this.renderer.setRenderTarget(this.pressureBack);
        this.renderer.render(this.pressureScene, this.fullscreenCamera);
        swap = this.pressureFront;
        this.pressureFront = this.pressureBack;
        this.pressureBack = swap;
      }

      this.projectMaterial.uniforms.uVelocity.value = this.fluidFront.texture;
      this.projectMaterial.uniforms.uPressure.value = this.pressureFront.texture;
      this.renderer.setRenderTarget(this.fluidBack);
      this.renderer.render(this.projectScene, this.fullscreenCamera);
      swap = this.fluidFront;
      this.fluidFront = this.fluidBack;
      this.fluidBack = swap;
    }

    updateSimulation(now) {
      if (this.reducedMotion) return;
      const elapsed = Math.min(50, Math.max(0, now - this.lastFrameAt));
      this.lastFrameAt = now;
      this.accumulator += elapsed;

      if (now - this.lastAmbientAt > 4600 && this.drops.length === 0) {
        const phase = now * 0.00019;
        this.inject(0.55 + Math.sin(phase) * 0.18, 0.52 + Math.cos(phase * 0.83) * 0.12, 0.028, 0.058);
        this.lastAmbientAt = now;
      }

      let steps = Math.min(3, Math.floor(this.accumulator / 16.6667));
      if (steps === 0 && this.drops.length) steps = 1;
      for (let step = 0; step < steps; step += 1) {
        this.simulateStep(this.drops.shift() || null);
        this.accumulator = Math.max(0, this.accumulator - 16.6667);
      }
    }

    updateReadback(now) {
      if (!this.readbackEnabled || !this.readbackAvailable || now - this.lastReadbackAt < this.readbackInterval) return;
      try {
        this.renderer.readRenderTargetPixels(this.front, 0, 0, this.waveWidth, this.waveHeight, this.readback);
        this.lastReadbackAt = now;
      } catch (error) {
        this.readbackAvailable = false;
        console.warn('Water-height readback disabled; visual refraction remains active.', error);
      }
    }

    render(scene, camera, now = performance.now()) {
      if (!this.enabled) {
        this.renderer.setRenderTarget(null);
        this.renderer.render(scene, camera);
        return;
      }

      this.updateSimulation(now);
      this.renderer.setRenderTarget(this.sceneTarget);
      this.renderer.setClearColor(0x020307, 1);
      this.renderer.clear(true, true, true);
      this.renderer.render(scene, camera);
      this.updateReadback(now);

      this.outputMaterial.uniforms.uScene.value = this.sceneTarget.texture;
      this.outputMaterial.uniforms.uWave.value = this.front.texture;
      this.outputMaterial.uniforms.uFluid.value = this.fluidFront.texture;
      this.outputMaterial.uniforms.uTime.value = now * 0.001;
      this.renderer.setRenderTarget(null);
      this.renderer.setClearColor(0x020307, 1);
      this.renderer.render(this.outputScene, this.fullscreenCamera);
    }

    sample(u, v) {
      if (!this.readbackEnabled || !this.readback || !this.readbackAvailable) return 0;
      const sampleX = Math.max(0, Math.min(this.waveWidth - 1, u * (this.waveWidth - 1)));
      const sampleY = Math.max(0, Math.min(this.waveHeight - 1, v * (this.waveHeight - 1)));
      const x0 = Math.floor(sampleX);
      const y0 = Math.floor(sampleY);
      const x1 = Math.min(this.waveWidth - 1, x0 + 1);
      const y1 = Math.min(this.waveHeight - 1, y0 + 1);
      const mixX = sampleX - x0;
      const mixY = sampleY - y0;
      const heightAt = (x, y) => (this.readback[(y * this.waveWidth + x) * 4] / 255 - 0.5) * 2;
      const lower = heightAt(x0, y0) + (heightAt(x1, y0) - heightAt(x0, y0)) * mixX;
      const upper = heightAt(x0, y1) + (heightAt(x1, y1) - heightAt(x0, y1)) * mixX;
      return lower + (upper - lower) * mixY;
    }
  }

  window.HeroWaterRipple = HeroWaterRipple;
})();
