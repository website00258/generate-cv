// 🤖 Assistant de saisie intelligent pour mobile

export class SmartAssistant {
  constructor() {
    this.suggestions = {
      jobTitles: [
        'Développeur Frontend', 'Développeur Backend', 'Développeur Full Stack',
        'Designer UX/UI', 'Chef de Projet', 'Product Manager', 'Marketing Manager',
        'Commercial', 'Consultant', 'Ingénieur', 'Analyste', 'Architecte',
        'Data Scientist', 'DevOps Engineer', 'Scrum Master', 'Business Analyst'
      ],
      skills: [
        'JavaScript', 'React', 'Vue.js', 'Angular', 'Node.js', 'Python', 'Java',
        'HTML/CSS', 'TypeScript', 'Git', 'Docker', 'AWS', 'MongoDB', 'PostgreSQL',
        'Figma', 'Photoshop', 'Illustrator', 'Excel', 'PowerPoint', 'Word',
        'Communication', 'Leadership', 'Gestion de projet', 'Créativité', 'Analyse'
      ],
      companies: [
        'Google', 'Microsoft', 'Apple', 'Amazon', 'Meta', 'Netflix', 'Uber',
        'Airbnb', 'Spotify', 'Adobe', 'Salesforce', 'IBM', 'Oracle', 'SAP'
      ],
      cities: [
        'Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice', 'Nantes', 'Bordeaux',
        'Lille', 'Rennes', 'Strasbourg', 'Montpellier', 'Nancy', 'Grenoble'
      ],
      languages: [
        'Français', 'Anglais', 'Espagnol', 'Allemand', 'Italien', 'Portugais',
        'Chinois', 'Japonais', 'Arabe', 'Russe', 'Néerlandais', 'Suédois'
      ]
    };
    
    this.init();
  }

  init() {
    this.setupAutoComplete();
    this.setupSmartSuggestions();
    this.setupVoiceInput();
    this.setupQuickFill();
  }

  // Auto-complétion intelligente
  setupAutoComplete() {
    const fields = document.querySelectorAll('input[type="text"], textarea');
    
    fields.forEach(field => {
      const suggestionType = this.getSuggestionType(field);
      if (suggestionType) {
        this.addAutoComplete(field, suggestionType);
      }
    });
  }

  // Déterminer le type de suggestion basé sur le champ
  getSuggestionType(field) {
    const id = field.id.toLowerCase();
    const name = field.name?.toLowerCase() || '';
    const placeholder = field.placeholder?.toLowerCase() || '';
    
    if (id.includes('job') || id.includes('title') || id.includes('poste')) return 'jobTitles';
    if (id.includes('skill') || id.includes('competence')) return 'skills';
    if (id.includes('company') || id.includes('entreprise')) return 'companies';
    if (id.includes('city') || id.includes('ville')) return 'cities';
    if (id.includes('language') || id.includes('langue')) return 'languages';
    
    return null;
  }

  // Ajouter auto-complétion à un champ
  addAutoComplete(field, suggestionType) {
    const suggestions = this.suggestions[suggestionType];
    if (!suggestions) return;

    // Créer le conteneur de suggestions
    const container = document.createElement('div');
    container.className = 'smart-suggestions';
    container.style.cssText = `
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
      max-height: 200px;
      overflow-y: auto;
      z-index: 1000;
      display: none;
    `;

    // Positionner le champ parent
    field.parentElement.style.position = 'relative';
    field.parentElement.appendChild(container);

    // Écouteur de saisie
    field.addEventListener('input', (e) => {
      const value = e.target.value.toLowerCase();
      this.showSuggestions(container, suggestions, value, field);
    });

    // Masquer les suggestions si on clique ailleurs
    document.addEventListener('click', (e) => {
      if (!field.contains(e.target) && !container.contains(e.target)) {
        container.style.display = 'none';
      }
    });
  }

  // Afficher les suggestions
  showSuggestions(container, suggestions, value, field) {
    if (value.length < 1) {
      container.style.display = 'none';
      return;
    }

    const filtered = suggestions.filter(item => 
      item.toLowerCase().includes(value)
    ).slice(0, 5);

    if (filtered.length === 0) {
      container.style.display = 'none';
      return;
    }

    container.innerHTML = '';
    filtered.forEach(suggestion => {
      const item = document.createElement('div');
      item.className = 'suggestion-item';
      item.textContent = suggestion;
      item.style.cssText = `
        padding: 12px 16px;
        cursor: pointer;
        transition: background-color 0.2s;
        font-size: 14px;
        border-bottom: 1px solid #f1f5f9;
      `;

      item.addEventListener('mouseenter', () => {
        item.style.backgroundColor = '#f8fafc';
      });

      item.addEventListener('mouseleave', () => {
        item.style.backgroundColor = '';
      });

      item.addEventListener('click', () => {
        field.value = suggestion;
        field.dispatchEvent(new Event('input', { bubbles: true }));
        container.style.display = 'none';
        
        // Feedback haptique
        if (navigator.vibrate) {
          navigator.vibrate(30);
        }
      });

      container.appendChild(item);
    });

    container.style.display = 'block';
  }

