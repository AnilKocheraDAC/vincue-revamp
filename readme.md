# VinCue Brand Identity & UI Design Guidelines

## **Brand Overview**
VinCue is a professional automotive technology company specializing in inventory management systems and vehicle buying centers for car dealerships. The brand represents innovation, reliability, and cutting-edge solutions in the automotive industry.

## **Color Palette**

### **Primary Brand Color**
- **VinCue Red**: #f90746
- **RGB**: 249, 7, 70
- **CMYK**: 0, 100, 67, 0
- **Usage**: Primary buttons, headers, accents, navigation highlights, progress bars, section dividers

### **Supporting Colors**
- **Black**: #323232 (RGB: 50, 50, 50) - Primary text, headings
- **White**: #f9f9f9 (RGB: 249, 249, 249) - Backgrounds, cards, contrast elements
- **Blue**: #a1e2f4 (RGB: 161, 226, 244) - Secondary actions, save buttons, informational elements
- **Light Gray**: #e9e9e9 (RGB: 233, 233, 233) - Borders, dividers, inactive states
- **Dark Gray**: #a4a4a7 (RGB: 164, 164, 167) - Secondary text, placeholders, disabled states

## **Typography**

### **Primary Typeface: Druk**
- **Usage**: All headlines, section headers, main titles, brand-focused text
- **Characteristics**: Bold, condensed, impactful, attention-grabbing
- **Weights**: Medium, Bold
- **Fallback**: Bebas Neue, Oswald, Arial Black

### **Secondary Typeface: Inter**
- **Usage**: Body copy, form labels, descriptions, detailed information
- **Characteristics**: Clean, readable, modern, professional
- **Weights**: Regular (400), Medium (500), Semi-bold (600), Bold (700)
- **Fallback**: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif

