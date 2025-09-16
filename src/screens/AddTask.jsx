import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { createTask } from "../services/task";
import { toast } from "react-toastify";
import { TASK_PRIORITY } from "../constants/taskConstants";

function AddTask() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    taskName: "",
    description: "",
    priority: TASK_PRIORITY.MEDIUM,
    assignee: "",
    dueDate: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const onAdd = async () => {
    if (formData.taskName.length === 0) {
      toast.warning("Please enter task name");
    } else if (formData.description.length === 0) {
      toast.warning("Please enter description");
    } else {
      const result = await createTask(formData);
      if (result.success) {
        toast.success("Task created successfully with NEW status!");
        navigate("/tasks");
      } else {
        toast.error(result.message || "Failed to create task");
      }
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-3">
        <h2>Add New Task</h2>

        <div className="card">
          <div className="card-body">
            <div className="row">
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">Task Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="taskName"
                    value={formData.taskName}
                    onChange={handleChange}
                    placeholder="Enter task name"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Initial Status</label>
                  <input
                    type="text"
                    className="form-control"
                    value="NEW (Auto-assigned)"
                    disabled
                    style={{ backgroundColor: "#e9ecef", color: "#6c757d" }}
                  />
                  <small className="text-muted">
                    All new tasks start with NEW status. Use task actions to
                    change status.
                  </small>
                </div>

                <div className="mb-3">
                  <label className="form-label">Priority</label>
                  <select
                    className="form-select"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option value={TASK_PRIORITY.LOW}>LOW</option>
                    <option value={TASK_PRIORITY.MEDIUM}>MEDIUM</option>
                    <option value={TASK_PRIORITY.HIGH}>HIGH</option>
                  </select>
                </div>
              </div>

              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">Description *</label>
                  <textarea
                    className="form-control"
                    name="description"
                    rows="4"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter detailed task description"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Assignee (Optional)</label>
                  <input
                    type="email"
                    className="form-control"
                    name="assignee"
                    value={formData.assignee}
                    onChange={handleChange}
                    placeholder="Enter assignee email address"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Due Date (Optional)</label>
                  <input
                    type="date"
                    className="form-control"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="d-flex gap-2">
              <button className="btn btn-success" onClick={onAdd}>
                Create Task
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => navigate("/tasks")}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddTask;
