import { connect } from "react-redux";
import axios from 'axios';
import { Dashboard_a_rx } from "../../redux/action";
import './onboarding.scss'
import React, { Fragment, useState, useEffect } from 'react';
import { Spinner } from '../../components/nx-controls';
import { NxIcon } from '../../components/nx-ui-icons';
import { __ } from "@wordpress/i18n";
import { tpae_onbording_a_rx, widgets_a_rx } from '../../redux/action.js';



const tpae_wdkit_install = (props) => {

    var plugin_url = tpae_db_object.tpae_url;
    var nonce = tpae_db_object.nonce;
    var ajax_url = tpae_db_object.ajax_url;
    const free_pro = tpae_db_object?.tpae_pro == '1' ? true : false;

    const builder = '1001';
    const plugin = free_pro ? [1005, 1006] : [1005];
    const free_pro_type = free_pro ? '' : 'free';

    const [WDK_plugin, setWDK_plugin] = useState(false)

    const [step, Setstep] = useState({
        process_one: true,
        process_two: false,
        process_three: false,
    });

    const [stepBystep, setStepBystep] = useState({
        enable_template: { step_one: true, step_two: false, step_three: false },
        install_wdkit: { step_one: true, step_two: false, step_three: false },
        wdkit_active: { step_one: true, step_two: false, step_three: false }
    });


    useEffect(() => {

        if (props?.tpae_dashboard_data?.success) {
            let plugin_list = props.plugin_check;

            if (plugin_list.length > 0) {
                let index = plugin_list.findIndex((plg) => plg.name == 'wdesignkit')

                if (index > -1 && plugin_list[index]?.status == "active") {
                    setWDK_plugin(true);

                    setStepBystep(prev => ({
                        ...prev,
                        enable_template: { ...prev.enable_template, step_one: false, step_two: false, step_three: true },
                        install_wdkit: { ...prev.install_wdkit, step_one: false, step_two: false, step_three: true }
                    }));

                    Setstep(prev => ({
                        ...prev,
                        process_one: false,
                        process_three: true
                    }));

                }
            }
        }

    }, [props?.tpae_dashboard_data?.success, props?.plugin_check, WDK_plugin])


    useEffect(() => {
        let timer1;
        let timer2;

        if (step.process_one) {

            timer1 = setTimeout(() => {

                setStepBystep(prev => ({
                    ...prev,
                    enable_template: { ...prev.enable_template, step_one: false, step_two: true, step_three: false }
                }));

                timer2 = setTimeout(() => {

                    setStepBystep(prev => ({
                        ...prev,
                        enable_template: { ...prev.enable_template, step_one: false, step_two: false, step_three: true }
                    }));

                    Setstep(prev => ({
                        ...prev,
                        process_one: false,
                        process_two: true
                    }));

                }, 3000);

            },);

        }

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };

    }, [step.process_one]);


    useEffect(() => {
        let timer1;
        let timer2;

        if (step.process_two) {

            timer1 = setTimeout(() => {

                setStepBystep(prev => ({
                    ...prev,
                    install_wdkit: { ...prev.install_wdkit, step_one: false, step_two: true, step_three: false }
                }));

                timer2 = setTimeout(() => {

                    const apiCall = async () => {

                        let form = new FormData();
                        form.append('action', 'tpae_dashboard_ajax_call');
                        form.append('nonce', nonce);
                        form.append('type', 'tpae_plugin_install');
                        form.append('slug', 'wdesignkit/wdesignkit.php');
                        form.append('name', 'wdesignkit');

                        const response = await axios.post(ajax_url, form);
                        const data = response.data;

                        if (data.success) {
                            setWDK_plugin(true)
                        }
                    }

                    apiCall();

                    if (WDK_plugin) {
                        setStepBystep(prev => ({
                            ...prev,
                            install_wdkit: { ...prev.install_wdkit, step_one: false, step_two: false, step_three: true }
                        }));

                        Setstep(prev => ({
                            ...prev,
                            process_two: false,
                            process_three: true
                        }));
                    }

                }, 3000);

            },);

        }

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };

    }, [step.process_two, WDK_plugin]);

    useEffect(() => {
        let timer1;
        let timer2;

        if (step.process_three) {

            timer1 = setTimeout(() => {

                setStepBystep(prev => ({
                    ...prev,
                    wdkit_active: { ...prev.wdkit_active, step_one: false, step_two: true, step_three: false }
                }));

                timer2 = setTimeout(() => {

                    setStepBystep(prev => ({
                        ...prev,
                        wdkit_active: { ...prev.wdkit_active, step_one: false, step_two: false, step_three: true }
                    }));

                    Setstep(prev => ({
                        ...prev,
                        process_two: false,
                        process_three: true
                    }));

                    const Tpae_onbording_end = async () => {
                        props.tpae_onbording_({ check_onboarding: 'hide' });
                        let form = new FormData();
                        form.append('action', 'tpae_dashboard_ajax_call');
                        form.append('nonce', nonce);
                        form.append('type', 'tpae_onboarding_setup');

                        await axios.post(ajax_url, form);


                        const queryParams = new URLSearchParams({
                            builder: builder,
                            // plugin: JSON.stringify(plugin),
                            free_pro: free_pro_type,
                            page_type: JSON.stringify(["websitekit"])
                        });

                        const finalUrl = `?page=wdesign-kit#/browse?${queryParams.toString()}`;
                        window.location.href = finalUrl;
                    }

                    Tpae_onbording_end()
                    localStorage.removeItem('tpae_import_step');
                    localStorage.removeItem('tpae_onboarding_step');

                }, 3000);

            },);

        }

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };

    }, [step.process_three]);

    const setupSteps = [
        {key:'enable_template', label:__('Enabling Website Templates', 'the-plus-addons-for-elementor-page-builder')},
        {key:'install_wdkit', label:__('Installing WDesignKit', 'the-plus-addons-for-elementor-page-builder')},
        {key:'wdkit_active', label:__('WDesignKit Activated', 'the-plus-addons-for-elementor-page-builder')},
    ];
    return (
        <ol className="tpae_onb__progress_list">
            {setupSteps.map(({key, label}) => {
                const state = stepBystep[key];
                const status = state.step_three ? 'completed' : state.step_two ? 'current' : 'default';
                return <li key={key} className={'tpae_onb__progress_item is-' + status}>
                    <span className="tpae_onb__progress_icon">
                        {status === 'current' ? <Spinner size="sm" /> : <NxIcon.checkCircle size={16} style={{color:status === 'completed' ? 'var(--nx-success)' : 'var(--nx-border)'}} />}
                    </span>
                    <span className="tpae_onb__progress_label">{label}</span>
                </li>;
            })}
        </ol>
    );

}

const get_redux = state => ({
    plugin_check: state.check_plugin.plugin_status_rx,
    tpae_dashboard_data: state.Dashboard_data.db_rx,
})

const set_redux = dispatch => ({
    tpae_set_userinfo: data => dispatch(Dashboard_a_rx(data)),
    tpae_set_widgets: data => dispatch(widgets_a_rx(data)),
    tpae_onbording_: (data) => dispatch(tpae_onbording_a_rx(data)),

})

export default connect(get_redux, set_redux)(tpae_wdkit_install)