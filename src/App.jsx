import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/navbar'
import { v4 as uuidv4 } from 'uuid';
import { useEffect } from 'react'


function App() {

  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showfinished, setshowfinished] = useState(true)
 
  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      settodos(todos)
    }
  }, [])
  
  const saveToLs = (params) =>{
    localStorage.setItem("todos",JSON.stringify(todos))
  }

  const togglefinished = (e) => {
   setshowfinished(!showfinished)
  }


  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    settodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id != id
    })
    settodos(newTodos)
    saveToLs()
  }


  const handleDelete = (e, id) => {
    if (confirm('Are you sure you want to delete this Task?')) {
      let index = todos.findIndex(item => {
        return item.id == id
      })
      let newTodos = todos.filter(item => {
        return item.id != id
      })
      settodos(newTodos)
      saveToLs()
    }
  }

  const handleKeyDown = (e) => {
  if (e.key === 'Enter') {
    handleAdd()
  }
}

  const handleAdd = () => {
    if (todo == "") {
      alert("Please enter a Task")
      return
    }
    settodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    settodo("")
    saveToLs()
  }

  const handleChange = (e) => {
    settodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name
    let index = todos.findIndex(item => {
      return item.id == id
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    settodos(newTodos)
    saveToLs() 
  }

  return (
    <>
      <Navbar />

      <div className="container">

       <center>
        <h1 id='tp-heading' style={{paddingLeft:'5px',marginLeft:'0px', fontSize:'45px', color:'darkslateblue'}}>Task-Planner</h1>
        <caption style={{width:'200px',color:'darkgreen'}}>Plan ➡️ Execute ➡️ Finish</caption>
      </center>

        <div className="addtodo">
          <h2 id='heading'>Add a Task</h2>
          <input type="text" id='input' placeholder='Add a Task' onKeyDown={handleKeyDown} onChange={handleChange} value={todo} />
          <button className='butto' style={{backgroundColor:'green', height:'45px',width:'54px',borderRadius:'36px'}} onClick={handleAdd}>Save</button>
        </div>
        <input onChange={togglefinished} type="checkbox" style={{paddingLeft:'5px', marginLeft:'42px', marginTop:'18px'}} checked={showfinished} />  Show Finished
       
        <h2 id='heading2' style={{marginTop:'10px'}}>Your Tasks</h2>

        <div className="todos" style={{maxHeight: '30vh', overflowY: 'auto'}}>
          {todos.length == 0 && <div style={{ paddingLeft: '5px', marginLeft: '40px' }}><i>No Todos to display 🥱😴</i></div>}
          {todos.map(item => {


            return (showfinished || !item.isCompleted) && <div key={item.id} className="todo">
              <div style={{ display: 'flex', gap: '10px' }}>
                <input type="checkbox" onChange={handleCheckbox} style={{ marginLeft: '5px' }} checked={item.isCompleted} name={item.id} id="" />
                <div className="text" style={{ textDecoration: item.isCompleted ? 'line-through' : '' , width:'360px', wordWrap:'break-word'}}>
                  {item.todo}
                </div>
              </div>
              <div className="buttons" style={{display:'flex'}}>
                <button className='butto' style={{backgroundColor:'blue'}} onClick={(e) => handleEdit(e, item.id)}>Edit</button>
                <button className='butto' style={{backgroundColor:'red'}} onClick={(e) => { handleDelete(e, item.id) }}>Delete</button>
              </div>
            </div>
          })}
        </div>


      </div>

    </>
  )
}

export default App