  // Suggestions contextuelles intelligentes
  setupSmartSuggestions() {
    // Suggestions basées sur le contexte
    const jobTitleField = document.getElementById('jobTitle');
    const skillsField = document.querySelector('input[name*="skill"], textarea[name*="skill"]');

    if (jobTitleField && skillsField) {
      jobTitleField.addEventListener('blur', () => {
        this.suggestSkillsForJob(jobTitleField.value, skillsField);
      });
    }
  }

  // Suggérer des compétences basées sur le poste
  suggestSkillsForJob(jobTitle, skillsField) {
    const jobSkillMap = {
      'développeur frontend': ['JavaScript', 'React', 'HTML/CSS', 'Vue.js', 'TypeScript'],
      'développeur backend': ['Node.js', 'Python', 'Java', 'MongoDB', 'PostgreSQL'],
      'designer': ['Figma', 'Photoshop', 'Illustrator', 'Créativité', 'UX/UI'],
      'chef de projet': ['Gestion de projet', 'Leadership', 'Communication', 'Scrum', 'Agile']
    };

    const normalizedJob = jobTitle.toLowerCase();
    const matchedSkills = Object.keys(jobSkillMap).find(key => 
      normalizedJob.includes(key)
    );

    if (matchedSkills && skillsField.value.trim() === '') {
      this.showSkillSuggestions(jobSkillMap[matchedSkills], skillsField);
    }
  }

