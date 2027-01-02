// Versioned classic scripts also work from a local copy opened with file://.
(function (root) {
  "use strict";
  const assetGroups = new Map(), textbookAssets = new Map(), solutionAssets = new Map(), reviewAssets = new Map(), assetRequests = new Map(), loadedAssets = new Set();
  document.getElementById("on-demand-scripts").content.querySelectorAll("script[src]").forEach(tag => {
    const src = tag.getAttribute("src"), group = tag.dataset.group;
    if (group === "solutions") solutionAssets.set(+tag.dataset.decade, src);
    if (group === "reviews") reviewAssets.set(tag.dataset.year, src);
    if (group === "textbooks") {
      // js/data/curriculum/<book>/<unit>.js, and <unit>-figures.js where the unit has figures.
      const [, book, unit] = src.match(/curriculum\/([^/]+)\/([\w.]+?)(?:-figures)?\.js/);
      if (!textbookAssets.has(book)) textbookAssets.set(book, []);
      textbookAssets.get(book).push({ unit, src });
    } else {
      if (!assetGroups.has(group)) assetGroups.set(group, []);
      assetGroups.get(group).push(src);
    }
  });
  function loadAsset(src) {
    if (!assetRequests.has(src)) assetRequests.set(src, new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => { loadedAssets.add(src); resolve(); };
      script.onerror = () => {
        assetRequests.delete(src);
        script.remove();
        reject(new Error("Could not load " + src));
      };
      document.head.appendChild(script);
    }));
    return assetRequests.get(src);
  }
  const loadAssets = group => Promise.all(assetGroups.get(group).map(loadAsset));
  // The key ideas and Mark your mistake questions come in one file a year, for the problems (by their canonical
  // ids) that a page shows. A page works without them: it waits for a file once, and not longer than this.
  // A review that is open when a slow one arrives takes it in then (wireMistakeReview, through loadReviews).
  const REVIEW_WAIT = 1500, waitedFor = new Set();
  const missingReviews = slugs => [...new Set(slugs.map(slug => reviewAssets.get(slug.slice(0, 4))))].filter(src => src && !loadedAssets.has(src));
  const loadReviews = slugs => Promise.all(missingReviews(slugs).map(loadAsset));
  const reviewRequirements = slugs => missingReviews(slugs).filter(src => !waitedFor.has(src)).map(src =>
    Promise.race([loadAsset(src).catch(() => {}), new Promise(resolve => setTimeout(resolve, REVIEW_WAIT))]).then(() => { waitedFor.add(src); }));
  // The files a textbook's chapter ("a1.01"), its "matter" or its "review" still lacks; without a unit, the whole book's.
  const missingTextbook = (book, unit) => textbookAssets.get(book).filter(x => (!unit || x.unit === unit) && !loadedAssets.has(x.src)).map(x => x.src);
  function solutionRequirements(years) {
    const assets = years ? [...new Set(years.map(year => solutionAssets.get(Math.floor(year / 10) * 10)))] : [...solutionAssets.values()];
    return assets.filter(src => src && !loadedAssets.has(src)).map(loadAsset);
  }
  root.AppAssets = { loadAsset, loadAssets, missingReviews, loadReviews, reviewRequirements, loadedAssets, assetGroups, missingTextbook, solutionRequirements };
})(window);
