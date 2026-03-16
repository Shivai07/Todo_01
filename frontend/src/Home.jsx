import React, { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'


import Create from './Create'

function Home() {
    const[todos,setTodos]=useState([])
const addTodo=(newTodo)=>{
  setTodos([...todos,newTodo])
}

    useEffect(()=>{
  axios.get('http://localhost:3001/get')
  .then(result=>setTodos(result.data))
  .catch(err=>console.log(err))
    },[])

const handleDelete =(id)=>{
axios.delete(`http://localhost:3001/delete/${id}`)
  .then(()=>{
   setTodos(todos.filter(todo=>todo._id !==id))
  })
  .catch(err=>console.log(err))
}
const handleToggle=(id,done)=>{
axios.put(`http://localhost:3001/update/${id}`,{done:!done})
.then(result=>{
  setTodos(
    todos.map(todo=>todo._id === id? result.data:todo)
  )
})
.catch(err=>console.log(err))
}

  return (
    <div className="container">
      <h1> Todo List</h1>
      <Create addTodo={addTodo} />
{
    todos.length === 0
    ?
    <div><h2>No Record</h2></div>
    :
    todos.map(todo=>(
        <div className="todo" key={todo._id}>
           <div
      className={`circle ${todo.done ? "done" : ""}`}
      onClick={() => handleToggle(todo._id, todo.done)}
    ></div>
           <span className={todo.done ? "completed" : ""}>{todo.task}</span>
           <button 
              className="delete-btn"
              onClick={()=>handleDelete(todo._id)}
            >
              ❌
            </button>
           
        </div>
    ))
}
    </div>
  )
}

export default Home
