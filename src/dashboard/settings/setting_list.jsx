import { __ } from '@wordpress/i18n';

export const SettingData = [
    {
        key: 'tp_mcp_server',
        name: __('Abilities Access', 'the-plus-addons-for-elementor-page-builder'),
        desc: __('Enable Abilities to allow your MCP connection and AI agents to use The Plus Addons widgets, generate widget data, and manage core settings.', 'the-plus-addons-for-elementor-page-builder'),
        id: 'tp_mcp_server',
        free_pro: 'free',
        cards: [
            {
                key: 'tpae_ability',
                popname: __('AI Abilities', 'the-plus-addons-for-elementor-page-builder'),
                tooltip_text: __('Turn on Ability to allow AI tools like Claude or other clients to control and generate widget data within this plugin.', 'the-plus-addons-for-elementor-page-builder'),
                id: 'theplus_ability_switch',
                element: 'switcher',
                free_pro: 'free',
            },
        ]
    },
    {
        key: 'gbl_performance',
        name: __('Performance', 'the-plus-addons-for-elementor-page-builder'),
        desc: __('If you do not plan to use Global CSS from Nexter Blocks and prefer to load it from your theme, you can disable it. It reduces extra CSS & JS loading on your site, ensuring faster performance and complete control over design.', 'the-plus-addons-for-elementor-page-builder'),
        id: 'tpae_performance',
        free_pro: 'free',
        cards: [
            {
                key: 'tpae_perform_switch',
                popname: __('Lazy Load', 'the-plus-addons-for-elementor-page-builder'),
                tooltip_text: __("Images in our widgets load only when they come into view. Images on the first screen load right away, so pages show faster and score better in Core Web Vitals.", 'the-plus-addons-for-elementor-page-builder'),
                id: 'plus_lazyload_opt',
                free_pro: 'free',
                type: 'parent',
                element: 'db_switcher',
                child_val: {
                    popname: __('Lazy Load Type', 'the-plus-addons-for-elementor-page-builder'),
                    popdec: __("Choose Type of animation you want in Lazy Load using above options.", 'the-plus-addons-for-elementor-page-builder'),
                    type: 'child',
                    content_data: [
                        {
                            cn_text: __('Lazy Load Type', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'plus_lazyload_opt_anim',
                            element: 'dropdown',
                            content: [{ 'label': 'Fade In', 'value': 'fade' }, { 'label': 'Double Circle', 'value': 'dbl-circle' }, { 'label': 'Simple Circle', 'value': 'circle' }, { 'label': 'Blur Image', 'value': 'blur-img' }, { 'label': 'Skeleton', 'value': 'skeleton' }]
                        }
                    ],
                    condition: {
                        id: 'plus_lazyload_opt',
                        value: 'enable'
                    }
                },
            },
            {
                key: 'tpae_perform_database',
                popname: __('Wipe Settings before Uninstall', 'the-plus-addons-for-elementor-page-builder'),
                tooltip_text: __("Note: Select the data you wish to delete from your database while uninstalling plugin. You’ll need to reconfigure settings manually if you reinstall the plugin later. Once deleted, this data cannot be recovered.", 'the-plus-addons-for-elementor-page-builder'),
                id: 'plus_remove_db',
                free_pro: 'free',
                type: 'parent',
                element: 'db_switcher',
                child_val: {
                    popname: __('Wipe Settings before Uninstall', 'the-plus-addons-for-elementor-page-builder'),
                    popdec: __("Note : This button will delete all of The Plus Addons for Elementor's settings from Database. You will then need to enter all your settings again. You can also do this before deactivating/deinstalling The Plus Addons for Elementor if you wish.", 'the-plus-addons-for-elementor-page-builder'),
                    type: 'child',
                    content_data: [
                        {
                            // cn_text: __('Options', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'plus_remove_db_options',
                            element: 'checkbox_group',
                            options: [
                                { label: __('Remove Promotional Data', 'the-plus-addons-for-elementor-page-builder'), value: 'tpae_db_promotion' },
                                { label: __('Remove Plugin Configuration Data', 'the-plus-addons-for-elementor-page-builder'), value: 'tpae_db_alldata' },
                            ],
                            condition: {
                                id: 'plus_remove_db',
                                value: 'enable',
                            },
                        },
                    ],
                    condition: {
                        id: 'plus_remove_db',
                        value: 'enable'
                    }
                },
            },
        ]
    },
    {
        key: 'tpae_api_switch',
        name: __('API', 'the-plus-addons-for-elementor-page-builder'),
        desc: __('To integrate Google Maps with your Maps Block, please enable the API, paste your Google Maps API key by clicking on the settings gear, and then save the changes.', 'the-plus-addons-for-elementor-page-builder'),
        popDesc: __('Paste your your <a href = "https://developers.google.com/maps/documentation/embed/get-api-key" target="_blank" rel="noopener noreferrer"> Google Maps API Key </a>', 'the-plus-addons-for-elementor-page-builder'),
        formField: { 'googlemap_api': __('Enter API Key', 'the-plus-addons-for-elementor-page-builder') },
        id: 'tpae_api',
        free_pro: 'pro',
        cards: [
            {
                key: 'tpae_api_switch',
                popname: __('Login with Facebook', 'the-plus-addons-for-elementor-page-builder'),
                icon: 'login_facebook',
                tooltip_text: __('Configure your Login with Facebook option by adding App ID & App Secret ID. ', 'the-plus-addons-for-elementor-page-builder'),
                type: 'parent',
                free_pro: 'pro',
                child_val: {
                    popname: __('Login with Facebook ', 'the-plus-addons-for-elementor-page-builder'),
                    popdec: __('Note : Generate <a href="https://developers.facebook.com/docs/apps" target="_blank" rel="noopener noreferrer">Facebook App Id</a> using link. This id will be used for your "Login with Facebook" feature in Login/Signup Widget.', 'the-plus-addons-for-elementor-page-builder'),
                    type: 'child',
                    content_data: [
                        {
                            cn_text: __('App ID', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'theplus_facebook_app_id',
                            element: 'text',
                            tooltip_text: __('Note : Generate <a href="https://developers.facebook.com/docs/apps" target="_blank" rel="noopener noreferrer">Facebook App Id</a> using link. This id will be used for your "Login with Facebook" feature in Login/Signup Widget.', 'the-plus-addons-for-elementor-page-builder'),
                            placeholder: __('Facebook App ID', 'the-plus-addons-for-elementor-page-builder'),
                        },
                        {
                            cn_text: __('App Secret ID', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'theplus_facebook_app_secret',
                            element: 'text',
                            tooltip_text: __('Note : Generate Google Client Id using <a href="https://console.cloud.google.com/apis/dashboard?pli=1" target="_blank" rel="noopener noreferrer">this link</a>. This id will be used for your "Login with Google" feature in Login/Signup Widget.', 'the-plus-addons-for-elementor-page-builder'),
                            placeholder: __('Facebook App Secret ID', 'the-plus-addons-for-elementor-page-builder'),
                        },
                    ],
                },
            },
            {
                key: 'tpae_api_switch',
                popname: __('Login with Google', 'the-plus-addons-for-elementor-page-builder'),
                icon: 'login_google',
                tooltip_text: __('Configure your Login with Google option by adding Google Client ID.', 'the-plus-addons-for-elementor-page-builder'),
                type: 'parent',
                free_pro: 'pro',
                child_val: {
                    popname: __('Login with Google', 'the-plus-addons-for-elementor-page-builder'),
                    popdec: __('Note: Generate Google Client Id using <a href="https://console.cloud.google.com/apis/dashboard?pli=1" target="_blank" rel="noopener noreferrer">this link</a>. This id will be used for your "Login with Google" feature in Login/Signup Widget.', 'the-plus-addons-for-elementor-page-builder'),
                    type: 'child',
                    content_data: [
                        {
                            cn_text: __('Client ID', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'theplus_google_client_id',
                            element: 'text',
                            placeholder: __('Google Client ID', 'the-plus-addons-for-elementor-page-builder'),
                        },
                    ],
                },
            },
            {
                key: 'tpae_api_switch',
                popname: __('Google Map API', 'the-plus-addons-for-elementor-page-builder'),
                tooltip_text: __('Turn Off this key If your theme already have google key option. So, It will not generate error in console for multiple google map keys.', 'the-plus-addons-for-elementor-page-builder'),
                id: 'gmap_api_switch',
                type: 'parent',
                free_pro: 'pro',
                element: 'db_switcher',
                child_val: {
                    popname: __('Google Map API', 'the-plus-addons-for-elementor-page-builder'),
                    popdec: __('Enable Google Map option using this. Note : Keep disabled, If your theme or any 3rd party plugin already load Google Map Js. ', 'the-plus-addons-for-elementor-page-builder'),
                    type: 'child',
                    content_data: [
                        {
                            cn_text: __('Map API Key', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'theplus_google_map_api',
                            element: 'text',
                            placeholder: __('Enter Google Map API Key', 'the-plus-addons-for-elementor-page-builder'),
                            content: [{ 'label': 'None', 'value': 'none' }, { 'label': 'Hide', 'value': 'disable' }, { 'label': 'Show', 'value': 'enable' }],
                            tooltip_text: __('This field is required if you want to use Advance Google Map element. You can obtain your own Google Maps Key here: <a href="https://developers.google.com/maps/documentation/javascript/get-api-key" target="_blank" rel="noopener noreferrer">Click Here</a>', 'the-plus-addons-for-elementor-page-builder'),

                        },
                    ],
                    condition: {
                        id: 'gmap_api_switch',
                        value: 'enable'
                    }
                },
            },
            {
                key: 'tpae_api_switch',
                popname: __('Mailchimp', 'the-plus-addons-for-elementor-page-builder'),
                icon: 'mailchimp',
                tooltip_text: __('Go to your Mailchimp > Account > Extras > API Keys then create a key and paste here', 'the-plus-addons-for-elementor-page-builder'),
                type: 'parent',
                free_pro: 'pro',
                child_val: {
                    popname: __('Mailchimp API', 'the-plus-addons-for-elementor-page-builder'),
                    popdec: __('Configure your Mailchimp API Key and List ID using this option.', 'the-plus-addons-for-elementor-page-builder'),
                    type: 'child',
                    content_data: [
                        {
                            cn_text: __('API Key', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'theplus_mailchimp_api',
                            element: 'text',
                            placeholder: __('Mailchimp API Key', 'the-plus-addons-for-elementor-page-builder'),
                            content: [{ 'label': 'None', 'value': 'none' }, { 'label': 'Hide', 'value': 'disable' }, { 'label': 'Show', 'value': 'enable' }],
                            tooltip_text: __('Go to your Mailchimp > Account > Extras > API Keys then create a key and paste here', 'the-plus-addons-for-elementor-page-builder'),
                        },
                        {
                            cn_text: __('List ID', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'theplus_mailchimp_id',
                            element: 'text',
                            placeholder: __('Mailchimp List ID', 'the-plus-addons-for-elementor-page-builder'),
                            tooltip_text: __('Go to your Mailchimp > List > Settings > List name and default > Copy the list ID and paste here.', 'the-plus-addons-for-elementor-page-builder'),
                        },
                    ],
                },
            },
        ]
    },
    {
        key: 'tpae_font_load',
        name: __('Design', 'the-plus-addons-for-elementor-page-builder'),
        desc: __('To disable Google Fonts, toggle this off. It will prevent any Google Fonts from loading and instead use the system font. If you want to avoid any Google Font requests, simply disable this option.', 'the-plus-addons-for-elementor-page-builder'),
        id: 'tpae_design',
        free_pro: 'pro',
        cards: [
            {
                key: 'tpae_design_switch',
                popname: __('Pre Loader', 'the-plus-addons-for-elementor-page-builder'),
                icon: 'pre_loader',
                tooltip_text: __("Configure your Preloader options for performance. ", 'the-plus-addons-for-elementor-page-builder'),
                type: 'parent',
                free_pro: 'pro',
                child_val: {
                    popname: __('Pre Loader', 'the-plus-addons-for-elementor-page-builder'),
                    popdec: __('Note : You can add Page/Post id with separated by comma to load Pre Loader on those specific posts or pages.', 'the-plus-addons-for-elementor-page-builder'),
                    type: 'child',
                    content_data: [
                        {
                            cn_text: __('Pre Loader', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'load_pre_loader_func',
                            element: 'dropdown',
                            content: [{ 'label': 'Entire Site', 'value': 'enable' }, { 'label': 'Specific Page/Post', 'value': 'disable' }],
                            tooltip_text: __("Note : If you disable this, It will stop loading frontend and in the backend throughout the website.", 'the-plus-addons-for-elementor-page-builder'),
                        },
                        {
                            cn_text: __('Pre Loader in Specific Page/Post', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'load_pre_loader_func_ids',
                            element: 'text',
                            tooltip_text: __("Note : You can add Page/Post id with separated by comma to load this on those specific posts or pages.", 'the-plus-addons-for-elementor-page-builder'),
                            placeholder: __('Pre Loader in Specific Page/Post', 'the-plus-addons-for-elementor-page-builder'),
                            condition: {
                                id: 'load_pre_loader_func',
                                value: 'disable'
                            }
                        },
                        {
                            cn_text: __('Load Lottie JS in Pre Loader', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'load_pre_loader_lottie_js',
                            element: 'switcher',
                            tooltip_text: __("Note : If you enable this, It will load Lottie JS.", 'the-plus-addons-for-elementor-page-builder'),
                        },
                    ],
                },
            },
            {
                key: 'tpae_design_switch',
                popname: __('LottieFiles Backend JS', 'the-plus-addons-for-elementor-page-builder'),
                tooltip_text: __('You can enable/disable backend JS of lottiefiles using above option. This is master option, So You have to enable this to make it work in elementor backend. You should keep it disable if your backend have any performance issue, Size of this JS is 246KB.', 'the-plus-addons-for-elementor-page-builder'),
                id: 'bodymovin_load_js_check',
                element: 'switcher',
                free_pro: 'pro',
            },
            {
                key: 'tpae_design_switch',
                popname: __('On Scroll View Animation Offset', 'the-plus-addons-for-elementor-page-builder'),
                icon: 'scroll_offset',
                tooltip_text: __("Enter the value which will be used for offset of on scroll view animation. If you select 90, Then It will start taking effect from bottom's 10%. Default : 85 E.g. 90,85..etc.", 'the-plus-addons-for-elementor-page-builder'),
                type: 'parent',
                free_pro: 'pro',
                child_val: {
                    popname: __('On Scroll View Animation Offset', 'the-plus-addons-for-elementor-page-builder'),
                    type: 'child',
                    content_data: [
                        {
                            cn_text: __('Animation Offset', 'the-plus-addons-for-elementor-page-builder'),
                            tooltip_text: __("Value must be Greater than or equal to 30 & Less than or equal to 120", 'the-plus-addons-for-elementor-page-builder'),
                            placeholder: __('On Scroll View Animation Offset', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'scroll_animation_offset',
                            element: 'number'
                        },
                    ],
                },
            },
            {
                key: 'tpae_design_switch',
                popname: __('Thumbnail (Dynamic Categories)', 'the-plus-addons-for-elementor-page-builder'),
                tooltip_text: __("If you enable this option, Thumbnail image option will be available under each custom post type, Which you can use for Dynamic Categories widget.", 'the-plus-addons-for-elementor-page-builder'),
                placeholder: __('Thumbnail (Dynamic Categories)', 'the-plus-addons-for-elementor-page-builder'),
                id: 'dynamic_category_thumb_check',
                element: 'switcher',
                free_pro: 'pro',
            },
            {
                key: 'tpae_design_switch',
                popname: __('Iconsmind Fonts', 'the-plus-addons-for-elementor-page-builder'),
                icon: 'iconsmind',
                tooltip_text: __("Configure your Iconsmind options and manage options for better performance. ", 'the-plus-addons-for-elementor-page-builder'),
                type: 'parent',
                free_pro: 'pro',
                child_val: {
                    popname: __('Iconsmind Fonts', 'the-plus-addons-for-elementor-page-builder'),
                    popdec: __('Note : You can add Page/Post id with separated by comma to load this fonts on those specific posts or pages.', 'the-plus-addons-for-elementor-page-builder'),
                    type: 'child',
                    content_data: [
                        {
                            cn_text: __('Iconsmind Font Functionality', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'load_icons_mind',
                            element: 'dropdown',
                            content: [{ 'label': 'Entire Site', 'value': 'enable' }, { 'label': 'Specific Page/Post', 'value': 'disable' }],
                            tooltip_text: __("Note : If you disable this, It will stop loading frontend and in the backend throughout the website.", 'the-plus-addons-for-elementor-page-builder'),
                        },
                        {
                            cn_text: __('Iconsmind in Specific Page/Post', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'load_icons_mind_ids',
                            element: 'text',
                            tooltip_text: __("Note : You can add Page/Post id with separated by comma to load this fonts on those specific posts or pages.", 'the-plus-addons-for-elementor-page-builder'),
                            placeholder: __('Iconsmind in Specific Page/Post', 'the-plus-addons-for-elementor-page-builder'),
                            condition: {
                                id: 'load_icons_mind',
                                value: 'disable'
                            }
                        },
                    ],
                },
            },
        ]
    },
    {
        key: 'gbl_analytics',
        name: __('Analytics', 'the-plus-addons-for-elementor-page-builder'),
        desc: __('If you do not plan to use Global CSS from Nexter Blocks and prefer to load it from your theme, you can disable it. It reduces extra CSS & JS loading on your site, ensuring faster performance and complete control over design.', 'the-plus-addons-for-elementor-page-builder'),
        id: 'tpae_analytics',
        free_pro: 'pro',
        cards: [
            {
                key: 'tpae_GA4_switch',
                popname: __('GA4 Measurement ID', 'the-plus-addons-for-elementor-page-builder'),
                icon: 'ga4',
                tooltip_text: __("Configure your Events Tracker (Google Analytics 4) with this option by adding GA4 Measurement ID.", 'the-plus-addons-for-elementor-page-builder'),
                type: 'parent',
                free_pro: 'pro',
                child_val: {
                    popname: __('GA4 Measurement ID', 'the-plus-addons-for-elementor-page-builder'),
                    popdec: __('<a href="https://theplusaddons.com/docs/track-google-analytics-events-with-elementor/?utm_source=wpbackend&utm_medium=elementoreditor&utm_campaign=widget" target="_blank" rel="noopener noreferrer">GA4 Measurement ID</a> Note : If you have already added your GA4 Code then skip this, or else you can add the measurement ID here to start tracking your traffic.', 'the-plus-addons-for-elementor-page-builder'),
                    type: 'child',
                    content_data: [
                        {
                            cn_text: __('Measurement ID', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'theplus_google_analytics_id',
                            element: 'text',
                            placeholder: __('GA4 Measurement ID', 'the-plus-addons-for-elementor-page-builder'),
                        },
                    ],
                },
            },
            {
                key: 'tpae_GA4_switch',
                popname: __('Facebook Pixel ID', 'the-plus-addons-for-elementor-page-builder'),
                icon: 'facebook_pixel',
                tooltip_text: __('Configure your Events Tracker (Facebook Pixel) with this option by adding Facebook Pixel ID.', 'the-plus-addons-for-elementor-page-builder'),
                type: 'parent',
                free_pro: 'pro',
                child_val: {
                    popname: __('Facebook Pixel ID', 'the-plus-addons-for-elementor-page-builder'),
                    popdec: __('Generate <a href="https://theplusaddons.com/docs/track-facebook-pixel-events-with-elementor/?utm_source=wpbackend&utm_medium=elementoreditor&utm_campaign=widget" target="_blank" rel="noopener noreferrer">Facebook Pixel Id</a>. Note : Keep this field empty, If you have already added Tracking Script on Website.', 'the-plus-addons-for-elementor-page-builder'),
                    type: 'child',
                    content_data: [
                        {
                            cn_text: __('Pixel ID', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'theplus_facebook_pixel_id',
                            element: 'text',
                            placeholder: __('e.g 38736373773', 'the-plus-addons-for-elementor-page-builder'),
                        },
                    ],
                },
            },
        ]
    },
    {
        key: 'gbl_security',
        name: __('Security', 'the-plus-addons-for-elementor-page-builder'),
        desc: __('If you do not plan to use Global CSS from Nexter Blocks and prefer to load it from your theme, you can disable it. It reduces extra CSS & JS loading on your site, ensuring faster performance and complete control over design.', 'the-plus-addons-for-elementor-page-builder'),
        id: 'tpae_security',
        free_pro: 'pro',
        cards: [
            {
                key: 'tpae_security_switch',
                popname: __('Google ReCaptcha v3', 'the-plus-addons-for-elementor-page-builder'),
                icon: 'recaptcha',
                tooltip_text: __("Mange your Site Key and Secret key of ReCaptcha v3 using these options. ", 'the-plus-addons-for-elementor-page-builder'),
                type: 'parent',
                free_pro: 'pro',
                child_val: {
                    popname: __('Google ReCaptcha v3', 'the-plus-addons-for-elementor-page-builder'),
                    popdec: __('Note : Here is a free service by Google that protects your website from spam and abuse.', 'the-plus-addons-for-elementor-page-builder'),
                    type: 'child',
                    content_data: [
                        {
                            cn_text: __('Site Key reCAPTCHA v3', 'the-plus-addons-for-elementor-page-builder'),
                            tooltip_text: __("Note :  <a href='https://www.google.com/recaptcha/about/' target='_blank' rel='noopener noreferrer'>reCAPTCHA v3</a> is a free service by Google that protects your website from spam and abuse.", 'the-plus-addons-for-elementor-page-builder'),
                            placeholder: __('Site Key reCAPTCHA v3', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'theplus_site_key_recaptcha',
                            element: 'text',
                        },
                        {
                            cn_text: __('Secret Key reCAPTCHA v3', 'the-plus-addons-for-elementor-page-builder'),
                            tooltip_text: __("Note :  <a href='https://www.google.com/recaptcha/about/' target='_blank' rel='noopener noreferrer'>reCAPTCHA v3</a> is a free service by Google that protects your website from spam and abuse.", 'the-plus-addons-for-elementor-page-builder'),
                            placeholder: __('Secret Key reCAPTCHA v3', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'theplus_secret_key_recaptcha',
                            element: 'text',
                        },
                    ],
                },
            },
        ]
    },
    {
        key: 'tpae_load',
        name: __('WooCommerce', 'the-plus-addons-for-elementor-page-builder'),
        desc: __('To disable Google Fonts, toggle this off. It will prevent any Google Fonts from loading and instead use the system font. If you want to avoid any Google Font requests, simply disable this option.', 'the-plus-addons-for-elementor-page-builder'),
        id: 'tpae_woocommerce',
        free_pro: 'pro',
        cards: [
            {
                key: 'tpae_woo_switch',
                popname: __('WooCommerce Swatches', 'the-plus-addons-for-elementor-page-builder'),
                tooltip_text: __('Swatches option will be available under Product -> Attributes. <a href="https://theplusaddons.com/docs/create-woocommerce-color-swatches-filter-in-elementor/?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings" target="_blank" rel="noopener noreferrer">How it works.</a>', 'the-plus-addons-for-elementor-page-builder'),
                id: 'theplus_woo_swatches_switch',
                element: 'switcher',
                free_pro: 'pro',
            },
            {
                key: 'tpae_woo_switch',
                popname: __('WooCommerce Product Video URL', 'the-plus-addons-for-elementor-page-builder'),
                tooltip_text: __('Video URL option will be available under each product, Which you can use for Woo Single Image widget for Product Gallery.', 'the-plus-addons-for-elementor-page-builder'),
                placeholder: __('WooCommerce Product Video URL', 'the-plus-addons-for-elementor-page-builder'),
                id: 'theplus_custom_field_video_switch',
                element: 'switcher',
                free_pro: 'pro',
            },
            {
                key: 'tpae_woo_switch',
                popname: __('WooCommerce Recently Viewed', 'the-plus-addons-for-elementor-page-builder'),
                tooltip_text: __('It will stored single product in list.', 'the-plus-addons-for-elementor-page-builder'),
                placeholder: __('WooCommerce Recently Viewed', 'the-plus-addons-for-elementor-page-builder'),
                id: 'theplus_woo_recently_viewed_switch',
                element: 'switcher',
                free_pro: 'pro',
            },
            {
                key: 'tpae_woo_switch',
                popname: __('WooCommerce Countdown', 'the-plus-addons-for-elementor-page-builder'),
                tooltip_text: __('It will Enable Field in WooCommerce Product Page. <a href="https://theplusaddons.com/docs/sales-countdown-timer-to-a-woocommerce-product-page-in-elementor/?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings" target="_blank" rel="noopener noreferrer">How it works.</a>', 'the-plus-addons-for-elementor-page-builder'),
                placeholder: __('WooCommerce Countdown', 'the-plus-addons-for-elementor-page-builder'),
                id: 'theplus_woo_countdown_switch',
                element: 'switcher',
                free_pro: 'pro',
            },
            {
                key: 'tpae_woo_switch',
                popname: __('WooCommerce Thank You Page', 'the-plus-addons-for-elementor-page-builder'),
                icon: 'thankyou_page',
                tooltip_text: __('Select WooCommerce Thank You Page using above option. Make sure to add Thank You page widget on selected page to make it work properly. <a href="https://theplusaddons.com/docs/edit-woocommerce-thank-you-page-in-elementor/?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings" target="_blank" rel="noopener noreferrer">How it works.</a>', 'the-plus-addons-for-elementor-page-builder'),
                type: 'parent',
                free_pro: 'pro',
                child_val: {
                    popname: __('WooCommerce Thank You Page', 'the-plus-addons-for-elementor-page-builder'),
                    type: 'child',
                    content_data: [
                        {
                            cn_text: __('Thank You Page', 'the-plus-addons-for-elementor-page-builder'),
                            id: 'theplus_woo_thank_you_page_select',
                            element: 'dynamic_dropdown',
                            content: 'woo_thankyouList'
                        },
                    ],
                },
            },
        ]
    },
];