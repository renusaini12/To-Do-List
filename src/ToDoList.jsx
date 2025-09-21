import { useState } from "react";
import "./index.css";

const ToDoList = () => {
  const [tasks, setTasks] = useState([
    "Eat Breakfast",
    "Take a shower",
    "Walk the dog",
  ]);
  const [newTask, SetnewTask] = useState("");

  function handleInputChange(event) {
    SetnewTask(event.target.value);
  }

  function addTask() {
    if (newTask.trim() !== "") {
      setTasks((t) => [...t, newTask]);
      SetnewTask("");
    }
  }

  function deleteTask(index) {
    const UpdatedTask = tasks.filter((_, i) => i !== index);
    setTasks(UpdatedTask);
  }

  function moveTaskUp(index) {
    if (index > 0) {
      const UpdatedTasks = [...tasks];
      [UpdatedTasks[index], UpdatedTasks[index - 1]] = [
        UpdatedTasks[index - 1],
        UpdatedTasks[index],
      ];
      setTasks(UpdatedTasks);
    }
  }

  function moveTaskDown(index) {
    if (index < tasks.length - 1) {
      const UpdatedTasks = [...tasks];
      [UpdatedTasks[index], UpdatedTasks[index + 1]] = [
        UpdatedTasks[index + 1],
        UpdatedTasks[index],
      ];
      setTasks(UpdatedTasks);
    }
  }

  return (
    <>
      <div className="to-do-list">
        <h1>To-Do-List</h1>
        <div>
          <input
            type="text"
            placeholder="Enter a task..."
            value={newTask}
            onChange={handleInputChange}
          />
          <button className="add-button" onClick={addTask}>
            Add
          </button>
        </div>
        <ol>
          {tasks.map((task, index) => (
            <li key={index}>
              <span className="text">{task}</span>
              <button
                className="delete-button"
                onClick={() => deleteTask(index)}
              >
                Delete
              </button>
              <button className="move-button" onClick={() => moveTaskUp(index)}>
                ☝
              </button>
              <button
                className="move-button"
                onClick={() => moveTaskDown(index)}
              >
                👇
              </button>
            </li>
          ))}
        </ol>
      </div>
      ;
    </>
  );
};

export default ToDoList;
