function isLoggedIn(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }

  req.session.error = "Please login first!";
  return res.redirect('/login');
}
module.exports = isLoggedIn;
