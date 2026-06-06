# PaulyRoom Website

## Complete Website with Profile System, Friend System, Global Chat, and Admin Maintenance Mode

### Features

✅ **User Authentication**
- Sign up with email and password
- Login system
- User profiles with avatars and stats

✅ **Profile System**
- User profile pages
- Level system
- Friend count display
- Member since date

✅ **Friend System**
- Add/remove friends
- View friends list
- See friend status (Online/Offline)

✅ **Player Search**
- Search for players by username
- View player profiles
- Add friends from search results

✅ **Global Chat**
- Real-time chat for all users
- Chat message filtering (profanity filter)
- Message timestamps
- Display last 50 messages

✅ **Admin Maintenance Mode**
- Admin-only feature (Username: PaulyRoom)
- Toggle maintenance page on/off
- Orange background with bouncing 😊 emoji heads
- Professional maintenance message

✅ **2017 Roblox/Rec Room Styling**
- Orange (#FF6B35) and Green (#2D5016) theme
- Classic Roblox UI feel
- Smooth animations and transitions
- Bold borders and shadows
- Fully responsive design

### Files Included

1. **index.html** - Login page
2. **signup.html** - Sign up page
3. **homepage.html** - Main dashboard
4. **styles.css** - All styling (2017 Roblox theme)
5. **auth.js** - Authentication and chat filter
6. **homepage.js** - Profile, chat, friends, search functionality
7. **date-picker.js** - Date selection for signup
8. **firebase-config.js** - Firebase configuration (optional)
9. **README.md** - This file

### How to Use

1. **Download all files** from the repository
2. **Open index.html** in your web browser
3. **Sign up** with a new account
4. **Login** with your credentials
5. **Explore features**:
   - View your profile (Profile button)
   - Search for other players (Search box)
   - Add friends
   - Chat globally
   - View friends list

### Test Accounts

**Admin Account:**
- Username: `PaulyRoom`
- Password: `PaulyRoom123`

(Admin can toggle maintenance mode with the MAINTENANCE button)

### Admin Maintenance Mode

When logged in as "PaulyRoom":
1. Click the **MAINTENANCE** button in the top-right
2. The site turns orange with bouncing emoji heads
3. Click again to turn off maintenance mode

### Data Storage

All user data is stored in browser's localStorage. For production:
- Replace with Firebase Firestore
- Add proper authentication
- Use real-time database for global chat

### Customization

- **Colors:** Edit colors in `styles.css`
- **Banned words:** Add to bannedWords array in `auth.js`
- **Admin username:** Change in `homepage.js` (isAdmin function)
- **Games:** Edit in `homepage.js` (loadHome function)

### Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers

### License

Free to use and modify!
