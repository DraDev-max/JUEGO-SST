
// app.js

// --- 1. Datos del Juego ---

// Array que contiene todas las preguntas del juego.
// Cada objeto dentro del array representa una pregunta y tiene las siguientes propiedades:
// - question: El texto de la pregunta.
// - answers: Un array de cadenas de texto con las posibles respuestas.
// - correct: El índice (0-3) de la respuesta correcta dentro del array 'answers'.
const questions = [
    {
        question: "¿Qué significa las siglas EPP en seguridad laboral?",
        answers: ["Equipo de Protección Personal", "Equipo de Prevención Permanente", "Elementos de Protección Primaria", "Equipamiento Preventivo Profesional"],
        correct: 0
    },
    {
        question: "¿Cuál es el color universal para señalizar una salida de emergencia?",
        answers: ["Rojo", "Amarillo", "Verde", "Azul"],
        correct: 2
    },
    {
        question: "¿Cada cuánto tiempo se debe realizar un simulacro de evacuación en una empresa?",
        answers: ["Cada mes", "Cada 6 meses", "Cada año", "Cada 2 años"],
        correct: 2
    },
    {
        question: "¿Cuál es la temperatura corporal que indica hipotermia grave?",
        answers: ["35°C", "32°C", "30°C", "28°C"],
        correct: 1
    },
    {
        question: "¿Qué tipo de extintor se usa para fuegos de clase B (líquidos inflamables)?",
        answers: ["Agua", "Espuma o CO2", "Polvo químico seco", "Todas las anteriores"],
        correct: 1
    },
    {
        question: "¿Cuál es el límite máximo de ruido permitido en un ambiente laboral durante 8 horas?",
        answers: ["85 dB", "90 dB", "95 dB", "100 dB"],
        correct: 0
    },
    {
        question: "¿Qué indica un pictograma con una llama en un producto químico?",
        answers: ["Tóxico", "Corrosivo", "Inflamable", "Irritante"],
        correct: 2
    },
    {
        question: "¿Cuál es la secuencia correcta en primeros auxilios básicos?",
        answers: ["PAS (Proteger, Avisar, Socorrer)", "APS (Avisar, Proteger, Socorrer)", "SPA (Socorrer, Proteger, Avisar)", "PSA (Proteger, Socorrer, Avisar)"],
        correct: 0
    },
    {
        question: "¿A qué altura se considera trabajo en altura según normativas internacionales?",
        answers: ["1.5 metros", "2 metros", "2.5 metros", "3 metros"],
        correct: 1
    },
    {
        question: "¿Cuál es el tiempo máximo recomendado para trabajar frente a una pantalla sin descanso?",
        answers: ["30 minutos", "45 minutos", "1 hora", "2 horas"],
        correct: 2
    },
    {
        question: "¿Qué significa MSDS o FDS en seguridad química?",
        answers: ["Manual de Seguridad y Datos Sustanciales", "Ficha de Datos de Seguridad", "Modelo de Seguridad de Datos Sensibles", "Manual de Sustancias De Seguridad"],
        correct: 1
    },
    {
        question: "¿Cuál es la distancia mínima de seguridad para trabajar cerca de líneas eléctricas de alta tensión?",
        answers: ["3 metros", "5 metros", "10 metros", "15 metros"],
        correct: 2
    },
    {
        question: "¿Qué porcentaje de oxígeno en el aire se considera peligroso para la vida humana?",
        answers: ["Menos del 16%", "Menos del 18%", "Menos del 20%", "Menos del 21%"],
        correct: 0
    },
    {
        question: "¿Cuál es el método correcto para levantar objetos pesados?",
        answers: ["Doblar la espalda y mantener piernas rectas", "Mantener espalda recta y doblar las rodillas", "Levantar con un solo brazo", "Girar el torso mientras se levanta"],
        correct: 1
    },
    {
        question: "¿Qué norma internacional establece los requisitos para sistemas de gestión de seguridad y salud ocupacional?",
        answers: ["ISO 9001", "ISO 14001", "ISO 45001", "ISO 27001"],
        correct: 2
    }
];

