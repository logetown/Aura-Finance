# 🌟 Aura Finance

Aura Finance is a comprehensive, modern personal finance management and tracking dashboard built with React, Vite, and Tailwind CSS. It provides users with an intuitive interface to manage accounts, track transactions, set budgets, and achieve financial goals, all backed by a lightweight Express.js Node backend.

## 🚀 Features

- **📊 Comprehensive Dashboard**: Get an immediate overview of your financial health, including accounts, recent transactions, and key metrics.
- **💸 Transaction Management**: Effortlessly track income and expenses with automatic large-transaction detection.
- **🎯 Financial Goals & Budgets**: Set precise savings goals and monitor monthly category budgets.
- **📈 Reports & Analytics**: Visualize your spending habits and monthly trends using dynamic charts.
- **🛡️ Admin Panel**: Robust administrative tools for user management, system configuration, maintenance mode toggling, and audit logging.
- **🔒 Authentication**: Secure login and signup flows with role-based access control (User, Super Admin).
- **🎨 Modern UI/UX**: Fully responsive, dark-mode ready interface powered by Tailwind CSS and Framer Motion for smooth, glassmorphism-inspired animations.

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, Framer Motion, Recharts, React Router
- **Backend**: Node.js, Express.js, CORS
- **Storage**: Local JSON-based persistent storage (`database.json`)

## 📦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository** (if not already done):
   ```bash
   git clone https://github.com/logetown/Aura-Finance.git
   cd Aura-Finance
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the Development Server** (Frontend):
   ```bash
   npm run dev
   ```

4. **Start the API Server** (Backend):
   In a separate terminal, run:
   ```bash
   npm run server
   ```
   The API server will run on `http://localhost:5000` and automatically create a `database.json` file for data persistence.

## 📂 Project Structure

```
Aura-Finance/
├── src/
│   ├── components/    # Reusable UI components (Layout, Theme, etc.)
│   ├── pages/         # Application routes (Dashboard, Transactions, Admin, etc.)
│   ├── context/       # React Context providers for global state
│   ├── hooks/         # Custom React hooks
│   ├── App.jsx        # Main application router
│   └── main.jsx       # React entry point
├── server.js          # Express.js backend API server
├── package.json       # Project dependencies and scripts
└── tailwind.config.js # Tailwind CSS configuration
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/logetown/Aura-Finance/issues).

## 📝 License

This project is licensed under the MIT License.
