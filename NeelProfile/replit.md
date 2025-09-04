# Portfolio Website

## Overview

This is a personal portfolio website for Neel Ganediwal, a computer science graduate from Georgia Tech. The application is built as a full-stack web application with a React frontend and Express.js backend, showcasing professional experience, education, skills, and providing a contact form for visitors to reach out.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: shadcn/ui component library built on Radix UI primitives for accessibility and customization
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and API caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for type safety across the full stack
- **API Design**: RESTful API endpoints with JSON request/response format
- **Middleware**: Custom logging middleware for API request tracking and error handling
- **Development**: Hot reload support with Vite integration for seamless development experience

### Data Storage Solutions
- **Primary Storage**: In-memory storage using Map data structures for development/demo purposes
- **Database Schema**: Drizzle ORM with PostgreSQL schema definitions for future database integration
- **Data Models**: Separate schemas for users and contact messages with proper validation
- **Validation**: Zod schemas for runtime type checking and data validation

### Authentication and Authorization
- **Current State**: Basic user schema defined but no authentication implementation
- **Session Management**: PostgreSQL session store configured for future use
- **Security**: CORS and security headers configured for production deployment

### External Dependencies
- **Database**: Configured for Neon Database (PostgreSQL) with connection pooling
- **Email Service**: Contact form submissions stored locally (no external email service configured)
- **Fonts**: Google Fonts integration for typography (Inter, DM Sans, Architects Daughter)
- **Icons**: Font Awesome for social media and UI icons
- **Development**: Replit-specific plugins for development environment integration

The application follows a component-based architecture with clear separation of concerns between presentation, business logic, and data layers. The portfolio showcases sections for hero introduction, about information, professional experience, technical skills, education background, and a functional contact form for visitor inquiries.