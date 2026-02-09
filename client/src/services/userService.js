export const getUsers = () => {
  return JSON.parse(localStorage.getItem("workconnect_users") || "[]");
};

export const addUser = (user) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem("workconnect_users", JSON.stringify(users));
  return user;
};
