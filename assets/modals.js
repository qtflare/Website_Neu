// Popups are native <dialog> elements: the browser handles Escape,
// keyboard focus and the close button (a form with method="dialog").
document.querySelectorAll('.modaltrigger').forEach((trigger) => {
  const dialog = document.getElementById(trigger.dataset.target);
  trigger.addEventListener('click', () => dialog.showModal());
});

// A click on the dark background or on an enlarged picture closes the popup.
// Clicks on text do not, so it can be selected.
document.querySelectorAll('dialog.modal').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.tagName === 'IMG') {
      dialog.close();
    }
  });
});
