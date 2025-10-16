
import Login,{Profile,Setting,UserKey} from './UserComponent'
import Todo from './Todo'

function App(){

  const name="gaurav baghel"

  return(
    <div>

      <Todo/>
      {/* <h1> this is component : {name}</h1>
      <Fruit/>
      <Color/>
      <Marvels/>
      <button onClick={()=>{alert(`hello ! ${name}`)}}> CLick me</button> */}

    {/* <hr></hr>
    <h1> Import and export component</h1>

    <h1> default export,name export , multiple export</h1>
    <Login/>
    <Profile></Profile>
    <Setting/>
  <h1>userKey {UserKey}</h1>    
     */}
</div>
  )
  }



// other component

function Fruit(){
  return(
    <div>
      <h1>apple</h1>
      <h1>mango</h1>
    </div>
  )
}

function Color(){
  return(
    <div>
      <h1>red</h1>
      <h1>yellow</h1>
    </div>
  )
}

//3 component

function Marvels(){
  return(
    <div>
      <h1> Captain marvel</h1>
      <h1>thor</h1>
    </div>
  )
}

  export default App;
