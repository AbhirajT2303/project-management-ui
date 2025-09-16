import { useState } from "react";
import { toast } from "react-toastify";
import { executeAction } from "../services/task";
import {
  TASK_ACTIONS,
  ACTION_LABELS,
  ACTIONS_REQUIRING_ASSIGNEE,
  ACTIONS_REQUIRING_REASON,
} from "../constants/taskConstants";
import {
  getAvailableActions,
  FINAL_STATES,
} from "../constants/workflowMapping";

function TaskActionForm({ task, onTaskUpdate }) {
  const [selectedAction, setSelectedAction] = useState("");
  const [assignee, setAssignee] = useState("");
  const [comments, setComments] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const availableActions = task ? getAvailableActions(task.status) : [];
  const isFinalState = task ? FINAL_STATES.includes(task.status) : false;

  const resetForm = () => {
    setSelectedAction("");
    setAssignee("");
    setComments("");
    setReason("");
  };

  const handleActionChange = (e) => {
    setSelectedAction(e.target.value);
    setAssignee("");
    setReason("");
  };

  const validateForm = () => {
    if (!selectedAction) {
      toast.warning("Please select an action");
      return false;
    }

    if (
      ACTIONS_REQUIRING_ASSIGNEE.includes(selectedAction) &&
      !assignee.trim()
    ) {
      toast.warning("Assignee is required for this action");
      return false;
    }

    if (ACTIONS_REQUIRING_REASON.includes(selectedAction) && !reason.trim()) {
      toast.warning("Reason is required for this action");
      return false;
    }

    return true;
  };

  const onExecuteAction = async () => {
    if (!validateForm()) return;

    const actionData = {
      action: selectedAction,
      assignee: assignee.trim() || undefined,
      comments: comments.trim() || undefined,
      reason: reason.trim() || undefined,
      performedBy: "current-user@example.com",
    };

    setLoading(true);
    const result = await executeAction(task.id, actionData);
    setLoading(false);

    if (result.success) {
      toast.success("Action executed successfully!");
      resetForm();
      onTaskUpdate(result.data);
    } else {
      toast.error(result.message || "Failed to execute action");
    }
  };

  if (!task) {
    return (
      <div className="alert alert-warning">
        <strong>Loading...</strong>
        <p>Task data is loading...</p>
      </div>
    );
  }

  if (isFinalState) {
    return (
      <div className="alert alert-info">
        <strong>Task {task.status}</strong>
        <p>This task is in a final state. No further actions are available.</p>
      </div>
    );
  }

  if (availableActions.length === 0) {
    return (
      <div className="alert alert-warning">
        <strong>No Actions Available</strong>
        <p>
          No actions are available for status: <strong>{task.status}</strong>
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">Execute Task Action</h5>
        <p className="text-muted">
          Current Status: <strong>{task.status}</strong> | Available Actions:{" "}
          <strong>{availableActions.length}</strong>
        </p>

        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label">Select Action *</label>
              <select
                className="form-select"
                value={selectedAction}
                onChange={handleActionChange}
                disabled={loading}
              >
                <option value="">Choose an action...</option>
                {availableActions.map((action) => (
                  <option key={action} value={action}>
                    {ACTION_LABELS[action] || action}
                  </option>
                ))}
              </select>
              <small className="text-muted">
                Available:{" "}
                {availableActions
                  .map((action) => ACTION_LABELS[action] || action)
                  .join(", ")}
              </small>
            </div>

            {selectedAction &&
              ACTIONS_REQUIRING_ASSIGNEE.includes(selectedAction) && (
                <div className="mb-3">
                  <label className="form-label">
                    Assignee * <small className="text-danger">(Required)</small>
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter assignee email address"
                    value={assignee}
                    onChange={(e) => setAssignee(e.target.value)}
                    disabled={loading}
                  />
                  <small className="text-muted">
                    Email address of the person to assign this task to
                  </small>
                </div>
              )}
          </div>

          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label">Comments</label>
              <textarea
                className="form-control"
                rows="3"
                placeholder="Add any additional comments (optional)"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                disabled={loading}
              />
            </div>

            {selectedAction &&
              ACTIONS_REQUIRING_REASON.includes(selectedAction) && (
                <div className="mb-3">
                  <label className="form-label">
                    Reason * <small className="text-danger">(Required)</small>
                  </label>
                  <textarea
                    className="form-control"
                    rows="2"
                    placeholder="Provide reason for this action"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    disabled={loading}
                  />
                  <small className="text-muted">
                    Explain why you are taking this action
                  </small>
                </div>
              )}
          </div>
        </div>

        <div className="d-flex gap-2">
          <button
            className="btn btn-primary"
            onClick={onExecuteAction}
            disabled={loading || !selectedAction}
          >
            {loading ? "Executing..." : "Execute Action"}
          </button>

          <button
            className="btn btn-secondary"
            onClick={resetForm}
            disabled={loading}
          >
            Reset Form
          </button>
        </div>

        {selectedAction && (
          <div className="mt-3 p-3 bg-light rounded">
            <small>
              <strong>Selected Action:</strong> {ACTION_LABELS[selectedAction]}
              <br />
              <strong>Current Status:</strong> {task.status}
              <br />
              {ACTIONS_REQUIRING_ASSIGNEE.includes(selectedAction) && (
                <span className="text-info">
                  • This action requires an assignee
                  <br />
                </span>
              )}
              {ACTIONS_REQUIRING_REASON.includes(selectedAction) && (
                <span className="text-warning">
                  • This action requires a reason
                  <br />
                </span>
              )}
            </small>
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskActionForm;
