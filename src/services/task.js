import axios from "axios";
import { createUrl } from "../utils";

const headers = {
  "X-Tenant-ID": "315b3fed-fc34-4a22-944b-88f49358010b",
};

export async function getAllTasksPaginated(
  page = 0,
  size = 20,
  sortBy = "id",
  sortDir = "asc"
) {
  try {
    const url = createUrl("tasks/search");
    const response = await axios.get(url, {
      params: { page, size, sortBy, sortDir },
      headers,
    });
    return response.data;
  } catch (ex) {
    return { success: false, message: ex.message };
  }
}

export async function searchTasks(searchParams = {}) {
  try {
    const url = createUrl("tasks/search");
    const response = await axios.get(url, {
      params: {
        ...searchParams,
        page: searchParams.page || 0,
        size: searchParams.size || 20, 
        sortBy: searchParams.sortBy || "id",
        sortDir: searchParams.sortDir || "asc",
      },
      headers,
    });
    return response.data;
  } catch (ex) {
    return { success: false, message: ex.message };
  }
}

export async function createTask(taskData) {
  try {
    const url = createUrl("tasks");
    const response = await axios.post(url, taskData, { headers });
    return response.data;
  } catch (ex) {
    return {
      success: false,
      message: ex.response?.data?.message || ex.message,
    };
  }
}

export async function getTaskById(id) {
  try {
    const url = createUrl(`tasks/${id}`);
    const response = await axios.get(url, { headers });
    return response.data;
  } catch (ex) {
    return { success: false, message: ex.message };
  }
}

export async function updateTask(id, taskData) {
  try {
    const url = createUrl(`tasks/${id}`);
    const response = await axios.put(url, taskData, { headers });
    return response.data;
  } catch (ex) {
    return {
      success: false,
      message: ex.response?.data?.message || ex.message,
    };
  }
}

export async function deleteTask(id) {
  try {
    const url = createUrl(`tasks/${id}`);
    const response = await axios.delete(url, { headers });
    return response.data;
  } catch (ex) {
    return { success: false, message: ex.message };
  }
}

export async function getTaskHistory(id) {
  try {
    const url = createUrl(`tasks/${id}/history`);
    const response = await axios.get(url, { headers });
    return response.data;
  } catch (ex) {
    return { success: false, message: ex.message };
  }
}

export async function uploadFile(file) {
  try {
    const url = createUrl("tasks/upload");
    const formData = new FormData();
    formData.append("file", file);

    const response = await axios.post(url, formData, {
      headers: {
        ...headers,
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (ex) {
    return {
      success: false,
      message: ex.response?.data?.message || ex.message,
    };
  }
}

export async function executeAction(taskId, actionData) {
  try {
    const url = createUrl(`tasks/${taskId}/actions`);
    const response = await axios.put(url, actionData, { headers });
    return response.data;
  } catch (ex) {
    return {
      success: false,
      message: ex.response?.data?.message || ex.message,
    };
  }
}
