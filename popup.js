// TruthLens Popup Script

document.addEventListener('DOMContentLoaded', async () => {
  // Load stats
  chrome.storage.local.get(['postsAnalyzed', 'installDate', 'settings'], (result) => {
    // Posts analyzed
    document.getElementById('postsCount').textContent = result.postsAnalyzed || 0;

    // Install date
    if (result.installDate) {
      const date = new Date(result.installDate);
      const daysAgo = Math.floor((Date.now() - result.installDate) / (1000 * 60 * 60 * 24));
      document.getElementById('installDate').textContent = 
        daysAgo === 0 ? 'Today' : `${daysAgo}d ago`;
    }

    // Settings toggles
    const settings = result.settings || { enabled: true, showBadge: true };
    
    const toggleEnabled = document.getElementById('toggleEnabled');
    const toggleBadge = document.getElementById('toggleBadge');
    
    if (!settings.enabled) toggleEnabled.classList.remove('active');
    if (!settings.showBadge) toggleBadge.classList.remove('active');

    // Toggle handlers
    toggleEnabled.addEventListener('click', () => {
      toggleEnabled.classList.toggle('active');
      settings.enabled = toggleEnabled.classList.contains('active');
      chrome.storage.local.set({ settings });
    });

    toggleBadge.addEventListener('click', () => {
      toggleBadge.classList.toggle('active');
      settings.showBadge = toggleBadge.classList.contains('active');
      chrome.storage.local.set({ settings });
    });
  });

  // Mock average score (would be calculated from actual analysis data)
  document.getElementById('avgScore').textContent = '68%';
});
