/**
 * Logo picker of the testimonial options box.
 *
 * @since 6.6.9
 */
jQuery( function ( $ ) {
	$( '.upload_logo_button' ).on( 'click', function ( e ) {
		e.preventDefault();

		var frame = wp.media( {
			title: window.tpaeTestimonialOptions.title,
			multiple: false
		} ).open();

		frame.on( 'select', function () {
			$( '#logo' ).val( frame.state().get( 'selection' ).first().toJSON().url );
		} );
	} );
} );
