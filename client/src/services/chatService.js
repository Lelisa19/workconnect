// client/src/services/chatService.js
import api from "./api.js";

export const getMessages = async (chatId) => {
  try {
    const response = await api.get(`/chat/${chatId}/messages`);
    return response.data;
  } catch (error) {
    console.error("Error fetching messages:", error);
    throw error;
  }
};

export const sendMessage = async (chatId, messageData) => {
  try {
    const response = await api.post(`/chat/${chatId}/messages`, messageData);
    return response.data;
  } catch (error) {
    console.error("Error sending message:", error);
    throw error;
  }
};

export default { getMessages, sendMessage };