# SwapCycle - Campus Marketplace

A full-stack web application for students to buy, sell, rent, or swap campus items. Built for hackathons with a focus on speed and essential features.

## 🚀 Tech Stack

- **Frontend**: React.js + Tailwind CSS
- **Backend**: Node.js + Express
- **AI Microservice**: FastAPI (Python)
- **Database**: PostgreSQL
- **Authentication**: JWT

## 📁 Project Structure

```
swapcycle/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── pages/         # Page components
│       └── services/      # API and auth services
├── server/                # Node.js backend
│   ├── controllers/       # Route handlers
│   ├── middleware/        # Auth middleware
│   ├── models/           # Database models
│   └── routes/           # API routes
├── ai-agent/             # FastAPI AI microservice
│   ├── main.py           # AI endpoints
│   └── ai_utils.py       # AI utility functions
└── db/                   # Database schema
    └── init.sql          # PostgreSQL setup
```

## 🎯 Features

### Core Features
- ✅ JWT-based authentication (register/login)
- ✅ Post items (sell/rent/swap)
- ✅ View all items with filtering
- ✅ AI-powered recommendations
- ✅ Rental reminders

### AI Features
- `/ai/match` - Get personalized item recommendations
- `/ai/reminder` - Track rental due dates

## 🛠️ Quick Setup

### Prerequisites
- Node.js (v16+)
- Python (v3.8+)
- PostgreSQL
- npm or yarn

### 1. Database Setup
```bash
# Create PostgreSQL database
createdb swapcycle

# Run the initialization script
psql -d swapcycle -f db/init.sql
```

### 2. Environment Configuration
```bash
# Copy environment template
cp env.example .env

# Edit .env with your database credentials
# Update DB_PASSWORD and JWT_SECRET
```

### 3. Backend Setup
```bash
cd server
npm install
npm start
# Server runs on http://localhost:5000
```

### 4. AI Agent Setup
```bash
cd ai-agent
pip install -r requirements.txt
python main.py
# AI Agent runs on http://localhost:8000
```

### 5. Frontend Setup
```bash
cd client
npm install
npm start
# Frontend runs on http://localhost:3000
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Items
- `GET /api/items` - Get all items
- `GET /api/items/:id` - Get specific item
- `POST /api/items` - Create new item (auth required)
- `PUT /api/items/:id` - Update item (auth required)
- `DELETE /api/items/:id` - Delete item (auth required)

### AI Endpoints
- `GET /ai/match` - Get AI recommendations
- `GET /ai/reminder` - Get rental reminders

## 🎨 Frontend Pages

- **Home** (`/`) - Browse all items with filtering
- **Login** (`/login`) - User authentication
- **Register** (`/register`) - User registration
- **Post Item** (`/post-item`) - Create new listing (protected)
- **AI Matches** (`/ai-matches`) - AI recommendations (protected)

## 🚀 Development

### Running in Development
```bash
# Terminal 1 - Backend
cd server && npm run dev

# Terminal 2 - AI Agent
cd ai-agent && python main.py

# Terminal 3 - Frontend
cd client && npm start
```

### Testing the Application
1. Register a new account
2. Post some items
3. Browse items on the home page
4. Check AI recommendations
5. Test different item types (sell/rent/swap)

## 📝 Sample Data

The database comes with sample users and items:
- **Users**: john_doe, jane_smith, mike_wilson
- **Items**: Textbooks, electronics, furniture, sports equipment

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Protected routes for authenticated users
- Input validation and sanitization

## 🎯 Hackathon Ready

This project is optimized for hackathons:
- ✅ Minimal, focused features
- ✅ Clean, readable code
- ✅ Easy setup and deployment
- ✅ Dummy AI logic for quick demo
- ✅ Modern UI with Tailwind CSS

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

---

**Built for speed, designed for hackathons! 🚀**