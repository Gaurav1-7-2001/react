import { getDefaultLibFileName } from "typescript"

function App(){

  function fruit(){
    alert("apple");
  }

  let callfunction= ()=>{
    alert("call function");
  }

  // parameteriized function

let fruits= (n2)=>{
    alert( n2);
  }

  

  return(
    <div>

      <h1> onCick Event  with funtion and parameterized function</h1>
    
    <button onClick={callfunction}> click me</button>
   
   {/* normal function */}
    <button onClick={fruit}>apple </button>
    
    {/* parameterized fucntion */}
<button onClick={()=>fruits("banana")}> banana</button>

    </div>

  )
}

export default App;