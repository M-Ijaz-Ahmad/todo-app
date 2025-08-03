# Todo App with Authentication & Database

A modern React todo application with user authentication, persistent storage, and beautiful UI.

## Features

- 🔐 **User Authentication** - Sign up, login, and logout functionality
- 💾 **Persistent Storage** - Todos are saved to Firebase Firestore database
- 👤 **User-specific Todos** - Each user sees only their own todos
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- 📱 **Responsive Design** - Works perfectly on mobile and desktop
- ⚡ **Real-time Updates** - Todos sync across devices instantly
- 🔒 **Protected Routes** - Secure access to todo functionality

## Tech Stack

- **React** - Frontend framework
- **Firebase** - Authentication and Firestore database
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons
- **CSS3** - Modern styling with gradients and animations

## Setup Instructions

### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable Email/Password authentication
4. Enable Firestore Database:
   - Go to Firestore Database
   - Create database in test mode
   - Set up security rules (see below)

### 2. Update Firebase Configuration

Replace the placeholder configuration in `src/firebase.js` with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

### 3. Firestore Security Rules

Set up these security rules in your Firestore database:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /todos/{todoId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Start Development Server

```bash
npm start
```

The app will open at `http://localhost:3000`

## Usage

1. **Sign Up/Login** - Create an account or sign in with existing credentials
2. **Add Todos** - Use the input field to add new todos
3. **Mark Complete** - Click the check button to mark todos as complete
4. **Delete Todos** - Click the trash button to remove todos
5. **Logout** - Use the logout button to sign out

## Project Structure

```
src/
├── components/
│   ├── Login.js          # Authentication component
│   ├── Login.css         # Login page styles
│   ├── TodoApp.js        # Main todo application
│   ├── TodoApp.css       # Todo app styles
│   └── PrivateRoute.js   # Route protection
├── contexts/
│   └── AuthContext.js    # Authentication context
├── firebase.js           # Firebase configuration
├── App.js               # Main app component
└── App.css              # Global styles
```

## Features in Detail

### Authentication
- Email/password registration and login
- User profile with display name
- Secure logout functionality
- Protected routes for authenticated users

### Database Integration
- Real-time todo synchronization
- User-specific todo storage
- Automatic data persistence
- Optimistic UI updates

### UI/UX
- Beautiful gradient backgrounds
- Smooth hover animations
- Responsive design for all devices
- Loading states and error handling
- Modern iconography with Lucide React

## Deployment

### Deploy to Firebase Hosting

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
firebase init hosting
firebase deploy
```

### Deploy to Other Platforms

- **Netlify**: Connect your GitHub repository
- **Vercel**: Import your GitHub repository
- **GitHub Pages**: Use `gh-pages` package

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this project for your own purposes! 