// Navigation functionality
const protectedSections = new Set(['messages', 'profile'])
const users = JSON.parse(localStorage.getItem('users')) || {}
const CURRENT_USER_KEY = 'currentUser'
const navLinks = document.querySelectorAll('.nav-link')
const sections = document.querySelectorAll('.content-section')
const loginNavLink = document.querySelector('.nav-link[data-section="login"]')
const logoutNavLink = document.getElementById('logout-button')

const isLoggedIn = () => !!localStorage.getItem(CURRENT_USER_KEY)

function updateAuthUI() {
  if (isLoggedIn()) {
    loginNavLink?.classList.add('hidden')
    logoutNavLink?.classList.remove('hidden')
  } else {
    loginNavLink?.classList.remove('hidden')
    logoutNavLink?.classList.add('hidden')
  }
}

// Navigation function
function navigateToSection(targetSection) {
  if (protectedSections.has(targetSection) && !isLoggedIn()) {
    showLoginMessage('Please log in to access this section', 'error')
    targetSection = 'login'
  }

  // Update active nav link
  navLinks.forEach(nav => {
    if (nav.getAttribute('data-section') === targetSection) {
      nav.classList.add('active')
    } else {
      nav.classList.remove('active')
    }
  })
  
  // Show target section, hide others
  sections.forEach(section => section.classList.remove('active-section'))
  document.getElementById(`${targetSection}-section`).classList.add('active-section')
}

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault()
    const targetSection = link.getAttribute('data-section')
    navigateToSection(targetSection)
  })
})

function initLandingButtons() {
  const landingButtons = document.querySelectorAll('.landing-button, .landing-button-secondary')
  landingButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault()
      const targetSection = button.getAttribute('data-section')
      if (targetSection) {
        navigateToSection(targetSection)
      }
    })
  })
}

function showLoginMessage(message = '', type = 'error') {
  const loginMessage = document.getElementById('login-message')
  if (!loginMessage) return
  if (!message) {
    loginMessage.style.display = 'none'
    loginMessage.textContent = ''
    loginMessage.className = 'login-message'
    return
  }
  loginMessage.textContent = message
  loginMessage.className = `login-message ${type}`
  loginMessage.style.display = 'block'
}

function showCreateAccountMessage(message = '', type = 'error') {
  const messageEl = document.getElementById('create-account-message')
  if (!messageEl) return
  if (!message) {
    messageEl.style.display = 'none'
    messageEl.textContent = ''
    messageEl.className = 'login-message'
    return
  }
  messageEl.textContent = message
  messageEl.className = `login-message ${type}`
  messageEl.style.display = 'block'
}

function saveUsers() {
  localStorage.setItem('users', JSON.stringify(users))
}

function initAuth() {
  const loginForm = document.getElementById('login-form')
  const loginEmail = document.getElementById('login-email')
  const loginPassword = document.getElementById('login-password')
  const forgotPasswordButton = document.getElementById('forgot-password-button')
  const createAccountButton = document.getElementById('open-create-account')
  const accountModal = document.getElementById('account-modal')
  const closeAccountModalButton = document.getElementById('close-account-modal')
  const createAccountForm = document.getElementById('create-account-form')

  const openModal = () => {
    if (accountModal) accountModal.classList.add('active')
    showCreateAccountMessage('', 'success')
  }

  const closeModal = () => {
    if (accountModal) accountModal.classList.remove('active')
    createAccountForm?.reset()
    showCreateAccountMessage('', 'success')
  }

  createAccountButton?.addEventListener('click', openModal)
  closeAccountModalButton?.addEventListener('click', closeModal)
  accountModal?.addEventListener('click', (e) => {
    if (e.target === accountModal) {
      closeModal()
    }
  })

  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault()
    const email = loginEmail.value.trim().toLowerCase()
    const password = loginPassword.value.trim()
    if (!email || !password) {
      showLoginMessage('Please enter email and password', 'error')
      return
    }
    if (!users[email] || users[email] !== password) {
      showLoginMessage('Invalid email or password', 'error')
      return
    }
    localStorage.setItem(CURRENT_USER_KEY, email)
    updateAuthUI()
    showLoginMessage('Login successful! Redirecting...', 'success')
    setTimeout(() => navigateToSection('home'), 800)
  })

  forgotPasswordButton?.addEventListener('click', () => {
    const email = loginEmail.value.trim().toLowerCase()
    if (!email) {
      showLoginMessage('Enter your email and try again.', 'error')
      return
    }
    if (!users[email]) {
      showLoginMessage('No account found for that email.', 'error')
      return
    }
    showLoginMessage('Password reset link sent to your email (pretend).', 'success')
  })

  createAccountForm?.addEventListener('submit', (e) => {
    e.preventDefault()
    const email = document.getElementById('create-email').value.trim().toLowerCase()
    const password = document.getElementById('create-password').value.trim()
    const confirm = document.getElementById('confirm-password').value.trim()

    if (!email || !password || !confirm) {
      showCreateAccountMessage('Please complete all fields', 'error')
      return
    }
    if (password !== confirm) {
      showCreateAccountMessage('Passwords do not match', 'error')
      return
    }
    if (users[email]) {
      showCreateAccountMessage('Account already exists for this email', 'error')
      return
    }

    users[email] = password
    saveUsers()
    showCreateAccountMessage('Account created! You can now log in.', 'success')
    setTimeout(() => {
      closeModal()
      loginEmail.value = email
      loginPassword.value = ''
      showLoginMessage('Account created! Please log in.', 'success')
    }, 800)
  })
}

