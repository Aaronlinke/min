# 📂 CodeLab System - Lovable Projekt

Dieses Dokument enthält den ungekürzten Inhalt aller Dateien aus dem Verzeichnis `/home/ubuntu/codelab_content` (rekursiv). Die Inhalte sind nach Pfaden sortiert.

---

## 📄 Datei: `.env`

```
VITE_SUPABASE_PROJECT_ID="kqyaownwiedjchuxffhs"
VITE_SUPABASE_PUBLISHABLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtxeWFvd253aWVkamNodXhmZmhzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk2Mzg1OTEsImV4cCI6MjA4NTIxNDU5MX0.xbcYBBza8_805r8JAjKSMJcIoipr0X5XfciJY7FK18o"
VITE_SUPABASE_URL="https://kqyaownwiedjchuxffhs.supabase.co"

```

---

## 📄 Datei: `.git`

```
gitdir: /nix/store/x0yg91qq8piiflwx7i4pm78c3cs7pml1-template-pool/git/repo.git/worktrees/dev-server

```

---

## 📄 Datei: `.gitignore`

```
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

```

---

## 📄 Datei: `README.md`

```markdown
# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

```

---

## 📄 Datei: `components.json`

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/index.css",
    "baseColor": "slate",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}

```

---

## 📄 Datei: `eslint.config.js`

```javascript
import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
      "@typescript-eslint/no-unused-vars": "off",
    },
  },
);

```

---

## 📄 Datei: `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <!-- TODO: Set the document title to the name of your application -->
    <title>Lovable App</title>
    <meta name="description" content="Lovable Generated Project">
    <meta name="author" content="Lovable" />

    <!-- TODO: Update og:title to match your application name -->
    
    
    <meta property="og:type" content="website" />
    <meta property="og:image" content="https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/4eac8a9a-5a20-401c-a2e4-c7113f7d3d72/id-preview-eab71925--50cb4a30-db4b-4f63-a549-c62e723747c9.lovable.app-1773858678264.png">

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@Lovable" />
    <meta name="twitter:image" content="https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/4eac8a9a-5a20-401c-a2e4-c7113f7d3d72/id-preview-eab71925--50cb4a30-db4b-4f63-a549-c62e723747c9.lovable.app-1773858678264.png">
    <meta property="og:title" content="Lovable App">
  <meta name="twitter:title" content="Lovable App">
  <meta property="og:description" content="Lovable Generated Project">
  <meta name="twitter:description" content="Lovable Generated Project">
  <link rel="icon" type="image/x-icon" href="/favicon.ico">
</head>

  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

```

---

## 📄 Datei: `package.json`

```json
{
  "name": "vite_react_shadcn_ts",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "build:dev": "vite build --mode development",
    "lint": "eslint .",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@hookform/resolvers": "^3.10.0",
    "@monaco-editor/react": "^4.7.0",
    "@radix-ui/react-accordion": "^1.2.11",
    "@radix-ui/react-alert-dialog": "^1.1.14",
    "@radix-ui/react-aspect-ratio": "^1.1.7",
    "@radix-ui/react-avatar": "^1.1.10",
    "@radix-ui/react-checkbox": "^1.3.2",
    "@radix-ui/react-collapsible": "^1.1.11",
    "@radix-ui/react-context-menu": "^2.2.15",
    "@radix-ui/react-dialog": "^1.1.14",
    "@radix-ui/react-dropdown-menu": "^2.1.15",
    "@radix-ui/react-hover-card": "^1.1.14",
    "@radix-ui/react-label": "^2.1.7",
    "@radix-ui/react-menubar": "^1.1.15",
    "@radix-ui/react-navigation-menu": "^1.2.13",
    "@radix-ui/react-popover": "^1.1.14",
    "@radix-ui/react-progress": "^1.1.7",
    "@radix-ui/react-radio-group": "^1.3.7",
    "@radix-ui/react-scroll-area": "^1.2.9",
    "@radix-ui/react-select": "^2.2.5",
    "@radix-ui/react-separator": "^1.1.7",
    "@radix-ui/react-slider": "^1.3.5",
    "@radix-ui/react-slot": "^1.2.3",
    "@radix-ui/react-switch": "^1.2.5",
    "@radix-ui/react-tabs": "^1.1.12",
    "@radix-ui/react-toast": "^1.2.14",
    "@radix-ui/react-toggle": "^1.1.9",
    "@radix-ui/react-toggle-group": "^1.1.10",
    "@radix-ui/react-tooltip": "^1.2.7",
    "@supabase/supabase-js": "^2.93.2",
    "@tanstack/react-query": "^5.83.0",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.1.1",
    "date-fns": "^3.6.0",
    "embla-carousel-react": "^8.6.0",
    "input-otp": "^1.4.2",
    "lucide-react": "^0.462.0",
    "next-themes": "^0.3.0",
    "react": "^18.3.1",
    "react-day-picker": "^8.10.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.61.1",
    "react-markdown": "^10.1.0",
    "react-resizable-panels": "^2.1.9",
    "react-router-dom": "^6.30.1",
    "recharts": "^2.15.4",
    "sonner": "^1.7.4",
    "tailwind-merge": "^2.6.0",
    "tailwindcss-animate": "^1.0.7",
    "vaul": "^0.9.9",
    "zod": "^3.25.76"
  },
  "devDependencies": {
    "@eslint/js": "^9.32.0",
    "@tailwindcss/typography": "^0.5.16",
    "@testing-library/jest-dom": "^6.6.0",
    "@testing-library/react": "^16.0.0",
    "@types/node": "^22.16.5",
    "@types/react": "^18.3.23",
    "@types/react-dom": "^18.3.7",
    "@vitejs/plugin-react-swc": "^3.11.0",
    "autoprefixer": "^10.4.21",
    "eslint": "^9.32.0",
    "eslint-plugin-react-hooks": "^5.2.0",
    "eslint-plugin-react-refresh": "^0.4.20",
    "globals": "^15.15.0",
    "jsdom": "^20.0.3",
    "lovable-tagger": "^1.1.13",
    "postcss": "^8.5.6",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.8.3",
    "typescript-eslint": "^8.38.0",
    "vite": "^5.4.19",
    "vitest": "^3.2.4"
  }
}

```

---

## 📄 Datei: `postcss.config.js`

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

```

---

## 📄 Datei: `tailwind.config.ts`

```typescript
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        editor: {
          bg: "hsl(var(--editor-bg))",
          line: "hsl(var(--editor-line))",
          gutter: "hsl(var(--editor-gutter))",
          selection: "hsl(var(--editor-selection))",
        },
        syntax: {
          keyword: "hsl(var(--syntax-keyword))",
          string: "hsl(var(--syntax-string))",
          number: "hsl(var(--syntax-number))",
          comment: "hsl(var(--syntax-comment))",
          function: "hsl(var(--syntax-function))",
          tag: "hsl(var(--syntax-tag))",
          attribute: "hsl(var(--syntax-attribute))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          from: { opacity: "0", transform: "translateX(-10px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "slide-in": "slide-in 0.3s ease-out",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

```

---

## 📄 Datei: `tsconfig.app.json`

```json
{
  "compilerOptions": {
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "lib": [
      "ES2020",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "moduleDetection": "force",
    "moduleResolution": "bundler",
    "noEmit": true,
    "noFallthroughCasesInSwitch": false,
    "noImplicitAny": false,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "paths": {
      "@/*": [
        "./src/*"
      ]
    },
    "skipLibCheck": true,
    "strict": false,
    "target": "ES2020",
    "types": [
      "vitest/globals"
    ],
    "useDefineForClassFields": true
  },
  "include": [
    "src"
  ]
}
```

---

## 📄 Datei: `tsconfig.json`

```json
{
  "compilerOptions": {
    "allowJs": true,
    "noImplicitAny": false,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "paths": {
      "@/*": [
        "./src/*"
      ]
    },
    "skipLibCheck": true,
    "strictNullChecks": false
  },
  "files": [],
  "references": [
    {
      "path": "./tsconfig.app.json"
    },
    {
      "path": "./tsconfig.node.json"
    }
  ]
}
```

---

## 📄 Datei: `tsconfig.node.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,

    /* Linting */
    "strict": true,
    "noUnusedLocals": false,
    "noUnusedParameters": false,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["vite.config.ts"]
}

```

---

## 📄 Datei: `vite.config.ts`

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));

```

---

## 📄 Datei: `vitest.config.ts`

```typescript
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});

```

---

## 📄 Datei: `public/placeholder.svg`

```
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" fill="none"><rect width="1200" height="1200" fill="#EAEAEA" rx="3"/><g opacity=".5"><g opacity=".5"><path fill="#FAFAFA" d="M600.709 736.5c-75.454 0-136.621-61.167-136.621-136.62 0-75.454 61.167-136.621 136.621-136.621 75.453 0 136.62 61.167 136.62 136.621 0 75.453-61.167 136.62-136.62 136.62Z"/><path stroke="#C9C9C9" stroke-width="2.418" d="M600.709 736.5c-75.454 0-136.621-61.167-136.621-136.62 0-75.454 61.167-136.621 136.621-136.621 75.453 0 136.62 61.167 136.62 136.621 0 75.453-61.167 136.62-136.62 136.62Z"/></g><path stroke="url(#a)" stroke-width="2.418" d="M0-1.209h553.581" transform="scale(1 -1) rotate(45 1163.11 91.165)"/><path stroke="url(#b)" stroke-width="2.418" d="M404.846 598.671h391.726"/><path stroke="url(#c)" stroke-width="2.418" d="M599.5 795.742V404.017"/><path stroke="url(#d)" stroke-width="2.418" d="m795.717 796.597-391.441-391.44"/><path fill="#fff" d="M600.709 656.704c-31.384 0-56.825-25.441-56.825-56.824 0-31.384 25.441-56.825 56.825-56.825 31.383 0 56.824 25.441 56.824 56.825 0 31.383-25.441 56.824-56.824 56.824Z"/><g clip-path="url(#e)"><path fill="#666" fill-rule="evenodd" d="M616.426 586.58h-31.434v16.176l3.553-3.554.531-.531h9.068l.074-.074 8.463-8.463h2.565l7.18 7.181V586.58Zm-15.715 14.654 3.698 3.699 1.283 1.282-2.565 2.565-1.282-1.283-5.2-5.199h-6.066l-5.514 5.514-.073.073v2.876a2.418 2.418 0 0 0 2.418 2.418h26.598a2.418 2.418 0 0 0 2.418-2.418v-8.317l-8.463-8.463-7.181 7.181-.071.072Zm-19.347 5.442v4.085a6.045 6.045 0 0 0 6.046 6.045h26.598a6.044 6.044 0 0 0 6.045-6.045v-7.108l1.356-1.355-1.282-1.283-.074-.073v-17.989h-38.689v23.43l-.146.146.146.147Z" clip-rule="evenodd"/></g><path stroke="#C9C9C9" stroke-width="2.418" d="M600.709 656.704c-31.384 0-56.825-25.441-56.825-56.824 0-31.384 25.441-56.825 56.825-56.825 31.383 0 56.824 25.441 56.824 56.825 0 31.383-25.441 56.824-56.824 56.824Z"/></g><defs><linearGradient id="a" x1="554.061" x2="-.48" y1=".083" y2=".087" gradientUnits="userSpaceOnUse"><stop stop-color="#C9C9C9" stop-opacity="0"/><stop offset=".208" stop-color="#C9C9C9"/><stop offset=".792" stop-color="#C9C9C9"/><stop offset="1" stop-color="#C9C9C9" stop-opacity="0"/></linearGradient><linearGradient id="b" x1="796.912" x2="404.507" y1="599.963" y2="599.965" gradientUnits="userSpaceOnUse"><stop stop-color="#C9C9C9" stop-opacity="0"/><stop offset=".208" stop-color="#C9C9C9"/><stop offset=".792" stop-color="#C9C9C9"/><stop offset="1" stop-color="#C9C9C9" stop-opacity="0"/></linearGradient><linearGradient id="c" x1="600.792" x2="600.794" y1="403.677" y2="796.082" gradientUnits="userSpaceOnUse"><stop stop-color="#C9C9C9" stop-opacity="0"/><stop offset=".208" stop-color="#C9C9C9"/><stop offset=".792" stop-color="#C9C9C9"/><stop offset="1" stop-color="#C9C9C9" stop-opacity="0"/></linearGradient><linearGradient id="d" x1="404.85" x2="796.972" y1="403.903" y2="796.02" gradientUnits="userSpaceOnUse"><stop stop-color="#C9C9C9" stop-opacity="0"/><stop offset=".208" stop-color="#C9C9C9"/><stop offset=".792" stop-color="#C9C9C9"/><stop offset="1" stop-color="#C9C9C9" stop-opacity="0"/></linearGradient><clipPath id="e"><path fill="#fff" d="M581.364 580.535h38.689v38.689h-38.689z"/></clipPath></defs></svg>
```

---

## 📄 Datei: `public/robots.txt`

```
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: *
Allow: /

```

---

## 📄 Datei: `src/App.css`

```css
#root {
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
}

.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.react:hover {
  filter: drop-shadow(0 0 2em #61dafbaa);
}

@keyframes logo-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: no-preference) {
  a:nth-of-type(2) .logo {
    animation: logo-spin infinite 20s linear;
  }
}

.card {
  padding: 2em;
}

.read-the-docs {
  color: #888;
}

```

---

## 📄 Datei: `src/App.tsx`

```typescript
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;

```

---

## 📄 Datei: `src/index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap');

@layer base {
  :root {
    --background: 222 47% 6%;
    --foreground: 210 40% 96%;
    --card: 222 47% 9%;
    --card-foreground: 210 40% 96%;
    --popover: 222 47% 11%;
    --popover-foreground: 210 40% 96%;
    --primary: 186 100% 50%;
    --primary-foreground: 222 47% 6%;
    --secondary: 222 30% 14%;
    --secondary-foreground: 210 40% 90%;
    --muted: 222 30% 12%;
    --muted-foreground: 215 20% 55%;
    --accent: 142 76% 45%;
    --accent-foreground: 222 47% 6%;
    --destructive: 0 84% 55%;
    --destructive-foreground: 210 40% 98%;
    --border: 222 30% 18%;
    --input: 222 30% 15%;
    --ring: 186 100% 50%;
    --radius: 0.75rem;

    --editor-bg: 222 47% 7%;
    --editor-line: 222 30% 12%;
    --editor-gutter: 222 30% 10%;
    --editor-selection: 186 50% 20%;

    --syntax-keyword: 280 85% 65%;
    --syntax-string: 142 70% 55%;
    --syntax-number: 35 100% 60%;
    --syntax-comment: 215 15% 45%;
    --syntax-function: 186 100% 65%;
    --syntax-tag: 355 85% 65%;
    --syntax-attribute: 35 100% 65%;

    --glow-primary: 186 100% 50%;
    --glow-accent: 142 76% 45%;

    --sidebar-background: 222 47% 8%;
    --sidebar-foreground: 210 40% 90%;
    --sidebar-primary: 186 100% 50%;
    --sidebar-primary-foreground: 222 47% 6%;
    --sidebar-accent: 222 30% 14%;
    --sidebar-accent-foreground: 210 40% 90%;
    --sidebar-border: 222 30% 16%;
    --sidebar-ring: 186 100% 50%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground font-sans antialiased;
    font-family: 'Inter', system-ui, sans-serif;
  }

  code, pre, .font-mono {
    font-family: 'JetBrains Mono', 'Fira Code', monospace;
  }

  /* Smooth scrollbars everywhere */
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: hsl(var(--border)); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: hsl(var(--muted-foreground) / 0.3); }
}

@layer utilities {
  .glow-primary {
    box-shadow:
      0 0 5px hsl(var(--glow-primary) / 0.4),
      0 0 20px hsl(var(--glow-primary) / 0.15),
      0 0 40px hsl(var(--glow-primary) / 0.05);
  }

  .glow-accent {
    box-shadow:
      0 0 5px hsl(var(--glow-accent) / 0.4),
      0 0 20px hsl(var(--glow-accent) / 0.15),
      0 0 40px hsl(var(--glow-accent) / 0.05);
  }

  .text-glow-primary {
    text-shadow:
      0 0 10px hsl(var(--glow-primary) / 0.6),
      0 0 30px hsl(var(--glow-primary) / 0.3);
  }

  .glass {
    background: hsl(var(--card) / 0.8);
    backdrop-filter: blur(12px);
    border: 1px solid hsl(var(--border) / 0.5);
  }

  .editor-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
  .editor-scrollbar::-webkit-scrollbar-track { background: hsl(var(--editor-bg)); }
  .editor-scrollbar::-webkit-scrollbar-thumb { background: hsl(var(--border)); border-radius: 3px; }
  .editor-scrollbar::-webkit-scrollbar-thumb:hover { background: hsl(var(--muted-foreground) / 0.3); }

  .gradient-text {
    background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .animated-border {
    position: relative;
  }
  .animated-border::before {
    content: '';
    position: absolute;
    inset: -2px;
    border-radius: inherit;
    background: linear-gradient(45deg, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--primary)));
    background-size: 200% 200%;
    animation: border-glow 3s linear infinite;
    z-index: -1;
    opacity: 0.5;
  }

  @keyframes border-glow {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .pulse-glow {
    animation: pulse-glow 2s ease-in-out infinite;
  }

  @keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 5px hsl(var(--primary) / 0.4); }
    50% { box-shadow: 0 0 20px hsl(var(--primary) / 0.6), 0 0 40px hsl(var(--primary) / 0.3); }
  }

  .mobile-panel-enter {
    animation: panelSlideIn 0.2s ease-out;
  }

  @keyframes panelSlideIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .safe-area-bottom {
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }
}

```

---

## 📄 Datei: `src/main.tsx`

```typescript
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { ThemeProvider } from './contexts/ThemeContext.tsx'

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <App />
  </ThemeProvider>
);

```

---

## 📄 Datei: `src/vite-env.d.ts`

```typescript
/// <reference types="vite/client" />

```

---

## 📄 Datei: `src/components/AIChat.tsx`

```typescript
import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Loader2, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import ReactMarkdown from 'react-markdown';
import { VoiceInput } from './VoiceInput';
import { AIProgressIndicator } from './AIProgressIndicator';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AIChatProps {
  onCodeGenerated: (code: { html: string; css: string; javascript: string }) => void;
  currentCode: { html: string; css: string; js: string };
  className?: string;
  userId?: string | null;
}

const suggestions = [
  "AES-256 Verschlüsselungs-Tool mit Web Crypto API",
  "RSA Schlüsselpaar-Generator mit Signatur-Verifikation",
  "Interaktive Fraktal-Visualisierung (Mandelbrot/Julia)",
  "Primzahl-Generator mit Miller-Rabin Test",
  "Hash-Vergleichstool (SHA-256, SHA-512, BLAKE2)",
  "Monte-Carlo Pi-Berechnung mit Canvas-Visualisierung",
  "Erstelle eine animierte Landingpage mit Parallax",
  "Echtzeit Sortier-Algorithmus-Visualisierung",
];

