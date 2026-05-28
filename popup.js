const scanBtn = document.getElementById("scan");
const list = document.getElementById("list");

scanBtn.addEventListener("click", async () => {

  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  chrome.tabs.sendMessage(tab.id, { action: "GET_FILES" }, (response) => {
    list.innerHTML = "";

    const allFiles = [
      ...response.images,
      ...response.links,
      ...response.videos
    ];

    allFiles.forEach(file => {
      const div = document.createElement("div");

      div.innerHTML = `
        <p>${file}</p>
        <button>Download</button>
      `;

      div.querySelector("button").addEventListener("click", () => {
        chrome.downloads.download({
          url: file
        });
      });

      list.appendChild(div);
    });
  });

});