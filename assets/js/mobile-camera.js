// 📸 Système de capture photo pour appareils mobiles

export class MobileCamera {
  constructor() {
    this.init();
  }

  init() {
    this.setupPhotoCapture();
    this.setupQRCodeScanner();
  }

  // Configuration de la capture photo pour le champ de photo
  setupPhotoCapture() {
    const photoField = document.getElementById('photo');
    const photoPreview = document.createElement('div');
    photoPreview.className = 'photo-preview';
    photoPreview.style.cssText = `
      width: 100px;
      height: 100px;
      border-radius: 50%;
      margin-top: 10px;
      background-color: #f1f5f9;
      background-size: cover;
      background-position: center;
      display: none;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    `;

    if (photoField && photoField.parentElement) {
      // Ajouter le conteneur pour la prévisualisation de la photo
      photoField.parentElement.appendChild(photoPreview);

      // Créer le bouton de capture photo
      const captureBtn = document.createElement('button');
      captureBtn.type = 'button';
      captureBtn.className = 'btn mobile-only camera-btn';
      captureBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
          <circle cx="12" cy="13" r="4"></circle>
        </svg>
        Prendre une photo
      `;

      // Ajouter le bouton après le champ de photo
      photoField.parentElement.appendChild(captureBtn);

      // Gestionnaire d'événement pour le bouton de capture
      captureBtn.addEventListener('click', () => {
        this.openCamera();
      });

      // Écouter les changements dans le champ photo (upload classique)
      photoField.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          this.displayPhotoPreview(file, photoPreview);
        }
      });
    }
  }

  // Ouverture de la caméra pour prise de photo
  openCamera() {
    // Créer l'interface de caméra
    const cameraModal = document.createElement('div');
    cameraModal.className = 'camera-modal';
    cameraModal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: #000;
      z-index: 2000;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    `;

    const videoEl = document.createElement('video');
    videoEl.autoplay = true;
    videoEl.playsInline = true;
    videoEl.style.cssText = `
      width: 100%;
      max-width: 100%;
      max-height: 70vh;
      object-fit: cover;
    `;

    const controls = document.createElement('div');
    controls.style.cssText = `
      display: flex;
      justify-content: space-around;
      width: 100%;
      padding: 20px 0;
    `;

    const captureBtn = document.createElement('button');
    captureBtn.className = 'btn primary';
    captureBtn.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"></circle>
      </svg>
    `;
    captureBtn.style.cssText = `
      width: 70px;
      height: 70px;
      border-radius: 50%;
      padding: 0;
      display: flex;
      justify-content: center;
      align-items: center;
    `;

    const closeBtn = document.createElement('button');
    closeBtn.className = 'btn ghost';
    closeBtn.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    `;
    closeBtn.style.cssText = `
      position: absolute;
      top: 20px;
      right: 20px;
    `;

    // Ajouter les éléments au DOM
    controls.appendChild(captureBtn);
    cameraModal.appendChild(videoEl);
    cameraModal.appendChild(controls);
    cameraModal.appendChild(closeBtn);
    document.body.appendChild(cameraModal);

    // Obtenir l'accès à la caméra
    this.getCamera(videoEl).then((stream) => {
      videoEl.srcObject = stream;
      
      // Capturer la photo
      captureBtn.addEventListener('click', () => {
        this.capturePhoto(videoEl, stream);
      });
      
      // Fermer l'interface caméra
      closeBtn.addEventListener('click', () => {
        this.closeCamera(stream, cameraModal);
      });
    }).catch(err => {
      console.error("Erreur d'accès à la caméra:", err);
      this.showError("Impossible d'accéder à la caméra. Vérifiez les permissions.");
      cameraModal.remove();
    });
  }

  // Accès à la caméra
  getCamera(videoEl) {
    // Privilégier la caméra frontale sur mobile
    const constraints = {
      video: {
        facingMode: 'user',
        width: { ideal: 1280 },
        height: { ideal: 720 }
      }
    };

    return navigator.mediaDevices.getUserMedia(constraints);
  }

  // Capture de la photo
  capturePhoto(videoEl, stream) {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    
    // Dimensions du canvas = dimensions vidéo
    canvas.width = videoEl.videoWidth;
    canvas.height = videoEl.videoHeight;
    
    // Dessiner l'image sur le canvas
    context.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
    
    // Convertir en fichier
    canvas.toBlob((blob) => {
      // Créer un fichier à partir du blob
      const file = new File([blob], "photo-cv.jpg", { type: "image/jpeg" });
      
      // Mettre à jour le champ de photo
      const photoField = document.getElementById('photo');
      const photoPreview = document.querySelector('.photo-preview');
      
      // Créer un FileList simulé
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(file);
      photoField.files = dataTransfer.files;
      
      // Déclencher l'événement change
      photoField.dispatchEvent(new Event('change', { bubbles: true }));
      
      // Afficher la prévisualisation
      this.displayPhotoPreview(file, photoPreview);
      
      // Fermer la caméra
      const cameraModal = document.querySelector('.camera-modal');
      this.closeCamera(stream, cameraModal);
      
      // Retour haptique de succès
      if (navigator.vibrate) {
        navigator.vibrate(100);
      }
      
      // Notification de succès
      if (window.notifications) {
        window.notifications.success('Photo capturée avec succès !');
      }
    }, 'image/jpeg', 0.9);
  }

  // Fermer la caméra et nettoyer
  closeCamera(stream, cameraModal) {
    // Arrêter tous les tracks de la caméra
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    
    // Supprimer l'interface
    if (cameraModal) {
      cameraModal.remove();
    }
  }

  // Afficher la prévisualisation de la photo
  displayPhotoPreview(file, previewElement) {
    if (!file || !previewElement) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      previewElement.style.backgroundImage = `url(${e.target.result})`;
      previewElement.style.display = 'block';
    };
    reader.readAsDataURL(file);
  }

