// =====================================
// UI SIMPLIFICADA PARA ANSIEDAD - ALMA
// =====================================

const AnxietyUI = {
    
    // =====================================
    // ESTADO DE LA UI
    // =====================================
    
    state: {
        isTyping: false,
        messageCount: 0,
        chatActive: false
    },
    
    // =====================================
    // NAVEGACIÓN
    // =====================================
    
    openAnxietyChat() {
        // Mostrar chat y ocultar landing
        document.getElementById('landingPage').classList.add('hidden');
        document.getElementById('chatContainer').classList.add('active');
        document.querySelector('.back-button').style.display = 'flex';
        
        this.state.chatActive = true;
        this.state.messageCount = 0;
        
        // Focus en input
        setTimeout(() => {
            document.getElementById('messageInput').focus();
        }, 500);
        
        console.log('💬 Chat de ansiedad iniciado');
    },
    
    showComingSoon(topicName) {
        this.showTemporaryMessage(`${topicName.charAt(0).toUpperCase() + topicName.slice(1)} estará disponible próximamente. Por ahora, estoy especializada solo en ansiedad.`, 'info');
        console.log(`ℹ️ Usuario intentó acceder a ${topicName} - Próximamente`);
    },
    
    goToHome() {
        document.getElementById('chatContainer').classList.remove('active');
        
        setTimeout(() => {
            document.getElementById('landingPage').classList.remove('hidden');
            document.querySelector('.back-button').style.display = 'none';
            this.state.chatActive = false;
        }, 300);
        
        // Limpiar input
        const input = document.getElementById('messageInput');
        input.value = '';
        input.style.height = 'auto';
        
        // Limpiar mensajes
        this.clearPreviousMessages();
        
        this.showTemporaryMessage('Sesión reiniciada', 'info');
        console.log('🏠 Regreso al inicio');
    },
    
    // =====================================
    // MANEJO DE MENSAJES
    // =====================================
    
    addMessage(content, isUser = false) {
        const messagesContainer = document.getElementById('chatMessages');
        const welcomeMessage = messagesContainer.querySelector('.welcome-message');
        
        // Ocultar mensaje de bienvenida al primer mensaje del usuario
        if (welcomeMessage && isUser && this.state.messageCount === 0) {
            welcomeMessage.style.display = 'none';
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user' : 'assistant'}`;
        messageDiv.innerHTML = `
            <div class="message-avatar">${isUser ? 'Tú' : '🌱'}</div>
            <div class="message-content">
                <p>${content}</p>
                <div class="message-time">${new Date().toLocaleTimeString('es', {hour: '2-digit', minute: '2-digit'})}</div>
            </div>
        `;

        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        if (isUser) {
            this.state.messageCount++;
        }
        
        console.log(`📝 Mensaje agregado: ${isUser ? 'Usuario' : 'ALMA'}`);
    },
    
    showTyping() {
        const messagesContainer = document.getElementById('chatMessages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message assistant typing-indicator';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="message-avatar">🌱</div>
            <div class="message-content">
                <p>Analizando tu ansiedad...</p>
            </div>
        `;
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        this.state.isTyping = true;
        console.log('⏳ Indicador de escritura mostrado');
    },
    
    hideTyping() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
        this.state.isTyping = false;
        console.log('✅ Indicador de escritura ocultado');
    },
    
    clearPreviousMessages() {
        const messagesContainer = document.getElementById('chatMessages');
        const existingMessages = messagesContainer.querySelectorAll('.message');
        existingMessages.forEach(msg => msg.remove());
        
        // Mostrar mensaje de bienvenida
        const welcomeMessage = messagesContainer.querySelector('.welcome-message');
        if (welcomeMessage) {
            welcomeMessage.style.display = 'block';
        }
        
        this.state.messageCount = 0;
        console.log('🧹 Mensajes limpiados');
    },
    
    // =====================================
    // FUNCIÓN PRINCIPAL DE ENVÍO
    // =====================================
    
    sendMessage() {
        const input = document.getElementById('messageInput');
        const message = input.value.trim();
        
        if (!message || this.state.isTyping) return;

        // Agregar mensaje del usuario
        this.addMessage(message, true);
        input.value = '';
        input.style.height = 'auto';
        
        // Mostrar indicador de escritura
        this.showTyping();
        
        // Procesar con el sistema principal
        MainAnxiety.processMessage(message);
        
        console.log('🚀 Mensaje enviado:', message);
    },
    
    // =====================================
    // GESTIÓN DE TEMAS
    // =====================================
    
    toggleTheme() {
        const body = document.body;
        const themeBtn = document.querySelector('.theme-icon');
        const logoImg = document.querySelector('.logo-image');

        if (body.classList.contains('light-mode')) {
            // Cambiar a modo oscuro
            body.classList.remove('light-mode');
            themeBtn.textContent = '🌙';
            if (logoImg) logoImg.src = '40x40.png';
            
            localStorage.setItem('almaTheme', 'dark');
            this.showTemporaryMessage('Modo oscuro activado', 'theme');
        } else {
            // Cambiar a modo claro
            body.classList.add('light-mode');
            themeBtn.textContent = '☀️';
            if (logoImg) logoImg.src = '40x40modoclaro.png';
            
            localStorage.setItem('almaTheme', 'light');
            this.showTemporaryMessage('Modo claro activado', 'theme');
        }
    },
    
    loadSavedTheme() {
        const savedTheme = localStorage.getItem('almaTheme');
        const themeBtn = document.querySelector('.theme-icon');
        const logoImg = document.querySelector('.logo-image');

        if (savedTheme === 'light') {
            document.body.classList.add('light-mode');
            if (themeBtn) themeBtn.textContent = '☀️';
            if (logoImg) logoImg.src = '40x40modoclaro.png';
        } else {
            if (themeBtn) themeBtn.textContent = '🌙';
            if (logoImg) logoImg.src = '40x40.png';
        }
    },
    
    // =====================================
    // FUNCIONES AUXILIARES
    // =====================================
    
    openPsychologist() {
        window.open('psicologos.html', '_blank');
        this.showTemporaryMessage('Abriendo página de psicólogos...', 'info');
    },
    
    openRegister() {
        this.showTemporaryMessage('Funcionalidad de registro próximamente...', 'info');
    },
    
    showTemporaryMessage(message, type = 'info') {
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
    },
    
    // =====================================
    // CONFIGURACIÓN DE EVENTOS
    // =====================================
    
    initializeEvents() {
        const messageInput = document.getElementById('messageInput');
        
        if (messageInput) {
            // Auto-resize del textarea
            messageInput.addEventListener('input', function() {
                this.style.height = 'auto';
                this.style.height = Math.min(this.scrollHeight, 120) + 'px';
            });

            // Enviar con Enter (pero no Shift+Enter)
            messageInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
        }
        
        console.log('🎮 Eventos de UI inicializados');
    },
    
    // =====================================
    // FUNCIÓN DE RESPUESTA DESDE MAIN
    // =====================================
    
    displayResponse(response, delay = 1500) {
        setTimeout(() => {
            this.hideTyping();
            this.addMessage(response);
        }, delay);
    },
    
    // =====================================
    // INICIALIZACIÓN
    // =====================================
    
    init() {
        this.loadSavedTheme();
        this.initializeEvents();
        
        console.log('🎨 AnxietyUI inicializado correctamente');
    }
};

// =====================================
// FUNCIONES GLOBALES PARA HTML
// =====================================

function openAnxietyChat() {
    AnxietyUI.openAnxietyChat();
}

function showComingSoon(topicName) {
    AnxietyUI.showComingSoon(topicName);
}

function goToHome() {
    AnxietyUI.goToHome();
}

function sendMessage() {
    AnxietyUI.sendMessage();
}

function toggleTheme() {
    AnxietyUI.toggleTheme();
}

function openPsychologist() {
    AnxietyUI.openPsychologist();
}

function openRegister() {
    AnxietyUI.openRegister();
}

// =====================================
// INICIALIZACIÓN AUTOMÁTICA
// =====================================

document.addEventListener('DOMContentLoaded', function() {
    AnxietyUI.init();
    console.log('🚀 Sistema UI de Ansiedad cargado');
});

// Hacer disponible globalmente
window.AnxietyUI = AnxietyUI;