// Middleware Authentication
// Simulasi user login: null = guest, { id: 1, role: "admin" }, { id: 2, role: "member" }
let currentUser = null;

function authenticate(req, res, next) {
  req.user = currentUser; // inject user ke request
  next();
}

module.exports = { authenticate, currentUser };
