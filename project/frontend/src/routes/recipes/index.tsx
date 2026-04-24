
import { createFileRoute } from '@tanstack/react-router'
import { OpeningMessage } from './-components/openingMessage'
export const Route = createFileRoute('/recipes/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <OpeningMessage/>
    </>
  )
}
