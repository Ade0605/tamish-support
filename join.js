// The invite sits after "#", which the browser never sends to any server. This page only hands it to the app.
"use strict";
var id = "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}";
var pattern = new RegExp(
  "^v1\\." + id + "\\.[0-9a-f]{32}\\.[A-Za-z0-9_-]{43}(\\.[a-zA-Z,]{1,200})?(\\.~" + id + ")?$"
);
var token = window.location.hash.slice(1);
if (pattern.test(token)) {
  document.getElementById("open").href = "tamish://join#" + token;
  document.getElementById("ready").hidden = false;
  document.getElementById("broken").hidden = true;
}
