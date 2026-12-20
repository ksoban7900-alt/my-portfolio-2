/* Builds the page from content.js. You normally don't need to edit this file. */
(function () {
  var P = window.PORTFOLIO;
  if (!P) return;

  function $(id) { return document.getElementById(id); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function list(items) {
    var ul = el("ul");
    (items || []).forEach(function (t) { ul.appendChild(el("li", "", t)); });
    return ul;
  }

  function link(text, href, className, external) {
    var a = el("a", className, text);
    a.href = href;
    if (external) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  document.title = P.name + " | Portfolio";
  $("brand").textContent = P.name;
  $("hero-role").textContent = P.role;
  $("hero-name").textContent = P.name;
  $("hero-intro").textContent = P.intro;

  (P.about || []).forEach(function (t) { $("about-text").appendChild(el("p", "", t)); });

  (P.skills || []).forEach(function (g) {
    var card = el("div", "card");
    card.appendChild(el("h3", "", g.group));
    var chips = el("div", "chips");
    (g.items || []).forEach(function (s) { chips.appendChild(el("span", "chip", s)); });
    card.appendChild(chips);
    $("skills-grid").appendChild(card);
  });

  (P.projects || []).forEach(function (p) {
    var card = el("article", "card project");
    if (p.image) {
      var img = el("img", "cover");
      img.src = p.image;
      img.alt = p.title;
      img.loading = "lazy";
      card.appendChild(img);
    } else {
      card.appendChild(el("div", "cover placeholder", p.type || "Project"));
    }
    var body = el("div", "body");
    body.appendChild(el("p", "meta", [p.type, p.place].filter(Boolean).join(" | ")));
    body.appendChild(el("h3", "", p.title));
    body.appendChild(el("p", "", p.summary));
    body.appendChild(list(p.points));
    var chips = el("div", "chips");
    (p.tags || []).forEach(function (t) { chips.appendChild(el("span", "chip", t)); });
    body.appendChild(chips);
    if (p.link) body.appendChild(link("View project", p.link, "textlink", true));
    card.appendChild(body);
    $("projects-grid").appendChild(card);
  });

  (P.experience || []).forEach(function (e) {
    var item = el("div", "tl-item");
    item.appendChild(el("h3", "", e.role));
    item.appendChild(el("p", "meta", [e.company, e.period].filter(Boolean).join(" | ")));
    item.appendChild(list(e.points));
    $("experience-list").appendChild(item);
  });

  (P.education || []).forEach(function (e) {
    var card = el("div", "card");
    card.appendChild(el("h3", "", e.title));
    var meta = [e.place, e.period].filter(Boolean).join(" | ");
    if (meta) card.appendChild(el("p", "meta", meta));
    $("education-list").appendChild(card);
  });

  var contact = $("contact-links");
  if (P.email) contact.appendChild(link(P.email, "mailto:" + P.email, "btn"));
  if (P.phone) contact.appendChild(link(P.phone, "tel:" + P.phone, "btn ghost"));
  if (P.github) contact.appendChild(link("GitHub", P.github, "btn ghost", true));
  if (P.linkedin) contact.appendChild(link("LinkedIn", P.linkedin, "btn ghost", true));
  if (P.resumeFile) contact.appendChild(link("Download resume", P.resumeFile, "btn ghost", true));

  $("footer-text").textContent =
    "\u00a9 " + new Date().getFullYear() + " " + P.name + (P.location ? " | " + P.location : "");
})();
