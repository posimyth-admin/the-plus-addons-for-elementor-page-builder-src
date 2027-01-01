<?php
/**
 * The file store Database Default Entry
 *
 * @link       https://posimyth.com/
 * @since      6.1.1
 *
 * @package    the-plus-addons-for-elementor-page-builder
 */

/**Exit if accessed directly.*/
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Tpae_Wdk_Widget_Api
 *
 * @since 6.1.1
 */
class Tpae_Wdk_Widget_Api {

	/**
	 * WDesignKit site URL
	 *
	 * @var staring $wdk_site
	 */
	public $wdk_site = 'https://api.wdesignkit.com/api/wp/';

	/**
	 * Member Variable
	 *
	 * @var instance
	 */
	private static $instance;

	/**
	 *  Initiator
	 *
	 * @since 6.1.1
	 */
	public static function get_instance() {
		if ( ! isset( self::$instance ) ) {
			self::$instance = new self();
		}

		return self::$instance;
	}

	/**
	 * Define the core functionality of the plugin.
	 *
	 * @since 6.1.1
	 */
	public function __construct() {
		add_filter( 'tpae_wdk_widget_ajax_call', array( $this, 'tp_wdkit_widget_ajax_call' ), 10 );
	}

	public function tp_wdkit_widget_ajax_call( $type ) {

		if ( ! is_user_logged_in() || ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( array( 'content' => __( 'Insufficient permissions.', 'the-plus-addons-for-elementor-page-builder' ) ) );
		}

		if ( ! $type ) {
			$this->wdkit_error_msg( __( 'Something went wrong.', 'the-plus-addons-for-elementor-page-builder' ) );
		}

		switch ( $type ) {
			case 'wdk_get_widget_ajax':
				$response = $this->wdk_get_widget_ajax();
				break;
			case 'wdk_update_widget':
				$response = $this->wdk_update_widget();
				break;
		}

		return $response;
	}

	/**
	 * Perform API Call for WDesignkit Widget List
	 *
	 * @since 6.1.1
	 *
	 * @param array  $data An array of request data to be sent with the API call.
	 * @param string $name The name or identifier for the API request.
	 *
	 * @return mixed The API response or result of the call.
	 */
	public function tpae_api_call( $data, $name ) {

		$url = $this->wdk_site;

		$args = array(
			'method'     => 'POST',
			'body'       => $data,
			'timeout'    => 100,
			// WordPress's default user agent carries the site URL, which this request does not need.
			'user-agent' => 'ThePlusAddons/' . L_THEPLUS_VERSION,
		);

		/* Bound the wait: an unreachable endpoint must not hold the request open. */
		$args['timeout'] = 15;
		$response = wp_remote_post( $url . $name, $args );

		if ( is_wp_error( $response ) ) {
			$error_message = $response->get_error_message();

			/* Translators: %s is a placeholder for the error message */
			$error_message = sprintf( esc_html__( 'API request error: %s', 'the-plus-addons-for-elementor-page-builder' ), esc_html( $error_message ) );

			return array(
				'massage' => $error_message,
				'success' => false,
			);
		}

		$status_code = wp_remote_retrieve_response_code( $response );
		if ( 200 === $status_code ) {

			return array(
				'data'    => tpae_sanitize_remote_data( json_decode( wp_remote_retrieve_body( $response ), true ) ),
				'massage' => esc_html__( 'Success', 'the-plus-addons-for-elementor-page-builder' ),
				'status'  => $status_code,
				'success' => true,
			);
		}

		/* translators: %d: HTTP status code */
		$error_message = sprintf( esc_html__( 'Server error: %d', 'the-plus-addons-for-elementor-page-builder' ), absint( $status_code ) );

		if ( isset( $error_data->message ) ) {
			$error_message .= ' (' . $error_data->message . ')';
		}

			return array(
				'massage' => $error_message,
				'status'  => $status_code,
				'success' => false,
			);
	}

	/**
	 * Get WDesignkit Widget List
	 *
	 * @since 6.1.1
	 */
	public function wdk_get_widget_ajax() {

		$widget_array = array();

		$server_widgets = $this->wdk_server_widget();

		$local_widgets = array();
		if ( defined( 'WDKIT_VERSION' ) ) {
			$local_widgets = $this->wdk_local_widget();
		}

		$server_w_unique = ! empty( $local_widgets ) && is_array( $local_widgets ) ? array_column( $local_widgets, 'widget_id' ) : array();

		foreach ( $server_widgets as $key => $value ) {

			$widget_id = ! empty( $value['w_unique'] ) ? $value['w_unique'] : '';
			$index     = array_search( $widget_id, $server_w_unique, true );

			$widget_array[ $key ]['title']        = $value['title'];
			$widget_array[ $key ]['live_demo']    = $value['demo_url'];
			$widget_array[ $key ]['free_pro']     = $value['free_pro'];
			$widget_array[ $key ]['id']           = $value['id'];
			$widget_array[ $key ]['builder']      = $value['builder'];
			$widget_array[ $key ]['is_activated'] = $value['is_activated'];
			$widget_array[ $key ]['user_id']      = $value['user_id'];
			$widget_array[ $key ]['w_unique']     = $value['w_unique'];

			if ( isset( $index ) && $index !== false ) {
				$w_type                         = $local_widgets[ $index ]['publish_type'];
				$widget_array[ $key ]['w_type'] = $w_type;
			}
		}

		return $widget_array;
	}

