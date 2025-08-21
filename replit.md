# Nox Raven Digital Marketing Agency Website

## Overview

This is a full-stack website for Nox Raven, a digital marketing agency specializing in website development and local SEO services. The application features a modern, responsive frontend built with React and a Node.js backend with Express. It includes a public-facing marketing website with service packages, blog functionality, contact forms, and a secure admin dashboard for content management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, modern UI components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with Express framework
- **Language**: TypeScript for type safety across the full stack
- **API Design**: RESTful API with separate routes for public content and admin functions
- **Data Storage**: In-memory storage implementation with interface for future database integration
- **Authentication**: Simple localStorage-based authentication for admin access (development approach)

### Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL with schema definitions
- **Schema**: Well-defined tables for users, blog posts, and contact submissions
- **Migrations**: Drizzle Kit for database schema management
- **Current Implementation**: Memory storage with structured interfaces that mirror the database schema

### Authentication & Authorization
- **Admin Access**: Simple login system for content management
- **Session Management**: Client-side storage for development (ready for server-side sessions)
- **Route Protection**: Admin routes protected by authentication checks

### Content Management System
- **Blog Management**: Full CRUD operations for blog posts with rich content support
- **Status Management**: Draft/published workflow for content
- **SEO Features**: Meta descriptions, featured images, and tags for each post
- **Contact Form**: Submission handling and admin viewing capabilities

### UI/UX Architecture
- **Design System**: shadcn/ui components with custom Nox Raven branding
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: Semantic HTML structure and proper ARIA labels
- **Performance**: Optimized images, lazy loading, and efficient bundling

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight React router
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Runtime type validation and schema validation

### UI Component Libraries
- **@radix-ui/***: Comprehensive set of accessible UI primitives (accordion, dialog, dropdown, etc.)
- **lucide-react**: Icon library for consistent iconography
- **class-variance-authority**: Utility for creating component variants
- **clsx & tailwind-merge**: Class name utilities for conditional styling

### Database & Validation
- **drizzle-orm**: Type-safe SQL ORM
- **drizzle-zod**: Integration between Drizzle and Zod for schema validation
- **@neondatabase/serverless**: PostgreSQL driver for serverless environments

### Development Tools
- **vite**: Fast build tool and development server
- **@vitejs/plugin-react**: React support for Vite
- **tailwindcss**: Utility-first CSS framework
- **typescript**: Static type checking
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Replit integration for development

### Styling & Design
- **tailwindcss**: Utility-first CSS framework
- **postcss**: CSS processing
- **autoprefixer**: CSS vendor prefixing
- **Google Fonts (Inter)**: Typography system

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **cmdk**: Command palette/search functionality