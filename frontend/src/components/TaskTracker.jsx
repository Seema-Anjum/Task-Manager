import { Component } from "react";
import Form from "./Form";
import TaskList from "./TaskList";
import "./TaskTracker.css";

class TaskTracker extends Component {
  render() {
    return (
      <div className="task-tracker-container">
        <h1>Task Tracker ⌛✅</h1>
        <p>Welcome to the Task Tracker application!</p>

        <div className="task-card">
          <div className="task-section">
            <h2>Create Task</h2>
            <Form />
          </div>

          <div className="task-section">
            <h2>Your Tasks</h2>
            <TaskList />
          </div>
        </div>
      </div>
    );
  }
}

export default TaskTracker;
