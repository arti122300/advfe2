import axios from "axios";

const API_URL = "https://695dfc082556fd22f676ed3e.mockapi.io/users";

export const getData = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addData = async (payload: any) => {
  const response = await axios.post(API_URL, payload);
  return response.data;
};

export const editData = async (id: string, payload: any) => {
  const response = await axios.put(`${API_URL}/${id}`, payload);
  return response.data;
};

export const deleteData = async (id: string) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