  // Afficher une erreur
  showError(message) {
    if (window.notifications) {
      window.notifications.error(message);
    } else {
      alert(message);
    }
  }

  // Scanner QR Code pour importation de données
  setupQRCodeScanner() {
    // Ajouter un bouton de scan QR dans l'interface
    const formHeader = document.querySelector('#cvForm h2');
    
    if (formHeader) {
      const qrButton = document.createElement('button');
      qrButton.type = 'button';
      qrButton.className = 'btn ghost mobile-only qr-scan-btn';
      qrButton.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="3" width="7" height="7"></rect>
          <rect x="14" y="3" width="7" height="7"></rect>
          <rect x="14" y="14" width="7" height="7"></rect>
          <rect x="3" y="14" width="7" height="7"></rect>
        </svg>
        <span>Scanner un QR Code</span>
      `;
      
      qrButton.style.cssText = `
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        margin-left: 10px;
      `;
      
      formHeader.parentElement.insertBefore(qrButton, formHeader.nextSibling);
      
      // Gestionnaire d'événement
      qrButton.addEventListener('click', () => {
        this.openQRScanner();
      });
    }
  }

  // Ouvrir le scanner QR Code
  openQRScanner() {
    // Importer dynamiquement jsQR (bibliothèque de décodage QR)
    this.loadQRLibrary().then(() => {
      // Créer l'interface du scanner
      const scannerModal = document.createElement('div');
      scannerModal.className = 'qr-scanner-modal';
      scannerModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: #000;
        z-index: 2000;
        display: flex;
        flex-direction: column;
      `;

      // Ajouter le titre
      const scannerHeader = document.createElement('div');
      scannerHeader.style.cssText = `
        color: white;
        padding: 16px;
        text-align: center;
        font-size: 18px;
      `;
      scannerHeader.textContent = 'Scanner un QR Code';
      scannerModal.appendChild(scannerHeader);

      // Élément vidéo pour la caméra
      const videoEl = document.createElement('video');
      videoEl.autoplay = true;
      videoEl.playsInline = true;
      videoEl.style.cssText = `
        width: 100%;
        height: auto;
        max-height: 70vh;
        object-fit: contain;
      `;
      
      // Canvas pour le traitement d'image
      const canvasEl = document.createElement('canvas');
      canvasEl.style.cssText = `
        display: none;
      `;
      
      // Ajouter un viseur
      const qrOverlay = document.createElement('div');
      qrOverlay.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 250px;
        height: 250px;
        border: 2px solid #fff;
        border-radius: 20px;
        box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.5);
        pointer-events: none;
      `;
      
      // Bouton de fermeture
      const closeBtn = document.createElement('button');
      closeBtn.className = 'btn ghost';
      closeBtn.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      `;
      closeBtn.style.cssText = `
        position: absolute;
        top: 10px;
        right: 10px;
        color: white;
      `;

      // Ajouter les éléments au DOM
      scannerModal.appendChild(videoEl);
      scannerModal.appendChild(canvasEl);
      scannerModal.appendChild(qrOverlay);
      scannerModal.appendChild(closeBtn);
      document.body.appendChild(scannerModal);

      // Obtenir l'accès à la caméra arrière (pour QR)
      const constraints = {
        video: {
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      };

      navigator.mediaDevices.getUserMedia(constraints)
        .then((stream) => {
          videoEl.srcObject = stream;
          
          // Démarrer la détection QR Code
          this.startQRDetection(videoEl, canvasEl, stream, scannerModal);
          
          // Gestionnaire de fermeture
          closeBtn.addEventListener('click', () => {
            this.stopQRScanner(stream, scannerModal);
          });
        })
        .catch((error) => {
          console.error("Erreur d'accès à la caméra:", error);
          this.showError("Impossible d'accéder à la caméra. Vérifiez les permissions.");
          scannerModal.remove();
        });
    }).catch(error => {
      console.error("Erreur de chargement de la bibliothèque QR:", error);
      this.showError("Impossible de charger le scanner QR.");
    });
  }

  // Charger la bibliothèque jsQR
  loadQRLibrary() {
    return new Promise((resolve, reject) => {
      if (window.jsQR) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js';
      script.integrity = 'sha256-xO7u9g+8rnwbg5DruPVR1AwZ9B99xOj0tA95sR0Pg8I=';
      script.crossOrigin = 'anonymous';
      
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load jsQR library'));
      
      document.head.appendChild(script);
    });
  }

  // Démarrer la détection de QR Code
  startQRDetection(video, canvas, stream, modal) {
    const context = canvas.getContext('2d');
    let animationFrame;

    const scan = () => {
      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        // Mettre à jour les dimensions du canvas
        canvas.height = video.videoHeight;
        canvas.width = video.videoWidth;
        
        // Dessiner le cadre vidéo sur le canvas
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Obtenir les données d'image pour l'analyse
        const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
        
        // Analyser avec jsQR
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: "dontInvert",
        });
        
        // Si un QR code est détecté
        if (code) {
          console.log("QR Code détecté:", code.data);
          
          // Traiter les données du QR code
          this.processQRData(code.data);
          
          // Fermer le scanner
          this.stopQRScanner(stream, modal);
          return;
        }
      }
      
      // Continuer à scanner
      animationFrame = requestAnimationFrame(scan);
    };
    
    // Démarrer la boucle de scan
    animationFrame = requestAnimationFrame(scan);
    
    // Stocker la référence à l'animation frame pour pouvoir l'annuler plus tard
    modal._animationFrame = animationFrame;
  }

  // Arrêter le scanner QR
  stopQRScanner(stream, modal) {
    // Arrêter l'animation frame
    if (modal._animationFrame) {
      cancelAnimationFrame(modal._animationFrame);
    }
    
    // Arrêter la caméra
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    
    // Fermer la modale
    if (modal) {
      modal.remove();
    }
  }

  // Traiter les données du QR Code
  processQRData(data) {
    try {
      // Essayer de parser les données JSON
      const cvData = JSON.parse(data);
      
      // Vérifier si les données sont dans un format valide
      if (!cvData || typeof cvData !== 'object') {
        throw new Error('Format de données QR Code invalide');
      }
      
      // Remplir les champs du formulaire avec les données scannées
      this.fillFormWithQRData(cvData);
      
      // Notification de succès
      if (window.notifications) {
        window.notifications.success('Données CV importées depuis le QR Code !');
      }
      
      // Feedback haptique
      if (navigator.vibrate) {
        navigator.vibrate([100, 50, 200]);
      }
      
    } catch (error) {
      console.error('Erreur de traitement du QR Code:', error);
      this.showError('Format de QR Code non reconnu. Veuillez scanner un QR Code CV valide.');
    }
  }

  // Remplir le formulaire avec les données du QR Code
  fillFormWithQRData(data) {
    // Parcourir les champs disponibles
    const fields = {
      firstName: 'firstName',
      lastName: 'lastName',
      title: 'title',
      email: 'email',
      phone: 'phone',
      location: 'location',
      website: 'website',
      linkedin: 'linkedin',
      skills: 'skills',
      summary: 'summary',
      // Ajouter d'autres champs selon le format de données du QR Code
    };
    
    // Remplir chaque champ correspondant
    for (const [qrField, formField] of Object.entries(fields)) {
      if (data[qrField]) {
        const element = document.getElementById(formField);
        if (element) {
          element.value = data[qrField];
          element.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }
    }
    
    // Avancer à l'étape suivante
    if (window.wizard && typeof window.wizard.nextStep === 'function') {
      window.wizard.nextStep();
    }
  }
}

// Initialiser le système de caméra mobile
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    // Ne l'initialiser que sur mobile
    if (window.innerWidth <= 1023) {
      window.mobileCamera = new MobileCamera();
    }
  }, 1200);
});

export default MobileCamera;