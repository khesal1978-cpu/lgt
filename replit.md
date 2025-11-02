# EduVerse AI Tutor

## Overview

EduVerse AI Tutor is an interactive web-based learning platform where users can ask academic questions and receive real-time responses from an AI avatar teacher. The avatar provides visual (lip-synced) and verbal feedback, creating an immersive educational experience. The application combines modern AI technology with 3D avatar rendering to deliver personalized learning assistance in an engaging, distraction-free environment.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for lightweight client-side routing (instead of React Router)
- **Path Aliases**: Configured to use `@/` for client source files and `@shared/` for shared types

**UI Component System**
- **shadcn/ui** component library with Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Design System**: Glass-morphism aesthetic with educational platform influences (Duolingo, Khan Academy)
- **Typography**: Inter/DM Sans for UI, Space Grotesk for headings
- **Responsive Layout**: Desktop split-view (40% chat / 60% avatar), stacked on mobile/tablet

**State Management**
- **TanStack Query (React Query)** for server state management and API caching
- Local React state for UI interactions and conversation history
- No persistent storage - conversations are client-side only

**Key UI Components**
- `AvatarCanvas`: Integrates TalkingHead 3D avatar library for lip-synced avatar rendering
- `SimpleAvatar`: Fallback 2D canvas-based avatar with basic animations
- `ChatMessage`: Message display with role-based styling (user/assistant)
- `QuestionInput`: Text/voice input with keyboard shortcuts
- `SubtitleOverlay`: Real-time subtitle display during avatar speech
- `StatusIndicator`: Visual feedback for system states (idle/listening/thinking/speaking)

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript running on Node.js
- **ESM modules** (type: "module") for modern JavaScript
- Custom middleware for request logging and JSON parsing

**API Design**
- RESTful endpoint: `POST /api/ask` for question submission
- Request validation using **Zod** schemas
- Structured JSON responses with timestamps
- Error handling with appropriate HTTP status codes

**Development Features**
- Vite middleware integration for seamless dev experience
- Hot module replacement in development
- Replit-specific plugins for cartographer and dev banner

### AI Integration

**Google Gemini AI**
- **Model**: Gemini 2.5 Flash for text generation
- **System Prompt**: Configured as an enthusiastic, knowledgeable tutor with concise responses (2-3 sentences)
- **Text-to-Speech**: Planned integration with Gemini TTS for voice synthesis
- **Response Style**: Encouraging tone focused on explaining concepts clearly

**Avatar Rendering**
- **TalkingHead Library** (@met4citizen/talkinghead v1.6.0): Open-source 3D avatar with real-time lip-sync
- Client-side rendering using WebGL/Three.js
- Camera configuration: Upper body view with customizable distance and position
- Lighting setup: Ambient and directional lighting for natural appearance

**Conversation Flow**
1. User submits question (text or voice)
2. Backend validates and sends to Gemini API
3. AI generates educational response
4. Response text triggers TTS synthesis
5. Avatar lip-syncs to generated audio
6. Message history updates in UI

## External Dependencies

### Third-Party Services

**Google Gemini AI**
- **Purpose**: Natural language processing and response generation
- **Configuration**: Requires `GEMINI_API_KEY` environment variable
- **API Version**: @google/genai v1.28.0
- **Usage**: Text generation with custom system instructions for educational tutoring

### Database & Storage

**Neon Database (PostgreSQL)**
- **ORM**: Drizzle ORM v0.39.1 for type-safe database queries
- **Driver**: @neondatabase/serverless v0.10.4 for edge-compatible PostgreSQL
- **Schema Location**: `shared/schema.ts`
- **Migrations**: Managed via drizzle-kit with output to `./migrations`
- **Configuration**: Requires `DATABASE_URL` environment variable
- **Note**: Database schema defined but not actively used in current implementation (MVP uses client-side state only)

### UI Component Libraries

**Radix UI Primitives** (v1.x)
- Accessible, unstyled component primitives for:
  - Dialogs, Popovers, Dropdowns
  - Accordions, Tabs, Navigation
  - Form controls (Select, Checkbox, Radio, Switch)
  - Toast notifications, Tooltips, Context menus

**shadcn/ui Configuration**
- Style: "new-york" variant
- CSS Variables: Enabled for theme customization
- Base color: Neutral palette
- Tailwind integration with custom CSS in `client/src/index.css`

### Animation & Graphics

**TalkingHead 3D Avatar**
- Library: @met4citizen/talkinghead v1.6.0
- Rendering: Client-side WebGL/Three.js
- Features: Real-time lip-sync, facial expressions, customizable appearance

### Form & Validation

**React Hook Form Ecosystem**
- @hookform/resolvers v3.10.0 for schema validation
- Zod integration for type-safe form validation
- Used in question input validation

### Utility Libraries

**Class Management**
- clsx v2.1.1 and tailwind-merge for conditional className composition
- class-variance-authority v0.7.1 for component variant styling

**Date Handling**
- date-fns v3.6.0 for timestamp formatting and date utilities

**UI Enhancements**
- cmdk v1.1.1 for command palette functionality
- Various Lucide React icons for UI elements

### Development Tools

**TypeScript Configuration**
- Strict mode enabled
- ESNext module resolution with bundler strategy
- Path aliases for clean imports
- Incremental compilation for faster builds

**Build Tools**
- esbuild for server-side bundling
- PostCSS with Tailwind and Autoprefixer
- Source maps for debugging (@jridgewell/trace-mapping)