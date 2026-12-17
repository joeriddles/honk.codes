# honk.codes

The site for [honk](https://github.com/joeriddles/honk), a macOS menubar app. A goose honks when a pull request waits on you.

It is one static page: `index.html`, `style.css` and `app.js`. There is no build step, no framework and no tracker. GitHub Pages serves the `main` branch root at https://honk.codes/. The `CNAME` file sets the domain.

To preview it, run `python3 -m http.server 8000` and open http://localhost:8000.

The goose is hand-drawn SVG. All data in the menu and graph mockups is made up. The sounds in `sounds/` come from the honk repo. Their sources are in the page footer.
