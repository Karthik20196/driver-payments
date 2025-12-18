# 🚚 Driver Payments Module

A web application to manage driver payments with **Batta (weekly)** and **Salary (monthly)** components, built as part of an interview assessment.
---
## 📌 Problem Overview

Drivers are paid per trip using two components:
- **Batta** – daily expense component, settled weekly
- **Salary** – fixed earning component, settled monthly

Each driver can choose one of the following payment preferences:
- **Batta only**
- **Salary only**
- **Batta + Salary**

Based on the driver’s preference, trip earnings are calculated and stored.  
The system supports weekly and monthly settlements and maintains a complete settlement history.

---

## ✨ Features

- Route-based payment configuration (Batta + Salary per trip)
- Driver payment preferences (Batta / Salary / Both)
- Trip-based earnings calculation
- **Weekly settlement** for Batta payments
- **Monthly settlement** for Salary payments
- Prevention of duplicate settlements
- Settlement history with date and payment breakdown
- Dashboard showing:
  - Pending Batta
  - Pending Salary
  - Per-driver pending amounts

---

## 🛠 Tech Stack

- **Frontend:** React (Vite)
- **Database:** Supabase (PostgreSQL – Free Tier)
- **Hosting:** Vercel (Free Tier)

---

## 🚀 Live Demo

🔗 **Deployed Application**  
https://driver-payments-7kjfs6ohd-karthiks-projects-2a7a6baa.vercel.app

---

## 📂 GitHub Repository

🔗 https://github.com/Karthik20196/driver-payments

---

## 🔐 Authentication

No authentication implemented (as per assessment scope).

---

## 🧠 Business Logic Summary

- **Batta Only Driver**
  - Total trip amount paid as Batta
  - Settled weekly
- **Salary Only Driver**
  - Total trip amount paid as Salary
  - Settled monthly
- **Batta + Salary Driver**
  - Batta and Salary split as per route configuration
  - Batta settled weekly, Salary settled monthly

Settlement flags ensure that earnings are never paid more than once.

---

## ▶️ Run Locally

```bash
git clone https://github.com/Karthik20196/driver-payments.git
cd driver-payments
npm install
npm run dev
