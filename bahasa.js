(() => {
    const storageKey = 'imaria-practice-language';
    const supported = language => language === 'id' || language === 'en';
    const query = new URLSearchParams(location.search).get('lang');
    let language = supported(query) ? query : 'id';
    try {
        const saved = localStorage.getItem(storageKey);
        if (supported(query)) localStorage.setItem(storageKey, query);
        else if (supported(saved)) language = saved;
    } catch {
        // The URL also carries the language when local storage is unavailable.
    }
    document.documentElement.lang = language;
    window.imariaEnglish = language === 'en';
})();
