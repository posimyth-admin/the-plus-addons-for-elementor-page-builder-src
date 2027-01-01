/**
 * Home - the site at a glance.
 *
 * The Nexter dashboard's Home (Nexter Extension, dashboard_inner_main.jsx),
 * with TPAE's data in it:
 *
 *   1. The site: who is here, which site, its licence, and the two things
 *      you most often do from here (visit, Theme Builder).
 *   2. Overview: live numbers - widgets on, extensions on, listing post
 *      types on - each opening its screen.
 *   3. Your products: what is installed, with a way in, and two to try.
 *   Right rail: help and resources, the newsletter, and a compact "Get set
 *   up" - the steps still unfinished on this site, worked out from its
 *   settings. Dismissible, and gone once everything is done.
 *   Footer: the rating ask, then the version and social links on one line.
 *
 * Every white-label switch the old screen honoured is honoured here.
 */
import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { connect } from 'react-redux';
import { __, sprintf, _n } from '@wordpress/i18n';
import widget_json from '../widgets/widget_list';
import extension_json from '../extension/extension.list.jsx';
import NxPage from '../../components/nx-page';
import { NxIcon } from '../../components/nx-ui-icons';
import { NxSkelText } from '../../components/nx-feedback';
import './dashboard_home.scss';

const db = tpae_db_object;
const pluginUrl = db.tpae_url;
const isPro = '1' == db.tpae_pro;
const adminUrl = ( db.ajax_url || '' ).replace( /admin-ajax\.php.*$/, '' );
const UTM = '?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings';

/* By the viewer's own clock. Late at night a plain "Hello" fits any hour
   better than "Good morning" at 1 AM. */
const greeting = () => {
	const h = new Date().getHours();
	if ( h >= 5 && h < 12 ) return __( 'Good morning', 'the-plus-addons-for-elementor-page-builder' );
	if ( h >= 12 && h < 17 ) return __( 'Good afternoon', 'the-plus-addons-for-elementor-page-builder' );
	if ( h >= 17 && h < 22 ) return __( 'Good evening', 'the-plus-addons-for-elementor-page-builder' );
	return __( 'Hello', 'the-plus-addons-for-elementor-page-builder' );
};

/* The front of the site, as WordPress's own admin bar links to it - the
   admin can sit on another path or host than the site it manages. */
const siteUrl = () => {
	const link = typeof document !== 'undefined' && document.querySelector( '#wp-admin-bar-site-name > a' );
	return link ? link.href : ( typeof window !== 'undefined' ? window.location.origin + '/' : '' );
};

/* The address as people type it: host plus any subfolder, without the scheme
   or the closing slash, so two sites in folders of one host still differ. */
const siteAddress = ( url ) => {
	try {
		const u = new URL( url );
		return ( u.host + u.pathname ).replace( /\/+$/, '' );
	} catch ( e ) {
		return url || '';
	}
};

/* The Site Title, as the admin bar shows it (WordPress shortens it there past
   40 characters). Empty when the site has no title. */
const siteTitle = () => {
	const link = typeof document !== 'undefined' && document.querySelector( '#wp-admin-bar-site-name > a' );
	return link ? link.textContent.trim() : '';
};

/* ---- Site --------------------------------------------------------------- */

/* Only a lifetime key gets more than "active": Pro stores a yearly key's date
   once, at activation, and never re-checks it, so after a renewal that date
   would be wrong. */
