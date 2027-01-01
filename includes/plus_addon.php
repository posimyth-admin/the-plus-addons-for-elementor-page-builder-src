<?php
/**
 * Plus Addons.
 *
 * @link       https://posimyth.com/
 * @since      6.1.1
 *
 * @package    the-plus-addons-for-elementor-page-builder
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_image_size( 'tp-image-grid', 700, 700, true );

function l_theplus_validate_html_tag( $check_tag ) {

	$tags = array( 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'a', 'span', 'p', 'header', 'footer', 'article', 'aside', 'main', 'nav', 'section' );

	return in_array( strtolower( $check_tag ), $tags ) ? $check_tag : 'div';
}

/* WOOCOMMERCE Mini Cart */
function l_theplus_woocomerce_ajax_cart_update( $fragments ) {
	if ( class_exists( 'woocommerce' ) ) {
		ob_start();
		?>			
			
			<div class="cart-wrap"><span><?php echo absint( WC()->cart->get_cart_contents_count() ); ?></span></div>
		<?php
		$fragments['.cart-wrap'] = ob_get_clean();
		return $fragments;
	}
}
add_filter( 'woocommerce_add_to_cart_fragments', 'l_theplus_woocomerce_ajax_cart_update', 10, 3 );

function l_theplus_get_thumb_url() {
	return L_THEPLUS_ASSETS_URL . 'images/placeholder-grid.jpg';
}

class L_Theplus_MetaBox {

	public static function get( $name ) {
		global $post;

		if ( isset( $post ) && ! empty( $post->ID ) ) {
			return get_post_meta( $post->ID, $name, true );
		}

		return false;
	}
}
function l_theplus_get_option( $options_type, $field ) {
	// Static variables persist within the same PHP request (reset on next request).
	// wp_cache layer persists across requests when Redis/Memcached is active (1-hour TTL).
	static $cached_options   = null;
	static $cached_post_type = null;

	if ( null === $cached_options ) {
		$cached_options = wp_cache_get( 'tpae_theplus_options', 'theplus_addons' );

		if ( false === $cached_options ) {
			$cached_options = get_option( 'theplus_options' );
			wp_cache_set( 'tpae_theplus_options', $cached_options, 'theplus_addons', HOUR_IN_SECONDS );
		}
	}

	if ( null === $cached_post_type ) {
		$cached_post_type = wp_cache_get( 'tpae_post_type_options', 'theplus_addons' );

		if ( false === $cached_post_type ) {
			$cached_post_type = get_option( 'tpae_post_type_options' );
			wp_cache_set( 'tpae_post_type_options', $cached_post_type, 'theplus_addons', HOUR_IN_SECONDS );
		}
	}

	$theplus_options   = $cached_options;
	$post_type_options = $cached_post_type;
	$values            = '';

	if ( $options_type == 'general' ) {
		if ( isset( $theplus_options[ $field ] ) && ! empty( $theplus_options[ $field ] ) ) {
			$values = $theplus_options[ $field ];
		}
	}
	if ( $options_type == 'post_type' ) {
		if ( isset( $post_type_options[ $field ] ) && ! empty( $post_type_options[ $field ] ) ) {
			$values = $post_type_options[ $field ];
		}
	}
	return $values;
}

/**
 * Invalidate the wp_cache layer of l_theplus_get_option when the backing
 * wp_options row is written.
 *
 * Without this, the wp_cache (1-hour TTL) returns stale widget config after
 * admin saves a TPAE dashboard setting — for up to HOUR_IN_SECONDS on transient-
 * backed sites and longer on Redis/Memcached-backed sites until eviction.
 *
 * Note: the static $cached_options inside l_theplus_get_option is function-local
 * and cannot be reset from this hook. In the unusual case where the SAME request
 * both writes the option AND re-reads it via l_theplus_get_option(), the re-read
 * returns the pre-write value. Subsequent requests always read fresh data.
 *
 * @since 6.5.0
 */
