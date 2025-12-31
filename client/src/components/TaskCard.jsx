import { useState } from "react";
import { Link } from "react-router-dom";
import EditTaskModal from "./EditTaskModal";

const colors = {
  high: "border-red-500 bg-red-50",
  medium: "border-yellow-500 bg-yellow-50",
  low: "border-green-500 bg-green-50"
};

export default function TaskCard({ task, onUpdate, onDelete }) {
  const [showModal, setShowModal] = useState(false);

  const toggleStatus = () => {
    onUpdate({ ...task, status: task.status === "pending" ? "completed" : "pending" });
  };

  const changePriority = (e) => {
    onUpdate({ ...task, priority: e.target.value });
  };

  return (
    <>
      <div className={`border-l-4 p-4 rounded ${colors[task.priority]} flex flex-col gap-2`}>
        <Link
          to="/task-details"
          state={{ task }}
          className="flex-1"
        >
          <h3 className="font-bold">{task.title}</h3>
          <p className="text-sm">{task.description}</p>
          <p className="text-xs mt-1">Due: {task.dueDate}</p>
          <p className={`mt-1 font-semibold ${task.status === 'completed' ? 'text-green-700' : 'text-gray-700'}`}>
            Status: {task.status}
          </p>
        </Link>

        <div className="mt-2 flex gap-2 items-center">
          <button
            className="px-2 py-1 bg-blue-600 text-white rounded"
            onClick={() => setShowModal(true)}
          >
            Edit
          </button>

          <button
            className="px-2 py-1 bg-red-600 text-white rounded"
            onClick={() => {
              if (confirm("Are you sure?")) onDelete(task._id);
            }}
          >
            Delete
          </button>

          <button
            className={`px-2 py-1 rounded ${task.status === "completed" ? "bg-gray-400" : "bg-green-600 text-white"}`}
            onClick={toggleStatus}
          >
            {task.status === "pending" ? "Mark Completed" : "Pending"}
          </button>
        </div>

        <select
          className="mt-2 border p-1 rounded"
          value={task.priority}
          onChange={changePriority}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {showModal && (
        <EditTaskModal
          task={task}
          onClose={() => setShowModal(false)}
          onUpdate={onUpdate}
        />
      )}
    </>
  );
}
