<?php

namespace TheplusAddons\Widgets;

use TheplusAddons\L_Theplus_Element_Load;
if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly
}

// Get Elementor Template
function l_theplus_get_templates() {
	$templates = L_Theplus_Element_Load::elementor()->templates_manager->get_source( 'local' )->get_items();
	$types     = array();

	if ( empty( $templates ) ) {
		$options = array( '0' => esc_html__( 'You Haven’t Saved Templates Yet.', 'the-plus-addons-for-elementor-page-builder' ) );
	} else {
		$options = array( '0' => esc_html__( 'Select Template', 'the-plus-addons-for-elementor-page-builder' ) );

		foreach ( $templates as $template ) {
			$options[ $template['template_id'] ] = $template['title'] . ' (' . $template['type'] . ')';
			$types[ $template['template_id'] ]   = $template['type'];
		}
	}

	return $options;
}

/*-custom post taxonomies-*/
function l_theplus_get_post_taxonomies() {
	$args     = array(
		'public'  => true,
		'show_ui' => true,
	);
	$output   = 'names'; // or objects
	$operator = 'and'; // 'and' or 'or'

	$taxonomies = get_taxonomies( $args, $output, $operator );
	if ( $taxonomies ) {
		foreach ( $taxonomies  as $taxonomy ) {
			$options[ $taxonomy ] = $taxonomy;
		}
		return $options;
	}
}
/*-custom post taxonomies-*/

/**
 * Prevent JS senitizer
 *
 * @since 5.5.5
 * */
function tpae_sanitize_role( $capability ) {

	$id = get_the_author_meta( 'ID' );

	return user_can( $id, $capability );
}

/**
 * Decode HTML entities until nothing changes, so nested encoding
 * (&amp;lt; ...) cannot hide markup or quotes from a later check. Every
 * decode that changes the string shortens it, so the loop always ends.
 *
 * @since 6.6.0
 * */
function tpae_decode_all_entities( $input ) {
	$input = (string) $input;

	do {
		$previous = $input;
		$input    = html_entity_decode( $input, ENT_QUOTES | ENT_HTML5, 'UTF-8' );
	} while ( $input !== $previous );

	return $input;
}

/**
 * Prevent JS senitizer
 *
 * @since 5.5.0
 * */
function tpae_sanitize_js_input( $input ) {

	/*
	 * Callers pass unset widget settings straight in, so $input is regularly null.
	 * Passing null to preg_replace()'s $subject is deprecated as of PHP 8.1 and was the
	 * single noisiest TPAE entry in debug.log on PHP 8.4. Reject only what has no string
	 * form; ints/floats/bools keep coercing exactly as they did before, so no caller that
	 * relied on a numeric setting changes behaviour.
	 */
	if ( null === $input || is_array( $input ) || is_object( $input ) ) {
		return '';
	}

	$input = (string) $input;

	/*
	 * Run the whole pass until it changes nothing. A single pass let a payload
	 * rebuild itself around the piece it removed ("javajavascript:script:",
	 * "<scr<script>ipt>"). Every pass that changes the string shortens it, so
	 * the loop ends; the cap is only a guard.
	 */
	$passes = 0;
	do {
		$previous = $input;

		/*
		 * Decode entities before stripping. Callers print the result into data-*
		 * attributes that JS reads back (entity-decoded) and inserts as HTML, so an
		 * entity-encoded "&lt;img onerror&#61;...&gt;" used to slip past every check
		 * below and come back to life in the browser.
		 */
		$input = tpae_decode_all_entities( $input );

		// Remove complete iframe tags with or without content.
		$input = preg_replace( '/<iframe[^>]*>.*?<\/iframe>/is', '', $input );

		// Remove incomplete iframe tags.
		$input = preg_replace( '/<iframe[^>]*\/?>/is', '', $input );

		// Remove javascript: URLs. Browsers ignore tabs, line breaks and control characters inside the scheme.
		$input = preg_replace( '/j[\x00-\x20]*a[\x00-\x20]*v[\x00-\x20]*a[\x00-\x20]*s[\x00-\x20]*c[\x00-\x20]*r[\x00-\x20]*i[\x00-\x20]*p[\x00-\x20]*t[\x00-\x20]*:/i', '', $input );

		// Remove JavaScript event handlers (like onload, onclick, etc.).
		$input = preg_replace( '/\s*on\w+\s*=\s*(".*?"|\'.*?\'|[^>\s]+)/is', '', $input );

		// Strip every remaining tag, including script and style contents.
		$input = wp_strip_all_tags( $input );

		++$passes;
	} while ( $input !== $previous && $passes < 10 );

	// Still changing after the cap: treat it as hostile rather than return a half-cleaned value.
	if ( $input !== $previous ) {
		return '';
	}

	return trim( $input );
}

// Navigation Get Menu
function l_theplus_navigation_menulist() {
	$menus = wp_get_nav_menus();
	$items = array( '0' => esc_html__( 'Select Menu', 'the-plus-addons-for-elementor-page-builder' ) );
	foreach ( $menus as $menu ) {
		$items[ $menu->slug ] = $menu->name;
	}

	return $items;
}
class L_Theplus_Navigation_NavWalker extends \Walker_Nav_Menu {

