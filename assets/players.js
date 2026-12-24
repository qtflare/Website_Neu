// Nothing is loaded from YouTube or Bandcamp until play is pressed.
// That is why the page needs no cookie banner when it opens.
document.querySelectorAll('.play').forEach((button) => {
  button.addEventListener('click', () => {
    const player = document.createElement('iframe');
    player.className = button.dataset.playerClass;
    player.title = button.dataset.playerTitle;
    player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.src = button.dataset.player;
    button.closest('.overlay').replaceWith(player);
    player.focus();
  });
});