	/**
	 * Get WDesignkit Local Widget List
	 *
	 * @since 6.1.1
	 */
	public function wdk_local_widget() {
		$local_array = array();

		$elementor_dir = WDKIT_BUILDER_PATH . '/elementor';

		if ( ! empty( $elementor_dir ) && is_dir( $elementor_dir ) ) {
			$elementor_list = scandir( $elementor_dir );
			$elementor_list = array_diff( $elementor_list, array( '.', '..' ) );

			$elementor_list = array_values( $elementor_list );

			foreach ( $elementor_list as $key => $value ) {

				if ( file_exists( "{$elementor_dir}/{$value}" ) && is_dir( "{$elementor_dir}/{$value}" ) ) {
					$sub_dir = scandir( "{$elementor_dir}/{$value}" );
					$sub     = array_diff( $sub_dir, array( '.', '..' ) );
					$sub     = array_values( $sub );

					foreach ( $sub as $idx => $sub_dir_value ) {

						$file      = new SplFileInfo( $sub_dir_value );
						$check_ext = $file->getExtension();
						$ext       = pathinfo( $sub_dir_value, PATHINFO_EXTENSION );

						if ( 'json' === $ext ) {
							$widget1     = "{$elementor_dir}/{$value}/{$sub_dir_value}";
							$filedata    = wp_json_file_decode( $widget1 );
							$decode_data = tpae_sanitize_remote_data( json_decode( wp_json_encode( $filedata ), true ) );
							if ( isset( $decode_data['widget_data']['widgetdata'] ) ) {
								array_push( $local_array, $decode_data['widget_data']['widgetdata'] );
							}
						}
					}
				}
			}
		}

		return $local_array;
	}

	/**
	 * Get WDesignkit serve Widget List
	 *
	 * @since 6.1.1
	 */
	public function wdk_server_widget() {

		$array_data = array(
			'CurrentPage' => isset( $_POST['page'] ) ? (int) $_POST['page'] : 1,
			'builder'     => isset( $_POST['buildertype'] ) ? sanitize_text_field( wp_unslash( $_POST['buildertype'] ) ) : '["elementor"]',
			'category'    => isset( $_POST['category'] ) ? sanitize_text_field( wp_unslash( $_POST['category'] ) ) : '',
			'ParPage'     => isset( $_POST['perpage'] ) ? (int) $_POST['perpage'] : 1000,
			'search'      => isset( $_POST['search'] ) ? sanitize_text_field( wp_unslash( $_POST['search'] ) ) : '',
			'free_pro'    => isset( $_POST['free_pro'] ) ? sanitize_text_field( wp_unslash( $_POST['free_pro'] ) ) : '',
		);

		$response = $this->tpae_api_call( $array_data, 'browse_widget' );

		if ( ! empty( $response['success'] ) && ! empty( $response['data']['data']['widgets'] ) ) {
			$widgets = $response['data']['data']['widgets'];

			return $widgets;
		} else {
			return array();
		}
	}

	/**
	 * Get WDesignkit serve Widget List
	 *
	 * @since 6.1.1
	 */
	public function wdk_update_widget() {

		$array_data = array(
			'w_name'   => isset( $_POST['w_name'] ) ? sanitize_text_field( wp_unslash( $_POST['w_name'] ) ) : '',
			'w_unique' => isset( $_POST['w_unique'] ) ? sanitize_text_field( wp_unslash( $_POST['w_unique'] ) ) : '',
			'p_type'   => isset( $_POST['p_type'] ) ? sanitize_text_field( wp_unslash( $_POST['p_type'] ) ) : '',
		);

		$failed = array(
			'message'     => esc_html__( 'Something went wrong.', 'the-plus-addons-for-elementor-page-builder' ),
			'description' => esc_html__( 'The widget could not be updated.', 'the-plus-addons-for-elementor-page-builder' ),
			'success'     => false,
		);

		$downlod_path = WDKIT_BUILDER_PATH . '/elementor/';
		$file_name    = sanitize_file_name( str_replace( ' ', '_', $array_data['w_name'] ) );
		$folder_name  = sanitize_file_name( str_replace( ' ', '-', $array_data['w_name'] ) );
		$unique       = sanitize_file_name( $array_data['w_unique'] );
		$publish_type = sanitize_key( $array_data['p_type'] );

		if ( '' === $file_name || '' === $unique || '' === $publish_type ) {
			return $failed;
		}

		$tmp_file  = "$downlod_path{$folder_name}_{$unique}/{$file_name}_{$unique}.json";
		$real_base = realpath( $downlod_path );
		$real_file = realpath( $tmp_file );

		if ( ! $real_base || ! $real_file || 0 !== strpos( wp_normalize_path( $real_file ), trailingslashit( wp_normalize_path( $real_base ) ) ) ) {
			return $failed;
		}

		$json_data = wp_json_file_decode( $real_file );

		if ( ! is_object( $json_data ) || ! isset( $json_data->widget_data->widgetdata ) || ! is_object( $json_data->widget_data->widgetdata ) ) {
			return $failed;
		}

		$json_data->widget_data->widgetdata->publish_type = $publish_type;

		if ( ! function_exists( 'download_url' ) ) {
			require_once ABSPATH . 'wp-admin/includes/file.php';
		}
		\WP_Filesystem();
		global $wp_filesystem;

		if ( ! $wp_filesystem || ! $wp_filesystem->put_contents( $real_file, wp_json_encode( $json_data ) ) ) {
			return $failed;
		}

		return array(
			'message'     => esc_html__( 'Update Saved Successfully', 'the-plus-addons-for-elementor-page-builder' ),
			'description' => esc_html__( 'Success! Update Saved', 'the-plus-addons-for-elementor-page-builder' ),
			'success'     => true,
		);
	}
}

Tpae_Wdk_Widget_Api::get_instance();