function initLogoutButton() {
  const logoutButton = document.getElementById('logout-button')
  if (!logoutButton) return
  logoutButton.addEventListener('click', (e) => {
    e.preventDefault()
    if (!isLoggedIn()) {
      navigateToSection('login')
      showLoginMessage('You are already logged out.', 'error')
      return
    }
    localStorage.removeItem(CURRENT_USER_KEY)
    updateAuthUI()
    navigateToSection('login')
    showLoginMessage('You have been logged out.', 'success')
  })
}
// ========== CHAT FUNCTIONALITY ==========
const kyleSelectorBtn = document.querySelector('#kyle-selector')
const kellySelectorBtn = document.querySelector('#kelly-selector')
const chatHeader = document.querySelector('.chat-header')
const chatMessages = document.querySelector('.chat-messages')
const chatInputForm = document.querySelector('.chat-input-form')
const chatInput = document.querySelector('.chat-input')
const clearChatBtn = document.querySelector('.clear-chat-button')

// Messages section chat elements
const kyleSelectorBtnMsg = document.querySelector('#kyle-selector-msg')
const kellySelectorBtnMsg = document.querySelector('#kelly-selector-msg')
const chatMessagesMsg = document.querySelector('#messages-chat-messages')
const chatInputFormMsg = document.querySelector('#messages-section .chat-input-form')
const chatInputMsg = document.querySelector('#messages-chat-input')
const clearChatBtnMsg = document.querySelector('#messages-clear-btn')

const messages = JSON.parse(localStorage.getItem('messages')) || []

const createChatMessageElement = (message) => `
  <div class="message ${message.sender === 'Kyle' ? 'blue-bg' : 'gray-bg'}">
  <div class="message-sender">${message.sender}</div>
  <div class="message-text">${message.text}</div>
 <div class="message-timestamp">${message.timestamp}</div>
  </div>
`

let messageSender = 'Kyle'

const updateMessageSender = (name, section = 'home') => {
 messageSender = name
  
  if (section === 'home') {
    if (chatHeader) chatHeader.innerText = `${messageSender} chatting...`
    if (chatInput) chatInput.placeholder = `Type here, ${messageSender}...`
    
    if (name === 'Kyle') {
      if (kyleSelectorBtn) kyleSelectorBtn.classList.add('active-person')
      if (kellySelectorBtn) kellySelectorBtn.classList.remove('active-person')
    }
    if (name === 'Kelly') {
      if (kellySelectorBtn) kellySelectorBtn.classList.add('active-person')
      if (kyleSelectorBtn) kyleSelectorBtn.classList.remove('active-person')
    }
    if (chatInput) chatInput.focus()
  } else {
    const msgHeader = document.querySelector('#messages-section .chat-header')
    if (msgHeader) msgHeader.innerText = `${messageSender} chatting...`
    if (chatInputMsg) chatInputMsg.placeholder = `Type here, ${messageSender}...`
    
    if (name === 'Kyle') {
      if (kyleSelectorBtnMsg) kyleSelectorBtnMsg.classList.add('active-person')
      if (kellySelectorBtnMsg) kellySelectorBtnMsg.classList.remove('active-person')
    }
    if (name === 'Kelly') {
      if (kellySelectorBtnMsg) kellySelectorBtnMsg.classList.add('active-person')
      if (kyleSelectorBtnMsg) kyleSelectorBtnMsg.classList.remove('active-person')
    }
    if (chatInputMsg) chatInputMsg.focus()
  }
}

