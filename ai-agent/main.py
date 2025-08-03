from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

app = FastAPI(title="SwapCycle AI Agent", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "SwapCycle AI Agent is running! 🚀"}

@app.get("/ai/match")
async def get_matches():
    """Get AI-generated item matches for the current user"""
    try:
        # Dummy AI logic - in real app, this would analyze user preferences
        matches = [
            {
                "id": 1,
                "title": "MacBook Pro 2021",
                "description": "Excellent condition, perfect for programming",
                "category": "Electronics",
                "price": 120000,
                "item_type": "sale",
                "seller_name": "Sarah Chen",
                "match_score": 95,
                "reason": "Matches your tech interests and budget"
            },
            {
                "id": 3,
                "title": "Calculus Textbook",
                "description": "Calculus: Early Transcendentals, 8th Edition",
                "category": "Books",
                "price": 2500,
                "item_type": "sale",
                "seller_name": "Mike Johnson",
                "match_score": 88,
                "reason": "Perfect for your math course this semester"
            },
            {
                "id": 5,
                "title": "Bike Lock",
                "description": "Heavy-duty U-lock for campus security",
                "category": "Accessories",
                "price": 1500,
                "item_type": "sale",
                "seller_name": "Alex Davis",
                "match_score": 82,
                "reason": "Great for your daily commute to campus"
            }
        ]
        
        return {
            "success": True,
            "matches": matches,
            "message": "AI recommendations based on your preferences"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/ai/reminder")
async def get_reminders():
    """Get rental return reminders"""
    try:
        # Dummy reminder logic
        reminders = [
            {
                "id": 2,
                "title": "Lab Coat",
                "description": "Chemistry lab coat rental",
                "category": "Clothing",
                "rental_end": "2024-02-15",
                "days_left": 3,
                "seller_name": "Chemistry Department"
            },
            {
                "id": 4,
                "title": "Microscope",
                "description": "Biology lab microscope rental",
                "category": "Equipment",
                "rental_end": "2024-02-20",
                "days_left": 8,
                "seller_name": "Biology Department"
            }
        ]
        
        return {
            "success": True,
            "reminders": reminders,
            "message": "Rental items due for return"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)