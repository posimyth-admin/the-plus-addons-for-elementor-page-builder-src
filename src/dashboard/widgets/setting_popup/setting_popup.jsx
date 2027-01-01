import { NxPanelFooter } from '../../../components/nx-side-panel';
import { NxSegmented, NxField } from '../../../components/nx-form';
import { NxPanelGroup } from '../../../components/nx-panel';
import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import { __ } from '@wordpress/i18n';
import axios from 'axios';
import { widgets_setting_a_rx } from '../../../redux/action';




const SettingPopup = (props) => {

    var plugin_url = tpae_db_object.tpae_url;
    var nonce = tpae_db_object.nonce;
    var ajax_url = tpae_db_object.ajax_url;

    const { setisPopupVisible } = props;
    const [SettingTab, setSettingTab] = useState('google');
    const [BtnLoader, setBtnLoader] = useState(false);

    const [formData, setFormData] = useState({
        google_site_key: '',
        google_secret_key: '',
        cloudflare_site_key: '',
        cloudflare_secret_key: '',
        active_tab: '',
    });

    useEffect(() => {
        const tpForm = props?.tp_widgets_setting?.tp_plus_form;

        if (tpForm && typeof tpForm === 'object') {
            setFormData(tpForm);
            setSettingTab(tpForm.active_tab ? tpForm.active_tab : 'google');
        }
    }, [props?.tp_widgets_setting?.tp_plus_form]);



    const handleInputChange = (e) => {

        const { id, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    const tp_select_tab = (tab) => {
        setSettingTab(tab);
        setFormData((prev) => ({
            ...prev,
            active_tab: tab,
        }));
    };

    const removeUrlParam = (param) => {
        const url = new URL(window.location.href);
        url.searchParams.delete(param);
        window.history.replaceState({}, "", url.toString());
    };

    const heandleClick = async () => {

        setBtnLoader(true)
        removeUrlParam("open_setting")

        let newData = { ...props.tp_widgets_setting, ['tp_plus_form']: { ...props.tp_widgets_setting['tp_plus_form'], ...formData } };

        let form = new FormData();
        form.append('action', 'tpae_dashboard_ajax_call');
        form.append('nonce', nonce);
        form.append('type', 'tpae_widgets_setting_data');
        form.append('tp_widgets_setting', JSON.stringify(newData));

        var response = await axios.post(ajax_url, form);

        if (response.data.success) {

            props.tpae_set_widgets_setting(newData);

            setisPopupVisible(false);
            setBtnLoader(false);

        }

    }

    /* The two providers share one form: pick the provider, then its keys,
       then where to get them - in one card, as Nexter's CAPTCHA panel does. */
    const PROVIDERS = {
        google: { site: 'google_site_key', secret: 'google_secret_key', name: __('Google reCAPTCHA', 'the-plus-addons-for-elementor-page-builder'), href: 'https://www.google.com/recaptcha/admin/create#list' },
        cloudflare: { site: 'cloudflare_site_key', secret: 'cloudflare_secret_key', name: __('Cloudflare Turnstile', 'the-plus-addons-for-elementor-page-builder'), href: 'https://www.cloudflare.com/en-in/application-services/products/turnstile/' },
    };

    const tp_plus_form = () => {
        const provider = PROVIDERS[SettingTab] || PROVIDERS.google;

        return (
            <div className="nxt_panel_stack">
                <NxSegmented ariaLabel={__('CAPTCHA provider', 'the-plus-addons-for-elementor-page-builder')} options={[{ value: 'google', label: __('Google reCAPTCHA v3', 'the-plus-addons-for-elementor-page-builder') }, { value: 'cloudflare', label: __('Cloudflare Turnstile', 'the-plus-addons-for-elementor-page-builder') }]} value={SettingTab} onChange={tp_select_tab} />

                <NxPanelGroup>
                    <NxField label={__('Site Key', 'the-plus-addons-for-elementor-page-builder')} htmlFor={provider.site}>
                        <input className="nx-input" id={provider.site} type="text" placeholder={__('Please Enter Site Key', 'the-plus-addons-for-elementor-page-builder')} value={formData?.[provider.site] || ''} onChange={handleInputChange} />
                    </NxField>
                    <NxField label={__('Secret Key', 'the-plus-addons-for-elementor-page-builder')} htmlFor={provider.secret}>
                        <input className="nx-input" id={provider.secret} type="text" placeholder={__('Please Enter Secret Key', 'the-plus-addons-for-elementor-page-builder')} value={formData?.[provider.secret] || ''} onChange={handleInputChange} />
                    </NxField>
                    <p className="nx-caption tpae_panel_hint">
                        {__('Generate the Site Key and Secret Key from', 'the-plus-addons-for-elementor-page-builder')}{' '}
                        <a className="nx-link" target="_blank" rel="noopener noreferrer" href={provider.href}>{provider.name}</a>
                    </p>
                </NxPanelGroup>

                <NxPanelFooter>
                    <div className="nxt_panel__actions">
                        <span />
                        <button type="button" className={'nx-btn nx-btn--primary nx-btn--sm' + (BtnLoader ? ' nx-btn--loading' : '')} disabled={BtnLoader} onClick={heandleClick}>{BtnLoader ? __('Saving…', 'the-plus-addons-for-elementor-page-builder') : __('Save', 'the-plus-addons-for-elementor-page-builder')}</button>
                    </div>
                </NxPanelFooter>
            </div>
        );
    }

    return (
        tp_plus_form()
    );
}

const get_redux = state => ({
    tp_widgets_setting: state.tpae_check_widgets_setting.tpae_widget_setting_rx,
})

const set_redux = dispatch => ({
    tpae_set_widgets_setting: data => dispatch(widgets_setting_a_rx(data)),
})

export default connect(get_redux, set_redux)(SettingPopup);