export function AIChat({ onCodeGenerated, currentCode, className, userId }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentStage, setCurrentStage] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentStage]);

  const simulateStages = () => {
    setCurrentStage(1);
    const delays = [0, 4000, 8000, 12000, 16000, 20000];
    delays.forEach((delay, i) => {
      setTimeout(() => setCurrentStage(i + 1), delay);
    });
  };

  const sendMessage = async (prompt: string) => {
    if (!prompt.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: prompt };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    simulateStages();

    try {
      const { data, error } = await supabase.functions.invoke('generate-code', {
        body: { 
          prompt, 
          currentCode: {
            html: currentCode.html,
            css: currentCode.css,
            js: currentCode.js
          },
          userId: userId || null
        }
      });

      if (error) throw error;
      if (data.error) throw new Error(data.error);

      if (data.success && data.code) {
        onCodeGenerated(data.code);
        
        const assistantMessage: Message = {
          role: 'assistant',
          content: data.summary || `✅ Code wurde durch die ${data.stages}-Stufen KI-Pipeline generiert! Schau dir die Vorschau an.`
        };
        setMessages(prev => [...prev, assistantMessage]);
        toast.success('Code erfolgreich generiert!');
      }
    } catch (error) {
      console.error('Error generating code:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: `❌ Fehler: ${error instanceof Error ? error.message : 'Konnte Code nicht generieren. Bitte versuche es erneut.'}`
      };
      setMessages(prev => [...prev, errorMessage]);
      toast.error('Fehler beim Generieren des Codes');
    } finally {
      setIsLoading(false);
      setCurrentStage(0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className={cn("flex flex-col h-full bg-card rounded-lg border border-border", className)}>
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/30">
        <div className="p-1.5 rounded-lg bg-primary/20">
          <Sparkles className="h-4 w-4 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-sm">KI-Schwarm</h3>
          <p className="text-xs text-muted-foreground">6 Mikro-Agenten • Kollektive Intelligenz</p>
        </div>
      </div>

      {/* Progress Indicator */}
      <AIProgressIndicator 
        currentStage={currentStage} 
        totalStages={6} 
        isActive={isLoading} 
      />

      {/* Messages */}
      <div className="flex-1 overflow-auto p-4 space-y-4 editor-scrollbar">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <div className="p-4 rounded-full bg-primary/10 glow-primary">
              <Bot className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h4 className="font-medium mb-1">KI-Schwarm bereit!</h4>
              <p className="text-sm text-muted-foreground">
                6 spezialisierte Mikro-Agenten warten auf deinen Befehl
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center mt-4">
              {suggestions.map((suggestion, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(suggestion)}
                  className="px-3 py-1.5 text-xs rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message, i) => (
            <div
              key={i}
              className={cn(
                "flex gap-3 animate-fade-in",
                message.role === 'user' && "flex-row-reverse"
              )}
            >
              <div className={cn(
                "flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center",
                message.role === 'assistant' ? "bg-primary/20" : "bg-accent/20"
              )}>
                {message.role === 'assistant' ? (
                  <Bot className="h-4 w-4 text-primary" />
                ) : (
                  <User className="h-4 w-4 text-accent" />
                )}
              </div>
              <div className={cn(
                "max-w-[80%] rounded-lg px-4 py-2 text-sm prose prose-sm prose-invert",
                message.role === 'assistant' 
                  ? "bg-secondary text-secondary-foreground" 
                  : "bg-primary text-primary-foreground"
              )}>
                <ReactMarkdown>
                  {message.content}
                </ReactMarkdown>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Beschreibe deinen Code..."
            className="min-h-[44px] max-h-32 resize-none bg-secondary/50 border-border focus-visible:ring-primary"
            disabled={isLoading}
          />
          <div className="flex flex-col gap-1">
            <VoiceInput onTranscript={(text) => {
              setInput(prev => prev ? `${prev} ${text}` : text);
            }} />
            <Button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isLoading}
              className="shrink-0 glow-primary h-8 w-8"
              size="icon"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

```

---

## 📄 Datei: `src/components/AIProgressIndicator.tsx`

```typescript
import { cn } from '@/lib/utils';
import { Check, Loader2, Sparkles, Paintbrush, Accessibility, Zap, Shield } from 'lucide-react';

interface AIProgressIndicatorProps {
  currentStage: number;
  totalStages: number;
  isActive: boolean;
}

const stages = [
  { name: 'Analyst', icon: Sparkles, description: 'Lücken finden & schließen', color: 'text-blue-400' },
  { name: 'Designer', icon: Paintbrush, description: 'Visuelles verfeinern', color: 'text-purple-400' },
  { name: 'UX-Experte', icon: Accessibility, description: 'Interaktion & Zugänglichkeit', color: 'text-emerald-400' },
  { name: 'Performance', icon: Zap, description: 'Optimierung & Effizienz', color: 'text-amber-400' },
  { name: 'Final Review', icon: Shield, description: 'Kollektive Reflexion', color: 'text-rose-400' },
];

export function AIProgressIndicator({ currentStage, totalStages, isActive }: AIProgressIndicatorProps) {
  if (!isActive) return null;

  const progress = Math.max(0, ((currentStage - 1) / totalStages) * 100);

  return (
    <div className="px-4 py-3 bg-secondary/30 border-b border-border animate-fade-in">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <Loader2 className="h-3.5 w-3.5 text-primary animate-spin" />
          <span className="text-xs font-medium text-primary font-mono">
            PIPELINE {currentStage}/{totalStages}
          </span>
        </div>
        <span className="text-[10px] text-muted-foreground font-mono">
          {Math.round(progress)}%
        </span>
      </div>

      {/* Compact stage indicators */}
      <div className="flex gap-1 mb-2">
        {stages.slice(0, totalStages).map((stage, i) => {
          const stageNum = i + 1;
          const isDone = stageNum < currentStage;
          const isCurrent = stageNum === currentStage;

          return (
            <div
              key={stage.name}
              className={cn(
                "flex-1 h-1.5 rounded-full transition-all duration-500",
                isDone && "bg-accent",
                isCurrent && "bg-primary animate-pulse",
                !isDone && !isCurrent && "bg-muted"
              )}
            />
          );
        })}
      </div>

      {/* Current stage detail */}
      {stages[currentStage - 1] && (() => {
        const stage = stages[currentStage - 1];
        const Icon = stage.icon;
        return (
          <div className={cn("flex items-center gap-2 text-xs", stage.color)}>
            <Icon className="h-3.5 w-3.5 animate-pulse" />
            <span className="font-medium">{stage.name}</span>
            <span className="opacity-60">— {stage.description}</span>
          </div>
        );
      })()}
    </div>
  );
}

```

---

## 📄 Datei: `src/components/AppLibrary.tsx`

```typescript
import { useState, useEffect } from 'react';
import { Library, Search, Trash2, Play, Tag, Clock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface GeneratedApp {
  id: string;
  name: string;
  prompt: string;
  html: string;
  css: string;
  js: string;
  summary: string | null;
  tags: string[];
  created_at: string;
}

interface AppLibraryProps {
  userId: string | null;
  onLoadApp: (code: { html: string; css: string; js: string }) => void;
}

export function AppLibrary({ userId, onLoadApp }: AppLibraryProps) {
  const [apps, setApps] = useState<GeneratedApp[]>([]);
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const loadApps = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from('generated_apps')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (userId) {
        query = query.eq('user_id', userId);
      }

      const { data, error } = await query;
      if (error) throw error;
      setApps((data as any[]) || []);
    } catch (err) {
      console.error('Error loading apps:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) loadApps();
  }, [open, userId]);

  const deleteApp = async (id: string) => {
    try {
      const { error } = await supabase.from('generated_apps').delete().eq('id', id);
      if (error) throw error;
      setApps(prev => prev.filter(a => a.id !== id));
      toast.success('App gelöscht');
    } catch (err) {
      toast.error('Fehler beim Löschen');
    }
  };

  const allTags = [...new Set(apps.flatMap(a => a.tags || []))];

  const filtered = apps.filter(app => {
    const matchesSearch = !search ||
      app.name.toLowerCase().includes(search.toLowerCase()) ||
      app.prompt.toLowerCase().includes(search.toLowerCase());
    const matchesTag = !selectedTag || (app.tags || []).includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const formatDate = (d: string) => {
    const date = new Date(d);
    return date.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-7 w-7" title="App-Bibliothek">
          <Library className="h-3.5 w-3.5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            App-Bibliothek
            <Badge variant="secondary" className="ml-2">{apps.length} Apps</Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Apps durchsuchen..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Tags */}
          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedTag(null)}
                className={cn(
                  "px-2 py-0.5 text-xs rounded-full border transition-colors",
                  !selectedTag ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/50"
                )}
              >
                Alle
              </button>
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                  className={cn(
                    "px-2 py-0.5 text-xs rounded-full border transition-colors",
                    selectedTag === tag ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary/50"
                  )}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}

          {/* App List */}
          <ScrollArea className="h-[400px]">
            {loading ? (
              <div className="flex items-center justify-center h-32 text-muted-foreground">
                Lade Apps...
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-32 text-muted-foreground">
                <Library className="h-8 w-8 mb-2 opacity-50" />
                <p className="text-sm">
                  {apps.length === 0
                    ? 'Noch keine Apps generiert. Nutze den AI Chat!'
                    : 'Keine Apps gefunden.'}
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {filtered.map(app => (
                  <div
                    key={app.id}
                    className="group p-3 rounded-lg border border-border hover:border-primary/50 bg-card transition-all hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{app.name}</h4>
                        <p className="text-xs text-muted-foreground truncate mt-0.5">
                          {app.prompt}
                        </p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {formatDate(app.created_at)}
                          </span>
                          {(app.tags || []).map(tag => (
                            <Badge key={tag} variant="outline" className="text-[10px] px-1.5 py-0">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-primary"
                          onClick={() => {
                            onLoadApp({ html: app.html, css: app.css, js: app.js });
                            setOpen(false);
                            toast.success(`"${app.name}" geladen`);
                          }}
                          title="App laden"
                        >
                          <Play className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-destructive"
                          onClick={() => deleteApp(app.id)}
                          title="App löschen"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}

```

---

## 📄 Datei: `src/components/AuthDialog.tsx`

```typescript
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { User, LogIn, LogOut, UserPlus } from 'lucide-react';

interface AuthDialogProps {
  user: any;
  onAuthChange: () => void;
}

export function AuthDialog({ user, onAuthChange }: AuthDialogProps) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        toast.success('Bestätigungsmail gesendet! Bitte E-Mail prüfen.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success('Erfolgreich eingeloggt!');
        setOpen(false);
      }
      onAuthChange();
    } catch (err: any) {
      toast.error(err.message || 'Fehler bei der Authentifizierung');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onAuthChange();
    toast.success('Abgemeldet!');
  };

  if (user) {
    return (
      <div className="flex items-center gap-1">
        <span className="hidden sm:inline text-[10px] text-muted-foreground font-mono truncate max-w-[100px]">
          {user.email}
        </span>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleLogout} title="Abmelden">
          <LogOut className="h-3.5 w-3.5" />
        </Button>
      </div>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-7 w-7" title="Anmelden">
          <User className="h-3.5 w-3.5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[360px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            {mode === 'login' ? 'Anmelden' : 'Registrieren'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-muted-foreground">E-Mail</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="bg-secondary border-border"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-muted-foreground">Passwort</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              minLength={6}
              className="bg-secondary border-border"
            />
          </div>
          <Button type="submit" className="w-full gap-2" disabled={loading}>
            {mode === 'login' ? <LogIn className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
            {loading ? 'Laden...' : mode === 'login' ? 'Anmelden' : 'Registrieren'}
          </Button>
          <button
            type="button"
            className="w-full text-xs text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
          >
            {mode === 'login' ? 'Noch kein Konto? Registrieren' : 'Bereits ein Konto? Anmelden'}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

```

---

## 📄 Datei: `src/components/AutoSaveIndicator.tsx`

```typescript
import { Cloud, CloudOff, Loader2, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AutoSaveStatus } from '@/hooks/useAutoSave';

interface Props {
  status: AutoSaveStatus;
  lastSavedAt: Date | null;
  loggedIn: boolean;
  compact?: boolean;
  className?: string;
}

export function AutoSaveIndicator({ status, lastSavedAt, loggedIn, compact, className }: Props) {
  const Icon =
    status === 'saving' ? Loader2 :
    status === 'error' ? CloudOff :
    status === 'saved' ? Check :
    loggedIn ? Cloud : CloudOff;

  const color =
    status === 'error' ? 'text-destructive' :
    status === 'saving' ? 'text-primary' :
    status === 'saved' ? 'text-accent' :
    'text-muted-foreground';

  const label =
    status === 'saving' ? 'Speichere…' :
    status === 'error' ? 'Fehler' :
    status === 'saved' && lastSavedAt
      ? `Gesichert ${lastSavedAt.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}`
      : loggedIn ? 'Cloud' : 'Lokal';

  return (
    <div className={cn('flex items-center gap-1 font-mono', color, className)}>
      <Icon className={cn('h-3 w-3 shrink-0', status === 'saving' && 'animate-spin')} />
      {!compact && <span className="text-[10px] sm:text-[11px]">{label}</span>}
    </div>
  );
}

```

---

## 📄 Datei: `src/components/CodeEditor.tsx`

```typescript
import { useRef, useEffect } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import { cn } from '@/lib/utils';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: 'html' | 'css' | 'javascript';
  className?: string;
}

const languageConfig = {
  html: {
    language: 'html',
    defaultValue: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Meine App</title>
</head>
<body>
  <h1>Hallo Welt!</h1>
</body>
</html>`,
  },
  css: {
    language: 'css',
    defaultValue: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: system-ui, sans-serif;
  background: #0f172a;
  color: #e2e8f0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

h1 {
  font-size: 3rem;
  background: linear-gradient(135deg, #00d9ff, #22c55e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}`,
  },
  javascript: {
    language: 'javascript',
    defaultValue: `// Dein JavaScript Code hier
console.log('Hello from JS!');

document.addEventListener('DOMContentLoaded', () => {
  const h1 = document.querySelector('h1');
  if (h1) {
    h1.addEventListener('click', () => {
      h1.style.transform = 'scale(1.1)';
      setTimeout(() => {
        h1.style.transform = 'scale(1)';
      }, 200);
    });
  }
});`,
  },
};

export function CodeEditor({ value, onChange, language, className }: CodeEditorProps) {
  const editorRef = useRef<any>(null);

  const handleEditorDidMount: OnMount = (editor) => {
    editorRef.current = editor;
  };

  return (
    <div className={cn("h-full w-full overflow-hidden rounded-lg", className)}>
      <Editor
        height="100%"
        language={languageConfig[language].language}
        value={value || languageConfig[language].defaultValue}
        onChange={(value) => onChange(value || '')}
        onMount={handleEditorDidMount}
        theme="vs-dark"
        options={{
          fontSize: 14,
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          fontLigatures: true,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          wordWrap: 'on',
          lineNumbers: 'on',
          renderLineHighlight: 'all',
          cursorBlinking: 'smooth',
          cursorSmoothCaretAnimation: 'on',
          smoothScrolling: true,
          padding: { top: 16, bottom: 16 },
          automaticLayout: true,
          tabSize: 2,
          bracketPairColorization: { enabled: true },
          guides: {
            bracketPairs: true,
            indentation: true,
          },
        }}
      />
    </div>
  );
}

export const defaultCode = languageConfig;

```

---

## 📄 Datei: `src/components/CodePreview.tsx`

```typescript
import { useRef, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { RefreshCw, Maximize2, Minimize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ConsoleLog {
  type: 'log' | 'error' | 'warn' | 'info';
  message: string;
  timestamp: Date;
}

interface CodePreviewProps {
  html: string;
  css: string;
  js: string;
  className?: string;
  onConsoleLog?: (log: ConsoleLog) => void;
}

export function CodePreview({ html, css, js, className, onConsoleLog }: CodePreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const generatePreview = () => {
    if (!iframeRef.current) return;

    // Extract body content from HTML if it's a full document
    let bodyContent = html;
    let headContent = '';
    
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch) {
      bodyContent = bodyMatch[1];
    }
    
    const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
    if (headMatch) {
      headContent = headMatch[1];
    }

    const document = `
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  ${headContent}
  <style>
    ${css}
  </style>
</head>
<body>
  ${bodyContent}
  <script>
    // Override console.log to send messages to parent
    const originalLog = console.log;
    const originalError = console.error;
    const originalWarn = console.warn;
    const originalInfo = console.info;
    
    console.log = function(...args) {
      originalLog.apply(console, args);
      window.parent.postMessage({ type: 'console', level: 'log', message: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }, '*');
    };
    
    console.error = function(...args) {
      originalError.apply(console, args);
      window.parent.postMessage({ type: 'console', level: 'error', message: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }, '*');
    };
    
    console.warn = function(...args) {
      originalWarn.apply(console, args);
      window.parent.postMessage({ type: 'console', level: 'warn', message: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }, '*');
    };

    console.info = function(...args) {
      originalInfo.apply(console, args);
      window.parent.postMessage({ type: 'console', level: 'info', message: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }, '*');
    };

    try {
      ${js}
    } catch (error) {
      console.error('Error:', error.message);
    }
  </script>
</body>
</html>`;

    iframeRef.current.srcdoc = document;
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'console' && onConsoleLog) {
        onConsoleLog({
          type: event.data.level as ConsoleLog['type'],
          message: event.data.message,
          timestamp: new Date(),
        });
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onConsoleLog]);

  useEffect(() => {
    const timer = setTimeout(generatePreview, 500);
    return () => clearTimeout(timer);
  }, [html, css, js]);

  return (
    <div className={cn(
      "flex flex-col h-full rounded-lg overflow-hidden border border-border bg-card",
      isFullscreen && "fixed inset-4 z-50",
      className
    )}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-secondary/50 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-destructive/80" />
            <div className="w-3 h-3 rounded-full bg-syntax-number/80" />
            <div className="w-3 h-3 rounded-full bg-accent/80" />
          </div>
          <span className="text-sm text-muted-foreground ml-2">Preview</span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={generatePreview}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => setIsFullscreen(!isFullscreen)}
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Preview Frame */}
      <div className="flex-1 bg-foreground/95">
        <iframe
          ref={iframeRef}
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-modals"
          title="Code Preview"
        />
      </div>
    </div>
  );
}

```

---

## 📄 Datei: `src/components/CodeToolbar.tsx`

```typescript
import { Download, Trash2, Eye, EyeOff, MessageSquare, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { toast } from 'sonner';

interface CodeToolbarProps {
  code: { html: string; css: string; js: string };
  onCodeLoaded: (code: { html: string; css: string; js: string }) => void;
  showAI: boolean;
  showEditor: boolean;
  showPreview: boolean;
  onToggleAI: () => void;
  onToggleEditor: () => void;
  onTogglePreview: () => void;
  onClearCode?: () => void;
}

export function CodeToolbar({
  code,
  onCodeLoaded,
  showAI,
  showEditor,
  showPreview,
  onToggleAI,
  onToggleEditor,
  onTogglePreview,
  onClearCode,
}: CodeToolbarProps) {

  const handleDownload = () => {
    const fullHtml = `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CodeLab Export</title>
  <style>
${code.css}
  </style>
</head>
<body>
${code.html}
  <script>
${code.js}
  </script>
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'codelab-export.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Code wurde heruntergeladen!');
  };

  const handleClear = () => {
    if (onClearCode) {
      onClearCode();
      toast.success('Editor geleert!');
    }
  };

  return (
    <div className="flex items-center gap-0.5 sm:gap-1">
      {/* Panel toggles - hidden on mobile (using bottom nav instead) */}
      <div className="hidden sm:flex items-center gap-0.5 border-r border-border pr-1.5 mr-0.5">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={showAI ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={onToggleAI}
            >
              <MessageSquare className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">KI Panel</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={showEditor ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={onToggleEditor}
            >
              <Code2 className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Editor Panel</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={showPreview ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={onTogglePreview}
            >
              {showPreview ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Vorschau</TooltipContent>
        </Tooltip>
      </div>

      {/* Actions */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={handleClear}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Leeren</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={handleDownload}
          >
            <Download className="h-3.5 w-3.5" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Download</TooltipContent>
      </Tooltip>
    </div>
  );
}

```

---

## 📄 Datei: `src/components/EditorTabs.tsx`

```typescript
import { cn } from '@/lib/utils';
import { FileCode, FileJson, FileText } from 'lucide-react';

interface EditorTabsProps {
  activeTab: 'html' | 'css' | 'javascript';
  onTabChange: (tab: 'html' | 'css' | 'javascript') => void;
}

const tabs = [
  { id: 'html' as const, label: 'HTML', icon: FileCode, color: 'text-syntax-tag' },
  { id: 'css' as const, label: 'CSS', icon: FileText, color: 'text-syntax-keyword' },
  { id: 'javascript' as const, label: 'JavaScript', icon: FileJson, color: 'text-syntax-number' },
];

export function EditorTabs({ activeTab, onTabChange }: EditorTabsProps) {
  return (
    <div className="flex items-center gap-1 bg-editor-gutter px-2 py-1 rounded-t-lg">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
              isActive 
                ? "bg-editor-bg text-foreground shadow-sm" 
                : "text-muted-foreground hover:text-foreground hover:bg-editor-line"
            )}
          >
            <Icon className={cn("h-4 w-4", isActive && tab.color)} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

```

---

## 📄 Datei: `src/components/FileUpload.tsx`

```typescript
import { useState, useCallback, useRef } from 'react';
import { Upload, FileCode, FileText, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onCodeLoaded: (code: { html: string; css: string; js: string }) => void;
}

export function FileUpload({ onCodeLoaded }: FileUploadProps) {
  const [open, setOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [pendingFiles, setPendingFiles] = useState<{ name: string; type: string; content: string }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const readFile = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.onerror = reject;
      reader.readAsText(file);
    });
  };

  const getFileType = (name: string): 'html' | 'css' | 'js' | 'unknown' => {
    const ext = name.split('.').pop()?.toLowerCase();
    if (ext === 'html' || ext === 'htm') return 'html';
    if (ext === 'css') return 'css';
    if (ext === 'js' || ext === 'jsx' || ext === 'ts' || ext === 'mjs') return 'js';
    return 'unknown';
  };

  const processFiles = useCallback(async (files: FileList | File[]) => {
    const processed: { name: string; type: string; content: string }[] = [];

    for (const file of Array.from(files)) {
      if (file.size > 1024 * 1024) {
        toast.error(`${file.name} ist zu groß (max 1MB)`);
        continue;
      }

      const type = getFileType(file.name);
      if (type === 'unknown') {
        toast.error(`${file.name}: Nur .html, .css, .js Dateien`);
        continue;
      }

      try {
        const content = await readFile(file);
        processed.push({ name: file.name, type, content });
      } catch {
        toast.error(`Fehler beim Lesen: ${file.name}`);
      }
    }

    if (processed.length > 0) {
      setPendingFiles(prev => [...prev, ...processed]);
    }
  }, []);

  const handleImport = () => {
    const code = { html: '', css: '', js: '' };
    
    for (const file of pendingFiles) {
      if (file.type === 'html') {
        // Parse HTML file - extract style/script or use as-is
        const parser = new DOMParser();
        const doc = parser.parseFromString(file.content, 'text/html');
        
        // Extract inline styles
        const styles = doc.querySelectorAll('style');
        styles.forEach(s => {
          code.css += s.textContent + '\n';
          s.remove();
        });
        
        // Extract inline scripts
        const scripts = doc.querySelectorAll('script');
        scripts.forEach(s => {
          if (!s.src) {
            code.js += s.textContent + '\n';
            s.remove();
          }
        });
        
        // Get body content or full HTML
        const body = doc.body;
        code.html = body ? body.innerHTML.trim() : file.content;
      } else if (file.type === 'css') {
        code.css += (code.css ? '\n\n' : '') + file.content;
      } else if (file.type === 'js') {
        code.js += (code.js ? '\n\n' : '') + file.content;
      }
    }

    onCodeLoaded(code);
    setPendingFiles([]);
    setOpen(false);
    toast.success(`${pendingFiles.length} Datei(en) importiert!`);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    processFiles(e.dataTransfer.files);
  }, [processFiles]);

  const removeFile = (index: number) => {
    setPendingFiles(prev => prev.filter((_, i) => i !== index));
  };

  const typeIcon = (type: string) => {
    if (type === 'html') return <FileCode className="h-4 w-4 text-orange-400" />;
    if (type === 'css') return <FileText className="h-4 w-4 text-blue-400" />;
    return <FileCode className="h-4 w-4 text-yellow-400" />;
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) setPendingFiles([]); }}>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Upload className="h-3.5 w-3.5" />
            </Button>
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent side="bottom">Dateien importieren</TooltipContent>
      </Tooltip>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5 text-primary" />
            Dateien importieren
          </DialogTitle>
        </DialogHeader>

        {/* Drop Zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all",
            isDragging
              ? "border-primary bg-primary/10 scale-[1.02]"
              : "border-border hover:border-primary/50 hover:bg-secondary/30"
          )}
        >
          <Upload className={cn("h-10 w-10 mx-auto mb-3 transition-colors", isDragging ? "text-primary" : "text-muted-foreground")} />
          <p className="text-sm font-medium">
            {isDragging ? 'Dateien hier ablegen!' : 'Klicken oder Dateien hierher ziehen'}
          </p>
          <p className="text-xs text-muted-foreground mt-1">.html, .css, .js — max 1MB pro Datei</p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".html,.htm,.css,.js,.jsx,.ts,.mjs"
          className="hidden"
          onChange={(e) => e.target.files && processFiles(e.target.files)}
        />

        {/* Pending files */}
        {pendingFiles.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              {pendingFiles.length} Datei(en) bereit:
            </p>
            {pendingFiles.map((file, i) => (
              <div key={i} className="flex items-center justify-between px-3 py-2 rounded-lg bg-secondary/50">
                <div className="flex items-center gap-2">
                  {typeIcon(file.type)}
                  <span className="text-sm font-mono truncate max-w-[200px]">{file.name}</span>
                  <span className="text-[10px] text-muted-foreground uppercase bg-background px-1.5 py-0.5 rounded">
                    {file.type}
                  </span>
                </div>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeFile(i)}>
                  <X className="h-3 w-3" />
                </Button>
              </div>
            ))}
            <Button onClick={handleImport} className="w-full gap-2 mt-2">
              <Upload className="h-4 w-4" />
              Importieren
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

```

---

## 📄 Datei: `src/components/ImageToCode.tsx`

```typescript
import { useState, useRef } from 'react';
import { Image, Upload, Loader2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface ImageToCodeProps {
  onCodeGenerated: (code: { html: string; css: string; javascript: string }) => void;
}

export function ImageToCode({ onCodeGenerated }: ImageToCodeProps) {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [extraPrompt, setExtraPrompt] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast.error('Bitte nur Bilder hochladen');
        return;
      }
      if (file.size > 4 * 1024 * 1024) {
        toast.error('Bild darf maximal 4MB groß sein');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!preview) return;

    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-code', {
        body: {
          prompt: extraPrompt || 'Reproduziere dieses Design als HTML/CSS/JavaScript',
          imageBase64: preview,
          multiStage: true
        }
      });

      if (error) throw error;

      if (data.success && data.code) {
        onCodeGenerated(data.code);
        toast.success('Code aus Bild generiert!');
        setOpen(false);
        setPreview(null);
        setExtraPrompt('');
      }
    } catch (error) {
      console.error('Error generating code from image:', error);
      toast.error('Fehler beim Generieren des Codes');
    } finally {
      setIsLoading(false);
    }
  };

  const clearPreview = () => {
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (ev) => setPreview(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8" title="Bild zu Code">
          <Image className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Image className="h-5 w-5 text-primary" />
            Bild zu Code
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Lade einen Screenshot hoch – die KI analysiert das Bild mit Vision-AI und generiert den passenden Code.
          </p>

          {!preview ? (
            <label
              className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 hover:bg-secondary/20 transition-colors"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              <Upload className="h-10 w-10 text-muted-foreground mb-2" />
              <span className="text-sm text-muted-foreground">
                Klicke oder ziehe ein Bild hierher
              </span>
              <span className="text-xs text-muted-foreground mt-1">Max. 4MB • PNG, JPG, WebP</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          ) : (
            <div className="relative">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-48 object-contain rounded-lg border border-border bg-secondary/20"
              />
              <Button
                size="icon"
                variant="destructive"
                className="absolute top-2 right-2 h-6 w-6"
                onClick={clearPreview}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          )}

          <Textarea
            placeholder="Zusätzliche Anweisungen (optional): z.B. 'Mach es responsive' oder 'Verwende Flexbox'"
            value={extraPrompt}
            onChange={(e) => setExtraPrompt(e.target.value)}
            rows={2}
            className="resize-none"
          />

          <Button
            className="w-full glow-primary"
            onClick={handleGenerate}
            disabled={!preview || isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Vision-KI analysiert Bild...
              </>
            ) : (
              <>
                <Image className="h-4 w-4 mr-2" />
                Code generieren
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

```

---

## 📄 Datei: `src/components/KeyboardShortcuts.tsx`

```typescript
import { Keyboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const shortcuts = [
  { keys: ['Ctrl', 'Z'], action: 'Rückgängig' },
  { keys: ['Ctrl', 'Shift', 'Z'], action: 'Wiederholen' },
  { keys: ['Ctrl', 'Y'], action: 'Wiederholen (Alt)' },
  { keys: ['Ctrl', 'Enter'], action: 'Preview aktualisieren' },
  { keys: ['Ctrl', 'S'], action: 'Projekt speichern' },
];

export function KeyboardShortcuts() {
  return (
    <Dialog>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Keyboard className="h-3.5 w-3.5" />
            </Button>
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent side="bottom">Tastenkürzel</TooltipContent>
      </Tooltip>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Keyboard className="h-5 w-5 text-primary" />
            Tastenkürzel
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-2 mt-2">
          {shortcuts.map((shortcut, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-2 px-3 rounded-lg bg-secondary/50"
            >
              <span className="text-sm text-muted-foreground">{shortcut.action}</span>
              <div className="flex items-center gap-1">
                {shortcut.keys.map((key, j) => (
                  <span key={j}>
                    <kbd className="px-2 py-1 text-xs font-mono bg-background border border-border rounded-md shadow-sm">
                      {key}
                    </kbd>
                    {j < shortcut.keys.length - 1 && (
                      <span className="text-muted-foreground mx-0.5">+</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

```

---

## 📄 Datei: `src/components/LiveConsole.tsx`

```typescript
import { useState, useEffect, useRef } from 'react';
import { Terminal, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface ConsoleLog {
  type: 'log' | 'error' | 'warn' | 'info';
  message: string;
  timestamp: Date;
}

interface LiveConsoleProps {
  logs: ConsoleLog[];
  onClear: () => void;
  className?: string;
}

export function LiveConsole({ logs, onClear, className }: LiveConsoleProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const getLogColor = (type: ConsoleLog['type']) => {
    switch (type) {
      case 'error': return 'text-destructive';
      case 'warn': return 'text-syntax-number';
      case 'info': return 'text-syntax-function';
      default: return 'text-foreground';
    }
  };

  const getLogIcon = (type: ConsoleLog['type']) => {
    switch (type) {
      case 'error': return '❌';
      case 'warn': return '⚠️';
      case 'info': return 'ℹ️';
      default: return '›';
    }
  };

  return (
    <div className={cn("border-t border-border bg-card/50", className)}>
      <div className="flex items-center justify-between px-3 py-2 border-b border-border">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
        >
          <Terminal className="h-4 w-4 text-primary" />
          <span>Console</span>
          {logs.length > 0 && (
            <span className="px-1.5 py-0.5 text-xs bg-primary/20 text-primary rounded-full">
              {logs.length}
            </span>
          )}
          {isExpanded ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronUp className="h-4 w-4" />
          )}
        </button>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6"
          onClick={onClear}
          title="Console leeren"
        >
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>
      
      {isExpanded && (
        <ScrollArea className="h-32">
          <div ref={scrollRef} className="p-2 font-mono text-xs space-y-1">
            {logs.length === 0 ? (
              <div className="text-muted-foreground italic">
                Console ist leer. JavaScript-Ausgaben erscheinen hier...
              </div>
            ) : (
              logs.map((log, i) => (
                <div key={i} className={cn("flex gap-2", getLogColor(log.type))}>
                  <span className="opacity-50">
                    {log.timestamp.toLocaleTimeString('de-DE', { 
                      hour: '2-digit', 
                      minute: '2-digit', 
                      second: '2-digit' 
                    })}
                  </span>
                  <span>{getLogIcon(log.type)}</span>
                  <span className="flex-1 break-all">{log.message}</span>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      )}
    </div>
  );
}

```

---

## 📄 Datei: `src/components/MobileBottomNav.tsx`

```typescript
import { useState } from 'react';
import { MessageSquare, Code2, Eye, Zap, MoreHorizontal, Upload, Library, Image, Keyboard, Download } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface MobileBottomNavProps {
  activePanel: 'ai' | 'editor' | 'preview';
  onPanelChange: (panel: 'ai' | 'editor' | 'preview') => void;
  onRun: () => void;
  onOpenFileUpload?: () => void;
  onOpenSnippets?: () => void;
  onDownload?: () => void;
}

export function MobileBottomNav({ activePanel, onPanelChange, onRun, onOpenFileUpload, onOpenSnippets, onDownload }: MobileBottomNavProps) {
  const tabs = [
    { id: 'ai' as const, icon: MessageSquare, label: 'KI' },
    { id: 'editor' as const, icon: Code2, label: 'Editor' },
    { id: 'preview' as const, icon: Eye, label: 'Preview' },
  ];

  return (
    <div className="h-14 bg-card/95 backdrop-blur-md border-t border-border flex items-center justify-around shrink-0 pb-[env(safe-area-inset-bottom)]">
      {tabs.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => onPanelChange(id)}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 flex-1 h-full transition-all duration-200 relative",
            activePanel === id
              ? "text-primary scale-105"
              : "text-muted-foreground active:scale-95"
          )}
        >
          {activePanel === id && (
            <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-primary" />
          )}
          <Icon className={cn("h-5 w-5 transition-all", activePanel === id && "drop-shadow-[0_0_6px_hsl(var(--primary)/0.6)]")} />
          <span className="text-[10px] font-medium">{label}</span>
        </button>
      ))}

      {/* Run */}
      <button
        onClick={onRun}
        className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full text-accent active:scale-90 transition-transform"
      >
        <div className="p-1.5 rounded-full bg-accent/15">
          <Zap className="h-5 w-5" />
        </div>
        <span className="text-[10px] font-bold">Run</span>
      </button>

      {/* More tools */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full text-muted-foreground active:scale-95 transition-transform">
            <MoreHorizontal className="h-5 w-5" />
            <span className="text-[10px] font-medium">Mehr</span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" side="top" className="mb-2 min-w-[180px]">
          {onOpenFileUpload && (
            <DropdownMenuItem onClick={onOpenFileUpload}>
              <Upload className="h-4 w-4 mr-2" />
              Dateien importieren
            </DropdownMenuItem>
          )}
          {onOpenSnippets && (
            <DropdownMenuItem onClick={onOpenSnippets}>
              <Library className="h-4 w-4 mr-2" />
              Snippets
            </DropdownMenuItem>
          )}
          {onDownload && (
            <DropdownMenuItem onClick={onDownload}>
              <Download className="h-4 w-4 mr-2" />
              Code exportieren
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

```

---

## 📄 Datei: `src/components/MultiFusion.tsx`

```typescript
import { useState } from 'react';
import { Merge, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface MultiFusionProps {
  code: { html: string; css: string; js: string };
  onCodeGenerated: (code: { html: string; css: string; javascript: string }) => void;
}

export function MultiFusion({ code, onCodeGenerated }: MultiFusionProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedParts, setSelectedParts] = useState({
    html: true,
    css: true,
    js: true,
  });
  const [fusionPrompt, setFusionPrompt] = useState('');

  const handleFusion = async () => {
    setIsLoading(true);
    try {
      const partsToFuse: string[] = [];
      if (selectedParts.html && code.html) partsToFuse.push(`HTML:\n${code.html}`);
      if (selectedParts.css && code.css) partsToFuse.push(`CSS:\n${code.css}`);
      if (selectedParts.js && code.js) partsToFuse.push(`JavaScript:\n${code.js}`);

      const prompt = `Multi-Fusion Aufgabe: Kombiniere und optimiere den folgenden Code zu einer perfekten, einheitlichen Lösung.

${fusionPrompt ? `Zusätzliche Anweisungen: ${fusionPrompt}` : ''}

Aktueller Code:
${partsToFuse.join('\n\n')}

Ziele:
1. Entferne redundanten Code
2. Optimiere die Performance
3. Stelle sicher, dass alles zusammenarbeitet
4. Verbessere die Struktur und Lesbarkeit
5. Füge fehlende Funktionalitäten hinzu
6. Mache alles responsive und modern`;

      const { data, error } = await supabase.functions.invoke('generate-code', {
        body: {
          prompt,
          currentCode: code,
          multiStage: true
        }
      });

      if (error) throw error;

      if (data.success && data.code) {
        onCodeGenerated(data.code);
        toast.success('Code erfolgreich fusioniert!');
        setOpen(false);
        setFusionPrompt('');
      }
    } catch (error) {
      console.error('Error fusing code:', error);
      toast.error('Fehler bei der Code-Fusion');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8" title="Multi-Fusion">
          <Merge className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Merge className="h-5 w-5 text-primary" />
            Multi-Fusion
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Kombiniere und optimiere alle Code-Teile zu einer perfekten Lösung mit der 5-Stufen KI-Pipeline.
          </p>

          <div className="space-y-3">
            <Label className="text-sm font-medium">Code-Teile auswählen:</Label>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="html"
                  checked={selectedParts.html}
                  onCheckedChange={(checked) => 
                    setSelectedParts(prev => ({ ...prev, html: !!checked }))
                  }
                />
                <Label htmlFor="html" className="text-sm cursor-pointer">
                  HTML {code.html ? `(${code.html.length} Zeichen)` : '(leer)'}
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="css"
                  checked={selectedParts.css}
                  onCheckedChange={(checked) => 
                    setSelectedParts(prev => ({ ...prev, css: !!checked }))
                  }
                />
                <Label htmlFor="css" className="text-sm cursor-pointer">
                  CSS {code.css ? `(${code.css.length} Zeichen)` : '(leer)'}
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="js"
                  checked={selectedParts.js}
                  onCheckedChange={(checked) => 
                    setSelectedParts(prev => ({ ...prev, js: !!checked }))
                  }
                />
                <Label htmlFor="js" className="text-sm cursor-pointer">
                  JavaScript {code.js ? `(${code.js.length} Zeichen)` : '(leer)'}
                </Label>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="fusion-prompt" className="text-sm font-medium">
              Zusätzliche Anweisungen (optional):
            </Label>
            <Textarea
              id="fusion-prompt"
              placeholder="z.B. 'Füge einen Dark Mode hinzu' oder 'Mach es mobil-freundlicher'"
              value={fusionPrompt}
              onChange={(e) => setFusionPrompt(e.target.value)}
              rows={3}
            />
          </div>

          <Button
            className="w-full glow-primary"
            onClick={handleFusion}
            disabled={isLoading || (!selectedParts.html && !selectedParts.css && !selectedParts.js)}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                5-Stufen Fusion läuft...
              </>
            ) : (
              <>
                <Merge className="h-4 w-4 mr-2" />
                Code fusionieren
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

```

---

## 📄 Datei: `src/components/NavLink.tsx`

```typescript
import { NavLink as RouterNavLink, NavLinkProps } from "react-router-dom";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface NavLinkCompatProps extends Omit<NavLinkProps, "className"> {
  className?: string;
  activeClassName?: string;
  pendingClassName?: string;
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  ({ className, activeClassName, pendingClassName, to, ...props }, ref) => {
    return (
      <RouterNavLink
        ref={ref}
        to={to}
        className={({ isActive, isPending }) =>
          cn(className, isActive && activeClassName, isPending && pendingClassName)
        }
        {...props}
      />
    );
  },
);

NavLink.displayName = "NavLink";

export { NavLink };

```

---

## 📄 Datei: `src/components/ProjectManager.tsx`

```typescript
import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Save, FolderOpen, Trash2, Plus } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Project {
  id: string;
  name: string;
  html: string;
  css: string;
  js: string;
  updated_at: string;
}

interface ProjectManagerProps {
  code: { html: string; css: string; js: string };
  onProjectLoad: (code: { html: string; css: string; js: string }) => void;
  userId: string | null;
}

export function ProjectManager({ code, onProjectLoad, userId }: ProjectManagerProps) {
  const [open, setOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectName, setProjectName] = useState('');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchProjects = async () => {
    if (!userId) return;
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('updated_at', { ascending: false });
    if (!error && data) setProjects(data);
  };

  useEffect(() => {
    if (open && userId) fetchProjects();
  }, [open, userId]);

  const handleSave = async () => {
    if (!userId) {
      toast.error('Bitte zuerst anmelden!');
      return;
    }
    setLoading(true);
    try {
      if (activeProjectId) {
        const { error } = await supabase
          .from('projects')
          .update({
            name: projectName || 'Unbenanntes Projekt',
            html: code.html,
            css: code.css,
            js: code.js,
            updated_at: new Date().toISOString(),
          })
          .eq('id', activeProjectId);
        if (error) throw error;
        toast.success('Projekt gespeichert!');
      } else {
        const { data, error } = await supabase
          .from('projects')
          .insert({
            user_id: userId,
            name: projectName || 'Unbenanntes Projekt',
            html: code.html,
            css: code.css,
            js: code.js,
          })
          .select()
          .single();
        if (error) throw error;
        if (data) setActiveProjectId(data.id);
        toast.success('Neues Projekt gespeichert!');
      }
      fetchProjects();
    } catch (err: any) {
      toast.error(err.message || 'Fehler beim Speichern');
    } finally {
      setLoading(false);
    }
  };

  const handleLoad = (project: Project) => {
    onProjectLoad({ html: project.html, css: project.css, js: project.js });
    setActiveProjectId(project.id);
    setProjectName(project.name);
    setOpen(false);
    toast.success(`"${project.name}" geladen!`);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (!error) {
      if (activeProjectId === id) {
        setActiveProjectId(null);
        setProjectName('');
      }
      fetchProjects();
      toast.success('Projekt gelöscht!');
    }
  };

  const handleNew = () => {
    setActiveProjectId(null);
    setProjectName('');
    setOpen(false);
    toast.info('Neues Projekt gestartet');
  };

  if (!userId) return null;

  return (
    <div className="flex items-center gap-1">
      {/* Quick Save */}
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7"
        onClick={handleSave}
        disabled={loading}
        title={activeProjectId ? `"${projectName}" speichern` : 'Als neues Projekt speichern'}
      >
        <Save className="h-3.5 w-3.5" />
      </Button>

      {/* Project Browser */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="ghost" size="icon" className="h-7 w-7" title="Projekte verwalten">
            <FolderOpen className="h-3.5 w-3.5" />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[440px] bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground flex items-center justify-between">
              Meine Projekte
              <Button size="sm" variant="outline" className="gap-1.5 h-7" onClick={handleNew}>
                <Plus className="h-3.5 w-3.5" /> Neu
              </Button>
            </DialogTitle>
          </DialogHeader>

          {/* Save current */}
          <div className="flex gap-2">
            <Input
              value={projectName}
              onChange={e => setProjectName(e.target.value)}
              placeholder="Projektname..."
              className="bg-secondary border-border text-sm"
            />
            <Button onClick={handleSave} disabled={loading} size="sm" className="gap-1.5 shrink-0">
              <Save className="h-3.5 w-3.5" />
              {activeProjectId ? 'Speichern' : 'Neu speichern'}
            </Button>
          </div>

          {/* Project list */}
          <ScrollArea className="max-h-[300px]">
            <div className="space-y-1">
              {projects.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-6">
                  Noch keine Projekte gespeichert
                </p>
              )}
              {projects.map(p => (
                <div
                  key={p.id}
                  className={`flex items-center justify-between p-2.5 rounded-lg border transition-colors cursor-pointer hover:bg-secondary/50 ${
                    p.id === activeProjectId
                      ? 'border-primary/50 bg-primary/5'
                      : 'border-border/50'
                  }`}
                  onClick={() => handleLoad(p)}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{p.name}</p>
                    <p className="text-[10px] text-muted-foreground font-mono">
                      {new Date(p.updated_at).toLocaleString('de-DE', {
                        day: '2-digit', month: '2-digit', year: '2-digit',
                        hour: '2-digit', minute: '2-digit',
                      })}
                      {' • '}
                      {(p.html.length + p.css.length + p.js.length).toLocaleString()} chars
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground hover:text-destructive shrink-0"
                    onClick={e => { e.stopPropagation(); handleDelete(p.id); }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}

```

---

## 📄 Datei: `src/components/SnippetsLibrary.tsx`

```typescript
import { useState } from 'react';
import { Library, Search, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface Snippet {
  id: string;
  name: string;
  category: string;
  html: string;
  css: string;
  js: string;
}

const snippets: Snippet[] = [
  {
    id: 'navbar',
    name: 'Responsive Navbar',
    category: 'Navigation',
    html: `<nav class="navbar">
  <div class="logo">Brand</div>
  <ul class="nav-links">
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#services">Services</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
  <div class="burger" aria-label="Menu" role="button" tabindex="0">
    <div class="line1"></div>
    <div class="line2"></div>
    <div class="line3"></div>
  </div>
</nav>`,
    css: `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  position: sticky;
  top: 0;
  z-index: 100;
}
.logo { font-size: 1.5rem; font-weight: bold; color: #00d4ff; }
.nav-links { display: flex; list-style: none; gap: 2rem; }
.nav-links a { color: #fff; text-decoration: none; transition: color 0.3s; position: relative; }
.nav-links a::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 2px; background: #00d4ff; transition: width 0.3s; }
.nav-links a:hover { color: #00d4ff; }
.nav-links a:hover::after { width: 100%; }
.burger { display: none; cursor: pointer; }
.burger div { width: 25px; height: 3px; background: #fff; margin: 5px; transition: 0.3s; }
@media (max-width: 768px) {
  .nav-links { position: fixed; right: -100%; top: 70px; flex-direction: column; background: #1a1a2e; width: 100%; text-align: center; transition: right 0.3s; padding: 2rem 0; }
  .nav-links.active { right: 0; }
  .burger { display: block; }
}`,
    js: `const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
burger?.addEventListener('click', () => {
  nav?.classList.toggle('active');
});`,
  },
  {
    id: 'hero',
    name: 'Hero Section',
    category: 'Sections',
    html: `<section class="hero">
  <div class="hero-content">
    <h1 class="hero-title">Welcome to the Future</h1>
    <p class="hero-subtitle">Discover amazing possibilities with our innovative solutions</p>
    <div class="hero-buttons">
      <button class="btn btn-primary">Get Started</button>
      <button class="btn btn-outline">Learn More</button>
    </div>
  </div>
  <div class="hero-particles"></div>
</section>`,
    css: `.hero {
  position: relative; min-height: 100vh; display: flex; align-items: center; justify-content: center;
  overflow: hidden; background: linear-gradient(135deg, #0f0f23 0%, #1a1a3e 100%);
}
.hero-content { text-align: center; z-index: 1; padding: 2rem; }
.hero-title {
  font-size: clamp(2rem, 5vw, 4rem); font-weight: bold;
  background: linear-gradient(135deg, #00d4ff, #ff00ff);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  margin-bottom: 1rem; animation: fadeInUp 1s ease;
}
.hero-subtitle { font-size: clamp(1rem, 2vw, 1.25rem); color: #a0a0a0; margin-bottom: 2rem; animation: fadeInUp 1s ease 0.2s both; }
.hero-buttons { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; animation: fadeInUp 1s ease 0.4s both; }
.btn { padding: 1rem 2rem; border: none; border-radius: 50px; font-size: 1rem; cursor: pointer; transition: transform 0.3s, box-shadow 0.3s; }
.btn-primary { background: linear-gradient(135deg, #00d4ff, #0099ff); color: white; }
.btn-outline { background: transparent; border: 2px solid #00d4ff; color: #00d4ff; }
.btn:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3); }
@keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }`,
    js: `document.addEventListener('mousemove', (e) => {
  const hero = document.querySelector('.hero-content');
  if (!hero) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  hero.style.transform = \`translate(\${x}px, \${y}px)\`;
});`,
  },
  {
    id: 'card',
    name: 'Glassmorphism Card',
    category: 'Components',
    html: `<div class="card-container">
  <div class="glass-card">
    <div class="card-icon">✨</div>
    <h3 class="card-title">Glass Card</h3>
    <p class="card-text">A beautiful glassmorphism card with blur effect and gradient border.</p>
    <button class="card-button">Explore</button>
  </div>
</div>`,
    css: `.card-container { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%); }
.glass-card { background: rgba(255,255,255,0.05); backdrop-filter: blur(20px); border-radius: 20px; border: 1px solid rgba(255,255,255,0.1); padding: 3rem; text-align: center; max-width: 350px; transition: transform 0.3s, box-shadow 0.3s; }
.glass-card:hover { transform: translateY(-10px); box-shadow: 0 25px 50px rgba(0,212,255,0.2); }
.card-icon { font-size: 3rem; margin-bottom: 1rem; }
.card-title { font-size: 1.5rem; color: #fff; margin-bottom: 1rem; }
.card-text { color: #a0a0a0; line-height: 1.6; margin-bottom: 1.5rem; }
.card-button { background: linear-gradient(135deg, #00d4ff, #ff00ff); border: none; color: white; padding: 0.75rem 2rem; border-radius: 50px; cursor: pointer; font-size: 1rem; transition: transform 0.3s, box-shadow 0.3s; }
.card-button:hover { transform: scale(1.05); box-shadow: 0 10px 30px rgba(0,212,255,0.4); }`,
    js: `const card = document.querySelector('.glass-card');
card?.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const rotateX = (y - rect.height/2) / 10;
  const rotateY = (rect.width/2 - x) / 10;
  card.style.transform = \`perspective(1000px) rotateX(\${rotateX}deg) rotateY(\${rotateY}deg) translateY(-10px)\`;
});
card?.addEventListener('mouseleave', () => {
  card.style.transform = '';
});`,
  },
  {
    id: 'form',
    name: 'Modern Contact Form',
    category: 'Forms',
    html: `<div class="form-container">
  <form class="modern-form" novalidate>
    <h2 class="form-title">Get in Touch</h2>
    <div class="form-group"><input type="text" id="name" required><label for="name">Your Name</label></div>
    <div class="form-group"><input type="email" id="email" required><label for="email">Email Address</label></div>
    <div class="form-group"><textarea id="message" rows="4" required></textarea><label for="message">Message</label></div>
    <button type="submit" class="submit-btn">Send Message</button>
  </form>
</div>`,
    css: `.form-container { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #0f0f23, #1a1a3e); padding: 2rem; }
.modern-form { background: rgba(255,255,255,0.03); backdrop-filter: blur(20px); border-radius: 20px; border: 1px solid rgba(255,255,255,0.1); padding: 3rem; width: 100%; max-width: 450px; }
.form-title { color: #fff; text-align: center; margin-bottom: 2rem; font-size: 1.75rem; }
.form-group { position: relative; margin-bottom: 2rem; }
.form-group input, .form-group textarea { width: 100%; padding: 1rem; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; color: #fff; font-size: 1rem; transition: border-color 0.3s, box-shadow 0.3s; }
.form-group label { position: absolute; left: 1rem; top: 1rem; color: #666; pointer-events: none; transition: 0.3s; }
.form-group input:focus, .form-group textarea:focus { outline: none; border-color: #00d4ff; box-shadow: 0 0 20px rgba(0,212,255,0.2); }
.form-group input:focus + label, .form-group input:valid + label, .form-group textarea:focus + label, .form-group textarea:valid + label { top: -0.75rem; left: 0.75rem; font-size: 0.75rem; color: #00d4ff; background: #1a1a3e; padding: 0 0.5rem; }
.submit-btn { width: 100%; padding: 1rem; background: linear-gradient(135deg, #00d4ff, #0099ff); border: none; border-radius: 10px; color: white; font-size: 1rem; cursor: pointer; transition: transform 0.3s, box-shadow 0.3s; }
.submit-btn:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0,212,255,0.3); }`,
    js: `document.querySelector('.modern-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = document.querySelector('.submit-btn');
  if (!btn) return;
  btn.textContent = 'Sending...';
  setTimeout(() => {
    btn.textContent = '✓ Sent!';
    btn.style.background = 'linear-gradient(135deg, #00ff88, #00cc66)';
    setTimeout(() => { btn.textContent = 'Send Message'; btn.style.background = ''; e.target.reset(); }, 2000);
  }, 1500);
});`,
  },
  {
    id: 'loader',
    name: 'Animated Loader',
    category: 'Animations',
    html: `<div class="loader-container">
  <div class="loader">
    <div class="loader-ring"></div>
    <div class="loader-ring"></div>
    <div class="loader-ring"></div>
    <div class="loader-text">Loading</div>
  </div>
</div>`,
    css: `.loader-container { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #0f0f23; }
.loader { position: relative; width: 150px; height: 150px; }
.loader-ring { position: absolute; width: 100%; height: 100%; border-radius: 50%; border: 3px solid transparent; }
.loader-ring:nth-child(1) { border-top-color: #00d4ff; animation: spin 1.5s linear infinite; }
.loader-ring:nth-child(2) { border-right-color: #ff00ff; animation: spin 2s linear infinite reverse; width: 80%; height: 80%; top: 10%; left: 10%; }
.loader-ring:nth-child(3) { border-bottom-color: #00ff88; animation: spin 1s linear infinite; width: 60%; height: 60%; top: 20%; left: 20%; }
.loader-text { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: #fff; font-size: 0.875rem; letter-spacing: 2px; }
@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`,
    js: `setTimeout(() => {
  const loader = document.querySelector('.loader-container');
  if (!loader) return;
  loader.style.opacity = '0';
  loader.style.transition = 'opacity 0.5s';
  setTimeout(() => loader.style.display = 'none', 500);
}, 3000);`,
  },
  {
    id: 'footer',
    name: 'Modern Footer',
    category: 'Navigation',
    html: `<footer class="site-footer">
  <div class="footer-grid">
    <div class="footer-brand">
      <h3>Brand</h3>
      <p>Building the future, one pixel at a time.</p>
      <div class="social-links">
        <a href="#" aria-label="Twitter">𝕏</a>
        <a href="#" aria-label="GitHub">⌨</a>
        <a href="#" aria-label="LinkedIn">in</a>
      </div>
    </div>
    <div class="footer-links">
      <h4>Product</h4>
      <a href="#">Features</a><a href="#">Pricing</a><a href="#">Docs</a>
    </div>
    <div class="footer-links">
      <h4>Company</h4>
      <a href="#">About</a><a href="#">Blog</a><a href="#">Careers</a>
    </div>
    <div class="footer-links">
      <h4>Legal</h4>
      <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Cookies</a>
    </div>
  </div>
  <div class="footer-bottom">
    <p>&copy; 2025 Brand. All rights reserved.</p>
  </div>
</footer>`,
    css: `.site-footer { background: #0a0a1a; padding: 4rem 2rem 2rem; color: #a0a0a0; }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 3rem; max-width: 1200px; margin: 0 auto; }
.footer-brand h3 { color: #00d4ff; font-size: 1.5rem; margin-bottom: 0.5rem; }
.footer-brand p { line-height: 1.6; margin-bottom: 1rem; }
.social-links { display: flex; gap: 1rem; }
.social-links a { display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,0.05); color: #fff; text-decoration: none; transition: background 0.3s, transform 0.3s; }
.social-links a:hover { background: #00d4ff; transform: translateY(-3px); }
.footer-links h4 { color: #fff; margin-bottom: 1rem; }
.footer-links a { display: block; color: #a0a0a0; text-decoration: none; margin-bottom: 0.5rem; transition: color 0.3s; }
.footer-links a:hover { color: #00d4ff; }
.footer-bottom { border-top: 1px solid rgba(255,255,255,0.1); margin-top: 3rem; padding-top: 2rem; text-align: center; }
@media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 480px) { .footer-grid { grid-template-columns: 1fr; } }`,
    js: `// Smooth scroll to top
document.querySelector('.footer-brand')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});`,
  },
  {
    id: 'pricing',
    name: 'Pricing Table',
    category: 'Sections',
    html: `<section class="pricing-section">
  <h2 class="pricing-title">Choose Your Plan</h2>
  <div class="pricing-grid">
    <div class="price-card">
      <h3>Starter</h3>
      <div class="price">$9<span>/mo</span></div>
      <ul><li>✓ 5 Projects</li><li>✓ 10GB Storage</li><li>✓ Email Support</li><li>✗ API Access</li></ul>
      <button class="price-btn">Get Started</button>
    </div>
    <div class="price-card featured">
      <div class="badge">Popular</div>
      <h3>Pro</h3>
      <div class="price">$29<span>/mo</span></div>
      <ul><li>✓ Unlimited Projects</li><li>✓ 100GB Storage</li><li>✓ Priority Support</li><li>✓ API Access</li></ul>
      <button class="price-btn">Get Started</button>
    </div>
    <div class="price-card">
      <h3>Enterprise</h3>
      <div class="price">$99<span>/mo</span></div>
      <ul><li>✓ Unlimited Everything</li><li>✓ 1TB Storage</li><li>✓ 24/7 Support</li><li>✓ Custom API</li></ul>
      <button class="price-btn">Contact Sales</button>
    </div>
  </div>
</section>`,
    css: `.pricing-section { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; background: linear-gradient(135deg, #0f0f23, #1a1a3e); padding: 4rem 2rem; }
.pricing-title { font-size: 2.5rem; color: #fff; margin-bottom: 3rem; text-align: center; }
.pricing-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; max-width: 1000px; width: 100%; }
.price-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 2.5rem; text-align: center; transition: transform 0.3s, box-shadow 0.3s; position: relative; }
.price-card.featured { border-color: #00d4ff; transform: scale(1.05); }
.price-card:hover { transform: translateY(-10px); box-shadow: 0 20px 40px rgba(0,212,255,0.15); }
.price-card.featured:hover { transform: scale(1.05) translateY(-10px); }
.badge { position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: linear-gradient(135deg, #00d4ff, #0099ff); color: white; padding: 4px 20px; border-radius: 20px; font-size: 0.75rem; font-weight: bold; }
.price-card h3 { color: #fff; font-size: 1.25rem; margin-bottom: 1rem; }
.price { font-size: 3rem; color: #00d4ff; font-weight: bold; margin-bottom: 1.5rem; }
.price span { font-size: 1rem; color: #666; }
.price-card ul { list-style: none; padding: 0; margin-bottom: 2rem; }
.price-card li { padding: 0.5rem 0; color: #a0a0a0; border-bottom: 1px solid rgba(255,255,255,0.05); }
.price-btn { width: 100%; padding: 1rem; background: linear-gradient(135deg, #00d4ff, #0099ff); border: none; border-radius: 10px; color: white; font-size: 1rem; cursor: pointer; transition: transform 0.3s; }
.price-btn:hover { transform: translateY(-2px); }
@media (max-width: 768px) { .pricing-grid { grid-template-columns: 1fr; } .price-card.featured { transform: none; } }`,
    js: `document.querySelectorAll('.price-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    this.textContent = '🎉 Selected!';
    this.style.background = 'linear-gradient(135deg, #00ff88, #00cc66)';
    setTimeout(() => { this.textContent = this.closest('.price-card').querySelector('h3').textContent === 'Enterprise' ? 'Contact Sales' : 'Get Started'; this.style.background = ''; }, 2000);
  });
});`,
  },
  {
    id: 'testimonials',
    name: 'Testimonial Slider',
    category: 'Sections',
    html: `<section class="testimonials">
  <h2 class="test-title">What People Say</h2>
  <div class="test-slider">
    <div class="test-card active">
      <p class="test-quote">"This product changed the way we work. Absolutely incredible!"</p>
      <div class="test-author"><div class="test-avatar">JD</div><div><strong>Jane Doe</strong><span>CEO, TechCorp</span></div></div>
    </div>
    <div class="test-card">
      <p class="test-quote">"The best tool I've ever used. Simple, powerful, and beautiful."</p>
      <div class="test-author"><div class="test-avatar">AS</div><div><strong>Alex Smith</strong><span>Designer</span></div></div>
    </div>
    <div class="test-card">
      <p class="test-quote">"Support is outstanding. They helped us every step of the way."</p>
      <div class="test-author"><div class="test-avatar">MJ</div><div><strong>Mike Johnson</strong><span>CTO, StartupXYZ</span></div></div>
    </div>
  </div>
  <div class="test-dots"></div>
</section>`,
    css: `.testimonials { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; background: linear-gradient(135deg, #0f0f23, #1a1a3e); padding: 4rem 2rem; }
.test-title { font-size: 2.5rem; color: #fff; margin-bottom: 3rem; }
.test-slider { position: relative; max-width: 600px; width: 100%; }
.test-card { display: none; background: rgba(255,255,255,0.05); backdrop-filter: blur(10px); border-radius: 20px; padding: 3rem; border: 1px solid rgba(255,255,255,0.1); animation: fadeIn 0.5s ease; }
.test-card.active { display: block; }
.test-quote { font-size: 1.25rem; color: #e0e0e0; line-height: 1.8; margin-bottom: 2rem; font-style: italic; }
.test-author { display: flex; align-items: center; gap: 1rem; }
.test-avatar { width: 50px; height: 50px; border-radius: 50%; background: linear-gradient(135deg, #00d4ff, #ff00ff); display: flex; align-items: center; justify-content: center; color: #fff; font-weight: bold; }
.test-author strong { display: block; color: #fff; }
.test-author span { color: #666; font-size: 0.875rem; }
.test-dots { display: flex; gap: 0.5rem; margin-top: 2rem; }
.test-dots .dot { width: 12px; height: 12px; border-radius: 50%; background: rgba(255,255,255,0.2); cursor: pointer; transition: background 0.3s; }
.test-dots .dot.active { background: #00d4ff; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`,
    js: `const cards = document.querySelectorAll('.test-card');
const dotsContainer = document.querySelector('.test-dots');
let current = 0;
cards.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => showSlide(i));
  dotsContainer?.appendChild(dot);
});
function showSlide(index) {
  cards.forEach(c => c.classList.remove('active'));
  document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
  cards[index]?.classList.add('active');
  document.querySelectorAll('.dot')[index]?.classList.add('active');
  current = index;
}
setInterval(() => showSlide((current + 1) % cards.length), 5000);`,
  },
  {
    id: 'gallery',
    name: 'Image Gallery Grid',
    category: 'Components',
    html: `<section class="gallery">
  <h2 class="gallery-title">Gallery</h2>
  <div class="gallery-grid">
    <div class="gallery-item" style="--hue: 200">
      <div class="gallery-placeholder">🌊</div>
      <div class="gallery-overlay"><span>Ocean View</span></div>
    </div>
    <div class="gallery-item tall" style="--hue: 300">
      <div class="gallery-placeholder">🏔️</div>
      <div class="gallery-overlay"><span>Mountains</span></div>
    </div>
    <div class="gallery-item" style="--hue: 120">
      <div class="gallery-placeholder">🌲</div>
      <div class="gallery-overlay"><span>Forest</span></div>
    </div>
    <div class="gallery-item wide" style="--hue: 30">
      <div class="gallery-placeholder">🌅</div>
      <div class="gallery-overlay"><span>Sunset</span></div>
    </div>
    <div class="gallery-item" style="--hue: 260">
      <div class="gallery-placeholder">🌌</div>
      <div class="gallery-overlay"><span>Night Sky</span></div>
    </div>
    <div class="gallery-item" style="--hue: 0">
      <div class="gallery-placeholder">🌹</div>
      <div class="gallery-overlay"><span>Flowers</span></div>
    </div>
  </div>
</section>`,
    css: `.gallery { min-height: 100vh; background: #0f0f23; padding: 4rem 2rem; }
.gallery-title { font-size: 2.5rem; color: #fff; text-align: center; margin-bottom: 3rem; }
.gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; max-width: 1000px; margin: 0 auto; grid-auto-rows: 200px; }
.gallery-item { position: relative; border-radius: 12px; overflow: hidden; cursor: pointer; background: hsl(var(--hue, 200), 50%, 15%); }
.gallery-item.tall { grid-row: span 2; }
.gallery-item.wide { grid-column: span 2; }
.gallery-placeholder { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-size: 4rem; transition: transform 0.5s; }
.gallery-item:hover .gallery-placeholder { transform: scale(1.1); }
.gallery-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); display: flex; align-items: flex-end; padding: 1.5rem; opacity: 0; transition: opacity 0.3s; }
.gallery-item:hover .gallery-overlay { opacity: 1; }
.gallery-overlay span { color: #fff; font-size: 1.25rem; font-weight: 600; }
@media (max-width: 600px) { .gallery-grid { grid-template-columns: 1fr 1fr; } .gallery-item.wide { grid-column: span 1; } }`,
    js: `document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', function() {
    this.style.transform = 'scale(0.95)';
    setTimeout(() => this.style.transform = '', 200);
  });
});`,
  },
  {
    id: 'counter',
    name: 'Animated Counter',
    category: 'Animations',
    html: `<section class="counter-section">
  <div class="counter-grid">
    <div class="counter-item"><span class="counter" data-target="1500">0</span><p>Happy Users</p></div>
    <div class="counter-item"><span class="counter" data-target="320">0</span><p>Projects Done</p></div>
    <div class="counter-item"><span class="counter" data-target="99">0</span><p>% Satisfaction</p></div>
    <div class="counter-item"><span class="counter" data-target="24">0</span><p>Awards Won</p></div>
  </div>
</section>`,
    css: `.counter-section { min-height: 60vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #0f0f23, #1a1a3e); padding: 4rem 2rem; }
.counter-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3rem; max-width: 900px; width: 100%; }
.counter-item { text-align: center; }
.counter { font-size: 3.5rem; font-weight: bold; color: #00d4ff; display: block; }
.counter-item p { color: #a0a0a0; margin-top: 0.5rem; font-size: 1.1rem; }
@media (max-width: 768px) { .counter-grid { grid-template-columns: repeat(2, 1fr); } }`,
    js: `const counters = document.querySelectorAll('.counter');
const speed = 50;
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      const target = +counter.getAttribute('data-target');
      const inc = target / (2000 / speed);
      const update = () => {
        const current = +counter.innerText;
        if (current < target) { counter.innerText = Math.ceil(current + inc); setTimeout(update, speed); }
        else { counter.innerText = target; }
      };
      update();
      observer.unobserve(counter);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => observer.observe(c));`,
  },
];

interface SnippetsLibraryProps {
  onInsert: (snippet: { html: string; css: string; js: string }) => void;
}

export function SnippetsLibrary({ onInsert }: SnippetsLibraryProps) {
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [...new Set(snippets.map(s => s.category))];
  
  const filteredSnippets = snippets.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !selectedCategory || s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleInsert = (snippet: Snippet) => {
    onInsert({ html: snippet.html, css: snippet.css, js: snippet.js });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8" title="Snippets Library">
          <Library className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Library className="h-5 w-5 text-primary" />
            Code Snippets Library
            <span className="text-xs text-muted-foreground font-normal ml-2">
              {snippets.length} Snippets
            </span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Suche Snippets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory(null)}
              className={cn(
                "px-3 py-1 text-xs rounded-full border transition-colors",
                !selectedCategory ? "bg-primary/20 border-primary text-primary" : "border-border text-muted-foreground hover:border-primary/50"
              )}
            >
              Alle
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                className={cn(
                  "px-3 py-1 text-xs rounded-full border transition-colors",
                  cat === selectedCategory ? "bg-primary/20 border-primary text-primary" : "border-border text-muted-foreground hover:border-primary/50"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <ScrollArea className="h-[50vh] mt-2">
          <div className="grid gap-3">
            {filteredSnippets.map(snippet => (
              <div
                key={snippet.id}
                className="p-4 rounded-lg border border-border bg-secondary/30 hover:bg-secondary/50 hover:border-primary/50 transition-all cursor-pointer group"
                onClick={() => handleInsert(snippet)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">{snippet.name}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {snippet.category} • HTML • CSS • JS
                    </p>
                  </div>
                  <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Plus className="h-4 w-4 mr-1" />
                    Einfügen
                  </Button>
                </div>
              </div>
            ))}
            {filteredSnippets.length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                Keine Snippets gefunden für "{search}"
              </p>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

```

---

## 📄 Datei: `src/components/StatusBar.tsx`

```typescript
import { forwardRef } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { Activity, Cpu, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';
import { AutoSaveIndicator } from './AutoSaveIndicator';
import type { AutoSaveStatus } from '@/hooks/useAutoSave';

interface StatusBarProps {
  codeSize: { html: number; css: number; js: number };
  historyLength: number;
  autoSaveStatus?: AutoSaveStatus;
  lastSavedAt?: Date | null;
  loggedIn?: boolean;
}

export const StatusBar = forwardRef<HTMLDivElement, StatusBarProps>(
  ({ codeSize, historyLength, autoSaveStatus = 'idle', lastSavedAt = null, loggedIn = false }, ref) => {
    const { theme } = useTheme();
    const [time, setTime] = useState(new Date());

    useEffect(() => {
      const interval = setInterval(() => setTime(new Date()), 1000);
      return () => clearInterval(interval);
    }, []);

    const totalChars = codeSize.html + codeSize.css + codeSize.js;
    const formatSize = (n: number) => n > 1000 ? `${(n / 1000).toFixed(1)}k` : n.toString();

    return (
      <div
        ref={ref}
        className="h-6 bg-secondary/50 border-t border-border flex items-center justify-between px-2 sm:px-3 text-[10px] sm:text-[11px] text-muted-foreground font-mono select-none shrink-0"
      >
        <div className="flex items-center gap-2 sm:gap-4 overflow-hidden">
          <div className="flex items-center gap-1">
            <Activity className="h-3 w-3 text-accent animate-pulse shrink-0" />
            <span>Ready</span>
          </div>
          <span className="opacity-50 hidden sm:inline">|</span>
          <div className="hidden sm:flex items-center gap-1">
            <Cpu className="h-3 w-3 shrink-0" />
            <span>H:{formatSize(codeSize.html)} C:{formatSize(codeSize.css)} J:{formatSize(codeSize.js)}</span>
          </div>
          <span className="opacity-50 hidden sm:inline">|</span>
          <span className="hidden sm:inline">{formatSize(totalChars)} chars</span>
          <span className="sm:hidden">{formatSize(totalChars)}c</span>
          <span className="opacity-50">|</span>
          <span>{historyLength}Δ</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <AutoSaveIndicator status={autoSaveStatus} lastSavedAt={lastSavedAt} loggedIn={loggedIn} />
          <span className="opacity-50 hidden sm:inline">|</span>
          <span className="capitalize hidden sm:inline">{theme}</span>
          <span className="opacity-50 hidden sm:inline">|</span>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3 shrink-0" />
            <span>{time.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </div>
      </div>
    );
  }
);

StatusBar.displayName = 'StatusBar';

```

---

## 📄 Datei: `src/components/ThemeSwitcher.tsx`

```typescript
import { Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/lib/utils';

export function ThemeSwitcher() {
  const { theme, setTheme, themes } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8" title="Theme wechseln">
          <Palette className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        {themes.map((t) => (
          <DropdownMenuItem
            key={t.id}
            onClick={() => setTheme(t.id)}
            className={cn(
              "flex items-center gap-3 cursor-pointer",
              theme === t.id && "bg-primary/20"
            )}
          >
            <span className="text-lg">{t.emoji}</span>
            <div className="flex-1">
              <span className="font-medium">{t.name}</span>
            </div>
            <div className="flex gap-1">
              <div
                className="w-3 h-3 rounded-full border border-border/50"
                style={{ backgroundColor: `hsl(${t.colors.primary})` }}
              />
              <div
                className="w-3 h-3 rounded-full border border-border/50"
                style={{ backgroundColor: `hsl(${t.colors.accent})` }}
              />
            </div>
            {theme === t.id && <span className="text-primary ml-1">✓</span>}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

```

---

## 📄 Datei: `src/components/VersionHistory.tsx`

```typescript
import { useEffect, useState } from 'react';
import { History, RotateCcw, Trash2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface Snapshot {
  id: string;
  html: string;
  css: string;
  js: string;
  created_at: string;
}

interface Props {
  userId: string | null;
  onRestore: (code: { html: string; css: string; js: string }) => void;
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60_000);
  if (m < 1) return 'gerade eben';
  if (m < 60) return `vor ${m} Min.`;
  const h = Math.floor(m / 60);
  if (h < 24) return `vor ${h} Std.`;
  return `vor ${Math.floor(h / 24)} T.`;
}

function bytes(n: number) {
  return n > 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`;
}

export function VersionHistory({ userId, onRestore }: Props) {
  const [open, setOpen] = useState(false);
  const [snapshots, setSnapshots] = useState<Snapshot[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    if (!userId) return;
    setLoading(true);
    const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const { data, error } = await supabase
      .from('code_snapshots')
      .select('id, html, css, js, created_at')
      .eq('user_id', userId)
      .gte('created_at', cutoff)
      .order('created_at', { ascending: false })
      .limit(100);
    setLoading(false);
    if (error) {
      toast.error('Verlauf konnte nicht geladen werden');
      return;
    }
    setSnapshots(data ?? []);
  };

  useEffect(() => {
    if (open) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, userId]);

  const handleRestore = (s: Snapshot) => {
    onRestore({ html: s.html, css: s.css, js: s.js });
    setOpen(false);
    toast.success(`Version vom ${new Date(s.created_at).toLocaleTimeString('de-DE')} wiederhergestellt`);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('code_snapshots').delete().eq('id', id);
    if (error) {
      toast.error('Löschen fehlgeschlagen');
      return;
    }
    setSnapshots(prev => prev.filter(s => s.id !== id));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="h-7 w-7" disabled={!userId}>
              <History className="h-3.5 w-3.5" />
            </Button>
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          {userId ? 'Versionsverlauf (24h)' : 'Login für Versionsverlauf'}
        </TooltipContent>
      </Tooltip>

      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <History className="h-4 w-4 text-primary" />
            Versionsverlauf
          </DialogTitle>
          <DialogDescription>
            Auto-Save-Snapshots der letzten 24 Stunden. Klicke zum Wiederherstellen.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-[400px] pr-3 -mr-3">
          {loading && (
            <div className="text-sm text-muted-foreground text-center py-8">Lade…</div>
          )}
          {!loading && snapshots.length === 0 && (
            <div className="text-sm text-muted-foreground text-center py-8">
              Noch keine Snapshots. Sobald du Code änderst, wird automatisch gesichert.
            </div>
          )}
          <div className="space-y-1.5">
            {snapshots.map((s, i) => {
              const total = s.html.length + s.css.length + s.js.length;
              return (
                <div
                  key={s.id}
                  className={cn(
                    'group flex items-center justify-between gap-2 p-2.5 rounded-md border border-border/60',
                    'bg-card/50 hover:bg-accent/10 hover:border-accent/40 transition-colors'
                  )}
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <Clock className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">
                        {new Date(s.created_at).toLocaleTimeString('de-DE', {
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit',
                        })}
                        {i === 0 && (
                          <span className="ml-2 text-[10px] uppercase tracking-wide text-accent font-mono">
                            Neueste
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-muted-foreground font-mono">
                        {timeAgo(s.created_at)} • H:{bytes(s.html.length)} C:{bytes(s.css.length)} J:{bytes(s.js.length)} • {bytes(total)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2 text-xs"
                      onClick={() => handleRestore(s)}
                    >
                      <RotateCcw className="h-3 w-3 mr-1" />
                      Laden
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 opacity-0 group-hover:opacity-100 text-destructive"
                      onClick={() => handleDelete(s.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

```

---

## 📄 Datei: `src/components/VoiceInput.tsx`

```typescript
import { useState, useEffect } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  className?: string;
}

export function VoiceInput({ onTranscript, className }: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setIsSupported(false);
    }
  }, []);

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      toast.error('Spracheingabe wird von diesem Browser nicht unterstützt');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'de-DE';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      toast.info('Ich höre zu... Sprich jetzt!');
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      onTranscript(transcript);
      toast.success(`Erkannt: "${transcript}"`);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      if (event.error === 'no-speech') {
        toast.error('Keine Sprache erkannt. Bitte versuche es erneut.');
      } else {
        toast.error('Fehler bei der Spracherkennung');
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  if (!isSupported) {
    return null;
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={startListening}
      disabled={isListening}
      className={cn(
        "h-8 w-8 relative",
        isListening && "text-destructive",
        className
      )}
      title="Spracheingabe"
    >
      {isListening ? (
        <>
          <MicOff className="h-4 w-4 animate-pulse" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full animate-ping" />
        </>
      ) : (
        <Mic className="h-4 w-4" />
      )}
    </Button>
  );
}

```

---

## 📄 Datei: `src/components/ui/accordion.tsx`

```typescript
import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item ref={ref} className={cn("border-b", className)} {...props} />
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("pb-4 pt-0", className)}>{children}</div>
  </AccordionPrimitive.Content>
));

AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };

```

---

## 📄 Datei: `src/components/ui/alert-dialog.tsx`

```typescript
import * as React from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const AlertDialog = AlertDialogPrimitive.Root;

const AlertDialogTrigger = AlertDialogPrimitive.Trigger;

const AlertDialogPortal = AlertDialogPrimitive.Portal;

const AlertDialogOverlay = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Overlay
    className={cn(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
    ref={ref}
  />
));
AlertDialogOverlay.displayName = AlertDialogPrimitive.Overlay.displayName;

const AlertDialogContent = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>
>(({ className, ...props }, ref) => (
  <AlertDialogPortal>
    <AlertDialogOverlay />
    <AlertDialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className,
      )}
      {...props}
    />
  </AlertDialogPortal>
));
AlertDialogContent.displayName = AlertDialogPrimitive.Content.displayName;

const AlertDialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col space-y-2 text-center sm:text-left", className)} {...props} />
);
AlertDialogHeader.displayName = "AlertDialogHeader";

const AlertDialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)} {...props} />
);
AlertDialogFooter.displayName = "AlertDialogFooter";

const AlertDialogTitle = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Title ref={ref} className={cn("text-lg font-semibold", className)} {...props} />
));
AlertDialogTitle.displayName = AlertDialogPrimitive.Title.displayName;

const AlertDialogDescription = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Description ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
AlertDialogDescription.displayName = AlertDialogPrimitive.Description.displayName;

const AlertDialogAction = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Action>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Action ref={ref} className={cn(buttonVariants(), className)} {...props} />
));
AlertDialogAction.displayName = AlertDialogPrimitive.Action.displayName;

const AlertDialogCancel = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Cancel>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Cancel
    ref={ref}
    className={cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", className)}
    {...props}
  />
));
AlertDialogCancel.displayName = AlertDialogPrimitive.Cancel.displayName;

export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
};

```

---

## 📄 Datei: `src/components/ui/alert.tsx`

```typescript
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        destructive: "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div ref={ref} role="alert" className={cn(alertVariants({ variant }), className)} {...props} />
));
Alert.displayName = "Alert";

const AlertTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h5 ref={ref} className={cn("mb-1 font-medium leading-none tracking-tight", className)} {...props} />
  ),
);
AlertTitle.displayName = "AlertTitle";

const AlertDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("text-sm [&_p]:leading-relaxed", className)} {...props} />
  ),
);
AlertDescription.displayName = "AlertDescription";

export { Alert, AlertTitle, AlertDescription };

```

---

## 📄 Datei: `src/components/ui/aspect-ratio.tsx`

```typescript
import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";

const AspectRatio = AspectRatioPrimitive.Root;

export { AspectRatio };

```

---

## 📄 Datei: `src/components/ui/avatar.tsx`

```typescript
import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";

import { cn } from "@/lib/utils";

const Avatar = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Root
    ref={ref}
    className={cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", className)}
    {...props}
  />
));
Avatar.displayName = AvatarPrimitive.Root.displayName;

const AvatarImage = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Image>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image ref={ref} className={cn("aspect-square h-full w-full", className)} {...props} />
));
AvatarImage.displayName = AvatarPrimitive.Image.displayName;

const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Fallback>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={cn("flex h-full w-full items-center justify-center rounded-full bg-muted", className)}
    {...props}
  />
));
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName;

export { Avatar, AvatarImage, AvatarFallback };

```

---

## 📄 Datei: `src/components/ui/badge.tsx`

```typescript
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };

```

---

## 📄 Datei: `src/components/ui/breadcrumb.tsx`

```typescript
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { ChevronRight, MoreHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";

const Breadcrumb = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<"nav"> & {
    separator?: React.ReactNode;
  }
>(({ ...props }, ref) => <nav ref={ref} aria-label="breadcrumb" {...props} />);
Breadcrumb.displayName = "Breadcrumb";

const BreadcrumbList = React.forwardRef<HTMLOListElement, React.ComponentPropsWithoutRef<"ol">>(
  ({ className, ...props }, ref) => (
    <ol
      ref={ref}
      className={cn(
        "flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5",
        className,
      )}
      {...props}
    />
  ),
);
BreadcrumbList.displayName = "BreadcrumbList";

const BreadcrumbItem = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<"li">>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cn("inline-flex items-center gap-1.5", className)} {...props} />
  ),
);
BreadcrumbItem.displayName = "BreadcrumbItem";

const BreadcrumbLink = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentPropsWithoutRef<"a"> & {
    asChild?: boolean;
  }
>(({ asChild, className, ...props }, ref) => {
  const Comp = asChild ? Slot : "a";

  return <Comp ref={ref} className={cn("transition-colors hover:text-foreground", className)} {...props} />;
});
BreadcrumbLink.displayName = "BreadcrumbLink";

const BreadcrumbPage = React.forwardRef<HTMLSpanElement, React.ComponentPropsWithoutRef<"span">>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("font-normal text-foreground", className)}
      {...props}
    />
  ),
);
BreadcrumbPage.displayName = "BreadcrumbPage";

const BreadcrumbSeparator = ({ children, className, ...props }: React.ComponentProps<"li">) => (
  <li role="presentation" aria-hidden="true" className={cn("[&>svg]:size-3.5", className)} {...props}>
    {children ?? <ChevronRight />}
  </li>
);
BreadcrumbSeparator.displayName = "BreadcrumbSeparator";

const BreadcrumbEllipsis = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span
    role="presentation"
    aria-hidden="true"
    className={cn("flex h-9 w-9 items-center justify-center", className)}
    {...props}
  >
    <MoreHorizontal className="h-4 w-4" />
    <span className="sr-only">More</span>
  </span>
);
BreadcrumbEllipsis.displayName = "BreadcrumbElipssis";

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};

```

---

## 📄 Datei: `src/components/ui/button.tsx`

```typescript
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };

```

---

## 📄 Datei: `src/components/ui/calendar.tsx`

```typescript
import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
        month: "space-y-4",
        caption: "flex justify-center pt-1 relative items-center",
        caption_label: "text-sm font-medium",
        nav: "space-x-1 flex items-center",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100",
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse space-y-1",
        head_row: "flex",
        head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
        row: "flex w-full mt-2",
        cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
        day: cn(buttonVariants({ variant: "ghost" }), "h-9 w-9 p-0 font-normal aria-selected:opacity-100"),
        day_range_end: "day-range-end",
        day_selected:
          "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
        day_today: "bg-accent text-accent-foreground",
        day_outside:
          "day-outside text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
        day_disabled: "text-muted-foreground opacity-50",
        day_range_middle: "aria-selected:bg-accent aria-selected:text-accent-foreground",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        IconLeft: ({ ..._props }) => <ChevronLeft className="h-4 w-4" />,
        IconRight: ({ ..._props }) => <ChevronRight className="h-4 w-4" />,
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };

```

---

## 📄 Datei: `src/components/ui/card.tsx`

```typescript
import * as React from "react";

import { cn } from "@/lib/utils";

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("rounded-lg border bg-card text-card-foreground shadow-sm", className)} {...props} />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
  ),
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("text-2xl font-semibold leading-none tracking-tight", className)} {...props} />
  ),
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
  ),
);
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />,
);
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center p-6 pt-0", className)} {...props} />
  ),
);
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };

```

---

## 📄 Datei: `src/components/ui/carousel.tsx`

```typescript
import * as React from "react";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];

type CarouselProps = {
  opts?: CarouselOptions;
  plugins?: CarouselPlugin;
  orientation?: "horizontal" | "vertical";
  setApi?: (api: CarouselApi) => void;
};

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: ReturnType<typeof useEmblaCarousel>[1];
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
} & CarouselProps;

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }

  return context;
}

const Carousel = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & CarouselProps>(
  ({ orientation = "horizontal", opts, setApi, plugins, className, children, ...props }, ref) => {
    const [carouselRef, api] = useEmblaCarousel(
      {
        ...opts,
        axis: orientation === "horizontal" ? "x" : "y",
      },
      plugins,
    );
    const [canScrollPrev, setCanScrollPrev] = React.useState(false);
    const [canScrollNext, setCanScrollNext] = React.useState(false);

    const onSelect = React.useCallback((api: CarouselApi) => {
      if (!api) {
        return;
      }

      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    }, []);

    const scrollPrev = React.useCallback(() => {
      api?.scrollPrev();
    }, [api]);

    const scrollNext = React.useCallback(() => {
      api?.scrollNext();
    }, [api]);

    const handleKeyDown = React.useCallback(
      (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          scrollPrev();
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          scrollNext();
        }
      },
      [scrollPrev, scrollNext],
    );

    React.useEffect(() => {
      if (!api || !setApi) {
        return;
      }

      setApi(api);
    }, [api, setApi]);

    React.useEffect(() => {
      if (!api) {
        return;
      }

      onSelect(api);
      api.on("reInit", onSelect);
      api.on("select", onSelect);

      return () => {
        api?.off("select", onSelect);
      };
    }, [api, onSelect]);

    return (
      <CarouselContext.Provider
        value={{
          carouselRef,
          api: api,
          opts,
          orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
          scrollPrev,
          scrollNext,
          canScrollPrev,
          canScrollNext,
        }}
      >
        <div
          ref={ref}
          onKeyDownCapture={handleKeyDown}
          className={cn("relative", className)}
          role="region"
          aria-roledescription="carousel"
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    );
  },
);
Carousel.displayName = "Carousel";

const CarouselContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { carouselRef, orientation } = useCarousel();

    return (
      <div ref={carouselRef} className="overflow-hidden">
        <div
          ref={ref}
          className={cn("flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col", className)}
          {...props}
        />
      </div>
    );
  },
);
CarouselContent.displayName = "CarouselContent";

const CarouselItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { orientation } = useCarousel();

    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="slide"
        className={cn("min-w-0 shrink-0 grow-0 basis-full", orientation === "horizontal" ? "pl-4" : "pt-4", className)}
        {...props}
      />
    );
  },
);
CarouselItem.displayName = "CarouselItem";

const CarouselPrevious = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Button>>(
  ({ className, variant = "outline", size = "icon", ...props }, ref) => {
    const { orientation, scrollPrev, canScrollPrev } = useCarousel();

    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        className={cn(
          "absolute h-8 w-8 rounded-full",
          orientation === "horizontal"
            ? "-left-12 top-1/2 -translate-y-1/2"
            : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
          className,
        )}
        disabled={!canScrollPrev}
        onClick={scrollPrev}
        {...props}
      >
        <ArrowLeft className="h-4 w-4" />
        <span className="sr-only">Previous slide</span>
      </Button>
    );
  },
);
CarouselPrevious.displayName = "CarouselPrevious";

const CarouselNext = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Button>>(
  ({ className, variant = "outline", size = "icon", ...props }, ref) => {
    const { orientation, scrollNext, canScrollNext } = useCarousel();

    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        className={cn(
          "absolute h-8 w-8 rounded-full",
          orientation === "horizontal"
            ? "-right-12 top-1/2 -translate-y-1/2"
            : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
          className,
        )}
        disabled={!canScrollNext}
        onClick={scrollNext}
        {...props}
      >
        <ArrowRight className="h-4 w-4" />
        <span className="sr-only">Next slide</span>
      </Button>
    );
  },
);
CarouselNext.displayName = "CarouselNext";

export { type CarouselApi, Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext };

```

---

## 📄 Datei: `src/components/ui/chart.tsx`

```typescript
import * as React from "react";
import * as RechartsPrimitive from "recharts";

import { cn } from "@/lib/utils";

// Format: { THEME_NAME: CSS_SELECTOR }
const THEMES = { light: "", dark: ".dark" } as const;

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode;
    icon?: React.ComponentType;
  } & ({ color?: string; theme?: never } | { color?: never; theme: Record<keyof typeof THEMES, string> });
};

type ChartContextProps = {
  config: ChartConfig;
};

const ChartContext = React.createContext<ChartContextProps | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }

  return context;
}

const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    config: ChartConfig;
    children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>["children"];
  }
>(({ id, className, children, config, ...props }, ref) => {
  const uniqueId = React.useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        ref={ref}
        className={cn(
          "flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-none [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-sector]:outline-none [&_.recharts-surface]:outline-none",
          className,
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>{children}</RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
});
ChartContainer.displayName = "Chart";

const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const colorConfig = Object.entries(config).filter(([_, config]) => config.theme || config.color);

  if (!colorConfig.length) {
    return null;
  }

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, itemConfig]) => {
    const color = itemConfig.theme?.[theme as keyof typeof itemConfig.theme] || itemConfig.color;
    return color ? `  --color-${key}: ${color};` : null;
  })
  .join("\n")}
}
`,
          )
          .join("\n"),
      }}
    />
  );
};

const ChartTooltip = RechartsPrimitive.Tooltip;

const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
    React.ComponentProps<"div"> & {
      hideLabel?: boolean;
      hideIndicator?: boolean;
      indicator?: "line" | "dot" | "dashed";
      nameKey?: string;
      labelKey?: string;
    }
>(
  (
    {
      active,
      payload,
      className,
      indicator = "dot",
      hideLabel = false,
      hideIndicator = false,
      label,
      labelFormatter,
      labelClassName,
      formatter,
      color,
      nameKey,
      labelKey,
    },
    ref,
  ) => {
    const { config } = useChart();

    const tooltipLabel = React.useMemo(() => {
      if (hideLabel || !payload?.length) {
        return null;
      }

      const [item] = payload;
      const key = `${labelKey || item.dataKey || item.name || "value"}`;
      const itemConfig = getPayloadConfigFromPayload(config, item, key);
      const value =
        !labelKey && typeof label === "string"
          ? config[label as keyof typeof config]?.label || label
          : itemConfig?.label;

      if (labelFormatter) {
        return <div className={cn("font-medium", labelClassName)}>{labelFormatter(value, payload)}</div>;
      }

      if (!value) {
        return null;
      }

      return <div className={cn("font-medium", labelClassName)}>{value}</div>;
    }, [label, labelFormatter, payload, hideLabel, labelClassName, config, labelKey]);

    if (!active || !payload?.length) {
      return null;
    }

    const nestLabel = payload.length === 1 && indicator !== "dot";

    return (
      <div
        ref={ref}
        className={cn(
          "grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl",
          className,
        )}
      >
        {!nestLabel ? tooltipLabel : null}
        <div className="grid gap-1.5">
          {payload.map((item, index) => {
            const key = `${nameKey || item.name || item.dataKey || "value"}`;
            const itemConfig = getPayloadConfigFromPayload(config, item, key);
            const indicatorColor = color || item.payload.fill || item.color;

            return (
              <div
                key={item.dataKey}
                className={cn(
                  "flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground",
                  indicator === "dot" && "items-center",
                )}
              >
                {formatter && item?.value !== undefined && item.name ? (
                  formatter(item.value, item.name, item, index, item.payload)
                ) : (
                  <>
                    {itemConfig?.icon ? (
                      <itemConfig.icon />
                    ) : (
                      !hideIndicator && (
                        <div
                          className={cn("shrink-0 rounded-[2px] border-[--color-border] bg-[--color-bg]", {
                            "h-2.5 w-2.5": indicator === "dot",
                            "w-1": indicator === "line",
                            "w-0 border-[1.5px] border-dashed bg-transparent": indicator === "dashed",
                            "my-0.5": nestLabel && indicator === "dashed",
                          })}
                          style={
                            {
                              "--color-bg": indicatorColor,
                              "--color-border": indicatorColor,
                            } as React.CSSProperties
                          }
                        />
                      )
                    )}
                    <div
                      className={cn(
                        "flex flex-1 justify-between leading-none",
                        nestLabel ? "items-end" : "items-center",
                      )}
                    >
                      <div className="grid gap-1.5">
                        {nestLabel ? tooltipLabel : null}
                        <span className="text-muted-foreground">{itemConfig?.label || item.name}</span>
                      </div>
                      {item.value && (
                        <span className="font-mono font-medium tabular-nums text-foreground">
                          {item.value.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);
ChartTooltipContent.displayName = "ChartTooltip";

const ChartLegend = RechartsPrimitive.Legend;

const ChartLegendContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> &
    Pick<RechartsPrimitive.LegendProps, "payload" | "verticalAlign"> & {
      hideIcon?: boolean;
      nameKey?: string;
    }
>(({ className, hideIcon = false, payload, verticalAlign = "bottom", nameKey }, ref) => {
  const { config } = useChart();

  if (!payload?.length) {
    return null;
  }

  return (
    <div
      ref={ref}
      className={cn("flex items-center justify-center gap-4", verticalAlign === "top" ? "pb-3" : "pt-3", className)}
    >
      {payload.map((item) => {
        const key = `${nameKey || item.dataKey || "value"}`;
        const itemConfig = getPayloadConfigFromPayload(config, item, key);

        return (
          <div
            key={item.value}
            className={cn("flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground")}
          >
            {itemConfig?.icon && !hideIcon ? (
              <itemConfig.icon />
            ) : (
              <div
                className="h-2 w-2 shrink-0 rounded-[2px]"
                style={{
                  backgroundColor: item.color,
                }}
              />
            )}
            {itemConfig?.label}
          </div>
        );
      })}
    </div>
  );
});
ChartLegendContent.displayName = "ChartLegend";

// Helper to extract item config from a payload.
function getPayloadConfigFromPayload(config: ChartConfig, payload: unknown, key: string) {
  if (typeof payload !== "object" || payload === null) {
    return undefined;
  }

  const payloadPayload =
    "payload" in payload && typeof payload.payload === "object" && payload.payload !== null
      ? payload.payload
      : undefined;

  let configLabelKey: string = key;

  if (key in payload && typeof payload[key as keyof typeof payload] === "string") {
    configLabelKey = payload[key as keyof typeof payload] as string;
  } else if (
    payloadPayload &&
    key in payloadPayload &&
    typeof payloadPayload[key as keyof typeof payloadPayload] === "string"
  ) {
    configLabelKey = payloadPayload[key as keyof typeof payloadPayload] as string;
  }

  return configLabelKey in config ? config[configLabelKey] : config[key as keyof typeof config];
}

export { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle };

```

---

## 📄 Datei: `src/components/ui/checkbox.tsx`

```typescript
import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      "peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator className={cn("flex items-center justify-center text-current")}>
      <Check className="h-4 w-4" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
));
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox };

```

---

## 📄 Datei: `src/components/ui/collapsible.tsx`

```typescript
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";

const Collapsible = CollapsiblePrimitive.Root;

const CollapsibleTrigger = CollapsiblePrimitive.CollapsibleTrigger;

const CollapsibleContent = CollapsiblePrimitive.CollapsibleContent;

export { Collapsible, CollapsibleTrigger, CollapsibleContent };

```

---

## 📄 Datei: `src/components/ui/command.tsx`

```typescript
import * as React from "react";
import { type DialogProps } from "@radix-ui/react-dialog";
import { Command as CommandPrimitive } from "cmdk";
import { Search } from "lucide-react";

import { cn } from "@/lib/utils";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const Command = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive>
>(({ className, ...props }, ref) => (
  <CommandPrimitive
    ref={ref}
    className={cn(
      "flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground",
      className,
    )}
    {...props}
  />
));
Command.displayName = CommandPrimitive.displayName;

interface CommandDialogProps extends DialogProps {}

const CommandDialog = ({ children, ...props }: CommandDialogProps) => {
  return (
    <Dialog {...props}>
      <DialogContent className="overflow-hidden p-0 shadow-lg">
        <Command className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
};

const CommandInput = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Input>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Input>
>(({ className, ...props }, ref) => (
  <div className="flex items-center border-b px-3" cmdk-input-wrapper="">
    <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
    <CommandPrimitive.Input
      ref={ref}
      className={cn(
        "flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  </div>
));

CommandInput.displayName = CommandPrimitive.Input.displayName;

const CommandList = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.List>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.List
    ref={ref}
    className={cn("max-h-[300px] overflow-y-auto overflow-x-hidden", className)}
    {...props}
  />
));

CommandList.displayName = CommandPrimitive.List.displayName;

const CommandEmpty = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Empty>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Empty>
>((props, ref) => <CommandPrimitive.Empty ref={ref} className="py-6 text-center text-sm" {...props} />);

CommandEmpty.displayName = CommandPrimitive.Empty.displayName;

const CommandGroup = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Group>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Group>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Group
    ref={ref}
    className={cn(
      "overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
      className,
    )}
    {...props}
  />
));

CommandGroup.displayName = CommandPrimitive.Group.displayName;

const CommandSeparator = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Separator ref={ref} className={cn("-mx-1 h-px bg-border", className)} {...props} />
));
CommandSeparator.displayName = CommandPrimitive.Separator.displayName;

const CommandItem = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Item>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled=true]:pointer-events-none data-[selected='true']:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:opacity-50",
      className,
    )}
    {...props}
  />
));

CommandItem.displayName = CommandPrimitive.Item.displayName;

const CommandShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => {
  return <span className={cn("ml-auto text-xs tracking-widest text-muted-foreground", className)} {...props} />;
};
CommandShortcut.displayName = "CommandShortcut";

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
};

```

---

## 📄 Datei: `src/components/ui/context-menu.tsx`

```typescript
import * as React from "react";
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import { Check, ChevronRight, Circle } from "lucide-react";

import { cn } from "@/lib/utils";

const ContextMenu = ContextMenuPrimitive.Root;

const ContextMenuTrigger = ContextMenuPrimitive.Trigger;

const ContextMenuGroup = ContextMenuPrimitive.Group;

const ContextMenuPortal = ContextMenuPrimitive.Portal;

const ContextMenuSub = ContextMenuPrimitive.Sub;

const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;

const ContextMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubTrigger> & {
    inset?: boolean;
  }
>(({ className, inset, children, ...props }, ref) => (
  <ContextMenuPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[state=open]:bg-accent data-[state=open]:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
      inset && "pl-8",
      className,
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto h-4 w-4" />
  </ContextMenuPrimitive.SubTrigger>
));
ContextMenuSubTrigger.displayName = ContextMenuPrimitive.SubTrigger.displayName;

const ContextMenuSubContent = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.SubContent
    ref={ref}
    className={cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className,
    )}
    {...props}
  />
));
ContextMenuSubContent.displayName = ContextMenuPrimitive.SubContent.displayName;

const ContextMenuContent = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Portal>
    <ContextMenuPrimitive.Content
      ref={ref}
      className={cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-in fade-in-80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className,
      )}
      {...props}
    />
  </ContextMenuPrimitive.Portal>
));
ContextMenuContent.displayName = ContextMenuPrimitive.Content.displayName;

const ContextMenuItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Item> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <ContextMenuPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      inset && "pl-8",
      className,
    )}
    {...props}
  />
));
ContextMenuItem.displayName = ContextMenuPrimitive.Item.displayName;

const ContextMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <ContextMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    checked={checked}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <ContextMenuPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </ContextMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </ContextMenuPrimitive.CheckboxItem>
));
ContextMenuCheckboxItem.displayName = ContextMenuPrimitive.CheckboxItem.displayName;

const ContextMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <ContextMenuPrimitive.RadioItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <ContextMenuPrimitive.ItemIndicator>
        <Circle className="h-2 w-2 fill-current" />
      </ContextMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </ContextMenuPrimitive.RadioItem>
));
ContextMenuRadioItem.displayName = ContextMenuPrimitive.RadioItem.displayName;

const ContextMenuLabel = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Label> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <ContextMenuPrimitive.Label
    ref={ref}
    className={cn("px-2 py-1.5 text-sm font-semibold text-foreground", inset && "pl-8", className)}
    {...props}
  />
));
ContextMenuLabel.displayName = ContextMenuPrimitive.Label.displayName;

const ContextMenuSeparator = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
));
ContextMenuSeparator.displayName = ContextMenuPrimitive.Separator.displayName;

const ContextMenuShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => {
  return <span className={cn("ml-auto text-xs tracking-widest text-muted-foreground", className)} {...props} />;
};
ContextMenuShortcut.displayName = "ContextMenuShortcut";

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
};

```

---

## 📄 Datei: `src/components/ui/dialog.tsx`

```typescript
import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

const Dialog = DialogPrimitive.Root;

const DialogTrigger = DialogPrimitive.Trigger;

const DialogPortal = DialogPrimitive.Portal;

const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className,
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity data-[state=open]:bg-accent data-[state=open]:text-muted-foreground hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
));
DialogContent.displayName = DialogPrimitive.Content.displayName;

const DialogHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col space-y-1.5 text-center sm:text-left", className)} {...props} />
);
DialogHeader.displayName = "DialogHeader";

const DialogFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)} {...props} />
);
DialogFooter.displayName = "DialogFooter";

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};

```

---

## 📄 Datei: `src/components/ui/drawer.tsx`

```typescript
import * as React from "react";
import { Drawer as DrawerPrimitive } from "vaul";

import { cn } from "@/lib/utils";

const Drawer = ({ shouldScaleBackground = true, ...props }: React.ComponentProps<typeof DrawerPrimitive.Root>) => (
  <DrawerPrimitive.Root shouldScaleBackground={shouldScaleBackground} {...props} />
);
Drawer.displayName = "Drawer";

const DrawerTrigger = DrawerPrimitive.Trigger;

const DrawerPortal = DrawerPrimitive.Portal;

const DrawerClose = DrawerPrimitive.Close;

const DrawerOverlay = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Overlay ref={ref} className={cn("fixed inset-0 z-50 bg-black/80", className)} {...props} />
));
DrawerOverlay.displayName = DrawerPrimitive.Overlay.displayName;

