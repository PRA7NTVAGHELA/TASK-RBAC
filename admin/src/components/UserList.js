import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const limit = 10;

  useEffect(() => {
    fetchUsers();
  }, [page, search, role]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/users', {
        params: { limit, offset: (page - 1) * limit, search, role },
      });
      setUsers(response.data.users);
      setTotal(response.data.total);
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate('/login');
      }
      console.error(err);
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (user.Role.role_name !== 'Super Admin') return;
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await axios.delete(`http://localhost:5000/api/users/${id}`);
        fetchUsers();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const getRoleColor = (roleName) => {
    switch(roleName) {
      case 'Super Admin': return 'danger';
      case 'Admin': return 'warning';
      case 'Manager': return 'info';
      case 'User': return 'success';
      default: return 'secondary';
    }
  };

  const canCreateEdit = ['Super Admin', 'Admin'].includes(user.Role.role_name);
  const canDelete = user.Role.role_name === 'Super Admin';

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
            <button className="btn btn-outline-light ms-2" onClick={() => { logout(); navigate('/login'); }}>
              <i className="fas fa-sign-out-alt me-2"></i>Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container py-5">
        {/* Header */}
        <div className="row mb-4">
          <div className="col-md-6">
            <h2 className="text-dark">
              <i className="fas fa-users me-2"></i>
              User Management
            </h2>
            <p className="text-muted">Manage system users and their roles</p>
          </div>
          <div className="col-md-6 text-md-end">
            {canCreateEdit && (
              <Link to="/users/create" className="btn btn-primary btn-lg">
                <i className="fas fa-user-plus me-2"></i>
                Add New User
              </Link>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="card mb-4 border-0 shadow-sm">
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-bold">
                  <i className="fas fa-search me-2"></i>Search Users
                </label>
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="form-control"
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-bold">
                  <i className="fas fa-filter me-2"></i>Filter by Role
                </label>
                <select 
                  value={role} 
                  onChange={(e) => setRole(e.target.value)} 
                  className="form-select"
                >
                  <option value="">All Roles</option>
                  <option value="1">Super Admin</option>
                  <option value="2">Admin</option>
                  <option value="3">Manager</option>
                  <option value="4">User</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="card border-0 shadow-sm">
          <div className="card-header bg-white py-3">
            <h5 className="mb-0">
              <i className="fas fa-table me-2"></i>
              Users List ({total} total)
            </h5>
          </div>
          <div className="card-body p-0">
            {loading ? (
              <div className="text-center py-5">
                <i className="fas fa-spinner fa-spin fa-2x text-primary"></i>
                <p className="mt-2 text-muted">Loading users...</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th><i className="fas fa-user me-2"></i>Name</th>
                      <th><i className="fas fa-envelope me-2"></i>Email</th>
                      <th><i className="fas fa-user-tag me-2"></i>Role</th>
                      <th><i className="fas fa-calendar me-2"></i>Created</th>
                      <th><i className="fas fa-cogs me-2"></i>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center py-4">
                          <i className="fas fa-users fa-2x text-muted mb-2"></i>
                          <p className="text-muted mb-0">No users found</p>
                        </td>
                      </tr>
                    ) : (
                      users.map(u => (
                        <tr key={u.id}>
                          <td>
                            <div className="fw-bold text-dark">{u.name}</div>
                          </td>
                          <td>
                            <span className="text-muted">{u.email}</span>
                          </td>
                          <td>
                            <span className={`badge bg-${getRoleColor(u.Role?.role_name)}`}>
                              {u.Role?.role_name}
                            </span>
                          </td>
                          <td>
                            <small className="text-muted">
                              {new Date(u.created_at).toLocaleDateString()}
                            </small>
                          </td>
                          <td>
                            <div className="btn-group" role="group">
                              {canCreateEdit && (
                                <Link 
                                  to={`/users/edit/${u.id}`} 
                                  className="btn btn-sm btn-outline-primary"
                                  title="Edit User"
                                >
                                  <i className="fas fa-edit"></i>
                                </Link>
                              )}
                              {canDelete && (
                                <button 
                                  onClick={() => handleDelete(u.id)} 
                                  className="btn btn-sm btn-outline-danger"
                                  title="Delete User"
                                >
                                  <i className="fas fa-trash"></i>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          
          {/* Pagination */}
          {total > limit && (
            <div className="card-footer bg-white">
              <div className="d-flex justify-content-between align-items-center">
                <div className="text-muted">
                  Showing {((page - 1) * limit) + 1} to {Math.min(page * limit, total)} of {total} users
                </div>
                <nav>
                  <ul className="pagination mb-0">
                    <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                      <button 
                        className="page-link" 
                        onClick={() => setPage(page - 1)}>
                        <i className="fas fa-chevron-left"></i>
                      </button>
                    </li>
                    <li className="page-item active">
                      <span className="page-link">{page}</span>
                    </li>
                    <li className={`page-item ${page * limit >= total ? 'disabled' : ''}`}>
                      <button 
                        className="page-link" 
                        onClick={() => setPage(page + 1)}>
                        <i className="fas fa-chevron-right"></i>
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserList;