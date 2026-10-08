let colors = ["grey", "blue", "red", "yellow", "green", "orange", "pink", "purple", "cyan"];

let dragged = false;

chrome.tabs.onMoved.addListener(() => {
  dragged = true;
})

const Timer = setInterval(() => {
  chrome.tabGroups.query({}, (groups) => {
    groups.forEach((group) => {
      if (!dragged) {
        let randColor = colors[Math.floor(Math.random() * colors.length)];
        chrome.tabGroups.update(group.id, {color: randColor});
      }
      dragged = false;
    });
  });
}, 1000);