	public function start_lvl( &$output, $depth = 0, $args = array() ) {
		$indent        = str_repeat( "\t", $depth );
		/*
		 * N3 (widget-test/navigation-menu): role="menu" with zero role="menuitem"
		 * children is invalid ARIA 1.2 -- and worse than no role at all. Left
		 * alone, <ul>/<li>/<a> is announced correctly as a list of links, exactly
		 * right for site navigation; the menu role overrides that with a broken
		 * one and implies application-menu keyboard semantics (arrow keys,
		 * Home/End, Escape) this widget never implements. Site navigation
		 * shouldn't use the menu role at all -- that role is for application
		 * menus (like a desktop app's menu bar), not a website's nav.
		 */
		$dropdown_menu = "\n$indent<ul class=\" dropdown-menu\">\n";
		$dropdown_menu = apply_filters( 'theplus_nav_menu_start_lvl', $dropdown_menu, $indent, $args );
		$output       .= $dropdown_menu;
	}

	public function start_el( &$output, $item, $depth = 0, $args = array(), $id = 0 ) {
		$indent = ( $depth ) ? str_repeat( "\t", $depth ) : '';

		if ( strcasecmp( $item->attr_title, 'divider' ) == 0 && $depth === 1 ) {
			$output .= $indent . '<li role="presentation" class="divider">';
		} elseif ( strcasecmp( $item->title, 'divider' ) == 0 && $depth === 1 ) {
			$output .= $indent . '<li role="presentation" class="divider">';
		} elseif ( strcasecmp( $item->attr_title, 'dropdown-header' ) == 0 && $depth === 1 ) {
			$output .= $indent . '<li role="presentation" class="dropdown-header">' . esc_attr( $item->title );
		} elseif ( strcasecmp( $item->attr_title, 'disabled' ) == 0 ) {
			$output .= $indent . '<li role="presentation" class="disabled"><a href="#">' . esc_attr( $item->title ) . '</a>';
		} else {

			$class_names = $value = '';

			$classes   = empty( $item->classes ) ? array() : (array) $item->classes;
			$classes[] = 'animate-dropdown menu-item-' . $item->ID;

			$class_names = join( ' ', apply_filters( 'nav_menu_css_class', array_filter( $classes ), $item, $args, $depth ) );

			if ( $args->has_children ) {
				if ( $args->theme_location == 'departments-menu' && $depth === 0 ) {
					$class_names .= ' depth-' . $depth . ' dropdown-submenu';
				} elseif ( $depth === 0 ) {
					$class_names .= ' depth-' . $depth . ' dropdown';
				} else {
					$class_names .= ' depth-' . $depth . ' dropdown-submenu';
				}
			}

			if ( in_array( 'current-menu-item', $classes ) ) {
				$class_names .= ' active';
			}

			$plus_data_attr    = '';
			$tp_megamenu_type  = get_post_meta( $item->ID, 'menu-item-tp-megamenu-type', true );
			$tp_menu_alignment = get_post_meta( $item->ID, 'menu-item-tp-menu-alignment', true );
			if ( ! empty( $tp_megamenu_type ) && $tp_megamenu_type == 'default' ) {
				$tp_dropdown_width = get_post_meta( $item->ID, 'menu-item-tp-dropdown-width', true );
				if ( ! empty( $tp_dropdown_width ) ) {
					$class_names    .= ' plus-dropdown-default';
					$plus_data_attr .= ' data-dropdown-width="' . esc_attr( $tp_dropdown_width ) . 'px"';
				}
			} elseif ( ! empty( $tp_megamenu_type ) && $tp_megamenu_type != 'default' ) {
				$class_names .= ' plus-dropdown-' . esc_attr( $tp_megamenu_type );
			}
			if ( ! empty( $tp_megamenu_type ) && $tp_megamenu_type == 'default' ) {
				$class_names .= ' plus-dropdown-menu-' . $tp_menu_alignment;
			}
			$class_names = $class_names ? ' class="' . esc_attr( $class_names ) . '"' : '';

			$id = apply_filters( 'nav_menu_item_id', 'menu-item-' . $item->ID, $item, $args );
			$id = $id ? ' id="' . esc_attr( $id ) . '"' : '';

			$output .= $indent . '<li' . $id . $value . $class_names . ' ' . $plus_data_attr . '>';

			$atts           = array();
			$atts['title']  = ! empty( $item->title ) ? $item->title : '';
			$atts['target'] = ! empty( $item->target ) ? $item->target : '';
			$atts['rel']    = ! empty( $item->xfn ) ? $item->xfn : '';

			// If item has_children add atts to a.
			if ( $args->has_children && $depth === 0 ) {
				$atts['href'] = $item->url;
				// $atts['data-toggle'] = 'dropdown';
				$atts['class']         = 'dropdown-toggle';
				$atts['aria-haspopup'] = 'true';
				/*
				 * N4 (widget-test/navigation-menu): "aria-haspopup without
				 * aria-expanded" was measured on the desktop dropdown -- the mobile
				 * toggle button already has its own aria-expanded from an earlier
				 * fix. Scope this addition to the desktop menu (theme_location
				 * 'default_navmenu') only, so the mobile tree's markup -- which
				 * already carried aria-haspopup alone before this change -- is left
				 * exactly as it was; plus-nav-menu-lite.js's desktop hover-open and
				 * click-open paths flip this between "true"/"false" as the dropdown
				 * opens/closes.
				 */
				if ( 'default_navmenu' === $args->theme_location ) {
					$atts['aria-expanded'] = 'false';
				}
			} else {
				$atts['href'] = ! empty( $item->url ) ? $item->url : '';
			}

			/*
			 * N6 (widget-test/navigation-menu): the current page was conveyed by
			 * the "active" CSS class only (see $class_names above), with no
			 * programmatic signal for assistive tech. Mirrors WordPress core's own
			 * convention of aria-current="page" on the exact current-item link
			 * (not on ancestor/parent items, which use a different class).
			 */
			if ( in_array( 'current-menu-item', $classes ) ) {
				$atts['aria-current'] = 'page';
			}

			$atts = apply_filters( 'nav_menu_link_attributes', $atts, $item, $args, $depth );

			$attributes = '';
			foreach ( $atts as $attr => $value ) {
				if ( ! empty( $value ) ) {
					$value = ( 'href' === $attr ) ? esc_url( $value ) : esc_attr( $value );

					/*
					 * Keys arrive from the nav_menu_link_attributes filter, so a third-party
					 * plugin could supply one containing a quote and break out of the attribute.
					 * The value was already escaped per context; the name was not.
					 */
					$attributes .= ' ' . esc_attr( $attr ) . '="' . $value . '"';
				}
			}

			$icon_class_type = get_post_meta( $item->ID, 'menu-item-tp-menu-icon-type', true );
			if ( ! empty( $icon_class_type ) && $icon_class_type == 'icon_class' ) {
				$icon_class = get_post_meta( $item->ID, 'menu-item-tp-icon-class', true );
				$icon       = empty( $icon_class ) ? '' : '<i class="plus-nav-icon-menu ' . esc_attr( $icon_class ) . '"></i>';
			} elseif ( ! empty( $icon_class_type ) && $icon_class_type == 'icon_image' ) {
				$attachment_id = get_post_meta( $item->ID, 'tp-menu-icon-img', true );
				$icon_thumb    = wp_get_attachment_image_src( $attachment_id, 'full' );
				$icon          = empty( $icon_thumb[0] ) ? '' : '<img class="plus-nav-icon-menu icon-img" src="' . esc_url( $icon_thumb[0] ) . '" />';
			} else {
				$icon = '';
			}

			$tp_text_label = get_post_meta( $item->ID, 'menu-item-tp-text-label', true );
			if ( ! empty( $tp_text_label ) ) {
				$tp_text_label_color   = get_post_meta( $item->ID, 'menu-item-tp-label-color', true );
				$tp_text_label_bgcolor = get_post_meta( $item->ID, 'menu-item-tp-label-bg-color', true );
				$label_style           = ( $tp_text_label_color ) ? 'color:' . esc_attr( $tp_text_label_color ) . ';' : '';
				$label_style          .= ( $tp_text_label_bgcolor ) ? 'background-color:' . esc_attr( $tp_text_label_bgcolor ) . ';' : '';

				$label_style = ( $label_style ) ? 'style="' . $label_style . '"' : '';
				$text_label  = '<span class="plus-nav-label-text" ' . $label_style . '>' . esc_html( $tp_text_label ) . '</span>';
			} else {
				$text_label = '';
			}

			$item_output = $args->before;

			if ( 'plus-mega-menu' == $item->object ) {

				$render_id = tpae_get_template_id( $item->object_id );
				if ( $render_id ) {

					$elementor_instance = \Elementor\Plugin::instance();
					$content            = $elementor_instance->frontend->get_builder_content_for_display( $render_id, true );
					$item_output       .= '<div class="plus-megamenu-content">' . $content . '</div>';

				}
			} else {
				if ( ! empty( $item->attr_title ) && ! ctype_space( $item->attr_title ) ) {
					$item_output .= '<a' . $attributes . '><span class="' . esc_attr( $item->attr_title ) . '"></span>';
				} else {
					$item_output .= '<a' . $attributes . ' data-text="' . esc_attr( $item->title ) . '">';
				}

				$item_output .= $icon;
				$item_output .= $args->link_before . apply_filters( 'the_title', $item->title, $item->ID ) . $args->link_after;
				$item_output .= $text_label;

				if ( $args->has_children && 0 === $depth ) {
					$item_output .= '</a>';
				} elseif ( $args->has_children && 1 <= $depth ) {
					$item_output .= '</a>';
				} else {
					$item_output .= '</a>';
				}

				$item_output .= $args->after;
			}
			$output .= apply_filters( 'walker_nav_menu_start_el', $item_output, $item, $depth, $args );
		}
	}