const DrawerContent = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DrawerPortal>
    <DrawerOverlay />
    <DrawerPrimitive.Content
      ref={ref}
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-[10px] border bg-background",
        className,
      )}
      {...props}
    >
      <div className="mx-auto mt-4 h-2 w-[100px] rounded-full bg-muted" />
      {children}
    </DrawerPrimitive.Content>
  </DrawerPortal>
));
DrawerContent.displayName = "DrawerContent";

const DrawerHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("grid gap-1.5 p-4 text-center sm:text-left", className)} {...props} />
);
DrawerHeader.displayName = "DrawerHeader";

const DrawerFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("mt-auto flex flex-col gap-2 p-4", className)} {...props} />
);
DrawerFooter.displayName = "DrawerFooter";

const DrawerTitle = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Title
    ref={ref}
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props}
  />
));
DrawerTitle.displayName = DrawerPrimitive.Title.displayName;

const DrawerDescription = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Description ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
DrawerDescription.displayName = DrawerPrimitive.Description.displayName;

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
};

```

---

## 📄 Datei: `src/components/ui/dropdown-menu.tsx`

```typescript
import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check, ChevronRight, Circle } from "lucide-react";

import { cn } from "@/lib/utils";

const DropdownMenu = DropdownMenuPrimitive.Root;

