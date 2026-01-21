# LearnHub - Online Learning Platform

## Setup Instructions

### Backend Setup
1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```
   Server runs on http://localhost:3000

### Frontend Setup
1. Open any HTML file in a web browser
2. Make sure backend is running for full functionality

### Database
- SQLite database (learnhub.db) is created automatically
- Default admin user: admin@learnhub.com / admin123

### API Endpoints
- POST /api/register - User registration
- POST /api/login - User login
- GET /api/courses - Get courses with filters
- POST /api/courses - Create course (instructor)
- PUT /api/courses/:id - Update course
- POST /api/courses/:id/publish - Publish course (admin)
- POST /api/courses/:id/enroll - Enroll in course
- GET /api/lessons/:id - Get lesson
- POST /api/lessons/:id/quiz/submit - Submit quiz

### Features
- User authentication with JWT
- Role-based access (Student/Instructor/Admin)
- Course management
- Lesson and quiz system
- Enrollment tracking