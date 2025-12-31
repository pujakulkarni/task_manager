export default function TaskForm({ onAdd }) {
  const submit = (e) => {
    e.preventDefault();
    const form = e.target;
    onAdd({
      title: form.title.value,
      description: form.description.value,
      dueDate: form.dueDate.value,
      priority: form.priority.value
    });
    form.reset();
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow flex gap-2 flex-wrap">
      <input name="title" placeholder="Title" className="border p-2" required />
      <input name="description" placeholder="Description" className="border p-2" required />
      <input type="date" name="dueDate" className="border p-2" required />
      <select name="priority" className="border p-2">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button className="bg-green-600 text-white px-4">Add</button>
    </form>
  );
}
