import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { ImprovedNoise } from 'three/examples/jsm/math/ImprovedNoise.js'

const noise = new ImprovedNoise()

/** One hemisphere: a squashed sphere with winding grooves carved by warped noise. */
function hemisphere(side: 1 | -1) {
  const base = new THREE.IcosahedronGeometry(1, 48)
  base.deleteAttribute('normal')
  base.deleteAttribute('uv')
  const g = mergeVertices(base)
  const pos = g.attributes.position as THREE.BufferAttribute
  const colors = new Float32Array(pos.count * 3)
  const p = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i)
    const s = side * 7.3
    const wx = noise.noise(p.x * 2 + s, p.y * 2, p.z * 2)
    const wy = noise.noise(p.x * 2, p.y * 2 + s, p.z * 2 + 4)
    const n = noise.noise((p.x + wx * 0.55) * 3.4 + s, (p.y + wy * 0.55) * 3.4, (p.z + wx * 0.4) * 3.4)
    const ridge = THREE.MathUtils.smoothstep(Math.abs(n), 0, 0.2)
    const r = 0.91 + ridge * 0.11
    const inner = p.x * side < 0
    pos.setXYZ(i, p.x * r * (inner ? 0.16 : 0.68) + side * 0.15, p.y * r * (p.y < 0 ? 0.66 : 0.9), p.z * r * 1.18)
    const c = 0.16 + ridge * 0.84
    colors.set([c, c, c], i * 3)
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  g.computeVertexNormals()
  return g
}

function Brain() {
  const [left, right] = useMemo(() => [hemisphere(-1), hemisphere(1)], [])
  const metal = <meshStandardMaterial color="#c3ccd6" metalness={1} roughness={0.27} vertexColors />
  return (
    <group rotation={[0.12, 0, 0]}>
      <mesh geometry={left}>{metal}</mesh>
      <mesh geometry={right}>{metal}</mesh>
      <mesh position={[0, -0.55, -0.68]} scale={[0.55, 0.3, 0.42]}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshStandardMaterial color="#707a86" metalness={1} roughness={0.35} />
      </mesh>
      <mesh position={[0, -0.8, -0.25]} rotation={[0.45, 0, 0]}>
        <cylinderGeometry args={[0.17, 0.1, 0.6, 24]} />
        <meshStandardMaterial color="#707a86" metalness={1} roughness={0.35} />
      </mesh>
    </group>
  )
}

const shards: [number, number, number, number][] = [
  [-1.85, 0.95, 0.2, 0.14], [1.9, 0.6, -0.4, 0.2], [1.45, -1.25, 0.5, 0.11], [-1.5, -1.05, -0.3, 0.17], [0.35, 1.75, -0.6, 0.09],
]

function Rig({ still }: { still: boolean }) {
  const group = useRef<THREE.Group>(null)
  const spin = useRef<THREE.Group>(null)
  const orbit = useRef<THREE.Group>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const { viewport, size } = useThree()
  const wide = size.width >= 1024

  const particles = useMemo(() => {
    const n = 650
    const a = new Float32Array(n * 3)
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    for (let i = 0; i < n; i++) a.set([(rnd() - 0.5) * 11, (rnd() - 0.5) * 7, (rnd() - 0.5) * 5 - 1], i * 3)
    return a
  }, [])

  useMemo(() => {
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return
      pointer.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 }
    }, { passive: true })
  }, [])

  useFrame(({ clock, camera }, dt) => {
    if (still) return
    const t = clock.elapsedTime
    const { x, y } = pointer.current
    if (spin.current) spin.current.rotation.y = -0.7 + Math.sin(t * 0.22) * 0.55 + x * 0.6
    if (group.current) group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, y * 0.25, 3, dt)
    if (orbit.current) orbit.current.rotation.y += dt * 0.09
    camera.position.x = THREE.MathUtils.damp(camera.position.x, x * 0.45 + Math.sin(t * 0.3) * 0.08, 2, dt)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, -y * 0.3, 2, dt)
    camera.lookAt(0, 0, 0)
  })

  const scale = wide ? Math.min(1.25, viewport.width / 6.4) : Math.min(0.9, viewport.width / 3.9)
  const position: [number, number, number] = wide ? [viewport.width * 0.23, 0, 0] : [0, viewport.height * 0.22, 0]

  return (
    <>
      <group ref={group} position={position} scale={scale}>
        <group ref={spin} rotation={[0, -0.7, 0]}>
          <Brain />
        </group>
        <group ref={orbit}>
          <mesh>
            <icosahedronGeometry args={[1.85, 1]} />
            <meshBasicMaterial color="#00e5ff" wireframe transparent opacity={0.13} />
          </mesh>
          {shards.map(([x, y, z, s], i) => (
            <mesh key={i} position={[x, y, z]} rotation={[i, i * 0.7, 0]}>
              <octahedronGeometry args={[s]} />
              <meshBasicMaterial color={i % 2 ? '#00e5ff' : '#c6ff00'} wireframe />
            </mesh>
          ))}
        </group>
        <mesh rotation={[1.32, 0.18, 0]}>
          <torusGeometry args={[2.15, 0.006, 8, 160]} />
          <meshBasicMaterial color="#c6ff00" transparent opacity={0.6} />
        </mesh>
      </group>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#9fb4c4" size={0.018} transparent opacity={0.65} />
      </points>
    </>
  )
}

export default function Scene3D({ active, still }: { active: boolean; still: boolean }) {
  return (
    <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 6], fov: 40 }} frameloop={still ? 'demand' : active ? 'always' : 'never'} style={{ touchAction: 'pan-y' }} eventSource={undefined}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 3, 3]} intensity={1.6} color="#c6ff00" />
      <directionalLight position={[-4, -1, 2]} intensity={2} color="#00e5ff" />
      <Rig still={still} />
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={2.4} position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer intensity={3} color="#00e5ff" position={[-5, 0, 1]} scale={[2, 5, 1]} />
        <Lightformer intensity={2.6} color="#c6ff00" position={[5, -1, 2]} scale={[2, 4, 1]} />
        <Lightformer intensity={0.6} position={[0, -4, 2]} scale={[8, 1, 1]} />
      </Environment>
    </Canvas>
  )
}
