// const express = require("express");
// const app = express();
// const path = require("path");
// const MongoClient = require("mongodb").MongoClient;

// const PORT = 5050;
// app.use(express.urlencoded({ extended: true }));
// app.use(express.static("public"));

// const MONGO_URL = "mongodb://admin:qwerty@localhost:27017";
// const client = new MongoClient(MONGO_URL);

// //GET all users
// app.get("/getUsers", async (req, res) => {
//     await client.connect(URL);
//     console.log('Connected successfully to server');

//     const db = client.db("UsersDB");
//     const data = await db.collection('Users').find({}).toArray();
    
//     client.close();
//     res.send(data);
// });

// //POST new user
// app.post("/addUser", async (req, res) => {
//     const userObj = req.body;
//     console.log(req.body);
//     await client.connect(URL);
//     console.log('Connected successfully to server');

//     const db = client.db("UsersDB");
//     const data = await db.collection('Users').insertOne(userObj);
//     console.log(data);
//     console.log("data inserted in DB");
//     client.close();
// });


// app.listen(PORT, () => {
//     console.log(`server running on port ${PORT}`);
// });







const express = require("express");
const app = express();
const { MongoClient } = require("mongodb");

const PORT = 5050;
app.use(express.json()); // Parses JSON payloads
app.use(express.urlencoded({ extended: true })); // Parses form payloads
app.use(express.static("public"));

const MONGO_URL = "mongodb://admin:qwerty@localhost:27017";
const client = new MongoClient(MONGO_URL);

let db;

async function startServer() {
    await client.connect();
    console.log("Connected successfully to MongoDB");
    db = client.db("UsersDB"); // Matches the database in Mongo Express

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

// GET all users
app.get("/getUsers", async (req, res) => {
    try {
        const data = await db.collection("Users").find({}).toArray();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST new user
app.post("/addUser", async (req, res) => {
    try {
        const userObj = req.body;
        console.log("Received:", userObj);

        const result = await db.collection("Users").insertOne(userObj);
        console.log("Data inserted in DB:", result);

        res.status(201).json({ message: "User added", id: result.insertedId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

startServer();