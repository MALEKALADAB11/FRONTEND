# AI Sales Coach Dashboard

A production-ready Angular v21 frontend for an AI-powered automotive sales coaching dashboard.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 9+

### Installation
```bash
npm install
```

### Development Server
```bash
npm start
# Navigate to http://localhost:4200
```

### Build
```bash
npm run build
# Output in dist/ai-sales-coach/
```

### Tests
```bash
npm test
```

## 🏗️ Architecture

### Tech Stack
- **Framework:** Angular v21 (Standalone Components)
- **Reactivity:** Angular Signals
- **Styling:** SCSS with CSS Custom Properties Design Tokens
- **TypeScript:** Strict Mode
- **Testing:** Vitest (via Angular CLI)

### Project Structure
```
src/
├── app/
│   ├── components/          # 13 UI components
│   │   ├── alert-item/
│   │   ├── avatar/
│   │   ├── chat-panel/
│   │   ├── coaching-card/
│   │   ├── dashboard-layout/
│   │   ├── kpi-card/
│   │   ├── kpi-mini/
│   │   ├── performance-table/
│   │   ├── product-card/
│   │   ├── progress-bar/
│   │   ├── sidebar/
│   │   ├── status-badge/
│   │   └── top-nav/
│   ├── models/              # TypeScript interfaces
│   │   ├── advisor.model.ts
│   │   ├── alert.model.ts
│   │   ├── coaching.model.ts
│   │   ├── kpi.model.ts
│   │   ├── product.model.ts
│   │   └── team-member.model.ts
│   └── services/            # 5 signal-based services
│       ├── advisor.service.ts
│       ├── coaching.service.ts
│       ├── dashboard.service.ts
│       ├── product.service.ts
│       └── theme.service.ts
└── styles/                  # Design system
    ├── _animations.scss
    ├── _responsive.scss
    └── _tokens.scss
```

## 🎨 Design System

### Color Palette
| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | `#dc2626` | Actions, highlights |
| `--color-primary-dark` | `#b91c1c` | Headers |
| `--color-success` | `#059669` | Positive metrics |
| `--color-warning` | `#d97706` | Caution states |
| `--color-purple` | `#7c3aed` | Special features |

### Typography
- **UI Text:** Plus Jakarta Sans
- **Data/Metrics:** JetBrains Mono

## 📦 Components

| Component | Description |
|-----------|-------------|
| `TopNavComponent` | Red gradient navigation bar with store badge |
| `SidebarComponent` | Advisor profile + KPI strip + coaching cards |
| `KpiCardComponent` | Metric cards with trend indicators |
| `CoachingCardComponent` | AI suggestions with audit scores |
| `ProductCardComponent` | Product recommendation cards |
| `PerformanceTableComponent` | Team rankings with progress bars |
| `AlertItemComponent` | Notification items (urgent/warning/info) |
| `ProgressBarComponent` | Styled progress indicators |
| `StatusBadgeComponent` | Status badges (online/offline/pending) |
| `AvatarComponent` | User avatars with gradient backgrounds |
| `KpiMiniComponent` | Compact KPI indicators |
| `ChatPanelComponent` | AI coaching chat interface |
| `DashboardLayoutComponent` | Main 2-column responsive layout |

## ♿ Accessibility
- WCAG 2.1 AA compliant
- Semantic HTML (nav, main, section, article)
- ARIA labels and roles throughout
- Keyboard navigable
- Screen reader friendly status indicators

## 📱 Responsive Design
- Mobile-first approach
- Breakpoints: 320px, 768px, 1024px, 1280px
- Collapsible sidebar on mobile
- Fluid grid layouts
