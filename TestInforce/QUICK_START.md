# Quick Start Guide

This guide will help you get both the backend and frontend running quickly.

## Prerequisites

- .NET 8.0 SDK
- Node.js v16+ and npm
- SQL Server (Express or LocalDB is fine)

## Step 1: Setup Backend

1. **Navigate to the backend directory**:
   ```bash
   cd TestInforce
   ```

2. **Restore NuGet packages**:
   ```bash
   dotnet restore
   ```

3. **Update database connection** (if needed):
   Edit `appsettings.json` and update the connection string:
   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=UrlShortenerDb;Trusted_Connection=True;MultipleActiveResultSets=true"
   }
   ```

4. **Apply database migrations**:
   ```bash
   dotnet ef database update
   ```

5. **Run the backend**:
   ```bash
   dotnet run
   ```

   The backend should start on `https://localhost:5001` or `http://localhost:5000`

## Step 2: Setup Frontend

1. **Open a new terminal** and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. **Install npm dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

   The frontend should start on `http://localhost:5173`

## Step 3: Test the Application

1. **Open your browser** and go to: `http://localhost:5173`

2. **Login with test accounts**:
   - **Admin**: `admin@test.com` / `Admin123!`
   - **User**: `user@test.com` / `User123!`

3. **Try the features**:
   - Add a new URL
   - View URL details
   - Delete URLs (test permissions)
   - Edit About page (as admin)

## Common Issues

### Backend not starting
- Check if SQL Server is running
- Verify connection string in `appsettings.json`
- Run `dotnet ef database update` to apply migrations

### Frontend CORS errors
- Ensure backend is running on port 5000 or 5001
- Check CORS configuration in `Program.cs` (should allow http://localhost:5173)

### "Network Error" in frontend
- Verify backend API is accessible at `http://localhost:5000/api`
- Check firewall settings

### Login not working
- Clear browser localStorage
- Verify JWT settings in `appsettings.json`
- Check that database was seeded with test users

## Architecture Overview

### Backend (ASP.NET Core)
- JWT Authentication
- Entity Framework Core
- SQL Server
- RESTful API

### Frontend (React)
- React 18
- React Router v6
- Axios for API calls
- Context API for state management
- Vite as build tool

## API Endpoints

All endpoints are prefixed with `/api`

- **Auth**: `POST /auth/login`
- **ShortUrls**: 
  - `GET /shorturls` - Get all
  - `POST /shorturls` - Create (auth required)
  - `GET /shorturls/{id}` - Get by ID
  - `DELETE /shorturls/{id}` - Delete (auth required)
- **About**:
  - `GET /about` - Get description
  - `POST /about` - Update (admin only)

## Next Steps

1. Test all features with both Admin and User accounts
2. Try creating duplicate URLs (should show error)
3. Test real-time updates (open two browser windows)
4. Test the About page editing (admin only)
5. Explore the code structure and patterns used

Enjoy! 🎉
