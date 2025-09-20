// =====================================
// FUNCIONES DE INTERFAZ DE USUARIO - ALMA
// =====================================

// Variables globales para UI
let isTyping = false;
let currentTopic = null;

// =====================================
// CONFIGURACIÓN DE TEMAS
// =====================================

const topicConfigs = {
    ansiedad: {
        icon: '🌱',
        name: 'Manejo de Ansiedad',
        welcomeTitle: 'Hola, estoy aquí para ayudarte con la ansiedad',
        welcomeText: 'En este espacio nos enfocaremos específicamente en técnicas y estrategias para manejar la ansiedad. Cuéntame, ¿cómo te sientes en este momento?',
        placeholder: 'Describe tus síntomas de ansiedad o lo que sientes...'
    },
    estres: {
        icon: '🌊',
        name: 'Gestión del Estrés',
        welcomeTitle: 'Aquí para ayudarte a gestionar el estrés',
        welcomeText: 'El estrés es parte de la vida, pero podemos aprender a manejarlo mejor. Este espacio está dedicado a encontrar estrategias que funcionen para ti.',
        placeholder: 'Cuéntame qué situaciones te generan más estrés...'
    },
    autoestima: {
        icon: '✨',
        name: 'Autoestima',
        welcomeTitle: 'Trabajemos juntos en tu autoestima',
        welcomeText: 'Tu valor como persona es incondicional. En este espacio exploraremos formas de reconocer y fortalecer tu autoestima.',
        placeholder: 'Comparte cómo te sientes contigo mismo/a...'
    },
    relaciones: {
        icon: '🤝',
        name: 'Relaciones',
        welcomeTitle: 'Mejoremos tus relaciones interpersonales',
        welcomeText: 'Las relaciones saludables enriquecen nuestra vida. Aquí trabajaremos en comunicación, límites y conexión auténtica.',
        placeholder: 'Describe los desafíos en tus relaciones...'
    },
    sueno: {
        icon: '🌙',
        name: 'Problemas de Sueño',
        welcomeTitle: 'Trabajemos en mejorar tu descanso',
        welcomeText: 'Un buen descanso es fundamental para tu bienestar. Vamos a crear estrategias personalizadas para mejorar tu sueño.',
        placeholder: 'Cuéntame sobre tus patrones de sueño...'
    },
    motivacion: {
        icon: '🚀',
        name: 'Motivación',
        welcomeTitle: 'Reconectemos con tu motivación interna',
        welcomeText: 'La motivación puede fluctuar, y eso es normal. Aquí exploraremos qué te impulsa y cómo mantener ese fuego interno encendido.',
        placeholder: 'Comparte qué te ha hecho perder la motivación...'
    }
};

// =====================================
// NAVEGACIÓN ENTRE PÁGINAS
// =====================================

function openTopicChat(topicKey) {
    currentTopic = topicKey;
    const config = topicConfigs[topicKey];
    
    // Actualizar UI del chat
    document.getElementById('chatTopicIcon').textContent = config.icon;
    document.getElementById('chatTopicName').textContent = config.name;
    document.getElementById('topicWelcomeTitle').textContent = config.welcomeTitle;
    document.getElementById('topicWelcomeText').textContent = config.welcomeText;
    document.getElementById('messageInput').placeholder = config.placeholder;
    
    // Mostrar chat y ocultar landing
    document.getElementById('landingPage').classList.add('hidden');
    document.getElementById('chatContainer').classList.add('active');
    document.querySelector('.back-button').style.display = 'flex';
    
    // Limpiar mensajes anteriores
    clearPreviousMessages();
    
    // Focus en input
    setTimeout(() => {
        document.getElementById('messageInput').focus();
    }, 500);

    // Inicializar memoria para el nuevo tema
    SimpleMemory.setCurrentTopic(topicKey);
}

function goToHome() {
    document.getElementById('chatContainer').classList.remove('active');
    
    setTimeout(() => {
        document.getElementById('landingPage').classList.remove('hidden');
        document.querySelector('.back-button').style.display = 'none';
        currentTopic = null;
    }, 300);
    
    // Limpiar input
    const input = document.getElementById('messageInput');
    input.value = '';
    input.style.height = 'auto';
    
    // Resetear memoria de sesión
    SimpleMemory.reset();
    
    showTemporaryMessage('Nueva sesión iniciada', 'info');
}

function openPsychologist() {
    window.open('psicologos.html', '_blank');
}

function openRegister() {
    showTemporaryMessage('Funcionalidad de registro próximamente...', 'info');
}

// =====================================
// FUNCIONES DE MENSAJES
// =====================================

function addMessage(content, isUser = false) {
    const messagesContainer = document.getElementById('chatMessages');
    const welcomeMessage = messagesContainer.querySelector('.welcome-message');
    
    // Ocultar mensaje de bienvenida al primer mensaje
    if (welcomeMessage && SimpleMemory.getMessageCount() === 0) {
        welcomeMessage.style.display = 'none';
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'assistant'}`;
    messageDiv.innerHTML = `
        <div class="message-avatar">${isUser ? 'Tú' : '🧠'}</div>
        <div class="message-content">
            <p>${content}</p>
            <div class="message-time">${new Date().toLocaleTimeString('es', {hour: '2-digit', minute: '2-digit'})}</div>
        </div>
    `;

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Incrementar contador de mensajes
    SimpleMemory.incrementMessageCount();
}

function showTyping() {
    const messagesContainer = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message assistant typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="message-avatar">🧠</div>
        <div class="message-content">
            <p>ALMA está pensando...</p>
        </div>
    `;
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideTyping() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function clearPreviousMessages() {
    const messagesContainer = document.getElementById('chatMessages');
    const existingMessages = messagesContainer.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Mostrar mensaje de bienvenida
    const welcomeMessage = messagesContainer.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.style.display = 'block';
    }
}