function l_theplus_invalidate_options_cache() {
	wp_cache_delete( 'tpae_theplus_options', 'theplus_addons' );
}
add_action( 'update_option_theplus_options', 'l_theplus_invalidate_options_cache' );
add_action( 'add_option_theplus_options',    'l_theplus_invalidate_options_cache' );
add_action( 'delete_option_theplus_options', 'l_theplus_invalidate_options_cache' );

function l_theplus_invalidate_post_type_options_cache() {
	wp_cache_delete( 'tpae_post_type_options', 'theplus_addons' );
	wp_cache_delete( 'tpae_pro_post_type_options', 'theplus_addons' );
}
add_action( 'update_option_tpae_post_type_options', 'l_theplus_invalidate_post_type_options_cache' );
add_action( 'add_option_tpae_post_type_options',    'l_theplus_invalidate_post_type_options_cache' );
add_action( 'delete_option_tpae_post_type_options', 'l_theplus_invalidate_post_type_options_cache' );

/**
 * The listing settings were stored in the generic `post_type_options` option
 * until 6.6.7. Move them to `tpae_post_type_options` once, then remove the old row.
 *
 * @since 6.6.7
 */
function tpae_migrate_post_type_options() {
	if ( false !== get_option( 'tpae_post_type_options' ) ) {
		return;
	}

	$old = get_option( 'post_type_options' );
	if ( false === $old ) {
		return;
	}

	add_option( 'tpae_post_type_options', $old, '', 'on' );
	delete_option( 'post_type_options' );
}
tpae_migrate_post_type_options();

/**
 * Older The Plus Addons Pro (before 6.6.7) reads the old option name directly.
 * Hand it the new option so it keeps working until it is updated.
 *
 * @since 6.6.7
 *
 * @param mixed $pre The value to return instead of the stored option.
 * @return mixed
 */
function tpae_legacy_post_type_options( $pre ) {
	$value = get_option( 'tpae_post_type_options' );

	return false === $value ? $pre : $value;
}
add_filter( 'pre_option_post_type_options', 'tpae_legacy_post_type_options' );

function l_theplus_excerpt( $limit ) {
	$limit = ! empty( $limit ) ? (int) $limit : 0;

	if ( method_exists( 'WPBMap', 'addAllMappedShortcodes' ) ) {
		WPBMap::addAllMappedShortcodes();
	}

	global $post;
	$excerpt = explode( ' ', get_the_excerpt(), $limit );
	if ( count( $excerpt ) >= $limit ) {
		array_pop( $excerpt );
		$excerpt = implode( ' ', $excerpt ) . '...';
	} else {
		$excerpt = implode( ' ', $excerpt );
	}

	$excerpt = preg_replace( '`[[^]]*]`', '', $excerpt );

	return $excerpt;
}

/**
 * Blog listing limit content
 *
 * @since v6.3.15
 */
function tpae_limit_words( $string, $word_limit ) {
	$words = explode( " ", $string );
	return implode( " ", array_splice( $words, 0, $word_limit ) );
}

function l_theplus_loading_image_grid( $postid = '', $type = '' ) {
	global $post;
	$content_image = '';
	if ( $type != 'background' ) {
		$image_url     = L_THEPLUS_ASSETS_URL . 'images/placeholder-grid.jpg';
		$content_image = '<img width="600" height="600" loading="lazy" src="' . esc_url( $image_url ) . '" alt="' . esc_attr( get_the_title() ) . '"/>';

		return $content_image;

	} elseif ( $type == 'background' ) {

		$image_url = L_THEPLUS_ASSETS_URL . 'images/placeholder-grid.jpg';
		$data_src  = 'style="background-image:url(' . esc_url( $image_url ) . ');" ';

		return $data_src;

	}
}
function l_theplus_loading_bg_image( $postid = '' ) {
	global $post;

	$content_image = '';

	if ( ! empty( $postid ) ) {

		$featured_image = get_the_post_thumbnail_url( $postid, 'full' );
		if ( empty( $featured_image ) ) {
			$featured_image = l_theplus_get_thumb_url();
		}

		$content_image = 'style="background-image:url(' . esc_url( $featured_image ) . ');"';

		return $content_image;
	} else {
		return $content_image;
	}
}

