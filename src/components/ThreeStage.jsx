import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Float, Sparkles as DreiSparkles, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { Compass, Flashlight, Rotate3d, CheckCircle2, Search } from 'lucide-react';

export function ClientPortrait({ seed }) {
  if (seed === 'marcus') {
    return (
      <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 border-cyan-500/40 bg-slate-900 shadow-lg shrink-0">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <defs>
            <linearGradient id="bgMarcus" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#083344" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>
          <rect width="120" height="120" fill="url(#bgMarcus)" />
          <path d="M22 120 C25 90, 95 90, 98 120 Z" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <polygon points="60,88 53,102 60,120 67,102" fill="#06b6d4" opacity="0.8" />
          <ellipse cx="60" cy="56" rx="22" ry="26" fill="#e2b49a" />
          <path d="M38 50 C38 26, 82 26, 82 50 C78 36, 42 36, 38 50 Z" fill="#1e293b" />
          <ellipse cx="51" cy="54" rx="3.5" ry="2.5" fill="#0f172a" />
          <ellipse cx="69" cy="54" rx="3.5" ry="2.5" fill="#0f172a" />
          <path d="M53 69 Q60 66 67 69" stroke="#7c2d12" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    );
  }
  if (seed === 'elena') {
    return (
      <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 border-amber-500/40 bg-slate-900 shadow-lg shrink-0">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <defs>
            <linearGradient id="bgElena" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#451a03" />
              <stop offset="100%" stopColor="#090d16" />
            </linearGradient>
          </defs>
          <rect width="120" height="120" fill="url(#bgElena)" />
          <path d="M24 120 C28 92, 92 92, 96 120 Z" fill="#1c1917" stroke="#b45309" strokeWidth="1.5" />
          <path d="M34 52 C32 24, 88 24, 86 52 L90 96 L30 96 Z" fill="#29150e" />
          <ellipse cx="60" cy="56" rx="20" ry="25" fill="#f1c6b1" />
          <ellipse cx="52" cy="53" rx="3.5" ry="2" fill="#1c1917" />
          <ellipse cx="68" cy="53" rx="3.5" ry="2" fill="#1c1917" />
          <path d="M54 68 Q60 71 66 68" stroke="#be123c" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    );
  }
  return (
    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 border-rose-500/40 bg-slate-900 shadow-lg shrink-0">
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <defs>
          <linearGradient id="bgVictor" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4c0519" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>
        <rect width="120" height="120" fill="url(#bgVictor)" />
        <path d="M18 120 C22 88, 98 88, 102 120 Z" fill="#111827" stroke="#9f1239" strokeWidth="1.5" />
        <polygon points="60,88 52,120 68,120" fill="#e11d48" opacity="0.85" />
        <ellipse cx="60" cy="55" rx="22" ry="26" fill="#d6a58d" />
        <path d="M37 48 C37 24, 83 24, 83 48 C77 35, 43 35, 37 48 Z" fill="#cbd5e1" />
        <rect x="44" y="49" width="13" height="8" rx="2" fill="none" stroke="#f8fafc" strokeWidth="1.5" />
        <rect x="63" y="49" width="13" height="8" rx="2" fill="none" stroke="#f8fafc" strokeWidth="1.5" />
        <line x1="57" y1="53" x2="63" y2="53" stroke="#f8fafc" strokeWidth="1.5" />
        <line x1="52" y1="70" x2="68" y2="70" stroke="#450a0a" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// 3D Rain Particles for RAINY_PORT
function RainParticles() {
  const count = 260;
  const pointsRef = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = Math.random() * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] -= delta * 7.5;
      if (pos[i * 3 + 1] < 0) pos[i * 3 + 1] = 6;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#7dd3fc" size={0.055} transparent opacity={0.55} />
    </points>
  );
}

