
import { createLazyFileRoute } from '@tanstack/react-router'
import { OpeningSection } from './-components-about/openingSection'
import ImageSection from './-components-about/imageSection'
import { BottleSection } from './-components-about/bottleSection'


export const Route = createLazyFileRoute('/(threejs)/_layout/about')({
  component: About,
})

function About() {
  return (
      <main className='relative'>
      <OpeningSection/> 
      <ImageSection/>
      <BottleSection/>
      </main>
  )
}
