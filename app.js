const app = document.getElementById("app");
const navigation = document.getElementById("navigation");
const menuToggle = document.getElementById("menuToggle");

const pages = {
  "/": () => `
    <section class="page">
      <span class="eyebrow">A smoother digital experience</span>
      <h1>One space.<br><span class="highlight">Many possibilities.</span></h1>
      <p class="lead">FlowSpace is a small single-page application demonstration. Explore its sections instantly, without reloading the browser page.</p>
      <div class="hero-actions">
        <a class="button" href="/features" data-link>Explore features <span>→</span></a>
        <a class="button secondary" href="/about" data-link>Learn about us</a>
      </div>
      <div class="hero-panel">
        <div><span class="eyebrow">Built for simple navigation</span><h2>Everything changes.<br>Your page stays.</h2><p>Client-side routing updates the visible content and browser URL while keeping the application shell in place.</p>
          <div class="stat-row"><div class="stat"><strong>0</strong><span>Full page reloads</span></div><div class="stat"><strong>4</strong><span>Interactive routes</span></div><div class="stat"><strong>100%</strong><span>Vanilla web tech</span></div></div>
        </div><div class="orbit"><span>✦</span></div>
      </div>
      <div class="section-heading"><span class="eyebrow">What you can do</span><h2>A focused experience</h2><p class="lead">Use the navigation to switch between pages and test browser back and forward controls.</p></div>
      <div class="grid">
        <article class="card"><div class="card-icon">↗</div><h3>Navigate freely</h3><p>Move between routes without requesting a new HTML document.</p></article>
        <article class="card"><div class="card-icon">⌘</div><h3>Stay in context</h3><p>The shared header and footer remain visible as the main content changes.</p></article>
        <article class="card"><div class="card-icon">◈</div><h3>Responsive by design</h3><p>The layout adapts to desktop, tablet and mobile screen sizes.</p></article>
      </div>
    </section>`,
  "/features": () => `
    <section class="page">
      <span class="eyebrow">Application capabilities</span><h1>Features that keep things <span class="highlight">flowing.</span></h1>
      <p class="lead">The simulation combines routing, history management, reusable layout elements and accessible interaction patterns.</p>
      <div class="grid">
        <article class="card"><div class="card-icon">⚡</div><h3>Dynamic rendering</h3><p>JavaScript selects a page template and updates only the main content container.</p></article>
        <article class="card"><div class="card-icon">↔</div><h3>History API</h3><p>pushState and popstate keep the URL synchronized with the selected route.</p></article>
        <article class="card"><div class="card-icon">⌁</div><h3>Smooth transitions</h3><p>A short entrance animation makes content changes feel natural and clear.</p></article>
        <article class="card"><div class="card-icon">▣</div><h3>Responsive menu</h3><p>A compact mobile navigation menu opens and closes with an accessible toggle.</p></article>
        <article class="card"><div class="card-icon">✓</div><h3>Error handling</h3><p>Unknown paths display a friendly not-found view with a route back home.</p></article>
        <article class="card"><div class="card-icon">✉</div><h3>Form feedback</h3><p>The contact form validates required fields and shows a client-side success message.</p></article>
      </div>
    </section>`,
  "/about": () => `
    <section class="page">
      <span class="eyebrow">About this project</span><h1>Learning by <span class="highlight">building.</span></h1>
      <div class="split">
        <div><h2>A practical SPA simulation</h2><p class="content-copy">FlowSpace was created to demonstrate how a website can behave like a multi-section application while using a single HTML document. It uses plain HTML for structure, CSS for presentation and JavaScript for routing and state changes.</p><p class="content-copy">The project avoids external frameworks so that the core browser concepts remain easy to inspect, understand and explain.</p></div>
        <div class="card"><div class="card-icon">◎</div><h3>Technology stack</h3><p>HTML5 · CSS3 · JavaScript ES6</p><div class="pill-list"><span class="pill">History API</span><span class="pill">DOM updates</span><span class="pill">Responsive CSS</span><span class="pill">Event handling</span><span class="pill">Accessibility</span></div></div>
      </div>
      <div class="section-heading"><h2>Project goals</h2></div>
      <div class="grid"><article class="card"><h3>Understand routing</h3><p>Map URL paths to the correct content template.</p></article><article class="card"><h3>Manage browser state</h3><p>Support direct navigation, back and forward actions.</p></article><article class="card"><h3>Improve usability</h3><p>Provide consistent navigation and helpful feedback.</p></article></div>
    </section>`,
  "/contact": () => `
    <section class="page">
      <span class="eyebrow">Let's connect</span><h1>Have a question?<br><span class="highlight">Send a message.</span></h1>
      <p class="lead">This demonstration form provides local validation and confirmation. It does not send data to a server.</p>
      <div class="contact-box"><form id="contactForm" class="form-grid">
        <label>Your name<input name="name" type="text" placeholder="Enter your name" required minlength="2"></label>
        <label>Email address<input name="email" type="email" placeholder="you@example.com" required></label>
        <label>Message<textarea name="message" placeholder="Write your message…" required minlength="5"></textarea></label>
        <div><button class="button" type="submit">Submit message <span>→</span></button></div>
        <p class="form-message" id="formMessage" role="status"></p>
      </form></div>
    </section>`
};

function normalizePath(path) {
    if (!path) return "/";

    path = path.split("?")[0].split("#")[0];

    if (
        path === "/" ||
        path === "/index.html" ||
        path.endsWith("/index.html")
    ) {
        return "/";
    }

    return path.replace(/\/+$/, "");
}

function renderRoute(path = window.location.pathname) {
  console.log("Current URL:", window.location.pathname);
console.log("Normalized URL:", normalizePath(window.location.pathname));
  const route = normalizePath(path);
  const render = pages[route];
  app.innerHTML = render ? render() : `
    <section class="not-found page"><span class="eyebrow">404 · Page not found</span>
      <h1>This route <span class="highlight">doesn't exist.</span></h1>
      <p class="lead" style="margin:0 auto 28px">The requested page could not be found. Return to the home page to continue.</p>
      <a class="button" href="/" data-link>Back to home</a>
    </section>`;
  document.title = `${route === "/" ? "Home" : route.slice(1).replace(/^./, c => c.toUpperCase())} | FlowSpace`;
  document.querySelectorAll("[data-link]").forEach(link => {
    const linkPath = normalizePath(new URL(link.href, window.location.origin).pathname);
    link.classList.toggle("active", linkPath === route);
  });
  navigation.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  app.focus({ preventScroll: true });
  const form = document.getElementById("contactForm");
  if (form) form.addEventListener("submit", handleContactSubmit);
}

function navigate(path) {
  const nextPath = normalizePath(path);
  if (nextPath === normalizePath(window.location.pathname)) return;
  window.history.pushState({ path: nextPath }, "", nextPath);
  renderRoute(nextPath);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", event => {
  const link = event.target.closest("a[data-link]");
  if (!link) return;
  const url = new URL(link.href, window.location.origin);
  if (url.origin !== window.location.origin || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  navigate(url.pathname);
});

window.addEventListener("popstate", () => renderRoute(window.location.pathname));

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

function handleContactSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  document.getElementById("formMessage").textContent =
    `Thanks, ${form.elements.name.value.trim()}! Your message has been recorded for this demo.`;
  form.reset();
}

document.getElementById("year").textContent = new Date().getFullYear();
renderRoute();
