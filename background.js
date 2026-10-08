const colors = ["grey","blue","red","yellow","green","orange","pink","purple","cyan"];

let timer = null;
let dragged = false;

chrome.tabs.onMoved.addListener(() => { dragged = true; });

function tick() {
  if (dragged) { dragged = false; return; }

  chrome.tabGroups.query({}, (groups) => {
    if (chrome.runtime.lastError) return;

    for (const group of groups) {
      const randColor = colors[Math.floor(Math.random() * colors.length)];
      chrome.tabGroups.update(group.id, { color: randColor }, () => {
        void chrome.runtime.lastError;
      });
    }
  });
}

function colorChange() {
  if (timer) return;
  timer = setInterval(tick, 1000);
}

function stopColorChange() {
  if (!timer) return;
  clearInterval(timer);
  timer = null;
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "start")  colorChange();
  if (message.action === "stop")   stopColorChange();
  // не реагируем на всё остальное — не сваливаемся в else
  sendResponse({ ok: true });
});