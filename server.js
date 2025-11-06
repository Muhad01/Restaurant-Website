const express = require('express');
const bodyParser = require('body-parser');
const admin = require('firebase-admin');
const app = express();
const port = 3000;

app.use(bodyParser.json());

// Initialize Firebase Admin SDK
const serviceAccount = require('./path/to/serviceAccountKey.json');
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: 'https://<your-database-name>.firebaseio.com'
});

const db = admin.firestore();

// Get all menu items
app.get('/api/menu', async (req, res) => {
    try {
        const snapshot = await db.collection('menu_items').get();
        const menuItems = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json({ data: menuItems });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add a new menu item
app.post('/api/menu', async (req, res) => {
    try {
        const { name, description, price } = req.body;
        const docRef = await db.collection('menu_items').add({ name, description, price });
        res.json({ id: docRef.id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});
