# 🏨 Hotel Management System

A responsive full-stack Hotel Management System developed using **React.js, Redux Toolkit, Node.js, Express.js, and PostgreSQL**. This application allows users to manage hotel information through an easy-to-use interface with CRUD operations, image uploads, search, price filtering, pagination, and hotel details with map integration.

## 📌 Project Overview

The Hotel Management System is designed to simplify hotel information management. Users can add new hotels, view hotel details, update existing records, and delete hotels.

The application uses React for the frontend, Redux Toolkit for state management, Node.js and Express.js for backend API development, and PostgreSQL for database management.

## ✨ Features

### 1. Hotel Management (CRUD Operations)
- Add new hotel details.
- View the list of available hotels.
- Edit existing hotel information.
- Delete hotel records.
- Store and retrieve hotel information from PostgreSQL.

### 2. Image Management
- Upload hotel images.
- Preview images before submitting the form.
- Display uploaded images on hotel cards and details pages.
- Store uploaded images on the backend server.

### 3. Search and Filtering
- Search hotels by hotel title.
- Filter hotels using minimum price.
- Filter hotels using maximum price.
- Display matching hotel records.

### 4. Pagination
- Display hotels across multiple pages.
- Navigate between pages.
- Retrieve paginated data from the backend.

### 5. Hotel Details
- View complete hotel information.
- Display hotel title, description, image, price, latitude, and longitude.
- Map integration for hotel location.
- Geolocation API integration.

### 6. User Interface
- Responsive user interface.
- Reusable React components.
- Form validation.
- Easy navigation and user-friendly design.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development server and build tool |
| Redux Toolkit | State management |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| Node.js | Backend runtime |
| Express.js | REST API development |
| PostgreSQL | Relational database |
| Multer | Image upload handling |
| React Helmet Async | Dynamic page metadata |

## 📂 Project Structure

```text
hotel-management/
│
├── backend/
│   ├── uploads/
│   ├── server.js
│   ├── db.js
│   └── package.json
│
├── public/
│
├── src/
│   ├── app/
│   │   └── store.js
│   │
│   ├── components/
│   │   ├── HotelCard.jsx
│   │   ├── HotelDetails.jsx
│   │   ├── HotelFilters.jsx
│   │   ├── HotelForm.jsx
│   │   ├── Navbar.jsx
│   │   └── Pagination.jsx
│   │
│   ├── features/
│   │   └── hotels/
│   │       └── hotelSlice.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following software is installed:

- Node.js
- npm
- PostgreSQL
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/lakshmipriyasakthivel200626-cpu/hotel-management.git
```

### Step 2: Navigate to the Project

```bash
cd hotel-management
```

### Step 3: Install Frontend Dependencies

```bash
npm install
```

### Step 4: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 5: Configure PostgreSQL

- Create a PostgreSQL database.
- Configure the database connection settings in the backend environment configuration.
- Ensure the required hotels table is available.

Keep database credentials in your local `.env` file. Do not upload secrets to GitHub.

### Step 6: Start the Backend Server

From the backend directory:

```bash
node server.js
```

The backend server runs on:

```text
http://localhost:5000
```

### Step 7: Start the Frontend Server

Open another terminal in the project root:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/hotels` | Retrieve hotels |
| POST | `/api/hotels` | Add a new hotel |
| PUT | `/api/hotels/:id` | Update hotel details |
| DELETE | `/api/hotels/:id` | Delete a hotel |

The GET endpoint supports hotel title search, price filtering, and pagination.

## 🗄️ Database

PostgreSQL is used to store hotel information.

Hotel records include information such as:

- Hotel ID
- Hotel Title
- Hotel Description
- Latitude
- Longitude
- Hotel Price
- Hotel Image

## 🎥 Project Demo

**Demo Video:** 
(https://drive.google.com/file/d/1DDfZc5Ag1tKVznXDqs-O7jeK2EN0JggR/view?usp=sharing)

## 👩‍💻 Developer

**Lakshmi Priya**

Computer Science and Engineering

GitHub: https://github.com/lakshmipriyasakthivel200626-cpu

## 📄 License

This project was developed as part of a technical assignment.
