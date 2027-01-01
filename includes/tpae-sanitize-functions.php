<?php
/**
 * Sanitizing helpers shared by the dashboard, notices and abilities.
 *
 * @link       https://posimyth.com/
 * @since      6.6.7
 *
 * @package    the-plus-addons-for-elementor-page-builder
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

if ( ! function_exists( 'tpae_sanitize_remote_data' ) ) {

	/**
	 * Sanitize data decoded from a remote API before it is cached, stored or returned.
	 *
	 * Keys are reduced to plain text. A string that holds markup runs through wp_kses_post(),
	 * a lone http(s) URL through esc_url_raw(), and any other string through
	 * sanitize_textarea_field(). Numbers, booleans and null keep their type.
	 *
	 * @since 6.6.7
	 *
	 * @param mixed $data Decoded remote data.
	 * @return mixed The sanitized data.
	 */
	function tpae_sanitize_remote_data( $data ) {
		if ( is_array( $data ) ) {
			$clean = array();

			foreach ( $data as $key => $value ) {
				$key = is_int( $key ) ? $key : sanitize_text_field( (string) $key );

				$clean[ $key ] = tpae_sanitize_remote_data( $value );
			}

			return $clean;
		}

		if ( is_string( $data ) ) {
			if ( false !== strpos( $data, '<' ) ) {
				return wp_kses_post( $data );
			}

			if ( preg_match( '#^https?://\S+$#i', $data ) ) {
				return esc_url_raw( $data );
			}

			return sanitize_textarea_field( $data );
		}

		if ( is_int( $data ) || is_float( $data ) || is_bool( $data ) || null === $data ) {
			return $data;
		}

		return null;
	}
}
