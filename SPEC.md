# Smart Farm Portal - Project Specification

## 1. Project Overview

**Project Name:** Smart Farm Portal  
**Type:** Web Application (Static Website with JavaScript)  
**Core Functionality:** AI-powered farming assistant for disease detection, soil pH monitoring, and farm activity management  
**Target Users:** Farmers, agricultural consultants, and farm managers

---

## 2. UI/UX Specification

### Layout Structure

**Header**
- Logo (left): Farm icon + "SmartFarm" text
- Navigation (center): Dashboard | Disease Scanner | Soil pH | Farm Tasks | AI Assistant
- Theme toggle (right): Light/Dark mode switch

**Main Content Areas**
- Dashboard: Overview cards with key metrics
- Disease Scanner: Upload/camera interface with results display
- Soil pH: Input forms, visual indicators, and sensor data display
- Farm Tasks: Task list with scheduling capabilities
- AI Assistant: Chat interface with conversation history

**Footer**
- Copyright notice
- Quick links
- Contact information

### Responsive Breakpoints
- Mobile: < 768px (single column, hamburger menu)
- Tablet: 768px - 1024px (two columns)
- Desktop: > 1024px (full layout)

### Visual Design

**Color Palette**
- Primary: #2D5A27 (Forest Green)
- Secondary: #8B4513 (Saddle Brown)
- Accent: #FFD700 (Gold)
- Background Light: #F5F5DC (Beige)
- Background Dark: #1A1A2E (Dark Navy)
- Text Primary: #333333
- Text Secondary: #666666
- Success: #4CAF50
- Warning: #FF9800
- Danger: #F44336

**Typography**
- Headings: "Playfair Display", serif
- Body: "Open Sans", sans-serif
- Font sizes:
  - H1: 2.5rem
  - H2: 2rem
  - H3: 1.5rem
  - Body: 1rem
  - Small: 0.875rem

**Spacing System**
- Base unit: 8px
- Margins: 8px, 16px, 24px, 32px, 48px
- Padding: 8px, 16px, 24px, 32px

**Visual Effects**
- Card shadows: 0 4px 6px rgba(0,0,0,0.1)
- Hover transitions: 0.3s ease
- Border radius: 8px (cards), 4px (buttons)
- Gradient overlays on hero sections

### Components

**Navigation Bar**
- States: Default, Active (highlighted), Hover
- Mobile: Collapsible hamburger menu

**Cards**
- Metric cards with icon, value, and label
- Hover: Slight elevation increase

**Buttons**
- Primary: Green background, white text
- Secondary: Brown outline
- States: Default, Hover (darken 10%), Active (darken 20%), Disabled (opacity 0.5)

**Form Inputs**
- Text fields with floating labels
- File upload with drag-and-drop zone
- Range sliders for pH visualization

**Chat Interface**
- Message bubbles (user right, AI left)
- Typing indicator animation
- Input field with send button

---

## 3. Functionality Specification

### Core Features

#### 3.1 Dashboard
- Display current soil pH (with status indicator)
- Show recent disease scan results
- Display upcoming tasks
- Show current weather (mock data)
- Quick action buttons

#### 3.2 Disease Detection
- Image upload interface (drag & drop + file browser)
- Camera capture functionality
- Results display:
  - Disease name
  - Confidence score
  - Treatment recommendations
- History of scans

#### 3.3 Soil pH Monitoring
- Manual pH input form (0-14 scale)
- Visual pH indicator (color scale from red to green)
- pH interpretation guide
- Historical pH data chart
- Alerts for optimal range (5.5-7.5)

#### 3.4 Farm Task Management
- Create new tasks (title, description, date, priority)
- Task list with filtering (all, pending, completed)
- Mark tasks as complete
- Delete tasks
- Task categories: Watering, Fertilizing, Harvesting, Pest Control

#### 3.5 AI Assistant
- Chat interface with typed input
- Pre-defined quick questions
- Conversation history (local storage)
- Context-aware responses based on farm data

### User Interactions
- All data stored in localStorage for persistence
- Form validation with error messages
- Loading states during AI processing
- Toast notifications for actions

### Edge Cases
- Empty states for no data
- Error handling for failed API calls (simulated)
- Invalid file type handling
- pH value validation (0-14 range)

---

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Header displays logo, navigation, and theme toggle
- [ ] Dashboard shows 4 metric cards
- [ ] Disease scanner has upload and camera options
- [ ] Soil pH page has input form and visual indicator
- [ ] Task page displays add form and task list
- [ ] AI assistant shows chat interface
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] Dark mode toggle functions correctly

### Functional Checkpoints
- [ ] Can switch between all pages via navigation
- [ ] Can upload an image for disease detection
- [ ] Disease detection returns mock results
- [ ] Can input and save soil pH values
- [ ] pH indicator shows correct color based on value
- [ ] Can add, complete, and delete tasks
- [ ] AI chat accepts input and displays responses
- [ ] All data persists in localStorage
- [ ] Theme preference persists

---

## 5. Technical Implementation

### File Structure
```
smart-farm/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── dashboard.js
│   ├── disease-scanner.js
│   ├── soil-ph.js
│   ├── tasks.js
│   └── ai-assistant.js
└── assets/
    └── (images/icons)
```

### External Libraries
- Font Awesome (icons)
- Google Fonts (typography)
- Chart.js (data visualization) - optional
