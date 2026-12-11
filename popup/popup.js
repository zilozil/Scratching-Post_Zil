"use strict";

const STATE_KEY = "enabled";
const toggle = document.getElementById("toggle");

browser.storage.local.get(STATE_KEY).then((result) => {
  toggle.checked = result[STATE_KEY] !== false;
}).catch(() => {
  toggle.checked = true;
});

toggle.addEventListener("change", () => {
  browser.storage.local.set({ [STATE_KEY]: toggle.checked }).then(() => {
    browser.browserAction.setBadgeText({ text: toggle.checked ? "ON" : "OFF" });
    browser.browserAction.setBadgeBackgroundColor({ color: toggle.checked ? "#1d9b46" : "#444444" });
  });
});
