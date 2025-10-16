const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(".")); // pour servir index.html

// Création de la base SQLite
const db = new sqlite3.Database("data.db");

// Création de la table si elle n'existe pas
db.run(`
CREATE TABLE IF NOT EXISTS compteur (
    id INTEGER PRIMARY KEY,
    count INTEGER
)`);

// Initialisation si vide
db.get("SELECT * FROM compteur WHERE id = 1", (err, row) => {
    if (!row) db.run("INSERT INTO compteur (id, count) VALUES (1,0)");
});

// Récupérer le compteur
app.get("/compteur", (req,res) => {
    db.get("SELECT count FROM compteur WHERE id = 1", (err,row) => {
        if(err) return res.status(500).send(err);
        res.json({count: row.count});
    });
});

// Incrémenter le compteur
app.post("/increment", (req,res) => {
    db.run("UPDATE compteur SET count = count + 1 WHERE id = 1", function(err){
        if(err) return res.status(500).send(err);
        db.get("SELECT count FROM compteur WHERE id = 1", (err,row)=>{
            if(err) return res.status(500).send(err);
            res.json({count: row.count});
        });
    });
});

app.listen(PORT, '0.0.0.0', ()=>console.log(`Server running on port ${PORT}`));
