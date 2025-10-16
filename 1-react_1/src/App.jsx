import { useState } from 'react'

import Header from './Header';
import User from'./User';


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Header/>
      <User/>
      <h1> counter value : {count}</h1>
      <button  onClick={()=>setCount(count+1)}> incraese count value</button>
   <h1> hello world</h1>
    <h2> hello react</h2>
    </div>
  )
}

export default App;

