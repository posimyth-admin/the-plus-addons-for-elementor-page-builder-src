/**
 * Form parts, as React, from design-system/components.css.
 *
 * Markup only - every rule lives in the design system, so a change there
 * reaches these without touching this file. The package's Field, Input,
 * Checkbox, Segmented and Tooltip each ship their own styling, which is what
 * put a second, unstyled checkbox beside every styled one in the CAPTCHA
 * panel.
 */
import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { __ } from '@wordpress/i18n';

/* ---- Tooltip ---------------------------------------------------------- */

const InfoIcon = () => (
	<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
		<path d="M12 16v-5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
		<path d="M12 8h.01" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" />
		<circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.6" />
	</svg>
);

/* Space kept between a tooltip and the edge it is kept inside. */
const TIP_GAP = 8;
const TIP_EDGE = 8;

/**
 * Wraps anything and shows a tooltip on hover or keyboard focus.
 *
 * The tooltip is drawn on the page, fixed to the window, rather than inside
 * its trigger. Inside the side panel a layer in the trigger was cut off by the
 * panel's scrolling body - the first field's tooltip, opening upwards, showed
 * only its last line under the panel head - and grew off the panel's edge.
 * Drawn on the page it cannot be clipped, so it is placed where the user asked,
 * flipped to the other side when there is no room, and kept inside the side
 * panel (or the window) so every line can be read.
 */
export const NxTip = ( { content, position = 'top', children, className = '' } ) => {
	const triggerRef = useRef( null );
	const tipRef = useRef( null );
	const id = useId();
	const [ open, setOpen ] = useState( false );
	const [ place, setPlace ] = useState( null );

	useLayoutEffect( () => {
		if ( ! open || ! triggerRef.current || ! tipRef.current ) {
			setPlace( null );
			return;
		}

		const t = triggerRef.current.getBoundingClientRect();
		const panel = triggerRef.current.closest( '.nxt_panel' );
		const area = panel ? panel.getBoundingClientRect() : { left: 0, right: window.innerWidth };
		/* The WordPress admin bar sits over the top of the window. */
		const adminBar = document.getElementById( 'wpadminbar' );
		const minTop = ( adminBar ? adminBar.getBoundingClientRect().bottom : 0 ) + TIP_EDGE;
		const maxBottom = window.innerHeight - TIP_EDGE;
		const minLeft = Math.max( area.left, 0 ) + TIP_EDGE;
		const maxRight = Math.min( area.right, window.innerWidth ) - TIP_EDGE;

		const w = tipRef.current.offsetWidth;
		const h = tipRef.current.offsetHeight;
		const clampX = ( x ) => Math.min( Math.max( x, minLeft ), Math.max( minLeft, maxRight - w ) );
		const clampY = ( y ) => Math.min( Math.max( y, minTop ), Math.max( minTop, maxBottom - h ) );

		let side = position;
		if ( 'top' === side && t.top - TIP_GAP - h < minTop ) side = 'bottom';
		else if ( 'bottom' === side && t.bottom + TIP_GAP + h > maxBottom ) side = 'top';
		else if ( 'left' === side && t.left - TIP_GAP - w < minLeft ) side = t.top - TIP_GAP - h < minTop ? 'bottom' : 'top';
		else if ( 'right' === side && t.right + TIP_GAP + w > maxRight ) side = t.top - TIP_GAP - h < minTop ? 'bottom' : 'top';

		let top;
		let left;
		if ( 'top' === side || 'bottom' === side ) {
			top = 'top' === side ? t.top - TIP_GAP - h : t.bottom + TIP_GAP;
			left = clampX( t.left + t.width / 2 - w / 2 );
		} else {
			top = clampY( t.top + t.height / 2 - h / 2 );
			left = 'left' === side ? t.left - TIP_GAP - w : t.right + TIP_GAP;
		}

		setPlace( { top: Math.round( top ), left: Math.round( left ), side, maxWidth: Math.round( maxRight - minLeft ) } );
	}, [ open, content, position ] );

	/* Scrolling or resizing moves the trigger out from under a fixed tooltip;
	   it closes rather than float over the wrong field. */
	useEffect( () => {
		if ( ! open ) return undefined;
		const close = () => setOpen( false );
		const onKey = ( e ) => { if ( 'Escape' === e.key ) close(); };
		window.addEventListener( 'scroll', close, true );
		window.addEventListener( 'resize', close );
		document.addEventListener( 'keydown', onKey );
		return () => {
			window.removeEventListener( 'scroll', close, true );
			window.removeEventListener( 'resize', close );
			document.removeEventListener( 'keydown', onKey );
		};
	}, [ open ] );

	if ( ! content ) return children;

	return (
		<span
			ref={ triggerRef }
			className={ `nx-tip nx-tip--${ position } ${ className }`.trim() }
			aria-describedby={ open ? id : undefined }
			onMouseEnter={ () => setOpen( true ) }
			onMouseLeave={ () => setOpen( false ) }
			onFocus={ () => setOpen( true ) }
			onBlur={ () => setOpen( false ) }
		>
			{ children }
			{ open && 'undefined' !== typeof document && createPortal(
				<span
					className="tpae-ds nx-tip-float"
					style={ {
						top: place ? place.top : 0,
						left: place ? place.left : 0,
						visibility: place ? 'visible' : 'hidden',
					} }
				>
					<span
						ref={ tipRef }
						id={ id }
						role="tooltip"
						className={ `nx-tooltip nx-tooltip--sm nx-tip-float__tip is-${ place ? place.side : position }` }
						style={ place ? { maxWidth: Math.min( 280, place.maxWidth ) } : undefined }
					>
						{ content }
					</span>
				</span>,
				document.body
			) }
		</span>
	);
};

