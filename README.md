# Harichandran CM, portfolio

Next.js, SCSS, GSAP ScrollTrigger, Lenis, Three.js with a GLSL shader, and Framer Motion.

## Run it
Needs Node 20.9 or newer.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # production check

## Deploy
Push to GitHub, import into Vercel, and set `NEXT_PUBLIC_SITE_URL` (see `.env.example`).

## Edit
| What | Where |
| --- | --- |
| Text, projects, links | `src/content/portfolio.ts` |
| Colours and spacing | `src/styles/_base.scss` |
| Scroll, cursor, hover motion | `src/hooks/useMotion.ts` |
| Background shader | `src/components/shaders.ts` |
| Photos | `public/images/` |

## Still to add
- `resume.pdf` in `public/`, then set `me.resume`
- LeetCode profile URL (`me.leetcode`)
- Project screenshots (`screenshots`) and real challenges you solved (`challenges`)
- `NEXT_PUBLIC_FORM_ENDPOINT` if you want the form to send without opening an email app

Fonts: Anton, Lora and DM Sans, SIL Open Font License.
