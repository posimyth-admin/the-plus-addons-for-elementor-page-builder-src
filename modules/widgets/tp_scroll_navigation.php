<?php
/**
 * Widget Name: Scroll Navigation
 * Description: navigation bar Scrolling Effect scroll event.
 * Author: Theplus
 * Author URI: https://posimyth.com
 *
 * @package ThePlus
 */

namespace TheplusAddons\Widgets;

use TheplusAddons\Widgets\Base\Plus_Widget_Base;
use Elementor\Controls_Manager;
use Elementor\Group_Control_Typography;
use Elementor\Group_Control_Border;
use Elementor\Group_Control_Background;
use Elementor\Group_Control_Box_Shadow;
use Elementor\Core\Kits\Documents\Tabs\Global_Typography;

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Class L_ThePlus_Scroll_Navigation
 */
class L_ThePlus_Scroll_Navigation extends Plus_Widget_Base {

	/**
	 * Get Widget Name.
	 *
	 * @since 1.0.0
	 * @version 5.4.2
	 */
	public function get_name() {
		return 'tp-scroll-navigation';
	}
	/**
	 * Get Widget Title.
	 *
	 * @since 1.0.0
	 * @version 5.4.2
	 */
	public function get_title() {
		return esc_html__( 'Scroll Navigation', 'the-plus-addons-for-elementor-page-builder' );
	}

	/**
	 * Get Widget Icon.
	 *
	 * @since 1.0.0
	 * @version 5.4.2
	 */
	public function get_icon() {
		return 'theplus-i-scroll-navigation tpae-editor-logo';
	}

	/**
	 * Get Widget categories.
	 *
	 * @since 1.0.0
	 * @version 5.4.2
	 */
	public function get_categories() {
		return array( 'plus-creative' );
	}

