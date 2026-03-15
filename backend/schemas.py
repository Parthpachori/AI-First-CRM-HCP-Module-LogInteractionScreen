from pydantic import BaseModel
from typing import Optional, List
from datetime import date, time

class HCPBase(BaseModel):
    name: str
    specialty: str
    hospital: str

class HCPCreate(HCPBase):
    pass

class HCP(HCPBase):
    id: int
    class Config:
        orm_mode = True

class InteractionBase(BaseModel):
    hcp_id: int
    date: date
    time: time
    interaction_type: str
    notes: str

class InteractionCreate(InteractionBase):
    pass

class Interaction(InteractionBase):
    id: int
    hcp: Optional[HCP] = None
    class Config:
        orm_mode = True

class ChatMessage(BaseModel):
    role: str
    content: str
