# SwapCycle Troubleshooting Guide

## Axios Network Error for `/ai/match` - SOLVED ✅

### Problem
Frontend was getting "Axios Network Error" when calling `/ai/match` endpoint.

### Root Cause
- Frontend expected `/ai/match` on Express backend (port 5000)
- But `/ai/match` endpoint exists on FastAPI AI agent (port 8000)
- Express backend only has `/api/auth` and `/api/items` routes

### Solution
1. **Fixed frontend error handling** in `AIMatches.js` to provide clearer error messages
2. **Confirmed correct API URL** - AI agent runs on port 8000, not 5000
3. **Added logging** to help debug connection issues

### How to Fix
1. Make sure AI agent is running: `cd ai-agent && python main.py`
2. AI agent should start on port 8000
3. Frontend will automatically connect to `http://localhost:8000/ai/match`

## Homepage Filter Buttons Transparency - SOLVED ✅

### Problem
"For Sale", "For Rent", "For Swap" buttons appeared transparent/invisible on homepage.

### Root Cause
- Global CSS rule: `button { color: white !important; }`
- Filter buttons use `bg-white/90` (light background)
- White text on white background = invisible text

### Solution
Added CSS rules in `index.css`:
```css
/* Override for light background buttons */
button.bg-white/90,
button[class*="bg-white"] {
  color: black !important;
}

/* Ensure gradient buttons keep white text */
button[class*="bg-gradient"] {
  color: white !important;
}
```

## Server Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Client  │    │  Express API    │    │   AI Agent      │
│   Port 3000     │◄──►│   Port 5000     │    │   Port 8000     │
│                 │    │                 │    │                 │
│ - UI/Frontend   │    │ - Auth routes   │    │ - AI matching   │
│ - User actions  │    │ - Item CRUD     │    │ - Recommendations│
│ - API calls     │    │ - Database ops  │    │ - ML features   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Quick Start

1. **Start all servers:**
   ```bash
   # Option 1: Use the batch script
   ./start-servers.bat
   
   # Option 2: Manual start
   # Terminal 1: Express Backend
   cd server && npm start
   
   # Terminal 2: AI Agent  
   cd ai-agent && python main.py
   
   # Terminal 3: React Frontend
   cd client && npm start
   ```

2. **Verify services:**
   - Express API: http://localhost:5000/api/health
   - AI Agent: http://localhost:8000/
   - React App: http://localhost:3000

## API Endpoints

### Express Backend (Port 5000)
- `GET /api/health` - Health check
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/items` - Get all items
- `POST /api/items` - Create item (auth required)
- `PUT /api/items/:id` - Update item (auth required)
- `DELETE /api/items/:id` - Delete item (auth required)

### AI Agent (Port 8000)
- `GET /` - AI agent status
- `GET /ai/match` - Get AI-generated matches
- `GET /ai/reminder` - Get rental reminders

## Common Issues

### 1. "AI Agent is not running" Error
**Solution:** Start the AI agent:
```bash
cd ai-agent
python main.py
```

### 2. CORS Errors
Both servers have CORS configured for `localhost:3000`. If issues persist, check:
- Express: `cors()` middleware in `server/index.js`
- FastAPI: `CORSMiddleware` in `ai-agent/main.py`

### 3. Database Connection Issues
Check your `dev.env` file and ensure database credentials are correct.

### 4. Port Already in Use
If ports are occupied:
- Change Express port in `server/index.js`
- Change AI agent port in `ai-agent/main.py`
- Update frontend API URLs accordingly

## Development Tips

1. **Check all servers are running:**
   ```bash
   netstat -an | findstr "3000 5000 8000"
   ```

2. **View logs:**
   - Express: Check terminal where `npm start` was run
   - AI Agent: Check terminal where `python main.py` was run
   - React: Check browser console (F12)

3. **Test API endpoints:**
   ```bash
   # Test Express API
   curl http://localhost:5000/api/health
   
   # Test AI Agent
   curl http://localhost:8000/ai/match
   ```
