# NavyStudy Pro

## Overview

NavyStudy Pro is a comprehensive gamified productivity application for BTS Naval Maintenance students with military partnership. The app combines study tools, physical training tracking, and schedule management in a fully customizable platform accessible on both mobile and PC.

The platform provides complete tracking of academic progress through BTS subjects (Mécatronique, Électronique, Maintenance Nautique), physical fitness training with military standards, adaptive calendar system for variable work/study schedules, and a progression system featuring XP, levels, and achievements to motivate continued learning.

**Current Status**: Application completed and fully functional with demo data. User confirmed satisfaction with all features and functionality.

## User Preferences

- **Communication style**: Simple, everyday language (French)
- **Target user**: French BTS student starting August 27th, works part-time with variable schedules
- **Platform requirements**: Must be accessible on both mobile and PC for nomadic use  
- **Schedule flexibility**: Work hours only known 1 week in advance - requires adaptive planning
- **Themes**: Three options available (Civil, Military, Nautical) for full personalization
- **Confirmed satisfaction**: User confirmed "tout est parfait" with current implementation

## System Architecture

### Frontend Architecture
The client-side application is built with React 18 using a modern functional component architecture with hooks. The application uses TypeScript for type safety and follows a component-based design pattern with clear separation of concerns:

- **State Management**: React Context API for user and theme state, with TanStack Query for server state management and caching
- **Routing**: Wouter library for lightweight client-side routing with 6 main pages (Dashboard, Study, Training, Calendar, Achievements, Settings)
- **Styling**: Tailwind CSS with shadcn/ui component library providing a consistent design system
- **Component Structure**: Organized into pages, layout components, dashboard sections, and reusable UI components
- **Pages**: Complete implementation of Dashboard, Calendar (adaptive scheduling), Settings (full customization)

The frontend implements a fully responsive design optimized for both mobile and PC usage, with three custom themes (civil, military, nautical) that can be switched dynamically through settings.

### Backend Architecture
The server follows an Express.js REST API architecture with TypeScript:

- **Framework**: Express.js with middleware for JSON parsing, URL encoding, and request logging
- **Storage Layer**: Abstracted storage interface (IStorage) with in-memory implementation for development
- **API Design**: RESTful endpoints organized by resource (users, study modules, physical activities, achievements, schedule, user stats)
- **Development Setup**: Vite integration for hot module replacement and development server proxy

The backend uses a clean architecture pattern with separated concerns for routing, storage, and business logic.

### Data Storage Solutions
The application uses a comprehensive storage solution with full CRUD operations:

- **Development Storage**: In-memory storage implementation with realistic demo data
- **Schema Design**: Complete normalized database schema with tables for users, study modules, physical activities, achievements, schedule events, and user statistics
- **Data Model**: Type-safe operations using Drizzle ORM schemas and Zod validation
- **Demo Data**: Realistic French BTS student data showing progress in Mécatronique, Électronique, and Naval Maintenance

The storage layer supports all gamification features with XP tracking, level progression, achievement systems, and adaptive calendar scheduling.

### Features Implementation Status
The application includes complete implementation of all core features:

**✓ Completed Features:**
- **Dashboard**: Complete with user progress, XP display, study modules, physical training, achievements
- **Gamification**: XP system, levels, achievements, progress tracking
- **Study Modules**: BTS subjects (Mécatronique, Électronique, Naval) with progress tracking
- **Physical Training**: Military fitness standards with progress monitoring
- **Adaptive Calendar**: Week/day view with event creation for variable work schedules
- **Settings**: Full customization (themes, goals, preferences, profile management)
- **Responsive Design**: Optimized for both mobile and PC platforms

**→ Future Features (Approved but not yet implemented):**
- Offline mode for mobile usage
- AI planning optimization based on work schedule changes
- External calendar integration (Google Calendar, Outlook)
- Location-based notifications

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

## Recent Changes (Latest Update: August 11, 2025)

**Major Implementation Completed:**
- ✅ Full application architecture with all core features implemented
- ✅ Complete dashboard with gamification system (XP, levels, achievements)
- ✅ Study modules for BTS subjects with progress tracking
- ✅ Physical training tracker with military fitness standards
- ✅ Adaptive calendar system for variable work/study schedules
- ✅ Comprehensive settings page with theme customization
- ✅ Mobile and PC responsive design optimization
- ✅ All TypeScript errors resolved and application running smoothly

**User Feedback:** User confirmed "tout est parfait" - application meets all requirements and expectations.

**Technical Status:** Application fully functional with realistic demo data, ready for user customization and daily use.