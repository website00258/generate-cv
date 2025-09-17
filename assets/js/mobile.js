// 📱 Gestionnaire d'interface mobile optimisée

export class MobileInterface {
  constructor(wizard, templates, exportManager) {
    this.wizard = wizard;
    this.templates = templates;
    this.exportManager = exportManager;
    this.currentTemplate = null;
    this.init();
  }

  init() {
    this.setupMobilePreview();
    this.setupMobileTemplateSelector();
    this.setupTouchGestures();
    this.setupResponsiveLayout();
  }

  // Configuration de l'aperçu mobile
  setupMobilePreview() {
    const mobilePreviewBtn = document.getElementById('mobilePreviewBtn');
    const mobilePreviewModal = document.getElementById('mobilePreviewModal');
    const closeMobilePreview = document.getElementById('closeMobilePreview');
    const mobileCvPreview = document.getElementById('mobileCvPreview');

    // Ouvrir l'aperçu mobile
    mobilePreviewBtn.addEventListener('click', () => {
      this.openMobilePreview();
    });

    // Fermer l'aperçu mobile
    closeMobilePreview.addEventListener('click', () => {
      this.closeMobilePreview();
    });

    // Fermer en cliquant sur le fond
    mobilePreviewModal.addEventListener('click', (e) => {
      if (e.target === mobilePreviewModal) {
        this.closeMobilePreview();
      }
    });

    // Gestion des exports mobile
    document.getElementById('mobileExportPdf').addEventListener('click', () => {
      this.exportManager.exportPdf();
    });

    document.getElementById('mobileExportDocx').addEventListener('click', () => {
      this.exportManager.exportDocx();
    });

    // Échap pour fermer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeMobilePreview();
        this.closeMobileTemplateSelector();
      }
    });
  }

  // Configuration du sélecteur de templates mobile
  setupMobileTemplateSelector() {
    const mobileTemplateSelector = document.getElementById('mobileTemplateSelector');
    const mobileTemplateModal = document.getElementById('mobileTemplateModal');
    const closeMobileTemplates = document.getElementById('closeMobileTemplates');
    const mobileTemplateGrid = document.getElementById('mobileTemplateGrid');

    // Ouvrir le sélecteur de templates
    mobileTemplateSelector.addEventListener('click', () => {
      this.openMobileTemplateSelector();
    });

    // Fermer le sélecteur
    closeMobileTemplates.addEventListener('click', () => {
      this.closeMobileTemplateSelector();
    });

    // Fermer en cliquant sur le fond
    mobileTemplateModal.addEventListener('click', (e) => {
      if (e.target === mobileTemplateModal) {
        this.closeMobileTemplateSelector();
      }
    });

    // Générer la grille de templates mobile
    this.generateMobileTemplateGrid();
  }

  // Ouvrir l'aperçu mobile
  openMobilePreview() {
    const mobilePreviewModal = document.getElementById('mobilePreviewModal');
    const mobileCvPreview = document.getElementById('mobileCvPreview');
    
    // Copier le contenu de l'aperçu desktop
    const desktopPreview = document.getElementById('cvPreview');
    mobileCvPreview.innerHTML = desktopPreview.innerHTML;
    
    // Afficher le modal avec animation
    mobilePreviewModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Animation d'entrée
    setTimeout(() => {
      mobileCvPreview.style.transform = 'scale(1)';
    }, 100);

    // Vibration tactile si disponible
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
  }

  // Fermer l'aperçu mobile
  closeMobilePreview() {
    const mobilePreviewModal = document.getElementById('mobilePreviewModal');
    const mobileCvPreview = document.getElementById('mobileCvPreview');
    
    // Animation de sortie
    mobileCvPreview.style.transform = 'scale(0.8)';
    mobilePreviewModal.style.opacity = '0';
    
    setTimeout(() => {
      mobilePreviewModal.classList.remove('active');
      mobilePreviewModal.style.opacity = '';
      document.body.style.overflow = '';
    }, 300);
  }

  // Ouvrir le sélecteur de templates mobile
  openMobileTemplateSelector() {
    const mobileTemplateModal = document.getElementById('mobileTemplateModal');
    
    mobileTemplateModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Mettre à jour la sélection actuelle
    this.updateMobileTemplateSelection();

    // Vibration tactile
    if (navigator.vibrate) {
      navigator.vibrate([30, 10, 30]);
    }
  }

  // Fermer le sélecteur de templates mobile
  closeMobileTemplateSelector() {
    const mobileTemplateModal = document.getElementById('mobileTemplateModal');
    
    mobileTemplateModal.style.opacity = '0';
    
    setTimeout(() => {
      mobileTemplateModal.classList.remove('active');
      mobileTemplateModal.style.opacity = '';
      document.body.style.overflow = '';
    }, 300);
  }

  // Générer la grille de templates pour mobile
  generateMobileTemplateGrid() {
    const mobileTemplateGrid = document.getElementById('mobileTemplateGrid');
    
    // Liste des templates avec métadonnées
    const templateList = [
      { id: 'template-01', name: 'Classic Clean', tag: 'Classique' },
      { id: 'template-02', name: 'Modern Minimal', tag: 'Moderne' },
      { id: 'template-03', name: 'Two-Column Pro', tag: 'Professionnel' },
      { id: 'template-04', name: 'Bold Header', tag: 'Impactant' },
      { id: 'template-05', name: 'Creative Sidebar', tag: 'Créatif' },
      { id: 'template-06', name: 'Corporate Cards', tag: 'Corporate' },
      { id: 'template-07', name: 'Timeline Tech', tag: 'Tech' },
      { id: 'template-08', name: 'Academic Geometric', tag: 'Académique' },
      { id: 'template-09', name: 'Skills Focus', tag: 'Compétences' },
      { id: 'template-10', name: 'Magazine Elegant', tag: 'Élégant' },
      { id: 'template-11', name: 'Compact Modern', tag: 'Compact' },
      { id: 'template-12', name: 'Corporate Professional', tag: 'Premium' }
    ];

    mobileTemplateGrid.innerHTML = '';

    templateList.forEach((template, index) => {
      const card = document.createElement('div');
      card.className = 'mobile-template-card';
      card.dataset.templateId = template.id;
      
      card.innerHTML = `
        <div class="mobile-template-thumb">
          <img src="./assets/img/templates/${template.id}.svg" 
               alt="${template.name}" 
               style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;"
               loading="lazy">
        </div>
        <div class="mobile-template-meta">
          <span class="mobile-template-name">${template.name}</span>
          <span class="mobile-template-tag">${template.tag}</span>
        </div>
      `;

      // Animation d'entrée décalée
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      setTimeout(() => {
        card.style.transition = 'all 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, index * 50);

      // Gestion de la sélection
      card.addEventListener('click', () => {
        this.selectMobileTemplate(template.id);
      });

      mobileTemplateGrid.appendChild(card);
    });
  }

  // Sélectionner un template depuis l'interface mobile
  selectMobileTemplate(templateId) {
    this.currentTemplate = templateId;
    
    // Mettre à jour visuellement la sélection
    document.querySelectorAll('.mobile-template-card').forEach(card => {
      card.classList.remove('selected');
    });
    
    const selectedCard = document.querySelector(`[data-template-id="${templateId}"]`);
    if (selectedCard) {
      selectedCard.classList.add('selected');
    }
    
    // Appliquer le template
    if (this.templates && this.templates.selectTemplate) {
      this.templates.selectTemplate(templateId);
    }
    
    // Mettre à jour l'aperçu mobile s'il est ouvert
    const mobilePreviewModal = document.getElementById('mobilePreviewModal');
    if (mobilePreviewModal.classList.contains('active')) {
      setTimeout(() => {
        this.updateMobilePreview();
      }, 100);
    }
    
    // Fermer le sélecteur après un délai
    setTimeout(() => {
      this.closeMobileTemplateSelector();
    }, 800);
    
    // Feedback tactile
    if (navigator.vibrate) {
      navigator.vibrate(100);
    }
    
    // Animation de succès
    if (selectedCard) {
      selectedCard.style.transform = 'scale(1.1)';
      setTimeout(() => {
        selectedCard.style.transform = '';
      }, 200);
    }
  }

  // Mettre à jour l'aperçu mobile
  updateMobilePreview() {
    const mobileCvPreview = document.getElementById('mobileCvPreview');
    const desktopPreview = document.getElementById('cvPreview');
    
    if (mobileCvPreview && desktopPreview) {
      // Animation de transition
      mobileCvPreview.style.opacity = '0.5';
      mobileCvPreview.style.transform = 'scale(0.9)';
      
      setTimeout(() => {
        mobileCvPreview.innerHTML = desktopPreview.innerHTML;
        mobileCvPreview.style.opacity = '1';
        mobileCvPreview.style.transform = 'scale(1)';
      }, 200);
    }
  }

  // Mettre à jour la sélection dans l'interface mobile
  updateMobileTemplateSelection() {
    const currentTemplateId = this.getCurrentTemplateId();
    
    document.querySelectorAll('.mobile-template-card').forEach(card => {
      card.classList.remove('selected');
    });
    
    if (currentTemplateId) {
      const selectedCard = document.querySelector(`[data-template-id="${currentTemplateId}"]`);
      if (selectedCard) {
        selectedCard.classList.add('selected');
      }
    }
  }

  // Obtenir l'ID du template actuel
  getCurrentTemplateId() {
    const templateSelect = document.getElementById('templateSelect');
    return templateSelect ? templateSelect.value : null;
  }

  // Configuration des gestes tactiles
  setupTouchGestures() {
    let startY = 0;
    let startX = 0;

    // Gestes pour l'aperçu mobile
    const mobilePreviewModal = document.getElementById('mobilePreviewModal');
    
    mobilePreviewModal.addEventListener('touchstart', (e) => {
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
    }, { passive: true });

    mobilePreviewModal.addEventListener('touchmove', (e) => {
      const currentY = e.touches[0].clientY;
      const currentX = e.touches[0].clientX;
      const diffY = currentY - startY;
      const diffX = currentX - startX;

      // Glissement vers le bas pour fermer
      if (diffY > 100 && Math.abs(diffX) < 50) {
        this.closeMobilePreview();
      }
    }, { passive: true });
  }

  // Configuration du layout responsive
  setupResponsiveLayout() {
    // Détection de l'orientation
    window.addEventListener('orientationchange', () => {
      setTimeout(() => {
        this.adjustForOrientation();
      }, 100);
    });

    // Détection du redimensionnement
    window.addEventListener('resize', () => {
      this.adjustForOrientation();
    });

    // Ajustement initial
    this.adjustForOrientation();
  }

  // Ajuster pour l'orientation
  adjustForOrientation() {
    const isLandscape = window.innerHeight < window.innerWidth;
    const mobilePreviewContent = document.querySelector('.mobile-preview-content');
    
    if (mobilePreviewContent) {
      if (isLandscape) {
        mobilePreviewContent.style.padding = '10px';
      } else {
        mobilePreviewContent.style.padding = '20px';
      }
    }
  }

  // Méthode publique pour mettre à jour l'aperçu
  refreshPreview() {
    this.updateMobilePreview();
  }
}

// Export de la classe
export default MobileInterface;