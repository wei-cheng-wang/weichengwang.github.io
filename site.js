(() => {
  if (location.protocol === 'file:') {
    document.querySelector('.home-preview')?.setAttribute('hidden', '');
  }
  // This endpoint exists only in the local preview server.
  if (document.querySelector('.preview-bar') && location.hostname === '127.0.0.1') {
    let version;
    setInterval(async () => {
      try {
        const result = await fetch('/__version', {cache: 'no-store'});
        const state = await result.json();
        if (version && state.version !== version) location.reload();
        version = state.version;
      } catch (_) { /* The local preview server may be stopped. */ }
    }, 2500);
  }
})();
