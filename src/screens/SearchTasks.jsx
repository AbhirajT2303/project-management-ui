import { useState, useEffect, useCallback } from "react";
import Navbar from "../components/Navbar";
import Pagination from "../components/Pagination";
import { searchTasks } from "../services/task";
import { useDebounce } from "../hooks/useDebounce";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

function SearchTasks() {
  const [searchInputs, setSearchInputs] = useState({
    taskName: "",
    description: "",
    assignee: "",
  });

  const [searchParams, setSearchParams] = useState({
    taskName: "",
    description: "",
    status: "",
    priority: "",
    assignee: "",
    dueDateFrom: "",
    dueDateTo: "",
    page: 0,
    size: 20, 
    sortBy: "id",
    sortDir: "desc",
  });

  const [tasks, setTasks] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const debouncedTaskName = useDebounce(searchInputs.taskName, 500);
  const debouncedDescription = useDebounce(searchInputs.description, 500);
  const debouncedAssignee = useDebounce(searchInputs.assignee, 500);

  useEffect(() => {
    if (hasSearched) {
      
      setSearchParams((prev) => ({
        ...prev,
        taskName: debouncedTaskName,
        description: debouncedDescription,
        assignee: debouncedAssignee,
        page: 0, 
      }));
    }
  }, [debouncedTaskName, debouncedDescription, debouncedAssignee, hasSearched]);

  useEffect(() => {
    if (hasSearched) {
      performSearch();
    }
  }, [
    searchParams.taskName,
    searchParams.description,
    searchParams.assignee,
    searchParams.status,
    searchParams.priority,
    searchParams.dueDateFrom,
    searchParams.dueDateTo,
  ]);

  const performSearch = useCallback(
    async (page = 0, size = pageSize) => {
      setLoading(true);
      const searchData = {
        ...searchParams,
        page,
        size,
      };

      const result = await searchTasks(searchData);
      setLoading(false);

      if (result.success) {
        const pageData = result.data;
        setTasks(pageData.content || []);
        setTotalPages(pageData.totalPages || 0);
        setTotalElements(pageData.totalElements || 0);
        setCurrentPage(pageData.number || 0);

        if (!hasSearched) {
          toast.success(`Found ${pageData.totalElements || 0} tasks`);
        }
      } else {
        toast.error(result.message || "Search failed");
      }
    },
    [searchParams, pageSize, hasSearched]
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (["taskName", "description", "assignee"].includes(name)) {
      setSearchInputs((prev) => ({
        ...prev,
        [name]: value,
      }));
    } else {
      setSearchParams((prev) => ({
        ...prev,
        [name]: value,
        page: 0,
      }));
    }
  };

  const handleInitialSearch = () => {
    setSearchParams((prev) => ({
      ...prev,
      taskName: searchInputs.taskName,
      description: searchInputs.description,
      assignee: searchInputs.assignee,
      page: 0,
    }));
    setHasSearched(true);
  };

  const onReset = () => {
    setSearchInputs({
      taskName: "",
      description: "",
      assignee: "",
    });
    setSearchParams({
      taskName: "",
      description: "",
      status: "",
      priority: "",
      assignee: "",
      dueDateFrom: "",
      dueDateTo: "",
      page: 0,
      size: 20,
      sortBy: "id",
      sortDir: "desc",
    });
    setTasks([]);
    setTotalPages(0);
    setTotalElements(0);
    setCurrentPage(0);
    setPageSize(20);
    setHasSearched(false);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    performSearch(newPage, pageSize);
  };

  const handlePageSizeChange = (newPageSize) => {
    setPageSize(newPageSize);
    setCurrentPage(0);
    performSearch(0, newPageSize);
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-3">
        <h2>Advanced Task Search</h2>

        <div className="card mb-4">
          <div className="card-body">
            <div className="row">
              <div className="col-md-4">
                <div className="mb-3">
                  <label className="form-label">Task Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="taskName"
                    value={searchInputs.taskName}
                    onChange={handleInputChange}
                    placeholder="Search by task name..."
                  />
                </div>
              </div>

              <div className="col-md-4">
                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <input
                    type="text"
                    className="form-control"
                    name="description"
                    value={searchInputs.description}
                    onChange={handleInputChange}
                    placeholder="Search by description..."
                  />
                </div>
              </div>

              <div className="col-md-4">
                <div className="mb-3">
                  <label className="form-label">Assignee</label>
                  <input
                    type="text"
                    className="form-control"
                    name="assignee"
                    value={searchInputs.assignee}
                    onChange={handleInputChange}
                    placeholder="Search by assignee..."
                  />
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-3">
                <div className="mb-3">
                  <label className="form-label">Status</label>
                  <select
                    className="form-select"
                    name="status"
                    value={searchParams.status}
                    onChange={handleInputChange}
                  >
                    <option value="">All Status</option>
                    <option value="NEW">NEW</option>
                    <option value="ASSIGNED">ASSIGNED</option>
                    <option value="IN_PROGRESS">IN PROGRESS</option>
                    <option value="ON_HOLD">ON HOLD</option>
                    <option value="COMPLETED">COMPLETED</option>
                  </select>
                </div>
              </div>

              <div className="col-md-3">
                <div className="mb-3">
                  <label className="form-label">Priority</label>
                  <select
                    className="form-select"
                    name="priority"
                    value={searchParams.priority}
                    onChange={handleInputChange}
                  >
                    <option value="">All Priority</option>
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                  </select>
                </div>
              </div>

              <div className="col-md-3">
                <div className="mb-3">
                  <label className="form-label">Due Date From</label>
                  <input
                    type="date"
                    className="form-control"
                    name="dueDateFrom"
                    value={searchParams.dueDateFrom}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="col-md-3">
                <div className="mb-3">
                  <label className="form-label">Due Date To</label>
                  <input
                    type="date"
                    className="form-control"
                    name="dueDateTo"
                    value={searchParams.dueDateTo}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>

            <div className="d-flex gap-2">
              {!hasSearched && (
                <button
                  className="btn btn-primary"
                  onClick={handleInitialSearch}
                  disabled={loading}
                >
                  Search Tasks
                </button>
              )}
              <button className="btn btn-secondary" onClick={onReset}>
                Reset All
              </button>
            </div>
          </div>
        </div>

        {hasSearched && (
          <div className="card">
            <div className="card-body">
              <h5>
                Search Results
                {!loading && ` (${totalElements} tasks found)`}
              </h5>

              {loading && (
                <div className="text-center my-4">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Searching...</span>
                  </div>
                </div>
              )}

              {!loading && (
                <>
                  {tasks.length > 0 ? (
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
                        {tasks.map((task, index) => (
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
                                className="btn btn-info btn-sm"
                              >
                                View Details
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <p className="text-muted">
                      No tasks found matching your search criteria.
                    </p>
                  )}
                </>
              )}
            </div>

            {!loading && totalPages > 1 && (
              <div className="card-footer">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  pageSize={pageSize}
                  totalElements={totalElements}
                  onPageChange={handlePageChange}
                  onPageSizeChange={handlePageSizeChange}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchTasks;
