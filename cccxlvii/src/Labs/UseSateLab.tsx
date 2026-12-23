import { useState } from "react"

function UseStateLab() {
    const [count,setCount] = useState(0)
    function handleAdd(event:React.SyntheticEvent){
        event.preventDefault()
        setCount(count + 1)
        setCount(count + 1)
        setCount(count + 1)
    }
        const [num,setNum] = useState(0)
    function handleNum(event:React.SyntheticEvent){
        event.preventDefault()
        setNum(num => num + 1)
        setNum(num => num + 1)
        setNum(num => num + 1)
    }
  return (
    <div className="bg-fuchsia-500 h-screen text-2xl flex items-center justify-center font-mono text-white font-semibold flex-col">
       <div className="flex items-center gap-50">
        <p>{count}</p>
        <p>{num}</p>
       </div>
      <div className="flex items-center gap-6 ">
         <button onClick={handleAdd} className="bg-amber-500 cursor-pointer rounded-lg p-3 shadow-lg mt-4">ADD +3</button>
         <button onClick={() => setCount(0)} className="bg-amber-500 cursor-pointer rounded-lg p-3 shadow-lg mt-4">reset</button>
          <button onClick={handleNum} className="bg-cyan-500 cursor-pointer rounded-lg p-3 shadow-lg mt-4">ADD +3</button>
         <button onClick={()=> setNum(0)} className="bg-cyan-500 cursor-pointer rounded-lg p-3 shadow-lg mt-4">reset</button>
      </div>
    </div>
  )
}

export default UseStateLab