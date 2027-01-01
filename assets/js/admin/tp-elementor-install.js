jQuery(document).on("click", ".tpae-ele-btn", function (e) {
    e.preventDefault();

    const { __ } = wp.i18n;

    let btn = jQuery(this);
    let slug = btn.data("slug");
    let name = btn.data("name");

    let currentText = btn.text().trim();

    if (currentText === __("Install & Activate Elementor", "the-plus-addons-for-elementor-page-builder")) {
        btn.text(__("Installing...", "the-plus-addons-for-elementor-page-builder"));
    } else if (currentText === __("Activate Elementor", "the-plus-addons-for-elementor-page-builder")) {
        btn.text(__("Activating...", "the-plus-addons-for-elementor-page-builder"));
    }

    jQuery.ajax({
        url: tpae_admins_js.ajax_url,
        type: "POST",
        data: {
            action: "tpae_elementor_ajax_call",
            nonce: tpae_admins_js.tpae_nonce,
            slug: slug,
            name: name
        },
        success: function (response) {

            if (response.success) {
                location.reload();
            } else {
                console.error('TPAE Elementor install failed:', response?.data?.message || __("Failed!", "the-plus-addons-for-elementor-page-builder"));
                btn.text(currentText);
            }
        },
        error: function (xhr, status, error) {
            console.error('TPAE Elementor install request error:', status, error);
            btn.text(currentText);
        }
    });
});
