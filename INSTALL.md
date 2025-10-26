# 📦 Installazione ERP Kaizen

## Prerequisiti

Prima di iniziare, assicurati di avere installato:

- **Node.js** (v14 o superiore)
- **npm** (v6 o superiore)

### Verifica Installazione

```powershell
node --version
npm --version
```

Se non hai Node.js installato:
👉 [Scarica Node.js](https://nodejs.org/) (Include npm)

---

## 🚀 Installazione Rapida

### 1. Apri PowerShell nella cartella del progetto

```powershell
cd "C:\Users\Utente\Desktop\Art B\ERP"
```

### 2. Installa le dipendenze

```powershell
npm install
```

Questo installerà:
- **serve** - Dev server veloce
- **live-server** - Server con auto-reload
- **prettier** - Code formatter

### 3. Avvia il progetto

```powershell
npm start
```

Il browser si aprirà automaticamente su `http://localhost:3000` 🎉

---

## 📜 Script Disponibili

### Sviluppo

```powershell
# Avvia dev server (raccomandato)
npm start

# Alternativa: dev server con auto-reload
npm run dev:watch

# Preview su porta diversa (8080)
npm run preview
```

### Apertura Diretta

```powershell
# Apri dashboard nel browser predefinito
npm run open:dashboard

# Apri Kanban board
npm run open:kanban
```

### Formattazione Codice

```powershell
# Formatta tutti i file
npm run format

# Controlla formattazione (senza modificare)
npm run format:check
```

---

## 🌐 Accesso al Progetto

Dopo aver eseguito `npm start`, apri nel browser:

- **Dashboard**: http://localhost:3000
- **Kanban**: http://localhost:3000/kanban.html

### Accesso da Altro Dispositivo (Stessa Rete)

1. Trova il tuo IP locale:
   ```powershell
   ipconfig
   ```
   Cerca "Indirizzo IPv4" (es. 192.168.1.100)

2. Apri sul dispositivo mobile:
   ```
   http://192.168.1.100:3000
   ```

---

## 🛠 Configurazione Avanzata

### Cambiare Porta

Modifica `package.json`:

```json
"dev": "serve . -p 8080 -s"
```

### Auto-Apertura Browser

Windows:
```json
"open": "start http://localhost:3000 && npm run dev"
```

Mac/Linux:
```json
"open": "open http://localhost:3000 && npm run dev"
```

---

## 📂 Struttura dopo Installazione

```
ERP/
├── node_modules/          ← Dipendenze npm (creata dopo install)
├── package.json           ← Configurazione npm
├── package-lock.json      ← Lock file dipendenze
├── .prettierrc            ← Config formatter
├── .npmrc                 ← Config npm
├── index.html
├── kanban.html
├── script.js
├── styles/
│   ├── tokens.css
│   ├── components.css
│   ├── layout.css
│   └── kanban.css
└── README.md
```

---

## ❌ Troubleshooting

### Errore: `npm: command not found`

**Soluzione**: Installa Node.js da https://nodejs.org/

### Errore: Permission Denied

**Windows**:
```powershell
# Esegui PowerShell come Amministratore
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**Mac/Linux**:
```bash
sudo npm install
```

### Errore: Porta già in uso

```
Error: listen EADDRINUSE: address already in use :::3000
```

**Soluzione**: Usa una porta diversa
```powershell
npm run preview
# Oppure
serve . -p 4000
```

### Browser non si apre automaticamente

**Soluzione**: Apri manualmente:
```
http://localhost:3000
```

### Hot Reload non funziona

Usa `live-server`:
```powershell
npm run dev:watch
```

---

## 🔥 Hot Reload (Sviluppo Avanzato)

Per avere auto-reload quando modifichi i file:

```powershell
npm run dev:watch
```

Ogni volta che salvi un file HTML/CSS/JS, la pagina si ricarica automaticamente! ⚡

---

## 🧹 Pulizia

### Rimuovere node_modules

```powershell
# Windows
rmdir /s /q node_modules

# Mac/Linux
rm -rf node_modules
```

### Reinstallare tutto

```powershell
rmdir /s /q node_modules
del package-lock.json
npm install
```

---

## 📦 Dipendenze del Progetto

| Pacchetto | Versione | Scopo |
|-----------|----------|-------|
| serve | ^14.2.1 | Dev server veloce e leggero |
| live-server | ^1.2.2 | Server con hot reload |
| prettier | ^3.1.0 | Code formatter |

**Totale dimensione**: ~20MB

---

## 🚀 Build per Produzione

Questo è un prototipo statico, per produzione:

### Opzione 1: Deploy Statico
```powershell
# Puoi fare deploy diretto della cartella su:
# - Vercel (vercel.dev)
# - Netlify (netlify.com)
# - GitHub Pages
# - Surge.sh
```

### Opzione 2: Framework Moderno
Per un'app reale, considera migrazione a:
- React + Vite
- Vue 3 + Vite
- Next.js
- Nuxt.js

---

## 💡 Tips

### 1. Usa npm start sempre
```powershell
npm start
```
È il modo più veloce e standard!

### 2. Modifica e Salva
Con `npm run dev:watch`, vedi le modifiche in tempo reale.

### 3. Formatta Codice
Prima di commit:
```powershell
npm run format
```

### 4. Usa VS Code
Installa estensioni consigliate:
- Live Server
- Prettier
- HTML CSS Support

---

## 🎯 Quick Commands Cheat Sheet

```powershell
# Setup iniziale (una volta sola)
npm install

# Avvia progetto
npm start

# Sviluppo con hot reload
npm run dev:watch

# Formatta codice
npm run format

# Apri file diretto
npm run open:dashboard
npm run open:kanban
```

---

## 📞 Supporto

Problemi con l'installazione?

1. Verifica Node.js installato: `node --version`
2. Verifica npm installato: `npm --version`
3. Prova a reinstallare: `npm install`
4. Controlla la console per errori

---

## ✅ Checklist Installazione

- [ ] Node.js installato (v14+)
- [ ] npm funzionante
- [ ] `npm install` eseguito con successo
- [ ] `npm start` avvia il server
- [ ] Browser apre http://localhost:3000
- [ ] Dashboard visibile e funzionante
- [ ] Keyboard shortcuts funzionanti (Ctrl+K)
- [ ] Dark mode toggle funziona

---

**Pronto per iniziare!** 🚀

Esegui semplicemente:
```powershell
npm install
npm start
```

E il tuo ERP Kaizen sarà live su localhost:3000! 🎉









