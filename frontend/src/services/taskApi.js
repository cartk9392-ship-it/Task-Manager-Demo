import axios from "axios";

const API = "http://localhost:3003/tasks";

export const getTasks = async () => {
  const response = await axios.get(API);

  return response.data;
};

export const createTask = async (title) => {
  const response = await axios.post(API, {
    title,
  });

  return response.data;
};

export const deleteTask = async (id) => {
  const response = await axios.delete(`${API}/${id}`);

  return response.data;
};

export const updateTask = async (id) => {
  const response = await axios.put(`${API}/${id}`);

  return response.data;
};
