# Pensiya Farm - Agricultural Service Management System

## Overview

Pensiya Farm is a comprehensive agricultural service management system designed for tractor service providers in rural India. The platform features dual interfaces - an admin panel for tractor owners to manage services and farmers, and a farmer panel for clients to view services and invoices. Built with modern web technologies, the system emphasizes Hindi language support and mobile-first design to serve rural users effectively.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Framework**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system optimized for agricultural context
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Design System**: Custom agricultural theme with Hindi language support using Noto Sans Devanagari font

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Structure**: RESTful API design with `/api` prefix
- **Session Management**: Connect-pg-simple for PostgreSQL-based session storage
- **File Handling**: Multer integration for photo uploads
- **Development**: Hot module reloading with Vite integration

### Database Architecture
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Shared schema definitions between client and server
- **Validation**: Zod for runtime type validation and schema creation
- **Migrations**: Drizzle Kit for database schema management

### Design Philosophy
- **Mobile-First**: Responsive design prioritizing mobile and tablet users
- **Dual Interface**: Separate admin and farmer portals with role-based access
- **Agricultural Theme**: Green color palette with agricultural iconography
- **Hindi Localization**: Primary text in Hindi with English fallback for technical terms
- **Photo-Centric**: Image upload and display for service documentation

### Component Structure
- **Atomic Design**: Reusable UI components following shadcn/ui patterns
- **Feature-Based**: Components organized by functionality (admin, farmer, shared)
- **Form Handling**: React Hook Form with Zod validation
- **Data Display**: Cards, tables, and lists optimized for agricultural data

### Authentication & Authorization
- **Session-Based**: Traditional session management for better mobile compatibility
- **Role-Based Access**: Admin and farmer user types with different permissions
- **Secure Forms**: CSRF protection and input validation

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Query for state management
- **Build Tools**: Vite for development and production builds, TypeScript compiler
- **Routing**: Wouter for lightweight routing without React Router complexity

### UI & Design Dependencies
- **Component Library**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS with PostCSS for processing
- **Icons**: Lucide React for consistent iconography
- **Fonts**: Google Fonts (Noto Sans Devanagari, Inter) for Hindi and English text
- **Utility Libraries**: Class Variance Authority, clsx, tailwind-merge for styling utilities

### Database & Backend Dependencies
- **Database**: Neon Database (PostgreSQL) for managed database hosting
- **ORM**: Drizzle ORM with PostgreSQL adapter for type-safe queries
- **Validation**: Zod for schema validation and type inference
- **Session Storage**: Connect-pg-simple for PostgreSQL session management

### Development Dependencies
- **Development Tools**: TSX for TypeScript execution, ESBuild for production builds
- **Replit Integration**: Cartographer plugin for Replit development environment
- **Error Handling**: Runtime error overlay for development debugging

### Form & Data Handling
- **Form Management**: React Hook Form with Hookform Resolvers
- **File Uploads**: File handling capabilities for farmer photo documentation
- **Date Handling**: Date-fns for date manipulation and formatting
- **UI Interactions**: Embla Carousel for image galleries, CMDK for command interfaces

### Styling & Animation
- **CSS Framework**: Tailwind CSS with custom agricultural color scheme
- **Animation**: CSS transitions and transforms for interactive elements
- **Component Variants**: CVA for consistent component styling patterns
- **Responsive Design**: Tailwind breakpoints optimized for mobile-first approach