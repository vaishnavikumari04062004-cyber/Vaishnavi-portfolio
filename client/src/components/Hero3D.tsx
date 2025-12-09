import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Torus, Icosahedron, Stars } from "@react-three/drei";
import * as THREE from "three";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

function FloatingShape({ 
  position, 
  color, 
  scale = 1,
  speed = 1,
  rotationIntensity = 1,
  floatIntensity = 1,
}: { 
  position: [number, number, number]; 
  color: string;
  scale?: number;
  speed?: number;
  rotationIntensity?: number;
  floatIntensity?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 * rotationIntensity;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 * rotationIntensity;
    }
  });

  return (
    <Float
      speed={speed}
      rotationIntensity={rotationIntensity}
      floatIntensity={floatIntensity}
    >
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

function NeonTorus({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position}>
        <torusGeometry args={[1, 0.3, 16, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
    </Float>
  );
}

function GlowingSphere({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      meshRef.current.scale.setScalar(scale);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.4}
          speed={3}
          roughness={0}
          metalness={1}
        />
      </mesh>
    </Float>
  );
}

function ParticleField() {
  const count = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00ffff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function MouseFollower() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  useFrame((state) => {
    if (meshRef.current) {
      const x = (state.mouse.x * viewport.width) / 2;
      const y = (state.mouse.y * viewport.height) / 2;
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, x * 0.5, 0.05);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, y * 0.5, 0.05);
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.7;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 2]}>
      <octahedronGeometry args={[0.3, 0]} />
      <meshStandardMaterial
        color="#ff00ff"
        emissive="#ff00ff"
        emissiveIntensity={0.3}
        roughness={0.1}
        metalness={0.9}
        wireframe
      />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff00ff" />
      <pointLight position={[0, 0, 5]} intensity={0.3} color="#a855f7" />
      
      <Stars
        radius={50}
        depth={50}
        count={1000}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />
      
      <ParticleField />
      <MouseFollower />
      
      <FloatingShape position={[-3, 2, -2]} color="#00ffff" scale={0.8} speed={1.5} />
      <FloatingShape position={[3, -1, -3]} color="#ff00ff" scale={1.2} speed={1} rotationIntensity={0.5} />
      <FloatingShape position={[-2, -2, -1]} color="#a855f7" scale={0.6} speed={2} floatIntensity={1.5} />
      
      <NeonTorus position={[2, 2, -4]} color="#00d9ff" />
      <NeonTorus position={[-4, 0, -5]} color="#ff006e" />
      
      <GlowingSphere position={[4, -2, -2]} color="#00ff41" />
      <GlowingSphere position={[-3, 1, 0]} color="#f533ff" />
    </>
  );
}

function HeroFallback() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background flex items-center justify-center">
      <div className="w-32 h-32 rounded-full bg-gradient-neon animate-glow-pulse opacity-50" />
    </div>
  );
}

export function Hero3D() {
  const scrollToSection = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative h-screen w-full overflow-hidden"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<HeroFallback />}>
          <Canvas
            camera={{ position: [0, 0, 6], fov: 60 }}
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true }}
          >
            <Scene />
          </Canvas>
        </Suspense>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/90 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_hsl(var(--background)/0.8)_70%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
        <div className="space-y-6 max-w-4xl mx-auto">
          <p 
            className="text-neon-cyan font-mono text-sm md:text-base tracking-widest uppercase animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
            data-testid="text-greeting"
          >
            Hello, I'm
          </p>
          
          <h1 
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
            data-testid="text-name"
          >
            <span className="bg-gradient-neon-text bg-[length:200%_auto] animate-gradient-shift bg-clip-text text-transparent">
              {portfolioData.name}
            </span>
          </h1>
          
          <h2 
            className="text-xl md:text-2xl lg:text-3xl font-sans text-muted-foreground animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
            data-testid="text-title"
          >
            {portfolioData.title}
          </h2>
          
          <p 
            className="text-base md:text-lg text-muted-foreground/80 max-w-2xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.8s" }}
            data-testid="text-tagline"
          >
            {portfolioData.tagline}
          </p>
          
          <div 
            className="flex flex-wrap justify-center gap-4 pt-6 animate-fade-in-up"
            style={{ animationDelay: "1s" }}
          >
            <Button
              size="lg"
              className="bg-gradient-neon text-white font-semibold shadow-lg shadow-neon-purple/25"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              data-testid="button-view-work"
            >
              View My Work
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-neon-cyan/50 text-neon-cyan backdrop-blur-sm"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              data-testid="button-contact"
            >
              Get In Touch
            </Button>
          </div>
        </div>
        
        <button
          onClick={scrollToSection}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce-subtle"
          aria-label="Scroll to content"
          data-testid="button-scroll-down"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
}
