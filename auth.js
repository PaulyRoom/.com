const bannedWords = ['badword1', 'badword2', 'badword3'];

function filterMessage(message) {
    let filtered = message;
    bannedWords.forEach(word => {
        const regex = new RegExp(word, 'gi');
        filtered = filtered.replace(regex, '*'.repeat(word.length));
    });
    return filtered;
}

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        
        try {
            const users = JSON.parse(localStorage.getItem('paulyroom_users')) || {};
            if (users[username] && users[username].password === password) {
                localStorage.setItem('paulyroom_currentUser', username);
                localStorage.setItem('paulyroom_currentUserID', users[username].id);
                alert('Login successful! Welcome back, ' + username);
                window.location.href = 'homepage.html';
            } else {
                alert('Invalid username or password!');
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('Login failed: ' + error.message);
        }
    });
}

const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('signupUsername').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const agreeTerms = document.getElementById('agreeTerms').checked;
        
        if (password.length < 8) {
            alert('Password must be at least 8 characters long!');
            return;
        }
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        if (!agreeTerms) {
            alert('You must agree to the terms and conditions!');
            return;
        }
        
        try {
            const users = JSON.parse(localStorage.getItem('paulyroom_users')) || {};
            if (username in users) {
                alert('Username already exists!');
                return;
            }
            
            const userID = 'user_' + Date.now();
            users[username] = {
                id: userID,
                password: password,
                email: email,
                username: username,
                createdAt: new Date().toISOString(),
                avatar: '👤',
                level: 1,
                friends: [],
                status: 'Online'
            };
            
            localStorage.setItem('paulyroom_users', JSON.stringify(users));
            localStorage.setItem('paulyroom_currentUser', username);
            localStorage.setItem('paulyroom_currentUserID', userID);
            alert('Account created! Welcome to PaulyRoom, ' + username + '!');
            window.location.href = 'homepage.html';
        } catch (error) {
            console.error('Signup error:', error);
            alert('Signup failed: ' + error.message);
        }
    });
}

function logout() {
    localStorage.removeItem('paulyroom_currentUser');
    localStorage.removeItem('paulyroom_currentUserID');
    alert('You have been logged out.');
    window.location.href = 'index.html';
}