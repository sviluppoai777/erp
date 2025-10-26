# 📖 ERP Kaizen - Usage Guide

## Quick Start

### Opening the Prototype

1. **Direct File Open** (Simple)
   ```
   Double-click index.html
   ```

2. **Local Server** (Recommended for testing)
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```
   Then open: `http://localhost:8000`

---

## Navigation

### Main Pages

- **Dashboard** (`index.html`) - Main overview page
- **Kanban Board** (`kanban.html`) - Task management board
- *(More pages coming in future phases)*

### Top Bar Features

1. **Logo** - Click to return home
2. **Global Search** - Click or press `Cmd+K`
3. **Notifications** (🔔) - Click to view notifications (3 active)
4. **Quick Actions** (⚡) - Click for quick task creation
5. **Theme Toggle** (🌓) - Switch between light/dark mode
6. **User Menu** - Profile and settings (placeholder)

### Sidebar Navigation

- **Dashboard** - Overview and stats
- **Progetti** - Project management
  - In Corso (5)
  - In Pausa (2)
  - Completati
- **Team** - People, skills, capacity
- **Kaizen** - Continuous improvement tools
- **Workflow** - Kanban, Timeline, RAM Matrix
- **Contenuti** - Content calendar
- **Admin** - Templates and settings

---

## Interactive Features

### Dashboard Interactions

#### Stats Cards
- **Hover** - Cards lift and show shadow
- **Click** - Would navigate to filtered view (not implemented in prototype)

#### Priority Tasks Section
Each task card has action buttons:
- **▶️ Start** - Begin working on task (shows notification)
- **✅ Complete** - Mark as done (animates out with green flash)
- **👁️ Review** - Open review modal (notification only)
- **💬 Comments** - View/add comments (notification only)

#### Project Cards
- **Hover** - Card lifts
- **Progress Bar** - Visual completion percentage
- **Status Indicators**:
  - 🚦 Green/Yellow/Red - Health status
  - ⏱️ -3 giorni / +2 giorni - Schedule status
  - ⚠️ Bottleneck alerts

#### Team Velocity Widget
- Shows current sprint velocity vs. average
- Trend indicator (+10.5% in this case)

#### Waste Detection Widget
- Real-time waste identification
- Clickable suggestions for improvements

### Global Search (Cmd+K)

1. **Open**: Click search bar or press `Cmd+K` (Windows: `Ctrl+K`)
2. **Type**: Start typing to search (fuzzy matching)
3. **Navigate**: Use arrow keys to select results
4. **Open**: Press Enter or click result
5. **Close**: Press `Esc` or click outside

*Search results are demo data in this prototype*

### Notifications Panel

1. **Open**: Click 🔔 icon (shows badge with count)
2. **Filter**: Click filter buttons (Tutte, RAM, Kaizen)
3. **Actions**: 
   - Approva - Approve pending items
   - Rifiuta - Reject with feedback
4. **Close**: Click outside panel

**Notification Types**:
- ⚠️ Urgent - Red border, high priority
- ✅ Success - Green border, completed items
- 💡 Info - Blue border, general updates

### Quick Actions Panel

1. **Open**: Click ⚡ icon
2. **Select Action**:
   - 📊 Nuovo Progetto
   - ✅ Nuovo Task
   - ⏱️ Log Time
   - 💡 Suggerimento Kaizen
   - 📅 Crea Meeting
   - 📝 Nuova Nota
3. **Close**: Click outside or select action

### Theme Toggle

- **Click** 🌓 icon to switch between light/dark mode
- Theme preference is saved to localStorage
- Persists across page reloads

---

## Keyboard Shortcuts

### Essential Shortcuts

| Action | Mac | Windows |
|--------|-----|---------|
| Global Search | `⌘ K` | `Ctrl K` |
| Show Shortcuts | `⌘ /` | `Ctrl /` |
| New Task | `⌘ N` | `Ctrl N` |
| Toggle Sidebar | `⌘ B` | `Ctrl B` |
| Close Modal | `Esc` | `Esc` |

### Navigation Shortcuts

Press `G` followed by:
- `D` - Go to Dashboard
- `P` - Go to Projects
- `K` - Go to Kaizen
- `T` - Go to Team

**Example**: Press `G` then `P` to navigate to Projects

### Viewing All Shortcuts

Press `Cmd/Ctrl + /` to open the shortcuts modal with complete list.

---

## Kanban Board Features

### Board Structure

4 columns with WIP (Work In Progress) limits:
1. **📋 TODO** (12 tasks)
2. **🔄 IN PROGRESS** (8/10 WIP limit)
3. **👀 REVIEW** (5 tasks)
4. **✅ DONE** (45 tasks)

### Card Features

Each Kanban card shows:
- **Tag** - Category (Backend, Frontend, Design, QA)
- **Title** - Task name
- **RAM Roles** - Responsible, Accountable, Consulted
- **Timeline** - Due date and time estimate
- **Priority** - High/Medium/Low with color coding
- **Status** - Active timer, waiting time, completion
- **Actions** - Quick approve/reject buttons

### Card Interactions

- **Hover** - Card lifts and shows shadow
- **Drag** - Click and drag to move between columns (visual only in prototype)
- **Menu (⋮)** - Additional options (placeholder)

### Special Indicators

- 🔴 **Blocking** - Task is blocking others
- ⏱️ **Waiting Time** - How long in current state
- ▶️ **Timer** - Active work timer
- 💬 **Comments** - Number of comments

