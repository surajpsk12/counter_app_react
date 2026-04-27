import { useState } from 'react'
import './App.css'


function App() {

  const [count,setCount] = useState(0)

  function increaseHandler() {
    setCount(count + 1)
  }

  function decreaseHandler() {
    setCount(count - 1)
  }

  function resetHandler() {
    setCount(0)
  }
  
  return (
    <div className="w-[100vw] h-[100vh] flex flex-col items-center justify-center bg-[#344151] gap-10">
      <div className="text-[#0968d4] font-medium text-2xl "> Increment & Decrement </div>
        <div className="bg-white flex justify-center gap-12  py-3 rounded-sm text-[25px] text-[#344151] font-medium text-2xl">
          <button onClick={decreaseHandler}  className="border-r-2 text-center w-20 text-5xl border-[#bfbfbf]">
           - 
           </button>
          <div className="font-bold text-center g-12  text-5xl">
           {count} 
           </div>
          <button onClick={increaseHandler}  className="border-l-2 text-center w-20 text-5xl border-[#bfbfbf]">
           + 
           </button>

        </div>
        <button onClick={resetHandler}  className="bg-[#0398d4] text-white font-medium py-2 px-5 rounded-sm text-lg">
         Reset
        </button>
    </div>
  )
}

export default App
