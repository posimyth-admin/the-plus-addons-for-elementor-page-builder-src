import React from 'react';
import { __ } from '@wordpress/i18n';
import NxUpsell, { NxUpsellDialog } from './nx-upsell';

const NxProNotice = ({ heading, description, plan, points, href, note, modal = false, onClose }) => {
    const offer = {
        title: heading || __('This widget is a PRO feature', 'the-plus-addons-for-elementor-page-builder'),
        description: description || __('Unlock every widget and the full template library, and keep everything you have already set up.', 'the-plus-addons-for-elementor-page-builder'),
        plan: plan || __('The Plus Addons for Elementor PRO', 'the-plus-addons-for-elementor-page-builder'),
        features: points || [
            __('Performance Optimized', 'the-plus-addons-for-elementor-page-builder'),
            __('120+ Elementor Widgets', 'the-plus-addons-for-elementor-page-builder'),
            __('1000+ Pre-made Starter Templates', 'the-plus-addons-for-elementor-page-builder'),
        ],
        ctaLabel: __('Upgrade Now', 'the-plus-addons-for-elementor-page-builder'),
        ctaHref: href || 'https://theplusaddons.com/pricing/?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings',
        ctaIcon: <img src={tpae_db_object.tpae_url + 'assets/svg/premium_icon.svg'} alt="" draggable={false} width="18" height="18" />,
        note: note || __("Use Code 'FIRST20' for FLAT 20%. (Offer applicable for 1st time only)", 'the-plus-addons-for-elementor-page-builder'),
    };
    return modal ? <NxUpsellDialog open onClose={onClose} {...offer} /> : <NxUpsell {...offer} />;
};
export default NxProNotice;
