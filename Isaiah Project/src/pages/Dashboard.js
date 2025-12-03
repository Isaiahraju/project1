import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { updateUser } from '../utils/storage';

function Dashboard({ user, setUser }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email
  });
  const [message, setMessage] = useState('');
  const history = useHistory();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    const updatedUser = updateUser(user.email, formData);
    if (updatedUser) {
      setUser(updatedUser);
      setIsEditing(false);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleLogout = () => {
    setUser(null);
    history.push('/login');
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h2>Account Dashboard</h2>
              <button className="btn btn-outline-secondary" onClick={handleLogout}>
                Logout
              </button>
            </div>
            <div className="card-body">
              {message && <div className="alert alert-success">{message}</div>}
              
              <div className="row">
                <div className="col-md-6">
                  <h4>Profile Information</h4>
                  
                  <div className="mb-3">
                    <label className="form-label">First Name</label>
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                      />
                    ) : (
                      <p className="form-control-plaintext">{user.firstName}</p>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Last Name</label>
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                      />
                    ) : (
                      <p className="form-control-plaintext">{user.lastName}</p>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <p className="form-control-plaintext">{user.email}</p>
                  </div>

                  <div className="mt-4">
                    {isEditing ? (
                      <div>
                        <button className="btn btn-success me-2" onClick={handleSave}>
                          Save Changes
                        </button>
                        <button 
                          className="btn btn-secondary" 
                          onClick={() => {
                            setIsEditing(false);
                            setFormData({
                              firstName: user.firstName,
                              lastName: user.lastName,
                              email: user.email
                            });
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                        Edit Profile
                      </button>
                    )}
                  </div>
                </div>

                <div className="col-md-6">
                  <h4>Account Summary</h4>
                  <div className="card bg-light">
                    <div className="card-body">
                      <p><strong>Full Name:</strong> {user.firstName} {user.lastName}</p>
                      <p><strong>Email:</strong> {user.email}</p>
                      <p><strong>Account Status:</strong> <span className="badge bg-success">Active</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;