/** The (i) that carries a tooltip, as used beside field labels. */
export const NxInfo = ( { content, position = 'top' } ) => (
	<NxTip content={ content } position={ position } className="nxt_info">
		<span className="nxt_info__dot" tabIndex={ 0 } role="button" aria-label={ __( 'More information', 'the-plus-addons-for-elementor-page-builder' ) }>
			<InfoIcon />
		</span>
	</NxTip>
);

/* ---- Field ------------------------------------------------------------ */

/**
 * Label, control, hint. `extra` sits at the far end of the label row, which is
 * where the section badges ("Coming Soon", "NOT INSTALLED") go.
 */
export const NxField = ( { label, htmlFor, tooltip, tooltipPosition = 'right', hint, extra, className = '', children } ) => (
	<div className={ `nx-field ${ className }`.trim() }>
		{ ( label || extra ) &&
			<div className="nxt_field__row">
				{ label &&
					<label className="nx-label" htmlFor={ htmlFor }>
						{ label }
						{ tooltip && <NxInfo content={ tooltip } position={ tooltipPosition } /> }
					</label>
				}
				{ extra && <span className="nxt_field__extra">{ extra }</span> }
			</div>
		}
		{ children }
		{ hint && <span className="nx-hint">{ hint }</span> }
	</div>
);

/* ---- Checkbox --------------------------------------------------------- */

/**
 * The input stays in the DOM for semantics and is visually hidden by the
 * design system; the box beside it is what is drawn, and it has to be the
 * input's immediate sibling for the checked and focus rules to reach it.
 */
export const NxCheck = ( { checked, disabled, onChange, label, id, small = false, className = '' } ) => (
	<label className={ `nx-check${ small ? ' nx-check--sm' : '' } ${ className }`.trim() }>
		<input
			type="checkbox"
			id={ id }
			checked={ !! checked }
			disabled={ !! disabled }
			onChange={ ( e ) => onChange && onChange( e.target.checked, e ) }
		/>
		<span className="nx-check__box">
			<svg className="nx-check__icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
				<path className="nx-check__tick" d="M4 8.2 6.9 11 12 5.4" pathLength="1" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
			</svg>
		</span>
		{ label && <span className="nx-check__label">{ label }</span> }
	</label>
);

/**
 * The same control in a bordered card, which lights up when it is checked.
 *
 * One label rather than a card wrapped around NxCheck: labels cannot nest, and
 * a nested one takes the click twice, toggling the box straight back off.
 */
export const NxCheckCard = ( { checked, disabled, onChange, label, id, trail, className = '' } ) => (
	<label className={ `nx-check nx-check-card ${ className }`.trim() }>
		<input
			type="checkbox"
			id={ id }
			checked={ !! checked }
			disabled={ !! disabled }
			onChange={ ( e ) => onChange && onChange( e.target.checked, e ) }
		/>
		<span className="nx-check__box">
			<svg className="nx-check__icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
				<path className="nx-check__tick" d="M4 8.2 6.9 11 12 5.4" pathLength="1" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
			</svg>
		</span>
		{ label && <span className="nx-check__label">{ label }</span> }
		{ trail }
	</label>
);

/* ---- Radio ------------------------------------------------------------ */

