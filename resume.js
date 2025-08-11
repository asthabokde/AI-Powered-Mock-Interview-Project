// Resume Builder JavaScript

// Global variables
let currentStep = 1;
let totalSteps = 6;
let experienceCount = 1;
let educationCount = 1;
let selectedTemplate = 'modern';
let resumeData = {};

// Initialize the resume builder
document.addEventListener('DOMContentLoaded', function() {
    initializeResumeBuilder();
    // Sparkles disabled per user request
    // createSparkles();
});

// Logout user function
function logoutUser() {
    // Clear login data
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('resumeData');
    
    // Show notification
    showNotification('You have been logged out successfully', 'info');
    
    // Update UI
    checkLoginStatus();
    
    // Redirect to home page after short delay
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
}

// Initialize resume builder
function initializeResumeBuilder() {
    updateProgress();
    setupEventListeners();
    setupCurrentJobHandlers();
    checkLoginStatus();
    updateProgress();
    updateNavigationButtons();
}

// Create sparkles effect
function createSparkles() {
    const sparkleContainer = document.querySelector(".sparkles");
    for (let i = 0; i < 50; i++) {
        const sparkle = document.createElement("div");
        sparkle.classList.add("sparkle");
        sparkle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: white;
            border-radius: 50%;
            pointer-events: none;
            animation: sparkle 3s linear infinite;
        `;
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 3 + 's';
        sparkleContainer.appendChild(sparkle);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Enter key navigation for inputs
    document.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && currentStep < totalSteps) {
                nextStep();
            }
        });
    });

    // Skill input enter key
    document.querySelectorAll('.skill-input-group input').forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const containerId = this.id === 'technicalSkillInput' ? 'technicalSkills' : 'softSkills';
                addSkill(containerId, this.id);
            }
        });
    });
}

// Check login status and show/hide save section
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const saveSection = document.getElementById('saveSection');
    
    if (isLoggedIn) {
        saveSection.style.display = 'flex';
        loadProgress(); // Auto-load saved progress
    }
    
    // Update login/logout button visibility
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (loginBtn && logoutBtn) {
        loginBtn.style.display = isLoggedIn ? 'none' : 'inline-flex';
        logoutBtn.style.display = isLoggedIn ? 'inline-flex' : 'none';
    }
}

// Template selection
function selectTemplate(template) {
    selectedTemplate = template;
    
    // Update visual selection
    document.querySelectorAll('.template-option').forEach(option => {
        option.classList.remove('selected');
    });
    document.querySelector(`[data-template="${template}"]`).classList.add('selected');
    
    showNotification(`Template "${template}" selected!`, 'success');
}

// Navigation functions
function nextStep() {
    if (validateCurrentStep()) {
        if (currentStep < totalSteps) {
            document.getElementById(`step${currentStep}`).classList.remove('active');
            currentStep++;
            document.getElementById(`step${currentStep}`).classList.add('active');
            updateProgress();
            updateNavigationButtons();
            
            if (currentStep === 6) {
                generateResumePreview();
            }
        }
    }
}

function previousStep() {
    if (currentStep > 1) {
        document.getElementById(`step${currentStep}`).classList.remove('active');
        currentStep--;
        document.getElementById(`step${currentStep}`).classList.add('active');
        updateProgress();
        updateNavigationButtons();
    }
}

function showStep(step) {
    document.querySelectorAll('.step-container').forEach(container => {
        container.classList.remove('active');
    });
    document.getElementById(`step${step}`).classList.add('active');
}

// Update progress bar
function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const percentage = (currentStep / totalSteps) * 100;
    
    progressFill.style.width = percentage + '%';
    progressText.textContent = `Step ${currentStep} of ${totalSteps}`;
}

// Update navigation buttons
function updateNavigationButtons() {
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    prevBtn.disabled = currentStep === 1;
    
    if (currentStep === totalSteps) {
        nextBtn.textContent = 'Finish';
        nextBtn.innerHTML = '<i class="fas fa-check"></i> Finish';
    } else {
        nextBtn.textContent = 'Next';
        nextBtn.innerHTML = 'Next <i class="fas fa-chevron-right"></i>';
    }
}

// Skip work experience function
function skipWorkExperience() {
    if (currentStep === 3) {
        showNotification('Work experience skipped! You can add it later from the preview page.', 'success');
        // Directly navigate to next step without validation
        document.getElementById(`step${currentStep}`).classList.remove('active');
        currentStep++;
        document.getElementById(`step${currentStep}`).classList.add('active');
        updateProgress();
        updateNavigationButtons();
    }
}

// Validate current step
function validateCurrentStep() {
    const currentStepElement = document.getElementById(`step${currentStep}`);
    const requiredFields = currentStepElement.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = '#ff4757';
            isValid = false;
            showNotification(`Please fill in ${field.placeholder || field.previousElementSibling.textContent}`, 'error');
        } else {
            field.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        }
    });
    
    return isValid;
}

// Add experience section
function addExperience() {
    const experienceSection = document.getElementById('experienceSection');
    const newExperience = document.createElement('div');
    newExperience.className = 'experience-item';
    newExperience.setAttribute('data-index', experienceCount);
    
    newExperience.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label for="jobTitle${experienceCount}">Job Title *</label>
                <input type="text" id="jobTitle${experienceCount}" placeholder="e.g., Software Engineer" required>
            </div>
            <div class="form-group">
                <label for="company${experienceCount}">Company *</label>
                <input type="text" id="company${experienceCount}" placeholder="e.g., Google" required>
            </div>
            <div class="form-group">
                <label for="startDate${experienceCount}">Start Date *</label>
                <input type="month" id="startDate${experienceCount}" required>
            </div>
            <div class="form-group">
                <label for="endDate${experienceCount}">End Date</label>
                <input type="month" id="endDate${experienceCount}">
            </div>
            <div class="form-group full-width">
                <label>
                    <input type="checkbox" id="currentJob${experienceCount}" onchange="toggleEndDate(${experienceCount})"> Current Job
                </label>
            </div>
            <div class="form-group full-width">
                <label for="jobDescription${experienceCount}">Job Description *</label>
                <textarea id="jobDescription${experienceCount}" rows="4" placeholder="Describe your responsibilities and achievements" required></textarea>
            </div>
        </div>
        <button class="remove-btn" onclick="removeExperience(${experienceCount})">
            <i class="fas fa-trash"></i> Remove
        </button>
    `;
    
    experienceSection.appendChild(newExperience);
    experienceCount++;
    showNotification('Experience section added!', 'success');
}

// Remove experience section
function removeExperience(index) {
    const experienceItem = document.querySelector(`[data-index="${index}"]`);
    if (experienceItem) {
        experienceItem.remove();
        showNotification('Experience section removed!', 'success');
    }
}

// Add education section
function addEducation() {
    const educationSection = document.getElementById('educationSection');
    const newEducation = document.createElement('div');
    newEducation.className = 'education-item';
    newEducation.setAttribute('data-index', educationCount);
    
    newEducation.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label for="degree${educationCount}">Degree *</label>
                <input type="text" id="degree${educationCount}" placeholder="e.g., Bachelor of Science" required>
            </div>
            <div class="form-group">
                <label for="institution${educationCount}">Institution *</label>
                <input type="text" id="institution${educationCount}" placeholder="e.g., University of Technology" required>
            </div>
            <div class="form-group">
                <label for="gradYear${educationCount}">Graduation Year *</label>
                <input type="number" id="gradYear${educationCount}" placeholder="2023" min="1950" max="2030" required>
            </div>
            <div class="form-group">
                <label for="gpa${educationCount}">GPA (Optional)</label>
                <input type="text" id="gpa${educationCount}" placeholder="e.g., 3.8/4.0">
            </div>
        </div>
        <button class="remove-btn" onclick="removeEducation(${educationCount})">
            <i class="fas fa-trash"></i> Remove
        </button>
    `;
    
    educationSection.appendChild(newEducation);
    educationCount++;
    showNotification('Education section added!', 'success');
}

// Remove education section
function removeEducation(index) {
    const educationItem = document.querySelector(`[data-index="${index}"]`);
    if (educationItem) {
        educationItem.remove();
        showNotification('Education section removed!', 'success');
    }
}

// Add skill
function addSkill() {
    const skillInput = document.getElementById('skillInput');
    const skill = skillInput.value.trim();
    
    if (skill) {
        addSkillTag(skill);
        skillInput.value = '';
        showNotification(`Skill "${skill}" added!`, 'success');
    }
}

// Add skill tag
function addSkillTag(skill) {
    const skillTags = document.getElementById('skillTags');
    const skillTag = document.createElement('span');
    skillTag.className = 'skill-tag';
    skillTag.innerHTML = `${skill} <i class="fas fa-times" onclick="removeSkill(this)"></i>`;
    skillTags.appendChild(skillTag);
}

// Remove skill
function removeSkill(element) {
    element.remove();
    showNotification('Skill removed!', 'success');
}

// Generate resume preview
function generateResumePreview() {
    const data = collectResumeData();
    const preview = document.getElementById('resumePreview');
    
    preview.className = `resume-preview resume-${selectedTemplate}`;
    preview.innerHTML = generateResumeHTML(data, selectedTemplate);
}

// Generate resume HTML for selected template only
function generateResumeHTML(data, template) {
    // You can expand this to have different layouts/styles per template
    // For now, all templates use the same structure, but you can add switch/case for different templates
    return `
        <div class="resume-content">
            <h1>${data.fullName || 'Your Name'}</h1>
            <div class="contact-info">
                ${data.email ? `<p><i class="fas fa-envelope"></i> ${data.email}</p>` : ''}
                ${data.phone ? `<p><i class="fas fa-phone"></i> ${data.phone}</p>` : ''}
                ${data.location ? `<p><i class="fas fa-map-marker-alt"></i> ${data.location}</p>` : ''}
            </div>
            
            ${data.summary ? `
                <div class="resume-section">
                    <h2>Professional Summary</h2>
                    <p>${data.summary}</p>
                </div>
            ` : ''}
            
            ${data.experience.length > 0 ? `
                <div class="resume-section">
                    <h2>Work Experience</h2>
                    ${generateExperienceHTML(data.experience)}
                </div>
            ` : ''}
            
            ${data.education.length > 0 ? `
                <div class="resume-section">
                    <h2>Education</h2>
                    ${generateEducationHTML(data.education)}
                </div>
            ` : ''}
            
            ${data.skills.length > 0 ? `
                <div class="resume-section">
                    <h2>Skills</h2>
                    <div class="skills-list">
                        ${data.skills.map(skill => `<span class="skill-item">${skill}</span>`).join('')}
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}

// Collect resume data
function collectResumeData() {
    const data = {
        fullName: document.getElementById('fullName')?.value || '',
        email: document.getElementById('email')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        location: document.getElementById('location')?.value || '',
        summary: document.getElementById('summary')?.value || '',
        experience: [],
        education: [],
        skills: []
    };
    
    // Collect experience data
    document.querySelectorAll('.experience-item').forEach((item, index) => {
        const experience = {
            jobTitle: document.getElementById(`jobTitle${index}`)?.value || '',
            company: document.getElementById(`company${index}`)?.value || '',
            startDate: document.getElementById(`startDate${index}`)?.value || '',
            endDate: document.getElementById(`endDate${index}`)?.value || '',
            currentJob: document.getElementById(`currentJob${index}`)?.checked || false,
            description: document.getElementById(`jobDescription${index}`)?.value || ''
        };
        if (experience.jobTitle && experience.company) {
            data.experience.push(experience);
        }
    });
    
    // Collect education data
    document.querySelectorAll('.education-item').forEach((item, index) => {
        const education = {
            degree: document.getElementById(`degree${index}`)?.value || '',
            institution: document.getElementById(`institution${index}`)?.value || '',
            gradYear: document.getElementById(`gradYear${index}`)?.value || '',
            gpa: document.getElementById(`gpa${index}`)?.value || ''
        };
        if (education.degree && education.institution) {
            data.education.push(education);
        }
    });
    
    // Collect skills
    document.querySelectorAll('.skill-tag').forEach(tag => {
        const skill = tag.textContent.replace('×', '').trim();
        data.skills.push(skill);
    });
    
    return data;
}

// Generate experience HTML
function generateExperienceHTML(experience) {
    if (experience.length === 0) {
        return '<p>Work experience will appear here...</p>';
    }
    
    return experience.map(exp => `
        <div class="experience-item">
            <h3>${exp.jobTitle}</h3>
            <p class="company">${exp.company}</p>
            <p class="dates">${formatDate(exp.startDate)} - ${exp.currentJob ? 'Present' : formatDate(exp.endDate)}</p>
            <p>${exp.description}</p>
        </div>
    `).join('');
}

// Generate education HTML
function generateEducationHTML(education) {
    if (education.length === 0) {
        return '<p>Education will appear here...</p>';
    }
    
    return education.map(edu => `
        <div class="education-item">
            <h3>${edu.degree}</h3>
            <p class="institution">${edu.institution}</p>
            <p class="dates">${edu.gradYear}${edu.gpa ? ` | GPA: ${edu.gpa}` : ''}</p>
        </div>
    `).join('');
}

// Format date
function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}

// Edit resume
function editResume() {
    currentStep = 1;
    document.querySelectorAll('.step-container').forEach(container => {
        container.classList.remove('active');
    });
    document.getElementById('step1').classList.add('active');
    updateProgress();
    updateNavigationButtons();
    showNotification('You can now edit your resume!', 'success');
}

// Generate resume with AI
function generateResume() {
    document.getElementById('aiModal').style.display = 'flex';
}

// Close modal
function closeModal() {
    document.getElementById('aiModal').style.display = 'none';
}

// Enhance resume with AI
async function enhanceResume() {
    const loading = document.getElementById('aiLoading');
    const options = document.querySelector('.ai-options');
    const enhanceBtn = document.querySelector('.enhance-btn');
    
    loading.style.display = 'block';
    options.style.display = 'none';
    enhanceBtn.disabled = true;
    
    try {
        const data = collectResumeData();
        const options = {
            enhanceSummary: document.getElementById('enhanceSummary').checked,
            enhanceBullets: document.getElementById('enhanceBullets').checked,
            enhanceSkills: document.getElementById('enhanceSkills').checked,
            enhanceSentences: document.getElementById('enhanceSentences').checked
        };
        
        // Simulate AI processing
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Apply AI enhancements
        const enhancedData = await applyAIEnhancements(data, options);
        
        // Update preview
        const preview = document.getElementById('resumePreview');
        preview.innerHTML = generateResumeHTML(enhancedData);
        
        showNotification('Resume enhanced with AI!', 'success');
        closeModal();
        
    } catch (error) {
        console.error('Error enhancing resume:', error);
        showNotification('Error enhancing resume. Please try again.', 'error');
    } finally {
        loading.style.display = 'none';
        options.style.display = 'block';
        enhanceBtn.disabled = false;
    }
}

// Apply AI enhancements
async function applyAIEnhancements(data, options) {
    const enhancedData = { ...data };
    
    if (options.enhanceSummary && data.summary) {
        enhancedData.summary = await enhanceText(data.summary, 'summary');
    }
    
    if (options.enhanceBullets) {
        enhancedData.experience = await Promise.all(
            data.experience.map(async exp => ({
                ...exp,
                description: await enhanceText(exp.description, 'bullet points')
            }))
        );
    }
    
    if (options.enhanceSkills && data.skills.length > 0) {
        const suggestedSkills = await suggestSkillsForRole(data);
        enhancedData.skills = [...new Set([...data.skills, ...suggestedSkills])];
    }
    
    if (options.enhanceSentences) {
        enhancedData.experience = await Promise.all(
            data.experience.map(async exp => ({
                ...exp,
                description: await enhanceText(exp.description, 'sentences')
            }))
        );
    }
    
    return enhancedData;
}

// Enhance text with AI
async function enhanceText(text, type) {
    try {
        const response = await fetch('/api/enhance-text', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text,
                type: type
            })
        });
        
        if (response.ok) {
            const data = await response.json();
            return data.enhancedText;
        }
    } catch (error) {
        console.error('Error enhancing text:', error);
    }
    
    // Fallback enhancement
    return enhanceTextFallback(text, type);
}

// Fallback text enhancement
function enhanceTextFallback(text, type) {
    if (type === 'summary') {
        return text + ' Passionate professional with strong analytical and problem-solving skills.';
    } else if (type === 'bullet points') {
        return text.split('.').map(sentence => {
            if (sentence.trim()) {
                return sentence.trim() + ' resulting in improved efficiency and productivity.';
            }
            return sentence;
        }).join('. ');
    } else if (type === 'sentences') {
        return text.replace(/\./g, ' professionally. ');
    }
    return text;
}

// AI skill suggestions
async function suggestSkills() {
    const jobTitle = document.getElementById('jobTitle0')?.value || '';
    const summary = document.getElementById('summary')?.value || '';
    
    if (!jobTitle && !summary) {
        showNotification('Please add job title or summary for AI skill suggestions', 'warning');
        return;
    }
    
    showNotification('Generating AI skill suggestions...', 'info');
    
    try {
        const response = await fetch('/api/suggest-skills', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                jobTitle: jobTitle,
                summary: summary
            })
        });
        
        if (response.ok) {
            const data = await response.json();
            const skills = data.skills || [];
            
            skills.forEach(skill => {
                addSkillTag(skill);
            });
            
            showNotification(`Added ${skills.length} AI-suggested skills!`, 'success');
        } else {
            // Fallback to mock suggestions
            const mockSkills = getMockSkillSuggestions(jobTitle, summary);
            mockSkills.forEach(skill => {
                addSkillTag(skill);
            });
            showNotification(`Added ${mockSkills.length} suggested skills!`, 'success');
        }
    } catch (error) {
        console.error('Error getting skill suggestions:', error);
        // Fallback to mock suggestions
        const mockSkills = getMockSkillSuggestions(jobTitle, summary);
        mockSkills.forEach(skill => {
            addSkillTag(skill);
        });
        showNotification(`Added ${mockSkills.length} suggested skills!`, 'success');
    }
}

// Mock skill suggestions (fallback)
function getMockSkillSuggestions(jobTitle, summary) {
    const commonSkills = {
        'software engineer': ['JavaScript', 'Python', 'React', 'Node.js', 'Git', 'SQL', 'AWS', 'Docker'],
        'data scientist': ['Python', 'R', 'SQL', 'Machine Learning', 'TensorFlow', 'Pandas', 'NumPy', 'Tableau'],
        'product manager': ['Product Strategy', 'Agile', 'User Research', 'Data Analysis', 'JIRA', 'Figma', 'SQL', 'A/B Testing'],
        'designer': ['Figma', 'Adobe Creative Suite', 'Sketch', 'User Research', 'Prototyping', 'Design Systems', 'Illustration', 'Typography']
    };
    
    const text = (jobTitle + ' ' + summary).toLowerCase();
    
    for (const [role, skills] of Object.entries(commonSkills)) {
        if (text.includes(role)) {
            return skills;
        }
    }
    
    return ['Communication', 'Leadership', 'Problem Solving', 'Team Collaboration', 'Project Management'];
}

// Suggest skills for role
async function suggestSkillsForRole(data) {
    const jobTitle = data.experience[0]?.jobTitle || '';
    return getMockSkillSuggestions(jobTitle, data.summary);
}

// Download resume
function downloadResume() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!isLoggedIn) {
        // Show login prompt if user is not logged in
        showNotification('Please login to download your resume as PDF', 'warning');
        
        // Create login modal
        const loginModal = document.createElement('div');
        loginModal.className = 'modal active';
        loginModal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Login Required</h3>
                    <button class="close-btn" onclick="this.parentNode.parentNode.parentNode.remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <p style="color: white; margin-bottom: 20px;">You need to login to download your resume as PDF and save it for later use.</p>
                <div class="modal-footer">
                    <button class="cancel-btn" onclick="this.parentNode.parentNode.parentNode.remove()">Cancel</button>
                    <button class="enhance-btn" onclick="window.location.href='login.html'">Login Now</button>
                </div>
            </div>
        `;
        document.body.appendChild(loginModal);
        return;
    }
    
    // For logged-in users, implement PDF download
    const resumeContent = document.getElementById('resumePreview').innerHTML;
    const style = `
        <style>
            body { font-family: Arial, sans-serif; color: black; }
            h1, h2, h3, h4, h5, h6 { color: black; }
            p { color: black; }
            .resume-section { margin-bottom: 20px; }
            .resume-section h2 { border-bottom: 1px solid black; padding-bottom: 5px; }
        </style>
    `;
    
    // Create a hidden iframe to generate PDF
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    document.body.appendChild(iframe);
    
    iframe.contentDocument.open();
    iframe.contentDocument.write(`
        <html>
            <head>
                ${style}
            </head>
            <body>
                ${resumeContent}
            </body>
        </html>
    `);
    iframe.contentDocument.close();
    
    // Use setTimeout to ensure content is loaded
    setTimeout(() => {
        iframe.contentWindow.print();
        // Remove the iframe after printing
        setTimeout(() => {
            document.body.removeChild(iframe);
            // Save resume to localStorage for later use
            saveProgress();
            showNotification('Resume saved for later use!', 'success');
        }, 1000);
    }, 500);
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        info: '#17a2b8',
        warning: '#ffc107'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        z-index: 1000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 4000);
}

