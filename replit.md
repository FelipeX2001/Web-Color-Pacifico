# Color Pacifico - Premium Clothing E-commerce Platform

## Overview

Color Pacifico is a premium clothing e-commerce platform built with a modern full-stack architecture. The application features a React-based frontend with a Node.js/Express backend, designed to showcase and sell coastal-inspired clothing with a focus on Colombian Pacific culture. The platform includes product browsing, shopping cart functionality, background music integration, and a clean, responsive design using Tailwind CSS and shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state, Context API for cart management
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **Animations**: Framer Motion for smooth animations and transitions
- **Form Handling**: React Hook Form with Zod validation
- **UI Components**: Radix UI primitives with custom styling

### Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for REST API endpoints
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Development Server**: Vite middleware integration for hot reloading
- **File Structure**: Monorepo structure with shared types between frontend and backend

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Local Storage**: Browser localStorage for cart persistence
- **Static Assets**: File-based storage for product images and audio files

### Authentication and Authorization
- **Current State**: No authentication system implemented
- **Session Management**: Basic session handling structure exists but not fully implemented
- **Cart Management**: Anonymous cart functionality with localStorage persistence

### External Service Integrations
- **Payment Gateway**: ePayco integration for Colombian payment methods (credit cards, PSE, cash payments)
- **Database Hosting**: Neon Database for PostgreSQL hosting
- **Font Services**: Google Fonts (Montserrat, Patrick Hand) and CDN Fonts (Futura PT)
- **Icon Library**: Lucide React for consistent iconography
- **Audio Integration**: HTML5 Audio API for background music functionality
- **WhatsApp Integration**: Direct messaging widget for customer support

### Key Architectural Decisions

**Component Architecture**: The application uses a component-based architecture with reusable UI components built on top of Radix UI primitives. This provides accessibility and consistent behavior while allowing for custom styling.

**Type Safety**: Full TypeScript implementation with shared types between frontend and backend through the `shared` directory, ensuring type safety across the entire stack.

**Image Management**: Product images are managed through a centralized assets system with support for multiple image variations per product (frontal, back, additional views).

**Cart System**: Client-side cart management with localStorage persistence, designed to work without user authentication while maintaining cart state across sessions.

**Responsive Design**: Mobile-first responsive design using Tailwind CSS breakpoints and the useIsMobile hook for conditional rendering.

**Audio Experience**: Integrated background music system with user controls for mute/unmute functionality, enhancing the brand experience.

**Database Design**: Normalized database schema with separate tables for products, categories, colors, and relationships, supporting complex product variations and categorization.