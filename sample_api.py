import requests

url = "https://agro-model-c4o9.onrender.com/predict"

# Example input data (match your InputData schema)
data = {
     "Fertilizer": 10,
    "Pesticide": 10,
   # Annual_Rainfall: float
    "Area": 100,
    #Crop: str
    "Season": "Rabi",
    "State": "Assam",
    "Crop_Year": 2025,
    "N": 20,
    "P": 20,
    "K": 12,
    "temperature": 32,
    "humidity": 13,
    "ph": 4,
    "rainfall": 100,
    "Moisture": 42,
    "Soil_Type": "Loamy"
}
response = requests.post(url, json=data)

if response.status_code == 200:
    print("Prediction:", response.json())
else:
    print("Error:", response.status_code, response.text)