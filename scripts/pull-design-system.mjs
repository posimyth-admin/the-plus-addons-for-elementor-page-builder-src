/**
 * Pull the design system from the Nexter dashboard and re-brand it for TPAE.
 *
 * Nexter's dashboard/design-system/ is where the design system is authored.
 * This copies it here and changes the one thing that is allowed to differ -
 * the brand colour - so the two dashboards stay the same in geometry, type,
 * elevation and motion and cannot drift apart by hand-editing.
 *
 *   node scripts/pull-design-system.mjs [path-to-nexter-design-system]
 *
 * The brand ramp is not hand-picked. Each Nexter step is read in OKLCH and
 * re-expressed around TPAE's anchor (#6660ef at 600), keeping the step's
 * relative lightness, relative chroma and hue offset. That is what makes a
 * 500 -> 600 button gradient here read like Nexter's 500 -> 600, just purple.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname( fileURLToPath( import.meta.url ) );
const ROOT = join( HERE, '..' );
const OUT = join( ROOT, 'design-system' );
const SRC = resolve( process.argv[ 2 ] || join( ROOT, '..', 'Nexter-Extension', 'dashboard', 'design-system' ) );

/** TPAE's shipped brand colour ($theplus_purple). Lands on brand-600. */
const ANCHOR = '#6660ef';
const NEXTER_ANCHOR = '#1717cc';
const STEPS = [ 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950 ];
const FILES = [ 'tokens.css', 'components.css', 'specs.js', 'index.html', 'showroom.css', 'gallery.html' ];

if ( ! existsSync( SRC ) ) {
	console.error( `Nexter design system not found at ${ SRC }` );
	process.exit( 1 );
}

/* ---- sRGB <-> OKLCH ---------------------------------------------------- */
const toLin = ( c ) => ( c <= 0.04045 ? c / 12.92 : ( ( c + 0.055 ) / 1.055 ) ** 2.4 );
const toGam = ( c ) => ( c <= 0.0031308 ? 12.92 * c : 1.055 * c ** ( 1 / 2.4 ) - 0.055 );

function hexToOklch( hex ) {
	const n = parseInt( hex.slice( 1 ), 16 );
	const [ r, g, b ] = [ ( n >> 16 ) & 255, ( n >> 8 ) & 255, n & 255 ].map( ( v ) => toLin( v / 255 ) );
	const l = Math.cbrt( 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b );
	const m = Math.cbrt( 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b );
	const s = Math.cbrt( 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b );
	const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
	const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
	const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
	return { L, C: Math.hypot( A, B ), H: ( Math.atan2( B, A ) * 180 ) / Math.PI };
}

function oklchToRgb( { L, C, H } ) {
	const a = C * Math.cos( ( H * Math.PI ) / 180 );
	const b = C * Math.sin( ( H * Math.PI ) / 180 );
	const l = ( L + 0.3963377774 * a + 0.2158037573 * b ) ** 3;
	const m = ( L - 0.1055613458 * a - 0.0638541728 * b ) ** 3;
	const s = ( L - 0.0894841775 * a - 1.291485548 * b ) ** 3;
	return [
		4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
		-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
	];
}

/** Back to hex, shedding chroma until the colour fits in sRGB. */
function oklchToHex( lch ) {
	let c = { ...lch };
	for ( let i = 0; i < 60; i++ ) {
		const rgb = oklchToRgb( c );
		if ( rgb.every( ( v ) => v >= -0.0005 && v <= 1.0005 ) ) {
			return '#' + rgb.map( ( v ) => Math.round( Math.min( 1, Math.max( 0, toGam( Math.min( 1, Math.max( 0, v ) ) ) ) ) * 255 ).toString( 16 ).padStart( 2, '0' ) ).join( '' );
		}
		c = { ...c, C: c.C * 0.97 };
	}
	return ANCHOR;
}

/* ---- ramp transfer ----------------------------------------------------- */
function buildRamp( tokens ) {
	const src = {};
	for ( const step of STEPS ) {
		const m = tokens.match( new RegExp( `--nx-brand-${ step }:\\s*(#[0-9a-fA-F]{6})` ) );
		if ( ! m ) throw new Error( `--nx-brand-${ step } missing from Nexter tokens.css` );
		src[ step ] = hexToOklch( m[ 1 ] );
	}

	const from = src[ 600 ];
	const to = hexToOklch( ANCHOR );
	const top = src[ 50 ].L; /* both ramps end on the same near-white */

	/* Any Nexter colour, re-expressed around the TPAE anchor: same position
	   between the anchor and white (or black), same relative chroma, same hue
	   offset. The ramp is this applied to each step; stray brand colours
	   outside the ramp go through it too (see rebrand()). */
	const transfer = ( s ) => {
		const L = s.L >= from.L
			? to.L + ( ( Math.min( s.L, top ) - from.L ) / ( top - from.L ) ) * ( top - to.L )
			: to.L * ( s.L / from.L );
		return { L, C: s.C * ( to.C / from.C ), H: to.H + ( s.H - from.H ) };
	};

	const ramp = {};
	for ( const step of STEPS ) {
		ramp[ step ] = 600 === step ? ANCHOR : oklchToHex( transfer( src[ step ] ) );
	}
	return { ramp, transfer, hue: from.H };
}

