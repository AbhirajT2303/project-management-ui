import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/tasks">
          Project Management
        </Link>

        <div className="navbar-nav">
          <Link className="nav-link" to="/tasks">
            All Tasks
          </Link>
          <Link className="nav-link" to="/add-task">
            Add Task
          </Link>
          <Link className="nav-link" to="/search-tasks">
            Search
          </Link>
          <Link className="nav-link" to="/import-tasks">
            Import
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