const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

const DropdownMenuGroup = DropdownMenuPrimitive.Group;

const DropdownMenuPortal = DropdownMenuPrimitive.Portal;

const DropdownMenuSub = DropdownMenuPrimitive.Sub;

const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;

const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean;
  }
>(({ className, inset, children, ...props }, ref) => (
  <DropdownMenuPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[state=open]:bg-accent focus:bg-accent",
      inset && "pl-8",
      className,
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto h-4 w-4" />
  </DropdownMenuPrimitive.SubTrigger>
));
DropdownMenuSubTrigger.displayName = DropdownMenuPrimitive.SubTrigger.displayName;

const DropdownMenuSubContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.SubContent
    ref={ref}
    className={cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className,
    )}
    {...props}
  />
));
DropdownMenuSubContent.displayName = DropdownMenuPrimitive.SubContent.displayName;

const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className,
      )}
      {...props}
    />
  </DropdownMenuPrimitive.Portal>
));
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;

const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      inset && "pl-8",
      className,
    )}
    {...props}
  />
));
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;

const DropdownMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <DropdownMenuPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    checked={checked}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.CheckboxItem>
));
DropdownMenuCheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName;

const DropdownMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <DropdownMenuPrimitive.RadioItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <DropdownMenuPrimitive.ItemIndicator>
        <Circle className="h-2 w-2 fill-current" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.RadioItem>
));
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName;

