import React from "react";
import axios from "axios";
import { useState } from "react";

function Create({addTodo}) {
  const [task, setTask] = useState("");
  const handleAdd = () => {
     if (task.trim() === "") {
    alert("Please enter a task");
    return;
  }
    axios
      .post("http://localhost:3001/app", { task: task })
      // .post("http://YOUR_SERVER_IP:3001/app", { task: task })
      .then((result) => {
        addTodo(result.data);
         setTask("");
      })
      .catch((err) => console.log(err));
  };
  return (
    <div>
    <input
  type="text"
  placeholder="Enter Todo"
  value={task}
  onChange={(e) => setTask(e.target.value)}
/>

      <button type="button" onClick={handleAdd}>
        {" "}
        Add
      </button>
    </div>
  );
}

export default Create;