const SiteCard = ( { user, licensed, lifetime, hideAds } ) => {
	const url = siteUrl();
	/* The Site Title names the site; its address is what Visit site opens, so
	   it shows only when the site has no title. */
	const name = siteTitle() || siteAddress( url );
	const avatar = user?.user_image || pluginUrl + 'assets/images/tp-placeholder.jpg';
	/* Until the site's data is in the whole card is skeleton, not just the
	   parts that depend on it (the user, the licence), so it reads as one
	   loading card rather than half text, half bars. */
	const loaded = !! user?.success;

	return (
		<section className="nx-card nxt_home_site" aria-busy={ ! loaded || undefined }>
			<div className="nxt_home_site__who">
				{ loaded
					? <img className="nxt_home_site__avatar" src={ avatar } alt="" draggable={ false } />
					: <span className="nx-skeleton nx-skeleton--circle nxt_home_site__avatar" aria-hidden="true" /> }
				<div className="nxt_home_site__text">
					{ loaded
						? <p className="nxt_home_site__hello">{ sprintf( /* translators: 1: greeting, 2: user name */ __( '%1$s, %2$s', 'the-plus-addons-for-elementor-page-builder' ), greeting(), user?.user_name || __( 'there', 'the-plus-addons-for-elementor-page-builder' ) ) }</p>
						: <p className="nxt_home_site__hello"><NxSkelText w="150px" /></p> }
					<h2 className="nxt_home_site__name">{ loaded ? name : <NxSkelText w="120px" /> }</h2>
				</div>
			</div>
			<div className="nxt_home_site__actions">
				{ loaded
					? <>
						{ /* Theme Builder, as the sidebar opens it: the dashboard tab until
						     Nexter Extension is active, then its builder. Hidden with the
						     sidebar item when White Label turns product ads off. */ }
						{ ! hideAds && <a className="nx-btn nx-btn--secondary nx-btn--sm" href={ 'active' === tpae_db_object.nexter_ext_status ? adminUrl + 'admin.php?page=nxt_builder&tpae_from=dashboard' : '#/theme_builder' }>{ __( 'Theme Builder', 'the-plus-addons-for-elementor-page-builder' ) }</a> }
						<a className="nx-btn nx-btn--primary nx-btn--sm" href={ url } target="_blank" rel="noopener noreferrer">
							{ __( 'Visit site', 'the-plus-addons-for-elementor-page-builder' ) }<NxIcon.external size={ 16 } />
						</a>
					</>
					: <>
						<span className="nx-skeleton nxt_home_skel_action" style={ { width: '84px' } } aria-hidden="true" />
						<span className="nx-skeleton nxt_home_skel_action" style={ { width: '87px' } } aria-hidden="true" />
					</> }
			</div>
			{ /* Either state of the licence is one badge that opens the licence
			     tab: green when it is active, amber when it still needs a key. */ }
			{ isPro && <div className="nxt_home_site__meta">
				{ ! loaded
					? <span className="nx-skeleton nxt_home_skel_badge" aria-hidden="true" />
					: licensed
						? <a className="nx-badge nx-badge--success nxt_home_licence" href="#/activate_pro" title={ __( 'Manage licence', 'the-plus-addons-for-elementor-page-builder' ) }>
							<span className="nxt_home_licence__dot" aria-hidden="true" />
							{ lifetime ? __( 'Pro licence active · Never expires', 'the-plus-addons-for-elementor-page-builder' ) : __( 'Pro licence active', 'the-plus-addons-for-elementor-page-builder' ) }
						</a>
						: <a className="nx-badge nx-badge--warning" href="#/activate_pro" title={ __( 'Manage licence', 'the-plus-addons-for-elementor-page-builder' ) }>{ __( 'Pro licence not activated', 'the-plus-addons-for-elementor-page-builder' ) }</a> }
			</div> }
		</section>
	);
};

/* ---- Get set up --------------------------------------------------------- */

const SETUP_KEY = 'tpae_home_setup_hidden';

const setupSteps = ( { licensed, widgets, extensions } ) => {
	const steps = [];

	if ( isPro ) {
		steps.push( {
			key: 'licence',
			title: __( 'Activate your Pro licence', 'the-plus-addons-for-elementor-page-builder' ),
			done: licensed,
			href: '#/activate_pro',
			cta: __( 'Activate', 'the-plus-addons-for-elementor-page-builder' ),
		} );
	}
	steps.push( {
		key: 'extensions',
		title: __( 'Turn on the extensions you need', 'the-plus-addons-for-elementor-page-builder' ),
		done: extensions.on > 0,
		href: '#/extension',
		cta: __( 'Browse', 'the-plus-addons-for-elementor-page-builder' ),
	} );
	/* Every widget switched on loads more than a site needs; turning some
	   off is the step that pays for itself. */
	steps.push( {
		key: 'widgets',
		title: __( 'Turn off widgets you do not use', 'the-plus-addons-for-elementor-page-builder' ),
		done: widgets.total > 0 && widgets.on < widgets.total,
		href: '#/widgets',
		cta: __( 'Review', 'the-plus-addons-for-elementor-page-builder' ),
	} );

	return steps;
};

/* Compact, for the rail: the steps still to do as rows with a small action,
   and the finished ones folded into a single count. */
