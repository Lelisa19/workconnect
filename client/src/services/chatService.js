// client/src/services/chatService.js

export const getMessages = (chatId) => {
  return JSON.parse(localStorage.getItem(`chat_${chatId}`) || "[]");
};

export const sendMessage = (chatId, message) => {
  const messages = getMessages(chatId);
  messages.push(message);
  localStorage.setItem(`chat_${chatId}`, JSON.stringify(messages));
  return message;
};

export default { getMessages, sendMessage };