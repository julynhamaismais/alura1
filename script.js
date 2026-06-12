const canvas = document.getElementById('monalisaCanvas');
const ctx = canvas.getContext('2d');

// Variáveis para rastreamento do mouse
let mouseX = canvas.width / 2;
let mouseY = canvas.height / 2;

// Coordenadas dos olhos
const leftEyeX = 130;
const leftEyeY = 160;
const rightEyeX = 270;
const rightEyeY = 160;
const eyeRadius = 12;
const pupilRadius = 6;

// Cores originais da Mona Lisa
const colors = {
    skinTone: '#D4A574',
    shadowSkin: '#A0826D',
    darkShadow: '#6B4423',
    hairBrown: '#3E2723',
    darkHair: '#1A0E0A',
    backgroundLeft: '#8B7355',
    backgroundRight: '#7A6B5A',
    lipColor: '#C96B6B',
    eyeWhite: '#F5F5F0',
    eyeBrown: '#3E2723',
    clothingColor: '#3E2723',
};

// Event listener para movimento do mouse
document.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
});

// Função para desenhar o rosto
function drawFace() {
    // Rosto principal (óvalo)
    ctx.fillStyle = colors.skinTone;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2, canvas.height / 2 - 20, 90, 110, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sombreado no lado esquerdo do rosto
    ctx.fillStyle = colors.shadowSkin;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 - 70, canvas.height / 2 - 20, 40, 100, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Sombra profunda no lado esquerdo
    ctx.fillStyle = colors.darkShadow;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 - 85, canvas.height / 2, 20, 80, 0.4, 0, Math.PI * 2);
    ctx.fill();

    // Pescoço
    ctx.fillStyle = colors.skinTone;
    ctx.fillRect(canvas.width / 2 - 30, canvas.height / 2 + 90, 60, 60);

    // Sombra no pescoço
    ctx.fillStyle = colors.shadowSkin;
    ctx.fillRect(canvas.width / 2 - 30, canvas.height / 2 + 90, 15, 60);
}

// Função para desenhar cabelo
function drawHair() {
    ctx.fillStyle = colors.darkHair;

    // Cabelo topo
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2, canvas.height / 2 - 120, 95, 50, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cabelo lado esquerdo
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 95, canvas.height / 2 - 20);
    ctx.quadraticCurveTo(canvas.width / 2 - 110, canvas.height / 2 + 30, canvas.width / 2 - 85, canvas.height / 2 + 80);
    ctx.quadraticCurveTo(canvas.width / 2 - 70, canvas.height / 2 + 40, canvas.width / 2 - 95, canvas.height / 2 - 20);
    ctx.fill();

    // Cabelo lado direito
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 + 95, canvas.height / 2 - 20);
    ctx.quadraticCurveTo(canvas.width / 2 + 110, canvas.height / 2 + 30, canvas.width / 2 + 85, canvas.height / 2 + 80);
    ctx.quadraticCurveTo(canvas.width / 2 + 70, canvas.height / 2 + 40, canvas.width / 2 + 95, canvas.height / 2 - 20);
    ctx.fill();

    // Detalhes de cabelo (fios)
    ctx.strokeStyle = colors.hairBrown;
    ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo(canvas.width / 2 - 90 + i * 25, canvas.height / 2 - 130);
        ctx.quadraticCurveTo(canvas.width / 2 - 85 + i * 25, canvas.height / 2 - 50, canvas.width / 2 - 80 + i * 25, canvas.height / 2 + 10);
        ctx.stroke();
    }
}

// Função para desenhar os olhos com movimento do mouse
function drawEyes() {
    // Olho esquerdo
    drawEye(leftEyeX, leftEyeY);
    // Olho direito
    drawEye(rightEyeX, rightEyeY);
}

// Função auxiliar para desenhar um olho individual
function drawEye(eyeX, eyeY) {
    // Fundo do olho (branco)
    ctx.fillStyle = colors.eyeWhite;
    ctx.beginPath();
    ctx.arc(eyeX, eyeY, eyeRadius, 0, Math.PI * 2);
    ctx.fill();

    // Contorno do olho
    ctx.strokeStyle = colors.eyeBrown;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(eyeX, eyeY, eyeRadius, 0, Math.PI * 2);
    ctx.stroke();

    // Calcular a direção para a pupila acompanhar o mouse
    const angle = Math.atan2(mouseY - eyeY, mouseX - eyeX);
    const pupilDistance = eyeRadius - pupilRadius - 2;
    const pupilX = eyeX + Math.cos(angle) * pupilDistance;
    const pupilY = eyeY + Math.sin(angle) * pupilDistance;

    // Pupila (preta)
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(pupilX, pupilY, pupilRadius, 0, Math.PI * 2);
    ctx.fill();

    // Reflexo de luz na pupila
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(pupilX - 2, pupilY - 2, 2, 0, Math.PI * 2);
    ctx.fill();
}

