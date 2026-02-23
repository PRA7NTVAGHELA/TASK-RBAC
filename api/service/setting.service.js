const db = require('../helpers/db');
const moment = require('moment');
const { logopath } = require('../config.json');

module.exports = {
    gettimezone
}



async function gettimezone() {
  try {
    const timezones = await db.TimeZone.findAll({ raw: true });
    return { success: true, data: timezones };
  } catch (error) {
    console.error('Error fetching time zones:', error.message);
    return { success: false, message: 'Internal server error' };
  }
}