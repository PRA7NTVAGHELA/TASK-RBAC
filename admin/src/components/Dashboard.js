import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { 
      path: '/users', 
      label: 'User Management', 
      icon: 'fas fa-users',
      description: 'Manage system users and roles',
      roles: ['Super Admin', 'Admin', 'Manager', 'User'] 
    },
  ];

  const filteredMenu = menuItems.filter(item => 
    item.roles.includes(user?.Role?.role_name)
  );

  const getRoleColor = (role) => {
    switch(role) {
      case 'Super Admin': return 'danger';
      case 'Admin': return 'warning';
      case 'Manager': return 'info';
      case 'User': return 'success';
      default: return 'secondary';
    }
  };

  return (
    <div className="min-vh-100 bg-light">
      {/* Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container">
          <Link className="navbar-brand" to="/dashboard">
            <i className="fas fa-tachometer-alt me-2"></i>
            User Management System
          </Link>
          
          <div className="navbar-nav ms-auto">
            <div className="nav-item dropdown">
              <button 
                className="btn btn-outline-light dropdown-toggle" 
                data-bs-toggle="dropdown"
              >
                <i className="fas fa-user me-2"></i>
                {user?.name}
              </button>
              <ul className="dropdown-menu">
                <li><button className="dropdown-item" onClick={handleLogout}>
                  <i className="fas fa-sign-out-alt me-2"></i>
                  Logout
                </button></li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-5">
        {/* Welcome Section */}
        <div className="row mb-5">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h2 className="mb-2">
                      <i className="fas fa-home me-2 text-primary"></i>
                      Welcome back, {user?.name}!
                    </h2>
                    <p className="text-muted mb-0">
                      You are logged in as 
                      <span className={`badge bg-${getRoleColor(user?.Role?.role_name)} ms-2`}>
                        <i className="fas fa-user-tag me-1"></i>
                        {user?.Role?.role_name}
                      </span>
                    </p>
                  </div>
                  <div className="col-md-4 text-md-end">
                    <div className="text-muted">
                      <i className="fas fa-calendar me-2"></i>
                      {new Date().toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Cards */}
        <div className="row">
          <div className="col-12 mb-4">
            <h4 className="text-dark">
              <i className="fas fa-th-large me-2"></i>
              Available Modules
            </h4>
          </div>
          
          {filteredMenu.map(item => (
            <div key={item.path} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm hover-card">
                <div className="card-body text-center p-4">
                  <div className="mb-3">
                    <i className={`${item.icon} fa-3x text-primary`}></i>
                  </div>
                  <h5 className="card-title">{item.label}</h5>
                  <p className="card-text text-muted">{item.description}</p>
                  <Link to={item.path} className="btn btn-primary">
                    <i className="fas fa-arrow-right me-2"></i>
                    Access Module
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .hover-card {
          transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
        }
        .hover-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;