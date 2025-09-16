# Installation Guide

This guide will walk you through the process of setting up the Ecomill project on your local development environment.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (version 16.x or higher)
- **npm** (version 8.x or higher) or **Yarn** (version 1.22.x or higher)
- **Git** for version control

## Clone the Repository

First, clone the repository to your local machine:

```bash
git clone https://github.com/your-username/ecomill.git
cd ecomill
```

Replace `your-username` with the appropriate GitHub username or organization name.

## Install Dependencies

Ecomill uses Yarn as its package manager. Install the dependencies by running:

```bash
yarn install
```

If you prefer using npm:

```bash
npm install
```

## Environment Setup

The project may require environment variables for certain features. Create a `.env` file in the root directory of the project:

```bash
touch .env
```

Add the necessary environment variables to this file. Refer to the `.env.example` file (if available) for the required variables.

## Starting the Development Server

To start the development server, run:

```bash
yarn dev
```

Or if you're using npm:

```bash
npm run dev
```

This will start the Vite development server, and the application will be available at `http://localhost:5173` (or another port if 5173 is already in use).

## Building for Production

To build the application for production, run:

```bash
yarn build
```

Or with npm:

```bash
npm run build
```

This will create a `dist` directory with the compiled assets ready for deployment.

## Preview Production Build

To preview the production build locally, run:

```bash
yarn preview
```

Or with npm:

```bash
npm run preview
```

## Linting and Formatting

The project includes ESLint for code linting and Prettier for code formatting. To run the linter:

```bash
yarn lint
```

To automatically fix linting issues:

```bash
yarn lint:fix
```

To format the code using Prettier:

```bash
yarn format
```

## Troubleshooting

### Common Issues

#### Node.js Version Mismatch

If you encounter errors related to Node.js version, ensure you're using a compatible version. You can use a tool like [nvm](https://github.com/nvm-sh/nvm) to manage multiple Node.js versions.

#### Port Already in Use

If port 5173 is already in use, Vite will automatically try to use the next available port. If you need to specify a port, you can modify the `vite.config.ts` file or use the `--port` flag:

```bash
yarn dev --port 3000
```

#### Dependency Issues

If you encounter dependency-related errors, try removing the `node_modules` directory and the lock file, then reinstall:

```bash
rm -rf node_modules
rm yarn.lock # or package-lock.json if using npm
yarn install # or npm install
```

## Next Steps

Now that you have the Ecomill project set up locally, you can:

- Explore the [Project Structure](project-structure.md) to understand how the codebase is organized
- Learn about the [Development Workflow](development-workflow.md) to start contributing
- Check out the [Architecture Overview](architecture-overview.md) to understand the design principles
