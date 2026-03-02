// server/src/middleware/roleMiddleware.js

/**
 * Middleware to restrict access to certain roles
 * @param {Array<string>} roles - list of allowed roles
 */
export const restrictTo = (roles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Not authorized" });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden: insufficient permissions" });
    }

    next();
  };
};