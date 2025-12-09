# Gen-Z Dark Rave Portfolio - Design Guidelines

## Design Approach
**Reference-Based + Custom Theme**: Drawing inspiration from cyberpunk aesthetics, rave culture visuals, and modern portfolio sites like Bruno Simon's interactive portfolio, combined with the energy of Spotify's bold interfaces and the technical sophistication of Apple's developer pages.

## Core Theme: Dark Rave Aesthetic

**Color Palette:**
- Base: Deep blacks (#0a0a0a, #121212) with subtle dark purple undertones (#1a0a1f)
- Primary Neons: Electric cyan (#00ffff, #0ff0fc), hot magenta (#ff00ff, #f533ff), vibrant purple (#a855f7, #8b5cf6)
- Accent Neons: Lime green (#00ff41), neon pink (#ff006e), electric blue (#00d9ff)
- Glow Effects: Use CSS filter blur and box-shadow for authentic neon glow around text and elements

**Visual Treatment:**
- Backgrounds: Animated gradient meshes, particle effects, subtle scan lines, and grid overlays
- Glitch Effects: Text glitches on hover, RGB split effects on headings
- Blur/Glassmorphism: Frosted glass panels (backdrop-filter: blur(12px)) with subtle neon borders
- Gradients: Multi-color neon gradients (cyan→magenta→purple) for accents and hover states

## Typography

**Font Stack:**
- Headlines: "Space Grotesk" or "Orbitron" (700-900 weight) - futuristic, geometric, bold
- Body: "Inter" or "DM Sans" (400-600 weight) - clean, readable
- Accent/Code: "JetBrains Mono" for tech tags and code snippets

**Hierarchy:**
- Hero Title: 4xl-6xl (64-96px desktop), heavy weight, neon gradient fill or glow effect
- Section Headers: 3xl-4xl (48-64px), uppercase tracking-wide, glitch effect on view
- Subsections: xl-2xl (24-32px), medium weight
- Body: base-lg (16-20px), slightly increased line-height for readability on dark

## Layout System

**Spacing Units:** Tailwind 4, 6, 8, 12, 16, 24 as primary rhythm
- Sections: py-24 to py-32 for major sections
- Cards/Components: p-6 to p-8 internally
- Grid gaps: gap-6 to gap-8

**Structure:**
- Full-bleed 3D hero scene (100vh) with floating UI elements
- Content sections: max-w-7xl centered, generous spacing between
- Asymmetric grid layouts for projects (masonry-style or staggered)
- Floating navigation with glassmorphic background

## Component Library

**Navigation:**
- Fixed glassmorphic header with blur, thin neon bottom border
- Logo/name with neon glow, nav links with underline slide animations
- Mobile: Full-screen overlay menu with staggered fade-in animation

**3D Hero Scene:**
- Interactive floating geometric shapes (toruses, spheres, polyhedra) responding to mouse movement
- Particle system background with slow drift
- Floating name/title with strong glow and pulsing animation
- "Scroll to explore" indicator with animated arrow

**Project Cards:**
- Dark cards with neon gradient borders (2px)
- Hover: Lift effect (translateY(-8px)), enhanced glow, scale image slightly
- Layout: Image preview (if available), title, tech tags as neon pills, brief description, "View Details" link with arrow
- Tech tags: Small rounded pills with semi-transparent neon backgrounds

**Skills Section:**
- Grid of skill cards with category groupings
- Each skill: icon (if available), name, proficiency bar with neon gradient fill and animated reveal
- Hover: Card tilts slightly, glow intensifies

**Timeline (Education/Experience):**
- Vertical line with neon gradient, connecting nodes for each entry
- Cards alternate left/right on desktop, stacked on mobile
- Entry animation: Fade and slide from side when in viewport
- Date badges with strong neon accent

**Contact Form:**
- Glassmorphic container with neon border
- Input fields: Dark with thin neon underline, glow on focus
- Submit button: Bold neon gradient fill, hover adds scale and glow pulse
- Validation: Error messages in hot pink/red neon

**Footer:**
- Minimal glassmorphic bar with social links (icons with neon hover glow)
- Copyright and quick links, subtle grid background pattern

## Animation Strategy

**Page Transitions (Barba.js-style):**
- Fade + slide combination (opacity + translateY)
- Glitch effect overlay during transition
- Duration: 600-800ms with ease-out curve

**Scroll Animations:**
- Sections fade and slide up on scroll into view (Intersection Observer)
- Parallax on background elements (slow drift)
- Stagger animations for lists/grids (100-150ms delay between items)

**Micro-interactions:**
- Button hover: Scale 1.05, glow pulse
- Link hover: Neon underline slide
- Card hover: Lift, border glow intensify
- Text glitch on specific headings (random character flicker)

**3D Scene:**
- Continuous slow rotation of shapes
- Mouse parallax (shapes respond to cursor position)
- Gentle floating animation (translateY oscillation)

## Images

**Hero Section:**
- No traditional hero image - replaced by full-viewport interactive 3D scene with Three.js
- 3D elements: Geometric shapes with neon wireframe or solid fill, particle effects

**Project Showcases:**
- Project screenshots/mockups with slight border glow
- Aspect ratio 16:9 for consistency
- Hover effect: Slight zoom and enhanced border glow

**Background Textures:**
- Subtle grid patterns, scan lines, or noise texture overlays at 5-10% opacity
- Animated gradient mesh backgrounds for sections

## Responsive Behavior

**Breakpoints:**
- Mobile (< 768px): Single column, full-width cards, simplified 3D scene (fewer particles)
- Tablet (768-1024px): 2-column grids where appropriate
- Desktop (> 1024px): Multi-column layouts, full 3D effects

**Mobile Considerations:**
- Reduce animation complexity for performance
- Touch-friendly sizes (min 44x44px for interactive elements)
- Hamburger menu with full-screen neon overlay
- Simplify 3D scene or show static neon graphic alternative

## Performance & Accessibility

**3D Optimization:**
- Lazy load Three.js scene
- Reduce particle count on mobile/low-power devices
- Provide 2D fallback for non-WebGL browsers

**Accessibility:**
- Maintain 4.5:1 contrast for body text (light gray on dark)
- Provide focus indicators with neon glow (stronger than default)
- Ensure animations respect prefers-reduced-motion
- Semantic HTML structure
- Alt text for all images, ARIA labels for interactive 3D elements

**Dark Theme Readability:**
- Body text: #e4e4e7 or similar light gray for comfortable reading
- Avoid pure white text (too harsh)
- Use neon colors for accents and interactive elements, not body text

This Gen-Z dark rave aesthetic creates an immersive, high-energy portfolio that showcases technical skills while maintaining professional credibility through thoughtful design execution.