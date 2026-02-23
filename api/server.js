require('rootpath')();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const app = express();
const config = require('config.json');

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', require('./controller/auth.controller'));
app.use('/api/users', require('./controller/user.controller'));

// centralized error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    const status = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';
    res.status(status).json({ message, ...(process.env.NODE_ENV === 'development' && { stack: err.stack }) });
});

// start server
const port = process.env.NODE_ENV === 'production' ? (process.env.PORT || 80) : 5000;
app.listen(port, '0.0.0.0', () => console.log('Server listening on port ' + port));
