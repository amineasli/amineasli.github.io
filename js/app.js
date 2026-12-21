/**
 * amine asli // notes — Interactive Client Script
 * Handles clipboard copy, instant search, tag/topic filtering, and TOC scrollspy.
 */

document.addEventListener('DOMContentLoaded', () => {
  initCodeCopy();
  initArticleFilters();
  initTocScrollspy();
  initSubscribeForm();
});

/* ==========================================================================
   1. One-Click Code Snippet Copy
   ========================================================================== */
function initCodeCopy() {
  document.querySelectorAll('.btn-sm-copy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const container = btn.closest('.code-container');
      const codeEl = container ? container.querySelector('code') : null;
      if (!codeEl) return;

      navigator.clipboard.writeText(codeEl.innerText).then(() => {
        const originalText = btn.innerText;
        btn.innerText = 'Copied!';
        btn.style.color = '#00ff66';
        btn.style.borderColor = '#00ff66';

        setTimeout(() => {
          btn.innerText = originalText;
          btn.style.color = '';
          btn.style.borderColor = '';
        }, 1500);
      });
    });
  });
}

/* ==========================================================================
   2. Instant Search & Category/Tag Filtering (index.html)
   ========================================================================== */
function initArticleFilters() {
  const searchInput = document.getElementById('site-search');
  const articleCards = document.querySelectorAll('.article-card');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const topicLinks = document.querySelectorAll('[data-filter-topic]');
  const counterEl = document.getElementById('counter');
  const emptyStateEl = document.getElementById('empty-state');
  const resetBtn = document.getElementById('reset-filters');

  if (!articleCards.length) return;

  let activeCategory = 'all';

  function cardMatchesTopic(card, topic) {
    if (topic === 'all') return true;
    const category = (card.getAttribute('data-category') || '').toLowerCase();
    const tags = (card.getAttribute('data-tags') || '').toLowerCase().split(/\s+/).filter(Boolean);
    return category === topic || tags.includes(topic);
  }

  function syncTopicCounts() {
    filterButtons.forEach((btn) => {
      const cat = (btn.getAttribute('data-category') || '').toLowerCase();
      if (cat === 'all') return;
      const count = Array.from(articleCards).filter((card) => cardMatchesTopic(card, cat)).length;
      btn.classList.toggle('d-none', count === 0);
    });

    const topicsContainer = document.getElementById('topics');
    if (topicsContainer) {
      topicsContainer.querySelectorAll('[data-filter-topic]').forEach((link) => {
        const topic = (link.getAttribute('data-filter-topic') || '').toLowerCase();
        const count = Array.from(articleCards).filter((card) => cardMatchesTopic(card, topic)).length;
        const row = link.parentElement;
        const countEl = row ? row.querySelector('.topic-count, span') : null;
        if (countEl) {
          countEl.textContent = String(count).padStart(2, '0');
        }
        if (row) {
          row.classList.toggle('d-none', count === 0);
        }
      });
    }
  }

  function setActiveCategory(category) {
    activeCategory = category.toLowerCase();
    filterButtons.forEach((btn) => {
      const btnCat = (btn.getAttribute('data-category') || '').toLowerCase();
      btn.classList.toggle('active', btnCat === activeCategory);
    });
    applyFilters();
  }

  function applyFilters() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    let visibleCount = 0;

    articleCards.forEach((card) => {
      const text = card.innerText.toLowerCase();
      const tags = (card.getAttribute('data-tags') || '').toLowerCase();
      const category = (card.getAttribute('data-category') || '').toLowerCase();

      const matchesQuery =
        !query ||
        text.includes(query) ||
        tags.includes(query) ||
        tags.replace(/-/g, ' ').includes(query) ||
        category.includes(query) ||
        category.replace(/-/g, ' ').includes(query);
      const matchesCategory = cardMatchesTopic(card, activeCategory);

      if (matchesQuery && matchesCategory) {
        card.style.display = '';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (counterEl) {
      counterEl.innerText = `Showing ${visibleCount} of ${articleCards.length} articles`;
    }

    if (emptyStateEl) {
      emptyStateEl.classList.toggle('d-none', visibleCount > 0);
    }
  }

  syncTopicCounts();

  // Category filter buttons
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category') || 'all';
      setActiveCategory(category);
    });
  });

  // Sidebar topic shortcuts & article tag pills
  topicLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const topic = link.getAttribute('data-filter-topic') || 'all';
      setActiveCategory(topic);
      const feedTop = document.getElementById('feed-anchor');
      if (feedTop) feedTop.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Live search input
  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  // Reset filters button
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      setActiveCategory('all');
    });
  }

  // Support URL parameter ?topic=design-patterns when navigating from other pages
  const params = new URLSearchParams(window.location.search);
  const urlTopic = params.get('topic');
  if (urlTopic) {
    setActiveCategory(urlTopic);
  } else {
    applyFilters();
  }
}

/* ==========================================================================
   3. Sticky Table of Contents Scrollspy (article.html)
   ========================================================================== */
function initTocScrollspy() {
  const tocLinks = document.querySelectorAll('.toc-item');
  if (!tocLinks.length) return;

  const sections = Array.from(tocLinks)
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function updateActiveToc() {
    const scrollPos = window.scrollY + 140;
    let currentId = sections[0] ? `#${sections[0].id}` : '';

    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        currentId = `#${section.id}`;
      }
    });

    tocLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === currentId);
    });
  }

  window.addEventListener('scroll', updateActiveToc, { passive: true });
  updateActiveToc();
}

/* ==========================================================================
   4. Lightweight Newsletter Form Feedback
   ========================================================================== */
function initSubscribeForm() {
  const form = document.getElementById('subscribe-form');
  const status = document.getElementById('subscribe-status');
  if (!form || !status) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if (input && input.value.trim()) {
      status.textContent = `Subscribed ${input.value.trim()} to new notes.`;
      status.classList.remove('d-none');
      input.value = '';
    }
  });
}
