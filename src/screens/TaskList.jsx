import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Pagination from "../components/Pagination";
import { getAllTasksPaginated, deleteTask } from "../services/task";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(20); 
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(false);

  const onLoadTasks = async (page = currentPage, size = pageSize) => {
    setLoading(true);
    const result = await getAllTasksPaginated(page, size, "id", "desc");
    setLoading(false);

    if (result.success) {
        console.log(result);
      const pageData = result.data;
      setTasks(pageData.content || []);
      setTotalPages(pageData.totalPages || 0);
      setTotalElements(pageData.totalElements || 0);
      setCurrentPage(pageData.number || 0);
    } else {
      toast.error(result.message || "Failed to load tasks");
    }
  };

  useEffect(() => {
    onLoadTasks(0, pageSize);
  }, []); 

  useEffect(() => {
    if (currentPage === 0) return;
    onLoadTasks(0, pageSize); 
    setCurrentPage(0);
  }, [pageSize]);

  const onDeleteTask = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      const result = await deleteTask(id);
      if (result.success) {
        toast.success("Task deleted successfully");

        if (tasks.length === 1 && currentPage > 0) {
          const newPage = currentPage - 1;
          setCurrentPage(newPage);
          onLoadTasks(newPage, pageSize);
        } else {
          onLoadTasks(currentPage, pageSize);
        }
      } else {
        toast.error(result.message || "Failed to delete task");
      }
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage !== currentPage) {
      setCurrentPage(newPage);
      onLoadTasks(newPage, pageSize);
    }
  };

  const handlePageSizeChange = (newPageSize) => {
    if (newPageSize !== pageSize) {
      setPageSize(newPageSize);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2>Task Management ({totalElements} tasks)</h2>
          <div>
            <Link to="/add-task" className="btn btn-success me-2">
              Add New Task
            </Link>
            <Link to="/search-tasks" className="btn btn-info me-2">
              Advanced Search
            </Link>
            <Link to="/import-tasks" className="btn btn-warning">
              Import Tasks
            </Link>
          </div>
        </div>

        {loading && (
          <div className="text-center my-4">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}

        {!loading && (
          <>
            <div className="card">
              <div className="card-body">
                <table className="table table-striped mb-0">
                  <thead>
                    <tr>
                      <th>No.</th>
                      <th>Task Name</th>
                      <th>Description</th>
                      <th>Status</th>
                      <th>Priority</th>
                      <th>Assignee</th>
                      <th>Due Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.length === 0 ? (
                      <tr>
                        <td colSpan="8" className="text-center text-muted py-4">
                          No tasks found
                        </td>
                      </tr>
                    ) : (
                      tasks.map((task, index) => (
                        <tr key={task.id}>
                          <td>{currentPage * pageSize + index + 1}</td>
                          <td>{task.taskName}</td>
                          <td>{task.description}</td>
                          <td>
                            <span
                              className={`badge ${
                                task.status === "COMPLETED"
                                  ? "bg-success"
                                  : task.status === "IN_PROGRESS"
                                  ? "bg-primary"
                                  : "bg-secondary"
                              }`}
                            >
                              {task.status}
                            </span>
                          </td>
                          <td>
                            <span
                              className={`badge ${
                                task.priority === "HIGH"
                                  ? "bg-danger"
                                  : task.priority === "MEDIUM"
                                  ? "bg-warning"
                                  : "bg-success"
                              }`}
                            >
                              {task.priority}
                            </span>
                          </td>
                          <td>{task.assignee || "Unassigned"}</td>
                          <td>{task.dueDate || "Not set"}</td>
                          <td>
                            <Link
                              to={`/task/${task.id}`}
                              className="btn btn-info btn-sm me-1"
                            >
                              View
                            </Link>
                            <Link
                              to={`/edit-task/${task.id}`}
                              className="btn btn-warning btn-sm me-1"
                            >
                              Edit
                            </Link>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => onDeleteTask(task.id)}
                              disabled={loading}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                pageSize={pageSize}
                totalElements={totalElements}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default TaskList;
