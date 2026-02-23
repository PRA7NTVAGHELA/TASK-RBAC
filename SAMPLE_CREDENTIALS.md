# Sample Credentials & Test Data

## Default System Credentials

### Super Admin Account (Pre-seeded)
- **Email**: `superadmin@example.com`
- **Password**: `SuperAdmin123!`
- **Role**: Super Admin
- **Permissions**: 
  - Full system access
  - Can create, read, update, delete all users
  - Can manage all roles including other Super Admins

## Test User Accounts

### Admin Account
```json
{
  "name": "System Administrator",
  "email": "admin@example.com", 
  "password": "AdminPass123!",
  "role_id": 2
}
```
**Permissions**: Can create/update users except Super Admin, cannot delete users

### Manager Account  
```json
{
  "name": "Department Manager",
  "email": "manager@example.com",
  "password": "ManagerPass123!", 
  "role_id": 3
}
```
**Permissions**: Can view and manage assigned users, limited administrative access

### Regular User Account
```json
{
  "name": "Regular User",
  "email": "user@example.com",
  "password": "UserPass123!",
  "role_id": 4  
}
```
**Permissions**: Basic system access, can view own profile

## Password Requirements

All passwords must meet the following criteria:
- ✅ Minimum 8 characters
- ✅ At least 1 uppercase letter (A-Z)
- ✅ At least 1 lowercase letter (a-z)  
- ✅ At least 1 number (0-9)
- ✅ Special characters recommended but not required

### Valid Password Examples
- `Password123!`
- `MySecure123`
- `Test@User456`
- `AdminPass789`

### Invalid Password Examples
- `password` (no uppercase, no number)
- `PASSWORD` (no lowercase, no number)
- `Pass123` (less than 8 characters)
- `MyPassword` (no number)

## Role IDs Reference

| Role ID | Role Name    | Description |
|---------|-------------|-------------|
| 1       | Super Admin | Full system access, can delete users |
| 2       | Admin       | Can create/update users (except Super Admin) |
| 3       | Manager     | Limited administrative access |
| 4       | User        | Basic system access |

## API Testing Scenarios

### Authentication Testing
```bash
# Valid Super Admin Login
POST /api/auth/login
{
  "email": "superadmin@example.com",
  "password": "SuperAdmin123!"
}

# Invalid Login Attempt
POST /api/auth/login  
{
  "email": "invalid@example.com",
  "password": "wrongpassword"
}

# Register New User
POST /api/auth/register
{
  "name": "New Test User",
  "email": "newuser@example.com", 
  "password": "NewUser123!",
  "role_id": 4
}
```

### User Management Testing
```bash
# Get All Users (requires authentication)
GET /api/users?limit=10&offset=0
Authorization: Bearer YOUR_JWT_TOKEN

# Search Users
GET /api/users?search=admin&limit=10&offset=0
Authorization: Bearer YOUR_JWT_TOKEN

# Filter by Role
GET /api/users?role=2&limit=10&offset=0  
Authorization: Bearer YOUR_JWT_TOKEN

# Create User (Admin/Super Admin only)
POST /api/users
Authorization: Bearer YOUR_JWT_TOKEN
{
  "name": "Created User",
  "email": "created@example.com",
  "password": "CreatedPass123!",
  "role_id": 3
}

# Update User (Admin/Super Admin only)  
PUT /api/users/2
Authorization: Bearer YOUR_JWT_TOKEN
{
  "name": "Updated Name",
  "email": "updated@example.com"
}

# Delete User (Super Admin only)
DELETE /api/users/3
Authorization: Bearer YOUR_JWT_TOKEN
```

## Frontend Testing Credentials

### Login Page Testing
1. **Valid Login**: Use Super Admin credentials above
2. **Invalid Email**: `invalid@example.com` 
3. **Invalid Password**: `wrongpassword`
4. **Empty Fields**: Test form validation

### Registration Page Testing
1. **Valid Registration**: Use any test account format above
2. **Duplicate Email**: Try registering with existing email
3. **Weak Password**: `weak123` (should fail validation)
4. **Missing Fields**: Test required field validation

## JWT Token Information

- **Algorithm**: HS256
- **Expiry**: 15 minutes
- **Claims**: 
  - `sub`: User ID
  - `role`: User role name
  - `iat`: Issued at timestamp
  - `exp`: Expiration timestamp

### Sample JWT Payload
```json
{
  "sub": 1,
  "role": "Super Admin", 
  "iat": 1640995200,
  "exp": 1640996100
}
```

## Database Test Queries

### Verify User Creation
```sql
SELECT u.*, r.role_name 
FROM users u 
JOIN roles r ON u.role_id = r.id 
WHERE u.email = 'test@example.com';
```

### Check Soft Delete
```sql
SELECT * FROM users 
WHERE deleted_at IS NOT NULL;
```

### Role Distribution
```sql
SELECT r.role_name, COUNT(u.id) as user_count
FROM roles r
LEFT JOIN users u ON r.id = u.role_id AND u.deleted_at IS NULL
GROUP BY r.id, r.role_name;
```

## Error Testing Scenarios

### Expected 400 Bad Request
- Weak password during registration
- Invalid email format
- Missing required fields
- Duplicate email registration

### Expected 401 Unauthorized  
- No authentication token provided
- Expired JWT token
- Invalid JWT token
- Wrong login credentials

### Expected 403 Forbidden
- User accessing admin-only endpoints
- Admin trying to create Super Admin
- Non-Super Admin trying to delete users

### Expected 404 Not Found
- Accessing non-existent user ID
- Invalid API endpoint

## Security Testing Checklist

- [ ] SQL Injection attempts fail
- [ ] XSS attempts are sanitized  
- [ ] CSRF protection active
- [ ] Password hashing verified
- [ ] JWT expiry enforced
- [ ] Role restrictions enforced
- [ ] Input validation working
- [ ] CORS configured properly

## Performance Testing

### Load Testing Data
- Create 100+ test users for pagination testing
- Test search with large datasets
- Monitor response times under load
- Check memory usage during operations

---

**Note**: Always use test data in development environment. Never use production credentials in testing.