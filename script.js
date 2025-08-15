let links = JSON.parse(localStorage.getItem("links")) || [];
let currentIndex = 0;

const linkInput = document.getElementById("linkInput");
const saveLinksBtn = document.getElementById("saveLinks");
const linksUl = document.getElementById("linksUl");
const viewer = document.getElementById("viewer");
const iframeDisplay = document.getElementById("iframeDisplay");
const nextLinkBtn = document.getElementById("nextLink");
const closeViewerBtn = document.getElementById("closeViewer");

function renderLinks() {
  linksUl.innerHTML = "";
  links.forEach((link, index) => {
    let li = document.createElement("li");
    li.className = link.done ? "done" : "";
    li.innerHTML = `
      <span>${link.url}</span>
      <button onclick="openLink(${index})">Open</button>
    `;
    linksUl.appendChild(li);
  });
  
  // Apply mobile/desktop styles
  applyDeviceStyles();
}

function saveLinks() {
  let newLinks = linkInput.value.split("\n").map(l => l.trim()).filter(l => l);
  newLinks.forEach(l => links.push({ url: l, done: false }));
  localStorage.setItem("links", JSON.stringify(links));
  linkInput.value = "";
  renderLinks();
}

function openLink(index) {
  currentIndex = index;
  iframeDisplay.src = links[index].url;
  viewer.classList.remove("hidden");
}

function nextLink() {
  links[currentIndex].done = true;
  currentIndex++;
  if (currentIndex < links.length) {
    iframeDisplay.src = links[currentIndex].url;
  } else {
    alert("All links completed!");
    viewer.classList.add("hidden");
  }
  localStorage.setItem("links", JSON.stringify(links));
  renderLinks();
}

let forceDesktop = false; // set true to test desktop UI on mobile

function applyDeviceStyles() {
  const isMobile = !forceDesktop && window.innerWidth <= 768;
  const linkItems = document.querySelectorAll("#linksUl li span");

  linkItems.forEach(link => {
    if (isMobile) {
      // Mobile style
      link.style.fontSize = "14px";
      link.style.color = "#007BFF";
      link.style.wordBreak = "break-word";
      link.style.display = "block";
    } else {
      // Desktop style
      link.style.fontSize = "16px";
      link.style.color = "#333";
      link.style.whiteSpace = "nowrap";
      link.style.overflow = "hidden";
      link.style.textOverflow = "ellipsis";
      link.style.display = "inline-block";
      link.style.maxWidth = "80%";
    }
  });
}

saveLinksBtn.addEventListener("click", saveLinks);
nextLinkBtn.addEventListener("click", nextLink);
closeViewerBtn.addEventListener("click", () => viewer.classList.add("hidden"));

window.addEventListener("resize", applyDeviceStyles);

renderLinks();