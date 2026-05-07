const root = document.createElement("div");
root.id = "aadi-react-root";

document.body.appendChild(root);

import(chrome.runtime.getURL("assets/contentApp.js"));