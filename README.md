# Educational Resource Library

A comprehensive web-based platform for organizing and providing access to educational materials like textbooks, research papers, and study guides. Built with React and designed to be searchable and accessible for both students and educators.

## Features

### Admin Features
- **Upload and Organize Resources**: Add new educational materials with detailed metadata
- **Manage Resources**: Edit and delete existing resources
- **User Access Management**: Control who can access the library
- **Dashboard Analytics**: View statistics on total resources, downloads, and ratings

### User Features
- **Search Functionality**: Search resources by title, author, subject, or description
- **Filter Resources**: Filter by category and subject
- **Browse Library**: Access all available educational materials
- **Download Resources**: Download materials for offline study
- **Provide Feedback**: Rate and comment on resources
- **View Ratings**: See average ratings and read other users' feedback

## Demo Credentials

### Admin Login
- **Email**: admin@edu.com
- **Password**: admin123

### User Login
- **Email**: user@edu.com
- **Password**: user123

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd edu-library
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```
(or the port shown in your terminal)

## Project Structure

```
edu-library/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── FeedbackForm.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── ResourceCard.jsx
│   │   ├── ResourceForm.jsx
│   │   ├── ResourceList.jsx
│   │   └── SearchBar.jsx
│   ├── context/             # React Context for state management
│   │   └── AuthContext.jsx
│   ├── data/                # Mock data and data management
│   │   └── mockData.js
│   ├── pages/               # Page components
│   │   ├── AdminDashboard.jsx
│   │   ├── Login.jsx
│   │   └── UserDashboard.jsx
│   ├── App.jsx              # Main app component with routing
│   ├── App.css              # Global styles
│   ├── index.css            # Base styles
│   └── main.jsx             # Entry point
├── public/                  # Static assets
├── index.html
├── package.json
└── README.md
```

## Technology Stack

- **React**: Frontend framework
- **React Router**: Client-side routing
- **Vite**: Build tool and development server
- **CSS3**: Styling with modern CSS features

## Features in Detail

### Authentication
- Role-based access control (Admin/User)
- Protected routes for authenticated users
- Persistent login state using localStorage

### Resource Management
- Add, edit, and delete resources (Admin only)
- Upload metadata including:
  - Title and description
  - Category (Textbook, Research Paper, Study Guide, etc.)
  - Subject (Computer Science, Mathematics, Physics, etc.)
  - Author information
  - File type and size

### Search and Filter
- Real-time search across all resource fields
- Filter by category
- Filter by subject
- Combine search with filters for precise results

### Feedback System
- Star rating (1-5 stars)
- Written comments
- View all feedback for each resource
- Average rating display

### Dashboard Analytics (Admin)
- Total resources count
- Total downloads across all resources
- Average rating across all materials

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Future Enhancements

- Backend integration with a real database
- File upload and storage functionality
- User registration and profile management
- Advanced search with filters
- Bookmark/favorite resources
- Email notifications
- Analytics dashboard
- Export functionality
- Mobile app version

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Contact

For questions or support, please reach out to the development team.

---

Built with React and Vite