// Array que contiene los valores de los premios para cada nivel de pregunta.
// El índice corresponde al nivel de la pregunta (ej. prizes[0] es para la pregunta 1).
const prizes = [
    "$100", "$200", "$300", "$500", "$1,000",
    "$2,000", "$4,000", "$8,000", "$16,000", "$32,000",
    "$64,000", "$125,000", "$250,000", "$500,000", "$1,000,000"
];

// Índices de las preguntas que son "niveles seguros".
// Si el jugador responde incorrectamente después de alcanzar uno de estos niveles,
// se lleva el premio correspondiente a ese nivel seguro.
// (Ej. índice 4 es la pregunta 5, índice 9 la pregunta 10, índice 14 la pregunta 15).
const safeLevels = [4, 9, 14];

// --- 2. Variables de Estado del Juego ---

// Guarda el índice de la pregunta actual que se está mostrando al jugador (0-indexado).
let currentQuestion = 0;
// Guarda el índice de la respuesta seleccionada por el jugador para la pregunta actual.
// Es null si no se ha seleccionado ninguna.
let selectedAnswer = null;
// Booleano que indica si el juego está activo (true) o pausado/finalizado (false).
let gameActive = true;
// Objeto que controla la disponibilidad de los comodines.
// Cada propiedad (fiftyFifty, phoneAFriend, askAudience) es true si el comodín está disponible, false si ya se usó.
let lifelines = {
    fiftyFifty: true,
    phoneAFriend: true,
    askAudience: true
};

// --- 3. Funciones Principales del Juego ---

/**
 * Inicializa el estado del juego al cargar la página o al reiniciar.
 * - Crea la escalera de premios en la interfaz.
 * - Carga la primera pregunta.
 * - Actualiza la visualización de la escalera de premios.
 */
function initGame() {
    createPrizeLadder();
    loadQuestion();
    updatePrizeLadder();
}

/**
 * Genera dinámicamente la escalera de premios en la interfaz de usuario (UI).
 * - Limpia cualquier contenido previo del contenedor de la escalera.
 * - Itera a través de los premios y crea un elemento 'div' por cada nivel.
 * - Añade el número de pregunta y el valor del premio a cada nivel.
 */
function createPrizeLadder() {
    const ladder = document.getElementById('prize-ladder');
    ladder.innerHTML = ''; // Limpia el contenido existente

    // Itera desde el último premio hasta el primero para que se muestren en orden ascendente visualmente.
    for (let i = prizes.length - 1; i >= 0; i--) {
        const level = document.createElement('div');
        level.className = 'prize-level'; // Clase CSS para estilizar
        // Muestra el número de pregunta (i+1) y el premio.
        level.innerHTML = `<span>${i + 1}</span><span>${prizes[i]}</span>`;
        ladder.appendChild(level);
    }
}

/**
 * Actualiza el estilo de la escalera de premios para indicar la pregunta actual,
 * las preguntas pasadas y los niveles seguros alcanzados.
 */
function updatePrizeLadder() {
    const levels = document.querySelectorAll('.prize-level'); // Selecciona todos los niveles de la escalera.
    levels.forEach((level, index) => {
        // Calcula el índice real de la pregunta en base a cómo se construyó la escalera (de abajo hacia arriba).
        const actualIndex = prizes.length - 1 - index;
        level.className = 'prize-level'; // Resetea las clases CSS

        if (actualIndex === currentQuestion) {
            level.classList.add('current'); // Marca la pregunta actual.
        } else if (actualIndex < currentQuestion) {
            level.classList.add('passed'); // Marca las preguntas ya respondidas correctamente.
            if (safeLevels.includes(actualIndex)) {
                level.classList.add('safe'); // Marca los niveles seguros alcanzados.
            }
        }
    });
}

/**
 * Carga y muestra la pregunta actual en la interfaz del juego.
 * - Verifica si se han terminado todas las preguntas para finalizar el juego.
 * - Actualiza el número de pregunta, el premio actual y el texto de la pregunta.
 * - Crea y muestra las opciones de respuesta, haciéndolas clickeables.
 * - Resetea el estado de selección de respuesta y deshabilita el botón de respuesta final.
 * - Oculta el resultado de los comodines.
 */
