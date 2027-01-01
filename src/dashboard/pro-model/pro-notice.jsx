import React from 'react';
import NxProNotice from '../../components/nx-pro-notice';

const ProNotice = ({ heading, setShowPopup }) => (
    <NxProNotice modal heading={heading} onClose={() => setShowPopup(false)} />
);
export default ProNotice;