// 3D Environment Architecture Props
function SceneEnvironment({ sceneType }) {
  if (sceneType === 'RAINY_PORT') {
    return (
      <group>
        <RainParticles />
        {/* Shipping Containers */}
        <mesh position={[-4.5, 0.85, -4.4]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 1.7, 1.2]} />
          <meshStandardMaterial color="#0e7490" roughness={0.65} metalness={0.35} />
        </mesh>
        <mesh position={[4.5, 0.85, -4.3]} castShadow receiveShadow>
          <boxGeometry args={[2.8, 1.7, 1.3]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.6} metalness={0.4} />
        </mesh>
        <mesh position={[4.6, 0.55, 4.2]} castShadow receiveShadow>
          <boxGeometry args={[1.4, 1.1, 1.4]} />
          <meshStandardMaterial color="#78350f" roughness={0.8} />
        </mesh>
        {/* Harbor Street Lamps */}
        {[-4.8, 4.8].map((lx, idx) => (
          <group key={idx} position={[lx, 0, 0]}>
            <mesh position={[0, 1.6, 0]}>
              <cylinderGeometry args={[0.05, 0.07, 3.2, 8]} />
              <meshStandardMaterial color="#334155" metalness={0.8} />
            </mesh>
            <mesh position={[0, 3.2, 0]}>
              <sphereGeometry args={[0.16, 12, 12]} />
              <meshStandardMaterial color="#fef08a" emissive="#f59e0b" emissiveIntensity={2.2} />
            </mesh>
          </group>
        ))}
      </group>
    );
  }

  if (sceneType === 'NOIR_GALLERY') {
    return (
      <group>
        {/* Central Museum Pedestal */}
        <mesh position={[0.2, 0.55, -1.5]} castShadow receiveShadow>
          <boxGeometry args={[1.2, 1.1, 1.2]} />
          <meshStandardMaterial color="#1c1917" roughness={0.3} metalness={0.5} />
        </mesh>
        <mesh position={[0.2, 1.45, -1.5]}>
          <boxGeometry args={[0.95, 0.7, 0.95]} />
          <meshPhysicalMaterial color="#fde68a" transparent opacity={0.28} roughness={0.1} />
        </mesh>
        {/* Laser Grid Beams */}
        <mesh position={[0, 0.9, -2.6]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.015, 0.015, 10, 8]} />
          <meshStandardMaterial color="#f43f5e" emissive="#e11d48" emissiveIntensity={2.5} />
        </mesh>
        {/* Marble Columns */}
        {[
          [-4.8, -4.2],
          [4.8, -4.2],
          [-4.8, 4.2],
          [4.8, 4.2]
        ].map(([cx, cz], i) => (
          <mesh key={i} position={[cx, 1.6, cz]} castShadow>
            <cylinderGeometry args={[0.28, 0.32, 3.2, 16]} />
            <meshStandardMaterial color="#292524" roughness={0.35} />
          </mesh>
        ))}
      </group>
    );
  }

  // MIDNIGHT_TRAIN
  return (
    <group>
      {/* Train Carriage Rails & Walls */}
      <mesh position={[0, 1.3, -4.5]} receiveShadow>
        <boxGeometry args={[11.2, 2.6, 0.25]} />
        <meshStandardMaterial color="#1e1b4b" roughness={0.5} metalness={0.4} />
      </mesh>
      {/* Glowing Train Windows */}
      {[-3.4, -1.1, 1.2, 3.5].map((wx, i) => (
        <mesh key={i} position={[wx, 1.5, -4.35]}>
          <planeGeometry args={[1.5, 0.85]} />
          <meshStandardMaterial color="#fda4af" emissive="#be123c" emissiveIntensity={1.2} />
        </mesh>
      ))}
      {/* VIP Dining Tables */}
      {[-2.2, 2.2].map((tx, i) => (
        <mesh key={i} position={[tx, 0.45, -1.2]} castShadow>
          <cylinderGeometry args={[0.65, 0.25, 0.9, 16]} />
          <meshStandardMaterial color="#4c0519" roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

// Individual 3D Clue Prop (Hidden in darkness until agent walks near!)
function ClueNode3D({ clue, isDiscovered, isNearby, isLinked, onInvestigate }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 1.4;
    meshRef.current.position.y = 0.65 + Math.sin(state.clock.elapsedTime * 2.5) * 0.1;
  });

  const color = isLinked ? '#10b981' : isDiscovered ? '#f59e0b' : isNearby ? '#38bdf8' : '#334155';
  const emissiveIntensity = isLinked ? 1.8 : isDiscovered ? 1.6 : isNearby ? 2.2 : 0.25;

  return (
    <group position={clue.pos3D}>
      {/* Ground Scanner Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[0.55, 0.72, 32]} />
        <meshBasicMaterial
          color={isLinked ? '#10b981' : isDiscovered ? '#f59e0b' : isNearby ? '#38bdf8' : '#1e293b'}
          transparent
          opacity={isDiscovered || isNearby ? 0.85 : 0.25}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 3D Floating Prop Object */}
      <mesh
        ref={meshRef}
        position={[0, 0.65, 0]}
        onClick={(e) => {
          e.stopPropagation();
          if (isNearby || isDiscovered) onInvestigate(clue.id);
        }}
        castShadow
      >
        {clue.propType === 'CCTV' && <boxGeometry args={[0.45, 0.32, 0.55]} />}
        {clue.propType === 'ANTENNA' && <coneGeometry args={[0.32, 0.8, 8]} />}
        {clue.propType === 'BRIEFCASE' && <boxGeometry args={[0.6, 0.42, 0.25]} />}
        {clue.propType === 'GLASS_CASE' && <octahedronGeometry args={[0.38, 0]} />}
        {(clue.propType === 'BARRIER' || clue.propType === 'KEYCARD' || clue.propType === 'TERMINAL') && (
          <dodecahedronGeometry args={[0.36, 0]} />
        )}
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={emissiveIntensity} roughness={0.3} />
      </mesh>

      {/* Floating 3D Label: Hidden until player gets close or discovers it! */}
      {(isDiscovered || isNearby) && (
        <Float speed={2} floatIntensity={0.2}>
          <Text
            position={[0, 1.45, 0]}
            fontSize={0.22}
            color={isLinked ? '#6ee7b7' : isDiscovered ? '#fde68a' : '#7dd3fc'}
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.02}
            outlineColor="#020617"
          >
            {isDiscovered ? `${clue.time} • ${clue.title}` : '[BẤM HOẶC PHÍM E ĐỂ THU THẬP]'}
          </Text>
        </Float>
      )}
    </group>
  );
}

// 3D Detective / Fixer Character with Spotlight Scanner
function InvestigatorAgent({ agentRef, targetPos, keysRef, scanRadius }) {
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const lightRef = useRef();

  useFrame((state, delta) => {
    if (!agentRef.current) return;
    const pos = agentRef.current.position;
    let vx = 0;
    let vz = 0;
    const speed = 4.5;

    if (keysRef.current.up) vz -= 1;
    if (keysRef.current.down) vz += 1;
    if (keysRef.current.left) vx -= 1;
    if (keysRef.current.right) vx += 1;

    let moving = false;

    if (vx !== 0 || vz !== 0) {
      // Keyboard movement overrides click-to-move target
      targetPos.current = null;
      const len = Math.hypot(vx, vz);
      pos.x = THREE.MathUtils.clamp(pos.x + (vx / len) * speed * delta, -5.2, 5.2);
      pos.z = THREE.MathUtils.clamp(pos.z + (vz / len) * speed * delta, -4.4, 4.4);
      const targetYaw = Math.atan2(vx, vz);
      agentRef.current.rotation.y = THREE.MathUtils.lerp(agentRef.current.rotation.y, targetYaw, 0.25);
      moving = true;
    } else if (targetPos.current) {
      const dx = targetPos.current.x - pos.x;
      const dz = targetPos.current.z - pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.12) {
        pos.x += (dx / dist) * speed * delta;
        pos.z += (dz / dist) * speed * delta;
        const targetYaw = Math.atan2(dx, dz);
        agentRef.current.rotation.y = THREE.MathUtils.lerp(agentRef.current.rotation.y, targetYaw, 0.22);
        moving = true;
      } else {
        targetPos.current = null;
      }
    }

    // Leg & body walk animation
    if (moving) {
      const t = state.clock.elapsedTime * 14;
      agentRef.current.position.y = Math.abs(Math.sin(t)) * 0.08;
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = Math.sin(t) * 0.65;
        rightLegRef.current.rotation.x = -Math.sin(t) * 0.65;
      }
    } else {
      agentRef.current.position.y = THREE.MathUtils.lerp(agentRef.current.position.y, 0, 0.2);
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, 0.2);
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, 0.2);
      }
    }
  });

  return (
    <group ref={agentRef} position={[0, 0, 2.2]}>
      {/* Scanner Light attached to character */}
      <pointLight ref={lightRef} position={[0, 1.8, 0.4]} intensity={5.5} distance={scanRadius * 2.6} color="#fde68a" />

      {/* Ground Scanner Radius Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[scanRadius - 0.06, scanRadius, 48]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.32} side={THREE.DoubleSide} />
      </mesh>

      {/* Trenchcoat Torso */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.28, 0.75, 12]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} />
      </mesh>
      {/* Amber Tie / Badge */}
      <mesh position={[0, 0.92, 0.21]}>
        <boxGeometry args={[0.07, 0.35, 0.04]} />
        <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={0.8} />
      </mesh>
      {/* Head & Fedora Hat */}
      <mesh position={[0, 1.4, 0]} castShadow>
        <sphereGeometry args={[0.19, 16, 16]} />
        <meshStandardMaterial color="#fed7aa" roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.54, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.32, 0.04, 16]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      <mesh position={[0, 1.62, 0]} castShadow>
        <cylinderGeometry args={[0.17, 0.2, 0.16, 16]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>

      {/* Animated Legs */}
      <mesh ref={leftLegRef} position={[-0.1, 0.28, 0]} castShadow>
        <boxGeometry args={[0.11, 0.52, 0.13]} />
        <meshStandardMaterial color="#020617" />
      </mesh>
      <mesh ref={rightLegRef} position={[0.1, 0.28, 0]} castShadow>
        <boxGeometry args={[0.11, 0.52, 0.13]} />
        <meshStandardMaterial color="#020617" />
      </mesh>
    </group>
  );
}

