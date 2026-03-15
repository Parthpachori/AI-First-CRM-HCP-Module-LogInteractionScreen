import os
from typing import Annotated, Literal, TypedDict
from langchain_groq import ChatGroq
from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages
from langgraph.prebuilt import ToolNode
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from tools import search_hcp_tool, log_interaction_tool, edit_interaction_tool, get_product_info_tool, schedule_followup_tool
from dotenv import load_dotenv

load_dotenv()

# Define tools list
tools = [search_hcp_tool, log_interaction_tool, edit_interaction_tool, get_product_info_tool, schedule_followup_tool]

# Initialize LLM
llm = ChatGroq(model="llama-3.3-70b-versatile", temperature=0)

system_prompt = """You are an AI assistant helping a user fill out a CRM interaction log.
Your goal is to extract information from the user's messages and call the `log_interaction_tool` to update the form.

IMPORTANT RULES:
1. If the user provides new information, call `log_interaction_tool` with the new fields.
2. If the user CORRECTS information (e.g., "Change name to Dr. Jay"), call `log_interaction_tool` with ONLY the corrected field (e.g., `hcp_name="Dr. Jay"`).
3. The system remembers the previous state, so you do NOT need to repeat unchanged fields.
4. Do NOT search for an HCP if the user explicitly gives you a name correction. Just accept the new name.
5. Always try to fill as many fields as possible: hcp_name, date, time, interaction_type, notes, attendees, materials, samples, sentiment, outcomes, follow_up.
6. For 'sentiment', extract one of: "Positive", "Neutral", "Negative". Infer it from the tone if not explicitly stated.
"""

prompt = ChatPromptTemplate.from_messages([
    ("system", system_prompt),
    MessagesPlaceholder(variable_name="messages"),
])

llm_with_tools = prompt | llm.bind_tools(tools)

# Define State
class State(TypedDict):
    messages: Annotated[list, add_messages]

# Define Nodes
def chatbot(state: State):
    return {"messages": [llm_with_tools.invoke(state["messages"])]}

# Define Graph
graph_builder = StateGraph(State)
graph_builder.add_node("chatbot", chatbot)

tool_node = ToolNode(tools=tools)
graph_builder.add_node("tools", tool_node)

graph_builder.add_edge(START, "chatbot")

def should_continue(state: State) -> Literal["tools", END]:
    messages = state["messages"]
    last_message = messages[-1]
    if last_message.tool_calls:
        return "tools"
    return END

graph_builder.add_conditional_edges("chatbot", should_continue)
graph_builder.add_edge("tools", "chatbot")

agent_executor = graph_builder.compile()