function loadQuestion() {
    // Si ya no quedan más preguntas, el jugador ha ganado.
    if (currentQuestion >= questions.length) {
        endGame(true, "¡GANASTE EL MILLÓN!"); // Llama a endGame con estado de victoria.
        return;
    }

    const q = questions[currentQuestion]; // Obtiene el objeto de la pregunta actual.
    document.getElementById('question-number').textContent = `Pregunta ${currentQuestion + 1} de 15`;
    document.getElementById('current-prize').textContent = prizes[currentQuestion];
    document.getElementById('question-text').textContent = q.question;

    const answersContainer = document.getElementById('answers');
    answersContainer.innerHTML = ''; // Limpia las respuestas anteriores.

    // Itera sobre las respuestas de la pregunta actual y crea un 'div' para cada una.
    q.answers.forEach((answer, index) => {
        const answerDiv = document.createElement('div');
        answerDiv.className = 'answer'; // Clase CSS para estilizar las respuestas.
        // Asigna la letra (A, B, C, D) y el texto de la respuesta.
        answerDiv.textContent = `${String.fromCharCode(65 + index)}: ${answer}`;
        // Asigna la función `selectAnswer` al click de cada opción.
        answerDiv.onclick = () => selectAnswer(index);
        answersContainer.appendChild(answerDiv);
    });

    selectedAnswer = null; // Resetea la respuesta seleccionada.
    document.getElementById('final-answer').disabled = true; // Deshabilita el botón "Respuesta Final".
    document.getElementById('lifeline-result').classList.add('hidden'); // Oculta el resultado del comodín.
}

/**
 * Maneja la selección de una opción de respuesta por parte del jugador.
 * - Añade la clase 'selected' a la respuesta elegida para resaltarla visualmente.
 * - Almacena el índice de la respuesta seleccionada.
 * - Habilita el botón de "Respuesta Final".
 * @param {number} index - El índice (0-3) de la respuesta seleccionada.
 */
function selectAnswer(index) {
    if (!gameActive) return; // Si el juego no está activo, no permite seleccionar.

    const answers = document.querySelectorAll('.answer');
    answers.forEach(answer => answer.classList.remove('selected')); // Quita la selección de todas las respuestas.
    answers[index].classList.add('selected'); // Añade la clase 'selected' a la respuesta clickeada.

    selectedAnswer = index; // Guarda el índice de la respuesta seleccionada.
    document.getElementById('final-answer').disabled = false; // Habilita el botón de respuesta final.
}

/**
 * Procesa la respuesta final del jugador.
 * - Deshabilita el juego temporalmente para evitar interacciones durante la revisión.
 * - Muestra visualmente si la respuesta fue correcta o incorrecta.
 * - Espera 2 segundos y luego:
 * - Si la respuesta es correcta, avanza a la siguiente pregunta.
 * - Si es incorrecta, calcula el premio final (considerando niveles seguros) y finaliza el juego.
 */
function finalAnswer() {
    if (selectedAnswer === null || !gameActive) return; // No hace nada si no hay respuesta seleccionada o el juego no está activo.

    gameActive = false; // Pausa el juego para el proceso de revisión.
    const q = questions[currentQuestion];
    const answers = document.querySelectorAll('.answer');

    // Muestra visualmente la respuesta correcta e incorrecta.
    answers.forEach((answer, index) => {
        if (index === q.correct) {
            answer.classList.add('correct'); // Marca la respuesta correcta en verde.
        } else if (index === selectedAnswer && index !== q.correct) {
            answer.classList.add('wrong'); // Marca la respuesta incorrecta seleccionada en rojo.
        }
    });

    // Espera un momento antes de continuar con la lógica del juego.
    setTimeout(() => {
        if (selectedAnswer === q.correct) {
            // Si la respuesta es correcta:
            currentQuestion++; // Avanza a la siguiente pregunta.
            if (currentQuestion >= questions.length) {
                // Si ya no hay más preguntas, el jugador ha ganado.
                endGame(true, "¡FELICITACIONES! ¡GANASTE EL MILLÓN!");
            } else {
                // Si quedan preguntas, reanuda el juego y carga la siguiente.
                gameActive = true;
                loadQuestion();
                updatePrizeLadder();
            }
        } else {
            // Si la respuesta es incorrecta:
            let finalPrize = "$0"; // Inicializa el premio en $0.
            // Recorre los niveles seguros de forma inversa para encontrar el premio más alto alcanzado.
            for (let i = safeLevels.length - 1; i >= 0; i--) {
                // Si el jugador superó el nivel seguro actual antes de responder incorrectamente.
                if (currentQuestion > safeLevels[i]) {
                    finalPrize = prizes[safeLevels[i]]; // El premio final es el del nivel seguro.
                    break;
                }
            }
            endGame(false, "Respuesta incorrecta", finalPrize); // Finaliza el juego con el premio calculado.
        }
    }, 2000); // 2 segundos de retraso.
}

