import NxSidePanel from '../../components/nx-side-panel';
import NxSelect from '../../components/nx-select';
import { NxField, NxInfo } from '../../components/nx-form';
import NxSwitch from '../../components/nx-switch';
import NxPage from '../../components/nx-page';
import { NxSettingsGroup, NxSettingRow } from '../../components/nx-settings';
import { NxPanelGroup, NxPanelRow, NxPanelFooter } from '../../components/nx-panel';
import { SETTINGS_ICONS, settingIcon } from './settings_icons';
import React, { useState, useEffect, useRef } from 'react';
import { connect } from 'react-redux';
import axios from 'axios';
import { APIpopdata, DeasignData, PerformData, SecurityData, SettingData, wooData } from './setting_list';
import { extra_option_a_rx } from '../../redux/action';
import { __ } from '@wordpress/i18n';
import { NxSkelText } from '../../components/nx-feedback';
import { NxToasts, useNxToasts } from '../../components/nx-toast';

/* The server runs its messages through esc_html, so quotes arrive as entities. */
const decodeEntities = (text) => {
    if (!text) return '';
    const el = document.createElement('textarea');
    el.innerHTML = text;
    return el.value;
};

/* The loading layout: the rows the first two groups load with, each with
   its label width, description lines and kind of control. */
const SKELETON_GROUPS = [
    [ { label: 95, lines: [ 100, 70 ], control: 'switch' } ],
    [
        { label: 90, lines: [ 100, 100, 55 ], control: 'configure' },
        { label: 220, lines: [ 100, 100, 50 ], control: 'configure' },
    ],
];

