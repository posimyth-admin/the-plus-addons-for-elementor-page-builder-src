import NxPage from '../../components/nx-page';
import { NxIcon } from '../../components/nx-ui-icons';
import { Alert } from '../../components/nx-controls';
import { NxSkelText } from '../../components/nx-feedback';
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { connect } from 'react-redux';
import {
    Dashboard_a_rx,
    widgets_a_rx,
    extra_option_a_rx,
    plugin_status_a_rx,
    listing_data_a_rx,
    custom_code_a_rx,
    performance_a_rx,
    white_lable_a_rx,
    license_a_rx
} from '../../redux/action'

import { __, sprintf } from '@wordpress/i18n';

/**
 * Format an EDD license expiry string ("YYYY-MM-DD HH:MM:SS") into a readable
 * date. Returns the raw value if it can't be parsed.
 */
const tpae_format_expiry = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(String(dateStr).replace(' ', 'T'));
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
};

const STORE_DASHBOARD_URL = 'https://store.posimyth.com/dashboard/?utm_source=wpbackend&utm_medium=widgets&utm_campaign=links';
const TROUBLESHOOTING_URL = 'https://theplusaddons.com/docs/how-to-activate-the-plus-addons-for-elementor/?utm_source=wpbackend&utm_medium=widgets&utm_campaign=links#Common-Licence-Activation-Issues';

