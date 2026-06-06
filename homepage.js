let currentUser = null;
let currentUserID = null;
let isMaintenance = false;

// Check admin status
function isAdmin() {
    return currentUser === 'PaulyRoom';
}

// Toggle Maintenance Mode
function toggleMaintenance() {
    if (!isAdmin()) {
        alert('Only PaulyRoom can toggle maintenance!');
        return;
    }
    
    isMaintenance = !isMaintenance;
    const maintenancePage = document.getElementById('maintenancePage');
    const mainContent = document.getElementById('mainContent');
    const navbar = document.querySelector('.navbar');
    const sidebar = document.querySelector('.sidebar');
    
    if (isMaintenance) {
        maintenancePage.style.display = 'flex';
        mainContent.style.display = 'none';
        navbar.style.display = 'none';
        sidebar.style.display = 'none';
    } else {
        maintenancePage.style.display = 'none';
        mainContent.style.display = 'block';
        navbar.style.display = 'flex';
        sidebar.style.display = 'block';
    }
}

// Load pages dynamically
function loadPage(page) {
    const mainContent = document.getElementById('mainContent');
    
    switch(page) {
        case 'home':
            loadHome();
            break;
        case 'profile':
            loadProfile();
            break;
        case 'friends':
            loadFriends();
            break;
        case 'chat':
            loadChat();
            break;
        case 'settings':
            loadSettings();
            break;
        default:
            loadHome();
    }
}

// HOME PAGE
function loadHome() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <div class="featured-section">
            <h2>Welcome to PaulyRoom, ${currentUser}!</h2>
            <p>Explore thousands of experiences created by the community</p>
        </div>
        
        <section class="games-section">
            <h3>Trending Now</h3>
            <div class="games-grid">
                <div class="game-card">
                    <img src="https://via.placeholder.com/150/FF6B35/FFFFFF?text=Adventure" alt="Game 1">
                    <p>Adventure Quest</p>
                </div>
                <div class="game-card">
                    <img src="https://via.placeholder.com/150/FF8E72/FFFFFF?text=Mystery" alt="Game 2">
                    <p>Mystery Manor</p>
                </div>
                <div class="game-card">
                    <img src="https://via.placeholder.com/150/FF6B35/FFFFFF?text=Battle" alt="Game 3">
                    <p>Battle Arena</p>
                </div>
                <div class="game-card">
                    <img src="https://via.placeholder.com/150/FF8E72/FFFFFF?text=Racing" alt="Game 4">
                    <p>Racing Simulator</p>
                </div>
            </div>
        </section>
    `;
}

// PROFILE PAGE
function loadProfile() {
    const mainContent = document.getElementById('mainContent');
    const users = JSON.parse(localStorage.getItem('paulyroom_users')) || {};
    const user = users[currentUser];
    
    mainContent.innerHTML = `
        <div class="profile-container">
            <div class="profile-header">
                <div class="profile-avatar">${user.avatar || '👤'}</div>
                <div class="profile-info">
                    <h2>${currentUser}</h2>
                    <p><strong>Status:</strong> ${user.status || 'Offline'}</p>
                    <p><strong>Member Since:</strong> ${new Date(user.createdAt).toLocaleDateString()}</p>
                    <button class="btn-profile" onclick="editProfile()">Edit Profile</button>
                </div>
            </div>
            
            <div class="profile-stats">
                <div class="stat-box">
                    <h3>${user.level || 1}</h3>
                    <p>Level</p>
                </div>
                <div class="stat-box">
                    <h3>${user.friends ? user.friends.length : 0}</h3>
                    <p>Friends</p>
                </div>
                <div class="stat-box">
                    <h3>100</h3>
                    <p>Games Played</p>
                </div>
            </div>
            
            <h3>About</h3>
            <p>Welcome to ${currentUser}'s profile! Enjoy PaulyRoom and have fun!</p>
        </div>
    `;
}

// FRIENDS PAGE
function loadFriends() {
    const mainContent = document.getElementById('mainContent');
    const users = JSON.parse(localStorage.getItem('paulyroom_users')) || {};
    const user = users[currentUser];
    const friends = user.friends || [];
    
    let friendsHTML = '<div class="friends-container"><h2>Your Friends</h2>';
    
    if (friends.length === 0) {
        friendsHTML += '<p>You have no friends yet. Search for players to add!</p>';
    } else {
        friends.forEach(friendName => {
            const friend = users[friendName];
            if (friend) {
                friendsHTML += `
                    <div class="friend-item">
                        <div class="friend-info">
                            <div class="friend-avatar">${friend.avatar || '👤'}</div>
                            <div>
                                <strong>${friendName}</strong>
                                <p>${friend.status || 'Offline'}</p>
                            </div>
                        </div>
                        <div class="friend-actions">
                            <button onclick="removeFromFriends('${friendName}')">Remove</button>
                            <button onclick="sendMessage('${friendName}')">Chat</button>
                        </div>
                    </div>
                `;
            }
        });
    }
    
    friendsHTML += '</div>';
    mainContent.innerHTML = friendsHTML;
}

// CHAT PAGE
function loadChat() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <div class="chat-container">
            <div class="chat-messages" id="chatMessages"></div>
            <div class="chat-input-box">
                <input type="text" id="chatInput" placeholder="Type your message..." onkeypress="handleChatInput(event)">
                <button onclick="sendChatMessage()">Send</button>
            </div>
        </div>
    `;
    
    loadChatMessages();
}

