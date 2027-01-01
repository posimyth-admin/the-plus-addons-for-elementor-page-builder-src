/**
 * The design system's switch.
 *
 * Was declared inline in the Blocks page; every other screen reached for the
 * package's Toggle, which ships its own track and thumb. One definition, so a
 * switch is the same control wherever it appears.
 *
 * `size` takes the design system's own modifiers: 'sm', 'lg', or the default.
 *
 * `trackChildren` and `onTrackClick` are TPAE's: a locked PRO row draws a
 * padlock on the track and opens the upgrade notice when it is pressed.
 */
import React from 'react';

const NxSwitch = ( { checked, onChange, disabled = false, label, size, trackChildren, onTrackClick, className = '', ...rest } ) => (
	<label className={ `nx-switch${ size ? ` nx-switch--${ size }` : '' } ${ className }`.trim() }>
		<input
			type="checkbox"
			checked={ !! checked }
			disabled={ disabled }
			onChange={ ( e ) => onChange && onChange( e.target.checked, e ) }
			aria-label={ label }
			{ ...rest }
		/>
		<span className="nx-switch__track" onClick={ onTrackClick }>{ trackChildren }</span>
	</label>
);

export default NxSwitch;
