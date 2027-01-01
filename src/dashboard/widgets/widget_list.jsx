import { __ } from '@wordpress/i18n';

const widgetList = [
    {
        name: 'essential_widgets',
        label: __('Essential', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'tp_accordion',
                label: __('Accordion', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/accordion/',
                docUrl: 'https://theplusaddons.com/docs/elementor-accordion-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/9wy4Pgs_WcU',
                tag: 'freemium',
                status: 'update',
                pro_status: 'update',
                checked: true,
                keyword: ['Accordion', 'FAQ', 'Content Accordion', 'Collapsible Content', 'Expandable Content', 'Horizontal Accordion', 'Hover Accordion', 'Autoplay Accordion', 'Accordion Search', 'Accordion Pagination', 'Accordion Toggle', 'Animated Accordion', 'SEO Schema Accordion', 'Multi-Section Accordion', 'Foldable Content']
            },
            {
                name: 'tp_age_gate',
                label: __('Age Gate', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/age-gate-verification/',
                docUrl: 'https://theplusaddons.com/docs/age-gate-widget-settings-overview/',
                videoUrl: 'https://youtu.be/L7-Kq4Er7Ps',
                tag: 'free',
                keyword: ['Age Verification', 'Birthdate Verification', 'Age Restriction', '18+ Verification', 'Adult Content Lock', 'Age Popup', 'Age Restricted Content', 'Minimum Age Limit']
            },
            {
                name: 'tp_cookie_notice',
                label: __('Cookie Notice', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: '#',
                tag: 'free',
                checked: false,
                keyword: ['Cookie Notice', 'Cookie Banner', 'Cookie Bar', 'Cookie Consent', 'Cookie Popup', 'Consent Banner', 'GDPR Notice', 'CCPA Notice', 'Privacy Notice', 'Accept Cookies', 'Opt-In Consent', 'WP Consent API']
            },
            {
                name: 'tp_audio_player',
                label: __('Audio Player', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/audio-player/',
                docUrl: 'https://theplusaddons.com/docs/audio-player-in-elementor-for-mp3-music-podcast/',
                videoUrl: 'https://www.youtube.com/embed/TUNSQWJozfk',
                tag: 'pro',
                // pro_status: 'update',
                checked: false,
                keyword: ['Audio Player', 'Music Player', 'Sound Player', 'Media Player', 'MP3 Player', 'Podcast Player', 'Audio Widget', 'Music Widget', 'Sound Widget', 'Media Widget', 'MP3 Widget', 'Podcast Widget']
            },
            {
                name: 'tp_blockquote',
                label: __('Blockquote', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/blockquote/',
                docUrl: 'https://theplusaddons.com/docs/blockquote-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/Ma7YtFHXIrs',
                tag: 'free',
                checked: false,
                keyword: ['Blockquote', 'Quote Box', 'Author Quote', 'Text Quote', 'Quote', 'Content Quote']
            },
            {
                name: 'tp_button',
                label: __('Button', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/free-buttons/',
                docUrl: 'https://theplusaddons.com/docs/button-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/cuxzApRULv8',
                tag: 'free',
                checked: true,
                keyword: ['Button', 'CTA Button', 'Hover-Text Button', 'Icon Button', 'Tooltip Button', 'Parallax Button', 'Continuous Animation Button', 'Shake Animation Button', 'Full-Width Button', 'Scroll-Animation Button']
            },
            {
                name: 'tp_breadcrumbs_bar',
                label: __('Breadcrumbs Bar', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/breadcrumbs-bar/',
                docUrl: 'https://theplusaddons.com/docs/breadcrumbs-bar-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/Bzbl0LmNZ1s',
                tag: 'free',
                checked: false,
                keyword: ['Breadcrumb', 'Breadcrumb Navigation', 'Breadcrumb Trail', 'SEO Breadcrumb', 'Full-Width Breadcrumb', 'Home Icon Breadcrumb', 'Responsive Breadcrumb', 'Navigation Path']
            },
            {
                name: 'tp_chart',
                label: __('Chart', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/advanced-charts/',
                docUrl: 'https://theplusaddons.com/docs/chart-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/2kDLRWNj3r8',
                tag: 'pro',
                checked: false,
                setting: [
                    {
                        show: 'yes',
                        type: 'features',
                        option: [
                            {
                                'name': __('Get Data From Google Sheet', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/widgets/elementor-advanced-charts/',
                            },
                            {
                                'name': __('Get Data From CSV', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/widgets/elementor-advanced-charts/',
                            },
                            {
                                'name': __('Line', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/widgets/elementor-advanced-charts/',
                            },
                            {
                                'name': __('Bar', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/widgets/elementor-advanced-charts/',
                            },
                            {
                                'name': __('Radar', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/widgets/elementor-advanced-charts/',
                            },
                            {
                                'name': __('Doughnut & Pie', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/widgets/elementor-advanced-charts/',
                            },
                            {
                                'name': __('Bubble', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/widgets/elementor-advanced-charts/',
                            },
                            {
                                'name': __('Polar Area', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/widgets/elementor-advanced-charts/',
                            },
                        ],
                    }
                ],
                keyword: ['Chart', 'Line Chart', 'Bar Chart', 'Radar Chart', 'Doughnut Chart', 'Pie Chart', 'Polar Area Chart', 'Bubble Chart', 'CSV Chart', 'Google Sheets Chart', 'Animated Chart', 'Chart Tooltip', 'Responsive Chart', 'Interactive Chart']
            },
            {
                name: 'tp_countdown',
                label: __('Count Down', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/countdown-timer/',
                docUrl: 'https://theplusaddons.com/docs/countdown-widget-overview-in-elmentor/',
                videoUrl: 'https://www.youtube.com/embed/6gB--xqBLUE',
                tag: 'freemium',
                checked: false,
                keyword: ['Countdown Timer', 'Scarcity Countdown', 'Evergreen Countdown', 'Fake-Number Counter', 'Content Swap Timer', 'WooCommerce Timer', 'FOMO Countdown', 'Inline Countdown', 'Marketing Countdown Timer', 'Urgency Countdown', 'Event Countdown', 'Offer Countdown']
            },
            {
                name: 'tp_coupon_code',
                label: __('Coupon Code', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/coupon-code/',
                docUrl: 'https://theplusaddons.com/docs/coupon-code-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/XIFS3qq-q-s',
                tag: 'pro',
                checked: false,
                keyword: ['Coupon Code', 'Peel Coupon', 'Scratch Coupon', 'Slide-Out Coupon', 'Masked Link Coupon', 'Popup Coupon', 'Redirect Coupon', 'Dynamic Coupon Listing', 'Discount Code', 'Promotional Coupon', 'Discount Coupon']
            },
            {
                name: 'tp_carousel_anything',
                label: __('Carousel Anything', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/carousel-slider/',
                docUrl: 'https://theplusaddons.com/docs/carousel-anything-elementor-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/yszLgc0TJPA',
                tag: 'freemium',
                checked: false,
                keyword: ['Carousel Anything', 'Template Carousel', 'Vertical Carousel', 'Infinite Loop Slider', 'Multi-Column Carousel', 'Autoplay Carousel', 'Draggable Slider', 'Horizontal Carousel', 'Slider', 'Autoplay Slideshow', 'Slideshow', 'Mousewheel Slider']
            },
            {
                name: 'tp_dynamic_categories',
                label: __('Dynamic Categories', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-listing/dynamic-category/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://www.youtube.com/embed/Atp_gVyWko8',
                tag: 'freemium',
                checked: false,
                keyword: ['Dynamic Categories', 'Category Listing', 'Taxonomy Listing', 'Taxonomy Grid', 'Category Carousel', 'Taxonomy Carousel', 'Category Masonry Layout', 'Category Metro Layout']
            },
            {
                name: 'tp_dark_mode',
                label: __('Dark Mode', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/dark-mode-switcher/',
                docUrl: 'https://theplusaddons.com/docs/dark-mode-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/HY5KlYuWP5k',
                tag: 'free',
                checked: false,
                keyword: ['Dark Mode Toggle', 'Night Mode Switcher', 'Mix Blend Dark Mode', 'Global Color Dark Theme', 'Dark Theme', 'Night Theme']
            },
            {
                name: 'tp_heading_title',
                label: __('Heading Title', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/heading-titles/',
                docUrl: 'https://theplusaddons.com/docs/heading-title-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/OcJUA6gL_0Q',
                tag: 'free',
                checked: true,
                keyword: ['Heading Title', 'Styled Heading', 'Animated Heading', 'Split Title', 'Split Heading', 'Prefix Title', 'Postfix Title', 'Subtitle Heading', 'Extra Title']
            },
            {
                name: 'tp_info_box',
                label: __('Info Box', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/info-box/',
                docUrl: 'https://theplusaddons.com/docs/info-box-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/wcnlT5JE0vM',
                tag: 'freemium',
                checked: true,
                keyword: ['Info Box', 'Infobox Layout', 'Info Box Carousel', 'Info Box Listing', 'Animated Info Box', 'Lottie Info Box', 'SVG Info Box', 'Linked Info Box', 'Icon Info Box', 'Image Info Box']
            },
            {
                name: 'tp_icon',
                label: __('Icon', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/custom-icons/',
                docUrl: '#',
                videoUrl: '',
                tag: 'free',
                checked: false,
                status: 'new',
                keyword: ['Social Sharing', 'Share Buttons', 'Social Media Sharing', 'Social Icons', 'Social Share', 'Social Share Buttons', 'Share Widget', 'Share Icons', 'Share Buttons Widget']
            },
            {
                name: 'tp_messagebox',
                label: __('Message Box', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/message-box/',
                docUrl: 'https://theplusaddons.com/docs/message-box-settings-overview/',
                videoUrl: 'https://youtu.be/yEdMsJiC7Js',
                tag: 'free',
                checked: false,
                keyword: ['Message Box', 'Alert Box', 'Notification Box', 'Info Box', 'Callout Box', 'Warning Box', 'Success Box', 'Error Box', 'Message Widget', 'Alert Widget', 'Notification Widget', 'Info Widget', 'Callout Widget', 'Warning Widget', 'Success Widget', 'Error Widget']
            },
            {
                name: 'tp_navigation_menu',
                label: __('Navigation Menu', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/header-builder/navigation-menu/',
                docUrl: 'https://theplusaddons.com/docs/navigation-menu-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/ozRGPdEu9qQ',
                tag: 'pro',
                checked: false,
                setting: [
                    {
                        show: 'yes',
                        type: 'swicher',
                        key: 'tp_swicher',
                        discription: __('We recommend using Repeater Mode to build your Mega Menu content for better flexibility and control. You can safely disable the older post type method if you’re switching to Repeater Mode.', 'the-plus-addons-for-elementor-page-builder'),
                        option: [
                            {
                                'name': __('Disable Plus Mega Menu Post Type', 'the-plus-addons-for-elementor-page-builder'),
                                'tag': __('pro', 'the-plus-addons-for-elementor-page-builder'),
                                'key': 'tp_mega_menu',
                            },
                        ],
                    }
                ],
                keyword: ['Navigation Menu', 'Horizontal Menu', 'Vertical Menu', 'Mega Menu', 'Sticky Menu', 'Mobile Navigation', 'Toggle Menu', 'Menu Hover Effect', 'Repeater Menu', 'Sticky Mobile Menu', 'Responsive Menu', 'Off Canvas Menu', 'Swiper Menu', 'Hamburger Menu', 'Fullwidth Menu', 'Dropdown Menu', 'Custom Menu', 'Mobile-Friendly Menu']
            },
            {
                name: 'tp_number_counter',
                label: __('Number Counter', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/number-counter/',
                docUrl: 'https://theplusaddons.com/docs/number-counter-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/QdlEv0BTkRc',
                tag: 'freemium',
                checked: true,
                keyword: ['Number Counter', 'Animated Counter', 'Milestone Counter', 'Counter Widget', 'Number Animation', 'Statistics Counter', 'Counter Animation', 'Count-Up Widget', 'KPI Counter', 'Live Counter']
            },
            {
                name: 'tp_progress_bar',
                label: __('Progress Bar', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/progress-bar/',
                docUrl: 'https://theplusaddons.com/docs/progress-bar-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/01purtRY770',
                tag: 'free',
                checked: true,
                keyword: ['Progress Bar', 'Circle Progress Bar', 'Linear Progress Bar', 'Animated Progress Bar', 'Lottie Progress Bar', 'Percentage Counter', 'Progress Indicator', 'Skill Meter', 'Percentage Progress Indicator', 'Goal Tracker Bar', 'Pie Progress', 'Bar Chart Progress']
            },
            {
                name: 'tp_pricing_list',
                label: __('Pricing List', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/price-list/',
                docUrl: 'https://theplusaddons.com/docs/add-a-pricing-list-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/0zSX-ovDcwM',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['pricing list', 'price list', 'price table', 'pricing table', 'pricing widget', 'price widget', 'pricing element', 'price element', 'pricing addon', 'price addon', 'pricing module', 'price module']
            },
            {
                name: 'tp_post_title',
                label: __('Post Title', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/blog-builder/post-title/',
                docUrl: 'https://theplusaddons.com/docs/customize-post-comments-in-elementor-blog-post/',
                videoUrl: 'https://youtu.be/sU-gLRCZnLs',
                tag: 'free',
                checked: false,
                // status: 'update',
                // pro_status: 'update',
                keyword: ['Post Title', 'Dynamic Title', 'Post Heading', 'Blog Title']
            },
            {
                name: 'tp_pricing_table',
                label: __('Pricing Table', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/pricing-table/',
                docUrl: 'https://theplusaddons.com/docs/add-a-pricing-table-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/9V0E9mFmaro',
                tag: 'freemium',
                checked: true,
                keyword: ['Pricing List', 'Menu Price List', 'Modern Pricing List', 'Food Menu', 'Menu List', 'Flip-Box Pricing']
            },
            {
                name: 'tp_protected_content',
                label: __('Protected Content', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/protected-content/',
                docUrl: 'https://theplusaddons.com/docs/protected-content-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/Nrw2nK8PvQs',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Protected Content', 'Content Restriction', 'Content Protection', 'Password Protected Content', 'Multi-Password Protection', 'Role-Based Access', 'User Role Restriction', 'Content Lock']
            },
            {
                name: 'tp_post_content',
                label: __('Post Content', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/blog-builder/post-content/',
                docUrl: 'https://theplusaddons.com/docs/customize-post-content-in-elementor-blog-post/',
                videoUrl: 'https://youtu.be/sU-gLRCZnLs',
                tag: 'free',
                checked: false,
                keyword: ['Post Content', 'Blog Content', 'Dynamic Post Content', 'Post Excerpt']
            },
            {
                name: 'tp_post_featured_image',
                label: __('Post Featured Image', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/blog-builder/post-featured-image/',
                docUrl: 'https://theplusaddons.com/docs/show-post-featured-image-in-elementor-blog-post/',
                videoUrl: 'https://youtu.be/sU-gLRCZnLs',
                tag: 'free',
                checked: false,
                // status: 'update',
                // pro_status: 'update',
                keyword: ['Post Featured Image', 'Featured Image', 'Image Widget', 'Image Gallery', 'Image Slider', 'Image Carousel', 'Image Grid', 'Image Showcase', 'Image Viewer', 'Image Display', 'Image Preview', 'Image Thumbnail', 'Image Container', 'Image Box', 'Image Block', 'Image Frame', 'Image Holder', 'Image Wrapper', 'Image Placeholder', 'Image Slider Widget', 'Image Carousel Widget', 'Image Grid Widget', 'Image Showcase Widget', 'Image Viewer Widget', 'Image Display Widget', 'Image Preview Widget', 'Image Thumbnail Widget', 'Image Container Widget', 'Image Box Widget', 'Image Block']
            },
            {
                name: 'tp_pre_loader',
                label: __('Pre Loader', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/preloader-and-page-transition/',
                docUrl: 'https://theplusaddons.com/docs/preloader-elementor-widget-settings-overview/',
                videoUrl: 'https://youtu.be/pi5i45p8sxc',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Preloader', 'Page Loader', 'Page Loader Animation', 'Lottie Preloader', 'Image Preloader', 'Icon Preloader', 'Text Preloader', 'Progress Bar Preloader', 'Multiple Preloaders', 'Page Transition', 'Custom Preloader', 'Loading Animations']
            },
            {
                name: 'tp_post_navigation',
                label: __('Post Prev/Next', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/blog-builder/post-navigation/',
                docUrl: 'https://theplusaddons.com/docs/add-post-next-previous-button-in-elementor-blog-post/',
                videoUrl: 'https://youtu.be/sU-gLRCZnLs',
                tag: 'free',
                checked: false,
                // status: 'update',
                // pro_status: 'update',
                keyword: ['Post Navigation', 'Blog Post Nav', 'Prev Next Buttons', 'Post Prev Next', 'Blog Post Navigation', 'Next Post Button', 'Previous Post Button', 'Blog Navigation Buttons']
            },
            {
                name: 'tp_post_author',
                label: __('Post Author', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/blog-builder/post-author/',
                docUrl: 'https://theplusaddons.com/docs/add-post-author-box-in-elementor-blog-post/',
                videoUrl: 'https://youtu.be/sU-gLRCZnLs',
                tag: 'free',
                checked: false,
                keyword: ['Post Author Box', 'Author Bio', 'Author Information', 'Post Author Profile', 'Blog Author Details', 'Author Image', 'Author Name', 'Author Social Links', 'Customized Author Box', 'Author Info', 'Blog Post Author', 'Author Box']
            },
            {
                name: 'tp_post_comment',
                label: __('Post Comment', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/blog-builder/post-comment/',
                docUrl: 'https://theplusaddons.com/docs/customize-post-comments-in-elementor-blog-post/',
                videoUrl: 'https://youtu.be/sU-gLRCZnLs',
                tag: 'free',
                checked: false,
                keyword: ['Post Comment', 'Comment Section', 'Blog Comments', 'User Feedback', 'Comment Form']
            },
            {
                name: 'tp_post_meta',
                label: __('Post Meta', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/blog-builder/post-meta/',
                docUrl: 'https://theplusaddons.com/docs/add-post-meta-in-elementor-blog-post/',
                videoUrl: 'https://youtu.be/sU-gLRCZnLs',
                tag: 'free',
                checked: false,
                keyword: ['Post Content', 'Blog Content', 'Dynamic Post Content', 'Post Excerpt']
            },
            {
                name: 'tp_row_background',
                label: __('Row Background', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/section-background/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://www.youtube.com/embed/2uIMQCIfjlM',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Multi-Layer Background', 'Three-Layer Background', 'Parallax Background', 'Animated Color Background', 'Animated Gradient Background', 'Video Background', 'Image Slideshow Background', 'Segmented Background', 'On-Scroll Background', 'Creative Background Effects', 'Particle Background', 'Moving Image Background', 'Background Overlay', 'Magic Scroll Background']
            },
            {
                name: 'tp_style_list',
                label: __('Stylish List', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/stylish-list/',
                docUrl: 'https://theplusaddons.com/docs/style-lists-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/mQuR6xN097w',
                tag: 'freemium',
                checked: false,
                keyword: ['Stylist List', 'Stylist Widget', 'Stylist', 'Stylist Addon', 'Stylist Plus Addon', 'Stylist Plugin', 'Elementor Stylist', 'Elementor Stylist List', 'Elementor Stylist Widget', 'Elementor Stylist Addon', 'Elementor Stylist Plus Addon', 'Elementor Stylist Plugin']
            },
            {
                name: 'tp_syntax_highlighter',
                label: __('Syntax Highlighter', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/syntax-code-highlighter/',
                docUrl: 'https://theplusaddons.com/docs/syntax-highlighter-settings-overview/',
                videoUrl: '',
                tag: 'DEPRECATED',
                checked: false,
                keyword: ['Syntax Highlighter', 'Code Highlighter', 'Code Syntax Highlighter', 'Highlight Code']
            },
            {
                name: 'tp_site_logo',
                label: __('Site Logo', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/header-builder/site-logo-for-elementor/',
                docUrl: 'https://theplusaddons.com/docs/site-logo-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/96Wh1AEKNtU',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Site Logo', 'Site Logo Uploader', 'Custom Logo', 'Sticky Header Logo', 'Logo Change on Hover', 'Interactive Logo', 'Custom Logo Link', 'Dual Logo']
            },
            {
                name: 'tp_table',
                label: __('Table', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/data-tables/',
                docUrl: 'https://theplusaddons.com/docs/table-elementor-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/CrY7rg_ir8k',
                tag: __('freemium', 'the-plus-addons-for-elementor-page-builder'),
                checked: false,
                setting: [
                    {
                        show: 'yes',
                        type: 'swicher',
                        key: 'tp_swicher',
                        discription: __('Select the options you need for your Table widget, we’ll only load those features and disable the rest to keep things light and fast.', 'the-plus-addons-for-elementor-page-builder'),
                        option: [
                            {
                                'name': __('Google Sheet', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/elementor-builder/header-builder/header-extras/',
                                'tag': __('pro', 'the-plus-addons-for-elementor-page-builder'),
                                'key': 'tp_google_sheet',
                            },
                            {
                                'name': __('CSV', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/elementor-builder/header-builder/header-extras/',
                                'tag': __('pro', 'the-plus-addons-for-elementor-page-builder'),
                                'key': 'tp_csv',
                            },
                            {
                                'name': __('Form Compatibility', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/elementor-builder/header-builder/header-extras/',
                                'tag': __('pro', 'the-plus-addons-for-elementor-page-builder'),
                                'key': 'tp_form',
                            },
                            {
                                'name': __('SQL Query', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/elementor-builder/header-builder/header-extras/',
                                'tag': __('pro', 'the-plus-addons-for-elementor-page-builder'),
                                'key': 'tp_sql_query',
                            },
                        ],
                    }
                ],
                keyword: ['Table', 'Data Table', 'Table Widget', 'Table', 'Table Addon', 'Table Plugin', 'Elementor Table', 'Elementor Data Table', 'Table Design', 'Table Layout']
            },
            {
                name: 'tp_table_content',
                label: __('Table Of Content', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/table-of-contents/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://youtu.be/NWhr5lOm_3Y',
                tag: 'pro',
                checked: false,
                keyword: ['Table of Contents', 'TOC', 'Collapsible Table', 'Sticky Table of Contents', 'Collapsible TOC', 'Sticky TOC', 'Smooth-Scroll TOC', 'Fixed Table of Contents', 'Article Navigation', 'Content Outline']
            },
            {
                name: 'tp_tabs_tours',
                label: __('Tabs/Tours', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/tabs/',
                docUrl: 'https://theplusaddons.com/docs/tabs-tours-elementor-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/6clEoNvxtLY',
                tag: 'freemium',
                checked: true,
                status: 'update',
                pro_status: 'update',
                keyword: ['Tabs Tours', 'Content Tabs', 'Tab Navigation', 'Tab Layout', 'Vertical Tab', 'Horizontal Tab', 'Swipe Tab', 'Autoplay Tabs', 'Hover Tabs', 'Carousel Tab']
            },
            {
                name: 'tp_adv_text_block',
                label: __('Text Block', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/advanced-text-block/',
                docUrl: 'https://theplusaddons.com/docs/advanced-text-block-elementor/',
                videoUrl: 'https://www.youtube.com/embed/SsyUaK_f3pQ',
                tag: 'free',
                checked: true,
                keyword: ['Advanced Text Block', 'Text Block', 'Word Limit Text', 'Character Limit Text', 'Text Ellipsis']
            },
            {
                name: 'tp_google_map',
                label: __('Google Map', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/google-maps/',
                docUrl: 'https://theplusaddons.com/docs/google-maps-elementor-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/NwY-Pt8q-6g',
                tag: 'pro',
                checked: false,
                keyword: ['Google Map', 'Multiple Locations Map', 'Custom Map Marker', 'Multiple Map Markers', 'Map Overlay Content', 'Map Terrain Map', 'Hybrid Map', 'Satellite Map', 'Roadmap']
            },
            {
                name: 'tp_video_player',
                label: __('Video Player', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/video-player/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://www.youtube.com/embed/i3IeWaz0N-k',
                tag: 'free',
                checked: true,
                keyword: ['Video Embed', 'Video Player', 'YouTube Embed', 'Vimeo Video', 'Self‑Hosted Video', 'Sticky Video', 'Video Popup', 'Video Mask', 'Responsive Video Player', 'Video Embedding']
            },
            {
                name: 'tp_wp_login_register',
                label: __('WP Login & Register', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/login-form/',
                docUrl: 'https://theplusaddons.com/docs/create-a-login-register-form-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/-y0tLa7c5sI',
                tag: 'pro',
                checked: false,
                keyword: ['Login Form', 'Registration Form', 'Signup Form', 'WP Login Form', 'WP Registration Form', 'Login Register Form', 'Social Login', 'Password Reset', 'Login Redirect', 'Recaptcha Signup', 'Facebook Login', 'Google Login', 'Mailchimp Subscribe', 'User Registration Form', 'User Login Form']
            },
        ]
    },
    {
        name: 'advanced_widgets',
        label: __('Advanced', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'tp_header_extras',
                label: __('Header Meta Content', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/header-builder/header-extras/',
                docUrl: 'https://theplusaddons.com/docs/header-meta-content-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/96Wh1AEKNtU',
                tag: 'freemium',
                checked: false,
                setting: [
                    {
                        show: 'yes',
                        type: 'features',
                        option: [
                            {
                                'name': __('Search Bar', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/elementor-builder/header-builder/header-extras/',
                            },
                            {
                                'name': __('Toggle Bar', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/elementor-builder/header-builder/header-extras/',
                            },
                            {
                                'name': __('Language Switcher', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/elementor-builder/header-builder/header-extras/',
                            },
                            {
                                'name': __('Music', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/elementor-builder/header-builder/header-extras/',
                            },
                            {
                                'name': __('Mini Cart', 'the-plus-addons-for-elementor-page-builder'),
                                'url': 'https://theplusaddons.com/elementor-builder/header-builder/header-extras/',
                            },

                        ],
                    }
                ],
                keyword: ['Header extras', 'mini Cart', 'Elementor header extras', 'Elementor addon', 'The Plus Addons for Elementor', 'Search bar', 'Search widget', 'language switcher', 'Toggle bar', 'Music player']
            },
            {
                name: 'tp_horizontal_scroll_advance',
                label: __('Horizontal Scroll', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/horizontal-scroll/',
                docUrl: 'https://theplusaddons.com/docs/horizontal-scroll-elementor-widget-settings-overview/',
                videoUrl: '',
                tag: 'pro',
                checked: false,
                status: 'popular',
                pro_status: 'popular',
                keyword: ['Horizontal Scroll', 'Horizontal Page Scroll', 'Scroll-Effect Section', 'Background Transition Scroll', 'RTL Horizontal Scroll', 'Full-Slide Scroll']
            },
            {
                name: 'tp_image_factory',
                label: __('Creative Image', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/creative-images/',
                docUrl: 'https://theplusaddons.com/docs/creative-image-widget/',
                videoUrl: 'https://www.youtube.com/embed/NAxYbZgGwmU',
                tag: 'pro',
                checked: false,
                keyword: ['Creative Image', 'Scroll Reveal Image', 'Image Mask', 'Parallax Image', 'Mouse-Move Parallax', 'Magic Scroll Image', 'Tooltip Image', '3D Tilt Image', 'Continuous Animation Image', 'Overlay Effect Image', 'Animated Image']
            },
            {
                name: 'tp_mobile_menu',
                label: __('Mobile Menu', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/header-builder/mobile-menu/',
                docUrl: 'https://theplusaddons.com/docs/mobile-menu-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/PDXbtRsYwGE',
                tag: 'pro',
                checked: false,
                keyword: ['Mobile Menu', 'Off-Canvas Menu', 'Swiper Menu', 'Split Mobile Menu', 'Fixed Bottom Menu', 'Sticky Mobile Nav', 'Extra Toggle Bar', 'Slide-Out Menu']
            },
            {
                name: 'tp_navigation_menu_lite',
                label: __('Navigation Menu Lite', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/header-builder/',
                docUrl: 'https://theplusaddons.com/docs/navigation-menu-lite-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/ozRGPdEu9qQ',
                tag: 'free',
                checked: false,
                keyword: ['Navigation Menu', 'Horizontal Menu', 'Vertical Menu', 'Mobile Menu', 'Responsive Navigation', 'Custom Navigation', 'Horizontal Navigation', 'Vertical Navigation', 'Responsive Mobile Menu', 'Mobile-Friendly Menu', 'Free Menu', 'Dropdown Menu']
            },
            {
                name: 'tp_page_scroll',
                label: __('Page Scroll', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/full-page-scroll/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://www.youtube.com/embed/8An5WSz3TUo',
                tag: 'freemium',
                checked: false,
                // status: 'update',
                // pro_status: 'update',
                keyword: ['Full Page Scroll', 'Vertical Scroll Sections', 'Page Piling', 'Multi-Scroll', 'Horizontal Scrolling Page', 'Scroll-Based Navigation', 'Slide-by-Slide Scrolling', 'Full-Screen Slides', 'Scrolling Transitions', 'Interactive Page Scroll', 'Dot Navigation Scroll', 'Next/Prev Scrolling', 'Smooth Scrolling']
            },
            {
                name: 'tp_scroll_sequence',
                label: __('Scroll Sequence', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/image-scroll-sequence/',
                docUrl: 'https://theplusaddons.com/docs/scroll-sequence-elementor-widget-settings-overview/',
                videoUrl: '',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Scroll Animation', 'Scroll Sequence', 'Image Gallery Animation', 'Dynamic Scroll Effects', 'Interactive Image Sequences', 'Image Sequence Animation', 'Sequence Scrolling']
            },
        ]

    },
    {
        name: 'creative_widgets',
        label: __('Creative', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'tp_advanced_buttons',
                label: __('Advanced Buttons', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/advanced-buttons/',
                docUrl: 'https://theplusaddons.com/docs/add-advanced-buttons-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/BxIrCaIRAE0',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Advanced Button', 'Animated CTA Button', 'Animated Download Button', 'Interactive Button', 'Hover-Effect Button', 'download button']
            },
            {
                name: 'tp_advanced_typography',
                label: __('Advanced Typography', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/advanced-typography/',
                docUrl: 'https://theplusaddons.com/docs/advanced-typography/',
                videoUrl: 'https://www.youtube.com/embed/_zdX4iGcbtA',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Advanced Typography', 'Typography Widget', 'Elementor Typography', 'Custom Typography', 'Typography Options']
            },
            {
                name: 'tp_advertisement_banner',
                label: __('Advertisement Banner', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/banner-widget/',
                docUrl: 'https://theplusaddons.com/docs/add-advertisement-banner-in-elementor-wordpress/',
                videoUrl: 'https://www.youtube.com/embed/ac9R_tQnh1c',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Advertisement Banner', 'Interactive Banner', 'Hover Effects Banner', 'Parallax Banner', 'CTA Banner', 'Promotional Banner', 'Responsive Banner', 'Scrolling Banner Animation', 'Image Banner Widget', 'Animated Banner']
            },
            {
                name: 'tp_shape_divider',
                label: __('Advanced Separators', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/advanced-separators/',
                docUrl: 'https://theplusaddons.com/docs/add-separators-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/REW41xU0aRg',
                tag: 'pro',
                checked: false,
                keyword: ['Animated Divider', 'Horizontal Separator', 'Vertical Separator', 'Shape Divider', 'Responsive Divider', 'Custom Divider', 'Visual Divider', 'Modern Divider', 'Decorative Divider', 'Wave Divider', 'Section Divider', 'Column Divider', 'Advanced Separator']
            },
            {
                name: 'tp_animated_service_boxes',
                label: __('Animated Service Boxes', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/animated-service-boxes/',
                docUrl: 'https://theplusaddons.com/docs/animated-service-boxes/',
                videoUrl: 'https://www.youtube.com/embed/EZDOPlaO_2Y',
                tag: 'pro',
                checked: false,
                keyword: ['Animated Service Boxes', 'Image Accordion', 'Vertical Image Accordion', 'Horizontal Image Accordion', 'Info Banner', 'Lottie Animated Box', 'Expandable Service Box', 'Scroll-Animation Box']
            },
            {
                name: 'tp_heading_animation',
                label: __('Heading Animation', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/heading-animations/',
                docUrl: 'https://theplusaddons.com/docs/add-animated-headings-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/LTgDD_v8ioA',
                tag: 'free',
                checked: false,
                keyword: ['Animated Heading', 'Heading Animation', 'Text Animation Effects', 'Typing Heading', 'Flipping Text', 'Zoom-In Heading', 'Underline Heading Animation', 'Slide-In Heading', 'Bounce Letter Heading', 'Prefix-Postfix Heading', 'Split Text Animation', 'Looping Animated Title']
            },
            {
                name: 'tp_before_after',
                label: __('Before After', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/before-after-slider/',
                docUrl: 'https://theplusaddons.com/docs/add-before-after-image-comparison-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/vi_lRiOeOfc',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Before-After Slider', 'Image Comparison', 'Image Compare', 'Opacity Image Slider']
            },
            {
                name: 'tp_carousel_remote',
                label: __('Carousel Remote', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/carousel-remote-sync/',
                docUrl: 'https://theplusaddons.com/docs/carousel-remote-elementor-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/gSsIVufNAr4',
                tag: 'pro',
                checked: false,
                keyword: ['Carousel Remote', 'Synced Carousel', 'Remote-Control Slider', 'Remote Navigation', 'Next/Prev Controller', 'Dot Pagination Controller', 'Switcher Remote', 'Remote Sync', 'Carousel Navigation']
            },
            {
                name: 'tp_circle_menu',
                label: __('Circle Menu', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/circle-menu/',
                docUrl: 'https://theplusaddons.com/docs/circle-menu/',
                videoUrl: 'https://www.youtube.com/embed/eYdFGdThs6A',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Circle Menu', 'Bubble Menu', 'Circular Nav', 'Circular Navigation', 'Radial Menu', 'Toggle Menu', 'Icon Menu']
            },
            {
                name: 'tp_cascading_image',
                label: __('Cascading Image', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/image-cascading/',
                docUrl: 'https://theplusaddons.com/docs/cascading-image-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/lnPIIOvAWhY',
                tag: 'pro',
                checked: false,
                keyword: ['Cascading Image', 'Layered Image', 'Parallax Image', 'Magic Scroll Image', 'Image Mask', 'Tilt Hover Image', 'Scroll-Animation Image', 'Continuous Animation Image', 'Image Tooltip', 'Image Cascade', 'Multi-Layer Image']
            },
            {
                name: 'tp_draw_svg',
                label: __('Draw SVG', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/draw-animated-svg-icon/',
                docUrl: 'https://theplusaddons.com/docs/draw-svg/',
                videoUrl: 'https://www.youtube.com/embed/mUSu64Y0YoI',
                tag: 'pro',
                checked: false,
                status: 'update',
                pro_status: 'update',
                keyword: ['Draw SVG', 'SVG Animation', 'Custom SVG Animation', 'SVG Path Animation']
            },
            {
                name: 'tp_dynamic_device',
                label: __('Dynamic Device', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/dynamic-device-mockups/',
                docUrl: 'https://theplusaddons.com/docs/dynamic-device-elementor-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/SxLbJhA40WM',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Dynamic Device', 'Device Mockup', 'Responsive Screen Mockup', 'iFrame Mockup', 'Manual Scroll Device', 'Auto-Scroll Device', 'Device Slider', 'Mockup Carousel', 'Scrolling Device Preview', 'Live Website Mockup']
            },
            {
                name: 'tp_flip_box',
                label: __('Flip Box', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/flipbox/',
                docUrl: 'https://theplusaddons.com/docs/add-a-flip-box-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/rbasfNo7K_E',
                tag: 'freemium',
                checked: false,
                keyword: ['Flip Box', 'Horizontal Flip Box', 'Vertical Flip Box', 'Flip Box Carousel', 'Flip-Box Grid', 'Interactive Flip Box', 'Flip Box with Button', 'Animated Flip Box']
            },
            {
                name: 'tp_hotspot',
                label: __('Hotspot', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/hotspots/',
                docUrl: 'https://theplusaddons.com/docs/add-an-elementor-hotspot-on-an-image/',
                videoUrl: 'https://www.youtube.com/embed/Cmp7vk_RKKE',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Hotspot', 'Pin Point', 'Marker', 'Location', 'Pointer', 'Indicator', 'Map', 'Navigation', 'Interactive', 'Clickable', 'Tooltip', 'Information', 'Icon']
            },
            {
                name: 'tp_hovercard',
                label: __('Hover Card', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/hover-card/',
                docUrl: 'https://theplusaddons.com/docs/hover-card-elementor-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/BksYXVaiGk8',
                tag: 'DEPRECATED',
                checked: false,
                keyword: ['Hover Card', 'Interactive Card', 'Animated Hover Card', 'Custom Hover Layout', 'Responsive Hover Card', 'Customizable Card']
            },
            {
                name: 'tp_wp_bodymovin',
                label: __('LottieFiles Animation', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/lottiefiles-animation/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://www.youtube.com/embed/_lnXp8DnNxs',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Lottie Animation', 'Lottie Autoplay', 'Lottie Hover Animation', 'Lottie Scroll Animation', 'Lottie Parallax Effect']
            },
            {
                name: 'tp_smooth_scroll',
                label: __('Smooth Scroll', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/smooth-scroll/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://www.youtube.com/embed/H_RjZfhf9os',
                tag: 'free',
                pro_status: 'update',
                checked: false,
                keyword: ['Smooth Scroll Effect', 'Smooth Scrolling', 'Keyboard Smooth Scrolling', 'Touchpad Smooth Scroll', 'Page Smooth Scroll', 'Scroll Navigation', 'Infinite Scroll', 'Scrolling Effects', 'Scrolling Animation']
            },
            {
                name: 'tp_morphing_layouts',
                label: __('Morphing Layouts', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/morphing-sections/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://www.youtube.com/embed/VDBINvedP2k',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Morphing Backgrounds', 'Background Morphing Effect', 'On Scroll Morphing', 'Morphing Shapes', 'Custom Morphing Shapes', 'SVG Morphing', 'Gradient Morphing', 'Color Morphing', 'Image Morphing', 'Animated Shape Transitions', 'Blob Morphing', 'Fluid Shape Animation']
            },
            {
                name: 'tp_mouse_cursor',
                label: __('Mouse Cursor', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/mouse-cursor/',
                docUrl: 'https://theplusaddons.com/docs/mouse-cursor/',
                videoUrl: 'https://youtu.be/ggEhdsdjxxw',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Custom Cursor', 'Mouse Cursor', 'Mouse Pointer', 'Follow Image Cursor', 'Follow Text Cursor', 'Follow Circle Cursor', 'Blend Cursor', 'Cursor Effects', 'Custom Pointer', 'Animated Mouse Pointer']
            },
            {
                name: 'tp_off_canvas',
                label: __('Popup Builder / Off Canvas', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/popup-builder/',
                docUrl: 'https://theplusaddons.com/docs/popup-builder/',
                videoUrl: 'https://youtu.be/74bj6WcEhiY',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Popup', 'Popup Builder', 'Modal Popup', 'Off-Canvas Popup', 'Slide Popup', 'Corner Box Popup', 'Exit-Intent Popup', 'Page Scroll Popup']
            },
            {
                name: 'tp_process_steps',
                label: __('Process Steps', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/process-steps/',
                docUrl: 'https://theplusaddons.com/docs/add-process-steps-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/3ude_wxrqVo',
                tag: 'freemium',
                checked: false,
                status: 'update',
                pro_status: 'update',
                keyword: ['Process Steps', 'Step-by-Step Flow', 'Horizontal Steps', 'Vertical Steps', 'Numbered Steps', 'Icon Steps', 'Image Steps', 'Lottie Steps', 'Interactive Process Steps', 'Custom Process Steps']
            },
            {
                name: 'tp_scroll_navigation',
                label: __('Scroll Navigation', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/header-builder/one-page-scroll-navigation/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://www.youtube.com/embed/vAg6GNktZTQ',
                tag: 'freemium',
                checked: false,
                keyword: ['Scroll Animation', 'Scroll Sequence', 'Image Gallery Animation', 'Dynamic Scroll Effects', 'Interactive Image Sequences', 'Image Sequence Animation', 'Sequence Scrolling']
            },
            {
                name: 'tp_switcher',
                label: __('Switcher', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/switcher/',
                docUrl: 'https://theplusaddons.com/docs/switcher/',
                videoUrl: 'https://www.youtube.com/embed/nYhVnMnD_UA',
                tag: 'freemium',
                checked: false,
                keyword: ['Switcher', 'Content Toggle', 'Dual Content']
            },
            {
                name: 'tp_timeline',
                label: __('Timeline', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/timeline/',
                docUrl: 'https://theplusaddons.com/docs/add-an-elementor-timeline/',
                videoUrl: 'https://www.youtube.com/embed/9AVvXE-e-IY',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Timeline', 'Event Timeline', 'Milestone Timeline', 'Vertical Timeline', 'Masonry Timeline', 'Responsive Timeline']
            },
            {
                name: 'tp_unfold',
                label: __('Unfold', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/unfold/',
                docUrl: 'https://theplusaddons.com/docs/unfold/',
                videoUrl: 'https://www.youtube.com/embed/EXPgcTuanPA',
                tag: 'pro',
                checked: false,
                status: 'update',
                pro_status: 'update',
                keyword: ['Unfold Section', 'Content Toggle', 'Collapsible Panel', 'Expand Button', 'Read More Section', 'Load More Section']
            },
        ]

    },
    {
        name: 'listing_widgets',
        label: __('Listing', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'tp_blog_listout',
                label: __('Blog Listing', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-listing/blog-post/',
                docUrl: 'https://theplusaddons.com/docs/blog-listing-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/JeCxbLLEqco',
                tag: 'freemium',
                checked: true,
                status: 'update',
                pro_status: 'update',
                keyword: ['Blog Listing', 'Post Listing', 'Post Grid', 'Masonry Blog', 'Metro Blog Layout', 'Post Carousel', 'Post Filter', 'Load More Posts', 'Post Pagination', 'Lazy Load Posts', 'Smart Loop Post', 'Order Posts']
            },
            {
                name: 'tp_clients_listout',
                label: __('Clients Listing', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-listing/client-logos/',
                docUrl: 'https://theplusaddons.com/docs/clients-listing-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/NnqDnjmdREI',
                tag: 'freemium',
                checked: true,
                // status: 'update',
                // pro_status: 'update',
                keyword: ['Client Listing', 'Logo Listing', 'Logo Showcase', 'Logo Carousel', 'Logo Grid', 'Logo Masonry', 'Logo Filter', 'Load More Logos', 'Logo Pagination']
            },
            {
                name: 'tp_dynamic_listing',
                label: __('Dynamic Listing', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-listing/dynamic-listing/',
                docUrl: 'https://theplusaddons.com/docs/dynamic-listing-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/72eMzrHj6P4',
                tag: 'pro',
                checked: false,
                status: 'update',
                pro_status: 'update',
                keyword: ['Dynamic Listing', 'Custom Post Type Listing', 'Custom Post Grid', 'CPT Custom Loop', 'Custom Post Carousel', 'Custom Post Masonry Listing', 'Custom Post Metro Layout', 'Custom Post Filter', 'Custom Post Load More', 'Custom Post Pagination']
            },
            {
                name: 'tp_dynamic_smart_showcase',
                label: __('Dynamic Smart Showcase', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/pluslisting/#plus-magazine-post-styles/',
                docUrl: 'https://theplusaddons.com/docs/dynamic-smart-showcase-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/lGgVQpbmuWg',
                tag: 'pro',
                checked: false,
                keyword: ['Dynamic Smart Showcase', 'Magazine Slider', 'Magazine Filter', 'Post Ticker', 'News Ticker', 'Magazine Layout']
            },
            {
                name: 'tp_gallery_listout',
                label: __('Gallery Listing', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-listing/image-gallery/',
                docUrl: 'https://theplusaddons.com/docs/gallery-listing-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/tw7aIjUKbIk',
                tag: 'freemium',
                checked: false,
                status: 'update',
                pro_status: 'update',
                keyword: ['Gallery Listing', 'Image Gallery', 'Masonry Gallery', 'Metro Gallery', 'Carousel Gallery', 'Filterable Gallery', 'Repeater Gallery', 'ACF Gallery']
            },
            {
                name: 'tp_team_member_listout',
                label: __('Team Member Listing', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-listing/team-members/',
                docUrl: 'https://theplusaddons.com/docs/team-member-listing-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/cf2Ia1vyKZQ',
                tag: 'freemium',
                checked: true,
                keyword: ['Team Member Listing', 'Team Listing', 'Team Profile', 'Team Carousel', 'Team Grid', 'Team Masonry', 'Team Profile Filter', 'Team Bio']
            },
            {
                name: 'tp_testimonial_listout',
                label: __('Testimonial', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-listing/testimonials/',
                docUrl: 'https://theplusaddons.com/docs/testimonial-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/a41vZMh1_oA',
                tag: 'freemium',
                checked: true,
                // status: 'update',
                // pro_status: 'update',
                keyword: ['testimonial', 'listing']
            },
            {
                name: 'tp_search_bar',
                label: __('Search Bar', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/ajax-search-bar/',
                docUrl: 'https://theplusaddons.com/docs/search-bar/',
                videoUrl: 'https://www.youtube.com/embed/6A_HZSfZ5IA',
                tag: 'pro',
                checked: false,
                keyword: ['Ajax Search Bar', 'Live Search Bar', 'Ajax Live Search', 'Search Autocomplete', 'Taxonomy Search', 'CPT Search', 'Product Search', 'Advanced Search', 'Real-Time Search', 'Instant Search', 'Custom Post Type Search', 'Search Suggestions']
            },
            {
                name: 'tp_search_filter',
                label: __('Search Filters', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/woocommerce-builder/ajax-filters/',
                docUrl: 'https://theplusaddons.com/docs/wp-search-filters-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/pO_uo2EFCP0',
                tag: 'pro',
                checked: false,
                status: 'update',
                pro_status: 'update',
                setting: [
                    {
                        show: 'yes',
                        type: 'features',
                        option: [
                            {
                                'name': 'Taxonomy',
                                'url': '#',
                            },
                            {
                                'name': 'ACF Connection',
                                'url': '#',
                            },
                            {
                                'name': 'PODs Connection',
                                'url': '#',
                            },
                            {
                                'name': 'Toolset Connection',
                                'url': '#',
                            },
                            {
                                'name': 'Metabox Connection',
                                'url': '#',
                            },
                            {
                                'name': 'Alphabet Filter',
                                'url': 'https://theplusaddons.com/plus-search-filters/advanced-wp-filters/',
                            },
                            {
                                'name': 'Check Box',
                                'url': 'https://theplusaddons.com/plus-search-filters/advanced-wp-filters/',
                            },
                            {
                                'name': 'Date Picker',
                                'url': 'https://theplusaddons.com/plus-search-filters/advanced-wp-filters/',
                            },
                            {
                                'name': 'Drop Down',
                                'url': 'https://theplusaddons.com/plus-search-filters/advanced-wp-filters/',
                            },
                            {
                                'name': 'Radio Button',
                                'url': 'https://theplusaddons.com/plus-search-filters/advanced-wp-filters/',
                            },
                            {
                                'name': 'Range Slider',
                                'url': 'https://theplusaddons.com/plus-search-filters/advanced-wp-filters/',
                            },
                            {
                                'name': 'Search Source',
                                'url': 'https://theplusaddons.com/plus-search-filters/advanced-wp-filters/',
                            },
                            {
                                'name': 'Tabbing Filter',
                                'url': 'https://theplusaddons.com/plus-search-filters/advanced-wp-filters/',
                            },
                            {
                                'name': 'Auto Complete',
                                'url': 'https://theplusaddons.com/plus-search-filters/advanced-wp-filters/',
                            },
                            {
                                'name': 'Button',
                                'url': '#',
                            },
                            {
                                'name': 'Color',
                                'url': '#',
                            },
                            {
                                'name': 'Image',
                                'url': '#',
                            },
                            {
                                'name': 'Rating',
                                'url': '#',
                            },
                            {
                                'name': 'Filter Tag',
                                'url': '#',
                            },
                            {
                                'name': 'Filter Reset',
                                'url': 'https://theplusaddons.com/plus-search-filters/advanced-wp-filters/',
                            },
                            {
                                'name': 'Search Results',
                                'url': 'https://theplusaddons.com/plus-search-filters/',
                            },
                            {
                                'name': 'Filter Column',
                                'url': '#',
                            },
                        ],
                    }
                ],
                keyword: ['WP Search Filters', 'Live Search Filter', 'Ajax Filters', 'Taxonomy Filter', 'Custom Field Filter', 'Product Attribute Filter', 'Checkbox Filter', 'Radio Filter', 'Range Slider Filter', 'Date Picker Filter', 'Location Filter', 'Alphabet Filter', 'Product Filter']
            },
        ]
    },
    {
        name: 'social_widgets',
        label: __('Social', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'tp_social_embed',
                label: __('Social Embed', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/social-embed/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://youtu.be/MbopAQ85pdg',
                tag: 'free',
                checked: false,
                keyword: ['Social Media Embed', 'Facebook Embed', 'X (Twitter) Embed', 'Instagram Embed', 'YouTube Embed', 'Vimeo Embed', 'Google Maps Embed', 'Social Feed', 'Facebook Comments', 'Facebook Post', 'Facebook Video', 'Facebook Page', 'Facebook Like Button', 'Twitter Profile', 'Instagram Reels', 'YouTube Playlist', 'Google Maps', 'Vimeo Video', 'Tweets', 'Retweet Button', 'Twitter Follow Button', 'Twitter Likes Timeline']
            },
            {
                name: 'tp_social_feed',
                label: __('Social Feed', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/combined-filterable-social-feed/',
                docUrl: 'https://theplusaddons.com/docs/social-feed-elementor-widget/',
                videoUrl: 'https://youtu.be/oiGi2NaEj7o',
                tag: 'pro',
                checked: false,
                setting: [
                    {
                        show: 'yes',
                        type: 'features',
                        option: [
                            {
                                'name': 'Facebook',
                                'url': 'https://theplusaddons.com/widgets/social-feed/facebook-feed/'
                            },
                            {
                                'name': 'Instagram',
                                'url': 'https://theplusaddons.com/widgets/social-feed/instagram-feed/'
                            },
                            {
                                'name': 'Twitter',
                                'url': 'https://theplusaddons.com/widgets/social-feed/twitter-feed/'
                            },
                            {
                                'name': 'YouTube',
                                'url': 'https://theplusaddons.com/widgets/social-feed/youtube-feed/'
                            },
                            {
                                'name': 'Vimeo',
                                'url': 'https://theplusaddons.com/widgets/social-feed/vimeo-feed/'
                            },
                            {
                                'name': 'WP RSS Feed',
                                'url': 'https://theplusaddons.com/elementor-widget/rss-feed/'
                            },
                        ],
                    }
                ],
                keyword: ['Social Feed', 'Live Social Feed', 'Instagram Feed', 'Facebook Feed', 'X (Twitter) Feed', 'YouTube Feed', 'Vimeo Feed', 'RSS Feed', 'Multi-Platform Social Feed', 'Social Feed Carousel', 'Masonry Social Feed', 'Grid Social Feed', 'Social Media Wall']
            },
            {
                name: 'tp_social_icon',
                label: __('Social Icon', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/social-icons/',
                docUrl: 'https://theplusaddons.com/docs/add-social-media-icons-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/exz4Ahc-KeA',
                tag: 'freemium',
                checked: true,
                keyword: ['Social Icons', 'Tooltip Social Icon', 'Animated Social Icon', 'Parallax Social Icon', 'Custom Social Links', 'Vertical Icon Layout', 'Horizontal Icon Layout']
            },
            {
                name: 'tp_social_reviews',
                label: __('Social Reviews', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/social-reviews-badges/',
                docUrl: 'https://theplusaddons.com/docs/social-review/',
                videoUrl: 'https://youtu.be/9HiV2h_z_oM',
                tag: 'pro',
                checked: false,
                setting: [
                    {
                        show: 'yes',
                        type: 'features',
                        option: [
                            {
                                'name': 'Facebook',
                                'url': 'https://theplusaddons.com/widgets/social-reviews/facebook-reviews/',
                            },
                            {
                                'name': 'Google',
                                'url': 'https://theplusaddons.com/widgets/social-reviews/google-reviews/'
                            },
                            {
                                'name': 'Manual',
                                'url': '#',
                            },
                        ],
                    }
                ],
                keyword: ['Social Reviews', 'Facebook Reviews', 'Google Reviews', 'Manual Reviews', 'Review Badge', 'Review Carousel', 'Review Grid Layout', 'Facebook Badge', 'Google Badge', 'Social Proof Widget', 'Customer Reviews', 'User Reviews', 'Social Validation']
            },
            {
                name: 'tp_social_sharing',
                label: __('Social Sharing', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/social-sharing-buttons/',
                docUrl: 'https://theplusaddons.com/docs/add-social-share-in-elementor/',
                videoUrl: 'https://youtu.be/PIfGW6Kxs2M',
                tag: 'pro',
                checked: false,
                keyword: ['Social Sharing', 'Share Buttons', 'Share Counter', 'Social Share Toggle', 'Horizontal Social Share', 'Vertical Social Share', 'Fake Share Count']
            },
        ]
    },
    {
        name: 'forms_widgets',
        label: __('Forms', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'tp_contact_form_7',
                label: __('Contact Form 7', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/contact-form-7-styler/',
                docUrl: 'https://theplusaddons.com/docs/customize-contact-form-7-in-elementor-no-css/',
                videoUrl: 'https://www.youtube.com/embed/SxpvbUZoby8',
                tag: 'free',
                checked: false,
                keyword: ['Form Style', 'Contact Form 7 Style', 'WPForms Style', 'Ninja Forms Design', 'Gravity Forms Style', 'Everest Forms Design', 'Form Design', 'Form Customization']
            },
            {
                name: 'tp_everest_form',
                label: __('Everest Form', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/everest-forms-styler/',
                docUrl: 'https://theplusaddons.com/docs/customize-everest-forms-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/NIWTuStFVt8',
                tag: 'free',
                checked: false,
                keyword: ['Form Style', 'Contact Form 7 Style', 'WPForms Style', 'Ninja Forms Design', 'Gravity Forms Style', 'Everest Forms Design', 'Form Design', 'Form Customization']
            },
            {
                name: 'tp_plus_form',
                label: __('Form', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/form-builder/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://www.youtube.com/watch?v=7DVDIACjSSQ',
                tag: 'freemium',
                checked: true,
                // status: 'new',
                // pro_status: 'Beta',
                setting: [
                    {
                        show: 'yes',
                        type: 'setting',
                        option: [],
                    }
                ],
                keyword: ['Form Builder', 'Contact Form', 'Free Form', 'CAPTCHA Form', 'Google reCAPTCHA Form', 'Cloudflare Turnstile Form', 'Email Notification Form', 'Database Entry Form', 'Redirect Form', 'Brevo Form', 'Mailchimp Form', 'GetResponse Form', 'ConvertKit Form', 'Slack Form', 'Discord Form', 'WebHook Form', 'Drip Form']
            },
            {
                name: 'tp_gravity_form',
                label: __('Gravity Form', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/gravity-forms-styler/',
                docUrl: 'https://theplusaddons.com/docs/customize-gravity-forms-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/GwKuP3zfiDw',
                tag: 'free',
                checked: false,
                keyword: ['Form Style', 'Contact Form 7 Style', 'WPForms Style', 'Ninja Forms Design', 'Gravity Forms Style', 'Everest Forms Design', 'Form Design', 'Form Customization']
            },
            {
                name: 'tp_mailchimp',
                label: __('Mailchimp', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/mailchimp-form/',
                docUrl: 'https://theplusaddons.com/docs/',
                videoUrl: 'https://www.youtube.com/embed/I7BLgbK6nBA',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Mailchimp Signup Form', 'Email Opt-In Form', 'Newsletter Subscription Form', 'GDPR-Ready Form', 'Double Opt-In Signup', 'Lead Capture Form', 'Subscription Form', 'Email Marketing Form']
            },
            {
                name: 'tp_meeting_scheduler',
                label: __('Meeting Scheduler', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/meeting-schedulers/',
                docUrl: 'https://theplusaddons.com/docs/meeting-scheduler-widget/',
                videoUrl: 'https://www.youtube.com/embed/9-8Ftlb79tI',
                tag: 'free',
                checked: false,
                keyword: ['Meeting Scheduler', 'Calendly Integration', 'Freebusy Scheduling', 'Vyte Booking', 'Appointment Scheduler', 'Booking Widget', 'Calendar Integration', 'Meeting Booking', 'Scheduler App Integration', 'Meeting Planner', 'Meeting Calendar', 'Appointment Manager']
            },
            {
                name: 'tp_ninja_form',
                label: __('Ninja Form', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/ninja-forms-styler/',
                docUrl: 'https://theplusaddons.com/docs/customize-ninja-forms-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/fVxGZW8SZgE',
                tag: 'free',
                checked: false,
                keyword: ['Form Style', 'Contact Form 7 Style', 'WPForms Style', 'Ninja Forms Design', 'Gravity Forms Style', 'Everest Forms Design', 'Form Design', 'Form Customization']
            },
            {
                name: 'tp_wp_forms',
                label: __('WP Forms', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-widget/wpforms-styler/',
                docUrl: 'https://theplusaddons.com/docs/customize-wpforms-in-elementor/',
                videoUrl: 'https://www.youtube.com/embed/fp-R1TNr4RA',
                tag: 'free',
                checked: false,
                keyword: ['Form Style', 'Contact Form 7 Style', 'WPForms Style', 'Ninja Forms Design', 'Gravity Forms Style', 'Everest Forms Design', 'Form Design', 'Form Customization']
            },
        ]

    },
    {
        name: 'wooCommerce',
        label: __('WooCommerce', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'tp_product_listout',
                label: __('Product Listing', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-listing/woocommerce-product/',
                docUrl: 'https://theplusaddons.com/docs/product-listing-widget-settings-overview/',
                videoUrl: 'https://www.youtube.com/embed/UqJ9VNTeqA8',
                tag: 'pro',
                checked: false,
                status: 'update',
                pro_status: 'update',
                keyword: ['Product Listing', 'product title', 'WooCommerce Products', 'Product Grid', 'Product Carousel', 'Product Metro Style', 'Product Masonry Style', 'Product Filtering', 'Product Pagination', 'Load-More Products', 'Quick View Product', 'Product Wishlist', 'Product Compare', 'Product Rating', 'Product Upsell', 'Product Cross Sell', 'Recently Viewed Product', 'Custom Product Skin']
            },
            {
                name: 'tp_woo_cart',
                label: __('Woo Cart', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/woocommerce-builder/cart-page/',
                docUrl: 'https://theplusaddons.com/docs/edit-woocommerce-cart-page-in-elementor/',
                videoUrl: 'https://youtu.be/zLBnX4lMhWU',
                tag: 'pro',
                checked: false,
                keyword: ['Woo Cart', 'WooCommerce Cart', 'Edit Cart', 'Custom Cart', 'Cart']
            },
            {
                name: 'tp_woo_checkout',
                label: __('Woo Checkout', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/woocommerce-builder/checkout-page/',
                docUrl: 'https://theplusaddons.com/docs/edit-woocommerce-checkout-page-in-elementor/',
                videoUrl: 'https://youtu.be/ChCaCmuoPKE',
                tag: 'pro',
                checked: false,
                keyword: ['WooCommerce Checkout', 'Checkout Form', 'Custom Checkout', 'Checkout Builder', 'Woo Checkout', 'Checkout Customization', 'Checkout Optimization', 'Billing Address', 'Shipping Address']
            },
            {
                name: 'tp_woo_compare',
                label: __('Woo Compare', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: '',
                docUrl: 'https://theplusaddons.com/elementor-builder/woocommerce-builder/product-compare/',
                videoUrl: '',
                tag: 'pro',
                checked: false,
                keyword: ['Product Comparison', 'Product Compare', 'Woo Compare', 'WooCommerce Comparison', 'Compare Products', 'Comparison List', 'Side-by-Side Compare', 'Compare Table']
            },
            {
                name: 'tp_woo_wishlist',
                label: __('Woo Wishlist', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/woocommerce-builder/wishlist/',
                docUrl: 'https://theplusaddons.com/docs/add-woocommerce-product-wishlist-in-elementor/',
                videoUrl: '',
                tag: 'pro',
                checked: false,
                keyword: ['Wishlist', 'Woo Wishlist', 'Add to Wishlist', 'Wishlist Count', 'Product Wishlist', 'WooCommerce Wishlist']
            },
            {
                name: 'tp_wp_quickview',
                label: __('Quick View', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/woocommerce-builder/quick-view/',
                docUrl: 'https://theplusaddons.com/docs/add-product-post-quick-view-in-elementor/',
                videoUrl: '',
                tag: 'pro',
                checked: false,
                keyword: ['Quick View', 'Product Preview', 'WP Quick View', 'Product Quick View', 'Custom Post Quick View', 'Post Quick View', 'Ecommerce Quick View']
            },
            {
                name: 'tp_woo_multi_step',
                label: __('Woo Multi Step', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/woocommerce-builder/',
                docUrl: 'https://theplusaddons.com/docs/create-woocommerce-multi-step-checkout-in-elementor/',
                videoUrl: '',
                tag: 'pro',
                checked: false,
                keyword: ['Multi Step Checkout', 'WooCommerce Checkout Steps', 'Step-by-Step Checkout', 'WooCommerce Multi-Step Checkout', 'Checkout Step', 'Checkout Customization', 'Multi Page Checkout']
            },
            {
                name: 'tp_woo_myaccount',
                label: __('Woo My Account', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/woocommerce-builder/my-account-page/',
                docUrl: 'https://theplusaddons.com/docs/edit-woocommerce-my-account-page-in-elementor/',
                videoUrl: '',
                tag: 'pro',
                checked: false,
                keyword: ['Multi Step Checkout', 'WooCommerce Checkout Steps', 'Step-by-Step Checkout', 'WooCommerce Multi-Step Checkout', 'Checkout Step', 'Checkout Customization', 'Multi Page Checkout']
            },
            {
                name: 'tp_woo_order_track',
                label: __('Woo Order Track', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/woocommerce-builder/order-track-page/',
                docUrl: 'https://theplusaddons.com/docs/create-a-woocommerce-order-tracking-page-in-elementor/',
                videoUrl: '',
                tag: 'pro',
                checked: false,
                keyword: ['WooCommerce Order Tracking', 'Order Tracking', 'Track Order', 'Order Status']
            },
            {
                name: 'tp_woo_single_basic',
                label: __('Woo Single Basic', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/woocommerce-builder/product-single-page/',
                docUrl: 'https://theplusaddons.com/docs/edit-woocommerce-product-page-in-elementor/',
                videoUrl: 'https://youtu.be/y2KrybXgwV8',
                tag: 'pro',
                checked: false,
                setting: [
                    {
                        show: 'yes',
                        type: 'features',
                        option: [
                            {
                                'name': 'Title',
                                'url': 'https://theplusaddons.com/plus-builder/woocommerce-builder/product-single-page/',
                            },
                            {
                                'name': 'Short Description',
                                'url': 'https://theplusaddons.com/plus-builder/woocommerce-builder/product-single-page/',
                            },
                            {
                                'name': 'Sale Badge',
                                'url': 'https://theplusaddons.com/plus-builder/woocommerce-builder/product-single-page/',
                            },
                            {
                                'name': 'Rating',
                                'url': 'https://theplusaddons.com/plus-builder/woocommerce-builder/product-single-page/',
                            },
                            {
                                'name': 'Next Previous Product',
                                'url': 'https://theplusaddons.com/plus-builder/woocommerce-builder/product-single-page/',
                            },
                        ],
                    }
                ],
                keyword: ['WooCommerce', 'Single', 'Basic', 'single basic']
            },
            {
                name: 'tp_woo_single_image',
                label: __('Woo Product Images', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/woo-builder/',
                docUrl: 'https://theplusaddons.com/docs/edit-woocommerce-product-page-in-elementor/',
                videoUrl: '',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['Product Image', 'Product Image Gallery', 'WooCommerce Image', 'Product Photo Gallery', 'Product Photo']
            },
            {
                name: 'tp_woo_single_pricing',
                label: __('Woo Single Pricing', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/woo-builder/',
                docUrl: 'https://theplusaddons.com/docs/edit-woocommerce-product-page-in-elementor/',
                videoUrl: '',
                tag: 'pro',
                checked: false,
                setting: [
                    {
                        show: 'yes',
                        type: 'features',
                        option: [
                            {
                                'name': 'Add To Cart',
                                'url': 'https://theplusaddons.com/plus-builder/woocommerce-builder/product-single-page/',
                            },
                            {
                                'name': 'Price',
                                'url': 'https://theplusaddons.com/plus-builder/woocommerce-builder/product-single-page/',
                            },
                            {
                                'name': 'Stock',
                                'url': 'https://theplusaddons.com/plus-builder/woocommerce-builder/product-single-page/',
                            },
                            {
                                'name': 'Sold',
                                'url': 'https://theplusaddons.com/plus-builder/woocommerce-builder/product-single-page/',
                            },
                            {
                                'name': 'Attributes',
                                'url': 'https://theplusaddons.com/plus-builder/woocommerce-builder/product-single-page/',
                            },
                        ],
                    }
                ],
                keyword: ['Product Price', 'Add to Cart', 'Product Stock', 'Product Sale', 'Product Attribute', 'Stock Counter', 'Inventory Status']
            },
            {
                name: 'tp_woo_single_tabs',
                label: __('Woo Single Tabs', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/woo-builder/',
                docUrl: 'https://theplusaddons.com/docs/edit-woocommerce-product-page-in-elementor/',
                videoUrl: '',
                tag: 'pro',
                checked: false,
                keyword: ['Product Tabs', 'Description Tab', 'Reviews Tab', 'Additional Information Tab', 'Single Product Tabs', 'Product Information Tabs', 'WooCommerce Tabs']
            },
            {
                name: 'tp_woo_thank_you',
                label: __('Woo Thank You', 'the-plus-addons-for-elementor-page-builder'),
                demoUrl: 'https://theplusaddons.com/elementor-builder/woocommerce-builder/thank-you-page/',
                docUrl: 'https://theplusaddons.com/docs/edit-woocommerce-thank-you-page-in-elementor/',
                videoUrl: '',
                tag: 'pro',
                checked: false,
                // pro_status: 'update',
                keyword: ['WooCommerce Thank You Page', 'Thank You Page', 'Order Summary', 'Woo Thank You', 'Woo Order Confirmation']
            },
        ]
    },
];

const widgetListExtra = [
    {
        name: 'plus_extras',
        label: __('Plus Extras', 'the-plus-addons-for-elementor-page-builder'),
        widgets: [
            {
                name: 'plus_adv_shadow',
                label: __('Advanced Shadows', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'free',
            },
            {
                name: 'plus_cross_cp',
                label: __('Cross Domain Copy Paste', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'free',
            },
            {
                name: 'custom_width_column',
                label: __('Custom/Media Width Column', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'column_mouse_cursor',
                label: __('Column Mouse Cursor', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'plus_display_rules',
                label: __('Display Condition', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'plus_equal_height',
                label: __('Equal Height', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'free',
            },
            {
                name: 'plus_event_tracker',
                label: __('Event Tracker', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'plus_glass_morphism',
                label: __('Glass Morphism', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'free',
            },
            {
                name: 'order_sort_column',
                label: __('Order & Width Column', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'section_scroll_animation',
                label: __('Section Scroll Animation', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'plus_custom_css',
                label: __('Custom CSS', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'column_sticky',
                label: __('Sticky Column', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'plus_section_column_link',
                label: __('Wrapper Link', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'free',
            },
            {
                name: 'plus_magic_scroll',
                label: __('Magic Scroll', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'plus_tooltip',
                label: __('Tooltip', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'plus_mouse_move_parallax',
                label: __('Mouse Move Parallax', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'plus_tilt_parallax',
                label: __('Tilt 3D Parallax', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'plus_overlay_effect',
                label: __('Overlay Special Effect', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'plus_continuous_animation',
                label: __('Continuous Animation', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'plus_adv_scroll_interactions',
                label: __('Advanced Scroll Interactions', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'plus_text_global_animation',
                label: __('Global Text Animation', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'plus_image_global_animation',
                label: __('Global Image Animation', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'pro',
            },
            {
                name: 'plus_dynamic_tag',
                label: __('Dynamic Tag', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'Freemium',
            },
            {
                name: 'plus_global_box_shadow',
                label: __('Box Shadow', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'free',
            },
            {
                name: 'plus_global_gradient_color',
                label: __('Gradient Color', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'free',
            },
            {
                name: 'plus_global_dimensions',
                label: __('Dimensions', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'free',
            },
            {
                name: 'plus_global_button',
                label: __('Button', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'free',
            },
            {
                name: 'plus_global_scroll_animation',
                label: __('Scroll Animation', 'the-plus-addons-for-elementor-page-builder'),
                tag: 'free',
            }
        ]
    }
];

const switcher_array = [
    {
        switcher_name: 'Essential Widgets',
        id: 'essential_widgets',
        checked: false,
    },
    {
        switcher_name: 'Advanced Widgets',
        id: 'advanced_widgets',
        checked: false,
    },
    {
        switcher_name: 'Creative Widgets',
        id: 'creative_widgets',
        checked: false,
    },
    {
        switcher_name: 'Listing Widgets',
        id: 'listing_widgets',
        checked: false,
    },
    {
        switcher_name: 'Social Widgets',
        id: 'social_widgets',
        checked: false,
    },
    {
        switcher_name: 'Forms Widgets',
        id: 'forms_widgets',
        checked: false,
    },
    {
        switcher_name: 'WooCommerce',
        id: 'wooCommerce',
        checked: false,
    },
]

export default { widgetList, widgetListExtra, switcher_array };