if (kyleSelectorBtn) kyleSelectorBtn.onclick = () => updateMessageSender('Kyle', 'home')
if (kellySelectorBtn) kellySelectorBtn.onclick = () => updateMessageSender('Kelly', 'home')
if (kyleSelectorBtnMsg) kyleSelectorBtnMsg.onclick = () => updateMessageSender('Kyle', 'messages')
if (kellySelectorBtnMsg) kellySelectorBtnMsg.onclick = () => updateMessageSender('Kelly', 'messages')

const sendMessage = (e, section = 'home') => {
    e.preventDefault()

    const messageText = section === 'home' ? chatInput.value : chatInputMsg.value
    if (!messageText.trim()) return // Don't send empty messages

    const timestamp = new Date().toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true })   
    const message = {
    sender: messageSender,
    text: messageText,
        timestamp,
    }

  // Save message to local storage
  messages.push(message)
  localStorage.setItem('messages', JSON.stringify(messages))

  // Add message to DOM using a more reliable method
  const messageElement = document.createElement('div')
  messageElement.innerHTML = createChatMessageElement(message).trim()
  const messageNode = messageElement.firstElementChild

  if (section === 'home') {
    if (chatMessages && messageNode) {
      chatMessages.appendChild(messageNode)
      chatMessages.scrollTop = chatMessages.scrollHeight
    }
    if (chatInputForm) chatInputForm.reset()
  } else {
    if (chatMessagesMsg && messageNode) {
      chatMessagesMsg.appendChild(messageNode)
      chatMessagesMsg.scrollTop = chatMessagesMsg.scrollHeight
    }
    if (chatInputFormMsg) chatInputFormMsg.reset()
  }
}

if (chatInputForm) chatInputForm.addEventListener('submit', (e) => sendMessage(e, 'home'))
if (chatInputFormMsg) chatInputFormMsg.addEventListener('submit', (e) => sendMessage(e, 'messages'))

if (clearChatBtn) {
  clearChatBtn.addEventListener('click', () => {
    localStorage.removeItem('messages')
    if (chatMessages) chatMessages.innerHTML = ''
    messages.length = 0
  })
}

if (clearChatBtnMsg) {
  clearChatBtnMsg.addEventListener('click', () => {
    localStorage.removeItem('messages')
    if (chatMessagesMsg) chatMessagesMsg.innerHTML = ''
    messages.length = 0
  })
}

// Load messages on page load
window.onload = () => {
  messages.forEach((message) => {
    const messageElement = document.createElement('div')
    messageElement.innerHTML = createChatMessageElement(message).trim()
    const messageNode = messageElement.firstElementChild
    
    if (messageNode) {
      if (chatMessages) {
        chatMessages.appendChild(messageNode.cloneNode(true))
      }
      if (chatMessagesMsg) {
        chatMessagesMsg.appendChild(messageNode.cloneNode(true))
      }
    }
  })
}

// ========== PROFILE FUNCTIONALITY ==========
// Form state
const formData = {
  name: '',
  dob: '',
  height: '',
  likes: '',
  bodyDescription: [],
  lookingFor: [],
  bio: ''
};

// Options for tags
const bodyDescriptionOptions = [
  'curvy',
  'athletic',
  'thin',
  'average',
  'voluptuous',
  'muscular',
  'slim',
  'stocky',
  'plus size',
  'prefer not to say'
];

const lookingForOptions = [
  'Dating',
  'Long-term relationship',
  'Marriage',
  'Not sure yet',
  'Something casual'
];

