document.addEventListener("DOMContentLoaded", () => {
  // Toggle sections
  const sections = document.querySelectorAll("main section");

  sections.forEach(section => {
    // Create toggle header
    const toggle = document.createElement("div");
    toggle.className = "section-toggle";

    // Set title based on section ID
    let titleText = "رحلة"; // default
    if (section.id === "section-1") titleText = "رحلة 17 سبتمبر 2025";
    else if (section.id === "section-2") titleText = "رحلة 2024";
    else if (section.id === "section-3") titleText = "رحلة 2026";

    toggle.innerHTML = `<span>${titleText}</span><span class="arrow">▼</span>`;

    // Insert toggle at the top
    section.insertBefore(toggle, section.firstChild);

    // Wrap only posts into content container
    const content = document.createElement("div");
    content.className = "section-content";

    const posts = section.querySelectorAll(".post");
    posts.forEach(post => content.appendChild(post));

    section.appendChild(content);

    // Hide content by default
    content.style.display = "none";

    // Toggle open/close
    toggle.addEventListener("click", () => {
      const isOpen = content.style.display !== "none";
      content.style.display = isOpen ? "none" : "flex";
      toggle.querySelector(".arrow").textContent = isOpen ? "▼" : "▲";
    });
  });

  // Image carousel
  document.querySelectorAll('.post').forEach(post => {
    const imgContainer = post.querySelector('.img-container img');
    if (!imgContainer) return;

    const images = JSON.parse(post.dataset.images || '[]');
    if (images.length < 2) return;

    let currentIndex = 0;
    const leftArrow = post.querySelector('.img-container .arrow.left');
    const rightArrow = post.querySelector('.img-container .arrow.right');

    leftArrow.addEventListener('click', e => {
      e.stopPropagation(); // don't trigger section toggle
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      imgContainer.src = images[currentIndex];
    });

    rightArrow.addEventListener('click', e => {
      e.stopPropagation();
      currentIndex = (currentIndex + 1) % images.length;
      imgContainer.src = images[currentIndex];
    });
  });
});