	public function display_element( $element, &$children_elements, $max_depth, $depth, $args, &$output ) {
		if ( ! $element ) {
			return;
		}

		$id_field = $this->db_fields['id'];

		if ( is_object( $args[0] ) ) {
			$args[0]->has_children = ! empty( $children_elements[ $element->$id_field ] );
		}

		parent::display_element( $element, $children_elements, $max_depth, $depth, $args, $output );
	}

	public static function fallback( $args ) {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}

		/*
		 * `extract( $args )` used to create these locals, which made this function's scope
		 * depend on whatever wp_nav_menu() was called with, allowed it to shadow existing
		 * locals, and made the code impossible to audit statically. Assign explicitly and
		 * escape per context instead: $container is used as an HTML tag name, so it needs
		 * tag_escape() rather than esc_attr().
		 */
		$args            = (array) $args;
		$container       = ! empty( $args['container'] ) ? tag_escape( $args['container'] ) : '';
		$container_id    = ! empty( $args['container_id'] ) ? esc_attr( $args['container_id'] ) : '';
		$container_class = ! empty( $args['container_class'] ) ? esc_attr( $args['container_class'] ) : '';
		$menu_id         = ! empty( $args['menu_id'] ) ? esc_attr( $args['menu_id'] ) : '';
		$menu_class      = ! empty( $args['menu_class'] ) ? esc_attr( $args['menu_class'] ) : '';

		$fb_output = '';

		if ( $container ) {
			$fb_output = '<' . $container;

			if ( $container_id ) {
				$fb_output .= ' id="' . $container_id . '"';
			}

			if ( $container_class ) {
				$fb_output .= ' class="' . $container_class . '"';
			}

			$fb_output .= '>';
		}

