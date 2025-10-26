const usernameInput = document.getElementById('username');
const goButton = document.getElementById('goButton');
const errorDiv = document.getElementById('error');
const errorText = errorDiv.querySelector('.error-text');

function showError(message) {
    errorText.textContent = message;
    errorDiv.classList.add('show');
}

function hideError() {
    errorDiv.classList.remove('show');
}

function cleanUsername(username) {
    return username.trim().replace(/^@/, '');
}

function isValidUsername(username) {
    const regex = /^[a-zA-Z0-9._]{1,30}$/;
    return regex.test(username);
}

function navigateToProfile(username) {
    const cleanedUsername = cleanUsername(username);
    
    if (!cleanedUsername) {
        showError('Please enter a username!');
        return;
    }
    
    if (!isValidUsername(cleanedUsername)) {
        showError('Invalid username! Use only letters, numbers, . and _');
        return;
    }
    
    const instagramUrl = `https://www.instagram.com/${cleanedUsername}/`;
    chrome.tabs.create({ url: instagramUrl });
    window.close();
}

goButton.addEventListener('click', () => {
    hideError();
    navigateToProfile(usernameInput.value);
});

usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        hideError();
        navigateToProfile(usernameInput.value);
    }
});

usernameInput.addEventListener('input', hideError);

usernameInput.focus();