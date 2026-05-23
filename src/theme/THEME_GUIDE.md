/**
 * Theme Styles Guide
 * This file documents all the custom theme classes and utilities available in the application.
 */

/**
 * TYPOGRAPHY CLASSES
 * Use these classes to maintain consistent typography across the app
 */

// Display sizes
.text-display-lg        // 48px, bold, -2% letter spacing
.text-display-md        // 36px, bold, -2% letter spacing
.text-display-sm        // 30px, bold, -1.5% letter spacing

// Heading sizes
.text-heading-lg        // 24px, semibold
.text-heading-md        // 20px, semibold
.text-heading-sm        // 18px, semibold

// Body sizes
.text-body-lg          // 16px, regular
.text-body-md          // 14px, regular
.text-body-sm          // 12px, regular

// Label sizes
.text-label-lg         // 14px, medium weight
.text-label-md         // 12px, medium weight


/**
 * COMPONENT CLASSES
 * Use these for consistent component styling
 */

.card-base              // Basic white card with shadow and border
.card-interactive       // Hoverable card with transition effects
.card-elevated          // Card with elevated shadow for emphasis


/**
 * BUTTON VARIANTS
 * variant="primary"     // Blue primary button
 * variant="secondary"   // Teal secondary button
 * variant="accent"      // Amber accent button
 * variant="outline"     // Outlined button
 * variant="ghost"       // Transparent background button
 * variant="success"     // Green success button
 * variant="warning"     // Amber warning button
 * variant="error"       // Red error button
 * variant="link"        // Text link button
 */

/**
 * BUTTON SIZES
 * size="xs"     // Extra small (text-xs)
 * size="sm"     // Small (text-sm)
 * size="md"     // Medium (text-sm, default)
 * size="lg"     // Large (text-base)
 * size="xl"     // Extra large (text-lg)
 */


/**
 * COLOR PALETTE
 * 
 * Primary (Blue) - Main brand color
 *   primary-50 to primary-950
 * 
 * Secondary (Teal) - Complementary color
 *   secondary-50 to secondary-950
 * 
 * Accent (Amber) - Highlight color
 *   accent-50 to accent-950
 * 
 * Semantic Colors:
 *   success-* : Green - Success/positive states
 *   warning-* : Amber - Warning states
 *   error-*   : Red - Error/danger states
 * 
 * Neutral Colors:
 *   slate-*   : Cool gray scale
 *   gray-*    : Warm gray scale
 */


/**
 * SPACING SCALE
 * xs: 0.25rem (4px)
 * sm: 0.5rem  (8px)
 * md: 1rem    (16px)
 * lg: 1.5rem  (24px)
 * xl: 2rem    (32px)
 * 2xl: 2.5rem (40px)
 * 3xl: 3rem   (48px)
 * 4xl: 4rem   (64px)
 * 5xl: 5rem   (80px)
 */


/**
 * RESPONSIVE GRID UTILITIES
 */
.grid-responsive-2     // 1 col mobile, 2 col desktop
.grid-responsive-3     // 1 col mobile, 3 col desktop
.grid-responsive-4     // 1 col mobile, 4 col desktop


/**
 * RESPONSIVE BREAKPOINTS
 * sm: 640px
 * md: 768px
 * lg: 1024px
 * xl: 1280px
 * 2xl: 1536px
 */


/**
 * SHADOWS
 * shadow-xs    : 0 1px 2px
 * shadow-sm    : 0 1px 3px
 * shadow-base  : 0 4px 6px
 * shadow-md    : 0 10px 15px
 * shadow-lg    : 0 20px 25px
 * shadow-xl    : 0 20px 40px (large)
 * shadow-soft  : Soft branded shadow
 * shadow-card  : Card shadow (soft 8px blur)
 * shadow-hover : Elevated hover shadow
 */


/**
 * BORDER RADIUS
 * rounded-xs    : 0.25rem (4px)
 * rounded-sm    : 0.375rem (6px)
 * rounded-md    : 0.5rem (8px)
 * rounded-lg    : 0.75rem (12px)
 * rounded-xl    : 1rem (16px)
 * rounded-2xl   : 1.25rem (20px)
 * rounded-3xl   : 1.5rem (24px)
 * rounded-full  : 9999px (circular)
 */


/**
 * TRANSITIONS
 * duration-fast (150ms)
 * duration-base (200ms)
 * duration-slow (300ms)
 * duration-slower (500ms)
 * 
 * All use cubic-bezier(0.4, 0, 0.2, 1) timing function
 */


/**
 * ANIMATIONS
 * animate-fade-in       : Fade in animation (0.5s)
 * animate-fade-out      : Fade out animation (0.3s)
 * animate-slide-in      : Slide in from bottom (0.3s)
 * animate-slide-out     : Slide out to bottom (0.3s)
 * animate-fade-in-up    : Fade in with upward motion (0.5s)
 * animate-fade-in-down  : Fade in with downward motion (0.5s)
 * animate-bounce-soft   : Subtle bounce (2s)
 * animate-pulse-subtle  : Subtle pulse (2s)
 */


/**
 * FORM ELEMENTS
 * All form elements use consistent styling:
 * - Border: 2px solid gray-300 when inactive
 * - Focus: Primary color ring with subtle background
 * - Error: Red border with error feedback text
 * 
 * Input sizes:
 *   size="sm" : Compact input (text-sm)
 *   size="md" : Default input (text-base)
 *   size="lg" : Large input (text-lg)
 */


/**
 * BADGE VARIANTS
 * variant="primary"     : Blue badge
 * variant="secondary"   : Teal badge
 * variant="accent"      : Amber badge
 * variant="success"     : Green badge
 * variant="warning"     : Orange badge
 * variant="error"       : Red badge
 * variant="gray"        : Gray badge
 * variant="blue"        : Alternative blue
 * variant="teal"        : Alternative teal
 * 
 * BADGE SIZES
 * size="xs" : Extra small badge
 * size="sm" : Small badge
 * size="md" : Medium badge (default)
 * size="lg" : Large badge
 * 
 * OPTIONS
 * rounded  : Use rounded="true" for pill-shaped badges
 * icon     : Add icon with icon prop
 */


/**
 * Z-INDEX SCALE
 * base: 0
 * dropdown: 1000
 * sticky: 1020
 * fixed: 1030
 * modal-backdrop: 1040
 * modal: 1050
 * popover: 1060
 * tooltip: 1070
 */


/**
 * BEST PRACTICES
 * 
 * 1. Always use theme colors instead of hardcoded values
 *    ✓ Good: className="text-primary-600"
 *    ✗ Bad:  className="text-blue-500"
 * 
 * 2. Use semantic spacing classes
 *    ✓ Good: className="p-6 gap-4"
 *    ✗ Bad:  className="p-24px gap-16px"
 * 
 * 3. Maintain consistent border radius
 *    ✓ Good: className="rounded-xl"
 *    ✗ Bad:  className="rounded-md"
 * 
 * 4. Use responsive grid utilities
 *    ✓ Good: className="grid-responsive-3"
 *    ✗ Bad:  className="grid grid-cols-1 md:grid-cols-3"
 * 
 * 5. Leverage animations for better UX
 *    ✓ Good: className="transition-all duration-200 hover:shadow-hover"
 *    ✗ Bad:  className="no animations"
 * 
 * 6. Use proper shadow elevations
 *    ✓ Good: className="shadow-card hover:shadow-hover"
 *    ✗ Bad:  className="shadow-lg"
 */
