# karlrollwagen.com

Portfolio site built with [Jekyll](https://jekyllrb.com) and hosted on GitHub Pages.

## Run locally

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000. GitHub Pages builds the live site from the source, so `_site` is not committed.

## Add an artwork

1. Put the largest version you have into `assets/images/Originals` (this folder is not published on the website).
2. Add it to `ARTWORKS` in `tools/resize_images.py` and run `python tools/resize_images.py`.
3. Save a 500 px wide JPG as `assets/images/<name>_thump.jpg` for old browsers.
4. Add an entry with the printed sizes to `_data/visualcontent.yml`.

## License

- Website code: GNU GPL v2, see `LICENSE`.
- Artworks: [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/), except the works for INDES, GlobaLE and Trio Kleist, whose rights belong to their respective owners.