  // Afficher suggestions de compétences
  showSkillSuggestions(skills, field) {
    const notification = document.createElement('div');
    notification.className = 'skill-suggestion-toast';
    notification.innerHTML = `
      <div style="display: flex align-items: center; gap: 12px; padding: 16px; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; border-radius: 12px; box-shadow: 0 10px 25px rgba(99, 102, 241, 0.3);">
        <div style="flex: 1;">
          <strong>Compétences suggérées :</strong><br>
          ${skills.slice(0, 3).join(', ')}
        </div>
        <button onclick="this.parentElement.parentElement.remove()" style="background: rgba(255,255,255,0.2); border: none; color: white; padding: 8px; border-radius: 50%; cursor: pointer;">×</button>
      </div>
    `;

    notification.style.cssText = `
      position: fixed;
      top: 20px;
      left: 16px;
      right: 16px;
      z-index: 2000;
      animation: slideInDown 0.4s ease;
      cursor: pointer;
    `;

    notification.addEventListener('click', () => {
      field.value = skills.slice(0, 3).join(', ');
      field.dispatchEvent(new Event('input', { bubbles: true }));
      notification.remove();
    });

    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 8000);
  }

  // Saisie vocale (si supportée)
  setupVoiceInput() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    // Ajouter bouton micro aux champs texte
    document.querySelectorAll('input[type="text"], textarea').forEach(field => {
      this.addVoiceButton(field, SpeechRecognition);
    });
  }

  // Ajouter bouton vocal
  addVoiceButton(field, SpeechRecognition) {
    const voiceBtn = document.createElement('button');
    voiceBtn.type = 'button';
    voiceBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="m12 1 0 22"></path>
        <path d="m17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
      </svg>
    `;
    voiceBtn.style.cssText = `
      position: absolute;
      right: 8px;
      top: 50%;
      transform: translateY(-50%);
      background: none;
      border: none;
      color: #6366f1;
      cursor: pointer;
      padding: 8px;
      border-radius: 4px;
      transition: all 0.2s;
    `;

    // Positionner le champ parent
    field.parentElement.style.position = 'relative';
    field.style.paddingRight = '40px';
    field.parentElement.appendChild(voiceBtn);

    voiceBtn.addEventListener('click', () => {
      this.startVoiceRecognition(field, SpeechRecognition, voiceBtn);
    });
  }

  // Démarrer reconnaissance vocale
  startVoiceRecognition(field, SpeechRecognition, button) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'fr-FR';
    recognition.continuous = false;
    recognition.interimResults = false;

    button.style.color = '#ef4444';
    button.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="10"></circle>
      </svg>
    `;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      field.value = transcript;
      field.dispatchEvent(new Event('input', { bubbles: true }));
      
      // Feedback de succès
      if (navigator.vibrate) {
        navigator.vibrate([50, 50, 50]);
      }
    };

    recognition.onerror = () => {
      button.style.color = '#6366f1';
      button.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="m12 1 0 22"></path>
          <path d="m17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
        </svg>
      `;
    };

    recognition.onend = () => {
      button.style.color = '#6366f1';
      button.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="m12 1 0 22"></path>
          <path d="m17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
        </svg>
      `;
    };

    recognition.start();
  }

  // Remplissage rapide avec modèles prédéfinis
  setupQuickFill() {
    this.addQuickFillButton();
  }

  addQuickFillButton() {
    const quickFillBtn = document.createElement('button');
    quickFillBtn.type = 'button';
    quickFillBtn.className = 'quick-fill-btn';
    quickFillBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M9 11H1v2h8v8h2v-8h8v-2h-8V3H9v8z"></path>
      </svg>
      <span>Remplissage rapide</span>
    `;

    quickFillBtn.style.cssText = `
      position: fixed;
      top: 120px;
      right: 20px;
      background: linear-gradient(135deg, #10b981, #059669);
      color: white;
      border: none;
      border-radius: 50px;
      padding: 12px 20px;
      display: none;
      align-items: center;
      gap: 8px;
      font-weight: 600;
      font-size: 14px;
      box-shadow: 0 8px 25px rgba(16, 185, 129, 0.4);
      cursor: pointer;
      z-index: 200;
      transition: all 0.3s ease;
    `;

    // Afficher sur mobile uniquement
    if (window.innerWidth <= 768) {
      quickFillBtn.style.display = 'flex';
    }

    quickFillBtn.addEventListener('click', () => {
      this.showQuickFillOptions();
    });

    document.body.appendChild(quickFillBtn);
  }

  showQuickFillOptions() {
    const modal = document.createElement('div');
    modal.className = 'quick-fill-modal';
    modal.innerHTML = `
      <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 3000; display: flex; align-items: center; justify-content: center; padding: 20px;">
        <div style="background: white; border-radius: 16px; padding: 24px; max-width: 400px; width: 100%;">
          <h3 style="margin: 0 0 20px 0; text-align: center; color: #1f2937;">Profils prédéfinis</h3>
          
          <div class="profile-options" style="display: flex; flex-direction: column; gap: 12px;">
            <button class="profile-btn" data-profile="developer" style="padding: 16px; border: 2px solid #e5e7eb; border-radius: 12px; background: white; cursor: pointer; text-align: left; transition: all 0.2s;">
              <strong>👨‍💻 Développeur Frontend</strong><br>
              <small style="color: #6b7280;">React, JavaScript, HTML/CSS</small>
            </button>
            
            <button class="profile-btn" data-profile="designer" style="padding: 16px; border: 2px solid #e5e7eb; border-radius: 12px; background: white; cursor: pointer; text-align: left; transition: all 0.2s;">
              <strong>🎨 Designer UX/UI</strong><br>
              <small style="color: #6b7280;">Figma, Photoshop, Créativité</small>
            </button>
            
            <button class="profile-btn" data-profile="manager" style="padding: 16px; border: 2px solid #e5e7eb; border-radius: 12px; background: white; cursor: pointer; text-align: left; transition: all 0.2s;">
              <strong>👔 Chef de Projet</strong><br>
              <small style="color: #6b7280;">Leadership, Gestion, Communication</small>
            </button>
          </div>
          
          <button onclick="this.closest('.quick-fill-modal').remove()" style="width: 100%; margin-top: 20px; padding: 12px; background: #f3f4f6; border: none; border-radius: 8px; cursor: pointer;">Annuler</button>
        </div>
      </div>
    `;

    // Gestion des clics sur les profils
    modal.addEventListener('click', (e) => {
      if (e.target.matches('.profile-btn') || e.target.closest('.profile-btn')) {
        const profile = e.target.closest('.profile-btn').dataset.profile;
        this.fillProfile(profile);
        modal.remove();
      }
    });

    document.body.appendChild(modal);
  }

  fillProfile(profileType) {
    const profiles = {
      developer: {
        jobTitle: 'Développeur Frontend',
        skills: 'JavaScript, React, HTML/CSS, Git, Responsive Design',
        experience: '3 ans d\'expérience en développement web frontend avec une expertise en React et JavaScript moderne.'
      },
      designer: {
        jobTitle: 'Designer UX/UI',
        skills: 'Figma, Photoshop, Illustrator, Prototypage, Design System',
        experience: 'Designer passionné avec 4 ans d\'expérience en création d\'interfaces utilisateur intuitives et esthétiques.'
      },
      manager: {
        jobTitle: 'Chef de Projet',
        skills: 'Leadership, Gestion de projet, Communication, Scrum, Agile',
        experience: 'Manager expérimenté avec 5 ans de gestion d\'équipes et de projets dans un environnement agile.'
      }
    };

    const profile = profiles[profileType];
    if (!profile) return;

    // Remplir les champs
    const jobTitleField = document.getElementById('jobTitle');
    const skillsField = document.querySelector('input[name*="skill"], textarea[name*="skill"]');
    const experienceField = document.querySelector('textarea[name*="experience"], textarea[name*="summary"]');

    if (jobTitleField) {
      jobTitleField.value = profile.jobTitle;
      jobTitleField.dispatchEvent(new Event('input', { bubbles: true }));
    }

    if (skillsField) {
      skillsField.value = profile.skills;
      skillsField.dispatchEvent(new Event('input', { bubbles: true }));
    }

    if (experienceField) {
      experienceField.value = profile.experience;
      experienceField.dispatchEvent(new Event('input', { bubbles: true }));
    }

    // Notification de succès
    if (window.notifications) {
      window.notifications.success(`Profil ${profileType} appliqué avec succès !`);
    }

    // Feedback haptique
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }
  }
}

// Initialiser l'assistant intelligent
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    window.smartAssistant = new SmartAssistant();
  }, 1000);
});

export default SmartAssistant;