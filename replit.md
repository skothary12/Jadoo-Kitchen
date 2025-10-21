# Chef Jadoo's Silly Kitchen

## Overview

Chef Jadoo's Silly Kitchen is an educational game for children that teaches Hindi/Urdu phrases through interactive cooking gameplay. Players help Chef Jadoo, a friendly blue monster character, cook Pav Bhaji by speaking ingredient names in Hindi/Urdu. The game uses browser speech recognition to validate player input and provides engaging visual and audio feedback through playful animations.

The application is built as a full-stack web game with a React frontend featuring custom character animations, speech bubbles, and ingredient interactions. The game emphasizes visual clarity, immediate feedback, and an encouraging atmosphere suitable for young learners.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**UI Component Library**: Shadcn UI (Radix UI primitives) with custom game-specific components built on top. The design system uses the "new-york" style variant with a playful, character-driven interface optimized for children.

**Styling Approach**: Tailwind CSS with extensive custom CSS variables for theming. The color palette is vibrant and child-friendly, featuring:
- Purple backgrounds (270° 60% 50%)
- Teal blue for Chef Jadoo (190° 60% 50%)
- Counter yellow (45° 95% 70%)
- Accent colors including warm orange, success green, and bubblegum pink

**Typography**: Google Fonts integration with Fredoka as the primary playful font (weights 300-700) and Poppins as a secondary font for clarity in instructions.

**State Management**: React hooks for local component state, with TanStack Query (React Query) configured for server state management (though currently minimal backend interaction).

**Routing**: Wouter for lightweight client-side routing.

**Game Components**: Custom-built interactive components including:
- ChefJadoo character with multiple emotional states (happy, confused, celebrating)
- CookingPot with success sparkles and shake animations
- IngredientCard for displaying recipe items
- MicrophoneButton for speech input triggering
- SpeechBubble for character dialogue
- SillyItem for wrong-answer animations
- RecipeCard for tracking cooking progress

**Animations**: CSS-based animations using Tailwind's animation utilities, with custom keyframes for floating ingredients, bouncing characters, bubbling pots, and silly item entrance/exit effects.

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js.

**Development Setup**: Custom Vite middleware integration for HMR (Hot Module Replacement) in development mode. Production builds serve static assets from the compiled frontend.

**Session Management**: Placeholder for connect-pg-simple session store (currently minimal authentication/session logic implemented).

**API Structure**: RESTful endpoints prefixed with `/api`, though the current implementation is minimal as the game logic runs primarily client-side with browser speech recognition.

**Storage Interface**: Abstract storage interface (`IStorage`) with in-memory implementation (`MemStorage`) for user data. Designed to be swappable with database-backed implementations.

### Data Storage Solutions

**Database ORM**: Drizzle ORM configured for PostgreSQL with schema definition in TypeScript.

**Database Provider**: Neon serverless PostgreSQL (`@neondatabase/serverless` driver).

**Schema Design**: Minimal user schema with UUID primary keys, username, and password fields. Located in `shared/schema.ts` for type sharing between frontend and backend.

**Migration Strategy**: Drizzle Kit for schema migrations with configuration in `drizzle.config.ts`. Migrations output to `./migrations` directory.

**Current State**: Database integration is scaffolded but not actively used in the game flow, suggesting future features like progress tracking, user accounts, or leaderboards.

### Speech Recognition Integration

**Browser API**: Uses native Web Speech API for voice input recognition. The microphone button triggers speech recognition sessions to validate Hindi/Urdu phrases.

**Recognition Flow**: 
1. Player presses microphone button
2. Browser speech recognition activates
3. Player speaks ingredient phrase in Hindi/Urdu
4. Game validates speech against expected phrase
5. Success triggers ingredient animation into pot; failure triggers silly item animation

**Fallback**: No explicit fallback for browsers without speech recognition support, suggesting modern browser requirement.

## External Dependencies

### UI Component Dependencies
- **Radix UI**: Comprehensive set of accessible UI primitives (@radix-ui/react-*)
- **Shadcn UI**: Pre-built component patterns on top of Radix UI
- **Lucide React**: Icon library for UI elements
- **class-variance-authority**: Type-safe component variant management
- **cmdk**: Command menu component (likely for future features)
- **embla-carousel-react**: Carousel/slider functionality
- **vaul**: Drawer component library

### Form & Validation
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Schema validation library
- **drizzle-zod**: Drizzle ORM schema to Zod validation

### Data Fetching
- **@tanstack/react-query**: Server state management and caching

### Database & Backend
- **drizzle-orm**: TypeScript ORM for database operations
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver
- **connect-pg-simple**: PostgreSQL session store for Express

### Utilities
- **date-fns**: Date manipulation and formatting
- **clsx** & **tailwind-merge**: Conditional CSS class merging
- **nanoid**: Unique ID generation

### Development Tools
- **Vite**: Build tool and dev server
- **@vitejs/plugin-react**: React plugin for Vite
- **@replit/vite-plugin-***: Replit-specific development plugins (runtime error overlay, cartographer, dev banner)
- **TypeScript**: Type safety across the stack
- **esbuild**: JavaScript bundler for production builds

### Fonts
- **Google Fonts**: Fredoka and Poppins font families loaded via CDN

### Browser APIs
- **Web Speech API**: For voice recognition functionality (not an npm dependency but a critical external dependency)