// Versioned classic scripts also work from a local copy opened with file://.
(function (root) {
  "use strict";
  const assetGroups = new Map(), textbookAssets = new Map(), solutionAssets = new Map(), assetRequests = new Map(), loadedAssets = new Set();
  document.getElementById("on-demand-scripts").content.querySelectorAll("script[src]").forEach(tag => {
    const src = tag.getAttribute("src"), group = tag.dataset.group;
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
  function loadAssets(group) {
    return Promise.all(assetGroups.get(group).map(loadAsset));
  }
  // The files a textbook's chapter ("a1.01"), its "matter" or its "review" still lacks; without a unit, the whole book's.
  const missingTextbook = (book, unit) => textbookAssets.get(book).filter(x => (!unit || x.unit === unit) && !loadedAssets.has(x.src)).map(x => x.src);
  function solutionRequirements(years) {
    const assets = years ? [...new Set(years.map(year => solutionAssets.get(Math.floor(year / 10) * 10)))] : [...solutionAssets.values()];
    return assets.filter(src => src && !loadedAssets.has(src)).map(loadAsset);
  }
  root.AppAssets = { loadAsset, loadAssets, loadedAssets, assetGroups, missingTextbook, solutionRequirements };
})(window);
