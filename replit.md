# CloudScale - Kubernetes & Container Solutions Marketing Website

## Overview

CloudScale is a marketing website for a Kubernetes and container orchestration solutions provider targeting small to mid-size businesses (SMBs). The application is a full-stack TypeScript solution featuring a React frontend with shadcn/ui components and an Express backend. The site showcases enterprise-grade container management services through a modern, developer-focused design inspired by platforms like Vercel and Stripe.

The primary purpose is to present technical services (Kubernetes management, container orchestration, cloud migration, and DevOps consulting) in an accessible way, with features including a hero section, services showcase, benefits overview, testimonials, and a contact form for lead generation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server with HMR support
- Wouter for lightweight client-side routing (single-page application)

**UI Component Strategy:**
- shadcn/ui component library (New York style) for consistent, accessible UI primitives
- Radix UI primitives for headless, accessible component foundations
- Tailwind CSS for utility-first styling with custom design tokens
- Component structure follows atomic design with reusable UI components in `client/src/components/ui/`

**State Management & Data Fetching:**
- TanStack Query (React Query) for server state management and API interactions
- React Hook Form with Zod validation for form handling
- Custom query client configuration with specific error handling for 401 responses

**Design System:**
- Custom Tailwind configuration with HSL-based color system supporting light/dark modes
- Design tokens defined in CSS variables for theming consistency
- Typography system using DM Sans (primary), Fira Code (monospace) for technical content
- Spacing primitives based on Tailwind's standard scale (4, 6, 8, 12, 16, 20, 32)

### Backend Architecture

**Server Framework:**
- Express.js for HTTP server and API routing
- TypeScript for type safety across the stack
- Custom middleware for request logging and JSON body parsing with raw body preservation

**API Design:**
- RESTful endpoints under `/api` prefix
- Contact form submission endpoint (`POST /api/contact`) with Zod schema validation
- Admin-ready endpoint for retrieving submissions (`GET /api/contact`)
- Centralized error handling with consistent JSON error responses

**Development Server:**
- Vite middleware integration for HMR during development
- SSR-ready setup for serving the React application
- Environment-based configuration (development vs. production)

### Data Storage Solutions

**Current Implementation:**
- In-memory storage (`MemStorage` class) for contact form submissions
- Interface-based storage abstraction (`IStorage`) for easy database integration

**Database Schema (Prepared for PostgreSQL):**
- Drizzle ORM configured for PostgreSQL with Neon serverless driver
- Schema defined in `shared/schema.ts` using Drizzle's type-safe schema builder
- Contact submissions table with fields: id (UUID), name, email, company (optional), message, createdAt
- Zod schemas derived from Drizzle schemas for runtime validation

**Migration Strategy:**
- The application is architected to easily transition from in-memory storage to PostgreSQL
- Drizzle Kit configured for schema migrations (output to `./migrations`)
- Database connection via `DATABASE_URL` environment variable

### External Dependencies

**UI & Styling:**
- @radix-ui/* packages (20+ primitive components) for accessible UI foundations
- Tailwind CSS v3 with PostCSS for style processing
- class-variance-authority for variant-based component styling
- tailwind-merge and clsx for conditional class name composition

**Forms & Validation:**
- react-hook-form for performant form state management
- zod for schema validation and TypeScript type inference
- @hookform/resolvers for integrating Zod with React Hook Form
- drizzle-zod for deriving Zod schemas from database schemas

**Database & ORM:**
- drizzle-orm for type-safe database queries
- @neondatabase/serverless for PostgreSQL connection (serverless-ready)
- drizzle-kit for schema migrations and database operations

**Data Fetching:**
- @tanstack/react-query for async state management and caching

**Development Tools:**
- @replit/vite-plugin-* for Replit-specific development enhancements
- tsx for running TypeScript in Node.js during development
- esbuild for production server bundling

**Icons:**
- lucide-react for consistent icon system
- react-icons/si for brand logos (Docker, Kubernetes, AWS, etc.)

**Utilities:**
- date-fns for date manipulation
- nanoid for unique ID generation
- embla-carousel-react for carousel functionality
- cmdk for command menu interfaces

### Content Strategy

**Page Sections (in order):**
1. **Header** - Sticky navigation with mega menu, theme toggle, and CTAs
2. **Hero** - Full-screen section with headline, subheadline, dual CTAs, and trust indicators
3. **Services** - 4-column grid showcasing core offerings
4. **Benefits** - Alternating layout highlighting cost savings, scalability, security, and speed
5. **Testimonials** - Social proof with customer quotes and "trusted by" logos
6. **Contact** - Lead capture form with validation
7. **Footer** - Multi-column layout with links, contact info, and social media

**Mega Menu Architecture:**
- Full-width dropdown overlay with backdrop blur effect
- Four-column grid: Solutions, Services, Resources, Company
- Each category contains 4-6 links with icon, title, and brief description
- Hover-based activation with smooth animations