		$fb_output .= '<ul';

		if ( $menu_id ) {
			$fb_output .= ' id="' . $menu_id . '"';
		}

		if ( $menu_class ) {
			$fb_output .= ' class="' . $menu_class . '"';
		}

		$fb_output .= '>';
		$fb_output .= '<li><a href="' . esc_url( admin_url( 'nav-menus.php' ) ) . '">' . esc_html__( 'Add a menu', 'the-plus-addons-for-elementor-page-builder' ) . '</a></li>';
		$fb_output .= '</ul>';

		if ( $container ) {
			$fb_output .= '</' . $container . '>';
		}

		echo wp_kses_post( $fb_output );
	}
}

function l_theplus_get_style_list( $max = 4, $none = '' ) {
	$options = array();
	if ( $none == 'yes' ) {
		$options['none'] = 'None';
	}
	for ( $i = 1;$i <= $max;$i++ ) {
		$options[ 'style-' . $i ] = 'Style ' . $i;
	}
	return $options;
}

function l_theplus_get_gradient_styles() {
	return array(
		'linear' => esc_html__( 'Linear', 'the-plus-addons-for-elementor-page-builder' ),
		'radial' => esc_html__( 'Radial', 'the-plus-addons-for-elementor-page-builder' ),
	);
}
function l_theplus_get_border_style() {
	return array(
		'solid'  => esc_html__( 'Solid', 'the-plus-addons-for-elementor-page-builder' ),
		'dashed' => esc_html__( 'Dashed', 'the-plus-addons-for-elementor-page-builder' ),
		'dotted' => esc_html__( 'Dotted', 'the-plus-addons-for-elementor-page-builder' ),
		'groove' => esc_html__( 'Groove', 'the-plus-addons-for-elementor-page-builder' ),
		'inset'  => esc_html__( 'Inset', 'the-plus-addons-for-elementor-page-builder' ),
		'outset' => esc_html__( 'Outset', 'the-plus-addons-for-elementor-page-builder' ),
		'ridge'  => esc_html__( 'Ridge', 'the-plus-addons-for-elementor-page-builder' ),
	);
}
function l_theplus_get_columns_list() {
	return array(
		'2'  => esc_html__( 'Column 6', 'the-plus-addons-for-elementor-page-builder' ),
		'3'  => esc_html__( 'Column 4', 'the-plus-addons-for-elementor-page-builder' ),
		'4'  => esc_html__( 'Column 3', 'the-plus-addons-for-elementor-page-builder' ),
		'5'  => esc_html__( 'Column 5', 'the-plus-addons-for-elementor-page-builder' ),
		'6'  => esc_html__( 'Column 2', 'the-plus-addons-for-elementor-page-builder' ),
		'12' => esc_html__( 'Column 1', 'the-plus-addons-for-elementor-page-builder' ),
	);
}

function l_theplus_get_tags() {

	$tags = get_tags();

	if ( empty( $tags ) || ! is_array( $tags ) ) {
		return array();
	}
	return wp_list_pluck( $tags, 'name', 'term_id' );
}

function l_theplus_orderby_arr() {
	return array(
		'none'          => esc_html__( 'None', 'the-plus-addons-for-elementor-page-builder' ),
		'ID'            => esc_html__( 'ID', 'the-plus-addons-for-elementor-page-builder' ),
		'author'        => esc_html__( 'Author', 'the-plus-addons-for-elementor-page-builder' ),
		'title'         => esc_html__( 'Title', 'the-plus-addons-for-elementor-page-builder' ),
		'name'          => esc_html__( 'Name (slug)', 'the-plus-addons-for-elementor-page-builder' ),
		'date'          => esc_html__( 'Date', 'the-plus-addons-for-elementor-page-builder' ),
		'modified'      => esc_html__( 'Modified', 'the-plus-addons-for-elementor-page-builder' ),
		'rand'          => esc_html__( 'Random', 'the-plus-addons-for-elementor-page-builder' ),
		'comment_count' => esc_html__( 'Comment Count', 'the-plus-addons-for-elementor-page-builder' ),
		'menu_order'    => esc_html__( 'Default Menu Order', 'the-plus-addons-for-elementor-page-builder' ),
	);
}
function l_theplus_order_arr() {

	return array(
		'DESC' => esc_html__( 'Descending', 'the-plus-addons-for-elementor-page-builder' ),
		'ASC'  => esc_html__( 'Ascending', 'the-plus-addons-for-elementor-page-builder' ),
	);
}

function l_theplus_metro_style_layout( $columns = '1', $metro_column = '3', $metro_style = 'style-1' ) {
	$i = ( $columns != '' ) ? $columns : 1;
	if ( ! empty( $metro_column ) ) {
		// style-3
		if ( $metro_column == '3' && $metro_style == 'style-1' ) {
			$i = ( $i <= 10 ) ? $i : ( $i % 10 );
		}
	}
	return $i;
}
function l_theplus_get_layout_list_class( $layout = '' ) {
	$layout_class = '';

	$layout_class = ' list-isotope ';
	if ( $layout == 'grid' ) {
		$layout_class = ' list-isotope ';
	} elseif ( $layout == 'masonry' ) {
		$layout_class = ' list-isotope ';
	} elseif ( $layout == 'metro' ) {
		$layout_class = ' list-isotope-metro ';
	}

	return $layout_class;
}

function l_theplus_get_layout_list_attr( $layout = '' ) {
	$layout_attr = '';
	if ( $layout == 'grid' ) {
		$layout_attr .= ' data-layout-type="fitRows" ';
	} elseif ( $layout == 'masonry' ) {
		$layout_attr .= ' data-layout-type="masonry" ';
	} elseif ( $layout == 'metro' ) {
		$layout_attr .= ' data-layout-type="metro" ';
	}
	return $layout_attr;
}

