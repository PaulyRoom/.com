const firebaseConfig = {
    apiKey: "AIzaSyDemoKeyReplaceMeWithYours",
    authDomain: "paulyroom-demo.firebaseapp.com",
    projectId: "paulyroom-demo",
    storageBucket: "paulyroom-demo.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef123456"
};

if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    const auth = firebase.auth();
    const db = firebase.firestore();
    const rtdb = firebase.database();
    console.log('Firebase initialized successfully!');
}