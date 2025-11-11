import { useState } from 'react'
import './App.css'
import Input from './components/Input'
import Board from './components/Board'

function App() {
  const [taskList, setTaskList] = useState([])

  return (
    <div className="todo-container">
      <h1 className="title">TO-DO LIST</h1>
      <Input taskList={taskList} setTaskList={setTaskList} />
      
      <div className="task-grid">
        {taskList.map((task, index) => (
          <Board 
            key={index}
            task={task}
            index={index}
            taskList={taskList}
            setTaskList={setTaskList}
          />
        ))}
      </div>
    </div>
  )
}

export default App