function loadChatMessages() {
    const chatMessages = document.getElementById('chatMessages');
    const messages = JSON.parse(localStorage.getItem('paulyroom_messages')) || [];
    
    chatMessages.innerHTML = '';
    messages.slice(-50).forEach(msg => {
        const filtered = filterMessage(msg.text);
        chatMessages.innerHTML += `
            <div class="chat-message">
                <div class="username">${msg.username}</div>
                <div>${filtered}</div>
                <div class="timestamp">${new Date(msg.timestamp).toLocaleTimeString()}</div>
            </div>
        `;
    });
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    
    if (!text) return;
    
    const messages = JSON.parse(localStorage.getItem('paulyroom_messages')) || [];
    messages.push({
        username: currentUser,
        text: text,
        timestamp: new Date().toISOString()
    });
    
    localStorage.setItem('paulyroom_messages', JSON.stringify(messages));
    input.value = '';
    loadChatMessages();
}

// SETTINGS PAGE
function loadSettings() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <div class="profile-container">
            <h2>Settings</h2>
            <p>Privacy: Public</p>
            <p>Notifications: On</p>
            <p>Chat: Enabled</p>
            <button class="btn-profile" onclick="logout()">Logout</button>
        </div>
    `;
}

// FRIEND FUNCTIONS
function removeFromFriends(friendName) {
    const users = JSON.parse(localStorage.getItem('paulyroom_users')) || {};
    const user = users[currentUser];
    user.friends = (user.friends || []).filter(f => f !== friendName);
    localStorage.setItem('paulyroom_users', JSON.stringify(users));
    loadFriends();
}

function sendMessage(friendName) {
    alert('Message feature coming soon!');
}

// EDIT PROFILE
function editProfile() {
    alert('Profile editing coming soon!');
}

// PLAYER SEARCH
document.addEventListener('DOMContentLoaded', function() {
    currentUser = localStorage.getItem('paulyroom_currentUser');
    currentUserID = localStorage.getItem('paulyroom_currentUserID');
    
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
    
    // Update username display
    document.getElementById('username').textContent = currentUser;
    
    // Show maintenance button only for admin
    if (isAdmin()) {
        document.getElementById('maintenanceBtn').style.display = 'block';
    }
    
    // Load default page
    loadHome();
    
    // Player search
    const playerSearch = document.getElementById('playerSearch');
    if (playerSearch) {
        playerSearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchPlayers(this.value);
            }
        });
    }
});

// Search Players
function searchPlayers(query) {
    if (!query.trim()) return;
    
    const users = JSON.parse(localStorage.getItem('paulyroom_users')) || {};
    const mainContent = document.getElementById('mainContent');
    const results = Object.keys(users).filter(name => 
        name.toLowerCase().includes(query.toLowerCase())
    );
    
    let html = '<div class="search-results"><h2>Search Results</h2>';
    
    if (results.length === 0) {
        html += '<p>No players found.</p>';
    } else {
        results.forEach(username => {
            const user = users[username];
            html += `
                <div class="player-result">
                    <div class="player-info">
                        <div class="player-avatar">${user.avatar || '👤'}</div>
                        <div>
                            <strong>${username}</strong>
                            <p>Level ${user.level || 1}</p>
                        </div>
                    </div>
                    <div class="player-actions">
                        <button onclick="addFriend('${username}')">Add Friend</button>
                        <button onclick="sendMessage('${username}')">Chat</button>
                    </div>
                </div>
            `;
        });
    }
    
    html += '</div>';
    mainContent.innerHTML = html;
}

// Add Friend
function addFriend(friendName) {
    if (friendName === currentUser) {
        alert("You can't add yourself!");
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('paulyroom_users')) || {};
    const user = users[currentUser];
    
    if (!user.friends) user.friends = [];
    if (user.friends.includes(friendName)) {
        alert('Already friends!');
        return;
    }
    
    user.friends.push(friendName);
    localStorage.setItem('paulyroom_users', JSON.stringify(users));
    alert(`${friendName} added to friends!`);
}