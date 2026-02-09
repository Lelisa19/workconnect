export const getRequests = (email) => {
  return JSON.parse(localStorage.getItem(`wc_requests_${email}`) || "[]");
};

export const sendRequest = (email, targetEmail) => {
  const requests = getRequests(email);
  if (!requests.includes(targetEmail)) {
    requests.push(targetEmail);
    localStorage.setItem(`wc_requests_${email}`, JSON.stringify(requests));
  }
};
