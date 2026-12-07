# Google OAuth 2.0 Authentication System

A Google Authentication System built using Node.js, Express.js,
MongoDB, Passport.js, and EJS. This project allows users to log
in using their Google account, access their profile, and logout
using session-based authentication.

<img width="1908" height="1018" alt="image" src="https://github.com/user-attachments/assets/55e57fe7-e771-4efb-bd66-0f866d76d374" />


## Features

- Google OAuth 2.0 Authentication
- Login with Google Account
- Automatic User Registration
- MongoDB Database Integration
- Session-Based Authentication
- Protected Profile Route
- Display User Name, Email, and Google ID
- Logout Functionality
- Custom Authentication Middleware
- Centralized Error Handling

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Passport.js
- Passport Google OAuth 2.0
- Express Session
- EJS
- Dotenv
- Nodemon

## Project Structure

```bash
O-AUTH-PRACTICAL/
│
├── config/
│   ├── db.js
│   └── passport.js
│
├── middleware/
│   ├── checkAuth.js
│   └── HttpError.js
│
├── model/
│   └── user.model.js
│
├── routes/
│   ├── auth.routes.js
│   └── profile.routes.js
│
├── views/
│   ├── home.ejs
│   ├── login.ejs
│   └── profile.ejs
│
├── screenshots/
│   └── profile.png
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
G_CLIENT_ID=your_google_client_id
G_CLIENT_SECRET=your_google_client_secret
CALLBACK_URL=http://127.0.0.1:4000/auth/google/redirect
SESSION_SECRET=your_session_secret
```

### 3. Configure Google OAuth

- Open Google Cloud Console.
- Create a new project.
- Configure the OAuth consent screen.
- Create an OAuth 2.0 Client ID.
- Select Web Application.
- Add the following authorized redirect URI.

```bash
http://127.0.0.1:4000/auth/google/redirect
```

- Add your Client ID and Client Secret to the `.env` file.

### 4. Run the Project

Development mode:

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

Open in your browser:

http://127.0.0.1:4000

## Application Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | / | Home Page |
| GET | /auth/login | Login Page |
| GET | /auth/google/login | Google Authentication |
| GET | /auth/google/redirect | Google OAuth Callback |
| GET | /profile | Protected User Profile |
| GET | /auth/logout | Logout User |

## Authentication Workflow

1. User visits the home page.
2. User clicks on Login.
3. User selects Continue with Google.
4. Google authenticates the user.
5. Passport.js receives the Google profile.
6. User information is checked in MongoDB.
7. A new user is created if the account does not exist.
8. A session is created for the authenticated user.
9. User is redirected to the profile page.
10. User can logout and destroy the session.

## Database Schema

| Field | Type | Description |
|-------|------|-------------|
| googleId | String | Unique Google Account ID |
| name | String | User Full Name |
| email | String | Unique User Email |
| createdAt | Date | Account Creation Date |
| updatedAt | Date | Last Updated Date |

## Project Screenshot

### User Profile Page

![User Profile Page](./screenshots/profile.png)

The profile page displays the authenticated user's name,
email address, Google ID, and logout option.

## Security Features

- OAuth 2.0 Authentication
- Protected Routes
- HTTP-Only Session Cookies
- Environment Variable Configuration
- Unique User Identification
- Session Destruction on Logout

## Future Improvements

- Responsive User Interface
- Google Profile Picture
- GitHub Authentication
- Facebook Authentication
- Persistent Session Storage
- Production Security Configuration

## Author

**Vraj Desai**

Full Stack Web Developer

GitHub: [vraj-111](https://github.com/vraj-111)

---

If you like this project, give it a star on GitHub.
