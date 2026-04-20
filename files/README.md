# 🏺 Асыл Мейрамхана — React Сайты

Заманауи dark theme дизайнымен жасалған мейрамхана сайты. Google `model-viewer` арқылы **AR (Augmented Reality)** функциясы бар.

## ✨ Мүмкіндіктер

- 🌑 **Dark Theme** — алтын (gold) акцентпен қара тема
- 📱 **AR Тағамдар** — Google `<model-viewer>` арқылы 3D/AR тағамдар
- 🎬 **Анимациялар** — fadeIn, float, pulse, 3D карта тilt эффектілері
- 🔍 **Категория сүзгісі** — мәзір бойынша фильтрлеу
- 📋 **Брондау формасы** — үстел брондау
- ✨ **Particle эффект** — Hero бөлімінде алтын бөлшектер
- 📜 **Scroll Spy** — навигация белсенді бөлімді бақылайды

## 🚀 Орнату және іске қосу

```bash
# 1. Репозиторийді клондаңыз
git clone https://github.com/melsbke/asyl_restoran.git
cd asyl_restoran

# 2. Тәуелділіктерді орнатыңыз
npm install

# 3. Іске қосыңыз
npm start
```

Браузерде `http://localhost:3000` ашылады.

## 📦 Build (продакшн)

```bash
npm run build
```

## 🗂️ Жоба құрылымы

```
asyl_restoran/
├── public/
│   └── index.html          # model-viewer CDN скрипті осында
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Навигация (scroll-aware)
│   │   ├── Hero.jsx         # Басты бет (particle animation)
│   │   ├── Menu.jsx         # Мәзір бөлімі + сүзгі
│   │   ├── MenuCard.jsx     # Тағам картасы (3D tilt + AR батырма)
│   │   ├── ARModal.jsx      # AR модалы (model-viewer)
│   │   ├── About.jsx        # Туралы бөлім
│   │   ├── Contact.jsx      # Байланыс + брондау формасы
│   │   └── Footer.jsx       # Төменгі бөлім
│   ├── data/
│   │   └── menuData.js      # Тағамдар деректері
│   ├── styles/
│   │   └── global.css       # CSS айнымалылары + анимациялар
│   ├── App.jsx              # Негізгі компонент
│   └── index.js             # Кіру нүктесі
└── package.json
```

## 🍽️ Тағамдар деректерін өзгерту

`src/data/menuData.js` файлын ашып, тағамдарды қосыңыз немесе өзгертіңіз:

```js
{
  id: 101,
  name: "Бешбармақ",
  description: "...",
  price: 3500,
  weight: "450г",
  calories: 680,
  tags: ["Дәстүрлі", "Ет"],
  glbModel: "/models/beshbarmaq.glb",  // өз .glb файлыңыз
  popular: true,
  spicy: false,
}
```

## 📱 AR Модельдер (.glb файлдары)

`public/models/` папкасына `.glb` файлдарыңызды қосыңыз және `menuData.js`-те `glbModel` жолын жаңартыңыз:

```js
glbModel: "/models/beshbarmaq.glb"
```

**Тегін 3D модельдер:**
- [Sketchfab](https://sketchfab.com) — тағам 3D модельдері
- [Google Poly](https://poly.pizza)
- [TurboSquid](https://www.turbosquid.com)

## 🎨 Дизайн жүйесі

CSS айнымалылары `src/styles/global.css` файлында:

```css
--gold: #f5c842;           /* Негізгі алтын түс */
--bg-primary: #080808;     /* Қара фон */
--text-primary: #f0ead6;   /* Ақ мәтін */
--font-display: 'Playfair Display'; /* Тақырыптар */
--font-body: 'Montserrat';          /* Мәтін */
```

## 📌 Технологиялар

- **React 18** — UI фреймворк
- **Google model-viewer 3.4** — 3D/AR
- **Playfair Display** + **Montserrat** — шрифттер
- **CSS анимациялары** — тегін, жеңіл
- **IntersectionObserver** — scroll spy

---

*«Асыл» — дәстүрдің дәмі, заманауи өнер* ✦