/**
 * Validate a single CSS value (colour, transition, transform, position) before it is printed
 * inside a <style> block or an inline style.
 *
 * Only letters, numbers, spaces and ( ) . , - + % # / are kept, so a value can not close the
 * rule ( } ), start a new declaration ( ; ), open a comment, use @import or load a url().
 *
 * @since 6.6.7
 *
 * @param mixed $value Raw value from a widget setting.
 * @return string
 */
function tpae_css_value( $value ) {
	if ( ! is_scalar( $value ) ) {
		return '';
	}

	$value = preg_replace( '/[^A-Za-z0-9_\s\(\)\.,\-\+%#\/]/', '', (string) $value );
	$value = preg_replace( '/expression\s*\(|behaviou?r|url\s*\(/i', '', $value );

	return trim( str_replace( array( '/*', '*/' ), '', $value ) );
}

/**
 * Allow only known CSS length units.
 *
 * @since 6.6.7
 *
 * @param mixed  $unit    Raw unit.
 * @param string $default Unit used when the value is not allowed.
 * @return string
 */
function tpae_css_unit( $unit, $default = 'px' ) {
	$allowed = array( '', 'px', '%', 'em', 'rem', 'vw', 'vh', 'vmin', 'vmax', 'deg', 's', 'ms', 'ex', 'ch', 'pt', 'fr' );

	return ( is_string( $unit ) && in_array( $unit, $allowed, true ) ) ? $unit : $default;
}

/**
 * Allow only a number for a CSS size.
 *
 * @since 6.6.7
 *
 * @param mixed $number Raw size.
 * @return float|int
 */
function tpae_css_number( $number ) {
	return is_numeric( $number ) ? $number + 0 : 0;
}

/**
 * Clean a text value that Elementor prints inside a CSS content:"" string.
 *
 * @since 6.6.7
 *
 * @param mixed $value Raw value.
 * @return string
 */
function tpae_css_content_text( $value ) {
	if ( ! is_scalar( $value ) ) {
		return '';
	}

	return str_replace( array( '"', '\\', ';', '{', '}', '<', '>', "\r", "\n" ), '', (string) $value );
}

/**
 * Free-text widget controls whose value Elementor writes into the page CSS through
 * 'selectors'. Each one is cleaned when the page is saved, so it can only hold a CSS value.
 *
 * @since 6.6.7
 *
 * @return array Widget name => array( control name => 'value' | 'content' ).
 */
function tpae_css_text_controls() {
	return array(
		'tp-dark-mode'           => array(
			'switcher_before_text' => 'content',
			'switcher_after_text'  => 'content',
		),
		'tp-post-meta'           => array(
			'separator' => 'content',
		),
		'tp-dynamic-categories'  => array(
			'count_transform'       => 'value',
			'count_transform_h'     => 'value',
			'cl_transform'          => 'value',
			'cl_transform_m'        => 'value',
			'cl_transform_h'        => 'value',
			'cl_transform_h_m'      => 'value',
			'cl_transform_h_all'    => 'value',
			'cl_transform_h_all_m'  => 'value',
			'cl_transform_h_all_hc' => 'value',
		),
		'tp-hovercard'           => array(
			'transition'           => 'value',
			'transform'            => 'value',
			'transition_hover'     => 'value',
			'transform_hover'      => 'value',
			'transition_hover_cst' => 'value',
			'transform_hover_cst'  => 'value',
		),
		'tp-post-featured-image' => array(
			'pfi_bg_image_oc_transition'   => 'value',
			'pfi_bg_image_oc_transform'    => 'value',
			'pfi_bg_image_oc_transition_h' => 'value',
			'pfi_bg_image_oc_transform_h'  => 'value',
		),
		'tp-process-steps'       => array(
			'transform_n' => 'value',
			'transform_h' => 'value',
		),
	);
}

