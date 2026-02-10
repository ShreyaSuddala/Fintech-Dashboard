import React, { useState, useEffect } from 'react';
import { getUserData } from '../services/apiService';

const Settings = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await getUserData();
        setUser(data);
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading settings...</div>
      </div>
    );
  }

  return (
    <div className="settings-page">
      <div className="page-header">
        <h1>Settings</h1>
        <button className="save-button">Save Changes</button>
      </div>

      <div className="settings-container">
        {/* Settings Navigation */}
        <div className="settings-nav">
          <button
            className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <span className="nav-icon">👤</span>
            <span>Profile</span>
          </button>
          <button
            className={`nav-item ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <span className="nav-icon">🔒</span>
            <span>Security</span>
          </button>
          <button
            className={`nav-item ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            <span className="nav-icon">🔔</span>
            <span>Notifications</span>
          </button>
          <button
            className={`nav-item ${activeTab === 'preferences' ? 'active' : ''}`}
            onClick={() => setActiveTab('preferences')}
          >
            <span className="nav-icon">⚙️</span>
            <span>Preferences</span>
          </button>
          <button
            className={`nav-item ${activeTab === 'connected' ? 'active' : ''}`}
            onClick={() => setActiveTab('connected')}
          >
            <span className="nav-icon">🔗</span>
            <span>Connected Apps</span>
          </button>
        </div>

        {/* Settings Content */}
        <div className="settings-content">
          {/* Profile Settings */}
          {activeTab === 'profile' && (
            <div className="settings-section">
              <div className="section-header">
                <h2>Profile Information</h2>
                <button
                  className="edit-button"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  {isEditing ? 'Cancel' : 'Edit'}
                </button>
              </div>

              <div className="profile-section">
                <div className="profile-avatar-section">
                  <div className="avatar-container">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="profile-avatar"
                    />
                    <button className="change-avatar-button">
                      {isEditing ? 'Change Photo' : 'View'}
                    </button>
                  </div>
                </div>

                <div className="profile-info">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      value={user.name}
                      disabled={!isEditing}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      value={user.email}
                      disabled={!isEditing}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      value="+1 (555) 123-4567"
                      disabled={!isEditing}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label>Date of Birth</label>
                    <input
                      type="date"
                      value="1990-01-01"
                      disabled={!isEditing}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="address-info">
                  <h3>Address</h3>
                  <div className="form-group">
                    <label>Street Address</label>
                    <input
                      type="text"
                      value="123 Main Street"
                      disabled={!isEditing}
                      className="form-input"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>City</label>
                      <input
                        type="text"
                        value="New York"
                        disabled={!isEditing}
                        className="form-input"
                      />
                    </div>

                    <div className="form-group">
                      <label>State</label>
                      <select
                        disabled={!isEditing}
                        className="form-select"
                        value="NY"
                      >
                        <option value="NY">New York</option>
                        <option value="CA">California</option>
                        <option value="TX">Texas</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>ZIP Code</label>
                      <input
                        type="text"
                        value="10001"
                        disabled={!isEditing}
                        className="form-input"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Security Settings */}
          {activeTab === 'security' && (
            <div className="settings-section">
              <h2>Security Settings</h2>

              <div className="security-section">
                <div className="security-item">
                  <div className="security-info">
                    <h3>Change Password</h3>
                    <p>Update your password regularly for security</p>
                  </div>
                  <button className="action-button">Change Password</button>
                </div>

                <div className="security-item">
                  <div className="security-info">
                    <h3>Two-Factor Authentication</h3>
                    <p>Add an extra layer of security to your account</p>
                  </div>
                  <button className="action-button">Enable</button>
                </div>

                <div className="security-item">
                  <div className="security-info">
                    <h3>Login History</h3>
                    <p>View recent login activity</p>
                  </div>
                  <button className="action-button">View History</button>
                </div>

                <div className="security-item">
                  <div className="security-info">
                    <h3>Device Management</h3>
                    <p>Manage devices that have access to your account</p>
                  </div>
                  <button className="action-button">Manage Devices</button>
                </div>

                <div className="security-item">
                  <div className="security-info">
                    <h3>Account Recovery</h3>
                    <p>Set up recovery options in case you forget your password</p>
                  </div>
                  <button className="action-button">Set Up Recovery</button>
                </div>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <div className="settings-section">
              <h2>Notification Settings</h2>

              <div className="notification-section">
                <div className="notification-item">
                  <div className="notification-info">
                    <h3>Email Notifications</h3>
                    <p>Receive important updates via email</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" checked />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h3>SMS Notifications</h3>
                    <p>Receive text messages for urgent updates</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" checked />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h3>Push Notifications</h3>
                    <p>Get notifications on your mobile device</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h3>Transaction Alerts</h3>
                    <p>Get notified when transactions occur</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" checked />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h3>Security Alerts</h3>
                    <p>Receive alerts about security events</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" checked />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Preferences Settings */}
          {activeTab === 'preferences' && (
            <div className="settings-section">
              <h2>Preferences</h2>

              <div className="preferences-section">
                <div className="preference-item">
                  <div className="preference-info">
                    <h3>Language</h3>
                    <p>Select your preferred language</p>
                  </div>
                  <select className="form-select">
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                  </select>
                </div>

                <div className="preference-item">
                  <div className="preference-info">
                    <h3>Time Zone</h3>
                    <p>Set your time zone for accurate transaction timestamps</p>
                  </div>
                  <select className="form-select">
                    <option value="EST">Eastern Time (EST)</option>
                    <option value="PST">Pacific Time (PST)</option>
                    <option value="GMT">Greenwich Mean Time (GMT)</option>
                  </select>
                </div>

                <div className="preference-item">
                  <div className="preference-info">
                    <h3>Currency</h3>
                    <p>Select your primary currency</p>
                  </div>
                  <select className="form-select">
                    <option value="USD">US Dollar (USD)</option>
                    <option value="EUR">Euro (EUR)</option>
                    <option value="GBP">British Pound (GBP)</option>
                    <option value="JPY">Japanese Yen (JPY)</option>
                  </select>
                </div>

                <div className="preference-item">
                  <div className="preference-info">
                    <h3>Display Preferences</h3>
                    <p>Choose how you want to view your account information</p>
                  </div>
                  <div className="display-options">
                    <label className="radio-option">
                      <input type="radio" name="display" value="compact" checked />
                      <span>Compact</span>
                    </label>
                    <label className="radio-option">
                      <input type="radio" name="display" value="detailed" />
                      <span>Detailed</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Connected Apps */}
          {activeTab === 'connected' && (
            <div className="settings-section">
              <h2>Connected Apps</h2>

              <div className="connected-apps-section">
                <div className="app-item">
                  <div className="app-info">
                    <div className="app-icon">💳</div>
                    <div className="app-details">
                      <h3>Payment Processor</h3>
                      <p>Connected since Jan 15, 2024</p>
                    </div>
                  </div>
                  <button className="disconnect-button">Disconnect</button>
                </div>

                <div className="app-item">
                  <div className="app-info">
                    <div className="app-icon">📊</div>
                    <div className="app-details">
                      <h3>Financial Tracker</h3>
                      <p>Connected since Feb 01, 2024</p>
                    </div>
                  </div>
                  <button className="disconnect-button">Disconnect</button>
                </div>

                <div className="app-item">
                  <div className="app-info">
                    <div className="app-icon">📱</div>
                    <div className="app-details">
                      <h3>Mobile Banking App</h3>
                      <p>Connected since Dec 10, 2023</p>
                    </div>
                  </div>
                  <button className="disconnect-button">Disconnect</button>
                </div>

                <button className="add-connection-button">
                  <span className="add-icon">+</span>
                  <span>Add Connected App</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
