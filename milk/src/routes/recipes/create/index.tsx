import { createFileRoute, Link } from '@tanstack/react-router'
import { Back } from '@/components/svgs/back'
import { RecipeForm } from './_components/recipeForm'
export const Route = createFileRoute('/recipes/create/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
    <Link to='/recipes' className="w-20 cursor-pointer block m-8">
    <Back className='w-10'/>
    </Link>
    <h1 className='flex justify-self-center text-3xl md:text-4xl font-serif font-bold mb-4'>Create your own recipe</h1>
    <RecipeForm/>
  </div>
}
