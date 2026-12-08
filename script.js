const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
const journalPages = [...document.querySelectorAll(".journal-page")];
const baseTitle = document.title;
history.scrollRestoration = "manual";

const showJournalPage = (pageId, addHistory = false) => {
  const activePage = journalPages.find((page) => page.id === pageId) || journalPages[0];
  if (!activePage) return;

  journalPages.forEach((page) => {
    page.hidden = page !== activePage;
  });

  if (addHistory) {
    history.pushState(null, "", `#${activePage.id}`);
  }

  const pageNumber = journalPages.indexOf(activePage) + 1;
  document.title = `${baseTitle} · Page ${pageNumber} of ${journalPages.length}`;
  activePage.focus({ preventScroll: true });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
};

document.querySelectorAll("[data-show-page]").forEach((button) => {
  button.addEventListener("click", () => {
    showJournalPage(button.dataset.showPage, true);
  });
});

window.addEventListener("popstate", () => {
  showJournalPage(location.hash === "#page-2" ? "page-2" : "page-1");
});

showJournalPage(location.hash === "#page-2" ? "page-2" : "page-1");

document.querySelectorAll(".photo-button").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    const caption = button.closest("figure")?.querySelector("figcaption")?.textContent.trim()
      || button.getAttribute("aria-label")?.replace(/^View photo(?:: )?/, "")
      || image.alt;

    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = caption;
    lightbox.showModal();
  });
});

document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("close", () => {
  lightboxImage.removeAttribute("src");
});
