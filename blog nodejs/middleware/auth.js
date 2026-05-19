function requireAuth(req, res, next) {
  if (req.isAuthenticated()) {
    next();
    return;
  }

  req.flash('error', 'Please login to continue.');
  res.redirect('/login');
}

function Restricted(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login');
}

function setAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    res.locals.user = req.user;
  }
  next();
}

function guestOnly(req, res, next) {
  if (!req.isAuthenticated()) {
    next();
    return;
  }

  res.redirect('/');
}

module.exports = { requireAuth, guestOnly, Restricted, setAuthenticated };
