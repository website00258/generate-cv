// 🎯 Système de feedback tactile et animations mobiles

export class MobileFeedback {
  constructor() {
    this.init();
  }

  init() {
    this.setupTouchFeedback();
    this.setupMobileAnimations();
    this.setupHapticFeedback();
    this.setupGestureRecognition();
  }

  // Feedback tactile pour tous les éléments interactifs
  setupTouchFeedback() {
    // Sélecteurs des éléments interactifs
    const interactiveElements = 'button, .btn, .template-card, input, select, textarea, .mobile-template-card';
    
    document.addEventListener('touchstart', (e) => {
      const element = e.target.closest(interactiveElements);
      if (element) {
        this.addTouchEffect(element);
      }
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
      const element = e.target.closest(interactiveElements);
      if (element) {
        this.removeTouchEffect(element);
      }
    }, { passive: true });

    document.addEventListener('touchcancel', (e) => {
      const element = e.target.closest(interactiveElements);
      if (element) {
        this.removeTouchEffect(element);
      }
    }, { passive: true });
  }

  // Ajouter effet tactile
  addTouchEffect(element) {
    element.style.transform = 'scale(0.95)';
    element.style.filter = 'brightness(0.9)';
    element.style.transition = 'all 0.1s ease';
    
    // Effet de ripple
    this.createTouchRipple(element, event);
  }

  // Supprimer effet tactile
  removeTouchEffect(element) {
    setTimeout(() => {
      element.style.transform = '';
      element.style.filter = '';
      element.style.transition = 'all 0.2s ease';
    }, 50);
  }

