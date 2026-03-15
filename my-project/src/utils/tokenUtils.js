/**
 * Decode JWT token and extract payload
 * @param {string} token - JWT token
 * @returns {object} Decoded payload
 */
export const decodeToken = (token) => {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) {
      throw new Error("Invalid token format");
    }

    // Decode the payload (second part)
    const decoded = JSON.parse(atob(parts[1]));
    return decoded;
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};

/**
 * Get user role from JWT token
 * @param {string} token - JWT token
 * @returns {string|null} User role or null
 */
export const getUserRole = (token) => {
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));

    return payload.role || payload.user_role || payload.is_staff
      ? "admin"
      : "user";
  } catch (error) {
    console.error("Token decode error:", error);
    return null;
  }
};
/**
 * Check if token has admin role
 * @param {string} token - JWT token
 * @returns {boolean} True if user is admin
 */
export const isAdmin = (token) => {
  const role = getUserRole(token);
  return role === "admin" || role === "Admin";
};
