# URL Shortener - React Frontend

Modern React frontend for the URL Shortener application built for INFORCE .NET Task.

## 🚀 Features

- **User Authentication**: JWT-based login system with Admin and User roles
- **URL Management**: Create, view, and delete shortened URLs
- **Real-time Updates**: All changes reflect immediately without page reload
- **Role-based Access Control**:
  - Anonymous users: View URLs table only
  - Regular users: Create URLs, view details, delete own URLs
  - Admin users: Full access including editing About page and deleting all URLs
- **Responsive Design**: Clean, modern UI that works on all devices
- **Copy to Clipboard**: Easy copying of shortened URLs

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `http://localhost:5000`

## 🛠️ Installation

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## 🎯 Running the Application

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Open your browser**:
   Navigate to `http://localhost:5173`

## 🔐 Test Accounts

Default test accounts (configured in backend):

- **Admin**: 
  - Email: `admin@test.com`
  - Password: `Admin123!`

- **Regular User**:
  - Email: `user@test.com`
  - Password: `User123!`

## 📁 Project Structure

```
frontend/
├── public/               # Static assets
├── src/
│   ├── components/       # Reusable components
│   │   └── Layout.jsx    # Main layout with navigation
│   ├── contexts/         # React contexts
│   │   └── AuthContext.jsx  # Authentication state management
│   ├── pages/            # Page components
│   │   ├── Login.jsx     # Login page
│   │   ├── ShortUrls.jsx # Main table view with CRUD
│   │   ├── ShortUrlInfo.jsx  # URL details page
│   │   └── About.jsx     # About page with editable description
│   ├── services/         # API services
│   │   └── api.js        # Axios configuration and API calls
│   ├── App.jsx           # Main app component with routing
│   ├── main.jsx          # Application entry point
│   └── index.css         # Global styles
├── index.html            # HTML template
├── package.json          # Dependencies and scripts
└── vite.config.js        # Vite configuration
```

## 🔌 API Endpoints

The frontend connects to the following backend endpoints:

### Authentication
- `POST /api/auth/login` - User login

### Short URLs
- `GET /api/shorturls` - Get all URLs
- `POST /api/shorturls` - Create new short URL (authenticated)
- `GET /api/shorturls/{id}` - Get URL details (authenticated)
- `DELETE /api/shorturls/{id}` - Delete URL (authenticated, owner or admin)

### About
- `GET /api/about` - Get about description
- `POST /api/about` - Update description (admin only)

## 🎨 Features by View

### Login View
- Email and password authentication
- JWT token storage
- Error handling
- Test account information displayed

### Short URLs Table View
- Display all URLs with original and shortened versions
- Add new URL section (authenticated users only)
- Delete functionality (users can delete own URLs, admin can delete all)
- View details button
- Copy short URL to clipboard
- Real-time updates without page reload
- Duplicate URL error handling

### Short URL Info View
- Detailed information about a specific URL
- Shows: ID, Original URL, Short Code, Creator, Creation Date
- Copy short URL functionality
- Only accessible to authenticated users

### About View
- Description of the URL shortening algorithm
- Visible to everyone
- Editable only by admin users
- Rich text editing interface

## 🔧 Configuration

### Backend URL Configuration

Update the API base URL in `src/services/api.js` if your backend runs on a different port:

```javascript
const api = axios.create({
  baseURL: 'http://localhost:5000/api',  // Change this if needed
  // ...
});
```

### Vite Proxy Configuration

The `vite.config.js` file includes a proxy configuration for API calls:

```javascript
server: {
  port: 5173,
  proxy: {
    '/api': {
      target: 'http://localhost:5000',
      changeOrigin: true,
    }
  }
}
```

## 🏗️ Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

To preview the production build:

```bash
npm run preview
```

## 🔐 Authentication Flow

1. User logs in with email and password
2. Backend returns JWT token
3. Token is stored in localStorage
4. Token is attached to all authenticated requests via Axios interceptor
5. Token is decoded to extract user info (email, role)
6. On page reload, token is validated and user state is restored

## 🛡️ Security Features

- JWT token-based authentication
- Role-based access control
- Token expiration checking
- Protected routes
- CORS configuration
- XSS protection through React's built-in escaping

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices

## 🐛 Troubleshooting

### "Network Error" or CORS issues
- Ensure the backend is running on `http://localhost:5000`
- Check CORS configuration in backend `Program.cs`
- Verify firewall settings

### "Unauthorized" errors
- Check if you're logged in
- Verify token hasn't expired
- Clear localStorage and login again

### Styles not loading
- Clear browser cache
- Run `npm install` again
- Restart the dev server

## 📦 Dependencies

### Production Dependencies
- **react** (^18.2.0) - UI library
- **react-dom** (^18.2.0) - React DOM renderer
- **react-router-dom** (^6.22.0) - Routing
- **axios** (^1.6.7) - HTTP client
- **jwt-decode** (^4.0.0) - JWT token decoding

### Development Dependencies
- **vite** (^5.1.4) - Build tool and dev server
- **@vitejs/plugin-react** (^4.2.1) - React plugin for Vite

## 🎯 Task Requirements Checklist

✅ Login View with Admin and ordinary users  
✅ Short URLs Table View with all requirements:
  - Table with URLs and short equivalents
  - Delete functionality (role-based)
  - View details navigation
  - "Add new URL" section (authenticated only)
  - Duplicate URL error handling
  - Real-time updates without page reload
  
✅ Short URL Info View (authenticated only):
  - CreatedBy, CreatedDate, and other fields
  - Accessible only to authenticated users
  
✅ About View:
  - Algorithm description
  - Visible to everyone
  - Editable only by admin users

## 👨‍💻 Development Notes

- Code is clean and well-organized
- Components are reusable and maintainable
- Proper error handling throughout
- User feedback for all actions
- Loading states for async operations
- Responsive and accessible design

## 📄 License

This project was created as a test task for INFORCE.

## 🤝 Support

For any issues or questions, please refer to the backend documentation or contact the development team.
