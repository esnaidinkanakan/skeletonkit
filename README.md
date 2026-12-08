<div align="center">

<h1>SkeletonKit</h1>

<p><strong>Reusable, themeable loading skeletons for React: text, cards, tables, avatars and custom animations.</strong></p>

<a href="https://github.com/esnaidinkanakan/skeletonkit/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue?style=flat" alt="License" /></a>
<a href="https://github.com/esnaidinkanakan/skeletonkit/releases"><img src="https://img.shields.io/badge/version-1.0.0-0A7BBB?style=flat" alt="Version" /></a>

<p>
  <a href="https://esnaidinkanakan.github.io/skeletonkit/">Live Demo</a> &middot;
  <a href="https://github.com/esnaidinkanakan/skeletonkit/issues/new?labels=bug">Report Bug</a> &middot;
  <a href="https://github.com/esnaidinkanakan/skeletonkit/issues/new?labels=enhancement">Request Feature</a>
</p>

</div>

## 📑 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

## 📖 About

SkeletonKit is a lightweight React library for building loading placeholders that match your real layout. It includes ready-made text, card, table and avatar skeletons, five built-in animations, a simple API for adding your own, and a SkeletonGate component that swaps skeletons for real content without flicker. Colours, sizes and speed are all controlled with CSS variables, so it fits any design. It has no runtime dependencies.

## ✨ Features

- **Text skeletons** — paragraphs with natural line widths, optional heading, inline and fractional counts
- **Card skeletons** — vertical or horizontal layouts with media, author, title, body, actions and footer
- **able skeletons** — grid-aligned rows with checkbox, avatar and action columns, compact and striped modes
- **Avatar placeholders** — circle, rounded or square shapes, status dot, name lines and overlapping groups
- **Five built-in animations** — shimmer, wave, pulse, fade and scan, plus none
- **Custom animations** — register keyframes with defineSkeletonAnimation() or write a plain .sk--name CSS class
- **Theming** — SkeletonTheme provider, CSS variables, and light and dark schemes
- **SkeletonGate** — swaps skeleton to content with delay, minDuration and fade-in
- **Accessible** — respects prefers-reduced-motion, with an ARIA status region and screen-reader label
- **Stagger and RTL** — offset line animations and reverse the sweep direction
- **Lightweight** — zero runtime dependencies

## 🧰 Tech Stack

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/esnaidinkanakan/skeletonkit.git
   cd skeletonkit
   ```
2. Install the package:
   ```bash
   npm install skeletonkit
   ```
3. Basic usage:
   ```bash
   import { SkeletonCard, SkeletonTheme } from 'skeletonkit';
   import 'skeletonkit/style.css';

   export default function Feed({ loading, posts }) {
     return (
       <SkeletonTheme animation="wave" duration={1.2}>
         {loading ? <SkeletonCard media avatar lines={2} /> : <PostList posts={posts} />}
       </SkeletonTheme>
     );
   }
   ```
4. Run the demo locally:
   ```bash
   git clone https://github.com/esnaidinkanakan/skeletonkit.git
   cd skeletonkit
   npm install
   npm run dev
   ```
5. Build commands:
   ```bash
   npm run build:lib    # library → dist/
   npm run build:demo   # demo site → demo-dist/ (GitHub Pages ready)
   npm run build        # both
   ```

## 🤝 Contributing

Contributions are welcome! To get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a pull request

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

## 📬 Contact

- **Author:** [Edin](https://github.com/esnaidinkanakan)
- **Email:** <kanakanesnaidin@gmail.com>
- **Project link:** [https://github.com/esnaidinkanakan/skeletonkit](https://github.com/esnaidinkanakan/skeletonkit)
