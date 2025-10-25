# Design Guidelines: Kubernetes & Container Solutions Marketing Website

## Design Approach
**Reference-Based Strategy**: Drawing inspiration from modern developer-focused platforms like Vercel, Stripe, and Linear. These platforms excel at communicating technical sophistication while maintaining approachability—perfect for targeting small to mid-size businesses seeking enterprise-grade solutions.

## Typography System
- **Primary Font**: Inter or DM Sans via Google Fonts (technical yet friendly)
- **Headings**: Bold weights (700-800) for hero (text-5xl to text-7xl), section titles (text-3xl to text-4xl)
- **Body Text**: Regular weight (400-500), text-base to text-lg for readability
- **Technical Terms**: Monospace font (JetBrains Mono) for code snippets, command examples, or technical callouts
- **Hierarchy**: Clear distinction between primary headlines, subheadlines, and supporting text

## Layout System
**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, and 32
- Consistent section padding: py-20 to py-32 for desktop, py-12 to py-16 for mobile
- Component spacing: gap-8 for grids, gap-6 for cards
- Container max-widths: max-w-7xl for full sections, max-w-4xl for content-focused areas

## Mega Menu Design
**Premium Navigation Experience**:
- Full-width dropdown overlay (w-screen) with backdrop blur
- Four main categories displayed as distinct columns: Solutions, Services, Resources, Company
- Each category contains 4-6 links with icon + title + brief description (2-line max)
- Featured content area showcasing case study or recent blog post with thumbnail
- Quick action buttons at bottom: "Schedule Demo" and "Contact Sales"
- Smooth entrance animation (fade + subtle slide down)
- Grid structure: grid-cols-4 on desktop, stacked on mobile

## Core Page Sections

### Hero Section
- **Layout**: Two-column layout (text left, visual right) at lg breakpoint, stacked on mobile
- **Height**: min-h-screen with centered content
- **Content**: Compelling headline emphasizing speed/reliability, subheadline targeting SMBs, dual CTA buttons (primary: "Get Started", secondary: "Watch Demo")
- **Visual**: Large hero image showing abstract container/cluster visualization or isometric infrastructure diagram
- **Trust Indicators**: Small badge row below CTAs showing "SOC 2 Compliant", "99.9% Uptime", "24/7 Support"

### Services Showcase
- **Layout**: 4-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- **Cards**: Icon at top, service name, 2-sentence description, "Learn More" link
- **Services**: Kubernetes Management, Container Orchestration, Cloud Migration, DevOps Consulting
- **Styling**: Subtle border, hover lift effect, generous padding (p-8)

### Benefits Section
- **Layout**: Alternating two-column layout (image/content swap per row)
- **Content**: 3-4 benefit blocks, each with headline, paragraph, bullet points, supporting image/diagram
- **Focus**: Cost savings, scalability, security, ease of management

### Technical Capabilities
- **Layout**: 3-column grid showcasing technical features
- **Content**: Brief tech specs with icons (Kubernetes versions supported, container registries, cloud providers)
- **Styling**: Clean cards with monospace highlights for technical details

### Social Proof
- **Layout**: Logo grid showing client companies (grid-cols-3 md:grid-cols-6)
- **Optional**: 2-3 featured testimonials in cards with company logo, quote, name/title
- **Styling**: Grayscale logos with subtle opacity, hover to full color

### CTA Section
- **Layout**: Centered content with background treatment
- **Content**: Compelling headline, supporting text, prominent "Schedule Demo" button, secondary "View Pricing" link
- **Enhancement**: Small feature checklist (3-4 items) reinforcing value

### Footer
- **Layout**: Multi-column (4 columns on desktop: Company, Solutions, Resources, Contact)
- **Content**: Navigation links, social media icons, newsletter signup, contact info, trust badges
- **Bottom Bar**: Copyright, legal links, status page link

## Component Library

### Buttons
- **Primary**: Bold with subtle shadow, rounded corners (rounded-lg)
- **Secondary**: Outline style with border
- **Sizes**: Small (px-6 py-2), Medium (px-8 py-3), Large (px-10 py-4)
- **Hero buttons on images**: Backdrop blur background (backdrop-blur-sm bg-white/10)

### Cards
- **Style**: Subtle border, rounded corners (rounded-xl), soft shadow on hover
- **Padding**: p-6 to p-8 depending on content density
- **Hover**: Subtle lift (translate-y effect) and enhanced shadow

### Icons
- **Library**: Heroicons via CDN
- **Usage**: Service cards, feature lists, navigation, trust badges
- **Size**: Consistent sizing (w-6 h-6 for inline, w-12 h-12 for feature icons)

## Images

### Hero Section
- **Large hero image**: Abstract 3D visualization of containers/pods in a cluster OR isometric infrastructure diagram showing deployment pipeline
- **Placement**: Right side of hero on desktop, above content on mobile
- **Treatment**: Subtle blur/gradient overlay at edges for integration with background

### Benefits Section
- **Supporting images**: Dashboard screenshots, architecture diagrams, workflow visualizations
- **Style**: Professional mockups with subtle shadows, showing product in action

### Social Proof
- **Client logos**: Grayscale treatment until hover
- **Testimonial photos**: Professional headshots if using testimonial cards

## Animations
- **Mega Menu**: Smooth fade-in with slight downward motion (200ms duration)
- **Scroll Reveals**: Subtle fade-up for sections as they enter viewport (stagger children slightly)
- **Hover States**: Minimal lift effects on cards, color transitions on buttons
- **Hero**: Optional subtle floating animation on hero graphic

## Accessibility
- Semantic HTML throughout (header, nav, main, section, footer)
- ARIA labels for mega menu interactions
- Keyboard navigation support for mega menu
- Sufficient color contrast for all text
- Focus states clearly visible on interactive elements
- Alt text for all images describing technical concepts

## Responsive Strategy
- Mobile-first approach with stacked layouts
- Mega menu transforms to mobile drawer/accordion on small screens
- Hero switches to single column with image above text
- Grid columns collapse: 4→2→1 based on breakpoints
- Typography scales down proportionally for mobile (text-4xl → text-3xl)

This design creates a professional, tech-forward presence that communicates expertise while remaining approachable for SMB decision-makers. The mega menu serves as a comprehensive navigation hub showcasing the breadth of offerings, while the multi-section layout builds trust through clear value proposition, technical credibility, and social proof.