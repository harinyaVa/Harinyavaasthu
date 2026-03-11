let currentLang = 'te'; // Default is Telugu

function toggleLanguage() {
    const btn = document.getElementById('langBtn');
    
    if (currentLang === 'te') {
        // Change to English
        document.querySelectorAll('[data-en]').forEach(el => {
            el.innerHTML = el.getAttribute('data-en');
        });
        btn.innerText = "తెలుగు";
        currentLang = 'en';
    } else {
        // Change to Telugu
        document.querySelectorAll('[data-te]').forEach(el => {
            el.innerHTML = el.getAttribute('data-te');
        });
        btn.innerText = "English";
        currentLang = 'te';
    }
}

// Side Navigation Toggle
function toggleNav() {
    const sideNav = document.getElementById("mySidenav");
    if (sideNav.style.width === "250px") {
        sideNav.style.width = "0";
    } else {
        sideNav.style.width = "250px";
    }
}

// Simple Tip Logic
const tips = {
    te: ["ఈశాన్యంలో బరువులు ఉంచవద్దు.", "సింహద్వారం ఎప్పుడూ శుభ్రంగా ఉంచాలి.", "వంటగది ఆగ్నేయ మూలలో ఉండాలి."],
    en: ["Do not place heavy weights in the Northeast.", "Main entrance should always be clean.", "Kitchen should be in the Southeast corner."]
};

document.getElementById('newTipBtn').addEventListener('click', () => {
    const tipList = tips[currentLang];
    const randomTip = tipList[Math.floor(Math.random() * tipList.length)];
    document.getElementById('tip-text').innerText = randomTip;
});

// Initialize with a tip
window.onload = () => {
    document.getElementById('tip-text').innerText = tips['te'][0];
};