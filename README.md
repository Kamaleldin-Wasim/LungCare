# LungCare - Comprehensive Lung Health & Cessation Platform

LungCare is a premium healthcare SaaS application designed to empower individuals on their journey toward better respiratory health. By combining advanced tracking tools, clinical visualizations, and community support, LungCare provides a holistic approach to smoking cessation and lung disease awareness.

## 🚀 Project Overview

LungCare serves as a digital companion for users looking to monitor their lung health, understand the risks associated with smoking, and access professional medical resources. The platform bridges the gap between patient awareness and clinical guidance through interactive modules and data-driven insights.

---

## ✨ Key Features

### 🔐 Authentication & Security
- **Secure Access**: Full authentication system including Login, Sign Up, and Forgot Password functionality.
- **Role-Based Access Control**: Separate interfaces and permissions for regular users and administrative staff.

### 📊 Health Tracking & Assessment
- **Smoking Counter**: Real-time tracking of cigarette consumption to monitor habits and progress.
- **Nicotine Dependence Test**: Clinical assessment tool to evaluate addiction levels and provide tailored advice.
- **Cancer Risk Analysis**: Data-driven risk assessment module based on user habits and health metrics.

### 🫁 Medical Visualization (BModel)
- **Clinical Respiratory Analysis**: An interactive simulation module (BModel) that visualizes the physiological differences between healthy and smoke-impacted lungs.
- **Biological Metrics**: Detailed insights into cellular regeneration, oxygen saturation, and vascular resilience.
- **Healing Timeline**: Visual representation of the body's recovery milestones after cessation.

### 📚 Awareness & Education
- **Knowledge Base**: Dedicated sections for Smoking Awareness, Lung Cancer information, and "Myths vs. Facts" to debunk common misconceptions.
- **Educational Objective**: Content designed to illustrate anatomical changes at both cellular and systemic levels.

### 🤝 Community & Resources
- **Support Network**: A community module for user interaction and shared experiences.
- **Provider Directory**: A comprehensive list of Doctors and Healthcare Centers specialized in respiratory care.
- **Cessation Programs**: Access to structured "Quit Smoking" programs and resources.

### 🛠️ Admin Dashboard
- **Healthcare Management**: Tools for administrators to manage doctors, hospitals, and specialized centers.
- **Content Moderation**: Management of educational stories and community content to ensure high-quality information.

---

## 🛠️ Tech Stack

- **Core Framework**: [React.js](https://reactjs.org/) (built with [Vite](https://vitejs.dev/))
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **State Management**: React Context API (AuthContext)
- **Styling & UI**: 
  - [Bootstrap 5](https://getbootstrap.com/) (Layout and base components)
  - Vanilla CSS / In-line dynamic styling
  - [Lucide React](https://lucide.dev/) (Premium iconography)
- **Icons**: Lucide React

---

## 📂 Project Structure

```text
src/
├── assets/             # Static assets (images, icons)
├── components/         # Reusable UI components (Navbar, Footer, Admin layouts)
├── context/            # Global state management (Authentication)
├── pages/
│   ├── admin/          # Management dashboards (Doctors, Hospitals, Stories)
│   ├── auth/           # Login, Sign Up, Password Recovery
│   ├── guest/          # Public-facing Landing Page
│   └── user/           # Core features (BModel, Counter, Risk Assessment, etc.)
├── services/           # API integration and logic
├── App.jsx             # Main routing and application layout
└── main.jsx            # Entry point
```

---

## 🛣️ Routing Overview

The application follows a structured user flow:

1.  **Guest Flow**: `Landing Page` → `Login/SignUp`.
2.  **User Flow**: `Dashboard (Profile)` → `Health Tools (Counter, Risk, BModel)` → `Resources (Doctors, Programs)`.
3.  **Admin Flow**: `Admin Home` → `Management Modules (Doctors, Hospitals, Stories)`.

### Main Routes:
- `/`: Public Landing Page.
- `/login` / `/signup`: Authentication.
- `/profile`: User Central Dashboard.
- `/smoking-counter`: Habit tracking.
- `/bmodel`: Interactive lung visualization.
- `/cancer-risk`: Personalized risk assessment.
- `/education/*`: Public awareness and education.
- `/admin`: Restricted administrative dashboard.

---

## ⚙️ Setup Instructions

To run this project locally, follow these steps:

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/Kamaleldin-Wasim/LungCare.git
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Start the development server**:
    ```bash
    npm run dev
    ```
4.  **Build for production**:
    ```bash
    npm run build
    ```

---

## 📝 Notes

- **Architecture**: The project is built as a modern Single Page Application (SPA) using React.
- **Design System**: Uses a custom theme-based design system (defined in `theme.js`) combined with Bootstrap's responsive grid.
- **Medical Disclaimer**: This application is for educational and tracking purposes. It is not a substitute for professional medical advice, diagnosis, or treatment.
