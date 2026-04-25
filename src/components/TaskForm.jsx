import { useState } from "react";
import { X, Plus } from "lucide-react";
import { useTaskStore } from "../store/useTaskStore";

export default function TaskForm({ editingTask, onClose }) {
  const addTask = useTaskStore((state) => state.addTask);
  const updateTask = useTaskStore((state) => state.updateTask);

  const [title, setTitle] = useState(editingTask?.title || "");
  const [description, setDescription] = useState(editingTask?.description || "");
  const [priority, setPriority] = useState(editingTask?.priority || "Medium");

  const isEditing = !!editingTask;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (isEditing) {
      updateTask(editingTask.id, { title, description, priority });
    } else {
      addTask({ title, description, priority });
    }

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-md rounded-2xl shadow-2xl overflow-hidden"
        style={{
          background: "var(--modal-bg)",
          border: "1px solid var(--border)",
          animation: "modalIn 0.2s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <h2 style={{ fontFamily: "'Sora', sans-serif", fontSize: "1.1rem", fontWeight: 600, color: "var(--text-primary)" }}>
            {isEditing ? "Edit task" : "New task"}
          </h2>
          <button
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 rounded-lg transition-all"
            style={{ color: "var(--text-muted)", background: "var(--btn-secondary)" }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4">
          {/* Title */}
          <div className="flex flex-col gap-1.5">
            <label style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-muted)", letterSpacing: "0.05em", textTransform: "uppercase" }}>
              Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              autoFocus
              style={{
                background: "var(--input-bg)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "10px 14px",
                fontSize: "0.95rem",
                color: "var(--text-primary)",
                outline: "none",
                transition: "border-color 0.2s",
                fontFamily: "'DM Sans', sans-serif",
              }}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
            />
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-muted)", letterSpacing: "0.05em", textTransform: "uppercase" }}>
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add details (optional)..."
              rows={3}
              style={{
                background: "var(--input-bg)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "10px 14px",
                fontSize: "0.9rem",
                color: "var(--text-primary)",
                outline: "none",
                resize: "none",
                transition: "border-color 0.2s",
                fontFamily: "'DM Sans', sans-serif",
                lineHeight: 1.6,
              }}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
            />
          </div>

          {/* Priority */}
          <div className="flex flex-col gap-1.5">
            <label style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-muted)", letterSpacing: "0.05em", textTransform: "uppercase" }}>
              Priority
            </label>
            <div className="flex gap-2">
              {["Low", "Medium", "High"].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  style={{
                    flex: 1,
                    padding: "8px 0",
                    borderRadius: "8px",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.15s",
                    border: priority === p ? "2px solid transparent" : "2px solid var(--border)",
                    background:
                      priority === p
                        ? p === "High" ? "var(--priority-high-bg)" : p === "Medium" ? "var(--priority-medium-bg)" : "var(--priority-low-bg)"
                        : "var(--btn-secondary)",
                    color:
                      priority === p
                        ? p === "High" ? "var(--priority-high-text)" : p === "Medium" ? "var(--priority-medium-text)" : "var(--priority-low-text)"
                        : "var(--text-muted)",
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl font-semibold transition-all"
              style={{
                background: "var(--btn-secondary)",
                color: "var(--text-secondary)",
                border: "1px solid var(--border)",
                fontSize: "0.9rem",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
              style={{
                background: "var(--accent)",
                color: "#fff",
                border: "none",
                fontSize: "0.9rem",
                fontFamily: "'DM Sans', sans-serif",
                cursor: "pointer",
              }}
            >
              {!isEditing && <Plus size={16} />}
              {isEditing ? "Update task" : "Create task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}