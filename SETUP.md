# Job Portal - Setup Instructions

## Backend Setup

### 1. Install MongoDB

**Option A: Local MongoDB Installation**
- Download and install MongoDB from: https://www.mongodb.com/try/download/community
- Start MongoDB service:
  ```bash
  # Windows (as Administrator)
  net start MongoDB
  
  # Or start manually
  mongod --dbpath C:\data\db
  ```

**Option B: MongoDB Atlas (Cloud - Recommended)**
1. Go to https://cloud.mongodb.com/
2. Create a free account
3. Create a new cluster
4. Get your connection string
5. Update the `MONGODB_URI` in `backend/.env`

### 2. Environment Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update the `.env` file with your MongoDB connection string

4. Start the backend server:
   ```bash
   npm run dev
   ```

### 3. API Endpoints

The backend server runs on `http://localhost:5000` with the following endpoints:

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

#### Jobs
- `GET /api/jobs` - Get all jobs (with filtering)
- `GET /api/jobs/:id` - Get single job
- `POST /api/jobs` - Create job (employer only)
- `PUT /api/jobs/:id` - Update job (job owner only)
- `DELETE /api/jobs/:id` - Delete job (job owner only)
- `POST /api/jobs/:id/apply` - Apply for job (seeker only)

#### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/dashboard` - Get dashboard data
- `GET /api/users/my-jobs` - Get employer's jobs
- `GET /api/users/applications` - Get seeker's applications

### 4. Frontend Connection

The frontend is configured to connect to the backend API. Make sure both servers are running:

- Frontend: `http://localhost:3001`
- Backend: `http://localhost:5000`

### 5. Testing

You can test the API using:
- Health check: `http://localhost:5000/api/health`
- Postman or similar API testing tools
- The frontend application

## Features Implemented

✅ User Registration & Authentication
✅ JWT Token-based Security
✅ Job Posting & Management
✅ Job Search & Filtering
✅ Job Applications
✅ User Dashboards
✅ Role-based Access Control
✅ Input Validation
✅ Error Handling
✅ CORS Configuration
✅ Security Middleware (Helmet, Rate Limiting)

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- CORS protection
- Request rate limiting
- Input validation
- XSS protection
- SQL injection prevention