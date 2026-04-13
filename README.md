# MERN Blogger Application

A robust, full-stack blogging platform built with the MERN stack. This project features comprehensive CRUD operations for Categories, Authors, Posts, and Comments, with a modern UI powered by Material UI and centralized state management using Redux Toolkit.

## 🚀 Features

- **Category Management**: Create, view, update, and delete categories.
- **Author Management**: Manage author profiles.
- **Post Management**: Create posts with relational mapping to Categories and Authors.
- **Comment System**: Add comments to specific posts, linked to existing users.
- **Data Integrity**: Standardized schemas and relational data population (Mongoose `.populate`).
- **Modern UI**: Built with React and tailored Material UI components.
- **Global State**: Managed with Redux Toolkit for consistent data across panels.
- **Notifications**: SweetAlert2 integration for user feedback on actions.

## 🛠️ Tech Stack

- **Frontend**: React, Material UI (MUI), Redux Toolkit, React Router, Axios.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose ODM).
- **Environment**: Dotenv for secure configuration.

## 📦 Prerequisites

- [Node.js](https://nodejs.org/) (v14+)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas)
- npm or yarn

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd mern-blogger
```

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd blogger-backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `blogger-backend` folder:
   ```env
   PORT=5000
   MONGO_URL=mongodb://localhost:27017/blogger
   # JWT_SECRET=your_secret_key (if auth is fully enabled)
   ```
4. Start the backend:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd blogger-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Update the API URL in your code if necessary (currently set to `http://localhost:5000`).
4. Start the frontend:
   ```bash
   npm start
   ```

## 📂 Project Structure

```text
mern-blogger/
├── blogger-backend/           # Node.js + Express backend
│   ├── controllers/           # Route logic handlers
│   ├── model/                 # Database interaction logic
│   ├── routers/               # Express API routes
│   ├── schemas/               # Mongoose schemas/models
│   └── index.js               # Main entry point
├── blogger-frontend/          # React frontend
│   ├── src/
│   │   ├── component/         # Reusable components (Sidebar, etc.)
│   │   ├── Pages/             # Categoray, Posts, Comments, etc.
│   │   ├── Stores/            # Redux Slices (toolkit)
│   │   └── App.js             # Client-side routing
└── README.md
```

## 🛠️ API Reference

- **Categories**: `/category/catlist`, `/category/addcat`, `/category/updatecat/:cid`, `/category/deletecat/:cid`
- **Posts**: `/post/posts`, `/post/addpost`, `/post/updatepost/:cid`, `/post/deletepost/:cid`
- **Authors**: `/author/authlist`, `/author/addauth`, `/author/updateauth/:cid`, `/author/deleteauth/:cid`
- **Comments**: `/comment/commentsdata`, `/comment/Postcommnents`, `/comment/deletecommnents/:cid`

## 📄 License

This project is licensed under the [ISC License](LICENSE).
