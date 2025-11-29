import { useState, useEffect } from 'react';
import { addResource, updateResource, getCategories, getSubjects } from '../data/mockData';
import './ResourceForm.css';

const ResourceForm = ({ resource, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Textbook',
    subject: 'Computer Science',
    author: '',
    fileSize: '',
    fileType: 'PDF'
  });

  useEffect(() => {
    if (resource) {
      setFormData({
        title: resource.title,
        description: resource.description,
        category: resource.category,
        subject: resource.subject,
        author: resource.author,
        fileSize: resource.fileSize,
        fileType: resource.fileType
      });
    }
  }, [resource]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (resource) {
      updateResource(resource.id, formData);
    } else {
      addResource(formData);
    }

    onClose();
  };

  const categories = getCategories();
  const subjects = getSubjects();

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{resource ? 'Edit Resource' : 'Add New Resource'}</h2>
          <button onClick={onClose} className="close-button">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="resource-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="title">Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="author">Author *</label>
              <input
                type="text"
                id="author"
                name="author"
                value={formData.author}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              >
                {subjects.map(sub => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fileType">File Type *</label>
              <select
                id="fileType"
                name="fileType"
                value={formData.fileType}
                onChange={handleChange}
                required
              >
                <option value="PDF">PDF</option>
                <option value="DOCX">DOCX</option>
                <option value="PPTX">PPTX</option>
                <option value="EPUB">EPUB</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="fileSize">File Size *</label>
              <input
                type="text"
                id="fileSize"
                name="fileSize"
                value={formData.fileSize}
                onChange={handleChange}
                placeholder="e.g., 5.2 MB"
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {resource ? 'Update' : 'Add'} Resource
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResourceForm;
