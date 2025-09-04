const admin = (req, res, next) => {
  // We assume the 'auth' middleware has already run and attached the user to the request.
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ msg: 'Access denied. Admin role required.' });
  }
};

module.exports = admin;