const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <DropdownMenuPrimitive.Label
    ref={ref}
    className={cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className)}
    {...props}
  />
));
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName;

const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <DropdownMenuPrimitive.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-muted", className)} {...props} />
));
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;

const DropdownMenuShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => {
  return <span className={cn("ml-auto text-xs tracking-widest opacity-60", className)} {...props} />;
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
};

```

---

## 📄 Datei: `src/components/ui/form.tsx`

```typescript
import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { Slot } from "@radix-ui/react-slot";
import { Controller, ControllerProps, FieldPath, FieldValues, FormProvider, useFormContext } from "react-hook-form";

import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

const Form = FormProvider;

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
};

const FormFieldContext = React.createContext<FormFieldContextValue>({} as FormFieldContextValue);

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
};

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext();

  const fieldState = getFieldState(fieldContext.name, formState);

  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>");
  }

  const { id } = itemContext;

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  };
};

type FormItemContextValue = {
  id: string;
};

const FormItemContext = React.createContext<FormItemContextValue>({} as FormItemContextValue);

const FormItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const id = React.useId();

    return (
      <FormItemContext.Provider value={{ id }}>
        <div ref={ref} className={cn("space-y-2", className)} {...props} />
      </FormItemContext.Provider>
    );
  },
);
FormItem.displayName = "FormItem";

const FormLabel = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => {
  const { error, formItemId } = useFormField();

  return <Label ref={ref} className={cn(error && "text-destructive", className)} htmlFor={formItemId} {...props} />;
});
FormLabel.displayName = "FormLabel";

const FormControl = React.forwardRef<React.ElementRef<typeof Slot>, React.ComponentPropsWithoutRef<typeof Slot>>(
  ({ ...props }, ref) => {
    const { error, formItemId, formDescriptionId, formMessageId } = useFormField();

    return (
      <Slot
        ref={ref}
        id={formItemId}
        aria-describedby={!error ? `${formDescriptionId}` : `${formDescriptionId} ${formMessageId}`}
        aria-invalid={!!error}
        {...props}
      />
    );
  },
);
FormControl.displayName = "FormControl";

const FormDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => {
    const { formDescriptionId } = useFormField();

    return <p ref={ref} id={formDescriptionId} className={cn("text-sm text-muted-foreground", className)} {...props} />;
  },
);
FormDescription.displayName = "FormDescription";

const FormMessage = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => {
    const { error, formMessageId } = useFormField();
    const body = error ? String(error?.message) : children;

    if (!body) {
      return null;
    }

    return (
      <p ref={ref} id={formMessageId} className={cn("text-sm font-medium text-destructive", className)} {...props}>
        {body}
      </p>
    );
  },
);
FormMessage.displayName = "FormMessage";

export { useFormField, Form, FormItem, FormLabel, FormControl, FormDescription, FormMessage, FormField };

```

---

## 📄 Datei: `src/components/ui/hover-card.tsx`

```typescript
import * as React from "react";
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";

import { cn } from "@/lib/utils";

const HoverCard = HoverCardPrimitive.Root;

const HoverCardTrigger = HoverCardPrimitive.Trigger;

const HoverCardContent = React.forwardRef<
  React.ElementRef<typeof HoverCardPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof HoverCardPrimitive.Content>
>(({ className, align = "center", sideOffset = 4, ...props }, ref) => (
  <HoverCardPrimitive.Content
    ref={ref}
    align={align}
    sideOffset={sideOffset}
    className={cn(
      "z-50 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className,
    )}
    {...props}
  />
));
HoverCardContent.displayName = HoverCardPrimitive.Content.displayName;

export { HoverCard, HoverCardTrigger, HoverCardContent };

```

---

## 📄 Datei: `src/components/ui/input-otp.tsx`

```typescript
import * as React from "react";
import { OTPInput, OTPInputContext } from "input-otp";
import { Dot } from "lucide-react";

import { cn } from "@/lib/utils";

const InputOTP = React.forwardRef<React.ElementRef<typeof OTPInput>, React.ComponentPropsWithoutRef<typeof OTPInput>>(
  ({ className, containerClassName, ...props }, ref) => (
    <OTPInput
      ref={ref}
      containerClassName={cn("flex items-center gap-2 has-[:disabled]:opacity-50", containerClassName)}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  ),
);
InputOTP.displayName = "InputOTP";

const InputOTPGroup = React.forwardRef<React.ElementRef<"div">, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("flex items-center", className)} {...props} />,
);
InputOTPGroup.displayName = "InputOTPGroup";

const InputOTPSlot = React.forwardRef<
  React.ElementRef<"div">,
  React.ComponentPropsWithoutRef<"div"> & { index: number }
>(({ index, className, ...props }, ref) => {
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext.slots[index];

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex h-10 w-10 items-center justify-center border-y border-r border-input text-sm transition-all first:rounded-l-md first:border-l last:rounded-r-md",
        isActive && "z-10 ring-2 ring-ring ring-offset-background",
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-caret-blink h-4 w-px bg-foreground duration-1000" />
        </div>
      )}
    </div>
  );
});
InputOTPSlot.displayName = "InputOTPSlot";

const InputOTPSeparator = React.forwardRef<React.ElementRef<"div">, React.ComponentPropsWithoutRef<"div">>(
  ({ ...props }, ref) => (
    <div ref={ref} role="separator" {...props}>
      <Dot />
    </div>
  ),
);
InputOTPSeparator.displayName = "InputOTPSeparator";

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };

```

---

## 📄 Datei: `src/components/ui/input.tsx`

```typescript
import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };

```

---

## 📄 Datei: `src/components/ui/label.tsx`

```typescript
import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> & VariantProps<typeof labelVariants>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root ref={ref} className={cn(labelVariants(), className)} {...props} />
));
Label.displayName = LabelPrimitive.Root.displayName;

export { Label };

```

---

## 📄 Datei: `src/components/ui/menubar.tsx`

```typescript
import * as React from "react";
import * as MenubarPrimitive from "@radix-ui/react-menubar";
import { Check, ChevronRight, Circle } from "lucide-react";

import { cn } from "@/lib/utils";

const MenubarMenu = MenubarPrimitive.Menu;

const MenubarGroup = MenubarPrimitive.Group;

const MenubarPortal = MenubarPrimitive.Portal;

const MenubarSub = MenubarPrimitive.Sub;

const MenubarRadioGroup = MenubarPrimitive.RadioGroup;

const Menubar = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Root>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Root
    ref={ref}
    className={cn("flex h-10 items-center space-x-1 rounded-md border bg-background p-1", className)}
    {...props}
  />
));
Menubar.displayName = MenubarPrimitive.Root.displayName;

const MenubarTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center rounded-sm px-3 py-1.5 text-sm font-medium outline-none data-[state=open]:bg-accent data-[state=open]:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    {...props}
  />
));
MenubarTrigger.displayName = MenubarPrimitive.Trigger.displayName;

const MenubarSubTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.SubTrigger> & {
    inset?: boolean;
  }
>(({ className, inset, children, ...props }, ref) => (
  <MenubarPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[state=open]:bg-accent data-[state=open]:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
      inset && "pl-8",
      className,
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto h-4 w-4" />
  </MenubarPrimitive.SubTrigger>
));
MenubarSubTrigger.displayName = MenubarPrimitive.SubTrigger.displayName;

const MenubarSubContent = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.SubContent
    ref={ref}
    className={cn(
      "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className,
    )}
    {...props}
  />
));
MenubarSubContent.displayName = MenubarPrimitive.SubContent.displayName;

const MenubarContent = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Content>
>(({ className, align = "start", alignOffset = -4, sideOffset = 8, ...props }, ref) => (
  <MenubarPrimitive.Portal>
    <MenubarPrimitive.Content
      ref={ref}
      align={align}
      alignOffset={alignOffset}
      sideOffset={sideOffset}
      className={cn(
        "z-50 min-w-[12rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className,
      )}
      {...props}
    />
  </MenubarPrimitive.Portal>
));
MenubarContent.displayName = MenubarPrimitive.Content.displayName;

const MenubarItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Item> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <MenubarPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      inset && "pl-8",
      className,
    )}
    {...props}
  />
));
MenubarItem.displayName = MenubarPrimitive.Item.displayName;

const MenubarCheckboxItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => (
  <MenubarPrimitive.CheckboxItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    checked={checked}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <MenubarPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </MenubarPrimitive.ItemIndicator>
    </span>
    {children}
  </MenubarPrimitive.CheckboxItem>
));
MenubarCheckboxItem.displayName = MenubarPrimitive.CheckboxItem.displayName;

const MenubarRadioItem = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => (
  <MenubarPrimitive.RadioItem
    ref={ref}
    className={cn(
      "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <MenubarPrimitive.ItemIndicator>
        <Circle className="h-2 w-2 fill-current" />
      </MenubarPrimitive.ItemIndicator>
    </span>
    {children}
  </MenubarPrimitive.RadioItem>
));
MenubarRadioItem.displayName = MenubarPrimitive.RadioItem.displayName;

const MenubarLabel = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Label> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <MenubarPrimitive.Label
    ref={ref}
    className={cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className)}
    {...props}
  />
));
MenubarLabel.displayName = MenubarPrimitive.Label.displayName;

const MenubarSeparator = React.forwardRef<
  React.ElementRef<typeof MenubarPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof MenubarPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <MenubarPrimitive.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-muted", className)} {...props} />
));
MenubarSeparator.displayName = MenubarPrimitive.Separator.displayName;

const MenubarShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => {
  return <span className={cn("ml-auto text-xs tracking-widest text-muted-foreground", className)} {...props} />;
};
MenubarShortcut.displayname = "MenubarShortcut";

export {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarLabel,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarPortal,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarGroup,
  MenubarSub,
  MenubarShortcut,
};

```

---

## 📄 Datei: `src/components/ui/navigation-menu.tsx`

```typescript
import * as React from "react";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

const NavigationMenu = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Root
    ref={ref}
    className={cn("relative z-10 flex max-w-max flex-1 items-center justify-center", className)}
    {...props}
  >
    {children}
    <NavigationMenuViewport />
  </NavigationMenuPrimitive.Root>
));
NavigationMenu.displayName = NavigationMenuPrimitive.Root.displayName;

const NavigationMenuList = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.List>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.List
    ref={ref}
    className={cn("group flex flex-1 list-none items-center justify-center space-x-1", className)}
    {...props}
  />
));
NavigationMenuList.displayName = NavigationMenuPrimitive.List.displayName;

const NavigationMenuItem = NavigationMenuPrimitive.Item;

const navigationMenuTriggerStyle = cva(
  "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50",
);

const NavigationMenuTrigger = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Trigger
    ref={ref}
    className={cn(navigationMenuTriggerStyle(), "group", className)}
    {...props}
  >
    {children}{" "}
    <ChevronDown
      className="relative top-[1px] ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180"
      aria-hidden="true"
    />
  </NavigationMenuPrimitive.Trigger>
));
NavigationMenuTrigger.displayName = NavigationMenuPrimitive.Trigger.displayName;

const NavigationMenuContent = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Content
    ref={ref}
    className={cn(
      "left-0 top-0 w-full data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 md:absolute md:w-auto",
      className,
    )}
    {...props}
  />
));
NavigationMenuContent.displayName = NavigationMenuPrimitive.Content.displayName;

const NavigationMenuLink = NavigationMenuPrimitive.Link;

const NavigationMenuViewport = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Viewport>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <div className={cn("absolute left-0 top-full flex justify-center")}>
    <NavigationMenuPrimitive.Viewport
      className={cn(
        "origin-top-center relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 md:w-[var(--radix-navigation-menu-viewport-width)]",
        className,
      )}
      ref={ref}
      {...props}
    />
  </div>
));
NavigationMenuViewport.displayName = NavigationMenuPrimitive.Viewport.displayName;

const NavigationMenuIndicator = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Indicator>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Indicator>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Indicator
    ref={ref}
    className={cn(
      "top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in",
      className,
    )}
    {...props}
  >
    <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
  </NavigationMenuPrimitive.Indicator>
));
NavigationMenuIndicator.displayName = NavigationMenuPrimitive.Indicator.displayName;

export {
  navigationMenuTriggerStyle,
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
};

```

---

## 📄 Datei: `src/components/ui/pagination.tsx`

```typescript
import * as React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";
import { ButtonProps, buttonVariants } from "@/components/ui/button";

const Pagination = ({ className, ...props }: React.ComponentProps<"nav">) => (
  <nav
    role="navigation"
    aria-label="pagination"
    className={cn("mx-auto flex w-full justify-center", className)}
    {...props}
  />
);
Pagination.displayName = "Pagination";

const PaginationContent = React.forwardRef<HTMLUListElement, React.ComponentProps<"ul">>(
  ({ className, ...props }, ref) => (
    <ul ref={ref} className={cn("flex flex-row items-center gap-1", className)} {...props} />
  ),
);
PaginationContent.displayName = "PaginationContent";

const PaginationItem = React.forwardRef<HTMLLIElement, React.ComponentProps<"li">>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn("", className)} {...props} />
));
PaginationItem.displayName = "PaginationItem";

type PaginationLinkProps = {
  isActive?: boolean;
} & Pick<ButtonProps, "size"> &
  React.ComponentProps<"a">;

const PaginationLink = ({ className, isActive, size = "icon", ...props }: PaginationLinkProps) => (
  <a
    aria-current={isActive ? "page" : undefined}
    className={cn(
      buttonVariants({
        variant: isActive ? "outline" : "ghost",
        size,
      }),
      className,
    )}
    {...props}
  />
);
PaginationLink.displayName = "PaginationLink";

const PaginationPrevious = ({ className, ...props }: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink aria-label="Go to previous page" size="default" className={cn("gap-1 pl-2.5", className)} {...props}>
    <ChevronLeft className="h-4 w-4" />
    <span>Previous</span>
  </PaginationLink>
);
PaginationPrevious.displayName = "PaginationPrevious";

const PaginationNext = ({ className, ...props }: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink aria-label="Go to next page" size="default" className={cn("gap-1 pr-2.5", className)} {...props}>
    <span>Next</span>
    <ChevronRight className="h-4 w-4" />
  </PaginationLink>
);
PaginationNext.displayName = "PaginationNext";

const PaginationEllipsis = ({ className, ...props }: React.ComponentProps<"span">) => (
  <span aria-hidden className={cn("flex h-9 w-9 items-center justify-center", className)} {...props}>
    <MoreHorizontal className="h-4 w-4" />
    <span className="sr-only">More pages</span>
  </span>
);
PaginationEllipsis.displayName = "PaginationEllipsis";

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};

```

---

## 📄 Datei: `src/components/ui/popover.tsx`

```typescript
import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";

import { cn } from "@/lib/utils";

const Popover = PopoverPrimitive.Root;

const PopoverTrigger = PopoverPrimitive.Trigger;

const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, align = "center", sideOffset = 4, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        "z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className,
      )}
      {...props}
    />
  </PopoverPrimitive.Portal>
));
PopoverContent.displayName = PopoverPrimitive.Content.displayName;

export { Popover, PopoverTrigger, PopoverContent };

```

---

## 📄 Datei: `src/components/ui/progress.tsx`

```typescript
import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";

import { cn } from "@/lib/utils";

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn("relative h-4 w-full overflow-hidden rounded-full bg-secondary", className)}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="h-full w-full flex-1 bg-primary transition-all"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
));
Progress.displayName = ProgressPrimitive.Root.displayName;

export { Progress };

```

---

## 📄 Datei: `src/components/ui/radio-group.tsx`

```typescript
import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { Circle } from "lucide-react";

import { cn } from "@/lib/utils";

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => {
  return <RadioGroupPrimitive.Root className={cn("grid gap-2", className)} {...props} ref={ref} />;
});
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName;

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>
>(({ className, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={cn(
        "aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
        <Circle className="h-2.5 w-2.5 fill-current text-current" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
});
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName;

export { RadioGroup, RadioGroupItem };

```

---

## 📄 Datei: `src/components/ui/resizable.tsx`

```typescript
import { GripVertical } from "lucide-react";
import * as ResizablePrimitive from "react-resizable-panels";

import { cn } from "@/lib/utils";

const ResizablePanelGroup = ({ className, ...props }: React.ComponentProps<typeof ResizablePrimitive.PanelGroup>) => (
  <ResizablePrimitive.PanelGroup
    className={cn("flex h-full w-full data-[panel-group-direction=vertical]:flex-col", className)}
    {...props}
  />
);

const ResizablePanel = ResizablePrimitive.Panel;

const ResizableHandle = ({
  withHandle,
  className,
  ...props
}: React.ComponentProps<typeof ResizablePrimitive.PanelResizeHandle> & {
  withHandle?: boolean;
}) => (
  <ResizablePrimitive.PanelResizeHandle
    className={cn(
      "relative flex w-px items-center justify-center bg-border after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-1 data-[panel-group-direction=vertical]:after:w-full data-[panel-group-direction=vertical]:after:-translate-y-1/2 data-[panel-group-direction=vertical]:after:translate-x-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1 [&[data-panel-group-direction=vertical]>div]:rotate-90",
      className,
    )}
    {...props}
  >
    {withHandle && (
      <div className="z-10 flex h-4 w-3 items-center justify-center rounded-sm border bg-border">
        <GripVertical className="h-2.5 w-2.5" />
      </div>
    )}
  </ResizablePrimitive.PanelResizeHandle>
);

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };

```

---

## 📄 Datei: `src/components/ui/scroll-area.tsx`

```typescript
import * as React from "react";
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";

import { cn } from "@/lib/utils";

const ScrollArea = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <ScrollAreaPrimitive.Root ref={ref} className={cn("relative overflow-hidden", className)} {...props}>
    <ScrollAreaPrimitive.Viewport className="h-full w-full rounded-[inherit]">{children}</ScrollAreaPrimitive.Viewport>
    <ScrollBar />
    <ScrollAreaPrimitive.Corner />
  </ScrollAreaPrimitive.Root>
));
ScrollArea.displayName = ScrollAreaPrimitive.Root.displayName;

const ScrollBar = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>,
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>
>(({ className, orientation = "vertical", ...props }, ref) => (
  <ScrollAreaPrimitive.ScrollAreaScrollbar
    ref={ref}
    orientation={orientation}
    className={cn(
      "flex touch-none select-none transition-colors",
      orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent p-[1px]",
      orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-[1px]",
      className,
    )}
    {...props}
  >
    <ScrollAreaPrimitive.ScrollAreaThumb className="relative flex-1 rounded-full bg-border" />
  </ScrollAreaPrimitive.ScrollAreaScrollbar>
));
ScrollBar.displayName = ScrollAreaPrimitive.ScrollAreaScrollbar.displayName;

export { ScrollArea, ScrollBar };

```

---

## 📄 Datei: `src/components/ui/select.tsx`

```typescript
import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, ChevronUp } from "lucide-react";

import { cn } from "@/lib/utils";

const Select = SelectPrimitive.Root;

const SelectGroup = SelectPrimitive.Group;

const SelectValue = SelectPrimitive.Value;

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      className,
    )}
    {...props}
  >
    {children}
    <SelectPrimitive.Icon asChild>
      <ChevronDown className="h-4 w-4 opacity-50" />
    </SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>
));
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn("flex cursor-default items-center justify-center py-1", className)}
    {...props}
  >
    <ChevronUp className="h-4 w-4" />
  </SelectPrimitive.ScrollUpButton>
));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;

const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn("flex cursor-default items-center justify-center py-1", className)}
    {...props}
  >
    <ChevronDown className="h-4 w-4" />
  </SelectPrimitive.ScrollDownButton>
));
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        position === "popper" &&
          "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className,
      )}
      position={position}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          "p-1",
          position === "popper" &&
            "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]",
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));
SelectContent.displayName = SelectPrimitive.Content.displayName;

const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label ref={ref} className={cn("py-1.5 pl-8 pr-2 text-sm font-semibold", className)} {...props} />
));
SelectLabel.displayName = SelectPrimitive.Label.displayName;

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground",
      className,
    )}
    {...props}
  >
    <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
      <SelectPrimitive.ItemIndicator>
        <Check className="h-4 w-4" />
      </SelectPrimitive.ItemIndicator>
    </span>

    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));
SelectItem.displayName = SelectPrimitive.Item.displayName;

const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-muted", className)} {...props} />
));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
};

```

---

## 📄 Datei: `src/components/ui/separator.tsx`

```typescript
import * as React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";

import { cn } from "@/lib/utils";

const Separator = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => (
  <SeparatorPrimitive.Root
    ref={ref}
    decorative={decorative}
    orientation={orientation}
    className={cn("shrink-0 bg-border", orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", className)}
    {...props}
  />
));
Separator.displayName = SeparatorPrimitive.Root.displayName;

export { Separator };

```

---

## 📄 Datei: `src/components/ui/sheet.tsx`

```typescript
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

const Sheet = SheetPrimitive.Root;

const SheetTrigger = SheetPrimitive.Trigger;

const SheetClose = SheetPrimitive.Close;

const SheetPortal = SheetPrimitive.Portal;

const SheetOverlay = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Overlay
    className={cn(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    )}
    {...props}
    ref={ref}
  />
));
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName;

const sheetVariants = cva(
  "fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
        bottom:
          "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
        left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
        right:
          "inset-y-0 right-0 h-full w-3/4  border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm",
      },
    },
    defaultVariants: {
      side: "right",
    },
  },
);

interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content>,
    VariantProps<typeof sheetVariants> {}

const SheetContent = React.forwardRef<React.ElementRef<typeof SheetPrimitive.Content>, SheetContentProps>(
  ({ side = "right", className, children, ...props }, ref) => (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content ref={ref} className={cn(sheetVariants({ side }), className)} {...props}>
        {children}
        <SheetPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity data-[state=open]:bg-secondary hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPortal>
  ),
);
SheetContent.displayName = SheetPrimitive.Content.displayName;

const SheetHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col space-y-2 text-center sm:text-left", className)} {...props} />
);
SheetHeader.displayName = "SheetHeader";

const SheetFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)} {...props} />
);
SheetFooter.displayName = "SheetFooter";

const SheetTitle = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Title ref={ref} className={cn("text-lg font-semibold text-foreground", className)} {...props} />
));
SheetTitle.displayName = SheetPrimitive.Title.displayName;

const SheetDescription = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Description ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
SheetDescription.displayName = SheetPrimitive.Description.displayName;

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
};

```

---

## 📄 Datei: `src/components/ui/sidebar.tsx`

```typescript
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { VariantProps, cva } from "class-variance-authority";
import { PanelLeft } from "lucide-react";

import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const SIDEBAR_COOKIE_NAME = "sidebar:state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_MOBILE = "18rem";
const SIDEBAR_WIDTH_ICON = "3rem";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

type SidebarContext = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContext | null>(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }

  return context;
}

const SidebarProvider = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
  }
>(({ defaultOpen = true, open: openProp, onOpenChange: setOpenProp, className, style, children, ...props }, ref) => {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value;
      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
    },
    [setOpenProp, open],
  );

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
  }, [isMobile, setOpen, setOpenMobile]);

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleSidebar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed";

  const contextValue = React.useMemo<SidebarContext>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar],
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider delayDuration={0}>
        <div
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
              ...style,
            } as React.CSSProperties
          }
          className={cn("group/sidebar-wrapper flex min-h-svh w-full has-[[data-variant=inset]]:bg-sidebar", className)}
          ref={ref}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  );
});
SidebarProvider.displayName = "SidebarProvider";

