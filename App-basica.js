document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Manejo de Pestañas Principales ---
    const tabButtons = document.querySelectorAll('.tab-buttons-container .tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabToActivate = button.dataset.tab;

            // Desactivar todas las pestañas y sus contenidos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Activar la pestaña clicada y su contenido
            button.classList.add('active');
            document.getElementById(`${tabToActivate}-tab-content-basic`).classList.add('active'); // Usar ID único del básico
        });
    });

    // --- 2. Manejo de Sub-Pestañas (Generador Binaural vs. Frecuencia Pura) ---
    const subTabButtons = document.querySelectorAll('#create-audios-tab-content-basic .sub-tab-button');
    const subTabContents = document.querySelectorAll('#create-audios-tab-content-basic .sub-tab-content');

    subTabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const subTabToActivate = button.dataset.subTab;

            // Desactivar todas las sub-pestañas y sus contenidos
            subTabButtons.forEach(btn => btn.classList.remove('active'));
            subTabContents.forEach(content => content.classList.remove('active'));

            // Activar la sub-pestaña clicada y su contenido
            button.classList.add('active');
            document.getElementById(`${subTabToActivate}-content-basic`).classList.add('active'); // Usar ID único del básico
        });
    });

    // --- 3. Lógica para Generadores de Frecuencia (Solo UI, sin síntesis de audio real aquí) ---

    // Generador Binaural
    const binauralFreqInput = document.getElementById('binaural-base-frequency-basic');
    const binauralFreqSlider = document.getElementById('binaural-frequency-slider-basic');
    const binauralCurrentFreqValue = document.getElementById('binaural-current-frequency-value-basic');
    const binauralWaveformButtons = document.querySelectorAll('#binaural-generator-content-basic .waveform-button:not(.disabled-feature)');

    function updateBinauralFrequency(value) {
        binauralFreqInput.value = value;
        binauralFreqSlider.value = value;
        binauralCurrentFreqValue.textContent = value;
        // Aquí iría la lógica para actualizar la frecuencia del oscilador de audio
        // Por ejemplo: if (oscillator) oscillator.frequency.setValueAtTime(value, audioContext.currentTime);
    }

    binauralFreqInput.addEventListener('input', (e) => updateBinauralFrequency(e.target.value));
    binauralFreqSlider.addEventListener('input', (e) => updateBinauralFrequency(e.target.value));

    binauralWaveformButtons.forEach(button => {
        button.addEventListener('click', () => {
            binauralWaveformButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const waveformType = button.dataset.type;
            // Aquí iría la lógica para cambiar la forma de onda del oscilador
            // Por ejemplo: if (oscillator) oscillator.type = waveformType;
        });
    });

    // Generador de Frecuencia Pura
    const purePresetSelect = document.getElementById('pure-preset-frequency-select-basic');
    const pureFreqInput = document.getElementById('pure-base-frequency-basic');
    const pureFreqSlider = document.getElementById('pure-frequency-slider-basic');
    const pureCurrentFreqValue = document.getElementById('pure-current-frequency-value-basic');
    const pureWaveformButtons = document.querySelectorAll('#pure-frequency-generator-content-basic .waveform-button:not(.disabled-feature)');

    function updatePureFrequency(value) {
        pureFreqInput.value = value;
        pureFreqSlider.value = value;
        pureCurrentFreqValue.textContent = value;
        // Lógica para actualizar la frecuencia del oscilador puro
    }

    purePresetSelect.addEventListener('change', (e) => {
        if (e.target.value === 'custom') {
            pureFreqInput.disabled = false;
            pureFreqSlider.disabled = false;
            // Puedes resetear a un valor por defecto o mantener el último si es "custom"
            updatePureFrequency(pureFreqInput.value);
        } else {
            const presetValue = parseInt(e.target.value);
            updatePureFrequency(presetValue);
            pureFreqInput.disabled = true; // Deshabilita la edición manual al elegir preset
            pureFreqSlider.disabled = true;
        }
    });

    pureFreqInput.addEventListener('input', (e) => {
        if (purePresetSelect.value === 'custom') { // Solo si "Personalizada" está seleccionada
            updatePureFrequency(e.target.value);
        }
    });
    pureFreqSlider.addEventListener('input', (e) => {
        if (purePresetSelect.value === 'custom') { // Solo si "Personalizada" está seleccionada
            updatePureFrequency(e.target.value);
        }
    });

    pureWaveformButtons.forEach(button => {
        button.addEventListener('click', () => {
            pureWaveformButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const waveformType = button.dataset.type;
            // Lógica para cambiar la forma de onda del oscilador puro
        });
    });


    // --- 4. Mezclador de Sonidos Relajantes (solo UI) ---
    const soundSliders = document.querySelectorAll('#integrated-relaxing-sounds-mixer-basic .sound-control input[type="range"]:not([disabled])');
    const ambientSliders = document.querySelectorAll('#ambient-mixer-controls-basic .sound-control input[type="range"]:not([disabled])');

    function setupSoundSliders(sliders) {
        sliders.forEach(slider => {
            slider.addEventListener('input', (e) => {
                const soundName = e.target.id.replace(/-volume-basic$/, ''); // Obtiene "rain", "sea", etc.
                const volume = e.target.value / 100; // Normaliza a 0-1
                console.log(`Sound: ${soundName}, Volume: ${volume}`);
                // Aquí iría la lógica para controlar el volumen del sonido ambiental
                // Por ejemplo: if (soundSources[soundName]) soundSources[soundName].gain.setValueAtTime(volume, audioContext.currentTime);
            });
        });
    }

    setupSoundSliders(soundSliders); // Para el mezclador integrado en Crear Audios
    setupSoundSliders(ambientSliders); // Para el Mezclador de Ambientes

    // --- 5. Controles de Audio Global (Reproducir/Pausar/Detener) ---
    const playerPlayPauseButton = document.getElementById('player-play-pause-button-basic');
    const playerStopButton = document.getElementById('player-stop-button-basic');
    const nowPlayingAudioName = document.getElementById('now-playing-audio-name-basic');
    const audioProgressBar = document.getElementById('audio-progress-slider-basic');
    const currentTimeDisplay = document.getElementById('current-time-basic');
    const totalDurationDisplay = document.getElementById('total-duration-basic');

    let isPlaying = false;
    let currentAudioSource = null; // Esto representaría un objeto AudioContext/OscillatorNode/MediaElementSource real
    let audioDuration = 0; // Duración del audio en segundos
    let audioCurrentTime = 0; // Tiempo actual de reproducción

    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    function resetPlayer() {
        isPlaying = false;
        playerPlayPauseButton.innerHTML = '<i class="fas fa-play"></i>';
        nowPlayingAudioName.textContent = 'Tu Audio Peacefreq';
        audioProgressBar.value = 0;
        currentTimeDisplay.textContent = '00:00';
        totalDurationDisplay.textContent = '00:00';
        // Detener y resetear el audio real
        if (currentAudioSource) {
            // currentAudioSource.stop(); // O currentAudioSource.pause() y currentAudioSource.currentTime = 0;
            currentAudioSource = null;
        }
        audioProgressBar.disabled = true; // Deshabilitar la barra de progreso
    }

    // Inicializar el reproductor al cargar la página
    resetPlayer();

    playerPlayPauseButton.addEventListener('click', () => {
        if (isPlaying) {
            // Pausar
            playerPlayPauseButton.innerHTML = '<i class="fas fa-play"></i>';
            // Lógica para pausar el audio real
            // if (currentAudioSource) currentAudioSource.pause();
            console.log('Audio Pausado');
        } else {
            // Reproducir
            playerPlayPauseButton.innerHTML = '<i class="fas fa-pause"></i>';
            // Lógica para reproducir/reanudar el audio real
            // if (currentAudioSource) currentAudioSource.play();
            console.log('Audio Reproduciendo');

            // Simulación de reproducción para UI
            if (!currentAudioSource) {
                // Aquí se "generaría" o se cargaría el audio de previsualización
                // Para el Plan Básico, esto sería una simulación o una API de audio muy básica
                const audioNameInput = document.getElementById('audio-name-input-basic');
                const durationSelect = document.getElementById('timer-duration-basic');
                const selectedDuration = parseInt(durationSelect.value); // Obtener duración en segundos

                nowPlayingAudioName.textContent = audioNameInput.value || 'Audio Generado';
                audioDuration = selectedDuration;
                totalDurationDisplay.textContent = formatTime(audioDuration);
                audioProgressBar.max = audioDuration;
                audioProgressBar.disabled = false; // Habilitar la barra de progreso

                audioCurrentTime = 0;
                // Simular progreso del audio
                // En un caso real, el evento 'timeupdate' del objeto Audio o Web Audio API
                // actualizaría currentTimeDisplay y audioProgressBar.
                // Aquí, lo simulamos con un setInterval:
                currentAudioSource = setInterval(() => {
                    audioCurrentTime++;
                    currentTimeDisplay.textContent = formatTime(audioCurrentTime);
                    audioProgressBar.value = audioCurrentTime;

                    if (audioCurrentTime >= audioDuration) {
                        clearInterval(currentAudioSource);
                        resetPlayer(); // Detener al final
                        console.log('Simulación de audio terminada.');
                    }
                }, 1000); // Actualizar cada segundo
                console.log(`Simulando audio: "${nowPlayingAudioName.textContent}" por ${audioDuration} segundos.`);
            } else {
                // Si ya hay un audio "cargado" y se pausó, reanudar la simulación
                // Esto sería un simple toggle para la simulación
                // En un escenario real, la Web Audio API manejaría el reanudar automáticamente
            }
        }
        isPlaying = !isPlaying;
    });

    playerStopButton.addEventListener('click', () => {
        console.log('Audio Detenido');
        // Detener la simulación o el audio real
        if (currentAudioSource && typeof currentAudioSource === 'object' && 'stop' in currentAudioSource) {
             // Si es un objeto de Web Audio API real
            // currentAudioSource.stop();
        } else if (typeof currentAudioSource === 'number') {
            // Si es la simulación de setInterval
            clearInterval(currentAudioSource);
        }
        resetPlayer();
    });

    // --- 6. Botones Generar Audio/Ambiente (solo previsualización) ---
    const generateBasicAudioButton = document.getElementById('generate-basic-audio-button');
    const generateAmbientAudioButton = document.getElementById('generate-ambient-audio-button-basic'); // Nuevo ID

    generateBasicAudioButton.addEventListener('click', () => {
        const audioName = document.getElementById('audio-name-input-basic').value || 'Audio Personalizado Básico';
        const duration = document.getElementById('timer-duration-basic').value;
        const repeat = document.getElementById('repeat-audio-basic').value;

        console.log(`Generando Audio Básico: "${audioName}" - Duración: ${duration}s, Repetir: ${repeat}`);
        // Aquí iría la lógica para generar el audio real (Web Audio API)
        // y luego pasarlo al reproductor global.
        // Por ahora, solo lo "reproduce" en el reproductor simulado.
        resetPlayer(); // Reinicia el reproductor antes de "generar" uno nuevo
        nowPlayingAudioName.textContent = audioName;
        audioDuration = parseInt(duration);
        totalDurationDisplay.textContent = formatTime(audioDuration);
        audioProgressBar.max = audioDuration;
        audioProgressBar.disabled = false;
        playerPlayPauseButton.click(); // Iniciar la reproducción simulada
        alert(`¡Audio "${audioName}" listo para previsualizar! (No se guarda en el Plan Básico)`);
    });

    generateAmbientAudioButton.addEventListener('click', () => {
        const ambientName = document.getElementById('ambient-audio-name-input-basic').value || 'Ambiente Relajante Básico';
        const duration = document.getElementById('ambient-timer-duration-basic').value;
        const repeat = document.getElementById('ambient-repeat-audio-basic').value;

        console.log(`Generando Ambiente Básico: "${ambientName}" - Duración: ${duration}s, Repetir: ${repeat}`);
        // Lógica similar a la anterior para generar y pasar al reproductor
        resetPlayer();
        nowPlayingAudioName.textContent = ambientName;
        audioDuration = parseInt(duration);
        totalDurationDisplay.textContent = formatTime(audioDuration);
        audioProgressBar.max = audioDuration;
        audioProgressBar.disabled = false;
        playerPlayPauseButton.click();
        alert(`¡Ambiente "${ambientName}" listo para previsualizar! (No se guarda en el Plan Básico)`);
    });


    // --- 7. Lógica para botones de previsualización de Audios de Sanación ---
    const previewButtons = document.querySelectorAll('.healing-audio-item .play-preview-button');
    previewButtons.forEach(button => {
        button.addEventListener('click', () => {
            const audioSrc = button.dataset.audioSrc;
            const audioName = button.closest('.healing-audio-item').querySelector('h4').textContent.replace('(Fragmento)', '').trim();

            console.log(`Reproduciendo previsualización: ${audioName} desde ${audioSrc}`);

            // Detener cualquier audio actual
            if (currentAudioSource && typeof currentAudioSource === 'number') { // Si es la simulación de setInterval
                clearInterval(currentAudioSource);
            }
            if (window.currentPlayingAudio) { // Si ya hay un Audio object real reproduciéndose
                window.currentPlayingAudio.pause();
                window.currentPlayingAudio.currentTime = 0;
                window.currentPlayingAudio = null;
            }

            // Crear y reproducir un objeto Audio HTML5 para la previsualización
            const audio = new Audio(audioSrc);
            window.currentPlayingAudio = audio; // Guardar referencia globalmente si solo se permite 1
            audio.play().catch(e => console.error("Error al reproducir el audio de previsualización:", e));

            // Actualizar el reproductor global
            nowPlayingAudioName.textContent = `${audioName} (Previa)`;
            audioProgressBar.disabled = false;
            playerPlayPauseButton.innerHTML = '<i class="fas fa-pause"></i>';
            isPlaying = true;

            // Al cargar la metadata del audio, actualiza la duración
            audio.addEventListener('loadedmetadata', () => {
                audioDuration = audio.duration;
                totalDurationDisplay.textContent = formatTime(audioDuration);
                audioProgressBar.max = audioDuration;
            });

            // Actualizar progreso
            audio.addEventListener('timeupdate', () => {
                audioCurrentTime = audio.currentTime;
                currentTimeDisplay.textContent = formatTime(audioCurrentTime);
                audioProgressBar.value = (audioCurrentTime / audioDuration) * audioProgressBar.max; // Actualizar porcentaje
            });

            // Cuando el audio termina
            audio.addEventListener('ended', () => {
                resetPlayer();
                window.currentPlayingAudio = null;
                console.log('Previsualización de audio terminada.');
            });

            // Asociar el currentAudioSource para el control del reproductor global (simulado para setInterval o real)
            currentAudioSource = audio; // Aquí 'audio' es un objeto HTMLAudioElement

            // Para el botón de detener global, si es un HTMLAudioElement
            playerStopButton.addEventListener('click', () => {
                if (window.currentPlayingAudio) {
                    window.currentPlayingAudio.pause();
                    window.currentPlayingAudio.currentTime = 0;
                    window.currentPlayingAudio = null;
                }
                resetPlayer();
            }, { once: true }); // Asegura que solo se añada una vez por cada nueva reproducción
        });
    });

    // --- 8. Manejo de enlaces de actualización ---
    const upgradeLinks = document.querySelectorAll('.upgrade-link, .peacefreq-primary-call-to-action.full-width-cta');
    upgradeLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Evita la navegación por defecto
            alert('¡Fantástico! Te redirigiremos a la página de actualización para que puedas desbloquear todas las funciones premium.');
            // Aquí puedes añadir la lógica para redirigir a la página de precios/actualización
            window.location.href = 'premium-plan.html'; // O a tu página de suscripción real
        });
    });
});