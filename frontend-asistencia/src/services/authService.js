export const login = (username, password) => {
  if (username === "admin" && password === "1234") {
    localStorage.setItem("user", JSON.stringify({ username }));
    return true;
  }
  return false;
};

export const logout = () => {
  localStorage.removeItem("user");
};

export const getUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};