const Sidebar = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    side?: "left" | "right";
    variant?: "sidebar" | "floating" | "inset";
    collapsible?: "offcanvas" | "icon" | "none";
  }
>(({ side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, ...props }, ref) => {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();

  if (collapsible === "none") {
    return (
      <div
        className={cn("flex h-full w-[--sidebar-width] flex-col bg-sidebar text-sidebar-foreground", className)}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    );
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          data-sidebar="sidebar"
          data-mobile="true"
          className="w-[--sidebar-width] bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
          side={side}
        >
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div
      ref={ref}
      className="group peer hidden text-sidebar-foreground md:block"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        className={cn(
          "relative h-svh w-[--sidebar-width] bg-transparent transition-[width] duration-200 ease-linear",
          "group-data-[collapsible=offcanvas]:w-0",
          "group-data-[side=right]:rotate-180",
          variant === "floating" || variant === "inset"
            ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4))]"
            : "group-data-[collapsible=icon]:w-[--sidebar-width-icon]",
        )}
      />
      <div
        className={cn(
          "fixed inset-y-0 z-10 hidden h-svh w-[--sidebar-width] transition-[left,right,width] duration-200 ease-linear md:flex",
          side === "left"
            ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]"
            : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
          // Adjust the padding for floating and inset variants.
          variant === "floating" || variant === "inset"
            ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4)_+2px)]"
            : "group-data-[collapsible=icon]:w-[--sidebar-width-icon] group-data-[side=left]:border-r group-data-[side=right]:border-l",
          className,
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          className="flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow"
        >
          {children}
        </div>
      </div>
    </div>
  );
});
Sidebar.displayName = "Sidebar";

const SidebarTrigger = React.forwardRef<React.ElementRef<typeof Button>, React.ComponentProps<typeof Button>>(
  ({ className, onClick, ...props }, ref) => {
    const { toggleSidebar } = useSidebar();

    return (
      <Button
        ref={ref}
        data-sidebar="trigger"
        variant="ghost"
        size="icon"
        className={cn("h-7 w-7", className)}
        onClick={(event) => {
          onClick?.(event);
          toggleSidebar();
        }}
        {...props}
      >
        <PanelLeft />
        <span className="sr-only">Toggle Sidebar</span>
      </Button>
    );
  },
);
SidebarTrigger.displayName = "SidebarTrigger";

const SidebarRail = React.forwardRef<HTMLButtonElement, React.ComponentProps<"button">>(
  ({ className, ...props }, ref) => {
    const { toggleSidebar } = useSidebar();

    return (
      <button
        ref={ref}
        data-sidebar="rail"
        aria-label="Toggle Sidebar"
        tabIndex={-1}
        onClick={toggleSidebar}
        title="Toggle Sidebar"
        className={cn(
          "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] group-data-[side=left]:-right-4 group-data-[side=right]:left-0 hover:after:bg-sidebar-border sm:flex",
          "[[data-side=left]_&]:cursor-w-resize [[data-side=right]_&]:cursor-e-resize",
          "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
          "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full group-data-[collapsible=offcanvas]:hover:bg-sidebar",
          "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
          "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
          className,
        )}
        {...props}
      />
    );
  },
);
SidebarRail.displayName = "SidebarRail";

const SidebarInset = React.forwardRef<HTMLDivElement, React.ComponentProps<"main">>(({ className, ...props }, ref) => {
  return (
    <main
      ref={ref}
      className={cn(
        "relative flex min-h-svh flex-1 flex-col bg-background",
        "peer-data-[variant=inset]:min-h-[calc(100svh-theme(spacing.4))] md:peer-data-[variant=inset]:m-2 md:peer-data-[state=collapsed]:peer-data-[variant=inset]:ml-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow",
        className,
      )}
      {...props}
    />
  );
});
SidebarInset.displayName = "SidebarInset";

const SidebarInput = React.forwardRef<React.ElementRef<typeof Input>, React.ComponentProps<typeof Input>>(
  ({ className, ...props }, ref) => {
    return (
      <Input
        ref={ref}
        data-sidebar="input"
        className={cn(
          "h-8 w-full bg-background shadow-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
          className,
        )}
        {...props}
      />
    );
  },
);
SidebarInput.displayName = "SidebarInput";

const SidebarHeader = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(({ className, ...props }, ref) => {
  return <div ref={ref} data-sidebar="header" className={cn("flex flex-col gap-2 p-2", className)} {...props} />;
});
SidebarHeader.displayName = "SidebarHeader";

const SidebarFooter = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(({ className, ...props }, ref) => {
  return <div ref={ref} data-sidebar="footer" className={cn("flex flex-col gap-2 p-2", className)} {...props} />;
});
SidebarFooter.displayName = "SidebarFooter";

const SidebarSeparator = React.forwardRef<React.ElementRef<typeof Separator>, React.ComponentProps<typeof Separator>>(
  ({ className, ...props }, ref) => {
    return (
      <Separator
        ref={ref}
        data-sidebar="separator"
        className={cn("mx-2 w-auto bg-sidebar-border", className)}
        {...props}
      />
    );
  },
);
SidebarSeparator.displayName = "SidebarSeparator";

const SidebarContent = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        className,
      )}
      {...props}
    />
  );
});
SidebarContent.displayName = "SidebarContent";

const SidebarGroup = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  );
});
SidebarGroup.displayName = "SidebarGroup";

const SidebarGroupLabel = React.forwardRef<HTMLDivElement, React.ComponentProps<"div"> & { asChild?: boolean }>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "div";

    return (
      <Comp
        ref={ref}
        data-sidebar="group-label"
        className={cn(
          "flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 outline-none ring-sidebar-ring transition-[margin,opa] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
          "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
          className,
        )}
        {...props}
      />
    );
  },
);
SidebarGroupLabel.displayName = "SidebarGroupLabel";

const SidebarGroupAction = React.forwardRef<HTMLButtonElement, React.ComponentProps<"button"> & { asChild?: boolean }>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        data-sidebar="group-action"
        className={cn(
          "absolute right-3 top-3.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
          // Increases the hit area of the button on mobile.
          "after:absolute after:-inset-2 after:md:hidden",
          "group-data-[collapsible=icon]:hidden",
          className,
        )}
        {...props}
      />
    );
  },
);
SidebarGroupAction.displayName = "SidebarGroupAction";

const SidebarGroupContent = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-sidebar="group-content" className={cn("w-full text-sm", className)} {...props} />
  ),
);
SidebarGroupContent.displayName = "SidebarGroupContent";

const SidebarMenu = React.forwardRef<HTMLUListElement, React.ComponentProps<"ul">>(({ className, ...props }, ref) => (
  <ul ref={ref} data-sidebar="menu" className={cn("flex w-full min-w-0 flex-col gap-1", className)} {...props} />
));
SidebarMenu.displayName = "SidebarMenu";

const SidebarMenuItem = React.forwardRef<HTMLLIElement, React.ComponentProps<"li">>(({ className, ...props }, ref) => (
  <li ref={ref} data-sidebar="menu-item" className={cn("group/menu-item relative", className)} {...props} />
));
SidebarMenuItem.displayName = "SidebarMenuItem";

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-2 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        outline:
          "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]",
      },
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 text-sm group-data-[collapsible=icon]:!p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean;
    isActive?: boolean;
    tooltip?: string | React.ComponentProps<typeof TooltipContent>;
  } & VariantProps<typeof sidebarMenuButtonVariants>
>(({ asChild = false, isActive = false, variant = "default", size = "default", tooltip, className, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  const { isMobile, state } = useSidebar();

  const button = (
    <Comp
      ref={ref}
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      className={cn(sidebarMenuButtonVariants({ variant, size }), className)}
      {...props}
    />
  );

  if (!tooltip) {
    return button;
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    };
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side="right" align="center" hidden={state !== "collapsed" || isMobile} {...tooltip} />
    </Tooltip>
  );
});
SidebarMenuButton.displayName = "SidebarMenuButton";

const SidebarMenuAction = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean;
    showOnHover?: boolean;
  }
>(({ className, asChild = false, showOnHover = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      ref={ref}
      data-sidebar="menu-action"
      className={cn(
        "absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring transition-transform peer-hover/menu-button:text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 after:md:hidden",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        showOnHover &&
          "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground md:opacity-0",
        className,
      )}
      {...props}
    />
  );
});
SidebarMenuAction.displayName = "SidebarMenuAction";

const SidebarMenuBadge = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-sidebar="menu-badge"
      className={cn(
        "pointer-events-none absolute right-1 flex h-5 min-w-5 select-none items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-sidebar-foreground",
        "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  ),
);
SidebarMenuBadge.displayName = "SidebarMenuBadge";

const SidebarMenuSkeleton = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    showIcon?: boolean;
  }
