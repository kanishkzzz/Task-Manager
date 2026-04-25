import { useState } from "react";
import { ChevronDown, Edit2, Trash2 } from "lucide-react";
import { useTaskStore } from "../store/useTaskStore";

const PRIORITY_STYLES = {
  High:   { bg: "var(--priority-high-bg)",   text: "var(--priority-high-text)",   dot: "#ef4444" },
  Medium: { bg: "var(--priority-medium-bg)", text: "var(--priority-medium-text)", dot: "#f59e0b" },
  Low:    { bg: "var(--priority-low-bg)",    text: "var(--priority-low-text)",    dot: "#22c55e" },
};

function formatDate(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now - date;
  const mins = Math.floor(diffMs / 60000);
  const hours = Math.floor(diffMs / 3600000);
  const days = Math.floor(diffMs / 86400000);

  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function TaskCard({ task, onEdit }) {
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const [expanded, setExpanded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const pStyle = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Low;

  return (
    <div
      style={{
        background: "var(--card-bg)",
        border: "1px solid var(--border)",
        borderRadius: "14px",
        overflow: "hidden",
        transition: "box-shadow 0.2s, border-color 0.2s",
        marginBottom: "10px",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--border-hover)";
        e.currentTarget.style.boxShadow = "var(--card-shadow)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Collapsed Header */}
      <div
        className="flex items-center gap-3 px-4 py-3.5 cursor-pointer select-none"
        onClick={() => setExpanded((v) => !v)}
      >
        {/* Priority dot */}
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: pStyle.dot,
            flexShrink: 0,
            boxShadow: `0 0 6px ${pStyle.dot}80`,
          }}
        />

        {/* Title */}
        <span
          style={{
            flex: 1,
            fontSize: "0.93rem",
            fontWeight: 600,
            color: "var(--text-primary)",
            fontFamily: "'DM Sans', sans-serif",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {task.title}
        </span>

        {/* Priority badge */}
        <span
          style={{
            padding: "3px 10px",
            borderRadius: "999px",
            fontSize: "0.72rem",
            fontWeight: 700,
            letterSpacing: "0.04em",
            background: pStyle.bg,
            color: pStyle.text,
            flexShrink: 0,
            textTransform: "uppercase",
          }}
        >
          {task.priority}
        </span>

        {/* Chevron */}
        <ChevronDown
          size={16}
          style={{
            color: "var(--text-muted)",
            flexShrink: 0,
            transition: "transform 0.25s",
            transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </div>

      {/* Expanded Details */}
      {expanded && (
        <div
          style={{
            borderTop: "1px solid var(--border)",
            background: "var(--card-expanded-bg)",
            padding: "14px 16px",
            animation: "expandIn 0.2s ease",
          }}
        >
          {/* Description */}
          {task.description ? (
            <p
              style={{
                fontSize: "0.875rem",
                color: "var(--text-secondary)",
                lineHeight: 1.65,
                marginBottom: "14px",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {task.description}
            </p>
          ) : (
            <p
              style={{
                fontSize: "0.82rem",
                color: "var(--text-muted)",
                fontStyle: "italic",
                marginBottom: "14px",
              }}
            >
              No description added.
            </p>
          )}

          {/* Footer */}
          <div
            className="flex items-center justify-between"
            style={{ paddingTop: "10px", borderTop: "1px solid var(--border)" }}
          >
            <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "monospace" }}>
              {formatDate(task.createdAt)}
            </span>

            <div className="flex items-center gap-1">
              <button
                onClick={() => onEdit(task)}
                title="Edit task"
                style={{
                  padding: "6px",
                  borderRadius: "8px",
                  border: "none",
                  background: "transparent",
                  color: "var(--text-muted)",
                  cursor: "pointer",
                  transition: "all 0.15s",
                  display: "flex",
                  alignItems: "center",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--btn-secondary)";
                  e.currentTarget.style.color = "var(--text-primary)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "var(--text-muted)";
                }}
              >
                <Edit2 size={15} />
              </button>

              <button
                onClick={() => setConfirmDelete(true)}
                title="Delete task"
                style={{
                  padding: "6px",
                  borderRadius: "8px",
                  border: "none",
                  background: "transparent",
                  color: "var(--text-muted)",
                  cursor: "pointer",
                  transition: "all 0.15s",
                  display: "flex",
                  alignItems: "center",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--priority-high-bg)";
                  e.currentTarget.style.color = "var(--priority-high-text)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "var(--text-muted)";
                }}
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>

          {/* Delete Confirmation */}
          {confirmDelete && (
            <div
              style={{
                marginTop: "10px",
                padding: "12px 14px",
                borderRadius: "10px",
                background: "var(--priority-high-bg)",
                border: "1px solid var(--priority-high-text)22",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                animation: "expandIn 0.15s ease",
              }}
            >
              <span style={{ fontSize: "0.83rem", fontWeight: 600, color: "var(--priority-high-text)" }}>
                Delete this task?
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => deleteTask(task.id)}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "6px",
                    background: "#ef4444",
                    color: "#fff",
                    border: "none",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
                <button
                  onClick={() => setConfirmDelete(false)}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "6px",
                    background: "var(--btn-secondary)",
                    color: "var(--text-secondary)",
                    border: "1px solid var(--border)",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}