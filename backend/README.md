# Backend Developer Assignment

## Features
- User registration & login (JWT, bcrypt)
- Role-based access (user/admin)
- CRUD APIs for tasks
- API versioning, error handling, validation
- API documentation (Swagger)
- MongoDB database

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Set up MongoDB (local or Atlas) and update `.env` if needed.
3. Start server:
   ```bash
   npm run dev
   ```
4. Access Swagger docs at `/api-docs`

## Scalability Note
- Modular structure for easy expansion
- Can be split into microservices
- Add caching (Redis) for performance
- Use Docker for deployment
- Load balancing via Nginx or cloud provider
