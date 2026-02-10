// ==UserScript==
// @name CustomsForge Bulk Downloader
// @namespace https://ignition4.customsforge.com/
// @version 2026.02.09
// @description Adds a "Download All" button inside #nav-controls to open all collectedcdlcs/toggle links in #search_table
// @match https://ignition4.customsforge.com/*
// @grant GM_log
// ==/UserScript==


// we are redownloading. do we want to just get the ones that say "Download and add to Collection"

(function () {
    'use strict';

    /** Creates and returns the "Download All" button */
    function createDownloadButton(onClick) {
        const btn = document.createElement('button');
        btn.id = 'bulk-download-btn';
        btn.type = 'button';
        btn.className = 'inline-flex items-center px-3 py-2 bg-primary-600 hover:bg-primary-700 text-white text-base font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-800';
        btn.setAttribute('aria-label', 'Download All');
        btn.innerHTML = `<i class="fa-solid fa-file-arrow-down text-green-400 mr-1"></i><span>Download All</span>`;
        btn.addEventListener('click', onClick);
        return btn;
    }

    /** Opens all collectedcdlcs/toggle links in new tabs */
    function handleBulkDownload() {
        const table = document.querySelector('#search_table');
        if (!table) {
            alert('Table not found yet — wait until it loads.');
            return;
        }

        const links = Array.from(
            table.querySelectorAll('a[href*="/user/collectedcdlcs/toggle/"]')
        ).filter(a => {
            // can do further filtering here if you want

            // // Find the row this link belongs to
            // const row = a.closest('tr');
            // if (!row) return false;
            //
            // // Find the album cell (adjust selector if needed)
            // const albumCell =
            //     row.querySelector('[data-column="album"]') ||
            //     row.querySelector('.album') ||
            //     row.querySelector('td:nth-child(3)'); // ← fallback
            //
            // const albumText = albumCell?.textContent?.toLowerCase() || '';
            // GM_log(albumText)
            //
            // if (albumText.includes(' ost')) {
            //     GM_log('Keeping link')
            //     return true;
            // } else {
            //     GM_log('discarding link')
            //     return false;
            // }
            return a.id !== 'remove_from_collection';

        });

        if (links.length === 0) {
            alert('No CDLC links found in table.');
            return;
        }

        GM_log(`Found ${links} CDLC links.`);

        if (!confirm(`Open ${links.length} CDLC links in new tabs?`)) return;

        // we'll be nice and do every 10 seconds
        links.forEach((a, i) => setTimeout(
            () => window.open(a.href, '_blank'),
            i * 10_000
        ));
    }

    /** Inject the button once #nav-controls exists */
    function injectButton() {
        const navControls = document.querySelector('#nav-controls');
        if (!navControls) return console.warn('No #nav-controls yet.');

        // avoid duplicates
        if (document.querySelector('#bulk-download-btn')) return;

        const button = createDownloadButton(handleBulkDownload);
        navControls.appendChild(button);
    }

    function init() {
        GM_log('init called');
        const check = setInterval(() => {
            GM_log('running');
            const nav = document.querySelector('#nav-controls');
            if (nav) {
                clearInterval(check);
                injectButton();
            }
        }, 300);
    }

    GM_log('CustomsForge Bulk Downloader script loaded.');

    // Run init depending on current readyState to avoid missing DOMContentLoaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        // DOMContentLoaded has already fired
        init();
    }
})();