/**
 * Permite al jugador retirarse del juego y llevarse el premio acumulado hasta la pregunta anterior.
 * Finaliza el juego.
 */
function walkAway() {
    if (!gameActive) return; // Solo se puede retirar si el juego está activo.

    // Calcula el premio actual (el de la pregunta anterior, si ya pasó la primera).
    const currentPrize = currentQuestion > 0 ? prizes[currentQuestion - 1] : "$0";
    endGame(false, "Te retiraste del juego", currentPrize); // Finaliza el juego con el premio.
}

// --- 4. Funciones de Comodines (Lifelines) ---

/**
 * Implementa el comodín "50:50".
 * - Elimina dos respuestas incorrectas aleatoriamente.
 * - Deshabilita el comodín para que no pueda usarse de nuevo.
 */
function fiftyFifty() {
    // Si el comodín ya se usó o el juego no está activo, no hace nada.
    if (!lifelines.fiftyFifty || !gameActive) return;

    lifelines.fiftyFifty = false; // Marca el comodín como usado.
    document.getElementById('fifty-fifty').classList.add('used'); // Añade clase CSS para indicar que está usado.

    const q = questions[currentQuestion];
    const answers = document.querySelectorAll('.answer');
    const wrongAnswers = [];

    // Recopila los índices de las respuestas incorrectas.
    answers.forEach((answer, index) => {
        if (index !== q.correct) {
            wrongAnswers.push(index);
        }
    });

    // Selecciona 2 respuestas incorrectas al azar para eliminarlas.
    // `.sort(() => 0.5 - Math.random())` mezcla el array.
    // `.slice(0, 2)` toma los primeros dos elementos mezclados.
    const toEliminate = wrongAnswers.sort(() => 0.5 - Math.random()).slice(0, 2);
    toEliminate.forEach(index => {
        answers[index].classList.add('eliminated'); // Añade clase CSS para ocultarlas o deshabilitarlas.
        answers[index].onclick = null; // Quita el evento click de las respuestas eliminadas.
    });

    showLifelineResult("50:50 - Se eliminaron 2 respuestas incorrectas"); // Muestra un mensaje.
}

/**
 * Implementa el comodín "Llamada a un amigo".
 * - Sugiere la respuesta correcta con un porcentaje de confianza aleatorio.
 * - Deshabilita el comodín.
 */
function phoneAFriend() {
    // Si el comodín ya se usó o el juego no está activo, no hace nada.
    if (!lifelines.phoneAFriend || !gameActive) return;

    lifelines.phoneAFriend = false; // Marca el comodín como usado.
    document.getElementById('phone-friend').classList.add('used'); // Añade clase CSS.

    const q = questions[currentQuestion];
    // Genera un porcentaje de confianza aleatorio entre 40% y 80%.
    const confidence = Math.random() * 40 + 40;
    // Convierte el índice de la respuesta correcta a su letra correspondiente (A, B, C, D).
    const correctLetter = String.fromCharCode(65 + q.correct);

    showLifelineResult(`Llamada a un amigo: "Creo que es la ${correctLetter}, estoy ${Math.round(confidence)}% seguro"`);
}

/**
 * Implementa el comodín "Preguntar al público".
 * - Simula un sondeo del público, dando un mayor porcentaje a la respuesta correcta.
 * - Deshabilita el comodín.
 */
