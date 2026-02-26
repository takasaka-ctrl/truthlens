// TruthLens Content Script
// Monitors X/Twitter posts and injects credibility badges

(function() {
  'use strict';

  const engine = new TrustEngine();
  const processedPosts = new Set();

  // Configuration
  const CONFIG = {
    checkInterval: 2000, // Check for new posts every 2s
    animationDelay: 100, // Stagger badge animations
    maxPostsPerScan: 20
  };

  /**
   * Initialize extension
   */
  function init() {
    console.log('TruthLens: Initialized');
    
    // Start observing DOM for new posts
    observeTimeline();
    
    // Initial scan
    scanAndProcessPosts();
    
    // Periodic scan (for dynamic content)
    setInterval(scanAndProcessPosts, CONFIG.checkInterval);
  }

  /**
   * Observe timeline for new posts
   */
  function observeTimeline() {
    const observer = new MutationObserver((mutations) => {
      let shouldScan = false;
      
      mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === 1 && (
            node.matches('article[data-testid="tweet"]') ||
            node.querySelector('article[data-testid="tweet"]')
          )) {
            shouldScan = true;
          }
        });
      });

      if (shouldScan) {
        scanAndProcessPosts();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  /**
   * Scan timeline and process posts
   */
  function scanAndProcessPosts() {
    const posts = document.querySelectorAll('article[data-testid="tweet"]');
    
    let processed = 0;
    posts.forEach((post, index) => {
      if (processed >= CONFIG.maxPostsPerScan) return;
      
      const postId = getPostId(post);
      if (postId && !processedPosts.has(postId)) {
        setTimeout(() => {
          processPost(post, postId);
        }, index * CONFIG.animationDelay);
        processed++;
      }
    });
  }

  /**
   * Get unique post ID
   */
  function getPostId(post) {
    // Try to get post ID from link
    const link = post.querySelector('a[href*="/status/"]');
    if (link) {
      const match = link.href.match(/\/status\/(\d+)/);
      if (match) return match[1];
    }
    
    // Fallback: use text content hash
    const text = post.textContent;
    return hashCode(text).toString();
  }

  /**
   * Simple hash function
   */
  function hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash);
  }

  /**
   * Process individual post
   */
  function processPost(post, postId) {
    // Extract post content
    const textElement = post.querySelector('[data-testid="tweetText"]');
    const text = textElement ? textElement.textContent : '';
    
    // Extract links
    const links = Array.from(post.querySelectorAll('a[href^="http"]'))
      .map(a => a.href)
      .filter(url => !url.includes('twitter.com') && !url.includes('x.com'));

    // Skip if no content
    if (!text && links.length === 0) return;

    // Analyze credibility
    const analysis = engine.analyze(text, links);

    // Inject badge
    injectBadge(post, analysis, postId);

    // Mark as processed
    processedPosts.add(postId);
  }

  /**
   * Inject credibility badge into post
   */
  function injectBadge(post, analysis, postId) {
    // Find insertion point (usually action bar with like/retweet buttons)
    const actionBar = post.querySelector('[role="group"]');
    if (!actionBar) return;

    // Create badge container
    const badge = document.createElement('div');
    badge.className = 'truthlens-badge';
    badge.dataset.postId = postId;
    badge.dataset.level = analysis.level;
    
    // Badge content
    badge.innerHTML = `
      <div class="truthlens-badge-compact">
        <span class="truthlens-emoji">${analysis.badge}</span>
        <span class="truthlens-score">${Math.round(analysis.score * 100)}%</span>
      </div>
      <div class="truthlens-tooltip">
        <div class="truthlens-tooltip-header">
          <strong>Credibility: ${analysis.level.toUpperCase()}</strong>
          <span class="truthlens-tooltip-score">${Math.round(analysis.score * 100)}%</span>
        </div>
        <div class="truthlens-tooltip-body">
          ${analysis.reasons.map(r => `<div class="truthlens-reason">${r}</div>`).join('')}
          ${analysis.claims.length > 0 ? `
            <div class="truthlens-claims">
              <strong>Claims detected:</strong>
              ${analysis.claims.map(c => `<div class="truthlens-claim">• ${c}</div>`).join('')}
            </div>
          ` : ''}
          ${analysis.sources.length > 0 ? `
            <div class="truthlens-sources">
              <strong>Sources:</strong>
              ${analysis.sources.map(s => `
                <div class="truthlens-source">
                  ${s.score >= 0.75 ? '✓' : s.score >= 0.50 ? '○' : '⚠'} 
                  ${s.domain} (${Math.round(s.score * 100)}%)
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
        <div class="truthlens-tooltip-footer">
          <small>TruthLens v0.1 • Mock analysis</small>
        </div>
      </div>
    `;

    // Insert badge
    actionBar.appendChild(badge);

    // Add click handler to show details
    badge.addEventListener('click', (e) => {
      e.stopPropagation();
      badge.classList.toggle('truthlens-badge-expanded');
    });

    // Animate entrance
    setTimeout(() => {
      badge.classList.add('truthlens-badge-visible');
    }, 50);
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