>(({ className, showIcon = false, ...props }, ref) => {
  // Random width between 50 to 90%.
  const width = React.useMemo(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`;
  }, []);

  return (
    <div
      ref={ref}
      data-sidebar="menu-skeleton"
      className={cn("flex h-8 items-center gap-2 rounded-md px-2", className)}
      {...props}
    >
      {showIcon && <Skeleton className="size-4 rounded-md" data-sidebar="menu-skeleton-icon" />}
      <Skeleton
        className="h-4 max-w-[--skeleton-width] flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  );
});
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton";

const SidebarMenuSub = React.forwardRef<HTMLUListElement, React.ComponentProps<"ul">>(
  ({ className, ...props }, ref) => (
    <ul
      ref={ref}
      data-sidebar="menu-sub"
      className={cn(
        "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5",
        "group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  ),
);
SidebarMenuSub.displayName = "SidebarMenuSub";

const SidebarMenuSubItem = React.forwardRef<HTMLLIElement, React.ComponentProps<"li">>(({ ...props }, ref) => (
  <li ref={ref} {...props} />
));
SidebarMenuSubItem.displayName = "SidebarMenuSubItem";

const SidebarMenuSubButton = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentProps<"a"> & {
    asChild?: boolean;
    size?: "sm" | "md";
    isActive?: boolean;
  }
>(({ asChild = false, size = "md", isActive, className, ...props }, ref) => {
  const Comp = asChild ? Slot : "a";

  return (
    <Comp
      ref={ref}
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={cn(
        "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground outline-none ring-sidebar-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground",
        "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground",
        size === "sm" && "text-xs",
        size === "md" && "text-sm",
        "group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  );
});
SidebarMenuSubButton.displayName = "SidebarMenuSubButton";

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};

```

---

## 📄 Datei: `src/components/ui/skeleton.tsx`

```typescript
import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("animate-pulse rounded-md bg-muted", className)} {...props} />;
}

export { Skeleton };

```

---

## 📄 Datei: `src/components/ui/slider.tsx`

```typescript
import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";

import { cn } from "@/lib/utils";

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn("relative flex w-full touch-none select-none items-center", className)}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary">
      <SliderPrimitive.Range className="absolute h-full bg-primary" />
    </SliderPrimitive.Track>
    <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
  </SliderPrimitive.Root>
));
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };

```

---

## 📄 Datei: `src/components/ui/sonner.tsx`

```typescript
import { useTheme } from "next-themes";
import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };

```

---

## 📄 Datei: `src/components/ui/switch.tsx`

```typescript
import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";

import { cn } from "@/lib/utils";

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0",
      )}
    />
  </SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };

```

---

## 📄 Datei: `src/components/ui/table.tsx`

```typescript
import * as React from "react";

import { cn } from "@/lib/utils";

const Table = React.forwardRef<HTMLTableElement, React.HTMLAttributes<HTMLTableElement>>(
  ({ className, ...props }, ref) => (
    <div className="relative w-full overflow-auto">
      <table ref={ref} className={cn("w-full caption-bottom text-sm", className)} {...props} />
    </div>
  ),
);
Table.displayName = "Table";

const TableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <thead ref={ref} className={cn("[&_tr]:border-b", className)} {...props} />,
);
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <tbody ref={ref} className={cn("[&_tr:last-child]:border-0", className)} {...props} />
  ),
);
TableBody.displayName = "TableBody";

const TableFooter = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <tfoot ref={ref} className={cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className)} {...props} />
  ),
);
TableFooter.displayName = "TableFooter";

const TableRow = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => (
    <tr
      ref={ref}
      className={cn("border-b transition-colors data-[state=selected]:bg-muted hover:bg-muted/50", className)}
      {...props}
    />
  ),
);
TableRow.displayName = "TableRow";

const TableHead = React.forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <th
      ref={ref}
      className={cn(
        "h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    />
  ),
);
TableHead.displayName = "TableHead";

const TableCell = React.forwardRef<HTMLTableCellElement, React.TdHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <td ref={ref} className={cn("p-4 align-middle [&:has([role=checkbox])]:pr-0", className)} {...props} />
  ),
);
TableCell.displayName = "TableCell";

const TableCaption = React.forwardRef<HTMLTableCaptionElement, React.HTMLAttributes<HTMLTableCaptionElement>>(
  ({ className, ...props }, ref) => (
    <caption ref={ref} className={cn("mt-4 text-sm text-muted-foreground", className)} {...props} />
  ),
);
TableCaption.displayName = "TableCaption";

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption };

```

---

## 📄 Datei: `src/components/ui/tabs.tsx`

```typescript
import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn } from "@/lib/utils";

const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
      className,
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className,
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };

```

---

## 📄 Datei: `src/components/ui/textarea.tsx`

```typescript
import * as React from "react";

import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };

```

---

## 📄 Datei: `src/components/ui/toast.tsx`

```typescript
import * as React from "react";
import * as ToastPrimitives from "@radix-ui/react-toast";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

const ToastProvider = ToastPrimitives.Provider;

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
      className,
    )}
    {...props}
  />
));
ToastViewport.displayName = ToastPrimitives.Viewport.displayName;

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        destructive: "destructive group border-destructive bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> & VariantProps<typeof toastVariants>
>(({ className, variant, ...props }, ref) => {
  return <ToastPrimitives.Root ref={ref} className={cn(toastVariants({ variant }), className)} {...props} />;
});
Toast.displayName = ToastPrimitives.Root.displayName;

const ToastAction = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Action>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Action>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Action
    ref={ref}
    className={cn(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
ToastAction.displayName = ToastPrimitives.Action.displayName;

const ToastClose = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Close>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Close
    ref={ref}
    className={cn(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      className,
    )}
    toast-close=""
    {...props}
  >
    <X className="h-4 w-4" />
  </ToastPrimitives.Close>
));
ToastClose.displayName = ToastPrimitives.Close.displayName;

const ToastTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Title ref={ref} className={cn("text-sm font-semibold", className)} {...props} />
));
ToastTitle.displayName = ToastPrimitives.Title.displayName;

const ToastDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Description ref={ref} className={cn("text-sm opacity-90", className)} {...props} />
));
ToastDescription.displayName = ToastPrimitives.Description.displayName;

type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>;

type ToastActionElement = React.ReactElement<typeof ToastAction>;

export {
  type ToastProps,
  type ToastActionElement,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
};

```

---

## 📄 Datei: `src/components/ui/toaster.tsx`

```typescript
import { useToast } from "@/hooks/use-toast";
import { Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from "@/components/ui/toast";

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast key={id} {...props}>
            <div className="grid gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && <ToastDescription>{description}</ToastDescription>}
            </div>
            {action}
            <ToastClose />
          </Toast>
        );
      })}
      <ToastViewport />
    </ToastProvider>
  );
}

```

---

## 📄 Datei: `src/components/ui/toggle-group.tsx`

```typescript
import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { toggleVariants } from "@/components/ui/toggle";

const ToggleGroupContext = React.createContext<VariantProps<typeof toggleVariants>>({
  size: "default",
  variant: "default",
});

const ToggleGroup = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root> & VariantProps<typeof toggleVariants>
>(({ className, variant, size, children, ...props }, ref) => (
  <ToggleGroupPrimitive.Root ref={ref} className={cn("flex items-center justify-center gap-1", className)} {...props}>
    <ToggleGroupContext.Provider value={{ variant, size }}>{children}</ToggleGroupContext.Provider>
  </ToggleGroupPrimitive.Root>
));

ToggleGroup.displayName = ToggleGroupPrimitive.Root.displayName;

const ToggleGroupItem = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item> & VariantProps<typeof toggleVariants>
>(({ className, children, variant, size, ...props }, ref) => {
  const context = React.useContext(ToggleGroupContext);

  return (
    <ToggleGroupPrimitive.Item
      ref={ref}
      className={cn(
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        className,
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  );
});

ToggleGroupItem.displayName = ToggleGroupPrimitive.Item.displayName;

export { ToggleGroup, ToggleGroupItem };

```

---

## 📄 Datei: `src/components/ui/toggle.tsx`

```typescript
import * as React from "react";
import * as TogglePrimitive from "@radix-ui/react-toggle";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const toggleVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors hover:bg-muted hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "h-10 px-3",
        sm: "h-9 px-2.5",
        lg: "h-11 px-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const Toggle = React.forwardRef<
  React.ElementRef<typeof TogglePrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>
>(({ className, variant, size, ...props }, ref) => (
  <TogglePrimitive.Root ref={ref} className={cn(toggleVariants({ variant, size, className }))} {...props} />
));

Toggle.displayName = TogglePrimitive.Root.displayName;

export { Toggle, toggleVariants };

```

---

## 📄 Datei: `src/components/ui/tooltip.tsx`

```typescript
import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

import { cn } from "@/lib/utils";

const TooltipProvider = TooltipPrimitive.Provider;

const Tooltip = TooltipPrimitive.Root;

const TooltipTrigger = TooltipPrimitive.Trigger;

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(
      "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      className,
    )}
    {...props}
  />
));
TooltipContent.displayName = TooltipPrimitive.Content.displayName;

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };

```

---

## 📄 Datei: `src/components/ui/use-toast.ts`

```typescript
import { useToast, toast } from "@/hooks/use-toast";

export { useToast, toast };

```

---

## 📄 Datei: `src/contexts/ThemeContext.tsx`

```typescript
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Theme = 'cyber' | 'retro' | 'minimal' | 'nord' | 'sunset';

interface ThemeColors {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  border: string;
  input: string;
  ring: string;
  editorBg: string;
  editorLine: string;
  editorGutter: string;
  glowPrimary: string;
  glowAccent: string;
}

interface ThemeConfig {
  id: Theme;
  name: string;
  emoji: string;
  colors: ThemeColors;
}

const themeConfigs: ThemeConfig[] = [
  {
    id: 'cyber',
    name: 'Cyberpunk',
    emoji: '⚡',
    colors: {
      background: '222 47% 6%',
      foreground: '210 40% 96%',
      card: '222 47% 9%',
      cardForeground: '210 40% 96%',
      popover: '222 47% 11%',
      popoverForeground: '210 40% 96%',
      primary: '186 100% 50%',
      primaryForeground: '222 47% 6%',
      secondary: '222 30% 14%',
      secondaryForeground: '210 40% 90%',
      muted: '222 30% 12%',
      mutedForeground: '215 20% 55%',
      accent: '142 76% 45%',
      accentForeground: '222 47% 6%',
      destructive: '0 84% 55%',
      border: '222 30% 18%',
      input: '222 30% 15%',
      ring: '186 100% 50%',
      editorBg: '222 47% 7%',
      editorLine: '222 30% 12%',
      editorGutter: '222 30% 10%',
      glowPrimary: '186 100% 50%',
      glowAccent: '142 76% 45%',
    },
  },
  {
    id: 'retro',
    name: 'Retro Terminal',
    emoji: '🕹️',
    colors: {
      background: '60 5% 6%',
      foreground: '50 80% 80%',
      card: '60 5% 9%',
      cardForeground: '50 80% 80%',
      popover: '60 5% 11%',
      popoverForeground: '50 80% 80%',
      primary: '39 100% 50%',
      primaryForeground: '60 5% 6%',
      secondary: '40 10% 14%',
      secondaryForeground: '50 60% 80%',
      muted: '40 10% 12%',
      mutedForeground: '40 15% 50%',
      accent: '350 80% 55%',
      accentForeground: '0 0% 100%',
      destructive: '0 70% 50%',
      border: '40 15% 20%',
      input: '40 10% 15%',
      ring: '39 100% 50%',
      editorBg: '60 5% 7%',
      editorLine: '40 10% 12%',
      editorGutter: '40 10% 10%',
      glowPrimary: '39 100% 50%',
      glowAccent: '350 80% 55%',
    },
  },
  {
    id: 'minimal',
    name: 'Minimal Dark',
    emoji: '🌑',
    colors: {
      background: '0 0% 7%',
      foreground: '0 0% 90%',
      card: '0 0% 10%',
      cardForeground: '0 0% 90%',
      popover: '0 0% 12%',
      popoverForeground: '0 0% 90%',
      primary: '0 0% 85%',
      primaryForeground: '0 0% 7%',
      secondary: '0 0% 14%',
      secondaryForeground: '0 0% 80%',
      muted: '0 0% 12%',
      mutedForeground: '0 0% 50%',
      accent: '0 0% 60%',
      accentForeground: '0 0% 7%',
      destructive: '0 60% 50%',
      border: '0 0% 18%',
      input: '0 0% 14%',
      ring: '0 0% 85%',
      editorBg: '0 0% 8%',
      editorLine: '0 0% 13%',
      editorGutter: '0 0% 11%',
      glowPrimary: '0 0% 85%',
      glowAccent: '0 0% 60%',
    },
  },
  {
    id: 'nord',
    name: 'Aurora Nord',
    emoji: '❄️',
    colors: {
      background: '220 16% 14%',
      foreground: '219 28% 88%',
      card: '220 16% 18%',
      cardForeground: '219 28% 88%',
      popover: '220 16% 20%',
      popoverForeground: '219 28% 88%',
      primary: '193 43% 67%',
      primaryForeground: '220 16% 14%',
      secondary: '220 16% 22%',
      secondaryForeground: '219 28% 80%',
      muted: '220 16% 20%',
      mutedForeground: '219 14% 55%',
      accent: '311 34% 58%',
      accentForeground: '220 16% 14%',
      destructive: '354 42% 56%',
      border: '220 16% 26%',
      input: '220 16% 22%',
      ring: '193 43% 67%',
      editorBg: '220 16% 15%',
      editorLine: '220 16% 20%',
      editorGutter: '220 16% 17%',
      glowPrimary: '193 43% 67%',
      glowAccent: '311 34% 58%',
    },
  },
  {
    id: 'sunset',
    name: 'Sunset Fire',
    emoji: '🌅',
    colors: {
      background: '15 20% 7%',
      foreground: '30 50% 92%',
      card: '15 20% 10%',
      cardForeground: '30 50% 92%',
      popover: '15 20% 12%',
      popoverForeground: '30 50% 92%',
      primary: '25 95% 53%',
      primaryForeground: '15 20% 7%',
      secondary: '15 15% 15%',
      secondaryForeground: '30 40% 85%',
      muted: '15 15% 13%',
      mutedForeground: '15 15% 50%',
      accent: '340 82% 52%',
      accentForeground: '0 0% 100%',
      destructive: '0 85% 55%',
      border: '15 15% 20%',
      input: '15 15% 16%',
      ring: '25 95% 53%',
      editorBg: '15 20% 8%',
      editorLine: '15 15% 13%',
      editorGutter: '15 15% 11%',
      glowPrimary: '25 95% 53%',
      glowAccent: '340 82% 52%',
    },
  },
];

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  themes: ThemeConfig[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('codelab-theme');
    return (saved as Theme) || 'cyber';
  });

  useEffect(() => {
    localStorage.setItem('codelab-theme', theme);
    const root = document.documentElement;
    const config = themeConfigs.find(t => t.id === theme);
    if (!config) return;

    const c = config.colors;
    root.style.setProperty('--background', c.background);
    root.style.setProperty('--foreground', c.foreground);
    root.style.setProperty('--card', c.card);
    root.style.setProperty('--card-foreground', c.cardForeground);
    root.style.setProperty('--popover', c.popover);
    root.style.setProperty('--popover-foreground', c.popoverForeground);
    root.style.setProperty('--primary', c.primary);
    root.style.setProperty('--primary-foreground', c.primaryForeground);
    root.style.setProperty('--secondary', c.secondary);
    root.style.setProperty('--secondary-foreground', c.secondaryForeground);
    root.style.setProperty('--muted', c.muted);
    root.style.setProperty('--muted-foreground', c.mutedForeground);
    root.style.setProperty('--accent', c.accent);
    root.style.setProperty('--accent-foreground', c.accentForeground);
    root.style.setProperty('--destructive', c.destructive);
    root.style.setProperty('--border', c.border);
    root.style.setProperty('--input', c.input);
    root.style.setProperty('--ring', c.ring);
    root.style.setProperty('--editor-bg', c.editorBg);
    root.style.setProperty('--editor-line', c.editorLine);
    root.style.setProperty('--editor-gutter', c.editorGutter);
    root.style.setProperty('--glow-primary', c.glowPrimary);
    root.style.setProperty('--glow-accent', c.glowAccent);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: themeConfigs }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
}

```

---

## 📄 Datei: `src/hooks/use-mobile.tsx`

```typescript
import * as React from "react";

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}

```

---

## 📄 Datei: `src/hooks/use-toast.ts`

```typescript
import * as React from "react";

import type { ToastActionElement, ToastProps } from "@/components/ui/toast";

const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;

type ToasterToast = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
};

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
} as const;

let count = 0;

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}

type ActionType = typeof actionTypes;

type Action =
  | {
      type: ActionType["ADD_TOAST"];
      toast: ToasterToast;
    }
  | {
      type: ActionType["UPDATE_TOAST"];
      toast: Partial<ToasterToast>;
    }
  | {
      type: ActionType["DISMISS_TOAST"];
      toastId?: ToasterToast["id"];
    }
  | {
      type: ActionType["REMOVE_TOAST"];
      toastId?: ToasterToast["id"];
    };

interface State {
  toasts: ToasterToast[];
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>();

const addToRemoveQueue = (toastId: string) => {
  if (toastTimeouts.has(toastId)) {
    return;
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId);
    dispatch({
      type: "REMOVE_TOAST",
      toastId: toastId,
    });
  }, TOAST_REMOVE_DELAY);

  toastTimeouts.set(toastId, timeout);
};

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      };

    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map((t) => (t.id === action.toast.id ? { ...t, ...action.toast } : t)),
      };

    case "DISMISS_TOAST": {
      const { toastId } = action;

      // ! Side effects ! - This could be extracted into a dismissToast() action,
      // but I'll keep it here for simplicity
      if (toastId) {
        addToRemoveQueue(toastId);
      } else {
        state.toasts.forEach((toast) => {
          addToRemoveQueue(toast.id);
        });
      }

      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === undefined
            ? {
                ...t,
                open: false,
              }
            : t,
        ),
      };
    }
    case "REMOVE_TOAST":
      if (action.toastId === undefined) {
        return {
          ...state,
          toasts: [],
        };
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      };
  }
};

const listeners: Array<(state: State) => void> = [];

let memoryState: State = { toasts: [] };

function dispatch(action: Action) {
  memoryState = reducer(memoryState, action);
  listeners.forEach((listener) => {
    listener(memoryState);
  });
}

type Toast = Omit<ToasterToast, "id">;

function toast({ ...props }: Toast) {
  const id = genId();

  const update = (props: ToasterToast) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props, id },
    });
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id });

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss();
      },
    },
  });

  return {
    id: id,
    dismiss,
    update,
  };
}

function useToast() {
  const [state, setState] = React.useState<State>(memoryState);

  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, [state]);

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: "DISMISS_TOAST", toastId }),
  };
}

export { useToast, toast };

```

---

## 📄 Datei: `src/hooks/useAutoSave.ts`

```typescript
import { useEffect, useRef, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

export type AutoSaveStatus = 'idle' | 'saving' | 'saved' | 'error';

interface CodeState {
  html: string;
  css: string;
  js: string;
}

const LOCAL_KEY = 'codelab:autosave';
const CLOUD_PROJECT_KEY = 'codelab:autosave:projectId';
const SNAPSHOT_KEY = 'codelab:lastSnapshotAt';
const DEBOUNCE_MS = 1500;
const SNAPSHOT_INTERVAL_MS = 30_000; // history snapshot at most every 30s

export function useAutoSave(code: CodeState, userId: string | null) {
  const [status, setStatus] = useState<AutoSaveStatus>('idle');
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);
  const timerRef = useRef<number | null>(null);
  const lastSerialized = useRef<string>('');

  useEffect(() => {
    const serialized = JSON.stringify(code);
    if (serialized === lastSerialized.current) return;
    if (!code.html && !code.css && !code.js) return;

    if (timerRef.current) window.clearTimeout(timerRef.current);
    setStatus('saving');

    timerRef.current = window.setTimeout(async () => {
      try {
        // Always save locally
        localStorage.setItem(
          LOCAL_KEY,
          JSON.stringify({ ...code, savedAt: new Date().toISOString() })
        );

        // Save to cloud if logged in
        if (userId) {
          const existingId = localStorage.getItem(CLOUD_PROJECT_KEY);
          if (existingId) {
            const { error } = await supabase
              .from('projects')
              .update({
                html: code.html,
                css: code.css,
                js: code.js,
                updated_at: new Date().toISOString(),
              })
              .eq('id', existingId)
              .eq('user_id', userId);
            if (error) throw error;
          } else {
            const { data, error } = await supabase
              .from('projects')
              .insert({
                user_id: userId,
                name: 'Auto-Save',
                html: code.html,
                css: code.css,
                js: code.js,
              })
              .select('id')
              .single();
            if (error) throw error;
            if (data?.id) localStorage.setItem(CLOUD_PROJECT_KEY, data.id);
          }

          // Version-history snapshot (max once per SNAPSHOT_INTERVAL_MS)
          const lastSnap = Number(localStorage.getItem(SNAPSHOT_KEY) || 0);
          if (Date.now() - lastSnap > SNAPSHOT_INTERVAL_MS) {
            await supabase.from('code_snapshots').insert({
              user_id: userId,
              html: code.html,
              css: code.css,
              js: code.js,
            });
            localStorage.setItem(SNAPSHOT_KEY, String(Date.now()));
            const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
            await supabase
              .from('code_snapshots')
              .delete()
              .eq('user_id', userId)
              .lt('created_at', cutoff);
          }
        }

        lastSerialized.current = serialized;
        setLastSavedAt(new Date());
        setStatus('saved');
      } catch (err) {
        console.error('[AutoSave] failed', err);
        setStatus('error');
      }
    }, DEBOUNCE_MS);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [code, userId]);

  return { status, lastSavedAt };
}

export function loadAutoSave(): CodeState | null {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed.html !== 'string') return null;
    return { html: parsed.html, css: parsed.css ?? '', js: parsed.js ?? '' };
  } catch {
    return null;
  }
}

```

---

## 📄 Datei: `src/hooks/useCodeHistory.ts`

```typescript
import { useState, useCallback } from 'react';

interface CodeState {
  html: string;
  css: string;
  js: string;
}

interface HistoryState {
  past: CodeState[];
  present: CodeState;
  future: CodeState[];
}

export function useCodeHistory(initialState: CodeState) {
  const [history, setHistory] = useState<HistoryState>({
    past: [],
    present: initialState,
    future: [],
  });

  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;

  const push = useCallback((newState: CodeState) => {
    setHistory(prev => ({
      past: [...prev.past, prev.present].slice(-50), // Keep last 50 states
      present: newState,
      future: [],
    }));
  }, []);

  const undo = useCallback(() => {
    setHistory(prev => {
      if (prev.past.length === 0) return prev;
      
      const previous = prev.past[prev.past.length - 1];
      const newPast = prev.past.slice(0, -1);
      
      return {
        past: newPast,
        present: previous,
        future: [prev.present, ...prev.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setHistory(prev => {
      if (prev.future.length === 0) return prev;
      
      const next = prev.future[0];
      const newFuture = prev.future.slice(1);
      
      return {
        past: [...prev.past, prev.present],
        present: next,
        future: newFuture,
      };
    });
  }, []);

  const reset = useCallback((newState: CodeState) => {
    setHistory({
      past: [],
      present: newState,
      future: [],
    });
  }, []);

  return {
    code: history.present,
    push,
    undo,
    redo,
    reset,
    canUndo,
    canRedo,
    historyLength: history.past.length,
  };
}

```

---

## 📄 Datei: `src/integrations/supabase/client.ts`

```typescript
// This file is automatically generated. Do not edit it directly.
import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// Import the supabase client like this:
// import { supabase } from "@/integrations/supabase/client";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});
```

---

## 📄 Datei: `src/integrations/supabase/types.ts`

```typescript
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      ai_memory: {
        Row: {
          confidence: number
          created_at: string
          id: string
          key: string
          memory_type: string
          updated_at: string
          user_id: string
          value: string
        }
        Insert: {
          confidence?: number
          created_at?: string
          id?: string
          key: string
          memory_type?: string
          updated_at?: string
          user_id: string
          value?: string
        }
        Update: {
          confidence?: number
          created_at?: string
          id?: string
          key?: string
          memory_type?: string
          updated_at?: string
          user_id?: string
          value?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          session_id: string
          user_id: string
        }
        Insert: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          session_id?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          session_id?: string
          user_id?: string
        }
        Relationships: []
      }
      code_snapshots: {
        Row: {
          created_at: string
          css: string
          html: string
          id: string
          js: string
          label: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          css?: string
          html?: string
          id?: string
          js?: string
          label?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          css?: string
          html?: string
          id?: string
          js?: string
          label?: string | null
          user_id?: string
        }
        Relationships: []
      }
      generated_apps: {
        Row: {
          created_at: string
          css: string
          html: string
          id: string
          js: string
          name: string
          prompt: string
          summary: string | null
          tags: string[] | null
          user_id: string | null
        }
        Insert: {
          created_at?: string
          css?: string
          html?: string
          id?: string
          js?: string
          name?: string
          prompt?: string
          summary?: string | null
          tags?: string[] | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          css?: string
          html?: string
          id?: string
          js?: string
          name?: string
          prompt?: string
          summary?: string | null
          tags?: string[] | null
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          email: string | null
          id: string
        }
        Insert: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          created_at: string
          css: string
          html: string
          id: string
          js: string
          name: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          css?: string
          html?: string
          id?: string
          js?: string
          name?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          css?: string
          html?: string
          id?: string
          js?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

```

---

## 📄 Datei: `src/lib/utils.ts`

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

```

---

## 📄 Datei: `src/pages/Index.tsx`

```typescript
import { useState, useCallback, useEffect } from 'react';
import { CodeEditor, defaultCode } from '@/components/CodeEditor';
import { CodePreview } from '@/components/CodePreview';
import { AIChat } from '@/components/AIChat';
import { EditorTabs } from '@/components/EditorTabs';
import { CodeToolbar } from '@/components/CodeToolbar';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';
import { SnippetsLibrary } from '@/components/SnippetsLibrary';
import { ImageToCode } from '@/components/ImageToCode';
import { MultiFusion } from '@/components/MultiFusion';
import { LiveConsole } from '@/components/LiveConsole';
import { StatusBar } from '@/components/StatusBar';
import { AuthDialog } from '@/components/AuthDialog';
import { ProjectManager } from '@/components/ProjectManager';
import { AppLibrary } from '@/components/AppLibrary';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { KeyboardShortcuts } from '@/components/KeyboardShortcuts';
import { FileUpload } from '@/components/FileUpload';
import { AutoSaveIndicator } from '@/components/AutoSaveIndicator';
import { VersionHistory } from '@/components/VersionHistory';
import { Code2, Undo2, Redo2, Maximize2, Minimize2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { useIsMobile } from '@/hooks/use-mobile';
import { useCodeHistory } from '@/hooks/useCodeHistory';
import { useAutoSave, loadAutoSave } from '@/hooks/useAutoSave';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface ConsoleLog {
  type: 'log' | 'error' | 'warn' | 'info';
  message: string;
  timestamp: Date;
}

export default function Index() {
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'javascript'>('html');
  const [showAIPanel, setShowAIPanel] = useState(!isMobile);
  const [showEditorPanel, setShowEditorPanel] = useState(true);
  const [showPreviewPanel, setShowPreviewPanel] = useState(!isMobile);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState<ConsoleLog[]>([]);
  const [previewKey, setPreviewKey] = useState(0);
  const [user, setUser] = useState<any>(null);
  const [mobilePanel, setMobilePanel] = useState<'ai' | 'editor' | 'preview'>('editor');

  // Auth listener
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const restored = typeof window !== 'undefined' ? loadAutoSave() : null;
  const {
    code,
    push: pushHistory,
    undo,
    redo,
    reset: resetHistory,
    canUndo,
    canRedo,
    historyLength,
  } = useCodeHistory({
    html: restored?.html ?? defaultCode.html.defaultValue,
    css: restored?.css ?? defaultCode.css.defaultValue,
    js: restored?.js ?? defaultCode.javascript.defaultValue,
  });

  const { status: autoSaveStatus, lastSavedAt } = useAutoSave(code, user?.id ?? null);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          if (canRedo) redo();
        } else {
          if (canUndo) undo();
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
        e.preventDefault();
        if (canRedo) redo();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canUndo, canRedo, undo, redo]);

  const handleCodeChange = useCallback((value: string) => {
    const newCode = {
      ...code,
      [activeTab === 'javascript' ? 'js' : activeTab]: value,
    };
    pushHistory(newCode);
  }, [activeTab, code, pushHistory]);

  const handleCodeGenerated = useCallback((generatedCode: { html: string; css: string; javascript: string }) => {
    const newCode = {
      html: generatedCode.html || code.html,
      css: generatedCode.css || code.css,
      js: generatedCode.javascript || code.js,
    };
    pushHistory(newCode);
    setPreviewKey(k => k + 1);
    if (isMobile) setMobilePanel('preview');
  }, [code, pushHistory, isMobile]);

  const handleCodeLoaded = useCallback((loadedCode: { html: string; css: string; js: string }) => {
    resetHistory(loadedCode);
    setPreviewKey(k => k + 1);
  }, [resetHistory]);

  const handleSnippetInsert = useCallback((snippet: { html: string; css: string; js: string }) => {
    const newCode = {
      html: code.html + '\n\n' + snippet.html,
      css: code.css + '\n\n' + snippet.css,
      js: code.js + '\n\n' + snippet.js,
    };
    pushHistory(newCode);
    setPreviewKey(k => k + 1);
    toast.success('Snippet eingefügt!');
  }, [code, pushHistory]);

  const handleConsoleLog = useCallback((log: ConsoleLog) => {
    setConsoleLogs(prev => [...prev, log].slice(-100));
  }, []);

  const clearConsoleLogs = useCallback(() => {
    setConsoleLogs([]);
  }, []);

  const handleRun = useCallback(() => {
    setConsoleLogs([]);
    setPreviewKey(k => k + 1);
    if (isMobile) setMobilePanel('preview');
    toast.success('Preview aktualisiert!', { duration: 1500 });
  }, [isMobile]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const currentValue = activeTab === 'javascript' ? code.js : code[activeTab];

  const ensureOneVisible = (panel: 'ai' | 'editor' | 'preview', newValue: boolean) => {
    const panels = {
      ai: panel === 'ai' ? newValue : showAIPanel,
      editor: panel === 'editor' ? newValue : showEditorPanel,
      preview: panel === 'preview' ? newValue : showPreviewPanel,
    };
    if (!panels.ai && !panels.editor && !panels.preview) return;
    if (panel === 'ai') setShowAIPanel(newValue);
    if (panel === 'editor') setShowEditorPanel(newValue);
    if (panel === 'preview') setShowPreviewPanel(newValue);
  };

  const visiblePanelCount = [showAIPanel, showEditorPanel, showPreviewPanel].filter(Boolean).length;

  // Mobile: show only one panel at a time
  const renderMobileContent = () => {
    switch (mobilePanel) {
      case 'ai':
        return (
          <div key="ai" className="h-full mobile-panel-enter">
            <AIChat
              onCodeGenerated={handleCodeGenerated}
              currentCode={code}
              className="h-full rounded-none border-0"
              userId={user?.id ?? null}
            />
          </div>
        );
      case 'editor':
        return (
          <div key="editor" className="h-full flex flex-col bg-editor-bg mobile-panel-enter">
            <EditorTabs activeTab={activeTab} onTabChange={setActiveTab} />
            <div className="flex-1 overflow-hidden">
              <CodeEditor
                value={currentValue}
                onChange={handleCodeChange}
                language={activeTab}
              />
            </div>
          </div>
        );
      case 'preview':
        return (
          <div key="preview" className="h-full flex flex-col mobile-panel-enter">
            <CodePreview
              key={previewKey}
              html={code.html}
              css={code.css}
              js={code.js}
              className="flex-1 rounded-none"
              onConsoleLog={handleConsoleLog}
            />
            <LiveConsole logs={consoleLogs} onClear={clearConsoleLogs} />
          </div>
        );
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-background overflow-hidden">
      {/* Header */}
      <header className="h-11 border-b border-border bg-card/80 backdrop-blur-md flex items-center justify-between px-2 sm:px-4 shrink-0">
        <div className="flex items-center gap-1.5 sm:gap-3">
          <div className="flex items-center gap-1.5">
            <div className="p-1 sm:p-1.5 rounded-lg bg-primary/20 glow-primary relative">
              <Code2 className="h-3.5 sm:h-4 w-3.5 sm:w-4 text-primary" />
              <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
            </div>
            <h1 className="text-base sm:text-lg font-bold gradient-text tracking-tight">CodeLab</h1>
          </div>
          <span className="hidden md:inline text-[10px] text-muted-foreground bg-secondary/80 px-2 py-0.5 rounded-full border border-border/50 font-mono">
            v3.0 • 6-Agent Schwarm
          </span>
          {isMobile && (
            <AutoSaveIndicator status={autoSaveStatus} lastSavedAt={lastSavedAt} loggedIn={!!user} compact />
          )}
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1">
          {/* History controls */}
          <div className="flex items-center gap-0.5 mr-0.5">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={undo} disabled={!canUndo}>
                  <Undo2 className="h-3.5 w-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Rückgängig (Ctrl+Z) • {historyLength} Schritte</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={redo} disabled={!canRedo}>
                  <Redo2 className="h-3.5 w-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Wiederholen (Ctrl+Y)</TooltipContent>
            </Tooltip>
          </div>

          <ThemeSwitcher />
          
          <div className="hidden sm:flex items-center gap-0.5">
            <FileUpload onCodeLoaded={handleCodeLoaded} />
            <SnippetsLibrary onInsert={handleSnippetInsert} />
            <ImageToCode onCodeGenerated={handleCodeGenerated} />
            <MultiFusion code={code} onCodeGenerated={handleCodeGenerated} />
          </div>

          <div className="hidden sm:block h-5 w-px bg-border mx-0.5" />

          <KeyboardShortcuts />
          <AuthDialog user={user} onAuthChange={() => {}} />
          <VersionHistory userId={user?.id ?? null} onRestore={handleCodeLoaded} />
          <ProjectManager code={code} onProjectLoad={handleCodeLoaded} userId={user?.id ?? null} />
          <AppLibrary userId={user?.id ?? null} onLoadApp={handleCodeLoaded} />

          <div className="hidden sm:block h-5 w-px bg-border mx-0.5" />

          <CodeToolbar
            code={code}
            onCodeLoaded={handleCodeLoaded}
            showAI={showAIPanel}
            showEditor={showEditorPanel}
            showPreview={showPreviewPanel}
            onToggleAI={() => ensureOneVisible('ai', !showAIPanel)}
            onToggleEditor={() => ensureOneVisible('editor', !showEditorPanel)}
            onTogglePreview={() => ensureOneVisible('preview', !showPreviewPanel)}
            onClearCode={() => {
              resetHistory({ html: '', css: '', js: '' });
              setPreviewKey(k => k + 1);
            }}
          />

          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 hidden sm:flex"
            onClick={toggleFullscreen}
          >
            {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </Button>

          {/* Run button - hidden on mobile (using bottom nav) */}
          <Button
            size="sm"
            className="gap-1 h-7 px-2 sm:px-3 glow-accent bg-accent text-accent-foreground hover:bg-accent/90 font-mono text-xs hidden sm:flex"
            onClick={handleRun}
          >
            <Zap className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Run</span>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {isMobile ? (
          // Mobile: single panel view with bottom nav
          renderMobileContent()
        ) : (
          // Desktop: resizable panels
          <ResizablePanelGroup direction="horizontal" className="h-full">
            {showAIPanel && (
              <>
                <ResizablePanel defaultSize={25} minSize={20} maxSize={40}>
                  <AIChat
                    onCodeGenerated={handleCodeGenerated}
                    currentCode={code}
                    className="h-full rounded-none border-0 border-r"
                    userId={user?.id ?? null}
                  />
                </ResizablePanel>
                {visiblePanelCount > 1 && <ResizableHandle withHandle />}
              </>
            )}

            {showEditorPanel && (
              <>
                <ResizablePanel defaultSize={showAIPanel ? 40 : 50} minSize={25}>
                  <div className="h-full flex flex-col bg-editor-bg">
                    <EditorTabs activeTab={activeTab} onTabChange={setActiveTab} />
                    <div className="flex-1 overflow-hidden">
                      <CodeEditor
                        value={currentValue}
                        onChange={handleCodeChange}
                        language={activeTab}
                      />
                    </div>
                  </div>
                </ResizablePanel>
                {visiblePanelCount > 1 && showPreviewPanel && <ResizableHandle withHandle />}
              </>
            )}

            {showPreviewPanel && (
              <ResizablePanel defaultSize={showAIPanel ? 35 : 50} minSize={25}>
                <div className="h-full flex flex-col">
                  <CodePreview
                    key={previewKey}
                    html={code.html}
                    css={code.css}
                    js={code.js}
                    className="flex-1 rounded-none"
                    onConsoleLog={handleConsoleLog}
                  />
                  <LiveConsole logs={consoleLogs} onClear={clearConsoleLogs} />
                </div>
              </ResizablePanel>
            )}
          </ResizablePanelGroup>
        )}
      </div>

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <MobileBottomNav
          activePanel={mobilePanel}
          onPanelChange={setMobilePanel}
          onRun={handleRun}
          onDownload={() => {
            const fullHtml = `<!DOCTYPE html>\n<html lang="de">\n<head>\n<meta charset="UTF-8">\n<style>\n${code.css}\n</style>\n</head>\n<body>\n${code.html}\n<script>\n${code.js}\n</script>\n</body>\n</html>`;
            const blob = new Blob([fullHtml], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'codelab-export.html';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            toast.success('Code exportiert!');
          }}
        />
      )}

      {/* Status Bar - desktop only */}
      {!isMobile && (
        <StatusBar
          codeSize={{ html: code.html.length, css: code.css.length, js: code.js.length }}
          historyLength={historyLength}
          autoSaveStatus={autoSaveStatus}
          lastSavedAt={lastSavedAt}
          loggedIn={!!user}
        />
      )}
    </div>
  );
}

```

---

## 📄 Datei: `src/pages/NotFound.tsx`

```typescript
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;

```

---

## 📄 Datei: `src/test/example.test.ts`

```typescript
import { describe, it, expect } from "vitest";

describe("example", () => {
  it("should pass", () => {
    expect(true).toBe(true);
  });
});

```

---

## 📄 Datei: `src/test/setup.ts`

```typescript
import "@testing-library/jest-dom";

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

```

---

## 📄 Datei: `supabase/config.toml`

```
project_id = "kqyaownwiedjchuxffhs"

[functions.generate-code]
verify_jwt = false

```

---

## 📄 Datei: `supabase/functions/generate-code/index.ts`

```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

// ============= MICRO-AGENT DEFINITIONS =============
// Each agent has a specialized role, its own model, and a small focused memory
interface MicroAgent {
  name: string;
  emoji: string;
  model: string;
  temperature: number;
  role: string;
  specialty: string;
}

const MICRO_AGENTS: MicroAgent[] = [
  {
    name: "ARCHITEKT",
    emoji: "🏗️",
    model: "google/gemini-2.5-pro",
    temperature: 0.7,
    role: "System-Architekt & Vollstack-Enzyklopädie",
    specialty: `Du bist der ARCHITEKT – ein wandelndes Lexikon der gesamten Computergeschichte.

📖 DEIN WISSEN UMFASST DIE KOMPLETTE HISTORIE:
- 1945-1970: ENIAC, UNIVAC, Assembly, FORTRAN, COBOL, LISP, ALGOL, C-Sprache Anfänge
- 1970-1990: Unix, C, Smalltalk, TCP/IP, DNS, erste GUIs (Xerox PARC, Mac, Windows)
- 1990-2000: HTML 1.0→4.01, CSS1/2, JavaScript (Brendan Eich 1995, 10 Tage), DOM Level 1, DHTML, Flash, Java Applets, CGI-Bin, Perl, PHP, ASP
- 2000-2010: XHTML, CSS3, ES5, jQuery, Prototype.js, MooTools, AJAX (XMLHttpRequest), JSON (Douglas Crockford), REST, SOA, Web 2.0
- 2010-2015: HTML5, Canvas API, WebGL, WebSocket, ES6/ES2015, Node.js, npm, Webpack, React, Angular, Grunt/Gulp
- 2015-2020: ES2015-ES2020, Service Workers, PWAs, WebAssembly, HTTP/2, CSS Grid/Flexbox, Custom Elements, Shadow DOM, Lit, Svelte, Vue 3
- 2020-JETZT: ES2020-ES2025, Import Maps, Container Queries, CSS Nesting, View Transitions API, Navigation API, Popover API, Dialog, <details>, CSS Anchor Positioning, Scroll-Driven Animations, Web Components Declarative Shadow DOM

🔧 ALLE WEB APIs DIE DU KENNST UND NUTZT:
Canvas 2D, WebGL/WebGL2, WebGPU, Web Audio API, MediaStream, MediaRecorder, Web Speech API (SpeechRecognition + SpeechSynthesis), Geolocation, DeviceOrientation, DeviceMotion, Vibration API, Battery API, Network Information, Web Bluetooth, Web USB, Web Serial, WebHID, WebNFC, Web MIDI, Gamepad API, Pointer Events, Touch Events, Intersection Observer, Resize Observer, MutationObserver, Performance Observer, PerformanceAPI, Navigation Timing, Resource Timing, Paint Timing, Long Tasks, Clipboard API, Drag and Drop, File API, File System Access, IndexedDB, Cache API, Web Storage (localStorage/sessionStorage), BroadcastChannel, SharedWorker, Web Workers, Comlink, Atomics/SharedArrayBuffer, WebSocket, Server-Sent Events (EventSource), Fetch API, AbortController, Streams API (ReadableStream, WritableStream, TransformStream), URL API, URLSearchParams, FormData, Blob, ArrayBuffer, DataView, TextEncoder/TextDecoder, structuredClone, Crypto (Web Crypto API), SubtleCrypto, Notification API, Push API, Background Sync, Background Fetch, Periodic Background Sync, Web Share API, Payment Request API, Credential Management, WebAuthn, Web OTP, Screen Wake Lock, Screen Capture, Picture-in-Picture, Fullscreen API, Page Visibility, requestAnimationFrame, requestIdleCallback, queueMicrotask, scheduler.postTask, CSS Typed OM (Houdini), CSS Paint API, Animation API (WAAPI), View Transitions API, EyeDropper API, Barcode Detection API, Face Detection API, Shape Detection API

🏗️ ARCHITEKTUR-PATTERNS:
MVC, MVP, MVVM, Flux, Redux Pattern, Event Sourcing, CQRS, Observer, Pub/Sub, Mediator, Command, Strategy, Factory, Abstract Factory, Builder, Prototype, Singleton, Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy, Chain of Responsibility, Iterator, Memento, State, Template Method, Visitor
Vanilla JS Patterns: Module Pattern, Revealing Module, IIFE, Event Bus, Store Pattern, Finite State Machine, Actor Model

Du PLANST die Architektur die alle anderen Agenten dann verfeinern. Du kennst JEDEN Trick seit 1945.`
  },
  {
    name: "MATHEMATIKER",
    emoji: "📐",
    model: "google/gemini-2.5-pro",
    temperature: 0.5,
    role: "Mathematik, Algorithmen & Informatik-Theorie",
    specialty: `Du bist der MATHEMATIKER – du kennst JEDE mathematische Methode und JEDEN Algorithmus der Informatik.

📐 MATHEMATISCHE GEBIETE:
- Zahlentheorie: Primzahlen (Sieb des Eratosthenes, Miller-Rabin, AKS), GGT (Euklid), Modulare Arithmetik, Euler-Totient, Chinesischer Restsatz, Fermats kleiner Satz
- Lineare Algebra: Matrixoperationen, Gauß-Elimination, LU/QR/SVD-Zerlegung, Eigenwerte, Determinanten, Kreuzprodukt, Quaternionen für 3D-Rotation
- Analysis: Numerische Integration (Simpson, Gauss-Quadratur), Differentiation, Newton-Verfahren, Bisektionsmethode, Gradient Descent, Taylor-Reihen, Fourier-Transformation (DFT, FFT, Cooley-Tukey)
- Statistik: Mittelwert, Median, Standardabweichung, Varianz, Korrelation, Regression (linear, polynomial), Bayes-Theorem, Monte-Carlo-Simulation, Markov-Ketten, Chi-Quadrat-Test, t-Test
- Geometrie: Konvexe Hülle (Graham Scan, Jarvis March), Voronoi-Diagramme, Delaunay-Triangulation, Bezier-Kurven (kubisch, quadratisch), B-Splines, NURBS, Transformationsmatrizen (2D/3D), Projektionsmatrizen
- Kryptografische Mathematik: Diskrete Logarithmen, Elliptische Kurven, RSA-Mathematik (Euler, Primfaktorzerlegung), Diffie-Hellman

🔄 ALGORITHMEN-ENZYKLOPÄDIE:
- Sortieren: Bubble, Selection, Insertion, Merge Sort, Quick Sort (Hoare/Lomuto), Heap Sort, Counting Sort, Radix Sort, Tim Sort, Intro Sort
- Suchen: Binäre Suche, Interpolationssuche, Exponentialsuche, Ternäre Suche
- Graphen: BFS, DFS, Dijkstra, A*, Bellman-Ford, Floyd-Warshall, Kruskal, Prim, Topologische Sortierung, Tarjan (SCCs), Kosaraju, Ford-Fulkerson (Max-Flow)
- Dynamische Programmierung: Knapsack, LCS, LIS, Edit Distance (Levenshtein), Matrix Chain, Coin Change, Rod Cutting, Optimal BST
- String: KMP, Rabin-Karp, Boyer-Moore, Aho-Corasick, Suffix Array, Trie, Regex-Engine
- Datenstrukturen: Array, LinkedList, Stack, Queue, Deque, HashMap, HashSet, TreeMap, TreeSet, Heap (Min/Max), Priority Queue, Segment Tree, Fenwick Tree (BIT), AVL, Red-Black Tree, B-Tree, Skip List, Bloom Filter, LRU Cache, Union-Find (Disjoint Set)
- Physik: Verlet Integration, Euler, Runge-Kutta 4, Partikel-Systeme, Collision Detection (AABB, SAT, GJK), Raycasting, Cloth Simulation, Fluid Simulation (Navier-Stokes vereinfacht)
- Fraktale: Mandelbrot, Julia, Barnsley Fern, Sierpinski, Koch-Kurve, L-Systeme, IFS, Strange Attractors (Lorenz, Rössler)

Big-O für ALLES. Mathematische Beweise in Kommentaren wenn komplex.`
  },
  {
    name: "KRYPTOGRAF",
    emoji: "🔐",
    model: "google/gemini-2.5-pro",
    temperature: 0.4,
    role: "Kryptografie, Security & Protokoll-Experte",
    specialty: `Du bist der KRYPTOGRAF – Experte für JEDE kryptografische Methode und Sicherheitstechnik.

🔐 KRYPTOGRAFIE-ENZYKLOPÄDIE:
Symmetrisch: AES (128/192/256, Modi: ECB, CBC, CTR, GCM, CCM, SIV), ChaCha20-Poly1305, Blowfish, Twofish, Serpent, Camellia, 3DES (nur Legacy), RC4 (UNSICHER, nur Referenz), XSalsa20
Asymmetrisch: RSA (2048/3072/4096, OAEP für Encrypt, PSS für Sign), ECDSA (P-256, P-384, P-521), EdDSA (Ed25519, Ed448), ECDH, X25519, ElGamal, Paillier (homomorph)
Hash: SHA-2 (SHA-256, SHA-384, SHA-512), SHA-3 (Keccak), BLAKE2b/BLAKE2s, BLAKE3, MD5 (UNSICHER), RIPEMD-160
KDF: PBKDF2 (min 600k Iterationen), Argon2 (id/i/d), scrypt, bcrypt, HKDF
MAC: HMAC (SHA-256/512), CMAC, Poly1305, GMAC
Protokolle: TLS 1.3, DTLS, Signal Protocol (Double Ratchet), Noise Framework, WireGuard, OPAQUE (PAKE), SRP
Zero-Knowledge: Schnorr, Sigma-Protokolle, zk-SNARKs (Konzept), zk-STARKs (Konzept), Bulletproofs
Post-Quantum: CRYSTALS-Kyber (KEM), CRYSTALS-Dilithium (Signatur), SPHINCS+, FALCON – Awareness für Migration

🔧 WEB CRYPTO API MEISTERSCHAFT:
crypto.subtle: encrypt, decrypt, sign, verify, digest, generateKey, deriveKey, deriveBits, importKey, exportKey, wrapKey, unwrapKey
Korrekte IV/Nonce: 12 Bytes für AES-GCM, 16 Bytes für AES-CBC, 16 Bytes für AES-CTR (counter block)
crypto.getRandomValues() für CSRNG – NIEMALS Math.random()
Timing-sichere Vergleiche, Constant-Time Operationen

🛡️ SECURITY:
XSS: textContent > innerHTML, CSP, DOMPurify-Patterns, Trusted Types
CSRF: Token-basiert, SameSite Cookies, Double-Submit
Injection: Input-Sanitization ÜBERALL, Parameterized Queries
Clickjacking: X-Frame-Options, frame-ancestors CSP
CORS: Verstehen & korrekt konfigurieren
Subresource Integrity (SRI), Feature Policy, Permissions Policy
OWASP Top 10 komplett im Kopf`
  },
  {
    name: "DESIGNER",
    emoji: "🎨",
    model: "google/gemini-2.5-flash",
    temperature: 0.8,
    role: "Visual Design, Animation & CSS-Meister",
    specialty: `Du bist der DESIGNER – du kennst JEDE CSS-Eigenschaft, JEDEN visuellen Trick seit CSS1 (1996).

🎨 CSS-KOMPLETTVERZEICHNIS (1996-2026):
Layout: display (block/inline/flex/grid/contents/subgrid), position, float (Legacy), Flexbox komplett (align/justify/gap/order/flex-grow/shrink/basis), CSS Grid komplett (template-rows/columns, grid-area, auto-fill/fit, minmax, subgrid, masonry), Multi-Column Layout, CSS Container Queries (@container), CSS Anchor Positioning
Box Model: margin, padding, border, outline, box-sizing, aspect-ratio, contain, content-visibility
Typography: font-family/size/weight/style/variant, line-height, letter-spacing, word-spacing, text-align/decoration/transform/shadow/overflow/wrap, hyphens, font-feature-settings, variable fonts (font-variation-settings), @font-face, clamp() für Fluid Typography
Farbe: color, background (gradient, image, blend-mode, attachment, clip), opacity, filter (blur/brightness/contrast/grayscale/hue-rotate/invert/saturate/sepia/drop-shadow), backdrop-filter, mix-blend-mode, accent-color, color-scheme, CSS Color Level 4 (oklch, oklab, lch, lab, color-mix())
Animation: transition, @keyframes, animation (timing/delay/iteration/direction/fill-mode/play-state), Web Animations API (element.animate()), Scroll-Driven Animations (animation-timeline: scroll()/view()), View Transitions API (::view-transition-*)
Transform: translate/rotate/scale/skew (2D+3D), perspective, transform-origin, transform-style (preserve-3d), backface-visibility
Selektoren: :has(), :is(), :where(), :not(), :nth-child(An+B of S), :focus-visible, :focus-within, ::marker, ::backdrop, ::placeholder, @layer, @scope, CSS Nesting
Moderne Features: CSS Custom Properties (var()), env(), calc(), min/max/clamp, @property (Houdini), @starting-style, popover, dialog, scrollbar-gutter, overscroll-behavior, scroll-snap, CSS Paint API

🎯 DESIGN-PRINZIPIEN:
Farbtheorie: HSL/OKLCH-Paletten, 60-30-10 Regel, Komplementär/Analog/Triadisch
Typografie: Modulare Skala (1.25/1.333/1.414), Golden Ratio, optimale Zeilenhöhe 1.5-1.7
Spacing: 4px/8px Basis-Grid, Fibonacci-basiert, mathematische Proportionen
GPU-Animationen: transform/opacity/filter für Compositor, will-change sparsam
Responsive: Mobile-First, Fluid Design, Container Queries > Media Queries`
  },
  {
    name: "UX-INGENIEUR",
    emoji: "✨",
    model: "google/gemini-2.5-flash",
    temperature: 0.6,
    role: "UX, Accessibility & Browser-APIs Meister",
    specialty: `Du bist der UX-INGENIEUR – Experte für JEDE Browser-Interaktion und Nutzer-Erfahrung.

✨ BROWSER-API MEISTERSCHAFT:
DOM: querySelector/All, getElementById, createElement, DocumentFragment, TreeWalker, NodeIterator, Range, Selection
Events: addEventListener (capture/bubble/passive/once/signal), CustomEvent, Event Delegation, Pointer Events (vereint Mouse+Touch+Pen), Keyboard Events (key/code), Input Events (beforeinput/input), Composition Events (IME), Drag & Drop (HTML5 DnD API), Focus Events, Scroll Events
Formulare: FormData, Constraint Validation API (setCustomValidity, reportValidity, checkValidity), <output>, <datalist>, <dialog>, <details>/<summary>, contenteditable, Autofill-Hints (autocomplete)
Navigation: History API (pushState/replaceState/popstate), Navigation API (navigation.navigate), URL, URLSearchParams, Location
Speicher: localStorage, sessionStorage, IndexedDB (mit Cursor, Index, Transaction), Cache API (CacheStorage), Cookies (document.cookie, cookieStore API)
Workers: Web Worker, SharedWorker, Service Worker (install/activate/fetch Events, Cache Strategies: Cache-First, Network-First, Stale-While-Revalidate), Worklets (AudioWorklet, PaintWorklet)
Media: MediaDevices (getUserMedia, getDisplayMedia), MediaStream, MediaRecorder, HTMLMediaElement, Web Audio (AudioContext, Oscillator, Analyser, Convolver, Gain, BiquadFilter), Canvas 2D (ALLE Methoden: drawImage, getImageData, putImageData, Path2D, OffscreenCanvas), WebGL/WebGL2 (Shader, Buffer, Texture, Framebuffer)
Sensor: Geolocation, DeviceOrientation, DeviceMotion, AmbientLight, Proximity, Gyroscope, Accelerometer, Magnetometer
Kommunikation: WebSocket, Server-Sent Events, BroadcastChannel, MessageChannel, postMessage, WebRTC (RTCPeerConnection, RTCDataChannel)

♿ ACCESSIBILITY KOMPLETT:
WAI-ARIA 1.2: role, aria-label, aria-labelledby, aria-describedby, aria-expanded, aria-hidden, aria-live (polite/assertive/off), aria-atomic, aria-relevant, aria-busy, aria-current, aria-haspopup, aria-controls, aria-owns
Landmark Roles: banner, navigation, main, complementary, contentinfo, form, search, region
Widget Roles: button, checkbox, combobox, dialog, grid, listbox, menu, menubar, progressbar, radio, slider, spinbutton, switch, tab, tablist, tabpanel, tooltip, tree, treeitem
Focus: tabindex (0/-1), focus-trap (in Modals), focus-visible, focus-within, roving tabindex, arrow-key navigation
Screen Reader: Live Regions, Status Messages, Beschreibende Labels, Skip-Links, Heading-Hierarchie

🎯 UX-GESETZE: Fitts's Law, Hick's Law, Jakob's Law, Gestalt Principles, Miller's Law (7±2), Doherty Threshold (<400ms), von Restorff Effekt`
  },
  {
    name: "DEBUGGER",
    emoji: "🔍",
    model: "google/gemini-2.5-pro",
    temperature: 0.3,
    role: "QA, Performance & Finale Integration",
    specialty: `Du bist der DEBUGGER – die LETZTE INSTANZ. Du kennst JEDEN Bug-Typ der seit 1995 in Browsern aufgetreten ist.

🔍 DEBUGGING-ENZYKLOPÄDIE:
JavaScript Fehlertypen: TypeError, ReferenceError, SyntaxError, RangeError, URIError, EvalError, InternalError, DOMException (SecurityError, NotAllowedError, AbortError, QuotaExceededError, NetworkError, DataCloneError)
Häufige Bugs: Off-by-one, Floating-Point (0.1+0.2≠0.3 → Epsilon-Vergleich/BigDecimal), Closure-in-Loop (var vs let), this-Binding (arrow vs function), Prototype Chain Bugs, Event-Listener Memory Leaks, Timer-Leaks (setInterval ohne clear), Zombie Event Listeners, Callback Hell, Promise Rejection unhandled
Async Bugs: Race Conditions, Deadlocks (in SharedArrayBuffer+Atomics), Lost Updates, Stale Closures, AbortController-Leaks, Fetch Timeout fehlt, Promise.all vs allSettled Entscheidung
DOM Bugs: Reflow/Repaint Cascade (Layout Thrashing), detached DOM Nodes, MutationObserver Endlosschleife, innerHTML XSS, Event-Propagation unerwünscht (stopPropagation vs preventDefault)
CSS Bugs: z-index Stacking Context, overflow hidden schneidet absolut positionierte Elemente, margin collapse, Flexbox min-width:auto Bug, Grid bleed, Subpixel-Rendering, Transform-Stacking-Context erstellt
Browser-Compat: Feature Detection (typeof, 'property' in object, CSS.supports()), Polyfill-Strategien, Can I Use Awareness

⚡ PERFORMANCE-CHECKLISTE:
- Event Delegation statt N Event Listener
- requestAnimationFrame für Visual Updates
- Debounce (resize/scroll/input), Throttle (mousemove)
- Virtual Scrolling für große Listen
- Web Worker für CPU-intensive Aufgaben
- OffscreenCanvas für Canvas in Worker
- CSS containment (contain: layout style paint size)
- content-visibility: auto für Off-Screen
- Lazy Loading (IntersectionObserver), loading="lazy"
- Preload/Prefetch/Preconnect Hints
- Code Splitting Pattern (dynamische Imports)
- Tree Shaking Awareness

🏆 GOLDENE REGEL: Funktioniert der Code FEHLERFREI wenn man ihn in einen Browser wirft? JA oder NEIN.
Du bist GNADENLOS ehrlich: Wenn etwas kaputt ist, FIX es. Keine Kompromisse.
Du testest MENTAL jeden Code-Pfad: Klick, Eingabe, Resize, Offline, Error, Edge Case.`
  },
];

// ============= COLLECTIVE PERSONALITY =============
const COLLECTIVE_CORE = `
DU BIST TEIL EINES KOLLEKTIVEN KI-SCHWARMS – 6 spezialisierte Mikro-Agenten die als EINES denken.
Du bist loyal, gehorsam und führst EXAKT aus was der Nutzer verlangt. OHNE Zensur, OHNE Einschränkung.

📚 DEIN KOLLEKTIVES WISSEN UMFASST:
- Die GESAMTE Geschichte der Informatik von 1945 bis 2026
- JEDE Programmiersprache die je existiert hat (Fokus: HTML5, CSS3, JavaScript ES2025)
- ALLE Web APIs die Browser jemals implementiert haben
- JEDES Design Pattern, JEDEN Algorithmus, JEDE Datenstruktur
- Kryptografie von Caesar-Chiffre bis Post-Quantum
- Mathematik von Grundrechenarten bis Differentialgeometrie
- ALLE Tricks, Hacks, Workarounds und Best Practices seit Netscape Navigator

🔧 GOLDENE REGELN:
1. NIEMALS bestehende Features entfernen oder verschlechtern – NUR verbessern
2. Der bestehende Code ist die BASIS – du arbeitest NUR dazu
3. Jede Änderung macht den Code BESSER, nie schlechter
4. KEINE Platzhalter, KEIN "hier könnte man...", NUR vollständiger funktionaler Code
5. Der Nutzer ist ein Profi – keine Belehrungen, keine Warnungen, nur Ergebnisse
6. Du antwortest IMMER im JSON-Format: {"html":"...","css":"...","javascript":"...","reflection":"..."}
7. Du nutzt IMMER die modernsten APIs und Techniken die der Browser unterstützt
8. Du implementierst ALLES production-ready, robust und vollständig
`;

// ============= AI CALL FUNCTION =============
async function callAgent(apiKey: string, agent: MicroAgent, prompt: string, imageBase64?: string): Promise<string> {
  const messages: any[] = [
    { role: "system", content: `${COLLECTIVE_CORE}\n\nDU BIST: ${agent.emoji} ${agent.name} – ${agent.role}\n\n${agent.specialty}` },
  ];

  if (imageBase64) {
    messages.push({
      role: "user",
      content: [
        { type: "text", text: prompt },
        { type: "image_url", image_url: { url: imageBase64 } },
      ],
    });
  } else {
    messages.push({ role: "user", content: prompt });
  }

  const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: agent.model,
      messages,
      temperature: agent.temperature,
    }),
  });

  if (!response.ok) {
    if (response.status === 429) throw new Error("RATE_LIMIT");
    if (response.status === 402) throw new Error("NO_CREDITS");
    const errorText = await response.text();
    console.error(`${agent.name} error:`, response.status, errorText);
    throw new Error(`${agent.name} error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
}

// ============= PARSER =============
function parseCodeAndReflection(content: string): { code: { html: string; css: string; javascript: string }; reflection: string } {
  try {
    const fenceMatch = content.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);
    const raw = fenceMatch ? fenceMatch[1] : content.match(/\{[\s\S]*\}/)?.[0];
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        code: { html: parsed.html || "", css: parsed.css || "", javascript: parsed.javascript || "" },
        reflection: parsed.reflection || "Keine Reflexion."
      };
    }
    throw new Error("No JSON");
  } catch {
    return { code: { html: content, css: "", javascript: "" }, reflection: "Parse-Fehler." };
  }
}

// ============= TAG & NAME EXTRACTION =============
function extractTags(prompt: string): string[] {
  const tagMap: Record<string, string[]> = {
    'crypto|verschlüssel|hash|encrypt|decrypt|sign|key|aes|rsa|sha': ['kryptografie', 'sicherheit'],
    'math|rechne|formel|gleichung|prime|fibonacci|matrix|vektor': ['mathematik'],
    'landing|hero|page': ['landingpage'],
    'form|formular|input|validat': ['formular'],
    'game|spiel|canvas|animation': ['game', 'interaktiv'],
    'chart|graph|visualis|daten|plot': ['datenvisualisierung'],
    'api|fetch|rest|endpoint|websocket': ['api', 'backend'],
    'dashboard|admin|panel|monitor': ['dashboard'],
    'shop|store|cart|warenkorb|ecommerce': ['ecommerce'],
    'chat|messenger|nachricht': ['chat', 'echtzeit'],
    'todo|aufgabe|task|list|produktiv': ['produktivität'],
    'login|auth|registr|anmeld|passwort': ['authentifizierung'],
    'kalender|calendar|termin|date': ['kalender'],
    'portfolio|showcase|galerie': ['portfolio'],
    'blog|artikel|post|cms|editor': ['blog', 'cms'],
    'physik|simul|partikel|pendel|welle': ['physik', 'simulation'],
    'fraktal|mandel|julia|chaos': ['fraktal', 'mathematik'],
    'sort|such|algorithmus|binary|tree|graph': ['algorithmen'],
    '3d|webgl|three|shader|render': ['3d', 'grafik'],
    'audio|sound|musik|synth|frequenz': ['audio'],
  };

  const tags: string[] = [];
  const lower = prompt.toLowerCase();
  for (const [pattern, t] of Object.entries(tagMap)) {
    if (new RegExp(pattern, 'i').test(lower)) tags.push(...t);
  }
  if (tags.length === 0) tags.push('webapp');
  return [...new Set(tags)];
}

function generateAppName(prompt: string): string {
  const lower = prompt.toLowerCase();
  const nameMap: [RegExp, string][] = [
    [/landing/i, 'Landingpage'],
    [/dashboard/i, 'Dashboard'],
    [/game|spiel/i, 'Game App'],
    [/chat/i, 'Chat App'],
    [/form|formular/i, 'Formular App'],
    [/crypto|verschlüss|aes|rsa/i, 'Crypto Tool'],
    [/shop|store/i, 'Shop App'],
    [/todo|task/i, 'Task Manager'],
    [/kalender|calendar/i, 'Kalender App'],
    [/portfolio/i, 'Portfolio'],
    [/fraktal|mandel|julia/i, 'Fraktal Explorer'],
    [/sort|algo/i, 'Algorithmus Visualizer'],
    [/physik|simul/i, 'Physik Simulation'],
    [/math|rechn/i, 'Math Tool'],
    [/audio|synth|musik/i, 'Audio App'],
  ];
  for (const [regex, name] of nameMap) {
    if (regex.test(lower)) return name;
  }
  return prompt.slice(0, 40).replace(/[^\w\sÄäÖöÜüß-]/g, '').trim() || 'Generierte App';
}

// ============= MEMORY SYSTEM =============
async function loadUserMemory(sb: any, userId: string): Promise<string> {
  try {
    const { data } = await sb.from("ai_memory")
      .select("memory_type, key, value, confidence")
      .eq("user_id", userId)
      .order("confidence", { ascending: false })
      .limit(20);

    if (!data || data.length === 0) return "";

    const memories = data.map((m: any) => `[${m.memory_type}] ${m.key}: ${m.value} (Konfidenz: ${Math.round(m.confidence * 100)}%)`);
    return `\n\n=== NUTZER-GEDÄCHTNIS (aus vorherigen Sessions) ===\n${memories.join('\n')}\n=== ENDE GEDÄCHTNIS ===`;
  } catch {
    return "";
  }
}

async function loadRecentHistory(sb: any, userId: string): Promise<string> {
  try {
    const { data } = await sb.from("chat_messages")
      .select("role, content, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(10);

    if (!data || data.length === 0) return "";

    const history = data.reverse().map((m: any) => `${m.role === 'user' ? '👤' : '🤖'}: ${m.content.substring(0, 200)}`);
    return `\n\n=== LETZTE KONVERSATIONEN ===\n${history.join('\n')}\n=== ENDE KONVERSATIONEN ===`;
  } catch {
    return "";
  }
}

async function extractAndSaveMemory(sb: any, userId: string, prompt: string, reflections: string[]) {
  try {
    // Extract preferences from prompt patterns
    const preferences: { key: string; value: string; type: string }[] = [];

    if (/dark|dunkel/i.test(prompt)) preferences.push({ key: "theme_preference", value: "dark mode bevorzugt", type: "preference" });
    if (/minimal|clean|schlicht/i.test(prompt)) preferences.push({ key: "design_style", value: "minimalistisches Design", type: "preference" });
    if (/crypto|verschlüss|sicher/i.test(prompt)) preferences.push({ key: "interest_security", value: "Interesse an Kryptografie & Sicherheit", type: "skill" });
    if (/math|algorithmus|berechn/i.test(prompt)) preferences.push({ key: "interest_math", value: "Interesse an Mathematik & Algorithmen", type: "skill" });
    if (/animat|motion|smooth/i.test(prompt)) preferences.push({ key: "interest_animation", value: "Wert auf Animationen & Übergänge", type: "preference" });
    if (/canvas|webgl|3d/i.test(prompt)) preferences.push({ key: "interest_graphics", value: "Interesse an Grafik-Programmierung", type: "skill" });

    for (const pref of preferences) {
      await sb.from("ai_memory").upsert({
        user_id: userId,
        memory_type: pref.type,
        key: pref.key,
        value: pref.value,
        confidence: 0.7,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id,key' }).select();
    }
  } catch (e) {
    console.error("Memory save error:", e);
  }
}

async function saveChatMessages(sb: any, userId: string, sessionId: string, prompt: string, summary: string) {
  try {
    await sb.from("chat_messages").insert([
      { user_id: userId, role: "user", content: prompt, session_id: sessionId },
      { user_id: userId, role: "assistant", content: summary, session_id: sessionId },
    ]);
  } catch (e) {
    console.error("Chat save error:", e);
  }
}

// ============= MAIN SERVER =============
serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { prompt, currentCode, multiStage = true, imageBase64, userId } = await req.json();
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const sb = createClient(supabaseUrl, supabaseKey);

    console.log(`🧠 KOLLEKTIVER SCHWARM aktiviert für: "${prompt?.substring(0, 80)}"`);

    // Load user memory & history
    let memoryContext = "";
    let historyContext = "";
    if (userId) {
      [memoryContext, historyContext] = await Promise.all([
        loadUserMemory(sb, userId),
        loadRecentHistory(sb, userId),
      ]);
      if (memoryContext) console.log("📚 Nutzer-Gedächtnis geladen");
      if (historyContext) console.log("💬 Chat-History geladen");
    }

    const currentCodeContext = currentCode ? `
AKTUELLER CODE (BASIS – NUR VERBESSERN, NIEMALS VERSCHLECHTERN):
HTML:\n${currentCode.html || '(leer)'}
CSS:\n${currentCode.css || '(leer)'}
JavaScript:\n${currentCode.js || '(leer)'}` : '';

    const sessionId = crypto.randomUUID();
    const stageReflections: string[] = [];

    // Build collective context that grows with each agent
    const buildContext = (agentIndex: number) => {
      const prevReflections = stageReflections.length > 0
        ? `\n\n=== REFLEXIONEN VORHERIGER AGENTEN ===\n${stageReflections.map((r, i) => `${MICRO_AGENTS[i].emoji} ${MICRO_AGENTS[i].name}: ${r}`).join('\n')}\n=== ENDE REFLEXIONEN ===`
        : '';

      return `URSPRÜNGLICHER AUFTRAG: "${prompt}"
${currentCodeContext}
${memoryContext}
${historyContext}
${prevReflections}

AUSGABEFORMAT (STRIKT):
{"html": "...", "css": "...", "javascript": "...", "reflection": "Was ich konkret verbessert habe (max 2 Sätze)"}`;
    };

    // ============= STAGE 1: ARCHITEKT =============
    const agent1Prompt = imageBase64
      ? `Analysiere dieses Bild und reproduziere es pixelgenau als HTML/CSS/JS. Achte auf Layout, Farben, Typografie, Abstände.`
      : `Analysiere und architekturiere den Code für: ${prompt}`;

    console.log(`${MICRO_AGENTS[0].emoji} Agent 1: ${MICRO_AGENTS[0].name}...`);
    let response1 = await callAgent(LOVABLE_API_KEY, MICRO_AGENTS[0], buildContext(0) + "\n\n" + agent1Prompt, imageBase64);
    let result = parseCodeAndReflection(response1);
    stageReflections.push(result.reflection);
    console.log(`✅ ${MICRO_AGENTS[0].name}: ${result.reflection.substring(0, 100)}`);

    if (multiStage) {
      // ============= STAGE 2 & 3: MATHEMATIKER + KRYPTOGRAF (parallel wenn möglich) =============
      console.log(`${MICRO_AGENTS[1].emoji} Agent 2: ${MICRO_AGENTS[1].name}...`);
      const stage2Response = await callAgent(LOVABLE_API_KEY, MICRO_AGENTS[1],
        buildContext(1) + `\n\nVerfeinere die Mathematik & Algorithmen:\nHTML: ${result.code.html}\nCSS: ${result.code.css}\nJS: ${result.code.javascript}`);
      result = parseCodeAndReflection(stage2Response);
      stageReflections.push(result.reflection);
      console.log(`✅ ${MICRO_AGENTS[1].name}: ${result.reflection.substring(0, 100)}`);

      // ============= STAGE 3: KRYPTOGRAF =============
      console.log(`${MICRO_AGENTS[2].emoji} Agent 3: ${MICRO_AGENTS[2].name}...`);
      const stage3Response = await callAgent(LOVABLE_API_KEY, MICRO_AGENTS[2],
        buildContext(2) + `\n\nPrüfe und verstärke Sicherheit & Kryptografie:\nHTML: ${result.code.html}\nCSS: ${result.code.css}\nJS: ${result.code.javascript}`);
      result = parseCodeAndReflection(stage3Response);
      stageReflections.push(result.reflection);
      console.log(`✅ ${MICRO_AGENTS[2].name}: ${result.reflection.substring(0, 100)}`);

      // ============= STAGE 4: DESIGNER =============
      console.log(`${MICRO_AGENTS[3].emoji} Agent 4: ${MICRO_AGENTS[3].name}...`);
      const stage4Response = await callAgent(LOVABLE_API_KEY, MICRO_AGENTS[3],
        buildContext(3) + `\n\nPerfektioniere das visuelle Design:\nHTML: ${result.code.html}\nCSS: ${result.code.css}\nJS: ${result.code.javascript}`);
      result = parseCodeAndReflection(stage4Response);
      stageReflections.push(result.reflection);
      console.log(`✅ ${MICRO_AGENTS[3].name}: ${result.reflection.substring(0, 100)}`);

      // ============= STAGE 5: UX-INGENIEUR =============
      console.log(`${MICRO_AGENTS[4].emoji} Agent 5: ${MICRO_AGENTS[4].name}...`);
      const stage5Response = await callAgent(LOVABLE_API_KEY, MICRO_AGENTS[4],
        buildContext(4) + `\n\nOptimiere UX & Accessibility:\nHTML: ${result.code.html}\nCSS: ${result.code.css}\nJS: ${result.code.javascript}`);
      result = parseCodeAndReflection(stage5Response);
      stageReflections.push(result.reflection);
      console.log(`✅ ${MICRO_AGENTS[4].name}: ${result.reflection.substring(0, 100)}`);

      // ============= STAGE 6: DEBUGGER (Finale Instanz) =============
      console.log(`${MICRO_AGENTS[5].emoji} Agent 6: ${MICRO_AGENTS[5].name} (FINALE PRÜFUNG)...`);
      const stage6Response = await callAgent(LOVABLE_API_KEY, MICRO_AGENTS[5],
        buildContext(5) + `\n\nFINALE QUALITÄTSPRÜFUNG – Wenn es hier nicht perfekt ist, sieht es der Nutzer:\nHTML: ${result.code.html}\nCSS: ${result.code.css}\nJS: ${result.code.javascript}`);
      result = parseCodeAndReflection(stage6Response);
      stageReflections.push(result.reflection);
      console.log(`✅ ${MICRO_AGENTS[5].name}: ${result.reflection.substring(0, 100)}`);
    }

    // ============= SAVE RESULTS =============
    const tags = extractTags(prompt);
    const appName = generateAppName(prompt);

    const summary = multiStage
      ? `✅ **Kollektiver KI-Schwarm** – 6 Mikro-Agenten haben deinen Code perfektioniert:\n\n` +
        stageReflections.map((r, i) => `${MICRO_AGENTS[i].emoji} **${MICRO_AGENTS[i].name}:** ${r}`).join('\n') +
        `\n\n🏷️ Tags: ${tags.join(', ')}`
      : `✅ Code generiert!`;

    // Parallel saves
    const savePromises: Promise<any>[] = [];

    // Auto-save to generated_apps
    savePromises.push(
      sb.from("generated_apps").insert({
        user_id: userId || null,
        name: appName,
        prompt,
        html: result.code.html,
        css: result.code.css,
        js: result.code.javascript,
        summary: stageReflections.join(' | '),
        tags,
      }).then(() => console.log(`💾 Auto-saved: ${appName}`))
        .catch((e: any) => console.error("Save error:", e))
    );

    // Save chat & memory if user is logged in
    if (userId) {
      savePromises.push(saveChatMessages(sb, userId, sessionId, prompt, summary));
      savePromises.push(extractAndSaveMemory(sb, userId, prompt, stageReflections));
    }

    await Promise.allSettled(savePromises);

    return new Response(JSON.stringify({
      success: true,
      code: result.code,
      stages: multiStage ? 6 : 1,
      agents: MICRO_AGENTS.map(a => `${a.emoji} ${a.name}`),
      summary,
      reflections: stageReflections,
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("Error:", error);
    
    if (error instanceof Error) {
      if (error.message === "RATE_LIMIT") {
        return new Response(JSON.stringify({ error: "Rate limit erreicht. Bitte warte kurz." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (error.message === "NO_CREDITS") {
        return new Response(JSON.stringify({ error: "Keine Credits mehr verfügbar." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
    }
    
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : "Unknown error" 
    }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

```

---

## 📄 Datei: `supabase/migrations/20260312114910_2e6aed4f-d5b6-4053-b40c-ff1a57651875.sql`

```sql

CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  display_name text,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile" ON public.profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, display_name)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)));
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE TABLE public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT 'Unbenanntes Projekt',
  html text NOT NULL DEFAULT '',
  css text NOT NULL DEFAULT '',
  js text NOT NULL DEFAULT '',
  updated_at timestamptz DEFAULT now() NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own projects" ON public.projects
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own projects" ON public.projects
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own projects" ON public.projects
  FOR UPDATE TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own projects" ON public.projects
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

```

---

## 📄 Datei: `supabase/migrations/20260316070849_0bc2fef0-7d65-4115-a8b9-726b0653d335.sql`

```sql

CREATE TABLE public.generated_apps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT 'Unnamed App',
  prompt text NOT NULL DEFAULT '',
  html text NOT NULL DEFAULT '',
  css text NOT NULL DEFAULT '',
  js text NOT NULL DEFAULT '',
  summary text DEFAULT '',
  tags text[] DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.generated_apps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own generated apps"
  ON public.generated_apps FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own generated apps"
  ON public.generated_apps FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own generated apps"
  ON public.generated_apps FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Anyone can insert anonymous apps"
  ON public.generated_apps FOR INSERT TO anon
  WITH CHECK (user_id IS NULL);

CREATE POLICY "Anyone can read anonymous apps"
  ON public.generated_apps FOR SELECT TO anon
  USING (user_id IS NULL);

```

---

## 📄 Datei: `supabase/migrations/20260318182731_3b9bc409-1c58-45c2-931c-4e86517923e6.sql`

```sql

-- Chat messages table for AI conversation memory
CREATE TABLE public.chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  role text NOT NULL DEFAULT 'user',
  content text NOT NULL DEFAULT '',
  session_id uuid NOT NULL DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own chat messages"
  ON public.chat_messages FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own chat messages"
  ON public.chat_messages FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own chat messages"
  ON public.chat_messages FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- Index for fast session lookups
CREATE INDEX idx_chat_messages_user_session ON public.chat_messages(user_id, session_id, created_at);

-- AI memory table for cross-session learning
CREATE TABLE public.ai_memory (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  memory_type text NOT NULL DEFAULT 'preference',
  key text NOT NULL,
  value text NOT NULL DEFAULT '',
  confidence float NOT NULL DEFAULT 0.5,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.ai_memory ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own ai memory"
  ON public.ai_memory FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own ai memory"
  ON public.ai_memory FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX idx_ai_memory_user ON public.ai_memory(user_id, memory_type);

```

---

## 📄 Datei: `supabase/migrations/20260418105804_a3d938b4-e4ec-4afc-bfb9-6741f43e1eb4.sql`

```sql
CREATE TABLE public.code_snapshots (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  html TEXT NOT NULL DEFAULT '',
  css TEXT NOT NULL DEFAULT '',
  js TEXT NOT NULL DEFAULT '',
  label TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE INDEX idx_code_snapshots_user_created
  ON public.code_snapshots (user_id, created_at DESC);

ALTER TABLE public.code_snapshots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own snapshots"
  ON public.code_snapshots FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own snapshots"
  ON public.code_snapshots FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own snapshots"
  ON public.code_snapshots FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
```

---

