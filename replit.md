# NavyStudy Pro

## Overview

NavyStudy Pro is a gamified learning platform designed for students preparing for the BTS Maintenance Nautique (Nautical Maintenance) degree. The application combines study modules, physical training tracking, and achievement systems with a military-inspired interface to create an engaging educational experience.

The platform provides comprehensive tracking of academic progress through various engineering subjects (mechatronics, electronics, naval systems), physical fitness training aligned with military standards, and a progression system featuring XP, levels, and achievements to motivate continued learning.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built with React 18 using a modern functional component architecture with hooks. The application uses TypeScript for type safety and follows a component-based design pattern with clear separation of concerns:

- **State Management**: React Context API for user and theme state, with TanStack Query for server state management and caching
- **Routing**: Wouter library for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library providing a consistent design system
- **Component Structure**: Organized into pages, layout components, dashboard sections, and reusable UI components

The frontend implements a responsive design with mobile-first considerations and includes custom themes (civil, military, nautical) that can be switched dynamically.

### Backend Architecture
The server follows an Express.js REST API architecture with TypeScript:

- **Framework**: Express.js with middleware for JSON parsing, URL encoding, and request logging
- **Storage Layer**: Abstracted storage interface (IStorage) with in-memory implementation for development
- **API Design**: RESTful endpoints organized by resource (users, study modules, physical activities, achievements, schedule, user stats)
- **Development Setup**: Vite integration for hot module replacement and development server proxy

The backend uses a clean architecture pattern with separated concerns for routing, storage, and business logic.

### Data Storage Solutions
The application uses Drizzle ORM with PostgreSQL as the primary database solution:

- **Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Schema Design**: Normalized relational database with tables for users, study modules, physical activities, achievements, schedule events, and user statistics
- **Development Mode**: In-memory storage implementation for local development and testing

The database schema supports the gamification features with XP tracking, level progression, and achievement systems.

### Authentication and Authorization
The current implementation includes basic user context management but authentication is simplified for development. The system uses:

- **User Context**: React Context for managing user state across the application
- **Session Management**: Basic user identification with hardcoded demo user for development
- **Future Extension**: Architecture prepared for JWT-based authentication or session-based auth

### Build and Development Tools
The project uses modern JavaScript tooling:

- **Build Tool**: Vite for fast development and optimized production builds
- **Package Management**: npm with lockfile for consistent dependencies
- **TypeScript**: Strict type checking with path mapping for clean imports
- **Development**: Hot reload, error overlay, and Replit-specific development tools integration

## External Dependencies

### UI and Styling Libraries
- **Radix UI**: Comprehensive component primitives for accessibility and functionality
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind

### State Management and Data Fetching
- **TanStack Query**: Server state management, caching, and synchronization
- **React Hook Form**: Form handling with validation support
- **Zod**: Schema validation library for type-safe data validation

### Database and Backend Services
- **Neon Database**: Serverless PostgreSQL hosting service
- **Drizzle ORM**: TypeScript ORM for database operations
- **Express.js**: Web framework for the REST API server

### Development and Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking and enhanced developer experience
- **PostCSS**: CSS processing with Tailwind CSS integration
- **ESBuild**: Fast JavaScript bundler for production builds

### Utility Libraries
- **date-fns**: Date manipulation and formatting utilities
- **clsx/tailwind-merge**: Utility for conditional CSS class merging
- **wouter**: Lightweight routing library for React
- **nanoid**: URL-safe unique ID generator