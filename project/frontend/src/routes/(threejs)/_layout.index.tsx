
import { createFileRoute } from '@tanstack/react-router'
import { Scene } from './-components/scene'
import { Suspense } from 'react'
import { Loader } from '@react-three/drei/web/Loader'

import { HeroSection } from './-components/heroSection'
import { CapSection } from './-components/capSection'
import { WhereToFindUsSection } from './-components/whereToFindUsSection'
import { Sparkles, View } from '@react-three/drei'

import * as THREE from 'three'



export const Route = createFileRoute('/(threejs)/_layout/')({ component: App })

function App() {

 
  // const body = document.querySelector('body')
  // if(body){
  //   body.style.height = '460vh'
  // }else{
  //   console.error('Body element not found to set height')
  // }


  return (
    <>
    <View className="fixed inset-0 h-full w-full">
      <Suspense fallback={null}>
       <Scene />


  <fogExp2 attach="fog" args={['#F9F8F3', 0.11]} />





        
       
       </Suspense>
       {/* <Loader /> */}
     </View >
     <main className="flex flex-col text-center scroll-container overflow-hidden">
        <HeroSection/>
        <CapSection />
        <WhereToFindUsSection />
    
        </main>
        
    </>
  )
}


