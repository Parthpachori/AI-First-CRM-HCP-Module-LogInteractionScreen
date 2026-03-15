import requests
import json

try:
    response = requests.post(
        "http://localhost:8000/chat",
        json={"role": "user", "content": "Log a meeting with Dr. John Smith. We discussed Product X efficacy. He was positive and I gave him brochures."},
        headers={"Content-Type": "application/json"}
    )
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Error: {e}")
