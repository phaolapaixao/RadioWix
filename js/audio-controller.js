/**
 * Controlador Global de Áudio - RadioWix
 * Garante que apenas um áudio seja reproduzido por vez em todo o site
 */

class AudioController {
    constructor() {
        this.currentAudio = null;
        this.init();
    }

    init() {
        // Aguardar carregamento completo da página
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupAudioControls());
        } else {
            this.setupAudioControls();
        }
    }

    setupAudioControls() {
        // Encontrar todos os elementos de áudio na página
        const allAudios = document.querySelectorAll('audio');
        
        allAudios.forEach(audio => {
            // Adicionar listeners para eventos de áudio
            audio.addEventListener('play', (e) => this.handleAudioPlay(e.target));
            audio.addEventListener('pause', (e) => this.handleAudioPause(e.target));
            audio.addEventListener('ended', (e) => this.handleAudioEnded(e.target));
            
            // Sincronizar estado inicial do botão
            this.updatePlayButton(audio, audio.paused ? 'play' : 'pause');
        });

        // Configurar botões de play customizados (se existirem)
        this.setupCustomPlayButtons();
    }

    handleAudioPlay(audio) {
        // Pausar o áudio anterior se houver um diferente tocando
        if (this.currentAudio && this.currentAudio !== audio && !this.currentAudio.paused) {
            this.currentAudio.pause();
            this.updatePlayButton(this.currentAudio, 'play');
        }
        
        // Definir o áudio atual
        this.currentAudio = audio;
        this.updatePlayButton(audio, 'pause');
        
        console.log('Áudio iniciado:', audio.getAttribute('aria-label') || 'Sem título');
    }

    handleAudioPause(audio) {
        this.updatePlayButton(audio, 'play');
        
        // Se o áudio pausado é o atual, limpar referência
        if (this.currentAudio === audio) {
            this.currentAudio = null;
        }
    }

    handleAudioEnded(audio) {
        this.updatePlayButton(audio, 'play');
        
        // Se o áudio que terminou é o atual, limpar referência
        if (this.currentAudio === audio) {
            this.currentAudio = null;
        }
    }

    updatePlayButton(audio, state) {
        // Encontrar botão de play associado ao áudio
        const musicCard = audio.closest('.music-card');
        
        // Procurar por diferentes tipos de botões de play
        let playButton = musicCard?.querySelector('.play-btn'); // Botão customizado
        
        // Se não encontrou, procurar por botão no overlay
        if (!playButton) {
            const playOverlay = musicCard?.querySelector('.play-overlay');
            playButton = playOverlay?.querySelector('button');
        }
        
        if (playButton) {
            const newIcon = state === 'play' ? 
                '<i class="bi bi-play-fill"></i>' : 
                '<i class="bi bi-pause-fill"></i>';
            
            playButton.innerHTML = newIcon;
            console.log(`Botão atualizado para ${state}:`, audio.getAttribute('aria-label') || 'Sem título');
        } else {
            console.warn('Botão de play não encontrado para:', audio.getAttribute('aria-label') || 'Sem título');
        }
    }

    setupCustomPlayButtons() {
        // Configurar botões de play customizados (.play-btn)
        const playButtons = document.querySelectorAll('.play-btn');
        
        playButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                
                const musicCard = button.closest('.music-card');
                const audio = musicCard?.querySelector('audio');
                
                if (audio) {
                    if (audio.paused) {
                        audio.play();
                    } else {
                        audio.pause();
                    }
                }
            });
        });

        // Configurar botões de overlay
        const overlayButtons = document.querySelectorAll('.play-overlay button');
        
        overlayButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                
                const musicCard = button.closest('.music-card');
                const audio = musicCard?.querySelector('audio');
                
                if (audio) {
                    if (audio.paused) {
                        audio.play();
                    } else {
                        audio.pause();
                    }
                }
            });
        });
    }

    // Método público para pausar todos os áudios
    pauseAll() {
        const allAudios = document.querySelectorAll('audio');
        allAudios.forEach(audio => {
            if (!audio.paused) {
                audio.pause();
            }
        });
        this.currentAudio = null;
    }

    // Método público para obter o áudio atual
    getCurrentAudio() {
        return this.currentAudio;
    }
}

// Inicializar o controlador global de áudio
window.audioController = new AudioController();

// Disponibilizar função global para compatibilidade com código existente
window.pauseAllOtherAudios = function(currentAudio) {
    const allAudios = document.querySelectorAll('audio');
    allAudios.forEach(audio => {
        if (audio !== currentAudio && !audio.paused) {
            audio.pause();
        }
    });
};