/**
 * Clean the listed controls in one widget's settings, repeater rows and responsive keys included.
 *
 * @since 6.6.7
 *
 * @param array $settings Widget settings.
 * @param array $controls Control name => type.
 * @return array
 */
function tpae_clean_css_text_settings( $settings, $controls ) {
	foreach ( $settings as $key => $value ) {
		if ( is_array( $value ) ) {
			$settings[ $key ] = tpae_clean_css_text_settings( $value, $controls );
			continue;
		}

		$base = preg_replace( '/_(widescreen|laptop|tablet_extra|tablet|mobile_extra|mobile)$/', '', (string) $key );

		if ( isset( $controls[ $base ] ) && is_scalar( $value ) ) {
			$settings[ $key ] = ( 'content' === $controls[ $base ] ) ? tpae_css_content_text( $value ) : tpae_css_value( $value );
		}
	}

	return $settings;
}

/**
 * Walk the Elementor elements tree and clean the CSS text controls of TPAE widgets.
 *
 * @since 6.6.7
 *
 * @param array $elements Elements tree.
 * @return array
 */
function tpae_clean_css_text_elements( $elements ) {
	$map = tpae_css_text_controls();

	foreach ( $elements as $i => $element ) {
		if ( ! is_array( $element ) ) {
			continue;
		}

		$type = isset( $element['widgetType'] ) ? $element['widgetType'] : '';

		if ( isset( $map[ $type ] ) && ! empty( $element['settings'] ) && is_array( $element['settings'] ) ) {
			$elements[ $i ]['settings'] = tpae_clean_css_text_settings( $element['settings'], $map[ $type ] );
		}

		if ( ! empty( $element['elements'] ) && is_array( $element['elements'] ) ) {
			$elements[ $i ]['elements'] = tpae_clean_css_text_elements( $element['elements'] );
		}
	}

	return $elements;
}

/**
 * Clean the CSS text controls when an Elementor document is saved.
 *
 * @since 6.6.7
 *
 * @param array $data Document data.
 * @return array
 */
function tpae_clean_css_text_on_save( $data ) {
	if ( ! empty( $data['elements'] ) && is_array( $data['elements'] ) ) {
		$data['elements'] = tpae_clean_css_text_elements( $data['elements'] );
	}

	return $data;
}
add_filter( 'elementor/document/save/data', 'tpae_clean_css_text_on_save', 20 );

/**
 * Clean the same controls again right before Elementor builds an element's CSS, so a value
 * saved by an older version is cleaned as well.
 *
 * @since 6.6.7
 *
 * @param object $post_css Elementor post CSS file.
 * @param object $element  Elementor element.
 */
function tpae_clean_css_text_before_parse( $post_css, $element ) {
	if ( ! is_object( $element ) || ! method_exists( $element, 'get_name' ) || ! method_exists( $element, 'set_settings' ) ) {
		return;
	}

	$map  = tpae_css_text_controls();
	$name = $element->get_name();

	if ( ! isset( $map[ $name ] ) ) {
		return;
	}

	$settings = $element->get_settings();

	if ( is_array( $settings ) ) {
		$element->set_settings( tpae_clean_css_text_settings( $settings, $map[ $name ] ) );
	}
}
add_action( 'elementor/element/before_parse_css', 'tpae_clean_css_text_before_parse', 10, 2 );

/**
 * Simple decrypt function
 *
 * @since 6.0.4
 */
