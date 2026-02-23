const config = require('config.json');
const { Sequelize } = require('sequelize');

module.exports = db = {};

initialize().then().catch();

async function initialize() {
    // create db if it doesn't already exist
    const { user, password, database } = config.database;

    // connect to db
    const sequelize = new Sequelize(database, user, password, {
        dialect: 'mysql',
        logging: false,
        define: {
            freezeTableName: true
        }
    });

    db.sequelize = sequelize;
    // init models and add them to the exported db object
    db.TimeZone = require('../models/timezone.model')(sequelize);
    db.Role = require('../models/role.model')(sequelize);
    db.User = require('../models/user.model')(sequelize);
    
    // define associations
    db.User.belongsTo(db.Role, { foreignKey: 'role_id' });
    db.Role.hasMany(db.User, { foreignKey: 'role_id' });
    
    // sync all models with database
    await sequelize.sync();
    
    // seed roles if not exist
    const roleCount = await db.Role.count();
    if (roleCount === 0) {
        await db.Role.bulkCreate([
            { role_name: 'Super Admin' },
            { role_name: 'Admin' },
            { role_name: 'Manager' },
            { role_name: 'User' },
        ]);
    }
    
    // seed super admin user if not exist
    const bcrypt = require('bcrypt');
    const superAdminCount = await db.User.count({ where: { role_id: 1 } });
    if (superAdminCount === 0) {
        const hashedPassword = await bcrypt.hash('SuperAdmin123!', 10);
        await db.User.create({
            name: 'Super Administrator',
            email: 'superadmin@example.com',
            password: hashedPassword,
            role_id: 1
        });
        console.log('Super Admin user created: superadmin@example.com / SuperAdmin123!');
    }
}