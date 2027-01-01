<?php

use Elementor\Core\DynamicTags\Tag;
use Elementor\Modules\DynamicTags\Module;

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

/**
 * Plus Addons Dynamic Tag - Post Excerpt
 *
 * Provides a dynamic tag for Elementor to output the current post excerpt.
 *
 * @since 6.4.7
 */
class ThePlus_Dynamic_Tag_Post_Excerpt extends Tag {

    /**
     * Unique dynamic tag name used internally by Elementor.
     *
     * @since 6.4.7
     * @return string
     */
	public function get_name(): string {
		return 'plus-tag-post-excerpt';
	}

    /**
     * Label shown in Elementor Dynamic Tags list.
     *
     * @since 6.4.7
     * @return string
     */
	public function get_title(): string {
		return esc_html__( 'Post Excerpt', 'the-plus-addons-for-elementor-page-builder' );
	}

    /**
     * Registers the group under which this tag will appear.
     *
     * @since 6.4.7
     * @return array
     */
	public function get_group(): array {
		return [ 'plus-opt-post' ];
	}

    /**
     * Defines the category type (Text) for this dynamic tag.
     *
     * @since 6.4.7
     * @return array
     */
	public function get_categories(): array {
		return [
			Module::TEXT_CATEGORY,
		];
	}

    /**
     * Indicates that settings panel should be shown (even if empty).
     *
     * @since 6.4.7
     * @return bool
     */
    public function is_settings_required() {
		return true;
	}

    /**
     * Register controls for this dynamic tag.
     *
     * @since 6.4.7
     * @return void
     */
	protected function register_controls(): void {
		$this->add_control(
			'excerpt_length',
			[
				'label'   => esc_html__( 'Excerpt Length (words)', 'the-plus-addons-for-elementor-page-builder' ),
				'type'    => \Elementor\Controls_Manager::NUMBER,
				'default' => 30,
				'min'     => 5,
				'max'     => 200,
			]
		);
	}

    /**
     * Render the dynamic post excerpt on frontend.
     *
     * Gets the current post ID and prints its excerpt.
     *
     * @since 6.4.7
     * @return void
     */
	public function render(): void {

		$post_id = L_ThePlus_Dynamic_Tag_Context::get_post_id();

		if ( ! $post_id ) {
			return;
		}

		$post = get_post( $post_id );

		if ( ! $post || L_ThePlus_Dynamic_Tag_Context::is_content_locked( $post_id ) ) {
			return;
		}

		$excerpt = $post->post_excerpt;

		if ( empty( $excerpt ) ) {
			$content = strip_shortcodes( $post->post_content );
			$content = wp_strip_all_tags( $content );

			$length = $this->get_settings( 'excerpt_length' ) ?: 30;

			$excerpt = wp_trim_words( $content, $length );
		}

		echo $this->tp_no_shortcodes( wp_kses_post( $excerpt ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped inside.
	}

	/**
	 * Keep shortcodes in user-supplied text from running.
	 *
	 * This tag's text lands in the Elementor page, which WordPress runs
	 * through 'the_content' (do_shortcode). Titles, excerpts, display names,
	 * bios and user meta can be written by contributors or by any logged-in
	 * user for their own profile, so "[some_shortcode]" in them would
	 * otherwise run for every visitor.
	 *
	 * Brackets become &#091; / &#093;: browsers show them as "[" / "]", but
	 * do_shortcode only turns back the short form &#91; / &#93; (see
	 * unescape_invalid_shortcodes()), so the short form is rewritten too.
	 *
	 * @since 6.6.5
	 *
	 * @param string $text Escaped tag output.
	 * @return string
	 */
	private function tp_no_shortcodes( $text ) {
		return strtr(
			(string) $text,
			array(
				'['     => '&#091;',
				']'     => '&#093;',
				'&#91;' => '&#091;',
				'&#93;' => '&#093;',
			)
		);
	}
}
