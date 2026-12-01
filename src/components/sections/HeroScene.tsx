"use client";

import { Canvas } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  RoundedBox,
  MeshDistortMaterial,
} from "@react-three/drei";

import {
  Activity,
  ArrowUpRight,
  Users,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";

function DataCore() {
  return (
    <Float speed={1.3} rotationIntensity={0.15} floatIntensity={0.35}>
      <group>
        {/* Central 3D glass structure */}
        <RoundedBox
          args={[2.2, 2.2, 0.18]}
          radius={0.16}
          smoothness={4}
        >
          <meshPhysicalMaterial
            color="#17132f"
            metalness={0.75}
            roughness={0.2}
            transmission={0.12}
            thickness={0.5}
          />
        </RoundedBox>

        {/* Central energy sphere */}
        <mesh position={[0, 0, 0.35]}>
          <icosahedronGeometry args={[0.65, 4]} />
          <MeshDistortMaterial
            color="#8b5cf6"
            emissive="#6d28d9"
            emissiveIntensity={1.8}
            roughness={0.18}
            metalness={0.5}
            distort={0.18}
            speed={2}
          />
        </mesh>

        {/* Cyan orbit */}
        <mesh rotation={[Math.PI / 2, 0.3, 0]}>
          <torusGeometry args={[1.15, 0.012, 16, 100]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={2}
          />
        </mesh>

        {/* Violet orbit */}
        <mesh rotation={[0.5, 0.5, 0]}>
          <torusGeometry args={[1.35, 0.009, 16, 100]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={2}
          />
        </mesh>

        {/* Orbiting data points */}
        <mesh position={[1.1, 0.65, 0.35]}>
          <sphereGeometry args={[0.11, 32, 32]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={3}
          />
        </mesh>

        <mesh position={[-1.05, -0.75, 0.4]}>
          <sphereGeometry args={[0.1, 32, 32]} />
          <meshStandardMaterial
            color="#c084fc"
            emissive="#a855f7"
            emissiveIntensity={3}
          />
        </mesh>
      </group>
    </Float>
  );
}

function AnalyticsBars() {
  const bars = [0.8, 1.2, 1.6, 1.1, 2.0, 2.5, 2.1];

  return (
    <group position={[0, -2.1, 0]}>
      {bars.map((height, index) => (
        <RoundedBox
          key={index}
          args={[0.17, height, 0.12]}
          radius={0.05}
          position={[(index - 3) * 0.25, height / 2, 0]}
        >
          <meshStandardMaterial
            color={index === 5 ? "#22d3ee" : "#8b5cf6"}
            emissive={index === 5 ? "#0891b2" : "#6d28d9"}
            emissiveIntensity={0.8}
            roughness={0.3}
          />
        </RoundedBox>
      ))}
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="relative mx-auto h-[470px] w-full max-w-[600px] md:h-[560px]">

      {/* Background glow */}
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[110px]" />

      {/* 3D scene */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 5.5], fov: 45 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.8} />

          <pointLight
            position={[3, 3, 3]}
            intensity={35}
            color="#8b5cf6"
          />

          <pointLight
            position={[-3, -2, 2]}
            intensity={25}
            color="#22d3ee"
          />

          <DataCore />
          <AnalyticsBars />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.4}
            minPolarAngle={Math.PI / 2.8}
            maxPolarAngle={Math.PI / 1.8}
          />
        </Canvas>
      </div>

      {/* Dashboard interface */}
      <div className="pointer-events-none absolute inset-0">

        {/* Revenue card */}
        <div className="glass absolute right-0 top-8 w-[190px] rounded-2xl p-4 shadow-2xl shadow-violet-950/40 md:right-2 md:w-[210px]">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">
              Total Revenue
            </span>

            <TrendingUp size={17} className="text-emerald-400" />
          </div>

          <h3 className="mt-3 text-2xl font-bold text-white">
            ₹12.5L
          </h3>

          <div className="mt-2 flex items-center gap-1 text-xs text-emerald-400">
            <ArrowUpRight size={14} />
            18.5% growth
          </div>
        </div>

        {/* Customer card */}
        <div className="glass absolute left-0 top-[42%] w-[170px] rounded-2xl p-4 shadow-xl md:left-[-5px]">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-violet-500/15 p-2">
              <Users size={17} className="text-violet-400" />
            </div>

            <span className="text-xs text-gray-400">
              Customers
            </span>
          </div>

          <h3 className="mt-3 text-2xl font-bold text-white">
            2,300+
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            Active customers
          </p>
        </div>

        {/* Orders card */}
        <div className="glass absolute bottom-12 right-0 w-[185px] rounded-2xl p-4 shadow-xl md:right-0">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-cyan-500/10 p-2">
              <ShoppingCart size={17} className="text-cyan-400" />
            </div>

            <span className="text-xs text-gray-400">
              Total Orders
            </span>
          </div>

          <h3 className="mt-3 text-2xl font-bold text-white">
            4,850
          </h3>

          <p className="mt-1 text-xs text-emerald-400">
            +12.8% this month
          </p>
        </div>

        {/* Performance chart */}
        <div className="glass absolute bottom-0 left-0 w-[205px] rounded-2xl p-4 shadow-xl md:left-2 md:w-[230px]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400">
                Revenue Performance
              </p>

              <p className="mt-1 text-sm font-semibold text-white">
                Monthly Overview
              </p>
            </div>

            <Activity size={18} className="text-violet-400" />
          </div>

          <svg
            viewBox="0 0 200 65"
            className="mt-4 w-full overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path
              d="M0 55 C20 48 25 42 42 45 S65 30 82 36 S105 20 122 27 S150 8 165 18 S185 4 200 5 V65 H0 Z"
              fill="url(#chartGradient)"
            />

            <path
              d="M0 55 C20 48 25 42 42 45 S65 30 82 36 S105 20 122 27 S150 8 165 18 S185 4 200 5"
              stroke="#a78bfa"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            <circle cx="200" cy="5" r="4" fill="#22d3ee" />
          </svg>

          <div className="mt-2 flex justify-between text-[10px] text-gray-500">
            <span>Jan</span>
            <span>Mar</span>
            <span>May</span>
            <span>Jul</span>
            <span>Sep</span>
          </div>
        </div>

        {/* Live indicator */}
        <div className="absolute left-1/2 top-2 -translate-x-1/2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-[10px] font-semibold tracking-wider text-emerald-300">
              ANALYTICS OVERVIEW
            </span>
          </div>
        </div>

        {/* Demo data notice */}
        <div className="absolute left-1/2 bottom-2 -translate-x-1/2 text-center">
          <p className="text-[9px] text-slate-600">
            Illustrative demo data
          </p>
        </div>

      </div>
    </div>
  );
}