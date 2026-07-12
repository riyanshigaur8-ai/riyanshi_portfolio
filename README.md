# Riyanshi Gaur — Portfolio

A personal portfolio website for Riyanshi Gaur, a B.Tech Artificial Intelligence & Machine Learning student, built to showcase ML/deep learning/computer vision projects, technical skills, and academic background.

**Live site:** https://riyanshi-portfolio-one.vercel.app/

## Tech Stack

- **React 19** + **Vite** — UI and build tooling
- **Tailwind CSS 4** — styling
- **Framer Motion** — scroll/entrance animations
- **react-icons** / **lucide-react** — icon sets
- **GitHub REST API** — pulls repos live from `github.com/riyanshigaur8-ai` on the Projects section
- Deployed on **Vercel**

## Sections

- **Hero** — intro, resume link, CTA buttons
- **About** — background summary
- **Skills** — technical skill set
- **Projects** — combination of hardcoded fallback projects and repos fetched live from the GitHub API
- **Education** — academic timeline
- **Contact** — contact form + direct links (email, LinkedIn, GitHub)

## Project Structure

```
src/
├── assets/            # images, logos
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Education.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── App.jsx
├── main.jsx
├── App.css
└── index.css
```

## Getting Started

```bash
# Clone the repo
git clone https://github.com/riyanshigaur8-ai/riyanshi_portfolio.git
cd riyanshi_portfolio

# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Known Issues / Roadmap

This project is still evolving. Known gaps at the moment:

- **Contact form is not yet functional.** It simulates a submission locally (fake loading + success state) and does not actually send an email anywhere. A real integration (e.g. EmailJS, Formspree, or a backend endpoint) is planned — this is the top priority fix.
- No automated tests or CI pipeline yet.
- Social preview (Open Graph/Twitter Card) meta tags are not yet set up.
- No `robots.txt` / `sitemap.xml` for SEO.

### Recently fixed
- ✅ Resume download now serves `public/resume.pdf` instead of a local file path.
- ✅ "Live Demo" project buttons no longer point to the GitHub profile as a placeholder — they only render when a real demo URL exists.

## Contact

- Email: riyanshigaur8@gmail.com
- LinkedIn: [riyanshi-gaur-73aab7384](https://www.linkedin.com/in/riyanshi-gaur-73aab7384/)
- GitHub: [@riyanshigaur8-ai](https://github.com/riyanshigaur8-ai)

## License

This project is personal portfolio code. Feel free to reference the structure, but please don't reuse the content/branding as your own.