function askAudience() {
    // Si el comodín ya se usó o el juego no está activo, no hace nada.
    if (!lifelines.askAudience || !gameActive) return;

    lifelines.askAudience = false; // Marca el comodín como usado.
    document.getElementById('ask-audience').classList.add('used'); // Añade clase CSS.

    const q = questions[currentQuestion];
    const results = [0, 0, 0, 0]; // Array para guardar los porcentajes de voto.

    // Asigna un porcentaje alto a la respuesta correcta (entre 40% y 70%).
    results[q.correct] = Math.random() * 30 + 40;

    // Distribuye el porcentaje restante entre las respuestas incorrectas.
    let remaining = 100 - results[q.correct];
    for (let i = 0; i < 4; i++) {
        if (i !== q.correct) {
            if (remaining > 0) {
                // Asigna un porcentaje aleatorio de lo que queda.
                results[i] = Math.random() * remaining * 0.6;
                remaining -= results[i];
            }
        }
    }

    // Normaliza los resultados para que sumen exactamente 100% (redondeando).
    const total = results.reduce((a, b) => a + b, 0);
    results.forEach((result, index) => {
        results[index] = Math.round((result / total) * 100);
    });

    // Formatea el texto de los resultados para mostrarlo al usuario.
    let resultText = "Voto del público:\n";
    results.forEach((percentage, index) => {
        resultText += `${String.fromCharCode(65 + index)}: ${percentage}% `;
    });

    showLifelineResult(resultText); // Muestra el resultado del comodín.
}

/**
 * Muestra un mensaje temporal en la interfaz sobre el resultado de un comodín.
 * El mensaje se oculta automáticamente después de 5 segundos.
 * @param {string} text - El texto del mensaje a mostrar.
 */
function showLifelineResult(text) {
    const resultDiv = document.getElementById('lifeline-result');
    resultDiv.textContent = text;
    resultDiv.classList.remove('hidden'); // Muestra el div del resultado.

    // Oculta el div después de 5 segundos.
    setTimeout(() => {
        resultDiv.classList.add('hidden');
    }, 5000);
}

// --- 5. Funciones de Fin de Juego y Reinicio ---

/**
 * Termina el juego, mostrando la pantalla de fin de juego con el mensaje apropiado.
 * Oculta el área de juego principal.
 * @param {boolean} won - True si el jugador ganó el millón, false en caso contrario.
 * @param {string} message - El título o mensaje principal a mostrar en la pantalla de fin de juego.
 * @param {string} [finalPrize=null] - El premio final obtenido (si aplica), si no se ganó el millón completo.
 */
function endGame(won, message, finalPrize = null) {
    document.getElementById('game-area').classList.add('hidden'); // Oculta el área de juego.
    document.getElementById('game-over-screen').classList.remove('hidden'); // Muestra la pantalla de fin de juego.

    document.getElementById('game-over-title').textContent = message; // Establece el título.

    // Configura el texto del premio final.
    if (finalPrize) {
        document.getElementById('final-score').textContent = `Premio final: ${finalPrize}`;
    } else if (won) {
        document.getElementById('final-score').textContent = `¡Premio final: $1,000,000!`;
    } else {
        document.getElementById('final-score').textContent = `Premio final: $0`;
    }

    // Muestra un mensaje adicional de aliento o felicitación.
    if (won) {
        document.getElementById('game-over-message').textContent = "¡Eres un experto en Seguridad y Salud Laboral!";
    } else {
        document.getElementById('game-over-message').textContent = "¡Sigue estudiando para mejorar tus conocimientos en seguridad laboral!";
    }
}

/**
 * Reinicia el juego a su estado inicial.
 * - Resetea todas las variables de estado (pregunta actual, selección, comodines, etc.).
 * - Oculta la pantalla de fin de juego y muestra el área de juego principal.
 * - Vuelve a llamar a `initGame` para configurar el juego desde cero.
 */
function restartGame() {
    currentQuestion = 0;
    selectedAnswer = null;
    gameActive = true;
    // Restablece todos los comodines a disponibles.
    lifelines = {
        fiftyFifty: true,
        phoneAFriend: true,
        askAudience: true
    };

    // Quita la clase 'used' de los botones de comodines en la UI.
    document.querySelectorAll('.lifeline').forEach(lifeline => {
        lifeline.classList.remove('used');
    });

    document.getElementById('game-over-screen').classList.add('hidden'); // Oculta la pantalla de fin de juego.
    document.getElementById('game-area').classList.remove('hidden'); // Muestra el área de juego.

    initGame(); // Reinicia el juego completamente.
}

// --- 6. Inicialización ---

// Llama a la función initGame() cuando el script es cargado por el navegador.
// Esto asegura que el juego se configure y empiece automáticamente al cargar la página.
initGame();