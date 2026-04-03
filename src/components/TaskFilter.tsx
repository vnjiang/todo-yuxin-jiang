// src/components/TaskFilter.jsx
import React, { useState } from "react";

type TaskFilterProps = {
  onFilter: (value: string) => void;
};

const TaskFilter: React.FC<TaskFilterProps> = ({ onFilter }) => {
  const [query, setQuery] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    onFilter(val);
  };

  const clear = () => {
    setQuery("");
    onFilter("");
  };

  return (
    <div className="relative w-full">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search tasks..."
        className="h-11 w-full rounded-xl border border-slate-200/70 bg-white px-4 pr-10 text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-slate-400"
      />
      {query && (
        <button
          type="button"
          onClick={clear}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100"
          aria-label="Clear search"
          title="Clear"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default TaskFilter;
