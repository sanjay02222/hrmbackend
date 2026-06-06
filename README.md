# Grace International HR Management System Backend

A comprehensive NestJS backend for HR management with PostgreSQL, TypeORM, and Swagger documentation.

## Features

- **Employee Management**: CRUD operations with photo upload
- **Attendance Tracking**: Check-in/check-out with IP restrictions
- **Leave Management**: Request, approve, and reject leave requests
- **Notice System**: Create and manage company notices
- **IP Settings**: Configure allowed IP addresses for attendance
- **Authentication**: JWT-based admin authentication
- **API Documentation**: Complete Swagger documentation

## Tech Stack

- **Framework**: NestJS
- **Database**: PostgreSQL with TypeORM
- **Authentication**: JWT
- **Documentation**: Swagger/OpenAPI
- **Validation**: class-validator
- **File Upload**: Multer

## Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL or Supabase account

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
```

3. Update `.env` with your database configuration:
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=globaleye_db

# For Supabase (recommended)
SUPABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Application Configuration
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Running the Application

1. Development mode:
```bash
npm run dev
```

2. Production build:
```bash
npm run build
npm run start:prod
```

## API Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:3000/api
- **API Endpoints**: http://localhost:3000/api

## API Endpoints

### Authentication
- `POST /auth/login` - Admin login
- `POST /auth/validate` - Validate JWT token

### Employees
- `GET /employees` - Get all employees
- `POST /employees` - Create employee
- `PATCH /employees/:id` - Update employee
- `PATCH /employees/:id/photo` - Update employee photo
- `DELETE /employees/:id` - Delete employee
- `GET /employees/:id/attendance-stats` - Get attendance statistics

### Attendance
- `GET /attendance` - Get all attendance records
- `POST /attendance/check-in/:employeeId` - Check in employee
- `POST /attendance/check-out/:attendanceId` - Check out employee
- `GET /attendance/report` - Get attendance report

### Leave Requests
- `GET /leave-requests` - Get all leave requests
- `POST /leave-requests` - Create leave request
- `POST /leave-requests/:id/approve` - Approve leave request
- `POST /leave-requests/:id/reject` - Reject leave request

### Notices
- `GET /notices` - Get all notices
- `GET /notices/active` - Get active notices
- `POST /notices` - Create notice
- `PATCH /notices/:id` - Update notice

### IP Settings
- `GET /ip-settings` - Get all IP settings
- `POST /ip-settings` - Create IP settings
- `POST /ip-settings/validate` - Validate IP address
- `POST /ip-settings/:id/add-ip` - Add allowed IP
- `POST /ip-settings/:id/remove-ip` - Remove allowed IP

## Database Schema

The application uses the following main entities:

- **Employees**: Employee information and profiles
- **Attendances**: Attendance records with check-in/out times
- **LeaveRequests**: Leave request management
- **Notices**: Company notices and announcements
- **IpSettings**: IP address restriction settings

## Authentication

The API uses JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

Default admin credentials (change in production):
- Username: `admin`
- Password: `admin123`

## Development

### Database Migrations

```bash
# Generate migration
npm run migration:generate -- -n MigrationName

# Run migrations
npm run migration:run

# Revert migration
npm run migration:revert
```

### Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:cov

# Run e2e tests
npm run test:e2e
```

## Production Deployment

1. Set `NODE_ENV=production`
2. Use a secure `JWT_SECRET`
3. Configure proper database connection
4. Set up SSL for production database
5. Configure CORS for your frontend domain

## License

This project is private and proprietary to Grace International.
