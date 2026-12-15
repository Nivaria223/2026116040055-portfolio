/* =========================================================
   渲染逻辑：把 content.js 里的数据填进页面
   一般不需要改这个文件。要改文字请改 assets/data/content.js
   ========================================================= */

(function () {
  "use strict";

  var data = window.SITE_CONTENT;
  if (!data) return;

  var profile = data.profile || {};

  /* ---------- 小工具 ---------- */

  function el(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  function text(value) {
    return document.createTextNode(value == null ? "" : String(value));
  }

  /** 只允许 http(s) 和 mailto 链接，防止误填成 javascript: */
  function safeUrl(url) {
    if (!url) return "";
    var s = String(url).trim();
    if (/^(https?:\/\/|mailto:)/i.test(s)) return s;
    if (/^[\w.+-]+@[\w.-]+\.\w+$/.test(s)) return "mailto:" + s;
    return "";
  }

  function setText(name, value) {
    if (value == null || value === "") return;
    document.querySelectorAll('[data-bind="' + name + '"]').forEach(function (node) {
      node.textContent = value;
    });
  }

  function setHref(name, url) {
    var href = safeUrl(url);
    if (!href) return;
    document.querySelectorAll('[data-bind-href="' + name + '"]').forEach(function (node) {
      node.setAttribute("href", href);
    });
  }

  function appendAll(parent, children) {
    children.forEach(function (child) {
      if (child) parent.appendChild(child);
    });
  }

  /* ---------- 文字绑定 ---------- */

  setText("name", profile.name);
  setText("eyebrow", profile.eyebrow);
  setText("tagline", profile.tagline);
  setText("direction", profile.direction);
  setText("footerNote", profile.footerNote);
  setHref("email", profile.email);

  if (profile.name) {
    document.title = profile.name + (profile.direction ? " · " + profile.direction : "");
  }

  /* ---------- 首屏信息条 ---------- */

  var metaList = document.querySelector('[data-list="meta"]');
  if (metaList) {
    [
      ["学校", profile.school],
      ["专业", profile.major],
      ["年级", profile.grade]
    ].forEach(function (pair) {
      if (!pair[1]) return;
      var li = el("li");
      li.appendChild(text(pair[0] + " · "));
      var strong = el("strong");
      strong.appendChild(text(pair[1]));
      li.appendChild(strong);
      metaList.appendChild(li);
    });
  }

  /* ---------- 关于 ---------- */

  var aboutBox = document.querySelector('[data-list="about"]');
  if (aboutBox && Array.isArray(data.about)) {
    data.about.forEach(function (paragraph) {
      // 用 innerHTML 是为了支持 <strong> 之类的简单标签；
      // 内容是你自己写的，不存在外部输入。
      var p = el("p");
      p.innerHTML = paragraph;
      aboutBox.appendChild(p);
    });
  }

  /* ---------- 项目卡片 ---------- */

  var projectBox = document.querySelector('[data-list="projects"]');
  if (projectBox && Array.isArray(data.projects)) {
    data.projects.forEach(function (item) {
      var card = el("article", "card");

      var head = el("div", "card__head");
      var title = el("h3", "card__title");
      title.appendChild(text(item.name));
      head.appendChild(title);
      if (item.period) {
        var period = el("span", "card__period");
        period.appendChild(text(item.period));
        head.appendChild(period);
      }
      card.appendChild(head);

      if (item.role) {
        var role = el("p", "card__role");
        role.appendChild(text(item.role));
        card.appendChild(role);
      }

      var body = el("div", "card__body");
      if (item.background) {
        var p1 = el("p");
        p1.appendChild(text(item.background));
        body.appendChild(p1);
      }
      card.appendChild(body);

      if (item.difficulty) {
        var label = el("p", "card__label");
        label.appendChild(text("难点与解法"));
        card.appendChild(label);
        var diff = el("p", "card__difficulty");
        diff.appendChild(text(item.difficulty));
        card.appendChild(diff);
      }

      if (Array.isArray(item.tech) && item.tech.length) {
        var chips = el("ul", "chips");
        item.tech.forEach(function (t) {
          var chip = el("li", "chip");
          chip.appendChild(text(t));
          chips.appendChild(chip);
        });
        card.appendChild(chips);
      }

      if (item.result) {
        var result = el("p", "card__result");
        result.innerHTML = item.result;
        card.appendChild(result);
      }

      var links = (item.links || []).filter(function (l) {
        return l && l.label && safeUrl(l.href);
      });
      if (links.length) {
        var linkBox = el("div", "card__links");
        links.forEach(function (l) {
          var a = el("a");
          a.href = safeUrl(l.href);
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.appendChild(text(l.label + " ↗"));
          linkBox.appendChild(a);
        });
        card.appendChild(linkBox);
      }

      projectBox.appendChild(card);
    });
  }

  /* ---------- 课程 ---------- */

  var courseBox = document.querySelector('[data-list="courses"]');
  if (courseBox && Array.isArray(data.courses)) {
    data.courses.forEach(function (c) {
      var li = el("li");

      var term = el("span", "courses__term");
      term.appendChild(text(c.term || ""));
      li.appendChild(term);

      var name = el("span", "courses__name");
      name.appendChild(text(c.name || ""));
      li.appendChild(name);

      var learned = el("span", "courses__learned");
      learned.appendChild(text(c.learned || ""));
      li.appendChild(learned);

      courseBox.appendChild(li);
    });
  }

  /* ---------- 时间线 ---------- */

  var timelineBox = document.querySelector('[data-list="timeline"]');
  if (timelineBox && Array.isArray(data.timeline)) {
    data.timeline.forEach(function (item) {
      var li = el("li");

      var date = el("p", "timeline__date");
      date.appendChild(text(item.date || ""));
      li.appendChild(date);

      var title = el("p", "timeline__title");
      title.appendChild(text(item.title || ""));
      li.appendChild(title);

      if (item.desc) {
        var desc = el("p", "timeline__desc");
        desc.appendChild(text(item.desc));
        li.appendChild(desc);
      }

      timelineBox.appendChild(li);
    });
  }

  /* ---------- 学习记录 ---------- */

  var logBox = document.querySelector('[data-list="log"]');
  if (logBox && Array.isArray(data.log)) {
    data.log.forEach(function (item) {
      var li = el("li");

      var date = el("span", "log__date");
      date.appendChild(text(item.date || ""));
      li.appendChild(date);

      var body = el("span", "log__text");
      body.appendChild(text(item.text || ""));
      li.appendChild(body);

      logBox.appendChild(li);
    });
  }

  /* ---------- 页脚联系链接 ---------- */

  var contactBox = document.querySelector('[data-list="contacts"]');
  if (contactBox) {
    var contacts = [];
    if (safeUrl(profile.email)) contacts.push({ label: "邮箱", href: safeUrl(profile.email) });
    if (safeUrl(profile.github)) contacts.push({ label: "GitHub", href: safeUrl(profile.github) });

    contacts.forEach(function (c) {
      var li = el("li");
      var a = el("a");
      a.href = c.href;
      a.appendChild(text(c.label));
      if (/^https?:/i.test(c.href)) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      li.appendChild(a);
      contactBox.appendChild(li);
    });
  }

  /* ---------- 滚动进场动画 ---------- */

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion && "IntersectionObserver" in window) {
    var sections = document.querySelectorAll(".section");

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });

    sections.forEach(function (section) {
      section.classList.add("reveal");
      observer.observe(section);
    });
  }
})();
