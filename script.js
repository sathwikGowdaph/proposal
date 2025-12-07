// --- Dark mode toggle ---
function toggleDark() {
    document.body.classList.toggle("dark");
}

// --- Advanced No button movement ---
function moveNoButton() {
    const btn = document.getElementById("no-btn");
    btn.style.left = Math.random() * (window.innerWidth - 100) + "px";
    btn.style.top = Math.random() * (window.innerHeight - 100) + "px";
}

// --- Typing Effect ---
function typeEffect(text, elementId, speed = 70) {
    let i = 0;
    const el = document.getElementById(elementId);
    const interval = setInterval(() => {
        el.textContent += text.charAt(i);
        i++;
        if (i >= text.length) clearInterval(interval);
    }, speed);
}

// --- Floating Hearts ---
setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (20 + Math.random() * 20) + "px";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
}, 300);

// --- Confetti ---
function launchConfetti() {
    for (let i = 0; i < 150; i++) {
        const conf = document.createElement("div");
        conf.style.position = "fixed";
        conf.style.width = "8px";
        conf.style.height = "8px";
        conf.style.background = `hsl(${Math.random()*360},100%,50%)`;
        conf.style.left = Math.random()*100 + "vw";
        conf.style.top = "-10px";
        conf.style.opacity = "0.8";
        conf.style.animation = "confettiFall 3s linear forwards";
        document.body.appendChild(conf);

        setTimeout(() => conf.remove(), 3000);
    }
}

