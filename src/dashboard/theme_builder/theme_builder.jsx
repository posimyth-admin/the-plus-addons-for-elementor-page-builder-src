/**
 * Theme Builder, before Nexter Extension is active.
 *
 * The Theme Builder itself is Nexter Extension's, and once that plugin is
 * active it opens as its own full-window screen (admin.php?page=nxt_builder).
 * Until then this dashboard tab shows what it makes - the template types as
 * category tabs, "Build your first template" cards - with one action: Install
 * (or Activate) Nexter Extension, in the title bar and on every card.
 * Installing opens the real Theme Builder.
 */
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { __ } from '@wordpress/i18n';
import NxPage from '../../components/nx-page';
import NxButton from '../../components/nx-button';
import { NxTabs } from '../../components/nx-form';
import { Alert } from '../../components/nx-controls';
import { TYPES } from './types';
import './theme_builder.scss';

const adminUrl = () => window.location.href.split( '/admin.php' )[ 0 ] + '/';

/* Where the real Theme Builder lives once Nexter Extension is active. */
export const builderUrl = () => adminUrl() + 'admin.php?page=nxt_builder&tpae_from=dashboard';

export const nexterActive = () => 'active' === tpae_db_object?.nexter_ext_status;

/* Installed but switched off reads "Activate"; the same request does both. */
const installLabel = () => ( 'inactive' === tpae_db_object?.nexter_ext_status ? __( 'Activate Nexter Extension', 'the-plus-addons-for-elementor-page-builder' ) : __( 'Install & Activate Nexter Extension', 'the-plus-addons-for-elementor-page-builder' ) );

const StarterCard = ( { type, busy, onInstall } ) => (
	<article className="nx-card tpae_tb_card">
		<button type="button" className="tpae_tb_card__preview" onClick={ onInstall } disabled={ busy } aria-label={ `${ installLabel() }: ${ type.label }` }>
			<img src={ `${ tpae_db_object.tpae_url }includes/nxt-ext/assets/svg/${ type.img }` } alt="" />
			<span className="tpae_tb_card__edit">
				<span className="nx-btn nx-btn--primary nx-btn--sm"><span className="nx-btn__label">{ busy ? __( 'Please wait…', 'the-plus-addons-for-elementor-page-builder' ) : installLabel() }</span></span>
			</span>
		</button>
		<div className="tpae_tb_card__body">
			<span className="tpae_tb_card__name">{ type.label }</span>
			<p className="nx-caption">{ type.hint }</p>
		</div>
	</article>
);

const ThemeBuilder = () => {
	const [ active, setActive ] = useState( 'all' );
	const [ busy, setBusy ] = useState( false );
	const [ error, setError ] = useState( '' );

	/* An old link to this tab on a site that already has Nexter Extension. */
	useEffect( () => {
		if ( nexterActive() ) {
			window.location.href = builderUrl();
		}
	}, [] );

	const activeType = TYPES.find( ( t ) => t.key === active );

	/* The dashboard's own install request (tpae_plugin_install): installs the
	   plugin when it is missing, otherwise just activates it. */
	const install = async () => {
		if ( busy ) return;
		setBusy( true );
		setError( '' );

		const form = new FormData();
		form.append( 'action', 'tpae_dashboard_ajax_call' );
		form.append( 'type', 'tpae_plugin_install' );
		form.append( 'slug', 'nexter-extension' );
		form.append( 'name', 'nexter-extension' );
		form.append( 'nonce', tpae_db_object.nonce );

		try {
			const res = await axios.post( tpae_db_object.ajax_url, form );
			const body = res.data;

			/* A refused or failed request still arrives as HTTP 200 with
			   success:false, so the flag is what decides. */
			if ( ! body || ! body.success ) {
				throw new Error( ( body && ( body.message || body.data?.content ) ) || '' );
			}
			window.location.href = builderUrl();
		} catch ( e ) {
			setError( e && e.message ? e.message : __( 'Could not install Nexter Extension. Please try again.', 'the-plus-addons-for-elementor-page-builder' ) );
			setBusy( false );
		}
	};

	const tabs = [ { value: 'all', label: __( 'All templates', 'the-plus-addons-for-elementor-page-builder' ) }, ...TYPES.map( ( t ) => ( { value: t.key, label: t.navLabel || t.label } ) ) ];

	return (
		<NxPage
			className="tpae_tb_page"
			title={ __( 'Theme Builder', 'the-plus-addons-for-elementor-page-builder' ) }
			actions={ <NxButton variant="primary" size="sm" loading={ busy } onClick={ install }>{ installLabel() }</NxButton> }
			head={
				<div className="nxt_blocks_bar">
					<NxTabs
						variant="pill"
						className="nxt_cate_tabs"
						ariaLabel={ __( 'Template types', 'the-plus-addons-for-elementor-page-builder' ) }
						options={ tabs }
						value={ active }
						onChange={ ( value ) => { setActive( value ); document.querySelector( '.tpae_dash_inner_main_cover' )?.scrollTo( { top: 0 } ); } }
					/>
				</div>
			}
		>
			{ error && <Alert variant="danger">{ error }</Alert> }
			<div className="tpae_tb_intro">
				<h4 className="tpae_tb_intro__title">{ activeType ? activeType.plural : __( 'Build your first template', 'the-plus-addons-for-elementor-page-builder' ) }</h4>
				<p className="nx-caption">{ __( 'Pick what to design. Each template can show everywhere or only where its conditions match.', 'the-plus-addons-for-elementor-page-builder' ) }</p>
			</div>
			<div className="tpae_tb_grid">
				{ ( activeType ? [ activeType ] : TYPES ).map( ( t ) => (
					<StarterCard key={ t.key } type={ t } busy={ busy } onInstall={ install } />
				) ) }
			</div>
		</NxPage>
	);
};

export default ThemeBuilder;
