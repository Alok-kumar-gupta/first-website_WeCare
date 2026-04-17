# WeCare Hospital Management System

A modern, full-stack hospital management web application built with React, TypeScript, Tailwind CSS, and Firebase.

## Features

- **Patient Portal**: Online appointment booking system.
- **Admin Dashboard**: Real-time management of bookings, patient records, and status updates.
- **Secure Authentication**: Google Login and Email/Password support via Firebase Auth.
- **Real-time Database**: Live updates using Firestore.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop.
- **CSV Export**: Export booking data for offline analysis.

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide Icons, Framer Motion.
- **Backend/Database**: Firebase (Firestore, Auth).
- **Language**: TypeScript.

## Getting Started Locally

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd wecare-hospital
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   Create a `.env` file based on `.env.example` and add your Firebase credentials.

4. **Run Development Server**:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

## Firebase Configuration

This app requires a Firebase project. You should set up:
1. **Firestore Database** in your preferred region.
2. **Firebase Authentication** with Google and Email providers enabled.
3. Update `firebase-applet-config.json` (or your environment variables) with your project details.

## Security Rules

Deploy the `firestore.rules` included in this repository to your Firebase project to ensure data security.

## License

MIT
