import { useState } from "react";

export default function EditTaskModal({ task, onClose, onUpdate }) {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [dueDate, setDueDate] = useState(task.dueDate);

  const handleSave = () => {
    onUpdate({ ...task, title, description, dueDate });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow w-96 flex flex-col gap-3">
        <h3 className="font-bold text-lg">Edit Task</h3>
        <input className="border p-2 rounded" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="border p-2 rounded" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input type="date" className="border p-2 rounded" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        <div className="flex justify-end gap-2">
          <button className="px-3 py-1 bg-gray-300 rounded" onClick={onClose}>Cancel</button>
          <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
}
