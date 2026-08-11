(function () {
  const nav = document.getElementById("weekNav");
  const introNavBtn = document.getElementById("introNavBtn");
  const panel = document.getElementById("weekPanel");
  const pageTitle = document.getElementById("pageTitle");
  const pageEyebrow = document.getElementById("pageEyebrow");
  const overlay = document.getElementById("viewerOverlay");
  const frame = document.getElementById("viewerFrame");
  const viewerTitle = document.getElementById("viewerTitle");
  const closeViewer = document.getElementById("closeViewer");

  if (!Array.isArray(LAB_RECORDS)) {
    panel.innerHTML =
      "<p class='no-docs'>Record config missing. Check <code>js/records.js</code>.</p>";
    return;
  }

  let activeTopicId = ADV_JAVA_NOTES?.topics?.[0]?.id || null;
  let activeSubsectionId = null;

  function fileName(path) {
    return path.split("/").pop() || path;
  }

  function setIntroActive(isActive) {
    introNavBtn.classList.toggle("active", isActive);
    introNavBtn.setAttribute("aria-current", isActive ? "page" : "false");
  }

  function renderNav(activeId) {
    setIntroActive(activeId === "introduction");
    nav.innerHTML = LAB_RECORDS.map((week) => {
      const count = week.documents?.length || 0;
      const active = week.id === activeId ? "active" : "";
      let meta = "empty";
      if (count) meta = count + " file" + (count > 1 ? "s" : "");
      else if (week.subsections?.length) meta = week.subsections.length + " topics";
      else if (week.lab) meta = "lab";
      return `
        <button
          type="button"
          class="week-btn ${active}"
          data-week="${week.id}"
          aria-current="${week.id === activeId ? "page" : "false"}"
        >
          <span class="label">${week.label}</span>
          <span class="meta">${meta}</span>
        </button>
      `;
    }).join("");
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderScreenshots(outputs, folderHint) {
    return (outputs || [])
      .map((shot) => {
        const folder = folderHint || shot.file.split("/").slice(0, -1).join("/") + "/";
        return `
        <figure class="lab-shot">
          <div class="lab-shot-frame">
            <img
              src="${escapeHtml(shot.file)}"
              alt="${escapeHtml(shot.caption || shot.name)}"
              loading="lazy"
              onerror="this.classList.add('is-missing'); this.alt='Screenshot pending: ${escapeHtml(shot.name)}';"
            />
            <p class="lab-shot-fallback">Place <code>${escapeHtml(shot.name)}.png</code> in <code>${escapeHtml(folder)}</code></p>
          </div>
          <figcaption>
            <strong>${escapeHtml(shot.name)}</strong>
            <span>${escapeHtml(shot.caption || "")}</span>
          </figcaption>
        </figure>
      `;
      })
      .join("");
  }

  function renderLabRecord(lab) {
    const requirements = (lab.requirements || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    const procedure = (lab.procedure || [])
      .map((section) => {
        const steps = (section.steps || [])
          .map((step) => {
            const code = step.code
              ? `<pre class="lab-code"><code>${escapeHtml(step.code)}</code></pre>`
              : "";
            return `
              <li class="lab-step">
                <p>${escapeHtml(step.text)}</p>
                ${code}
              </li>
            `;
          })
          .join("");
        return `
          <div class="lab-part">
            <h4>${escapeHtml(section.part)}</h4>
            <ol class="lab-steps">
              ${steps}
            </ol>
          </div>
        `;
      })
      .join("");

    const requirementsBlock = lab.requirements?.length
      ? `
        <section class="lab-section">
          <h3>Requirements</h3>
          <ul class="lab-list">${requirements}</ul>
        </section>
      `
      : "";

    return `
      <div class="lab-record">
        <section class="lab-section">
          <h3>Aim</h3>
          <p>${escapeHtml(lab.aim)}</p>
        </section>
        ${requirementsBlock}
        <section class="lab-section">
          <h3>Theory</h3>
          <p>${escapeHtml(lab.theory)}</p>
        </section>
        <section class="lab-section">
          <h3>Procedure</h3>
          ${procedure}
        </section>
        <section class="lab-section">
          <h3>Output Screenshots</h3>
          <div class="lab-shots">${renderScreenshots(lab.outputs, "documents/week-2/")}</div>
        </section>
      </div>
    `;
  }

  function renderSubsectionContent(section) {
    if (section.pending) {
      return `
        <div class="no-docs">
          <strong>${escapeHtml(section.title)} — coming next</strong>
          This subsection is listed under Unit 1. Content will appear here when added.
        </div>
      `;
    }

    const programBlock = section.program
      ? `
        <section class="lab-section">
          <h3>Program</h3>
          <pre class="lab-code"><code>${escapeHtml(section.program)}</code></pre>
        </section>
      `
      : "";

    const outputTextBlock = section.outputText
      ? `
        <section class="lab-section">
          <h3>Output</h3>
          <pre class="lab-code lab-code-light"><code>${escapeHtml(section.outputText)}</code></pre>
          ${
            section.outputs?.length
              ? `<div class="lab-shots" style="margin-top:1rem">${renderScreenshots(
                  section.outputs,
                  "documents/unit-1/"
                )}</div>`
              : ""
          }
        </section>
      `
      : section.outputs?.length
        ? `
        <section class="lab-section">
          <h3>Output Screenshots</h3>
          <div class="lab-shots">${renderScreenshots(section.outputs, "documents/unit-1/")}</div>
        </section>
      `
        : "";

    const resultBlock = section.result
      ? `
        <section class="lab-section">
          <h3>Result</h3>
          <p>${escapeHtml(section.result)}</p>
        </section>
      `
      : "";

    return `
      <div class="lab-record">
        <section class="lab-section">
          <h3>Aim</h3>
          <p>${escapeHtml(section.aim)}</p>
        </section>
        <section class="lab-section">
          <h3>Theory</h3>
          <p>${escapeHtml(section.theory)}</p>
        </section>
        ${programBlock}
        ${outputTextBlock}
        ${resultBlock}
      </div>
    `;
  }

  function renderUnit(week, subsectionId) {
    const sections = week.subsections || [];
    const selected =
      sections.find((s) => s.id === subsectionId) ||
      sections.find((s) => !s.pending) ||
      sections[0];

    if (!selected) {
      panel.innerHTML = "<p class='no-docs'>No subsections configured.</p>";
      return;
    }

    activeSubsectionId = selected.id;
    pageEyebrow.textContent = week.label;
    pageTitle.textContent = week.title;

    const tabs = sections
      .map(
        (s) => `
      <button
        type="button"
        class="topic-tab ${s.id === selected.id ? "active" : ""}"
        data-subsection="${s.id}"
        data-unit="${week.id}"
      >
        ${escapeHtml(s.label)}
      </button>`
      )
      .join("");

    panel.innerHTML = `
      <div class="notes-layout">
        <section class="notes-hero">
          <p class="notes-kicker">${escapeHtml(week.label)}</p>
          <h3>${escapeHtml(selected.title)}</h3>
          <p class="notes-lead">JDBC laboratory subsections for database connectivity and operations.</p>
        </section>
        <div class="topic-tabs" role="tablist" aria-label="${escapeHtml(week.label)} topics">
          ${tabs}
        </div>
        <div class="unit-body">
          ${renderSubsectionContent(selected)}
        </div>
      </div>
    `;
  }

  function renderWeek(week, subsectionId) {
    if (week.subsections?.length) {
      renderUnit(week, subsectionId || activeSubsectionId);
      return;
    }

    pageEyebrow.textContent = "Course Archive";
    pageTitle.textContent = week.title;

    if (week.lab) {
      panel.innerHTML = `<div class="intro-block">${renderLabRecord(week.lab)}</div>`;
      return;
    }

    const docs = week.documents || [];

    const docsHtml =
      docs.length === 0
        ? `
          <div class="no-docs">
            <strong>No document in this folder yet</strong>
            Place your file in <code>${week.folder || "documents/"}</code> and add it to
            <code>js/records.js</code> to enable View &amp; Download.
          </div>
        `
        : `
          <div class="doc-list">
            ${docs
              .map(
                (doc, index) => `
              <article class="doc-card">
                <div class="doc-info">
                  <div class="doc-icon">${(doc.type || "FILE").toUpperCase()}</div>
                  <div>
                    <h4>${doc.name || fileName(doc.file)}</h4>
                    <span>${fileName(doc.file)}${doc.size ? " · " + doc.size : ""}</span>
                  </div>
                </div>
                <div class="doc-actions">
                  <button
                    type="button"
                    class="btn btn-view"
                    data-view="${week.id}:${index}"
                  >
                    View Document
                  </button>
                  <a
                    class="btn btn-download"
                    href="${doc.file}"
                    download="${fileName(doc.file)}"
                  >
                    Download
                  </a>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        `;

    const highlights = week.highlights || [];
    const highlightsHtml =
      highlights.length === 0
        ? ""
        : `
          <div class="week-highlights">
            <p class="docs-heading">Topics in this record</p>
            <ul class="highlight-list">
              ${highlights.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
        `;

    const introHtml = week.intro
      ? `
        <div class="intro-card">
          <div class="intro-main">
            <h3>Introduction</h3>
            <p>${week.intro}</p>
          </div>
        </div>
      `
      : "";

    panel.innerHTML = `
      <div class="intro-block">
        ${introHtml}
        ${highlightsHtml}
        <div class="docs-section">
          <p class="docs-heading">Documents</p>
          ${docsHtml}
        </div>
      </div>
    `;
  }

  function getTopic(topicId) {
    return (
      ADV_JAVA_NOTES.topics.find((t) => t.id === topicId) ||
      ADV_JAVA_NOTES.topics[0]
    );
  }

  function renderIntroduction(topicId) {
    if (!ADV_JAVA_NOTES?.topics?.length) {
      panel.innerHTML =
        "<p class='no-docs'>Notes missing. Check <code>js/notes.js</code>.</p>";
      return;
    }

    activeTopicId = topicId || activeTopicId || ADV_JAVA_NOTES.topics[0].id;
    const topic = getTopic(activeTopicId);

    pageEyebrow.textContent = "Textbook Notes";
    pageTitle.textContent = ADV_JAVA_NOTES.title;

    const topicTabs = ADV_JAVA_NOTES.topics
      .map(
        (t) => `
      <button
        type="button"
        class="topic-tab ${t.id === topic.id ? "active" : ""}"
        data-topic="${t.id}"
      >
        ${t.title}
      </button>`
      )
      .join("");

    panel.innerHTML = `
      <div class="notes-layout">
        <section class="notes-hero">
          <p class="notes-kicker">Textbook Notes</p>
          <h3>${ADV_JAVA_NOTES.title}</h3>
          <p class="notes-lead">${ADV_JAVA_NOTES.subtitle}</p>
          <p class="notes-overview">${ADV_JAVA_NOTES.overview}</p>
        </section>

        <div class="topic-tabs" role="tablist" aria-label="Advanced Java topics">
          ${topicTabs}
        </div>

        <div class="notes-body" role="tabpanel">
          ${topic.html}
        </div>
      </div>
    `;
  }

  function selectWeek(id, subsectionId) {
    const week = LAB_RECORDS.find((w) => w.id === id);
    if (!week) return;
    renderNav(id);
    renderWeek(week, subsectionId);
    if (week.subsections?.length) {
      const sub = subsectionId || activeSubsectionId || week.subsections[0].id;
      history.replaceState(null, "", `#${id}/${sub}`);
    } else {
      history.replaceState(null, "", `#${id}`);
    }
  }

  function selectIntroduction(topicId) {
    renderNav("introduction");
    renderIntroduction(topicId);
    const hash = topicId ? `introduction/${topicId}` : "introduction";
    history.replaceState(null, "", `#${hash}`);
  }

  function openViewer(doc) {
    viewerTitle.textContent = doc.name || fileName(doc.file);
    frame.src = doc.file;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function hideViewer() {
    overlay.hidden = true;
    frame.src = "";
    document.body.style.overflow = "";
  }

  introNavBtn.addEventListener("click", () => {
    selectIntroduction(activeTopicId);
  });

  nav.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-week]");
    if (!btn) return;
    activeSubsectionId = null;
    selectWeek(btn.dataset.week);
  });

  panel.addEventListener("click", (e) => {
    const subBtn = e.target.closest("[data-subsection]");
    if (subBtn) {
      selectWeek(subBtn.dataset.unit, subBtn.dataset.subsection);
      return;
    }

    const topicBtn = e.target.closest("[data-topic]");
    if (topicBtn) {
      selectIntroduction(topicBtn.dataset.topic);
      panel.querySelector(".notes-body")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const btn = e.target.closest("[data-view]");
    if (!btn) return;
    const [weekId, indexStr] = btn.dataset.view.split(":");
    const week = LAB_RECORDS.find((w) => w.id === weekId);
    const doc = week?.documents?.[Number(indexStr)];
    if (doc) openViewer(doc);
  });

  closeViewer.addEventListener("click", hideViewer);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) hideViewer();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) hideViewer();
  });

  const rawHash = location.hash.replace(/^#/, "");
  if (rawHash === "introduction" || rawHash.startsWith("introduction/")) {
    const topicFromHash = rawHash.split("/")[1] || null;
    selectIntroduction(topicFromHash);
  } else if (rawHash) {
    const [recordId, subId] = rawHash.split("/");
    const weekMatch = LAB_RECORDS.find((w) => w.id === recordId);
    if (weekMatch) {
      selectWeek(weekMatch.id, subId || null);
    } else {
      selectIntroduction(ADV_JAVA_NOTES.topics[0].id);
    }
  } else {
    selectIntroduction(ADV_JAVA_NOTES.topics[0].id);
  }
})();
