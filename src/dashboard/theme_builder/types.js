/**
 * The template types Nexter's Theme Builder makes, in its sidebar order: what
 * they are called, the starter illustration and a short hint.
 *
 * Mirrors Nexter Extension's own list (theme-builder/src/ds/tb-types.jsx) so
 * this tab reads the same as the builder it leads to.
 */
import { __ } from '@wordpress/i18n';

export const TYPES = [
	{ key: 'header', label: __( 'Header', 'the-plus-addons-for-elementor-page-builder' ), plural: __( 'Headers', 'the-plus-addons-for-elementor-page-builder' ), img: 'header.svg', hint: __( 'The top of every page: logo, menu, calls to action.', 'the-plus-addons-for-elementor-page-builder' ) },
	{ key: 'footer', label: __( 'Footer', 'the-plus-addons-for-elementor-page-builder' ), plural: __( 'Footers', 'the-plus-addons-for-elementor-page-builder' ), img: 'footer.svg', hint: __( 'The bottom of every page: links, contact details, copyright.', 'the-plus-addons-for-elementor-page-builder' ) },
	{ key: 'breadcrumb', label: __( 'Breadcrumb', 'the-plus-addons-for-elementor-page-builder' ), navLabel: __( 'Breadcrumbs', 'the-plus-addons-for-elementor-page-builder' ), plural: __( 'Breadcrumbs', 'the-plus-addons-for-elementor-page-builder' ), img: 'breadcrumb.svg', hint: __( 'The trail that shows visitors where they are.', 'the-plus-addons-for-elementor-page-builder' ) },
	{ key: 'section', label: __( 'Section', 'the-plus-addons-for-elementor-page-builder' ), navLabel: __( 'Sections', 'the-plus-addons-for-elementor-page-builder' ), plural: __( 'Sections', 'the-plus-addons-for-elementor-page-builder' ), img: 'section.svg', hint: __( 'A reusable block - a banner, promo strip or call to action - placed anywhere.', 'the-plus-addons-for-elementor-page-builder' ) },
	{ key: 'singular', label: __( 'Single page', 'the-plus-addons-for-elementor-page-builder' ), plural: __( 'Single page templates', 'the-plus-addons-for-elementor-page-builder' ), img: 'singular.svg', hint: __( 'The layout for one post, page or product.', 'the-plus-addons-for-elementor-page-builder' ) },
	{ key: 'archives', label: __( 'Archive page', 'the-plus-addons-for-elementor-page-builder' ), plural: __( 'Archive templates', 'the-plus-addons-for-elementor-page-builder' ), img: 'archives.svg', hint: __( 'The layout for blog, category, tag and search listings.', 'the-plus-addons-for-elementor-page-builder' ) },
	{ key: 'hooks', label: __( 'Hook', 'the-plus-addons-for-elementor-page-builder' ), navLabel: __( 'Hooks', 'the-plus-addons-for-elementor-page-builder' ), plural: __( 'Hooks', 'the-plus-addons-for-elementor-page-builder' ), img: 'hooks.svg', hint: __( 'Content dropped into a theme hook, such as before the content.', 'the-plus-addons-for-elementor-page-builder' ) },
	{ key: 'page-404', label: __( '404 page', 'the-plus-addons-for-elementor-page-builder' ), plural: __( '404 pages', 'the-plus-addons-for-elementor-page-builder' ), img: 'page-404.svg', hint: __( 'What visitors see when a page does not exist.', 'the-plus-addons-for-elementor-page-builder' ) },
];
