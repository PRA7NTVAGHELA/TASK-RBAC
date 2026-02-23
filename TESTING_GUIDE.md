# User Management System - Complete Testing Guide

## Prerequisites
1. **MySQL Database**: Ensure MySQL is running with a database named `taskdb`
2. **Node.js**: Version 14 or higher
3. **Backend Server**: Running on http://localhost:5000
4. **Frontend App**: Running on http://localhost:3000

## 1. Backend API Testing (Using Postman or curl)

### Setup Test Environment
1. Start MySQL server
2. Navigate to `api` folder: `cd api`
3. Start backend server: `npm start`
4. Server should display: "Server listening on port 5000"

### A. Authentication Testing

#### 1. Login with Super Admin (Pre-seeded)
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "superadmin@example.com",
  "password": "SuperAdmin123!"
}
```

**Expected Response:**
```json
{
  "id": 1,
  "name": "Super Administrator",
  "email": "superadmin@example.com",
  "role_id": 1,
  "Role": {
    "id": 1,
    "role_name": "Super Admin"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### 2. Register New User
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "TestPassword123!",
  "role_id": 4
}
```

**Expected Response:**
```json
{
  "message": "Registration successful",
  "user": {
    "id": 2,
    "name": "Test User",
    "email": "test@example.com",
    "role_id": 4
  }
}
```

#### 3. Test Password Validation
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Invalid User",
  "email": "invalid@example.com",
  "password": "weak",
  "role_id": 4
}
```

**Expected Response (400 Bad Request):**
```json
{
  "errors": [
    {
      "msg": "Password must be at least 8 characters with 1 uppercase, 1 lowercase, and 1 number"
    }
  ]
}
```

### B. User Management Testing

#### 1. Get All Users (Requires Authentication)
```bash
GET http://localhost:5000/api/users?limit=10&offset=0
Authorization: Bearer YOUR_JWT_TOKEN
```

#### 2. Search Users
```bash
GET http://localhost:5000/api/users?search=test&limit=10&offset=0
Authorization: Bearer YOUR_JWT_TOKEN
```

#### 3. Filter by Role
```bash
GET http://localhost:5000/api/users?role=4&limit=10&offset=0
Authorization: Bearer YOUR_JWT_TOKEN
```

#### 4. Create User (Admin/Super Admin only)
```bash
POST http://localhost:5000/api/users
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "name": "New Manager",
  "email": "manager@example.com",
  "password": "ManagerPass123!",
  "role_id": 3
}
```

#### 5. Update User (Admin/Super Admin only)
```bash
PUT http://localhost:5000/api/users/2
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "name": "Updated User Name",
  "email": "updated@example.com"
}
```

#### 6. Delete User (Super Admin only)
```bash
DELETE http://localhost:5000/api/users/2
Authorization: Bearer YOUR_JWT_TOKEN
```

### C. Authorization Testing

#### 1. Test 401 Unauthorized (No Token)
```bash
GET http://localhost:5000/api/users
# No Authorization header
```
**Expected Response:** `401 Access token required`

#### 2. Test 403 Forbidden (Invalid Role)
```bash
# Login as regular user, try to create another user
POST http://localhost:5000/api/users
Authorization: Bearer USER_JWT_TOKEN
Content-Type: application/json

{
  "name": "Should Fail",
  "email": "fail@example.com",
  "password": "Password123!",
  "role_id": 4
}
```
**Expected Response:** `403 Forbidden`

## 2. Frontend Testing (Manual UI Testing)

### Setup
1. Navigate to `admin` folder: `cd admin`
2. Start frontend: `npm start`
3. Open browser: http://localhost:3000

### A. Authentication Flow Testing

#### 1. Login Page Testing
- **URL**: http://localhost:3000/login
- **Test Cases**:
  - ✅ Valid login with Super Admin credentials
  - ✅ Invalid credentials show error message
  - ✅ Empty fields show validation errors
  - ✅ "Register here" link works
  - ✅ Form styling is professional

**Super Admin Credentials:**
- Email: `superadmin@example.com`
- Password: `SuperAdmin123!`

#### 2. Registration Testing
- **URL**: http://localhost:3000/register
- **Test Cases**:
  - ✅ Valid registration creates account
  - ✅ Duplicate email shows error
  - ✅ Weak password shows validation error
  - ✅ Form validation works properly
  - ✅ "Login here" link works

#### 3. Protected Routes Testing
- ✅ Accessing `/dashboard` without login redirects to `/login`
- ✅ Accessing `/users` without login redirects to `/login`
- ✅ Invalid token logs user out

### B. Dashboard Testing

#### 1. Super Admin Dashboard
- **Login as**: superadmin@example.com
- **Test Cases**:
  - ✅ Welcome message shows correct name and role
  - ✅ Role badge displays "Super Admin" in red
  - ✅ User Management module is accessible
  - ✅ Navigation bar works properly
  - ✅ Logout functionality works

#### 2. Role-Based Access
- **Create different role users and test**:
  - ✅ Admin sees appropriate modules
  - ✅ Manager sees limited access
  - ✅ User sees basic access only

### C. User Management Testing

#### 1. User List Page
- **URL**: http://localhost:3000/users
- **Test Cases**:
  - ✅ Users table loads properly
  - ✅ Search functionality works
  - ✅ Role filter works
  - ✅ Pagination works (if > 10 users)
  - ✅ Role badges have correct colors
  - ✅ Action buttons show based on permissions

#### 2. Create User Testing
- **URL**: http://localhost:3000/users/create
- **Test Cases**:
  - ✅ Form loads with proper styling
  - ✅ Role dropdown shows available roles
  - ✅ Admin cannot create Super Admin users
  - ✅ Form validation works
  - ✅ Success redirects to user list
  - ✅ Cancel button works

#### 3. Edit User Testing
- **URL**: http://localhost:3000/users/edit/:id
- **Test Cases**:
  - ✅ Form pre-fills with user data
  - ✅ Password field shows help text
  - ✅ Admin restrictions work properly
  - ✅ Update saves changes
  - ✅ Breadcrumb navigation works

#### 4. Delete User Testing
- **Only visible to Super Admin**:
  - ✅ Delete button appears for Super Admin
  - ✅ Confirmation dialog works
  - ✅ User is actually deleted (soft delete)
  - ✅ List refreshes after deletion

## 3. Database Testing

### Verify Database Structure
```sql
-- Connect to MySQL and check tables
USE taskdb;

-- Check if tables exist
SHOW TABLES;

-- Verify roles table
SELECT * FROM roles;

-- Verify users table structure
DESCRIBE users;

-- Check foreign key relationship
SELECT 
  u.id,
  u.name,
  u.email,
  r.role_name,
  u.created_at,
  u.deleted_at
FROM users u
JOIN roles r ON u.role_id = r.id;
```

### Test Soft Delete
```sql
-- Check if deleted users have deleted_at timestamp
SELECT * FROM users WHERE deleted_at IS NOT NULL;
```

## 4. Security Testing

### A. JWT Token Testing
1. **Token Expiry**: Wait 15 minutes and verify token expires
2. **Invalid Token**: Modify token and test API calls
3. **No Token**: Test API calls without Authorization header

### B. Password Security
1. **Hashing**: Verify passwords are hashed in database
```sql
SELECT password FROM users LIMIT 1;
-- Should see bcrypt hash, not plain text
```

2. **Password Requirements**: Test various weak passwords
   - Less than 8 characters
   - No uppercase letters
   - No numbers
   - Common passwords

### C. SQL Injection Testing
```bash
# Try SQL injection in login
POST http://localhost:5000/api/auth/login
{
  "email": "admin@example.com' OR '1'='1",
  "password": "anything"
}
```
**Should fail** - Sequelize uses prepared statements

## 5. Error Handling Testing

### A. Backend Errors
1. **500 Server Error**: Stop database and test API calls
2. **404 Not Found**: Test invalid endpoints
3. **Validation Errors**: Test invalid data formats

### B. Frontend Error Handling
1. **Network Errors**: Stop backend and test frontend
2. **Invalid Responses**: Test with malformed API responses
3. **Token Expiry**: Test automatic logout on token expiry

## 6. Performance Testing

### A. Load Testing (Basic)
1. Create multiple users (100+)
2. Test pagination performance
3. Test search with large datasets
4. Monitor server response times

### B. Frontend Performance
1. Check page load times
2. Test responsive design on mobile
3. Verify memory leaks (dev tools)

## 7. Browser Compatibility Testing

Test the application in different browsers:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## 8. Mobile Responsiveness Testing

Test on different screen sizes:
- ✅ Desktop (1920x1080)
- ✅ Tablet (768px width)
- ✅ Mobile (375px width)

## Test Checklist Summary

### ✅ Must Pass Tests
- [ ] Super Admin can login
- [ ] User registration works
- [ ] Password validation enforced
- [ ] JWT authentication works
- [ ] Role-based authorization works
- [ ] Admin cannot create Super Admin
- [ ] Only Super Admin can delete
- [ ] Soft delete implemented
- [ ] Search and filtering work
- [ ] Pagination works
- [ ] UI is professional and responsive
- [ ] Error messages are clear
- [ ] Security measures are in place

### 🚨 Critical Security Tests
- [ ] Passwords are hashed
- [ ] JWT tokens expire (15 min)
- [ ] SQL injection protected
- [ ] CORS configured
- [ ] No sensitive data in responses
- [ ] Authorization middleware works
- [ ] Token validation works

## Common Issues and Solutions

1. **CORS Error**: Ensure backend has CORS middleware enabled
2. **JWT Expired**: Login again to get new token
3. **Database Connection**: Check MySQL is running and credentials
4. **Port Conflicts**: Ensure ports 3000 and 5000 are available
5. **Node Modules**: Run `npm install` in both folders if needed

## Reporting Bugs

When reporting issues, include:
1. Steps to reproduce
2. Expected vs actual behavior
3. Browser/environment details
4. Console error messages
5. Network request details (if API related)