// =====================================
// FUNCIÓN PRINCIPAL DE ENVÍO
// =====================================

function sendMessage() {
    const input = document.getElementById('messageInput');
    const message = input.value.trim();
    
    if (!message || isTyping) return;

    // Agregar mensaje del usuario
    addMessage(message, true);
    input.value = '';
    input.style.height = 'auto';
    
    // Mostrar indicador de escritura
    isTyping = true;
    showTyping();
    
    // Generar respuesta usando la función global
    if (typeof generateResponse === 'function') {
        generateResponse(message);
    } else {
        // Fallback si main-chat.js no está cargado
        setTimeout(() => {
            hideTyping();
            isTyping = false;
            addMessage('Lo siento, hay un problema técnico. ¿Puedes intentar de nuevo?');
        }, 1000);
    }
}

// =====================================
// GESTIÓN DE TEMAS (MODO CLARO/OSCURO)
// =====================================

function toggleTheme() {
    const body = document.body;
    const themeBtn = document.querySelector('.theme-icon');
    const logoImg = document.querySelector('.logo-image');

    if (body.classList.contains('light-mode')) {
        // Cambiar a modo oscuro
        body.classList.remove('light-mode');
        themeBtn.textContent = '🌙';
        if (logoImg) logoImg.src = '40x40.png';
        
        localStorage.setItem('almaTheme', 'dark');
        showTemporaryMessage('Modo oscuro activado', 'theme');
    } else {
        // Cambiar a modo claro
        body.classList.add('light-mode');
        themeBtn.textContent = '☀️';
        if (logoImg) logoImg.src = '40x40modoclaro.png';
        
        localStorage.setItem('almaTheme', 'light');
        showTemporaryMessage('Modo claro activado', 'theme');
    }
}

function loadSavedTheme() {
    const savedTheme = localStorage.getItem('almaTheme');
    const themeBtn = document.querySelector('.theme-icon');
    const logoImg = document.querySelector('.logo-image');

    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        if (themeBtn) themeBtn.textContent = '☀️';
        if (logoImg) logoImg.src = '40x40modoclaro.png';
    } else {
        // Modo oscuro por defecto
        if (themeBtn) themeBtn.textContent = '🌙';
        if (logoImg) logoImg.src = '40x40.png';
    }
}

// =====================================
// MENSAJES TEMPORALES
// =====================================

function showTemporaryMessage(message, type = 'info') {
    const tempMessage = document.createElement('div');
    tempMessage.className = `temp-message temp-${type}`;
    tempMessage.textContent = message;
    
    document.body.appendChild(tempMessage);
    
    // Animar entrada
    setTimeout(() => {
        tempMessage.style.opacity = '1';
        tempMessage.style.transform = 'translateY(0)';
    }, 100);
    
    // Animar salida y remover
    setTimeout(() => {
        tempMessage.style.opacity = '0';
        tempMessage.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            if (tempMessage.parentNode) {
                tempMessage.parentNode.removeChild(tempMessage);
            }
        }, 300);
    }, 2500);
}

// =====================================
// INICIALIZACIÓN
// =====================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎨 UI Functions cargadas correctamente');
    
    // Cargar tema guardado
    loadSavedTheme();
    
    // Configurar eventos de input
    initializeInputEvents();
});

function initializeInputEvents() {
    const messageInput = document.getElementById('messageInput');
    
    if (messageInput) {
        // Auto-resize del textarea
        messageInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = Math.min(this.scrollHeight, 120) + 'px';
        });

        // Enviar con Enter (pero no Shift+Enter)
        messageInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });

        // Focus inicial
        setTimeout(() => {
            messageInput.focus();
        }, 500);
    }
}

// =====================================
// FUNCIONES DE UTILIDAD
// =====================================

function calculateMessageComplexity(message) {
    let complexity = 1;
    
    // Longitud del mensaje
    if (message.length > 100) complexity += 1;
    if (message.length > 200) complexity += 1;
    
    // Número de oraciones
    const sentences = message.split(/[.!?]+/).filter(s => s.trim().length > 0);
    if (sentences.length > 2) complexity += 1;
    
    return Math.min(complexity, 3);
}

function getResponseDelay(complexity) {
    const baseTime = 1000;
    const complexityTime = complexity * 500;
    const randomVariation = Math.random() * 800;
    return Math.min(baseTime + complexityTime + randomVariation, 3000);
}

// Exponer funciones y variables necesarias globalmente
window.isTyping = () => isTyping;
window.setIsTyping = (value) => { isTyping = value; };
window.hideTyping = hideTyping;
window.addMessage = addMessage;
window.getResponseDelay = getResponseDelay;
window.calculateMessageComplexity = calculateMessageComplexity;
window.sendMessage = sendMessage;

console.log('🎨 UI Functions cargadas correctamente');