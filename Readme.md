# Internship Training – Daily Task Documentation

## About the Internship

This repository documents my daily learning activities, assignments, practical implementations, and project development tasks completed during my internship training.

The training focuses on Full Stack Web Development using the MERN stack (MongoDB, Express.js, React.js, and Node.js), along with advanced concepts such as authentication, API security, AI integration, real-time communication, testing, Docker, cloud deployment, CI/CD, and Retrieval-Augmented Generation (RAG).

As part of the internship, I am developing **PulseWorks AI**, a full-stack workspace and task management application that incorporates AI-powered features.

## Technologies & Tools

- **Frontend:** HTML, CSS, JavaScript, React.js, React Router DOM, Tailwind CSS, Shadcn UI
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose, MongoDB Atlas
- **Authentication & Security:** bcrypt.js, JWT, HttpOnly Cookies, RBAC, Helmet.js, CORS
- **File Handling:** Multer, Cloudinary
- **AI Integration:** Gemini API, OpenAI API
- **Real-time Communication:** Socket.IO, WebSockets
- **Testing:** Jest, Supertest, Postman
- **DevOps & Deployment:** Docker, GitHub Actions, Vercel, Render
- **Vector Database & RAG:** Pinecone, MongoDB Vector Search
- **Development Tools:** VS Code, Git, GitHub, MongoDB Compass, Winston, npm

---

## Daily Training Progress

### Day 1 – JavaScript Fundamentals & Development Setup

- Understanding web development workflows.
- Introduction to HTTP/HTTPS.
- JavaScript fundamentals for Java developers.
- ES6+ features.
- Arrow functions and Promises.
- Setting up VS Code and Git CLI.
- Repository setup and version control.

**Practical Task – PulseWorks AI:**
- Initialize the PulseWorks AI repository.
- Configure `.env.example`.
- Build a dynamic JavaScript system banner component.

### Day 2 – React.js & Frontend Development

- Understanding Single Page Applications (SPA).
- Introduction to JSX.
- Understanding XSS and auto-escaping.
- Introduction to Tailwind CSS.
- Shadcn UI setup.
- React component architecture.

**Practical Task – PulseWorks AI:**
- Build a responsive dashboard layout.
- Implement Navbar, Sidebar, and Task Card components.

### Day 3 – React Hooks & Form Validation

- Understanding `useState`.
- Understanding `useEffect` and component lifecycle.
- Introduction to React Hook Form.
- Form validation using Zod.
- Understanding input sanitization.

**Practical Task – PulseWorks AI:**
- Build an interactive Task Creation Form.
- Implement strict client-side validation using Zod schemas.

### Day 4 – React Router & API Integration

- React Router DOM configuration.
- Understanding Axios.
- API setup with domain whitelisting.
- Introduction to Error Boundaries.

**Practical Task – PulseWorks AI:**
- Implement workspace multi-page navigation.
- Create Tasks, Analytics, and Settings pages.
- Consume an external API safely.

### Day 5 – Node.js & Express.js Backend Development

- Introduction to Node.js.
- Understanding Express.js architecture.
- Building REST API routes.
- Introduction to Helmet.js headers.
- Understanding centralized error handling.

**Practical Task – PulseWorks AI:**
- Build the PulseWorks backend Express API.
- Configure Helmet.js security headers.
- Implement CORS restrictions.
- Implement global error middleware.

### Day 6 – MongoDB & Database Management

- Understanding MongoDB schemas and data models.
- Preventing NoSQL injection.
- Understanding MongoDB Atlas connectivity.
- Working with Mongoose schemas and models.

**Practical Task – PulseWorks AI:**
- Design Task and User MongoDB schemas.
- Implement sanitized CRUD API routes.

### Day 7 – File Uploads & Cloudinary Integration

- Connecting React UI to Express API.
- Understanding Multer file limits.
- File extension and validation checks.
- Cloudinary integration.
- Introduction to AWS S3 integration.

**Practical Task – PulseWorks AI:**
- Implement Task Attachment Uploads.
- Enforce a 5 MB image limit.
- Store Cloudinary HTTPS URLs in MongoDB.

### Day 8 – Authentication & Role-Based Access Control

- Password hashing using `bcrypt.js`.
- Understanding JWT tokens.
- Implementing JWT in HttpOnly cookies.
- Understanding Role-Based Access Control (RBAC).
- Differentiating Admin and Member permissions.

**Practical Task – PulseWorks AI:**
- Implement User Registration and Login.
- Configure HttpOnly JWT authentication.
- Implement Admin and Member role-based access control.

### Day 9 – AI Integration & API Security

