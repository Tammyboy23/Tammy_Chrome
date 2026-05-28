function getPageFiles() {
  const images = [...document.querySelectorAll("img")]
    .map(img => img.src)
    .filter(Boolean);

  const links = [...document.querySelectorAll("a[href]")]
    .map(a => a.href)
    .filter(href => href.startsWith("http"));

  const videos = [...document.querySelectorAll("video source")]
    .map(v => v.src)
    .filter(Boolean);

    
  return {
    images,
    links,
    videos
  };
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "GET_FILES") {
    sendResponse(getPageFiles());
  }
});