import { useState } from "react";
import { Plus } from "lucide-react";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import { useTaskStore } from "./store/useTaskStore";

export default function App() {
  const tasks = useTaskStore((state) => state.tasks);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const openCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingTask(null);
  };

  const counts = {
    High: tasks.filter((t) => t.priority === "High").length,
    Medium: tasks.filter((t) => t.priority === "Medium").length,
    Low: tasks.filter((t) => t.priority === "Low").length,
  };

  return (
    <>
      {/* ── Global Styles & CSS Variables ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=DM+Sans:wght@400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg:                  #0f1117;
          --surface:             #161922;
          --card-bg:             #1c2030;
          --card-expanded-bg:    #181c28;
          --modal-bg:            #1c2030;
          --input-bg:            #141720;
          --border:              rgba(255,255,255,0.08);
          --border-hover:        rgba(255,255,255,0.16);
          --text-primary:        #f0f2f8;
          --text-secondary:      #9aa0b8;
          --text-muted:          #5a6080;
          --accent:              #5b73f5;
          --btn-secondary:       rgba(255,255,255,0.05);
          --card-shadow:         0 4px 24px rgba(0,0,0,0.35);

          --priority-high-bg:    rgba(239,68,68,0.12);
          --priority-high-text:  #f87171;
          --priority-medium-bg:  rgba(245,158,11,0.12);
          --priority-medium-text:#fbbf24;
          --priority-low-bg:     rgba(34,197,94,0.12);
          --priority-low-text:   #4ade80;
        }

        body {
          background: var(--bg);
          min-height: 100vh;
          font-family: 'DM Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 999px; }

        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.94) translateY(8px); }
          to   { opacity: 1; transform: scale(1)    translateY(0);   }
        }

        @keyframes expandIn {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0);    }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>

      {/* ── Layout ── */}
      <div style={{ minHeight: "100vh", background: "var(--bg)", padding: "32px 16px" }}>
        <div style={{ maxWidth: "560px", margin: "0 auto" }}>

          {/* ── Header ── */}
          <div style={{ marginBottom: "28px", animation: "fadeUp 0.4s ease both" }}>
            <h1
              style={{
                fontFamily: "'Sora', sans-serif",
                fontSize: "clamp(1.6rem, 5vw, 2.2rem)",
                fontWeight: 700,
                color: "var(--text-primary)",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                marginBottom: "6px",
              }}
            >
              My Tasks
            </h1>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
              {tasks.length === 0
                ? "Nothing here yet"
                : `${tasks.length} task${tasks.length !== 1 ? "s" : ""} — sorted by priority`}
            </p>
          </div>

          {/* ── Priority Summary Chips ── */}
          {tasks.length > 0 && (
            <div
              className="flex gap-2"
              style={{ marginBottom: "20px", animation: "fadeUp 0.4s 0.05s ease both", opacity: 0 }}
            >
              {[
                { label: "High",   count: counts.High,   bg: "var(--priority-high-bg)",   text: "var(--priority-high-text)"   },
                { label: "Medium", count: counts.Medium, bg: "var(--priority-medium-bg)", text: "var(--priority-medium-text)" },
                { label: "Low",    count: counts.Low,    bg: "var(--priority-low-bg)",    text: "var(--priority-low-text)"    },
              ].map(({ label, count, bg, text }) => (
                <div
                  key={label}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "999px",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    background: bg,
                    color: text,
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                  }}
                >
                  <span>{label}</span>
                  <span
                    style={{
                      background: text,
                      color: "var(--bg)",
                      borderRadius: "999px",
                      width: 18,
                      height: 18,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.68rem",
                      fontWeight: 800,
                    }}
                  >
                    {count}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* ── New Task Button ── */}
          <button
            onClick={openCreate}
            style={{
              width: "100%",
              padding: "12px 0",
              marginBottom: "20px",
              borderRadius: "12px",
              background: "var(--accent)",
              color: "#fff",
              border: "none",
              fontSize: "0.9rem",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              transition: "opacity 0.15s, transform 0.15s",
              animation: "fadeUp 0.4s 0.1s ease both",
              opacity: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <Plus size={18} />
            New Task
          </button>

          {/* ── Task List ── */}
          <div style={{ animation: "fadeUp 0.4s 0.15s ease both", opacity: 0 }}>
            <TaskList onEdit={openEdit} />
          </div>
        </div>
      </div>

      {/* ── Modal ── */}
      {modalOpen && (
        <TaskForm editingTask={editingTask} onClose={closeModal} />
      )}
    </>
  );
}