// Add sparkle animation CSS
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
  @keyframes sparkle {
    0% {
      opacity: 0;
      transform: scale(0);
    }
    50% {
      opacity: 1;
      transform: scale(1);
    }
    100% {
      opacity: 0;
      transform: scale(0);
    }
  }
  
  .remove-btn {
    background: #dc3545;
    color: white;
    border: none;
    padding: 8px 15px;
    border-radius: 20px;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-top: 15px;
    display: flex;
    align-items: center;
    gap: 5px;
  }
  
  .remove-btn:hover {
    background: #c82333;
    transform: translateY(-2px);
  }
  
  .resume-content {
    font-family: 'Segoe UI', sans-serif;
    color: #000000;
  }
  
  .resume-content h1 {
    color: #000000;
    font-size: 2.5rem;
    margin-bottom: 15px;
    border-bottom: 3px solid #ff6b35;
    padding-bottom: 10px;
  }
  
  .contact-info {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
    margin-bottom: 30px;
  }
  
  .contact-info p {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #000000;
  }
  
  .resume-section {
    margin-bottom: 30px;
  }
  
  .resume-section h2 {
    color: #000000;
    font-size: 1.5rem;
    margin-bottom: 15px;
    border-bottom: 2px solid #ff6b35;
    padding-bottom: 5px;
  }
  
  .experience-item, .education-item {
    margin-bottom: 20px;
  }
  
  .experience-item h3, .education-item h3 {
    color: #000000;
    font-size: 1.2rem;
    margin-bottom: 5px;
  }
  
  .company, .institution {
    color: #000000;
    font-weight: 500;
    margin-bottom: 5px;
  }
  
  .date {
    color: #000000;
    font-size: 0.9rem;
    margin-bottom: 10px;
  }
  
  .skills-display {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }
  
  .skill-category h3 {
    color: #000000;
    font-size: 1.1rem;
    margin-bottom: 8px;
  }
  
  .skill-category p {
    color: #000000;
    line-height: 1.6;
  }
`;
document.head.appendChild(sparkleStyle);

// Carousel scroll for template selection
function carouselScroll(direction) {
  const scrollContainer = document.querySelector('.carousel-scroll');
  if (!scrollContainer) return;
  const options = Array.from(scrollContainer.children);
  let selected = scrollContainer.querySelector('.selected');
  let idx = options.findIndex(opt => opt.classList.contains('selected'));
  if (idx === -1) idx = 0;
  let newIdx = idx + direction;
  if (newIdx < 0) newIdx = 0;
  if (newIdx >= options.length) newIdx = options.length - 1;
  options.forEach(opt => opt.classList.remove('selected'));
  options[newIdx].classList.add('selected');
  // Scroll into view if needed
  options[newIdx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  // Also update selectedTemplate variable
  const template = options[newIdx].getAttribute('data-template');
  if (template) selectTemplate(template);
}