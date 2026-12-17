# Nail Your Canvas website

## Add your files
Edit the CONFIG block at the top of `script.js`.

- Hero image: put it in `images/` and set `heroImage`
- Screenshots: put them in `images/` and add a line to `screenshots`
- Trailer: set `youtubeId` (the part after `v=`), or put an mp4 in `images/` and set `videoFile`
- Wishlist button: set `steamUrl` once the Steam page is live

The link preview image is set separately, in `index.html` (`og:image`). GitHub Pages needs a full URL there.

## Publish on GitHub Pages
1. Create a repository and upload everything in this folder, keeping `index.html` at the top level.
2. Go to Settings > Pages.
3. Choose "Deploy from a branch", then `main` and `/ (root)`, and save.
