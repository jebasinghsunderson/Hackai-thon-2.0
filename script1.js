// 🌍 Translations
const translations = {
  en: {
    title: "🌱 AGRI-PREDICTION",
    predictBtn: "🌾 Predict Best Crop",
    soilType: "Soil Type",
    state: "State",
    season: "Season",
    fertilizer: "Fertilizer (kg)",
    pesticide: "Pesticide (kg)",
    area: "Land Area (in hectares)",
    cropYear: "Crop Year",
    placeholders: {
      soil: "Select soil type",
      fertilizer: "Enter fertilizer amount",
      pesticide: "Enter pesticide amount",
      area: "Enter area size",
    },
    soilOptions: ["Loamy", "Clayey", "Sandy", "Red", "Black"],
    stateOptions: [
      "Assam",
      "Karnataka",
      "Kerala",
      "Meghalaya",
      "West Bengal",
      "Puducherry",
      "Goa",
      "Andhra Pradesh",
      "Tamil Nadu",
      "Odisha",
      "Bihar",
      "Gujarat",
      "Madhya Pradesh",
      "Maharashtra",
      "Mizoram",
      "Punjab",
      "Uttar Pradesh",
      "Haryana",
      "Himachal Pradesh",
      "Tripura",
      "Nagaland",
      "Chhattisgarh",
      "Uttarakhand",
      "Jharkhand",
      "Delhi",
      "Manipur",
      "Jammu and Kashmir",
      "Telangana",
      "Arunachal Pradesh",
      "Sikkim",
    ],
    seasonOptions: [
      "Whole Year",
      "Kharif",
      "Rabi",
      "Autumn",
      "Summer",
      "Winter",
    ],
  },
  hi: {
    title: "🌱 कृषि भविष्यवाणी",
    predictBtn: "🌾 सर्वश्रेष्ठ फसल बताएं",
    soilType: "मिट्टी का प्रकार",
    state: "राज्य",
    season: "मौसम",
    fertilizer: "उर्वरक (किलो)",
    pesticide: "कीटनाशक (किलो)",
    area: "भूमि क्षेत्र (हेक्टेयर में)",
    cropYear: "फसल वर्ष",
    placeholders: {
      soil: "मिट्टी चुनें",
      fertilizer: "उर्वरक की मात्रा दर्ज करें",
      pesticide: "कीटनाशक की मात्रा दर्ज करें",
      area: "क्षेत्र का आकार दर्ज करें",
    },
    soilOptions: ["दोमट", "चिकनी", "रेतीली", "गाद"],
    stateOptions: [
      "असम",
      "कर्नाटक",
      "केरल",
      "मेघालय",
      "पश्चिम बंगाल",
      "पुडुचेरी",
      "गोवा",
      "आंध्र प्रदेश",
      "तमिलनाडु",
      "ओडिशा",
      "बिहार",
      "गुजरात",
      "मध्य प्रदेश",
      "महाराष्ट्र",
      "मिजोरम",
      "पंजाब",
      "उत्तर प्रदेश",
      "हरियाणा",
      "हिमाचल प्रदेश",
      "त्रिपुरा",
      "नागालैंड",
      "छत्तीसगढ़",
      "उत्तराखंड",
      "झारखंड",
      "दिल्ली",
      "मणिपुर",
      "जम्मू और कश्मीर",
      "तेलंगाना",
      "अरुणाचल प्रदेश",
      "सिक्किम",
    ],
    seasonOptions: [
      "पूरा वर्ष",
      "खरीफ",
      "रबी",
      "शरद ऋतु",
      "ग्रीष्म ऋतु",
      "शीत ऋतु",
    ],
  },
  ta: {
    title: "🌱 வேளாண்மை கணிப்பு",
    predictBtn: "🌾 சிறந்த பயிர் கணிக்க",
    soilType: "மண் வகை",
    state: "மாநிலம்",
    season: "பருவம்",
    fertilizer: "உரம் (கிலோ)",
    pesticide: "பூச்சிக்கொல்லி (கிலோ)",
    area: "நிலப்பரப்பு (ஹெக்டேர்)",
    cropYear: "பயிர் ஆண்டு",
    placeholders: {
      soil: "மண் தேர்ந்தெடுக்கவும்",
      fertilizer: "உரத்தின் அளவை உள்ளிடவும்",
      pesticide: "பூச்சிக்கொல்லியின் அளவை உள்ளிடவும்",
      area: "பரப்பளவை உள்ளிடவும்",
    },
    soilOptions: ["கரிமண்", "களிமண்", "மணல்", "சேறு"],
    stateOptions: [
      "அஸ்ஸாம்",
      "கர்நாடகா",
      "கேரளா",
      "மேகாலயா",
      "மேற்கு வங்காளம்",
      "புதுச்சேரி",
      "கோவா",
      "ஆந்திரா",
      "தமிழ்நாடு",
      "ஒடிசா",
      "பீகார்",
      "குஜராத்",
      "மத்திய பிரதேசம்",
      "மகாராஷ்டிரா",
      "மிசோரம்",
      "பஞ்சாப்",
      "உத்தர பிரதேசம்",
      "ஹரியானா",
      "இமாச்சல பிரதேசம்",
      "திரிபுரா",
      "நாகாலாந்து",
      "சத்தீஸ்கர்",
      "உத்தரகாண்ட்",
      "ஜார்கண்ட்",
      "டெல்லி",
      "மணிப்பூர்",
      "ஜம்மு காஷ்மீர்",
      "தெலுங்கானா",
      "அருணாச்சல பிரதேசம்",
      "சிக்கிம்",
    ],
    seasonOptions: [
      "முழு ஆண்டு",
      "கரீஃப்",
      "ரபி",
      "இலையுதிர் காலம்",
      "கோடை",
      "குளிர்காலம்",
    ],
  },
};

