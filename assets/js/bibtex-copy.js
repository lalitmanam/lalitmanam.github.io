// Copy the BibTeX text inside the expanded citation box.
function copyBibtexFallback(text, button) {
    const field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true;
    field.style.position = 'fixed';
    field.style.top = '0';
    field.style.left = '-9999px';
    document.body.appendChild(field);
    field.select();

    try {
        return document.execCommand('copy');
    } catch (error) {
        return false;
    } finally {
        field.remove();
        button.focus({ preventScroll: true });
    }
}

document.querySelectorAll('.bibtex').forEach(function (details) {
    const button = details.querySelector('.bibtex-copy');
    const pre = details.querySelector('pre');
    const status = details.querySelector('.bibtex-status');
    if (!button || !pre || !status) return;
    let resetTimer;

    button.hidden = false;
    button.addEventListener('click', async function () {
        const citation = pre.textContent.trim();
        let copied = false;

        if (window.isSecureContext && navigator.clipboard) {
            try {
                await navigator.clipboard.writeText(citation);
                copied = true;
            } catch (error) {
                copied = copyBibtexFallback(citation, button);
            }
        } else {
            copied = copyBibtexFallback(citation, button);
        }

        clearTimeout(resetTimer);
        if (copied) {
            button.textContent = 'Copied!';
            status.textContent = 'BibTeX citation copied to clipboard.';
        } else {
            // If clipboard access is blocked, let the visitor copy manually.
            details.open = true;
            const range = document.createRange();
            range.selectNodeContents(pre);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            button.textContent = 'Copy manually';
            status.textContent = 'Clipboard access unavailable. The citation is selected for manual copying.';
        }

        resetTimer = setTimeout(function () {
            button.textContent = 'Copy';
            status.textContent = '';
        }, 2500);
    });
});