/**
 * One option. Like NxCheck, the input stays in the DOM for semantics and
 * keyboard behaviour and the box beside it is what is drawn - so it has to be
 * the input's immediate sibling for the checked and focus rules to reach it.
 */
export const NxRadio = ( { name, value, checked, disabled, onChange, label, id, small = false, className = '' } ) => (
	<label className={ `nx-radio${ small ? ' nx-radio--sm' : '' } ${ className }`.trim() }>
		<input
			type="radio"
			id={ id }
			name={ name }
			value={ value }
			checked={ !! checked }
			disabled={ !! disabled }
			onChange={ ( e ) => onChange && onChange( value, e ) }
		/>
		<span className="nx-radio__box">
			<span className="nx-radio__dot" />
		</span>
		{ label && <span className="nx-radio__label">{ label }</span> }
	</label>
);

/**
 * A set of them sharing one name, so the browser handles arrow-key movement
 * between options itself.
 *
 * An option may carry a tooltip, which sits beside its label the way a
 * field's does.
 */
export const NxRadioGroup = ( { name, value, onChange, options = [], inline = false, className = '' } ) => (
	<div className={ `nx-radiogroup${ inline ? ' nx-radiogroup--inline' : '' } ${ className }`.trim() } role="radiogroup">
		{ options.map( ( opt ) => (
			<span className="nxt_radio_row" key={ opt.value }>
				<NxRadio
					name={ name }
					value={ opt.value }
					checked={ value === opt.value }
					disabled={ opt.disabled }
					onChange={ onChange }
					label={ opt.label }
				/>
				{ opt.tooltip && <NxInfo content={ opt.tooltip } position={ opt.tooltipPosition || 'top' } /> }
			</span>
		) ) }
	</div>
);

/* ---- Sliding indicator ------------------------------------------------ */

/**
 * Moves an indicator onto whichever child is selected.
 *
 * Shared by segmented and underline tabs, which differ only in what moves: a
 * thumb that takes the tab's whole box, or a bar that takes its width and
 * stays pinned to the bottom edge. Either way the geometry has to be measured,
 * because tabs are as wide as their labels.
 */
const useSlidingIndicator = ( { box } ) => {
	const listRef = useRef( null );
	const indicatorRef = useRef( null );
	/* The first placement is a jump from nowhere, so it is made without a
	   transition; every one after it slides. */
	const [ ready, setReady ] = useState( false );

	const place = ( skipTransition ) => {
		const list = listRef.current;
		const indicator = indicatorRef.current;
		if ( ! list || ! indicator ) return;

		const active = list.querySelector( '[aria-selected="true"]' );
		if ( ! active ) {
			indicator.style.width = '0px';
			return;
		}

		if ( skipTransition ) indicator.style.transition = 'none';

		indicator.style.width = `${ active.offsetWidth }px`;
		if ( box ) {
			indicator.style.height = `${ active.offsetHeight }px`;
			indicator.style.transform = `translate(${ active.offsetLeft }px, ${ active.offsetTop }px)`;
		} else {
			indicator.style.transform = `translateX(${ active.offsetLeft }px)`;
		}

		if ( skipTransition ) {
			/* Commit the placement before the transition goes back on, or the
			   browser folds both into one change and animates it anyway. */
			void indicator.offsetWidth;
			indicator.style.transition = '';
		}
	};

	useLayoutEffect( () => {
		place( ! ready );
		if ( ! ready ) setReady( true );
	} );

	/* Labels reflow when the container resizes - a panel opening, a window drag
	   - and the indicator has to follow. */
	useEffect( () => {
		const list = listRef.current;
		if ( ! list || typeof ResizeObserver === 'undefined' ) return undefined;
		const observer = new ResizeObserver( () => place( false ) );
		observer.observe( list );
		return () => observer.disconnect();
	}, [] );

	return { listRef, indicatorRef };
};

/* ---- Segmented -------------------------------------------------------- */

/**
 * The selected tab is a single element that moves, not a background that jumps
 * from one button to the next - that is the whole point of the pattern, and it
 * is why the design system gives .nx-segmented a __thumb to slide.
 *
 * Its position is measured rather than declared, because the tabs are as wide
 * as their labels and only the browser knows how wide that is. The measurement
 * has to run before paint, or the thumb lands a frame late.
 */
