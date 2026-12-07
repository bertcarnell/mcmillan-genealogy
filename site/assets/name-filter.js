// Live filter for the Name Index pages. Without JavaScript the full index
// still shows; the search box only appears when this script runs.
(function () {
  var box = document.querySelector(".name-filter");
  var input = document.getElementById("name-filter");
  var count = document.querySelector(".name-filter-count");
  if (!box || !input) return;
  box.hidden = false;

  var sections = Array.prototype.map.call(document.querySelectorAll(".paf-names .surname"), function (section) {
    var surname = (section.querySelector("h3") || {}).textContent || "";
    return {
      el: section,
      items: Array.prototype.map.call(section.querySelectorAll(".names li"), function (li) {
        return { el: li, text: (li.textContent + " " + surname).toLowerCase() };
      }),
    };
  });
  var total = sections.reduce(function (n, s) { return n + s.items.length; }, 0);

  function apply() {
    var words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    sections.forEach(function (s) {
      var any = false;
      s.items.forEach(function (item) {
        var match = words.every(function (w) { return item.text.indexOf(w) !== -1; });
        item.el.hidden = !match;
        if (match) { any = true; shown++; }
      });
      s.el.hidden = !any;
    });
    count.textContent = words.length ? shown + " of " + total + " people" : "";
  }

  input.addEventListener("input", apply);
  if (input.value) apply();
})();