	/**
	 * Get Widget keywords.
	 *
	 * @since 1.0.0
	 * @version 5.4.2
	 */
	public function get_keywords() {
		return array( 'Tp Scroll Animation', 'Scroll Sequence', 'Image Gallery Animation', 'Dynamic Scroll Effects', 'Interactive Image Sequences', 'Image Sequence Animation', 'Sequence Scrolling' );
	}
	/**
	 * It is use for widget add in catch or not.
	 *
	 * @since 6.1.0
	 */
	public function is_dynamic_content(): bool {
		return false;
	}	/**
	 * Register controls.
	 *
	 * @since 1.0.0
	 * @version 5.4.2
	 */
	protected function register_controls() {
		$this->start_controls_section(
			'content_section',
			array(
				'label' => esc_html__( 'Scroll Navigation', 'the-plus-addons-for-elementor-page-builder' ),
				'tab'   => Controls_Manager::TAB_CONTENT,
			)
		);
		$this->add_control(
			'tpae_preset_controller',
			array(
				'type'        => 'tpae_preset_button',
				'temp_id'     => 17342,
				'label_block' => true,
			)
		);
		$this->add_control(
			'scroll_navigation_style',
			array(
				'label'       => esc_html__( 'Style', 'the-plus-addons-for-elementor-page-builder' ),
				'label_block' => true,
				'type'        => Controls_Manager::VISUAL_CHOICE,
				'default'     => 'style-1',
				'options'     => array(
					'style-1' => array(
						'title' => esc_html__( 'Style 1', 'the-plus-addons-for-elementor-page-builder' ),
						'image' => esc_url( L_THEPLUS_ASSETS_URL . 'images/widget-style/scroll-navigation/style-1.svg' ),
					),
					'style-2' => array(
						'title' => esc_html__( 'Style 2 (Pro)', 'the-plus-addons-for-elementor-page-builder' ),
						'image' => esc_url( L_THEPLUS_ASSETS_URL . 'images/widget-style/scroll-navigation/style-2-pro.svg' ),
					),
					'style-3' => array(
						'title' => esc_html__( 'Style 3 (Pro)', 'the-plus-addons-for-elementor-page-builder' ),
						'image' => esc_url( L_THEPLUS_ASSETS_URL . 'images/widget-style/scroll-navigation/style-3-pro.svg' ),
					),
					'style-4' => array(
						'title' => esc_html__( 'Style 4 (Pro)', 'the-plus-addons-for-elementor-page-builder' ),
						'image' => esc_url( L_THEPLUS_ASSETS_URL . 'images/widget-style/scroll-navigation/style-4-pro.svg' ),
					),
					'style-5' => array(
						'title' => esc_html__( 'Style 5 (Pro)', 'the-plus-addons-for-elementor-page-builder' ),
						'image' => esc_url( L_THEPLUS_ASSETS_URL . 'images/widget-style/scroll-navigation/style-5-pro.svg' ),
					),
				),
				'columns'     => 3,
				'classes'     => 'tpae-visual_choice',
			)
		);
		$this->add_control(
			'scroll_navigation_style_pro',
			array(
				'type'        => 'tpae_pro_feature',
				'label_block' => true,
				'condition'   => array(
					'scroll_navigation_style!' => 'style-1',
				),
			)
		);
		$nav_direction_desc = wp_kses_post(
			sprintf(
				'<p class="tp-controller-label-text"><i>%s</i></p>',
				esc_html__( 'Set where the scroll navigation appears on the screen (left, right, center, etc.) based on your layout preference.', 'the-plus-addons-for-elementor-page-builder' )
			)
		);
		$this->add_control(
			'scroll_navigation_direction',
			array(
				'label'       => esc_html__( 'Direction', 'the-plus-addons-for-elementor-page-builder' ),
				'type'        => Controls_Manager::SELECT,
				'default'     => 'right',
				'options'     => array(
					'left'         => esc_html__( 'Middle Left', 'the-plus-addons-for-elementor-page-builder' ),
					'right'        => esc_html__( 'Middle Right', 'the-plus-addons-for-elementor-page-builder' ),
					'top'          => esc_html__( 'Top', 'the-plus-addons-for-elementor-page-builder' ),
					'top_left'     => esc_html__( 'Top Left', 'the-plus-addons-for-elementor-page-builder' ),
					'top_right'    => esc_html__( 'Top Right', 'the-plus-addons-for-elementor-page-builder' ),
					'bottom'       => esc_html__( 'Bottom', 'the-plus-addons-for-elementor-page-builder' ),
					'bottom_left'  => esc_html__( 'Bottom Left', 'the-plus-addons-for-elementor-page-builder' ),
					'bottom_right' => esc_html__( 'Bottom Right', 'the-plus-addons-for-elementor-page-builder' ),
				),
				'description' => $nav_direction_desc,
				'condition'   => array(
					'scroll_navigation_style' => array( 'style-1' ),
				),
			)
		);
		$this->add_control(
			'scroll_navigation_direction_st4',
			array(
				'label'       => esc_html__( 'Direction', 'the-plus-addons-for-elementor-page-builder' ),
				'type'        => Controls_Manager::SELECT,
				'default'     => 'right',
				'options'     => array(
					'left'  => esc_html__( 'Middle Left (Pro)', 'the-plus-addons-for-elementor-page-builder' ),
					'right' => esc_html__( 'Middle Right (Pro)', 'the-plus-addons-for-elementor-page-builder' ),
				),
				'description' => $nav_direction_desc,
				'condition'   => array(
					'scroll_navigation_style' => array( 'style-2', 'style-4' ),
				),
			)
		);
		$this->add_control(
			'scroll_navigation_direction_inner',
			array(
				'label'     => esc_html__( 'Position', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SELECT,
				'default'   => 'p_center',
				'options'   => array(
					'p_left'   => esc_html__( 'Left (Pro)', 'the-plus-addons-for-elementor-page-builder' ),
					'p_right'  => esc_html__( 'Right (Pro)', 'the-plus-addons-for-elementor-page-builder' ),
					'p_center' => esc_html__( 'Center (Pro)', 'the-plus-addons-for-elementor-page-builder' ),
				),
				'condition' => array(
					'scroll_navigation_direction' => array( 'top', 'bottom' ),
					'scroll_navigation_style!'    => array( 'style-2', 'style-4' ),
				),
			)
		);
		$this->add_control(
			'scroll_navigation_display_counter',
			array(
				'label'     => esc_html__( 'Display Counter', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SWITCHER,
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => 'no',
				'separator' => 'before',
				'condition' => array(
					'scroll_navigation_style' => array( 'style-2', 'style-4' ),
				),

			)
		);
		$this->add_control(
			'scroll_navigation_display_counter_options',
			array(
				'type'        => 'tpae_pro_feature',
				'label_block' => true,
				'default'     => '',
				'condition'   => array(
					'scroll_navigation_style'           => array( 'style-2', 'style-4' ),
					'scroll_navigation_display_counter' => array( 'yes' ),
				),
			)
		);
		$this->add_control(
			'scroll_navigation_popover',
			array(
				'label'     => esc_html__( 'Navigation Position', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::POPOVER_TOGGLE,
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => 'no',
			)
		);
		$this->start_popover();
		$this->add_responsive_control(
			'navigation_left',
			array(
				'label'      => esc_html__( 'Left', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::SLIDER,
				'size_units' => array( 'px', '%' ),
				'range'      => array(
					'px' => array(
						'min'  => -500,
						'max'  => 500,
						'step' => 1,
					),
					'%'  => array(
						'min'  => -100,
						'max'  => 100,
						'step' => 1,
					),
				),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation' => 'left: {{SIZE}}{{UNIT}};',
				),
			)
		);
		$this->add_responsive_control(
			'navigation_right',
			array(
				'label'      => esc_html__( 'Right', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::SLIDER,
				'size_units' => array( 'px', '%' ),
				'range'      => array(
					'px' => array(
						'min'  => -500,
						'max'  => 500,
						'step' => 1,
					),
					'%'  => array(
						'min'  => -100,
						'max'  => 100,
						'step' => 1,
					),
				),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation' => 'right: {{SIZE}}{{UNIT}};',
				),
			)
		);
		$this->add_responsive_control(
			'navigation_top',
			array(
				'label'      => esc_html__( 'Top', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::SLIDER,
				'size_units' => array( 'px', '%' ),
				'range'      => array(
					'px' => array(
						'min'  => -500,
						'max'  => 500,
						'step' => 1,
					),
					'%'  => array(
						'min'  => -100,
						'max'  => 100,
						'step' => 1,
					),
				),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation' => 'top: {{SIZE}}{{UNIT}};',
				),
			)
		);
		$this->add_responsive_control(
			'navigation_bottom',
			array(
				'label'      => esc_html__( 'Bottom', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::SLIDER,
				'size_units' => array( 'px', '%' ),
				'range'      => array(
					'px' => array(
						'min'  => -500,
						'max'  => 500,
						'step' => 1,
					),
					'%'  => array(
						'min'  => -100,
						'max'  => 100,
						'step' => 1,
					),
				),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation' => 'bottom: {{SIZE}}{{UNIT}};',
				),
			)
		);
		$this->end_popover();
		$this->add_control(
			'scroll_navigation_tooltip_display_style',
			array(
				'label'     => esc_html__( 'Tooltip Display Style', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SELECT,
				'default'   => 'on-default',
				'options'   => array(
					'on-hover'          => esc_html__( 'On Hover', 'the-plus-addons-for-elementor-page-builder' ),
					'on-active-section' => esc_html__( 'On Active Section (Pro)', 'the-plus-addons-for-elementor-page-builder' ),
					'on-default'        => esc_html__( 'Default', 'the-plus-addons-for-elementor-page-builder' ),
				),
				'separator' => 'before',
			)
		);
		$this->add_control(
			'tooltip_style_options_pro',
			array(
				'type'        => 'tpae_pro_feature',
				'label_block' => true,
				'default'     => '',
				'condition'   => array(
					'scroll_navigation_tooltip_display_style' => 'on-active-section',
				),
			)
		);
		$repeater = new \Elementor\Repeater();

		$repeater->add_control(
			'scroll_navigation_section_id',
			array(
				'label'       => esc_html__( 'Section ID', 'the-plus-addons-for-elementor-page-builder' ),
				'type'        => Controls_Manager::TEXT,
				'ai'          => false,
				'default'     => __( 'section-id', 'the-plus-addons-for-elementor-page-builder' ),
				'description' => wp_kses_post(
					sprintf(
						'<p class="tp-controller-label-text"><i>%s</i></p>',
						esc_html__( 'Enter the section ID of the page section you want to link with this navigation item. Make sure the same ID is added to the target section.', 'the-plus-addons-for-elementor-page-builder' ),
					)
				),
			)
		);
		$repeater->add_control(
			'display_tool_tip',
			array(
				'label'       => esc_html__( 'Tooltip', 'the-plus-addons-for-elementor-page-builder' ),
				'type'        => Controls_Manager::SWITCHER,
				'label_on'    => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off'   => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'default'     => 'no',
				'separator'   => 'before',
				'description' => wp_kses_post(
					sprintf(
						'<p class="tp-controller-label-text"><i>%s</i></p>',
						esc_html__( 'Enable this to show helpful text when users hover over the navigation item.', 'the-plus-addons-for-elementor-page-builder' ),
					)
				),
			)
		);
		$repeater->add_control(
			'tooltip_menu_title',
			array(
				'label'     => esc_html__( 'Tooltip Title', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::TEXT,
				'ai'        => false,
				'default'   => '',
				'dynamic'   => array( 'active' => true ),
				'condition' => array(
					'display_tool_tip' => 'yes',
				),
			)
		);

		$repeater->add_control(
			'display_tool_tip_icon',
			array(
				'label'     => esc_html__( 'Icon', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SWITCHER,
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => 'no',
				'separator' => 'before',
			)
		);
		$repeater->add_control(
			'loop_icon_style',
			array(
				'label'     => esc_html__( 'Icon Font', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SELECT,
				'default'   => 'font_awesome',
				'options'   => array(
					'font_awesome'   => esc_html__( 'Font Awesome', 'the-plus-addons-for-elementor-page-builder' ),
					'font_awesome_5' => esc_html__( 'Font Awesome 5', 'the-plus-addons-for-elementor-page-builder' ),
					'icon_mind'      => esc_html__( 'Icons Mind (Pro)', 'the-plus-addons-for-elementor-page-builder' ),
				),
				'condition' => array(
					'display_tool_tip_icon' => 'yes',
				),
			)
		);
		$repeater->add_control(
			'icon_fs_popover_toggle',
			array(
				'label'        => esc_html__( 'Font Awesome', 'the-plus-addons-for-elementor-page-builder' ),
				'type'         => Controls_Manager::POPOVER_TOGGLE,
				'label_off'    => esc_html__( 'Default', 'the-plus-addons-for-elementor-page-builder' ),
				'label_on'     => esc_html__( 'Custom', 'the-plus-addons-for-elementor-page-builder' ),
				'return_value' => 'yes',
				'default'      => 'yes',
				'condition'    => array(
					'loop_icon_style'       => 'font_awesome',
					'display_tool_tip_icon' => 'yes',
				),
			)
		);
		$repeater->start_popover();
		$repeater->add_control(
			'loop_icon_fontawesome',
			array(
				'label'     => esc_html__( 'Icon Library', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::ICON,
				'default'   => 'fa fa-bank',
				'condition' => array(
					'loop_icon_style'       => 'font_awesome',
					'display_tool_tip_icon' => 'yes',
				),
			)
		);
		$repeater->end_popover();
		$repeater->add_control(
			'icon_f5_popover_toggle',
			array(
				'label'        => esc_html__( 'Font Awesome 5', 'the-plus-addons-for-elementor-page-builder' ),
				'type'         => Controls_Manager::POPOVER_TOGGLE,
				'label_off'    => esc_html__( 'Default', 'the-plus-addons-for-elementor-page-builder' ),
				'label_on'     => esc_html__( 'Custom', 'the-plus-addons-for-elementor-page-builder' ),
				'return_value' => 'yes',
				'default'      => 'yes',
				'condition'    => array(
					'loop_icon_style'       => 'font_awesome_5',
					'display_tool_tip_icon' => 'yes',
				),
			)
		);
		$repeater->start_popover();
		$repeater->add_control(
			'loop_icon_fontawesome_5',
			array(
				'label'     => esc_html__( 'Icon Library', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::ICONS,
				'default'   => array(
					'value'   => 'fas fa-plus',
					'library' => 'solid',
				),
				'condition' => array(
					'loop_icon_style'       => 'font_awesome_5',
					'display_tool_tip_icon' => 'yes',
				),
			)
		);
		$repeater->end_popover();
		$repeater->add_control(
			'tp_keyboard_scrolling_options',
			array(
				'type'        => 'tpae_pro_feature',
				'label_block' => true,
				'default'     => '',
				'condition'   => array(
					'loop_icon_style'       => 'icon_mind',
					'display_tool_tip_icon' => 'yes',
				),
			)
		);
		$this->add_control(
			'scroll_navigation_menu_list',
			array(
				'label'     => esc_html__( 'Scroll Navigation List', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::REPEATER,
				'fields'    => $repeater->get_controls(),
				'default'   => array(
					array(
						'loop_image_icon'       => 'icon',
						'loop_icon_style'       => 'font_awesome',
						'loop_icon_fontawesome' => 'fa fa-dot-circle-o',
					),

				),
				'separator' => 'before',
			)
		);
		$this->add_control(
			'pagescroll_connection',
			array(
				'label'     => esc_html__( 'Page Scroll Connection', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SWITCHER,
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => 'no',
				'separator' => 'before',
				'description' => wp_kses_post(
					sprintf(
						'<p class="tp-controller-label-text"><i>%s</i></p>',
						esc_html__( 'Enable this to link the element with a page scroll interaction so it reacts or syncs based on how the page is scrolled.', 'the-plus-addons-for-elementor-page-builder' ),
					)
				),
			)
		);
		$this->add_control(
			'pagescroll_connection_options',
			array(
				'type'        => 'tpae_pro_feature',
				'label_block' => true,
				'default'     => '',
				'condition'   => array(
					'pagescroll_connection' => array( 'yes' ),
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
					),
					array(
						'label' => __( 'Watch Video', 'the-plus-addons-for-elementor-page-builder' ),
						'url'   => 'https://www.youtube.com/watch?v=vAg6GNktZTQ',
					),
				),
			)
		);
		$this->end_controls_section();

		$this->start_controls_section(
			'section_navigation_styling',
			array(
				'label' => esc_html__( 'Navigation Style', 'the-plus-addons-for-elementor-page-builder' ),
				'tab'   => Controls_Manager::TAB_STYLE,
			)
		);
		$this->add_responsive_control(
			'navigation_icon_height_width',
			array(
				'label'      => esc_html__( 'Icon Height/Width', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::SLIDER,
				'size_units' => array( 'px' ),
				'range'      => array(
					'px' => array(
						'min'  => 0,
						'max'  => 25,
						'step' => 1,
					),
				),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__dot,{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__dot:hover,{{WRAPPER}} .theplus-scroll-navigation a.theplus-scroll-navigation__item._mPS2id-h.highlight .theplus-scroll-navigation__dot,
					{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__dot:before,{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__dot:hover:before,{{WRAPPER}} .theplus-scroll-navigation a.theplus-scroll-navigation__item._mPS2id-h.highlight .theplus-scroll-navigation__dot' => 'width: {{SIZE}}{{UNIT}};height: {{SIZE}}{{UNIT}};line-height: {{SIZE}}{{UNIT}};',
					'{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__inner' => 'min-width: {{SIZE}}{{UNIT}};',
				),
				'condition'  => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_responsive_control(
			'navigation_icon_spacing_other_all_margin',
			array(
				'label'      => esc_html__( 'Icon Spacing', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::SLIDER,
				'size_units' => array( 'px', '%' ),
				'range'      => array(
					'px' => array(
						'min'  => 0,
						'max'  => 100,
						'step' => 1,
					),
				),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation.s_n_top_left a.theplus-scroll-navigation__item,
					{{WRAPPER}} .theplus-scroll-navigation.s_n_top_right a.theplus-scroll-navigation__item,
					{{WRAPPER}} .theplus-scroll-navigation.s_n_bottom_left a.theplus-scroll-navigation__item,
					{{WRAPPER}} .theplus-scroll-navigation.s_n_bottom_right a.theplus-scroll-navigation__item,
					{{WRAPPER}} .theplus-scroll-navigation.s_n_left a.theplus-scroll-navigation__item,
					{{WRAPPER}} .theplus-scroll-navigation.s_n_right a.theplus-scroll-navigation__item' => 'margin-top: {{SIZE}}{{UNIT}};margin-bottom: {{SIZE}}{{UNIT}};',
				),
				'condition'  => array(
					'scroll_navigation_direction'     => array( 'left', 'right', 'top_left', 'top_right', 'bottom_left', 'bottom_right' ),
					'scroll_navigation_direction_st4' => array( 'left', 'right' ),
					'scroll_navigation_style'         => 'style-1',
				),
			)
		);
		$this->start_controls_tabs( 'scroll_navigation_icon_style' );
		$this->start_controls_tab(
			'scroll_navigation_icon_normal',
			array(
				'label'     => esc_html__( 'Normal', 'the-plus-addons-for-elementor-page-builder' ),
				'condition' => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_control(
			'scroll_navigation_icon_color_normal',
			array(
				'label'     => esc_html__( 'Color', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::COLOR,
				'selectors' => array(
					'{{WRAPPER}} .theplus-scroll-navigation.style-1 .theplus-scroll-navigation__dot' => 'background-color: {{VALUE}}',
				),
				'condition' => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_group_control(
			Group_Control_Border::get_type(),
			array(
				'name'      => 'scroll_navigation_icon_border_normal',
				'label'     => esc_html__( 'Border', 'the-plus-addons-for-elementor-page-builder' ),
				'selector'  => '{{WRAPPER}} .theplus-scroll-navigation.style-1 .theplus-scroll-navigation__dot',
				'condition' => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->end_controls_tab();
		$this->start_controls_tab(
			'scroll_navigation_icon_hover',
			array(
				'label'     => esc_html__( 'Hover', 'the-plus-addons-for-elementor-page-builder' ),
				'condition' => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_control(
			'scroll_navigation_icon_color_hover',
			array(
				'label'     => esc_html__( 'Color', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::COLOR,
				'selectors' => array(
					'{{WRAPPER}} .theplus-scroll-navigation.style-1 .theplus-scroll-navigation__dot:hover,
					{{WRAPPER}} .theplus-scroll-navigation.style-1 a.theplus-scroll-navigation__item._mPS2id-h.highlight .theplus-scroll-navigation__dot' => 'background-color: {{VALUE}}',
				),
				'condition' => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_group_control(
			Group_Control_Border::get_type(),
			array(
				'name'      => 'scroll_navigation_icon_border_hover',
				'label'     => esc_html__( 'Border', 'the-plus-addons-for-elementor-page-builder' ),
				'selector'  => '{{WRAPPER}} .theplus-scroll-navigation.style-1 .theplus-scroll-navigation__dot:hover,
					{{WRAPPER}} .theplus-scroll-navigation.style-1 a.theplus-scroll-navigation__item._mPS2id-h.highlight .theplus-scroll-navigation__dot',
				'condition' => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->end_controls_tab();
		$this->end_controls_tabs();
			$this->add_control(
				'sc_style_pro_option',
				array(
					'type'        => 'tpae_pro_feature',
					'label_block' => true,
					'default'     => '',
					'condition'   => array(
						'scroll_navigation_style!' => 'style-1',
					),
				)
			);
		$this->end_controls_section();
		$this->start_controls_section(
			'section_navigation_background_styling',
			array(
				'label' => esc_html__( 'Navigation Background', 'the-plus-addons-for-elementor-page-builder' ),
				'tab'   => Controls_Manager::TAB_STYLE,
			)
		);
		$this->add_control(
			'section_navigation_background_styling_option',
			array(
				'type'        => 'tpae_pro_feature',
				'label_block' => true,
				'default'     => '',
				'condition'   => array(
					'scroll_navigation_style!' => 'style-1',
				),
			)
		);
		$this->add_control(
			'scroll_nav_icon_background_style',
			array(
				'label'     => esc_html__( 'Navigation Background', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SWITCHER,
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => 'no',
				'condition' => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->start_controls_tabs( 'scroll_nav_icon_background' );
		$this->start_controls_tab(
			'scroll_nav_icon_background_normal',
			array(
				'label'     => esc_html__( 'Normal', 'the-plus-addons-for-elementor-page-builder' ),
				'condition' => array(
					'scroll_navigation_style'          => 'style-1',
					'scroll_nav_icon_background_style' => 'yes',
				),
			)
		);
		$this->add_group_control(
			Group_Control_Background::get_type(),
			array(
				'name'      => 'scroll_nav_icon_background_normal',
				'label'     => esc_html__( 'Icon Background', 'the-plus-addons-for-elementor-page-builder' ),
				'types'     => array( 'classic', 'gradient' ),
				'selector'  => '{{WRAPPER}} .theplus-scroll-navigation.style-1 .theplus-scroll-navigation__inner .theplus-scroll-navigation__item',
				'condition' => array(
					'scroll_navigation_style'          => 'style-1',
					'scroll_nav_icon_background_style' => 'yes',
				),
			)
		);
		$this->end_controls_tab();
		$this->start_controls_tab(
			'scroll_nav_icon_background_hover',
			array(
				'label'     => esc_html__( 'Hover', 'the-plus-addons-for-elementor-page-builder' ),
				'condition' => array(
					'scroll_navigation_style'          => 'style-1',
					'scroll_nav_icon_background_style' => 'yes',
				),
			)
		);
		$this->add_group_control(
			Group_Control_Background::get_type(),
			array(
				'name'      => 'scroll_nav_icon_background_hover',
				'label'     => esc_html__( 'Icon Background', 'the-plus-addons-for-elementor-page-builder' ),
				'types'     => array( 'classic', 'gradient' ),
				'selector'  => '{{WRAPPER}} .theplus-scroll-navigation.style-1 .theplus-scroll-navigation__inner a.theplus-scroll-navigation__item:hover,
				{{WRAPPER}} .theplus-scroll-navigation.style-1 .theplus-scroll-navigation__inner .theplus-scroll-navigation__item.highlight',
				'condition' => array(
					'scroll_navigation_style'          => 'style-1',
					'scroll_nav_icon_background_style' => 'yes',
				),
			)
		);
		$this->end_controls_tab();
		$this->end_controls_tabs();
		$this->add_control(
			'scroll_nav_icon_background_border_heading',
			array(
				'label'     => esc_html__( 'Icon Background Border', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::HEADING,
				'separator' => 'before',
				'condition' => array(
					'scroll_navigation_style'          => 'style-1',
					'scroll_nav_icon_background_style' => 'yes',
				),
			)
		);
		$this->start_controls_tabs( 'scroll_nav_icon_background_border' );
		$this->start_controls_tab(
			'scroll_nav_icon_background_border_normal',
			array(
				'label'     => esc_html__( 'Normal', 'the-plus-addons-for-elementor-page-builder' ),
				'condition' => array(
					'scroll_navigation_style'          => 'style-1',
					'scroll_nav_icon_background_style' => 'yes',
				),
			)
		);
		$this->add_group_control(
			Group_Control_Border::get_type(),
			array(
				'name'      => 'scroll_nav_icon_background_border__normal',
				'label'     => esc_html__( 'Border', 'the-plus-addons-for-elementor-page-builder' ),
				'selector'  => '{{WRAPPER}} .theplus-scroll-navigation.style-1 .theplus-scroll-navigation__inner .theplus-scroll-navigation__item',
				'condition' => array(
					'scroll_navigation_style'          => 'style-1',
					'scroll_nav_icon_background_style' => 'yes',
				),
			)
		);
		$this->add_responsive_control(
			'scroll_nav_icon_background_border_radious_normal',
			array(
				'label'      => esc_html__( 'Border Radius', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::DIMENSIONS,
				'size_units' => array( 'px', 'em', '%' ),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation.style-1 .theplus-scroll-navigation__inner .theplus-scroll-navigation__item' => 'border-radius: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				),
				'condition'  => array(
					'scroll_navigation_style'          => 'style-1',
					'scroll_nav_icon_background_style' => 'yes',
				),
			)
		);
		$this->end_controls_tab();
		$this->start_controls_tab(
			'scroll_nav_icon_background_border_hover',
			array(
				'label'     => esc_html__( 'Hover', 'the-plus-addons-for-elementor-page-builder' ),
				'condition' => array(
					'scroll_navigation_style'          => 'style-1',
					'scroll_nav_icon_background_style' => 'yes',
				),
			)
		);
		$this->add_control(
			'scroll_nav_icon_background_border_hover_color',
			array(
				'label'     => esc_html__( 'Border Color', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::COLOR,
				'selectors' => array(
					'{{WRAPPER}} .theplus-scroll-navigation.style-1 .theplus-scroll-navigation__inner a.theplus-scroll-navigation__item:hover,
				{{WRAPPER}} .theplus-scroll-navigation.style-1 .theplus-scroll-navigation__inner .theplus-scroll-navigation__item.highlight' => 'border-color: {{VALUE}}',
				),
				'condition' => array(
					'scroll_navigation_style'          => 'style-1',
					'scroll_nav_icon_background_style' => 'yes',
				),
			)
		);
		$this->add_responsive_control(
			'scroll_nav_icon_background_border_radious_hover',
			array(
				'label'      => esc_html__( 'Border Radius', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::DIMENSIONS,
				'size_units' => array( 'px', 'em', '%' ),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation.style-1 .theplus-scroll-navigation__inner a.theplus-scroll-navigation__item:hover,
				{{WRAPPER}} .theplus-scroll-navigation.style-1 .theplus-scroll-navigation__inner .theplus-scroll-navigation__item.highlight' => 'border-radius: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				),
				'condition'  => array(
					'scroll_navigation_style'          => 'style-1',
					'scroll_nav_icon_background_style' => 'yes',
				),
			)
		);
		$this->end_controls_tab();
		$this->end_controls_tabs();

		$this->add_group_control(
			Group_Control_Box_Shadow::get_type(),
			array(
				'name'      => 'scroll_nav_icon_background_shadow',
				'selector'  => '{{WRAPPER}} .theplus-scroll-navigation.style-1 .theplus-scroll-navigation__inner .theplus-scroll-navigation__item',
				'condition' => array(
					'scroll_navigation_style' => 'style-1',
				),

			)
		);
		$this->end_controls_section();
		$this->start_controls_section(
			'section_navigation_tooltip_styling',
			array(
				'label' => esc_html__( 'Tooltip', 'the-plus-addons-for-elementor-page-builder' ),
				'tab'   => Controls_Manager::TAB_STYLE,
			)
		);
		$this->add_control(
			'section_navigation_tooltip_styling_options',
			array(
				'type'        => 'tpae_pro_feature',
				'label_block' => true,
				'default'     => '',
				'condition'   => array(
					'scroll_navigation_style!' => 'style-1',
				),
			)
		);
		$this->add_responsive_control(
			'navigation_tooltip_margin',
			array(
				'label'      => esc_html__( 'Navigation Tooltip Margin', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::DIMENSIONS,
				'size_units' => array( 'px', 'em', '%' ),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__inner .tooltiptext' => 'margin: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				),
				'separator'  => 'after',
				'condition'  => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_responsive_control(
			'navigation_tooltip_padding',
			array(
				'label'      => esc_html__( 'Navigation Tooltip Padding', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::DIMENSIONS,
				'size_units' => array( 'px', 'em', '%' ),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__inner .tooltiptext' => 'padding: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				),
				'condition'  => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_responsive_control(
			'navigation_tooltip_svg_icon',
			array(
				'label'      => esc_html__( 'Svg Icon Size', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::SLIDER,
				'size_units' => array( 'px' ),
				'range'      => array(
					'px' => array(
						'min'  => 1,
						'max'  => 150,
						'step' => 1,
					),
				),
				'default'    => array(
					'unit' => 'px',
					'size' => 20,
				),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__dot span.tooltiptext svg' => 'width: {{SIZE}}{{UNIT}};height: {{SIZE}}{{UNIT}};',
				),
				'condition'  => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_responsive_control(
			'navigation_tooltip_height',
			array(
				'label'      => esc_html__( 'Tooltip Height', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::SLIDER,
				'size_units' => array( 'px' ),
				'range'      => array(
					'px' => array(
						'min'  => 35,
						'max'  => 200,
						'step' => 1,
					),
				),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__dot span.tooltiptext' => 'height: {{SIZE}}{{UNIT}};',
				),
				'condition'  => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_responsive_control(
			'scroll_navigation_tooltip_align',
			array(
				'label'        => esc_html__( 'Alignment', 'the-plus-addons-for-elementor-page-builder' ),
				'type'         => Controls_Manager::CHOOSE,
				'options'      => array(
					'left'   => array(
						'title' => esc_html__( 'Left', 'the-plus-addons-for-elementor-page-builder' ),
						'icon'  => 'eicon-text-align-left',
					),
					'center' => array(
						'title' => esc_html__( 'Center', 'the-plus-addons-for-elementor-page-builder' ),
						'icon'  => 'eicon-text-align-center',
					),
					'right'  => array(
						'title' => esc_html__( 'Right', 'the-plus-addons-for-elementor-page-builder' ),
						'icon'  => 'eicon-text-align-right',
					),
				),
				'devices'      => array( 'desktop', 'tablet', 'mobile' ),
				'prefix_class' => 'text-%s',
				'separator'    => 'after',
				'condition'    => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_group_control(
			Group_Control_Typography::get_type(),
			array(
				'name'      => 'navigation_tooltip_typography',
				'label'     => esc_html__( 'Typography', 'the-plus-addons-for-elementor-page-builder' ),
				'global'    => array(
					'default' => Global_Typography::TYPOGRAPHY_TEXT,
				),
				'selector'  => '{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__dot span.tooltiptext',
				'condition' => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_control(
			'navigation_tooltip_font_color_normal',
			array(
				'label'     => esc_html__( 'Font Color Normal', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::COLOR,
				'selectors' => array(
					'{{WRAPPER}} .theplus-scroll-navigation__dot .tooltiptext' => 'color: {{VALUE}}',
					'{{WRAPPER}} .theplus-scroll-navigation__dot .tooltiptext svg' => 'fill: {{VALUE}}',
				),
				'default'   => '#FFFFFF',
				'condition' => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_control(
			'navigation_tooltip_font_color_hover',
			array(
				'label'     => esc_html__( 'Font Color Hover', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::COLOR,
				'selectors' => array(
					'{{WRAPPER}} .theplus-scroll-navigation__dot .tooltiptext:hover' => 'color: {{VALUE}}',
					'{{WRAPPER}} .theplus-scroll-navigation__dot .tooltiptext:hover svg' => 'fill: {{VALUE}}',
				),
				'condition' => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_control(
			'navigation_tooltip_background_color',
			array(
				'label'     => esc_html__( 'Background Color', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::COLOR,
				'selectors' => array(
					'{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__dot .tooltiptext' => 'background-color: {{VALUE}}',
					'{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__dot span.tooltiptext:after' => 'border-right-color:{{VALUE}}',
				),
				'default'   => '#000000',
				'condition' => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_control(
			'scroll_nav_tooltip_arrow',
			array(
				'label'     => esc_html__( 'Tooltip Arrow', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SWITCHER,
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => 'yes',
				'condition' => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->add_responsive_control(
			'scroll_nav_tooltip_border_radious',
			array(
				'label'      => esc_html__( 'Border Radius', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::DIMENSIONS,
				'size_units' => array( 'px', 'em', '%' ),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation__dot .tooltiptext' => 'border-radius: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				),
				'condition'  => array(
					'scroll_navigation_style' => 'style-1',
				),
				'separator'  => 'after',
			)
		);
		$this->add_group_control(
			Group_Control_Box_Shadow::get_type(),
			array(
				'name'      => 'scroll_nav_tooltip_shadow',
				'selector'  => '{{WRAPPER}} .theplus-scroll-navigation__dot span.tooltiptext',
				'condition' => array(
					'scroll_navigation_style' => 'style-1',
				),
			)
		);
		$this->end_controls_section();
		$this->start_controls_section(
			'section_navigation_dispaly_counter_styling',
			array(
				'label'     => esc_html__( 'Display Counter', 'the-plus-addons-for-elementor-page-builder' ),
				'tab'       => Controls_Manager::TAB_STYLE,
				'condition' => array(
					'scroll_navigation_style' => array( 'style-2', 'style-4' ),
				),
			)
		);
		$this->add_control(
			'section_navigation_dispaly_counter_styling_options',
			array(
				'type'        => 'tpae_pro_feature',
				'label_block' => true,
				'default'     => '',
			)
		);
		$this->end_controls_section();
		$this->start_controls_section(
			'section_bg_option_styling',
			array(
				'label' => esc_html__( 'Whole Background Style', 'the-plus-addons-for-elementor-page-builder' ),
				'tab'   => Controls_Manager::TAB_STYLE,
			)
		);
		$this->add_responsive_control(
			'navigation_icon_padding',
			array(
				'label'      => esc_html__( 'Whole Navigation Offset', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::DIMENSIONS,
				'size_units' => array( 'px', 'em', '%' ),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation' => 'margin: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				),
			)
		);
		$this->add_responsive_control(
			'scroll_nav_background_padding',
			array(
				'label'      => esc_html__( 'Whole Navigation Inner Padding', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::DIMENSIONS,
				'size_units' => array( 'px', 'em', '%' ),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__inner' => 'padding: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				),
			)
		);
		$this->add_control(
			'scroll_nav_background_style',
			array(
				'label'     => esc_html__( 'Background', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SWITCHER,
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => 'no',
			)
		);
		$this->add_group_control(
			Group_Control_Background::get_type(),
			array(
				'name'      => 'scroll_nav_background',
				'label'     => esc_html__( 'Background', 'the-plus-addons-for-elementor-page-builder' ),
				'types'     => array( 'classic', 'gradient' ),
				'selector'  => '{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__inner',
				'condition' => array(
					'scroll_nav_background_style' => 'yes',
				),
			)
		);
		$this->add_control(
			'scroll_nav_background_border',
			array(
				'label'     => esc_html__( 'Box Border', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SWITCHER,
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => 'no',
			)
		);
		$this->add_group_control(
			Group_Control_Border::get_type(),
			array(
				'name'      => 'scroll_nav_background_border',
				'label'     => esc_html__( 'Border', 'the-plus-addons-for-elementor-page-builder' ),
				'selector'  => '{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__inner',
				'condition' => array(
					'scroll_nav_background_border' => 'yes',
				),
			)
		);
		$this->add_responsive_control(
			'scroll_nav_background_border_radious',
			array(
				'label'      => esc_html__( 'Border Radius', 'the-plus-addons-for-elementor-page-builder' ),
				'type'       => Controls_Manager::DIMENSIONS,
				'size_units' => array( 'px', 'em', '%' ),
				'selectors'  => array(
					'{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__inner' => 'border-radius: {{TOP}}{{UNIT}} {{RIGHT}}{{UNIT}} {{BOTTOM}}{{UNIT}} {{LEFT}}{{UNIT}};',
				),
				'condition'  => array(
					'scroll_nav_background_border' => 'yes',
				),
				'separator'  => 'after',
			)
		);
		$this->add_group_control(
			Group_Control_Box_Shadow::get_type(),
			array(
				'name'     => 'scroll_nav_background_shadow',
				'selector' => '{{WRAPPER}} .theplus-scroll-navigation .theplus-scroll-navigation__inner',

			)
		);
		$this->end_controls_section();
		$this->start_controls_section(
			'extra_option_style_section',
			array(
				'label' => esc_html__( 'Extra Options', 'the-plus-addons-for-elementor-page-builder' ),
				'tab'   => Controls_Manager::TAB_STYLE,
			)
		);
		$this->add_control(
			'show_scroll_window_offset',
			array(
				'label'     => esc_html__( 'Show Menu Scroll Offset', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SWITCHER,
				'label_on'  => esc_html__( 'Show', 'the-plus-addons-for-elementor-page-builder' ),
				'label_off' => esc_html__( 'Hide', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => 'no',
			)
		);
		$this->add_control(
			'show_scroll_window_offset_options',
			array(
				'type'        => 'tpae_pro_feature',
				'label_block' => true,
				'default'     => '',
				'condition'   => array(
					'show_scroll_window_offset' => array( 'yes' ),
				),
			)
		);
		$this->end_controls_section();

		include L_THEPLUS_PATH . 'modules/widgets/theplus-profeatures.php';
	}

	/**
	 * Render
	 *
	 * Written in PHP and HTML.
	 *
	 * @since 1.0.0
	 * @version 5.4.2
	 */
	protected function render() {
		$settings      = $this->get_settings_for_display();
		$sn_style      = ! empty( $settings['scroll_navigation_style'] ) ? $settings['scroll_navigation_style'] : '';
		$sn_direction  = ! empty( $settings['scroll_navigation_direction'] ) ? $settings['scroll_navigation_direction'] : '';
		$display_style = ! empty( $settings['scroll_navigation_tooltip_display_style'] ) ? $settings['scroll_navigation_tooltip_display_style'] : '';
		$menu_list     = ! empty( $settings['scroll_navigation_menu_list'] ) ? $settings['scroll_navigation_menu_list'] : '';

		$scroll_style = '';
		if ( 'style-1' === $sn_style ) {
			$scroll_style = 'style-1';
		}

		$direction_class = '';
		if ( 'top' === $sn_direction ) {
			$direction_class = 's_n_top';
		} elseif ( 'top_left' === $sn_direction ) {
			$direction_class = 's_n_top_left';
		} elseif ( 'top_right' === $sn_direction ) {
			$direction_class = 's_n_top_right';
		} elseif ( 'bottom' === $sn_direction ) {
			$direction_class = 's_n_bottom';
		} elseif ( 'bottom_left' === $sn_direction ) {
			$direction_class = 's_n_bottom_left';
		} elseif ( 'bottom_right' === $sn_direction ) {
			$direction_class = 's_n_bottom_right';
		} elseif ( 'left' === $sn_direction ) {
			$direction_class = 's_n_left';
		} elseif ( 'right' === $sn_direction ) {
			$direction_class = 's_n_right';
		}

		$display_tooltip_style_class = '';
		if ( 'on-default' === $display_style ) {
			$display_tooltip_style_class = 'on_default';
		}

		$tooltip_arrow = '';
		$tt_arrow      = ! empty( $settings['scroll_nav_tooltip_arrow'] ) ? $settings['scroll_nav_tooltip_arrow'] : '';

		if ( 'yes' === $tt_arrow ) {
			$tooltip_arrow = 'sn_t_a_e';
		} else {
			$tooltip_arrow = 'sn_t_a_d';
		}

		if ( ! empty( $menu_list ) ) {
			$uid                = uniqid( 'scroll' );
			$scroll_navigation  = '<div class="theplus-scroll-navigation ' . esc_attr( $uid ) . ' ' . esc_attr( $scroll_style ) . ' ' . esc_attr( $direction_class ) . ' " data-uid="' . esc_attr( $uid ) . '" >';
			$scroll_navigation .= '<div class="theplus-scroll-navigation__inner">';

			foreach ( $menu_list as $item ) {
				$scroll_navigation .= '<a href="#' . esc_attr( $item['scroll_navigation_section_id'] ) . '" class="theplus-scroll-navigation__item _mPS2id-h" >';
				$tooltip_menu_title = '';
				$tooltip_title      = '';
				$tooltip_icon       = '';
				$icons              = '';
				$s_icon_img         = '';

				$icon_opt = ! empty( $item['loop_icon_style'] ) ? $item['loop_icon_style'] : '';

				if ( 'font_awesome' === $icon_opt ) {
					$li_font = ! empty( $item['loop_icon_fontawesome'] ) ? $item['loop_icon_fontawesome'] : 'fa fa-bank';
					$icons   = $li_font;
				} elseif ( 'font_awesome_5' === $icon_opt ) {
					ob_start();
					\Elementor\Icons_Manager::render_icon( $item['loop_icon_fontawesome_5'], array( 'aria-hidden' => 'true' ) );
					$icons = ob_get_contents();
					ob_end_clean();
				} else {
					$icons = '';
				}
				if ( ! empty( $icons ) ) {
					if ( 'font_awesome_5' === $icon_opt ) {
						$s_icon_img = '<span class="scroll-tooltip-icon ">' . $icons . '</span>';
					} else {
						$s_icon_img = '<i class=" ' . esc_attr( $icons ) . ' scroll-tooltip-icon "></i>';
					}
				}

				$tt_title = ! empty( $item['tooltip_menu_title'] ) ? $item['tooltip_menu_title'] : '';
				$tt_align = ! empty( $item['scroll_navigation_tooltip_align'] ) ? $item['scroll_navigation_tooltip_align'] : '';

				if ( ! empty( $tt_title || $icons ) ) {
					$tooltip_title = '<span class="tooltiptext ' . esc_attr( $direction_class ) . ' ' . esc_attr( $tooltip_arrow ) . ' ' . esc_attr( $tt_align ) . ' ' . esc_attr( $display_tooltip_style_class ) . '">' . $s_icon_img . ' ' . esc_html( $tt_title ) . '</span>';
				}

				$scroll_navigation .= '<div class="theplus-scroll-navigation__dot">' . $tooltip_title . '</div>';
				$scroll_navigation .= '</a>';
			}
			$scroll_navigation .= '</div>';
			$scroll_navigation .= '</div>';

			echo tpae_kses_widget( $scroll_navigation );
		}
	}
}
