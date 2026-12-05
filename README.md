# Mubshir M K portfolio

Dark 3D developer portfolio. Next.js 14 (App Router), React 18, TypeScript, Tailwind, framer-motion, three.js via @react-three/fiber.

## run
```
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## edit content
All text lives in `src/data/content.ts` (profile, about, whatIDo, timeline, projects, sphereLabels). Resume PDF: `public/Mubshir_M_K_Resume_FSD.pdf (path set in `profile.resume`)`.
Fonts: Syne (display) and Inter (body) via @fontsource, no network fetch at build.
3D is procedural (no model files). Character: `src/components/three/Character.tsx`.

## contact form (Web3Forms)
1. get a free access key at https://web3forms.com for mubashirmk007@gmail.com
2. add env var `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (locally in `.env.local`, on Vercel under Settings > Environment Variables)
3. redeploy. until set, the form shows an email fallback.

## deploy on vercel
1. push this folder to a GitHub repo
2. vercel.com/new > import the repo > Deploy (framework auto-detected, no settings to change)
3. add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`, redeploy
