/**
 * Sidebar navigation.
 *
 * The markup is the Nexter dashboard's, class for class: there it comes out of
 * the Nexter UI package's VerticalNavigationMenu, which this plugin does not
 * ship, so it is written by hand here and styled by the same rules
 * (style/nexter-shell.generated.scss). The icons are Nexter's own set.
 */
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { connect } from 'react-redux';
import { __ } from '@wordpress/i18n';
import { NxSkelText } from '../../components/nx-feedback';

const s = { stroke: 'currentColor', strokeWidth: 1.5 };
const r = { ...s, strokeLinecap: 'round', strokeLinejoin: 'round' };
const icon = ( children ) => (
	<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">{ children }</svg>
);

const NavIcon = {
	home: icon( <><path d="M9.5 3H4C3.44772 3 3 3.44772 3 4V9.5C3 10.0523 3.44772 10.5 4 10.5H9.5C10.0523 10.5 10.5 10.0523 10.5 9.5V4C10.5 3.44772 10.0523 3 9.5 3Z" { ...s } strokeLinejoin="round" /><path d="M20 3H14.5C13.9477 3 13.5 3.44772 13.5 4V9.5C13.5 10.0523 13.9477 10.5 14.5 10.5H20C20.5523 10.5 21 10.0523 21 9.5V4C21 3.44772 20.5523 3 20 3Z" { ...s } strokeLinejoin="round" /><path d="M9.5 13.5H4C3.44772 13.5 3 13.9477 3 14.5V20C3 20.5523 3.44772 21 4 21H9.5C10.0523 21 10.5 20.5523 10.5 20V14.5C10.5 13.9477 10.0523 13.5 9.5 13.5Z" { ...s } strokeLinejoin="round" /><path d="M20 13.5H14.5C13.9477 13.5 13.5 13.9477 13.5 14.5V20C13.5 20.5523 13.9477 21 14.5 21H20C20.5523 21 21 20.5523 21 20V14.5C21 13.9477 20.5523 13.5 20 13.5Z" { ...s } strokeLinejoin="round" /></> ),
	widgets: icon( <><path d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z" { ...s } strokeLinejoin="round" /><path d="M12 3V21" { ...r } /><path d="M21.0059 11.9941H3.00586" { ...r } /></> ),
	extensions: icon( <><path d="M13.5 14.5L7.32842 20.6716C6.22386 21.7761 4.433 21.7761 3.32843 20.6716C2.22386 19.567 2.22386 17.7761 3.32843 16.6716L9.5 10.5" { ...s } strokeLinecap="round" /><path d="M5.50896 18.5H5.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /><path d="M9.5 11.5V5.5C9.5 3.84315 10.8431 2.5 12.5 2.5H19L15.25 6.25C14.5596 6.94036 14.5596 8.05964 15.25 8.75C15.9404 9.44036 17.0596 9.44036 17.75 8.75L21.5 5V11.5C21.5 13.1569 20.1569 14.5 18.5 14.5H12.5C10.8431 14.5 9.5 13.1569 9.5 11.5Z" { ...r } /></> ),
	templates: icon( <><path d="M2.5 9H21.5" { ...s } /><path d="M8 21.5V9" { ...s } /><path d="M5.5 21.5H18.5C20.1569 21.5 21.5 20.1569 21.5 18.5V5.5C21.5 3.84315 20.1569 2.5 18.5 2.5H5.5C3.84315 2.5 2.5 3.84315 2.5 5.5V18.5C2.5 20.1569 3.84315 21.5 5.5 21.5Z" { ...s } strokeLinejoin="round" /></> ),
	themeBuilder: icon( <><path d="M11.5343 2.24513L4.18134 6.11508C3.46901 6.49 3.46901 7.51 4.18134 7.88492L11.5343 11.7549C11.8258 11.9083 12.1742 11.9083 12.4657 11.7549L19.8187 7.88492C20.531 7.51 20.531 6.49 19.8187 6.11508L12.4657 2.24513C12.1742 2.09169 11.8258 2.09169 11.5343 2.24513Z" { ...r } /><path d="M3.5 11L3.45978 11.0402C2.98334 11.5167 3.10489 12.3184 3.70116 12.6322L11.5343 16.7549C11.8258 16.9084 12.1742 16.9084 12.4657 16.7549L20.2988 12.6322C20.8951 12.3184 21.0167 11.5167 20.5402 11.0402L20.5 11" { ...r } /><path d="M3.5 16L3.45978 16.0402C2.98334 16.5167 3.10489 17.3184 3.70116 17.6322L11.5343 21.7549C11.8258 21.9084 12.1742 21.9084 12.4657 21.7549L20.2988 17.6322C20.8951 17.3184 21.0167 16.5167 20.5402 16.0402L20.5 16" { ...r } /></> ),
	settings: icon( <><path d="M4 5H10" { ...r } /><path d="M13 5H20" { ...r } /><path d="M16 12L20 12" { ...r } /><path d="M12 19L20 19" { ...r } /><path d="M4 12L13 12" { ...r } /><path d="M4 19H9" { ...r } /><path d="M10 2V8" { ...r } /><path d="M16 9V15" { ...r } /><path d="M12 16V22" { ...r } /></> ),
	performance: icon( <path d="M18 3L14 10H19L8 21L10 13H5L9.5 3H18Z" { ...r } /> ),
	code: icon( <><path d="M18 8L21 11.5L18 15" { ...r } /><path d="M6 8L3 11.5L6 15" { ...r } /><path d="M9.5 20L14.5 4" { ...r } /></> ),
	listing: icon( <><path d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z" { ...r } /><path d="M9 3V21" { ...r } /></> ),
	whitelabel: icon( <><path d="M7.42857 3.36201C11.3996 0.664089 17.136 2.12432 19.2301 6.41803M10.8571 21.9236C15.5839 22.5822 20 18.8952 20 14.2103V10.3333M7.42857 20.6058C5.35602 19.1977 4 16.8583 4 14.2103V9.75757C4 8.57285 4.27144 7.44988 4.75704 6.44444" { ...r } /><path d="M16 13.8C16 16.1196 14.2091 18 12 18C9.79086 18 8 16.1196 8 13.8V10.2C8 9.55584 8.13811 8.94555 8.38493 8.4M12 6C14.2091 6 16 7.8804 16 10.2" { ...r } /><path d="M12 10.5L12 13.5" { ...r } /></> ),
	rollback: icon( <><path d="M3.5 9C4.5 6 8.08132 3 12 3C16.9705 3 21 7.02944 21 12C21 16.9706 16.9705 21 12 21C8.06846 21 4.72573 18.4791 3.5 14.9656" { ...r } /><path d="M7.5 9H3V4" { ...r } /><path d="M12 7V12L15 14" { ...r } /></> ),
	products: icon( <><path d="M2 22V14H10V22H2Z" { ...r } /><path d="M10 22V14H18V22H10Z" { ...r } /><path d="M6 14V6H14V14H6Z" { ...r } /><path d="M22 18V10L18 14V22L22 18Z" { ...r } /><path d="M18 10H22M6 10L2 14" { ...r } /><path d="M18 10V2L14 6V14L18 10Z" { ...r } /><path d="M10 2L6 6H14L18 2H10Z" { ...r } /></> ),
	pro: icon( <><path d="M13 17C12.9961 19 13.9961 21 14.9961 22H8.99609C9.99609 21 10.9961 19 11 17" { ...r } /><path d="M18.0049 4H20.5102C21.0638 4 21.5181 4.44619 21.4994 4.99816C21.414 7.52614 20.7751 12.2009 16 13.5" { ...r } /><path d="M5.99513 4H3.48979C2.93616 4 2.48189 4.44619 2.50056 4.99816C2.58602 7.52614 3.22485 12.2009 8 13.5" { ...r } /><path d="M12.0875 17C16.2376 17 17.772 8.18946 17.9991 3.01061C18.0234 2.45432 17.5708 2 17.0113 2H6.98875C6.4295 2 5.97689 2.45415 6.00091 3.01026C6.22555 8.2103 7.75795 17 11.8337 17H12.0875Z" { ...r } /></> ),
};

const MenuIcon = () => (
	<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" { ...r } /></svg>
);

/** Keep wp-admin's own submenu in step with the route the app is showing. */
const syncAdminSubmenu = ( path ) => {
	document.querySelectorAll( '#toplevel_page_theplus_welcome_page .wp-submenu a' ).forEach( ( a ) => {
		const href = a.getAttribute( 'href' ) || '';
		a.parentElement.classList.toggle( 'current', '/' === path ? href.endsWith( '#/' ) : href.endsWith( '#' + path ) );
	} );
};

const NavBox = ( props ) => {
	const location = useLocation();
	const [ menuOpen, setMenuOpen ] = useState( false );

	const whiteLabel = props.tpae_white_lable_data || {};
	const isPro = tpae_db_object?.tpae_pro == '1';
	const baseUrl = window.location.href.split( '/admin.php' )[ 0 ];
	const templatesAvailable =
		( 'not_installed' === tpae_db_object.envato_plugin_status || 'active' === tpae_db_object.wdkit_plugin_status ) &&
		! props.plugin_check?.some( ( plugin ) => 'unavailable' !== plugin.status && 'envato-elements' === plugin.name );
	const licensed = 'valid' === props.tpae_license_data?.license;

	/* Plain functions rather than components: declared in here they would be a
	   new component type on every render, remounting each row as the route
	   changes. */
	const item = ( { to, href, label, glyph } ) => {
		const active = !! to && location.pathname === to;
		const className = 'nxp-nav__link' + ( active ? ' nxp-nav__link--active' : '' );
		const inner = (
			<>
				<span className="nxp-nav__icon" aria-hidden="true">{ glyph }</span>
				<span className="nxp-nav__label">{ label }</span>
			</>
		);

		return (
			<div key={ to || href }>
				<div className="nxp-nav__item-wrap">
					{ to
						? <Link className={ className } to={ to } aria-current={ active ? 'page' : undefined } onClick={ () => { setMenuOpen( false ); syncAdminSubmenu( to ); } }>{ inner }</Link>
						: <a className={ className } href={ href }>{ inner }</a>
					}
				</div>
			</div>
		);
	};

	const section = ( title, status ) => (
		<div className="nxp-nav__section-label" aria-hidden="true">
			<span className="nxt-nav__section-title">{ title }</span>
			{ status && <span className="nxt-nav__status nxt-nav__status--active">{ status }</span> }
		</div>
	);

	const divider = <div className="nxp-nav__divider" role="separator" />;

	return (
		<div className="nxtext_navigation_cover">
			<nav className="nxp-nav nxp-nav--dashboard" aria-label={ __( 'Sidebar navigation', 'the-plus-addons-for-elementor-page-builder' ) }>
				<div className="nxp-nav__logo-strip">
					<div className="nxp-nav__logo-wrap">
						{ whiteLabel.tp_plus_logo
							? <img className="tpae-nav__brandlogo" src={ whiteLabel.tp_plus_logo } draggable={ false } alt={ whiteLabel.tp_plugin_name || '' } />
							: (
								<>
									{ /* A rebranded install without its own logo shows the name alone, not our mark. */ }
									{ ! whiteLabel.tp_plugin_name && <img className="nxt-nav__logomark" src={ tpae_db_object.tpae_url + 'assets/svg/navbox/tpae-logomark.svg' } width="30" height="30" draggable={ false } alt="" /> }
									<span className="nxt-nav__wordmark">{ whiteLabel.tp_plugin_name || __( 'The Plus Addons', 'the-plus-addons-for-elementor-page-builder' ) }</span>
								</>
							)
						}
					</div>
					<div className="nxp-nav__mobile-menu">
						<button type="button" className="nxp-nav__mobile-toggle" aria-label={ menuOpen ? __( 'Close menu', 'the-plus-addons-for-elementor-page-builder' ) : __( 'Open menu', 'the-plus-addons-for-elementor-page-builder' ) } aria-expanded={ menuOpen } aria-controls="tpae-nav-cover" onClick={ () => setMenuOpen( ! menuOpen ) }>
							<MenuIcon />
						</button>
					</div>
				</div>

				<div id="tpae-nav-cover" className={ 'nxp-nav__cover' + ( menuOpen ? ' is-open' : '' ) }>
					<div className="nxp-nav__inner">
						{ item( { to: '/', label: __( 'Dashboard', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.home } ) }

						{ section( whiteLabel.tp_plugin_name || __( 'The Plus Addons', 'the-plus-addons-for-elementor-page-builder' ),isPro ? __( 'Pro', 'the-plus-addons-for-elementor-page-builder' ) : __( 'Free', 'the-plus-addons-for-elementor-page-builder' ) ) }
						{ item( { to: '/widgets', label: __( 'Widgets', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.widgets } ) }
						{ item( { to: '/extension', label: __( 'Extensions', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.extensions } ) }
						{ 'on' !== whiteLabel.template_tab && templatesAvailable &&
							item( { to: '/elementor_templates', label: __( 'Elementor Templates', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.templates } )
						}
						{ /* A tab here until Nexter Extension is active; then its own full-window builder. */ }
						{ 'on' !== whiteLabel.plugin_ads &&
							item( 'active' === tpae_db_object.nexter_ext_status
								? { href: baseUrl + '/admin.php?page=nxt_builder&tpae_from=dashboard', label: __( 'Theme Builder', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.themeBuilder }
								: { to: '/theme_builder', label: __( 'Theme Builder', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.themeBuilder } )
						}
						{ item( { to: '/listing', label: __( 'Listing', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.listing } ) }
						{ /* Hidden when nothing is saved and Pro does not provide the editor (6.6.6). */ }
						{ 'none' !== ( tpae_db_object?.custom_code_mode || 'none' ) &&
							item( { to: '/Custom_CSS_JS', label: __( 'Custom CSS & JS', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.code } )
						}
						{ item( { to: '/performance', label: __( 'Performance', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.performance } ) }

						{ divider }
						{ section( __( 'General', 'the-plus-addons-for-elementor-page-builder' ) ) }
						{ item( { to: '/settings', label: __( 'Settings', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.settings } ) }
						{ 'on' !== whiteLabel.rollback_tab &&
							item( { to: '/rollback_plugin', label: __( 'Roll Back Plugin', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.rollback } )
						}
						{ 'on' !== whiteLabel.tp_white_label_hidden &&
							item( { to: '/whitelabel', label: __( 'White Label', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.whitelabel } )
						}
						{ 'on' !== whiteLabel.plugin_ads &&
							item( { to: '/more_products', label: __( 'More Products', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.products } )
						}

						{ divider }
						{ ! isPro &&
							item( { to: '/upgrade_now', label: __( 'Upgrade Now', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.pro } )
						}
						{ isPro && 'on' !== whiteLabel.licence_tab &&
							/* The licence is unknown until the site's data is in: a skeleton,
							   not "Activate PRO" for a licence that may well be active. */
							item( { to: '/activate_pro', label: ! props.tpae_dashboard_data?.success
								? <><NxSkelText w="72px" /><span className="screen-reader-text">{ __( 'Licence', 'the-plus-addons-for-elementor-page-builder' ) }</span></>
								: licensed ? __( 'Activated', 'the-plus-addons-for-elementor-page-builder' ) : __( 'Activate PRO', 'the-plus-addons-for-elementor-page-builder' ), glyph: NavIcon.pro } )
						}

						<div className="tpae-nav__meta">
							{ /* With Pro active the two numbers differ, so each is named; the bare
							   "Version" showed Pro's number and read as the free plugin's. */ }
							{ tpae_db_object.tpae_pro_version
								? <span>{ __( 'Free', 'the-plus-addons-for-elementor-page-builder' ) } { tpae_db_object.tpae_free_version } · { __( 'Pro', 'the-plus-addons-for-elementor-page-builder' ) } { tpae_db_object.tpae_pro_version }</span>
								: <span>{ __( 'Version', 'the-plus-addons-for-elementor-page-builder' ) } { tpae_db_object.tpae_free_version || tpae_db_object.tpae_version }</span> }
							<span aria-hidden="true">·</span>
							<a href={ baseUrl + '/site-health.php' } target="_blank" rel="noopener noreferrer">{ __( 'System Info', 'the-plus-addons-for-elementor-page-builder' ) }</a>
						</div>
					</div>
				</div>
			</nav>
		</div>
	);
};

const get_redux = ( state ) => ( {
	tpae_white_lable_data: state.White_label.white_lable_rx,
	plugin_check: state.check_plugin.plugin_status_rx,
	tpae_license_data: state.license_data.license_rx,
	tpae_dashboard_data: state.Dashboard_data.db_rx,
} );

export default connect( get_redux )( NavBox );
