// Presentación - Gestión del Tiempo vs Efectividad
// JavaScript para navegación entre diapositivas

class PresentationController {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 7;
        this.slides = document.querySelectorAll('.slide');
        this.currentSlideCounter = document.getElementById('current-slide');
        this.totalSlidesCounter = document.getElementById('total-slides');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        
        this.init();
    }
    
    init() {
        // Establecer el número total de diapositivas
        this.totalSlidesCounter.textContent = this.totalSlides;
        
        // Configurar event listeners para los botones
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Event listeners para navegación con teclado
        document.addEventListener('keydown', (e) => this.handleKeyboardNavigation(e));
        
        // Inicializar la primera diapositiva
        this.updateSlide();
    }
    
    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.currentSlide++;
            this.updateSlide();
        }
    }
    
    previousSlide() {
        if (this.currentSlide > 1) {
            this.currentSlide--;
            this.updateSlide();
        }
    }
    
    goToSlide(slideNumber) {
        if (slideNumber >= 1 && slideNumber <= this.totalSlides) {
            this.currentSlide = slideNumber;
            this.updateSlide();
        }
    }
    
    updateSlide() {
        // Actualizar contador de diapositivas
        this.currentSlideCounter.textContent = this.currentSlide;
        
        // Actualizar clases de las diapositivas
        this.slides.forEach((slide, index) => {
            const slideNumber = index + 1;
            
            slide.classList.remove('active', 'prev');
            
            if (slideNumber === this.currentSlide) {
                slide.classList.add('active');
            } else if (slideNumber < this.currentSlide) {
                slide.classList.add('prev');
            }
        });
        
        // Actualizar estado de los botones
        this.updateButtonStates();
        
        // Añadir animación a los elementos de la diapositiva actual
        this.animateSlideContent();
    }
    
    updateButtonStates() {
        // Botón anterior
        if (this.currentSlide <= 1) {
            this.prevBtn.disabled = true;
            this.prevBtn.setAttribute('aria-disabled', 'true');
        } else {
            this.prevBtn.disabled = false;
            this.prevBtn.setAttribute('aria-disabled', 'false');
        }
        
        // Botón siguiente
        if (this.currentSlide >= this.totalSlides) {
            this.nextBtn.disabled = true;
            this.nextBtn.setAttribute('aria-disabled', 'true');
            this.nextBtn.innerHTML = `
                Fin
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20,6 9,17 4,12"></polyline>
                </svg>
            `;
        } else {
            this.nextBtn.disabled = false;
            this.nextBtn.setAttribute('aria-disabled', 'false');
            this.nextBtn.innerHTML = `
                Siguiente
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9,18 15,12 9,6"></polyline>
                </svg>
            `;
        }
    }
    
    animateSlideContent() {
        const activeSlide = document.querySelector('.slide.active');
        if (!activeSlide) return;
        
        const content = activeSlide.querySelector('.slide-content');
        if (!content) return;
        
        // Reiniciar animación
        content.style.animation = 'none';
        content.offsetHeight; // Trigger reflow
        content.style.animation = null;
        
        // Animar elementos específicos según la diapositiva
        this.addSlideSpecificAnimations(activeSlide);
    }
    
    addSlideSpecificAnimations(slide) {
        const slideNumber = parseInt(slide.getAttribute('data-slide'));
        
        switch (slideNumber) {
            case 1:
                this.animatePresenterSlide(slide);
                break;
            case 2:
                this.animateTimeManagementSlide(slide);
                break;
            case 3:
                this.animateComparisonSlide(slide);
                break;
            case 4:
                this.animateFormulaSlide(slide);
                break;
            case 5:
                this.animateEmployeesSlide(slide);
                break;
            case 6:
                this.animateKeySlide(slide);
                break;
            case 7:
                this.animateFinalSlide(slide);
                break;
        }
    }
    
    animatePresenterSlide(slide) {
        const icon = slide.querySelector('.presenter-icon');
        if (icon) {
            setTimeout(() => {
                icon.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    icon.style.transform = 'scale(1)';
                }, 200);
            }, 300);
        }
    }
    
    animateTimeManagementSlide(slide) {
        const icons = slide.querySelectorAll('.visual-elements > div');
        icons.forEach((icon, index) => {
            setTimeout(() => {
                icon.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    icon.style.transform = 'translateY(0)';
                }, 300);
            }, index * 150);
        });
    }
    
    animateComparisonSlide(slide) {
        const tasks = slide.querySelectorAll('.task');
        tasks.forEach((task, index) => {
            setTimeout(() => {
                task.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    task.style.transform = 'scale(1)';
                }, 200);
            }, index * 100);
        });
        
        const resultIcon = slide.querySelector('.result-icon');
        if (resultIcon) {
            setTimeout(() => {
                resultIcon.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    resultIcon.style.transform = 'scale(1)';
                }, 300);
            }, 800);
        }
    }
    
    animateFormulaSlide(slide) {
        const formula = slide.querySelector('.formula');
        if (formula) {
            setTimeout(() => {
                formula.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    formula.style.transform = 'scale(1)';
                }, 400);
            }, 500);
        }
    }
    
    animateEmployeesSlide(slide) {
        const employees = slide.querySelectorAll('.employee');
        employees.forEach((employee, index) => {
            setTimeout(() => {
                employee.style.transform = 'translateY(-5px)';
                employee.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
                setTimeout(() => {
                    employee.style.transform = 'translateY(0)';
                    employee.style.boxShadow = '';
                }, 400);
            }, index * 200);
        });
    }
    
    animateKeySlide(slide) {
        const keyIcon = slide.querySelector('.key-icon');
        if (keyIcon) {
            setTimeout(() => {
                keyIcon.style.transform = 'rotate(10deg)';
                setTimeout(() => {
                    keyIcon.style.transform = 'rotate(-5deg)';
                    setTimeout(() => {
                        keyIcon.style.transform = 'rotate(0deg)';
                    }, 150);
                }, 150);
            }, 400);
        }
    }
    
    animateFinalSlide(slide) {
        const keyPoints = slide.querySelectorAll('.key-points li');
        keyPoints.forEach((point, index) => {
            setTimeout(() => {
                point.style.transform = 'translateX(-10px)';
                point.style.backgroundColor = 'rgba(var(--color-success-rgb), 0.05)';
                point.style.borderRadius = '8px';
                point.style.padding = '12px';
                setTimeout(() => {
                    point.style.transform = 'translateX(0)';
                }, 300);
            }, index * 200);
        });
        
        const finalMessage = slide.querySelector('.final-message');
        if (finalMessage) {
            setTimeout(() => {
                finalMessage.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    finalMessage.style.transform = 'scale(1)';
                }, 400);
            }, keyPoints.length * 200 + 500);
        }
    }
    
    handleKeyboardNavigation(event) {
        switch (event.key) {
            case 'ArrowRight':
            case ' ': // Spacebar
                event.preventDefault();
                this.nextSlide();
                break;
            case 'ArrowLeft':
                event.preventDefault();
                this.previousSlide();
                break;
            case 'Home':
                event.preventDefault();
                this.goToSlide(1);
                break;
            case 'End':
                event.preventDefault();
                this.goToSlide(this.totalSlides);
                break;
            case 'Escape':
                event.preventDefault();
                this.goToSlide(1);
                break;
        }
    }
    
    // Método para accesibilidad - anunciar cambio de diapositiva
    announceSlideChange() {
        const slideTitle = document.querySelector('.slide.active h1, .slide.active h2');
        if (slideTitle) {
            const announcement = `Diapositiva ${this.currentSlide} de ${this.totalSlides}: ${slideTitle.textContent}`;
            this.announceToScreenReader(announcement);
        }
    }
    
    announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
}

