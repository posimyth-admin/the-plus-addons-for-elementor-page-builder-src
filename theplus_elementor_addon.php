<?php
/**
 * Plugin Name: The Plus Addons for Elementor
 * Plugin URI: https://theplusaddons.com/
 * Description: Highly Customisable 120+ Advanced Elementor Widgets & Extensions for Performance Driven Website.
 * Version: 6.6.9
 * Author: POSIMYTH
 * Author URI: https://posimyth.com/
 * Requires at least: 6.8
 * Requires PHP: 7.4
 * Requires Plugins: elementor
 * Text Domain: the-plus-addons-for-elementor-page-builder
 * Domain Path: /languages
 * License: GPLv3
 * License URI: https://opensource.org/licenses/GPL-3.0
 * Elementor tested up to: 4.4
 * Elementor Pro tested up to: 4.4
 *
 * @package the-plus-addons-for-elementor-page-builder
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'L_THEPLUS_VERSION', '6.6.9' );

/**
 * Minimum Elementor version.
 *
 * The registration API this plugin uses dates from Elementor 3.5, but the
 * control TYPES do not: 23 Free files use Controls_Manager::VISUAL_CHOICE,
 * which Elementor only added in 3.28.0. Below that the constant is undefined
 * and every affected widget throws while building its controls, so the real
 * floor is 3.28.0.
 *
 * Verified against Elementor 3.24/3.25/3.26/3.27 (absent) and 3.28/3.30/4.2
 * (present). All 34 Controls_Manager constants used across Free and Pro exist
 * in 3.28.0.
 *
 * Bump this whenever the plugin starts using a newer Elementor control type or
 * API.
 *
 * @since 6.5.0
 */
define( 'L_THEPLUS_MINIMUM_ELEMENTOR_VERSION', '3.28.0' );

/*
 * Oldest Pro this Free works with; an older Pro gets one "Update Pro" notice.
 * Raise it only when Free makes a change that older Pro cannot handle, and never to
 * the newest Pro: Free ships before Pro, so that would warn every Pro customer on
 * Free's release day.
 *
 * @since 6.6.0
 */
define( 'L_THEPLUS_MINIMUM_PRO_VERSION', '6.1.0' );
define( 'L_THEPLUS_FILE', __FILE__ );
define( 'L_THEPLUS_PATH', plugin_dir_path( __FILE__ ) );
define( 'L_THEPLUS_PBNAME', plugin_basename( __FILE__ ) );
define( 'L_THEPLUS_PNAME', basename( __DIR__ ) );
define( 'L_THEPLUS_URL', plugins_url( '/', __FILE__ ) );
define( 'L_THEPLUS_ASSETS_URL', L_THEPLUS_URL . 'assets/' );
define( 'L_THEPLUS_ASSET_PATH', wp_upload_dir()['basedir'] . DIRECTORY_SEPARATOR . 'theplus-addons' );
define( 'L_THEPLUS_ASSET_URL', wp_upload_dir()['baseurl'] . '/theplus-addons' );
define( 'L_THEPLUS_INCLUDES_URL', L_THEPLUS_PATH . 'includes/' );
define( 'L_THEPLUS_WSTYLES', L_THEPLUS_PATH . 'modules/widgets-styles/' );
define( 'L_THEPLUS_TPDOC', 'https://theplusaddons.com/docs/' );
define( 'L_THEPLUS_WDKIT_URL', 'https://wdesignkit.com/' );
define( 'L_THEPLUS_HELP', 'https://wordpress.org/support/plugin/the-plus-addons-for-elementor-page-builder/#new-topic-0' );
define( 'TPAE_MENU_NOTIFICETIONS', '4' );
define( 'TPAE_WHATS_NEW_NOTIFICETIONS', '4' );

require L_THEPLUS_PATH . 'includes/tpae-sanitize-functions.php';
require L_THEPLUS_PATH . 'widgets_loader.php';

/**
 * COMPAT-005 fix: Declare compatibility with WooCommerce HPOS (Custom Order
 * Tables). Pro already declares this; Free did not, so a store running Free
 * alone saw The Plus Addons listed as "incompatible" on the WooCommerce
 * Features screen and WooCommerce refused to enable HPOS — for no reason,
 * since Free never touches the orders tables.
 *
 * Declaration only: no behaviour changes, no new feature, nothing to migrate.
 *
 * @since 6.5.2
 */
add_action(
	'before_woocommerce_init',
	function () {
		if ( class_exists( '\Automattic\WooCommerce\Utilities\FeaturesUtil' ) ) {
			\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility(
				'custom_order_tables',
				__FILE__,
				true
			);
		}
	}
);
