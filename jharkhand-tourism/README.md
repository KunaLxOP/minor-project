# Jharkhand Tourism Platform

A comprehensive web application for exploring, planning, and booking tourism experiences in Jharkhand.

## Features

### Core Features
- **Destination Explorer**: Browse and search destinations by category (waterfalls, temples, wildlife, heritage, culture)
- **Interactive Maps**: View destination locations and get directions
- **Itinerary Generator**: Create personalized travel plans
- **Booking System**: Book hotels, guides, and activities
- **Authentication**: Secure user registration and login with JWT (supports tourists and service providers)
- **Event Calendar**: Discover cultural and seasonal events
- **Local Marketplace**: Browse authentic handicrafts and local products
- **Reviews & Ratings**: Submit and view destination reviews

### New Features
- **Service Provider Roles**: Hotels, tour guides, and activity providers can register and manage their services
- **Destination-Specific Booking Pages**: Dedicated pages for hotels, guides, and activities per destination
- **Provider Dashboard**: Service providers can manage bookings, update profiles, and track revenue
- **AI Trip Planner**: Generate personalized itineraries based on travel days, interests, and budget
- **Enhanced UI/UX**: Modern design with animations, gradients, and improved typography

## Tech Stack

### Frontend
- React.js with Vite
- Tailwind CSS for styling
- Zustand for state management
- Axios for API calls
- React Router for navigation
- Lucide React for icons

### Backend
- Node.js with Express.js
- MongoDB with Mongoose ODM
- JWT for authentication
- bcryptjs for password hashing
- CORS enabled

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

### 1. Clone the repository

```bash
cd c:\CODING\Minor\jharkhand-tourism
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/jharkhand-tourism
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## Running the Application

### 1. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# If using local MongoDB
mongod
```

### 2. Seed the Database

```bash
cd backend
npm run seed
```

This will populate the database with sample destinations, events, and products.

### 3. Seed Service Providers (New)

```bash
cd backend
node seeds/seedServiceProviders.js
```

This will create 10 demo service providers (hotels, guides, activities) linked to destinations.

**Demo Service Provider Login:**
- Email: `contact@ranchigrand.com`
- Password: `provider123`

(All service providers use password: `provider123`)

### 4. Start the Backend Server

```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:5000`

### 4. Start the Frontend

Open a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Register a new account or login
3. Browse destinations by category or search
4. Add destinations to your itinerary
5. View destination details, reviews, and location
6. Book hotels, guides, or activities
7. Explore upcoming events and local marketplace

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Destinations
- `GET /api/destinations` - Get all destinations (with optional filters)
- `GET /api/destinations/:id` - Get single destination

### Bookings
- `POST /api/bookings` - Create booking (protected)
- `GET /api/bookings` - Get user bookings (protected)
- `GET /api/bookings/:id` - Get single booking (protected)
- `PUT /api/bookings/:id` - Update booking status (protected)

### Reviews
- `POST /api/reviews` - Create review (protected)
- `GET /api/reviews/destination/:destinationId` - Get destination reviews
- `GET /api/reviews/user` - Get user reviews (protected)

### Events
- `GET /api/events` - Get all events (with optional filters)
- `GET /api/events/:id` - Get single event

### Products
- `GET /api/products` - Get all products (with optional filters)
- `GET /api/products/:id` - Get single product

## Project Structure

```
jharkhand-tourism/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # JWT authentication
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API routes
│   │   └── server.js        # Express server
│   ├── seeds/               # Database seed scripts
│   ├── .env                 # Environment variables
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/      # Reusable components
    │   ├── pages/           # Page components
    │   ├── services/        # API service layer
    │   ├── store/           # Zustand stores
    │   ├── App.jsx          # Main app component
    │   └── main.jsx         # Entry point
    ├── .env                 # Environment variables
    └── package.json
```

## Features Breakdown

### 1. Centralized Tourism Portal
- Homepage with featured destinations
- Category-based browsing
- Search functionality

### 2. Destination Explorer
- Detailed destination pages
- Image galleries
- Location information
- Ratings and reviews

### 3. Interactive Maps
- Google Maps integration
- Route guidance
- Location markers

### 4. Itinerary Generator
- Add/remove destinations
- Trip summary
- Persistent storage with Zustand

### 5. Booking System
- Book hotels, guides, activities
- Dynamic pricing
- Booking confirmation
- Booking history

### 6. Authentication & Security
- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes
- Secure API access

### 7. Event Calendar
- Cultural and seasonal events
- Filter by upcoming events
- Event details

### 8. Local Marketplace
- Handicrafts and local products
- Category filtering
- Search functionality

### 9. Media Gallery
- Multiple images per destination
- Image carousel

### 10. Feedback System
- Submit ratings (1-5 stars)
- Write reviews
- View all reviews
- Automatic rating calculation

## Contributing

This is a college minor project. For any issues or suggestions, please contact the development team.

## License

This project is created for educational purposes.

## Acknowledgments

- Jharkhand Tourism Department for inspiration
- Unsplash for placeholder images
- All contributors to the open-source libraries used