function l_theplus_get_position_options() {
	return array(
		'center center' => esc_html__( 'Center Center', 'the-plus-addons-for-elementor-page-builder' ),
		'center left'   => esc_html__( 'Center Left', 'the-plus-addons-for-elementor-page-builder' ),
		'center right'  => esc_html__( 'Center Right', 'the-plus-addons-for-elementor-page-builder' ),
		'top center'    => esc_html__( 'Top Center', 'the-plus-addons-for-elementor-page-builder' ),
		'top left'      => esc_html__( 'Top Left', 'the-plus-addons-for-elementor-page-builder' ),
		'top right'     => esc_html__( 'Top Right', 'the-plus-addons-for-elementor-page-builder' ),
		'bottom center' => esc_html__( 'Bottom Center', 'the-plus-addons-for-elementor-page-builder' ),
		'bottom left'   => esc_html__( 'Bottom Left', 'the-plus-addons-for-elementor-page-builder' ),
		'bottom right'  => esc_html__( 'Bottom Right', 'the-plus-addons-for-elementor-page-builder' ),
	);
}

function l_theplus_get_content_hover_effect_options() {
	return array(
		''                  => esc_html__( 'Select Hover Effect', 'the-plus-addons-for-elementor-page-builder' ),
		'grow'              => esc_html__( 'Grow (PRO)', 'the-plus-addons-for-elementor-page-builder' ),
		'push'              => esc_html__( 'Push', 'the-plus-addons-for-elementor-page-builder' ),
		'bounce-in'         => esc_html__( 'Bounce In (PRO)', 'the-plus-addons-for-elementor-page-builder' ),
		'float'             => esc_html__( 'Float (PRO)', 'the-plus-addons-for-elementor-page-builder' ),
		'wobble_horizontal' => esc_html__( 'Wobble Horizontal (PRO)', 'the-plus-addons-for-elementor-page-builder' ),
		'wobble_vertical'   => esc_html__( 'Wobble Vertical (PRO)', 'the-plus-addons-for-elementor-page-builder' ),
		'float_shadow'      => esc_html__( 'Float Shadow (PRO)', 'the-plus-addons-for-elementor-page-builder' ),
		'grow_shadow'       => esc_html__( 'Grow Shadow (PRO)', 'the-plus-addons-for-elementor-page-builder' ),
		'shadow_radial'     => esc_html__( 'Shadow Radial (PRO)', 'the-plus-addons-for-elementor-page-builder' ),
	);
}
function l_theplus_get_animation_options() {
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
function l_theplus_get_out_animation_options() {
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

function l_theplus_get_tags_options( $href = '' ) {
	$html_tag = array(
		'h1'  => esc_html__( 'H1', 'the-plus-addons-for-elementor-page-builder' ),
		'h2'  => esc_html__( 'H2', 'the-plus-addons-for-elementor-page-builder' ),
		'h3'  => esc_html__( 'H3', 'the-plus-addons-for-elementor-page-builder' ),
		'h4'  => esc_html__( 'H4', 'the-plus-addons-for-elementor-page-builder' ),
		'h5'  => esc_html__( 'H5', 'the-plus-addons-for-elementor-page-builder' ),
		'h6'  => esc_html__( 'H6', 'the-plus-addons-for-elementor-page-builder' ),
		'div' => esc_html__( 'div', 'the-plus-addons-for-elementor-page-builder' ),
		'p'   => esc_html__( 'p', 'the-plus-addons-for-elementor-page-builder' ),
	);
	if ( ! empty( $href ) ) {
		$html_tag['a'] = esc_html__( 'a', 'the-plus-addons-for-elementor-page-builder' );
	}
	return $html_tag;
}

function l_theplus_get_image_position_options() {
	return array(
		''              => esc_html__( 'Default', 'the-plus-addons-for-elementor-page-builder' ),
		'top left'      => esc_html__( 'Top Left', 'the-plus-addons-for-elementor-page-builder' ),
		'top center'    => esc_html__( 'Top Center', 'the-plus-addons-for-elementor-page-builder' ),
		'top right'     => esc_html__( 'Top Right', 'the-plus-addons-for-elementor-page-builder' ),
		'center left'   => esc_html__( 'Center Left', 'the-plus-addons-for-elementor-page-builder' ),
		'center center' => esc_html__( 'Center Center', 'the-plus-addons-for-elementor-page-builder' ),
		'center right'  => esc_html__( 'Center Right', 'the-plus-addons-for-elementor-page-builder' ),
		'bottom left'   => esc_html__( 'Bottom Left', 'the-plus-addons-for-elementor-page-builder' ),
		'bottom center' => esc_html__( 'Bottom Center', 'the-plus-addons-for-elementor-page-builder' ),
		'bottom right'  => esc_html__( 'Bottom Right', 'the-plus-addons-for-elementor-page-builder' ),
	);
}
function l_theplus_get_image_reapeat_options() {
	return array(
		''          => esc_html__( 'Default', 'the-plus-addons-for-elementor-page-builder' ),
		'no-repeat' => esc_html__( 'No-repeat', 'the-plus-addons-for-elementor-page-builder' ),
		'repeat'    => esc_html__( 'Repeat', 'the-plus-addons-for-elementor-page-builder' ),
		'repeat-x'  => esc_html__( 'Repeat-x', 'the-plus-addons-for-elementor-page-builder' ),
		'repeat-y'  => esc_html__( 'Repeat-y', 'the-plus-addons-for-elementor-page-builder' ),
	);
}
function l_theplus_get_image_size_options() {
	return array(
		''        => esc_html__( 'Default', 'the-plus-addons-for-elementor-page-builder' ),
		'auto'    => esc_html__( 'Auto', 'the-plus-addons-for-elementor-page-builder' ),
		'cover'   => esc_html__( 'Cover', 'the-plus-addons-for-elementor-page-builder' ),
		'contain' => esc_html__( 'Contain', 'the-plus-addons-for-elementor-page-builder' ),
	);
}

function tpae_wl_pluginads_enabled() {
    $whitelabel = get_option( 'theplus_white_label' );

    if ( ! empty( $whitelabel['plugin_ads'] ) && 'on' === $whitelabel['plugin_ads'] ) {
        return true;
    }

    return false;
}

/**
 * Sanitise a comma separated list of email addresses.
 *
 * Every address is validated on its own so one malformed entry drops out
 * instead of emptying the whole recipient list, which is what a single
 * sanitize_email() call on a comma separated string does.
 *
 * @since 6.5.2
 *
 * @param string $emails Raw comma separated list of addresses.
 * @return string Comma separated list of the valid addresses, empty when none are valid.
 */
function tpae_sanitize_email_list( $emails ) {

	if ( empty( $emails ) || ! is_string( $emails ) ) {
		return '';
	}

	$valid = array();

	foreach ( explode( ',', $emails ) as $email ) {
		$email = trim( $email );
		$clean = sanitize_email( $email );

		/*
		 * The entry has to survive sanitize_email() unchanged. A value carrying
		 * line breaks or header syntax comes back stripped into something that
		 * still looks like an address, and that is not an address to mail.
		 */
		if ( '' !== $clean && $clean === $email && is_email( $clean ) ) {
			$valid[] = $clean;
		}
	}

	return implode( ', ', $valid );
}

/**
 * Resolve [value_id="..."] tokens in an email control against the submission.
 *
 * Lets an author route replies, or a copy of the notification, to the address the
 * visitor typed. The resolved value comes from the request, so the result is capped:
 * an unbounded list would turn the form into a relay.
 *
 * @since 6.5.3
 *
 * @param string $value       Raw control value, which may mix tokens and plain addresses.
 * @param array  $form_fields Submitted fields, in the shape the message builder receives.
 * @param int    $max         Most addresses to keep.
 * @return string Comma separated list of the valid addresses, empty when none are valid.
 */
function tpae_resolve_email_tokens( $value, $form_fields, $max = 3 ) {

	if ( empty( $value ) || ! is_string( $value ) ) {
		return '';
	}

	$value = preg_replace_callback(
		'/\[value_id=("|\')([^"\']+)("|\')\]/',
		function ( $matches ) use ( $form_fields ) {
			foreach ( $form_fields as $field ) {
				if ( ! is_array( $field ) ) {
					continue;
				}

				$id   = isset( $field['field_id'] ) ? $field['field_id'] : '';
				$name = isset( $field['field_name'] ) ? $field['field_name'] : '';

				if ( $matches[2] === $id || $matches[2] === $name ) {
					return isset( $field['field_value'] ) ? (string) $field['field_value'] : '';
				}
			}

			return '';
		},
		$value
	);

	$emails = tpae_sanitize_email_list( $value );

	if ( '' === $emails ) {
		return '';
	}

	return implode( ', ', array_slice( explode( ', ', $emails ), 0, $max ) );
}

/**
 * Sanitise an email control that is allowed to carry a [value_id="..."] token.
 *
 * Runs at render time, where the token cannot be resolved yet, so a value holding
 * one is passed through as text and the handler resolves it on submission.
 *
 * @since 6.5.3
 *
 * @param string $value Raw control value.
 * @return string Value safe to hand to the submission handler.
 */
function tpae_sanitize_email_control( $value ) {

	if ( empty( $value ) || ! is_string( $value ) ) {
		return '';
	}

	if ( false !== strpos( $value, '[value_id=' ) ) {
		return sanitize_text_field( $value );
	}

	return tpae_sanitize_email_list( $value );
}

/**
 * Keep already-rendered HTML out of tpae_kses_widget().
 *
 * Use only for markup that WordPress, Elementor or a form plugin has already
 * rendered and escaped, such as an Elementor template from
 * get_builder_content_for_display() or a form plugin's shortcode output. That
 * markup carries its own <style>/<script> tags and form attributes, which the
 * widget allowlist would strip. Returns a one-off token that tpae_kses_widget()
 * puts back after the rest of the widget markup has been filtered.
 *
 * @since 6.6.7
 *
 * Templates can hold other widgets that call tpae_kses_widget() while they
 * render, so a token is only dropped once the widget that made it has used it.
 *
 * @param string       $html Rendered HTML, or '' with $op 'get' / 'forget'.
 * @param string       $op   'add' (default), 'get' (the token map) or 'forget'.
 * @param string[]     $tokens Tokens to drop, with $op 'forget'.
 * @return string|array Token, or the token map with $op 'get'.
 */
function tpae_kses_keep( $html, $op = 'add', $tokens = array() ) {
	static $kept = array();
	static $salt = '';

	if ( 'get' === $op ) {
		return $kept;
	}

	if ( 'forget' === $op ) {
		foreach ( (array) $tokens as $token ) {
			unset( $kept[ $token ] );
		}
		return '';
	}

	if ( '' === $salt ) {
		$salt = strtolower( wp_generate_password( 12, false, false ) );
	}

	static $count = 0;
	++$count;

	$token          = 'tpaekeep' . $salt . 'n' . $count . 'x';
	$kept[ $token ] = (string) $html;

	return $token;
}

/**
 * Get the ID of a template a widget may print on the page.
 *
 * The ID that is checked is the ID that is returned, so callers must render
 * the returned value. Only published templates without a password are allowed.
 *
 * @since 6.6.9
 *
 * @param int|string $template Template ID, or an [elementor-template id="123"] shortcode.
 * @return int Template ID, or 0 when it must not be shown.
 */
function tpae_get_template_id( $template ) {
	$template_id = 0;

	if ( is_numeric( $template ) ) {
		$template_id = absint( $template );
	} elseif ( is_string( $template ) && preg_match( '/id="(\d+)"/', $template, $matches ) ) {
		$template_id = absint( $matches[1] );
	}

	$template_post = $template_id ? get_post( $template_id ) : null;

	if ( ! $template_post || 'publish' !== get_post_status( $template_post ) || '' !== $template_post->post_password ) {
		return 0;
	}

	return $template_id;
}

/**
 * HTML tags and attributes allowed in widget output.
 *
 * The 'post' allowlist plus the tags the widgets print: SVG icons, iframes
 * (video and map embeds), form fields, media and the lottie-player element.
 *
 * @since 6.6.7
 *
 * @return array Allowed HTML for wp_kses().
 */
function tpae_kses_widget_allowed_html() {
	static $allowed = null;

	if ( null !== $allowed ) {
		return $allowed;
	}

	$allowed = wp_kses_allowed_html( 'post' );

	$svg_attr = array(
		'xmlns'             => true,
		'xmlns:xlink'       => true,
		'viewbox'           => true,
		'width'             => true,
		'height'            => true,
		'fill'              => true,
		'fill-rule'         => true,
		'fill-opacity'      => true,
		'clip-rule'         => true,
		'clip-path'         => true,
		'stroke'            => true,
		'stroke-width'      => true,
		'stroke-linecap'    => true,
		'stroke-linejoin'   => true,
		'stroke-miterlimit' => true,
		'stroke-dasharray'  => true,
		'stroke-dashoffset' => true,
		'stroke-opacity'    => true,
		'opacity'           => true,
		'transform'         => true,
		'preserveaspectratio' => true,
		'focusable'         => true,
		'version'           => true,
		'x'                 => true,
		'y'                 => true,
		'x1'                => true,
		'y1'                => true,
		'x2'                => true,
		'y2'                => true,
		'cx'                => true,
		'cy'                => true,
		'r'                 => true,
		'rx'                => true,
		'ry'                => true,
		'd'                 => true,
		'points'            => true,
		'offset'            => true,
		'stop-color'        => true,
		'stop-opacity'      => true,
		'gradientunits'     => true,
		'gradienttransform' => true,
		'href'              => true,
		'xlink:href'        => true,
		'mask'              => true,
		'filter'            => true,
		'font-size'         => true,
		'font-family'       => true,
		'font-weight'       => true,
		'text-anchor'       => true,
		'dominant-baseline' => true,
	);
	foreach ( array( 'svg', 'g', 'path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon', 'defs', 'lineargradient', 'radialgradient', 'stop', 'use', 'symbol', 'clippath', 'mask', 'text', 'tspan', 'title', 'desc', 'pattern', 'image' ) as $tag ) {
		$allowed[ $tag ] = $svg_attr;
	}

	$allowed['iframe'] = array(
		'src'             => true,
		'width'           => true,
		'height'          => true,
		'frameborder'     => true,
		'allow'           => true,
		'allowfullscreen' => true,
		'loading'         => true,
		'name'            => true,
		'referrerpolicy'  => true,
		'scrolling'       => true,
		'title'           => true,
		'sandbox'         => true,
	);

	$field_attr = array(
		'type'         => true,
		'name'         => true,
		'value'        => true,
		'placeholder'  => true,
		'checked'      => true,
		'selected'     => true,
		'disabled'     => true,
		'readonly'     => true,
		'required'     => true,
		'multiple'     => true,
		'min'          => true,
		'max'          => true,
		'step'         => true,
		'minlength'    => true,
		'maxlength'    => true,
		'pattern'      => true,
		'size'         => true,
		'rows'         => true,
		'cols'         => true,
		'for'          => true,
		'form'         => true,
		'accept'       => true,
		'autocomplete' => true,
		'autofocus'    => true,
		'label'        => true,
		'action'       => true,
		'method'       => true,
		'enctype'      => true,
		'novalidate'   => true,
		'target'       => true,
	);
	foreach ( array( 'form', 'input', 'select', 'option', 'optgroup', 'textarea', 'button', 'label', 'fieldset', 'legend', 'datalist', 'output' ) as $tag ) {
		$allowed[ $tag ] = array_merge( isset( $allowed[ $tag ] ) ? $allowed[ $tag ] : array(), $field_attr );
	}

	$media_attr = array(
		'src'         => true,
		'srcset'      => true,
		'sizes'       => true,
		'type'        => true,
		'media'       => true,
		'poster'      => true,
		'preload'     => true,
		'autoplay'    => true,
		'loop'        => true,
		'muted'       => true,
		'controls'    => true,
		'playsinline' => true,
		'width'       => true,
		'height'      => true,
		'kind'        => true,
		'srclang'     => true,
		'label'       => true,
		'default'     => true,
	);
	foreach ( array( 'video', 'audio', 'source', 'track', 'picture' ) as $tag ) {
		$allowed[ $tag ] = array_merge( isset( $allowed[ $tag ] ) ? $allowed[ $tag ] : array(), $media_attr );
	}

	$allowed['lottie-player'] = array(
		'src'        => true,
		'background' => true,
		'speed'      => true,
		'loop'       => true,
		'autoplay'   => true,
		'controls'   => true,
		'hover'      => true,
		'mode'       => true,
		'direction'  => true,
		'renderer'   => true,
		'count'      => true,
		'intermission' => true,
	);
	$allowed['canvas']   = array( 'width' => true, 'height' => true );
	$allowed['time']     = array( 'datetime' => true );
	$allowed['progress'] = array( 'value' => true, 'max' => true );

	$global_attr = array(
		'class'       => true,
		'id'          => true,
		'style'       => true,
		'title'       => true,
		'role'        => true,
		'tabindex'    => true,
		'hidden'      => true,
		'dir'         => true,
		'lang'        => true,
		'aria-*'      => true,
		'data-*'      => true,
		'aria-hidden' => true,
		'aria-label'  => true,
	);
	foreach ( $allowed as $tag => $attr ) {
		$allowed[ $tag ] = array_merge( is_array( $attr ) ? $attr : array(), $global_attr );
	}

	/**
	 * Filters the HTML allowed in The Plus Addons widget output.
	 *
	 * @since 6.6.7
	 *
	 * @param array $allowed Allowed HTML for wp_kses().
	 */
	$allowed = apply_filters( 'tpae_kses_widget_allowed_html', $allowed );

	return $allowed;
}

/**
 * Escape a widget's rendered markup right before it is printed.
 *
 * - <style> blocks stay, with any tags in the CSS stripped.
 * - <script> blocks are removed.
 * - Everything else goes through wp_kses() with tpae_kses_widget_allowed_html().
 * - Markup passed to tpae_kses_keep() is put back afterwards.
 *
 * @since 6.6.7
 *
 * @param string $html Widget markup.
 * @return string Escaped markup.
 */
function tpae_kses_widget( $html ) {
	$html = (string) $html;

	if ( '' === $html ) {
		return '';
	}

	$allowed   = tpae_kses_widget_allowed_html();
	$protocols = array_merge( wp_allowed_protocols(), array( 'skype', 'viber', 'whatsapp', 'tg', 'data' ) );

	static $safe_css = null;
	if ( null === $safe_css ) {
		/* Inline style properties the widgets use that core kses does not list. */
		$safe_css = function ( $props ) {
			return array_merge( (array) $props, array( 'transition', 'transition-delay', 'transition-duration', 'animation', 'animation-delay', 'animation-duration', 'order', 'mix-blend-mode', 'backdrop-filter', '-webkit-transform', 'will-change', 'inset' ) );
		};
	}
	add_filter( 'safe_style_css', $safe_css );

	$parts = preg_split( '#(<style\b[^>]*>.*?</style>|<script\b[^>]*>.*?</script>)#is', $html, -1, PREG_SPLIT_DELIM_CAPTURE );
	$out   = '';

	foreach ( (array) $parts as $part ) {
		if ( '' === $part ) {
			continue;
		}
		if ( 0 === stripos( $part, '<style' ) ) {
			$css  = preg_replace( '#^<style\b[^>]*>|</style>$#i', '', $part );
			$css  = str_replace( '<', '', wp_strip_all_tags( $css ) );
			$css  = preg_replace( '#@import[^;]*;?|expression\s*\(|behavior\s*:|-moz-binding\s*:|javascript\s*:#i', '', $css );
			$out .= '<style>' . $css . '</style>';
			continue;
		}
		if ( 0 === stripos( $part, '<script' ) ) {
			continue;
		}
		$out .= wp_kses( $part, $allowed, $protocols );
	}

	remove_filter( 'safe_style_css', $safe_css );

	if ( false !== strpos( $out, 'tpaekeep' ) ) {
		$used = array();
		foreach ( tpae_kses_keep( '', 'get' ) as $token => $kept_html ) {
			if ( false !== strpos( $out, $token ) ) {
				$out    = str_replace( $token, $kept_html, $out );
				$used[] = $token;
			}
		}
		tpae_kses_keep( '', 'forget', $used );
	}

	return $out;
}

/**
 * Escape a string of HTML attributes right before it is printed.
 *
 * Widgets build attribute strings such as ` data-a="1" data-b="2"` and print
 * them inside a tag. This parses each name="value" pair, keeps only valid
 * attribute names (on* event handlers are dropped) and escapes every value
 * with esc_attr(). esc_attr() does not double-encode, so values that were
 * already escaped stay the same.
 *
 * @since 6.6.7
 *
 * @param string $attrs Attribute string.
 * @return string Escaped attribute string, with a leading space when not empty.
 */
function tpae_esc_attr_string( $attrs ) {
	$attrs = (string) $attrs;

	if ( '' === trim( $attrs ) ) {
		return '';
	}

	$out = array();

	if ( preg_match_all( '/([a-zA-Z_:][a-zA-Z0-9_:.\-]*)(?:\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s"\'>]+)))?/', $attrs, $matches, PREG_SET_ORDER ) ) {
		foreach ( $matches as $match ) {
			$name = strtolower( $match[1] );

			if ( 0 === strpos( $name, 'on' ) ) {
				continue;
			}

			if ( ! isset( $match[2] ) ) {
				$out[] = $name;
				continue;
			}

			if ( isset( $match[4] ) && '' !== $match[4] ) {
				$value = $match[4];
			} elseif ( isset( $match[3] ) && '' !== $match[3] ) {
				$value = $match[3];
			} else {
				$value = $match[2];
			}

			$out[] = $name . '="' . esc_attr( $value ) . '"';
		}
	}

	return empty( $out ) ? '' : ' ' . implode( ' ', $out );
}
