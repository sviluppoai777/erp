# 🔥 Firebase Setup Guide - ERP Kaizen

## 📋 Prerequisiti

1. **Account Google** - Necessario per Firebase Console
2. **Node.js** (opzionale) - Per Firebase CLI
3. **Browser moderno** - Per ES6 modules

## 🚀 Setup Firebase Project

### 1. Crea un Progetto Firebase

1. Vai su [Firebase Console](https://console.firebase.google.com/)
2. Clicca "Crea un progetto"
3. Inserisci nome: `erp-kaizen` (o il nome che preferisci)
4. Abilita Google Analytics (opzionale)
5. Clicca "Crea progetto"

### 2. Abilita i Servizi

#### Authentication
1. Nel menu laterale, clicca "Authentication"
2. Clicca "Inizia"
3. Vai su "Sign-in method"
4. Abilita "Email/Password"
5. Clicca "Salva"

#### Firestore Database
1. Nel menu laterale, clicca "Firestore Database"
2. Clicca "Crea database"
3. Scegli "Inizia in modalità test" (per ora)
4. Scegli una location (es. europe-west1)
5. Clicca "Fine"

#### Storage
1. Nel menu laterale, clicca "Storage"
2. Clicca "Inizia"
3. Scegli "Inizia in modalità test"
4. Scegli una location
5. Clicca "Fine"

#### Hosting
1. Nel menu laterale, clicca "Hosting"
2. Clicca "Inizia"
3. Segui le istruzioni per il setup

### 3. Configurazione Web App

1. Nel menu laterale, clicca "Project settings" (icona ingranaggio)
2. Scorri verso il basso fino a "Le tue app"
3. Clicca "Web" (icona `</>`)
4. Inserisci nome app: `erp-kaizen-web`
5. Clicca "Registra app"
6. **COPIA LA CONFIGURAZIONE** che appare

### 4. Aggiorna la Configurazione

Sostituisci la configurazione Firebase nei file HTML:

```javascript
const firebaseConfig = {
    apiKey: "AIzaSyC...", // La tua API key
    authDomain: "erp-kaizen-12345.firebaseapp.com", // Il tuo dominio
    projectId: "erp-kaizen-12345", // Il tuo project ID
    storageBucket: "erp-kaizen-12345.appspot.com", // Il tuo storage bucket
    messagingSenderId: "123456789", // Il tuo sender ID
    appId: "1:123456789:web:abcdef..." // Il tuo app ID
};
```

**File da aggiornare:**
- `index.html`
- `clients.html`
- `kanban.html`
- Tutte le altre pagine HTML

## 🔧 Firebase CLI (Opzionale)

### Installazione
```bash
npm install -g firebase-tools
```

### Login
```bash
firebase login
```

### Inizializza progetto
```bash
firebase init
```

Scegli:
- ✅ Hosting
- ✅ Firestore
- ✅ Storage
- ✅ Functions (opzionale)

### Deploy
```bash
firebase deploy
```

## 📊 Struttura Database Firestore

### Collection: `clients`
```javascript
{
  name: "ABC Fashion",
  email: "info@abcfashion.com",
  phone: "+39 333 1234567",
  sector: "fashion",
  status: "active", // active, archived
  address: {
    street: "Via Roma 123",
    city: "Milano",
    zip: "20100"
  },
  contact: {
    name: "Mario Rossi",
    role: "CEO",
    email: "mario@abcfashion.com"
  },
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Collection: `projects`
```javascript
{
  name: "E-commerce Platform",
  clientId: "client-id",
  description: "Sviluppo piattaforma e-commerce",
  status: "active", // active, paused, completed
  progress: 75,
  startDate: timestamp,
  endDate: timestamp,
  team: ["user-id-1", "user-id-2"],
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Collection: `tasks`
```javascript
{
  title: "Payment API Integration",
  description: "Integrare API di pagamento",
  projectId: "project-id",
  status: "todo", // todo, in-progress, review, done
  priority: "high", // low, medium, high
  assignedTo: "user-id",
  dueDate: timestamp,
  ramRoles: {
    responsible: "user-id",
    accountable: "user-id",
    consulted: ["user-id"],
    informed: ["user-id"]
  },
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Collection: `team`
```javascript
{
  name: "Mario Rossi",
  email: "mario@company.com",
  role: "Developer",
  skills: ["JavaScript", "React", "Node.js"],
  avatar: "https://...",
  status: "active",
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## 🔐 Regole di Sicurezza

Le regole sono già configurate nei file:
- `firestore.rules` - Regole Firestore
- `storage.rules` - Regole Storage

### Regole Firestore
- ✅ Solo utenti autenticati possono leggere/scrivere
- ✅ Gli utenti possono modificare solo i propri dati utente
- ✅ Tutti gli utenti autenticati possono gestire clienti, progetti, task

### Regole Storage
- ✅ Solo utenti autenticati possono caricare file
- ✅ Gli utenti possono caricare solo nei folder autorizzati
- ✅ File organizzati per tipo (clients, projects, documents, avatars)

## 🚀 Deployment

### Metodo 1: Firebase Hosting (Raccomandato)
```bash
firebase deploy --only hosting
```

### Metodo 2: Altri Hosting
- Netlify
- Vercel
- GitHub Pages
- Surge.sh

## 🔍 Test e Debug

### Console Firebase
1. Vai su Firebase Console
2. Usa le sezioni "Authentication", "Firestore", "Storage" per monitorare

### Browser DevTools
1. Apri DevTools (F12)
2. Vai su Console
3. Verifica i log Firebase
4. Controlla Network per le chiamate API

### Test Authentication
```javascript
// Nel browser console
window.AuthManager.login('test@example.com', 'password123')
```

### Test Firestore
```javascript
// Nel browser console
window.FirestoreManager.getClients()
```

## 📱 Funzionalità Implementate

### ✅ Authentication
- Login/Logout
- Registrazione utenti
- Reset password
- Gestione stato utente

### ✅ Firestore
- CRUD completo per tutte le entità
- Query con filtri
- Real-time listeners
- Sicurezza basata su regole

### ✅ Storage
- Upload file
- Download file
- Gestione metadati
- Validazione file

### ✅ Hosting
- Deploy automatico
- CDN globale
- HTTPS automatico
- Cache ottimizzato

## 🆘 Troubleshooting

### Errore: "Firebase not initialized"
- Verifica che la configurazione Firebase sia corretta
- Controlla che i file JavaScript siano caricati

### Errore: "Permission denied"
- Verifica le regole Firestore/Storage
- Controlla che l'utente sia autenticato

### Errore: "Network error"
- Verifica la connessione internet
- Controlla la console per errori CORS

### File non caricati
- Verifica le regole Storage
- Controlla la dimensione del file
- Verifica il tipo di file

## 📞 Supporto

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Console](https://console.firebase.google.com/)
- [Firebase Community](https://firebase.google.com/community)

---

**🎉 Una volta completato il setup, il tuo ERP Kaizen avrà un backend completo e scalabile!**
