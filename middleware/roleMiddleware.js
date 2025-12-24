/**
 * Role-Based Access Control Middleware
 * @param {String} role
 */
const roleMiddleware = (role) => {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({
        message: "Access denied. Insufficient permissions",
      });
    }
    next();
  };
};

module.exports = roleMiddleware;
