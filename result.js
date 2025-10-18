// 🌙 Dark mode toggle
const toggleBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeIcon.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

document.addEventListener("DOMContentLoaded", () => {
  const mlContainer = document.getElementById("ml-prediction");
  const languageToggle = document.getElementById("language-toggle");
  const pageTitle = document.getElementById("page-title");

  // === Load actual backend result from localStorage ===
  const predictedCrop = localStorage.getItem("predicted_crop") || "Unknown Crop 🌾";
  const predictedYield = localStorage.getItem("predicted_yield") || "—";
  const predictedIncome = localStorage.getItem("predicted_income") || "—";
  const fertilizerSuggestion = localStorage.getItem("fertilizer_suggestion") || "—";
  const proposedSolution = localStorage.getItem("proposed_solution") || "—";

  const diseaseOccurrence = JSON.parse(localStorage.getItem("disease_occurrence") || "[]");

  // === Translations ===
  const translations = {
    en: {
      title: "🌾 Prediction Result",
      crop: "Suggested Crop:",
      yield: "Predicted Yield:",
      income: "Predicted Income:",
      fertilizer: "Fertilizer Suggested:",
      disease: "Disease Occurrence:",
      proposedSolution: "Proposed Solution:",
      download: "📥 Download Report"
    },
    ta: {
      title: "🌾 கணிப்பு முடிவு",
      crop: "பரிந்துரைக்கப்பட்ட பயிர்:",
      yield: "முன்னறியப்பட்ட விளைச்சல்:",
      income: "முன்னறியப்பட்ட வருமானம்:",
      fertilizer: "உர பரிந்துரை:",
      disease: "நோய் ஏற்படும் சாத்தியம்:",
      proposedSolution: "பாதுகாப்பு பரிந்துரை:",
      download: "📥 அறிக்கையை பதிவிறக்கவும்"
    },
    hi: {
      title: "🌾 पूर्वानुमान परिणाम",
      crop: "सुझाई गई फ़सल:",
      yield: "अनुमानित उत्पादन:",
      income: "अनुमानित आय:",
      fertilizer: "सुझाया गया उर्वरक:",
      disease: "रोग होने की संभावना:",
      proposedSolution: "प्रस्तावित समाधान:",
      download: "📥 रिपोर्ट डाउनलोड करें"
    }
  };

  // === Function to render result ===
  function renderCard(lang = "en") {
    const t = translations[lang];
    pageTitle.textContent = t.title;

    mlContainer.className = "result-card animate-pop-in";
    mlContainer.innerHTML = `
      <h2>${t.crop}</h2><p>${translations[lang][predictedCrop] || predictedCrop}</p>
      <img src="images/${predictedCrop.split(" ")[0].toLowerCase()}.jpg" alt="${predictedCrop}" class="crop-image"/>
      <h2>${t.yield}</h2><p>${predictedYield}</p>
      <h2>${t.income}</h2><p>${predictedIncome}</p>
      <h2>${t.fertilizer}</h2><p>${fertilizerSuggestion}</p>
      <h2>${t.disease}</h2>
      ${
        diseaseOccurrence.length > 0
          ? `<ul>${diseaseOccurrence.map(d => `<li>${d.name}: ${d.percentage}%</li>`).join("")}</ul>`
          : `<p>Data not available</p>`
      }
      <h2>${t.proposedSolution}</h2>
      <p>${proposedSolution}</p>
    `;

    const downloadBtn = document.getElementById("download-pdf");
    if (downloadBtn) downloadBtn.textContent = t.download;
  }

  // Default language = English
  renderCard("en");

  // 🌐 Handle language switch
  languageToggle.addEventListener("change", (e) => {
    renderCard(e.target.value);
  });

  // 📄 PDF Download
  const downloadBtn = document.getElementById("download-pdf");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      const pdfCapture = document.getElementById('pdf-capture');
      if (!pdfCapture) return;

      const topBar = document.querySelector('.top-bar');
      if (topBar) topBar.style.visibility = 'hidden';

      const animatedEls = pdfCapture.querySelectorAll('[class*="animate-"]');
      const prevClasses = [];
      animatedEls.forEach(el => {
        prevClasses.push(el.className);
        el.className = el.className.replace(/animate-[^\s]+/g, '');
      });

      pdfCapture.scrollIntoView({ behavior: 'instant', block: 'center' });

      document.fonts.ready.then(() => {
        setTimeout(() => {
          html2canvas(pdfCapture, {
            scale: 2,
            backgroundColor: '#fff',
            useCORS: true,
            allowTaint: true
          }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });

            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();
            let imgWidth = pageWidth - 40;
            let imgHeight = canvas.height * (imgWidth / canvas.width);
            if (imgHeight > pageHeight - 40) {
              imgHeight = pageHeight - 40;
              imgWidth = canvas.width * (imgHeight / canvas.height);
            }
            const x = (pageWidth - imgWidth) / 2;
            const y = 20;

            pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);
            pdf.save('agri_prediction_report.pdf');

            if (topBar) topBar.style.visibility = '';
            animatedEls.forEach((el, i) => (el.className = prevClasses[i]));
          });
        }, 350);
      });
    });
  }
});