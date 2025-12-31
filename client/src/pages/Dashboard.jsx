import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import API from "../api/axios";

const LIMIT = 6;

export default function Dashboard() {
  const [tasks,setTasks]=useState([]);
  const [page,setPage]=useState(1);
  const [totalPages,setTotalPages]=useState(1);
  const navigate = useNavigate();

  const fetchTasks = async () => {
    const { data } = await API.get(`/tasks?page=${page}&limit=${LIMIT}`);
    setTasks(data.tasks);
    setTotalPages(data.totalPages);
  };

  useEffect(() => {
    if(!localStorage.getItem("user")) navigate("/");
    fetchTasks();
  }, [page]);

  const addTask = async (task) => {
    await API.post("/tasks",task);
    fetchTasks();
  };

  const updateTask = async (task) => {
    await API.put(`/tasks/${task._id}`,task);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">My Tasks</h1>
        <button onClick={logout} className="bg-red-600 text-white px-4 py-1 rounded">Logout</button>
      </div>

      <TaskForm onAdd={addTask} />

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {tasks.map(task=>(
          <TaskCard key={task._id} task={task} onUpdate={updateTask} onDelete={deleteTask}/>
        ))}
      </div>

      <div className="flex justify-center gap-4 mt-6">
        <button disabled={page===1} onClick={()=>setPage(p=>p-1)} className="px-3 py-1 bg-gray-300 rounded">Prev</button>
        <span>{page} / {totalPages}</span>
        <button disabled={page===totalPages} onClick={()=>setPage(p=>p+1)} className="px-3 py-1 bg-gray-300 rounded">Next</button>
      </div>
    </div>
  );
}
