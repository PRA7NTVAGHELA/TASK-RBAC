const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../helpers/db');
const config = require('config.json');

module.exports = {
    authenticate,
    register,
    getById,
};

async function authenticate({ email, password }) {
    const user = await db.User.findOne({
        where: { email },
        include: [{ model: db.Role }],
    });
    if (!user || !(await bcrypt.compare(password, user.password))) {
        throw 'Email or password is incorrect';
    }
    // authentication successful
    const token = jwt.sign({ sub: user.id, role: user.Role.role_name }, config.secret, { expiresIn: '15m' });
    return {
        ...omitPassword(user.get()),
        token
    };
}

async function register(params) {
    // validate
    if (await db.User.findOne({ where: { email: params.email } })) {
        throw 'Email "' + params.email + '" is already taken';
    }

    // hash password
    if (params.password) {
        params.password = await bcrypt.hash(params.password, 10);
    }

    // save user
    const user = await db.User.create(params);
    return omitPassword(user.get());
}

async function getById(id) {
    const user = await db.User.findByPk(id, {
        include: [{ model: db.Role }],
    });
    return user ? omitPassword(user.get()) : null;
}

function omitPassword(user) {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
}