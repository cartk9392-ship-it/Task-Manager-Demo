function TaskItem({ task, onDelete, onToggle }) {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded mb-2 hover:bg-gray-100 transition-colors">
      <span className="text-gray-700 font-medium flex-1">{task.title}</span>

      <span
        className={`text-xs px-2 py-1 rounded-full mr-2 ${
          task.status
            ? "bg-green-100 text-green-800"
            : "bg-yellow-100 text-yellow-800"
        }`}
      >
        {task.status ? "Completed" : "Pending"}
      </span>

      <button
        className="text-sm bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded mr-2"
        onClick={() => onToggle(task.id)}
      >
        Toggle
      </button>

      <button
        className="text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default TaskItem;