### Board Stats (Footer)

- **Total Tasks** - 70
- **Completion Rate** - 64%
- **Avg Lead Time** - 2.3 days
- **WIP Usage** - 8 out of 10 limit

---

## RAM Methodology

### Role Definitions

- **R (Responsible)** 🔵
  - Person doing the work
  - Blue badge
  - Gets task notifications
  
- **A (Accountable)** 🟡
  - Person approving the work
  - Orange badge
  - Gets approval requests
  
- **C (Consulted)** 🟣
  - Person providing input
  - Purple badge
  - Gets feedback requests
  
- **I (Informed)** ⚪
  - Person kept updated
  - Gray badge
  - Gets status updates

### In the Interface

RAM roles appear as badges on:
- Task cards in Dashboard
- Kanban cards
- Project views
- Notification filters

---

## Tips & Best Practices

### For Power Users

1. **Learn Keyboard Shortcuts**
   - Press `Cmd/Ctrl + /` to see all shortcuts
   - Use `G + key` for quick navigation
   - `Cmd/Ctrl + K` for instant search

2. **Use Filters**
   - Filter notifications by RAM role
   - Focus on your responsibilities first
   - Check "Need Approval" regularly if you're Accountable

3. **Check Waste Detection**
   - Review daily for bottlenecks
   - Act on suggestions quickly
   - Monitor your context switching

### For Team Leads

1. **Monitor Dashboard Daily**
   - Check bottlenecks (red alerts)
   - Review team velocity trends
   - Address waste detection issues

2. **Use Project Health Indicators**
   - 🚦 Green/Yellow/Red status
   - Schedule variance (ahead/behind)
   - Active bottlenecks section

3. **Track RAM Matrix**
   - Ensure clear responsibilities
   - Avoid approval bottlenecks
   - Balance workload

---

## Testing Responsive Behavior

### Desktop (1920x1080+)
- Full sidebar visible
- 4-column layouts for stats
- All features accessible

### Tablet (768px - 1024px)
- Sidebar collapsed/toggle
- 2-column layouts
- Touch-friendly buttons

### Mobile (< 768px)
- Hidden sidebar (hamburger menu)
- Single column layouts
- Simplified navigation
- Larger touch targets

### Testing Tips

```bash
# Chrome DevTools
Cmd/Ctrl + Shift + M (toggle device toolbar)

# Firefox
Cmd/Ctrl + Shift + M (responsive design mode)

# Safari
Develop > Enter Responsive Design Mode
```

---

## Browser Console

Open browser console (F12) to see:
- Interaction events logged
- Keyboard shortcut hints
- Animation timings
- Debug information

---

## Customization

### Colors

Edit `styles/tokens.css` to change:
- Primary colors
- Success/Warning/Danger colors
- Dark mode palette
- Typography

### Layout

Edit `styles/layout.css` to modify:
- Top bar height
- Sidebar width
- Content max-width
- Grid columns

### Components

Edit `styles/components.css` to customize:
- Button styles
- Card appearances
- Modal designs
- Animations

---

## Known Limitations (Prototype)

This is a **front-end prototype only**:

❌ No backend/database
❌ No real authentication
❌ No data persistence (except theme)
❌ Drag & drop is visual only
❌ Search uses static demo data
❌ Charts are static (no real data)
❌ No form submissions
❌ Navigation placeholders (some links)

✅ All UI/UX patterns demonstrated
✅ Fully responsive
✅ Interactive components
✅ Keyboard shortcuts
✅ Animations & transitions
✅ Dark mode functional

---

## Troubleshooting

### Search not opening
- Check console for errors
- Ensure JavaScript is enabled
- Try hard refresh (Cmd/Ctrl + Shift + R)

### Styles not loading
- Check file paths are correct
- Ensure all CSS files present
- Clear browser cache

### Keyboard shortcuts not working
- Check if another extension is intercepting
- Ensure page has focus (click on page)
- Try in incognito/private mode

### Dark mode not persisting
- Check browser localStorage is enabled
- Not available in private/incognito mode
- Clear localStorage to reset

---

## Performance

### Lighthouse Scores (Target)

- **Performance**: 95+
- **Accessibility**: 90+
- **Best Practices**: 95+
- **SEO**: 90+

### Optimization Features

✅ No external dependencies (fast load)
✅ Inline SVG icons (no requests)
✅ CSS variables (fast theme switch)
✅ Minimal JavaScript (< 5KB)
✅ No images (SVG only)
✅ Efficient animations (GPU accelerated)

---

## Next Steps

To turn this prototype into production:

1. **Backend Integration**
   - REST API or GraphQL
   - Authentication & authorization
   - Real-time updates (WebSockets)

2. **Data Layer**
   - State management (Redux/MobX)
   - Data fetching & caching
   - Offline support

3. **Advanced Features**
   - Real drag & drop (react-beautiful-dnd)
   - Advanced charts (Chart.js/D3)
   - File uploads
   - Collaborative editing

4. **Framework Migration**
   - React/Vue/Svelte
   - TypeScript
   - Build tooling (Vite/Webpack)
   - Testing (Jest/Cypress)

---

## Support

For questions or feedback:
- Review code comments in source files
- Check README.md for architecture
- Open issues for bugs/suggestions

---

**Happy testing!** 🚀

Made with ❤️ for better UX