const SetupCard = ( { steps } ) => {
	const [ hidden, setHidden ] = useState( () => {
		try {
			return window.localStorage.getItem( SETUP_KEY ) === '1';
		} catch ( e ) {
			return false;
		}
	} );
	const done = steps.filter( ( s ) => s.done ).length;
	if ( hidden || ! steps.length || done === steps.length ) return null;
	const todo = steps.filter( ( s ) => ! s.done );

	const hide = () => {
		setHidden( true );
		try {
			window.localStorage.setItem( SETUP_KEY, '1' );
		} catch ( e ) {}
	};

	return (
		<section className="nx-card nxt_home_rail_card nxt_home_setup" aria-labelledby="tpae-home-setup-title">
			<header className="nxt_home_card__head">
				<h3 id="tpae-home-setup-title" className="nxt_home_card__title">{ __( 'Get set up', 'the-plus-addons-for-elementor-page-builder' ) }</h3>
				<span className="nxt_home_setup__count">{ sprintf( /* translators: 1: steps done, 2: total steps */ __( '%1$d of %2$d', 'the-plus-addons-for-elementor-page-builder' ), done, steps.length ) }</span>
				<button type="button" className="nx-iconbtn nx-iconbtn--sm" onClick={ hide } aria-label={ __( 'Hide setup steps', 'the-plus-addons-for-elementor-page-builder' ) } title={ __( 'Hide', 'the-plus-addons-for-elementor-page-builder' ) }>
					<NxIcon.x size={ 14 } />
				</button>
			</header>
			<div className="nx-progress nxt_home_setup__progress" role="progressbar" aria-valuemin={ 0 } aria-valuemax={ steps.length } aria-valuenow={ done } aria-label={ __( 'Setup progress', 'the-plus-addons-for-elementor-page-builder' ) }>
				<div className="nx-progress__bar" style={ { width: `${ ( done / steps.length ) * 100 }%` } } />
			</div>
			<ul className="nxt_home_steps">
				{ todo.map( ( s ) => (
					<li key={ s.key } className="nxt_home_step">
						<span className="nxt_home_step__mark" aria-hidden="true" />
						<span className="nxt_home_step__title">{ s.title }</span>
						<a className="nx-link nxt_home_step__cta" href={ s.href }>{ s.cta }</a>
					</li>
				) ) }
				{ done > 0 &&
					<li className="nxt_home_step is-done">
						<span className="nxt_home_step__mark" aria-hidden="true"><NxIcon.check size={ 10 } /></span>
						<span className="nxt_home_step__title">{ sprintf( /* translators: %d: steps done */ _n( '%d step done', '%d steps done', done, 'the-plus-addons-for-elementor-page-builder' ), done ) }</span>
					</li> }
			</ul>
		</section>
	);
};

/* ---- Overview ----------------------------------------------------------- */

/* While the site's data loads every line is skeleton - the label and the
   "of N available" line too - so a tile reads as one loading card. */
const Tile = ( { href, label, children, foot, loaded = true } ) => (
	<a className="nx-card nxt_home_tile" href={ href } aria-busy={ ! loaded || undefined }>
		<span className="nxt_home_tile__label">{ loaded ? <>{ label }<NxIcon.chevRight size={ 14 } /></> : <NxSkelText w="70px" /> }</span>
		<span className="nxt_home_tile__body">{ children }</span>
		{ foot && <span className="nxt_home_tile__foot">{ loaded ? foot : <NxSkelText w="90px" /> }</span> }
	</a>
);

/* A skeleton, not 0, until the site's data is in: 0 would read as nothing on. */
const Count = ( { on, loaded } ) => (
	loaded
		? <span className="nxt_home_tile__count">
			<span className="nxt_home_tile__value">{ on }</span>
			<span className="nxt_home_tile__unit">{ __( 'Active', 'the-plus-addons-for-elementor-page-builder' ) }</span>
		</span>
		: <span className="nxt_home_tile__count" aria-busy="true">
			<span className="nxt_home_tile__value"><NxSkelText w="1.6em" /></span>
			<span className="nxt_home_tile__unit"><NxSkelText w="35px" /></span>
		</span>
);

const ofAvailable = ( total ) => sprintf( /* translators: %d: total available */ __( 'of %d available', 'the-plus-addons-for-elementor-page-builder' ), total );

const Overview = ( { widgets, extensions, postTypes, loaded } ) => (
	<section aria-labelledby="tpae-home-overview" className="nxt_home_section">
		<h3 id="tpae-home-overview" className="nxt_home_section__title">{ __( 'Overview', 'the-plus-addons-for-elementor-page-builder' ) }</h3>
		<div className="nxt_home_tiles">
			<Tile href="#/widgets" label={ __( 'Widgets', 'the-plus-addons-for-elementor-page-builder' ) } foot={ ofAvailable( widgets.total ) } loaded={ loaded }><Count on={ widgets.on } loaded={ loaded } /></Tile>
			<Tile href="#/extension" label={ __( 'Extensions', 'the-plus-addons-for-elementor-page-builder' ) } foot={ ofAvailable( extensions.total ) } loaded={ loaded }><Count on={ extensions.on } loaded={ loaded } /></Tile>
			<Tile href="#/listing" label={ __( 'Post types', 'the-plus-addons-for-elementor-page-builder' ) } foot={ ofAvailable( postTypes.total ) } loaded={ loaded }><Count on={ postTypes.on } loaded={ loaded } /></Tile>
		</div>
	</section>
);

/* ---- Products ----------------------------------------------------------- */

/* The rest of the family. This is The Plus Addons' own dashboard, so the plugin
   itself is not listed as one of "your products".
   Install state comes from the dashboard's plugin check, the same data More
   Products reads. The Nexter theme is left out: the plugin check does not
   report themes, so its state could not be shown truthfully.
   Same order as More Products: Home recommends the first ones not installed. */