- Introduction to Gemini API and OpenAI API.
- Integrating AI APIs into applications.
- Rate limiting using `express-rate-limit`.
- Understanding AI output sanitization.

**Practical Task – PulseWorks AI:**
- Implement the AI Task Auto-Summarizer feature.
- Configure rate-limited backend proxy routes.

### Day 10 – WebSockets & Real-Time Communication

- Understanding HTTP vs. WebSockets architecture.
- Introduction to authenticated WebSockets.
- Authenticating sockets using JWT.
- Audit logging with Winston.

**Practical Task – PulseWorks AI:**
- Build an authenticated Live Workspace Activity Feed.
- Implement a Notification Chat using Socket.IO.
- Configure Winston audit logs.

**Milestone:** Conduct a self-audit of the PulseWorks codebase against the SECE WAPT Checklist.

---

## Week 3 – Advanced Modules & Project Progression

### Day 11 – Unit Testing & API Security

- Introduction to unit testing.
- Understanding Jest and Supertest.
- Postman API security collections.
- Understanding npm audit.
- Running dependency vulnerability scans using Snyk.

**Practical Task – PulseWorks AI:**
- Write automated Jest tests for Authentication and CRUD routes.
- Run `npm audit`.
- Fix identified vulnerabilities.

### Day 12 – Docker & Containerization

- Introduction to Docker.
- Understanding containerization principles.
- Creating multi-stage Docker builds.
- Understanding non-root container execution.

**Practical Task – PulseWorks AI:**
- Create multi-stage, non-root Dockerfiles.
- Configure `docker-compose.yml` for the complete PulseWorks AI stack.

### Day 13 – Cloud Deployment & Environment Configuration

- Deploying Node.js APIs and databases to the cloud.
- Restricting CORS to Vercel URLs.
- Understanding environment variable configuration.
- HTTPS and secure deployment practices.

**Practical Task – PulseWorks AI:**
- Deploy the frontend on Vercel.
- Deploy the backend on Render.
- Configure MongoDB Atlas.
- Enforce HTTPS and CORS.

### Day 14 – GitHub Actions & CI/CD

- Introduction to GitHub Actions.
- Understanding CI/CD workflows.
- Automating tests on Git push.
- Understanding branch protection rules.

**Practical Task – PulseWorks AI:**
- Configure GitHub Actions CI/CD pipeline.
- Automatically execute Jest tests.
- Run Snyk vulnerability scans.
- Configure branch protection rules.

### Day 15 – Vector Databases & RAG

- Introduction to Vector Databases.
- Understanding Pinecone and MongoDB Vector Search.
- Learning about embeddings generation.
- Understanding Retrieval-Augmented Generation (RAG).
- Multi-tenant vector isolation.

**Practical Task – PulseWorks AI:**
- Build an **Ask Questions on Attachment Documents** feature.
- Integrate Pinecone Vector Database.
- Implement tenant filtering.

### Day 16 – Microservices & Capstone Preparation

- Introduction to Microservices Architecture.
- Understanding Redis caching.
- API Gateway architecture.
- Capstone project release preparation.
- System architecture blueprinting.

**Practical Task – PulseWorks AI:**
- Finalize the PulseWorks AI code-freeze baseline.
- Draft capstone extensions.
- Complete the WAPT Checklist pre-audit.

---

## Overall Learning Outcomes

Throughout the internship training, I gained practical experience in:

- Frontend development using React.js and Tailwind CSS.
- React Hooks, component architecture, and routing.
- Backend development using Node.js and Express.js.
- REST API development and integration.
- Database design and management using MongoDB and Mongoose.
- File uploads using Multer and Cloudinary.
- Secure authentication using bcrypt, JWT, and HttpOnly cookies.
- Role-Based Access Control (RBAC).
- AI integration using Gemini and OpenAI APIs.
- Real-time communication using Socket.IO and WebSockets.
- Automated testing using Jest and Supertest.
- API security and vulnerability scanning.
- Docker containerization.
- Cloud deployment using Vercel, Render, and MongoDB Atlas.
- CI/CD automation using GitHub Actions.
- Vector databases and Retrieval-Augmented Generation (RAG).
- Microservices, Redis caching, and API Gateway concepts.

---

## Conclusion

This internship training has provided hands-on experience in full-stack web development, backend engineering, application security, AI integration, and modern software deployment practices.

Through the development of **PulseWorks AI**, I am applying the concepts learned during each training session to build a practical, scalable, and feature-rich application.

I look forward to exploring more advanced technologies and strengthening my software development skills through real-world project implementations.

---

**Internship Training Progress:** Day 1 – Day 16

**Domain:** Full Stack Web Development | MERN Stack | AI Integration

**Project:** PulseWorks AI

**Author:** Madhan M