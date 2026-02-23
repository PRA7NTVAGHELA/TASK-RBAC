# User Management System - Complete Setup Guide

## 🚀 Project Overview
A production-ready Role-Based User Management System built with React (Frontend), Node.js/Express (Backend), and MySQL (Database).

## 📋 Technology Stack
- **Frontend**: React.js with functional components and hooks
- **Backend**: Node.js with Express.js
- **Database**: MySQL with Sequelize ORM
- **Authentication**: JWT (JSON Web Token) with 15-minute expiry
- **Password Security**: bcrypt hashing
- **UI Framework**: Bootstrap 5 with Font Awesome icons
- **Security**: Helmet, CORS, Input validation

## 🏗️ Project Structure
```
task/
├── api/                          # Backend (Node.js/Express)
│   ├── config.json              # Database configuration
│   ├── package.json             # Backend dependencies
│   ├── server.js                # Main server file
│   ├── controller/              # API controllers
│   │   ├── auth.controller.js   # Authentication endpoints
│   │   └── user.controller.js   # User CRUD endpoints
│   ├── helpers/                 # Helper functions
│   │   ├── db.js               # Database connection & models
│   │   └── jwt.js              # JWT middleware
│   ├── models/                  # Database models
│   │   ├── role.model.js       # Role model
│   │   ├── user.model.js       # User model
│   │   └── timezone.model.js   # Timezone model
│   └── service/                 # Business logic
│       ├── auth.service.js     # Authentication service
│       ├── user.service.js     # User service
│       └── setting.service.js  # Settings service
└── admin/                       # Frontend (React)
    ├── public/
    │   └── index.html          # Bootstrap & Font Awesome CDN
    ├── src/
    │   ├── components/         # React components
    │   │   ├── Dashboard.js    # Main dashboard
    │   │   ├── Login.js        # Login form
    │   │   ├── Register.js     # Registration form
    │   │   ├── UserList.js     # User management table
    │   │   ├── UserForm.js     # Create/Edit user form
    │   │   └── ProtectedRoute.js # Route protection
    │   ├── context/
    │   │   └── AuthContext.js  # Authentication context
    │   └── App.js              # Main app with routing
    └── package.json            # Frontend dependencies
```

## 🛠️ Installation & Setup

### Prerequisites
- **Node.js** (version 14 or higher)
- **MySQL** (version 5.7 or higher)
- **Git**

### Step 1: Clone Repository
```bash
git clone [YOUR_REPOSITORY_URL]
cd task
```

### Step 2: Database Setup
1. **Create MySQL Database**:
   ```sql
   CREATE DATABASE taskdb;
   ```

2. **Update Database Configuration**:
   Edit `api/config.json`:
   ```json
   {
     "database": {
       "host": "localhost",
       "port": 3306,
       "user": "your_mysql_user",
       "password": "your_mysql_password",
       "database": "taskdb"
     },
     "secret": "your-jwt-secret-key"
   }
   ```

### Step 3: Backend Setup
```bash
# Navigate to API folder
cd api

# Install dependencies
npm install

# Start the server
npm start
```
Server will run on: **http://localhost:5000**

### Step 4: Frontend Setup
```bash
# Navigate to admin folder (open new terminal)
cd admin

# Install dependencies
npm install

# Start the development server
npm start
```
Frontend will run on: **http://localhost:3000**

## 🔐 Default Credentials

### Super Admin (Pre-seeded)
- **Email**: `superadmin@example.com`
- **Password**: `SuperAdmin123!`
- **Permissions**: Full system access, can delete users

### Test Accounts (Create via registration)
- **Admin**: Can create/update users (except Super Admin)
- **Manager**: Can view and manage assigned users
- **User**: Basic access to system

## 🌟 Key Features

### Authentication & Security
- ✅ JWT token-based authentication (15-minute expiry)
- ✅ bcrypt password hashing
- ✅ Strong password validation (8+ chars, 1 uppercase, 1 number)
- ✅ SQL injection protection via Sequelize ORM
- ✅ CORS and Helmet security middleware
- ✅ Input validation with express-validator

### Role-Based Access Control (RBAC)
- ✅ 4 roles: Super Admin, Admin, Manager, User
- ✅ Role-based API endpoints
- ✅ Frontend route protection
- ✅ UI elements show/hide based on permissions

### User Management
- ✅ Complete CRUD operations
- ✅ Soft delete functionality (deleted_at column)
- ✅ Pagination with configurable limit/offset
- ✅ Search by name and email
- ✅ Filter by role
- ✅ Professional Bootstrap UI

### Frontend Features
- ✅ Responsive design (mobile-friendly)
- ✅ Loading states and error handling
- ✅ Form validation with helpful messages
- ✅ Protected routes using JWT
- ✅ Role-based menu rendering
- ✅ Professional styling with Bootstrap 5

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### User Management (Protected)
- `GET /api/users` - Get users (with pagination, search, filter)
- `GET /api/users/:id` - Get specific user
- `POST /api/users` - Create user (Admin/Super Admin)
- `PUT /api/users/:id` - Update user (Admin/Super Admin)
- `DELETE /api/users/:id` - Delete user (Super Admin only)

## 🧪 Testing

### Manual Testing
1. **Authentication**: Test login/register with valid/invalid data
2. **Authorization**: Test role-based access restrictions
3. **CRUD Operations**: Create, read, update, delete users
4. **UI/UX**: Test responsive design and user experience

### API Testing with Postman
Import the provided Postman collection (`postman_collection.json`) for comprehensive API testing.

## 🔍 Database Schema

The system uses the following database tables:
- **roles**: Role definitions (Super Admin, Admin, Manager, User)
- **users**: User accounts with role relationships
- **Automatic seeding**: Roles and Super Admin user are created on first run

## 🚀 Production Deployment

### Environment Variables
Set these in production:
```env
NODE_ENV=production
PORT=80
DB_HOST=your_production_db_host
DB_USER=your_production_db_user
DB_PASSWORD=your_production_db_password
JWT_SECRET=your_strong_jwt_secret
```

### Security Checklist
- [ ] Change default JWT secret
- [ ] Use environment variables for sensitive data
- [ ] Enable HTTPS
- [ ] Set up proper database backups
- [ ] Configure proper CORS origins
- [ ] Set up logging and monitoring

## 🐛 Troubleshooting

### Common Issues
1. **Database Connection Error**: Check MySQL is running and credentials are correct
2. **CORS Error**: Ensure backend CORS is configured for frontend URL
3. **JWT Expired**: Login again to get new token (15-minute expiry)
4. **Port Conflicts**: Ensure ports 3000 and 5000 are available

### Logs
- Backend logs appear in console when running `npm start` in api folder
- Frontend development logs appear in browser console
- Check browser Network tab for API request/response details

## 📞 Support
For issues or questions, please refer to the testing guide or check the project documentation.

---

**Built with ❤️ using React, Node.js, Express, and MySQL**