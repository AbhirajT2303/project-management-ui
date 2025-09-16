import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getTaskById, updateTask } from "../services/task";
import { toast } from "react-toastify";
import { TASK_PRIORITY } from "../constants/taskConstants";

function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    taskName: "",
    description: "",
    priority: TASK_PRIORITY.MEDIUM,
    assignee: "",
    dueDate: "",
  });
  const [currentStatus, setCurrentStatus] = useState("");
  const [loading, setLoading] = useState(true);

  const onLoadTask = async () => {
    const result = await getTaskById(id);
    if (result.success) {
      const task = result.data;
      setFormData({
        taskName: task.taskName || "",
        description: task.description || "",
        priority: task.priority || TASK_PRIORITY.MEDIUM,
        assignee: task.assignee || "",
        dueDate: task.dueDate || "",
      });
      setCurrentStatus(task.status);
    } else {
      toast.error(result.message || "Failed to load task");
    }
    setLoading(false);
  };

  useEffect(() => {
    onLoadTask();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const onUpdate = async () => {
    if (formData.taskName.length === 0) {
      toast.warning("Please enter task name");
    } else if (formData.description.length === 0) {
      toast.warning("Please enter description");
    } else {
      const result = await updateTask(id, formData);
      if (result.success) {
        toast.success("Task updated successfully");
        navigate("/tasks");
      } else {
        toast.error(result.message || "Failed to update task");
      }
    }
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="container mt-3">
          <div className="text-center">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="container mt-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2>Edit Task</h2>
          <Link to={`/task/${id}`} className="btn btn-info">
            View Task Details & Actions
          </Link>
        </div>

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
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Current Status</label>
                  <input
                    type="text"
                    className="form-control"
                    value={currentStatus}
                    disabled
                    style={{ backgroundColor: "#e9ecef", color: "#6c757d" }}
                  />
                  <small className="text-muted">
                    Status cannot be edited directly. Use{" "}
                    <Link to={`/task/${id}`} className="text-decoration-none">
                      <strong>Task Actions</strong>
                    </Link>{" "}
                    to change status through workflow.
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
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Assignee</label>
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
                  <label className="form-label">Due Date</label>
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
              <button className="btn btn-success" onClick={onUpdate}>
                Update Task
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

export default EditTask;