// Proximity Radar Loop inside Canvas
function ProximityController({ agentRef, clues, discoveredClues, scanRadius, onNearbyChange, onCollectClue }) {
  useFrame(() => {
    if (!agentRef.current) return;
    const pos = agentRef.current.position;
    let closestUndiscovered = null;
    let minDist = Infinity;

    clues.forEach((clue) => {
      const d = Math.hypot(pos.x - clue.pos3D[0], pos.z - clue.pos3D[2]);
      if (d <= scanRadius && !discoveredClues.includes(clue.id)) {
        // Automatically reveal clue when stepping right into its scan ring!
        onCollectClue(clue.id);
      }
      if (d <= scanRadius * 1.35 && d < minDist && !discoveredClues.includes(clue.id)) {
        minDist = d;
        closestUndiscovered = clue;
      }
    });

    onNearbyChange(closestUndiscovered);
  });
  return null;
}

export function ThreeInvestigationStage({
  currentCase,
  discoveredClues,
  clueLinks,
  hasScannerUpgrade,
  onDiscoverClue
}) {
  const agentRef = useRef();
  const targetPos = useRef(null);
  const keysRef = useRef({ up: false, down: false, left: false, right: false });
  const [nearbyClue, setNearbyClue] = useState(null);
  const [camResetKey, setCamResetKey] = useState(0);

  const scanRadius = hasScannerUpgrade ? 2.3 : 1.55;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') keysRef.current.up = true;
      if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') keysRef.current.down = true;
      if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') keysRef.current.left = true;
      if (e.key === 'd' || e.key === 'D' || e.key === 'ArrowRight') keysRef.current.right = true;
      if ((e.key === 'e' || e.key === 'E' || e.key === ' ') && nearbyClue) {
        onDiscoverClue(nearbyClue.id);
      }
    };
    const handleKeyUp = (e) => {
      if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') keysRef.current.up = false;
      if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') keysRef.current.down = false;
      if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') keysRef.current.left = false;
      if (e.key === 'd' || e.key === 'D' || e.key === 'ArrowRight') keysRef.current.right = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [nearbyClue, onDiscoverClue]);

  // Reset character position when switching cases
  useEffect(() => {
    if (agentRef.current) {
      agentRef.current.position.set(0, 0, 2.2);
      targetPos.current = null;
    }
  }, [currentCase.id]);

  const nudgeMove = (dx, dz) => {
    if (!agentRef.current) return;
    targetPos.current = {
      x: THREE.MathUtils.clamp(agentRef.current.position.x + dx, -5.2, 5.2),
      z: THREE.MathUtils.clamp(agentRef.current.position.z + dz, -4.4, 4.4)
    };
  };

  const fogColor =
    currentCase.sceneType === 'RAINY_PORT'
      ? '#06131f'
      : currentCase.sceneType === 'NOIR_GALLERY'
      ? '#14100c'
      : '#160912';

  return (
    <div className="relative rounded-2xl border border-amber-500/30 bg-slate-950 overflow-hidden shadow-2xl select-none">
      {/* Top Bar */}
      <div className="px-3.5 py-2 bg-slate-950/90 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <div className="flex items-center gap-2 text-amber-300 font-bold">
          <Rotate3d className="w-4 h-4" />
          <span>THREE.JS 3D • {currentCase.codename}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span className="text-emerald-400 font-bold">
            Đã tìm: {discoveredClues.length}/{currentCase.clues.length}
          </span>
          <button
            onClick={() => setCamResetKey((k) => k + 1)}
            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
          >
            Reset Camera
          </button>
        </div>
      </div>

      {/* 3D WebGL Canvas */}
      <div className="relative h-72 sm:h-80 w-full">
        <Canvas
          key={`${currentCase.id}-${camResetKey}`}
          shadows
          camera={{ position: [0, 7.2, 8.8], fov: 44 }}
        >
          <color attach="background" args={[fogColor]} />
          <fog attach="fog" args={[fogColor, 7, 20]} />

          <ambientLight intensity={0.28} />
          <directionalLight position={[5, 9, 5]} intensity={0.75} castShadow />

          <OrbitControls
            enablePan={false}
            minDistance={4.5}
            maxDistance={13.5}
            maxPolarAngle={Math.PI / 2.25}
            minPolarAngle={0.35}
          />

          {/* Interactive 3D Floor Plane (Click anywhere to walk there) */}
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            receiveShadow
            onClick={(e) => {
              e.stopPropagation();
              targetPos.current = {
                x: THREE.MathUtils.clamp(e.point.x, -5.2, 5.2),
                z: THREE.MathUtils.clamp(e.point.z, -4.4, 4.4)
              };
            }}
          >
            <planeGeometry args={[12, 10]} />
            <meshStandardMaterial color="#0f172a" roughness={0.75} metalness={0.2} />
          </mesh>

          <gridHelper args={[12, 12, '#334155', '#1e293b']} position={[0, 0.01, 0]} />
          <ContactShadows opacity={0.45} scale={12} blur={2} far={4} />

          <SceneEnvironment sceneType={currentCase.sceneType} />

          {currentCase.clues.map((clue) => (
            <ClueNode3D
              key={clue.id}
              clue={clue}
              isDiscovered={discoveredClues.includes(clue.id)}
              isNearby={nearbyClue?.id === clue.id}
              isLinked={Boolean(clueLinks[clue.id])}
              onInvestigate={onDiscoverClue}
            />
          ))}

          <InvestigatorAgent
            agentRef={agentRef}
            targetPos={targetPos}
            keysRef={keysRef}
            scanRadius={scanRadius}
          />

          <ProximityController
            agentRef={agentRef}
            clues={currentCase.clues}
            discoveredClues={discoveredClues}
            scanRadius={scanRadius}
            onNearbyChange={setNearbyClue}
            onCollectClue={onDiscoverClue}
          />

          <DreiSparkles count={35} scale={10} size={1.5} speed={0.3} opacity={0.35} color="#fbbf24" />
        </Canvas>

        {/* Bottom Overlay Prompt */}
        <div className="pointer-events-none absolute bottom-2.5 inset-x-3 flex items-center justify-between gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-slate-950/85 border border-white/10 backdrop-blur-md text-[11px] font-mono text-slate-200 flex items-center gap-2">
            {discoveredClues.length < currentCase.clues.length ? (
              <>
                <Flashlight className="w-3.5 h-3.5 text-amber-400 animate-pulse shrink-0" />
                <span>
                  Dùng <b>WASD</b> hoặc <b>Bấm lên sàn 3D</b> để đi tìm {currentCase.clues.length - discoveredClues.length} manh mối còn ẩn!
                </span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="text-emerald-300">Đã thu thập đủ manh mối! Hãy tự ghép nối logic bên phải.</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* On-Screen Movement Pad + Camera Hint */}
      <div className="px-3.5 py-2 bg-slate-950 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
        <span className="text-slate-400 flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-amber-400" />
          Kéo chuột xoay 360° • Lăn chuột Zoom
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => nudgeMove(0, -1.4)}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
          >
            ↑
          </button>
          <button
            onClick={() => nudgeMove(-1.4, 0)}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
          >
            ←
          </button>
          <button
            onClick={() => nudgeMove(0, 1.4)}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
          >
            ↓
          </button>
          <button
            onClick={() => nudgeMove(1.4, 0)}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
