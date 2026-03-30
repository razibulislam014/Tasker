import { useState } from "react";
import { IoEnterOutline } from "react-icons/io5";

export default function Task({
  task,
  statusUpdate,
  deleteTask,
  setTasks,
  tasks,
}) {
  const [isEditTask, setIsEditTask] = useState(false);
  const [editTask, setEditTask] = useState({});

  function handleEdit(e) {
    e.preventDefault();
    let previousTasks = tasks.filter((tsk) => tsk.id != task.id);
    previousTasks.push(editTask);

    setTasks(previousTasks.sort((a, b) => a - b));
    setIsEditTask(false);
  }
  return (
    <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:border-slate-200 transition-colors group">
      <div className="flex items-center gap-3">
        <input
          className="h-4 w-4 rounded border-slate-300 text-slate-800 focus:ring-slate-500 cursor-pointer"
          type="checkbox"
          onChange={() => statusUpdate(task.id)}
          defaultChecked={task.isComplete}
          id={`${task.id}`}
        />
        {!isEditTask ? (
          <span
            className={`text-sm font-medium  ${task.isComplete ? "text-slate-400 line-through" : "text-slate-700"}`}
          >
            {task.task}
          </span>
        ) : (
          <div className="relative flex items-center w-full max-w-md">
            <input
              className="w-full pl-4 pr-12 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-200 focus:border-slate-400 transition-all text-sm placeholder-slate-400"
              placeholder="Edit Task"
              type="text"
              value={editTask.task}
              onChange={(e) =>
                setEditTask({ ...editTask, task: e.target.value })
              }
            />
            <button
              type="button"
              className="absolute right-2 p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-200/50 rounded-md transition-all focus:outline-none"
              aria-label="Edit task"
              onClick={(e) => handleEdit(e)}
            >
              <IoEnterOutline className="text-xl" />
            </button>
          </div>
        )}
      </div>
      <div className="flex items-center gap-1">
        <button
          className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded transition-all"
          title="Edit task"
          onClick={() => {
            setIsEditTask(!isEditTask);
            setEditTask(task);
          }}
        >
          <span className="material-symbols-outlined text-[18px]">edit</span>
        </button>
        <button
          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-all"
          title="Delete task"
          onClick={() => deleteTask(task.id)}
        >
          <span className="material-symbols-outlined text-[18px]">delete</span>
        </button>
      </div>
    </div>
  );
}
