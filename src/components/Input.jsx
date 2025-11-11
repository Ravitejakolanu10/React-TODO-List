import { useState } from "react";

function Input({ taskList, setTaskList }) {
  const [input, setInput] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    setTaskList([...taskList, input.trim()]);
    setInput("");
  };

  return (
    <form className="input-form" onSubmit={handleAddTask}>
      <input
        type="text"
        placeholder="Add a Task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default Input;
