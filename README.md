# Miroir — version Next.js

## Lancer en local
    npm install
    npm run dev        # http://localhost:3000

## Déployer sur un serveur (Node 20+)
    npm install
    npm run build
    npm start          # port 3000, ou PORT=8080 npm start

Option Docker :
    docker build -t miroir .
    docker run -p 3000:3000 miroir

Option standalone (sans node_modules sur le serveur) : après `npm run build`, copier
`.next/standalone`, `.next/static` (dans `.next/static`) et `public`, puis `node server.js`.

## Notes
- Les réponses sont gardées dans le sessionStorage de l'onglet (aucune base de données).
- Tests : `npm test`.