### **Typography Hierarchy**
- **Main Headlines**: Druk Bold, 1.8-2rem, VinCue Red (#f90746)
- **Section Headers**: Druk Medium, 1.5rem, VinCue Red (#f90746)
- **Subheadings**: Druk Text Wide Medium, 1.2rem, Black (#323232)
- **Body Text**: Inter Medium, 1rem, Black (#323232)
- **Labels/Annotations**: Inter Bold, 0.9rem, Black (#323232)
- **Secondary Text**: Inter Regular, 0.9rem, Dark Gray (#a4a4a7)

## **Visual Design Principles**

### **Modern & Professional**
- Clean, minimalist layouts with plenty of white space
- Sharp, geometric elements
- Subtle shadows and depth (box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05))
- Rounded corners (8-12px border-radius) for modern feel

### **Bold & Confident**
- Strong use of VinCue Red for key actions and branding moments
- High contrast between elements
- Clear visual hierarchy
- Gradient backgrounds on primary elements: linear-gradient(135deg, #f90746 0%, #d10540 100%)

### **Accessible & User-Friendly**
- Sufficient color contrast ratios
- Clear focus states on interactive elements
- Intuitive navigation patterns
- Responsive design for all devices

## **UI Component Styling**

### **Buttons**
- **Primary**: VinCue Red background, white text, 8px border-radius
- **Secondary**: Light Blue background, dark text
- **Disabled**: Dark Gray background, reduced opacity
- **Hover Effects**: Darker shade of base color
- **Padding**: 0.75rem 1.5rem for standard buttons

### **Form Elements**
- **Inputs/Selects**: 2px solid Light Gray border, 8px border-radius, 0.75rem padding
- **Focus State**: VinCue Red border, no outline
- **Labels**: Inter Semi-bold, Black color
- **Required Fields**: Red asterisk (*) in VinCue Red
- **Placeholders**: Dark Gray color, Inter Regular

### **Cards & Containers**
- **Background**: White (#f9f9f9)
- **Border**: 2px solid Light Gray, upgrades to VinCue Red on hover
- **Border Radius**: 12px
- **Padding**: 1.5-2rem
- **Shadow**: Subtle drop shadow for depth

### **Navigation**
- **Active State**: VinCue Red gradient background, white text
- **Inactive State**: Light background, dark text
- **Hover State**: Light gray background
- **Completion Indicators**: Green checkmarks for completed sections

### **Progress Elements**
- **Progress Bar**: White fill on semi-transparent white background
- **Completion Badges**: Green circular badges with white checkmarks
- **Status Indicators**: Color-coded based on completion state

## **Layout & Spacing**

### **Grid System**
- **Responsive Grid**: CSS Grid with auto-fit, minmax(300px, 1fr)
- **Container Max Width**: 1200px for main content, 1400px for headers
- **Margins**: Consistent 1rem, 1.5rem, 2rem spacing scale

### **Responsive Breakpoints**
- **Desktop**: > 768px - Full layout with sidebar
- **Tablet**: 768px - Stacked navigation, simplified grid
- **Mobile**: < 480px - Single column, minimal spacing

## **Interactive Elements**

### **Animations & Transitions**
- **Standard Transition**: 0.2s ease for color changes
- **Progress Animations**: 0.3s ease for progress bar fills
- **Loading States**: Spinning animation with VinCue Red accent
- **Hover Effects**: Subtle color shifts, no dramatic movements

### **Feedback Elements**
- **Success States**: Green backgrounds with white text
- **Error States**: Red backgrounds, clear messaging
- **Auto-save Indicators**: Temporary overlay with save confirmation
- **Loading Overlays**: Semi-transparent white with VinCue Red spinner

## **Brand Personality in UI**

### **Professional Yet Approachable**
- Clean, business-focused design without being cold
- Friendly form copy and helpful instructions
- Clear calls-to-action that guide users confidently

### **Automotive Industry Authority**
- Technical precision in layout and typography
- Industry-appropriate terminology and workflows
- Robust, reliable feeling interface design

### **Innovation-Forward**
- Modern web design patterns
- Progressive enhancement features
- Cutting-edge visual elements while maintaining usability

## **Implementation Notes**

### **CSS Architecture**
- Mobile-first responsive design approach
- CSS Grid and Flexbox for layouts
- CSS Custom Properties for consistent theming
- BEM methodology for class naming where applicable

### **Performance Considerations**
- Optimized font loading with display: swap
- Minimal external dependencies
- Efficient CSS animations
- Responsive images and assets

This comprehensive brand guideline ensures consistent, professional, and engaging user experiences across all VinCue digital touchpoints while maintaining the company's authoritative position in the automotive technology space.




PROJECT GOALS:

Use an AI development tool of your choice, Cursor, Windsurf, Claude, Maude, I don't care, to create a FULLY WORKING this web-based application:

- Application stack with the same styling as current VINCUE Catalyst
- Front End is React
- Middleware API your choice, .Net, some js thing, GoLang, whatever, node.js
- I want a swagger UI on the API, don't be a little bitch about it
- Hit a SQL Server database, ASK ME IF YOU NEED ONE CREATED SOMEWHERE
- Header looks just like VINCUE, stub code for all the buttons is fine, but use actual role-based security to populate menus the same as VINCUE currently does
- Build one non-trivial, interesting function into this app
- This MUST be built with an AI code-gen tool




ROLES: ADMIN (pretty much has the access to create everything and do all CRUD operations)


DATABASE:

MYSQL. We usually use SQL server management studio. 
Username: anil
Password: anil

Database: anil
Server name: 192.168.8.48
Server type: Database Engine
Roles: Our SaaS is a platform for car dealerships.

Each dealership has one Admin user who manages the account.

The Admin can create and manage other Team Member users.

Team Members have restricted access compared to the Admin.

In short:
Role hierarchy → Dealership → Admin → Team Members.

If you want to make it extra explicit, you can phrase it like this:

"In our SaaS for car dealerships, each dealership is represented by one Admin role (who controls settings, users, and permissions). The Admin can invite and manage multiple Team Member roles, who use the system but have fewer privileges."

Every operation needs to have SQL queries written to support role based operations and queries must always be very effieceint in using memory, CPU and not creating deadlocks etc all the SQL safety tips must be followed for production deployment where there could be thousands of queries running every second. 
