import React, { useState, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import routes from '../router/routes.js';
import NavBox from './navigation_box/navbox';
import Onboarding from './onboarding/onboarding.jsx';
import NetworkOffline from './network_status/network_status.jsx';
import { NxEmpty } from '../components/nx-feedback';
import { connect } from 'react-redux';
import { __ } from '@wordpress/i18n';

const Dashboard = (props) => {
    const location = useLocation();

    /* Each screen fades and lifts in on arrival. Only the entrance animates:
       animating the outgoing screen too would mean keeping it mounted beside
       the new one, and these screens hold live plugin state.

       is-entering is applied for two frames so the browser commits the start
       state; removing it is what transitions. */
    const [routeEntering, setRouteEntering] = useState(false);
    const routeRef = useRef(null);

    useEffect(() => {
        setRouteEntering(true);
        const raf = requestAnimationFrame(() => requestAnimationFrame(() => setRouteEntering(false)));

        /* A new screen starts at its top rather than wherever the last one was
           scrolled to - the panel, not the window, owns the scroll here. */
        const panel = routeRef.current?.closest('.tpae_dash_inner_main_cover');
        if (panel) panel.scrollTop = 0;

        return () => cancelAnimationFrame(raf);
    }, [location.pathname]);

    const tpae_pro = tpae_db_object.tpae_pro;
    const r_get_onboridng = props?.tpae_onbording_data;
    const get_onboridng = tpae_db_object.onboarding_setup;

    const [show_obording, setShow_obording] = useState('null');
    const [isSkipByUrl, setIsSkipByUrl] = useState(false);
    const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);


    useEffect(() => {
        const checkSkipOnboarding = () => {
            const hash = window.location.hash;
            let skipByUrl = false;

            if (hash.includes('?')) {
                const queryString = hash.split('?')[1];
                const hashParams = new URLSearchParams(queryString);
                const skipParam = hashParams.get('tp_skip_onbording');

                if (skipParam !== null) {
                    setShow_obording('hide');
                    skipByUrl = true;
                    setIsSkipByUrl(true);
                }
            }

            if (!skipByUrl) {
                setIsSkipByUrl(false);
                if (r_get_onboridng?.check_onboarding === 'hide') {
                    setShow_obording('hide');
                } else if (r_get_onboridng?.check_onboarding === 'show') {
                    setShow_obording('show');
                } else if (get_onboridng === 'hide') {
                    setShow_obording('hide');
                } else {
                    setShow_obording('show');
                }
            }
        };

        checkSkipOnboarding();
        window.addEventListener('hashchange', checkSkipOnboarding);
        // return () => {
        //     window.removeEventListener('hashchange', checkSkipOnboarding);
        // };

    }, [get_onboridng, r_get_onboridng]);

    const Outside_click = (e) => {
        const drop_downs = document.querySelectorAll(".tpae_ctm_drpdwn_content.theplus_wp_show");
        if (!e.target.closest(".tpae_ctm_drpdwn_header")) {
            drop_downs.forEach(content => content.classList.remove("theplus_wp_show"));
        }
    };

    return (
        <>
            {show_obording === 'null' ? (
                ''
            ) : show_obording !== 'hide' ? (
                <Onboarding />
            ) : (
                <div className='theplus_dashboard_main_cover tpae-ds' onClick={Outside_click}>
                    <div className={`tpae_main_cover ${isSkipByUrl ? 'tpae_hide_menu' : ''}`}>
                        <div className='theplus_navbox_cover'>
                            <NavBox />
                        </div>
                        <div className='tpae_dash_inner_main_cover'>
                            <div ref={routeRef} className={'nxt_route' + (routeEntering ? ' is-entering' : '')}>
                                {!isOnline ? (
                                    <NetworkOffline />
                                ) : props.load_error ? (
                                    <NxEmpty
                                        className="tpae_load_error"
                                        title={__('The dashboard could not load.', 'the-plus-addons-for-elementor-page-builder')}
                                        description={__('Your settings are safe. Please reload the page to try again.', 'the-plus-addons-for-elementor-page-builder')}
                                        actions={<button type="button" className="nx-btn nx-btn--primary" onClick={() => window.location.reload()}>{__('Reload', 'the-plus-addons-for-elementor-page-builder')}</button>}
                                    />
                                ) : (
                                    <Routes>
                                        {routes.map((route, index) => (
                                            <Route key={index} path={route.path} element={route.element} />
                                        ))}
                                    </Routes>
                                )}
                            </div>
                        </div>
                        {/* A screen portals its settings panel in here, so the panel is a
                            third column of the shell beside the sidebar and the main
                            panel rather than living inside one of them. */}
                        <div id='tpae-shell-panel' className='nxt_shell_panel' />
                    </div>

                    {/* Out for now, as on the Nexter dashboard: the floating button
                        sits over the settings panel's Save. */}
                    {/* <SupportToggle /> */}
                </div>
            )}
        </>
    );
};

const get_redux = state => ({
    plugin_check: state.check_plugin.plugin_status_rx,
    tpae_onbording_data: state.Check_onbording.tpae_onbording_rx,
    load_error: !!state.Dashboard_data.db_rx?.load_error,
});

export default connect(get_redux)(Dashboard);
