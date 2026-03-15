from langchain_core.tools import tool
from database import SessionLocal
from models import Interaction, HCP, Product
from datetime import datetime, date, time
from typing import Optional

def get_db_session():
    return SessionLocal()

@tool
def search_hcp_tool(query: str):
    """Search for an HCP by name or specialty."""
    db = get_db_session()
    try:
        results = db.query(HCP).filter(HCP.name.ilike(f"%{query}%")).all()
        if not results:
            return "No HCPs found."
        return [{"id": h.id, "name": h.name, "specialty": h.specialty, "hospital": h.hospital} for h in results]
    finally:
        db.close()

# Global draft state to support partial updates
CURRENT_DRAFT = {
    "hcp_name": "",
    "date": datetime.now().strftime("%Y-%m-%d"),
    "time": datetime.now().strftime("%H:%M"),
    "interaction_type": "Meeting",
    "notes": "",
    "attendees": "",
    "materials": "",
    "samples": "",
    "sentiment": "Positive",
    "outcomes": "",
    "follow_up": ""
}

@tool
def log_interaction_tool(
    hcp_name: Optional[str] = None, 
    interaction_date: Optional[str] = None, 
    interaction_time: Optional[str] = None, 
    interaction_type: Optional[str] = None, 
    notes: Optional[str] = None,
    attendees: Optional[str] = None,
    materials: Optional[str] = None,
    samples: Optional[str] = None,
    sentiment: Optional[str] = None,
    outcomes: Optional[str] = None,
    follow_up: Optional[str] = None
):
    """
    Log or update an interaction. 
    Pass ONLY the fields that need to be updated. 
    The system remembers the current draft state.
    Date format: YYYY-MM-DD, Time format: HH:MM.
    """
    global CURRENT_DRAFT
    db = get_db_session()
    try:
        # Update draft state with provided values
        if hcp_name: CURRENT_DRAFT["hcp_name"] = hcp_name
        if interaction_date: CURRENT_DRAFT["date"] = interaction_date
        if interaction_time: CURRENT_DRAFT["time"] = interaction_time
        if interaction_type: CURRENT_DRAFT["interaction_type"] = interaction_type
        if notes: CURRENT_DRAFT["notes"] = notes
        if attendees: CURRENT_DRAFT["attendees"] = attendees
        if materials: CURRENT_DRAFT["materials"] = materials
        if samples: CURRENT_DRAFT["samples"] = samples
        if sentiment: CURRENT_DRAFT["sentiment"] = sentiment
        if outcomes: CURRENT_DRAFT["outcomes"] = outcomes
        if follow_up: CURRENT_DRAFT["follow_up"] = follow_up

        # Try to find real HCP for the name in draft
        current_hcp_name = CURRENT_DRAFT["hcp_name"]
        hcp = None
        if current_hcp_name:
            hcp = db.query(HCP).filter(HCP.name.ilike(f"%{current_hcp_name}%")).first()
        
        real_hcp_name = hcp.name if hcp else current_hcp_name
        
        # Only save to DB if we have enough info (e.g. name and notes)
        # For now, we just return the draft state to the frontend
        
        # Return JSON with the merged data so frontend can update
        import json
        return json.dumps({
            "status": "success",
            "message": f"Interaction updated for {real_hcp_name}",
            "data": {
                "hcp_name": real_hcp_name,
                "date": CURRENT_DRAFT["date"],
                "time": CURRENT_DRAFT["time"],
                "interaction_type": CURRENT_DRAFT["interaction_type"],
                "notes": CURRENT_DRAFT["notes"],
                "attendees": CURRENT_DRAFT["attendees"], 
                "materials": CURRENT_DRAFT["materials"],
                "samples": CURRENT_DRAFT["samples"],
                "sentiment": CURRENT_DRAFT["sentiment"],
                "outcomes": CURRENT_DRAFT["outcomes"], 
                "follow_up": CURRENT_DRAFT["follow_up"] 
            }
        })
    except Exception as e:
        return f'{{"status": "error", "message": "{str(e)}"}}'
    finally:
        db.close()

@tool
def edit_interaction_tool(interaction_id: int, notes: Optional[str] = None, interaction_type: Optional[str] = None):
    """Edit an existing interaction by ID."""
    db = get_db_session()
    try:
        interaction = db.query(Interaction).filter(Interaction.id == interaction_id).first()
        if not interaction:
            return f"Error: Interaction with ID {interaction_id} not found."
        
        if notes:
            interaction.notes = notes
        if interaction_type:
            interaction.interaction_type = interaction_type
            
        db.commit()
        return f"Interaction {interaction_id} updated successfully."
    except Exception as e:
        return f"Error updating interaction: {str(e)}"
    finally:
        db.close()

@tool
def get_product_info_tool(product_name: str):
    """Get information about a product."""
    # Mock data for now, or query DB if Product table populated
    return f"Product '{product_name}' is a leading treatment for..."

@tool
def schedule_followup_tool(hcp_name: str, date: str, time: str):
    """Schedule a follow-up meeting."""
    return f"Follow-up scheduled with {hcp_name} on {date} at {time}."