/**
 * Nexter's stylesheets carry brand blues that are not ramp references - the
 * switch chip's #2c3ee8 -> #1900b9, an rgba() focus glow - and a plain search
 * for the anchor hex misses every one of them. This finds any colour in the
 * brand's hue band with real chroma and moves it through the same transfer
 * as the ramp. Neutrals, reds, greens and ambers sit outside the band and are
 * left alone.
 */
function rebrand( text, { transfer, hue } ) {
	const isBrand = ( lch ) => lch.C > 0.08 && Math.abs( ( ( lch.H - hue + 540 ) % 360 ) - 180 ) < 22;
	const toHex = ( n ) => n.toString( 16 ).padStart( 2, '0' );
	const map = ( hex ) => {
		if ( hex.toLowerCase() === NEXTER_ANCHOR ) return ANCHOR;
		const lch = hexToOklch( hex );
		return isBrand( lch ) ? oklchToHex( transfer( lch ) ) : null;
	};

	return text
		.replace( /#([0-9a-fA-F]{6})\b/g, ( m ) => map( m ) || m )
		.replace( /rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(,\s*[\d.]+\s*)?\)/g, ( m, r, g, b, a ) => {
			const hex = '#' + [ r, g, b ].map( ( v ) => toHex( +v ) ).join( '' );
			const out = map( hex );
			if ( ! out ) return m;
			const n = parseInt( out.slice( 1 ), 16 );
			const rgb = [ ( n >> 16 ) & 255, ( n >> 8 ) & 255, n & 255 ].join( ', ' );
			return a ? `rgba(${ rgb }${ a.replace( /^\s*/, '' ).replace( /^,/, ', ' ).replace( /,\s+/, ', ' ) })` : `rgb(${ rgb })`;
		} );
}

/* ---- copy + re-brand --------------------------------------------------- */
const nexterTokens = readFileSync( join( SRC, 'tokens.css' ), 'utf8' );
const brand = buildRamp( nexterTokens );
const ramp = brand.ramp;
const oklch = hexToOklch( ANCHOR );
const oklchLabel = `L ${ oklch.L.toFixed( 3 ).replace( /^0/, '' ) } C ${ oklch.C.toFixed( 3 ).replace( /^0/, '' ) } H ${ Math.round( ( oklch.H + 360 ) % 360 ) }`;

/* Product copy that appears in the showroom's example content. Order matters:
   the longer names go first so "Nexter Blocks Pro" is not half-replaced. */
