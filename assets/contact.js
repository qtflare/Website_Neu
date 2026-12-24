// "Copy email address" button. It stays hidden without JavaScript.
const copyButton = document.getElementById('copy-email');
const copyLabel = document.getElementById('copy-label');
const copyText = copyLabel.textContent;

// Older way to copy, for browsers that block or lack navigator.clipboard
function copyWithSelection(text) {
  const field = document.createElement('textarea');
  field.value = text;
  field.readOnly = true;
  field.style.cssText = 'position: fixed; top: 0; left: 0; opacity: 0;';
  document.body.append(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch (error) {
    copied = false;
  }
  field.remove();
  copyButton.focus({ preventScroll: true });
  return copied;
}

async function copyAddress(text) {
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      // Blocked by a setting or add-on: try the older way
    }
  }
  return copyWithSelection(text);
}

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  const email = copyButton.dataset.email;
  const copied = await copyAddress(email);
  // If nothing worked, show the address so it can be written down
  const message = copied ? 'Email address copied' : email;
  copyLabel.textContent = message;
  document.getElementById('copy-status').textContent = message;
  if (!copied) return;
  copyButton.classList.add('done');
  setTimeout(() => {
    copyLabel.textContent = copyText;
    copyButton.classList.remove('done');
  }, 2500);
});