// Initialize the profile page
function initProfile() {
  // Generate body style tags
  const bodyStyleContainer = document.getElementById('body-style-tags');
  if (bodyStyleContainer) {
    bodyDescriptionOptions.forEach(option => {
      const button = document.createElement('button');
      button.className = 'tag-button';
      button.textContent = option;
      button.addEventListener('click', () => toggleBodyDescription(option, button));
      bodyStyleContainer.appendChild(button);
    });
  }

  // Generate looking for tags
  const lookingForContainer = document.getElementById('looking-for-tags');
  if (lookingForContainer) {
    lookingForOptions.forEach(option => {
      const button = document.createElement('button');
      button.className = 'tag-button';
      button.textContent = option;
      button.addEventListener('click', () => toggleLookingFor(option, button));
      lookingForContainer.appendChild(button);
    });
  }

  // Populate day dropdown (1-31)
  const dobDay = document.getElementById('dob-day');
  if (dobDay) {
    for (let i = 1; i <= 31; i++) {
      const option = document.createElement('option');
      option.value = i.toString().padStart(2, '0');
      option.textContent = i;
      dobDay.appendChild(option);
    }
  }

  // Populate year dropdown (current year down to 1900)
  const dobYear = document.getElementById('dob-year');
  if (dobYear) {
    const currentYear = new Date().getFullYear();
    for (let i = currentYear; i >= 1900; i--) {
      const option = document.createElement('option');
      option.value = i.toString();
      option.textContent = i;
      dobYear.appendChild(option);
    }
  }

  // Function to get DOB from dropdowns in DD/MM/YYYY format
  function getDOBFromDropdowns() {
    const day = document.getElementById('dob-day')?.value || '';
    const month = document.getElementById('dob-month')?.value || '';
    const year = document.getElementById('dob-year')?.value || '';
    if (day && month && year) {
      return `${day}/${month}/${year}`;
    }
    return '';
  }

  // Add event listeners for input fields
  const nameInput = document.getElementById('name');
  const dobDaySelect = document.getElementById('dob-day');
  const dobMonthSelect = document.getElementById('dob-month');
  const dobYearSelect = document.getElementById('dob-year');
  const heightInput = document.getElementById('height');
  const likesInput = document.getElementById('likes');
  const bioInput = document.getElementById('bio');
  const saveButton = document.getElementById('save-button');

  if (nameInput) {
    nameInput.addEventListener('input', (e) => {
      formData.name = e.target.value;
      updateProfilePreview(); // Live update
    });
  }

  // Handle DOB dropdown changes
  if (dobDaySelect) {
    dobDaySelect.addEventListener('change', () => {
      formData.dob = getDOBFromDropdowns();
      updateProfilePreview(); // Live update
    });
  }

  if (dobMonthSelect) {
    dobMonthSelect.addEventListener('change', () => {
      formData.dob = getDOBFromDropdowns();
      updateProfilePreview(); // Live update
    });
  }

  if (dobYearSelect) {
    dobYearSelect.addEventListener('change', () => {
      formData.dob = getDOBFromDropdowns();
      updateProfilePreview(); // Live update
    });
  }

  if (heightInput) {
    heightInput.addEventListener('input', (e) => {
      formData.height = e.target.value;
      updateProfilePreview(); // Live update
    });
  }

  if (likesInput) {
    likesInput.addEventListener('input', (e) => {
      formData.likes = e.target.value;
      updateProfilePreview(); // Live update
    });
  }

  if (bioInput) {
    bioInput.addEventListener('input', (e) => {
      formData.bio = e.target.value;
      updateProfilePreview(); // Live update
    });
  }

  // Save button is now combined - handled in initCombinedSave
}

// Update profile preview in real-time
function updateProfilePreview() {
  // Calculate age and zodiac if DOB is valid
  let age = '';
  let zodiacSign = '';
  
  if (formData.dob && validateDate(formData.dob)) {
    age = calculateAge(formData.dob).toString();
    zodiacSign = getZodiacSign(formData.dob);
  }

  // Update profile preview with current form data
  updateProfile({
    name: formData.name || '',
    age: age,
    zodiacSign: zodiacSign,
    bodyDescription: formData.bodyDescription,
    height: formData.height || '',
    likes: formData.likes || '',
    lookingFor: formData.lookingFor,
    bio: formData.bio || ''
  });
}

