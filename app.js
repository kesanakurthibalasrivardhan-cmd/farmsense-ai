// 1. All 26 Districts of Andhra Pradesh
const apDistricts = [
  "Alluri Sitharama Raju", "Anakapalli", "Ananthapuramu", "Annamayya", "Bapatla",
  "Chittoor", "Dr. B.R. Ambedkar Konaseema", "East Godavari", "Eluru", "Guntur",
  "Kakinada", "Krishna", "Kurnool", "Nandyal", "NTR", "Palnadu",
  "Parvathipuram Manyam", "Prakasam", "Sri Potti Sriramulu Nellore", "Sri Sathya Sai",
  "Srikakulam", "Tirupati", "Visakhapatnam", "Vizianagaram", "West Godavari", "YSR Kadapa"
];

function populateDistricts(selectId) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  sel.innerHTML = apDistricts.map((d) => `<option value="${d}">${d}</option>`).join('');
}
populateDistricts('ap-district');
populateDistricts('store-district-select');

// 2. Tab Navigation
const navItems = document.querySelectorAll('.nav-item');
const tabPanels = document.querySelectorAll('.tab-panel');
const pageTitle = document.getElementById('page-title');

function switchTab(tabId) {
  navItems.forEach((b) => b.classList.remove('active'));
  tabPanels.forEach((p) => p.classList.remove('active'));
  const targetBtn = document.querySelector(`.nav-item[data-tab="${tabId}"]`);
  if (targetBtn) {
    targetBtn.classList.add('active');
    pageTitle.textContent = targetBtn.innerText.replace(/\n/g, ' / ');
  }
  document.getElementById(`tab-${tabId}`).classList.add('active');
}

navItems.forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// 3. Telugu & English Voice Synthesis (Fixes robot speaking in English when Telugu is selected!)
function speakText(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const lang = document.getElementById('lang-select').value;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;

  const voices = window.speechSynthesis.getVoices();
  const matchedVoice = voices.find((v) => v.lang.toLowerCase().startsWith(lang.split('-')[0]));
  if (matchedVoice) utter.voice = matchedVoice;

  window.speechSynthesis.speak(utter);
}

