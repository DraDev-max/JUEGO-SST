 // Preguntas y respuestas del juego 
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

        const prizes = [
            "$100", "$200", "$300", "$500", "$1,000",
            "$2,000", "$4,000", "$8,000", "$16,000", "$32,000",
            "$64,000", "$125,000", "$250,000", "$500,000", "$1,000,000"
        ];

        const safeLevels = [4, 9, 14]; // Índices de niveles seguros (5, 10, 15)

        let currentQuestion = 0;
        let selectedAnswer = null;
        let gameActive = true;
        let lifelines = {
            fiftyFifty: true,
            phoneAFriend: true,
            askAudience: true
        };

        function initGame() {
            createPrizeLadder();
            loadQuestion();
            updatePrizeLadder();
        }

        function createPrizeLadder() {
            const ladder = document.getElementById('prize-ladder');
            ladder.innerHTML = '';

            for (let i = prizes.length - 1; i >= 0; i--) {
                const level = document.createElement('div');
                level.className = 'prize-level';
                level.innerHTML = `<span>${i + 1}</span><span>${prizes[i]}</span>`;
                ladder.appendChild(level);
            }
        }

        function updatePrizeLadder() {
            const levels = document.querySelectorAll('.prize-level');
            levels.forEach((level, index) => {
                const actualIndex = prizes.length - 1 - index;
                level.className = 'prize-level';

                if (actualIndex === currentQuestion) {
                    level.classList.add('current');
                } else if (actualIndex < currentQuestion) {
                    level.classList.add('passed');
                    if (safeLevels.includes(actualIndex)) {
                        level.classList.add('safe');
                    }
                }
            });
        }

        function loadQuestion() {
            if (currentQuestion >= questions.length) {
                endGame(true, "¡GANASTE EL MILLÓN!");
                return;
            }

            const q = questions[currentQuestion];
            document.getElementById('question-number').textContent = `Pregunta ${currentQuestion + 1} de 15`;
            document.getElementById('current-prize').textContent = prizes[currentQuestion];
            document.getElementById('question-text').textContent = q.question;

            const answersContainer = document.getElementById('answers');
            answersContainer.innerHTML = '';

            q.answers.forEach((answer, index) => {
                const answerDiv = document.createElement('div');
                answerDiv.className = 'answer';
                answerDiv.textContent = `${String.fromCharCode(65 + index)}: ${answer}`;
                answerDiv.onclick = () => selectAnswer(index);
                answersContainer.appendChild(answerDiv);
            });

            selectedAnswer = null;
            document.getElementById('final-answer').disabled = true;
            document.getElementById('lifeline-result').classList.add('hidden');
        }

        function selectAnswer(index) {
            if (!gameActive) return;

            const answers = document.querySelectorAll('.answer');
            answers.forEach(answer => answer.classList.remove('selected'));
            answers[index].classList.add('selected');

            selectedAnswer = index;
            document.getElementById('final-answer').disabled = false;
        }

        function finalAnswer() {
            if (selectedAnswer === null || !gameActive) return;

            gameActive = false;
            const q = questions[currentQuestion];
            const answers = document.querySelectorAll('.answer');

            // Mostrar respuesta correcta e incorrecta
            answers.forEach((answer, index) => {
                if (index === q.correct) {
                    answer.classList.add('correct');
                } else if (index === selectedAnswer && index !== q.correct) {
                    answer.classList.add('wrong');
                }
            });

            setTimeout(() => {
                if (selectedAnswer === q.correct) {
                    currentQuestion++;
                    if (currentQuestion >= questions.length) {
                        endGame(true, "¡FELICITACIONES! ¡GANASTE EL MILLÓN!");
                    } else {
                        gameActive = true;
                        loadQuestion();
                        updatePrizeLadder();
                    }
                } else {
                    // Calcular premio según nivel seguro alcanzado
                    let finalPrize = "$0";
                    for (let i = safeLevels.length - 1; i >= 0; i--) {
                        if (currentQuestion > safeLevels[i]) {
                            finalPrize = prizes[safeLevels[i]];
                            break;
                        }
                    }
                    endGame(false, "Respuesta incorrecta", finalPrize);
                }
            }, 2000);
        }

        function walkAway() {
            if (!gameActive) return;

            const currentPrize = currentQuestion > 0 ? prizes[currentQuestion - 1] : "$0";
            endGame(false, "Te retiraste del juego", currentPrize);
        }

        function fiftyFifty() {
            if (!lifelines.fiftyFifty || !gameActive) return;

            lifelines.fiftyFifty = false;
            document.getElementById('fifty-fifty').classList.add('used');

            const q = questions[currentQuestion];
            const answers = document.querySelectorAll('.answer');
            const wrongAnswers = [];

            answers.forEach((answer, index) => {
                if (index !== q.correct) {
                    wrongAnswers.push(index);
                }
            });

            // Eliminar 2 respuestas incorrectas aleatoriamente
            const toEliminate = wrongAnswers.sort(() => 0.5 - Math.random()).slice(0, 2);
            toEliminate.forEach(index => {
                answers[index].classList.add('eliminated');
                answers[index].onclick = null;
            });

            showLifelineResult("50:50 - Se eliminaron 2 respuestas incorrectas");
        }

        function phoneAFriend() {
            if (!lifelines.phoneAFriend || !gameActive) return;

            lifelines.phoneAFriend = false;
            document.getElementById('phone-friend').classList.add('used');

            const q = questions[currentQuestion];
            const confidence = Math.random() * 40 + 40; // 40-80% de confianza
            const correctLetter = String.fromCharCode(65 + q.correct);

            showLifelineResult(`Llamada a un amigo: "Creo que es la ${correctLetter}, estoy ${Math.round(confidence)}% seguro"`);
        }

        function askAudience() {
            if (!lifelines.askAudience || !gameActive) return;

            lifelines.askAudience = false;
            document.getElementById('ask-audience').classList.add('used');

            const q = questions[currentQuestion];
            const results = [0, 0, 0, 0];

            // Dar mayor porcentaje a la respuesta correcta
            results[q.correct] = Math.random() * 30 + 40; // 40-70%

            // Distribuir el resto
            let remaining = 100 - results[q.correct];
            for (let i = 0; i < 4; i++) {
                if (i !== q.correct) {
                    if (remaining > 0) {
                        results[i] = Math.random() * remaining * 0.6;
                        remaining -= results[i];
                    }
                }
            }

            // Normalizar a 100%
            const total = results.reduce((a, b) => a + b, 0);
            results.forEach((result, index) => {
                results[index] = Math.round((result / total) * 100);
            });

            let resultText = "Voto del público:\n";
            results.forEach((percentage, index) => {
                resultText += `${String.fromCharCode(65 + index)}: ${percentage}% `;
            });

            showLifelineResult(resultText);
        }

        function showLifelineResult(text) {
            const resultDiv = document.getElementById('lifeline-result');
            resultDiv.textContent = text;
            resultDiv.classList.remove('hidden');

            setTimeout(() => {
                resultDiv.classList.add('hidden');
            }, 5000);
        }

        function endGame(won, message, finalPrize = null) {
            document.getElementById('game-area').classList.add('hidden');
            document.getElementById('game-over-screen').classList.remove('hidden');

            document.getElementById('game-over-title').textContent = message;

            if (finalPrize) {
                document.getElementById('final-score').textContent = `Premio final: ${finalPrize}`;
            } else if (won) {
                document.getElementById('final-score').textContent = `¡Premio final: $1,000,000!`;
            } else {
                document.getElementById('final-score').textContent = `Premio final: $0`;
            }

            if (won) {
                document.getElementById('game-over-message').textContent = "¡Eres un experto en Seguridad y Salud Laboral!";
            } else {
                document.getElementById('game-over-message').textContent = "¡Sigue estudiando para mejorar tus conocimientos en seguridad laboral!";
            }
        }

        function restartGame() {
            currentQuestion = 0;
            selectedAnswer = null;
            gameActive = true;
            lifelines = {
                fiftyFifty: true,
                phoneAFriend: true,
                askAudience: true
            };

            // Restablecer comodines
            document.querySelectorAll('.lifeline').forEach(lifeline => {
                lifeline.classList.remove('used');
            });

            document.getElementById('game-over-screen').classList.add('hidden');
            document.getElementById('game-area').classList.remove('hidden');

            initGame();
        }

        // Inicializar el juego
        initGame();
    