import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { __ } from '@wordpress/i18n';

import NxPage from '../../components/nx-page';

const PRICING = 'https://theplusaddons.com/pricing/?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings';

const Yes = () => (
	<span className="nxt_compare__mark is-yes" aria-label={ __( 'Included', 'the-plus-addons-for-elementor-page-builder' ) }>
		<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.25 13.5 8.75 18 19.75 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
	</span>
);

const No = () => (
	<span className="nxt_compare__mark is-no" aria-label={ __( 'Not included', 'the-plus-addons-for-elementor-page-builder' ) }>
		<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /></svg>
	</span>
);

/* label, free, pro - a string is shown as is, true/false as a mark. */
const ROWS = [
	[ __( 'Total Widgets', 'the-plus-addons-for-elementor-page-builder' ), '35+', '120+' ],
	[ __( 'Total Extensions', 'the-plus-addons-for-elementor-page-builder' ), '5', '8' ],
	[ __( '1000+ Elementor Templates & Sections', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'Blog Builder', 'the-plus-addons-for-elementor-page-builder' ), true, true ],
	[ __( 'Equal Height', 'the-plus-addons-for-elementor-page-builder' ), true, true ],
	[ __( 'Form Styler', 'the-plus-addons-for-elementor-page-builder' ), true, true ],
	[ __( 'Dark Mode', 'the-plus-addons-for-elementor-page-builder' ), true, true ],
	[ __( 'Horizontal & Vertical Mega Menu', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'Ajax Search & Filters', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'WooCommerce Builder', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'Row Background (Parallax, Canvas)', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'Carousel Anything & Remote (Sliders)', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'Advanced Display Conditions', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'Blog (Grid, Carousel, Masonary etc)', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'WooCommerce Product Listing (Grid, Carousel, Masonary)', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'Dynamic CPT Listing + Custom Loop Skins', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'Full-Page Scroll Animations', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'Popup Builder', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'Facebook & Google Review Feed', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'Social Embed (Instagram, Facebook, Twitter, YouTube and more...)', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'Event Tracker', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'White Label Plugin', 'the-plus-addons-for-elementor-page-builder' ), false, true ],
	[ __( 'Custom CSS & JS', 'the-plus-addons-for-elementor-page-builder' ), true, true ],
];

const cell = ( value ) => {
	if ( true === value ) return <Yes />;
	if ( false === value ) return <No />;
	return value;
};

const UpgradeNow = () => {
	const navigate = useNavigate();
	const location = useLocation();

	useEffect( () => {
		if ( '1' == tpae_db_object.tpae_pro ) {
			navigate( '/activate_pro' );
		}
	}, [ location.pathname ] );

	return (
		<NxPage
			title={ __( 'Upgrade Now', 'the-plus-addons-for-elementor-page-builder' ) }
			actions={ <a className="nx-btn nx-btn--primary nx-btn--sm" href={ PRICING } target="_blank" rel="noopener noreferrer">{ __( 'Upgrade Now', 'the-plus-addons-for-elementor-page-builder' ) }</a> }
		>
			<div className="nxt_card nxt_compare">
				<table className="nx-table">
					<thead>
						<tr>
							<th scope="col">{ __( 'Feature', 'the-plus-addons-for-elementor-page-builder' ) }</th>
							<th scope="col" className="nxt_compare__col">{ __( 'Free', 'the-plus-addons-for-elementor-page-builder' ) }</th>
							<th scope="col" className="nxt_compare__col is-pro">{ __( 'Pro', 'the-plus-addons-for-elementor-page-builder' ) }</th>
						</tr>
					</thead>
					<tbody>
						{ ROWS.map( ( [ label, free, pro ] ) => (
							<tr key={ label }>
								<td>{ label }</td>
								<td className="nxt_compare__col">{ cell( free ) }</td>
								<td className="nxt_compare__col is-pro">{ cell( pro ) }</td>
							</tr>
						) ) }
						<tr>
							<td>{ __( 'Support', 'the-plus-addons-for-elementor-page-builder' ) }</td>
							<td className="nxt_compare__col"><a className="nx-link" href="https://wordpress.org/support/plugin/the-plus-addons-for-elementor-page-builder/" target="_blank" rel="noopener noreferrer">{ __( 'WordPress.org', 'the-plus-addons-for-elementor-page-builder' ) }</a></td>
							<td className="nxt_compare__col is-pro"><a className="nx-link" href="https://store.posimyth.com/helpdesk-backend/#/" target="_blank" rel="noopener noreferrer">{ __( 'Premium Helpdesk', 'the-plus-addons-for-elementor-page-builder' ) }</a></td>
						</tr>
					</tbody>
				</table>

				<div className="nxt_compare__foot">
					<a className="nx-link" href="https://theplusaddons.com/free-vs-pro/?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings" target="_blank" rel="noopener noreferrer">{ __( 'View Detailed Comparison', 'the-plus-addons-for-elementor-page-builder' ) }</a>
					<div className="nxt_compare__cta">
						<span className="nx-badge nx-badge--sm nx-badge--success">{ __( '30 days Money-Back Guarantee', 'the-plus-addons-for-elementor-page-builder' ) }</span>
						<a className="nx-btn nx-btn--primary nx-btn--sm" href={ PRICING } target="_blank" rel="noopener noreferrer">{ __( 'Upgrade Now', 'the-plus-addons-for-elementor-page-builder' ) }</a>
					</div>
				</div>
			</div>
		</NxPage>
	);
};

export default UpgradeNow;