export const NxSegmented = ( { options, value, onChange, className = '', ariaLabel } ) => {
	const { listRef, indicatorRef } = useSlidingIndicator( { box: true } );

	return (
		<div className={ `nx-segmented ${ className }`.trim() } role="tablist" aria-label={ ariaLabel } ref={ listRef }>
			<span className="nx-segmented__thumb" ref={ indicatorRef } aria-hidden="true" />
			{ options.map( ( opt ) => (
				<button
					key={ opt.value }
					type="button"
					role="tab"
					className="nx-segmented__item"
					aria-selected={ value === opt.value }
					disabled={ opt.disabled }
					onClick={ () => onChange && onChange( opt.value ) }
				>
					{ opt.label }
					{ opt.count !== undefined && <span className="nx-segmented__count">{ opt.count }</span> }
				</button>
			) ) }
		</div>
	);
};

/* ---- Underline tabs --------------------------------------------------- */

/**
 * Lets a row that overflows sideways be dragged with the mouse, the way it
 * would be swiped on a touch screen. Whichever of the element and its parents
 * actually scrolls is the one that moves. A press that travels a few pixels
 * is a drag, and the click that ends it is swallowed so it does not pick the
 * tab it finished on.
 */
const useDragScroll = ( ref ) => {
	useEffect( () => {
		const el = ref.current;
		if ( ! el ) return undefined;

		const scroller = () => {
			for ( let node = el; node && node !== document.body; node = node.parentElement ) {
				if ( node.scrollWidth > node.clientWidth + 1 && /(auto|scroll)/.test( getComputedStyle( node ).overflowX ) ) return node;
			}
			return null;
		};

		let box = null;
		let startX = 0;
		let startLeft = 0;
		let dragged = false;

		const onMove = ( e ) => {
			const dx = e.clientX - startX;
			if ( ! dragged && Math.abs( dx ) < 4 ) return;
			dragged = true;
			box.scrollLeft = startLeft - dx;
		};

		const onUp = () => {
			window.removeEventListener( 'pointermove', onMove );
			window.removeEventListener( 'pointerup', onUp );
			window.removeEventListener( 'pointercancel', onUp );
			if ( box ) box.classList.remove( 'is-dragging' );
			if ( dragged ) {
				const swallow = ( ev ) => { ev.stopPropagation(); ev.preventDefault(); };
				el.addEventListener( 'click', swallow, { capture: true, once: true } );
				setTimeout( () => el.removeEventListener( 'click', swallow, true ), 0 );
			}
			box = null;
		};

		const onDown = ( e ) => {
			if ( 'mouse' !== e.pointerType || 0 !== e.button ) return;
			box = scroller();
			if ( ! box ) return;
			startX = e.clientX;
			startLeft = box.scrollLeft;
			dragged = false;
			box.classList.add( 'is-dragging' );
			window.addEventListener( 'pointermove', onMove );
			window.addEventListener( 'pointerup', onUp );
			window.addEventListener( 'pointercancel', onUp );
		};

		el.addEventListener( 'pointerdown', onDown );
		return () => {
			el.removeEventListener( 'pointerdown', onDown );
			onUp();
		};
	}, [ ref ] );
};

/**
 * The same choice as segmented, drawn on a row with a rule under it.
 *
 * Two variants: 'underline' marks the selection with a 2px bar on that rule,
 * 'pill' with a filled shape behind the tab. The pill takes the tab's whole
 * box, so it is measured as a box; the bar only needs the width.
 *
 * The indicator is absolutely placed against .nx-tabs, so that element is also
 * what scrolls when the tabs overflow - otherwise it would stay put while the
 * tabs slid past underneath it.
 */
export const NxTabs = ( { options, value, onChange, variant = 'underline', className = '', ariaLabel } ) => {
	const isPill = variant === 'pill';
	const { listRef, indicatorRef } = useSlidingIndicator( { box: isPill } );
	useDragScroll( listRef );

	return (
		<div className={ `nx-tabs${ isPill ? ' nx-tabs--pill' : '' } ${ className }`.trim() } ref={ listRef }>
			<div className="nx-tabs__list" role="tablist" aria-label={ ariaLabel }>
				{ options.map( ( opt ) => (
					<button
						key={ opt.value }
						type="button"
						role="tab"
						className="nx-tabs__tab"
						aria-selected={ value === opt.value }
						disabled={ opt.disabled }
						onClick={ () => onChange && onChange( opt.value ) }
					>
						<span className="nx-tabs__label">{ opt.label }</span>
						{ opt.count !== undefined && <span className="nx-tabs__count">{ opt.count }</span> }
					</button>
				) ) }
			</div>
			<span className="nx-tabs__bar" ref={ indicatorRef } aria-hidden="true" />
		</div>
	);
};
