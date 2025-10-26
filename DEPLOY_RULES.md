# Deploy Firestore Rules - ERP Kaizen

## 🚀 Deploy delle Regole Firestore

Per risolvere l'errore "Missing or insufficient permissions", devi deployare le nuove regole Firestore semplificate.

### 📋 Passaggi:

1. **Apri il terminale** nella cartella del progetto
2. **Esegui il comando** per deployare le regole:

```bash
firebase deploy --only firestore:rules
```

### 🔧 Alternative:

Se non hai Firebase CLI installato, puoi deployare le regole direttamente dalla Firebase Console:

1. **Vai su** [Firebase Console](https://console.firebase.google.com/)
2. **Seleziona** il progetto `artboundless-2b45c`
3. **Vai su** Firestore Database > Rules
4. **Copia e incolla** il contenuto del file `firestore.rules`
5. **Clicca** "Publish"

### 📄 Contenuto delle Nuove Regole:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return request.auth.uid == userId;
    }
    
    // Simplified rules for development - allow all authenticated users
    // TODO: Implement proper role-based security later
    
    // Users collection
    match /users/{userId} {
      allow read, write: if isAuthenticated();
    }
    
    // Clients collection
    match /clients/{clientId} {
      allow read, write: if isAuthenticated();
    }
    
    // Projects collection
    match /projects/{projectId} {
      allow read, write: if isAuthenticated();
    }
    
    // Tasks collection
    match /tasks/{taskId} {
      allow read, write: if isAuthenticated();
    }
    
    // Time entries collection
    match /timeEntries/{entryId} {
      allow read, write: if isAuthenticated();
    }
    
    // Invoices collection
    match /invoices/{invoiceId} {
      allow read, write: if isAuthenticated();
    }
    
    // Notifications collection
    match /notifications/{notificationId} {
      allow read, write: if isAuthenticated();
    }
    
    // Settings collection
    match /settings/{settingId} {
      allow read, write: if isAuthenticated();
    }
    
    // Default deny rule
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### ✅ Dopo il Deploy:

1. **Ricarica** la pagina `projects.html`
2. **Prova** a creare un nuovo progetto
3. **Verifica** che la lista si carichi correttamente

### 🔒 Sicurezza:

Le regole attuali permettono a tutti gli utenti autenticati di leggere e scrivere. Questo è perfetto per lo sviluppo, ma in produzione dovrai implementare regole più granulari basate sui ruoli.

### 🎯 Prossimi Passi:

Una volta risolto il problema delle regole, potrai:
- ✅ Creare progetti
- ✅ Visualizzare la lista progetti
- ✅ Caricare clienti nel dropdown
- ✅ Implementare funzioni di modifica/eliminazione
