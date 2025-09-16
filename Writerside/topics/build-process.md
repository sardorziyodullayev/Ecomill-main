# Build Process

This document explains the build process for the Ecomill project, including how to build the application for production and deploy it to various environments.

## Overview

The Ecomill project uses [Vite](https://vitejs.dev/) as its build tool. Vite provides a fast development experience with features like hot module replacement (HMR) and optimized production builds.

## Build Configuration

The build configuration is defined in `vite.config.ts` at the root of the project:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(),
  ],
  // Other configuration options
});
```

This configuration:
- Uses the React plugin for Vite
- Enables TypeScript path aliases defined in `tsconfig.json`
- May include other project-specific configuration options

## Build Scripts

The build scripts are defined in `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  }
}
```

### Development Build

To start the development server:

```bash
yarn dev
```

This command:
1. Starts the Vite development server
2. Enables hot module replacement (HMR)
3. Provides detailed error messages and warnings
4. Serves the application at `http://localhost:5173` (or another port if 5173 is already in use)

### Production Build

To create a production build:

```bash
yarn build
```

This command:
1. Runs TypeScript compilation (`tsc -b`) to check for type errors
2. Builds the application for production using Vite
3. Generates optimized assets in the `dist` directory

The production build includes:
- Minified JavaScript bundles
- Optimized CSS
- Compressed assets
- Code splitting for better performance
- Tree shaking to eliminate unused code

### Preview Production Build

To preview the production build locally:

```bash
yarn preview
```

This command:
1. Serves the production build from the `dist` directory
2. Allows you to test the production build before deployment
3. Serves the application at `http://localhost:4173` (or another port if 4173 is already in use)

## Build Output

After running `yarn build`, the `dist` directory will contain the following:

```
dist/
├── assets/
│   ├── index-[hash].js       # Main JavaScript bundle
│   ├── index-[hash].css      # Main CSS bundle
│   ├── vendor-[hash].js      # Vendor JavaScript bundle
│   └── other assets...       # Images, fonts, etc.
├── index.html                # HTML entry point
└── other files...            # Other generated files
```

## Environment Variables

The build process uses environment variables to configure different aspects of the application. These variables can be defined in `.env` files:

- `.env`: Default environment variables for all environments
- `.env.development`: Environment variables for development
- `.env.production`: Environment variables for production

Example `.env` file:

```
VITE_API_URL=https://api.example.com
VITE_ENABLE_ANALYTICS=true
```

To access these variables in your code:

```typescript
const apiUrl = import.meta.env.VITE_API_URL;
const enableAnalytics = import.meta.env.VITE_ENABLE_ANALYTICS === 'true';
```

> **Note**: Only variables prefixed with `VITE_` are exposed to your application code.

## Build Optimization

The production build includes several optimizations:

### Code Splitting

Vite automatically splits your code into smaller chunks to improve loading performance. This includes:

- Splitting vendor code (dependencies) from application code
- Creating separate chunks for different routes
- Lazy loading components and modules

### Asset Optimization

Assets are optimized during the build process:

- Images are compressed
- CSS is minified and optimized
- JavaScript is minified and tree-shaken
- Assets are hashed for cache busting

### Performance Optimizations

The build process includes several performance optimizations:

- Preloading critical resources
- Lazy loading non-critical resources
- Optimizing the loading order of assets
- Minimizing main thread work

## Deployment

### Deployment to Static Hosting

The Ecomill project can be deployed to any static hosting service:

1. Build the application:

```bash
yarn build
```

2. Upload the contents of the `dist` directory to your hosting service.

Popular static hosting options include:
- [Netlify](https://www.netlify.com/)
- [Vercel](https://vercel.com/)
- [GitHub Pages](https://pages.github.com/)
- [AWS S3](https://aws.amazon.com/s3/) + [CloudFront](https://aws.amazon.com/cloudfront/)

### Deployment with Docker

The project can also be deployed using Docker:

1. Create a `Dockerfile` in the project root:

```dockerfile
# Build stage
FROM node:16-alpine as build
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY . .
RUN yarn build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

2. Create an `nginx.conf` file:

```
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

3. Build the Docker image:

```bash
docker build -t ecomill .
```

4. Run the Docker container:

```bash
docker run -p 8080:80 ecomill
```

The application will be available at `http://localhost:8080`.

### Continuous Integration/Continuous Deployment (CI/CD)

The project can be set up with CI/CD pipelines for automated testing and deployment:

#### GitHub Actions Example

Create a `.github/workflows/deploy.yml` file:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '16'
          
      - name: Install dependencies
        run: yarn install --frozen-lockfile
        
      - name: Build
        run: yarn build
        
      - name: Deploy to Netlify
        uses: netlify/actions/cli@master
        with:
          args: deploy --dir=dist --prod
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## Multi-Environment Deployment

For projects that require deployment to multiple environments (development, staging, production), you can use environment-specific configuration:

1. Create environment-specific `.env` files:
   - `.env.development`
   - `.env.staging`
   - `.env.production`

2. Modify the build scripts in `package.json`:

```json
{
  "scripts": {
    "build:dev": "vite build --mode development",
    "build:staging": "vite build --mode staging",
    "build:prod": "vite build --mode production"
  }
}
```

3. Run the appropriate build command for each environment:

```bash
yarn build:dev     # For development
yarn build:staging # For staging
yarn build:prod    # For production
```

## Troubleshooting

### Common Build Issues

#### Build Fails with TypeScript Errors

If the build fails with TypeScript errors:

1. Fix the TypeScript errors in your code
2. Run `yarn lint` to check for other issues
3. Try running `tsc --noEmit` to check for type errors without building

#### Out of Memory Errors

If you encounter out of memory errors during the build:

1. Increase Node.js memory limit:

```bash
export NODE_OPTIONS=--max_old_space_size=4096
```

2. Then run the build again:

```bash
yarn build
```

#### Missing Dependencies

If the build fails due to missing dependencies:

1. Make sure all dependencies are installed:

```bash
yarn install
```

2. Check for peer dependency warnings and install any missing peer dependencies
3. Update dependencies if necessary:

```bash
yarn upgrade
```

## Next Steps

To learn more about the build and deployment process, you might want to explore:

- [Vite Documentation](https://vitejs.dev/guide/) for more information about Vite
- [Deployment Guide](deployment-guide.md) for detailed deployment instructions
- [Environment Configuration](environment-configuration.md) for more information about environment variables
