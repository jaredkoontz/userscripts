// ==UserScript==
// @name         CustomsForge Bulk Downloader
// @namespace    https://ignition4.customsforge.com/
// @version      2026.10.28
// @description  Adds a Download All button to #nav-controls
// @match        https://ignition4.customsforge.com/*
// @grant        GM_log
// ==/UserScript==

(function () {
    'use strict';

    GM_log('CustomsForge Bulk Downloader starting');

    const BUTTON_ID = 'bulk-download-btn';
    const NAV_SELECTOR = '#nav-controls';
    const TABLE_SELECTOR = '#cdlc-table';
    const LINK_SELECTOR = 'a[href*="/user/collectedcdlcs/toggle/"]';

    /** Creates and returns the "Download All" button */
    function createDownloadButton(onClick) {
        const btn = document.createElement('button');

        btn.id = BUTTON_ID;
        btn.type = 'button';
        btn.className =
            'inline-flex items-center px-3 py-2 bg-primary-600 ' +
            'hover:bg-primary-700 text-white text-base font-medium ' +
            'rounded-lg transition-colors duration-200 focus:outline-none ' +
            'focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ' +
            'focus:ring-offset-gray-800';

        btn.setAttribute('aria-label', 'Download All');
        btn.innerHTML =
            '<i class="fa-solid fa-file-arrow-down text-green-400 mr-1"></i>' +
            '<span>Download All</span>';

        btn.addEventListener('click', onClick);

        return btn;
    }

    /** Opens all collectedcdlcs/toggle links in new tabs */

    /*
    // can do further filtering here if you want. do it in the filter function

            // // Find the row this link belongs to
            const row = a.closest('tr');
            if (!row) return false;

            // Find the album cell (adjust selector if needed)
            const albumCell =
                row.querySelector('[data-column="album"]') ||
                row.querySelector('.album') ||
                row.querySelector('td:nth-child(3)'); // ← fallback

            const albumText = albumCell?.textContent?.toLowerCase() || '';
            GM_log(albumText)

            if (albumText.includes(' ost')) {
                GM_log('Keeping link')
                return true;
            } else {
                GM_log('discarding link')
                return false;
            }
     */
    function handleBulkDownload() {
        const table = document.querySelector(TABLE_SELECTOR);

        if (!table) {
            alert('Table not found yet — wait until it loads.');
            return;
        }

        const links = Array.from(
            table.querySelectorAll(LINK_SELECTOR)
        ).filter(a => a.id !== 'remove_from_collection');

        if (links.length === 0) {
            alert('No CDLC links found in table.');
            return;
        }

        GM_log(`Found ${links.length} CDLC links.`);

        if (!confirm(`Open ${links.length} CDLC links in new tabs?`)) {
            return;
        }

        // Open one link every 20 seconds.
        links.forEach((a, i) => {
            setTimeout(() => {
                window.open(a.href, '_blank');
            }, i * 20_000);
        });
    }

    /** Ensures the button exists in the current navigation controls.*/
    function injectButton() {
        const navControls = document.querySelector(NAV_SELECTOR);

        if (!navControls) {
            return;
        }

        // Already attached to the current navigation controls.
        if (navControls.querySelector(`#${BUTTON_ID}`)) {
            return;
        }

        // Remove a stale button if the site moved it elsewhere.
        document.querySelectorAll(`#${BUTTON_ID}`).forEach(button => {
            button.remove();
        });

        navControls.appendChild(
            createDownloadButton(handleBulkDownload)
        );

        GM_log('Download All button injected');
    }

    /**
     * Watches for navigation controls being added or replaced.
     */
    function observePage() {
        const observer = new MutationObserver(() => {
            injectButton();
        });

        observer.observe(document.documentElement, {
            childList: true,
            subtree: true
        });

        // Handle the initial page as well.
        injectButton();

        GM_log('DOM observer started');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', observePage, {
            once: true
        });
    } else {
        observePage();
    }
})();