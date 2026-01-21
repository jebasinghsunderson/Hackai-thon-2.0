# 🌾 AGRI-PREDICTION: Agricultural Yield & Crop Recommendation System

[![Status](https://img.shields.io/badge/Status-Active-brightgreen)]() [![License](https://img.shields.io/badge/License-MIT-blue)]()

An intelligent web application that predicts the optimal crop, fertilizer, and yield for farmers by combining three machine learning models. The system accepts 12 input parameters related to soil, weather, and agricultural practices to provide data-driven crop recommendations.

## 📋 Table of Contents

- [Features](#features)
- [Project Architecture](#project-architecture)
- [Tech Stack](#tech-stack)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Input Parameters](#input-parameters)
- [Contributing](#contributing)

## ✨ Features

- **Multi-Model Prediction**: Combines 3 ML models for crop, fertilizer, and yield predictions
- **12 Input Parameters**: Accepts comprehensive agricultural and environmental data
- **Multi-Language Support**: Available in English (en), Hindi (hi), and Tamil (ta)
- **Dark Mode Toggle**: User-friendly interface with light and dark themes
- **Real-time Predictions**: Get instant recommendations from the ML model API
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Result Persistence**: Stores prediction results in browser localStorage

## 🏗️ Project Architecture

```
┌─────────────────────────────────────────────────────────┐
│         Frontend (HTML/CSS/JavaScript)                  │
│      - index.html: Input form with 12 parameters       │
│      - result.html: Display prediction results          │
│      - script1.js: Form handling & API calls            │
│      - result.js: Results display & localization        │
│      - style.css: Responsive styling                    │
└──────────────────┬──────────────────────────────────────┘
                   │
                   │ HTTP POST Request
                   │ (JSON with 12 parameters)
                   ▼
┌─────────────────────────────────────────────────────────┐
│   Backend API (FastAPI/Model Server)                   │
│  Endpoint: https://agro-model-c4o9.onrender.com/predict│
│                                                         │
│  ML Models:                                             │
│  ├─ Crop Recommendation Model                          │
│  ├─ Fertilizer Recommendation Model                    │
│  └─ Yield Prediction Model                             │
└─────────────────────────────────────────────────────────┘
```

## 🛠️ Tech Stack

### Frontend
- **HTML5**: Semantic markup for form structure
- **CSS3**: Responsive styling with flexbox/grid
- **JavaScript**: Form handling, API communication, localStorage management
- **Features**: Multi-language support, dark mode, real-time validation

### Backend (Model Server)
- **Framework**: FastAPI or similar Python web framework
- **ML Libraries**: scikit-learn, pandas, numpy
- **Deployment**: Render.com or similar cloud platform
- **API Format**: RESTful API accepting JSON input

## 📦 Installation & Setup

### Prerequisites
- Web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for API calls)
- Python 3.8+ (if running local API server)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/jebasinghsunderson/Hackai-thon-2.0.git
   cd Hackai-thon-2.0
   ```

2. **Open in browser**
   ```bash
   # Simply open index.html in your web browser
   # Or use a local server
   python -m http.server 8000
   # Visit: http://localhost:8000
   ```

3. **Configure API Endpoint** (if using local API)
   - Edit `script1.js` line where fetch URL is defined
   - Change `http://127.0.0.1:8000/predict` to your API endpoint

## 🚀 Usage

### Web Interface

1. **Open Application**
   - Open `index.html` in your web browser

2. **Select Language**
   - Choose from English, Hindi, or Tamil using the language dropdown

3. **Fill Input Form**
   - Enter all 12 required parameters (see [Input Parameters](#input-parameters))
   - Form includes dropdowns for categorical inputs (Soil Type, State, Season)

4. **Submit for Prediction**
   - Click the "Predict Best Crop" button
   - Wait for the API to process the request

5. **View Results**
   - Automatic redirect to `result.html` with predictions
   - Results include:
     - Recommended Crop
     - Fertilizer Dosage
     - Expected Yield
     - Additional Agricultural Insights

### Python Integration

You can also make predictions programmatically using `sample_api.py`:

```python
import requests

url = "https://agro-model-c4o9.onrender.com/predict"

data = {
    "Fertilizer": 10,          # kg
    "Pesticide": 10,           # kg
    "Area": 100,               # hectares
    "Season": "Rabi",          # str
    "State": "Assam",          # str
    "Crop_Year": 2025,         # int
    "N": 20,                   # Nitrogen (kg/ha)
    "P": 20,                   # Phosphorus (kg/ha)
    "K": 12,                   # Potassium (kg/ha)
    "temperature": 32,        # Celsius
    "humidity": 13,            # %
    "ph": 4,                   # pH value
    "rainfall": 100,           # mm
    "Moisture": 42,            # %
    "Soil_Type": "Loamy"       # str
}

response = requests.post(url, json=data)
if response.status_code == 200:
    predictions = response.json()
    print("Predictions:", predictions)
else:
    print(f"Error: {response.status_code} - {response.text}")
```

## 📡 API Documentation

### Base URL
```
https://agro-model-c4o9.onrender.com
```

### Endpoints

#### POST /predict
Makes crop, fertilizer, and yield predictions based on input parameters.

**Request Headers**
```
Content-Type: application/json
```

**Request Body**
```json
{
  "Fertilizer": float,      // kg
  "Pesticide": float,       // kg
  "Area": float,            // hectares
  "Season": string,         // "Rabi", "Kharif", etc.
  "State": string,          // Indian state name
  "Crop_Year": integer,     // YYYY format
  "N": float,               // Nitrogen kg/ha
  "P": float,               // Phosphorus kg/ha
  "K": float,               // Potassium kg/ha
  "temperature": float,     // Celsius
  "humidity": float,        // Percentage (0-100)
  "ph": float,              // pH value (0-14)
  "rainfall": float,        // mm
  "Moisture": float,        // Percentage (0-100)
  "Soil_Type": string       // "Loamy", "Clayey", "Sandy", etc.
}
```

**Response (Success - 200)**
```json
{
  "predicted_crop": "Rice",
  "predicted_yield": 45.2,
  "fertilizer_suggestion": "15 kg NPK (15:15:15)",
  "disease_occurrence": [],
  "proposed_solution": "Apply recommended fertilizer during monsoon"
}
```

**Response (Error)**
```json
{
  "error": "Invalid input parameters",
  "details": "Missing required field: Soil_Type"
}
```

## 📁 Project Structure

```
Hackai-thon-2.0/
├── index.html          # Main input form page
├── result.html         # Results display page
├── script1.js          # Form logic & API integration
├── result.js           # Results display logic
├── style.css           # Styling for index page
├── result.css          # Styling for results page
├── sample_api.py       # Python example for API usage
├── temp.py             # Temporary/helper script
└── README.md           # This file
```

## 🧠 How It Works

### Prediction Flow

1. **User Input**: Farmer enters 12 agricultural parameters via the web form
2. **Data Validation**: JavaScript validates all inputs on the frontend
3. **API Request**: Data is sent as JSON to the backend ML server
4. **Model Processing**: 
   - Crop Recommendation Model processes input
   - Fertilizer Recommendation Model generates suggestion
   - Yield Prediction Model estimates crop yield
5. **Result Generation**: Combined predictions are returned as JSON
6. **Storage**: Results saved in browser localStorage
7. **Display**: Results page renders predictions with localized text

### ML Models

- **Crop Model**: Predicts suitable crops based on soil, climate, and region
- **Fertilizer Model**: Recommends optimal fertilizer composition and dosage
- **Yield Model**: Estimates crop yield in quintals or tons

## 📊 Input Parameters

| Parameter | Type | Unit | Range | Description |
|-----------|------|------|-------|-------------|
| Soil_Type | String | - | Loamy, Clayey, Sandy, Red, Black | Type of soil |
| State | String | - | Indian States | Geographic location |
| Season | String | - | Kharif, Rabi, Summer, etc. | Agricultural season |
| Fertilizer | Float | kg | 0-100+ | Total fertilizer quantity |
| Pesticide | Float | kg | 0-100+ | Pesticide quantity |
| Area | Float | hectares | 0-1000+ | Farm area |
| Crop_Year | Integer | YYYY | 2000-2100 | Year of cultivation |
| N | Float | kg/ha | 0-250 | Nitrogen level |
| P | Float | kg/ha | 0-150 | Phosphorus level |
| K | Float | kg/ha | 0-300 | Potassium level |
| temperature | Float | °C | -10 to 50 | Average temperature |
| humidity | Float | % | 0-100 | Air humidity |
| ph | Float | - | 0-14 | Soil pH value |
| rainfall | Float | mm | 0-3000 | Annual rainfall |
| Moisture | Float | % | 0-100 | Soil moisture |

## 🌍 Supported Languages

- **English** (en) - Full support
- **Hindi** (hi) - Full support with Indian state names
- **Tamil** (ta) - Full support with localized labels

## 🎨 UI Features

- **Dark Mode**: Toggle between light and dark themes
- **Responsive Layout**: Adapts to desktop, tablet, and mobile screens
- **Form Validation**: Real-time input validation and error messages
- **Loading States**: Visual feedback during API requests
- **Results History**: Predictions stored in localStorage

## 🔄 Browser Compatibility

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🐛 Troubleshooting

### API Connection Error
- **Issue**: "Error: Server returned an error"
- **Solution**: Check internet connection and API server status
- **Fallback**: Verify API endpoint URL in script1.js

### CORS Error
- **Issue**: Cross-Origin Request Blocked
- **Solution**: Backend must have CORS enabled for frontend domain
- **Alternative**: Use browser extension or proxy for testing

### Results Not Displaying
- **Issue**: Blank result.html page
- **Solution**: Check browser localStorage is enabled
- **Debug**: Open browser console and check localStorage contents

## 📝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/YourFeature`)
3. **Commit** your changes (`git commit -m 'Add YourFeature'`)
4. **Push** to the branch (`git push origin feature/YourFeature`)
5. **Open** a Pull Request

### Areas for Contribution
- Additional language support
- Enhanced ML models
- Mobile app development
- Improved error handling
- Performance optimization
- Documentation improvements

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Jebasingh Sunderson**
- GitHub: [@jebasinghsunderson](https://github.com/jebasinghsunderson)
- Project: Hackai-thon-2.0

## 🙏 Acknowledgments

- Machine Learning Models: Developed using scikit-learn, pandas, and numpy
- Deployment: Hosted on Render.com
- Hackathon: Part of agricultural AI innovation initiative

## 📞 Support

For issues, suggestions, or questions:
1. Open an [Issue](https://github.com/jebasinghsunderson/Hackai-thon-2.0/issues)
2. Check existing documentation
3. Review API response error messages

---

**Note**: This application uses a remote ML model API. Ensure stable internet connection for accurate predictions. Results are based on machine learning models and should be validated by agricultural experts before implementation.

*Last Updated: January 21, 2026*
