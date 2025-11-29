import { useState } from 'react';
import FeedbackForm from './FeedbackForm';
import './ResourceCard.css';

const ResourceCard = ({ resource, isAdmin, onEdit, onDelete }) => {
  const [showFeedback, setShowFeedback] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const averageRating = resource.ratings.length > 0
    ? (resource.ratings.reduce((sum, r) => sum + r, 0) / resource.ratings.length).toFixed(1)
    : 'No ratings';

  const handleDownload = () => {
    alert(`Downloading ${resource.title}...`);
    // In a real app, this would trigger an actual file download
  };

  return (
    <div className="resource-card">
      <div className="resource-header">
        <h3>{resource.title}</h3>
        <span className="resource-badge">{resource.category}</span>
      </div>

      <div className="resource-meta">
        <span className="meta-item">
          <strong>Subject:</strong> {resource.subject}
        </span>
        <span className="meta-item">
          <strong>Author:</strong> {resource.author}
        </span>
      </div>

      <p className="resource-description">{resource.description}</p>

      <div className="resource-info">
        <div className="info-item">
          <span className="label">File Type:</span>
          <span className="value">{resource.fileType}</span>
        </div>
        <div className="info-item">
          <span className="label">Size:</span>
          <span className="value">{resource.fileSize}</span>
        </div>
        <div className="info-item">
          <span className="label">Downloads:</span>
          <span className="value">{resource.downloads}</span>
        </div>
        <div className="info-item">
          <span className="label">Rating:</span>
          <span className="value">{averageRating} ★</span>
        </div>
      </div>

      <div className="resource-actions">
        {!isAdmin && (
          <>
            <button onClick={handleDownload} className="btn-download">
              Download
            </button>
            <button
              onClick={() => setShowFeedback(true)}
              className="btn-feedback"
            >
              Add Feedback
            </button>
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="btn-details"
            >
              {showDetails ? 'Hide' : 'View'} Feedback
            </button>
          </>
        )}

        {isAdmin && (
          <>
            <button onClick={() => onEdit(resource)} className="btn-edit">
              Edit
            </button>
            <button onClick={() => onDelete(resource.id)} className="btn-delete">
              Delete
            </button>
          </>
        )}
      </div>

      {showDetails && resource.feedback.length > 0 && (
        <div className="feedback-list">
          <h4>Feedback ({resource.feedback.length})</h4>
          {resource.feedback.map(fb => (
            <div key={fb.id} className="feedback-item">
              <div className="feedback-header">
                <strong>{fb.user}</strong>
                <span className="feedback-rating">{fb.rating} ★</span>
                <span className="feedback-date">{fb.date}</span>
              </div>
              <p className="feedback-comment">{fb.comment}</p>
            </div>
          ))}
        </div>
      )}

      {showDetails && resource.feedback.length === 0 && (
        <div className="no-feedback">
          <p>No feedback yet. Be the first to provide feedback!</p>
        </div>
      )}

      {showFeedback && (
        <FeedbackForm
          resourceId={resource.id}
          onClose={() => setShowFeedback(false)}
        />
      )}
    </div>
  );
};

export default ResourceCard;