// Toggle body description
function toggleBodyDescription(option, button) {
  const index = formData.bodyDescription.indexOf(option);
  if (index > -1) {
    formData.bodyDescription.splice(index, 1);
    button.classList.remove('active');
  } else {
    formData.bodyDescription.push(option);
    button.classList.add('active');
  }
  // Update preview in real-time
  updateProfilePreview();
}

// Toggle looking for
function toggleLookingFor(option, button) {
  const index = formData.lookingFor.indexOf(option);
  if (index > -1) {
    formData.lookingFor.splice(index, 1);
    button.classList.remove('active');
  } else {
    formData.lookingFor.push(option);
    button.classList.add('active');
  }
  // Update preview in real-time
  updateProfilePreview();
}

// Calculate age from date of birth
function calculateAge(dob) {
  const [day, month, year] = dob.split('/').map(Number);
  const birthDate = new Date(year, month - 1, day);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

// Get zodiac sign from date of birth
function getZodiacSign(dob) {
  const [day, month] = dob.split('/').map(Number);
  
  const signs = [
    { sign: 'Capricorn', start: [12, 22], end: [1, 19] },
    { sign: 'Aquarius', start: [1, 20], end: [2, 18] },
    { sign: 'Pisces', start: [2, 19], end: [3, 20] },
    { sign: 'Aries', start: [3, 21], end: [4, 19] },
    { sign: 'Taurus', start: [4, 20], end: [5, 20] },
    { sign: 'Gemini', start: [5, 21], end: [6, 20] },
    { sign: 'Cancer', start: [6, 21], end: [7, 22] },
    { sign: 'Leo', start: [7, 23], end: [8, 22] },
    { sign: 'Virgo', start: [8, 23], end: [9, 22] },
    { sign: 'Libra', start: [9, 23], end: [10, 22] },
    { sign: 'Scorpio', start: [10, 23], end: [11, 21] },
    { sign: 'Sagittarius', start: [11, 22], end: [12, 21] }
  ];

  for (const { sign, start, end } of signs) {
    if (
      (month === start[0] && day >= start[1]) ||
      (month === end[0] && day <= end[1])
    ) {
      return sign;
    }
  }
  
  return 'Capricorn';
}

// Validate date format
function validateDate(dob) {
  const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
  const match = dob.match(dateRegex);
  
  if (!match) return false;
  
  const day = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const year = parseInt(match[3], 10);
  
  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 31) return false;
  if (year < 1900 || year > new Date().getFullYear()) return false;
  
  // Check if the date is valid (e.g., no Feb 31)
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return false;
  }
  
  return true;
}

// Show error message
function showError(message) {
  const errorDiv = document.getElementById('error-message');
  if (errorDiv) {
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
  }
}

// Hide error message
function hideError() {
  const errorDiv = document.getElementById('error-message');
  if (errorDiv) {
    errorDiv.style.display = 'none';
  }
}

// Handle save button click
function handleSave() {
  hideError();

  if (!formData.name || !formData.dob) {
    showError('Please fill in Name and Date of Birth');
    return;
  }

  if (!validateDate(formData.dob)) {
    showError('Invalid date format. Please use DD/MM/YYYY (e.g., 15/03/1990)');
    return;
  }

  const age = calculateAge(formData.dob);
  const zodiacSign = getZodiacSign(formData.dob);

  updateProfile({
    name: formData.name,
    age: age.toString(),
    zodiacSign: zodiacSign,
    bodyDescription: formData.bodyDescription,
    height: formData.height,
    likes: formData.likes,
    lookingFor: formData.lookingFor,
    bio: formData.bio
  });
}

