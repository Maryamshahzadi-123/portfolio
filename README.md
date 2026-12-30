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

With `formEndpoint` empty in `src/data/profile.js`, "Send message" opens the
visitor's email app. Put a form service URL there to send from the page, then
test it before publishing.
