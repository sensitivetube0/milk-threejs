import { MainLayout } from '@/components/wrappers/mainLayout'
import { createFileRoute } from '@tanstack/react-router'
import { OpeningMessage } from './_components/openingMessage'
export const Route = createFileRoute('/recipes/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <MainLayout>
      <OpeningMessage/>
    </MainLayout>
  )
}
