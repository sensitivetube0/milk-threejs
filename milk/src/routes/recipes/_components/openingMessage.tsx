import { Button } from "@/components/button";
import { Link } from "@tanstack/react-router";


export function OpeningMessage() {

  function handleClick(){

  }

  return (
  <div className="min-h-screen">
    <h2 className="flex flex-col items-center justify-center gap-8 mt-20 text-2xl">Explore our daily recipes 

                <span>or</span> 

<span>share your own Moo’ghna creation</span></h2>
    <Link to='/recipes/create'>
    <Button 
    className="flex justify-self-center mt-20"
    ariaLabel="add your own recipe"
    >
      Create your own
    </Button>
    </Link>
  </div>
  )

}
