from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import models, schemas
from database import SessionLocal, engine, get_db
from agent import agent_executor
from langchain_core.messages import HumanMessage

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI-First CRM HCP Module")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Seed DB
def seed_db():
    db = SessionLocal()
    if db.query(models.HCP).count() == 0:
        hcps = [
            models.HCP(name="Dr. John Smith", specialty="Cardiology", hospital="General Hospital"),
            models.HCP(name="Dr. Jane Doe", specialty="Oncology", hospital="City Medical Center"),
            models.HCP(name="Dr. Emily White", specialty="Neurology", hospital="Westside Clinic"),
        ]
        db.add_all(hcps)
        db.commit()
    db.close()

seed_db()

@app.get("/hcps", response_model=List[schemas.HCP])
def read_hcps(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    hcps = db.query(models.HCP).offset(skip).limit(limit).all()
    return hcps

@app.post("/interactions", response_model=schemas.Interaction)
def create_interaction(interaction: schemas.InteractionCreate, db: Session = Depends(get_db)):
    db_interaction = models.Interaction(**interaction.dict())
    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)
    return db_interaction

@app.get("/interactions", response_model=List[schemas.Interaction])
def read_interactions(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    interactions = db.query(models.Interaction).offset(skip).limit(limit).all()
    return interactions

@app.post("/chat")
async def chat(message: schemas.ChatMessage):
    try:
        inputs = {"messages": [HumanMessage(content=message.content)]}
        result = agent_executor.invoke(inputs)
        
        # Extract the last message content
        last_message = result["messages"][-1]
        
        # Check for tool outputs in the history
        tool_data = None
        import json
        print("DEBUG: Messages in result:")
        for msg in result["messages"]:
            print(f"Type: {type(msg)}, Content: {msg.content}")
            if hasattr(msg, 'tool_call_id'):
                print(f"  It is a ToolMessage with ID: {msg.tool_call_id}")

        for msg in reversed(result["messages"]):
            if hasattr(msg, 'tool_call_id'): # It's a ToolMessage
                try:
                    # Try to parse the content as JSON
                    content = msg.content
                    data = json.loads(content)
                    if "data" in data:
                        tool_data = data["data"]
                        print(f"DEBUG: Found tool_data: {tool_data}")
                        break
                except Exception as e:
                    print(f"DEBUG: Failed to parse JSON: {e}")
                    pass
                    
        return {
            "role": "assistant", 
            "content": last_message.content,
            "tool_data": tool_data
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        print(f"ERROR IN CHAT ENDPOINT: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
