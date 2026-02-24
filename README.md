<div align="center">

# 🫁 LungCare
## Respiratory Health & Smoking Cessation Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Made with React](https://img.shields.io/badge/Made%20with-React-61DAFB?logo=react)](https://react.dev)
[![Built with Vite](https://img.shields.io/badge/Built%20with-Vite-646CFF?logo=vite)](https://vitejs.dev)
[![Node.js Version](https://img.shields.io/badge/Node.js-v16%2B-339933?logo=node.js)](https://nodejs.org/)

---

**Empowering Better Lung Health Decisions**

A comprehensive, user-centric web application designed to promote lung health awareness, support smoking cessation goals, and foster community engagement. LungCare provides evidence-based education, interactive health assessment tools, and professional healthcare resources.

[🚀 Quick Start](#-installation) • [✨ Features](#-features) • [🛠️ Tech Stack](#-tech-stack) • [📖 Documentation](#-documentation) • [🤝 Contributing](#-contributing)

</div>

---

## 📋 Table of Contents

- [Quick Start](#-quick-start)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Project Structure](#-project-structure)
- [Available Scripts](#-available-scripts)
- [Authentication](#-authentication)
- [Usage Guide](#-usage-guide)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)
- [Support](#-support)

---

## 🚀 Quick Start

Get LungCare up and running in minutes:

```bash
# Clone the repository
git clone <repository-url>
cd LungCare

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will automatically open at **[http://localhost:5173](http://localhost:5173)** with live reload enabled.

**Default Test Credentials:**
- 👨‍💼 Admin: `admin@lungcare.com` / `admin123`
- 👤 User: `user@lungcare.com` / `123`

---

## 🌟 Features

### User Features

**Health Assessment & Monitoring**
- 🚬 **Smoking Counter** - Track daily smoking habits and visualize progress toward smoking cessation goals
- 🩺 **Cancer Risk Assessment** - Personalized lung cancer risk evaluation based on comprehensive health factors
- 💉 **Nicotine Dependency Test** - Scientific assessment of nicotine dependence levels
- 📊 **Health Dashboard** - Centralized view of your health metrics and progress

**Education & Resources**
- 📚 **Smoking Awareness** - Evidence-based articles and facts about smoking health impacts
- 🧠 **Lung Health Myths** - Debunk common misconceptions about respiratory health
- 📖 **Lung Awareness Hub** - Comprehensive educational content on lung diseases and prevention
- 🎓 **Quit Smoking Programs** - Structured, evidence-based cessation strategies and support
- 🫁 **3D Body Model** - Interactive anatomical visualization for in-depth lung health education

**Community & Support**
- 👥 **Community Forum** - Connect with others on similar health journeys and share experiences
- ⭐ **Success Stories** - Read inspiring testimonials from users who successfully quit smoking
- 🏥 **Doctor & Hospital Finder** - Locate specialized healthcare professionals and medical facilities

**Account Management**
- 👤 **User Profile** - Personalized user accounts with comprehensive health information
- 🔐 **Secure Authentication** - User registration, login, and password recovery
- 📱 **Responsive Design** - Seamless experience across desktop, tablet, and mobile devices

### Administrator Features

- 📊 **Admin Dashboard** - Comprehensive management center for content and users
- 👨‍⚕️ **Doctor Management** - Add, update, and manage healthcare provider profiles and credentials
- 🏥 **Hospital Management** - Maintain hospital information and healthcare facility details
- ⭐ **Success Stories Management** - Curate and moderate user testimonials and success stories
- 📈 **Analytics & Reporting** - Monitor user engagement and platform metrics

---

## 🛠️ Tech Stack

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| **Framework** | React | 19.2.0 | Modern UI with hooks & concurrent features |
| **Build Tool** | Vite | 8.0.0 | Lightning-fast build with HMR |
| **Routing** | React Router DOM | 7.13.0 | Client-side routing & navigation |
| **UI Components** | React Bootstrap | 2.10.10 | Responsive component library |
| **CSS Framework** | Bootstrap | 5.3.8 | Grid system & utilities |
| **HTTP Client** | Axios | 1.13.5 | Promise-based API requests |
| **Icons** | Lucide React | 0.564.0 | Beautiful icon set |
| **Notifications** | SweetAlert2 | 11.26.18 | Enhanced dialogs & alerts |
| **Code Quality** | ESLint | 9.39.1 | Linting & consistency |

**Architecture Highlights:**
- ✅ Component-based architecture for reusability
- ✅ Context API for state management
- ✅ Service-oriented API communication
- ✅ Responsive design (mobile-first)
- ✅ Hot Module Replacement (HMR) for fast development

---

## 📋 Prerequisites

Ensure you have the following installed on your system:

| Requirement | Version | Installation |
|-------------|---------|--------------|
| **Node.js** | v16 or higher | [Download](https://nodejs.org/) |
| **npm** | v8 or higher | Included with Node.js |
| **Git** | Latest | [Download](https://git-scm.com/) |

**Verify your installations:**
```bash
node --version    # v16.0.0 or higher
npm --version     # v8.0.0 or higher
git --version     # git version 2.x.x
```

---

## 🚀 Installation

### Step 1: Clone the Repository

```bash
git clone <repository-url> LungCare
cd LungCare
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all packages specified in `package.json` and generates `package-lock.json`.

### Step 3: Environment Configuration (Optional)

Create a `.env` file in the project root:

```env
# API Configuration
VITE_API_URL=http://localhost:3000/api

# App Configuration
VITE_APP_NAME=LungCare
```

### Step 4: Start Development Server

```bash
npm run dev
```

✅ **Success!** The application opens automatically at **[http://localhost:5173](http://localhost:5173)**

Features:
- 🔄 Hot Module Replacement (HMR) - See changes instantly
- 🚀 Fast refresh - Code updates without page reload

---

## 📦 Project Structure

```
LungCare/
├── public/                      # Static assets
├── src/
│   ├── components/              # Reusable React components
│   │   ├── Navbar.jsx          # Main navigation component
│   │   ├── Footer.jsx          # Footer component
│   │   ├── AdminNavbar.jsx      # Admin navigation
│   │   ├── AdminFooter.jsx      # Admin footer
│   │   ├── Hero.jsx            # Landing page hero section
│   │   ├── BodyModel.jsx       # 3D body model visualization
│   │   ├── Education.jsx       # Education section
│   │   ├── HealthTools.jsx     # Health tools component
│   │   ├── AboutUs.jsx         # About page
│   │   └── Seminars.jsx        # Seminars listing
│   │
│   ├── pages/                   # Full page components (organized by role)
│   │   ├── admin/              # Administrator pages
│   │   │   ├── AdminHome.jsx
│   │   │   ├── DoctorsManagement.jsx
│   │   │   ├── HospitalsManagement.jsx
│   │   │   └── StoriesManagement.jsx
│   │   │
│   │   ├── auth/               # Authentication pages
│   │   │   ├── Login.jsx
│   │   │   ├── SignUp.jsx
│   │   │   └── ForgotPassword.jsx
│   │   │
│   │   ├── guest/              # Public-facing pages
│   │   │   └── LandingPage.jsx
│   │   │
│   │   └── user/               # Authenticated user dashboard pages
│   │       ├── Profile.jsx
│   │       ├── SmokingCounter.jsx
│   │       ├── CancerRisk.jsx
│   │       ├── NicotineTest.jsx
│   │       ├── QuitSmokingPrograms.jsx
│   │       ├── SmokingAwareness.jsx
│   │       ├── SmokingMyths.jsx
│   │       ├── LungAwareness.jsx
│   │       ├── HealthTools.jsx
│   │       ├── DoctorsAndCenters.jsx
│   │       ├── Community.jsx
│   │       └── BModel.jsx
│   │
│   ├── services/                # API calls and business logic
│   ├── context/                 # React Context for global state management
│   ├── assets/                  # Images, icons, and static files
│   ├── App.jsx                  # Root component
│   ├── App.css                  # Global application styles
│   ├── main.jsx                 # Application entry point
│   └── index.css                # Global base styles
│
├── index.html                   # HTML template
├── vite.config.js               # Vite configuration
├── eslint.config.js             # ESLint configuration
├── package.json                 # Project dependencies
├── package-lock.json            # Dependency lock file
└── README.md                    # This file
```

---

## 📜 Available Scripts

### Development Environment

**Start Development Server**
```bash
npm run dev
```
Launches Vite dev server with Hot Module Replacement (HMR)
- 📍 Access at: http://localhost:5173
- 🔄 Auto-reload on file changes
- ⚡ Instant compilation

### Production Build

**Build for Production**
```bash
npm run build
```
Creates optimized production build in `dist/` directory
- 📦 Minified & optimized code
- 🗜️ Reduced bundle size
- ✨ Ready for deployment

**Preview Production Build**
```bash
npm run preview
```
Test production build locally before deployment
- 📍 Access at: http://localhost:4173
- ✅ Simulates production environment

### Code Quality

**Check Code with ESLint**
```bash
npm run lint
```
Identify code quality issues and style violations

**Auto-fix Code Issues**
```bash
npm run lint -- --fix
```
Automatically correct fixable ESLint issues

---

## 🔐 Authentication & Test Accounts

The application uses **role-based authentication (RBAC)** with two default test accounts for development:

### 👨‍💼 Administrator Account

| Field | Value |
|-------|-------|
| **Email** | `admin@lungcare.com` |
| **Password** | `admin123` |
| **Role** | Administrator |
| **Access** | Admin dashboard, content management |

### 👤 Regular User Account

| Field | Value |
|-------|-------|
| **Email** | `user@lungcare.com` |
| **Password** | `123` |
| **Role** | User |
| **Access** | User dashboard, health tools |

> ⚠️ **Security Notice:** These are development credentials only. Use strong, unique credentials for production environments.

---

## 🎯 Usage Guide

### For New Users

1. **Visit the Landing Page** - Explore LungCare's features and benefits
2. **Sign Up** - Create a new account or use test credentials to explore
3. **Complete Your Profile** - Add health information for personalized recommendations
4. **Explore the Dashboard** - Navigate health tools and educational resources
5. **Take Assessments** - Complete the Nicotine Test and Cancer Risk Assessment
6. **Track Progress** - Use the Smoking Counter to monitor your journey
7. **Connect with Community** - Join forums and read success stories for motivation

### For Current Users

- **Update Profile** - Keep your health information current
- **Monitor Smoking Habits** - Use the counter to track daily progress
- **Review Educational Content** - Stay informed about lung health
- **Find Healthcare Services** - Use the Doctor & Hospital Finder
- **Share Your Story** - Submit your success story to inspire others

### For Administrators

1. **Access Admin Dashboard** - Log in with admin credentials
2. **Manage Doctors** - Add, edit, or remove healthcare provider profiles
3. **Manage Hospitals** - Update healthcare facility information
4. **Review Stories** - Moderate and publish user success stories
5. **Monitor Platform** - View analytics and user engagement metrics

---

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

This generates an optimized `dist/` folder ready for hosting.

### Recommended Hosting Platforms

| Platform | Best For | Setup Time | Cost |
|----------|----------|-----------|------|
| **Vercel** | React apps | ~2 min | Free tier available |
| **Netlify** | Static sites | ~3 min | Free tier available |
| **GitHub Pages** | Public projects | ~5 min | Free |
| **AWS S3 + CloudFront** | High traffic | ~10 min | Pay-as-you-go |
| **Heroku** | Full-stack | ~5 min | Paid only |

### Environment Configuration for Production

Create `.env.production` file:

```env
VITE_API_URL=https://api.yourproductiondomain.com
VITE_APP_NAME=LungCare
```

### Quick Deployment Examples

**Vercel (Recommended)**
```bash
npm install -g vercel
vercel --prod
```

**Netlify**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

**GitHub Pages**
```bash
npm run build
# Push dist/ folder to gh-pages branch
```

---

## 🤝 Contributing

We welcome contributions from developers of all skill levels! Here's how to contribute:

### Development Workflow

```bash
# 1. Fork the repository

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/LungCare.git
cd LungCare

# 3. Create a feature branch
git checkout -b feature/YourFeatureName

# 4. Make your changes and test
npm run lint -- --fix

# 5. Commit your work
git commit -m "feat: Add YourFeatureName"

# 6. Push to your branch
git push origin feature/YourFeatureName

# 7. Open a Pull Request
```

### Contribution Guidelines

✅ **Do:**
- Write meaningful, atomic commit messages
- Follow the existing code style (ESLint enforces this)
- Test your changes thoroughly
- Update documentation as needed
- Keep pull requests focused on single features

❌ **Don't:**
- Make unrelated changes in one PR
- Commit without linting (`npm run lint -- --fix`)
- Forget to update documentation
- Push directly to main branch

### Reporting Issues

Found a bug or have a feature request?
1. Check if it's already reported
2. Create a detailed GitHub issue
3. Include steps to reproduce (for bugs)
4. Provide example code if applicable

---

## 📄 License

This project is licensed under the **MIT License**. You are free to use, modify, and distribute this software in accordance with the license terms. See the `LICENSE` file for complete details.

---

## 📞 Support & Contact

### Getting Help

| Channel | Use For | Response Time |
|---------|---------|----------------|
| **GitHub Issues** | Bugs, Features | 24-48 hours |
| **Documentation** | General questions | Self-service |
| **Code Comments** | Understanding code | N/A |

### Contact Information

- 📧 **Email:** support@lungcare.com
- 🌐 **Website:** www.lungcare.com
- 💻 **GitHub:** [github.com/yourusername/LungCare](https://github.com/yourusername/LungCare)

### Frequently Asked Questions

**Q: How do I set up the API backend?**
A: Update `VITE_API_URL` in your `.env` file and ensure your API server is running.

**Q: Can I use LungCare as a template?**
A: Yes! The MIT License permits commercial and private use with proper attribution.

**Q: How do I reset a test account password?**
A: Use the "Forgot Password" feature or modify credentials in your backend database.

**Q: What Node.js version should I use?**
A: Node.js v16 or higher. We recommend the latest LTS version.

---

## 📄 License

This project is licensed under the **MIT License**. You are free to:
- ✅ Use the software for any purpose
- ✅ Modify and distribute it
- ✅ Include it in proprietary applications

See the [LICENSE](LICENSE) file for complete details.

---

## 🙏 Acknowledgments

### Technologies
- [React](https://react.dev) - UI framework
- [Vite](https://vitejs.dev) - Build tool
- [Bootstrap](https://getbootstrap.com/) - CSS framework
- [Axios](https://axios-http.com/) - HTTP client

### Community
- Contributors and bug reporters
- Lung health organizations
- Open-source community

---

<div align="center">

## ❤️ Health is Wealth

**LungCare** - Empowering Better Lung Health Decisions

Made with ❤️ for respiratory wellness

[⬆ Back to Top](#-lungcare)

</div>
