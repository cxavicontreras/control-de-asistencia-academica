export const login = (username, password) => {
  // Validación básica (por si acaso)
  if (!username || !password) {
    return false;
  }

  // Guarda el usuario en localStorage
  localStorage.setItem("user", JSON.stringify({ username }));

  return true;
};

export const logout = () => {
  localStorage.removeItem("user");
};

export const getUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};