// Update profile display
function updateProfile(profileData) {
  const profileDisplay = document.getElementById('profile-display');
  if (!profileDisplay) return;
  
  profileDisplay.innerHTML = '';

  // Helper function to create profile field
  function createField(label, value) {
    const fieldDiv = document.createElement('div');
    fieldDiv.className = 'profile-field';
    
    const labelSpan = document.createElement('span');
    labelSpan.className = 'profile-field-label';
    labelSpan.textContent = label + ':';
    
    const valueDiv = document.createElement('div');
    valueDiv.className = 'profile-field-value';
    valueDiv.textContent = value;
    
    fieldDiv.appendChild(labelSpan);
    fieldDiv.appendChild(valueDiv);
    
    return fieldDiv;
  }

  // Helper function to create divider
  function createDivider() {
    const divider = document.createElement('div');
    divider.className = 'profile-divider';
    return divider;
  }

  // Name (only show if filled)
  if (profileData.name) {
    profileDisplay.appendChild(createField('Name', profileData.name));
    profileDisplay.appendChild(createDivider());
  }

  // Age (only show if DOB was valid and age was calculated)
  if (profileData.age) {
    profileDisplay.appendChild(createField('Age', profileData.age));
    profileDisplay.appendChild(createDivider());
  }

  // Zodiac Sign (only show if DOB was valid and zodiac was calculated)
  if (profileData.zodiacSign) {
    profileDisplay.appendChild(createField('Zodiac Sign', profileData.zodiacSign));
  }

  // Body Description
  if (profileData.bodyDescription.length > 0) {
    profileDisplay.appendChild(createDivider());
    profileDisplay.appendChild(createField('Body Style', profileData.bodyDescription.join(', ')));
  }

  // Height
  if (profileData.height) {
    profileDisplay.appendChild(createDivider());
    profileDisplay.appendChild(createField('Height', profileData.height));
  }

  // Likes
  if (profileData.likes) {
    profileDisplay.appendChild(createDivider());
    profileDisplay.appendChild(createField('Likes', profileData.likes));
  }

  // Looking For
  if (profileData.lookingFor.length > 0) {
    profileDisplay.appendChild(createDivider());
    profileDisplay.appendChild(createField('Looking For', profileData.lookingFor.join(', ')));
  }

  // Bio
  if (profileData.bio) {
    profileDisplay.appendChild(createDivider());
    profileDisplay.appendChild(createField('Bio', profileData.bio));
  }
}

// ========== FILTERS FUNCTIONALITY ==========
function initFilters() {
  const whoAll = document.getElementById("whoAll");
  const whoMen = document.getElementById("whoMen");
  const whoWomen = document.getElementById("whoWomen");
  const whoNB = document.getElementById("whoNB");
  const whoError = document.getElementById("whoError");

  if (!whoAll || !whoMen || !whoWomen || !whoNB || !whoError) return;

  function checkWhoSelected() {
    if (whoMen.checked || whoWomen.checked || whoNB.checked) {
      whoError.style.display = "none";
    } else {
      whoError.style.display = "block";
    }
  }

  if (whoAll) {
    whoAll.onclick = function () {
      if (whoAll.checked == true) {
        whoMen.checked = true;
        whoWomen.checked = true;
        whoNB.checked = true;
        whoError.style.display = "none";
      } else {
        checkWhoSelected();
      }
    };
  }

  if (whoMen) {
    whoMen.onclick = function () {
      if (whoMen.checked == false) { whoAll.checked = false; }
      checkWhoSelected();
    };
  }

  if (whoWomen) {
    whoWomen.onclick = function () {
      if (whoWomen.checked == false) { whoAll.checked = false; }
      checkWhoSelected();
    };
  }

  if (whoNB) {
    whoNB.onclick = function () {
      if (whoNB.checked == false) { whoAll.checked = false; }
      checkWhoSelected();
    };
  }

  const ageMin = document.getElementById("ageMin");
  const ageMax = document.getElementById("ageMax");
  const ageText = document.getElementById("ageText");

  function updateAge() {
    if (ageMin && ageMax && ageText) {
      if (ageMin.value > ageMax.value) {
        ageMin.value = ageMax.value;
      }
      ageText.innerHTML = "Between " + ageMin.value + " and " + ageMax.value;
    }
  }

  if (ageMin) ageMin.oninput = updateAge;
  if (ageMax) ageMax.oninput = updateAge;

  const distance = document.getElementById("distance");
  const distText = document.getElementById("distText");

  function updateDist() {
    if (distance && distText) {
      distText.innerHTML = "Within " + distance.value + " km";
    }
  }

  if (distance) distance.oninput = updateDist;

  // Apply button is now combined - handled in initCombinedSave
}

