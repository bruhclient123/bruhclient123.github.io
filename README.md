# bruhclient123.github.io

My personal portfolio: **https://bruhclient123.github.io**

A static site (HTML, CSS and vanilla JS) hosted on GitHub Pages. The "100 Days of Data" section loads live from [`100-days-of-data`](https://github.com/bruhclient123/100-days-of-data), so each new daily chart appears automatically.

## Resume

`resume/main.tex` is the LaTeX source, the same content as my Overleaf project. Every push that changes it triggers `.github/workflows/resume.yml`, which compiles it and publishes **https://bruhclient123.github.io/resume.pdf**, so that link always serves the latest version.
