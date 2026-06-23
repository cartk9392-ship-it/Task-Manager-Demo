import { useState } from "react";

import React from "react";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    onAddTask(title);

    setTitle("");
  };
  return (
    <form className="flex gap-2 mb-6" onSubmit={handleSubmit}>
      <input
        className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        type="text"
        placeholder="Enter Task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-4 py-2 rounded transition-colors" type="submit">Submit</button>
    </form>
  );
}

export default TaskForm;