const COPY = [
	[ /Nexter Blocks Pro and Nexter Extensions Pro/g, 'The Plus Addons Pro and its add-ons' ],
	[ /Nexter Blocks targets the block editor\. For Elementor, use The Plus Addons for Elementor - the licence covers both\./g, 'The Plus Addons targets Elementor. For the block editor, use Nexter Blocks - the licence covers both.' ],
	[ /Nexter Extension must be active first\./g, 'Elementor must be active first.' ],
	[ /Nexter Blocks 10\.0 is available\./g, 'The Plus Addons 7.0 is available.' ],
	[ /Nexter Blocks/g, 'The Plus Addons' ],
	[ /Nexter Extension/g, 'Plus Extras' ],
	[ /nexterwp\.com/g, 'theplusaddons.com' ],
	[ /nexter-block/g, 'tp-widget' ],
	[ /nexter-spec/g, 'tpae-spec' ],
	[ /Nexter Design System/g, 'TPAE Design System' ],
	[ /the Nexter dashboard/g, 'the TPAE dashboard' ],
	[ /the Nexter brand/g, 'the TPAE brand' ],
	[ /\(Nexter\)/g, '(TPAE)' ],
	[ /colour is Nexter\./g, 'colour is TPAE.' ],
	[ /Nexter brand/g, 'TPAE brand' ],
	[ /Nexter danger/g, 'TPAE danger' ],
	[ /Nexter steps/g, 'TPAE steps' ],
	[ /pg-logo__mark">N</g, 'pg-logo__mark">T<' ],
	[ /sr-brand__mark">N</g, 'sr-brand__mark">T<' ],
];

mkdirSync( OUT, { recursive: true } );

for ( const file of FILES ) {
	const from = join( SRC, file );
	if ( ! existsSync( from ) ) continue;
	let text = rebrand( readFileSync( from, 'utf8' ), brand );

	if ( 'tokens.css' === file ) {
		for ( const step of STEPS ) {
			text = text.replace( new RegExp( `(--nx-brand-${ step }:\\s*)#[0-9a-fA-F]{6}` ), `$1${ ramp[ step ] }` );
		}
	}

	text = text.replace( /oklch','L \.399 C \.253 H 267'/g, `oklch','${ oklchLabel }'` );
	text = text.split( NEXTER_ANCHOR ).join( ANCHOR );
	for ( const [ re, to ] of COPY ) text = text.replace( re, to );

	writeFileSync( join( OUT, file ), text );
}

/* ---- the page shell ------------------------------------------------------
   Everything in Nexter's global.scss from the sidebar down is the shell every
   screen is built from: the nav rows, the page head, cards, the side panel,
   form layout. It is lifted here whole, with only the three container class
   names changed and the two hard-coded brand hexes handed back to the ramp,
   so a screen built on it lays out exactly as its Nexter counterpart does. */
const SHELL_SRC = join( SRC, '..', 'src', 'style', 'global.scss' );
const SHELL_OUT = join( ROOT, 'src', 'style', 'nexter-shell.generated.scss' );
const SHELL_FROM = '   Sidebar navigation';

if ( existsSync( SHELL_SRC ) ) {
	const all = readFileSync( SHELL_SRC, 'utf8' );
	const marker = all.indexOf( SHELL_FROM );
	if ( -1 === marker ) throw new Error( 'shell marker not found in Nexter global.scss' );
	/* back up to the opening of the comment block the marker sits in */
	const start = all.lastIndexOf( '/*', marker );

	const shell = rebrand( all.slice( start ), brand )
		.replace( /\.nxtext_navbox_cover/g, '.theplus_navbox_cover' )
		.replace( /\.nxtext_dashinn_main_cover/g, '.tpae_dash_inner_main_cover' )
		.replace( /\.nxtext_dashboard_main_cover/g, '.theplus_dashboard_main_cover' )
		.replace( /linear-gradient\(180deg, #[0-9a-f]{6} 0%, #6660ef 100%\)/g, 'var(--nx-grad-primary)' )
		.replace( /background: #949bfe;/g, 'background: var(--nx-brand-400);' );

	writeFileSync(
		SHELL_OUT,
		'/*\n * GENERATED - do not edit.\n *\n * Lifted from Nexter\'s dashboard/src/style/global.scss by\n * scripts/pull-design-system.mjs. Re-run that to pick up changes; TPAE-only\n * rules belong in shell.scss.\n */\n\n' + shell
	);
	console.log( `shell pulled -> ${ SHELL_OUT.replace( ROOT + '/', '' ) }` );
}

/* The Blocks screen's own stylesheet: the control bar, category tabs, scan
   control and block cards. Widgets and Extensions are the same screen. */
const BLOCKS_SRC = join( SRC, '..', 'src', 'dashboard', 'blocks', 'blocks.scss' );
const BLOCKS_OUT = join( ROOT, 'src', 'style', 'nexter-blocks.generated.scss' );

if ( existsSync( BLOCKS_SRC ) ) {
	const blocks = rebrand( readFileSync( BLOCKS_SRC, 'utf8' ).replace( /#1717cc/gi, 'var(--nx-brand-600)' ), brand );
	writeFileSync(
		BLOCKS_OUT,
		'/*\n * GENERATED - do not edit.\n *\n * Lifted from Nexter\'s dashboard/src/dashboard/blocks/blocks.scss by\n * scripts/pull-design-system.mjs. TPAE-only rules belong in shell.scss.\n */\n\n' + blocks
	);
	console.log( `blocks pulled -> ${ BLOCKS_OUT.replace( ROOT + '/', '' ) }` );
}

/* The Templates screen: WDesignKit kits in both plugins. */
const TPL_SRC = join( SRC, '..', 'src', 'dashboard', 'templates', 'templates.scss' );
const TPL_OUT = join( ROOT, 'src', 'style', 'nexter-templates.generated.scss' );

if ( existsSync( TPL_SRC ) ) {
	const tpl = rebrand( readFileSync( TPL_SRC, 'utf8' ).replace( /#1717cc/gi, 'var(--nx-brand-600)' ), brand );
	writeFileSync(
		TPL_OUT,
		'/*\n * GENERATED - do not edit.\n *\n * Lifted from Nexter\'s dashboard/src/dashboard/templates/templates.scss by\n * scripts/pull-design-system.mjs. TPAE-only rules belong in shell.scss.\n */\n\n' + tpl
	);
	console.log( `templates pulled -> ${ TPL_OUT.replace( ROOT + '/', '' ) }` );
}

console.log( `design system pulled from ${ SRC }` );
console.log( 'brand ramp:', STEPS.map( ( s ) => `${ s } ${ ramp[ s ] }` ).join( '  ' ) );
