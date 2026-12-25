# Images in use

- `coffee.png` and `bourbon.png` are the drawings beside the theme switch. The page uses their shape as a mask, so they need a transparent background and take the text color.
- `portrait.jpg` is the photo at the top.
- The rest belong to projects, named in `src/data/projects.js` or `src/components/Projects.astro`.

The build resizes and compresses everything here. Strip location data from photos before adding them.
