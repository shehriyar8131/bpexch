# BPEXCH Login — React + Bootstrap (React-Bootstrap + Bootstrap Icons)

Ye login page **React** me hai aur UI ke liye **Bootstrap 5 (react-bootstrap)** components use karta hai — `Form`, `Form.Control`, `Form.Group`, `Button`, `Container` — aur icons ke liye **Bootstrap Icons** (`bootstrap-icons` npm package: `bi-person-fill`, `bi-lock-fill`, `bi-eye`, `bi-eye-slash`).

Bootstrap CSS aur Bootstrap Icons npm package se aate hain (`bootstrap/dist/css/bootstrap.min.css`, `bootstrap-icons/font/bootstrap-icons.min.css`), is liye CDN ke baghair bhi chalta hai. Sirf Poppins font Google Fonts se load hota hai.

## Folder structure

```
react-bootstrap-login/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── public/
│   └── images/
│       ├── bg-login.png      # page background
│       ├── bp-logo.png       # logo
│       └── favicon.jpg
└── src/
    ├── main.jsx              # React root + Bootstrap / Bootstrap Icons / login.css imports
    ├── App.jsx               # <LoginScreen onLogin={demoLogin} /> — demo login yahan hai
    ├── components/
    │   ├── LoginScreen.jsx   # page layout, validation, submit logic
    │   ├── LoginField.jsx    # reusable input (react-bootstrap Form.Control + icon + error)
    │   └── LoginFooter.jsx   # bpexch.ai jaisa bottom bar: dark strip + 6px blue line
    └── styles/
        └── login.css         # Bootstrap components ke upar original BPEXCH look + footer
```

## Chalane ka tareeqa

```bash
npm install
npm run dev
```

Phir browser me `http://localhost:5173` kholin.

Production build:

```bash
npm run build
npm run preview
```

## Backend connect karna ho to

`src/App.jsx` me `demoLogin` ko apne API call se badal dein:

```js
async function demoLogin({ username, password }) {
  const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })
  if (!res.ok) return { error: 'Username/Password Incorrect.' }
  return { error: null }
}
```

## Behaviour

- Dono khali: "Username is required." + "Password is required." field ke neeche laal text me.
- Sirf password khali: sirf "Password is required."
- Field me type karte hi uska error hat jata hai.
- Username 3-20 chars (letters, numbers, underscore) + password 6+ chars.
- Eye button (`bi-eye` / `bi-eye-slash`) se password show/hide.
- Neeche bpexch.ai jaisa bar: 6px blue line (`#254465`) + 45px dark strip (`#333`), koi text nahi.
