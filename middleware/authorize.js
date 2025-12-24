// Middleware Authorization

function authorizeAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Akses khusus Admin" });
  }
  next();
}

function authorizeMemberOrAdmin(req, res, next) {
  if (!req.user) {
    return res.status(403).json({ message: "Harus login" });
  }
  next();
}

module.exports = { authorizeAdmin, authorizeMemberOrAdmin };
