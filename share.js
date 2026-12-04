(() => {
  const url = document.querySelector('link[rel="canonical"]')?.href || location.href;
  const title = document.title;
  const shareUrls = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    x: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  };
  const note = document.querySelector('.share-note');

  document.querySelectorAll('[data-share]').forEach((element) => {
    const network = element.dataset.share;

    if (network === 'copy') {
      element.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(url);
          note.textContent = "Lien copié. Collez-le dans votre story ou votre bio Instagram.";
        } catch {
          note.textContent = "Copie impossible. Sélectionnez le lien dans la barre d'adresse.";
        }
      });
      return;
    }

    element.href = shareUrls[network];
  });
})();
