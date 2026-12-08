Stayora – AI-Powered Travel & Stay Platform

**Discover stays. Plan trips. Host smarter.**

Stayora is a full-stack MERN application that brings accommodation discovery, property reservations, and AI-powered travel planning together in one platform. It offers travelers personalized trip-planning tools while empowering property hosts with listing management, booking management, and AI-driven hosting insights.

---

## ✨ Key Features

### 🏡 1. Property Discovery

- Browse different types of accommodations, including apartments, houses, villas, guesthouses, and more.
- Explore detailed property information, pricing, amenities, and images.
- View individual property details before making a reservation.
- Discover accommodation options based on travel requirements.

### 📅 2. Booking & Reservation Management

- Reserve properties through the platform.
- Manage reservation details and booking information.
- Track booking requests and their statuses.
- Allow hosts to manage bookings through a centralized dashboard.

### 🤖 3. AI Trip Planner

An AI-powered travel planning system that helps users organize their journeys with personalized recommendations and intelligent planning tools.

**AI Travel Assistant**
- Interact with an AI travel assistant for travel-related guidance.
- Get destination suggestions and personalized recommendations.
- Receive assistance based on travel preferences.

**AI Itinerary Generator**
- Generate structured travel itineraries using AI.
- Organize destinations, attractions, and activities into a travel plan.
- Create personalized itineraries based on trip requirements.

**AI Budget Optimization**
- Get budget-conscious travel recommendations.
- Optimize estimated travel expenses.
- Plan trips according to budget preferences.

### 🧑‍💼 4. Host Dashboard

- Register as a property host.
- Create and manage property listings.
- Update property information, amenities, pricing, and images.
- View and manage booking requests.
- Access hosting-related information through a centralized dashboard.

### 🧠 5. AI Host Copilot

An AI-powered assistant that helps property hosts improve their listings and understand their hosting performance.

**AI Property Description Generator**
- Generate engaging property descriptions using listing information.
- Edit and copy AI-generated descriptions.

**AI Listing Improvement Advisor**
- Evaluate listing quality across multiple categories.
- Identify listing strengths and areas for improvement.
- Generate actionable recommendations to improve property presentation.

**AI Hosting Insights**
- View booking-related performance metrics.
- Analyze monthly booking trends.
- Explore booking status and property-wise performance through interactive charts.
- Receive AI-generated observations and recommendations.

### 🔐 6. Authentication & Image Management

- User registration and login.
- Authentication-protected application features.
- Cloudinary integration for property image uploads and storage.

---

## 🛠️ Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| AI Integration | Groq API |
| Image Storage | Cloudinary |
| HTTP Client | Axios |
| Data Visualization | Recharts |
| Icons | Lucide React |
| Version Control | Git, GitHub |

---

## 🏗️ Project Structure

```text
Stayora/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── index.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── ...
│
├── .gitignore
└── README.md
```

*Note: This is a simplified representation of the project structure.*

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB
- Git

You will also need:
- A Cloudinary account for image storage.
- A Groq API key for AI-powered features.

### 1. Clone the Repository

```bash
git clone https://github.com/TamannaTanayaKar/Stayora.git
cd Stayora
```

### 2. Install Dependencies

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies in a separate terminal:

```bash
cd frontend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

Example configuration:

```env
PORT=4000
MONGODB_URL=your_mongodb_connection_string

CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

GROQ_API_KEY=your_groq_api_key
```

Replace the placeholder values with your actual credentials. Add any other environment variables required by your application.

**Important:** Never commit your `.env` file or expose private API keys on GitHub.

### 4. Start the Backend

From the backend directory:

```bash
npm run dev
```

### 5. Start the Frontend

From the frontend directory:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.


 🚀 Future Enhancements

- **AI Property Photo Quality Analyzer:** Evaluate property photos and provide suggestions to improve listing presentation.
- **Interactive Maps:** Introduce map-based property discovery and location exploration.
- **Real-Time Notifications:** Provide timely booking updates and reservation notifications.
- **Advanced Personalization:** Improve recommendations using user preferences and travel history.
- **Platform Integrations:** Integrate additional travel-related services.
- **Performance & Scalability:** Further optimize application performance and overall user experience.

---

🎯 Project Vision

Stayora aims to make travel planning and accommodation discovery a seamless experience. By combining property exploration, reservations, AI-powered trip planning, and intelligent hosting tools, the platform creates a connected experience for both travelers and property hosts.

**Stayora – More than a stay. It's your journey, intelligently planned.**
