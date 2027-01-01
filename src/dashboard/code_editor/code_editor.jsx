import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AceEditor from 'react-ace-builds';
import 'ace-builds/src-noconflict/mode-css';
import 'ace-builds/src-noconflict/theme-twilight';
import 'ace-builds/src-noconflict/mode-javascript';
import { connect } from 'react-redux';
import { __ } from '@wordpress/i18n';

import NxPage, { NxSection } from '../../components/nx-page';
import NxUpsell from '../../components/nx-upsell';
import { NxToasts, useNxToasts } from '../../components/nx-toast';
import { custom_code_a_rx } from '../../redux/action';

const PRICING = 'https://theplusaddons.com/pricing/?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings';

const Custom_CSS_JS = ( props ) => {
	const tpae_css = props.tpae_custom_data.theplus_custom_css_editor;
	const tpae_js = props.tpae_custom_data.theplus_custom_js_editor;

	const [ customCSS, setCustomCSS ] = useState( '' );
	const [ customJS, setCustomJS ] = useState( '' );
	const [ saving, setSaving ] = useState( false );
	/* 'edit': Pro handles adding and editing. 'legacy': code saved before 6.6.6 keeps loading
	   and can be removed, but the free plugin cannot add or edit it. 'none': nothing saved. */
	const [ mode, setMode ] = useState( tpae_db_object?.custom_code_mode || 'none' );
	const editable = 'edit' === mode;
	/* Until the site's data is in, the editors would hold empty code, and a
	   save would store it over the real CSS and JS. */
	const loaded = !! props.tpae_dashboard_data?.success;

	const toasts = useNxToasts();

	useEffect( () => {
		setCustomCSS( tpae_css );
		setCustomJS( tpae_js );
	}, [ tpae_css, tpae_js ] );

	const handleRemove = async () => {
		if ( ! loaded ) return;
		if ( ! window.confirm( __( 'Remove the saved custom CSS & JS? It will stop loading on your site, and the free plugin cannot add it back.', 'the-plus-addons-for-elementor-page-builder' ) ) ) return;

		const form = new FormData();
		form.append( 'action', 'tpae_dashboard_ajax_call' );
		form.append( 'nonce', tpae_db_object.nonce );
		form.append( 'type', 'tpae_clear_custom_css_js' );

		setSaving( true );
		try {
			const response = await axios.post( tpae_db_object.ajax_url, form );
			if ( response?.data?.success ) {
				props.tpae_set_custom_data( response.data.data || {} );
				tpae_db_object.custom_code_mode = 'none';
				setMode( 'none' );
				toasts.push( { tone: 'success', title: __( 'Removed', 'the-plus-addons-for-elementor-page-builder' ) } );
			} else {
				toasts.push( { tone: 'error', title: __( 'That did not work. Please try again.', 'the-plus-addons-for-elementor-page-builder' ) } );
			}
		} catch ( error ) {
			toasts.push( { tone: 'error', title: __( 'That did not work. Please try again.', 'the-plus-addons-for-elementor-page-builder' ) } );
		} finally {
			setSaving( false );
		}
	};

	const handleSaveSettings = async () => {
		if ( ! loaded || ! editable ) return;
		const form = new FormData();
		form.append( 'action', 'tpae_dashboard_ajax_call' );
		form.append( 'nonce', tpae_db_object.nonce );
		form.append( 'type', 'tpae_set_custom_css_js' );
		form.append( 'method', 'POST' );
		form.append( 'new_code', JSON.stringify( { css: customCSS, js: customJS } ) );

		setSaving( true );
		try {
			const response = await axios.post( tpae_db_object.ajax_url, form );
			/* A refused save still answers 200, with success false. */
			if ( false === response?.data?.success ) {
				toasts.push( { tone: 'error', title: response.data.message || __( 'That did not work. Please try again.', 'the-plus-addons-for-elementor-page-builder' ) } );
			} else if ( 200 === response.status ) {
				toasts.push( { tone: 'success', title: __( 'Saved', 'the-plus-addons-for-elementor-page-builder' ) } );
			}
		} catch ( error ) {
			toasts.push( { tone: 'error', title: __( 'That did not work. Please try again.', 'the-plus-addons-for-elementor-page-builder' ) } );
		} finally {
			setSaving( false );
		}
	};

	/* The editor draws its own chrome, so it is given no border of its own -
	   the card around it is the frame. Height and font stay inline because Ace
	   reads them as options rather than as CSS. */
	const editorOptions = {
		enableBasicAutocompletion: false,
		enableLiveAutocompletion: false,
		enableSnippets: false,
		showLineNumbers: true,
		tabSize: 2,
		useWorker: false,
	};

	const editorStyle = { width: '100%', height: '320px', resize: 'none' };

	// Ace types into a hidden textarea of its own, which has no label otherwise.
	const labelEditor = ( label ) => ( editor ) => editor.textInput.getElement().setAttribute( 'aria-label', label );

	/* Pro is active but does not provide the editor yet (an older Pro): ask for a Pro update
	   instead of offering an upgrade the site already has. */
	const proNeedsUpdate = '1' == tpae_db_object?.tpae_pro;

	const upsell = (
		<NxUpsell
			title={ __( 'Custom CSS & JS is a PRO feature', 'the-plus-addons-for-elementor-page-builder' ) }
			description={ __( 'Add site-wide CSS and JavaScript from the dashboard with The Plus Addons PRO. For CSS you can also use Appearance > Customize > Additional CSS.', 'the-plus-addons-for-elementor-page-builder' ) }
			plan={ __( 'The Plus Addons for Elementor PRO', 'the-plus-addons-for-elementor-page-builder' ) }
			ctaLabel={ __( 'Upgrade Now', 'the-plus-addons-for-elementor-page-builder' ) }
			ctaHref={ PRICING }
			ctaIcon={ <img src={ tpae_db_object.tpae_url + 'assets/svg/premium_icon.svg' } alt="" draggable={ false } width={ 18 } height={ 18 } /> }
		/>
	);

	if ( 'none' === mode ) {
		return (
			<NxPage title={ __( 'Custom CSS & JS', 'the-plus-addons-for-elementor-page-builder' ) }>
				{ upsell }
				<NxToasts items={ toasts.items } dismiss={ toasts.dismiss } />
			</NxPage>
		);
	}

	const readOnlyOptions = { ...editorOptions, readOnly: true, highlightActiveLine: false };

	return (
		<NxPage
			title={ __( 'Custom CSS & JS', 'the-plus-addons-for-elementor-page-builder' ) }
			actions={ editable
				? <button type="button" className="nx-btn nx-btn--primary nx-btn--sm" onClick={ handleSaveSettings } disabled={ saving || ! loaded }>
					{ saving ? __( 'Saving…', 'the-plus-addons-for-elementor-page-builder' ) : __( 'Save settings', 'the-plus-addons-for-elementor-page-builder' ) }
				</button>
				: <button type="button" className="nx-btn nx-btn--danger nx-btn--sm" onClick={ handleRemove } disabled={ saving || ! loaded }>
					{ saving ? __( 'Removing…', 'the-plus-addons-for-elementor-page-builder' ) : __( 'Remove saved code', 'the-plus-addons-for-elementor-page-builder' ) }
				</button>
			}
		>
			{ ! editable &&
				<NxSection
					title={ proNeedsUpdate
						? __( 'Update The Plus Addons PRO to edit this code', 'the-plus-addons-for-elementor-page-builder' )
						: __( 'Editing custom CSS & JS is now a PRO feature', 'the-plus-addons-for-elementor-page-builder' ) }
					description={ __( 'The code you saved earlier still loads on your site, exactly as before. You can view it below or remove it. For CSS you can also use Appearance > Customize > Additional CSS.', 'the-plus-addons-for-elementor-page-builder' ) }
				>
					<a
						className="nx-btn nx-btn--secondary nx-btn--sm"
						href={ proNeedsUpdate ? ( tpae_db_object?.ajax_url || '' ).replace( 'admin-ajax.php', 'plugins.php' ) : PRICING }
						target="_blank"
						rel="noopener noreferrer"
					>
						{ proNeedsUpdate
							? __( 'Go to Plugins', 'the-plus-addons-for-elementor-page-builder' )
							: __( 'Get The Plus Addons PRO', 'the-plus-addons-for-elementor-page-builder' ) }
					</a>
				</NxSection>
			}
			<NxSection
				title={ __( 'Custom CSS', 'the-plus-addons-for-elementor-page-builder' ) }
				description={ editable ? __( 'Styles added here load on every page of your site.', 'the-plus-addons-for-elementor-page-builder' ) : __( 'Saved earlier. Still loads on every page of your site (read-only).', 'the-plus-addons-for-elementor-page-builder' ) }
			>
				<div className="nxt_card nxt_code_card">
					{ loaded
						? <AceEditor
							mode="css"
							theme="twilight"
							className="nxt_code_editor"
							onChange={ editable ? setCustomCSS : undefined }
							readOnly={ ! editable }
							onLoad={ labelEditor( __( 'Custom CSS', 'the-plus-addons-for-elementor-page-builder' ) ) }
							fontSize={ 14 }
							showPrintMargin={ false }
							showGutter={ true }
							value={ customCSS }
							setOptions={ editable ? editorOptions : readOnlyOptions }
							style={ editorStyle }
						/>
						: <div className="nx-skeleton nxt_code_skel" aria-hidden="true" /> }
				</div>
			</NxSection>

			<NxSection
				title={ __( 'Custom JS', 'the-plus-addons-for-elementor-page-builder' ) }
				description={ editable ? __( 'Scripts added here run on every page of your site.', 'the-plus-addons-for-elementor-page-builder' ) : __( 'Saved earlier. Still runs on every page of your site (read-only).', 'the-plus-addons-for-elementor-page-builder' ) }
			>
				<div className="nxt_card nxt_code_card">
					{ loaded
						? <AceEditor
							mode="javascript"
							theme="twilight"
							className="nxt_code_editor"
							onChange={ editable ? setCustomJS : undefined }
							readOnly={ ! editable }
							onLoad={ labelEditor( __( 'Custom JS', 'the-plus-addons-for-elementor-page-builder' ) ) }
							fontSize={ 14 }
							showPrintMargin={ false }
							showGutter={ true }
							value={ customJS }
							setOptions={ editable ? editorOptions : readOnlyOptions }
							style={ editorStyle }
						/>
						: <div className="nx-skeleton nxt_code_skel" aria-hidden="true" /> }
				</div>
			</NxSection>

			<NxToasts items={ toasts.items } dismiss={ toasts.dismiss } />
		</NxPage>
	);
};

const get_redux = ( state ) => ( {
	tpae_custom_data: state.Custom_code.custom_code_rx,
	tpae_dashboard_data: state.Dashboard_data.db_rx,
} );

const set_redux = ( dispatch ) => ( {
	tpae_set_custom_data: ( data ) => dispatch( custom_code_a_rx( data ) ),
} );

export default connect( get_redux, set_redux )( Custom_CSS_JS );
