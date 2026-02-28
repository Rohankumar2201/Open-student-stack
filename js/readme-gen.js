// ─────────────────────────────────────────────────────────────────────────────
// readme-gen.js — All logic for the README Generator feature
// ─────────────────────────────────────────────────────────────────────────────

// ── State ─────────────────────────────────────────────────────────────────────

const techStack = [];
let generatedMarkdown = '';
let stepCount = 3;

// ── DOM Refs ──────────────────────────────────────────────────────────────────

const techInput   = document.getElementById('techInput');
const techTagsEl  = document.getElementById('techTags');

// ── Tech Stack Tags ───────────────────────────────────────────────────────────

function renderTechTags() {
  techTagsEl.innerHTML = techStack.map((t, i) => `
    <span class="tech-tag">
      ${t}
      <button onclick="removeTech(${i})">×</button>
    </span>
  `).join('');
}

// Exposed globally so inline onclick can call it
window.removeTech = function(i) {
  techStack.splice(i, 1);
  renderTechTags();
};

// Add tag on Enter or comma
techInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault();
    const val = techInput.value.trim().replace(/,$/, '');
    if (val && !techStack.includes(val)) {
      techStack.push(val);
      renderTechTags();
    }
    techInput.value = '';
  }
});

// ── Installation Steps ────────────────────────────────────────────────────────

document.getElementById('addStepBtn').addEventListener('click', () => {
  stepCount++;
  const div = document.createElement('div');
  div.className = 'install-step';
  div.innerHTML = `
    <span class="step-num">${stepCount}.</span>
    <input type="text" placeholder="Next step..." />
  `;
  document.getElementById('installSteps').appendChild(div);
});

function getInstallSteps() {
  return [...document.querySelectorAll('#installSteps input')]
    .map(i => i.value.trim())
    .filter(Boolean);
}

// ── Generate README ───────────────────────────────────────────────────────────

document.getElementById('generateBtn').addEventListener('click', () => {
  const name    = document.getElementById('projName').value.trim()    || 'my-project';
  const desc    = document.getElementById('projDesc').value.trim()    || 'A description of your project.';
  const license = document.getElementById('projLicense').value;
  const github  = document.getElementById('projGithub').value.trim();
  const steps   = getInstallSteps();
  const stack   = [...techStack];

  // Shields.io badges for each tech
  const badgeLine = stack.map(t => {
    const slug = t.toLowerCase().replace(/[^a-z0-9]/g, '_');
    return `![${t}](https://img.shields.io/badge/${encodeURIComponent(t)}-informational?style=flat&logo=${slug}&logoColor=white)`;
  }).join(' ');

  // Install steps block
  const installBlock = steps.length
    ? steps.join('\n')
    : `git clone https://github.com/username/${name}\ncd ${name}\nnpm install\nnpm start`;

  // Contributing line (with or without GitHub link)
  const contributingLine = github
    ? `Pull requests are welcome! For major changes, please open an issue first.\n\nCheck out [CONTRIBUTING.md](https://github.com/${github}/${name}/blob/main/CONTRIBUTING.md).`
    : `Pull requests are welcome! For major changes, please open an issue first.`;

  // Tech stack section (only if stack is not empty)
  const techSection = stack.length
    ? `## 🛠 Tech Stack\n\n${stack.map(t => `- **${t}**`).join('\n')}\n\n`
    : '';

  // Footer line
  const footerLine = github
    ? `\n\n---\n\nMade with ❤️ by [@${github}](https://github.com/${github})`
    : '';

  // Full markdown string
  generatedMarkdown = `# ${name}

${badgeLine ? badgeLine + '\n\n' : ''}${desc}

## 📋 Table of Contents

- [About](#about)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)

## 🔍 About

${desc}

${techSection}## ⚙️ Installation

\`\`\`bash
${installBlock}
\`\`\`

## 🚀 Usage

After installation, describe how to use your project here.

\`\`\`bash
# Example usage
npm start
\`\`\`

## 🤝 Contributing

${contributingLine}

## 📄 License

This project is licensed under the [${license} License](LICENSE).${footerLine}`;

  renderPreview(generatedMarkdown);
});

// ── Preview Renderer ──────────────────────────────────────────────────────────

function renderPreview(markdown) {
  const lines = markdown.split('\n');

  const html = lines.map(line => {
    if (line.startsWith('# '))   return `<span class="md-h1">${esc(line)}</span>`;
    if (line.startsWith('## '))  return `<span class="md-h2">${esc(line)}</span>`;
    if (line.startsWith('```'))  return `<span class="md-code">${esc(line)}</span>`;
    if (line.startsWith('- ') || line.match(/^\d+\. /)) return `<span style="color:#cdd6f4">${esc(line)}</span>`;
    if (line.startsWith('!['))   return `<span class="md-badge">${esc(line)}</span>`;
    if (line.startsWith('---'))  return `<span style="color:var(--muted)">${esc(line)}</span>`;
    return esc(line);
  }).join('\n');

  document.getElementById('previewCode').innerHTML = html;
}

// Escape HTML special characters to prevent XSS in the preview
function esc(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// ── Copy to Clipboard ─────────────────────────────────────────────────────────

document.getElementById('copyBtn').addEventListener('click', () => {
  if (!generatedMarkdown) {
    showToast('Generate first!');
    return;
  }

  navigator.clipboard.writeText(generatedMarkdown).then(() => {
    const btn = document.getElementById('copyBtn');
    btn.textContent = '✓ Copied!';
    btn.classList.add('copied');
    showToast('README copied to clipboard!');
    setTimeout(() => {
      btn.textContent = 'Copy Markdown';
      btn.classList.remove('copied');
    }, 2000);
  });
});

// ── Toast Notification ────────────────────────────────────────────────────────

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// ── Scroll Animations ─────────────────────────────────────────────────────────

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target); // stop watching once visible
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
