# 🎨 Handlebars Editor & Preview

A modern, browser-based Handlebars template editor with live preview, syntax highlighting, and custom CSS support. Built with Next.js and Monaco Editor for a VS Code-like editing experience.

Example deployment (using Docker container): https://handlebars.jamieroos.dev/

## ✨ Features

- **🎯 Live Preview**: Real-time Handlebars template rendering with 1-second debounce
- **🎨 Monaco Editor**: VS Code-like editing experience with:
  - Syntax highlighting for Handlebars, JSON, and CSS
  - Line numbers, code folding, and IntelliSense
  - Find & replace, multi-cursor support
- **🎛️ Three-Panel Layout**:
  - **Template Editor**: Handlebars template with custom syntax highlighting
  - **Data Editor**: JSON data input with validation
  - **CSS Editor**: Custom styling with autocomplete
- **🖼️ Styled Preview**: Live HTML output with injected CSS
- **⚡ Performance**: Optimized with debounced updates and client-side rendering

## 🚀 Quick Start

### 💻 Local Development

```bash
# Clone the repository
git clone <your-repo-url>
cd handlebars-test-app

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the editor.

### 🐳 Docker

Run with Docker:

```bash
# Pull and run the latest image
docker pull ghcr.io/<your-username>/handlebars-test-app:latest
docker run -p 3000:3000 ghcr.io/<your-username>/handlebars-test-app:latest

# Or build locally
docker build -t handlebars-editor .
docker run -p 3000:3000 handlebars-editor
```

## 🏗️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Editor**: Monaco Editor (VS Code editor)
- **Template Engine**: Handlebars.js
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Deployment**: Docker + GitHub Container Registry

## 📋 Usage

1. **Template Panel**: Write your Handlebars template using standard syntax:
   - `{{variable}}` - Variables
   - `{{#if condition}}...{{/if}}` - Conditionals
   - `{{#each array}}...{{/each}}` - Loops
   - `{{!-- comment --}}` - Comments

2. **Data Panel**: Provide JSON data for your template

3. **CSS Panel**: Add custom styling for your output

4. **Preview Panel**: See the live rendered result

## 🚀 Deployment

The app automatically builds and publishes Docker images to GitHub Container Registry on:
- Push to `main` or `develop` branches
- Version tags (e.g., `v1.0.0`)
- Pull requests (for testing)

## 🛠️ Development

This project uses:
- **Next.js**: React framework with App Router
- **Monaco Editor**: Professional code editing experience
- **Handlebars**: Template engine for dynamic content
- **Tailwind CSS**: Utility-first CSS framework