// Função para desenhar sobrancelhas
function drawEyebrows() {
    ctx.strokeStyle = colors.darkHair;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';

    // Sobrancelha esquerda
    ctx.beginPath();
    ctx.moveTo(105, 135);
    ctx.quadraticCurveTo(130, 125, 155, 135);
    ctx.stroke();

    // Sobrancelha direita
    ctx.beginPath();
    ctx.moveTo(245, 135);
    ctx.quadraticCurveTo(270, 125, 295, 135);
    ctx.stroke();
}

// Função para desenhar nariz
function drawNose() {
    ctx.fillStyle = colors.shadowSkin;

    // Estrutura do nariz
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, canvas.height / 2 - 30);
    ctx.lineTo(canvas.width / 2 - 8, canvas.height / 2 + 20);
    ctx.lineTo(canvas.width / 2, canvas.height / 2 + 25);
    ctx.lineTo(canvas.width / 2 + 8, canvas.height / 2 + 20);
    ctx.closePath();
    ctx.fill();

    // Sombra no nariz
    ctx.fillStyle = colors.darkShadow;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 8, canvas.height / 2 + 20);
    ctx.lineTo(canvas.width / 2 - 5, canvas.height / 2 + 25);
    ctx.lineTo(canvas.width / 2, canvas.height / 2 + 25);
    ctx.lineTo(canvas.width / 2 - 8, canvas.height / 2 + 20);
    ctx.fill();
}

// Função para desenhar boca
function drawMouth() {
    ctx.strokeStyle = colors.lipColor;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    // Lábio superior
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 35, canvas.height / 2 + 50);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height / 2 + 60, canvas.width / 2 + 35, canvas.height / 2 + 50);
    ctx.stroke();

    // Lábio inferior
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 35, canvas.height / 2 + 50);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height / 2 + 55, canvas.width / 2 + 35, canvas.height / 2 + 50);
    ctx.stroke();

    // Preenchimento do lábio
    ctx.fillStyle = colors.lipColor;
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 35, canvas.height / 2 + 50);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height / 2 + 58, canvas.width / 2 + 35, canvas.height / 2 + 50);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height / 2 + 56, canvas.width / 2 - 35, canvas.height / 2 + 50);
    ctx.fill();
    ctx.globalAlpha = 1.0;
}

// Função para desenhar a roupa
function drawClothing() {
    ctx.fillStyle = colors.clothingColor;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 30, canvas.height / 2 + 90);
    ctx.lineTo(canvas.width / 2 - 80, canvas.height / 2 + 200);
    ctx.lineTo(canvas.width / 2 + 80, canvas.height / 2 + 200);
    ctx.lineTo(canvas.width / 2 + 30, canvas.height / 2 + 90);
    ctx.closePath();
    ctx.fill();

    // Detalhe da roupa (textura)
    ctx.strokeStyle = colors.darkShadow;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.3;
    for (let i = 0; i < 10; i++) {
        ctx.beginPath();
        ctx.moveTo(canvas.width / 2 - 30 - i * 10, canvas.height / 2 + 90);
        ctx.lineTo(canvas.width / 2 - 80 - i * 10, canvas.height / 2 + 200);
        ctx.stroke();
    }
    ctx.globalAlpha = 1.0;
}

// Função para desenhar o fundo
function drawBackground() {
    // Fundo gradiente da paisagem
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, colors.backgroundLeft);
    gradient.addColorStop(1, colors.backgroundRight);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Elementos de paisagem (rio ao fundo)
    ctx.fillStyle = 'rgba(100, 150, 180, 0.5)';
    ctx.beginPath();
    ctx.moveTo(0, canvas.height * 0.6);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.5, canvas.width, canvas.height * 0.65);
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();

    // Estrada/caminho
    ctx.fillStyle = 'rgba(120, 100, 80, 0.4)';
    ctx.beginPath();
    ctx.moveTo(0, canvas.height * 0.65);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.7, canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();
}

// Função para animar
function animate() {
    // Limpar o canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Desenhar todos os elementos na ordem correta
    drawBackground();
    drawFace();
    drawHair();
    drawClothing();
    drawEyebrows();
    drawNose();
    drawMouth();
    drawEyes(); // Desenhar os olhos por último para que a pupila fique sempre visível

    // Continuar a animação
    requestAnimationFrame(animate);
}

// Iniciar a animação
animate();