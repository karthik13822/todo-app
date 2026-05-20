import './App.css';
import Todocard from './components/Todocard.js'
import { useState,useEffect} from 'react';

function App() {
  const [inputs,setInput]=useState("")
  const [todos, setTodos] = useState(() => {
  const savedTodos =
    JSON.parse(localStorage.getItem("todos"))

  return savedTodos || []
})
const [filter,setFilter]=useState("All")
const [searchInput,setSearchInput]=useState("")
const [sortedBy,setSortedBy]=useState("newest")

const changeInDropDown=(event)=>(
  setFilter(event.target.value)
)
  const changeInInput=(event)=>(
    setInput(event.target.value)
  )
  const changeInToggle=(id)=>{
    const updatedTodos=todos.map(each=>{
      if(each.id===id){
        return{
           ...each,
           completed:!each.completed   
        }
      }
      return each
    })
    setTodos(updatedTodos)
  }
  const deleteTodo=(id)=>{
    const updatedTodos=todos.filter(each=>each.id!==id)
    setTodos(updatedTodos)
  }
  const addTodo=()=>{
    if(inputs.trim()!==""){
      console.log(inputs)
      setInput("") 
      const newTodo={
        id:Date.now(),
        text:inputs,
        completed:false
      }  
      setTodos([...todos,newTodo]) 
      setFilter("All")
    }
    else{
      alert("Please enter a task")
    }
  }
  const filteredTodos=todos.filter(each=>{
    if((filter==="Completed")&&(!each.completed)){
      return false
    }
    if((filter==="Active")&&(each.completed)){
      return false
    }
    return each.text.toLowerCase().includes(searchInput.toLowerCase())
  })
const sortedTodo=[...filteredTodos]
sortedTodo.sort((a,b)=>{
  if(sortedBy==="newest"){
    return b.id-a.id
  }
  if(sortedBy==="oldest"){
    return a.id-b.id
  }
  if(sortedBy==="az"){
    return a.text.localeCompare(b.text)
  }
  if(sortedBy==="za"){
    return b.text.localeCompare(a.text)
  }
  if(sortedBy==="completed"){
    return b.completed-a.completed
  }
  return 0
})
  const editTodo=(id,editedText)=>{
    const updatedTodos=todos.map(each=>{
      if(each.id===id){
        return{
          ...each,
          text:editedText
        }
      }
      return each
    })
    setTodos(updatedTodos)
  }
  
  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos))
  },[todos])


  return (
    <div className="card " id="list1" style={{borderRadius: "0.75rem", backgroundColor: "#eff1f2"}}>
        <p className="h1 text-center mt-3 mb-4 pb-3 text-primary">
              <i className="fas fa-check-square me-1"></i>
              <u>My Todo-s</u>
        </p>
        <div className="pb-2">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex flex-row align-items-center">
                    <input onChange={changeInInput} value={inputs} placeholder="Add a new task" type="text" className="form-control form-control-lg" id="exampleFormControlInput1"
                      />
                    <a href="#!" data-mdb-tooltip-init title="Set due date"><i
                        className="fas fa-calendar-alt fa-lg me-3"></i></a>
                    <div>
                      <button onClick={addTodo}  type="button" data-mdb-button-init data-mdb-ripple-init className="btn btn-primary">Add</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="pb-2 search-container">
  <div className="card search-card">
    <div className="card-body">
      <div className="d-flex flex-row align-items-center">
        <input
          onChange={(e) => setSearchInput(e.target.value)}
          value={searchInput}
          placeholder="Search tasks"
          type="text"
          className="form-control form-control-lg"
          id="searchInput"
        />
      </div>
    </div>
  </div>
</div>
        <hr className="my-4"></hr>
          <div className="d-flex justify-content-end align-items-center mb-4 pt-2 pb-3">
              <p className="small mb-0 me-2 text-muted">Filter</p>
              <select value={filter} onChange={changeInDropDown}  data-mdb-select-init>
                <option value="All">All</option>
                <option value="Completed">Completed</option>
                <option value="Active">Active</option>
              </select>
              <p className="small mb-0 ms-4 me-2 text-muted">Sort</p>
              <select value={sortedBy} onChange={(e)=>setSortedBy(e.target.value)}   data-mdb-select-init>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="az">A-Z</option>
                <option value="za">Z-A</option>
                <option value="completed">Completed First</option>

              </select>
            </div>
        <div>
          <ul>
          {sortedTodo.map(each=>(
            <Todocard editTodo={editTodo} key={each.id} todo={each} deleteTodo={deleteTodo} changeInToggle={changeInToggle}/>
          ))}
          </ul>
        </div>
    </div>
  );
}

export default App;
