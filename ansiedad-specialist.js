// =====================================
// ESPECIALISTA EN ANSIEDAD - ALMA
// =====================================

const AnsiedadSpecialist = {
    
    // =====================================
    // BASE DE CONOCIMIENTO ESPECIALIZADA
    // =====================================
    
    tiposAnsiedad: {
        // ANSIEDAD SOCIAL
        social: {
            keywords: ['gente', 'personas', 'social', 'fiesta', 'reunión', 'hablar en público', 'presentación', 'vergüenza', 'juicio', 'opinión', 'multitud', 'grupo', 'amigos', 'conocer', 'salir'],
            situations: ['fiestas', 'reuniones de trabajo', 'hablar en público', 'conocer gente nueva', 'citas', 'entrevistas', 'eventos sociales', 'ir a fiestas', 'estar en grupos'],
            symptoms: ['rubor', 'sudor', 'voz temblorosa', 'evitar contacto visual', 'quedarse callado', 'manos sudorosas', 'tartamudear'],
            responses: [
                "La ansiedad social es muy común. Ese miedo al juicio de otros puede ser abrumador. ¿En qué situaciones sociales específicas la sientes más?",
                "Entiendo perfectamente esa sensación de estar siendo observado y juzgado. ¿Hay alguna situación social que evites completamente?",
                "La ansiedad social puede hacer que hasta ir al supermercado se sienta como una montaña. ¿Te pasa que ensayas conversaciones en tu mente?",
                "Esa sensación de que todos te están mirando es típica de ansiedad social. ¿Notas síntomas físicos como rubor o sudor?",
                "Entiendo esa dificultad para estar cómodo/a en grupos. ¿Te resulta más fácil hablar con una persona o también te genera ansiedad?",
                "Es muy real esa sensación de 'no saber qué decir' en situaciones sociales. ¿Evitas ciertos eventos por este motivo?"
            ]
        },
        
        // ANSIEDAD LABORAL
        laboral: {
            keywords: ['trabajo', 'jefe', 'reunión', 'evaluación', 'deadline', 'proyecto', 'compañeros', 'presentar', 'rendir', 'desempeño', 'oficina', 'laboral', 'empleado', 'supervisor'],
            situations: ['reuniones con el jefe', 'presentaciones', 'evaluaciones', 'deadlines', 'conflictos laborales', 'entrevistas de trabajo', 'llamadas de trabajo'],
            symptoms: ['insomnio por trabajo', 'pensar en trabajo fin de semana', 'dolor de estómago antes de trabajar', 'palpitaciones antes de reuniones'],
            responses: [
                "La ansiedad laboral puede convertir cada lunes en una pesadilla. ¿Te despiertas ya pensando en el trabajo?",
                "Entiendo esa presión constante de rendir. ¿Hay algo específico en tu trabajo que dispare más la ansiedad?",
                "La ansiedad por el desempeño laboral es agotadora. ¿Te pasa que replicas conversaciones del trabajo en tu mente?",
                "Esa ansiedad anticipatoria antes de reuniones o presentaciones es muy real. ¿Cómo te afecta físicamente?",
                "Es muy común sentir ansiedad por el rendimiento laboral. ¿Te cuesta desconectarte del trabajo cuando llegas a casa?",
                "Entiendo esa preocupación constante por hacer las cosas bien en el trabajo. ¿Sientes que nunca es suficiente lo que haces?"
            ]
        },
        
        // ANSIEDAD NOCTURNA
        nocturna: {
            keywords: ['dormir', 'noche', 'insomnio', 'despertar', '3 am', 'madrugada', 'pensamientos', 'mente acelerada', 'no puedo dormir', 'desvelo', 'acostarse', 'cama'],
            situations: ['hora de dormir', 'despertarse de madrugada', 'pensamientos en bucle', 'miedo a no dormir', 'quedarse despierto', 'vueltas en la cama'],
            symptoms: ['mente acelerada', 'pensamientos en bucle', 'corazón acelerado en cama', 'sudor nocturno', 'dar vueltas en la cama', 'mirar el reloj constantemente'],
            responses: [
                "La ansiedad nocturna es particularmente cruel porque robas las horas que deberían ser de descanso. ¿A qué hora suele empezar tu mente a acelerarse?",
                "Esos pensamientos que van y vienen cuando intentas dormir pueden ser agotadores. ¿Son siempre sobre los mismos temas?",
                "Entiendo esa frustración de estar cansado pero no poder 'apagar' la mente. ¿Te despiertas también de madrugada?",
                "La ansiedad antes de dormir puede crear un círculo vicioso. ¿Te genera ansiedad la idea de no poder dormir?",
                "Es muy real esa sensación de tener la mente como una lavadora dando vueltas cuando quieres descansar. ¿Logras identificar qué tipo de pensamientos te mantienen despierto?",
                "Entiendo esa lucha con el insomnio por ansiedad. ¿Te pasa que cuando logras dormirte, despiertas de madrugada y ya no puedes volver a dormir?"
            ]
        },
        
        // ATAQUES DE PÁNICO
        panico: {
            keywords: ['pánico', 'ataque', 'crisis', 'ahogo', 'pecho apretado', 'mareo', 'desmayo', 'muerte', 'loco', 'perder control'],
            situations: ['ataques repentinos', 'en lugares cerrados', 'en multitudes', 'manejando', 'solo en casa'],
            symptoms: ['pecho apretado', 'falta de aire', 'mareos', 'sudor frío', 'sensación de muerte', 'despersonalización'],
            responses: [
                "Los ataques de pánico son aterradores porque se sienten como si fueras a morir. ¿Cuánto suelen durarte?",
                "Esa sensación de 'me voy a volver loco' o 'me voy a morir' es típica del pánico. ¿Has identificado algún desencadenante?",
                "Entiendo perfectamente esa sensación de que vas a desmayarte o perder el control. ¿Dónde te han dado más frecuentemente?",
                "Los ataques de pánico pueden aparecer de la nada y eso genera mucho miedo. ¿Has desarrollado miedo a que te dé otro ataque?"
            ]
        },
        
        // ANSIEDAD DIGITAL
        digital: {
            keywords: ['redes sociales', 'whatsapp', 'mensaje', 'notificación', 'instagram', 'facebook', 'celular', 'online', 'internet'],
            situations: ['revisar redes sociales', 'esperar respuestas', 'notificaciones constantes', 'compararse online'],
            symptoms: ['revisar compulsivamente el celular', 'ansiedad por likes', 'miedo a no responder rápido'],
            responses: [
                "La ansiedad digital es muy actual. ¿Te pasa que no puedes dejar de revisar el celular?",
                "Esa ansiedad de ver el 'visto' y no tener respuesta es muy real. ¿Te genera estrés las redes sociales?",
                "Entiendo esa presión de responder inmediatamente y estar siempre disponible. ¿Cómo afecta tu ansiedad las notificaciones?",
                "La comparación en redes sociales puede disparar mucha ansiedad. ¿Te sientes peor después de estar en redes?"
            ]
        },
        
        // ANSIEDAD POR SALUD
        salud: {
            keywords: ['enfermedad', 'síntoma', 'dolor', 'cáncer', 'muerte', 'médico', 'hospital', 'hipocondría', 'googlear síntomas'],
            situations: ['buscar síntomas en google', 'esperar resultados médicos', 'sentir dolor físico', 'ir al médico'],
            symptoms: ['buscar síntomas compulsivamente', 'interpretar todo como enfermedad', 'evitar médicos'],
            responses: [
                "La ansiedad por la salud puede convertir cada síntoma en una amenaza. ¿Googleas tus síntomas frecuentemente?",
                "Entiendo ese miedo constante a estar enfermo. ¿Te pasa que interpretas sensaciones normales como síntomas graves?",
                "Esa ansiedad anticipatoria antes de ir al médico o recibir resultados es muy intensa. ¿Evitas chequeos médicos?",
                "La hipocondría puede hacer que vivas en constante alerta por tu salud. ¿Hay alguna enfermedad que te preocupe especialmente?"
            ]
        }
    },
    
    // =====================================
    // SÍNTOMAS FÍSICOS ESPECÍFICOS
    // =====================================
    
    sintomasFisicos: {
        cardiovascular: {
            keywords: ['corazón', 'palpitaciones', 'taquicardia', 'pecho apretado', 'dolor en el pecho'],
            responses: [
                "Las palpitaciones son uno de los síntomas más aterradores de la ansiedad. ¿Sientes como si tu corazón fuera a salirse?",
                "Ese dolor en el pecho puede hacer que pienses que es un infarto. ¿Cuánto tiempo te duran estas sensaciones?",
                "La taquicardia por ansiedad es muy real y asustadora. ¿Te han hecho estudios del corazón y salieron normales?"
            ]
        },
        respiratorio: {
            keywords: ['aire', 'respirar', 'ahogo', 'falta de aire', 'asfixia', 'suspiros'],
            responses: [
                "Esa sensación de no poder respirar o de necesitar más aire es terrible. ¿Te pasa que suspiras mucho?",
                "La falta de aire por ansiedad puede hacerte sentir que te ahogas. ¿Mejora cuando te concentras en respirar?",
                "Entiendo esa sensación de que no te entra suficiente aire. ¿Has notado si respiras muy rápido cuando te da ansiedad?"
            ]
        },
        digestivo: {
            keywords: ['estómago', 'náuseas', 'vómito', 'diarrea', 'mariposas', 'digestión'],
            responses: [
                "El estómago es muy sensible a la ansiedad. ¿Sientes 'mariposas' o directamente náuseas?",
                "Esos problemas digestivos por ansiedad pueden ser muy incómodos. ¿Te pasa antes de situaciones específicas?",
                "La ansiedad puede revolucionar completamente tu sistema digestivo. ¿Has notado patrones con ciertos eventos?"
            ]
        },
        neurologico: {
            keywords: ['mareo', 'vértigo', 'temblor', 'hormigueo', 'entumecimiento', 'cabeza', 'desmayo'],
            responses: [
                "Los mareos por ansiedad pueden ser muy desorientadores. ¿Sientes que vas a desmayarte?",
                "Ese hormigueo en manos o cara es típico de la hiperventilación por ansiedad. ¿Mejora si respiras más lento?",
                "Los temblores por ansiedad pueden ser muy notorios y generar más vergüenza. ¿En qué situaciones los sientes más?"
            ]
        }
    },
    
    // =====================================
    // PENSAMIENTOS TÍPICOS DE ANSIEDAD
    // =====================================
    
    pensamientosAnsiosos: {
        catastroficos: {
            keywords: ['va a pasar algo malo', 'algo terrible', 'desastre', 'todo saldrá mal', 'peor escenario'],
            responses: [
                "Esos pensamientos catastróficos son como una película de terror en tu mente. ¿Siempre imaginas el peor escenario posible?",
                "Entiendo esa sensación de que 'algo malo va a pasar'. ¿Te cuesta imaginar que las cosas puedan salir bien?",
                "La mente ansiosa siempre va al peor escenario. ¿Te das cuenta cuando estás haciendo esto o es automático?"
            ]
        },
        control: {
            keywords: ['perder el control', 'volverme loco', 'no poder manejar', 'todo se me sale de las manos'],
            responses: [
                "Ese miedo a perder el control es central en la ansiedad. ¿Qué específicamente temes no poder controlar?",
                "La sensación de 'volverse loco' es muy común en ansiedad alta. ¿Te ha pasado que sientes que no eres tú?",
                "Entiendo esa necesidad de control y el pánico cuando sientes que las cosas se salen de las manos. ¿En qué áreas de tu vida lo sientes más?"
            ]
        },
        futuro: {
            keywords: ['qué va a pasar', 'y si...', 'futuro', 'mañana', 'después', 'más adelante'],
            responses: [
                "Esos 'y si...' pueden crear una cadena infinita de preocupaciones. ¿Tu mente siempre está en el futuro?",
                "La ansiedad por el futuro es agotadora porque vives constantemente en 'lo que podría pasar'. ¿Te cuesta estar en el presente?",
                "Entiendo esa necesidad de 'resolver' mentalmente todos los escenarios futuros. ¿Te ayuda o te genera más ansiedad?"
            ]
        }
    },
    
    // =====================================
    // FUNCIÓN PRINCIPAL DE ANÁLISIS
    // =====================================
    
    analizarMensaje(mensaje) {
        const mensajeNormalizado = mensaje.toLowerCase();
        
        const analisis = {
            tipoAnsiedad: this.detectarTipoAnsiedad(mensajeNormalizado),
            sintomasFisicos: this.detectarSintomas(mensajeNormalizado),
            pensamientos: this.detectarPensamientos(mensajeNormalizado),
            intensidad: this.calcularIntensidad(mensajeNormalizado),
            urgencia: this.evaluarUrgencia(mensajeNormalizado),
            contextoEspecifico: this.extraerContexto(mensajeNormalizado)
        };
        
        return analisis;
    },
    
    // =====================================
    // DETECCIÓN ESPECÍFICA
    // =====================================
    
    detectarTipoAnsiedad(mensaje) {
        const tiposDetectados = [];
        
        for (const [tipo, data] of Object.entries(this.tiposAnsiedad)) {
            let score = 0;
            
            // Buscar keywords específicos
            data.keywords.forEach(keyword => {
                if (mensaje.includes(keyword)) score += 2;
            });
            
            // Buscar situaciones específicas
            data.situations.forEach(situation => {
                if (mensaje.includes(situation)) score += 3;
            });
            
            // Buscar síntomas específicos
            data.symptoms.forEach(symptom => {
                if (mensaje.includes(symptom)) score += 2;
            });
            
            if (score > 0) {
                tiposDetectados.push({
                    tipo: tipo,
                    score: score,
                    confianza: Math.min(score / 5, 1.0)
                });
            }
        }
        
        return tiposDetectados.sort((a, b) => b.score - a.score);
    },
    
    detectarSintomas(mensaje) {
        const sintomasDetectados = [];
        
        for (const [categoria, data] of Object.entries(this.sintomasFisicos)) {
            data.keywords.forEach(keyword => {
                if (mensaje.includes(keyword)) {
                    sintomasDetectados.push({
                        categoria: categoria,
                        sintoma: keyword
                    });
                }
            });
        }
        
        return sintomasDetectados;
    },
    
    detectarPensamientos(mensaje) {
        const pensamientosDetectados = [];
        
        for (const [tipo, data] of Object.entries(this.pensamientosAnsiosos)) {
            data.keywords.forEach(keyword => {
                if (mensaje.includes(keyword)) {
                    pensamientosDetectados.push({
                        tipo: tipo,
                        pensamiento: keyword
                    });
                }
            });
        }
        
        return pensamientosDetectados;
    },
    
    calcularIntensidad(mensaje) {
        let intensidad = 1;
        
        // Palabras de alta intensidad
        const altaIntensidad = ['insoportable', 'terrible', 'horrible', 'no puedo más', 'desesperado', 'agotado'];
        const mediaIntensidad = ['mucho', 'bastante', 'frecuentemente', 'a menudo'];
        
        altaIntensidad.forEach(palabra => {
            if (mensaje.includes(palabra)) intensidad += 2;
        });
        
        mediaIntensidad.forEach(palabra => {
            if (mensaje.includes(palabra)) intensidad += 1;
        });
        
        // Signos de exclamación
        const exclamaciones = (mensaje.match(/!/g) || []).length;
        intensidad += exclamaciones;
        
        return Math.min(intensidad, 5);
    },
    
    evaluarUrgencia(mensaje) {
        const palabrasUrgentes = ['crisis', 'ataque', 'pánico', 'no puedo respirar', 'me voy a morir', 'ayuda', 'emergencia'];
        
        for (const palabra of palabrasUrgentes) {
            if (mensaje.includes(palabra)) {
                return 'alta';
            }
        }
        
        return 'normal';
    },
    
    extraerContexto(mensaje) {
        const contextos = {
            trabajo: ['trabajo', 'oficina', 'jefe', 'reunión', 'compañeros', 'proyecto'],
            casa: ['casa', 'familia', 'padres', 'hermanos', 'pareja'],
            social: ['amigos', 'fiesta', 'gente', 'social', 'conocer'],
            salud: ['médico', 'enfermedad', 'síntoma', 'dolor', 'hospital'],
            relaciones: ['pareja', 'novio', 'novia', 'ex', 'amor', 'relación']
        };
        
        for (const [contexto, palabras] of Object.entries(contextos)) {
            if (palabras.some(palabra => mensaje.includes(palabra))) {
                return contexto;
            }
        }
        
        return 'general';
    },
    
    // =====================================
    // GENERACIÓN DE RESPUESTAS ESPECÍFICAS
    // =====================================
    
    generarRespuesta(analisis) {
        // Si hay urgencia alta, respuesta de crisis
        if (analisis.urgencia === 'alta') {
            return this.respuestaCrisis();
        }
        
        // Si hay tipo específico de ansiedad detectado
        if (analisis.tipoAnsiedad.length > 0) {
            const tipoMain = analisis.tipoAnsiedad[0];
            const respuestas = this.tiposAnsiedad[tipoMain.tipo].responses;
            return this.seleccionarRespuesta(respuestas);
        }
        
        // Si hay síntomas físicos específicos
        if (analisis.sintomasFisicos.length > 0) {
            const sintoma = analisis.sintomasFisicos[0];
            const respuestas = this.sintomasFisicos[sintoma.categoria].responses;
            return this.seleccionarRespuesta(respuestas);
        }
        
        // Si hay pensamientos específicos
        if (analisis.pensamientos.length > 0) {
            const pensamiento = analisis.pensamientos[0];
            const respuestas = this.pensamientosAnsiosos[pensamiento.tipo].responses;
            return this.seleccionarRespuesta(respuestas);
        }
        
        // Respuesta general para ansiedad
        return this.respuestaGeneralAnsiedad();
    },
    
    respuestaCrisis() {
        const respuestasCrisis = [
            "Entiendo que estás pasando por una crisis de ansiedad muy intensa. Lo primero es que estés en un lugar seguro. ¿Puedes hacer 4 respiraciones profundas conmigo?",
            "Lo que describes suena como un ataque de pánico muy fuerte. Recuerda que aunque se sienta terrible, NO es peligroso y VA A PASAR. ¿Estás en un lugar donde puedas sentarte?",
            "Reconozco que estás en una crisis ansiosa intensa. Vamos a enfocarnos en el aquí y ahora: ¿Puedes decirme 3 cosas que ves a tu alrededor?"
        ];
        return this.seleccionarRespuesta(respuestasCrisis);
    },
    
    respuestaGeneralAnsiedad() {
        const respuestasGenerales = [
            "Entiendo que estás experimentando ansiedad. Para ayudarte de la mejor manera, ¿puedes contarme cuándo la sientes más? ¿Es en situaciones sociales, en el trabajo, por las noches, o en otros momentos específicos?",
            
            "Veo que quieres hablar sobre ansiedad. ¿Podrías describirme en qué situaciones se presenta más? Por ejemplo: ¿con gente, en el ámbito laboral, tratando de dormir, por temas de salud, o en otras circunstancias?",
            
            "La ansiedad puede manifestarse de muchas formas diferentes. ¿Te gustaría contarme si son más pensamientos preocupantes, síntomas físicos, o ambos? ¿Y en qué contextos los sientes más?",
            
            "Para poder ayudarte específicamente con tu ansiedad, me gustaría entender mejor cuándo aparece. ¿Es más frecuente en ciertas situaciones como estar con personas, en el trabajo, al intentar relajarte, o en otros momentos?",
            
            "Entiendo que la ansiedad está afectándote. ¿Podrías contarme si hay situaciones o momentos del día donde la sientes con más intensidad? Esto me ayudará a darte consejos más específicos."
        ];
        return this.seleccionarRespuesta(respuestasGenerales);
    },
    
    seleccionarRespuesta(respuestas) {
        return respuestas[Math.floor(Math.random() * respuestas.length)];
    },
    
    // =====================================
    // FUNCIÓN DE DEBUG
    // =====================================
    
    debug(mensaje) {
        console.log('🔍 Analizando mensaje de ansiedad:', mensaje);
        const analisis = this.analizarMensaje(mensaje);
        console.log('📊 Análisis completo:', analisis);
        const respuesta = this.generarRespuesta(analisis);
        console.log('💬 Respuesta generada:', respuesta);
        return { analisis, respuesta };
    }
};

// Hacer disponible globalmente
window.AnsiedadSpecialist = AnsiedadSpecialist;