import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import ResourceList from '../components/ResourceList';
import ResourceForm from '../components/ResourceForm';
import { getResources, deleteResource } from '../data/mockData';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [resources, setResources] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingResource, setEditingResource] = useState(null);
  const [stats, setStats] = useState({
    totalResources: 0,
    totalDownloads: 0,
    avgRating: 0
  });

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = () => {
    const allResources = getResources();
    setResources(allResources);
    calculateStats(allResources);
  };

  const calculateStats = (resources) => {
    const totalResources = resources.length;
    const totalDownloads = resources.reduce((sum, r) => sum + r.downloads, 0);
    const allRatings = resources.flatMap(r => r.ratings);
    const avgRating = allRatings.length > 0
      ? (allRatings.reduce((sum, r) => sum + r, 0) / allRatings.length).toFixed(1)
      : 0;

    setStats({ totalResources, totalDownloads, avgRating });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this resource?')) {
      deleteResource(id);
      loadResources();
    }
  };

  const handleEdit = (resource) => {
    setEditingResource(resource);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingResource(null);
    loadResources();
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Admin Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user?.name}</span>
            <button onClick={logout} className="btn-logout">Logout</button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Resources</h3>
            <p className="stat-number">{stats.totalResources}</p>
          </div>
          <div className="stat-card">
            <h3>Total Downloads</h3>
            <p className="stat-number">{stats.totalDownloads}</p>
          </div>
          <div className="stat-card">
            <h3>Average Rating</h3>
            <p className="stat-number">{stats.avgRating} ★</p>
          </div>
        </div>

        <div className="actions-bar">
          <h2>Manage Resources</h2>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary"
          >
            + Add New Resource
          </button>
        </div>

        {showForm && (
          <ResourceForm
            resource={editingResource}
            onClose={handleFormClose}
          />
        )}

        <ResourceList
          resources={resources}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isAdmin={true}
        />
      </div>
    </div>
  );
};

export default AdminDashboard;
