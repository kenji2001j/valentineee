const introSection = document.getElementById('intro-section');
const quizSection = document.getElementById('quiz-section');
const messageSection = document.getElementById('message-section');
const typewriterElement = document.getElementById('typewriter-text');
const btnNext = document.getElementById('btn-next');
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const music = document.getElementById('background-music');
const lines = [
    "Hola, soy tu novio :3 qusiera que supieras que siempre te pienso.",
    "Cada día siento que te quiero mucho más, me encanta todo de ti",
    "lo graciosita que eres (a veces más que yo), esos ojitos hermosos",
    "tus besitos, tus caricias y tus abrazos, me derrito jaja",
    "me encanta tu forma de quererme",
    "Eres lo mejor que me ha pasado, mi niña.",
    "Perdón por lo que hice, sí? De verdad estoy muy arrepentido",
    "no voy a dejarte nunca, espero que me puedas volver a querer",
    "Y como dice la canción que está sonando",
    "SÉ QUE ERES TÚ, EN ESTA Y MIL REALIDADES <3",
    "Te amo mi princesa",
    "Ahora si dale a CONTINUAR OK?"
];

let lineIndex = 0;
let charIndex = 0;

function typeWriter() {
    if (lineIndex < lines.length) {
        if (charIndex < lines[lineIndex].length) {
            typewriterElement.innerHTML += lines[lineIndex].charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 50); // Velocidad de escritura
        } else {
            typewriterElement.innerHTML += "<br>";
            lineIndex++;
            introSection.scrollTop = introSection.scrollHeight;
            charIndex = 0;
            setTimeout(typeWriter, 1000); // Pausa entre líneas
        }
    } else {
        btnNext.classList.remove('hidden'); // Mostrar botón al terminar
    }
}


document.body.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        music.volume = 0.2;
        typeWriter();
    }
}, { once: true });



btnNext.addEventListener('click', () => {
    introSection.classList.add('hidden');
    quizSection.classList.remove('hidden');
});


btnYes.addEventListener('click', () => {
    quizSection.classList.add('hidden');
    messageSection.classList.remove('hidden');
});


btnNo.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - btnNo.offsetWidth);
    const y = Math.random() * (window.innerHeight - btnNo.offsetHeight);
    btnNo.style.position = 'absolute';
    btnNo.style.left = `${x}px`;
    btnNo.style.top = `${y}px`;
});


const floatingMessages = ["Me encantas❤️", "Mi princesa hermosa✨", "Te amo, mi loba", "Eres lo más hermoso que han visto mis ojitos 😍", "Siempre quiero estar juntito a ti"];
function createFloatingText() {
    const text = document.createElement('div');
    text.className = 'floating-text';
    text.innerText = floatingMessages[Math.floor(Math.random() * floatingMessages.length)];
    text.style.left = Math.random() * 100 + "vw";
    const duration = Math.random() * 3 + 4;
    text.style.animationDuration = duration + "s";
    document.body.appendChild(text);
    setTimeout(() => text.remove(), duration * 1000);
}
setInterval(createFloatingText, 600);