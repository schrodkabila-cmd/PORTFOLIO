"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Shared scroll state
const scrollState = { progress: 0 };

// ─── SHADER MATERIAL ────────────────────────────────────────────────────────

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  uniform float u_scroll;
  
  varying vec2 vUv;

  // Simplex 2D noise
  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
             -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
    + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    st.x *= u_resolution.x / u_resolution.y;

    // Fluid dynamics setup
    vec2 pos = st * 3.0;
    
    // Add mouse repulsion
    float dist = distance(st, u_mouse);
    float mouseEffect = smoothstep(0.4, 0.0, dist) * 0.5;
    
    // Time and scroll dynamics
    float t = u_time * 0.2 + u_scroll * 10.0;
    
    // Domain warping
    vec2 q = vec2(0.);
    q.x = snoise(pos + vec2(t, t));
    q.y = snoise(pos + vec2(-t, t));
    
    vec2 r = vec2(0.);
    r.x = snoise(pos + 1.0*q + vec2(1.7,9.2)+ 0.15*t + mouseEffect);
    r.y = snoise(pos + 1.0*q + vec2(8.3,2.8)+ 0.126*t - mouseEffect);
    
    float f = snoise(pos + r);
    
    // Colors (Deep space #09090b to Accent Purple #a78bfa & Blue #38bdf8)
    vec3 color1 = vec3(0.035, 0.035, 0.043); // Dark BG
    vec3 color2 = vec3(0.655, 0.545, 0.980); // #a78bfa (Purple)
    vec3 color3 = vec3(0.220, 0.741, 0.973); // #38bdf8 (Blue)
    
    vec3 finalColor = mix(color1, color2, clamp(f*f*4.0, 0.0, 1.0));
    finalColor = mix(finalColor, color3, clamp(length(q)*0.5, 0.0, 1.0) * f);
    finalColor = mix(finalColor, color1, clamp(length(r.x)*1.5, 0.0, 1.0));
    
    // Add specular highlights for liquid metal look
    finalColor += vec3(0.2, 0.1, 0.3) * (f*f*f*f) * 2.0;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

// ─── SHADER PLANE ─────────────────────────────────────────────────────────

function FluidShaderPlane() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const materialRef = useRef<THREE.ShaderMaterial>(null!);
  
  // Track mouse in screen space (0 to 1)
  const mouse = useRef(new THREE.Vector2(0.5, 0.5));

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to 0 -> 1 for fragment shader
      mouse.current.x = e.clientX / window.innerWidth;
      mouse.current.y = 1.0 - (e.clientY / window.innerHeight); // Flip Y for WebGL
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const uniforms = useMemo(
    () => ({
      u_time: { value: 0 },
      u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      u_mouse: { value: mouse.current },
      u_scroll: { value: 0 },
    }),
    []
  );

  useEffect(() => {
    const handleResize = () => {
      if (materialRef.current) {
        materialRef.current.uniforms.u_resolution.value.set(
          window.innerWidth,
          window.innerHeight
        );
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.u_time.value = state.clock.getElapsedTime();
      
      // Smoothly interpolate scroll and mouse for fluid feel
      materialRef.current.uniforms.u_scroll.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.u_scroll.value,
        scrollState.progress,
        0.05
      );
      
      materialRef.current.uniforms.u_mouse.value.lerp(mouse.current, 0.05);
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

// ─── MAIN SCENE ───────────────────────────────────────────────────────

export default function Scene() {
  const [, setTick] = useState(0);

  // Sync window scroll with our custom scrollState object
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollState.progress = scrollHeight > 0 
        ? Math.min(1, Math.max(0, window.scrollY / scrollHeight)) 
        : 0;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Initial sync
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setTick]);

  return (
    <div className="fixed inset-0 z-0 bg-[#09090b]">
      {/* 
        OrthographicCamera perfectly fits a 2x2 plane to the full screen.
        This is the standard setup for a full-screen post-processing/fragment shader.
      */}
      <Canvas
        orthographic
        camera={{ position: [0, 0, 1], near: 0.1, far: 1000, zoom: 1 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false, 
          alpha: false,
          powerPreference: "high-performance",
        }}
      >
        <FluidShaderPlane />
      </Canvas>
    </div>
  );
}
