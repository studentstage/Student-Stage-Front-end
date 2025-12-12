# Student Stage Frontend

A comprehensive educational platform built with React, Vite, and Bootstrap, featuring role-based access control for students, tutors, and administrators.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint

# Preview production build
npm run preview
```

## 📋 Project Overview

**Student Stage** is an educational platform designed to connect students, tutors, and administrators in a collaborative learning environment. The frontend application provides:

- **Role-based access control** (Students, Tutors, Sub-Admins, Super-Admins)
- **Authentication system** with JWT token management
- **Responsive UI** using Bootstrap 5
- **Modular architecture** with clean separation of concerns
- **Comprehensive routing** system with protected routes

## 🎯 Features

### Authentication & Authorization

- ✅ JWT-based authentication
- ✅ Role-based access control
- ✅ Protected routes
- ✅ Token verification and management
- ✅ Login/Registration workflows
- ✅ Password recovery system

### User Roles & Permissions

- **Students**: Access courses, schedule, notifications, profile, and Q&A
- **Tutors**: Manage courses and student interactions
- **Sub-Admins**: Limited administrative access
- **Super-Admins**: Full system control

### UI Components

- ✅ Responsive Bootstrap navbar with hamburger menu
- ✅ Authentication forms (Login, Register, Forgot/Reset Password)
- ✅ Admin dashboard with statistics and user management
- ✅ Profile management interface
- ✅ Question/Answer system
- ✅ Error boundaries and loading states

### Technical Stack

- **Frontend**: React 19.2.0 with Vite
- **Styling**: Bootstrap 5.3.8
- **Routing**: React Router DOM 7.10.1
- **State Management**: React Context API
- **Build Tool**: Vite with Rolldown
- **Linting**: ESLint with React plugins
- **Package Manager**: npm

## 📁 Project Structure

```
src/
├── assets/                  # Images, styles, and static assets
├── Components/              # Reusable UI components
│   ├── admin/               # Admin-specific components
│   ├── auth/                # Authentication components
│   ├── common/              # Shared components (Navbar, Footer, etc.)
│   ├── profile/             # Profile-related components
│   └── questions/           # Question/Answer components
├── Context/                 # React Context providers
├── hooks/                   # Custom React hooks
├── layouts/                 # Layout components
├── pages/                   # Page components
│   ├── admin/               # Admin pages
│   ├── auth/                # Authentication pages
│   ├── guest/               # Public pages
│   └── student/             # Student pages
├── routes/                  # Routing configuration
├── services/                # API services
└── utils/                   # Utility functions
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=https://your-api-endpoint.com
VITE_APP_TITLE=Student Stage
VITE_APP_VERSION=1.0.0
```

### Bootstrap Setup

Bootstrap is configured in `src/main.jsx`:

```jsx
// CSS Import
import "./index.css"; // Contains @import "bootstrap/dist/css/bootstrap.min.css";

// JavaScript Import
import "bootstrap/dist/js/bootstrap.bundle.min.js";
```

## 🛠️ Development

### Available Scripts

| Script            | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start development server with HMR |
| `npm run build`   | Create production build           |
| `npm run lint`    | Run ESLint for code quality       |
| `npm run preview` | Preview production build locally  |

### Code Quality

- **ESLint**: Configured with React-specific rules
- **React Compiler**: Enabled for optimized performance
- **TypeScript**: Recommended for production (see ESLint config)

## 📦 Dependencies

### Production Dependencies

- `@popperjs/core`: ^2.11.8
- `bootstrap`: ^5.3.8
- `lucide-react`: ^0.560.0
- `react`: ^19.2.0
- `react-dom`: ^19.2.0
- `react-router-dom`: ^7.10.1

### Development Dependencies

- `@eslint/js`: ^9.39.1
- `@types/react`: ^19.2.5
- `@types/react-dom`: ^19.2.3
- `@vitejs/plugin-react`: ^5.1.1
- `babel-plugin-react-compiler`: ^1.0.0
- `eslint`: ^9.39.1
- `eslint-plugin-react-hooks`: ^7.0.1
- `eslint-plugin-react-refresh`: ^0.4.24
- `globals`: ^16.5.0
- `vite`: npm:rolldown-vite@7.2.5

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

### Deployment Options

- **Vercel**: Zero-configuration deployment
- **Netlify**: Automatic CI/CD integration
- **GitHub Pages**: Static site hosting
- **Any static hosting**: The build output is self-contained

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -am 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Create a new Pull Request

## 📝 License

[MIT License](LICENSE)

## 📬 Contact

For questions or support, please contact:

- **Project Maintainer**: [Your Name]
- **Email**: [your.email@example.com]
- **GitHub**: [your-github-username]

---

**© 2025 Student Stage. All rights reserved.**
