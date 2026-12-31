This is a plain static website. There is no build step.

IMAGE UPLOADS
See images/README.md for the complete labelled image list, including optional custom department icons. The exact image paths are already configured in config.js. Upload each image into the matching folder with the exact filename. Images are not bundled automatically: you must upload the actual files.

SITE CONTENT
Edit config.js to change site text, links, departments, perks, seasonal effects and image paths. editor.html can help edit the config, but it embeds uploaded images as data URLs if you use its image picker.

DEPLOYMENT
Cloudflare Pages: Workers & Pages > Create application > Pages > Import an existing Git repository.
Framework: None. Build command: exit 0. Output directory: /

CHECKLIST
- Upload the images listed in images/README.md.
- Replace any blank department application/server URLs when available.
- Add real staff profiles and feature descriptions to config.js when ready.
- Review the FAQ session times and all external links before publishing.