// Clear profile form fields and selections
function clearProfileForm() {
  // Clear text inputs
  const nameInput = document.getElementById('name');
  const dobDay = document.getElementById('dob-day');
  const dobMonth = document.getElementById('dob-month');
  const dobYear = document.getElementById('dob-year');
  const heightInput = document.getElementById('height');
  const likesInput = document.getElementById('likes');
  const bioInput = document.getElementById('bio');

  if (nameInput) nameInput.value = '';
  if (dobDay) dobDay.value = '';
  if (dobMonth) dobMonth.value = '';
  if (dobYear) dobYear.value = '';
  if (heightInput) heightInput.value = '';
  if (likesInput) likesInput.value = '';
  if (bioInput) bioInput.value = '';

  // Clear selected tag buttons
  const bodyStyleButtons = document.querySelectorAll('#body-style-tags .tag-button');
  bodyStyleButtons.forEach(button => {
    button.classList.remove('active');
  });

  const lookingForButtons = document.querySelectorAll('#looking-for-tags .tag-button');
  lookingForButtons.forEach(button => {
    button.classList.remove('active');
  });

  // Reset formData
  formData.name = '';
  formData.dob = '';
  formData.height = '';
  formData.likes = '';
  formData.bio = '';
  formData.bodyDescription = [];
  formData.lookingFor = [];
}

// ========== COMBINED SAVE FUNCTIONALITY ==========
function initCombinedSave() {
  const saveAllButton = document.getElementById('save-all-button');
  if (!saveAllButton) return;

  saveAllButton.addEventListener('click', () => {
    // First validate and save profile
    const profileError = validateAndSaveProfile();
    if (profileError) {
      return; // Stop if profile validation fails
    }

    // Then validate and save filters
    const filterError = validateAndSaveFilters();
    if (filterError) {
      return; // Stop if filter validation fails
    }

    // If both validations pass, show success message
    alert('Profile and Filters saved successfully!');
  });
}

function validateAndSaveProfile() {
  hideError();

  if (!formData.name || !formData.dob) {
    showError('Please fill in Name and Date of Birth');
    return 'error';
  }

  if (!validateDate(formData.dob)) {
    showError('Invalid date format. Please use DD/MM/YYYY (e.g., 15/03/1990)');
    return 'error';
  }

  const age = calculateAge(formData.dob);
  const zodiacSign = getZodiacSign(formData.dob);

  updateProfile({
    name: formData.name,
    age: age.toString(),
    zodiacSign: zodiacSign,
    bodyDescription: formData.bodyDescription,
    height: formData.height,
    likes: formData.likes,
    lookingFor: formData.lookingFor,
    bio: formData.bio
  });

  // Save profile to localStorage
  const profileData = {
    name: formData.name,
    dob: formData.dob,
    age: age.toString(),
    zodiacSign: zodiacSign,
    height: formData.height,
    likes: formData.likes,
    bodyDescription: formData.bodyDescription,
    lookingFor: formData.lookingFor,
    bio: formData.bio
  };
  localStorage.setItem('profile', JSON.stringify(profileData));

  return null; // No error
}

