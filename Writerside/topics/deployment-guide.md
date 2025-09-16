# Deployment Guide

This guide provides detailed instructions for deploying the Ecomill application to various environments. It covers different deployment options, configuration, and best practices.

## Prerequisites

Before deploying the Ecomill application, ensure you have:

1. A production-ready build of the application (see [Build Process](build-process.md))
2. Access to your target deployment environment
3. Necessary environment variables and configuration

## Deployment Options

### Static Hosting

Ecomill is a single-page application (SPA) that can be deployed to any static hosting service. Here are detailed instructions for popular hosting options:

#### Netlify

[Netlify](https://www.netlify.com/) offers a simple and powerful platform for deploying static sites.

1. **Manual Deployment**:

   a. Build your application:
   ```bash
   yarn build
   ```

   b. Drag and drop the `dist` folder to Netlify's upload area at [app.netlify.com/drop](https://app.netlify.com/drop)

2. **Continuous Deployment**:

   a. Connect your Git repository to Netlify
   b. Configure build settings:
      - Build command: `yarn build`
      - Publish directory: `dist`
   c. Configure environment variables in the Netlify dashboard
   d. Deploy the site

3. **Netlify Configuration**:

   Create a `netlify.toml` file in the project root:
   ```toml
   [build]
     publish = "dist"
     command = "yarn build"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

#### Vercel

[Vercel](https://vercel.com/) is optimized for frontend frameworks and static sites.

1. **Manual Deployment**:

   a. Install the Vercel CLI:
   ```bash
   npm install -g vercel
   ```

   b. Build your application:
   ```bash
   yarn build
   ```

   c. Deploy using the CLI:
   ```bash
   vercel dist
   ```

2. **Continuous Deployment**:

   a. Connect your Git repository to Vercel
   b. Configure build settings:
      - Framework Preset: Vite
      - Build Command: `yarn build`
      - Output Directory: `dist`
   c. Configure environment variables in the Vercel dashboard
   d. Deploy the site

3. **Vercel Configuration**:

   Create a `vercel.json` file in the project root:
   ```json
   {
     "rewrites": [
       { "source": "/(.*)", "destination": "/index.html" }
     ]
   }
   ```

#### GitHub Pages

[GitHub Pages](https://pages.github.com/) is a free hosting service provided by GitHub.

1. **Manual Deployment**:

   a. Build your application:
   ```bash
   yarn build
   ```

   b. Create a `.github/workflows/deploy.yml` file:
   ```yaml
   name: Deploy to GitHub Pages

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
           
         - name: Deploy to GitHub Pages
           uses: JamesIves/github-pages-deploy-action@4.1.4
           with:
             branch: gh-pages
             folder: dist
   ```

2. **Base Path Configuration**:

   If your site is not hosted at the root domain (e.g., `username.github.io/repo-name`), update the `vite.config.ts` file:
   ```typescript
   export default defineConfig({
     base: '/repo-name/',
     // other configuration
   });
   ```

3. **GitHub Pages Configuration**:

   Create a `.nojekyll` file in the `public` directory to prevent GitHub Pages from processing the files with Jekyll.

### Docker Deployment

Deploying with Docker provides consistency across different environments.

#### Basic Docker Deployment

1. **Create a Dockerfile**:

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

2. **Create an nginx.conf file**:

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

3. **Build the Docker image**:

   ```bash
   docker build -t ecomill .
   ```

4. **Run the Docker container**:

   ```bash
   docker run -p 8080:80 ecomill
   ```

#### Docker Compose Deployment

For more complex setups, use Docker Compose:

1. **Create a docker-compose.yml file**:

   ```yaml
   version: '3'
   services:
     app:
       build: .
       ports:
         - "8080:80"
       environment:
         - NODE_ENV=production
   ```

2. **Start the services**:

   ```bash
   docker-compose up -d
   ```

### Cloud Provider Deployment

#### AWS Deployment

Deploy to AWS using S3 and CloudFront:

1. **Create an S3 bucket**:
   - Go to the AWS Management Console
   - Navigate to S3
   - Create a new bucket
   - Enable static website hosting

2. **Build and upload your application**:

   ```bash
   yarn build
   aws s3 sync dist/ s3://your-bucket-name
   ```

3. **Create a CloudFront distribution**:
   - Go to the AWS Management Console
   - Navigate to CloudFront
   - Create a new distribution
   - Set the S3 bucket as the origin
   - Configure cache behavior to redirect all requests to `index.html`

#### Azure Deployment

Deploy to Azure Static Web Apps:

1. **Create an Azure Static Web App**:
   - Go to the Azure Portal
   - Create a new Static Web App
   - Connect to your GitHub repository

2. **Configure the build settings**:
   - Build command: `yarn build`
   - Output location: `dist`

3. **Configure environment variables** in the Azure Portal

#### Google Cloud Deployment

Deploy to Google Cloud Run:

1. **Build a Docker image and push it to Google Container Registry**:

   ```bash
   docker build -t gcr.io/your-project-id/ecomill .
   docker push gcr.io/your-project-id/ecomill
   ```

2. **Deploy to Cloud Run**:

   ```bash
   gcloud run deploy ecomill \
     --image gcr.io/your-project-id/ecomill \
     --platform managed \
     --region us-central1 \
     --allow-unauthenticated
   ```

## Environment Configuration

### Environment Variables

Configure environment variables for different deployment environments:

1. **Development**:
   - Create a `.env.development` file
   - Use values suitable for development

2. **Staging**:
   - Create a `.env.staging` file
   - Use values that mimic production but in a safe environment

3. **Production**:
   - Create a `.env.production` file
   - Use real production values

Example `.env.production` file:
```
VITE_API_URL=https://api.ecomill.com
VITE_ENABLE_ANALYTICS=true
```

### Runtime Configuration

For configuration that needs to be changed without rebuilding the application:

1. **Create a config.json file** that will be served with your application:

   ```json
   {
     "apiUrl": "https://api.ecomill.com",
     "features": {
       "enableAnalytics": true,
       "enableChat": false
     }
   }
   ```

2. **Load the configuration at runtime**:

   ```typescript
   async function loadConfig() {
     const response = await fetch('/config.json');
     return await response.json();
   }

   // Use the configuration
   const config = await loadConfig();
   const apiUrl = config.apiUrl;
   ```

## Continuous Integration/Continuous Deployment (CI/CD)

### GitHub Actions

Set up CI/CD with GitHub Actions:

1. **Create a .github/workflows/ci.yml file** for continuous integration:

   ```yaml
   name: CI

   on:
     pull_request:
       branches: [ main, develop ]

   jobs:
     test:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v2
         
         - name: Setup Node.js
           uses: actions/setup-node@v2
           with:
             node-version: '16'
             
         - name: Install dependencies
           run: yarn install --frozen-lockfile
           
         - name: Lint
           run: yarn lint
           
         - name: Test
           run: yarn test
   ```

2. **Create a .github/workflows/cd.yml file** for continuous deployment:

   ```yaml
   name: CD

   on:
     push:
       branches: [ main ]

   jobs:
     deploy:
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
           
         - name: Deploy
           # Add deployment steps specific to your hosting provider
   ```

### GitLab CI/CD

Set up CI/CD with GitLab:

1. **Create a .gitlab-ci.yml file**:

   ```yaml
   stages:
     - test
     - build
     - deploy

   test:
     stage: test
     image: node:16-alpine
     script:
       - yarn install --frozen-lockfile
       - yarn lint
       - yarn test

   build:
     stage: build
     image: node:16-alpine
     script:
       - yarn install --frozen-lockfile
       - yarn build
     artifacts:
       paths:
         - dist/

   deploy:
     stage: deploy
     image: alpine
     script:
       # Add deployment steps specific to your hosting provider
     only:
       - main
   ```

## Multi-Environment Strategy

### Environment-Specific Builds

Create separate builds for different environments:

1. **Update package.json**:

   ```json
   {
     "scripts": {
       "build:dev": "vite build --mode development",
       "build:staging": "vite build --mode staging",
       "build:prod": "vite build --mode production"
     }
   }
   ```

2. **Create environment-specific configuration files**:
   - `.env.development`
   - `.env.staging`
   - `.env.production`

3. **Build for the target environment**:

   ```bash
   yarn build:prod
   ```

### Feature Flags

Implement feature flags to enable or disable features in different environments:

1. **Create a feature flags configuration**:

   ```typescript
   // src/shared/config/feature-flags.ts
   export const featureFlags = {
     enableNewUI: import.meta.env.VITE_ENABLE_NEW_UI === 'true',
     enableAnalytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
     enableChat: import.meta.env.VITE_ENABLE_CHAT === 'true',
   };
   ```

2. **Use feature flags in your components**:

   ```typescript
   import { featureFlags } from '@/shared/config/feature-flags';

   function MyComponent() {
     if (featureFlags.enableNewUI) {
       return <NewUI />;
     }
     return <OldUI />;
   }
   ```

## Monitoring and Analytics

### Error Tracking

Implement error tracking to monitor application errors:

1. **Set up Sentry**:

   ```bash
   yarn add @sentry/react @sentry/tracing
   ```

2. **Initialize Sentry**:

   ```typescript
   // src/app/providers/error-tracking-provider.tsx
   import * as Sentry from '@sentry/react';
   import { BrowserTracing } from '@sentry/tracing';

   export function initErrorTracking() {
     if (import.meta.env.PROD) {
       Sentry.init({
         dsn: import.meta.env.VITE_SENTRY_DSN,
         integrations: [new BrowserTracing()],
         tracesSampleRate: 1.0,
       });
     }
   }
   ```

### Performance Monitoring

Monitor application performance:

1. **Set up Google Analytics**:

   ```bash
   yarn add react-ga
   ```

2. **Initialize Google Analytics**:

   ```typescript
   // src/app/providers/analytics-provider.tsx
   import ReactGA from 'react-ga';

   export function initAnalytics() {
     if (import.meta.env.PROD) {
       ReactGA.initialize(import.meta.env.VITE_GA_TRACKING_ID);
     }
   }
   ```

## Security Considerations

### Content Security Policy (CSP)

Implement a Content Security Policy to prevent XSS attacks:

1. **Add CSP headers** in your web server configuration:

   For Nginx:
   ```
   add_header Content-Security-Policy "default-src 'self'; script-src 'self' https://analytics.example.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://images.example.com; connect-src 'self' https://api.example.com;";
   ```

2. **Add CSP meta tag** in `index.html`:

   ```html
   <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' https://analytics.example.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://images.example.com; connect-src 'self' https://api.example.com;">
   ```

### HTTPS

Ensure your application is served over HTTPS:

1. **Configure HTTPS** on your web server
2. **Redirect HTTP to HTTPS**
3. **Use HSTS headers** to enforce HTTPS

## Troubleshooting

### Common Deployment Issues

#### Routing Issues

If you encounter routing issues (404 errors when refreshing the page):

1. **Configure your web server** to redirect all requests to `index.html`:

   For Nginx:
   ```
   location / {
       try_files $uri $uri/ /index.html;
   }
   ```

   For Apache (.htaccess):
   ```
   RewriteEngine On
   RewriteBase /
   RewriteRule ^index\.html$ - [L]
   RewriteCond %{REQUEST_FILENAME} !-f
   RewriteCond %{REQUEST_FILENAME} !-d
   RewriteRule . /index.html [L]
   ```

#### Environment Variable Issues

If environment variables are not working:

1. **Ensure variables are prefixed with `VITE_`**
2. **Verify the variables are set in the correct environment file**
3. **Rebuild the application after changing environment variables**

#### CORS Issues

If you encounter CORS issues:

1. **Configure your API server** to allow requests from your frontend domain
2. **Use a proxy in development** to avoid CORS issues during development

## Next Steps

To learn more about deployment and related topics, you might want to explore:

- [Build Process](build-process.md) for more information about building the application
- [Environment Configuration](environment-configuration.md) for details on configuring different environments
- [Security Best Practices](security-best-practices.md) for more information about securing your application
