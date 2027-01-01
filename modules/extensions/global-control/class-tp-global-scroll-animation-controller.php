<?php
/**
 * Global Scroll Animation Controller
 *
 * @link    https://posimyth.com/
 * @since   v6.5.0
 *
 * @package the-plus-addons-for-elementor-page-builder
 */

namespace ThePlusAddons\Elementor\ScrollAnimation;

use Elementor\Controls_Manager;
use Elementor\Core\Kits\Documents\Tabs\Tab_Base;
use Elementor\Plugin;
use Elementor\Repeater;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class TP_Global_Scroll_Animation_Controller extends Tab_Base {

	public function get_id() {
		return 'tp-global-scroll-animation';
	}

	public function get_title() {
		return esc_html__( 'Global Scroll Animation', 'the-plus-addons-for-elementor-page-builder' );
	}

	public function get_group() {
		return 'global';
	}

	public function get_icon() {
		return 'eicon-animation';
	}

	public function get_help_url() {
		return 'https://posimyth.com/';
	}

	protected function get_animation_options() {
		return array(
			'no-animation'                  => esc_html__( 'No-animation', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.fadeIn'             => esc_html__( 'FadeIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.flipXIn'            => esc_html__( 'FlipXIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.flipYIn'            => esc_html__( 'FlipYIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.flipBounceXIn'      => esc_html__( 'FlipBounceXIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.flipBounceYIn'      => esc_html__( 'FlipBounceYIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.swoopIn'            => esc_html__( 'SwoopIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.whirlIn'            => esc_html__( 'WhirlIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.shrinkIn'           => esc_html__( 'ShrinkIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.expandIn'           => esc_html__( 'ExpandIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.bounceIn'           => esc_html__( 'BounceIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.bounceUpIn'         => esc_html__( 'BounceUpIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.bounceDownIn'       => esc_html__( 'BounceDownIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.bounceLeftIn'       => esc_html__( 'BounceLeftIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.bounceRightIn'      => esc_html__( 'BounceRightIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideUpIn'          => esc_html__( 'SlideUpIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideDownIn'        => esc_html__( 'SlideDownIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideLeftIn'        => esc_html__( 'SlideLeftIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideRightIn'       => esc_html__( 'SlideRightIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideUpBigIn'       => esc_html__( 'SlideUpBigIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideDownBigIn'     => esc_html__( 'SlideDownBigIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideLeftBigIn'     => esc_html__( 'SlideLeftBigIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideRightBigIn'    => esc_html__( 'SlideRightBigIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.perspectiveUpIn'    => esc_html__( 'PerspectiveUpIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.perspectiveDownIn'  => esc_html__( 'PerspectiveDownIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.perspectiveLeftIn'  => esc_html__( 'PerspectiveLeftIn', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.perspectiveRightIn' => esc_html__( 'PerspectiveRightIn', 'the-plus-addons-for-elementor-page-builder' ),
			);
	}

	protected function get_out_animation_options() {
		return array(
			'no-animation'                   => esc_html__( 'No-animation', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.fadeOut'             => esc_html__( 'FadeOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.flipXOut'            => esc_html__( 'FlipXOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.flipYOut'            => esc_html__( 'FlipYOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.flipBounceXOut'      => esc_html__( 'FlipBounceXOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.flipBounceYOut'      => esc_html__( 'FlipBounceYOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.swoopOut'            => esc_html__( 'SwoopOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.whirlOut'            => esc_html__( 'WhirlOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.shrinkOut'           => esc_html__( 'ShrinkOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.expandOut'           => esc_html__( 'ExpandOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.bounceOut'           => esc_html__( 'BounceOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.bounceUpOut'         => esc_html__( 'BounceUpOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.bounceDownOut'       => esc_html__( 'BounceDownOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.bounceLeftOut'       => esc_html__( 'BounceLeftOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.bounceRightOut'      => esc_html__( 'BounceRightOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideUpOut'          => esc_html__( 'SlideUpOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideDownOut'        => esc_html__( 'SlideDownOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideLeftOut'        => esc_html__( 'SlideLeftOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideRightOut'       => esc_html__( 'SlideRightOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideUpBigOut'       => esc_html__( 'SlideUpBigOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideDownBigOut'     => esc_html__( 'SlideDownBigOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideLeftBigOut'     => esc_html__( 'SlideLeftBigOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.slideRightBigOut'    => esc_html__( 'SlideRightBigOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.perspectiveUpOut'    => esc_html__( 'PerspectiveUpOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.perspectiveDownOut'  => esc_html__( 'PerspectiveDownOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.perspectiveLeftOut'  => esc_html__( 'PerspectiveLeftOut', 'the-plus-addons-for-elementor-page-builder' ),
			'transition.perspectiveRightOut' => esc_html__( 'PerspectiveRightOut', 'the-plus-addons-for-elementor-page-builder' ),
			);
	}

	protected function register_tab_controls() {
		$this->start_controls_section(
			'section_tp_global_scroll_animation',
			array(
				'label' => esc_html__( 'Global Scroll Animation', 'the-plus-addons-for-elementor-page-builder' ),
				'tab'   => $this->get_id(),
			)
		);

		$repeater = new Repeater();

		$repeater->add_control(
			'name',
			array(
				'label'   => esc_html__( 'Global Name', 'the-plus-addons-for-elementor-page-builder' ),
				'type'    => Controls_Manager::TEXT,
				'default' => esc_html__( 'Listing Animation', 'the-plus-addons-for-elementor-page-builder' ),
				'ai'      => false,
			)
		);

		$repeater->add_control(
			'animation_effects',
			array(
				'label'   => esc_html__( 'In Animation Effect', 'the-plus-addons-for-elementor-page-builder' ),
				'type'    => Controls_Manager::SELECT,
				'default' => 'no-animation',
				'options' => $this->get_animation_options(),
			)
		);

		$repeater->add_control(
			'animation_delay',
			array(
				'type'      => Controls_Manager::SLIDER,
				'label'     => esc_html__( 'Animation Delay', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => array(
					'unit' => '',
					'size' => 50,
				),
				'range'     => array(
					'' => array(
						'min'  => 0,
						'max'  => 4000,
						'step' => 15,
					),
				),
				'condition' => array(
					'animation_effects!' => 'no-animation',
				),
			)
		);

		$repeater->add_control(
			'animated_column_list',
			array(
				'label'     => esc_html__( 'List Load Animation', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SELECT,
				'default'   => '',
				'options'   => array(
					''        => esc_html__( 'Content Animation Block', 'the-plus-addons-for-elementor-page-builder' ),
					'stagger' => esc_html__( 'Stagger Based Animation', 'the-plus-addons-for-elementor-page-builder' ),
					'columns' => esc_html__( 'Columns Based Animation', 'the-plus-addons-for-elementor-page-builder' ),
				),
				'condition' => array(
					'animation_effects!' => array( 'no-animation' ),
				),
			)
		);

		$repeater->add_control(
			'animation_stagger',
			array(
				'type'      => Controls_Manager::SLIDER,
				'label'     => esc_html__( 'Animation Stagger', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => array(
					'unit' => '',
					'size' => 150,
				),
				'range'     => array(
					'' => array(
						'min'  => 0,
						'max'  => 6000,
						'step' => 10,
					),
				),
				'condition' => array(
					'animation_effects!'   => array( 'no-animation' ),
					'animated_column_list' => 'stagger',
				),
			)
		);

		$repeater->add_control(
			'animation_duration_default',
			array(
				'label'     => esc_html__( 'Animation Duration', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SWITCHER,
				'default'   => 'no',
				'condition' => array(
					'animation_effects!' => 'no-animation',
				),
			)
		);

		$repeater->add_control(
			'animate_duration',
			array(
				'type'      => Controls_Manager::SLIDER,
				'label'     => esc_html__( 'Duration Speed', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => array(
					'unit' => 'px',
					'size' => 50,
				),
				'range'     => array(
					'px' => array(
						'min'  => 100,
						'max'  => 10000,
						'step' => 100,
					),
				),
				'condition' => array(
					'animation_effects!'         => 'no-animation',
					'animation_duration_default' => 'yes',
				),
			)
		);

		$repeater->add_control(
			'animation_out_effects',
			array(
				'label'     => esc_html__( 'Out Animation Effect', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SELECT,
				'default'   => 'no-animation',
				'options'   => $this->get_out_animation_options(),
				'separator' => 'before',
				'condition' => array(
					'animation_effects!' => 'no-animation',
				),
			)
		);

		$repeater->add_control(
			'animation_out_delay',
			array(
				'type'      => Controls_Manager::SLIDER,
				'label'     => esc_html__( 'Out Animation Delay', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => array(
					'unit' => '',
					'size' => 50,
				),
				'range'     => array(
					'' => array(
						'min'  => 0,
						'max'  => 4000,
						'step' => 15,
					),
				),
				'condition' => array(
					'animation_effects!'     => 'no-animation',
					'animation_out_effects!' => 'no-animation',
				),
			)
		);

		$repeater->add_control(
			'animation_out_duration_default',
			array(
				'label'     => esc_html__( 'Out Animation Duration', 'the-plus-addons-for-elementor-page-builder' ),
				'type'      => Controls_Manager::SWITCHER,
				'default'   => 'no',
				'condition' => array(
					'animation_effects!'     => 'no-animation',
					'animation_out_effects!' => 'no-animation',
				),
			)
		);

		$repeater->add_control(
			'animation_out_duration',
			array(
				'type'      => Controls_Manager::SLIDER,
				'label'     => esc_html__( 'Duration Speed', 'the-plus-addons-for-elementor-page-builder' ),
				'default'   => array(
					'unit' => 'px',
					'size' => 50,
				),
				'range'     => array(
					'px' => array(
						'min'  => 100,
						'max'  => 10000,
						'step' => 100,
					),
				),
				'condition' => array(
					'animation_effects!'             => 'no-animation',
					'animation_out_effects!'         => 'no-animation',
					'animation_out_duration_default' => 'yes',
				),
			)
		);

		$this->add_control(
			'tp_global_scroll_animation_list',
			array(
				'type'          => Controls_Manager::REPEATER,
				'fields'        => $repeater->get_controls(),
				'default'       => array(),
				'title_field'   => '{{{ name }}}',
				'prevent_empty' => false,
			)
		);

		$this->end_controls_section();
	}

	public static function get_global_scroll_animation_list() {
		static $cache = null;

		if ( null !== $cache ) {
			return $cache;
		}

		$kit = Plugin::$instance->kits_manager->get_active_kit();
		if ( ! $kit ) {
			$cache = array();
			return $cache;
		}

		$list  = $kit->get_settings( 'tp_global_scroll_animation_list' );
		$cache = ! empty( $list ) ? $list : array();

		return $cache;
	}

	public static function get_preset_options() {
		$options = array( '' => esc_html__( 'None', 'the-plus-addons-for-elementor-page-builder' ) );

		foreach ( self::get_global_scroll_animation_list() as $preset ) {
			if ( empty( $preset['_id'] ) ) {
				continue;
			}

			$options[ $preset['_id'] ] = ! empty( $preset['name'] ) ? $preset['name'] : esc_html__( 'Unnamed', 'the-plus-addons-for-elementor-page-builder' );
		}

		return $options;
	}

	public static function get_preset( $preset_id ) {
		if ( empty( $preset_id ) ) {
			return array();
		}

		foreach ( self::get_global_scroll_animation_list() as $preset ) {
			if ( ! empty( $preset['_id'] ) && $preset['_id'] === $preset_id ) {
				return $preset;
			}
		}

		return array();
	}
}
