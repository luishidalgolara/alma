// =====================================
// ALMA NATURAL - GRADUALIDAD + CONTEXTO INTELIGENTE + API
// =====================================

const MainAnxiety = {
    
    // =====================================
    // MEMORIA CONVERSACIONAL INTELIGENTE
    // =====================================
    
    memoria: {
        mensajes: [],
        tiposAnsiedadMencionados: [],
        sintomasIdentificados: [],
        intensidadPromedio: 1,
        patronesDetectados: [],
        sesionIniciada: null,
        
        // NUEVOS: Contexto conversacional
        estadoActual: 'social', // social → transicion → terapeutico
        ultimosIntercambios: [], // ventana de 3 mensajes
        rapportEstablecido: false,
        nivelConfianza: 0, // 0-10
        tonoConversacion: 'casual' // casual, serio, urgente
    },
    
    // =====================================
    // ESTADOS CONVERSACIONALES
    // =====================================
    
    estados: {
        social: {
            nombre: 'Social',
            descripcion: 'Estableciendo rapport, siendo empática',
            mensajesMaximos: 2,
            prioridadAnsiedad: 'baja'
        },
        transicion: {
            nombre: 'Transición',
            descripcion: 'Dirigiendo suavemente hacia ansiedad',
            mensajesMaximos: 2,
            prioridadAnsiedad: 'media'
        },
        terapeutico: {
            nombre: 'Terapéutico',
            descripcion: 'Enfocada completamente en ansiedad',
            mensajesMaximos: -1,
            prioridadAnsiedad: 'alta'
        }
    },
    
    // =====================================
    // FUNCIÓN PRINCIPAL DE PROCESAMIENTO
    // =====================================
    
    async processMessage(mensaje) {
        console.log('🔥 ENTRANDO A PROCESSMESSAGE:', mensaje);
        try {
            console.log('🧠 Procesando mensaje con contexto inteligente:', mensaje);
            
            // PASO 1: Analizar con API
            const analisis = await this.analizarConAPI(mensaje);
            
            // PASO 2: Actualizar ventana de contexto
            this.actualizarVentanaContexto(mensaje, analisis);
            
            // PASO 3: Evaluar estado conversacional
            this.evaluarEstadoConversacional();
            
            // PASO 4: Analizar contexto de últimos mensajes
            const contextoInteligente = this.analizarContextoInteligente();
            
            console.log('🎯 Análisis contextual:', {
                estadoActual: this.memoria.estadoActual,
                numeroMensaje: this.memoria.mensajes.length,
                rapportEstablecido: this.memoria.rapportEstablecido,
                nivelConfianza: this.memoria.nivelConfianza,
                contextoInteligente: contextoInteligente
            });
            
            // PASO 5: Generar respuesta con contexto inteligente
            let respuesta = this.generarRespuestaContextual(analisis, mensaje, contextoInteligente);
            
            // PASO 6: Personalizar con memoria completa
            respuesta = this.personalizarConMemoriaCompleta(respuesta, analisis, contextoInteligente);
            
            // PASO 7: Actualizar memoria conversacional
            this.actualizarMemoriaConversacional(analisis, mensaje, respuesta);
            
            // PASO 8: Calcular delay natural
            const delay = this.calcularDelayNatural(analisis.intensidad, mensaje.length, this.memoria.estadoActual);
            
            // PASO 9: Enviar respuesta a UI
            AnxietyUI.displayResponse(respuesta, delay);
            
            console.log('💬 Respuesta contextual enviada:', respuesta);
            
        } catch (error) {
            console.error('❌ Error procesando mensaje:', error);
            AnxietyUI.displayResponse(this.getErrorResponse(), 1000);
        }
    },

    // =====================================
    // MEMORIA INMEDIATA CONVERSACIONAL
    // =====================================
    
    extraerPalabrasClave(mensaje) {
        const mensajeNormalizado = mensaje.toLowerCase();
        const palabrasClave = [];
        
        // Personas/relaciones importantes
        const personas = ['jefe', 'manager', 'supervisor', 'compañero', 'pareja', 'novio', 'novia', 'esposo', 'esposa', 'madre', 'padre', 'hermano', 'hermana', 'amigo', 'familia'];
        
        // Lugares/contextos
        const lugares = ['trabajo', 'oficina', 'casa', 'universidad', 'colegio', 'gym', 'fiesta', 'reunión', 'entrevista'];
        
        // Síntomas/sensaciones específicas
        const sintomas = ['palpitaciones', 'sudor', 'temblor', 'mareo', 'náuseas', 'insomnio', 'respirar', 'ahogo'];
        
        // Situaciones específicas
        const situaciones = ['presentación', 'examen', 'cita', 'evento', 'deadline', 'evaluación', 'conflicto'];
        
        const todasLasPalabras = [...personas, ...lugares, ...sintomas, ...situaciones];
        
        todasLasPalabras.forEach(palabra => {
            if (mensajeNormalizado.includes(palabra)) {
                palabrasClave.push(palabra);
            }
        });
        
        return palabrasClave;
    },
    
    obtenerUltimasPalabrasClave() {
        if (this.memoria.ultimosIntercambios.length === 0) return [];
        
        const ultimoMensaje = this.memoria.ultimosIntercambios[this.memoria.ultimosIntercambios.length - 1].mensaje;
        return this.extraerPalabrasClave(ultimoMensaje);
    },
    
    generarRespuestaConContexto(analisis, tipoRespuesta, palabrasClave) {
        // Si no hay palabras clave, usar respuesta estándar
        if (palabrasClave.length === 0) {
            return this.generarRespuestaEstandar(analisis, tipoRespuesta);
        }
        
        const palabraPrincipal = palabrasClave[0];
        
        // Templates específicos para ansiedad laboral
        if (['jefe', 'manager', 'supervisor', 'trabajo', 'oficina'].some(p => palabrasClave.includes(p))) {
            const respuestasJefe = [
                `Entiendo, los problemas con tu ${palabraPrincipal} pueden generar mucha ansiedad. ¿Qué específicamente hace que te sientes más nervioso/a?`,
                `La relación con tu ${palabraPrincipal} parece ser una fuente importante de estrés. ¿Cómo se manifiesta esa ansiedad en tu día a día?`,
                `Esa presión relacionada con tu ${palabraPrincipal} debe ser muy agotadora. ¿Te pasa que piensas en el trabajo incluso cuando no estás ahí?`,
                `Comprendo que tu ${palabraPrincipal} esté causando esa ansiedad. ¿Hay situaciones específicas con él/ella que te generan más tensión?`
            ];
            return this.seleccionarRandom(respuestasJefe);
        }
        
        // Templates para relaciones personales
        if (['pareja', 'novio', 'novia', 'esposo', 'esposa'].some(p => palabrasClave.includes(p))) {
            const respuestasRelacion = [
                `Las dificultades con tu ${palabraPrincipal} pueden ser muy angustiantes. ¿Qué aspectos de la relación te generan más ansiedad?`,
                `Entiendo que la situación con tu ${palabraPrincipal} te está afectando. ¿Cómo se manifiesta esa ansiedad en tu relación?`,
                `Los problemas de pareja pueden causar mucha ansiedad. ¿Te cuesta comunicar estos sentimientos con tu ${palabraPrincipal}?`
            ];
            return this.seleccionarRandom(respuestasRelacion);
        }
        
        // Templates para síntomas específicos
        if (['palpitaciones', 'sudor', 'temblor', 'mareo'].some(p => palabrasClave.includes(p))) {
            const respuestasSintomas = [
                `Ese ${palabraPrincipal} que describes es muy común en la ansiedad. ¿En qué momentos específicos lo sientes más?`,
                `Entiendo que el ${palabraPrincipal} te está preocupando. ¿Notas si aparece en situaciones particulares?`,
                `Los síntomas como ${palabraPrincipal} pueden ser muy angustiantes. ¿Te ayuda algo cuando aparecen?`
            ];
            return this.seleccionarRandom(respuestasSintomas);
        }
        
        // Template genérico con palabra clave
        return `Veo que ${palabraPrincipal} es importante en lo que me cuentas. ¿Puedes decirme más sobre cómo se relaciona con tu ansiedad?`;
    },
    
    generarRespuestaEstandar(analisis, tipoRespuesta) {
        // Usar el sistema original cuando no hay contexto específico
        if (analisis.tipoAnsiedad.length > 0) {
            const tipoMain = analisis.tipoAnsiedad[0];
            if (this.tiposAnsiedad && this.tiposAnsiedad[tipoMain.type]) {
                const respuestas = this.tiposAnsiedad[tipoMain.type].responses || [];
                if (respuestas.length > 0) {
                    return this.seleccionarRandom(respuestas);
                }
            }
        }
        
        return "Entiendo lo que me dices. ¿Puedes contarme más sobre cómo te sientes?";
    },

    // =====================================
    // FUNCIÓN PARA LLAMAR A LA API
    // =====================================
    
    async analizarConAPI(mensaje) {
        try {
            const response = await fetch('http://localhost:3000/api/analyze-anxiety', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: mensaje,
                    context: 'general'
                })
            });
            
            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }
            
            const apiResult = await response.json();
            
            // Adaptar formato de API al formato esperado
            return {
                tipoAnsiedad: apiResult.anxiety_analysis.anxiety_types,
                sintomasFisicos: apiResult.anxiety_analysis.physical_symptoms,
                pensamientos: apiResult.anxiety_analysis.thought_patterns,
                intensidad: apiResult.anxiety_analysis.intensity,
                urgencia: apiResult.anxiety_analysis.urgency,
                contextoEspecifico: apiResult.anxiety_analysis.specific_context,
                respuestaAPI: apiResult.response
            };
            
        } catch (error) {
            console.error('Error llamando a la API:', error);
            // Fallback al sistema local si la API falla
            return AnsiedadSpecialist.analizarMensaje(mensaje);
        }
    },
    
    // =====================================
    // VENTANA DE CONTEXTO INTELIGENTE
    // =====================================
    
    actualizarVentanaContexto(mensaje, analisis) {
        // Agregar nuevo intercambio
        this.memoria.ultimosIntercambios.push({
            mensaje: mensaje,
            analisis: analisis,
            timestamp: new Date(),
            numeroMensaje: this.memoria.mensajes.length + 1
        });
        
        // Mantener solo los últimos 3 intercambios
        if (this.memoria.ultimosIntercambios.length > 3) {
            this.memoria.ultimosIntercambios.shift();
        }
    },
    
    analizarContextoInteligente() {
        const ultimosIntercambios = this.memoria.ultimosIntercambios;
        const numeroMensaje = this.memoria.mensajes.length + 1;
        
        // Si es el primer mensaje
        if (numeroMensaje === 1) {
            return {
                esPrimerMensaje: true,
                tipoInicio: this.clasificarTipoInicio(ultimosIntercambios[0]),
                necesitaRapport: true
            };
        }
        
        // Si es segundo mensaje
        if (numeroMensaje === 2) {
            return {
                esContinuacionSaludo: this.esContinuacionSaludo(),
                necesitaTransicion: !this.mencionaAnsiedad(ultimosIntercambios[0].mensaje),
                mantenerTono: true
            };
        }
        
        // Si es tercer mensaje o más
        return {
            patronConversacional: this.detectarPatronConversacional(),
            momentoParaAnsiedad: this.evaluarMomentoParaAnsiedad(),
            necesitaRedireccion: this.necesitaRedireccionSuave()
        };
    },
    
    esContinuacionSaludo() {
        if (this.memoria.ultimosIntercambios.length < 2) return false;
        
        const primerMensaje = this.memoria.ultimosIntercambios[0].mensaje.toLowerCase().trim();
        const segundoMensaje = this.memoria.ultimosIntercambios[1].mensaje.toLowerCase().trim();
        
        // Detectar patrones de saludo dividido
        const saludosIniciales = ['hola', 'hi', 'hey', 'buenas', 'buenos días', 'buenas tardes'];
        const continuacionesSaludo = ['como estas', 'cómo estas', 'que tal', 'qué tal', 'como andas', 'cómo andas'];
        
        const esSaludoInicial = saludosIniciales.some(saludo => 
            primerMensaje === saludo || primerMensaje === saludo + '!' || primerMensaje === saludo + '.'
        );
        
        const esContinuacion = continuacionesSaludo.some(cont => 
            segundoMensaje === cont || segundoMensaje === cont + '?' || segundoMensaje === cont + '.'
        );
        
        return esSaludoInicial && esContinuacion;
    },
    
    clasificarTipoInicio(primerIntercambio) {
        const mensaje = primerIntercambio.mensaje.toLowerCase();
        const analisis = primerIntercambio.analisis;
        
        // Inicio urgente (crisis)
        if (analisis.urgencia === 'high' || analisis.urgencia === 'alta') return 'crisis';
        
        // Inicio directo a ansiedad
        if (analisis.tipoAnsiedad.length > 0) return 'directo_ansiedad';
        
        // Inicio con síntomas pero sin mencionar ansiedad
        if (analisis.sintomasFisicos.length > 0) return 'sintomas_sin_contexto';
        
        // Inicio social
        if (this.esSaludoSimple(mensaje) || this.esSaludoConversacional(mensaje)) return 'social';
        
        // Inicio casual (habla de otras cosas)
        return 'casual';
    },
    
    detectarPatronConversacional() {
        const mensajes = this.memoria.ultimosIntercambios.map(i => i.mensaje.toLowerCase());
        
        // Patrón: Usuario evita hablar de ansiedad
        const mencionaAnsiedadEnAlguno = mensajes.some(m => this.mencionaAnsiedad(m));
        if (!mencionaAnsiedadEnAlguno && mensajes.length >= 3) {
            return 'evita_ansiedad';
        }
        
        // Patrón: Usuario da respuestas muy cortas
        const respuestasCortas = mensajes.filter(m => m.split(' ').length <= 3);
        if (respuestasCortas.length >= 2) {
            return 'respuestas_cortas';
        }
        
        // Patrón: Usuario va escalando hacia ansiedad
        const intensidades = this.memoria.ultimosIntercambios.map(i => i.analisis.intensidad);
        if (intensidades.length >= 2 && intensidades[intensidades.length - 1] > intensidades[0]) {
            return 'escalando_ansiedad';
        }
        
        return 'normal';
    },
    
    evaluarMomentoParaAnsiedad() {
        const numeroMensaje = this.memoria.mensajes.length + 1;
        const mencionoAnsiedad = this.memoria.ultimosIntercambios.some(i => this.mencionaAnsiedad(i.mensaje));
        
        // Si ya mencionó ansiedad, siempre es momento
        if (mencionoAnsiedad) return true;
        
        // En estado social (mensajes 1-2), no forzar
        if (this.memoria.estadoActual === 'social' && numeroMensaje <= 2) return false;
        
        // En estado transición (mensaje 3-4), empezar a sugerir
        if (this.memoria.estadoActual === 'transicion') return true;
        
        // En estado terapéutico, definitivamente
        if (this.memoria.estadoActual === 'terapeutico') return true;
        
        return false;
    },
    
    necesitaRedireccionSuave() {
        const numeroMensaje = this.memoria.mensajes.length + 1;
        const mencionoAnsiedad = this.memoria.ultimosIntercambios.some(i => this.mencionaAnsiedad(i.mensaje));
        
        // Si ya habló de ansiedad, no necesita redirección
        if (mencionoAnsiedad) return false;
        
        // En los primeros 3 mensajes, redirección muy suave
        if (numeroMensaje <= 3) return false;
        
        // Después del mensaje 4, redirección más directa pero amable
        return true;
    },
    
    // =====================================
    // EVALUACIÓN DE ESTADO CONVERSACIONAL
    // =====================================
    
    evaluarEstadoConversacional() {
        const numeroMensaje = this.memoria.mensajes.length + 1;
        const mencionoAnsiedad = this.memoria.ultimosIntercambios.some(i => this.mencionaAnsiedad(i.mensaje));
        
        // Cambio automático por mencionar ansiedad
        if (mencionoAnsiedad && this.memoria.estadoActual !== 'terapeutico') {
            this.memoria.estadoActual = 'terapeutico';
            this.memoria.rapportEstablecido = true;
            this.memoria.nivelConfianza = Math.min(this.memoria.nivelConfianza + 3, 10);
            return;
        }
        
        // Progresión natural por número de mensajes
        if (this.memoria.estadoActual === 'social' && numeroMensaje >= 3) {
            this.memoria.estadoActual = 'transicion';
            this.memoria.nivelConfianza = Math.min(this.memoria.nivelConfianza + 2, 10);
        }
        
        if (this.memoria.estadoActual === 'transicion' && numeroMensaje >= 5) {
            this.memoria.estadoActual = 'terapeutico';
            this.memoria.rapportEstablecido = true;
        }
        
        // Actualizar nivel de confianza gradualmente
        if (numeroMensaje <= 10) {
            this.memoria.nivelConfianza = Math.min(this.memoria.nivelConfianza + 1, 10);
        }
    },
    
    // =====================================
    // GENERACIÓN DE RESPUESTAS CONTEXTUALES
    // =====================================
    
    generarRespuestaContextual(analisis, mensaje, contextoInteligente) {
         // === DEBUG INTENSIVO ===
         console.log('🔬 DEBUG COMPLETO:');
         console.log('📝 Mensaje:', mensaje);
         console.log('📊 Análisis completo:', analisis);
         console.log('⚡ Intensidad:', analisis.intensidad);
         console.log('🚨 Urgencia:', analisis.urgencia);
         console.log('📍 Estado actual:', this.memoria.estadoActual);
         console.log('========================');

        // CRISIS URGENTE - Siempre prioridad máxima
        if (analisis.urgencia === 'high' || analisis.urgencia === 'alta') {
            
            return this.respuestaCrisis();
        }
        
        // COMENTADO: No usar respuesta directa de API, solo su análisis
        // if (analisis.respuestaAPI && analisis.tipoAnsiedad.length > 0) {
        //     return analisis.respuestaAPI;
        // }
        
        // PRIMER MENSAJE
        if (contextoInteligente.esPrimerMensaje) {
            return this.manejarPrimerMensaje(analisis, mensaje, contextoInteligente);
        }
        
        // CONTINUACIÓN DE SALUDO
        if (contextoInteligente.esContinuacionSaludo) {
            return this.responderContinuacionSaludo();
        }
        
        // SEGÚN ESTADO CONVERSACIONAL
        switch (this.memoria.estadoActual) {
            case 'social':
                return this.generarRespuestaSocial(analisis, mensaje);
                
            case 'transicion':
                return this.generarRespuestaTransicion(analisis, mensaje, contextoInteligente);
                
            case 'terapeutico':
                return this.generarRespuestaTerapeutica(analisis, mensaje);
                
            default:
                return this.generarRespuestaTerapeutica(analisis, mensaje);
        }
    },
    
    manejarPrimerMensaje(analisis, mensaje, contextoInteligente) {
        switch (contextoInteligente.tipoInicio) {
            case 'crisis':
                return this.respuestaCrisis();
                
            case 'directo_ansiedad':
                this.memoria.estadoActual = 'terapeutico';
                return "Perfecto, veo que vienes directamente a hablar de ansiedad. " + AnsiedadSpecialist.generarRespuesta(analisis);
                
            case 'sintomas_sin_contexto':
                return this.ayudarIdentificarTipo(analisis);
                
            case 'social':
                if (this.esSaludoConversacional(mensaje)) {
                    return this.respuestaSaludoConversacional();
                } else {
                    return this.respuestaSaludoSimple();
                }
                
            case 'casual':
                return this.respuestaPrimerMensajeCasual();
                
            default:
                return this.respuestaSaludoSimple();
        }
    },
    
    responderContinuacionSaludo() {
        const respuestas = [
            "Todo bien por aquí, gracias por preguntar 😊 Me alegra que tengamos la oportunidad de conversar. ¿Y tú cómo has estado?",
            "¡Muy bien, gracias! Es lindo cuando alguien pregunta. Espero que tú también estés bien. ¿Cómo te sientes hoy?",
            "Perfecto, siempre lista para acompañar 💙 Gracias por preguntar. ¿Y tú qué tal? ¿Cómo has estado?",
            "Todo excelente, gracias. Me encanta conocer gente nueva aquí. ¿Tú cómo andas? ¿Qué tal tu día?",
            "¡Genial! Me da mucha alegría estar aquí contigo. Gracias por la pregunta. ¿Y cómo te sientes tú?"
        ];
        
        return this.seleccionarRandom(respuestas);
    },
    
    generarRespuestaSocial(analisis, mensaje) {
        // En estado social, ser empática y gradual
        if (this.mencionaAnsiedad(mensaje)) {
            // Cambiar a estado terapéutico
            this.memoria.estadoActual = 'terapeutico';
            return "Me alegra que te sientas cómodo/a compartiendo eso conmigo. " + (analisis.respuestaAPI || "Cuéntame más sobre cómo te sientes.");
        }
        
        // Si no menciona ansiedad, continuar siendo social
        return this.continuarConversacionSocial(mensaje);
    },
    
    generarRespuestaTransicion(analisis, mensaje, contextoInteligente) {
        // En estado transición, introducir ansiedad suavemente
        if (this.mencionaAnsiedad(mensaje)) {
            this.memoria.estadoActual = 'terapeutico';
            return "Perfecto, me alegra que podamos hablar de esto. " + (analisis.respuestaAPI || "Cuéntame más al respecto.");
        }
        
        // Si no menciona ansiedad, hacer transición suave
        if (contextoInteligente.necesitaRedireccion) {
            return this.transicionSuaveAAnsiedad(mensaje);
        }
        
        return this.continuarConversacionSocial(mensaje);
    },
    
    generarRespuestaTerapeutica(analisis, mensaje) {
        console.log('🔧 DEBUG: Entrando a generarRespuestaTerapeutica');
        console.log('🔧 Estado actual:', this.memoria.estadoActual);

        // En estado terapéutico, enfoque completo en ansiedad
        if (!this.mencionaAnsiedad(mensaje) && analisis.tipoAnsiedad.length === 0 && analisis.sintomasFisicos.length === 0) {
            return this.redireccionTerapeuticaAmable(mensaje);
        }
        
        // USAR MEMORIA INMEDIATA
        const palabrasClave = this.obtenerUltimasPalabrasClave();
        console.log('🔧 Palabras clave detectadas:', palabrasClave);
        return this.generarRespuestaConContexto(analisis, 'terapeutica', palabrasClave);
    },

    // =====================================
    // RESPUESTAS ESPECÍFICAS NATURALES
    // =====================================
    
    respuestaCrisis() {
        const respuestasCrisis = [
            "Entiendo que estás pasando por una crisis de ansiedad muy intensa. Lo primero es que estés en un lugar seguro. ¿Puedes hacer 4 respiraciones profundas conmigo?",
            "Lo que describes suena como un ataque de pánico muy fuerte. Recuerda que aunque se sienta terrible, NO es peligroso y VA A PASAR. ¿Estás en un lugar donde puedas sentarte?",
            "Reconozco que estás en una crisis ansiosa intensa. Vamos a enfocarnos en el aquí y ahora: ¿Puedes decirme 3 cosas que ves a tu alrededor?"
        ];
        return this.seleccionarRandom(respuestasCrisis);
    },
    
    respuestaPrimerMensajeCasual() {
        const respuestas = [
            "¡Hola! Me alegra conocerte. Estoy aquí para acompañarte, especialmente si hay algo emocional de lo que te gustaría hablar. ¿Cómo estás hoy?",
            "Hola, es un gusto saludarte. Me especializo en bienestar emocional, particularmente en temas de ansiedad. ¿Qué tal tu día?",
            "¡Hola! Qué lindo que estés aquí. Soy tu compañera para temas de ansiedad y bienestar emocional. ¿Cómo te sientes?"
        ];
        
        return this.seleccionarRandom(respuestas);
    },
    
    continuarConversacionSocial(mensaje) {
        const respuestas = [
            "Me parece genial lo que me cuentas. Por cierto, ¿cómo te has sentido últimamente a nivel emocional?",
            "Qué interesante. Cambiando un poco el tema, ¿has estado bien de ánimo estos días?",
            "Te entiendo. Oye, ¿puedo preguntarte cómo has estado emocionalmente? Es algo que me interesa saber.",
            "Mm-hmm, te escucho. ¿Sabes qué? Me gustaría saber cómo te sientes en general. ¿Has estado tranquilo/a?",
            "Entiendo. ¿Te puedo preguntar algo? ¿Cómo has estado de ánimo? ¿Todo bien por ese lado?"
        ];
        
        return this.seleccionarRandom(respuestas);
    },
    
    transicionSuaveAAnsiedad(mensaje) {
        const transiciones = [
            "Te escucho. Sabes, me especializo en ayudar con ansiedad y bienestar emocional. ¿Has sentido ansiedad últimamente?",
            "Entiendo lo que me cuentas. Como mi área es la ansiedad, me gustaría preguntarte: ¿cómo has estado en ese aspecto?",
            "Me parece bien. Oye, ¿puedo preguntarte algo sobre tu bienestar? ¿Has tenido momentos de ansiedad o preocupación?",
            "Te acompaño en eso. Cambiando un poco el tema, ¿has experimentado ansiedad en algún momento? Es algo en lo que me especializo.",
            "Comprendo. Como me enfoco en temas de ansiedad, ¿te gustaría que conversemos sobre cómo te sientes emocionalmente?"
        ];
        
        return this.seleccionarRandom(transiciones);
    },
    
    redireccionTerapeuticaAmable(mensaje) {
        const redirecciones = [
            "Entiendo lo que me dices. Ya que estamos conversando, ¿cómo has estado con el tema de la ansiedad?",
            "Te escucho. Volviendo a nuestro tema principal, ¿hay algo sobre ansiedad que te gustaría explorar?",
            "Comprendo. Como estamos enfocándonos en tu bienestar emocional, ¿qué tal si hablamos de cómo te sientes con la ansiedad?",
            "Me parece bien. Regresando al tema de tu ansiedad, ¿hay algo específico que te esté preocupando?"
        ];
        
        return this.seleccionarRandom(redirecciones);
    },
    
    // =====================================
    // FUNCIONES MEJORADAS EXISTENTES
    // =====================================
    
    esSaludoConversacional(mensaje) {
        const mensajeNormalizado = mensaje.toLowerCase().trim();
        
        const saludosConversacionales = [
            'hola como estas', 'hola cómo estas', 'hola que tal', 'hola qué tal',
            'hola como andas', 'hola cómo andas', 'hola como va', 'hola cómo va',
            'buenas como estas', 'buenas cómo estas', 'buenas que tal', 'buenas qué tal',
            'hey como estas', 'hey cómo estas', 'hey que tal', 'hey qué tal'
        ];
        
        const coincidenciaExacta = saludosConversacionales.some(saludo => 
            mensajeNormalizado === saludo || mensajeNormalizado === saludo + '?'
        );
        
        const patronesFlexibles = [
            /^hola[,\s]+(como|cómo)\s+(estas|estás|andas|va)/,
            /^(buenas|hey)[,\s]+(como|cómo|que|qué)\s+(estas|estás|tal)/
        ];
        
        const coincidenciaPatron = patronesFlexibles.some(patron => 
            patron.test(mensajeNormalizado)
        );
        
        return (coincidenciaExacta || coincidenciaPatron) && !this.mencionaAnsiedad(mensaje);
    },
    
    respuestaSaludoConversacional() {
        const respuestas = [
            "¡Hola! Muy bien, gracias por preguntar. Me alegra que estés aquí. Soy ALMA, tu especialista en ansiedad. ¿Cómo te sientes tú hoy?",
            "¡Hola! Todo bien por aquí, gracias. Me da mucho gusto saludarte. Estoy aquí para acompañarte específicamente con temas de ansiedad. ¿Cómo has estado?",
            "¡Hola! Excelente, siempre lista para ayudar. Es un placer conocerte. Mi especialidad es la ansiedad, así que si hay algo en ese tema que te preocupe, aquí estoy. ¿Cómo te sientes?",
            "¡Hola! Perfecto, gracias por preguntar. Me encanta cuando las personas llegan aquí. Soy tu compañera especializada en ansiedad. ¿Qué tal tu día?"
        ];
        
        return this.seleccionarRandom(respuestas);
    },
    
    esSaludoSimple(mensaje) {
        const mensajeNormalizado = mensaje.toLowerCase().trim();
        const saludosSimples = ['hola', 'hi', 'hey', 'buenas', 'buenos días', 'buenas tardes', 'buenas noches'];
        
        const esSaludo = saludosSimples.some(saludo => {
            if (mensajeNormalizado === saludo) return true;
            if (mensajeNormalizado === saludo + '!' || 
                mensajeNormalizado === saludo + '.' ||
                mensajeNormalizado === saludo + ',') return true;
            return false;
        });
        
        return esSaludo && !this.mencionaAnsiedad(mensaje);
    },
    
    respuestaSaludoSimple() {
        const saludos = [
            "¡Hola! Me alegra verte aquí. Soy tu especialista en ansiedad. ¿Cómo te sientes hoy?",
            "Hola, bienvenido/a. Estoy aquí para ayudarte específicamente con temas de ansiedad. ¿En qué puedo apoyarte?",
            "¡Hola! Soy tu compañera especializada en ansiedad. ¿Hay algo sobre ansiedad que te gustaría conversar?",
            "Hola, es un gusto saludarte. Me especializo en ayudar con ansiedad. ¿Cómo has estado?"
        ];
        
        return this.seleccionarRandom(saludos);
    },
    
    mencionaAnsiedad(mensaje) {
        const mensajeNormalizado = mensaje.toLowerCase();
        const palabrasAnsiedad = [
            'ansiedad', 'ansioso', 'ansiosa', 'nervioso', 'nerviosa', 'preocupado', 'preocupada',
            'estresado', 'estresada', 'agobiado', 'agobiada', 'inquieto', 'inquieta',
            'pánico', 'crisis', 'ataque', 'miedo', 'terror', 'fobia'
        ];
        
        const sintomas = [
            'palpitaciones', 'taquicardia', 'pecho apretado', 'falta de aire', 'mareo', 'náuseas',
            'sudor', 'temblor', 'hormigueo', 'no puedo respirar', 'me ahogo'
        ];
        
        const situaciones = [
            'no puedo dormir', 'insomnio', 'pensamientos', 'mente acelerada',
            'gente', 'multitud', 'trabajo estresante', 'reuniones'
        ];
        
        const todasLasPalabras = [...palabrasAnsiedad, ...sintomas, ...situaciones];
        return todasLasPalabras.some(palabra => mensajeNormalizado.includes(palabra));
    },
    
    ayudarIdentificarTipo(analisis) {
        if (analisis.sintomasFisicos.length > 0) {
            const sintoma = analisis.sintomasFisicos[0];
            
            if (sintoma.category === 'respiratorio') {
                return "Veo que mencionas problemas para respirar. Esto puede estar relacionado con ansiedad, especialmente ataques de pánico. ¿Te sucede en momentos específicos o situaciones particulares?";
            }
            
            if (sintoma.category === 'cardiovascular') {
                return "Las palpitaciones y síntomas del corazón pueden ser muy relacionados con ansiedad. ¿Notas si aparecen en situaciones específicas como reuniones, al estar con gente, o en otros momentos particulares?";
            }
            
            if (sintoma.category === 'digestivo') {
                return "Los síntomas de estómago suelen estar muy conectados con ansiedad. ¿Te pasa más en ciertas situaciones como antes de eventos sociales, en el trabajo, o en otros momentos específicos?";
            }
        }
        
        return "Veo que describes síntomas que pueden estar relacionados con ansiedad. ¿Podrías contarme en qué situaciones o momentos los sientes más?";
    },
    
    // =====================================
    // PERSONALIZACIÓN CON MEMORIA COMPLETA
    // =====================================
    
    personalizarConMemoriaCompleta(respuesta, analisis, contextoInteligente) {
        // Si ya estableció rapport, ser más directa
        if (this.memoria.rapportEstablecido && this.memoria.nivelConfianza >= 7) {
            if (analisis.tipoAnsiedad.length > 0) {
                const tipoActual = analisis.tipoAnsiedad[0].type;
                const yaHabloDeTipo = this.memoria.tiposAnsiedadMencionados.includes(tipoActual);
                
                if (yaHabloDeTipo) {
                    respuesta = "Veo que volvemos al tema de la ansiedad " + tipoActual + ". " + respuesta;
                }
            }
        }
        
        // Si hay escalada de intensidad y hay confianza
        if (analisis.intensidad > this.memoria.intensidadPromedio + 1 && this.memoria.nivelConfianza >= 5) {
            respuesta = "Noto que tu ansiedad se ha intensificado. " + respuesta;
        }
        
        return respuesta;
    },
    
    // =====================================
    // ACTUALIZACIÓN DE MEMORIA CONVERSACIONAL
    // =====================================
    
    actualizarMemoriaConversacional(analisis, mensaje, respuesta) {
        // Actualizar memoria tradicional
        this.actualizarMemoria(analisis, mensaje);
        
        // Evaluar tono de la respuesta
        if (respuesta.includes('😊') || respuesta.includes('💙') || respuesta.includes('genial')) {
            this.memoria.tonoConversacion = 'casual';
        } else if (respuesta.includes('crisis') || respuesta.includes('urgente')) {
            this.memoria.tonoConversacion = 'urgente';
        } else if (analisis.intensidad >= 3) {
            this.memoria.tonoConversacion = 'serio';
        }
    },
    
    actualizarMemoria(analisis, mensaje) {
        if (!this.memoria.sesionIniciada) {
            this.memoria.sesionIniciada = new Date();
        }
        
        this.memoria.mensajes.push({
            mensaje: mensaje,
            analisis: analisis,
            timestamp: new Date()
        });
        
        analisis.tipoAnsiedad.forEach(tipo => {
            if (!this.memoria.tiposAnsiedadMencionados.includes(tipo.type)) {
                this.memoria.tiposAnsiedadMencionados.push(tipo.type);
            }
        });
        
        analisis.sintomasFisicos.forEach(sintoma => {
            if (!this.memoria.sintomasIdentificados.includes(sintoma.symptom)) {
                this.memoria.sintomasIdentificados.push(sintoma.symptom);
            }
        });
        
        const intensidades = this.memoria.mensajes.map(m => m.analisis.intensidad);
        this.memoria.intensidadPromedio = intensidades.reduce((a, b) => a + b, 0) / intensidades.length;
        
        if (this.memoria.mensajes.length > 10) {
            this.memoria.mensajes = this.memoria.mensajes.slice(-10);
        }
    },
    
    // =====================================
    // FUNCIONES DE UTILIDAD
    // =====================================
    
    calcularDelayNatural(intensidad, longitudMensaje, estado) {
        let baseDelay = 1000;
        
        // Delay según estado conversacional
        if (estado === 'social') baseDelay = 800; // Más rápida en modo social
        if (estado === 'transicion') baseDelay = 1200; // Tiempo para pensar transición
        if (estado === 'terapeutico') baseDelay = 1500; // Más reflexiva en terapia
        
        // Ajustes por intensidad y longitud
        baseDelay += intensidad * 150;
        if (longitudMensaje > 100) baseDelay += 300;
        if (longitudMensaje > 200) baseDelay += 200;
        
        // Variación natural
        const variacion = Math.random() * 500;
        return Math.min(baseDelay + variacion, 3000);
    },
    
    seleccionarRandom(array) {
        return array[Math.floor(Math.random() * array.length)];
    },
    
    getErrorResponse() {
        const errores = [
            "Disculpa, tuve un problema técnico. ¿Puedes contarme sobre tu ansiedad de nuevo?",
            "Lo siento, algo falló por un momento. Estoy aquí para ayudarte con tu ansiedad, ¿cómo te sientes?",
            "Perdón por la interrupción. Sigamos hablando sobre tu ansiedad, ¿en qué estábamos?"
        ];
        return this.seleccionarRandom(errores);
    },
    
    // =====================================
    // DEBUG Y RESUMEN
    // =====================================
    
    getMemorySummary() {
        return {
            mensajesTotales: this.memoria.mensajes.length,
            estadoActual: this.memoria.estadoActual,
            rapportEstablecido: this.memoria.rapportEstablecido,
            nivelConfianza: this.memoria.nivelConfianza,
            tonoConversacion: this.memoria.tonoConversacion,
            tiposAnsiedad: this.memoria.tiposAnsiedadMencionados,
            intensidadPromedio: this.memoria.intensidadPromedio.toFixed(1),
            duracionSesion: this.memoria.sesionIniciada ? 
                Math.floor((new Date() - this.memoria.sesionIniciada) / 1000 / 60) + ' minutos' : 
                'No iniciada'
        };
    },
    
    reset() {
        this.memoria = {
            mensajes: [],
            tiposAnsiedadMencionados: [],
            sintomasIdentificados: [],
            intensidadPromedio: 1,
            patronesDetectados: [],
            sesionIniciada: null,
            estadoActual: 'social',
            ultimosIntercambios: [],
            rapportEstablecido: false,
            nivelConfianza: 0,
            tonoConversacion: 'casual'
        };
        console.log('🔄 Memoria conversacional reseteada');
    }
};

// =====================================
// INICIALIZACIÓN
// =====================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🧠 ALMA Natural con API integrada');
    
    if (typeof AnsiedadSpecialist === 'undefined') {
        console.error('❌ AnsiedadSpecialist no está cargado');
    } else {
        console.log('✅ AnsiedadSpecialist listo (fallback)');
    }
    
    if (typeof AnxietyUI === 'undefined') {
        console.error('❌ AnxietyUI no está cargado');
    } else {
        console.log('✅ AnxietyUI listo');
    }
    
    console.log('🎉 Sistema ALMA Natural con API completamente inicializado');
});

// Hacer disponible globalmente
window.MainAnxiety = MainAnxiety;