# React Account Manager

A React application (v16+) that allows users to create and manage accounts with login, registration, and profile management functionality.

## Features

- **User Registration**: Create new user accounts with validation
- **User Login**: Secure login with email and password
- **Account Management**: View and edit profile information
- **Responsive Design**: Bootstrap-based UI that works on all devices
- **Local Storage**: User data persistence using browser localStorage

## Pages

1. **Login Page** (`/login`): User authentication
2. **Registration Page** (`/register`): New user account creation
3. **Dashboard** (`/dashboard`): Account information management

## Technologies Used

- React 16.14.0
- React Router DOM for navigation
- Bootstrap 5.3.0 for styling
- Local Storage for data persistence

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view the application

## Project Structure

```
src/
├── components/          # Reusable components
├── pages/              # Page components
│   ├── Login.js        # Login page
│   ├── Register.js     # Registration page
│   └── Dashboard.js    # Account management page
├── utils/              # Utility functions
│   └── storage.js      # Local storage management
├── App.js              # Main application component
└── index.js            # Application entry point
```

## Usage

1. **Registration**: Navigate to `/register` to create a new account
2. **Login**: Use your credentials at `/login` to access your account
3. **Account Management**: View and edit your profile information in the dashboard

## Error Handling

The application includes comprehensive error handling for:
- Form validation
- Duplicate user registration
- Invalid login credentials
- Missing required fields

## Code Quality

- Clean, maintainable code structure
- Proper component organization
- Consistent naming conventions
- Error handling and user feedback
- Responsive design principles