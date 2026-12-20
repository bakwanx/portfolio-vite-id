# 🌿 Portfolio — React + TypeScript + Tailwind CSS

A warm, creative personal portfolio website. Responsive, dark-mode ready,
and easy to customise — even if you're still learning.

---

## 🚀 Quick Start (5 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open http://localhost:5173 in your browser
```

> This project uses **Vite** (not Create React App) — it's faster, supports
> TypeScript 5, and is the modern standard for React projects.

---

## ✏️ How to Personalise

### Update your info
Open **`src/data/profile.ts`** and fill in your real details:
- Name, title, summary, address, email
- LinkedIn & GitHub URLs
- Work experience, education, bootcamps
- Skills

### Update your projects
Open **`src/data/projects.ts`** and edit the array.
To add a new project, copy an existing object and change the values.

### Add your photos
Place files in the `public/` folder:

| File | What it's for |
|------|---------------|
| `public/resume.pdf` | Your CV — linked from the Resume button |
| `public/images/avatar.jpg` | Your profile photo |
| `public/images/projects/<id>/thumb.png` | Project card thumbnail |
| `public/images/projects/<id>/screen1.png` | Project screenshot |

> 💡 If an image is missing, the site shows a coloured placeholder automatically — nothing breaks!

---

## 🎨 Customise the Design

### Change the accent colour
Open `tailwind.config.js` and edit the `terra` colour:

```js
terra: {
  DEFAULT: '#c96a3a',   // ← change this hex
  light:   '#e08050',
  dark:    '#a0502a',
},
```

Save, and every button, badge, and highlight updates at once.

### Change fonts
Edit the `fontFamily` block in `tailwind.config.js` and update the
`<link>` tag in `public/index.html` to load your chosen Google Fonts.

---

## 📁 Project Structure

```
src/
├── types/
│   └── index.ts          ← TypeScript interfaces (data contracts)
├── data/
│   ├── profile.ts        ← ✏️ YOUR personal info goes here
│   └── projects.ts       ← ✏️ YOUR projects go here
├── hooks/
│   └── useDarkMode.ts    ← dark/light mode logic
├── components/
│   ├── ui/
│   │   └── index.tsx     ← Badge, Card, SectionTitle, etc.
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── sections/
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Experience.tsx
│       ├── Projects.tsx
│       ├── Skills.tsx
│       └── Contact.tsx
├── App.tsx               ← wires everything together
├── index.tsx             ← entry point
└── index.css             ← Tailwind directives + global styles
```

**The golden rule:** data files (`types/`, `data/`) never import from components.
Components only import from `types/` and `data/`. This keeps architecture clean.

---

## 🌐 Deploy to Vercel (Free)

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"Add New Project"** → select your repo
4. Leave all settings as default → click **Deploy**
5. Done! Your site is live at `https://your-project.vercel.app`

Every time you push to `main`, Vercel redeploys automatically.

> **Why Vercel?** It's the best free option for React apps — zero config,
> global CDN, custom domain support, and automatic HTTPS.
>
> **Alternatives:** Netlify (also excellent, same zero-config experience),
> GitHub Pages (free but needs extra config for React Router).

---

## 🧠 Learning Tips

Since you want to learn React, TypeScript, and Tailwind as you go:

- **Tailwind:** When you see a class you don't understand, hover over it in VS Code — the Tailwind IntelliSense extension shows you exactly what CSS it generates.
- **TypeScript:** If you add a new field to a type in `types/index.ts`, TypeScript will underline everywhere you forgot to add it. Follow the red lines — they teach you how the app connects.
- **React:** Each file in `components/sections/` is self-contained. Read one, understand it, then move to the next.

Recommended VS Code extensions:
- **Tailwind CSS IntelliSense** — autocomplete for all Tailwind classes
- **ESLint** — catches common mistakes
- **Prettier** — auto-formats your code on save