const PRODUCTS = [
	{ key: 'uichemy', name: __( 'UiChemy', 'the-plus-addons-for-elementor-page-builder' ), desc: __( 'Convert Figma, prompts and AI builds to Elementor, Gutenberg and Bricks.', 'the-plus-addons-for-elementor-page-builder' ), img: 'assets/images/products/uichemy_logo.png', asIs: true, open: adminUrl + 'admin.php?page=uichemy' },
	{ key: 'wdesignkit', name: __( 'WDesignKit', 'the-plus-addons-for-elementor-page-builder' ), desc: __( 'Templates, widgets and cloud storage for designs.', 'the-plus-addons-for-elementor-page-builder' ), img: 'assets/images/products/wdesignkit-square.svg', open: adminUrl + 'admin.php?page=wdesign-kit' },
	{ key: 'nexter-extension', name: __( 'Nexter Extension', 'the-plus-addons-for-elementor-page-builder' ), desc: __( 'Performance, security, SEO and site tools.', 'the-plus-addons-for-elementor-page-builder' ), img: 'assets/images/products/nexter-extension-square.svg', open: adminUrl + 'admin.php?page=nexter_welcome' },
	{ key: 'the-plus-addons-for-block-editor', name: __( 'Nexter Blocks', 'the-plus-addons-for-elementor-page-builder' ), desc: __( 'Gutenberg blocks and ready-made templates.', 'the-plus-addons-for-elementor-page-builder' ), img: 'assets/images/products/nexter-blocks-square.svg', open: adminUrl + 'admin.php?page=nexter_welcome#/blocks' },
	{ key: 'sticky-header-effects-for-elementor', name: __( 'Sticky Header Effects for Elementor', 'the-plus-addons-for-elementor-page-builder' ), desc: __( 'Sticky and transparent headers with blur, shrink and hide-on-scroll effects.', 'the-plus-addons-for-elementor-page-builder' ), img: 'assets/images/products/sticky-header-effects-square.svg', open: adminUrl + 'admin.php?page=she-header' },
];

/* Three product-shaped rows while the plugin check loads. Without it every
   product reads as not installed, so the section would show "Recommended"
   first and then jump to "Your products". */
const ProductsSkeleton = () => (
	<section className="nxt_home_section" aria-busy="true" aria-label={ __( 'Loading', 'the-plus-addons-for-elementor-page-builder' ) }>
		<div className="nxt_home_section__head">
			<h3 className="nxt_home_section__title"><NxSkelText w="160px" /></h3>
		</div>
		<ul className="nxt_card nxt_list" aria-hidden="true">
			{ [ 0, 1, 2 ].map( ( i ) => (
				<li className="nxt_list__row nxt_product" key={ i }>
					<span className="nx-skeleton nxt_product__logo nxt_product__logo--square" />
					<div className="nxt_product__text">
						<h4 className="nxt_product__name"><NxSkelText w="30%" /></h4>
						<p className="nxt_product__desc"><NxSkelText w="60%" /></p>
					</div>
					<span className="nx-skeleton nxt_home_skel_btn" />
				</li>
			) ) }
		</ul>
	</section>
);

const Products = ( { pluginCheck, hideAds, loaded } ) => {
	/* Statuses that changed here (an install from this screen) win over the
	   ones the page loaded with. */
	const [ local, setLocal ] = useState( {} );
	const [ busy, setBusy ] = useState( null );

	/* White label with ads off: no other POSIMYTH product is named here. */
	if ( hideAds ) return null;
	if ( ! loaded ) return <ProductsSkeleton />;

	const entry = ( key ) => ( pluginCheck || [] ).find( ( p ) => p.name === key );
	const status = ( p ) => ( local[ p.key ] || entry( p.key )?.status || 'unavailable' );

	const installed = PRODUCTS.filter( ( p ) => 'active' === status( p ) );
	const others = hideAds ? [] : PRODUCTS.filter( ( p ) => 'active' !== status( p ) );
	if ( ! installed.length && ! others.length ) return null;
	/* Three to try when nothing is installed yet; two under "Your products",
	   which already fills part of the column. */
	const recommend = installed.length ? 2 : 3;

	const install = async ( p ) => {
		const plugin = entry( p.key );
		if ( ! plugin?.plugin_slug ) return;
		setBusy( p.key );
		const form = new FormData();
		form.append( 'action', 'tpae_dashboard_ajax_call' );
		form.append( 'nonce', db.nonce );
		form.append( 'type', 'tpae_plugin_install' );
		form.append( 'slug', plugin.plugin_slug );
		form.append( 'name', p.key );
		try {
			const res = await axios.post( db.ajax_url, form );
			if ( res?.data?.success ) setLocal( ( s ) => ( { ...s, [ p.key ]: 'active' } ) );
		} catch ( e ) {}
		setBusy( null );
	};

	const row = ( p, on ) => (
		<li className="nxt_list__row nxt_product" key={ p.key }>
			<img src={ pluginUrl + p.img } className={ 'nxt_product__logo nxt_product__logo--square' + ( p.asIs ? ' nxt_product__logo--as-is' : '' ) } alt="" draggable={ false } />
			<div className="nxt_product__text">
				<h4 className="nxt_product__name">{ p.name }</h4>
				<p className="nxt_product__desc">{ p.desc }</p>
			</div>
			<div className="nxt_product__actions">
				{ on
					? <a className="nx-btn nx-btn--secondary nx-btn--sm" href={ p.open }>{ __( 'Open', 'the-plus-addons-for-elementor-page-builder' ) }</a>
					: <button type="button" className={ 'nx-btn nx-btn--secondary nx-btn--sm' + ( busy === p.key ? ' nx-btn--loading' : '' ) } disabled={ !! busy } onClick={ () => install( p ) }>
						{ 'inactive' === status( p ) ? __( 'Activate', 'the-plus-addons-for-elementor-page-builder' ) : __( 'Install & Activate', 'the-plus-addons-for-elementor-page-builder' ) }
					</button> }
			</div>
		</li>
	);

	return (
		<section aria-labelledby="tpae-home-products" className="nxt_home_section">
			<div className="nxt_home_section__head">
				<h3 id="tpae-home-products" className="nxt_home_section__title">{ installed.length ? __( 'Your products', 'the-plus-addons-for-elementor-page-builder' ) : __( 'Recommended for you', 'the-plus-addons-for-elementor-page-builder' ) }</h3>
				{ ! hideAds && <a className="nx-link nxt_home_section__more" href="#/more_products">{ __( 'See all products', 'the-plus-addons-for-elementor-page-builder' ) }</a> }
			</div>
			{ installed.length > 0 && <ul className="nxt_card nxt_list">{ installed.map( ( p ) => row( p, true ) ) }</ul> }
			{ others.length > 0 &&
				<>
					{ installed.length > 0 && <p className="nxt_home_section__sub">{ __( 'Recommended for you', 'the-plus-addons-for-elementor-page-builder' ) }</p> }
					<ul className="nxt_card nxt_list">{ others.slice( 0, recommend ).map( ( p ) => row( p, false ) ) }</ul>
				</> }
		</section>
	);
};

