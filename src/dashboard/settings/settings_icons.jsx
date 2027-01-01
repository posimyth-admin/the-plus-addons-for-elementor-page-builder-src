/**
 * One mark per setting card, keyed by the card's title so cards that share a
 * data key (the API and Design groups) still get their own. Drawn to the same
 * 24px grid and 1.5 stroke as the Nexter dashboard's settings icons, so a
 * card reads the same in either plugin.
 */
import React from 'react';

const s = { stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
const i = ( children ) => (
	<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">{ children }</svg>
);

export const SETTINGS_ICONS = {
	/* Sparkles - AI tools working through the plugin */
	theplus_ability_switch: i( <><path d="M15 2c.9 4.2 2.6 6 7 7-4.2.9-6 2.6-7 7-.9-4.2-2.6-6-7-7 4.4-1 6.1-2.8 7-7Z" { ...s } /><path d="M7 12c.7 3.2 2 4.3 5 5-3.2.7-4.3 2-5 5-.7-3.2-2-4.3-5-5 3.2-.7 4.3-2 5-5Z" { ...s } /></> ),
	/* Share */
	/* Image arriving */
	plus_lazyload_opt: i( <><rect x="3.5" y="5" width="17" height="14" rx="2.5" { ...s } /><circle cx="9" cy="10" r="1.5" { ...s } /><path d="m4.5 17 4.5-4.5 4 4 3-2.5 3.5 3" { ...s } /></> ),
	/* Bin */
	plus_remove_db: i( <><path d="M4 7h16" { ...s } /><path d="M10 11v6M14 11v6" { ...s } /><path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" { ...s } /><path d="M9 7V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V7" { ...s } /></> ),
	/* Facebook-ish: a speech bubble with an f */
	login_facebook: i( <><rect x="3.5" y="3.5" width="17" height="17" rx="4" { ...s } /><path d="M15 8h-1.5A1.5 1.5 0 0 0 12 9.5V20.5M10 12.5h5" { ...s } /></> ),
	/* G */
	login_google: i( <><path d="M20 12a8 8 0 1 1-2.4-5.7" { ...s } /><path d="M20 12h-7" { ...s } /></> ),
	/* Map pin */
	gmap_api_switch: i( <><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" { ...s } /><circle cx="12" cy="10" r="2.5" { ...s } /></> ),
	/* Envelope */
	mailchimp: i( <><rect x="3" y="5" width="18" height="14" rx="2" { ...s } /><path d="m3.5 7 8.5 6 8.5-6" { ...s } /></> ),
	/* Spinner */
	pre_loader: i( <><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" { ...s } /></> ),
	/* Play */
	bodymovin_load_js_check: i( <><circle cx="12" cy="12" r="8.5" { ...s } /><path d="M10 8.8v6.4L15.2 12 10 8.8Z" { ...s } /></> ),
	/* Scroll arrows */
	scroll_offset: i( <><rect x="7" y="3" width="10" height="18" rx="5" { ...s } /><path d="M12 7v4" { ...s } /></> ),
	/* Tag */
	dynamic_category_thumb_check: i( <><path d="M3.5 12.5V5A1.5 1.5 0 0 1 5 3.5h7.5L21 12l-9 9-8.5-8.5Z" { ...s } /><circle cx="8" cy="8" r="1.5" { ...s } /></> ),
	/* Shapes */
	iconsmind: i( <><circle cx="7.5" cy="7.5" r="3.5" { ...s } /><rect x="13" y="4" width="7" height="7" rx="1.5" { ...s } /><path d="m7.5 13 4 7h-8l4-7Z" { ...s } /><path d="M16.5 13.5v6M13.5 16.5h6" { ...s } /></> ),
	/* Bar chart */
	ga4: i( <><path d="M4 20h16" { ...s } /><path d="M7 16v-5M12 16V6M17 16v-8" { ...s } /></> ),
	/* Pulse */
	facebook_pixel: i( <path d="M3 12h4l2-5 3 10 2.5-6 1.5 3h5" { ...s } /> ),
	/* Shield with tick */
	recaptcha: i( <><path d="M21 5c-2.1-1.8-5.4-3-9-3S5.1 3.2 3 5v6c0 8 9 11 9 11s9-3 9-11V5Z" { ...s } /><path d="m8.5 12 2.5 2.5 4.5-5" { ...s } /></> ),
	/* Swatches */
	theplus_woo_swatches_switch: i( <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" { ...s } /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" { ...s } /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" { ...s } /><circle cx="17" cy="17" r="3.5" { ...s } /></> ),
	/* Video */
	theplus_custom_field_video_switch: i( <><rect x="3" y="6" width="13" height="12" rx="2.5" { ...s } /><path d="m16 10.5 5-3v9l-5-3" { ...s } /></> ),
	/* Eye */
	theplus_woo_recently_viewed_switch: i( <><path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" { ...s } /><circle cx="12" cy="12" r="2.5" { ...s } /></> ),
	/* Clock */
	theplus_woo_countdown_switch: i( <><circle cx="12" cy="13" r="8" { ...s } /><path d="M12 9v4l2.5 1.5M9.5 2.5h5" { ...s } /></> ),
	/* Bag with tick */
	thankyou_page: i( <><path d="M5 8h14l-1 12H6L5 8Z" { ...s } /><path d="M9 8V6a3 3 0 0 1 6 0v2" { ...s } /><path d="m9.5 14 2 2 3.5-3.5" { ...s } /></> ),
};

/** Sliders, for a card added after this map was written. */
export const SETTINGS_FALLBACK_ICON = i(
	<><path d="M4 7h10M18 7h2M4 17h4M12 17h8" { ...s } /><circle cx="16" cy="7" r="2" { ...s } /><circle cx="10" cy="17" r="2" { ...s } /></>
);

/* Cards that carry no id of their own name their mark in the list. */
export const settingIcon = ( card ) =>
	SETTINGS_ICONS[ card.icon ] || SETTINGS_ICONS[ card.id ] || SETTINGS_FALLBACK_ICON;
