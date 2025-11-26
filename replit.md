# Stytch B2B Authentication Portal

## Overview
A React + TypeScript + Vite frontend application that provides B2B authentication using Stytch. This portal includes user login, signup, password reset, organization management, and OAuth integration.

## Project Structure
- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Authentication**: Stytch B2B SDK
- **Routing**: React Router DOM
- **Styling**: CSS with custom styles

## Key Features
- Email/password authentication
- OAuth login (Google, Microsoft, GitHub, Slack, HubSpot)
- Magic link authentication
- Password reset functionality
- Organization discovery and creation
- Multi-organization support
- Protected and public route management

## Architecture
This is a pure frontend application with no backend component. All authentication is handled through the Stytch B2B SDK.

### Key Components
- **Login**: Email/password and OAuth login
- **Signup**: Account creation via magic links
- **Dashboard**: Protected route showing user organizations
- **SelectOrganization**: Organization selection after authentication
- **CreateOrganization**: New organization creation
- **Authenticate**: OAuth and magic link callback handler
- **RequestPasswordReset**: Initiate password reset flow
- **ResetPassword**: Complete password reset

### Authentication Flow
1. User authenticates via email/password, OAuth, or magic link
2. Stytch returns discovered organizations
3. User selects existing organization or creates new one
4. Session is established and user accesses dashboard

## Setup Instructions

### Required Environment Variables
Set the following environment variable in the Secrets tab:

- `VITE_STYTCH_PUBLIC_TOKEN` - Your Stytch B2B public token from the Stytch dashboard

### Stytch Domain Configuration
After deploying, you must add your Replit domain to the Stytch SDK configuration:
1. Go to https://stytch.com/dashboard/sdk-configuration
2. Add your Replit app domain (e.g., `your-app.replit.app`) as an allowed domain
3. This is required for the Stytch SDK to work properly

### Development
The application runs on port 5000 configured for Replit's proxy environment:
- Host: 0.0.0.0
- Port: 5000
- HMR configured for WSS proxy

### Running the Application
```bash
npm install
npm run dev
```

## Configuration Notes
- Vite is configured to accept all hosts (required for Replit proxy)
- HMR (Hot Module Replacement) uses WSS protocol through Replit's proxy
- Environment variables must be prefixed with `VITE_` to be accessible

## Recent Changes
- **2024-11-26**: Initial import and Replit environment setup
  - Configured Vite for Replit proxy (0.0.0.0:5000)
  - Added .env support and .env.example
  - Updated .gitignore for environment files
  - Set up workflow for development server

## Dependencies
### Core
- React 19.2.0
- React Router DOM 7.9.6
- Stytch React SDK 19.15.2
- Stytch Vanilla JS SDK 5.41.1

### Development
- Vite 7.2.4
- TypeScript 5.9.3
- ESLint with React plugins

## User Preferences
None configured yet.
