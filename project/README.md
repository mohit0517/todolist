# TaskFlow - Modern Task Management App

A beautiful, feature-rich task management application built with React, TypeScript, and Supabase. TaskFlow provides a premium user experience with real-time synchronization, analytics, and smooth animations.

## Features

### Core Features
- **Task Management**: Create, edit, delete, and organize tasks with ease
- **Real-time Sync**: Changes sync instantly across all devices using Supabase
- **Smart Filtering**: Filter tasks by Today, This Week, Important, or Completed
- **Categories**: Organize tasks with custom categories and colors
- **Priorities**: Set task priorities (Low, Medium, High) with visual indicators
- **Due Dates**: Set and track task deadlines with overdue indicators
- **Subtasks**: Break down complex tasks into manageable subtasks with progress tracking
- **Drag & Drop**: Reorder tasks with smooth drag-and-drop functionality
- **Search**: Quickly find tasks with real-time search

### Authentication
- **Email/Password**: Secure authentication with Supabase
- **Google Sign-In**: One-click authentication with Google OAuth
- **Protected Routes**: Automatic authentication state management

### UI/UX
- **Dark/Light Mode**: Toggle between themes with smooth transitions
- **Premium Design**: Modern, clean interface inspired by top SaaS products
- **Smooth Animations**: Framer Motion-powered micro-interactions
- **Responsive**: Fully responsive design for mobile, tablet, and desktop
- **Toast Notifications**: Real-time feedback for all actions
- **Loading States**: Elegant loading indicators and skeletons

### Analytics
- **Task Statistics**: Overview of total, completed, pending, and overdue tasks
- **Weekly Charts**: Visual representation of task creation and completion
- **Completion Rate**: Track your productivity with progress indicators
- **Real-time Updates**: Analytics update automatically as tasks change

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Drag & Drop**: @hello-pangea/dnd
- **Charts**: Recharts
- **Date Handling**: date-fns
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 16+ installed
- A Supabase account and project

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. The Supabase credentials are already configured in the `.env` file

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Database Schema

The application uses four main tables:

### tasks
- Stores all task information including title, description, priority, due date, and completion status
- Links to categories and users
- Includes order_index for custom sorting

### categories
- User-defined task categories with custom colors and icons
- Each category belongs to a specific user

### subtasks
- Breakdown of main tasks into smaller actionable items
- Tracks completion status independently

### user_preferences
- Stores user settings like theme preference and default view
- Automatically created when a user signs up

All tables have Row Level Security (RLS) enabled, ensuring users can only access their own data.

## Features Overview

### Task Views
- **All Tasks**: See all your tasks in one place
- **Today**: Focus on tasks due today
- **This Week**: Plan your week ahead
- **Important**: High-priority tasks that need attention
- **Completed**: Review your accomplishments

### Task Properties
- **Title & Description**: Clear task information
- **Priority Levels**: Visual color indicators (Green/Yellow/Red)
- **Due Dates**: Calendar integration with overdue warnings
- **Categories**: Organize with custom labels
- **Subtasks**: Break down complex tasks
- **Progress Tracking**: Visual progress bars for subtasks

### Keyboard Shortcuts
- `Esc`: Close modals and menus
- Click outside: Close dropdowns and menus

## Security

- All data is protected with Row Level Security (RLS)
- Users can only access their own tasks and categories
- Authentication tokens are securely managed by Supabase
- No sensitive data is stored in localStorage

## Performance

- Optimized bundle size with code splitting
- Real-time updates without polling
- Efficient re-renders with React best practices
- Smooth 60fps animations

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome)

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for personal or commercial purposes.
