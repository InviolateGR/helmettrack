# HelmetTrack - Smart RFID Attendance Management System

## Project Overview
- **Project Name**: HelmetTrack
- **Type**: Web Application (Next.js 14 with App Router)
- **Core Functionality**: RFID-based attendance tracking system for college campus using smart helmets
- **Target Users**: Faculty, Admin, Students

## UI/UX Specification

### Layout Structure
- **Sidebar Layout**: Fixed sidebar navigation (280px width on desktop)
- **Main Content Area**: Fluid width with max-width 1400px
- **Responsive Breakpoints**:
  - Mobile: < 768px (sidebar becomes hamburger menu)
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

### Visual Design

#### Color Palette
- **Primary**: #1e3a5f (Deep Navy)
- **Primary Light**: #2d5a87
- **Secondary**: #3b82f6 (Blue)
- **Accent**: #10b981 (Emerald Green for success)
- **Warning**: #f59e0b (Amber)
- **Error**: #ef4444 (Red)
- **Background**: #f8fafc (Light gray-white)
- **Card Background**: #ffffff
- **Text Primary**: #1e293b
- **Text Secondary**: #64748b
- **Border**: #e2e8f0

#### Typography
- **Font Family**: "Inter", system-ui, sans-serif
- **Headings**: 
  - H1: 2.25rem (36px), font-weight: 700
  - H2: 1.875rem (30px), font-weight: 600
  - H3: 1.5rem (24px), font-weight: 600
- **Body**: 1rem (16px), font-weight: 400
- **Small**: 0.875rem (14px)

#### Spacing System
- Base unit: 4px
- Common spacing: 8px, 12px, 16px, 24px, 32px, 48px

#### Visual Effects
- **Card Shadows**: 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)
- **Hover Shadows**: 0 10px 15px -3px rgba(0,0,0,0.1)
- **Border Radius**: 8px (cards), 6px (buttons), 4px (inputs)
- **Transitions**: all 0.2s ease-in-out

### Components

#### Sidebar
- Logo at top
- Navigation links with icons
- User profile section at bottom
- Active state: Navy background with white text
- Hover state: Light navy background

#### Cards
- White background
- 8px border radius
- Soft shadow
- 24px padding

#### Buttons
- Primary: Navy background, white text
- Secondary: White background, navy border
- Hover: Darken by 10%
- Disabled: 50% opacity

#### Tables
- Striped rows (alternating white/gray)
- Hover row highlight
- Sticky header
- Pagination controls

#### Forms
- Floating labels or top labels
- Input border: 1px solid #e2e8f0
- Focus: Navy border with ring
- Error state: Red border

## Pages Specification

### 1. Login Page (`/login`)
- Centered card layout
- Logo and title
- Email input
- Password input
- Role selector (Faculty/Admin)
- Login button
- "Forgot Password" link

### 2. Faculty Dashboard (`/dashboard`)
- Overview Cards (4 cards in row):
  - Total Students (icon: Users)
  - Today's Present (icon: CheckCircle)
  - Today's Absent (icon: XCircle)
  - Helmet Compliance % (icon: Shield)
- Filter bar: Date picker, Search input
- Attendance Table:
  - Columns: Register No, Name, Department, Status, Entry Time, Actions
  - Edit button opens modal
- Pagination

### 3. Admin Dashboard (`/admin`)
- Add Student Section:
  - Register Number input
  - Name input
  - Department dropdown
  - Year dropdown
  - RFID Tag input
  - Submit button
- Student List Table:
  - All student columns
  - Edit/Delete actions

### 4. Student Profile (`/student/[id]`)
- Profile Card:
  - Photo placeholder
  - Name, Register No
  - Department, Year
  - RFID Tag
- Stats Cards:
  - Attendance Percentage
  - Total Days Present
  - Helmet Compliance
- Monthly Chart:
  - Bar chart using Recharts
  - Shows present days per month
- Recent Activity Table

## Functionality Specification

### Authentication (UI Only)
- Form validation
- Role-based redirect
- Session storage for demo

### Data Management
- Dummy JSON data in `/data` folder
- Students data
- Attendance records
- CRUD operations simulated

### Search & Filter
- Real-time search by register number
- Date filter for attendance
- Department filter

### Charts
- Monthly attendance bar chart using Recharts
- Responsive sizing

## File Structure
```
helmettrack/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx (redirects to login)
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── admin/
│   │   │   └── page.tsx
│   │   └── student/
│   │       └── [id]/
│   │           └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   └── Header.tsx
│   │   ├── ui/
│   │   │   ├── Card.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Table.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Badge.tsx
│   │   └── charts/
│   │       └── AttendanceChart.tsx
│   ├── data/
│   │   ├── students.json
│   │   └── attendance.json
│   ├── lib/
│   │   └── utils.ts
│   └── styles/
│       └── globals.css
├── public/
├── package.json
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```

## Acceptance Criteria

### Login Page
- [ ] Page loads without errors
- [ ] Form validation works
- [ ] Role selection works
- [ ] Redirect to appropriate dashboard based on role

### Faculty Dashboard
- [ ] All 4 overview cards display correct data
- [ ] Table shows attendance records
- [ ] Search filters table in real-time
- [ ] Date filter works
- [ ] Edit modal opens and saves changes

### Admin Dashboard
- [ ] Add student form validates and adds to list
- [ ] Student table displays all students
- [ ] Edit functionality works
- [ ] Delete with confirmation works

### Student Profile
- [ ] Profile displays correct student info
- [ ] Chart renders with attendance data
- [ ] Stats calculate correctly

### General
- [ ] Responsive on all breakpoints
- [ ] Navigation works correctly
- [ ] Sidebar collapses on mobile
- [ ] All animations smooth
- [ ] No console errors