/* ---- Right rail --------------------------------------------------------- */

const HELP = [
	{ icon: 'file', label: __( 'Documentation', 'the-plus-addons-for-elementor-page-builder' ), desc: __( 'Guides for every widget', 'the-plus-addons-for-elementor-page-builder' ), href: 'https://theplusaddons.com/docs' + UTM },
	{ icon: 'play', label: __( 'Video tutorials', 'the-plus-addons-for-elementor-page-builder' ), desc: __( 'Watch how it is done', 'the-plus-addons-for-elementor-page-builder' ), href: 'https://www.youtube.com/@posimyth' },
	{ icon: 'edit', label: __( 'Blog', 'the-plus-addons-for-elementor-page-builder' ), desc: __( 'Tips, tutorials and news', 'the-plus-addons-for-elementor-page-builder' ), href: 'https://theplusaddons.com/blog/' + UTM },
	{ icon: 'info', label: __( 'Get support', 'the-plus-addons-for-elementor-page-builder' ), desc: __( 'Ask the team a question', 'the-plus-addons-for-elementor-page-builder' ), href: isPro ? 'https://store.posimyth.com/helpdesk/' + UTM : 'https://wordpress.org/support/plugin/the-plus-addons-for-elementor-page-builder/#new-topic-0' },
	{ icon: 'sparkle', label: __( 'Request a feature', 'the-plus-addons-for-elementor-page-builder' ), desc: __( 'Vote on the roadmap', 'the-plus-addons-for-elementor-page-builder' ), href: 'https://roadmap.theplusaddons.com/' },
	{ icon: 'globe', label: __( 'Join the community', 'the-plus-addons-for-elementor-page-builder' ), desc: __( 'Facebook group', 'the-plus-addons-for-elementor-page-builder' ), href: 'https://www.facebook.com/groups/theplus4elementor' },
];

const HelpCard = () => (
	<section className="nx-card nxt_home_rail_card" aria-labelledby="tpae-home-help">
		<h3 id="tpae-home-help" className="nxt_home_card__title">{ __( 'Help & resources', 'the-plus-addons-for-elementor-page-builder' ) }</h3>
		<ul className="nxt_home_links">
			{ HELP.map( ( l ) => {
				const Icon = NxIcon[ l.icon ];
				return (
					<li key={ l.label }>
						<a className="nxt_home_link" href={ l.href } target="_blank" rel="noopener noreferrer">
							<span className="nxt_home_link__icon" aria-hidden="true"><Icon size={ 16 } /></span>
							<span className="nxt_home_link__text">
								<span className="nxt_home_link__label">{ l.label }</span>
								<span className="nxt_home_link__desc">{ l.desc }</span>
							</span>
							<NxIcon.external size={ 14 } />
						</a>
					</li>
				);
			} ) }
		</ul>
	</section>
);

