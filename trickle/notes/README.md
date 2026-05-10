# Intelligent Hiring Automation Ecosystem (IHAE)

Hackathon MVP build for an AI-powered Recruitment Copilot.

## Core Features
1. **Candidate Portal**: Upload resume, specify current CTC, undergo a simulated AI chat screening, and request an interview schedule.
2. **HR Dashboard**: Manage active job postings, view candidates in a Kanban pipeline, confirm requested schedules, check the **Financial Fit Filter (25-30% hike analysis)**, and view Bias Audit charts.
3. **One-Click Offer**: Mock function to automatically generate offer letters for highly suitable candidates.
4. **Calendar Integration**: HR can mock-connect their Google Calendar to view sync status.

## Architecture
- Multi-Page Application (MPA)
- TailwindCSS for styling (Corporate Enterprise Theme)
- React for UI components (No build step required)
- Chart.js for Bias Audit visualization
- Built-in Trickle Database for persistent data storage

## Navigation
- `/index.html` - Landing Page
- `/login.html` - HR Admin Login
- `/dashboard.html` - HR Admin Dashboard
- `/portal.html` - Candidate Portal

_Note: This is an MVP developed for a hackathon demonstration. Candidate data is fetched from the Trickle Database._
