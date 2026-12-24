# Lalit Manam — academic website

Personal academic website built with Jekyll and hosted on GitHub Pages at
https://lalitmanam.github.io/.

## Run locally

With Ruby and Bundler installed:

```sh
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000/. Use `bundle exec jekyll clean` before building
if you need to clear stale output.

## Update the website

| Content | File or directory |
| --- | --- |
| Homepage, biography, contact details | `_pages/about.md` |
| Research summaries, descriptions, and related publication keys | `_data/research_themes.yml` |
| Publication records, abstracts, BibTeX metadata, and links | `_publications/` |
| News | `_data/news.yml` |
| CV page | `_pages/cv.md` |
| Downloadable CV | `files/LM_Resume.pdf` |
| Main navigation | `_data/navigation.yml` |
| Theme images, paper figures, and portrait | `images/` |
| Global page structure | `_layouts/academic.html` |
| Publication detail structure | `_layouts/academic-publication.html` |
| Shared publication and news components | `_includes/academic-*.html` |
| Modern page styles | `assets/css/academic.css` |
| External links and BibTeX copying | `assets/js/external-links.js`, `assets/js/bibtex-copy.js` |

To add a publication, use an existing record in `_publications/` as a
template. Assign new, unique values for `permalink`, `publication_key`, and
`bibtex_key`, and set `year` to the publication year. Keep existing keys
and permalinks stable. List the publication key in the relevant research
direction in `_data/research_themes.yml`. Set `selected: true` and
`selected_order` to include a paper on the homepage.

The modern stylesheet has sections for the base styles, shared layout, each
page/component, and responsive overrides. Adjust the existing rule within
its section rather than appending a new override.

## Legacy files

The original Academic Pages / Minimal Mistakes layouts, Sass, and scripts
support older pages, projects, and posts. They are retained for future use.
Example content and the original upstream instructions are in
[`_archive/`](_archive/README.md), which is excluded from the published site.

The site derives from Academic Pages and Minimal Mistakes (© 2016 Michael
Rose). See the [license](LICENSE) and [original template instructions](_archive/academicpages-examples/README.md).