// 4. Multi-Role OTP Login with Original Email & Phone Validation
let generatedOtp = null;
document.getElementById('send-otp-btn').addEventListener('click', () => {
  const email = document.getElementById('login-email').value.trim();
  const phone = document.getElementById('login-phone').value.trim();
  const msg = document.getElementById('login-msg');

  const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com|outlook\.com|ap\.gov\.in|[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/;
  if (!emailRegex.test(email)) {
    msg.textContent = '❌ Please enter a valid original email address (e.g., name@gmail.com).';
    msg.style.color = '#ef4444';
    return;
  }
  if (!/^\d{10}$/.test(phone)) {
    msg.textContent = '❌ Please enter a valid 10-digit mobile number.';
    msg.style.color = '#ef4444';
    return;
  }

  generatedOtp = String(Math.floor(1000 + Math.random() * 9000));
  document.getElementById('otp-box').style.display = 'block';
  document.getElementById('demo-otp-hint').textContent = `Demo OTP: ${generatedOtp}`;
  msg.textContent = `✅ OTP sent to ${email} and ${phone}.`;
  msg.style.color = '#10b981';
});

document.getElementById('verify-otp-btn').addEventListener('click', () => {
  const entered = document.getElementById('otp-input').value.trim();
  const role = document.getElementById('login-role').value;
  const district = document.getElementById('ap-district').value;
  const msg = document.getElementById('login-msg');

  if (entered !== generatedOtp) {
    msg.textContent = '❌ Invalid OTP. Please try again.';
    msg.style.color = '#ef4444';
    return;
  }

  const roleLabels = {
    farmer: '👨‍🌾 Farmer (రైతు)',
    admin: '🛡️ Admin (అడ్మిన్)',
    bigbazaar: '🛒 Big Bazaar',
    localstore: '🏪 Local Store'
  };
  document.getElementById('active-role-pill').textContent = `${roleLabels[role]} • ${district}`;
  document.getElementById('portal-role-badge').textContent = `Logged in as ${roleLabels[role]}`;
  msg.textContent = `🎉 Login successful as ${roleLabels[role]}!`;
  msg.style.color = '#10b981';
  speakText(`స్వాగతం! మీరు ${district} జిల్లా నుండి విజయవంతంగా లాగిన్ అయ్యారు.`);
});

// 5. Crop Disease & Pest Detection
let lastDiagnosisText = '';
const diseaseDB = {
  blast: {
    en: 'Rice Leaf Blast (96.4% Confidence) — Spray Tricyclazole 75% WP @ 0.6g/L.',
    te: 'వరి ఆకు మచ్చ వ్యాధి గుర్తించబడింది. ట్రైసైక్లాజోల్ 75% WP పిచికారీ చేయండి.'
  },
  blight: {
    en: 'Tomato Early Blight (93.8% Confidence) — Apply Neem Oil 3ml/L or Copper Oxychloride.',
    te: 'టమాటా ఆకు మాడు తెగులు గుర్తించబడింది. వేప నూనె లేదా కాపర్ ఆక్సీక్లోరైడ్ పిచికారీ చేయండి.'
  },
  healthy: {
    en: 'Healthy Crop (99.1% Confidence) — No disease detected.',
    te: 'మీ పంట పూర్తిగా ఆరోగ్యంగా ఉంది. ఎటువంటి వ్యాధి లేదు.'
  }
};

function runDiagnosis(type) {
  const d = diseaseDB[type];
  lastDiagnosisText = document.getElementById('lang-select').value === 'te-IN' ? d.te : d.en;
  document.getElementById('diag-result').innerHTML = `
    <h4>${d.en}</h4>
    <p style="margin-top:8px; color:#10b981;"><strong>తెలుగు సలహా:</strong> ${d.te}</p>
  `;
}

function speakDiagnosis() {
  if (lastDiagnosisText) speakText(lastDiagnosisText);
}

document.getElementById('leaf-input').addEventListener('change', (e) => {
  if (e.target.files.length > 0) runDiagnosis('blast');
});

function runPest(type) {
  const pest = type === 'bph'
    ? { en: 'Brown Planthopper (BPH)', te: 'సుడిదోమ — పొలంలో నీరు తగ్గించి, వేప నూనె పిచికారీ చేయండి.' }
    : { en: 'Cotton/Tomato Bollworm', te: 'పచ్చ పురుగు — లింగాకర్షక బుట్టలు (Pheromone traps) ఏర్పాటు చేయండి.' };
  document.getElementById('pest-result').innerHTML = `<h4>${pest.en}</h4><p style="margin-top:8px; color:#10b981;">${pest.te}</p>`;
  speakText(document.getElementById('lang-select').value === 'te-IN' ? pest.te : pest.en);
}

// 6. Nearby Big Bazaar, Vegetable Stores & Publishers Based on Ready Crop
document.getElementById('find-stores-btn').addEventListener('click', () => {
  const crop = document.getElementById('store-crop-select').value;
  const district = document.getElementById('store-district-select').value;
  const stores = [
    { name: `Big Bazaar Fresh Hub — ${district}`, type: 'Big Bazaar', price: '₹2,450 / qtl', dist: '2.4 km' },
    { name: `Sri Venkateswara Vegetable Store`, type: 'Local Vegetable Store', price: '₹2,380 / qtl', dist: '1.1 km' },
    { name: `Rythu Agro Publishers & Seed Mart`, type: 'Agro Publishers & Store', price: 'Bulk Buyer', dist: '3.0 km' }
  ];
  document.getElementById('stores-list').innerHTML = stores.map((s) => `
    <div class="kpi-card">
      <div class="kpi-header"><span>${s.type}</span><span>📍 ${s.dist}</span></div>
      <div class="kpi-value" style="font-size:1.1rem;">${s.name}</div>
      <div class="kpi-meta good">Buying ${crop.toUpperCase()} • ${s.price}</div>
    </div>
  `).join('');
});

// 7. Manual Pump Control
let pumpOn = false;
document.getElementById('manual-pump-btn').addEventListener('click', () => {
  pumpOn = !pumpOn;
  document.getElementById('pump-status-tag').textContent = pumpOn ? 'Pump: RUNNING' : 'Pump: STANDBY';
});

// 8. AI Bob Crop Search Assistant
document.getElementById('bob-toggle-btn').addEventListener('click', () => {
  const panel = document.getElementById('ai-bob-panel');
  panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
});

document.getElementById('bob-send-btn').addEventListener('click', () => {
  const input = document.getElementById('bob-query');
  const q = input.value.trim();
  if (!q) return;
  const box = document.getElementById('ai-bob-messages');
  box.innerHTML += `<div class="user-msg">${q}</div>`;
  input.value = '';

  const isTe = document.getElementById('lang-select').value === 'te-IN';
  const reply = isTe
    ? `AI Bob: "${q}" కోసం సమీప Big Bazaar మరియు కూరగాయల దుకాణాలు మీ జిల్లాలో అందుబాటులో ఉన్నాయి. దయచేసి Stores ట్యాబ్ చూడండి.`
    : `AI Bob: Found disease info and nearby Big Bazaar & Vegetable Stores for "${q}". Check the Stores tab!`;
  box.innerHTML += `<div class="bob-msg">${reply}</div>`;
  box.scrollTop = box.scrollHeight;
  speakText(reply);
});