  // Créer effet de ripple au toucher
  createTouchRipple(element, event) {
    const ripple = document.createElement('div');
    const rect = element.getBoundingClientRect();
    
    // Position du toucher ou centre de l'élément
    let x, y;
    if (event && event.touches && event.touches[0]) {
      x = event.touches[0].clientX - rect.left;
      y = event.touches[0].clientY - rect.top;
    } else {
      x = rect.width / 2;
      y = rect.height / 2;
    }
    
    const size = Math.max(rect.width, rect.height) * 2;
    
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x - size/2}px;
      top: ${y - size/2}px;
      background: radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, transparent 70%);
      border-radius: 50%;
      transform: scale(0);
      animation: mobileRipple 0.6s ease-out;
      pointer-events: none;
      z-index: 10;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  }

  // Animations spécifiques mobile
  setupMobileAnimations() {
    // CSS pour les animations mobiles
    if (!document.getElementById('mobile-animations')) {
      const style = document.createElement('style');
      style.id = 'mobile-animations';
      style.textContent = `
        @keyframes mobileRipple {
          from {
            transform: scale(0);
            opacity: 1;
          }
          to {
            transform: scale(1);
            opacity: 0;
          }
        }
        
        @keyframes mobileSlideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes mobilePulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        
        .mobile-animate-in {
          animation: mobileSlideIn 0.4s ease-out;
        }
        
        .mobile-pulse {
          animation: mobilePulse 0.5s ease-in-out;
        }
        
        /* Transitions plus rapides sur mobile */
        @media (max-width: 768px) {
          * {
            transition-duration: 0.2s !important;
          }
          
          .template-card {
            transition-duration: 0.3s !important;
          }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // Feedback haptique (vibration)
  setupHapticFeedback() {
    this.hapticSupported = 'vibrate' in navigator;
    
    if (this.hapticSupported) {
      // Vibration pour les boutons principaux
      document.addEventListener('click', (e) => {
        if (e.target.matches('.btn.primary, .mobile-preview-btn')) {
          navigator.vibrate(50);
        } else if (e.target.matches('.btn, button')) {
          navigator.vibrate(30);
        }
      });

      // Vibration pour la sélection de templates
      document.addEventListener('click', (e) => {
        if (e.target.closest('.template-card, .mobile-template-card')) {
          navigator.vibrate([30, 10, 30]);
        }
      });

      // Vibration pour les notifications
      this.onNotification = (type) => {
        const patterns = {
          success: [50, 50, 50],
          error: [100, 50, 100],
          warning: [80],
          info: [40]
        };
        
        if (patterns[type]) {
          navigator.vibrate(patterns[type]);
        }
      };
    }
  }

  // Reconnaissance de gestes
  setupGestureRecognition() {
    let startX = 0;
    let startY = 0;
    let startTime = 0;

    document.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        startTime = Date.now();
      }
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
      if (e.changedTouches.length === 1) {
        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        const endTime = Date.now();
        
        const deltaX = endX - startX;
        const deltaY = endY - startY;
        const deltaTime = endTime - startTime;
        
        // Détection de swipe
        const minSwipeDistance = 50;
        const maxSwipeTime = 300;
        
        if (deltaTime < maxSwipeTime) {
          if (Math.abs(deltaX) > minSwipeDistance && Math.abs(deltaY) < minSwipeDistance) {
            // Swipe horizontal
            if (deltaX > 0) {
              this.handleSwipeRight(e.target);
            } else {
              this.handleSwipeLeft(e.target);
            }
          } else if (Math.abs(deltaY) > minSwipeDistance && Math.abs(deltaX) < minSwipeDistance) {
            // Swipe vertical
            if (deltaY > 0) {
              this.handleSwipeDown(e.target);
            } else {
              this.handleSwipeUp(e.target);
            }
          }
        }
      }
    }, { passive: true });
  }

  // Gestion des swipes
  handleSwipeLeft(target) {
    // Navigation vers l'étape suivante si possible
    const nextBtn = document.querySelector('.nav .btn.primary');
    if (nextBtn && !nextBtn.disabled) {
      this.animateSwipeAction(target, 'left');
      setTimeout(() => nextBtn.click(), 200);
    }
  }

  handleSwipeRight(target) {
    // Navigation vers l'étape précédente si possible
    const prevBtn = document.querySelector('.nav .btn:not(.primary)');
    if (prevBtn && !prevBtn.disabled) {
      this.animateSwipeAction(target, 'right');
      setTimeout(() => prevBtn.click(), 200);
    }
  }

  handleSwipeUp(target) {
    // Ouvrir l'aperçu mobile si on est sur un template
    if (target.closest('.template-card')) {
      const mobilePreviewBtn = document.getElementById('mobilePreviewBtn');
      if (mobilePreviewBtn) {
        mobilePreviewBtn.click();
      }
    }
  }

  handleSwipeDown(target) {
    // Fermer les modals ouverts
    const activeModal = document.querySelector('.mobile-preview-modal.active, .mobile-template-modal.active');
    if (activeModal) {
      const closeBtn = activeModal.querySelector('button[aria-label*="Fermer"], .btn.ghost');
      if (closeBtn) {
        closeBtn.click();
      }
    }
  }

  // Animation de feedback pour les swipes
  animateSwipeAction(target, direction) {
    const translateX = direction === 'left' ? '-20px' : '20px';
    
    target.style.transform = `translateX(${translateX})`;
    target.style.opacity = '0.7';
    target.style.transition = 'all 0.2s ease';
    
    setTimeout(() => {
      target.style.transform = '';
      target.style.opacity = '';
    }, 200);
  }

  // Méthodes publiques pour déclencher des feedbacks
  success() {
    if (this.hapticSupported) {
      navigator.vibrate([50, 50, 50]);
    }
    this.showVisualFeedback('success');
  }

  error() {
    if (this.hapticSupported) {
      navigator.vibrate([100, 50, 100]);
    }
    this.showVisualFeedback('error');
  }

  tap() {
    if (this.hapticSupported) {
      navigator.vibrate(30);
    }
  }

  // Feedback visuel
  showVisualFeedback(type) {
    const colors = {
      success: '#10b981',
      error: '#ef4444',
      warning: '#f59e0b',
      info: '#3b82f6'
    };

    const flash = document.createElement('div');
    flash.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: ${colors[type] || colors.info};
      opacity: 0.1;
      pointer-events: none;
      z-index: 9999;
      animation: flashFeedback 0.3s ease-out;
    `;

    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 300);

    // CSS pour l'animation flash
    if (!document.getElementById('flash-feedback')) {
      const style = document.createElement('style');
      style.id = 'flash-feedback';
      style.textContent = `
        @keyframes flashFeedback {
          0% { opacity: 0; }
          50% { opacity: 0.1; }
          100% { opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }
  }
}

// Initialiser le système de feedback mobile
document.addEventListener('DOMContentLoaded', () => {
  if (window.innerWidth <= 1023) {
    window.mobileFeedback = new MobileFeedback();
  }
});

export default MobileFeedback;