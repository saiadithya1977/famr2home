import { useState } from 'react'

import './App.css'


function App() {
  const [count, setCount] = useState(0)
  console.log(count)

  return (
    <>
    <div className='flex flex-row'>
      <h1 className='underline'>Adithya</h1>
      <button onClick={()=>setCount(count+1)}>Click</button>
    </div>
    
    </>
  )
}

export default App
