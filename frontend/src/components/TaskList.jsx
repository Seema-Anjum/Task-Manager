import { useState, useEffect } from "react";
import "./TaskList.css";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("");

  const fetchTasks = async (filterStatus) => {
    let url = "http://localhost:3000/tasks";
    if (filterStatus) url += `?status=${filterStatus}`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
    
  };

  useEffect(() => {
    fetchTasks(filter);
  }, [filter]);

  return (
    <div>
      <select onChange={(e) => setFilter(e.target.value)} value={filter}>
        <option value="">All</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>

      <table className="task-table">
        <thead>
          <tr>
            <th>Title</th><th>Description</th><th>Due Date</th><th>Priority</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t.id}>
              <td>{t.title}</td>
              <td>{t.description}</td>
              <td>{t.due_date}</td>
              <td>{t.priority}</td>
              <td>{t.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskList;
