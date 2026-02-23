const bcrypt = require('bcrypt');
const db = require('../helpers/db');

module.exports = {
    getAll,
    getById,
    create,
    update,
    delete: _delete,
};

async function getAll({ limit, offset, search, role }) {
    const where = {};
    if (search) {
        where[db.Sequelize.Op.or] = [
            { name: { [db.Sequelize.Op.like]: `%${search}%` } },
            { email: { [db.Sequelize.Op.like]: `%${search}%` } },
        ];
    }
    if (role) {
        where.role_id = role;
    }
    const users = await db.User.findAndCountAll({
        where,
        include: [{ model: db.Role }],
        limit: parseInt(limit) || 10,
        offset: parseInt(offset) || 0,
        order: [['created_at', 'DESC']],
    });
    return {
        users: users.rows.map(u => omitPassword(u.get())),
        total: users.count,
    };
}

async function getById(id) {
    const user = await db.User.findByPk(id, {
        include: [{ model: db.Role }],
    });
    return user ? omitPassword(user.get()) : null;
}

async function create(params) {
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

async function update(id, params) {
    const user = await getUser(id);

    // validate
    if (params.email && user.email !== params.email && await db.User.findOne({ where: { email: params.email } })) {
        throw 'Email "' + params.email + '" is already taken';
    }

    // hash password if it was entered
    if (params.password) {
        params.password = await bcrypt.hash(params.password, 10);
    }

    // copy params to user and save
    Object.assign(user, params);
    await user.save();

    return omitPassword(user.get());
}

async function _delete(id) {
    const user = await getUser(id);
    await user.destroy();
}

async function getUser(id) {
    const user = await db.User.findByPk(id);
    if (!user) throw 'User not found';
    return user;
}

function omitPassword(user) {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
}