// client/src/services/requestService.js
import api from "./api.js";

export const getRequests = async () => {
  try {
    const response = await api.get("/requests");
    return response.data;
  } catch (error) {
    console.error("Error fetching requests:", error);
    throw error;
  }
};

export const sendRequest = async (receiverId, requestData) => {
  try {
    const response = await api.post(`/requests/${receiverId}`, requestData);
    return response.data;
  } catch (error) {
    console.error("Error sending request:", error);
    throw error;
  }
};

export const updateRequestStatus = async (requestId, status) => {
  try {
    const response = await api.put(`/requests/${requestId}`, { status });
    return response.data;
  } catch (error) {
    console.error("Error updating request:", error);
    throw error;
  }
};

export default { getRequests, sendRequest, updateRequestStatus };