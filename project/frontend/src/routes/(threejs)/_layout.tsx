import { ViewCanvas } from '@/components/viewCanvas'
import { View } from '@react-three/drei'
import { createFileRoute, Outlet } from '@tanstack/react-router'
// import { Perf } from 'r3f-perf'
import { useRef } from 'react'
// import * as THREE from 'three'

export const Route = createFileRoute('/(threejs)/_layout')({
  component: RouteComponent,
})

function RouteComponent() {
  console.log('Rendering Three.js Layout')
  const rootRef = useRef<HTMLDivElement>(null)
  return (
    <div ref={rootRef}>
    <Outlet/>
    <ViewCanvas eventSource={rootRef as React.RefObject<HTMLElement>} eventPrefix="client">
      <View.Port/>
      {/* <Perf></Perf> */}
    </ViewCanvas>
    </div>
  )
}
