<?php
/**
 * Exit if accessed directly.
 *
 * @link       https://posimyth.com/
 * @since      6.4.1
 *
 * @package    Theplus
 * @subpackage ThePlus/Notices
 * */

namespace Tpae\Notices\Tp_Widget_Promotion;

/**
 * Exit if accessed directly.
 * */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'Tp_Widget_Promotion' ) ) {

	/**
	 * This class used for only load widget notice
	 *
	 * @since 6.4.1
	 */
	class Tp_Widget_Promotion {

		/**
		 * Instance
		 *
		 * @since 6.4.1
		 * @access private
		 * @static
		 * @var instance of the class.
		 */
		private static $instance = null;

		/**
		 * Instance
		 *
		 * Ensures only one instance of the class is loaded or can be loaded.
		 *
		 * @since 6.4.1
		 * @access public
		 * @static
		 * @return instance of the class.
		 */
		public static function instance() {
			if ( is_null( self::$instance ) ) {
				self::$instance = new self();
			}

			return self::$instance;
		}

		/**
		 * Constructor
		 *
		 * Perform some compatibility checks to make sure basic requirements are meet.
		 *
		 * @since 5.2.3
		 * @version 6.4.1
		 */
		public function __construct() {

			add_action( 'elementor/editor/after_enqueue_scripts', array( $this, 'wdkit_widgets_elementor_editor_sripts' ) );
		}

		public function wdkit_widgets_elementor_editor_sripts() {

			$tpae_promo_widgets = array(
				array(
					'name'       => 'tp-audio-player-adv',
					'title'      => __( 'Audio Player', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-audio-player',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/audio-player/',
				),
				array(
					'name'       => 'tp-advanced-typography-adv',
					'title'      => __( 'Advanced Typography', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-advanced-tpography',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/advanced-typography/',
				),
				array(
					'name'       => 'tp-advanced-buttons-adv',
					'title'      => __( 'Advanced Buttons', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-advanced-buttons',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/advanced-buttons/',
				),
				array(
					'name'       => 'tp-advertisement-banner-adv',
					'title'      => __( 'Advertisement Banner', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-advertisement-banner',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/banner-widget/',
				),
				array(
					'name'       => 'tp-animated-service-boxes-adv',
					'title'      => __( 'Animated Service Boxes', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-animated-service-boxes',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/animated-service-boxes/',
				),
				array(
					'name'       => 'tp-before-after-adv',
					'title'      => __( 'Before After', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-before-after',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/before-after-slider/',
				),
				array(
					'name'       => 'tp-dynamic-smart-showcase-adv',
					'title'      => __( 'Dynamic Smart Showcase', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-dynamic-smart-showcase',
					'demo_url'   => 'https://theplusaddons.com/elementor-listing/#plus-magazine-post-styles/',
				),
				array(
					'name'       => 'tp-wp-bodymovin-adv',
					'title'      => __( 'LottieFiles Animation', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-lottiefiles-animation',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/lottiefiles-animation/',
				),
				array(
					'name'       => 'tp-carousel-remote-adv',
					'title'      => __( 'Carousel Remote', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-carousel-remote',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/carousel-remote-sync/',
				),
				array(
					'name'       => 'tp-cascading-image-adv',
					'title'      => __( 'Image Cascading', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-cascading-image',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/image-cascading/',
				),
				array(
					'name'       => 'tp-chart-adv',
					'title'      => __( 'Chart', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-chart',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/advanced-charts/',
				),
				array(
					'name'       => 'tp-circle-menu-adv',
					'title'      => __( 'Circle Menu', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-circle-menu',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/circle-menu/',
				),
				array(
					'name'       => 'tp-coupon-code-adv',
					'title'      => __( 'Coupon Code', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-coupon-code',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/coupon-code/',
				),
				array(
					'name'       => 'tp-draw-svg-adv',
					'title'      => __( 'Draw SVG', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-draw-svg',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/draw-animated-svg-icon/',
				),
				array(
					'name'       => 'tp-dynamic-listing-adv',
					'title'      => __( 'Dynamic Listing', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-dynamic-listing',
					'demo_url'   => 'https://theplusaddons.com/elementor-listing/dynamic-listing/',
				),
				array(
					'name'       => 'tp-custom-field-adv',
					'title'      => __( 'Custom Field', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-tp-custom-field',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/grid-builder/acf-repeater-field/',
				),
				array(
					'name'       => 'tp-dynamic-device-adv',
					'title'      => __( 'Dynamic Device', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-dynamic-device',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/dynamic-device-mockups/',
				),
				array(
					'name'       => 'tp-google-map-adv',
					'title'      => __( 'Google Map', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-google-map',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/google-map/',
				),
				array(
					'name'       => 'tp-hotspot-adv',
					'title'      => __( 'Hotspot', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-hotspot',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/hotspot/',
				),
				array(
					'name'       => 'tp-horizontal-scroll-advance-adv',
					'title'      => __( 'Horizontal Scroll', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-horizontal-scroll',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/horizontal-scroll/',
				),
				array(
					'name'       => 'tp-image-factory-adv',
					'title'      => __( 'Creative Image', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-creative-image',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/creative-images',
				),
				array(
					'name'       => 'tp-mailchimp-adv',
					'title'      => __( 'MailChimp', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-mailchimp',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/mailchimp-form/',
				),
				array(
					'name'       => 'tp-mobile-menu-adv',
					'title'      => __( 'Mobile Menu', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-mobile-menu',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/header-builder/mobile-menu/',
				),
				array(
					'name'       => 'tp-morphing-layouts-adv',
					'title'      => __( 'Morphing Layouts', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-morphing-layouts',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/morphing-sections',
				),
				array(
					'name'       => 'tp-mouse-cursor-adv',
					'title'      => __( 'Mouse Cursor', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-mouse-cursor',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/mouse-cursor/',
				),
				array(
					'name'       => 'tp-navigation-menu-adv',
					'title'      => __( 'Navigation Menu', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-navigation-menu',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/header-builder/navigation-menu/',
				),
				array(
					'name'       => 'tp-off-canvas-adv',
					'title'      => __( 'Popup Builder / Off Canvas', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-popup-builder-offcanvas',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/popup-builder/',
				),
				array(
					'name'       => 'tp-pre-loader-adv',
					'title'      => __( 'Pre Loader', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-pre-loader',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/preloader-and-page-transition/',
				),
				array(
					'name'       => 'tp-pricing-list-adv',
					'title'      => __( 'Pricing List', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-pricing-list',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/price-list/',
				),
				array(
					'name'       => 'tp-product-listout-adv',
					'title'      => __( 'Product Listing', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-product-listing',
					'demo_url'   => 'https://theplusaddons.com/elementor-listing/woocommerce-product/',
				),
				array(
					'name'       => 'tp-protected-content-adv',
					'title'      => __( 'Protected Content', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-protected-content',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/protected-content/',
				),
				array(
					'name'       => 'tp-row-background-adv',
					'title'      => __( 'Row Background', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-row-background',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/section-background/',
				),
				array(
					'name'       => 'tp-scroll-sequence-adv',
					'title'      => __( 'Scroll Sequence', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-scroll-sequence',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/image-scroll-sequence/',
				),
				array(
					'name'       => 'tp-search-filter-adv',
					'title'      => __( 'Search Filter', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-search-filters',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/woocommerce-builder/ajax-filters',
				),
				array(
					'name'       => 'tp-search-bar-adv',
					'title'      => __( 'Search Bar', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-search-bar',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/ajax-search-bar',
				),
				array(
					'name'       => 'tp-site-logo-adv',
					'title'      => __( 'Site Logo', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-site-logo',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/header-builder/site-logo-for-elementor/',
				),
				array(
					'name'       => 'tp-shape-divider-adv',
					'title'      => __( 'Advanced Separators', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-advanced-separators',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/advanced-separators',
				),
				array(
					'name'       => 'tp-social-feed-adv',
					'title'      => __( 'Social Feed', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-social-feed',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/combined-filterable-social-feed/',
				),
				array(
					'name'       => 'tp-social-reviews-adv',
					'title'      => __( 'Social Reviews', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-social-reviews',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/social-reviews-badges/',
				),
				array(
					'name'       => 'tp-social-sharing-adv',
					'title'      => __( 'Social Sharing', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-social-sharing',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/social-sharing-buttons/',
				),
				array(
					'name'       => 'tp-table-content-adv',
					'title'      => __( 'Table of Content', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-table-of-content',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/table-of-contents/',
				),
				array(
					'name'       => 'tp-timeline-adv',
					'title'      => __( 'Timeline', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-timeline',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/timeline/',
				),
				array(
					'name'       => 'tp-unfold-adv',
					'title'      => __( 'Unfold', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-unfold',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/unfold/',
				),
				array(
					'name'       => 'tp-woo-cart-adv',
					'title'      => __( 'Woo Cart', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-woo-cart',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/woocommerce-builder/cart-page/',
				),
				array(
					'name'       => 'tp-woo-checkout-adv',
					'title'      => __( 'Woo Checkout', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-woo-checkout',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/woocommerce-builder/checkout-page/',
				),
				array(
					'name'       => 'tp-woo-compare-adv',
					'title'      => __( 'Woo Compare', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-woo-compare',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/woocommerce-builder/product-compare/',
				),
				array(
					'name'       => 'tp-wp-quickview-adv',
					'title'      => __( 'Woo Quickview', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-quick-view',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/woocommerce-builder/quick-view/',
				),
				array(
					'name'       => 'tp-woo-multi-step-adv',
					'title'      => __( 'Woo Multi Step', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-woo-multi-step',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/woocommerce-builder/multi-step-checkout/',
				),
				array(
					'name'       => 'tp-woo-myaccount-adv',
					'title'      => __( 'Woo My Account', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-woo-my-account',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/woocommerce-builder/my-account-page/',
				),
				array(
					'name'       => 'tp-woo-order-track-adv',
					'title'      => __( 'Woo Order Track', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-woo-order-track',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/woocommerce-builder/order-track-page/',
				),
				array(
					'name'       => 'tp-woo-single-basic-adv',
					'title'      => __( 'Woo Single Basic', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-woo-single-basic',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/woocommerce-builder/',
				),
				array(
					'name'       => 'tp-woo-single-image-adv',
					'title'      => __( 'Woo Single Image', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-woo-product-images',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/woocommerce-builder/',
				),
				array(
					'name'       => 'tp-woo-single-pricing-adv',
					'title'      => __( 'Woo Single Pricing', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-woo-single-pricing',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/woocommerce-builder/',
				),
				array(
					'name'       => 'tp-woo-single-tabs-adv',
					'title'      => __( 'Woo Single Tabs', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-woo-single-tabs',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/woocommerce-builder/',
				),
				array(
					'name'       => 'tp-woo-thank-you-adv',
					'title'      => __( 'Woo Thank You', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-woo-thank-you',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/woocommerce-builder/thank-you-page/',
				),
				array(
					'name'       => 'tp-woo-wishlist-adv',
					'title'      => __( 'Woo Wishlist', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-woo-wishlist',
					'demo_url'   => 'https://theplusaddons.com/elementor-builder/woocommerce-builder/',
				),
				array(
					'name'       => 'tp-wp-login-register-adv',
					'title'      => __( 'WP Login Register', 'the-plus-addons-for-elementor-page-builder' ),
					'icon'       => 'theplus-i-wp-login-register',
					'demo_url'   => 'https://theplusaddons.com/elementor-widget/login-form/',
				),
			);

			wp_enqueue_style( 'tpae-promotions', L_THEPLUS_URL . 'modules/widget-promotion/tp-widget-promotion/tp-promotion.css', array(), L_THEPLUS_VERSION );

				wp_enqueue_script(
					'tpae-widgets-panel-js',
					L_THEPLUS_URL . 'modules/widget-promotion/tp-widget-promotion/tp-widgets-load.js',
					array( 'jquery', 'wp-i18n' ),
					L_THEPLUS_VERSION,
					true
				);
				wp_set_script_translations( 'tpae-widgets-panel-js', 'the-plus-addons-for-elementor-page-builder' );

				wp_localize_script(
					'tpae-widgets-panel-js',
					'tpaePanelSettings',
					array(
						'tp_pro_widgets' => $tpae_promo_widgets,
						'nonce'          => wp_create_nonce( 'tpae_wdkit_preview_popup' ),
						'ajax_url'       => admin_url( 'admin-ajax.php' ),
					)
				);
		}
	}

	Tp_Widget_Promotion::instance();
}
