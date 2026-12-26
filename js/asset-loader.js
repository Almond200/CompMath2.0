// Versioned classic scripts also work from a local copy opened with file://.
(function (root) {
  "use strict";
  const assetGroups = new Map(), textbookAssets = new Map(), solutionAssets = new Map(), assetRequests = new Map(), loadedAssets = new Set(), optionalAssets = new Set();
  document.getElementById("on-demand-scripts").content.querySelectorAll("script[src]").forEach(tag => {
    const src = tag.getAttribute("src"), group = tag.dataset.group;
    if (tag.hasAttribute("data-optional")) optionalAssets.add(src);
    if (group === "solutions") solutionAssets.set(+tag.dataset.decade, src);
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
  // A file marked data-optional (the Mark your mistake questions) is asked for with its group, but the page
  // works without it: one that fails, or takes longer than this after the others are there, counts as done.
  // A review that is open when a slow one arrives takes it in then (wireMistakeReview, through lateAssets).
  const OPTIONAL_WAIT = 1500;
  function loadAssets(group) {
    const srcs = assetGroups.get(group), needed = Promise.all(srcs.filter(src => !optionalAssets.has(src)).map(loadAsset));
    const late = needed.then(() => new Promise(resolve => setTimeout(resolve, OPTIONAL_WAIT)), () => {});
    return Promise.all([needed, ...srcs.filter(src => optionalAssets.has(src)).map(src =>
      Promise.race([loadAsset(src).catch(() => {}), late]).then(() => { loadedAssets.add(src); }))]);
  }
  const lateAssets = group => Promise.all(assetGroups.get(group).filter(src => optionalAssets.has(src)).map(loadAsset));
  // The files a textbook's chapter ("a1.01"), its "matter" or its "review" still lacks; without a unit, the whole book's.
  const missingTextbook = (book, unit) => textbookAssets.get(book).filter(x => (!unit || x.unit === unit) && !loadedAssets.has(x.src)).map(x => x.src);
  function solutionRequirements(years) {
    const assets = years ? [...new Set(years.map(year => solutionAssets.get(Math.floor(year / 10) * 10)))] : [...solutionAssets.values()];
    return assets.filter(src => src && !loadedAssets.has(src)).map(loadAsset);
  }
  root.AppAssets = { loadAsset, loadAssets, lateAssets, loadedAssets, assetGroups, missingTextbook, solutionRequirements };
})(window);
