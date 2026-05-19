const express = require('express');
const bcrypt = require('bcryptjs');
const passport = require('passport');

const { guestOnly } = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

router.get('/signup', guestOnly, (req, res) => {
  res.render('auth/signup', { title: 'Create Account' });
});

router.post('/signup', guestOnly, async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });

    if (existingUser) {
      req.flash('error', 'Email is already registered.');
      res.redirect('/signup');
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    req.login(user, (err) => {
      if (err) return next(err);
      req.flash('success', 'Account created successfully.');
      res.redirect('/');
    });
  } catch (error) {
    next(error);
  }
});

router.get('/login', guestOnly, (req, res) => {
  res.render('auth/login', { title: 'Login' });
});

router.post(
  '/login',
  guestOnly,
  passport.authenticate('local', {
    successRedirect: '/',
    failureRedirect: '/login',
    failureFlash: true,
    successFlash: 'Welcome back!',
  })
);

router.post('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.flash('success', 'Logged out successfully.');
    res.redirect('/');
  });
});

module.exports = router;
