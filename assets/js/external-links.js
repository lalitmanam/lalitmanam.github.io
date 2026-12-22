document.querySelectorAll('a[href]').forEach(function (link) {
    const url = new URL(link.href, window.location.href);

    // Only process HTTP and HTTPS links
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        return;
    }

    const isInternal =
        url.origin === window.location.origin ||
        url.hostname === 'lalitmanam.github.io';

    if (isInternal && link.getAttribute('target') !== '_blank') {
        link.removeAttribute('target');
    } else {
        link.setAttribute('target', '_blank');
        link.relList.add('noopener', 'noreferrer');
    }
});
