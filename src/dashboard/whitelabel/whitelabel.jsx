import { NxTabs } from '../../components/nx-form';
import { Checkbox, Field, Input, Textarea } from '../../components/nx-controls';
import NxUpsell from '../../components/nx-upsell';
import NxPage from '../../components/nx-page';
import { NxSkelText } from '../../components/nx-feedback';
import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { __ } from '@wordpress/i18n';
import { white_lable_a_rx } from '../../redux/action';

const Whitelabel = (props) => {
    var tpae_pro = tpae_db_object.tpae_pro;
    var nonce = tpae_db_object.nonce;
    var ajax_url = tpae_db_object.ajax_url;

    const Navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('pro');
    const [saving, setSaving] = useState(false);
    const [license_status, setlicense_status] = useState(false);
    const [whitelable_data, setwhitelable_data] = useState({});

    const check_box = [
        { text: __('Hide all Help Links?', 'the-plus-addons-for-elementor-page-builder'), key: 'help_link' },
        { text: __('Hide all Plugin Updates related News?', 'the-plus-addons-for-elementor-page-builder'), key: 'plugin_news' },
        { text: __('Hide Our Recommended plugin Ads?', 'the-plus-addons-for-elementor-page-builder'), key: 'plugin_ads' },
        { text: __('Hide Starter Templates Tab?', 'the-plus-addons-for-elementor-page-builder'), key: 'template_tab' },
        { text: __('Hide Licence Key Tab?', 'the-plus-addons-for-elementor-page-builder'), key: 'licence_tab' },
        { text: __('Hide Plugin RollBack Tab?', 'the-plus-addons-for-elementor-page-builder'), key: 'rollback_tab' },
    ]

    useEffect(() => {
        setwhitelable_data(props.tpae_white_lable_data || '');
        setlicense_status(props.tpae_license_data?.license || false);

        if (props?.tpae_white_lable_data?.tp_white_label_hidden == 'on') {
            Navigate('/');
        }

    }, [props.tpae_white_lable_data, props.tpae_license_data]);

    const Save_button = async () => {
        setSaving(true);

        let form = new FormData();
        form.append('action', 'tpae_dashboard_ajax_call');
        form.append('type', 'set_whitelabel');
        form.append('nonce', nonce);
        form.append('whitelable_data', JSON.stringify(whitelable_data));

        var response = await axios.post(ajax_url, form);

        if (response.data.success) {
            window.location.reload();
            return;
        }
        setSaving(false);
    };

    const handleEventChange = (value, type) => {

        let new_data = Object.assign({}, whitelable_data, { [type]: value })
        setwhitelable_data(new_data)
    };

    /* The form is the Pro plugin's, and only once its licence is active. */
    const locked = '0' == tpae_pro || ('1' == tpae_pro && license_status === false);

    const OpenMediaUploader = () => {
        const frame = wp.media({
            title: __('Select or Upload Media', 'the-plus-addons-for-elementor-page-builder'),
            button: {
                text: __('Use this media', 'the-plus-addons-for-elementor-page-builder'),
            },
            multiple: false,
            library: {
                type: 'image',
            },
        });

        frame.on('select', () => {
            const attachment = frame.state().get('selection').first().toJSON();
            if (attachment.type == 'image') {
                handleEventChange(attachment.url, 'tp_plus_logo');
            } else {
                let html = document.querySelector('.tpae_select_img_txt');
                if (html) {
                    html.style.color = 'red';
                    setTimeout(() => {
                        html.style.color = '';
                    }, 3000);
                }
            }
        });
        frame.open();
    };

    const Reset_form = async () => {

        if (!confirm(__("Are you sure you want to Reset this Form Data?", 'the-plus-addons-for-elementor-page-builder'))) {
            return;
        }

        let form = new FormData();
        form.append('action', 'tpae_dashboard_ajax_call');
        form.append('type', 'tpae_wp_option_manage');
        form.append('key', 'theplus_white_label');
        form.append('operation', 'delete');
        form.append('nonce', nonce);

        var response = await axios.post(ajax_url, form);
        if (response) {
            setwhitelable_data('');
            window.location.reload();
        }
    }

    const RemoveImg = () => {
        let new_data = Object.assign({}, whitelable_data, { 'tp_plus_logo': '' });
        setwhitelable_data(new_data)
    }

    const value = (key) => whitelable_data?.[key] || '';

    const text = (key, label, placeholder) => (
        <Field label={label} htmlFor={'tpae-wl-' + key} key={key}>
            <Input id={'tpae-wl-' + key} type="text" placeholder={placeholder} value={value(key)} onChange={(e) => handleEventChange(e.target.value, key)} />
        </Field>
    );

    const area = (key, label, placeholder) => (
        <Field label={label} htmlFor={'tpae-wl-' + key} key={key}>
            <Textarea id={'tpae-wl-' + key} placeholder={placeholder} value={value(key)} onChange={(e) => handleEventChange(e.target.value, key)} />
        </Field>
    );

    const logoName = decodeURIComponent(String(value('tp_plus_logo')).split('?')[0].split('/').pop() || '');

    return (
        <NxPage
            narrow
            title={__('White Label', 'the-plus-addons-for-elementor-page-builder')}
            actions={
                <>
                    {'on' !== props?.tpae_white_lable_data?.help_link &&
                        <a className="nx-link" target="_blank" rel="noopener noreferrer" href="https://theplusaddons.com/docs/white-label-the-plus-addons-for-elementor/?utm_source=wpbackend&utm_medium=admin&utm_campaign=whitelabelpage">{__('Learn how it works', 'the-plus-addons-for-elementor-page-builder')}</a>
                    }
                    {!locked &&
                        <>
                            <button type="button" className="nx-btn nx-btn--secondary nx-btn--sm" onClick={Reset_form}>{__('Reset', 'the-plus-addons-for-elementor-page-builder')}</button>
                            <button type="button" className="nx-btn nx-btn--primary nx-btn--sm" onClick={Save_button} disabled={saving}>
                                {saving ? __('Saving…', 'the-plus-addons-for-elementor-page-builder') : __('Save settings', 'the-plus-addons-for-elementor-page-builder')}
                            </button>
                        </>
                    }
                </>
            }
            head={
                /* One tab per thing being branded. In the head, so it stays put
                   while a long form scrolls under it. */
                <div className="nxt_wl_tabs_row">
                    <NxTabs
                        variant="pill"
                        ariaLabel={__('What to brand', 'the-plus-addons-for-elementor-page-builder')}
                        value={activeTab}
                        onChange={setActiveTab}
                        options={[
                            { value: 'pro', label: __('The Plus Addons Pro', 'the-plus-addons-for-elementor-page-builder') },
                            { value: 'free', label: __('The Plus Addons Free', 'the-plus-addons-for-elementor-page-builder') },
                            { value: 'general', label: __('General', 'the-plus-addons-for-elementor-page-builder') },
                        ]}
                    />
                </div>
            }
        >
            {/* Until the data is in: the first tab's four fields, as bars. */}
            {!props.tpae_dashboard_data.success &&
                <div className="nxt_wl_form" aria-busy="true" aria-label={__('Loading', 'the-plus-addons-for-elementor-page-builder')}>
                    <div className="nxt_wl_fields">
                        {[ 140, 170, 160, 130 ].map((w, i) => (
                            <Field label={<NxSkelText w={w + 'px'} />} key={i}>
                                <span className={'nx-skeleton ' + (1 === i ? 'tpae_skel_textarea' : 'tpae_skel_input')} aria-hidden="true" />
                            </Field>
                        ))}
                    </div>
                </div>
            }
            {props.tpae_dashboard_data.success &&
                <div className="nxt_wl_form">
                    {activeTab === 'pro' &&
                        <div className="nxt_wl_fields">
                            {text('tp_plugin_name', __('Plugin Name (Pro Version)', 'the-plus-addons-for-elementor-page-builder'), __('Enter Plugin Name', 'the-plus-addons-for-elementor-page-builder'))}
                            {area('tp_plugin_desc', __('Plugin Description (Pro Version)', 'the-plus-addons-for-elementor-page-builder'), __('Enter Plugin Description', 'the-plus-addons-for-elementor-page-builder'))}
                            {text('tp_author_name', __('Developer / Agency (Pro Version)', 'the-plus-addons-for-elementor-page-builder'), __('Enter Developer Name', 'the-plus-addons-for-elementor-page-builder'))}
                            {text('tp_author_uri', __('Website URL (Pro Version)', 'the-plus-addons-for-elementor-page-builder'), __('Enter Web URL', 'the-plus-addons-for-elementor-page-builder'))}
                        </div>
                    }

                    {activeTab === 'free' &&
                        <div className="nxt_wl_fields">
                            {text('l_tp_plugin_name', __('Plugin Name (Free Version)', 'the-plus-addons-for-elementor-page-builder'), __('Enter Plugin Name', 'the-plus-addons-for-elementor-page-builder'))}
                            {area('l_tp_plugin_desc', __('Plugin Description (Free Version)', 'the-plus-addons-for-elementor-page-builder'), __('Enter Plugin Description', 'the-plus-addons-for-elementor-page-builder'))}
                            {text('l_tp_author_name', __('Developer / Agency (Free Version)', 'the-plus-addons-for-elementor-page-builder'), __('Enter Developer Name', 'the-plus-addons-for-elementor-page-builder'))}
                            {text('l_tp_author_uri', __('Website URL (Free Version)', 'the-plus-addons-for-elementor-page-builder'), __('Enter Website URL', 'the-plus-addons-for-elementor-page-builder'))}
                        </div>
                    }

                    {activeTab === 'general' &&
                        <>
                            <div className="nxt_wl_fields">
                                <Field label={__('Upload Logo / Icon', 'the-plus-addons-for-elementor-page-builder')}>
                                    <button type="button" className="nx-upload" onClick={OpenMediaUploader}>
                                        <span className="nx-upload__dashes" />
                                        <span className="nx-upload__layer nx-upload__layer--idle is-shown">
                                            <span className="nx-upload__icon nx-stagger-line nx-stagger-line--1">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.9999 17V19.5C20.9999 20.3284 20.3284 21 19.4999 21L4.49994 21C3.67151 21 2.99994 20.3284 2.99994 19.5V17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /><path d="M7.5 7.5L12 3L16.5 7.5M12 4L12 16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>
                                            </span>
                                            <span className="nx-stagger-line nx-stagger-line--2 nxt_wl_upload__text">
                                                {__('Upload your super awesome icon/logo from the', 'the-plus-addons-for-elementor-page-builder')} <span className="nx-upload__pick">{__('Media Library', 'the-plus-addons-for-elementor-page-builder')}</span>
                                            </span>
                                            <span className="nx-upload__hint nx-stagger-line nx-stagger-line--3 tpae_select_img_txt">{__('PNG, JPG, SVG or GIF', 'the-plus-addons-for-elementor-page-builder')}</span>
                                        </span>
                                    </button>

                                    {value('tp_plus_logo') &&
                                        <div className="nx-upload__list">
                                            <div className="nx-upload__file">
                                                <img className="nxt_wl_upload__thumb" src={value('tp_plus_logo')} draggable={false} alt="" />
                                                <span className="nx-upload__name nxt_wl_upload__name">{logoName}</span>
                                                <button type="button" className="nx-iconbtn nx-iconbtn--sm" onClick={RemoveImg} aria-label={__('Remove logo', 'the-plus-addons-for-elementor-page-builder')}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /></svg>
                                                </button>
                                            </div>
                                        </div>
                                    }
                                </Field>
                            </div>

                            <div className="nxt_wl_fields">
                                {check_box.map((ck_box) => (
                                    <Checkbox
                                        key={ck_box.key}
                                        checked={whitelable_data?.[ck_box.key] == 'on'}
                                        onChange={(checked) => handleEventChange(checked ? 'on' : 'hidden', ck_box.key)}
                                        label={ck_box.text}
                                    />
                                ))}
                                <Checkbox
                                    checked={whitelable_data?.tp_white_label_hidden == 'on'}
                                    onChange={(checked) => handleEventChange(checked ? 'on' : 'hidden', 'tp_white_label_hidden')}
                                    label={<><b>{__('Enable Force Disable Options : ', 'the-plus-addons-for-elementor-page-builder')}</b>{__('If you enable this option, It will be completely hidden. If you want it back, You have to deactivate and activate plugin to make it work again.', 'the-plus-addons-for-elementor-page-builder')}</>}
                                />
                            </div>
                        </>
                    }

                    {locked &&
                        <NxUpsell
                            title={__('White Label is a PRO feature', 'the-plus-addons-for-elementor-page-builder')}
                            description={__('Replace The Plus Addons name, logo and links with your own, so the dashboard carries your brand for your clients.', 'the-plus-addons-for-elementor-page-builder')}
                            plan={__('The Plus Addons for Elementor PRO', 'the-plus-addons-for-elementor-page-builder')}
                            features={[
                                __('Your brand name, logo and links', 'the-plus-addons-for-elementor-page-builder'),
                                __('120+ WordPress Widgets', 'the-plus-addons-for-elementor-page-builder'),
                                __('Performance Optimized', 'the-plus-addons-for-elementor-page-builder'),
                            ]}
                            ctaLabel={__('Upgrade Now', 'the-plus-addons-for-elementor-page-builder')}
                            ctaHref="https://theplusaddons.com/pricing/?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings"
                            ctaIcon={<img src={tpae_db_object.tpae_url + 'assets/svg/premium_icon.svg'} alt="" draggable={false} width={18} height={18} />}
                            note={__("Use Code 'FIRST20' for FLAT 20%. (Offer applicable for 1st time only)", 'the-plus-addons-for-elementor-page-builder')}
                        />
                    }
                </div>
            }
        </NxPage>
    )
}

const get_redux = state => ({
    tpae_white_lable_data: state.White_label.white_lable_rx,
    tpae_license_data: state.license_data.license_rx,
    tpae_dashboard_data: state.Dashboard_data.db_rx,
})

const set_redux = dispatch => ({
    tpae_set_white_lable: data => dispatch(white_lable_a_rx(data)),
})

export default connect(get_redux, set_redux)(Whitelabel);
