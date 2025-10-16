Bouton Magique – Projet Web avec Base de Données

Description

Bouton Magique est un petit projet web simple qui combine un frontend, un backend Node.js et une base de données SQLite.

Fonctionnalités :

Un bouton qui affiche une phrase.

La phrase change de couleur à chaque clic.

Chaque clic incrémente un compteur stocké dans la base de données.

Le compteur est persistant grâce à SQLite.

Technologies utilisées

Frontend : HTML, CSS, JavaScript

Backend : Node.js avec Express

Base de données : SQLite

Autres modules : cors, sqlite3

Installation et setup

installer git : 

```bash
yum install git-all
```

Cloner le projet

```bash
git clone <URL_DU_PROJET>
cd <NOM_DU_PROJET>
```

Installer les dépendances

npm install


Lancer le serveur

node server.js


Ouvrir le site dans le navigateur

http://ip_de_la_vm:3000

Structure du projet
/bouton-magique
│
├─ index.html      # Frontend
├─ server.js       # Backend Node.js
├─ package.json    # Dépendances Node.js
└─ data.db         # Base de données SQLite

Fonctionnement

L’utilisateur clique sur le bouton “Clique-moi !”

Le frontend envoie une requête POST à /increment.

Le backend incrémente le compteur dans SQLite.

Le frontend récupère la nouvelle valeur et met à jour l’affichage.

La phrase change de couleur à chaque clic.

Visualiser la base de données

En ligne de commande :

sqlite3 data.db
.tables
SELECT * FROM compteur;
.quit