# 1800 Adjusters Homepage

## Current State
New project. No existing frontend pages.

## Requested Changes (Diff)

### Add
- Full homepage replicating the uploaded image design for "1800 Adjusters - Public Adjusters"
- Navigation bar: logo (shield icon + "1800ADJUSTERS"), nav links (Home, Services, How It Works, About Us, Contact), phone number "Call Now: (1-800-123-4567)", and green "Free Claim Audit" CTA button
- Hero section: dark background with headline "Get the Maximum Settlement You Deserve", subtext about fighting insurance companies, two CTA buttons ("Start Your Free Claim Audit" green, "How It Works" outlined), "No Upfront Cost • You Only Pay If We Recover More" note, and hero image of couple looking at damaged house with insurance clipboard
- Stats bar: 4 stats with icons - Licensed Public Adjusters, 20+ Years Experience, $100M+ Recovered for Clients, 5-Star Customer Rating
- Services section: heading "Our Services", subtitle "We Handle All Types of Property Damage Claims", 6 service cards in 3x2 grid: Water Damage (Leaks, Flooding, Pipes), Fire & Smoke (Home & Business), Storm & Hurricane (Wind, Roof, Trees), Mold Damage (Inspection & Removal), Commercial Claims (Businesses & Property), Other Damage (Vandalism, Collapse & More)
- How It Works section: 3 steps with icons and arrows: 1. Free Claim Review (Fast, No Obligation), 2. We Inspect & Document (Maximize Your Claim), 3. We Negotiate & Get Paid (Highest Settlement)
- Why Choose Us section: left side with 4 checkmark bullet points, right side with photo of family signing documents
- Testimonials section: dark background "What Our Clients Say", 3 quote cards with client names and locations
- Footer: logo, Services links (Water, Fire, Storm, Mold, Commercial), Quick Links (About US, Contact, FAQ, Blog), green CTA call box "Call (1-800-123-4567)", "No Fees Unless We Recover More"

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Generate hero background image (storm-damaged house with couple + insurance clipboard)
2. Generate a "Why Choose Us" section image (family signing documents with adjuster)
3. Create App.tsx as a single-page homepage component using plain HTML structure and Tailwind CSS
4. Implement all sections top-to-bottom matching the layout, colors (dark navy/black background, green accent #22c55e), typography, and iconography from the uploaded design
5. Use SVG inline icons for services, stats, and steps
6. Apply deterministic data-ocid markers to all interactive elements
