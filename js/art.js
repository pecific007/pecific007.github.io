export function init() {
  (async() => await loadImages())();
  handleScrolling();
}

function showImageViewer() {
  const imgv = document.getElementById("imgViewer");
  document.querySelectorAll(".image").forEach(img => {
    img.onclick = () => {
      const imgNew = document.createElement("img");
      imgv.style.display = "flex";
      imgNew.src = img.src;
      imgv.lastChild.remove();
      imgv.append(imgNew);
    }
  });
  document.getElementById("closeButton").onclick = () => { imgv.style.display = "none" };
}

function handleScrolling() {
  const container = document.querySelector(".content");
  document.getElementById("up").addEventListener("click", () => {
    container.scrollBy({
      top: -container.clientHeight,
      behavior: "smooth"
    });
  });

  document.getElementById("down").addEventListener("click", () => {
    container.scrollBy({
      top: container.clientHeight,
      behavior: "smooth"
    })
  })
}

async function loadImages() {
  const list_all = await fetch("/data/art.json").then(r => r.json());

  const template = document.querySelector("#card_template");
  const content = document.querySelector(".content");

  for (let path in list_all) {
    let el = document.createElement("div");
    el.classList.add("card_all");
    el.innerHTML = template.innerHTML;
    content.appendChild(el);
    let img = el.querySelector("img");
    img.src = `/media/art/${path}.webp`;
    img.alt = list_all[path];
    img.loading = "lazy";
    el.querySelector(".title").textContent = path.replaceAll("_", " ");
  }
  showImageViewer();
}
