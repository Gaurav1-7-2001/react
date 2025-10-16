function Todo(){
 function callfunc(){
                alert(" Function called");
            }
    return(
        <div>
             <h1>this is Gaurav todo component </h1>
             <img src="https://images.unsplash.com/photo-1575936123452-b67c3203c357?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D&fm=jpg&q=60&w=3000"
             
             alt="gaurav"
             class="photo"

             ></img>

             <ul>
                <li> Invent new traffic light</li>
                <li> rehearse a movie scene</li>
                <li>Improve the spectrum technology</li>
             </ul>
             <button onClick={callfunc}> Click Me !</button>
            

             </div>
    )
}

export default Todo;