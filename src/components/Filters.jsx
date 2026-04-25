import { useState } from "react";
import { useTaskStore } from "../store/useTaskStore";

export default function Filters() {
  const tasks = useTaskStore((state) => state.tasks);

  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("All");
  const [sort, setSort] = useState("new");

  let filtered = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  if (priority !== "All") {
    filtered = filtered.filter((t) => t.priority === priority);
  }

  if (sort === "new") {
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else {
    filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }

  return (
    <>
      <input placeholder="Search" onChange={(e) => setSearch(e.target.value)} />
      <select onChange={(e) => setPriority(e.target.value)}>
        <option>All</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <select onChange={(e) => setSort(e.target.value)}>
        <option value="new">Newest</option>
        <option value="old">Oldest</option>
      </select>

      {filtered.map((task) => (
        <div key={task.id}>{task.title}</div>
      ))}
    </>
  );
}