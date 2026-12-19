/* =========================================================
   渲染逻辑：把 content.js 里的数据填进便当盒方块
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

  /* ---------- 文字绑定 ---------- */

  setText("name", profile.name);
  setText("eyebrow", profile.eyebrow);
  setText("tagline", profile.tagline);
  setText("direction", profile.direction);
  setText("welcome", profile.welcome);
  setText("footerNote", profile.footerNote);
  setHref("email", profile.email);

  if (profile.name) {
    var titleSuffix = document.body && document.body.getAttribute("data-title");
    if (titleSuffix) {
      document.title = profile.name + " · " + titleSuffix;
    } else if (profile.direction) {
      document.title = profile.name + " · " + profile.direction;
    } else {
      document.title = profile.name;
    }
  }

  /* ---------- 基本信息 ---------- */

  var metaList = document.querySelector('[data-list="meta"]');
  if (metaList) {
    [
      ["学校", profile.school],
      ["专业", profile.major],
      ["年级", profile.grade]
    ].forEach(function (pair) {
      if (!pair[1]) return;
      var li = el("li");
      var label = el("span", "facts__label");
      label.appendChild(text(pair[0]));
      var value = el("strong", "facts__value");
      value.appendChild(text(pair[1]));
      li.appendChild(label);
      li.appendChild(value);
      metaList.appendChild(li);
    });
  }

  /* ---------- 正在学（取最新一条学习记录） ---------- */

  if (Array.isArray(data.log) && data.log.length) {
    setText("statusText", data.log[0].text);
    if (data.log[0].date) setText("statusDate", "记录于 " + data.log[0].date);
  } else {
    setText("statusText", profile.direction || "还在探索中。");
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

  /* ---------- 项目方块 ---------- */

  var projectBox = document.querySelector('[data-list="projects"]');
  var coursesTile = document.querySelector(".tile--courses");

  function buildProjectTile(item) {
    var tile = el("article", "tile tile--project");

    var head = el("div", "proj__head");
    var title = el("h3", "proj__title");
    title.appendChild(text(item.name));
    head.appendChild(title);
    if (item.period) {
      var period = el("span", "proj__period");
      period.appendChild(text(item.period));
      head.appendChild(period);
    }
    tile.appendChild(head);

    if (item.role) {
      var role = el("p", "proj__role");
      role.appendChild(text(item.role));
      tile.appendChild(role);
    }

    if (item.background) {
      var body = el("p", "proj__body");
      body.appendChild(text(item.background));
      tile.appendChild(body);
    }

    if (item.difficulty) {
      var label = el("p", "proj__label");
      label.appendChild(text("难点与解法"));
      tile.appendChild(label);
      var diff = el("p", "proj__difficulty");
      diff.appendChild(text(item.difficulty));
      tile.appendChild(diff);
    }

    if (Array.isArray(item.tech) && item.tech.length) {
      var chips = el("ul", "chips");
      item.tech.forEach(function (t) {
        var chip = el("li", "chip");
        chip.appendChild(text(t));
        chips.appendChild(chip);
      });
      tile.appendChild(chips);
    }

    if (item.result) {
      var result = el("p", "proj__result");
      result.innerHTML = item.result;
      tile.appendChild(result);
    }

    var links = (item.links || []).filter(function (l) {
      return l && l.label && safeUrl(l.href);
    });
    if (links.length) {
      var linkBox = el("div", "proj__links");
      links.forEach(function (l) {
        var a = el("a");
        a.href = safeUrl(l.href);
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.appendChild(text(l.label + " ↗"));
        linkBox.appendChild(a);
      });
      tile.appendChild(linkBox);
    }

    return tile;
  }

  if (Array.isArray(data.projects)) {
    if (projectBox) {
      data.projects.forEach(function (item) {
        projectBox.appendChild(buildProjectTile(item));
      });
    } else if (coursesTile && coursesTile.parentNode) {
      // 兼容旧版 about.html 的写法
      data.projects.forEach(function (item, index) {
        var tile = buildProjectTile(item);
        if (index === 0) tile.id = "projects";
        coursesTile.parentNode.insertBefore(tile, coursesTile);
      });
    }
  }

  /* ---------- 课程 ---------- */

  var courseBox = document.querySelector('[data-list="courses"]');
  if (courseBox && Array.isArray(data.courses)) {
    data.courses.forEach(function (c) {
      var li = el("li");

      var top = el("div", "courses__top");
      var name = el("span", "courses__name");
      name.appendChild(text(c.name || ""));
      top.appendChild(name);
      if (c.term) {
        var term = el("span", "courses__term");
        term.appendChild(text(c.term));
        top.appendChild(term);
      }
      li.appendChild(top);

      if (c.learned) {
        var learned = el("p", "courses__learned");
        learned.appendChild(text(c.learned));
        li.appendChild(learned);
      }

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

  /* ---------- 联系方式 ---------- */

  var contactBox = document.querySelector('[data-list="contacts"]');
  if (contactBox) {
    var contacts = [];
    if (safeUrl(profile.email)) contacts.push({ label: "发送邮件", href: safeUrl(profile.email), primary: true });
    if (safeUrl(profile.github)) contacts.push({ label: "GitHub", href: safeUrl(profile.github), primary: false });

    contacts.forEach(function (c) {
      var li = el("li");
      var a = el("a", c.primary ? "btn btn--primary" : "btn");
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
    var tiles = document.querySelectorAll(".tile");

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.04 });

    tiles.forEach(function (tile, index) {
      tile.classList.add("reveal");
      if (index < 8) tile.style.transitionDelay = (index * 40) + "ms";
      observer.observe(tile);
    });
  }
})();
