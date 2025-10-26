# ERP Kaizen v2.0

Sistema di gestione aziendale completo migrato da HTML statico a Vite + React + TypeScript.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
erp-kaizen-v2/
├── src/
│   ├── components/         # Componenti riutilizzabili
│   │   ├── ui/            # Componenti base (Button, Input, etc.)
│   │   ├── forms/         # Form components
│   │   ├── modals/        # Modal components
│   │   └── layout/       # Layout components
│   ├── pages/             # Pagine dell'applicazione
│   │   ├── Dashboard/
│   │   ├── Clients/
│   │   ├── Projects/
│   │   ├── Kanban/
│   │   ├── Team/
│   │   ├── Kaizen/
│   │   ├── Content/
│   │   └── Reports/
│   ├── hooks/             # Custom React hooks
│   ├── services/          # API services (Firebase)
│   ├── stores/           # State management (Zustand)
│   ├── types/            # TypeScript types
│   ├── utils/            # Utility functions
│   ├── styles/           # Global styles
│   └── assets/           # Static assets
├── firebase/             # Firebase configuration
├── tests/                # Test files
├── docs/                 # Documentation
└── public/               # Public assets
```

## 🛠️ Tech Stack

- **Frontend**: Vite + React + TypeScript
- **Styling**: Tailwind CSS + Headless UI
- **State Management**: Zustand
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Build Tool**: Vite
- **Testing**: Vitest + Testing Library
- **Deployment**: Firebase Hosting

## 🎨 Design System

Il progetto utilizza un design system completo con:

- **Design Tokens**: Colori, tipografia, spaziatura
- **Component Library**: Button, Input, Modal, Table, etc.
- **Layout System**: Grid, Flexbox utilities
- **Theme Support**: Dark/Light mode
- **Responsive Design**: Mobile-first approach

## 🔥 Firebase Integration

- **Authentication**: Login/Register con email
- **Firestore**: Database NoSQL per dati real-time
- **Storage**: Upload file e documenti
- **Hosting**: Deploy automatico

## 📱 Core Features

### ✅ Implementate (v2.0)
- [x] Setup Vite + React + TypeScript
- [x] Configurazione Tailwind CSS
- [x] Design system completo
- [x] Firebase configuration
- [x] Componenti UI base (Button, Input)
- [x] Dashboard di base
- [x] State management con Zustand

### 🚧 In Sviluppo
- [ ] Sistema di routing
- [ ] Autenticazione completa
- [ ] Gestione clienti (CRUD)
- [ ] Gestione progetti (CRUD)
- [ ] Kanban board
- [ ] Team management
- [ ] Reports & Analytics

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## 📦 Scripts Disponibili

- `npm run dev` - Avvia il server di sviluppo
- `npm run build` - Build per produzione
- `npm run preview` - Preview del build di produzione
- `npm run lint` - Linting del codice
- `npm run lint:fix` - Fix automatico del linting
- `npm run format` - Formattazione del codice
- `npm run type-check` - Controllo tipi TypeScript
- `npm run firebase:deploy` - Deploy su Firebase
- `npm run firebase:rules` - Deploy solo regole Firestore
- `npm run firebase:indexes` - Deploy solo indici Firestore

## 🔧 Configuration

### Environment Variables

Crea un file `.env.local` con:

```bash
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Firebase Setup

1. Configura Firebase project
2. Abilita Authentication (Email/Password)
3. Crea Firestore database
4. Configura Storage
5. Deploy rules e indexes

## 🚀 Deployment

```bash
# Build per produzione
npm run build

# Deploy su Firebase Hosting
npm run firebase:deploy
```

## 📚 Documentation

- [PRD Completo](./PRD_ERP_KAIZEN_VITE.md)
- [Setup Guide](./VITE_SETUP_GUIDE.md)
- [Component Migration Guide](./COMPONENT_MIGRATION_GUIDE.md)

## 🤝 Contributing

1. Fork il repository
2. Crea un branch per la feature (`git checkout -b feature/amazing-feature`)
3. Commit le modifiche (`git commit -m 'Add amazing feature'`)
4. Push sul branch (`git push origin feature/amazing-feature`)
5. Apri una Pull Request

## 📄 License

Questo progetto è proprietario di Art Boundless.

---

**🎉 ERP Kaizen v2.0 - Migrazione completata con successo!**