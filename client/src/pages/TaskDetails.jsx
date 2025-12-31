import { useLocation, useNavigate } from "react-router-dom";

export default function TaskDetails() {
  const location = useLocation();
  const task = location.state?.task;
  const navigate = useNavigate();

  if (!task) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-600">
        Task not found
      </div>
    );
  }

  // ✅ Priority-based LEFT border + BACKGROUND
  const priorityStyles = {
    high: "border-red-500 bg-red-50",
    medium: "border-orange-500 bg-orange-50",
    low: "border-green-500 bg-green-50",
  };

  // ✅ Status colors
  const statusStyles =
    task.status === "completed"
      ? "bg-green-100 text-green-700"
      : "bg-orange-100 text-orange-700";

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div
        className={`max-w-3xl mx-auto rounded-lg shadow-md border-l-8 p-6 ${priorityStyles[task.priority]}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            {task.title}
          </h2>

          <span className="px-4 py-1 text-sm font-semibold rounded-full bg-white border text-gray-700">
            {task.priority.toUpperCase()}
          </span>
        </div>

        {/* Description */}
        <div className="mb-6">
          <p className="text-sm font-semibold text-gray-600 mb-1">
            Description
          </p>
          <p className="text-gray-700 leading-relaxed">
            {task.description || "No description provided"}
          </p>
        </div>

        {/* Meta Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-semibold text-gray-600">Due Date</p>
            <p className="mt-1 text-gray-800 font-medium">
              {new Date(task.dueDate).toLocaleDateString()}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-600">Status</p>
            <span
              className={`inline-block mt-2 px-4 py-1 rounded-full text-sm font-medium ${statusStyles}`}
            >
              {task.status}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={() => navigate(-1)}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
          >
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
}