function validateAndSaveFilters() {
  const whoMen = document.getElementById("whoMen");
  const whoWomen = document.getElementById("whoWomen");
  const whoNB = document.getElementById("whoNB");
  const whoError = document.getElementById("whoError");

  if (!whoMen || !whoWomen || !whoNB || !whoError) return null;

  // Validate "who" selection
  if (whoMen.checked == false && whoWomen.checked == false && whoNB.checked == false) {
    whoError.style.display = "block";
    return 'error';
  }

  whoError.style.display = "none";

  // Collect all filter data
  const ageMin = document.getElementById("ageMin");
  const ageMax = document.getElementById("ageMax");
  const ageFlex = document.getElementById("ageFlex");
  const distance = document.getElementById("distance");
  const ed1 = document.getElementById("ed1");
  const ed2 = document.getElementById("ed2");
  const ed3 = document.getElementById("ed3");
  const ed4 = document.getElementById("ed4");
  const ed5 = document.getElementById("ed5");
  const whoAll = document.getElementById("whoAll");

  const filterData = {
    who: {
      all: whoAll ? whoAll.checked : false,
      men: whoMen ? whoMen.checked : false,
      women: whoWomen ? whoWomen.checked : false,
      nonbinary: whoNB ? whoNB.checked : false
    },
    age: {
      min: ageMin ? parseInt(ageMin.value) : 18,
      max: ageMax ? parseInt(ageMax.value) : 50,
      flex: ageFlex ? ageFlex.checked : false
    },
    distance: distance ? parseInt(distance.value) : 30,
    education: {
      highSchool: ed1 ? ed1.checked : false,
      college: ed2 ? ed2.checked : false,
      undergraduate: ed3 ? ed3.checked : false,
      postgraduate: ed4 ? ed4.checked : false,
      phd: ed5 ? ed5.checked : false
    }
  };

  // Save filters to localStorage
  localStorage.setItem('filters', JSON.stringify(filterData));

  return null; // No error
}

// Load and populate saved profile into form fields
function loadSavedProfile() {
  const savedProfile = localStorage.getItem('profile');
  if (savedProfile) {
    try {
      const profileData = JSON.parse(savedProfile);
      
      // Populate text input fields
      const nameInput = document.getElementById('name');
      const heightInput = document.getElementById('height');
      const likesInput = document.getElementById('likes');
      const bioInput = document.getElementById('bio');
      
      if (nameInput && profileData.name) {
        nameInput.value = profileData.name;
        formData.name = profileData.name;
      }
      
      // Populate DOB dropdowns
      if (profileData.dob) {
        const dobParts = profileData.dob.split('/');
        if (dobParts.length === 3) {
          const daySelect = document.getElementById('dob-day');
          const monthSelect = document.getElementById('dob-month');
          const yearSelect = document.getElementById('dob-year');
          
          if (daySelect) daySelect.value = dobParts[0];
          if (monthSelect) monthSelect.value = dobParts[1];
          if (yearSelect) yearSelect.value = dobParts[2];
          
          formData.dob = profileData.dob;
        }
      }
      
      if (heightInput && profileData.height) {
        heightInput.value = profileData.height;
        formData.height = profileData.height;
      }
      
      if (likesInput && profileData.likes) {
        likesInput.value = profileData.likes;
        formData.likes = profileData.likes;
      }
      
      if (bioInput && profileData.bio) {
        bioInput.value = profileData.bio;
        formData.bio = profileData.bio;
      }
      
      // Restore selected body style tags
      if (profileData.bodyDescription && Array.isArray(profileData.bodyDescription)) {
        formData.bodyDescription = [...profileData.bodyDescription];
        profileData.bodyDescription.forEach(option => {
          const buttons = document.querySelectorAll('#body-style-tags .tag-button');
          buttons.forEach(button => {
            if (button.textContent === option) {
              button.classList.add('active');
            }
          });
        });
      }
      
      // Restore selected looking for tags
      if (profileData.lookingFor && Array.isArray(profileData.lookingFor)) {
        formData.lookingFor = [...profileData.lookingFor];
        profileData.lookingFor.forEach(option => {
          const buttons = document.querySelectorAll('#looking-for-tags .tag-button');
          buttons.forEach(button => {
            if (button.textContent === option) {
              button.classList.add('active');
            }
          });
        });
      }
      
      // Display the saved profile in the preview
      updateProfile({
        name: profileData.name || '',
        age: profileData.age || '',
        zodiacSign: profileData.zodiacSign || '',
        bodyDescription: profileData.bodyDescription || [],
        height: profileData.height || '',
        likes: profileData.likes || '',
        lookingFor: profileData.lookingFor || [],
        bio: profileData.bio || ''
      });
    } catch (e) {
      console.error('Error loading saved profile:', e);
    }
  }
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initLandingButtons();
  initAuth();
  initLogoutButton();
  initProfile();
  initFilters();
  initCombinedSave();
  loadSavedProfile(); // Load and populate saved profile into form fields
  updateAuthUI();
});
