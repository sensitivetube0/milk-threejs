import { useFrame } from "@react-three/fiber"
// import your actual Zustand store instance instead of the hook
import { useClockStore } from "@/stores/clock"  // update the path and name as needed

// Define the type of your clock store state




export function SceneClock() {
  useFrame((state, delta) => {
    // 1. Fetch the state safely
    const store = useClockStore.getState()
    const newTime = store.uTime + delta

    // 2. Silently overwrite the property without making React re-render
    useClockStore.setState({ uTime: newTime }, false)
    
  })

  return null
}

