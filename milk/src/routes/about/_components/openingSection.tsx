import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about/_components/openingSection')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/about/_components/openingSection"!</div>
}
