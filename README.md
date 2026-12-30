# Maryam Shahzadi: Portfolio

React + Vite.

    npm install
    npm run dev      # local development
    npm run build    # production build in dist/

## Structure

    src/
      data/                content (profile.js) and navigation
      components/layout/   Navbar, Footer
      components/sections/ Hero, Services, Experience, Work, Skills, About (with Education), Contact
      components/ui/       Section, ContactLinks, ContactForm, NeuralCanvas, RobotArt, RobotHand, Loader, ScrollProgress, TechIcon, Picture
      hooks/               useReveal (scroll animation), motion (typing, decode)
      styles/              global CSS

To change any text, edit `src/data/profile.js`. The downloadable CV is `public/Maryam_Shahzadi_CV.pdf`.

## Images

Add these to `public/`; a drawn robot shows until the photo exists:

- `maryam.jpg`: her photo (portrait orientation)
- `preesoft-logo.svg`: company logo on the experience cards (a redraw; replace with the official file if you have it)


## Contact form

Messages are emailed through [FormSubmit](https://formsubmit.co) to the address
in `formEndpoint` (`src/data/profile.js`). One-time activation:

1. Open the published site and send a test message.
2. FormSubmit emails an activation link to that address. Click it.
3. Send a second test message and check that it arrives (look in spam too).

To copy a second person, add `data.set('_cc', 'name@example.com')` in
`src/components/ui/ContactForm.jsx`. With `formEndpoint` empty, the form opens
the visitor's email app instead.
