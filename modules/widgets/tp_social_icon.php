<?php
/**
 * Widget Name: Social Icon
 * Description: share social icon list design.
 * Author: Theplus
 * Author URI: https://posimyth.com
 *
 * @package ThePlus
 */

namespace TheplusAddons\Widgets;

use TheplusAddons\Widgets\Base\Plus_Widget_Base;
use Elementor\Controls_Manager;
use Elementor\Group_Control_Typography;
use Elementor\Group_Control_Box_Shadow;
use ThePlusAddons\Elementor\ScrollAnimation\TP_Global_Scroll_Animation_Helper;

if ( ! class_exists( '\ThePlusAddons\Elementor\ScrollAnimation\TP_Global_Scroll_Animation_Helper' ) ) {
	include_once L_THEPLUS_PATH . 'modules/extensions/global-control/class-tp-global-scroll-animation-helper.php';
}

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Class L_ThePlus_Social_Icon
 */
class L_ThePlus_Social_Icon extends Plus_Widget_Base {

	/**
	 * Get Widget Name.
	 *
	 * @since 1.0.1
	 * @version 5.4.2
	 */
	public function get_name() {
		return 'tp-social-icon';
	}

	/**
	 * Get Widget Title.
	 *
	 * @since 1.0.1
	 * @version 5.4.2
	 */
	public function get_title() {
		return esc_html__( 'Social Icon', 'the-plus-addons-for-elementor-page-builder' );
	}

	/**
	 * Get Widget Icon.
	 *
	 * @since 1.0.1
	 * @version 5.4.2
	 */
	public function get_icon() {
		return 'theplus-i-social-icon tpae-editor-logo';
	}

	/**
	 * Get Widget categories.
	 *
	 * @since 1.0.1
	 * @version 5.4.2
	 */
	public function get_categories() {
		return array( 'plus-social' );
	}

	/**
	 * Get KeyWords.
	 *
	 * @since 1.0.1
	 * @version 5.4.2
	 */
	public function get_keywords() {
		return array( 'Tp Social Icon', 'Social Icons', 'Tooltip Social Icon', 'Animated Social Icon', 'Parallax Social Icon', 'Custom Social Links', 'Vertical Icon Layout', 'Horizontal Icon Layout' );
	}

	/**
	 * It is use for widget add in catch or not.
	 *
	 * @since 6.1.0
	 */
	public function is_dynamic_content(): bool {
		return false;
	}

