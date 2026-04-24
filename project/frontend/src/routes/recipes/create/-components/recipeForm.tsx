import {useForm,useFieldArray} from 'react-hook-form'
import {zodResolver } from '@hookform/resolvers/zod'
import { recipeSchema,MILK_OPTIONS,type RecipeType } from "@packages/zod-schemas"




export function RecipeForm() {

  function recipeAdded(data:RecipeType){

    fetch('http://localhost:3001/recipes',{
      method:'POST',
      headers:{
        'Content-Type':'application/json'
      },
      body:JSON.stringify(data)
    })
  }

  const {register,control,handleSubmit,formState} = useForm<RecipeType>({
    resolver:zodResolver(recipeSchema),
    defaultValues:{
      title:'',
      milk:'Regular',
      ingredients:[{name:''},{name:''}],
      steps:[{name:''},{name:''}],

    }
  })

  const {fields,append,remove} = useFieldArray<RecipeType>({
    control,
    name:'ingredients' 
  })
  const fieldStepsControl = useFieldArray<RecipeType>({
    control,
    name:'steps' 
  })
  return( <form className="flex justify-self-center font-serif items-center justify-center bg-primary-400 dark:bg-primary-900 rounded-2xl mb-32"onSubmit={handleSubmit(recipeAdded)}>
    <div className="flex flex-col gap-0.5 mt-4 items-center">
    <h2 className=" text-xl md:text-2xl font-serif mb-2">Give your recipe a name!</h2>
    <div className="flex flex-col w-[70%]">
      <label htmlFor="title">Title for recipe</label>
      <input type="text"{...register('title')} 
      className="bg-neutral-100 dark:bg-neutral-800 px-4 py-2 rounded-lg"
      />
      <div className="text-sm font-bold">{formState.errors.title?.message}</div>
    </div>
    <h2 className="text-xl md:text-2xl font-serif mb-3 mt-16">Ingredients</h2>
   <p className="text-sm font-bold">3 ingredients required</p>
     <div className="flex flex-col w-[70%]">
    <label htmlFor="milk"className="flex flex-col"><span className="">Ingredient 1: </span><span className="font-bold">Choose one of our fresh and delicious Moo’ghna milk offerings</span></label>
    <select {...register('milk')} id="milk"className="bg-neutral-100 dark:bg-neutral-800 p-2 rounded cursor-pointer">
    {(MILK_OPTIONS).map((milk) => {
      return(
        <option value={milk}key={milk}>{milk}</option>
      )
    })}
    </select>
    <div className="text-sm font-bold">{formState.errors.milk?.message}</div>
    </div>
    {fields.map((item,idx) => {
    return(
      <div className="flex flex-col w-[70%] mt-4"key={item.id}>
      <label htmlFor={`ingredient ${idx + 2}`}>Ingredient {idx + 2}:</label>
      <input 
      id={`ingredient ${idx + 2}`}
      type="text"
      className="bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded-lg"
      {...register(`ingredients.${idx}.name`)}
    
      />

        <button 
        type="button"
        onClick={() => remove(idx)}
        className="disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        disabled={fields.length <= 2}  
        >
          Remove ingredient</button>
        <div className="text-sm font-bold">{formState.errors.ingredients?.[idx]?.name?.message}</div>
    </div>
    )
    })} 
      <button type='button'onClick={() => append({name:''})}className="cursor-pointer mt-4 bg-secondary-400 dark:bg-secondary-900 bg-secondary-100 text-lg p-2 dark:text-neutral-50 tracking-wide">
        Add ingredient
      </button>

   
   <h2 className="text-xl md:text-2xl font-serif mb-3 mt-16">Steps</h2>
   <p className="text-sm font-bold">2 Steps required</p>
    {fieldStepsControl.fields.map((item,idx) => {
    return(
      <div className="flex flex-col w-[70%] mt-4"key={item.id}>
      <label htmlFor={`step ${idx + 1}`}>Step {idx + 1}:</label>
      <input 
      id={`step ${idx + 1}`}
      type="text"
      className="bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded-lg"
      {...register(`steps.${idx}.name`)}
    
      />

        <button 
        type="button"
        onClick={() => fieldStepsControl.remove(idx)}
        className="disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        disabled={fieldStepsControl.fields.length <= 2}  
        >
          Remove step</button>
        <div className="text-sm font-bold">{formState.errors.steps?.[idx]?.name?.message}</div>
    </div>
    )
    })} 
      <button type='button'onClick={() => fieldStepsControl.append({name:''})}className="cursor-pointer mt-4 bg-secondary-400 dark:bg-secondary-900 bg-secondary-100 text-lg p-2 dark:text-neutral-50 tracking-wide">
        Add step
      </button>
      
      <button type="submit"className="cursor-pointer mt-12 mb-12 text-xl tracking-wider bg-green-200 dark:bg-green-800 p-3 rounded-sm hover:bg-green-300 dark:hover:bg-green-900">Save Recipe</button>
    </div>
  </form>)
}