// Populate dropdowns
function populateDropdowns(lang) {
  const t = translations[lang];
  ["soil_type", "state", "season"].forEach((id) => {
    const sel = document.getElementById(id);
    sel.innerHTML = ""; // clear
    let options = [];
    if (id === "soil_type") options = t.soilOptions;
    if (id === "state") options = t.stateOptions;
    if (id === "season") options = t.seasonOptions;
    options.forEach((opt) => sel.add(new Option(opt, opt)));
  });
}

// Change language
function changeLanguage(lang) {
  const t = translations[lang];
  document.getElementById("main-title").textContent = t.title;
  document.getElementById("label-soil").textContent = t.soilType + ":";
  document.getElementById("label-state").textContent = t.state + ":";
  document.getElementById("label-season").textContent = t.season + ":";
  document.getElementById("label-fertilizer").textContent = t.fertilizer + ":";
  document.getElementById("label-pesticide").textContent = t.pesticide + ":";
  document.getElementById("label-area").textContent = t.area + ":";
  document.getElementById("label-year").textContent = t.cropYear + ":";
  document.getElementById("predict-btn").textContent = t.predictBtn;

  populateDropdowns(lang);
}

// Wait for DOM
window.addEventListener("DOMContentLoaded", () => {
  changeLanguage("en");

  document.getElementById("language-toggle").addEventListener("change", (e) => {
    changeLanguage(e.target.value);
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    document.getElementById("theme-icon").textContent =
      document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
  });

  // Form submit
  document.getElementById("agriForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const resultDiv = document.getElementById("result");
    resultDiv.textContent = "🌾 Processing... please wait.";

    const data = {
      Fertilizer: parseFloat(document.getElementById("fertilizer").value),
      Pesticide: parseFloat(document.getElementById("pesticide").value),
      Area: parseFloat(document.getElementById("area").value),
      Season: document.getElementById("season").value.trim(),
      State: document.getElementById("state").value.trim(),
      Crop_Year: parseInt(document.getElementById("crop_year").value),
      N: parseFloat(document.getElementById("N").value),
      P: parseFloat(document.getElementById("P").value),
      K: parseFloat(document.getElementById("K").value),
      temperature: parseFloat(document.getElementById("temperature").value),
      humidity: parseFloat(document.getElementById("humidity").value),
      ph: parseFloat(document.getElementById("ph").value),
      rainfall: parseFloat(document.getElementById("rainfall").value),
      Moisture: parseFloat(document.getElementById("moisture").value),
      Soil_Type: document.getElementById("soil_type").value.trim(),
    };

    try {
      const response = await fetch(
        "https://agro-model-c4o9.onrender.com/predict",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        },
      );
      if (!response.ok) throw new Error("Server returned an error");
      const result = await response.json();
      if (result.error) throw new Error(result.error);
      localStorage.setItem("predictionResult", JSON.stringify(result));
      window.location.href = "result.html";
    } catch (error) {
      console.error(error);
      resultDiv.innerHTML = `<p style="color:red;">❌ Error: ${error.message}</p>`;
    }
  });
});
