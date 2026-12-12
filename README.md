# Adam Haris — Personal Portfolio

Personal portfolio website of **Adam Haris Hairulrizal**, an Information Technology graduate from Universiti Teknologi PETRONAS (Big Data Analytics major, Corporate Management minor), looking for full-time roles in IT, cybersecurity or management from January 2027.

## What's on the site

- **Intro and hero**: a short name intro that opens into a photo banner
- **About**: background, CGPA, internship and leadership in brief
- **Leadership**: student council, programme and event roles, each with a photo slideshow
- **Experience**: eight-month internship at CelcomDigi
- **Projects**: [AuthGuard](https://github.com/adammhrs/AuthGuard) (final year project, a risk-based authentication monitoring system), UFuturePath (UI/UX design) and this website
- **Skills**: each skill linked to where it was used, plus tools and languages
- **Awards, education and certificates**
- **What's next?**: goals for 2027
- **Life outside academics**: a curved 3D photo wall
- **Contact**

## Built with

- [Astro](https://astro.build): static site framework
- [Tailwind CSS](https://tailwindcss.com): styling
- [GSAP](https://gsap.com): scroll and intro animations

I planned, wrote and curated the content and design myself, and built the site with the help of AI tools.

## Run it locally

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev      # opens at http://localhost:4321
npm run build    # builds the static site into dist/
```

## Edit the content

All text lives in `src/data/content.ts`. Photos are in `public/images/`.

```
src/
  data/content.ts      <- all text: roles, projects, skills, captions
  pages/index.astro    <- page layout and sections
  layouts/Base.astro   <- page head, fonts, meta tags
  components/Icon.astro
  styles/global.css    <- colours, intro, hero blend, photo wall
public/images/         <- photos (WebP)
```

## Contact

- Email: adammmharis23@gmail.com
- LinkedIn: [Adam Haris Hairulrizal](https://www.linkedin.com/in/adam-haris-hairulrizal-082b20318/)

© 2026 Adam Haris Hairulrizal. The photos are personal and may not be reused.
