import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import ResourceList from '../components/ResourceList';
import SearchBar from '../components/SearchBar';
import { getResources } from '../data/mockData';
import './UserDashboard.css';

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSubject, setSelectedSubject] = useState('All');

  useEffect(() => {
    const allResources = getResources();
    setResources(allResources);
    setFilteredResources(allResources);
  }, []);

  useEffect(() => {
    filterResources();
  }, [selectedCategory, selectedSubject, resources]);

  const handleSearch = (searchTerm) => {
    if (!searchTerm.trim()) {
      filterResources();
      return;
    }

    const term = searchTerm.toLowerCase();
    const filtered = resources.filter(resource =>
      resource.title.toLowerCase().includes(term) ||
      resource.description.toLowerCase().includes(term) ||
      resource.author.toLowerCase().includes(term) ||
      resource.subject.toLowerCase().includes(term)
    );
    setFilteredResources(filtered);
  };

  const filterResources = () => {
    let filtered = resources;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(r => r.category === selectedCategory);
    }

    if (selectedSubject !== 'All') {
      filtered = filtered.filter(r => r.subject === selectedSubject);
    }

    setFilteredResources(filtered);
  };

  const categories = ['All', ...new Set(resources.map(r => r.category))];
  const subjects = ['All', ...new Set(resources.map(r => r.subject))];

  return (
    <div className="user-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Educational Resource Library</h1>
          <div className="user-info">
            <span>Welcome, {user?.name}</span>
            <button onClick={logout} className="btn-logout">Logout</button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <SearchBar onSearch={handleSearch} />

        <div className="filters-section">
          <div className="filter-group">
            <label>Category:</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Subject:</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="filter-select"
            >
              {subjects.map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="results-info">
          <h2>Available Resources ({filteredResources.length})</h2>
        </div>

        <ResourceList
          resources={filteredResources}
          isAdmin={false}
        />
      </div>
    </div>
  );
};

export default UserDashboard;
