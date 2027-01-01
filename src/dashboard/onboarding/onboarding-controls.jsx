import React from 'react';
export const Accordion = ( { items = [], defaultOpen, className = '' } ) => {
	const [ open, setOpen ] = React.useState( defaultOpen ?? null );

	return (
		<div className={ `nx-accordion ${ className }`.trim() }>
			{ items.map( ( item, i ) => {
				const id = item.id ?? i;
				const isOpen = open === id;

				return (
					<div className="nx-accordion__item" key={ id }>
						<button
							type="button"
							className="nx-accordion__trigger"
							aria-expanded={ isOpen }
							onClick={ () => setOpen( isOpen ? null : id ) }
						>
							{ item.title }
							<span className="nx-accordion__chev">
								<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
									<path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
								</svg>
							</span>
						</button>
						<div className="nx-accordion__panel">
							<div className="nx-accordion__panel-inner">
								<div className="nx-accordion__panel-body">{ item.content }</div>
							</div>
						</div>
					</div>
				);
			} ) }
		</div>
	);
};



const FEATURE_TICK = (
	<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
		<path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);


export const FeatureList = ( { items = [], icon, columns = 1, className = '' } ) => (
	<ul
		className={ `nxt_features ${ className }`.trim() }
		style={ columns > 1 ? { '--nxt-features-cols': columns } : undefined }
	>
		{ items.map( ( item, i ) => (
			<li className="nxt_features__item" key={ i }>
				<span className="nxt_features__tick">{ icon || FEATURE_TICK }</span>
				<span>{ item }</span>
			</li>
		) ) }
	</ul>
);
