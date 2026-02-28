# OpenStudentStack

![HTML](https://img.shields.io/badge/HTML-informational?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-informational?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-informational?style=flat&logo=javascript&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

An open-source, community-driven platform that curates verified free learning resources, tools, and opportunities for students. Also includes a README Generator to help beginners document their projects.

---

## Features

- **Resource Directory** — Free courses (coding, ECE, AI, design), open-source tools, internship portals, and hackathon listings
- **README Generator** — Fill a simple form and get a ready-to-use `README.md` for your project
- **Community Driven** — Anyone can add resources via Pull Request

## Project Structure

```
OpenStudentStack/
├── index.html          # Main HTML structure
├── css/
│   └── style.css       # All styling
├── js/
│   ├── data.js         # Resource data — edit this to add resources
│   ├── resources.js    # Filter, search, and render logic
│   └── readme-gen.js   # README generator logic
├── CONTRIBUTING.md     # How to contribute
├── README.md           # This file
└── LICENSE
```

## Running Locally

No build tools needed. Just open `index.html` in your browser.

```bash
git clone https://github.com/YOUR_USERNAME/OpenStudentStack
cd OpenStudentStack
# open index.html in your browser
# or use Live Server extension in VS Code
```

## Contributing

Want to add a resource? See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide. The short version:

1. Fork the repo
2. Add your resource to `js/data.js`
3. Submit a Pull Request

## License

MIT — see [LICENSE](LICENSE) for details.