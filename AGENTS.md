# amineasli.com — Project Specification

## Design System
Preserve the 1980s monochrome green-on-black aesthetic across every page:
- **Palette:** `#080c08` base (`--bg-base`), `#0e140e` surface (`--bg-surface`), `#141c14` elevated (`--bg-elevated`), `#050805` code (`--bg-code`), `#00ff66` primary accent (`--accent-green`), `#38ef7d` soft accent (`--accent-soft`), `#ffd166` amber accent (`--accent-amber`), `#dbe6dc` body text (`--text-main`), `#78927a` muted text (`--text-muted`), `#1b271c` 1px borders (`--border-subtle`).
- **Geometry & Effects:** `border-radius: 0px`, no `text-shadow`, no CRT scanlines, no terminal CLI prompts.
- **Typography:** `JetBrains Mono` throughout, with the stepped hardware-blinking `.brand-cursor`.
- **Framework:** Semantic HTML + Bootstrap 5.3 + Bootstrap Icons + `css/style.css` + `js/app.js`.

## Required Layout Conventions (Mobile-First, `360px`+)

### 1. Compact Header (`.site-nav`)
Every HTML page must use the compact `.site-brand` header with a visible Search icon on mobile. Set `class="nav-link active"` on `Articles` for `index.html` and all article pages, and on `About` for `about.html`:

```html
<header class="site-nav sticky-top">
  <div class="container py-2 py-md-3 d-flex justify-content-between align-items-center gap-2">
    <a href="index.html" class="d-flex align-items-center text-white text-decoration-none site-brand">
      <span class="fw-bold tracking-tight">amine asli</span>
      <span style="color: var(--accent-green);" class="mx-1 mx-sm-2 fw-bold">//</span>
      <span class="site-brand-sub">notes</span>
      <span class="brand-cursor" aria-hidden="true"></span>
    </a>

    <nav class="d-flex gap-1 gap-md-2 align-items-center">
      <a href="index.html" class="nav-link active">Articles</a>
      <a href="about.html" class="nav-link">About</a>
      <a href="https://github.com/amineasli" target="_blank" rel="noopener" class="nav-link d-none d-sm-inline-block">GitHub</a>
      <a href="index.html#search-anchor" class="tag-link ms-1 ms-md-2" aria-label="Search articles">
        <i class="bi bi-search"></i><span class="d-none d-md-inline ms-1">Search</span>
      </a>
    </nav>
  </div>
</header>
```

### 2. Article Pages & Collapsible Mobile TOC (`.mobile-toc`)
Every migrated or newly created article `.html` file must:
- Use `<div class="row g-4 g-lg-5">` for the main reading column (`col-lg-8`) and desktop sticky sidebar (`col-lg-4 d-none d-lg-block`).
- Use `d-flex flex-wrap gap-2` on the article metadata row and on the Previous / Next post `<nav>`.
- Include a collapsible `<details class="card-panel p-3 mb-4 d-lg-none mobile-toc">` block directly above `<article class="article-prose">` mirroring the desktop sidebar's `#section` TOC anchor links and any external Gist/action links:

```html
<details class="card-panel p-3 mb-4 d-lg-none mobile-toc">
  <summary class="d-flex justify-content-between align-items-center fw-bold text-white" style="font-size: 0.85rem;">
    <span><i class="bi bi-list-ul me-2" style="color: var(--accent-green);"></i>Contents &amp; Actions</span>
    <i class="bi bi-chevron-down mobile-toc-chevron" style="color: var(--text-muted);" aria-hidden="true"></i>
  </summary>
  <nav class="d-flex flex-column gap-1 mt-3 pt-2 border-top" style="border-color: var(--border-subtle) !important;">
    <a href="#section-id" class="toc-item">1. Section Title</a>
  </nav>
  <div class="d-flex flex-wrap gap-3 mt-3 pt-2 border-top" style="border-color: var(--border-subtle) !important; font-size: 0.8rem;">
    <a href="javascript:window.print()" class="text-white text-decoration-none">
      <i class="bi bi-printer"></i> Print Clean Text
    </a>
  </div>
</details>
```

### 3. Responsive Footer (`.site-footer`)
Use `col-12 col-sm-6` on both the Navigation (`col-lg-3 col-md-3 col-12 col-sm-6`) and Colophon (`col-lg-4 col-md-3 col-12 col-sm-6`) footer columns so they stack cleanly on phones (`< 576px`) and sit side-by-side at `>= 576px`.

### 4. Specs Tables & Code Blocks
- Use `class="specs-label"` (never hardcoded pixel widths) on label cells in specification tables.
- Wrap code snippets in `.code-container` > `.code-header` + `<pre class="code-body"><code>...</code></pre>` so long lines scroll horizontally without overflowing the viewport.
