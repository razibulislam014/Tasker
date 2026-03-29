import { useState } from "react";

export default function Form({ setTasks, tasks }) {
  const [task, setTask] = useState({ id: 0, task: "" });

  function handleSubmit(e) {
    e.preventDefault();

    if (task.task === "") {
      return alert("add something");
    }

    const newTask = { ...task, id: crypto.randomUUID() };
    setTasks([...tasks, newTask]);
  }
  return (
    <form className="flex gap-2 mb-8">
      <input
        className="flex-grow px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-200 focus:border-slate-400 transition-all text-sm"
        placeholder="Add a new task..."
        type="text"
        onChange={(e) => setTask({ ...task, task: e.target.value })}
      />
      <button
        onClick={(e) => handleSubmit(e)}
        className="bg-slate-800 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-slate-700 transition-colors flex items-center gap-1"
      >
        <span className="material-symbols-outlined text-[18px]">add</span>
      </button>
    </form>
  );
}