	/**
	 * Register controls.
	 *
	 * @since 1.0.1
	 * @version 5.4.2
	 */
	protected function register_controls() {

		$this->start_controls_section(
			'content_section',
			array(
				'label' => esc_html__( 'Content', 'the-plus-addons-for-elementor-page-builder' ),
				'tab'   => Controls_Manager::TAB_CONTENT,
			)
		);
		$this->add_control(
			'tpae_preset_controller',
			array(
				'type'        => 'tpae_preset_button',
				'temp_id'     => 16804,
				'label_block' => true,
			)
		);
		$this->add_control(
			'styles',
			array(
				'label'   => esc_html__( 'Style', 'the-plus-addons-for-elementor-page-builder' ),
				'type'    => Controls_Manager::SELECT,
				'default' => 'style-1',
				'options' => array(
					'style-1'  => esc_html__( 'Style 1', 'the-plus-addons-for-elementor-page-builder' ),
					'style-2'  => esc_html__( 'Style 2', 'the-plus-addons-for-elementor-page-builder' ),
					'style-3'  => esc_html__( 'Style 3', 'the-plus-addons-for-elementor-page-builder' ),
					'style-4'  => esc_html__( 'Style 4', 'the-plus-addons-for-elementor-page-builder' ),
					'style-5'  => esc_html__( 'Style 5', 'the-plus-addons-for-elementor-page-builder' ),
					'style-6'  => esc_html__( 'Style 6', 'the-plus-addons-for-elementor-page-builder' ),
					'style-7'  => esc_html__( 'Style 7', 'the-plus-addons-for-elementor-page-builder' ),
					'style-8'  => esc_html__( 'Style 8', 'the-plus-addons-for-elementor-page-builder' ),
					'style-9'  => esc_html__( 'Style 9', 'the-plus-addons-for-elementor-page-builder' ),
					'style-10' => esc_html__( 'Style 10', 'the-plus-addons-for-elementor-page-builder' ),
					'style-11' => esc_html__( 'Style 11', 'the-plus-addons-for-elementor-page-builder' ),
					'style-12' => esc_html__( 'Style 12', 'the-plus-addons-for-elementor-page-builder' ),
					'style-13' => esc_html__( 'Style 13', 'the-plus-addons-for-elementor-page-builder' ),
					'style-14' => esc_html__( 'Style 14', 'the-plus-addons-for-elementor-page-builder' ),
					'style-15' => esc_html__( 'Style 15', 'the-plus-addons-for-elementor-page-builder' ),
					'custom'   => esc_html__( 'Custom', 'the-plus-addons-for-elementor-page-builder' ),
				),
			)
		);
		$this->add_control(
			'hover_animation',
			array(
				'label'     => esc_html__( 'Select Hover Style', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SELECT,
				'default'   => 'hover-1',
				'separator' => 'after',
				'options'   => array(
					'hover-1' => esc_html__( 'Style 1', 'the-plus-addons-for-elementor-page-builder' ),
					'hover-2' => esc_html__( 'Style 2', 'the-plus-addons-for-elementor-page-builder' ),
				),
				'condition' => array(
					'styles' => array( 'style-14', 'style-15' ),
				),
			)
		);
		$this->add_control(
			'repeater_label',
			array(
				'type'        => Controls_Manager::RAW_HTML,
				'raw'         => wp_kses_post(
					sprintf(
						'<p class="tp-controller-label-text"><i>%s</i></p>',
						esc_html__( 'Select the social media platform you want to display', 'the-plus-addons-for-elementor-page-builder' ),
					)
				),
				'label_block' => true,
			)
		);
		$repeater = new \Elementor\Repeater();

		$repeater->add_control(
			'pt_plus_social_icons',
			array(
				'label'   => esc_html__( 'Social Network Select', 'the-plus-addons-for-elementor-page-builder' ),
				'type'    => Controls_Manager::SELECT,
				'default' => 'none',
				'options' => array(
					'none'                    => esc_html__( 'None', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-deviantart'           => esc_html__( 'Deviantart ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-digg'                 => esc_html__( 'Digg ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-dribbble'             => esc_html__( 'Dribbble ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-dropbox'              => esc_html__( 'Dropbox ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-facebook'             => esc_html__( 'Facebook ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-flickr'               => esc_html__( 'Flickr ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-foursquare'           => esc_html__( 'Foursquare ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-google-plus'          => esc_html__( 'Google + ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-instagram'            => esc_html__( 'Instagram ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-lastfm'               => esc_html__( 'LastFM ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-linkedin'             => esc_html__( 'LinkedIN ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-pinterest-p'          => esc_html__( 'Pinterest ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-rss'                  => esc_html__( 'RSS ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-tumblr'               => esc_html__( 'Tumblr ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-twitter'              => esc_html__( 'Twitter ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-vimeo'                => esc_html__( 'Vimeo ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-wordpress'            => esc_html__( 'Wordpress ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-youtube'              => esc_html__( 'YouTube', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-envelope'             => esc_html__( 'Mail', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-yelp'                 => esc_html__( 'Yelp', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-xing'                 => esc_html__( 'Xing ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-spotify'              => esc_html__( 'Spotify ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-houzz'                => esc_html__( 'Houzz ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-skype'                => esc_html__( 'Skype ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-slideshare'           => esc_html__( 'Slideshare ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-bandcamp'             => esc_html__( 'Bandcamp ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-soundcloud'           => esc_html__( 'Soundcloud ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-snapchat-ghost'       => esc_html__( 'Snapchat ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-behance'              => esc_html__( 'Behance ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-windows'              => esc_html__( 'Windows', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-video-camera'         => esc_html__( 'Video ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-tripadvisor'          => esc_html__( 'TripAdvisor ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-vk'                   => esc_html__( 'VK ', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-odnoklassniki-square' => esc_html__( 'Odnoklassniki', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-odnoklassniki'        => esc_html__( 'Odnoklassniki 1', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-get-pocket'           => esc_html__( 'Get Pocket', 'the-plus-addons-for-elementor-page-builder' ),
					'fa-tiktok'               => esc_html__( 'Tiktok', 'the-plus-addons-for-elementor-page-builder' ),
					'custom'                  => esc_html__( 'Custom', 'the-plus-addons-for-elementor-page-builder' ),
				),
			)
		);
		$repeater->add_control(
			'custom_icons_opt',
			array(
				'label'   => esc_html__( 'Icon Options', 'the-plus-addons-for-elementor-page-builder' ),
				'type'    => Controls_Manager::SELECT,
				'default' => 'icon',
				'options' => array(
					'icon'       => esc_html__( 'Font Icon', 'the-plus-addons-for-elementor-page-builder' ),
					'custom-svg' => esc_html__( 'SVG Icon', 'the-plus-addons-for-elementor-page-builder' ),
				),
				'condition' => array(
					'pt_plus_social_icons' => 'custom',
				),
			)
		);
		$repeater->add_control(
			'pt_plus_social_icon_custom',
			array(
				'label'     => esc_html__( 'Icon', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::ICON,
				'default'   => 'fa fa-whatsapp',
				'condition' => array(
					'pt_plus_social_icons' => 'custom',
					'custom_icons_opt'     => 'icon',
				),
			)
		);
		$repeater->add_control(
			'select_custom_svg',
			array(
				'label'     => esc_html__( 'Choose Icon', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::ICONS,
				'default'   => array(
					'value'   => 'fas fa-star',
					'library' => 'fa-solid',
				),
				'condition' => array(
					'pt_plus_social_icons' => 'custom',
					'custom_icons_opt'     => 'custom-svg',
				),
			)
		);
		$repeater->add_control(
			'social_url',
			array(
				'label'       => esc_html__( 'Link', 'the-plus-addons-for-elementor-page-builder' ),
				'type'        => Controls_Manager::URL,
				'dynamic'     => array(
					'active' => true,
				),
				'placeholder' => esc_html__( 'https://www.demo-link.com', 'the-plus-addons-for-elementor-page-builder' ),
				'default'     => array(
					'url' => '#',
				),
				'description' => wp_kses_post(
					sprintf(
						'<p class="tp-controller-label-text"><i>%s</i></p>',
						esc_html__( 'Add the URL to your social profile or page.', 'the-plus-addons-for-elementor-page-builder' ),
					)
				),
			)
		);
		$repeater->add_control(
			'social_text',
			array(
				'type'        => Controls_Manager::TEXT,
				'label_block' => true,
				'label'       => esc_html__( 'Title', 'the-plus-addons-for-elementor-page-builder' ),
				'default'     => '',
				'ai'          => false,
				'dynamic'     => array( 'active' => true ),
				'description' => wp_kses_post(
					sprintf(
						'<p class="tp-controller-label-text"><i>%s</i></p>',
						esc_html__( 'Enter a custom title or label for the icon for accessibility or tooltip purposes.', 'the-plus-addons-for-elementor-page-builder' ),
					)
				),
			)
		);
		$repeater->add_control(
			'icon_color',
			array(
				'label'     => esc_html__( 'Icon Color', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::COLOR,
				'default'   => '#d3d3d3',
				'selectors' => array(
					'{{WRAPPER}} {{CURRENT_ITEM}}:not(.style-12) a,{{WRAPPER}} {{CURRENT_ITEM}}.style-12 a .fa' => 'color: {{VALUE}};',
				),
			)
		);
		$repeater->add_control(
			'icon_hover_color',
			array(
				'label'     => esc_html__( 'Icon Hover Color', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::COLOR,
				'default'   => '#fff',
				'selectors' => array(
					'{{WRAPPER}} {{CURRENT_ITEM}}:not(.style-12):not(.style-4):hover a,{{WRAPPER}} {{CURRENT_ITEM}}.style-12 a span,{{WRAPPER}} {{CURRENT_ITEM}}.style-4 a i.fa,{{WRAPPER}} {{CURRENT_ITEM}}.style-5:hover a i.fa,{{WRAPPER}} {{CURRENT_ITEM}}.style-14 a span' => 'color: {{VALUE}};',
				),
			)
		);
		$repeater->add_control(
			'svg_fill_color',
			array(
				'label'     => esc_html__( 'Fill', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::COLOR,
				'selectors' => array(
					'{{WRAPPER}} .pt_plus_social_list .social-loop-inner a > svg, {{WRAPPER}} .pt_plus_social_list .social-loop-inner a > svg > path' => 'fill: {{VALUE}} !important; ',
				),
				'condition' => array(
					'pt_plus_social_icons'       => 'custom',
					'custom_icons_opt'           => 'custom-svg',
					'select_custom_svg[library]' => 'svg',
				),
			)
		);
		$repeater->add_control(
			'svg_stroke_color',
			array(
				'label'     => esc_html__( 'Stroke', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::COLOR,
				'selectors' => array(
					'{{WRAPPER}} .pt_plus_social_list .social-loop-inner a > svg, {{WRAPPER}} .pt_plus_social_list .social-loop-inner a > svg > path, {{WRAPPER}} .pt_plus_social_list .social-loop-inner a > svg > line' => 'stroke: {{VALUE}} !important;',
				),
				'condition' => array(
					'pt_plus_social_icons'       => 'custom',
					'custom_icons_opt'           => 'custom-svg',
					'select_custom_svg[library]' => 'svg',
				),
			)
		);
		$repeater->add_control(
			'bg_color',
			array(
				'label'     => esc_html__( 'Background Color', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::COLOR,
				'default'   => '#404040',
				'selectors' => array(
					'{{WRAPPER}} {{CURRENT_ITEM}}:not(.style-3):not(.style-9):not(.style-11):not(.style-12) a,{{WRAPPER}} {{CURRENT_ITEM}}.style-12 a .fa' => 'background: {{VALUE}};',
					'{{WRAPPER}} {{CURRENT_ITEM}}.style-3' => 'background: {{VALUE}};background-clip: content-box;',
					'{{WRAPPER}} {{CURRENT_ITEM}}.style-9:hover a span:before' => 'background: {{VALUE}};',
					'{{WRAPPER}} {{CURRENT_ITEM}}.style-11 a:before' => '-webkit-box-shadow: inset 0 0 0 70px {{VALUE}};-moz-box-shadow: inset 0 0 0 70px {{VALUE}};box-shadow: inset 0 0 0 70px {{VALUE}};',
				),
			)
		);
		$repeater->add_control(
			'bg_hover_color',
			array(
				'label'     => esc_html__( 'Background Hover Color', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::COLOR,
				'default'   => '#222222',
				'selectors' => array(
					'{{WRAPPER}} {{CURRENT_ITEM}}:not(.style-3):not(.style-9):not(.style-11):not(.style-12):hover a,{{WRAPPER}} {{CURRENT_ITEM}}.style-6 a .social-hover-style,{{WRAPPER}} {{CURRENT_ITEM}}.style-12:hover a span' => 'background: {{VALUE}};',
					'{{WRAPPER}} {{CURRENT_ITEM}}.style-3:hover' => 'background: {{VALUE}};background-clip: content-box;',
					'{{WRAPPER}} {{CURRENT_ITEM}}.style-11:hover a:before' => '-webkit-box-shadow: inset 0 0 0 4px {{VALUE}};-moz-box-shadow: inset 0 0 0 4px {{VALUE}};box-shadow: inset 0 0 0 4px {{VALUE}};',
				),
			)
		);
		$repeater->add_control(
			'border_color',
			array(
				'label'     => esc_html__( 'Border Color', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::COLOR,
				'default'   => '#404040',
				'selectors' => array(
					'{{WRAPPER}} {{CURRENT_ITEM}},{{WRAPPER}} {{CURRENT_ITEM}}:not(.style-11):not(.style-12):not(.style-13) a,{{WRAPPER}} {{CURRENT_ITEM}}.style-12 a .fa,{{WRAPPER}} {{CURRENT_ITEM}}.style-13 a:after,{{WRAPPER}} {{CURRENT_ITEM}}.style-13 a:before' => 'border-color: {{VALUE}};',
				),
			)
		);
		$repeater->add_control(
			'border_hover_color',
			array(
				'label'     => esc_html__( 'Border Hover Color', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::COLOR,
				'default'   => '#222222',
				'selectors' => array(
					'{{WRAPPER}} {{CURRENT_ITEM}}:hover,{{WRAPPER}} {{CURRENT_ITEM}}:not(.style-11):not(.style-12):not(.style-13):hover a,{{WRAPPER}} {{CURRENT_ITEM}}.style-12:hover a span,{{WRAPPER}} {{CURRENT_ITEM}}.style-13:hover a:after,{{WRAPPER}} {{CURRENT_ITEM}}.style-13:hover a:before' => 'border-color: {{VALUE}};',
				),
			)
		);
		$repeater->add_control(
			'loop_magic_scroll',
			array(
				'label'     => wp_kses_post(
					sprintf(
						'%s <img class="pro-badge-img" src="%s" alt="PRO" style="width:32px; vertical-align:middle;" />',
						esc_html__( 'Magic Scroll', 'the-plus-addons-for-elementor-page-builder' ),
						esc_url( L_THEPLUS_URL . 'assets/images/pro-features/pro-tag.svg' )
					)
				),
				'type'      => Controls_Manager::SWITCHER,
				'default'   => 'no',
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'separator' => 'before',
				'description' => wp_kses_post(
					sprintf(
						'<p class="tp-controller-label-text"><i>%s</i></p>',
						esc_html__( 'Enable this to add smooth scrolling animation when the icon appears in view.', 'the-plus-addons-for-elementor-page-builder' ),
					)
				),
			)
		);
		$repeater->add_control(
			'loop_magic_scroll_options',
			array(
				'type'        => 'tpae_pro_feature',
				'label_block' => true,
				'default'     => '',
				'condition'   => array(
					'loop_magic_scroll' => array( 'yes' ),
				),
			)
		);
		$repeater->add_control(
			'plus_tooltip',
			array(
				'label'       => wp_kses_post(
					sprintf(
						'%s <img class="pro-badge-img" src="%s" alt="PRO" style="width:32px; vertical-align:middle;" />',
						esc_html__( 'Tooltip', 'the-plus-addons-for-elementor-page-builder' ),
						esc_url( L_THEPLUS_URL . 'assets/images/pro-features/pro-tag.svg' )
					)
				),
				'type'        => Controls_Manager::SWITCHER,
				'label_on'    => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off'   => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'render_type' => 'template',
				'separator'   => 'before',
				'description' => wp_kses_post(
					sprintf(
						'<p class="tp-controller-label-text"><i>%s</i></p>',
						esc_html__( 'Show a tooltip with the icon title when users hover over it.', 'the-plus-addons-for-elementor-page-builder' ),
					)
				),
			)
		);
		$repeater->add_control(
			'plus_tooltip_options',
			array(
				'type'        => 'tpae_pro_feature',
				'label_block' => true,
				'default'     => '',
				'condition'   => array(
					'plus_tooltip' => array( 'yes' ),
				),
			)
		);
		$repeater->add_control(
			'plus_mouse_move_parallax',
			array(
				'label'     => wp_kses_post(
					sprintf(
						'%s <img class="pro-badge-img" src="%s" alt="PRO" style="width:32px; vertical-align:middle;" />',
						esc_html__( 'Mouse Move Parallax', 'the-plus-addons-for-elementor-page-builder' ),
						esc_url( L_THEPLUS_URL . 'assets/images/pro-features/pro-tag.svg' )
					)
				),
				'type'      => Controls_Manager::SWITCHER,
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'separator' => 'before',
				'description' => wp_kses_post(
					sprintf(
						'<p class="tp-controller-label-text"><i>%s</i></p>',
						esc_html__( 'Enable subtle motion effects when the mouse moves over the icon.', 'the-plus-addons-for-elementor-page-builder' ),
					)
				),
			)
		);
		$repeater->add_control(
			'plus_mouse_move_parallax_options',
			array(
				'type'        => 'tpae_pro_feature',
				'label_block' => true,
				'default'     => '',
				'condition'   => array(
					'plus_mouse_move_parallax' => array( 'yes' ),
				),
			)
		);
		$repeater->add_control(
			'plus_continuous_animation',
			array(
				'label'     => esc_html__( 'Continuous Animation', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SWITCHER,
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'separator' => 'before',
				'description' => wp_kses_post(
					sprintf(
						'<p class="tp-controller-label-text"><i>%s</i></p>',
						esc_html__( 'Add a looping animation to make the icon more visually engaging.', 'the-plus-addons-for-elementor-page-builder' ),
					)
				),
			)
		);
		$repeater->add_control(
			'plus_animation_effect',
			array(
				'label'     => esc_html__( 'Animation Effect', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SELECT,
				'default'   => 'pulse',
				'options'   => array(
					'pulse'    => esc_html__( 'Pulse', 'the-plus-addons-for-elementor-page-builder' ),
					'floating' => esc_html__( 'Floating', 'the-plus-addons-for-elementor-page-builder' ),
					'tossing'  => esc_html__( 'Tossing', 'the-plus-addons-for-elementor-page-builder' ),
					'rotating' => esc_html__( 'Rotating', 'the-plus-addons-for-elementor-page-builder' ),
				),
				'condition' => array(
					'plus_continuous_animation' => 'yes',
				),
			)
		);
		$repeater->add_control(
			'plus_animation_hover',
			array(
				'label'     => esc_html__( 'Hover Animation', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SWITCHER,
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'condition' => array(
					'plus_continuous_animation' => 'yes',
				),
			)
		);
		$repeater->add_control(
			'plus_animation_duration',
			array(
				'label'      => esc_html__( 'Duration Time', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::SLIDER,
				'size_units' => 's',
				'range'      => array(
					's' => array(
						'min'  => 0.5,
						'max'  => 50,
						'step' => 0.1,
					),
				),
				'default'    => array(
					'unit' => 's',
					'size' => 1.2,
				),
				'selectors'  => array(
					'{{WRAPPER}} {{CURRENT_ITEM}}' => 'animation-duration: {{SIZE}}{{UNIT}};-webkit-animation-duration: {{SIZE}}{{UNIT}};',
				),
				'condition'  => array(
					'plus_continuous_animation' => 'yes',
				),
			)
		);
		$repeater->add_control(
			'plus_transform_origin',
			array(
				'label'       => esc_html__( 'Transform Origin', 'the-plus-addons-for-elementor-page-builder' ),
				'type'        => Controls_Manager::SELECT,
				'default'     => 'center center',
				'options'     => array(
					'top left'      => esc_html__( 'Top Left', 'the-plus-addons-for-elementor-page-builder' ),
					'top center"'   => esc_html__( 'Top Center', 'the-plus-addons-for-elementor-page-builder' ),
					'top right'     => esc_html__( 'Top Right', 'the-plus-addons-for-elementor-page-builder' ),
					'center left'   => esc_html__( 'Center Left', 'the-plus-addons-for-elementor-page-builder' ),
					'center center' => esc_html__( 'Center Center', 'the-plus-addons-for-elementor-page-builder' ),
					'center right'  => esc_html__( 'Center Right', 'the-plus-addons-for-elementor-page-builder' ),
					'bottom left'   => esc_html__( 'Bottom Left', 'the-plus-addons-for-elementor-page-builder' ),
					'bottom center' => esc_html__( 'Bottom Center', 'the-plus-addons-for-elementor-page-builder' ),
					'bottom right'  => esc_html__( 'Bottom Right', 'the-plus-addons-for-elementor-page-builder' ),
				),
				'selectors'   => array(
					'{{WRAPPER}} {{CURRENT_ITEM}}' => '-webkit-transform-origin: {{VALUE}};-moz-transform-origin: {{VALUE}};-ms-transform-origin: {{VALUE}};-o-transform-origin: {{VALUE}};transform-origin: {{VALUE}};',
				),
				'render_type' => 'template',
				'condition'   => array(
					'plus_continuous_animation' => 'yes',
					'plus_animation_effect'     => 'rotating',
				),
			)
		);
		$this->add_control(
			'pt_plus_social_networks',
			array(
				'label'       => esc_html__( 'Social Network Select', 'the-plus-addons-for-elementor-page-builder' ),
				'type'        => Controls_Manager::REPEATER,
				'default'     => array(
					array(
						'pt_plus_social_icons' => 'none',
					),
				),
				'fields'      => $repeater->get_controls(),
				'title_field' => '{{{ pt_plus_social_icons }}}',
			)
		);

		$this->add_responsive_control(
			'social_align',
			array(
				'label'   => esc_html__( 'Alignment', 'the-plus-addons-for-elementor-page-builder' ),
				'type'    => Controls_Manager::CHOOSE,
				'options' => array(
					'text-left'   => array(
						'title' => esc_html__( 'Left', 'the-plus-addons-for-elementor-page-builder' ),
						'icon'  => 'eicon-text-align-left',
					),
					'text-center' => array(
						'title' => esc_html__( 'Center', 'the-plus-addons-for-elementor-page-builder' ),
						'icon'  => 'eicon-text-align-center',
					),
					'text-right'  => array(
						'title' => esc_html__( 'Right', 'the-plus-addons-for-elementor-page-builder' ),
						'icon'  => 'eicon-text-align-right',
					),
				),
				'default' => 'text-center',
			)
		);
		$this->add_control(
			'social_icon_verical',
			array(
				'label'     => esc_html__( 'Vertical Layout', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SWITCHER,
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => 'no',
				'separator' => 'before',
				'description' => wp_kses_post(
					sprintf(
						'<p class="tp-controller-label-text"><i>%s</i></p>',
						esc_html__( 'Enable this option to stack the social icons vertically instead of horizontally.', 'the-plus-addons-for-elementor-page-builder' ),
					)
				),
				'condition' => array(
					'styles!' => 'custom',
				),
			)
		);
		$this->add_responsive_control(
			'vl_max_width',
			array(
				'label'      => esc_html__( 'Max. Width', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::SLIDER,
				'size_units' => array( 'px', '%' ),
				'selectors'  => array(
					'{{WRAPPER}} .pt_plus_social_list.pt_plus_sl_vertical.style-14 ul.social_list' => 'max-width:{{SIZE}}{{UNIT}};',
					'{{WRAPPER}} .pt_plus_social_list.pt_plus_sl_vertical.style-15 ul.social_list li' => 'min-width:{{SIZE}}{{UNIT}};',
				),
				'condition'  => array(
					'styles'              => array( 'style-14', 'style-15' ),
					'social_icon_verical' => 'yes',
				),
			)
		);
		$this->end_controls_section();
		$this->start_controls_section(
			'tpebl_section_needhelp',
			array(
				'label' => esc_html__( 'Need Help?', 'the-plus-addons-for-elementor-page-builder' ),
				'tab'   => Controls_Manager::TAB_CONTENT,
			)
		);
		$this->add_control(
			'tpebl_help_control',
			array(
				'label'   => __( 'Need Help', 'the-plus-addons-for-elementor-page-builder' ),
				'type'    => 'tpae_need_help',
				'default' => array(
					array(
						'label' => __( 'Read Docs', 'the-plus-addons-for-elementor-page-builder' ),
						'url'   => 'https://theplusaddons.com/help/social-icons-for-elementor/?utm_source=wpbackend&utm_medium=elementoreditor&utm_campaign=widget',
					),
					array(
						'label' => __( 'Watch Video', 'the-plus-addons-for-elementor-page-builder' ),
						'url'   => 'https://www.youtube.com/watch?v=exz4Ahc-KeA',
					),
				),
			)
		);
		$this->end_controls_section();
		$this->start_controls_section(
			'section_social_styling',
			array(
				'label' => esc_html__( 'Style', 'the-plus-addons-for-elementor-page-builder' ),
				'tab'   => Controls_Manager::TAB_STYLE,
			)
		);
		$this->add_responsive_control(
			'social_icon_gap_margin',
			array(
				'label'      => esc_html__( 'Icons Between Gap', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::DIMENSIONS,
				'size_units' => array( 'px' ),
				'selectors'  => array(
					'{{WRAPPER}} .pt_plus_social_list ul.social_list li' => 'margin: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				),
			)
		);
		$this->add_responsive_control(
			'social_icon_gap_padding',
			array(
				'label'      => esc_html__( 'Icons Gap', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::DIMENSIONS,
				'size_units' => array( 'px' ),
				'selectors'  => array(
					'{{WRAPPER}} .pt_plus_social_list ul.social_list li a i' => 'padding: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				),
			)
		);
		$this->add_responsive_control(
			'height_social',
			array(
				'label'      => esc_html__( 'Height', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::SLIDER,
				'size_units' => array( 'px', '%' ),
				'default'    => array(
					'unit' => 'px',
					'size' => 50,
				),
				'selectors'  => array(
					'{{WRAPPER}} .pt_plus_social_list.style-15 ul.social_list li a' => 'height:{{SIZE}}{{UNIT}};',
				),
				'condition'  => array(
					'styles' => array( 'style-15' ),
				),
			)
		);
		$this->add_responsive_control(
			'icon_size',
			array(
				'type'        => Controls_Manager::SLIDER,
				'label'       => esc_html__( 'Icon Font Size', 'the-plus-addons-for-elementor-page-builder' ),
				'size_units'  => array( 'px' ),
				'default'     => array(
					'unit' => 'px',
					'size' => 15,
				),
				'range'       => array(
					'px' => array(
						'min'  => 8,
						'max'  => 150,
						'step' => 1,
					),
				),
				'render_type' => 'ui',
				'selectors'   => array(
					'{{WRAPPER}} .pt_plus_social_list ul.social_list .style-1 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-2 a i.fa,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-3 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-4 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-5 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-6 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-7 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-8 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-9 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-10 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-11 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-12 a .fa,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-13 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-14 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-15 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .custom a' => 'font-size: {{SIZE}}{{UNIT}};',
					'{{WRAPPER}} .pt_plus_social_list ul.social_list a > svg' => 'height: {{SIZE}}{{UNIT}}; width: {{SIZE}}{{UNIT}};',
				),

			)
		);
		$this->add_responsive_control(
			'social_icon_radius',
			array(
				'label'      => esc_html__( 'Border Radius', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::DIMENSIONS,
				'size_units' => array( 'px', '%' ),
				'selectors'  => array(
					'{{WRAPPER}} .pt_plus_social_list ul.social_list .style-1 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-2 a,					
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-4 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-5 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-6 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-7 a,
					{{WRAPPER}} .pt_plus_social_list ul.social_list .style-10 a' => 'border-radius: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				),
				'condition'  => array(
					'styles' => array( 'style-1', 'style-2', 'style-4', 'style-5', 'style-6', 'style-7', 'style-10' ),
				),
			)
		);
		$this->add_group_control(
			Group_Control_Typography::get_type(),
			array(
				'name'      => 'text_typography',
				'selector'  => '{{WRAPPER}} .pt_plus_social_list ul.social_list .style-1 a span,
				{{WRAPPER}} .pt_plus_social_list ul.social_list .style-2 a span,
				{{WRAPPER}} .pt_plus_social_list ul.social_list .style-4 a span,
				{{WRAPPER}} .pt_plus_social_list ul.social_list .style-10 a span,
				{{WRAPPER}} .pt_plus_social_list ul.social_list .style-12 a span,
				{{WRAPPER}} .pt_plus_social_list ul.social_list .style-14 a span,
				{{WRAPPER}} .pt_plus_social_list ul.social_list .style-15 a span',
				'condition' => array(
					'styles' => array( 'style-1', 'style-2', 'style-4', 'style-10', 'style-12', 'style-14', 'style-15' ),
				),
			)
		);
		$this->add_responsive_control(
			'social_icon_width',
			array(
				'type'        => Controls_Manager::SLIDER,
				'label'       => esc_html__( 'Icon Width', 'the-plus-addons-for-elementor-page-builder' ),
				'size_units'  => array( 'px' ),
				'range'       => array(
					'px' => array(
						'min'  => 0,
						'max'  => 400,
						'step' => 1,
					),
				),
				'default'     => array(
					'unit' => 'px',
					'size' => 60,
				),
				'render_type' => 'ui',
				'selectors'   => array(
					'{{WRAPPER}} .pt_plus_social_list.custom ul.social_list li a' => 'width: {{SIZE}}{{UNIT}};',
				),
				'condition'   => array(
					'styles' => 'custom',
				),
				'separator'   => 'before',
			)
		);
		$this->add_responsive_control(
			'social_icon_height',
			array(
				'type'        => Controls_Manager::SLIDER,
				'label'       => esc_html__( 'Icon Height', 'the-plus-addons-for-elementor-page-builder' ),
				'size_units'  => array( 'px' ),
				'range'       => array(
					'px' => array(
						'min'  => 0,
						'max'  => 400,
						'step' => 1,
					),
				),
				'default'     => array(
					'unit' => 'px',
					'size' => 40,
				),
				'render_type' => 'ui',
				'selectors'   => array(
					'{{WRAPPER}} .pt_plus_social_list.custom ul.social_list li a' => 'height: {{SIZE}}{{UNIT}};',
				),
				'condition'   => array(
					'styles' => 'custom',
				),
			)
		);
		$this->add_control(
			'social_icon_border',
			array(
				'label'     => esc_html__( 'Box Border', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SWITCHER,
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => 'no',
				'separator' => 'before',
				'condition' => array(
					'styles' => 'custom',
				),
			)
		);
		$this->add_control(
			'social_border_style',
			array(
				'label'     => esc_html__( 'Border Style', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SELECT,
				'default'   => 'solid',
				'options'   => array(
					'none'   => esc_html__( 'None', 'the-plus-addons-for-elementor-page-builder' ),
					'solid'  => esc_html__( 'Solid', 'the-plus-addons-for-elementor-page-builder' ),
					'dotted' => esc_html__( 'Dotted', 'the-plus-addons-for-elementor-page-builder' ),
					'dashed' => esc_html__( 'Dashed', 'the-plus-addons-for-elementor-page-builder' ),
					'groove' => esc_html__( 'Groove', 'the-plus-addons-for-elementor-page-builder' ),
				),
				'selectors' => array(
					'{{WRAPPER}} .pt_plus_social_list.custom ul.social_list li a' => 'border-style: {{VALUE}};',
				),
				'condition' => array(
					'styles'             => 'custom',
					'social_icon_border' => 'yes',
				),
			)
		);
		$this->add_responsive_control(
			'social_border_width',
			array(
				'label'      => esc_html__( 'Border Width', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::DIMENSIONS,
				'size_units' => array( 'px', '%' ),
				'default'    => array(
					'top'    => 1,
					'right'  => 1,
					'bottom' => 1,
					'left'   => 1,
				),
				'selectors'  => array(
					'{{WRAPPER}} .pt_plus_social_list.custom ul.social_list li a' => 'border-width: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				),
				'condition'  => array(
					'styles'             => 'custom',
					'social_icon_border' => 'yes',
				),
			)
		);
		$this->start_controls_tabs( 'tabs_border_style' );
		$this->start_controls_tab(
			'tab_border_normal',
			array(
				'label'     => esc_html__( 'Normal', 'the-plus-addons-for-elementor-page-builder' ),
				'condition' => array(
					'styles' => 'custom',
				),
			)
		);
		$this->add_responsive_control(
			'social_border_radius',
			array(
				'label'      => esc_html__( 'Border Radius', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::DIMENSIONS,
				'size_units' => array( 'px', '%' ),
				'selectors'  => array(
					'{{WRAPPER}} .pt_plus_social_list.custom ul.social_list li a' => 'border-radius: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				),
				'condition'  => array(
					'styles' => 'custom',
				),
			)
		);
		$this->end_controls_tab();
		$this->start_controls_tab(
			'tab_border_hover',
			array(
				'label'     => esc_html__( 'Hover', 'the-plus-addons-for-elementor-page-builder' ),
				'condition' => array(
					'styles' => 'custom',
				),
			)
		);
		$this->add_responsive_control(
			'social_border_hover_radius',
			array(
				'label'      => esc_html__( 'Border Radius', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::DIMENSIONS,
				'size_units' => array( 'px', '%' ),
				'selectors'  => array(
					'{{WRAPPER}} .pt_plus_social_list.custom ul.social_list li:hover a' => 'border-radius: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				),
				'condition'  => array(
					'styles' => 'custom',
				),
			)
		);
		$this->end_controls_tab();
		$this->end_controls_tabs();
		$this->add_control(
			'social_icon_shadow_options',
			array(
				'label'     => esc_html__( 'Box Shadow Options', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::HEADING,
				'separator' => 'before',
				'condition' => array(
					'styles' => 'custom',
				),
			)
		);
		$this->start_controls_tabs( 'tabs_shadow_style' );
		$this->start_controls_tab(
			'tab_shadow_normal',
			array(
				'label'     => esc_html__( 'Normal', 'the-plus-addons-for-elementor-page-builder' ),
				'condition' => array(
					'styles' => 'custom',
				),
			)
		);
		$this->add_group_control(
			Group_Control_Box_Shadow::get_type(),
			array(
				'name'      => 'social_icon_box_shadow',
				'selector'  => '{{WRAPPER}} .pt_plus_social_list.custom ul.social_list li a',
				'condition' => array(
					'styles' => 'custom',
				),
			)
		);
		$this->end_controls_tab();
		$this->start_controls_tab(
			'tab_shadow_hover',
			array(
				'label'     => esc_html__( 'Hover', 'the-plus-addons-for-elementor-page-builder' ),
				'condition' => array(
					'styles' => 'custom',
				),
			)
		);
		$this->add_group_control(
			Group_Control_Box_Shadow::get_type(),
			array(
				'name'      => 'social_icon_box_hover_shadow',
				'selector'  => '{{WRAPPER}} .pt_plus_social_list.custom ul.social_list li:hover a',
				'condition' => array(
					'styles' => 'custom',
				),
			)
		);
		$this->end_controls_tab();
		$this->end_controls_tabs();
		$this->end_controls_section();

		$Plus_Listing_block        = 'Plus_Listing_block';
		$tp_hide_columns_animation = true;
		$tp_enable_global_scroll_animation = true;
		include L_THEPLUS_PATH . 'modules/widgets/theplus-widget-animation.php';

		include L_THEPLUS_PATH . 'modules/widgets/theplus-profeatures.php';
	}

	/**
	 * Register controls.
	 *
	 * @since 1.0.1
	 * @version 5.4.2
	 */
	protected function render() {
		$settings = $this->get_settings_for_display();
		$settings = TP_Global_Scroll_Animation_Helper::resolve_widget_settings( $settings );

		$styles        = ! empty( $settings['styles'] ) ? $settings['styles'] : '';
		$social_align  = $settings['social_align'];
		$social_align .= ! empty( $settings['social_align_tablet'] ) ? ' tsocial' . $settings['social_align_tablet'] : '';
		$social_align .= ! empty( $settings['social_align_mobile'] ) ? ' msocial' . $settings['social_align_mobile'] : '';

		$social_icon_verical = isset( $settings['social_icon_verical'] ) ? $settings['social_icon_verical'] : '';

		$si_v_class = '';

		if ( 'yes' === $social_icon_verical ) {
			$si_v_class = ' pt_plus_sl_vertical';
		}

		$social_animation = '';
		$social_chaffle   = '';
		$hover_style      = '';
		$social_text      = '';
		$link             = '';
		$link_atts_title  = '';
		$link_atts_url    = '';
		$link_atts_target = '';

		$hover_animation = ! empty( $settings['hover_animation'] ) ? $settings['hover_animation'] : '';

		if ( 'style-14' === $styles || 'style-15' === $styles ) {

			if ( 'hover-1' === $hover_animation ) {
				$social_animation = 'social-faded';
			} elseif ( 'hover-2' === $hover_animation ) {
				$social_animation = 'socail-chaffal';
				$social_chaffle   = 'ts-chaffle';
			}
		}

		$Plus_Listing_block = 'Plus_Listing_block';
		$animated_columns   = '';

		include L_THEPLUS_PATH . 'modules/widgets/theplus-widget-animation-attr.php';

		$social  = '<div class="pt_plus_social_list ' . esc_attr( $si_v_class ) . ' ' . esc_attr( $social_align ) . ' ' . esc_attr( $styles ) . ' ' . esc_attr( $animated_class ) . '" ' . $animation_attr . '>';
		$social .= '<ul class="social_list ' . esc_attr( $social_animation ) . '">';

		$pt_plus_sn = ! empty( $settings['pt_plus_social_networks'] ) ? $settings['pt_plus_social_networks'] : '';

		if ( ! empty( $pt_plus_sn ) ) {
			foreach ( $pt_plus_sn as $network ) {

				$id = wp_rand( 1000, 10000000 );

				/*
				 * SI2 (widget-test/social-icon, Medium): these three used to be
				 * initialised once before this loop and only ever set inside it,
				 * never reset -- so once any icon turned target="_blank" or
				 * rel="nofollow" on, every later icon in the same widget inherited
				 * it even with that option explicitly off. Now that SI1 (below,
				 * the esc_attr() double-escaping that made target/rel dead) is
				 * fixed and these attributes actually function, this leak stops
				 * being cosmetic -- a later icon would really open a new tab and
				 * carry a nofollow the author never set. Resetting per-icon here
				 * is what makes SI1 safe to ship.
				 */
				$link_atts_url    = '';
				$link_atts_target = '';
				$link_atts_title  = '';

				$pt_social_ic = ! empty( $network['pt_plus_social_icons'] ) ? $network['pt_plus_social_icons'] : '';

				$custom_icons_opt = ! empty( $network['custom_icons_opt'] ) ? $network['custom_icons_opt'] : 'icon';

				$pt_cust_icon = ! empty( $network['pt_plus_social_icon_custom'] ) ? $network['pt_plus_social_icon_custom'] : '';
				$social_url   = ! empty( $network['social_url'] ) ? $network['social_url'] : '';
				$select_svg   = ! empty( $network['select_custom_svg'] ) ? $network['select_custom_svg'] : '';

				if ( ! empty( $pt_social_ic ) && ! empty( $social_url['url'] ) ) {

					if( 'custom' === $pt_social_ic ) {
						if( 'icon' === $custom_icons_opt && ! empty( $pt_cust_icon ) ) {
							$icon = $pt_cust_icon;
						} else if ( 'custom-svg' === $custom_icons_opt && ! empty( $select_svg ) ) {
							ob_start();
							\Elementor\Icons_Manager::render_icon( $select_svg, array( 'aria-hidden' => 'true' ) );
							$icon = ob_get_contents();
							ob_end_clean();
						}
					} else {
						$icon = $pt_social_ic;
					}


					// if ( 'custom' === $pt_social_ic && ! empty( $pt_cust_icon ) ) {
					// 	$icon = $pt_cust_icon;
					// } elseif ( ! empty( $pt_social_ic ) ) {
					// 	$icon = $pt_social_ic;
					// }

					if ( ! empty( $social_url['url'] ) ) {
						$link_atts_url = 'href="' . esc_url( $social_url['url'] ) . '"';
					}

					if ( ! empty( $social_url['is_external'] ) ) {
						$link_atts_target = 'target="_blank"';
					}

					if ( ! empty( $social_url['nofollow'] ) ) {
						$link_atts_title = 'rel="nofollow"';
					}

					$soc_txt = ! empty( $network['social_text'] ) ? $network['social_text'] : '';

					if ( ! empty( $soc_txt ) && ( 'style-1' === $styles || 'style-2' === $styles || 'style-4' === $styles || 'style-10' === $styles || 'style-12' === $styles || 'style-14' === $styles || 'style-15' === $styles || 'custom' === $styles ) ) {
						$social_text = '<span class="' . esc_attr( $social_chaffle ) . '" data-lang="en">' . wp_kses_post( $soc_txt ) . '</span>';
					}

					/*
					 * A11Y-016: in the common configuration (icon-only, no
					 * social_text filled in -- the field is empty by
					 * default) the link had no accessible name at all: the
					 * icon is a bare <i> with no text node, and
					 * $link_atts_title is never actually a `title=`
					 * attribute (it's only ever `rel="nofollow"`, despite
					 * the name). Derive a label from the network slug
					 * (pt_plus_social_icons, e.g. 'fa-facebook' ->
					 * 'Facebook') when there's no visible text, and mark
					 * the decorative icon aria-hidden.
					 */
					if ( empty( $social_text ) ) {
						if ( 'custom' === $pt_social_ic ) {
							$link_atts_label = 'aria-label="' . esc_attr__( 'Social link', 'the-plus-addons-for-elementor-page-builder' ) . '"';
						} else {
							$network_label    = ucwords( str_replace( array( 'fa-', '-' ), array( '', ' ' ), $pt_social_ic ) );
							$link_atts_label  = 'aria-label="' . esc_attr( $network_label ) . '"';
						}
					} else {
						// Reset explicitly: $network loops without re-initializing this
						// variable, and a visible-text network must not inherit an
						// aria-label left over from a prior icon-only iteration.
						$link_atts_label = '';
					}

					if ( 'custom' === $pt_social_ic && 'custom-svg' === $custom_icons_opt && ! empty( $select_svg ) ) {
						$icon_html = $icon;
						$icon = '';
					} else {
						$icon_html = '<i class="fa fab ' . esc_attr( $icon ) . '" aria-hidden="true"></i>';
					}

					if ( 'style-6' === $styles ) {
						$hover_style = '<i class="social-hover-style"></i>';
					}

					if ( 'style-9' === $styles ) {
						$hover_style = '<span class="line-top-left style-' . esc_attr( $icon ) . '"></span><span class="line-top-center style-' . esc_attr( $icon ) . '"></span><span class="line-top-right style-' . esc_attr( $icon ) . '"></span><span class="line-bottom-left style-' . esc_attr( $icon ) . '"></span><span class="line-bottom-center style-' . esc_attr( $icon ) . '"></span><span class="line-bottom-right style-' . esc_attr( $icon ) . '"></span>';
					}

					$continuous_animation = '';

					$plus_con_ani = ! empty( $network['plus_continuous_animation'] ) ? $network['plus_continuous_animation'] : '';
					$plus_hov_ani = ! empty( $network['plus_animation_hover'] ) ? $network['plus_animation_hover'] : '';

					if ( 'yes' === $plus_con_ani ) {
						if ( 'yes' === $plus_hov_ani ) {
							$animation_class = 'hover_';
						} else {
							$animation_class = 'image-';
						}

						$continuous_animation = $animation_class . $network['plus_animation_effect'];
					}

					$uid_social = uniqid( 'social' ) . $network['_id'];

					$social .= '<li id="' . esc_attr( $uid_social ) . '" class="elementor-repeater-item-' . esc_attr( $network['_id'] ) . ' ' . esc_attr( $styles ) . ' social-' . esc_attr( $icon ) . ' social-' . esc_attr( $id ) . ' ' . esc_attr( $continuous_animation ) . '" ' . $this->get_render_attribute_string( '_tooltip' ) . '>';

						$social .= '<div class="social-loop-inner ' . esc_attr( $animated_columns ) . '">';
							
							$social .= '<a ' . $link_atts_url . ' ' . $link_atts_title . ' ' . $link_atts_target . ' ' . $link_atts_label . '>' . $icon_html  . $social_text . $hover_style . '</a>';

						$social .= '</div>';

					$social .= '</li>';
				}
			}
		}
		$social .= '</ul>';
		$social .= '</div>';
		echo tpae_kses_widget( $social );
	}
}
