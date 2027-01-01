/**
 * Saves the dismissal of The Plus Addons admin notices.
 *
 * The notice element carries data-tpae-action, data-tpae-nonce and, when the action
 * needs it, data-tpae-type. A button with data-tpae-dismiss closes the notice too and
 * can send another type.
 *
 * @since 6.6.9
 */
( function ( $ ) {
	'use strict';

	$( document ).on( 'click', '[data-tpae-action] .notice-dismiss, [data-tpae-action] [data-tpae-dismiss]', function () {
		var $button = $( this );
		var $notice = $button.closest( '[data-tpae-action]' );
		var type    = $button.attr( 'data-tpae-dismiss' ) || $notice.attr( 'data-tpae-type' );
		var data    = new FormData();

		data.append( 'action', $notice.attr( 'data-tpae-action' ) );
		data.append( 'security', $notice.attr( 'data-tpae-nonce' ) );

		if ( type ) {
			data.append( 'type', type );
		}

		// keepalive: leaving the screen right after the click must not cancel the request.
		window.fetch( window.ajaxurl, { method: 'POST', credentials: 'same-origin', body: data, keepalive: true } );

		if ( $notice.hasClass( 'tpae-wr' ) ) {
			$notice.addClass( 'tpae-wr--out' );
		}

		// WordPress removes the notice itself when its own close button is used.
		if ( ! $button.hasClass( 'notice-dismiss' ) ) {
			$notice.fadeTo( 100, 0, function () {
				$notice.slideUp( 100, function () {
					$notice.remove();
				} );
			} );
		}
	} );
}( jQuery ) );
