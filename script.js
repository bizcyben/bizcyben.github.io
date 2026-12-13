// Facebook's page plugin needs its width in the URL (180–500px), so build it to fit.
const feed = document.getElementById("feed");
const PAGE = "https://www.facebook.com/profile.php?id=61577377122810";
let shownWidth = 0;

function loadFeed() {
  const width = Math.max(180, Math.min(500, Math.floor(feed.clientWidth)));
  if (width === shownWidth) return;
  shownWidth = width;
  const query = new URLSearchParams({
    href: PAGE, tabs: "timeline", width, height: feed.clientHeight,
    small_header: "false", adapt_container_width: "true", hide_cover: "false",
  });
  const frame = document.createElement("iframe");
  frame.title = "Facebook posts from AYCT 2025 Chiang Rai, Thailand";
  frame.allow = "encrypted-media; picture-in-picture; web-share; fullscreen";
  frame.src = "https://www.facebook.com/plugins/page.php?" + query;
  feed.querySelector("iframe")?.remove();
  feed.append(frame);
}

// Load only when the visitor gets near it.
new IntersectionObserver((entries, observer) => {
  if (!entries.some((e) => e.isIntersecting)) return;
  observer.disconnect();
  loadFeed();
  let timer;
  addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(loadFeed, 300); });
}, { rootMargin: "600px" }).observe(feed);
