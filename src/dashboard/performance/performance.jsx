import React, { useState } from 'react';
import axios from 'axios';
import { connect } from 'react-redux';
import { __, sprintf } from '@wordpress/i18n';

import NxPage, { NxSection } from '../../components/nx-page';
import NxSelect from '../../components/nx-select';
import { NxSkelText } from '../../components/nx-feedback';
import { NxToasts, useNxToasts } from '../../components/nx-toast';
import { performance_a_rx } from '../../redux/action';

const Performance = ( props ) => {
	const nonce = tpae_db_object.nonce;
	const ajax_url = tpae_db_object.ajax_url;

	const toasts = useNxToasts();
	const [ purging, setPurging ] = useState( false );

	const method = props?.tpae_performance?.plus_cache_option;
	/* The store starts on "external", so until the site's data is in, a site
	   on the other method would be shown the wrong one. */
	const loaded = !! props.tpae_dashboard_data?.success;

	const methods = [
		{ label: __( 'Smart Optimised (Recommended)', 'the-plus-addons-for-elementor-page-builder' ), value: 'external' },
		{ label: __( 'On Demand Assets', 'the-plus-addons-for-elementor-page-builder' ), value: 'separate' },
	];

	const setMethod = async ( value ) => {
		const final_array = { plus_cache_option: value };

		props.tpae_set_performances( final_array );

		const form = new FormData();
		form.append( 'action', 'tpae_dashboard_ajax_call' );
		form.append( 'nonce', nonce );
		form.append( 'type', 'tpae_performance_manage' );
		form.append( 'performance_option', JSON.stringify( final_array ) );

		try {
			await axios.post( ajax_url, form );
			toasts.push( { tone: 'success', title: __( 'Saved', 'the-plus-addons-for-elementor-page-builder' ) } );
		} catch ( error ) {
			toasts.push( { tone: 'error', title: __( 'That did not work. Please try again.', 'the-plus-addons-for-elementor-page-builder' ) } );
		}
	};

	const purgeAssets = async () => {
		if ( ! window.confirm( __( 'Are you sure you want to remove all cached files? It will remove all cached JS and CSS files from your server. It will generate automatically on your next visit of page.', 'the-plus-addons-for-elementor-page-builder' ) ) ) {
			return;
		}

		const form = new FormData();
		form.append( 'action', 'tpae_smart_perf_clear_cache' );
		form.append( 'security', tpae_db_object.tpae_nonce_old );

		setPurging( true );
		try {
			const response = await axios.post( ajax_url, form );
			if ( response.data ) {
				toasts.push( { tone: 'success', title: __( 'All assets purged', 'the-plus-addons-for-elementor-page-builder' ) } );
			}
		} catch ( error ) {
			toasts.push( { tone: 'error', title: __( 'That did not work. Please try again.', 'the-plus-addons-for-elementor-page-builder' ) } );
		} finally {
			setPurging( false );
		}
	};

	return (
		<NxPage narrow title={ __( 'Performance', 'the-plus-addons-for-elementor-page-builder' ) }>
			<NxSection
				title={ __( 'Asset Manager', 'the-plus-addons-for-elementor-page-builder' ) }
				description={ tpae_db_object?.tpae_whitelabel?.tp_plugin_name
					/* translators: %s: White Label plugin name. */
					? sprintf( __( 'How %s combines and serves the CSS and JS its widgets need.', 'the-plus-addons-for-elementor-page-builder' ), tpae_db_object.tpae_whitelabel.tp_plugin_name )
					: __( 'How The Plus Addons combines and serves the CSS and JS its widgets need.', 'the-plus-addons-for-elementor-page-builder' ) }
				actions={ loaded && 'external' === method && (
					<button
						type="button"
						className="nx-btn nx-btn--secondary nx-btn--sm"
						onClick={ purgeAssets }
						disabled={ purging }
					>
						{ purging ? __( 'Purging…', 'the-plus-addons-for-elementor-page-builder' ) : __( 'Purge all assets', 'the-plus-addons-for-elementor-page-builder' ) }
					</button>
				) }
			>
				<div className="nxt_card nxt_panel_card">
					{ loaded
						? <>
							<NxSelect
								className="nxt_asset_method"
								placeholder={ __( 'Select cache method', 'the-plus-addons-for-elementor-page-builder' ) }
								ariaLabel={ __( 'Cache method', 'the-plus-addons-for-elementor-page-builder' ) }
								options={ methods }
								value={ method }
								onChange={ setMethod }
							/>

							<p className="nxt_card__note">
								{ 'external' === method
									? __( 'In "Smart Optimised" method of caching, We use detect widgets used in each page, combine and minify all JS and CSS of page in two separate files for the best possible performance with least possible requests. All Cache stored at "SiteURL/wp-content/uploads/theplus-addons/".', 'the-plus-addons-for-elementor-page-builder' )
									: __( 'In "On Demand Assets" method, We detect widgets used in page and based on that all assets of those widgets loaded in each page. It will have more requests compare to our recommended method but If you are having any complex cache plugin or server caching, You may choose this method.', 'the-plus-addons-for-elementor-page-builder' )
								}
							</p>
						</>
						: <>
							<div className="nx-skeleton nxt_asset_skel_select" aria-hidden="true" />
							<p className="nxt_card__note"><NxSkelText w="100%" /><br /><NxSkelText w="100%" /><br /><NxSkelText w="40%" /></p>
						</> }
				</div>
			</NxSection>

			<NxToasts items={ toasts.items } dismiss={ toasts.dismiss } />
		</NxPage>
	);
};

const get_redux = ( state ) => ( {
	tpae_performance: state.Performance_data.performance_rx,
	tpae_dashboard_data: state.Dashboard_data.db_rx,
} );

const set_redux = ( dispatch ) => ( {
	tpae_set_performances: ( data ) => dispatch( performance_a_rx( data ) ),
} );

export default connect( get_redux, set_redux )( Performance );
