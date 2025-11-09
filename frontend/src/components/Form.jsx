import { useState } from "react";
import "./form.css";

const Form = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Low",
    due_date: "",
    status: "Open",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      console.log("Task added:", data);
      alert("Task added successfully!");
      setFormData({ title: "", description: "", priority: "Low", due_date: "", status: "Open" });
    } catch (error) {
      console.error("Error adding task:", error);
      alert("Failed to add task");
    }
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <div className="form-control">
        <label>Title</label>
        <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Add Title" />
      </div>

      <div className="form-control">
        <label>Description</label>
        <input type="text" name="description" value={formData.description} onChange={handleChange} placeholder="Add description" />
      </div>

      <div className="form-control">
        <label>Priority</label>
        <select name="priority" value={formData.priority} onChange={handleChange}>
          <option value="Low">Low</option>
          <option value="Medium" selected >Medium</option>  
          <option value="High">High</option>
          </select>
      </div>
              
      <div className="form-control">
        <label>Due Date</label>
        <input type="date" name="due_date" value={formData.due_date} onChange={handleChange} />
      </div>

      <div className="form-control">
        <label>Status</label>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
      </div>

      <button type="submit" className="btn btn-block">Add Task</button>
    </form>
  );
};

export default Form;


