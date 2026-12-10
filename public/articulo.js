(function () {
  "use strict";
  var m = document.querySelector(".ar-mtoc");
  if (m) m.addEventListener("click", function (e) { if (e.target.closest("a")) m.open = false; });
})();
