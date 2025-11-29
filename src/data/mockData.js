// Mock data storage for resources
let resources = [
  {
    id: 1,
    title: 'Introduction to React',
    description: 'Comprehensive guide to learning React.js from scratch',
    category: 'Textbook',
    subject: 'Computer Science',
    author: 'John Doe',
    uploadDate: '2024-01-15',
    fileSize: '5.2 MB',
    fileType: 'PDF',
    downloads: 245,
    ratings: [5, 4, 5, 5, 4],
    feedback: [
      { id: 1, user: 'Student A', rating: 5, comment: 'Excellent resource!', date: '2024-02-01' },
      { id: 2, user: 'Student B', rating: 4, comment: 'Very helpful', date: '2024-02-05' }
    ]
  },
  {
    id: 2,
    title: 'Advanced Mathematics: Calculus',
    description: 'In-depth study of differential and integral calculus',
    category: 'Textbook',
    subject: 'Mathematics',
    author: 'Jane Smith',
    uploadDate: '2024-01-20',
    fileSize: '8.7 MB',
    fileType: 'PDF',
    downloads: 189,
    ratings: [5, 5, 4, 5],
    feedback: [
      { id: 1, user: 'Student C', rating: 5, comment: 'Clear explanations', date: '2024-02-10' }
    ]
  },
  {
    id: 3,
    title: 'Research Methods in Social Sciences',
    description: 'A comprehensive guide to conducting social science research',
    category: 'Research Paper',
    subject: 'Social Sciences',
    author: 'Dr. Emily Johnson',
    uploadDate: '2024-02-01',
    fileSize: '3.1 MB',
    fileType: 'PDF',
    downloads: 156,
    ratings: [4, 5, 4],
    feedback: []
  },
  {
    id: 4,
    title: 'Physics Study Guide: Mechanics',
    description: 'Essential concepts and practice problems for physics mechanics',
    category: 'Study Guide',
    subject: 'Physics',
    author: 'Prof. Michael Brown',
    uploadDate: '2024-02-10',
    fileSize: '2.8 MB',
    fileType: 'PDF',
    downloads: 98,
    ratings: [5, 5, 5, 4, 5],
    feedback: [
      { id: 1, user: 'Student D', rating: 5, comment: 'Perfect for exam prep!', date: '2024-02-15' }
    ]
  },
  {
    id: 5,
    title: 'World History: Modern Era',
    description: 'Comprehensive coverage of world history from 1500 to present',
    category: 'Textbook',
    subject: 'History',
    author: 'Dr. Sarah Williams',
    uploadDate: '2024-02-15',
    fileSize: '12.4 MB',
    fileType: 'PDF',
    downloads: 203,
    ratings: [4, 4, 5, 4],
    feedback: []
  }
];

export const getResources = () => {
  return [...resources];
};

export const getResourceById = (id) => {
  return resources.find(r => r.id === parseInt(id));
};

export const addResource = (resource) => {
  const newResource = {
    ...resource,
    id: resources.length > 0 ? Math.max(...resources.map(r => r.id)) + 1 : 1,
    uploadDate: new Date().toISOString().split('T')[0],
    downloads: 0,
    ratings: [],
    feedback: []
  };
  resources.push(newResource);
  return newResource;
};

export const updateResource = (id, updates) => {
  const index = resources.findIndex(r => r.id === parseInt(id));
  if (index !== -1) {
    resources[index] = { ...resources[index], ...updates };
    return resources[index];
  }
  return null;
};

export const deleteResource = (id) => {
  const index = resources.findIndex(r => r.id === parseInt(id));
  if (index !== -1) {
    resources.splice(index, 1);
    return true;
  }
  return false;
};

export const addFeedback = (resourceId, feedback) => {
  const resource = resources.find(r => r.id === parseInt(resourceId));
  if (resource) {
    const newFeedback = {
      ...feedback,
      id: resource.feedback.length + 1,
      date: new Date().toISOString().split('T')[0]
    };
    resource.feedback.push(newFeedback);
    if (feedback.rating) {
      resource.ratings.push(feedback.rating);
    }
    return newFeedback;
  }
  return null;
};

export const getCategories = () => {
  return ['Textbook', 'Research Paper', 'Study Guide', 'Lecture Notes', 'Reference Material'];
};

export const getSubjects = () => {
  return ['Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'Biology',
          'History', 'Literature', 'Social Sciences', 'Engineering', 'Business'];
};