const NewsletterCard = ( { brand, user } ) => {
	const [ name, setName ] = useState( user?.user_name || '' );
	const [ email, setEmail ] = useState( user?.user_email || '' );
	const [ msg, setMsg ] = useState( null );
	const [ busy, setBusy ] = useState( false );

	/* The dashboard data arrives after the first paint; fill the fields with
	   the signed-in admin once it does, without overwriting anything typed. */
	useEffect( () => {
		setName( ( v ) => v || user?.user_name || '' );
		setEmail( ( v ) => v || user?.user_email || '' );
	}, [ user?.user_name, user?.user_email ] );

	const subscribe = async ( e ) => {
		e.preventDefault();
		if ( ! name.trim() || ! email.trim() ) {
			setMsg( { tone: 'danger', text: __( 'Please provide your email & name.', 'the-plus-addons-for-elementor-page-builder' ) } );
			return;
		}
		if ( ! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test( email ) ) {
			setMsg( { tone: 'danger', text: __( 'Please enter a valid email.', 'the-plus-addons-for-elementor-page-builder' ) } );
			return;
		}
		setBusy( true );
		setMsg( null );
		/* Name and email in the body, never the URL: a query string lands in
		   access logs. Form-encoded because this is a cross-origin no-cors
		   request. */
		try {
			await fetch( 'https://store.posimyth.com/?fluentcrm=1&route=contact&hash=30275c78-0cf5-42f1-adb0-32901bb25b90', {
				method: 'POST',
				body: new URLSearchParams( { full_name: name, email } ),
				mode: 'no-cors',
			} );
			setMsg( { tone: 'success', text: __( 'Success! You’ve been added to our email list.', 'the-plus-addons-for-elementor-page-builder' ) } );
			setName( '' );
			setEmail( '' );
		} catch ( err ) {
			setMsg( { tone: 'danger', text: __( 'Subscription failed. Please try again later.', 'the-plus-addons-for-elementor-page-builder' ) } );
		} finally {
			setBusy( false );
		}
	};

	return (
		<section className="nx-card nxt_home_rail_card nxt_home_news_card" aria-labelledby="tpae-home-news">
			<span className="nxt_home_news_card__icon" aria-hidden="true"><NxIcon.sparkle size={ 16 } /></span>
			<h3 id="tpae-home-news" className="nxt_home_card__title">{ __( 'Stay in the loop', 'the-plus-addons-for-elementor-page-builder' ) }</h3>
			<p className="nxt_home_card__desc">{ sprintf( /* translators: %s: brand name */ __( 'New features and Elementor news from %s, about once a month.', 'the-plus-addons-for-elementor-page-builder' ), brand ) }</p>
			<form className="nxt_home_news" onSubmit={ subscribe } noValidate>
				<input className="nx-input" type="text" autoComplete="name" aria-label={ __( 'Your name', 'the-plus-addons-for-elementor-page-builder' ) } placeholder={ __( 'Your name', 'the-plus-addons-for-elementor-page-builder' ) } value={ name } onChange={ ( e ) => setName( e.target.value ) } />
				<input className="nx-input" type="email" autoComplete="email" aria-label={ __( 'Your email', 'the-plus-addons-for-elementor-page-builder' ) } placeholder={ __( 'you@example.com', 'the-plus-addons-for-elementor-page-builder' ) } value={ email } onChange={ ( e ) => setEmail( e.target.value ) } />
				<button type="submit" className={ 'nx-btn nx-btn--primary nx-btn--sm' + ( busy ? ' nx-btn--loading' : '' ) } disabled={ busy }>{ __( 'Subscribe', 'the-plus-addons-for-elementor-page-builder' ) }</button>
				{ msg && <p className={ `nxt_home_news__msg is-${ msg.tone }` } role="status">{ msg.text }</p> }
			</form>
		</section>
	);
};

const CHANGELOG = 'https://roadmap.theplusaddons.com/en/changelogs';

/* ---- Footer ------------------------------------------------------------- */

/* Monochrome marks, drawn in currentColor so they sit quietly in the footer
   and take the text colour on hover. */
