import { connect } from "react-redux";
import axios from 'axios';
import { Dashboard_a_rx } from "../../redux/action";
import './onboarding.scss'
import React, { Fragment, useState, useEffect } from 'react';
import { __ } from "@wordpress/i18n";
import widget_json from '../widgets/widget_list.jsx'
import ProNotice from '../pro-model/pro-notice.jsx';
import { wdkit_widgets_a_rx, widgets_a_rx } from '../../redux/action.js';


const Tp_Select_widgets = (props) => {

    var plugin_url = tpae_db_object.tpae_url;
    var nonce = tpae_db_object.nonce;
    var ajax_url = tpae_db_object.ajax_url;

    var pro_plugin = tpae_db_object.tpae_pro;
    const free_pro = tpae_db_object?.tpae_pro == '1' ? true : false;


    const { onBoardingStep, setOnBoardingStep } = props;
    const { accordionIndex, setAccordionIndex } = props;

    const { handleOnboardingStep } = props;

    const { nextstep, setNextstep } = props;

    const [switcherState, setSwitcherState] = useState(widget_json.switcher_array);
    const [widgetState, setWidgetState] = useState(widget_json.widgetList);
    const [showPopup, setShowPopup] = useState(false);
    const [NextBtnName, setNextBtnName] = useState(__('Continue','the-plus-addons-for-elementor-page-builder'));


    useEffect(() => {
        const handleEsc = (event) => {
            if (event.key === "Escape") {
                setShowPopup(false);
            }
        };
        window.addEventListener("keydown", handleEsc);
        return () => {
            window.removeEventListener("keydown", handleEsc);
        };
    }, []);

    useEffect(() => {
        const free_pro = tpae_db_object?.tpae_pro == '1' ? true : false;

        const fullyCheckedCategories = widgetState
            .filter(category => {
                const visibleWidgets = category.widgets.filter(widget => {
                    if (free_pro) {
                        return true;
                    } else {
                        return widget.tag === 'free' || widget.tag === 'freemium';
                    }
                });

                return (
                    visibleWidgets.length > 0 &&
                    visibleWidgets.every(widget => widget.checked === true)
                );
            })
            .map(category => category.name);

        const updatedSwitchers = switcherState.map(switcher => ({
            ...switcher,
            checked: fullyCheckedCategories.includes(switcher.id),
        }));

        setSwitcherState(updatedSwitchers);
    }, [widgetState]);

    const toggleCategory = (cat_id, status) => {

        const updatedSwitcher = switcherState.map((sw) =>
            sw.id === cat_id ? { ...sw, checked: status } : sw
        );

        setSwitcherState(updatedSwitcher);

        const updatedWidgets = widgetState.map((cat) => {
            if (cat.name === cat_id) {
                const newWidgets = cat.widgets.map((update_status) => {
                    if (!free_pro) {
                        if (update_status.tag === "freemium" || update_status.tag === "free") {
                            return { ...update_status, checked: status };
                        } else {
                            return update_status;
                        }
                    } else {
                        return { ...update_status, checked: status };
                    }
                });
                return { ...cat, widgets: newWidgets };
            }
            return cat;
        });
        setWidgetState(updatedWidgets);
    };

    const toggleSingleWidget = (cat_id, wid_id, status) => {
        const updatedWidgets = widgetState.map((category) => {

            if (category.name === cat_id) {
                const newWidgets = category.widgets.map((widgets_id) =>
                    widgets_id.name === wid_id ? { ...widgets_id, checked: status } : widgets_id
                );
                return { ...category, widgets: newWidgets };
            }
            return category;
        });
        setWidgetState(updatedWidgets);
    };

    const Sheupdatewidgets = async () => {

        setNextBtnName(__('Saving...', 'the-plus-addons-for-elementor-page-builder'))
        let updated_widgets_list = { ...props.tpae_widgets_list };

        let updated_check_elements = [...updated_widgets_list?.check_elements];

        widgetState.map((widgets_cat) => {
            widgets_cat.widgets.map((widgtes_list) => {
                if (widgtes_list.checked) {
                    if (!updated_check_elements.includes(widgtes_list.name)) {
                        updated_check_elements.push(widgtes_list.name);
                    }
                } else {
                    updated_check_elements = updated_check_elements.filter((item) => item !== widgtes_list.name);
                }
            });
        });

        updated_widgets_list.check_elements = updated_check_elements;

        props.tpae_set_widgets(updated_widgets_list);

        let form = new FormData();
        form.append('action', 'tpae_dashboard_ajax_call');
        form.append('nonce', nonce);
        form.append('type', 'tpae_set_widget_list');
        form.append('widget_data', JSON.stringify(updated_widgets_list));

        const response = await axios.post(ajax_url, form);
        if (response.data.success) {
            setNextBtnName("Next")
            handleOnboardingStep('next', 'widget_selection');
        } else {
            setNextBtnName("Failed..")
        }
    };

    return (
        <>
            <div className="tpae-select-wid-temp tpae-onbsec-cover tpae-seltemp tpae-selwidgets">
                {/* {'ele_widgets' === nextstep && ( */}
                <div className="tpae-select-wid-cover tpae-onbsec-cover">
                    <h2 className="tpae-onbrd-crd-h select-widgets">
                        {__('Select the Widgets You Want to Use', 'the-plus-addons-for-elementor-page-builder')}
                    </h2>

                    {/* <div className="tpae-widtgl-list">
                        {switcherState.map((data, index) => (
                            <div key={index} className="tpae-onbrd-wid-crd">
                                <div className="tpae-widget-name">{data.switcher_name}</div>
                                <div className="theplus-widget-inner-toggle">
                                    <label className="tpae-wid-tgl-btn-cover">
                                        <input className="tpae-toggle-btn" type="checkbox" checked={data.checked}
                                            onChange={(e) => toggleCategory(data.id, e.target.checked)}
                                        />
                                        <span className="tpae-toggle-slider"></span>
                                    </label>
                                </div>
                            </div>
                        ))}
                    </div> */}

                    <div className="tpae-widget-checklist">
                        {widgetState.map((category, index) => (

                            <Fragment key={index}>

                                <div className="tpae-wid-checklist-main">
                                    <div className="tpae-title-section">
                                        <div className="tpae-separator-wrapper">
                                            <span className="tpae-widlist-name">{category.label}</span>
                                            <label className="tpae-wid-tgl-btn-cover">
                                                <input className="tpae-toggle-btn" type="checkbox" checked={switcherState.find(sw => sw.id === category.name)?.checked || false}
                                                    onChange={(e) => toggleCategory(category.name, e.target.checked)}
                                                />
                                                <span className="tpae-toggle-slider"></span>
                                            </label>
                                            {/* <span className="tpae-separator-line"></span> */}
                                        </div>
                                    </div>
                                    <div className="tpae-check-widlist">
                                        {category.widgets.map((tp_widgets, idx) => (
                                            <div className="tpae-wid-list" key={idx}>

                                                {(free_pro || tp_widgets?.tag === 'free' || tp_widgets?.tag === 'freemium') ? (
                                                    <input
                                                        type="checkbox"
                                                        className="tpae-chkbox-style"
                                                        checked={tp_widgets.checked || false}
                                                        onChange={(e) => toggleSingleWidget(category.name, tp_widgets.name, e.target.checked)}
                                                    />
                                                ) : (
                                                    <div className="tpae-lock-svg" onClick={(e) => setShowPopup(true)}>
                                                        <i className="theplus-i-lock"></i>
                                                    </div>
                                                )}
                                                <div className="tpae-widget-main-element">
                                                    <a href={tp_widgets.demoUrl + '?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings'} className="tpae-wid-chk-name" target="_blank" htmlFor={category.id}>{tp_widgets.label}</a>
                                                    {tp_widgets?.tag === 'pro' && !free_pro &&  (
                                                        <span className="tpae-fp-tag">{__('Pro', 'the-plus-addons-for-elementor-page-builder')}</span>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </Fragment>
                        ))}
                    </div>
                </div>

                <div className="tpae-btmsm-btn">
                    <span
                        className="tpae-link-btn"
                        onClick={() => handleOnboardingStep('back', 'widget_selection')}
                    >
                        {__('Back', 'the-plus-addons-for-elementor-page-builder')}
                    </span>
                    <span
                        className="tpae-purple-common-btn tp-onbording-btn widgets-secions"
                        onClick={() => { Sheupdatewidgets(); }}
                    >
                        {NextBtnName}
                    </span>
                </div>
            </div>
            {(showPopup) &&
                <ProNotice
                    heading={__('Upgrade to The Plus Addons for Elementor Pro to Unlock All Widgets & All Pre-Made Templates', 'the-plus-addons-for-elementor-page-builder')}
                    parent_class='tpae-pro-required'
                    inner_class='theplus_whitlabel_popup tpae-pro-required-inner'
                    setShowPopup={setShowPopup}
                    close_svg=<svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" onClick={() => { setShowPopup() }}><path d="M18.75 6.25L6.25 18.75" stroke="white" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" /><path d="M6.25 6.25L18.75 18.75" stroke="white" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
                />
            }
        </>
    );
}

const get_redux = state => ({
    tpae_license_data: state.license_data.license_rx,
    tpae_widgets_list: state.widgets_data.widgets_rx,

})

const set_redux = dispatch => ({
    tpae_set_userinfo: data => dispatch(Dashboard_a_rx(data)),
    tpae_set_widgets: data => dispatch(widgets_a_rx(data)),

})

export default connect(get_redux, set_redux)(Tp_Select_widgets)