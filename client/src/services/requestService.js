// client/src/services/requestService.js

export const getRequests = () => {
  return JSON.parse(localStorage.getItem("requests") || "[]");
};

export const addRequest = (request) => {
  const requests = getRequests();
  requests.push(request);
  localStorage.setItem("requests", JSON.stringify(requests));
  return request;
};

export default { getRequests, addRequest };