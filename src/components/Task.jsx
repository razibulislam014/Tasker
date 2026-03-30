export default function Task({ task, statusUpdate, deleteTask }) {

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
        <span
          className={`text-sm font-medium  ${task.isComplete ? "text-slate-400 line-through" : "text-slate-700"}`}
        >
          {task.task}
        </span>
      </div>
      <div className="flex items-center gap-1">
        <button
          className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded transition-all"
          title="Edit task"
          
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
