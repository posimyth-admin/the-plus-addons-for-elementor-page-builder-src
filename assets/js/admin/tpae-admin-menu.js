/**
 * The Plus Addons entry in the WordPress admin menu: marks the open dashboard tab,
 * opens the pricing link in a new tab and shows the notification badge.
 *
 * @since 6.6.9
 */
( function () {
	'use strict';

	var DASHBOARD = 'admin.php?page=theplus_welcome_page';
	var settings  = window.tpaeAdminMenu || {};

	function markCurrentTab( menu ) {
		var hash = window.location.hash.split( '?' )[0];

		menu.querySelectorAll( '.wp-submenu a' ).forEach( function ( link ) {
			var href = link.getAttribute( 'href' ) || '';
			var current;

			if ( ! hash || '#/' === hash ) {
				current = DASHBOARD === href || DASHBOARD + '#/' === href;
			} else if ( '#/upgrade_now' === hash ) {
				current = 0 === href.indexOf( 'https://theplusaddons.com/pricing' );
			} else {
				current = -1 !== href.indexOf( hash );
			}

			link.parentElement.classList.toggle( 'current', current );
		} );
	}

	document.addEventListener( 'DOMContentLoaded', function () {
		var menu = document.getElementById( 'toplevel_page_theplus_welcome_page' );
		var upgrade;

		if ( ! menu ) {
			return;
		}

		upgrade = menu.querySelector( 'a[href*="https://theplusaddons.com/pricing"]' );

		if ( upgrade ) {
			upgrade.setAttribute( 'target', '_blank' );
			upgrade.setAttribute( 'rel', 'noopener noreferrer' );
		}

		if ( settings.badge ) {
			menu.classList.add( 'tpae-admin-notice-active' );
		}

		if ( settings.dashboard ) {
			markCurrentTab( menu );
			window.addEventListener( 'hashchange', function () {
				markCurrentTab( menu );
			} );
		}
	} );
}() );
