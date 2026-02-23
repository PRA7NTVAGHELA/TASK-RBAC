const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const authService = require('../service/auth.service');

router.post('/register', [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 8 }).matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).withMessage('Password must be at least 8 characters with 1 uppercase, 1 lowercase, and 1 number'),
    body('role_id').isInt().withMessage('Role ID is required'),
], register);
router.post('/login', [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
], authenticate);

module.exports = router;

function register(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    authService.register(req.body)
        .then(user => res.json({ message: 'Registration successful', user }))
        .catch(next);
}

function authenticate(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    authService.authenticate(req.body)
        .then(user => res.json(user))
        .catch(err => res.status(400).json({ message: err }));
}