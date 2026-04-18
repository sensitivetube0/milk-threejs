import { MainLayout } from '@/components/wrappers/mainLayout'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about/')({
  component: About,
})

function About() {
  return (
    <MainLayout>
      <main></main>
      <h2>We use glass bottles to help 
          the environment and to
          ensure a smooth and delightful
          tasting experience for you....
      </h2>
    </MainLayout>
  )
}
