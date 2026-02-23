import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const UserForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role_id: '',
  });
  const [roles, setRoles] = useState([]);
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const isEdit = !!id;

  useEffect(() => {
    const initializeForm = async () => {
      // Set available roles based on current user's role
      let availableRoles = [];
      if (user.Role.role_name === 'Super Admin') {
        availableRoles = [
          { id: 1, role_name: 'Super Admin' },
          { id: 2, role_name: 'Admin' },
          { id: 3, role_name: 'Manager' },
          { id: 4, role_name: 'User' },
        ];
      } else if (user.Role.role_name === 'Admin') {
        availableRoles = [
          { id: 2, role_name: 'Admin' },
          { id: 3, role_name: 'Manager' },
          { id: 4, role_name: 'User' },
        ];
      }
      setRoles(availableRoles);
      
      if (isEdit) {
        await fetchUser();
      }
      setPageLoading(false);
    };
    
    initializeForm();
  }, [id, user.Role.role_name, isEdit]);

  const fetchUser = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/users/${id}`);
      setFormData({
        name: response.data.name,
        email: response.data.email,
        password: '',
        role_id: response.data.role_id,
      });
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate('/login');
      }
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors([]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEdit) {
        await axios.put(`http://localhost:5000/api/users/${id}`, formData);
      } else {
        await axios.post('http://localhost:5000/api/users', formData);
      }
      navigate('/users', { 
        state: { message: `User ${isEdit ? 'updated' : 'created'} successfully!` }
      });
    } catch (err) {
      setErrors(err.response?.data?.errors || [{ msg: err.response?.data?.message || 'Failed to save user' }]);
    }
    setLoading(false);
  };

  if (pageLoading) {
    return (
      <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin fa-2x text-primary mb-2"></i>
          <p className="text-muted">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container">
          <Link className="navbar-brand" to="/dashboard">
            <i className="fas fa-tachometer-alt me-2"></i>
            User Management System
          </Link>
          <div className="navbar-nav ms-auto">
            <Link to="/dashboard" className="nav-link">
              <i className="fas fa-home me-2"></i>Dashboard
            </Link>
            <Link to="/users" className="nav-link">
              <i className="fas fa-users me-2"></i>Users
            </Link>
          </div>
        </div>
      </nav>

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            {/* Breadcrumb */}
            <nav aria-label="breadcrumb" className="mb-4">
              <ol className="breadcrumb">
                <li className="breadcrumb-item"><Link to="/dashboard">Dashboard</Link></li>
                <li className="breadcrumb-item"><Link to="/users">Users</Link></li>
                <li className="breadcrumb-item active">{isEdit ? 'Edit User' : 'Create User'}</li>
              </ol>
            </nav>

            {/* Form Card */}
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-primary text-white py-4">
                <h4 className="mb-0">
                  <i className={`fas ${isEdit ? 'fa-user-edit' : 'fa-user-plus'} me-2`}></i>
                  {isEdit ? 'Edit User' : 'Create New User'}
                </h4>
              </div>
              
              <div className="card-body p-5">
                {errors.length > 0 && (
                  <div className="alert alert-danger">
                    <h6><i className="fas fa-exclamation-triangle me-2"></i>Please fix the following errors:</h6>
                    <ul className="mb-0">
                      {errors.map((error, index) => (
                        <li key={index}>{error.msg}</li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label fw-bold">
                      <i className="fas fa-user me-2"></i>Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      className="form-control form-control-lg"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter full name"
                      required
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label className="form-label fw-bold">
                      <i className="fas fa-envelope me-2"></i>Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="form-control form-control-lg"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter email address"
                      required
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label className="form-label fw-bold">
                      <i className="fas fa-lock me-2"></i>
                      Password {isEdit && <small className="text-muted">(leave blank to keep current)</small>}
                    </label>
                    <input
                      type="password"
                      name="password"
                      className="form-control form-control-lg"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder={isEdit ? "Leave blank to keep current password" : "Minimum 8 characters, 1 uppercase, 1 number"}
                      required={!isEdit}
                    />
                    {!isEdit && (
                      <div className="form-text">
                        Password must contain at least 8 characters with 1 uppercase letter and 1 number
                      </div>
                    )}
                  </div>
                  
                  <div className="mb-4">
                    <label className="form-label fw-bold">
                      <i className="fas fa-user-tag me-2"></i>Role
                    </label>
                    <select
                      name="role_id"
                      className="form-select form-select-lg"
                      value={formData.role_id}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Role</option>
                      {roles.map(role => (
                        <option key={role.id} value={role.id}>{role.role_name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                    <button 
                      type="button" 
                      onClick={() => navigate('/users')} 
                      className="btn btn-outline-secondary btn-lg"
                    >
                      <i className="fas fa-times me-2"></i>
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="btn btn-primary btn-lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <i className="fas fa-spinner fa-spin me-2"></i>
                          {isEdit ? 'Updating...' : 'Creating...'}
                        </>
                      ) : (
                        <>
                          <i className={`fas ${isEdit ? 'fa-save' : 'fa-plus'} me-2`}></i>
                          {isEdit ? 'Update User' : 'Create User'}
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserForm;