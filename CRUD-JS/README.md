# 🎫 Ticket Management System — Riwi

A **Single Page Application (SPA)** for managing technical support tickets, featuring Role-Based Access Control (RBAC) to ensure each user type only accesses what they're authorized to see and do.

---

## 📝 Overview

The system supports three roles — **Administrator**, **Technician**, and **Client** — each with tailored dashboards and permissions. The application is built with a modular architecture that cleanly separates business logic (services) from the UI (views), with navigation handled by a custom hash-based router.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | JavaScript (ES6+), Tailwind CSS |
| API Simulation | `json-server` (two independent instances) |
| HTTP Client | Axios |
| Session Management | LocalStorage API |
| Architecture | Single Page Application (SPA) |

---

## 🚀 Getting Started

### 1. Clone or extract the project

```bash
git clone https://github.com/JromeroRodriguez/CRUD-JS.git

```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the services

Open **three separate terminals** and run each command:

**Terminal 1 — Authentication Server (Port 3001)**
```bash
npm run auth
```

**Terminal 2 — Data Server (Port 3002)**
```bash
npm run data
```

**Terminal 3 — Frontend Dev Server**
```bash
npm run dev
```

### 4. Open the app

Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Project Structure

```
/
├── auth-db.json            # Authentication database (users & roles)
├── data-db.json            # Application data (tickets & technicians)
├── index.html              # Main entry point
├── package.json            # Scripts and dependencies
└── src/
    ├── config/
    │   └── api.js          # API base URLs and configuration
    ├── middleware/
    │   └── authGuard.js    # Route protection and role validation
    ├── router/
    │   └── router.js       # Hash-based SPA routing logic
    ├── services/
    │   ├── authService.js  # Login, Register, and Logout logic
    │   ├── ticketService.js# CRUD operations for tickets
    │   ├── userService.js  # User and client management
    │   └── idleTimeout.js  # Session inactivity monitoring
    ├── utils/
    │   └── session.js      # LocalStorage wrapper for session persistence
    └── views/
        ├── adminView.js    # Admin dashboard
        ├── tecnicoView.js  # Technician dashboard
        ├── clienteView.js  # Client dashboard
        ├── loginView.js    # Login screen
        └── registerView.js # Registration screen
```

---

## 👥 Role Permissions

### 🔑 Administrator (`admin`)

- **Global visibility** — sees all tickets regardless of assigned technician or client.
- **Full CRUD** — can create, edit, and delete any ticket.
- **Technician assignment** — the only role that can assign a technician to a ticket.
- **Status control** — can update statuses: `Assigned`, `In Process`, `Solved`.

### 🔧 Technician (`tecnico`)

- **Filtered visibility** — only sees tickets assigned to them.
- **Self-management** — can create tickets (auto-assigned to themselves).
- **Status updates** — can change the status of their own tickets to report progress.
- **Restriction** — cannot assign technicians to other tickets.

### 👤 Client (`cliente`)

- **Personal visibility** — only sees their own tickets.
- **Reporting** — can create new support tickets.
- **Conditional editing** — can edit a ticket only if it has not been assigned yet, or if the case is closed.

---

## ⚙️ Technical Decisions

### SPA Architecture
Hash-based routing provides fluid navigation without full page reloads, delivering a seamless user experience across all role dashboards.

### Dual API Servers
Authentication (port `3001`) and application data (port `3002`) run as separate `json-server` instances, simulating a real-world microservices environment.

### Idle Timeout
A global event listener monitors user activity (`mousemove`, `keydown`, etc.) and automatically logs out the user after **5 minutes of inactivity**, improving security.

### Modular Services
Business logic is extracted into dedicated service modules (`ticketService`, `authService`, etc.), keeping the codebase reusable, testable, and easy to maintain.

---

## 📄 License

This project was developed as part of the **Riwi** training program.
