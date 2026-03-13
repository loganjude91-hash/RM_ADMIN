# Admin Platform Frontend

React + Vite frontend application for the Admin Platform.

## Features

- Modern React application with TypeScript
- Vite for fast development and building
- Bootstrap 5 for UI components
- React Router for navigation
- Authentication and session management
- Multi-page admin dashboard

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will start on `http://localhost:4173` (or the port specified in `VITE_DEV_PORT`).

### Build

```bash
npm run build
```

This creates a production build in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
client/
├── public/          # Static assets
├── src/
│   ├── components/  # Reusable React components
│   ├── pages/       # Page components
│   ├── services/    # API service functions
│   ├── hooks/       # Custom React hooks
│   ├── utils/       # Utility functions
│   └── lib/         # Library code
├── dist/            # Production build output
└── vite.config.js  # Vite configuration
```

## Environment Variables

Create a `.env` file in the root directory:

```
VITE_DEV_PORT=4173
VITE_DEFAULT_PASSWORD=any
```

## API Configuration

The frontend connects to the backend API. The API base URL is configured in `src/utils/apiBase.js`.

## License

Private project

