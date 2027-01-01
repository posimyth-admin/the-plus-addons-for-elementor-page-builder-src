
import React, { useEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import { __ } from '@wordpress/i18n';
import { NxIcon } from './nx-ui-icons';


const UpsellCard = ( { titleId, title, description, plan, features = [], ctaLabel, ctaHref, ctaIcon, note, onClose } ) => (
	<section className="nx-modal nxt_upsell__card" role="region" aria-labelledby={ titleId }>
		<div className="nx-modal__header nxt_upsell__head">
			<span className="nx-badge nx-badge--primary nxt_upsell__badge">
				<NxIcon.lock size={ 14 } />
				{ __( 'PRO', 'the-plus-addons-for-elementor-page-builder' ) }
			</span>
			<h3 className="nx-modal__title" id={ titleId }>{ title }</h3>
			{ description && <p className="nxt_upsell__desc">{ description }</p> }

			{ onClose &&
				<button
					type="button"
					className="nx-iconbtn nx-iconbtn--sm nxt_upsell__close"
					onClick={ onClose }
					aria-label={ __( 'Close', 'the-plus-addons-for-elementor-page-builder' ) }
				>
					<NxIcon.x size={ 16 } />
				</button>
			}
		</div>

		<div className="nx-modal__body nxt_upsell__body">
			{ ( plan || features.length > 0 ) &&
				<div className="nxt_upsell__plan">
					{ plan && <p className="nxt_upsell__plan-name">{ plan }</p> }
					{ features.length > 0 &&
						<ul className="nxt_upsell__list">
							{ features.map( ( item ) => (
								<li key={ item } className="nxt_upsell__item">
									<NxIcon.check size={ 16 } />
									{ item }
								</li>
							) ) }
						</ul>
					}
				</div>
			}

			<a className="nx-btn nx-btn--primary nx-btn--block" href={ ctaHref } target="_blank" rel="noopener noreferrer">
				{ ctaIcon }
				<span className="nx-btn__label">{ ctaLabel || __( 'Upgrade Now', 'the-plus-addons-for-elementor-page-builder' ) }</span>
			</a>

			{ note && <p className="nxt_upsell__note">{ note }</p> }
		</div>
	</section>
);

const NxUpsell = ( props ) => {
	const titleId = useId();

	return (
		<div className="nxt_upsell">
			<UpsellCard { ...props } titleId={ titleId } />
		</div>
	);
};


export const NxUpsellDialog = ( { open, onClose, ...rest } ) => {
	const titleId = useId();

	useEffect( () => {
		if ( ! open || ! onClose ) return undefined;
		const onKey = ( e ) => {
			if ( 'Escape' === e.key ) onClose();
		};
		document.addEventListener( 'keydown', onKey );
		return () => document.removeEventListener( 'keydown', onKey );
	}, [ open, onClose ] );

	if ( ! open ) return null;


	return createPortal(
		<div className="tpae-ds">
			<div
				className="nxt_upsell nxt_upsell--dialog"
				role="dialog"
				aria-modal="true"
				aria-labelledby={ titleId }
				onMouseDown={ ( e ) => {
					if ( onClose && e.target === e.currentTarget ) onClose();
				} }
			>
				<UpsellCard { ...rest } titleId={ titleId } onClose={ onClose } />
			</div>
		</div>,
		document.body
	);
};

export default NxUpsell;
