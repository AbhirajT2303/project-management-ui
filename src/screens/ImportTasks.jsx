import { useState } from "react";
import Navbar from "../components/Navbar";
import { uploadFile } from "../services/task";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function ImportTasks() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [processId, setProcessId] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const fileExtension = file.name.split(".").pop().toLowerCase();

      if (!["csv", "xls", "xlsx"].includes(fileExtension)) {
        toast.error("Please select a CSV, XLS, or XLSX file");
        e.target.value = "";
        return;
      }

      setSelectedFile(file);
    }
  };

  const onUpload = async () => {
    if (!selectedFile) {
      toast.warning("Please select a file to upload");
      return;
    }

    setUploading(true);
    const result = await uploadFile(selectedFile);
    setUploading(false);

    if (result.success) {
      toast.success("File uploaded successfully! Processing in background.");
      setProcessId(result.data?.processId || "");
      setSelectedFile(null);
      document.getElementById("fileInput").value = "";
    } else {
      toast.error(result.message || "Upload failed");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-3">
        <h2>Import Tasks</h2>

        <div className="row">
          <div className="col-md-8">
            <div className="card">
              <div className="card-body">
                <h5>Upload CSV or Excel File</h5>
                <p className="text-muted">
                  Upload a CSV, XLS, or XLSX file containing task data. The file
                  will be processed in the background.
                </p>

                <div className="mb-3">
                  <label className="form-label">Select File</label>
                  <input
                    id="fileInput"
                    type="file"
                    className="form-control"
                    accept=".csv,.xls,.xlsx"
                    onChange={handleFileChange}
                  />
                </div>

                {selectedFile && (
                  <div className="alert alert-info">
                    <strong>Selected File:</strong> {selectedFile.name}
                    <br />
                    <strong>Size:</strong>{" "}
                    {(selectedFile.size / 1024).toFixed(2)} KB
                    <br />
                    <strong>Type:</strong> {selectedFile.type || "Unknown"}
                  </div>
                )}

                <div className="d-flex gap-2">
                  <button
                    className="btn btn-success"
                    onClick={onUpload}
                    disabled={!selectedFile || uploading}
                  >
                    {uploading ? "Uploading..." : "Upload File"}
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => navigate("/tasks")}
                  >
                    Back to Tasks
                  </button>
                </div>

                {processId && (
                  <div className="alert alert-success mt-3">
                    <strong>Process ID:</strong> {processId}
                    <br />
                    <small>
                      You can use this ID to track the processing status.
                    </small>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5>File Format Guidelines</h5>
                <ul className="list-unstyled">
                  <li>✓ CSV files (.csv)</li>
                  <li>✓ Excel files (.xls, .xlsx)</li>
                  <li>✗ Other file formats not supported</li>
                </ul>

                <h6 className="mt-3">Expected Columns:</h6>
                <ul className="small">
                  <li>Task Name</li>
                  <li>Description</li>
                  <li>Status</li>
                  <li>Priority</li>
                  <li>Assignee</li>
                  <li>Due Date</li>
                </ul>

                <div className="alert alert-warning mt-3">
                  <small>
                    <strong>Note:</strong> Large files will be processed in the
                    background. You'll receive a process ID to track the import
                    status.
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImportTasks;
