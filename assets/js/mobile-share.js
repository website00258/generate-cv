// 🔄 Système de partage et exportation mobile avancé

export class MobileShareSystem {
  constructor(exportManager) {
    this.exportManager = exportManager;
    this.init();
  }

  init() {
    this.setupShareButton();
    this.setupQRCodeGenerator();
    this.setupAirDropLike();
  }

  // Ajouter un bouton de partage rapide sur mobile
  setupShareButton() {
    const mobilePreviewModal = document.getElementById('mobilePreviewModal');
    const exportButtons = document.querySelector('#mobilePreviewModal .export-buttons');
    
    if (exportButtons) {
      // Créer le bouton de partage
      const shareBtn = document.createElement('button');
      shareBtn.id = 'mobileShareBtn';
      shareBtn.className = 'btn primary mobile-share-btn';
      shareBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
          <polyline points="16 6 12 2 8 6"></polyline>
          <line x1="12" y1="2" x2="12" y2="15"></line>
        </svg>
        Partager
      `;
      
      // Ajouter à l'interface
      exportButtons.appendChild(shareBtn);
      
      // Gestionnaire d'événement pour le partage
      shareBtn.addEventListener('click', () => {
        this.shareMobileCV();
      });
    }
  }

  // Partager le CV sur mobile (Web Share API)
  async shareMobileCV() {
    // Vérifier si la Web Share API est disponible
    if (!navigator.share) {
      this.showShareFallback();
      return;
    }

    try {
      // Générer un fichier PDF à partager
      const pdfBlob = await this.exportManager.generatePdfBlob();
      const pdfFile = new File([pdfBlob], 'mon-cv.pdf', { type: 'application/pdf' });
      
      await navigator.share({
        title: 'Mon CV',
        text: 'Voici mon CV généré avec le Générateur de CV',
        files: [pdfFile]
      });
      
      // Feedback haptique
      if (navigator.vibrate) {
        navigator.vibrate(100);
      }
      
    } catch (error) {
      console.error('Erreur de partage:', error);
      
      // Si l'erreur est due au partage de fichier non supporté, essayer le partage de texte
      if (error.name === 'NotAllowedError' || error.name === 'TypeError') {
        this.shareAsLink();
      } else {
        this.showError('Le partage a échoué. Essayez l\'export PDF à la place.');
      }
    }
  }

  // Partager comme un lien
  async shareAsLink() {
    try {
      await navigator.share({
        title: 'Mon CV',
        text: 'Voici mon CV généré avec le Générateur de CV',
        url: window.location.href
      });
    } catch (error) {
      console.error('Erreur de partage de lien:', error);
      this.showShareFallback();
    }
  }

  // Afficher une fallback pour le partage
  showShareFallback() {
    // Créer une modale de partage alternatif
    const shareModal = document.createElement('div');
    shareModal.className = 'share-fallback-modal';
    shareModal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.7);
      z-index: 2100;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    `;

    // Contenu de la modale
    shareModal.innerHTML = `
      <div class="share-options" style="background: white; padding: 20px; border-radius: 16px; width: 90%; max-width: 350px;">
        <h3 style="margin-top: 0;">Partager votre CV</h3>
        <div class="share-buttons" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-top: 20px;">
          <button class="btn share-pdf" style="display: flex; flex-direction: column; align-items: center; padding: 15px;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <path d="M9 15L12 12L15 15"></path>
              <path d="M12 12L12 18"></path>
            </svg>
            <span style="margin-top: 8px;">PDF</span>
          </button>
          <button class="btn share-docx" style="display: flex; flex-direction: column; align-items: center; padding: 15px;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <rect x="8" y="12" width="8" height="2"></rect>
              <rect x="8" y="16" width="8" height="2"></rect>
            </svg>
            <span style="margin-top: 8px;">DOCX</span>
          </button>
          <button class="btn share-qr" style="display: flex; flex-direction: column; align-items: center; padding: 15px;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
            <span style="margin-top: 8px;">QR Code</span>
          </button>
          <button class="btn share-copy" style="display: flex; flex-direction: column; align-items: center; padding: 15px;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span style="margin-top: 8px;">Copier données</span>
          </button>
        </div>
        <button class="btn ghost close-share-modal" style="width: 100%; margin-top: 15px;">Annuler</button>
      </div>
    `;

    // Ajouter au DOM
    document.body.appendChild(shareModal);

    // Gestion des clics
    const sharePdfBtn = shareModal.querySelector('.share-pdf');
    const shareDocxBtn = shareModal.querySelector('.share-docx');
    const shareQrBtn = shareModal.querySelector('.share-qr');
    const shareCopyBtn = shareModal.querySelector('.share-copy');
    const closeBtn = shareModal.querySelector('.close-share-modal');

    // Export PDF
    sharePdfBtn.addEventListener('click', () => {
      this.exportManager.exportPdf();
      shareModal.remove();
    });

    // Export DOCX
    shareDocxBtn.addEventListener('click', () => {
      this.exportManager.exportDocx();
      shareModal.remove();
    });

    // Générer QR Code
    shareQrBtn.addEventListener('click', () => {
      this.generateQRCode();
      shareModal.remove();
    });

    // Copier les données
    shareCopyBtn.addEventListener('click', () => {
      this.copyResumeData();
      shareModal.remove();
    });

    // Fermer
    closeBtn.addEventListener('click', () => {
      shareModal.remove();
    });
  }

  // Configurer le générateur de QR Code
  setupQRCodeGenerator() {
    // On l'implémente uniquement via le bouton de partage QR Code
    this.loadQRGeneratorLibrary();
  }

  // Charger la bibliothèque QR Code generator (qrious)
  loadQRGeneratorLibrary() {
    return new Promise((resolve, reject) => {
      if (window.QRious) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js';
      script.integrity = 'sha512-pUhApVQtLbnpLtJn6DuzDD5o2xtmLJnJ7oaKKc0GvYXRuUwl0tHEhWQFTqLXnQ1oo6HxYniA0NYLxfW87IkVA==';
      script.crossOrigin = 'anonymous';
      
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load QRious library'));
      
      document.head.appendChild(script);
    });
  }

  // Générer un QR Code avec les données du CV
  async generateQRCode() {
    try {
      // Charger la bibliothèque si nécessaire
      await this.loadQRGeneratorLibrary();
      
      // Extraire les données du formulaire
      const formData = this.extractFormData();
      
      // Convertir en JSON
      const jsonData = JSON.stringify(formData);
      
      // Créer la modale pour afficher le QR Code
      const qrModal = document.createElement('div');
      qrModal.className = 'qr-display-modal';
      qrModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.8);
        z-index: 2100;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
      `;
      
      const qrContainer = document.createElement('div');
      qrContainer.style.cssText = `
        background-color: white;
        padding: 25px;
        border-radius: 16px;
        text-align: center;
        width: 85%;
        max-width: 350px;
      `;
      
      const title = document.createElement('h3');
      title.textContent = 'QR Code de votre CV';
      title.style.marginTop = '0';
      
      const subtitle = document.createElement('p');
      subtitle.textContent = 'Scannez pour importer ces données dans un autre appareil';
      subtitle.style.cssText = 'margin-bottom: 20px; opacity: 0.8; font-size: 14px;';
      
      const qrCanvas = document.createElement('canvas');
      qrCanvas.id = 'qrCodeCanvas';
      qrCanvas.style.cssText = 'width: 100%; max-width: 250px; height: auto;';
      
      const closeBtn = document.createElement('button');
      closeBtn.className = 'btn ghost';
      closeBtn.textContent = 'Fermer';
      closeBtn.style.cssText = 'margin-top: 20px; width: 100%;';
      
      // Assembler la modale
      qrContainer.appendChild(title);
      qrContainer.appendChild(subtitle);
      qrContainer.appendChild(qrCanvas);
      qrContainer.appendChild(closeBtn);
      qrModal.appendChild(qrContainer);
      document.body.appendChild(qrModal);
      
      // Générer le QR Code
      new QRious({
        element: qrCanvas,
        value: jsonData,
        size: 250,
        level: 'H' // Haute correction d'erreur
      });
      
      // Fermer au clic
      closeBtn.addEventListener('click', () => {
        qrModal.remove();
      });
      
    } catch (error) {
      console.error('Erreur de génération QR Code:', error);
      this.showError('Impossible de générer le QR Code.');
    }
  }

  // Extraire les données du formulaire
  extractFormData() {
    const data = {};
    const form = document.getElementById('cvForm');
    
    if (!form) return data;
    
    // Récupérer tous les champs du formulaire
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
      if (input.id && input.value) {
        data[input.id] = input.value;
      }
    });
    
    return data;
  }

  // Copier les données du CV dans le presse-papiers
  copyResumeData() {
    try {
      const formData = this.extractFormData();
      const jsonData = JSON.stringify(formData, null, 2);
      
      navigator.clipboard.writeText(jsonData).then(() => {
        if (window.notifications) {
          window.notifications.success('Données du CV copiées dans le presse-papiers');
        }
        
        // Feedback haptique
        if (navigator.vibrate) {
          navigator.vibrate([50, 30, 50]);
        }
      });
      
    } catch (error) {
      console.error('Erreur de copie:', error);
      this.showError('Impossible de copier les données du CV.');
    }
  }

  // Configurer le système de partage style AirDrop
  setupAirDropLike() {
    // Cette fonction sera implémentée uniquement si WebRTC et navigator.share sont disponibles
    if ('share' in navigator && window.RTCPeerConnection) {
      this.addAirDropButton();
    }
  }

  // Ajouter un bouton pour le partage direct entre appareils (style AirDrop)
  addAirDropButton() {
    const mobilePreviewModal = document.getElementById('mobilePreviewModal');
    const exportButtons = document.querySelector('#mobilePreviewModal .export-buttons');
    
    if (exportButtons) {
      // Créer le bouton
      const airDropBtn = document.createElement('button');
      airDropBtn.className = 'btn ghost airdrop-btn mobile-only';
      airDropBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="18" cy="5" r="3"></circle>
          <circle cx="6" cy="12" r="3"></circle>
          <circle cx="18" cy="19" r="3"></circle>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
        </svg>
        Partage rapide
      `;
      
      airDropBtn.style.cssText = `
        margin-top: 10px;
      `;
      
      exportButtons.appendChild(airDropBtn);
      
      // Gestionnaire d'événement
      airDropBtn.addEventListener('click', () => {
        if (window.notifications) {
          window.notifications.info('Fonctionnalité en développement');
        }
      });
    }
  }

  // Afficher une erreur
  showError(message) {
    if (window.notifications) {
      window.notifications.error(message);
    } else {
      alert(message);
    }
  }
}

// Initialisation du système de partage
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    if (window.innerWidth <= 1023 && window.exportManager) {
      window.mobileShareSystem = new MobileShareSystem(window.exportManager);
    }
  }, 1500);
});

export default MobileShareSystem;