const Activate_PRO = (props) => {

    const Navigate = useNavigate();
    const location = useLocation();

    var plugin_url = tpae_db_object.tpae_url;
    var tpae_pro = tpae_db_object.tpae_pro;
    var nonce = tpae_db_object.nonce;
    var ajax_url = tpae_db_object.ajax_url;

    const [license_data, setlicense_data] = useState('');
    const [license_key, setlicense_key] = useState('');
    const [Tploading, setTpLoading] = useState(false);
    const [showError, setShowError] = useState(false);
    // Transient: true only right after a successful Activate click in THIS
    // session, so the "Congratulation" message never re-appears on reload.
    const [tpJustActivated, setTpJustActivated] = useState(false);

    useEffect(() => {
        if (tpae_pro == '0') {
            Navigate('/upgrade_now');
        }
    }, [location.pathname]);

    useEffect(() => {
        if (props?.tpae_white_lable_data?.licence_tab && props?.tpae_white_lable_data?.licence_tab == 'on') {
            Navigate('/');
        }
    }, [props?.tpae_white_lable_data?.licence_tab]);

    useEffect(() => {
        setlicense_data(props.tpae_license_data || []);
        // Free alone has no licence data: optional chaining keeps this route from crashing the app.
        setlicense_key(props.tpae_license_data?.license_key || '');
    }, [props.tpae_license_data]);

    const Update_main_data = async () => {

        var nonce = tpae_db_object.nonce;
        var ajax_url = tpae_db_object.ajax_url;

        let form = new FormData();
        form.append('action', 'tpae_dashboard_ajax_call');
        form.append('nonce', nonce);
        form.append('type', 'tpae_onload_data');

        var response = await axios.post(ajax_url, form);
        var data = response.data;

        props.tpae_set_userinfo(data.user_info);
        props.tpae_set_widgets(data.widgets);
        props.tpae_set_extra_option(data.extra_option);
        props.tpae_set_plugins(data.plugin_detail);
        props.tpae_set_listing(data.listing_data);
        props.tpae_set_custom_data(data.custom_css_js);
        props.tpae_set_performance(data.performance);
        props.tpae_set_white_lable(data.white_label);
        props.tpae_set_license(data.license_details);
    };

    const license_manage = async (e, type) => {
        if (type == 'deactive') {
            if (!confirm( __('Are you sure you want to deactivate The Plus Addons for Elementor Pro License Key?', 'the-plus-addons-for-elementor-page-builder') )) {
                return;
            }
        }

        /* The key stays in the field (masked) while deactivating; it clears
           once the server confirms and the licence data reloads. */
        if (!license_key) {
            setShowError(__('Invalid Key Entered !','the-plus-addons-for-elementor-page-builder'));
            return false;
        }
        if (license_key) {
            setTpLoading(true);
        }

        let form = new FormData();
        form.append('action', 'tpae_dashboard_ajax_call');
        form.append('type', 'tpae_license_manage');
        form.append('nonce', nonce);
        form.append('license_type', type);
        form.append('license_key', license_key);

        await axios.post(ajax_url, form)
            .then(async (response) => {
                if (response.data.success) {
                    /* Stay loading until the licence data has reloaded, so the
                       screen switches state in one step rather than showing the
                       success message over the old state. */
                    try {
                        await Update_main_data();
                    } finally {
                        setTpJustActivated(type == 'active');
                        setTpLoading(false);
                    }
                } else {
                    setShowError(response?.data?.description ? response.data.description : 'Invalid Key Entered !')
                    setTpLoading(false);
                }
            })
    }

    const handleInputChange = (event) => {
        setlicense_key(event.target.value);
        setShowError('');
    };

    const isValid = 'valid' === license_data.license;

    /* An active key is shown masked to its last four characters. */
    const formatKey = (key) => (isValid && key && key.length > 4 ? '*'.repeat(key.length - 4) + key.slice(-4) : key);

    return (
        <NxPage narrow title={__('Activate PRO', 'the-plus-addons-for-elementor-page-builder')}>
            {props.tpae_dashboard_data.success &&
                <section className="nxt_card nxt_activate" aria-labelledby="tpae-activate-title">
                    <div className="nxt_activate__heading">
                        <h4 className="nxt_section__title nxt_activate__title" id="tpae-activate-title">
                            {isValid ? __('License activated', 'the-plus-addons-for-elementor-page-builder') : __('Activate your license', 'the-plus-addons-for-elementor-page-builder')}
                            {isValid && <span className="nx-badge nx-badge--success">{__('Active', 'the-plus-addons-for-elementor-page-builder')}</span>}
                        </h4>
                        <p className="nxt_section__desc">
                            {isValid
                                ? __('PRO widgets, extensions and updates are switched on for this site.', 'the-plus-addons-for-elementor-page-builder')
                                : __('Unlock PRO widgets, extensions and updates on this site.', 'the-plus-addons-for-elementor-page-builder')}
                        </p>
                    </div>

                    <div className="nxt_activate__key">
                        <label className="nx-label" htmlFor="tpae-activation-key">{__('Enter your Activation Key', 'the-plus-addons-for-elementor-page-builder')}</label>
                        <div className="nxt_activate__row">
                            <input
                                id="tpae-activation-key"
                                className="nx-input"
                                placeholder={__('Enter your key', 'the-plus-addons-for-elementor-page-builder')}
                                type="text"
                                autoComplete="off"
                                spellCheck={false}
                                disabled={isValid || Tploading}
                                aria-invalid={showError ? true : undefined}
                                value={formatKey(license_key)}
                                onChange={handleInputChange}
                                onKeyDown={(e) => { if ('Enter' === e.key && !isValid && license_key) license_manage(e, 'active'); }}
                            />
                            {isValid ?
                                <button
                                    type="button"
                                    className={'nx-btn nx-btn--danger' + (Tploading ? ' nx-btn--loading' : '')}
                                    disabled={Tploading}
                                    onClick={(e) => license_manage(e, 'deactive')}
                                >
                                    {__('Deactivate', 'the-plus-addons-for-elementor-page-builder')}
                                </button>
                                :
                                <button
                                    type="button"
                                    className={'nx-btn nx-btn--primary' + (Tploading ? ' nx-btn--loading' : '')}
                                    disabled={!license_key || Tploading}
                                    onClick={(e) => license_manage(e, 'active')}
                                >
                                    {__('Activate', 'the-plus-addons-for-elementor-page-builder')}
                                </button>
                            }
                        </div>
                    </div>

                    {showError &&
                        <Alert variant="error" showIcon={false}>{showError}</Alert>
                    }
                    {tpJustActivated &&
                        <Alert variant="success" showIcon={false}>
                            {__('Congratulation! License Successfully Activated.', 'the-plus-addons-for-elementor-page-builder')}
                        </Alert>
                    }
                    {(isValid && license_data.expires) &&
                        <Alert variant="success" showIcon={false}>
                            {license_data.expires == 'lifetime'
                                ? __('Lifetime license — never expires.', 'the-plus-addons-for-elementor-page-builder')
                                : sprintf(__('Valid until %s.', 'the-plus-addons-for-elementor-page-builder'), tpae_format_expiry(license_data.expires))}
                        </Alert>
                    }
                    {(license_data.success == false && !license_data?.license) &&
                        <Alert variant="error" showIcon={false}>{license_data.tpae_message}</Alert>
                    }
                    {(license_data.success == false && isValid) &&
                        <Alert variant="success" showIcon={false}>
                            <span dangerouslySetInnerHTML={{ __html: license_data.tpae_description }} />
                        </Alert>
                    }
                    {(license_data.success == false && license_data.license && !isValid) &&
                        <Alert variant="error" showIcon={false}>
                            <span dangerouslySetInnerHTML={{ __html: license_data.tpae_description }} />
                        </Alert>
                    }

                    {/* Where the key comes from, said where the user needs it rather
                        than as a separate list of steps. */}
                    {!isValid &&
                        <div className="nxt_activate__hint">
                            <p className="nxt_activate__hint-title">
                                <NxIcon.info size={16} />
                                {__('Where can I find my key?', 'the-plus-addons-for-elementor-page-builder')}
                            </p>
                            <p className="nxt_activate__hint-text">
                                {__('Open the', 'the-plus-addons-for-elementor-page-builder')}{' '}
                                <a className="nx-link" href={STORE_DASHBOARD_URL} target="_blank" rel="noopener noreferrer">
                                    {__('POSIMYTH Store Dashboard', 'the-plus-addons-for-elementor-page-builder')}
                                </a>
                                {', '}{__('copy the license key listed under your subscription, then paste it above and hit Activate.', 'the-plus-addons-for-elementor-page-builder')}
                            </p>
                        </div>
                    }

                    {/* A help link: White Label "Hide all Help Links" turns it off. */}
                    {'on' !== props?.tpae_white_lable_data?.help_link &&
                        <p className="nxt_activate__help">
                            {__('Facing Issues?', 'the-plus-addons-for-elementor-page-builder')}{' '}
                            <a className="nx-link" href={TROUBLESHOOTING_URL} target="_blank" rel="noopener noreferrer">
                                {__('Check our troubleshooting guide', 'the-plus-addons-for-elementor-page-builder')}
                            </a>
                        </p>
                    }
                </section>
            }
            {/* Until the licence data is in: the same card, its lines as bars,
                so it does not open on an empty page or jump when it loads. */}
            {!props.tpae_dashboard_data.success &&
                <section className="nxt_card nxt_activate" aria-busy="true" aria-label={__('Loading', 'the-plus-addons-for-elementor-page-builder')}>
                    <div className="nxt_activate__heading">
                        <h4 className="nxt_section__title nxt_activate__title"><NxSkelText w="150px" /></h4>
                        <p className="nxt_section__desc"><NxSkelText w="360px" /></p>
                    </div>
                    <div className="nxt_activate__key">
                        <span className="nx-label"><NxSkelText w="150px" /></span>
                        <div className="nxt_activate__row">
                            <span className="nx-skeleton nxt_activate__skel-input" aria-hidden="true" />
                            <span className="nx-skeleton nxt_activate__skel-btn" aria-hidden="true" />
                        </div>
                    </div>
                    <span className="nx-skeleton nxt_activate__skel-alert" aria-hidden="true" />
                    <p className="nxt_activate__help"><NxSkelText w="260px" /></p>
                </section>
            }
        </NxPage>
    )
}

// export default Activate_PRO;
const get_redux = state => ({
    tpae_license_data: state.license_data.license_rx,
    tpae_dashboard_data: state.Dashboard_data.db_rx,
    tpae_white_lable_data: state.White_label.white_lable_rx,
})

const set_redux = dispatch => ({
    tpae_set_userinfo: data => dispatch(Dashboard_a_rx(data)),
    tpae_set_widgets: data => dispatch(widgets_a_rx(data)),
    tpae_set_extra_option: data => dispatch(extra_option_a_rx(data)),
    tpae_set_plugins: data => dispatch(plugin_status_a_rx(data)),
    tpae_set_listing: data => dispatch(listing_data_a_rx(data)),
    tpae_set_custom_data: data => dispatch(custom_code_a_rx(data)),
    tpae_set_performance: data => dispatch(performance_a_rx(data)),
    tpae_set_white_lable: data => dispatch(white_lable_a_rx(data)),
    tpae_set_license: data => dispatch(license_a_rx(data)),
})

export default connect(get_redux, set_redux)(Activate_PRO)
