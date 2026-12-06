# Prospector : application web d'aide à la prospection d'entreprises

Prospector est une application web de gestion de la prospection pour Telecom Nancy Services. Elle relie les fiches clients, les interactions, les projets, les intervenants et les jalons.

Le tableau Kanban permet d’ajouter une échéance et de déplacer un jalon entre les colonnes. Le sélecteur de statut et le bouton **Appliquer** permettent le même changement au clavier ou sur écran tactile.

Vous trouverez un guide utilisateur à cette [adresse](./docs/Guide_utilisateur.md).

## Guide d'installation

### 1. Prérequis
- **Docker Engine** et le plugin **Docker Compose** sont installés sur votre machine.
- Le service Docker est démarré (ex: `sudo systemctl start docker`).
- Le port 5432 de votre machine est libre.

### 2. Configuration et Lancement
Ouvrez un terminal à la racine du projet.
Copiez-y successivement les commandes suivantes :

```bash
cp ./app/.env.example ./app/.env

docker compose --env-file ./app/.env up --build
```

Si il semble que la DB n'a pas été correctement créée, lancez la commande suivante pendant que le conteneur est lancé  :
```bash
python3 init_db.py
```

Si vous voulez avoir des données de test, lancez cette commande :
```bash
python3 seed.py
```

Ouvrez maintenant http://127.0.0.1:8000, enjoy!

**Rendez-vous [ici](./docs/Guide_utilisateur.md) pour le manuel utilisateur.**

## Cas particulier : Docker ne fonctionne pas, ou une affiche une erreur d'authetification

Lorsque Docker ne fonctionne pas, voici comment lancer l'application avec Python.

**Pré-requis** : 
- Python 3 est installé
- PostGreSQL installé

Lancez successivement les commandes suivantes

```bash
cp ./app/.env.example ./app/.env

python3 -m venv .venv

source ./.venv/bin/activate

pip install --no-cache-dir -r requirements.txt

createdb prospector

# uniquement au premier lancer !
python3 seed.py # initialise avec des données de test
# ou
python3 init_db.py #initialise sans données de test

python3 app.py
```

Ouvrez maintenant http://127.0.0.1:8000, enjoy!
