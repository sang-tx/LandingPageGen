# Overview

This is a full-stack gaming website application called "Nexus Warriors" built with React, TypeScript, Express.js, and PostgreSQL. The application showcases a modern gaming website with a landing page featuring game information, screenshots, features, and call-to-action sections. It uses a monorepo structure with separate client and server directories, shared schema definitions, and modern development tooling including Vite, Tailwind CSS, and shadcn/ui components.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool and development server. The application uses a component-based architecture with functional components and hooks.

**Routing**: Wouter for client-side routing, providing a lightweight alternative to React Router.

**UI Components**: Built on shadcn/ui component library with Radix UI primitives, providing accessible and customizable components styled with Tailwind CSS.

**Styling**: Tailwind CSS with a gaming-themed color scheme featuring dark backgrounds, neon accents, and custom CSS variables. The design uses a "New York" style from shadcn/ui with gaming-specific fonts like Orbitron.

**State Management**: React Query (@tanstack/react-query) for server state management and data fetching, with built-in caching and error handling.

**Form Handling**: React Hook Form with Zod validation using @hookform/resolvers for type-safe form management.

## Backend Architecture

**Framework**: Express.js with TypeScript running on Node.js, configured for both development and production environments.

**API Design**: RESTful API structure with all routes prefixed under `/api`. The server includes logging middleware for API requests and error handling.

**Development Setup**: Custom Vite integration for development mode with hot module replacement and error overlay support.

**Storage Layer**: Abstract storage interface (IStorage) with a memory-based implementation (MemStorage) for development. The interface supports basic CRUD operations for user management.

## Data Storage Solutions

**Database**: PostgreSQL configured through Drizzle ORM with type-safe database queries and migrations.

**ORM**: Drizzle ORM provides compile-time type safety and generates TypeScript types from the database schema.

**Schema Management**: Centralized schema definitions in the shared directory using Drizzle with Zod validation schemas for runtime type checking.

**Connection**: Neon Database serverless PostgreSQL connection configured through environment variables.

## Authentication and Authorization

The application has a basic user schema with username/password fields, but authentication middleware and session management are not yet implemented. The storage interface includes user creation and retrieval methods, preparing for future authentication implementation.

## Project Structure

**Monorepo Layout**: Three main directories - client (React frontend), server (Express backend), and shared (common types and schemas).

**Build Process**: Vite handles client-side bundling while esbuild compiles the server code. The build output places the client in `dist/public` and server in `dist/index.js`.

**Development Workflow**: Concurrent development server setup with Vite handling the frontend and tsx running the backend with auto-reload.

# External Dependencies

**UI Framework**: Radix UI primitives for accessible component foundations with extensive component coverage including dialogs, dropdowns, navigation menus, and form controls.

**Database**: Neon Database as the PostgreSQL provider with serverless architecture and built-in connection pooling.

**Development Tools**: Replit-specific plugins for development environment integration including error modals and cartographer for better debugging.

**Styling**: Google Fonts integration (Inter, Orbitron) for typography and Unsplash for placeholder gaming images throughout the site.

**Build Tools**: PostCSS with Autoprefixer for CSS processing and TypeScript for compile-time type checking across the entire codebase.