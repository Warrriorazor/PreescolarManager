# Overview

This is a comprehensive preschool management system built with React, TypeScript, Express.js, and PostgreSQL. The application provides a complete educational administration platform designed specifically for preschool environments, handling student enrollment, teacher management, academic evaluations, representative communications, and academic reporting. The system features role-based access control and is optimized for educational workflows with multilingual support (Spanish interface).

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Authentication**: Session-based authentication integrated with Replit's OpenID Connect

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Database ORM**: Drizzle ORM with PostgreSQL as the primary database
- **Authentication**: Passport.js with OpenID Connect strategy for Replit integration
- **Session Management**: Express-session with PostgreSQL session store
- **API Design**: RESTful API endpoints with type-safe request/response handling

## Database Design
- **Primary Database**: PostgreSQL with Neon serverless connection pooling
- **Schema Management**: Drizzle migrations with declarative schema definitions
- **Key Entities**: 
  - Users with role-based permissions (administrator, teacher, secretary, representative, auditor)
  - Students with academic level tracking (maternal_a through preschool_iii)
  - Teachers with assignment management
  - Academic evaluations with development area tracking
  - Communication system for messages between stakeholders

## Authentication & Authorization
- **Provider**: Replit OpenID Connect integration
- **Session Storage**: PostgreSQL-backed sessions with configurable TTL
- **Role-Based Access**: Multi-level user roles with different permission sets
- **Security**: HTTP-only cookies with secure session management

## Code Organization
- **Monorepo Structure**: Shared schema definitions between client and server
- **Type Safety**: End-to-end TypeScript with Zod validation schemas
- **Component Architecture**: Modular React components with clear separation of concerns
- **API Layer**: Centralized API client with error handling and retry logic

# External Dependencies

## Core Technologies
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack Query
- **TypeScript**: Full type safety across frontend and backend
- **Build Tools**: Vite for frontend bundling, esbuild for backend compilation
- **Database**: PostgreSQL with Neon serverless driver, Drizzle ORM for type-safe queries

## UI/UX Components
- **Component Library**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS with custom design system variables
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date manipulation and formatting

## Backend Services
- **Web Framework**: Express.js with middleware for logging and error handling
- **Authentication**: Passport.js with OpenID Connect strategy
- **Session Management**: connect-pg-simple for PostgreSQL session storage
- **Development Tools**: tsx for TypeScript execution, nodemon-like functionality

## Development Environment
- **Replit Integration**: Custom Replit plugins for development experience
- **Code Quality**: TypeScript strict mode, ESLint configuration
- **Hot Reload**: Vite HMR for frontend, tsx for backend development
- **Error Handling**: Custom error overlays and comprehensive error boundaries