const Mark = ( { children } ) => <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{ children }</svg>;
const SOCIAL = [
	{ name: 'Facebook', link: 'https://www.facebook.com/tpaelementor', icon: <Mark><path d="M13.5 21v-7.5h2.5l.4-3H13.5V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" /></Mark> },
	{ name: 'X', link: 'https://x.com/intent/user?screen_name=tpaelementor', icon: <Mark><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" /></Mark> },
	{ name: 'Instagram', link: 'https://instagram.com/theplus_elementor', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></svg> },
	{ name: 'Telegram', link: 'https://t.me/posimyth', icon: <Mark><path d="M21.4 4.3 2.9 11.4c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.1.9.8.9.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.5-1.4ZM8.9 14.1l9.6-6.1c.5-.3.9-.1.5.2l-8.2 7.4-.3 3.4-1.6-4.9Z" /></Mark> },
	{ name: 'LinkedIn', link: 'https://www.linkedin.com/company/posimyth', icon: <Mark><path d="M6.9 21H3.2V9h3.7v12ZM5 7.4A2.1 2.1 0 1 1 5 3.1a2.1 2.1 0 0 1 0 4.3ZM21 21h-3.7v-5.8c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1V21H9.4V9h3.5v1.6c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.5 4.4 5.6V21Z" /></Mark> },
];

/* Five stars go to WordPress.org; fewer go to the feedback form first, as
   the old screen did. */
const RATE_WPORG = 'https://wordpress.org/support/plugin/the-plus-addons-for-elementor-page-builder/reviews/#new-post';
const RATE_FEEDBACK = 'https://go.posimyth.com/review-tpae';

/* The rating ask as a soft panel closing the main column under the
   products; stars fill to the one under the pointer. */
const RatePanel = ( { brand } ) => {
	const [ hover, setHover ] = useState( 4 );
	return (
		<section className="nxt_home_rate" aria-label={ __( 'Rate this plugin', 'the-plus-addons-for-elementor-page-builder' ) }>
			<div className="nxt_home_rate__text">
				<p className="nxt_home_rate__title">{ sprintf( /* translators: %s: brand name */ __( 'Enjoying %s?', 'the-plus-addons-for-elementor-page-builder' ), brand ) }</p>
				<p className="nxt_home_rate__desc">{ __( 'A quick rating helps other WordPress users find it, and keeps it free.', 'the-plus-addons-for-elementor-page-builder' ) }</p>
			</div>
			<div className="nxt_home_rate__stars" onMouseLeave={ () => setHover( 4 ) } role="group" aria-label={ __( 'Rate on WordPress.org', 'the-plus-addons-for-elementor-page-builder' ) }>
				{ [ 0, 1, 2, 3, 4 ].map( ( i ) => (
					<a
						key={ i }
						className={ 'nxt_home_star' + ( i <= hover ? ' is-on' : '' ) }
						href={ 4 === i ? RATE_WPORG : RATE_FEEDBACK }
						target="_blank"
						rel="noopener noreferrer"
						onMouseEnter={ () => setHover( i ) }
						onFocus={ () => setHover( i ) }
						aria-label={ sprintf( /* translators: %d: number of stars */ _n( '%d star', '%d stars', i + 1, 'the-plus-addons-for-elementor-page-builder' ), i + 1 ) }
					>
						<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9L12 2.8Z" /></svg>
					</a>
				) ) }
				<a className="nx-btn nx-btn--secondary nx-btn--sm nxt_home_rate__cta" href={ RATE_WPORG } target="_blank" rel="noopener noreferrer">
					{ __( 'Leave a review', 'the-plus-addons-for-elementor-page-builder' ) }
				</a>
			</div>
		</section>
	);
};

/* "by POSIMYTH Innovations" after the version. The company name stays a link,
   so the sentence is split on its placeholder rather than built from pieces. */
const Credit = () => {
	/* translators: %s: company name, POSIMYTH Innovations */
	const [ before, after = '' ] = __( 'by %s', 'the-plus-addons-for-elementor-page-builder' ).split( '%s' );
	return (
		<>
			{ ' ' }{ before }
			<a className="nxt_home_footer__credit" href="https://posimyth.com/" target="_blank" rel="noopener noreferrer">POSIMYTH Innovations</a>
			{ after }
		</>
	);
};

/* One quiet line under everything: the version on the left, social links on
   the right. A rebranded site (White Label) never names POSIMYTH. */
const HomeFooter = ( { product, hideHelp, credit } ) => (
	<div className="nxt_home_footer">
		<span className="nxt_home_footer__ver">
			{ sprintf( /* translators: 1: product, 2: version */ __( '%1$s %2$s', 'the-plus-addons-for-elementor-page-builder' ), product, db.tpae_version || '' ) }
			{ credit && <Credit /> }
			{ db.tpae_wp_version && <span className="nxt_home_footer__sep">·</span> }
			{ db.tpae_wp_version && sprintf( /* translators: %s: WordPress version */ __( 'WordPress %s', 'the-plus-addons-for-elementor-page-builder' ), db.tpae_wp_version ) }
		</span>
		{ ! hideHelp &&
			<span className="nxt_home_footer__social">
				<span className="nxt_home_footer__follow">{ __( 'Follow us', 'the-plus-addons-for-elementor-page-builder' ) }</span>
				{ SOCIAL.map( ( s ) => (
					<a key={ s.name } className="nx-iconbtn nx-iconbtn--sm" href={ s.link } target="_blank" rel="nofollow noopener noreferrer" aria-label={ s.name } title={ s.name }>
						{ s.icon }
					</a>
				) ) }
			</span> }
	</div>
);

/* ---- Screen ------------------------------------------------------------- */

/* Widgets on, out of every widget this plan can use - the same count the
   Widgets screen shows. Extensions are counted by their own tile, so only the
   widget list and `check_elements` are read here (#677). */
const countWidgets = ( list ) => {
	const enabled = list?.check_elements || [];
	let total = 0;
	let on = 0;
	( widget_json.widgetList || [] ).forEach( ( cat ) => ( cat?.widgets || [] ).forEach( ( w ) => {
		total++;
		if ( enabled.includes( w.name ) && ( w.tag != 'pro' || isPro ) ) on++;
	} ) );
	return { on, total };
};

const EXTENSION_NAMES = extension_json.widgetListExtra.reduce( ( all, cat ) => all.concat( cat.widgets.map( ( w ) => w.name ) ), [] );
const POST_TYPES = [ 'client', 'testimonial', 'team_member' ];

const DashboardInnerMain = ( props ) => {
	const wl = props.tpae_white_lable_data || {};
	const HIDE_NEWS = 'on' === wl.plugin_news;
	const HIDE_ADS = 'on' === wl.plugin_ads;
	const HIDE_HELP = 'on' === wl.help_link;
	const brand = wl.tp_plugin_name || __( 'The Plus Addons', 'the-plus-addons-for-elementor-page-builder' );
	const product = wl.tp_plugin_name || ( isPro ? __( 'The Plus Addons for Elementor Pro', 'the-plus-addons-for-elementor-page-builder' ) : __( 'The Plus Addons for Elementor', 'the-plus-addons-for-elementor-page-builder' ) );

	const licensed = 'valid' === props.tpae_license_data?.license;
	const widgets = useMemo( () => countWidgets( props.tpae_widgets_list ), [ props.tpae_widgets_list ] );
	const extensions = useMemo( () => ( {
		on: ( props.tpae_widgets_list?.extras_elements || [] ).filter( ( n ) => EXTENSION_NAMES.includes( n ) ).length,
		total: EXTENSION_NAMES.length,
	} ), [ props.tpae_widgets_list ] );
	const postTypes = {
		on: POST_TYPES.filter( ( t ) => { const v = props.tpae_listing_data?.[ t + '_post_type' ]; return v && 'disable' !== v; } ).length,
		total: POST_TYPES.length,
	};
	const steps = setupSteps( { licensed, widgets, extensions } );

	/* What's new: a plain link to the public changelog. Opening it also clears the dot on the menu. */
	const seenNews = () => {
		document.querySelector( '#toplevel_page_theplus_welcome_page' )?.classList.remove( 'tpae-admin-notice-active' );
		const form = new FormData();
		form.append( 'action', 'tpae_dashboard_ajax_call' );
		form.append( 'nonce', db.nonce );
		form.append( 'type', 'tpae_whats_new_close' );
		axios.post( db.ajax_url, form ).catch( () => {} );
	};

	const actions = ! HIDE_NEWS && (
		<a className="nx-btn nx-btn--secondary nx-btn--sm" href={ CHANGELOG } target="_blank" rel="noopener noreferrer" onClick={ seenNews }>
			<NxIcon.sparkle size={ 16 } />{ __( "What's New?", 'the-plus-addons-for-elementor-page-builder' ) }
		</a>
	);

	return (
		<NxPage title={ __( 'Dashboard', 'the-plus-addons-for-elementor-page-builder' ) } actions={ actions }>
			<div className="nxt_home">
				<div className="nxt_home__main">
					<SiteCard user={ props.tpae_dashboard_data } licensed={ licensed } lifetime={ 'lifetime' === props.tpae_license_data?.expires } hideAds={ HIDE_ADS } />
					<Overview widgets={ widgets } extensions={ extensions } postTypes={ postTypes } loaded={ !! props.tpae_dashboard_data?.success } />
					<Products pluginCheck={ props.plugin_check } hideAds={ HIDE_ADS } loaded={ !! props.tpae_dashboard_data?.success } />
					{ ! HIDE_HELP && <RatePanel brand={ brand } /> }
				</div>
				<aside className="nxt_home__rail">
					{ ! HIDE_HELP && <HelpCard /> }
					{ ! HIDE_NEWS && <NewsletterCard brand={ brand } user={ props.tpae_dashboard_data } /> }
					{ /* Only once the site's data is in: before that every step reads
					   as not done and the card would flash up, then vanish. */ }
					{ props.tpae_dashboard_data?.success && <SetupCard steps={ steps } /> }
				</aside>
			</div>
			<HomeFooter product={ product } hideHelp={ HIDE_HELP } credit={ ! HIDE_HELP && ! wl.tp_plugin_name } />
		</NxPage>
	);
};

const get_redux = ( state ) => ( {
	tpae_dashboard_data: state.Dashboard_data.db_rx,
	tpae_widgets_list: state.widgets_data.widgets_rx,
	plugin_check: state.check_plugin.plugin_status_rx,
	tpae_white_lable_data: state.White_label.white_lable_rx,
	tpae_license_data: state.license_data.license_rx,
	tpae_listing_data: state.Listing_data.lising_data_rx,
} );

export default connect( get_redux )( DashboardInnerMain );
