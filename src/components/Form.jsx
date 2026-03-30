import { useState } from "react";

export default function Form({ setTasks, tasks }) {
  const [taskText, setTaskText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (taskText === "") {
      return alert("Add Task");
    }
    const newTask = {
      id: crypto.randomUUID(),
      task: taskText,
      isComplete: false,
    };
    setTasks([...tasks, newTask]);
    setTaskText("");
  }
  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-8">
      <input
        className="flex-grow px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-200 focus:border-slate-400 transition-all text-sm"
        placeholder="Add a new task..."
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
      />
      <button className="bg-slate-800 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-slate-700 transition-colors flex items-center gap-1">
        <span className="material-symbols-outlined text-[18px]">add</span>
      </button>
    </form>
  );
}
