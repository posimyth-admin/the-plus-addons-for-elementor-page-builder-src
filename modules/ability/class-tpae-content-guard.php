<?php
/**
 * Keeps scripts and custom code out of content saved by the abilities.
 *
 * @link       https://posimyth.com/
 * @since      6.6.8
 *
 * @package    the-plus-addons-for-elementor-page-builder
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'Tpae_Content_Guard' ) ) {

	/**
	 * Filters Elementor data that an ability is about to save.
	 *
	 * New HTML widgets and custom CSS/JS settings are refused. Every other value may hold only the
	 * markup WordPress allows in post content, so scripts, iframes, event handlers and javascript:
	 * links are removed. Both save paths of the abilities run through this class.
	 *
	 * An ability loads the whole page, changes one part and saves the whole page again. Content that
	 * the site already stores is therefore passed in as $stored and kept exactly as it is; otherwise
	 * editing one heading would destroy an HTML widget its owner had placed in the editor.
	 *
	 * @since 6.6.8
	 */
	final class Tpae_Content_Guard {

		/**
		 * Widgets whose whole purpose is printing raw code.
		 *
		 * @var string[]
		 */
		private const CODE_WIDGETS = array( 'html' );

		/**
		 * Settings that hold CSS or JS: Elementor's, this plugin's and the listing widgets' ones.
		 *
		 * @var string
		 */
		private const CODE_SETTINGS = '/(^|_)custom_(css|js|code)$|^content_css$/';

		/**
		 * Code samples that the widget prints through esc_html(), so they never run.
		 *
		 * @var string[]
		 */
		private const ESCAPED_SETTINGS = array( 'tp-syntax-highlighter|sourceCode' );

		/**
		 * Code already stored on the site, as signature => true.
		 *
		 * @var array<string, bool>
		 */
		private $stored = array();

		/**
		 * True while reading the stored content, false while filtering the new content.
		 *
		 * @var bool
		 */
		private $learning = false;

		/**
		 * The first refused widget or setting.
		 *
		 * @var \WP_Error|null
		 */
		private $error = null;

		/**
		 * Filters an element tree.
		 *
		 * @since 6.6.8
		 *
		 * @param array $elements The element tree to save.
		 * @param array $stored   Element trees the site already stores, which are kept as they are.
		 * @return array|\WP_Error The safe tree, or WP_Error when it adds code.
		 */
		public static function filter_elements( array $elements, array $stored = array() ) {
			$guard = new self();

			$guard->learning = true;
			$guard->walk_elements( $stored );
			$guard->learning = false;

			$elements = $guard->walk_elements( $elements );

			return $guard->error ? $guard->error : $elements;
		}

		/**
		 * Filters page settings.
		 *
		 * @since 6.6.8
		 *
		 * @param array $settings The page settings to save.
		 * @param array $stored   The page settings the site already stores.
		 * @return array|\WP_Error The safe settings, or WP_Error when they add code.
		 */
		public static function filter_settings( array $settings, array $stored = array() ) {
			$guard = new self();

			$guard->learning = true;
			$guard->walk_value( $stored, '', 'page' );
			$guard->learning = false;

			$settings = $guard->walk_value( $settings, '', 'page' );

			return $guard->error ? $guard->error : $settings;
		}

		/**
		 * Walks a list of elements and their children.
		 *
		 * @since 6.6.8
		 *
		 * @param array $elements The elements.
		 * @return array
		 */
		private function walk_elements( array $elements ): array {
			foreach ( $elements as $index => $element ) {
				if ( is_object( $element ) ) {
					$element = (array) $element;
				}

				if ( ! is_array( $element ) ) {
					unset( $elements[ $index ] );
					continue;
				}

				$type = (string) ( $element['widgetType'] ?? '' );
				$type = '' !== $type ? $type : (string) ( $element['elType'] ?? '' );

				if ( in_array( strtolower( $type ), self::CODE_WIDGETS, true ) ) {
					$settings = (array) ( $element['settings'] ?? array() );
					$dynamic  = (array) ( $settings['__dynamic__'] ?? array() );

					$this->check_code( $type, 'html', array( $settings['html'] ?? '', $dynamic['html'] ?? '' ) );
				}

				foreach ( $element as $key => $value ) {
					$element[ $key ] = 'elements' === $key
						? $this->walk_elements( (array) $value )
						: $this->walk_value( $value, (string) $key, $type );
				}

				$elements[ $index ] = $element;
			}

			return $elements;
		}

		/**
		 * Filters one value of an element, whatever its depth.
		 *
		 * @since 6.6.8
		 *
		 * @param mixed  $value The value.
		 * @param string $key   Its setting name.
		 * @param string $type  The widget or element type it belongs to.
		 * @return mixed
		 */
		private function walk_value( $value, string $key, string $type ) {
			if ( is_object( $value ) ) {
				$value = (array) $value;
			}

			if ( ! empty( $value ) && preg_match( self::CODE_SETTINGS, $key ) ) {
				$this->check_code( $type, $key, $value );

				return $value;
			}

			if ( is_array( $value ) ) {
				// Elementor 4 wraps values as { $$type, value }; the type says what the value is.
				$wrapped = isset( $value['$$type'] ) && is_string( $value['$$type'] ) ? $value['$$type'] : '';

				foreach ( $value as $child_key => $child ) {
					$name = is_int( $child_key ) ? $key : (string) $child_key;
					$name = ( '' !== $wrapped && 'value' === $child_key ) ? $wrapped : $name;

					$value[ $child_key ] = $this->walk_value( $child, $name, $type );
				}

				return $value;
			}

			if ( ! is_string( $value ) || '' === $value || in_array( $type . '|' . $key, self::ESCAPED_SETTINGS, true ) ) {
				return $value;
			}

			$clean = $this->clean_string( $value, $key, $type );

			if ( $clean === $value ) {
				return $value;
			}

			$signature = $this->signature( $type, $key, $value );

			if ( $this->learning ) {
				$this->stored[ $signature ] = true;
			}

			return isset( $this->stored[ $signature ] ) ? $value : $clean;
		}

		/**
		 * Removes everything that can run from a string.
		 *
		 * @since 6.6.8
		 *
		 * @param string $value The value.
		 * @param string $key   Its setting name.
		 * @param string $type  The widget or element type it belongs to.
		 * @return string
		 */
		private function clean_string( string $value, string $key, string $type ): string {
			if ( 0 === strpos( ltrim( $value ), '[elementor-tag' ) ) {
				$value = $this->clean_dynamic_tag( $value, $type );
			}

			// Markup. Plain text is skipped, since kses would turn its "&" into "&amp;".
			if ( false !== strpos( $value, '<' ) ) {
				$value = wp_kses_post( $value );
			}

			// Event handlers written as custom attributes ("onclick|code").
			if ( false !== stripos( $key, 'attributes' ) ) {
				$value = (string) preg_replace( '/(^|[,\n])\s*on[a-z]+\s*\|[^,\n]*/i', '$1', $value );
			}

			// Event handlers that use a quote to break out of the attribute they are printed in.
			while ( preg_match( '/["\']/', $value ) && preg_match( '/(?<=["\'\s\/])on[a-z]{3,}\s*=/i', $value ) ) {
				$value = (string) preg_replace( '/(?<=["\'\s\/])on[a-z]{3,}\s*=/i', '', $value );
			}

			// Script links. Browsers ignore spaces and control characters inside the scheme.
			$plain = html_entity_decode( $value, ENT_QUOTES | ENT_HTML5, 'UTF-8' );
			$link  = (string) preg_replace( '/[\x00-\x20]+/', '', $plain );

			if ( preg_match( '/^(javascript|vbscript):|^data:(text\/html|application\/xhtml|text\/xml)/i', $link ) ) {
				// A heading such as "JavaScript: The Basics" is text, not a link.
				$is_link = preg_match( '/url|link|href|src/i', $key ) || ! preg_match( '/^\s*\w+:\s/', $plain );

				return $is_link ? '' : $value;
			}

			return $value;
		}

		/**
		 * Cleans the settings packed inside an Elementor dynamic tag.
		 *
		 * @since 6.6.8
		 *
		 * @param string $tag  The [elementor-tag] text.
		 * @param string $type The widget or element type it belongs to.
		 * @return string
		 */
		private function clean_dynamic_tag( string $tag, string $type ): string {
			return (string) preg_replace_callback(
				'/settings="([^"]*)"/',
				function ( $matches ) use ( $type ) {
					$settings = json_decode( urldecode( $matches[1] ), true );

					if ( ! is_array( $settings ) ) {
						return $matches[0];
					}

					$clean = $this->walk_value( $settings, '', $type . '|tag' );

					return $clean === $settings
						? $matches[0]
						: 'settings="' . rawurlencode( (string) wp_json_encode( $clean, JSON_FORCE_OBJECT ) ) . '"';
				},
				$tag
			);
		}

		/**
		 * Refuses code unless the site already stores the same code in the same setting.
		 *
		 * @since 6.6.8
		 *
		 * @param string $type  The widget or element type.
		 * @param string $key   The setting name.
		 * @param mixed  $value The code.
		 * @return void
		 */
		private function check_code( string $type, string $key, $value ): void {
			$signature = $this->signature( $type, $key, $value );

			if ( $this->learning ) {
				$this->stored[ $signature ] = true;
				return;
			}

			if ( isset( $this->stored[ $signature ] ) || $this->error ) {
				return;
			}

			$this->error = new \WP_Error(
				'code_not_allowed',
				sprintf(
					/* translators: 1: widget or element type, 2: setting name */
					__( 'Custom code cannot be added through an ability (%1$s: %2$s). HTML widgets, custom CSS and custom JavaScript must be added by a person in the Elementor editor. Use regular widgets and their settings instead. Nothing was saved.', 'the-plus-addons-for-elementor-page-builder' ),
					$type,
					$key
				),
				array( 'status' => 400 )
			);
		}

		/**
		 * Identifies a value together with the setting it belongs to, so stored code cannot be
		 * moved to a setting that would run it.
		 *
		 * @since 6.6.8
		 *
		 * @param string $type  The widget or element type.
		 * @param string $key   The setting name.
		 * @param mixed  $value The value.
		 * @return string
		 */
		private function signature( string $type, string $key, $value ): string {
			return md5( $type . '|' . $key . '|' . wp_json_encode( $value ) );
		}
	}
}
