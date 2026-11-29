export function showNavbar(route, validRoutes) {
  if (!document.querySelector(".top-navbar"))
    topNavbar(route, validRoutes);
  if (!document.querySelector(".bottom-navbar"))
    bottomNavbar(route, validRoutes);
}

/*
<nav class="top-navbar">
    <a href="/" class="branding">Pecific</a>
    <ul class="ul"art type="none">
      <a href="/#/home">
          <li class="li">home</li>
      </a>
      <a href="/#/art">
          <li class="li">art</li>
      </a>
      <a href="/#/portfolio">
          <li class="li">portfolio</li>
      </a>
      <a href="/#/socials">
          <li class="li">socials</li>
      </a>
    </ul>
</nav>
*/
function topNavbar(route, validRoutes) {
  const head = document.querySelector("header");
  const nav = document.createElement("nav");
  nav.classList.add("top-navbar");
  const brand = document.createElement("a");
  brand.href = "/"; brand.classList.add("branding");
  brand.textContent = "Pecific007";
  nav.append(brand);
  const ul = document.createElement("ul");
  ul.classList.add("ul"); ul.setAttribute("type", "none");
  for (let r of validRoutes) {
    const a = document.createElement("a");
    a.href = `/#/${r.id}`;
    const li = document.createElement("li");
    li.classList.add("li");
    li.textContent = r.id;
    if (r.id == route) li.classList.add("highlight-li");
    a.append(li);
    ul.append(a);
  }
  nav.append(ul);
  head.append(nav);
}

/*
<nav class="bottom-navbar">
    <a href="/#/home">
        <span class="li">
            <img class="bottom-navbar-img" src="/media/icons/programming-svgrepo-com.svg" alt="Programming" />
        </span>
    </a>
    <a href="/#/art">
        <span class="li">
            <img class="bottom-navbar-img" src="/media/icons/art-palette-svgrepo-com.svg" alt="Art" />
        </span>
    </a>
    <a href="/#/portfolio">
        <span class="li bottom-navbar-riseup">
            <img class="bottom-navbar-img" src="/media/icons/portfolio-svgrepo-com.svg" alt="Portfolio" />
        </span>
    </a>
    <a href="/#/socials">
        <span class="li">
            <img class="bottom-navbar-img" src="/media/icons/social-youtube-svgrepo-com.svg" alt="Socials" />
        </span>
    </a>
</nav>
*/
function bottomNavbar(route, validRoutes) {
    const nav = document.createElement("nav");
    nav.classList.add("bottom-navbar");
    for (let r of validRoutes) {
      const a = document.createElement("a");
      a.href = `/#/${r.id}`;
      const span = document.createElement("span");
      span.classList.add("li");
      const img = document.createElement("img");
      img.classList.add("bottom-navbar-img");
      img.src = r.icon;
      img.alt = r.id;
      if (r.id == route) {
        span.classList.add("highlight-li");
        span.classList.add("bottom-navbar-li-riseup");
      }
      span.append(img);
      a.append(span);
      nav.append(a);
    }
    document.body.append(nav);
}
