import { useTaskStore } from "../store/useTaskStore";
import TaskCard from "./TaskCard";

const PRIORITY_ORDER = { High: 0, Medium: 1, Low: 2 };

export default function TaskList({ onEdit }) {
  const tasks = useTaskStore((state) => state.tasks);

  const sorted = [...tasks].sort(
    (a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
  );

  if (sorted.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-16 gap-3"
        style={{ color: "var(--text-muted)" }}
      >
        <div style={{ fontSize: "2.5rem", lineHeight: 1 }}>📋</div>
        <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-secondary)" }}>
          No tasks yet
        </p>
        <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
          Click "New Task" to get started
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        maxHeight: "calc(100vh - 260px)",
        overflowY: "auto",
        paddingRight: "2px",
      }}
    >
      {sorted.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={onEdit} />
      ))}
    </div>
  );
}