// Inicializar la presentación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Crear instancia del controlador de presentación
    const presentation = new PresentationController();
    
    // Añadir transiciones suaves a elementos específicos
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        .presenter-icon, .key-icon, .visual-elements > div, .employee, .formula, .result-icon {
            transition: transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease;
        }
        
        .task {
            transition: transform 0.2s ease;
        }
        
        .key-points li {
            transition: all 0.3s ease;
        }
        
        .final-message {
            transition: transform 0.4s ease;
        }
    `;
    document.head.appendChild(styleSheet);
    
    // Añadir indicadores de progreso visual
    const progressIndicator = document.createElement('div');
    progressIndicator.className = 'progress-indicator';
    progressIndicator.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background-color: var(--color-primary);
        transition: width 0.3s ease;
        z-index: 1000;
        width: ${(presentation.currentSlide / presentation.totalSlides) * 100}%;
    `;
    document.body.appendChild(progressIndicator);
    
    // Actualizar indicador de progreso cuando cambie la diapositiva
    const originalUpdateSlide = presentation.updateSlide.bind(presentation);
    presentation.updateSlide = function() {
        originalUpdateSlide();
        progressIndicator.style.width = `${(this.currentSlide / this.totalSlides) * 100}%`;
        this.announceSlideChange();
    };
    
    // Mensaje de bienvenida para usuarios de lectores de pantalla
    presentation.announceToScreenReader('Presentación sobre Gestión del Tiempo vs Efectividad iniciada. Use las flechas del teclado o los botones para navegar.');
    
    console.log('Presentación inicializada correctamente');
});