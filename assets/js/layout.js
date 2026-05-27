// Layout loader (header/footer) separated to a dedicated file.
// Usage: include this script before `main.js` in your HTML files.

(function () {
  const getBasePath = () =>
    window.location.pathname.includes("/pages/") ? ".." : ".";

  const headerHtml = `
<header class="navbar">
	<div class="container nav-inner">
		<div class="brand">
			<div class="brand-logo">SX</div>
			<div>
				<div>SCIENTIA X 2026</div>
				<small>Delhi Public School Ranchi</small>
			</div>
		</div>
		<button class="nav-toggle" aria-label="Toggle navigation">☰</button>
		<nav class="nav-links">
			<a href="{{BASE}}/index.html" data-page="index.html">Home</a>
			<a href="{{BASE}}/pages/about.html" data-page="about.html">About</a>
			<a href="{{BASE}}/pages/events.html" data-page="events.html">Events</a>
			<a href="{{BASE}}/pages/schedule.html" data-page="schedule.html">Schedule</a>
			<a href="{{BASE}}/pages/registration.html" data-page="registration.html">Registration</a>
			<a href="{{BASE}}/pages/awards.html" data-page="awards.html">Awards</a>
			<a href="{{BASE}}/pages/committee.html" data-page="committee.html">Committee</a>
			<a href="{{BASE}}/pages/sponsors.html" data-page="sponsors.html">Sponsors</a>
			<a href="{{BASE}}/pages/gallery.html" data-page="gallery.html">Gallery</a>
			<a href="{{BASE}}/pages/faq.html" data-page="faq.html">FAQ</a>
		</nav>
	</div>
</header>
`;

  const footerHtml = `
<footer>
	<div class="container footer-grid">
		<div>
			<h3>SCIENTIA X 2026</h3>
			<p>Delhi Public School Ranchi</p>
			<p>Prestigious School + Tech Festival + Innovation Expo</p>
		</div>
		<div>
			<h4>Contact</h4>
			<p>Email: scientiax@dpsranchi.edu.in</p>
			<p>Phone: +91 00000 00000</p>
			<p>Venue: DPS Ranchi Campus, Jharkhand</p>
		</div>
		<div>
			<h4>Quick Links</h4>
			<p><a href="{{BASE}}/pages/about.html">About</a></p>
			<p><a href="{{BASE}}/pages/events.html">Events</a></p>
			<p><a href="{{BASE}}/pages/registration.html">Registration</a></p>
			<p><a href="{{BASE}}/pages/schedule.html">Schedule</a></p>
		</div>
		<div>
			<h4>Follow Us</h4>
			<div class="socials">
				<a href="#" aria-label="Instagram">📸</a>
				<a href="#" aria-label="YouTube">▶️</a>
				<a href="#" aria-label="Twitter">🐦</a>
			</div>
		</div>
	</div>
</footer>
`;

  const setPartialHtml = (targetSelector, htmlTemplate, basePath) => {
    const target = document.querySelector(targetSelector);
    if (!target) return;
    target.innerHTML = htmlTemplate.replaceAll("{{BASE}}", basePath);
  };

  // Expose a global initLayout function that `main.js` can call.
  window.initLayout = function () {
    const basePath = getBasePath();
    setPartialHtml("#site-header", headerHtml, basePath);
    setPartialHtml("#site-footer", footerHtml, basePath);
    // `markActiveNavLink` is implemented in main.js and will run after this.
  };
})();
