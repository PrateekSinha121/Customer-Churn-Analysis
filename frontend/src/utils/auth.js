// Store JWT token
export const setToken = (token) => {
  if (token) {
    localStorage.setItem("token", token);
  }
};

// Retrieve JWT token
export const getToken = () => {
  return localStorage.getItem("token");
};

// Remove JWT token
export const removeToken = () => {
  localStorage.removeItem("token");
};

// Logout helper
export const logout = () => {
  localStorage.removeItem("token");
};

// Check authentication status
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};