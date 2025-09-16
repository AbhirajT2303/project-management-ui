import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import TaskList from "./screens/TaskList";
import TaskDetail from "./screens/TaskDetail";
import AddTask from "./screens/AddTask";
import EditTask from "./screens/EditTask";
import SearchTasks from "./screens/SearchTasks";
import ImportTasks from "./screens/ImportTasks";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<TaskList />} />
        <Route path="/tasks" element={<TaskList />} />
        <Route path="/task/:id" element={<TaskDetail />} />
        <Route path="/add-task" element={<AddTask />} />
        <Route path="/edit-task/:id" element={<EditTask />} />
        <Route path="/search-tasks" element={<SearchTasks />} />
        <Route path="/import-tasks" element={<ImportTasks />} />
      </Routes>
      <ToastContainer />
    </div>
  );
}

export default App;
