// ==UserScript==
// @name         cleaner youtube
// @description  removes buttons from the yt ui that are annoying to me and removes member only and members first videos
// @version      1.0.0
// @author       Jared Koontz
// @match        https://www.youtube.com/*
// @grant        GM_addStyle
// @run-at       document-end
// ==/UserScript==


(function () {
    'use strict';
    // possible other values:
    // Download
    // Share
    // Report
    GM_addStyle(`
        button[aria-label="Ask"],
        button[aria-label="Share"],
        button[aria-label="Thanks"],
        button[aria-label="Clip"] {
            display: none !important;
        }
    `);

    function videosToHide(given_text){
        return given_text.includes('Members only') || given_text.includes('Members first')
    }

    function hideVideos() {
        const allVideoElements = document.querySelectorAll(
            'ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer, yt-lockup-view-model'
        );

        allVideoElements.forEach(video => {
            if (!video.dataset.cbChecked) {
                const badgeTexts = video.querySelectorAll('*');
                for (let el of badgeTexts) {
                    if (el.textContent && videosToHide(el.textContent.trim())) {
                        video.style.display = 'none';
                        break;
                    }
                }
                video.dataset.cbChecked = 'true'; // Prevent re-checking
            }
        });
    }

    // Observe for page changes
    const observer = new MutationObserver(() => hideVideos());
    observer.observe(document.body, { childList: true, subtree: true });

    // Re-run when scrolling
    window.addEventListener('scroll', hideVideos);

    // Initial run
    hideVideos();
})();
