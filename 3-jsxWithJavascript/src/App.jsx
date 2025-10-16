
function App(){
  
  let name="gaurav";
  let x=95;
  let y=90;


  // use of funtion
  function sum(a,b){
    return a+b;
  }
// use of condiotional peration
  function operation(a,b,op){
    if(op=="+"){
      return a+b;
    }
    else if(op=="-"){
      return a-b;
    }
    else if(op=="*"){
      return a*b;
    }else{
      return a/b;
    }
  }

  // object
  const userObj={
    name :"gaurav",
    city:"tundla",
    email:"gaurav@gmail.com"
  }
// use of array

const array=["sam","john", "cersei"];


// use of image 

let path="https://www.propertyfinder.ae/blog/wp-content/uploads/2024/09/All-About-IMG-Worlds-of-Adventure1.jpg"

  return(
    <div>
      <h1> Jsx With Curly Braces By </h1>
    <h2>{name?name:"user not found"}</h2>
    <h2> add:{x+y}   sub :{x-y}  mul:{x*y}  div:{x/y}  mod :{x%y}</h2>
    <h2> {sum(50,60)}</h2>
    <h2> { operation(2,4,"+")}</h2>

    <h2> {userObj.email}</h2>
    
    <h2>{array[1]}</h2>
    <input type="text" value={name}/>
  <br></br>
 
    <img  src={path}
    />
  
    </div>


  )
}

export default App;