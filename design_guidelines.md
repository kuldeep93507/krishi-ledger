# Pensiya Krishi Farm - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from agricultural and farm management platforms with emphasis on Hindi language support and mobile-first design for rural users.

## Core Design Elements

### A. Color Palette
**Admin Panel (Professional Green-Grey)**
- Primary: 120 25% 25% (Deep forest green)
- Secondary: 45 15% 65% (Warm grey)
- Success: 120 60% 45% (Fresh green)
- Background: 0 0% 98% (Light grey)

**Farmer Panel (Soft Agricultural Green)**
- Primary: 100 35% 40% (Natural green)
- Secondary: 85 25% 55% (Muted olive)
- Accent: 60 70% 50% (Golden yellow for highlights)
- Background: 110 20% 97% (Very light green)

**Dark Mode**
- Admin Background: 120 15% 8%
- Farmer Background: 110 20% 10%
- Text: 0 0% 95%

### B. Typography
**Primary Font**: Noto Sans Devanagari (Google Fonts)
- Headers: 600 weight, larger sizes (text-2xl to text-4xl)
- Body: 400 weight, readable sizes (text-base to text-lg)
- Labels: 500 weight for form elements

**Secondary**: Inter for numbers and English text
- Clean, modern appearance for data display

### C. Layout System
**Spacing Units**: Tailwind units of 2, 4, 6, and 8
- Tight spacing: p-2, m-2 for compact mobile elements
- Medium spacing: p-4, m-4 for cards and sections
- Generous spacing: p-6, m-6 for page containers
- Large spacing: p-8, m-8 for major layout sections

### D. Component Library

**Navigation**
- Mobile-first hamburger menu
- Clear role indicators (Admin/Farmer)
- Language switcher prominent

**Dashboard Cards**
- Elevated white cards with subtle shadows
- Color-coded metrics (green for positive, amber for pending)
- Large, readable numbers for data

**Forms**
- Rounded input fields with clear Hindi labels
- Photo upload with preview functionality
- Large, thumb-friendly buttons

**Data Display**
- Expandable service history cards
- Photo thumbnails with lightbox view
- Clear status indicators for payments

**Buttons**
- Primary: Solid backgrounds with white text
- Secondary: Outline style with colored borders
- Large touch targets (min 44px height)

### E. Animations
**Minimal and Purposeful**
- Subtle fade-ins for card expansions
- Smooth transitions for panel switches
- Loading states for photo uploads
- No decorative animations to maintain performance

## Mobile-First Considerations
- Single-column layouts on mobile
- Sticky navigation for easy access
- Swipe-friendly card interactions
- Large fonts for outdoor readability
- Simplified navigation patterns

## Accessibility & Localization
- High contrast ratios for outdoor visibility
- Hindi text properly sized for readability
- Clear visual hierarchy with color and typography
- Touch-friendly interactive elements
- Consistent icon usage with text labels

## Images
**Dashboard Icons**: Simple, recognizable agricultural icons (tractor, farmer, rupee symbols)
**Service Photos**: User-uploaded images with consistent aspect ratios and compression
**No Hero Images**: Focus on functional, data-driven interface rather than marketing imagery

This design system emphasizes clarity, cultural appropriateness, and mobile usability for rural agricultural users while maintaining professional standards for administrative functions.