# HireFlow - Job Hiring Platform

HireFlow is a modern, full-stack job hiring platform that connects talented candidates with top employers. The application provides an intuitive interface for both job seekers and recruiters to manage the hiring process efficiently.

## Features

### For Candidates
- **Browse Jobs**: Search and filter available job listings
- **Apply for Jobs**: Submit applications with resume uploads
- **Track Applications**: Monitor application status in real-time
- **Manage Profile**: Update personal information and manage resume

### For Recruiters
- **Post Jobs**: Create and publish job listings
- **Manage Jobs**: Edit, delete, and monitor active job postings
- **View Applicants**: Review all applications received
- **Track Applications**: Update application status (Pending, Reviewed, Accepted, Rejected)

### General Features
- **User Authentication**: Secure login and registration
- **Role-based Access**: Different dashboards for candidates and recruiters
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Resume Upload**: Support for PDF and DOC formats

## Project Structure

### Frontend (React + Vite)
```
client/
├── public/          # Static assets
├── src/
│   ├── api/         # API integration files
│   ├── assets/      # Images and icons
│   ├── components/  # Reusable React components
│   ├── context/     # React Context for state management
│   ├── hooks/       # Custom hooks
│   ├── layouts/     # Dashboard layouts
│   ├── pages/       # Page components
│   ├── routes/      # Route configuration
│   ├── styles/      # Global styles
│   └── utils/       # Utility functions
├── .env             # Environment variables
├── package.json     # Dependencies
└── vite.config.jsx   # Vite configuration
```

### Backend (Node.js + Express)
```
server/
├── config/          # Database configuration
├── controllers/     # Business logic
├── middleware/      # Custom middleware
├── models/          # MongoDB schemas
├── routes/          # API routes
├── uploads/         # Uploaded files storage
├── utils/           # Utility functions
├── .env             # Environment variables
├── package.json     # Dependencies
└── server.js        # Main server file
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)

## Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd HireFlow
```

### 2. Install Client Dependencies
```bash
cd client
npm install
```

### 3. Install Server Dependencies
```bash
cd ../server
npm install
```

## Configuration

### Server Setup

1. Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hireflow
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
UPLOAD_PATH=./uploads
```

2. Update the `MONGODB_URI` if using MongoDB Atlas:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hireflow
```

### Client Setup

1. Create a `.env` file in the `client` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

## Running the Application

### Start the Server
```bash
cd server
npm run dev
```
The server will run on `http://localhost:5000`

### Start the Client
In a new terminal:
```bash
cd client
npm run dev
```
The client will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Jobs
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:id` - Get job details
- `POST /api/jobs` - Create new job (Recruiter only)
- `PUT /api/jobs/:id` - Update job (Recruiter only)
- `DELETE /api/jobs/:id` - Delete job (Recruiter only)

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/upload-resume` - Upload resume

### Applications
- `POST /api/applications` - Apply for job
- `GET /api/applications` - Get applications
- `PUT /api/applications/:id` - Update application status

## Technologies Used

### Frontend
- React 18
- React Router DOM
- Vite
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Tokens)
- Bcryptjs
- Multer

## Future Enhancements

- [ ] Email notifications
- [ ] Interview scheduling
- [ ] Skill matching algorithm
- [ ] Advanced job filtering
- [ ] Real-time notifications
- [ ] Payment integration for premium features
- [ ] Mobile app

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the LICENSE file for details.

## Contact

For questions or support, please reach out to the development team.

---

**Happy Hiring! 🎯**
