import { __ } from '@wordpress/i18n';

const widgetListExtra = [
    {
        name: 'plus_special',
        label: __('Plus Special', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'plus_cross_cp',
                label: __('Cross Domain Copy Paste', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/cross-domain-copy-paste-content/',
                docUrl: 'https://theplusaddons.com/docs/cross-domain-copy-paste-for-free-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/qNvQdIzrJd8',
                tag: 'free',
                keyword: ['Cross Domain Copy Paste', 'Internal Cross Browser Copy Paste', 'Copy Paste Content', 'Copy and Paste Sections', 'Copy and Paste Columns', 'Copy and Paste Widgets', 'Copy Paste Design']
            },
            {
                name: 'plus_equal_height',
                label: __('Equal Height', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/equal-height/',
                docUrl: 'https://theplusaddons.com/docs/equal-column-height-elementor/',
                videoUrl: 'https://www.youtube.com/embed/Bwp3GBOlkaw',
                tag: 'free',
                keyword: ['Equal Height', 'Equal Height Columns', 'Column Height', 'Uniform Column Height', 'Column Height Adjustment', 'Equal Container Height', 'Equal Height Layout', 'Equal-Height Grid', 'Equal-Height Rows']
            },
            {
                name: 'plus_section_column_link',
                label: __('Wrapper Link', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/wrapper-link/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://www.youtube.com/embed/KMpzq3D4oT8',
                tag: 'free',
                keyword: ['Wrapper Link', 'Clickable Container', 'Clickable Section', 'Clickable Widget', 'Container Link', 'Section Link']
            },
            {
                name: 'plus_custom_css',
                label: __('Custom CSS', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/custom-css/',
                docUrl: 'https://theplusaddons.com/docs/custom-css-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/9a4Akh7EFvg',
                tag: 'pro',
                keyword: ['Custom CSS', 'Section Style', 'Column Style', 'Section CSS', 'Column CSS']
            },
            {
                name: 'plus_adv_scroll_interactions',
                label: __('GSAP Scroll Interactions', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '#',
                docUrl: 'https://theplusaddons.com/docs/add-global-gsap-animation-in-elementor/',
                videoUrl: '#',
                pro_status: 'Beta',
                tag: 'pro',
                setting: [
                    {
                        show: 'yes',
                        type: 'features',
                        title: 'Animation Features',
                        option: [
                            {
                                'name': 'Global GSAP Animation',
                                'url': 'https://theplusaddons.com/docs/add-global-gsap-animation-in-elementor/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'Basic GSAP Animation',
                                'url': 'https://theplusaddons.com/docs/add-global-gsap-animation-in-elementor/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'Advanced GSAP Animation',
                                'url': 'https://theplusaddons.com/docs/add-global-gsap-animation-in-elementor/',
                                'tooltip': '#'
                            },
                        ],
                    }
                ],
                keyword: ['Advanced Scroll Interactions', 'gsap', 'Scroll Interactions', 'Scroll Effects', 'Scroll Animation', 'Elementor Scroll Effects', 'Elementor Scroll Animation', 'Elementor Advanced Scroll Effects', 'Elementor Advanced Scroll Animation'],
            },
            {
                name: 'plus_dynamic_tag',
                label: __('Dynamic Tags', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/dynamic-tags/',
                docUrl: 'https://theplusaddons.com/docs/add-dynamic-content-in-elementor/',
                videoUrl: '',
                tag: 'Freemium',
                status: 'update',
                pro_status: 'update',
                keyword: ['image', 'global image animation', 'animation', 'image animation', 'global animation'],
            },
        ]
    },
    {
        name: 'plus_global',
        label: __('Plus Global', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'plus_text_global_animation',
                label: __('Text Animation', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '#',
                docUrl: 'https://theplusaddons.com/docs/add-global-gsap-animation-in-elementor/',
                videoUrl: '#',
                tag: 'pro',
                keyword: ['text', 'global text animation', 'gsap', 'animation', 'text animation', 'global animation'],
            },
            {
                name: 'plus_image_global_animation',
                label: __('Image Animation', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '#',
                docUrl: 'https://theplusaddons.com/docs/add-global-gsap-animation-in-elementor/',
                videoUrl: '#',
                tag: 'pro',
                keyword: ['image', 'global image animation', 'gsap', 'animation', 'image animation', 'global animation'],
            },
            {
                name: 'plus_global_box_shadow',
                label: __('Box Shadow', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '#',
                docUrl: '#',
                videoUrl: '#',
                tag: 'free',
                keyword: ['box shadow', 'global box shadow'],
            },
            {
                name: 'plus_global_gradient_color',
                label: __('Gradient Color', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '#',
                docUrl: '#',
                videoUrl: '#',
                tag: 'free',
                keyword: ['gradient overlay', 'global gradient overlay'],
            },
            {
                name: 'plus_global_dimensions',
                label: __('Dimensions', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '#',
                docUrl: '#',
                videoUrl: '#',
                tag: 'free',
                keyword: ['dimensions', 'global dimensions', 'border radius', 'global border radius', 'padding', 'global padding', 'margin', 'global margin'],
            },
            {
                name: 'plus_global_button',
                label: __('Button Style', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '#',
                docUrl: '#',
                videoUrl: '#',
                tag: 'free',
                keyword: ['button style', 'global button style', 'button border radius', 'global button border radius', 'button padding', 'global button padding', 'button margin', 'global button margin'],
            },
            {
                name: 'plus_global_scroll_animation',
                label: __('Scroll Animation', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '#',
                docUrl: '#',
                videoUrl: '#',
                tag: 'free',
                keyword: ['scroll animation', 'global scroll animation'],
            }


        ]
    },
    {
        name: 'plus_columns',
        label: __('Plus Columns', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'custom_width_column',
                label: __('Custom/Media Width Column', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/custom-media-query-breakpoints/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://www.youtube.com/embed/9a4Akh7EFvg',
                tag: 'pro',
                keyword: ['Custom', 'Media', 'Query', 'Breakpoints', 'Column Width', 'Width in Pixels', 'Width in Percentage', 'Width Calculation', 'Column Width in Pixels', 'Column Width in Percentage', 'Column Width Calculation', 'Width in Px', 'Width in %', 'Width in calc()', 'Column Width in Px', 'Column Width in %', 'Column Width in calc()'],
            },
            {
                name: 'column_mouse_cursor',
                label: __('Column Mouse Cursor', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/mouse-cursor/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://www.youtube.com/embed/glP290dAkOM',
                tag: 'pro',
                keyword: ['Mouse Cursor Icon', 'Cursor Icon', 'Mouse Icon', 'Icon Widget', 'Global', 'Mouse Hover', 'Parallax'],
            },
            {
                name: 'order_sort_column',
                label: __('Order & Width Column', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/column-ordering-devices/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://www.youtube.com/embed/9a4Akh7EFvg',
                tag: 'pro',
                keyword: ['Column Ordering', 'Devices', 'Responsive Column Ordering', 'Elementor Column Ordering', 'Elementor Devices', 'Elementor Responsive Column Ordering'],
            },
            {
                name: 'column_sticky',
                label: __('Sticky Column', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/sticky-column/',
                docUrl: 'https://theplusaddons.com/docs/sticky-column-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/9a4Akh7EFvg',
                tag: 'pro',
                keyword: ['Sticky Column', 'Sticky Sidebar', 'Fixed Column', 'Scrollable Column', 'Sticky Element', 'Floating Column']
            },
        ]
    },
    {
        name: 'plus_effects',
        label: __('Plus Effects', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'plus_adv_shadow',
                label: __('Advanced Shadows', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/multi-box-shadows/',
                docUrl: 'https://theplusaddons.com/docs/advanced-shadows-settings-overview/',
                videoUrl: '',
                tag: 'free',
                keyword: ['Advanced Shadows', 'Shadow Effects', 'Custom Shadow', 'Box Shadow', 'Text Shadow', 'Drop Shadow', 'Layered Shadow', 'Hover Shadow Effects']
            },
            {
                name: 'plus_glass_morphism',
                label: __('Glass Morphism', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/glassmorphism/',
                docUrl: 'https://theplusaddons.com/docs/glassmorphism-effect-in-elementor/',
                videoUrl: '',
                tag: 'free',
                keyword: ['Glassmorphism', 'Glass Effect', 'Frosted Glass Effect']
            },
            {
                name: 'section_scroll_animation',
                label: __('Section Scroll Animation', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/on-scroll-content-animation/',
                docUrl: 'https://theplusaddons.com/docs/section-scroll-animation-overview-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/rwbYhQhuSLI',
                tag: 'pro',
                keyword: ['Section Scroll Animation', 'Scroll Animations', 'Page Scroll Effects', 'Animated Sections', 'Scroll-Triggered Animations']
            },
        ]
    },
    {
        name: 'plus_visibility',
        label: __('Plus Visibility', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'plus_display_rules',
                label: __('Display Condition', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/display-conditions/',
                docUrl: 'https://theplusaddons.com/docs/display-conditions-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/xn9vPYHbogI',
                tag: 'pro',
                setting: [
                    {
                        show: 'yes',
                        type: 'features',
                        title: 'Available Display Conditions Rules',
                        option: [
                            {
                                'name': 'Login Status',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'User Role',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'Operating System',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'Browser',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'Location',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'Date And Time',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'Single Page',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'Archive Page',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'Language',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'URL',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'Short Code',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'Woo Commerce',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'Toolset',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'PODS',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'Jet Engine',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                            {
                                'name': 'Easy Digital Downloads',
                                'url': 'https://theplusaddons.com/plus-extras/elementor-display-conditions/',
                                'tooltip': '#'
                            },
                        ],
                    }
                ],
                keyword: ['Display Conditions', 'Visibility Rules', 'Conditional Visibility', 'User-Role Condition', 'Date/Time Rule', 'Visitor Login Rule', 'URL-Based Condition', 'Language-Based Condition', 'Archive Page Rule', 'Single Page Rule', 'WooCommerce Cart Condition']
            },
            {
                name: 'plus_event_tracker',
                label: __('Event Tracker', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/ga4-event-tracker/',
                docUrl: 'https://theplusaddons.com/docs/event-tracker-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/9a4Akh7EFvg',
                tag: 'pro',
                keyword: ['FB & Google Event Tracker', 'Facebook and Google Event Tracker', 'Event Tracker for Facebook and Google', 'Facebook and Google Analytics', 'Event Tracking for Facebook and Google', 'Facebook Pixel and Google Analytics Integration', 'Elementor FB & Google Event Tracker', 'The Plus Addons FB & Google Event Tracker'],
            },
        ]
    },
    {
        name: 'plus_extras',
        label: __('Plus Extras', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'plus_continuous_animation',
                label: __('Continuous Animation', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/continuous-effects/',
                docUrl: 'https://theplusaddons.com/docs/global-continuous-animation-widget-in-elementor/',
                videoUrl: '',
                tag: 'pro',
                keyword: ['Continuous Animation', 'Floating Effect', 'Continuous Loop Animation', 'Hover Animation', 'Pulse Animation', 'Rotating Animation']
            },
            {
                name: 'plus_magic_scroll',
                label: __('Magic Scroll', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/magic-scroll-integration/',
                docUrl: 'https://theplusaddons.com/docs/magic-scroll-effect-in-elementor/',
                videoUrl: '',
                tag: 'pro',
                keyword: ['Magic Scroll', 'Scroll Animation', 'Scroll Magic', 'Scale Animation']
            },
            {
                name: 'plus_mouse_move_parallax',
                label: __('Mouse Move Parallax', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/global-mouse-hover-parallax/',
                docUrl: 'https://theplusaddons.com/docs/mouse-cursor-parallax-effects-in-elementor/',
                videoUrl: '',
                tag: 'pro',
                keyword: ['Mouse Move Parallax', 'Hover Parallax Effect', 'Mouse Move Animation']
            },
            {
                name: 'plus_overlay_effect',
                label: __('Overlay Special Effect', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/special-overlay-color/',
                docUrl: 'https://theplusaddons.com/docs/swiper-color-overlay-effects-in-elementor/',
                videoUrl: '',
                tag: 'pro',
                keyword: ['Overlay', 'Effect', 'Overlay Special Effect'],
            },
            {
                name: 'plus_tilt_parallax',
                label: __('Tilt 3D Parallax', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/global-mouse-hover-parallax/#3d-effects',
                docUrl: 'https://theplusaddons.com/docs/3d-tilt-parallax-effects-in-elementor/',
                videoUrl: 'https://youtu.be/rVRjwbK1t3E',
                tag: 'pro',
                keyword: ['3D Tilt', '3D Tilt Effect', 'Mouse Hover Tilt', 'Tilt Effect', 'Tilt Animation']
            },
            {
                name: 'plus_tooltip',
                label: __('Tooltip', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-extras/global-tooltips/',
                docUrl: 'https://theplusaddons.com/docs/global-tooltips-settings-overview/',
                videoUrl: '',
                tag: 'pro',
                keyword: ['Tooltip', 'Tooltip Content', 'Interactive Tooltip', 'Advanced Tooltip']
            },
        ]
    },
];

const plus_extension = [
    {
        name: 'nexter_extension',
        label: __('Nexter Extension', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'admin_role_switcher',
                label: __('Admin Role Switcher', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/docs/view-admin-pages-site-as-non-administrator-in-wordpress/',
                videoUrl: '',
                tag: 'free',
                category_url: 'page=nexter_welcome#/utilities',
                keyword: ['Admin', 'role', 'Admin Role'],
            },
            {
                name: 'advanced_performance',
                label: __('Advanced Performance', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/docs/nexter-advance-performance-options-explained/',
                videoUrl: '',
                tag: 'free',
                category_url: 'page=nexter_welcome#/performance',
                keyword: ['Advanced Performance', 'Disable Comments', 'Disable Image Sizes', 'Register Custom Image Sizes', 'Disable Icons', 'Google Fonts'],
            },
            {
                name: 'branded_wp_admin',
                label: __('Branded WP Admin', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/docs/white-label-wordpress-wp-admin-login-page/',
                videoUrl: '',
                tag: 'pro',
                category_url: 'page=nexter_welcome#/admin_interface',
                keyword: ['Branded WP Admin', 'WordPress admin branding', 'White label dashboar', 'Customize admin panel'],
            },
            {
                name: 'code_snippets',
                label: __('Code Snippets', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/docs/add-code-snippets-in-wordpress/',
                videoUrl: '',
                tag: 'free',
                category_url: 'page=nexter_welcome#/code_snippets',
                keyword: ['Code Snippets', 'HTML', 'CSS', 'JS', 'PHP', 'Code Snippets', 'WPCode'],
            },
            {
                name: 'custom_font_upload',
                label: __('Custom Font Upload', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/docs/upload-custom-fonts-wordpress/',
                videoUrl: '',
                tag: 'free',
                category_url: 'page=nexter_welcome#/utilities',
                keyword: ['Custom Font Upload', 'Upload fonts WordPress', 'Custom fonts plugin', 'WordPress font tool'],
            },
            {
                name: 'custom_login_url',
                label: __('Custom Login URL', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/docs/change-wordpress-admin-login-url-path/',
                videoUrl: '',
                tag: 'free',
                category_url: 'page=nexter_welcome#/security',
                keyword: ['Custom Login URL', 'Custom login WordPress', 'Change login URL', 'Secure login page'],
            },
            {
                name: 'duplicate_post',
                label: __('Duplicate Post', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/docs/duplicate-post-pages-cpt-products-at-bulk-in-wordpress/',
                videoUrl: '',
                tag: 'free',
                category_url: 'page=nexter_welcome#/utilities',
                keyword: ['Duplicate post', 'Clone post page', 'bulk copy'],
            },
            {
                name: 'elementor_adfree',
                label: __('Elementor AdFree', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/docs/hide-elementor-banners/',
                videoUrl: '',
                tag: 'free',
                category_url: 'page=nexter_welcome#/admin_interface',
                keyword: ['elementor', 'ad', 'adfree'],
            },
            {
                name: 'image_upload_optimize',
                label: __('Image Upload Optimize', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/docs/use-image-upload-optimize/',
                videoUrl: '',
                tag: 'Freemium',
                category_url: 'page=nexter_welcome#/performance',
                keyword: ['image', 'optimize', 'photo', 'upload'],
            },
            {
                name: 'limit_login_attempt',
                label: __('Limit Login Attempts', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/docs/limit-login-attempts-in-wordpress/',
                videoUrl: '',
                tag: 'Freemium',
                category_url: 'page=nexter_welcome#/security',
                keyword: ['login', 'wp', 'wp login attempts'],
            },
            {
                name: 'nexter_captcha',
                label: __('CAPTCHA', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/help/nexter-extension/setup-captcha-in-wordpress/',
                videoUrl: '',
                tag: 'free',
                category_url: 'page=nexter_welcome#/security',
                keyword: ['captcha', 'google captcha'],
            },
            {
                name: 'replace_text_url',
                label: __('Replace Text & URL', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/docs/change-url-in-a-wordpress-website/',
                videoUrl: '',
                tag: 'free',
                category_url: 'page=nexter_welcome#/utilities',
                keyword: ['Replace Text & URL', 'Replace text WordPress', 'Bulk URL changer', 'WordPress text editor'],
            },
            {
                name: 'smtp_email',
                label: __('SMTP Email', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/help/nexter-extension/setup-smtp-in-wordpress/',
                videoUrl: '',
                tag: 'free',
                category_url: 'page=nexter_welcome#/utilities',
                keyword: ['smtp', 'Custom login WordPress', 'Change login URL', 'Secure login page'],
            },
            {
                name: 'theme_builder',
                label: __('Theme Builder', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/docs/nexter-theme-builder-explained/',
                videoUrl: '',
                tag: 'free',
                category_url: 'post_type=nxt_builder',
                keyword: ['Theme Builder', 'Theme Builder for Elementorr', 'Archive', 'Single', 'Header', 'Footer', 'Coming Soon'],
            },
            {
                name: 'wp_debug_mode',
                label: __('WP Debug Mode', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://nexterwp.com/docs/enable-debug-mode-in-wordpress/',
                videoUrl: '',
                tag: 'free',
                category_url: 'page=nexter_welcome#/utilities',
                keyword: ['debug', 'wp', 'Wp Debug Mode'],
            },
        ],
    }
]

export default { widgetListExtra, plus_extension };