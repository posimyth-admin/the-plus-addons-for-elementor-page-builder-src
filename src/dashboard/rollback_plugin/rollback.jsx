import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import { __ } from '@wordpress/i18n';

import NxPage, { NxSection } from '../../components/nx-page';
import NxSelect from '../../components/nx-select';

/**
 * Compare two dot-separated version strings numerically, newest first.
 * Fixes the string-sort bug where 6.4.10–6.4.13 ordered below 6.4.2 / 6.4.9.
 */
const tpae_compare_versions = ( a, b ) => {
	const pa = String( a ).split( '.' );
	const pb = String( b ).split( '.' );
	const len = Math.max( pa.length, pb.length );
	for ( let i = 0; i < len; i++ ) {
		const na = parseInt( pa[ i ], 10 ) || 0;
		const nb = parseInt( pb[ i ], 10 ) || 0;
		if ( na !== nb ) return nb - na;
	}
	return 0;
};

const WarningIcon = () => (
	<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 9v4.5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" /><path d="M12 17h.01" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /><path d="M10.6 3.9 2.6 18a1.6 1.6 0 0 0 1.4 2.4h16a1.6 1.6 0 0 0 1.4-2.4l-8-14.1a1.6 1.6 0 0 0-2.8 0Z" stroke="currentColor" strokeWidth="1.6" /></svg>
);

const RollBack = ( props ) => {
	const nonce = tpae_db_object.nonce;
	const plugin_url = tpae_db_object.tpae_url;
	const ajax_url = tpae_db_object.ajax_url;
	const whiteLabel = props?.tpae_white_lable_data || {};

	const navigate = useNavigate();
	const [ versions, setVersions ] = useState( [] );
	const [ selectedVersion, setSelectedVersion ] = useState( '' );
	const [ loading, setLoading ] = useState( false );
	const [ rbError, setRbError ] = useState( '' );

	useEffect( () => {
		get_prev_versions();
	}, [] );

	useEffect( () => {
		if ( 'on' === props?.tpae_white_lable_data?.rollback_tab ) {
			navigate( '/' );
		}
	}, [ props?.tpae_white_lable_data?.rollback_tab ] );

	const get_prev_versions = async () => {
		const form = new FormData();
		form.append( 'action', 'tpae_dashboard_ajax_call' );
		form.append( 'nonce', nonce );
		form.append( 'type', 'tpae_prev_version' );
		form.append( 'version', 'L_THEPLUS_VERSION' );

		const response = await axios.post( ajax_url, form );
		const data = response.data;

		if ( Array.isArray( data ) ) {
			const sorted = [ ...data ].sort( tpae_compare_versions );
			setVersions( sorted );
			/* The newest previous release is the one people roll back to. */
			setSelectedVersion( ( current ) => current || sorted[ 0 ] || '' );
		}
	};

	const rollback = async () => {
		if ( ! selectedVersion ) return;

		if ( ! window.confirm( __( 'Are you sure you want to reinstall the previous version?', 'the-plus-addons-for-elementor-page-builder' ) ) ) {
			return;
		}

		setRbError( '' );
		setLoading( true );

		const form = new FormData();
		form.append( 'action', 'tpae_dashboard_ajax_call' );
		form.append( 'nonce', nonce );
		form.append( 'type', 'tpae_rollback_check' );
		form.append( 'version', `${ selectedVersion }` );

		try {
			const response = await axios.post( ajax_url, form );

			if ( response?.data?.success ) {
				/* Rollback succeeded - reload to load the reinstalled version.
				   The button stays busy while the page unloads. */
				window.location.reload();
				return;
			}

			/* The server reported a failure - say so rather than reloading. */
			setRbError( response?.data?.description || __( 'Rollback failed. Please try again.', 'the-plus-addons-for-elementor-page-builder' ) );
		} catch ( e ) {
			setRbError( __( 'Rollback request failed. Check your connection and try again.', 'the-plus-addons-for-elementor-page-builder' ) );
		}

		setLoading( false );
	};

	return (
		<NxPage narrow title={ __( 'Rollback Plugin', 'the-plus-addons-for-elementor-page-builder' ) }>
			<NxSection
				title={ __( 'Roll back to an earlier version', 'the-plus-addons-for-elementor-page-builder' ) }
				description={ __( 'If an update causes a problem, reinstall a previous release of the FREE plugin.', 'the-plus-addons-for-elementor-page-builder' ) }
			>
				<div className="nx-alert nx-alert--warning" role="status">
					<span className="nx-alert__icon" aria-hidden="true"><WarningIcon /></span>
					<div className="nx-alert__body">
						{ __( 'Warning: Please backup your database before making the rollback.', 'the-plus-addons-for-elementor-page-builder' ) }
					</div>
				</div>

				{ rbError &&
					<div className="nx-alert nx-alert--danger" role="alert">
						<span className="nx-alert__icon" aria-hidden="true"><WarningIcon /></span>
						<div className="nx-alert__body">{ rbError }</div>
					</div>
				}

				<ul className="nxt_card nxt_list">
					<li className="nxt_list__row nxt_rollback">
						{ /* White label: the customer's logo and name, never TPAE's. */ }
						{ ( whiteLabel.tp_plus_logo || ! whiteLabel.tp_plugin_name ) &&
							<img src={ whiteLabel.tp_plus_logo || plugin_url + 'assets/images/products/tpae-product-logo.png' } draggable={ false } className="nxt_product__logo" alt="" />
						}
						<div className="nxt_product__text">
							<h4 className="nxt_product__name">{ whiteLabel.tp_plugin_name || __( 'The Plus Addons for Elementor', 'the-plus-addons-for-elementor-page-builder' ) }</h4>
							<p className="nxt_product__desc">{ __( 'FREE Version', 'the-plus-addons-for-elementor-page-builder' ) }</p>
						</div>
						<div className="nxt_rollback_row">
							<NxSelect
								className="nxt_rollback_select"
								options={ versions.map( ( v ) => ( { label: v, value: v } ) ) }
								value={ selectedVersion }
								onChange={ setSelectedVersion }
								placeholder={ __( 'Select version', 'the-plus-addons-for-elementor-page-builder' ) }
								ariaLabel={ __( 'The Plus Addons version', 'the-plus-addons-for-elementor-page-builder' ) }
								disabled={ loading || ! versions.length }
							/>
							<button
								type="button"
								className={ 'nx-btn nx-btn--secondary nx-btn--sm' + ( loading ? ' nx-btn--loading' : '' ) }
								onClick={ rollback }
								disabled={ ! selectedVersion || loading }
							>
								{ loading ? __( 'Rolling back…', 'the-plus-addons-for-elementor-page-builder' ) : __( 'Rollback', 'the-plus-addons-for-elementor-page-builder' ) }
							</button>
						</div>
					</li>
				</ul>
			</NxSection>
		</NxPage>
	);
};

const get_redux = ( state ) => ( {
	tpae_white_lable_data: state.White_label.white_lable_rx,
} );

export default connect( get_redux )( RollBack );
