// "Copy email address" button. It stays hidden without JavaScript.
const copyButton = document.getElementById('copy-email');
const copyLabel = document.getElementById('copy-label');
const copyText = copyLabel.textContent;
copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  const address = document.getElementById('email-address');
  let message = 'Email address copied';
  try {
    await navigator.clipboard.writeText(address.textContent.trim());
    copyButton.classList.add('done');
  } catch (error) {
    // Copying was blocked: select the address so it can be copied by hand
    window.getSelection().selectAllChildren(address);
    message = 'Address selected';
  }
  copyLabel.textContent = message;
  document.getElementById('copy-status').textContent = message;
  setTimeout(() => {
    copyLabel.textContent = copyText;
    copyButton.classList.remove('done');
  }, 2500);
});