function tpae_simple_decrypt( $string, $action = 'dy' ) {

	/**
	 * Callers hand request data straight in (nopriv AJAX included), so an
	 * absent or array-shaped field must not reach str_replace()/base64_decode(),
	 * which throw an uncaught TypeError on PHP 8 for a non-string and 500 the
	 * request. Treat anything that is not a string as "nothing to decrypt".
	 *
	 * @since 6.5.2
	 */
	if ( ! is_string( $string ) ) {
		return false;
	}

	$option_name_key = 'tp_key_random_generate';
    $secret_key = get_option( $option_name_key );
	
	if ( empty( $secret_key ) ) {
        $secret_key = wp_generate_password( 32, true, true );
        add_option( $option_name_key, $secret_key, '', 'no' );
    }

	$key = hash( 'sha256', $secret_key, true );
    $cipher = 'aes-256-gcm';

	if ( $action === 'ey' ) {
        $iv = random_bytes(12); 
        $tag = '';

        $ciphertext = openssl_encrypt( $string, $cipher, $key, OPENSSL_RAW_DATA, $iv, $tag);

        if ( false === $ciphertext ) {
            return false;
        }

        $encoded = base64_encode( $iv . $tag . $ciphertext );
		$encoded = str_replace( ['+', '/', '='], ['-', '_', ''], $encoded );
		return $encoded;
    } elseif ( $action === 'dy' ) {

		$string = str_replace( ['-', '_'], ['+', '/'], $string );

		$padding = strlen($string) % 4;
		if ($padding) {
			$string .= str_repeat('=', 4 - $padding);
		}

        $decoded = base64_decode( $string, true );
		
        if ( false === $decoded || strlen($decoded) < 28 ) {
			return false;
		}

        $iv  = substr( $decoded, 0, 12 );
        $tag = substr( $decoded, 12, 16 );
        $ciphertext = substr( $decoded, 28 );

		if ( empty( $iv ) || empty( $tag ) || empty( $ciphertext ) ) {
            return false;
        }

        return openssl_decrypt( $ciphertext, $cipher, $key, OPENSSL_RAW_DATA, $iv, $tag );
	}

	return false;
}

/**
 * Metro layout for ajax load
 *
 * @since 6.1.1
 */
function L_theplus_load_metro_style_layout( $columns = '1', $metro_column = '3', $metro_style = 'style-1' ) {
	$i = ! empty( $columns ) ? $columns : 1;

	if ( ! empty( $metro_column ) ) {
		// style-3
		if ( $metro_column == '3' && 'style-1' === $metro_style ) {
			$i = ( $i <= 10 ) ? $i : ( $i % 10 );
		}
		if ( $metro_column == '3' && 'style-2' === $metro_style ) {
			$i = ( $i <= 9 ) ? $i : ( $i % 9 );
		}
		if ( $metro_column == '3' && 'style-3' === $metro_style ) {
			$i = ( $i <= 15 ) ? $i : ( $i % 15 );
		}
		if ( $metro_column == '3' && 'style-4' === $metro_style ) {
			$i = ( $i <= 8 ) ? $i : ( $i % 8 );
		}
		// style-4
		if ( $metro_column == '4' && 'style-1' === $metro_style ) {
			$i = ( $i <= 12 ) ? $i : ( $i % 12 );
		}
		if ( $metro_column == '4' && 'style-2' === $metro_style ) {
			$i = ( $i <= 14 ) ? $i : ( $i % 14 );
		}
		if ( $metro_column == '4' && 'style-3' === $metro_style ) {
			$i = ( $i <= 12 ) ? $i : ( $i % 12 );
		}
		// style-5
		if ( $metro_column == '5' && 'style-1' === $metro_style ) {
			$i = ( $i <= 18 ) ? $i : ( $i % 18 );
		}
		// style-6
		if ( $metro_column == '6' && 'style-1' === $metro_style ) {
			$i = ( $i <= 16 ) ? $i : ( $i % 16 );
		}
	}

	return $i;
}

add_action(
	'elementor/widgets/register',
	function ( $widgets_manager ) {
		$elementor_widget_blacklist = array( 'plus-elementor-widget' );

		foreach ( $elementor_widget_blacklist as $widget_name ) {
			$widgets_manager->unregister( $widget_name );
		}
	},
	15
);

/**
 * Registered widgets.
 *
 * @since 5.4.1
 */
function tpae_registered_widgets() {
	$widgets = include L_THEPLUS_PATH . 'config.php';

	return apply_filters( 'theplus/l_registered_widgets', $widgets );
}

