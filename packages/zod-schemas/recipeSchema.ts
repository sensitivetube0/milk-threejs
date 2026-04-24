import {z} from 'zod'
export const MILK_OPTIONS = [
'Regular',    
'Strawberry',
'Chocolate',
'Vanilla',
'Banana'] as const

export const recipeSchema = z.object({
    title:z.string().min(1,'Title cannot be empty').max(15,'Max characters 15 for title'),
    milk:z.enum(MILK_OPTIONS),
    ingredients: z.array(z.object({ name: z.string().min(3,'ingredient name must be at least 3 characters') })).min(2,'At least two ingredients is required'),
    steps: z.array(z.object({ name: z.string().min(3,'step name must be at least 3 characters') })).min(2,'At least two steps is required')
})


export type RecipeType = z.infer<typeof recipeSchema>