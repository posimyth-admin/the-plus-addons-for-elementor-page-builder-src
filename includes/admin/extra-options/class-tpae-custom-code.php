<?php
/**
 * Widget Name: Client options
 * Description: Client options
 * Author: Theplus
 * Author URI: https://posimyth.com
 *
 * @since   6.0.0
 * @package ThePlus
 */

/**Exit if accessed directly.*/
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'Tpae_Custom_Code' ) ) {

	/**
	 * Tpae_Custom_Code
	 *
	 * @since 6.0.0
	 */
	class Tpae_Custom_Code {

		/**
		 * Member Variable
		 *
		 * @var instance
		 */
		private static $instance;

		/**
		 * Member Variable
		 *
		 * @var instance
		 */
		public $db_data = array();

		/**
		 *  Initiator
		 */
		public static function get_instance() {
			if ( ! isset( self::$instance ) ) {
				self::$instance = new self();
			}

			return self::$instance;
		}

		/**
		 * How the dashboard should treat custom code on this site.
		 *
		 * - 'edit'   : The Plus Addons Pro handles adding and editing (it returns true from the
		 *              `tpae_custom_code_editable` filter).
		 * - 'legacy' : no Pro editor, but code saved before 6.6.6 exists. It keeps loading on the
		 *              site and can be removed, but not added to or edited.
		 * - 'none'   : nothing saved and no Pro editor; the dashboard hides the screen.
		 *
		 * @since 6.6.6
		 * @return string
		 */
		public static function tpae_custom_code_mode() {
			if ( apply_filters( 'tpae_custom_code_editable', false ) ) {
				return 'edit';
			}

			$data = get_option( 'theplus_styling_data' );

			if ( is_array( $data ) && ( ! empty( $data['theplus_custom_css_editor'] ) || ! empty( $data['theplus_custom_js_editor'] ) ) ) {
				return 'legacy';
			}

			return 'none';
		}

		/**
		 * Constructor.
		 *
		 * The free plugin does not print site-wide custom CSS or JS. Adding, editing and loading
		 * that code is handled by The Plus Addons Pro. Code saved before 6.6.6 stays in the
		 * `theplus_styling_data` option so Pro can keep loading it, and a free site can remove it
		 * from the dashboard.
		 *
		 * @since 6.0.8
		 * @version 6.6.7
		 */
		public function __construct() {
		}
	}

	Tpae_Custom_Code::get_instance();
}
