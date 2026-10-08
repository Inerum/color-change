const colors = ["grey","blue","red","yellow","green","orange","pink","purple","cyan"];

let dragged = false;
chrome.tabs.onMoved.addListener(() => { dragged = true; });

setInterval(() => {
  if (dragged) { dragged = false; return; }

  chrome.tabGroups.query({}, (groups) => {
    if (chrome.runtime.lastError) return;

    for (const group of groups) {
      const randColor = colors[Math.floor(Math.random() * colors.length)];

      chrome.tabGroups.update(group.id, { color: randColor }, () => {
        if (chrome.runtime.lastError) {
        }
      });
    }
  });
}, 1000);