/**
 * Side panel — settings open beside the page rather than over it.
 *
 * Follows the BoardUI multi-agent-chat inspector: a 356px column that sits in
 * the flex row next to the content and makes it shrink, rather than a drawer
 * laid over the top. Nothing is dimmed or blocked, so the cards stay readable
 * and usable while a feature is being configured.
 *
 * Its own header and footer are fixed; only the middle scrolls.
 */
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { __ } from '@wordpress/i18n';

/** Matches --nxt-panel-dur in the stylesheet. */
const TRANSITION_MS = 280;

/* `wide` is for long, structured forms - a schema with repeating groups - where
   the standard column would stack every pair of fields into a narrow strip. */
const NxSidePanel = ( { open, title, byline, onClose, footer, children, wide = false } ) => {
	/* Mounted lags open so the panel is still in the DOM while it animates out;
	   shown lags mounted so the browser has a committed closed state to animate
	   from, rather than the panel appearing already open. */
	const [ mounted, setMounted ] = useState( open );
	const [ shown, setShown ] = useState( false );

	useEffect( () => {
		if ( open ) {
			setMounted( true );
			const raf = requestAnimationFrame( () => requestAnimationFrame( () => setShown( true ) ) );
			return () => cancelAnimationFrame( raf );
		}

		setShown( false );
		const timer = setTimeout( () => setMounted( false ), TRANSITION_MS );
		return () => clearTimeout( timer );
	}, [ open ] );

	/* The column that has to widen is the slot, not the panel, so its open state
	   is set here rather than by whichever screen happens to own the panel. */
	useEffect( () => {
		const slot = document.getElementById( 'tpae-shell-panel' );
		if ( slot ) {
			slot.classList.toggle( 'is-open', shown );
			slot.classList.toggle( 'is-wide', shown && wide );
		}
	}, [ shown, wide ] );

	/* Keyboard and screen-reader users are taken into the panel when it opens,
	   onto its close button rather than the first field, since focusing a field
	   can scroll the panel body. When it closes, focus goes back to whatever
	   opened it - unless the user has already moved on to something else. */
	const panelRef = useRef( null );

	useEffect( () => {
		if ( ! shown ) return undefined;

		const opener = document.activeElement;
		const panel = panelRef.current;

		/* A panel that opens by itself on load (What's New) leaves focus where it is:
		   nothing was used to open it, so there is nothing to follow it from. */
		if ( ! opener || opener === document.body ) return undefined;

		if ( panel && ! panel.contains( document.activeElement ) ) {
			const close = panel.querySelector( '.nxt_panel__close' );
			( close || panel ).focus( { preventScroll: true } );
		}

		return () => {
			const current = document.activeElement;
			const lost = ! current || current === document.body || ( panel && panel.contains( current ) );
			if ( lost && opener && opener.isConnected && 'function' === typeof opener.focus ) {
				opener.focus( { preventScroll: true } );
			}
		};
	}, [ shown ] );

	useEffect( () => {
		if ( ! open ) return undefined;
		const onKey = ( e ) => {
			if ( e.key === 'Escape' ) onClose();
		};
		document.addEventListener( 'keydown', onKey );
		return () => document.removeEventListener( 'keydown', onKey );
	}, [ open, onClose ] );

	/* Clicking away closes it, the way any inspector behaves - the close button
	   is there for people who look for one, not the only way out.

	   This asks whether the click landed in the shell rather than whether it
	   missed the panel: dropdowns, tooltips and dialogs render into the body,
	   outside the shell, so a miss test would shut the panel the moment someone
	   opened a select inside it. Pointerdown rather than click so a drag that
	   starts on the page does not count, and so a click on Configure still
	   opens its panel after this one closes. */
	useEffect( () => {
		if ( ! open ) return undefined;

		const onPointerDown = ( e ) => {
			const shell = document.querySelector( '.theplus_dashboard_main_cover' );
			if ( ! shell || ! shell.contains( e.target ) ) return;
			if ( e.target.closest( '#tpae-shell-panel' ) ) return;
			/* Controls that open a panel themselves opt out, so clicking one does
			   not close and immediately reopen in the same gesture. */
			if ( e.target.closest( '[data-nxt-panel-keep]' ) ) return;
			onClose();
		};

		document.addEventListener( 'pointerdown', onPointerDown );
		return () => document.removeEventListener( 'pointerdown', onPointerDown );
	}, [ open, onClose ] );

	if ( ! mounted ) return null;

	/* Rendered into the shell's own slot, so the panel is a sibling of the
	   sidebar and the main panel rather than a child of the page inside one. */
	const slot = typeof document !== 'undefined' && document.getElementById( 'tpae-shell-panel' );
	if ( ! slot ) return null;

	return createPortal(
		<aside ref={ panelRef } tabIndex={ -1 } className={ 'nxt_panel' + ( wide ? ' nxt_panel--wide' : '' ) + ( shown ? ' is-open' : '' ) } aria-label={ title }>
			<div className="nxt_panel__head">
				<div className="nxt_panel__heading">
					<p className="nxt_panel__title">{ title }</p>
					{ byline && ( 'string' === typeof byline && /[<&]/.test( byline )
						/* Some descriptions come from the server with a link in
						   them; they are the plugin's own strings. */
						? <p className="nxt_panel__byline" dangerouslySetInnerHTML={ { __html: byline } } />
						: <p className="nxt_panel__byline">{ byline }</p> ) }
				</div>
				<button
					type="button"
					className="nx-iconbtn nxt_panel__close"
					onClick={ onClose }
					aria-label={ __( 'Close', 'the-plus-addons-for-elementor-page-builder' ) }
				>
					<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
						<path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
					</svg>
				</button>
			</div>

			<div className="nxt_panel__body">{ children }</div>

			<div id="tpae-panel-footer" className="nxt_panel__foot">{ footer }</div>
		</aside>,
		slot
	);
};

/**
 * Lets a form rendered in the panel body put its own Save in the panel's
 * footer, where it stays in reach while the body scrolls.
 */
export const NxPanelFooter = ( { children } ) => {
	const slot = typeof document !== 'undefined' && document.getElementById( 'tpae-panel-footer' );
	return slot ? createPortal( children, slot ) : <div className="nxt_panel__foot">{ children }</div>;
};

export default NxSidePanel;
