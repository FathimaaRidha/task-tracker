export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <span className="task-text">{task.text}</span>
      <div className="task-buttons">
        <button onClick={() => onToggle(task.id)}>
          {task.completed ? "↩️" : "✅"}
        </button>
        <button onClick={() => onDelete(task.id)}>🗑️</button>
      </div>
    </div>
  );
}
