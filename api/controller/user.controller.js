const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const authorize = require('../helpers/jwt');
const userService = require('../service/user.service');

router.get('/', authorize(['Super Admin', 'Admin', 'Manager', 'User']), getAll);
router.get('/:id', authorize(['Super Admin', 'Admin', 'Manager', 'User']), getById);
router.post('/', authorize(['Super Admin', 'Admin']), [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 8 }).matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).withMessage('Password must be at least 8 characters with 1 uppercase, 1 lowercase, and 1 number'),
    body('role_id').isInt().withMessage('Role ID is required'),
], create);
router.put('/:id', authorize(['Super Admin', 'Admin']), [
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('email').optional().isEmail().withMessage('Valid email is required'),
    body('password').optional().isLength({ min: 8 }).matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).withMessage('Password must be at least 8 characters with 1 uppercase, 1 lowercase, and 1 number'),
    body('role_id').optional().isInt().withMessage('Role ID must be integer'),
], update);
router.delete('/:id', authorize(['Super Admin']), _delete);

module.exports = router;

function getAll(req, res, next) {
    userService.getAll(req.query)
        .then(data => res.json(data))
        .catch(next);
}

function getById(req, res, next) {
    userService.getById(req.params.id)
        .then(user => user ? res.json(user) : res.sendStatus(404))
        .catch(next);
}

function create(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    // Admin cannot create Super Admin users (role_id: 1)
    if (req.user.role === 'Admin' && req.body.role_id == 1) {
        return res.status(403).json({ message: 'Admins cannot create Super Admin users' });
    }

    userService.create(req.body)
        .then(user => res.json({ message: 'User created successfully', user }))
        .catch(next);
}

function update(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    // Admin cannot update Super Admin users or promote users to Super Admin
    if (req.user.role === 'Admin') {
        userService.getById(req.params.id)
            .then(existingUser => {
                if (existingUser && existingUser.role_id === 1) {
                    return res.status(403).json({ message: 'Admins cannot update Super Admin users' });
                }
                if (req.body.role_id == 1) {
                    return res.status(403).json({ message: 'Admins cannot promote users to Super Admin' });
                }
                
                userService.update(req.params.id, req.body)
                    .then(user => res.json({ message: 'User updated successfully', user }))
                    .catch(next);
            })
            .catch(next);
    } else {
        userService.update(req.params.id, req.body)
            .then(user => res.json({ message: 'User updated successfully', user }))
            .catch(next);
    }
}

function _delete(req, res, next) {
    userService.delete(req.params.id)
        .then(() => res.json({ message: 'User deleted successfully' }))
        .catch(next);
}