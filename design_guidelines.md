# Design Guidelines: AI Tutor with Avatar Interface

## Design Approach

**Selected Approach**: Hybrid - Drawing from educational platforms (Duolingo, Khan Academy) combined with modern productivity tools (Linear, Notion) while maintaining a distinctive glass-morphism aesthetic.

**Core Principle**: Create an immersive, distraction-free learning environment where the AI avatar is the focal point, with all UI elements supporting rather than competing for attention.

## Typography System

**Font Families**:
- Primary: Inter or DM Sans (Google Fonts) - clean, modern sans-serif for UI elements
- Secondary: Space Grotesk (Google Fonts) - for headings and branding

**Type Scale**:
- Hero/Branding: text-2xl to text-3xl, font-semibold
- Section Headers: text-lg, font-medium
- Body Text: text-base, font-normal
- Input Text: text-base, font-normal
- Captions/Timestamps: text-sm, font-normal
- Avatar Subtitles: text-lg, font-medium (for readability)

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 for consistency
- Micro spacing (gaps, padding): p-2, gap-2
- Component spacing: p-4, m-4
- Section spacing: p-6, py-8
- Large breathing room: p-8, gap-8

**Grid Structure**:
- Desktop: Two-column split (40% chat interface / 60% avatar canvas)
- Tablet: Stacked layout with avatar on top, chat below
- Mobile: Full-width stacked, avatar area reduced to 50vh

**Container Strategy**:
- Full-width application shell with max-w-screen-2xl center constraint
- Chat panel: Fixed width sidebar approach on desktop (max-w-md)
- Avatar canvas: Flexible, takes remaining space with aspect-ratio-video constraint

## Component Library

### Navigation Header
- Fixed top bar with minimal height (h-16)
- Logo/branding left-aligned with icon + "EduVerse AI Tutor" text
- Optional settings/profile icons right-aligned
- Subtle bottom border separator
- Uses backdrop-blur effect for glass-morphism when scrolling

### Chat Interface Panel (Left Side)

**Message Container**:
- Scrollable area with custom scrollbar styling
- Messages use card-style containers with rounded-lg borders
- User messages: Right-aligned, compact design
- AI messages: Left-aligned with subtle container background
- Timestamp chips below each message (text-xs)
- Avatar thumbnails for AI responses (w-8 h-8 rounded-full)

**Input Section**:
- Fixed to bottom of chat panel
- Glass-morphism input field (rounded-xl, backdrop-blur)
- Input field with generous padding (p-4)
- Send button integrated into input (absolute positioning, right-4)
- Microphone button toggle for voice input (left of send button)
- Focus state with subtle glow effect using shadow-lg

### Avatar Canvas (Right Side)

**3D Rendering Area**:
- Full-height canvas element (min-h-screen on desktop, h-[50vh] on mobile)
- Centered avatar positioning with subtle gradient backdrop
- Floating subtitle overlay at bottom-third (backdrop-blur card)
- Loading skeleton state with pulsing placeholder

**Subtitle Overlay**:
- Positioned absolute bottom-8, centered horizontally
- Max-width constraint (max-w-2xl)
- Glass-morphism card with rounded-2xl
- Padding p-4 to p-6 for text breathing room
- Auto-hide after speech completion (fade-out transition)

### Question Input Component

**Primary Input**:
- Large, prominent textarea with auto-resize
- Placeholder: "Ask me anything about [Math, Science, History]..."
- Rounded-xl corners with glass effect
- Minimum height h-20, grows with content
- Character counter if implementing limits

**Action Buttons**:
- Primary "Ask" button: Large touch target (min-w-24 h-12)
- Voice input toggle: Icon button with recording indicator
- Clear/reset button: Secondary ghost button style
- Button group with gap-2 spacing

### Status Indicators

**Avatar State Display**:
- Listening state: Pulsing ring animation around avatar
- Thinking state: Subtle loading animation overlay
- Speaking state: Audio waveform visualization bar
- Idle state: Soft breathing animation

**Connection Status**:
- Top-right corner pill indicator
- "Connected" / "Processing" / "Error" states
- Uses icon + text combination (gap-2)

## Animation Guidelines

**Use Sparingly - Only for Feedback**:
- Input focus: Subtle scale transform (scale-[1.02])
- Message appearance: Slide-in from appropriate side (translate-x)
- Avatar state transitions: Fade crossfades (opacity transitions)
- Button interactions: Standard hover lift (hover:-translate-y-0.5)
- Loading states: Gentle pulse animation
- **Critical**: No distracting continuous animations - avatar lip-sync is the primary motion

**Transition Timing**:
- Fast interactions: duration-150 (button hovers)
- Standard: duration-300 (panel shifts, fades)
- Slow reveals: duration-500 (message animations)

## Accessibility Implementation

**Keyboard Navigation**:
- Full tab order through chat history, input, buttons
- Escape key to clear input focus
- Enter to submit question (Shift+Enter for new line)

**Screen Reader Support**:
- Live region announcements for AI responses
- Button labels for icon-only controls
- Status updates for avatar states
- Alt text for avatar visual states

**Visual Accessibility**:
- Minimum touch targets 44x44px (following WCAG guidelines)
- Sufficient contrast between text and backgrounds
- Focus indicators visible on all interactive elements (ring-2 offset-2)

## Responsive Breakpoints

**Mobile (< 768px)**:
- Single column stack
- Avatar reduced to half viewport height
- Full-width chat interface below
- Sticky input at bottom
- Collapsible header on scroll

**Tablet (768px - 1024px)**:
- Side-by-side layout begins
- Adjusted proportions (50/50 split)
- Larger touch targets maintained

**Desktop (> 1024px)**:
- Full two-column layout (40/60 split)
- Maximum width constraints engaged
- Hover states fully enabled

## Images

No traditional images are needed for this application. The 3D avatar model (teacher.glb) serves as the primary visual element. The avatar itself is loaded as a GLTF/GLB 3D model file and rendered on a WebGL canvas.

**Avatar Model Presentation**:
- Displayed at approximately 60-70% of canvas height to leave room for subtle environmental context
- Positioned slightly above vertical center for natural eye-line engagement
- Neutral pose during idle state with subtle breathing animation

This is a web application interface, not a marketing page, so there is no hero section. The focus is entirely on the functional interface for chat and avatar interaction.