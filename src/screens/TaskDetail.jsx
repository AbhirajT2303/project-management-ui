import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import TaskActionForm from "../components/TaskActionForm";
import { getTaskById, getTaskHistory } from "../services/task";
import { toast } from "react-toastify";
import { ACTION_LABELS } from "../constants/taskConstants";
import { getAvailableActions } from "../constants/workflowMapping";

function TaskDetail() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const onLoadTask = async () => {
    const result = await getTaskById(id);
    if (result.success) {
      setTask(result.data);
    } else {
      toast.error(result.message || "Failed to load task");
    }
  };

  const onLoadHistory = async () => {
    const result = await getTaskHistory(id);
    if (result.success) {
      setHistory(result.data || []);
    }
  };

  const loadTaskData = async () => {
    setLoading(true);
    await Promise.all([onLoadTask(), onLoadHistory()]);
    setLoading(false);
  };

  useEffect(() => {
    loadTaskData();
  }, [id]);

  const handleTaskUpdate = (updatedTask) => {
    setTask(updatedTask);
    onLoadHistory(); 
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
            <p className="mt-2">Loading task details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!task) {
    return (
      <div>
        <Navbar />
        <div className="container mt-3">
          <div className="alert alert-danger">
            <h5>Task Not Found</h5>
            <p>The requested task could not be found.</p>
          </div>
        </div>
      </div>
    );
  }

  const availableActions = getAvailableActions(task.status);

  return (
    <div>
      <Navbar />
      <div className="container mt-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2>Task Details</h2>
          <div>
            <span
              className={`badge fs-6 ${
                task.status === "COMPLETED"
                  ? "bg-success"
                  : task.status === "REJECTED"
                  ? "bg-danger"
                  : "bg-primary"
              }`}
            >
              {task.status}
            </span>
          </div>
        </div>

        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">{task.taskName}</h5>
            <p className="card-text text-muted">{task.description}</p>

            <div className="row">
              <div className="col-md-6">
                <ul className="list-unstyled">
                  <li>
                    <strong>Status:</strong>
                    <span
                      className={`badge ms-2 ${
                        task.status === "COMPLETED"
                          ? "bg-success"
                          : task.status === "IN_PROGRESS"
                          ? "bg-primary"
                          : task.status === "REJECTED"
                          ? "bg-danger"
                          : task.status === "ON_HOLD"
                          ? "bg-warning"
                          : task.status === "FOLLOW_UP"
                          ? "bg-info"
                          : "bg-secondary"
                      }`}
                    >
                      {task.status}
                    </span>
                  </li>
                  <li className="mt-2">
                    <strong>Priority:</strong>
                    <span
                      className={`badge ms-2 ${
                        task.priority === "HIGH"
                          ? "bg-danger"
                          : task.priority === "MEDIUM"
                          ? "bg-warning"
                          : "bg-success"
                      }`}
                    >
                      {task.priority}
                    </span>
                  </li>
                  <li className="mt-2">
                    <strong>Available Actions:</strong>{" "}
                    {availableActions.length}
                  </li>
                </ul>
              </div>

              <div className="col-md-6">
                <ul className="list-unstyled">
                  <li>
                    <strong>Assignee:</strong> {task.assignee || "Unassigned"}
                  </li>
                  <li className="mt-2">
                    <strong>Due Date:</strong> {task.dueDate || "Not set"}
                  </li>
                  <li className="mt-2">
                    <strong>Last Status Change:</strong>{" "}
                    {task.lastStatusChange
                      ? new Date(task.lastStatusChange).toLocaleString()
                      : "N/A"}
                  </li>
                </ul>
              </div>
            </div>

            {task.rejectionReason && (
              <div className="alert alert-warning mt-3">
                <strong>Rejection Reason:</strong> {task.rejectionReason}
              </div>
            )}
          </div>
        </div>

        <div className="mb-4">
          <TaskActionForm task={task} onTaskUpdate={handleTaskUpdate} />
        </div>

        <div className="card">
          <div className="card-header">
            <h5 className="mb-0">Task History</h5>
          </div>
          <div className="card-body">
            {history.length === 0 ? (
              <p className="text-muted">No history available for this task.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-sm table-hover">
                  <thead className="table-light">
                    <tr>
                      <th>Action</th>
                      <th>From</th>
                      <th>To</th>
                      <th>Performed By</th>
                      <th>Date & Time</th>
                      <th>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((item, index) => (
                      <tr key={index}>
                        <td>
                          <span className="badge bg-info">
                            {ACTION_LABELS[item.action] || item.action}
                          </span>
                        </td>
                        <td>
                          <span className="badge bg-secondary">
                            {item.fromStatus}
                          </span>
                        </td>
                        <td>
                          <span className="badge bg-primary">
                            {item.toStatus}
                          </span>
                        </td>
                        <td>
                          <small>{item.performedBy}</small>
                        </td>
                        <td>
                          <small>
                            {new Date(item.performedAt).toLocaleString()}
                          </small>
                        </td>
                        <td>
                          <small>
                            {item.comments && (
                              <div>
                                <strong>Comments:</strong> {item.comments}
                              </div>
                            )}
                            {item.reason && (
                              <div>
                                <strong>Reason:</strong> {item.reason}
                              </div>
                            )}
                            {!item.comments && !item.reason && "-"}
                          </small>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskDetail;
