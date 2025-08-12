# ICS Calendar Generator

## Overview
A full-stack web application for creating and downloading ICS calendar files with a simple form interface. Built with React, Express, TypeScript, and Tailwind CSS. Designed specifically for sports teams and organizations to convert raw schedule data into standard calendar files.

## Project Architecture

### Backend (`server/`)
- **Express API** with TypeScript
- **In-memory storage** using MemStorage class
- **REST endpoints** for CRUD operations on events
- **ICS file generation** with proper formatting
- **Sports schedule parser** that handles Dutch month abbreviations and team formats

### Frontend (`client/src/`)
- **React with TypeScript** and modern hooks
- **TanStack Query** for data fetching and caching
- **React Hook Form** with Zod validation
- **Tailwind CSS** with shadcn/ui components
- **Wouter** for client-side routing

### Shared (`shared/`)
- **Schema definitions** using Zod for type safety
- **TypeScript types** for Events, Calendar, and Sports Schedule data

## Key Features
1. **Sports Schedule Parser**: Converts raw Dutch football schedule data (time, date, teams) into calendar events
2. **Manual Event Creation**: Form-based individual event creation
3. **Real-time Preview**: Live preview of all events before download
4. **ICS File Generation**: Standards-compliant calendar file download
5. **Responsive UI**: Works on desktop and mobile devices

## Data Models
- **Event**: title, startDate, endDate, location, description
- **Sports Schedule**: rawData, teamName, season, location
- **Calendar**: name, description, timezone, prodId

## Recent Changes (2025-01-11)
- Initial project setup with full-stack TypeScript architecture
- Implemented sports schedule parsing for Dutch football data
- Created responsive UI with tabbed interface
- Added real-time event preview and management
- Integrated ICS file generation and download functionality

## User Preferences
- Team-focused: Application designed specifically for sports teams (VV Hoeven example)
- Dutch localization: Support for Dutch month abbreviations (SEP, OKT, NOV, etc.)
- Simple interface: Clean, intuitive UI with minimal complexity
- Real data parsing: Focus on actual schedule data format used by the user

## Technical Decisions
- **Storage**: In-memory storage for simplicity (no database required)
- **File format**: Standard ICS/iCalendar format for maximum compatibility
- **Time handling**: 90-minute default duration for sports events
- **Architecture**: Frontend-heavy with thin API layer
- **Styling**: shadcn/ui + Tailwind for consistent, professional appearance