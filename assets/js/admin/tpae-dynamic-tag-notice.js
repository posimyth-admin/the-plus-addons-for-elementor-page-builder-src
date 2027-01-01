/**
 * Notice at the top of Elementor's dynamic tags list in the editor.
 *
 * Strings and the nonce come from tpaeDynamicNotice, localized in
 * modules/extensions/dynamic-tag/class-tpae-dynamic-tag.php.
 */
(function () {

    let dismissed = false;

    function insertDynamicNoticeAtTop() {

        if (dismissed) {
            return;
        }

        const listInner = document.querySelector('.elementor-tags-list__inner');
        if (!listInner || listInner.querySelector('.tp-plus-dynamic-notice')) {
            return;
        }

        const notice = document.createElement('div');
        notice.className = 'tp-plus-dynamic-notice elementor-panel-alert elementor-panel-alert-info';
        notice.innerHTML =
            `<button class="tp-plus-dynamic-notice-close"><i class="theplus-i-cross"></i></button>
            <div class="tp-plus-dynamic-notice-title">${tpaeDynamicNotice.title}</div>
            <div class="tp-plus-dynamic-notice-desc">
                ${tpaeDynamicNotice.desc}
                <a href="https://theplusaddons.com/docs/add-dynamic-content-in-elementor/?utm_source=wpbackend&utm_medium=elementoreditor&utm_campaign=dynamiccontent"
                target="_blank" rel="noopener noreferrer">
                    ${tpaeDynamicNotice.learn}
                </a>
            </div>`;

        notice.querySelector('.tp-plus-dynamic-notice-close').addEventListener('click', function () {

            dismissed = true;

            fetch(ajaxurl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: 'action=tpae_dismiss_dynamic_notice&nonce=' + encodeURIComponent(tpaeDynamicNotice.nonce)
            });

            notice.remove();
        });

        // INSERT AT VERY TOP
        listInner.prepend(notice);
    }

    const observer = new MutationObserver(insertDynamicNoticeAtTop);
    observer.observe(document.body, { childList: true, subtree: true });

})();
