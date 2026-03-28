const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// 1. Database Connection
mongoose.connect('mongodb://localhost:27017/startupHubDB')
    .then(() => console.log("✅ Database Connected!"))
    .catch(err => console.log("❌ DB Error: ", err));

// 2. Data Models
const User = mongoose.model('User', { name: String, email: String, pass: String });
const Idea = mongoose.model('Idea', { owner: String, title: String, desc: String, cost: String, investor: String, funding: String });

// 3. API Routes
app.post('/api/register', async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.send({ message: "Registered" });
});

app.post('/api/login', async (req, res) => {
    const user = await User.findOne({ email: req.body.email, pass: req.body.pass });
    if (user) res.send(user);
    else res.status(401).send("Invalid");
});

app.get('/api/ideas', async (req, res) => {
    const ideas = await Idea.find();
    res.json(ideas);
});

app.post('/api/ideas', async (req, res) => {
    const idea = new Idea({
        ...req.body,
        investor: "Angel Capital Group", // Matching logic placeholder
        funding: "$500,000"
    });
    await idea.save();
    res.send(idea);
});

app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));