const Settings = (props) => {
    var nonce = tpae_db_object.nonce;
    var ajax_url = tpae_db_object.ajax_url;
    var tpae_pro = tpae_db_object.tpae_pro;
    var plugin_url = tpae_db_object.tpae_url;

    const [isPopupVisible, setPopupVisible] = useState({ 'visible': false, 'type': '' });


    const [popuptype, setpopuptype] = useState('');
    const [popup_content, setpopup_content] = useState();
    const [ExtraOptions, setExtraOptions] = useState();
    const [dynamic_dropdown, setdynamic_dropdown] = useState();
    const [BtnLoader, setBtnLoader] = useState(false);
    const toasts = useNxToasts();
    const extraSeq = useRef(0);
    const extraSaved = useRef(null);


    useEffect(() => {

        let thankyou_page = props.tpae_extra_option?.thankyou_page;
        var thankyou_list = [];

        if (thankyou_page && Object.entries?.(thankyou_page)?.length > 0) {
            Object.entries?.(thankyou_page).map((ty_page) => {

                let label = ty_page?.[1] ? ty_page[1] : '';
                let value = ty_page?.[0] ? ty_page[0] : '';
                thankyou_list.push({ 'label': label, 'value': value })
            })
        }

        let new_dropdown = Object.assign({}, dynamic_dropdown, { 'woo_thankyouList': thankyou_list })

        setdynamic_dropdown(new_dropdown)
        if (props.tpae_dashboard_data.success && props.tpae_extra_option) {
            setExtraOptions(props.tpae_extra_option);
        }

    }, [props.tpae_dashboard_data]);

    const handlechange = async (value, id, type, parent) => {

        if ('checkbox' == type) {
            if (value) {
                var updatedObj = Object.assign({}, ExtraOptions, { [id]: 'on' })
            } else {
                var updatedObj = Object.assign({}, ExtraOptions, { [id]: '' })
            }

        } else if ('db_checkbox' == type) {
            if (value) {
                var updatedObj = Object.assign({}, ExtraOptions, { [id]: 'enable' })
            } else {
                var updatedObj = Object.assign({}, ExtraOptions, { [id]: 'disable' })
            }


        } else {
            if (id == 'scroll_animation_offset') {
                if (value >= 30 && value <= 120) {
                    var updatedObj = Object.assign({}, ExtraOptions, { [id]: value })
                } else {
                    /* The redesigned field no longer renders this tooltip. */
                    let toolTip = document.getElementById(id + '-tollTip')?.querySelector('.tpae_set_tooltiptext');

                    if (toolTip) {
                        toolTip.style.visibility = 'visible';

                        setTimeout(() => {
                            toolTip.style.visibility = '';
                        }, 2000);
                    }

                    return false;
                }
            } else {
                var updatedObj = Object.assign({}, ExtraOptions, { [id]: value })
            }
        }

        if (parent) {
            submit_extra_option(updatedObj, 'switcher');
        }

        setExtraOptions(updatedObj);
    }

    const showPopup = (data) => {
        let newObj = { 'visible': false }
        if (data) {
            newObj = { 'visible': true }
            setpopup_content(data)
        }
        setPopupVisible(newObj);
    }

    /* Whether a setting is on, for the switch and for the group's count. */
    const isSettingOn = (data) => (data.element == 'switcher' ? ExtraOptions?.[data.id] == 'on' : ExtraOptions?.[data.id] == 'enable');
    const hasOwnSwitch = (data) => data.element == 'switcher' || data.element == 'db_switcher';
    const visibleCards = (setting) => setting.cards.filter((data) => tpae_pro == 1 || data?.free_pro != 'pro');

    /* Plugin strings, some carrying a docs link; links are dropped when the
       white label hides help links. */
    const richText = (html) => (
        <span dangerouslySetInnerHTML={{ __html: props.tpae_white_lable_data?.help_link === 'on' ? removeLinks(html) : html }} />
    );

    const RowLabel = ({ icon, children }) => (
        <span className="tpae_setting_name">
            <span className="tpae_setting_name__icon" aria-hidden="true">{icon}</span>
            {children}
        </span>
    );

    /**
     * One setting as a row: what it is and what it does on the left, its
     * state on the right. A setting with a form gets Configure beside its
     * switch, which opens the form in the side panel. A setting with a form
     * but no switch of its own - the API keys, the analytics IDs - is always
     * configurable.
     */
    const FieldRow = (data, idx) => {
        const hasSwitch = hasOwnSwitch(data);
        const isOn = isSettingOn(data);
        const hasForm = data.type == 'parent';

        let canConfigure = true;
        if (hasForm && data?.child_val?.condition) {
            canConfigure = ExtraOptions?.[data.child_val.condition.id] == data.child_val.condition.value;
        }

        return (
            <NxSettingRow
                key={(data.id || data.icon || '') + idx}
                label={<RowLabel icon={settingIcon(data)}>{data.popname}</RowLabel>}
                description={data.tooltip_text ? richText(data.tooltip_text) : undefined}
                control={
                    <>
                        {hasForm &&
                            <button
                                type="button"
                                className="nx-btn nx-btn--secondary nx-btn--sm"
                                disabled={!canConfigure}
                                title={!canConfigure ? __('Turn this on to configure it', 'the-plus-addons-for-elementor-page-builder') : undefined}
                                onClick={() => { showPopup(data.child_val); setpopuptype(data.popname) }}
                            >
                                {__('Configure', 'the-plus-addons-for-elementor-page-builder')}
                            </button>
                        }
                        {hasSwitch &&
                            <NxSwitch
                                checked={isOn}
                                onChange={(checked) => {
                                    handlechange(checked, data.id, data.element == 'switcher' ? 'checkbox' : 'db_checkbox', true);
                                    if (!hasForm) return;
                                    /* A setting with options opens them as soon as it is
                                       turned on; turned off, its panel closes with it. */
                                    if (checked) {
                                        showPopup(data.child_val);
                                        setpopuptype(data.popname);
                                    } else if (isPopupVisible.visible && popup_content === data.child_val) {
                                        showPopup();
                                    }
                                }}
                                label={data.popname}
                            />
                        }
                    </>
                }
            />
        );
    };

    const submit_extra_option = async (ExtraOpt, type) => {

        /* Each save sends every option, so a later save also carries an earlier
           change. Only the newest save's result counts, and a failure goes back
           to what the server last confirmed. */
        const seq = ++extraSeq.current;
        if (!extraSaved.current) {
            extraSaved.current = { seq: 0, data: props.tpae_extra_option };
        }

        if ('save_btn' == type) {
            setBtnLoader(true);
        }

        props.tpae_set_extra_option(ExtraOpt);

        var final_data = Object.assign({}, ExtraOpt);

        if (final_data.thankyou_page) {
            delete final_data.thankyou_page;
        }

        let form = new FormData();
        form.append('action', 'tpae_dashboard_ajax_call');
        form.append('type', 'tpae_set_extra_options');
        form.append('nonce', nonce);
        form.append('extra_options_data', JSON.stringify(final_data));

        let result = null;
        try {
            const res = await axios.post(ajax_url, form);
            result = res?.data;
        } catch (error) {
            result = null;
        }

        if (result?.success) {
            if (seq > extraSaved.current.seq) {
                extraSaved.current = { seq, data: ExtraOpt };
            }
            if ('save_btn' == type) {
                setBtnLoader(false);
                showPopup()
            }
            return;
        }

        /* The server refused the value (a Google API key pasted as a Client ID,
           say) or the request failed. Put the saved values back and say why. A
           form stays open with what was typed, so it can be corrected; a switch
           flips back. */
        if ('save_btn' == type) {
            setBtnLoader(false);
        }
        // A newer save carries this change too; its result is the one to report.
        if (seq !== extraSeq.current) {
            return;
        }
        props.tpae_set_extra_option(extraSaved.current.data);
        if ('save_btn' != type) {
            setExtraOptions(extraSaved.current.data);
        }

        toasts.push({
            tone: 'error',
            title: decodeEntities(result?.message) || __('That did not work. Please try again.', 'the-plus-addons-for-elementor-page-builder'),
            body: decodeEntities(result?.description) || undefined,
            duration: 8000,
        });
    }

    const removeLinks = (html) => {
        if (!html) return '';

        const div = document.createElement('div');
        div.innerHTML = html;

        div.querySelectorAll('a').forEach(anchor => {
            const text = document.createTextNode(anchor.textContent);
            anchor.parentNode.replaceChild(text, anchor);
        });

        return div.innerHTML;
    };

    /* A field's help, with links dropped when the white label hides them. */
    const fieldTip = (data) => (data?.tooltip_text ? richText(data.tooltip_text) : undefined);

    /* A row's name with its (i) beside it, as Nexter's panels set it. */
    const rowLabel = (text, tip) => (
        <span className="tpae_prow_label">
            {text}
            {tip && <NxInfo content={tip} position="top" />}
        </span>
    );

    /**
     * One field of a setting's form, the way Nexter's panels draw it: inputs
     * and selects stacked under their label, on/off settings as a row with
     * the switch at its end. Every field sits in the panel's one group card,
     * split from the next by a hairline.
     */
    const PanelField = (data, index) => {
        if (data?.condition && !(ExtraOptions?.[data.condition.id] == data.condition.value)) {
            return null;
        }

        const tip = fieldTip(data);
        const fieldId = 'tpae-setting-' + (data.id || index);

        if ('switcher' == data.element) {
            return (
                <NxPanelRow
                    key={index}
                    label={rowLabel(data?.cn_text, tip)}
                    control={<NxSwitch checked={ExtraOptions?.[data.id] == 'on'} onChange={(checked) => handlechange(checked, data.id, 'checkbox')} label={data?.cn_text || data.id} />}
                />
            );
        }

        /* A list of things to include, each its own on/off row. */
        if ('checkbox_group' == data.element) {
            return (
                <React.Fragment key={index}>
                    {data.options.map((option) => (
                        <NxPanelRow
                            key={option.value}
                            label={option.label}
                            control={<NxSwitch checked={ExtraOptions?.[option.value] == 'enable'} onChange={(checked) => handlechange(checked, option.value, 'db_checkbox')} label={option.label} />}
                        />
                    ))}
                </React.Fragment>
            );
        }

        return (
            <NxField key={index} label={data?.cn_text} htmlFor={fieldId} tooltip={tip} tooltipPosition="top">
                {'text' === data.element &&
                    <input id={fieldId} className="nx-input" type="text" placeholder={data?.placeholder} value={ExtraOptions?.[data.id] || ''} onChange={(e) => handlechange(e.target.value, data.id)} />
                }
                {'number' === data.element &&
                    <input id={fieldId} className="nx-input" type="number" min={30} max={120} value={ExtraOptions?.[data.id] || ''} onChange={(e) => handlechange(e.target.value, data.id)} />
                }
                {'dropdown' === data.element &&
                    <NxSelect ariaLabel={data?.cn_text || data.id} options={data?.content || []} value={ExtraOptions?.[data.id] || ''} placeholder={__('Select', 'the-plus-addons-for-elementor-page-builder')} onChange={(value) => handlechange(value, data.id)} />
                }
                {'dynamic_dropdown' === data.element && (() => {
                    /* Built from the site's own pages, so it can be empty - then it
                       says so rather than showing a blank box. */
                    const options = dynamic_dropdown?.[data?.content] || [];
                    return (
                        <NxSelect
                            ariaLabel={data?.cn_text || data.id}
                            options={options}
                            value={ExtraOptions?.[data.id] || ''}
                            placeholder={options.length ? __('Select a page', 'the-plus-addons-for-elementor-page-builder') : __('No pages found', 'the-plus-addons-for-elementor-page-builder')}
                            disabled={!options.length}
                            onChange={(value) => handlechange(value, data.id)}
                        />
                    );
                })()}
            </NxField>
        );
    };

    /* Groups this install shows, in page order. */
    const groups = [];
    if (props?.tpae_dashboard_data?.success) {
        SettingData.forEach((setting) => {
            if (setting?.free_pro != 'pro' || tpae_pro == 1) {
                groups.push({ id: 'tpae-settings-' + setting.id, title: setting.name, setting });
            }
        });
    }

    return (
        <NxPage title={__('Settings', 'the-plus-addons-for-elementor-page-builder')}>
            <div className="tpae_settings_groups">
                {/* Until the data is in: the first two groups as they load
                    (Abilities, Performance), every line a bar. */}
                {/* Hidden from screen readers: the bars sit in headings that would read as empty. */}
                {!props?.tpae_dashboard_data?.success && <div className="tpae_settings_groups" aria-hidden="true">{
                    SKELETON_GROUPS.map((rows, g) => (
                        <NxSettingsGroup key={'skel-' + g} className="is-loading" title={<NxSkelText w={[ 120, 95 ][ g ] + 'px'} />}>
                            {rows.map((row, i) => (
                                <NxSettingRow
                                    key={i}
                                    label={<NxSkelText w={row.label + 'px'} />}
                                    description={row.lines.map((w, l) => <span className="tpae_skel_line" key={l}><NxSkelText w={w + '%'} /></span>)}
                                    control={<span className={'nx-skeleton ' + ('switch' === row.control ? 'tpae_skel_switch' : 'tpae_skel_configure')} aria-hidden="true" />}
                                />
                            ))}
                        </NxSettingsGroup>
                    ))
                }</div>}
                {groups.map((group) => (
                    <NxSettingsGroup
                        key={group.id}
                        id={group.id}
                        title={group.setting.name}
                    >
                        {visibleCards(group.setting).map((data, i) => FieldRow(data, i))}
                    </NxSettingsGroup>
                ))}
            </div>

            <NxSidePanel
                open={isPopupVisible.visible}
                title={popup_content?.popname}
                byline={popup_content?.popdec ? <span dangerouslySetInnerHTML={{ __html: props.tpae_white_lable_data?.help_link === 'on' ? removeLinks(popup_content?.popdec) : popup_content?.popdec }} /> : undefined}
                onClose={() => showPopup()}
                footer={
                    <NxPanelFooter
                        onSave={() => submit_extra_option(ExtraOptions, 'save_btn')}
                        saveLabel={BtnLoader ? __('Saving…', 'the-plus-addons-for-elementor-page-builder') : __('Save', 'the-plus-addons-for-elementor-page-builder')}
                        saving={BtnLoader}
                        disabled={BtnLoader}
                    />
                }
            >
                <div className="nxt_panel_stack">
                    <NxPanelGroup>
                        {popup_content?.content_data?.length > 0 && popup_content.content_data.map((data, index) => PanelField(data, index))}
                    </NxPanelGroup>
                </div>
            </NxSidePanel>

            <NxToasts items={toasts.items} dismiss={toasts.dismiss} />
        </NxPage>
    )
}

const get_redux = state => ({
    tpae_dashboard_data: state.Dashboard_data.db_rx,
    tpae_extra_option: state.extra_option_data.extra_option_rx,
    tpae_white_lable_data: state.White_label.white_lable_rx,
})

const set_redux = dispatch => ({
    tpae_set_extra_option: data => dispatch(extra_option_a_rx(data)),
})

export default connect(get_redux, set_redux)(Settings)
