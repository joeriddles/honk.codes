# honk.codes

The site for [honk](https://github.com/joeriddles/honk), a GitHub pull request notifier for macOS and Linux.

It is one static page: `index.html`, `style.css` and `app.js`. There is no build step, no framework and no tracker. GitHub Pages serves the `main` branch root at https://honk.codes/. The `CNAME` file sets the domain.

To preview it, run `python3 -m http.server 8000` and open http://localhost:8000.

The homepage illustration is in `img/mailbox.webp`. All data in the menu and graph mockups is made up. The sounds in `sounds/` come from the honk repo. Their sources are in the page footer.
