// TruthLens Background Service Worker
// Handles extension lifecycle and future API communication

console.log('TruthLens: Background service worker initialized');

// Extension installation handler
chrome.runtime.onInstalled.addListener((details) => {
  console.log('TruthLens: Installed', details.reason);
  
  if (details.reason === 'install') {
    // First-time installation
    chrome.storage.local.set({
      installDate: Date.now(),
      version: chrome.runtime.getManifest().version,
      postsAnalyzed: 0,
      settings: {
        enabled: true,
        autoCheck: true,
        showBadge: true
      }
    });
  }
});

// Message handler for content script communication
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyze') {
    // Future: make API call to backend analysis service
    // For now, analysis is done in content script via trust-engine.js
    sendResponse({ status: 'ok' });
  }
  
  if (request.action === 'incrementCounter') {
    chrome.storage.local.get(['postsAnalyzed'], (result) => {
      const count = (result.postsAnalyzed || 0) + 1;
      chrome.storage.local.set({ postsAnalyzed: count });
    });
  }
  
  return true; // Keep message channel open for async response
});

// Update badge with analysis count
function updateBadge() {
  chrome.storage.local.get(['postsAnalyzed'], (result) => {
    const count = result.postsAnalyzed || 0;
    if (count > 0) {
      chrome.action.setBadgeText({ text: count.toString() });
      chrome.action.setBadgeBackgroundColor({ color: '#2563eb' });
    }
  });
}

// Update badge every minute
setInterval(updateBadge, 60000);
updateBadge();
