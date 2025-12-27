// Intercept every Google Search request and modify the URL
chrome.webNavigation.onBeforeNavigate.addListener(
  function(details) {
    // Only for main frames (not iframes)
    if (details.frameId !== 0) {
      return;
    }
    
    const url = new URL(details.url);
    const query = url.searchParams.get('q');
    
    // If there's a query and it doesn't already contain -ai
    if (query && !query.includes(' -ai')) {
      // Add -ai to the query
      url.searchParams.set('q', query + ' -ai');
      
      // Navigate to the new URL
      chrome.tabs.update(details.tabId, {
        url: url.toString()
      });
    }
  },
  {
    url: [
      { hostEquals: 'www.google.com', pathEquals: '/search' },
      { hostEquals: 'www.google.it', pathEquals: '/search' }
    ]
  }
);
