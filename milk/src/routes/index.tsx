
import { createFileRoute } from '@tanstack/react-router'
import { Scene } from './_components/scene'
import { ViewCanvas } from '@/components/viewCanvas'
import { MainLayout } from '@/components/wrappers/mainLayout'
import { Suspense } from 'react'
import { Loader } from '@react-three/drei/web/Loader'

import { HeroSection } from './_components/heroSection'
import { CapSection } from './_components/capSection'
import { WhereToFindUsSection } from './_components/whereToFindUsSection'





export const Route = createFileRoute('/')({ component: App })

function App() {

 
  // const body = document.querySelector('body')
  // if(body){
  //   body.style.height = '460vh'
  // }else{
  //   console.error('Body element not found to set height')
  // }


  return (
    <MainLayout>
    <ViewCanvas>
      <Suspense fallback={null}>
       <Scene />
       </Suspense>
       {/* <Loader /> */}
     </ViewCanvas>
     <main className="flex flex-col text-center scroll-container overflow-hidden">
        <HeroSection/>
        <CapSection />
        <WhereToFindUsSection />
    
        </main>
        
    </MainLayout>
  )
}


