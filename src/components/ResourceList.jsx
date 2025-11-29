import ResourceCard from './ResourceCard';
import './ResourceList.css';

const ResourceList = ({ resources, isAdmin, onEdit, onDelete }) => {
  if (resources.length === 0) {
    return (
      <div className="empty-state">
        <h3>No resources found</h3>
        <p>Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="resource-list">
      {resources.map(resource => (
        <ResourceCard
          key={resource.id}
          resource={resource}
          isAdmin={isAdmin}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ResourceList;
