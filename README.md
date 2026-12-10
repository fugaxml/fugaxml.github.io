# FugaxML documentation site

The website of [FugaxML](https://github.com/joseEnrique/fugaxml), built with
[Zensical](https://zensical.org) from `mkdocs.yml` and published on GitHub Pages by `.github/workflows/pages.yml`.

The documentation is written in the fugaxml repository, next to the code.
`docs/` and `mkdocs.yml` here are a copy made by `sync.py`; do not edit them
by hand.

To update the site after the documentation changes:

```bash
python sync.py ../ruststreams     # the path to your clone of fugaxml
git add -A && git commit -m "Sync documentation" && git push
```

To preview it:

```bash
pip install -r requirements.txt
zensical serve
```
