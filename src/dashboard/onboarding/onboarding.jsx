import { connect } from 'react-redux';
import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { __, _n, sprintf } from '@wordpress/i18n';
import { widgets_a_rx, tpae_onbording_a_rx } from '../../redux/action';
import { Checkbox, Toggle, Input, CopyInput } from '../../components/nx-controls';
import { NxIcon } from '../../components/nx-ui-icons';
import { Accordion, FeatureList } from './onboarding-controls';
import widget_json from '../widgets/widget_list';
import ProNotice from '../pro-model/pro-notice';
import Tpae_wdkit from './tpae_wdkit';
import './onboarding.scss';
import './onboarding-shell.scss';

const OnboardingShell = ({
    steps = [],
    currentStep,
    onStepClick,
    onSkipSetup,
    title,
    subtitle,
    children,

    centre = false,
    wide = false,
    onBack,
    backLabel,
    skipAction,
    skipLabel,
    primary,
}) => {
    const position = Math.max(1, steps.findIndex((s) => s.step_number === currentStep) + 1);
    const pct = steps.length ? Math.round((position / steps.length) * 100) : 0;

    return (
        <div className="tpae_onb tpae-ds">
            <aside className="tpae_onb__rail">
                <div className="tpae_onb__rail_head">
                    <span className="tpae_onb__brand"><img src={tpae_db_object.tpae_url + "assets/svg/navbox/tpae-logomark.svg"} width="30" height="30" alt="" /><span className="nxt-nav__wordmark">{__("The Plus Addons", "the-plus-addons-for-elementor-page-builder")}</span></span>
                </div>

                <div className="tpae_onb__rail_body">
                    <div className="tpae_onb__progress">
                        <span className="tpae_onb__progress_label">
                            {sprintf(

                                __('Step %1$d of %2$d', 'the-plus-addons-for-elementor-page-builder'),
                                position,
                                steps.length
                            )}
                        </span>
                        <span className="tpae_onb__bar"><span style={{ width: pct + '%' }} /></span>
                    </div>

                    <nav className="tpae_onb__steps">
                        {steps.map((s, i) => {
                            const done = s.step_number < currentStep;
                            const current = s.step_number === currentStep;

                            return (
                                <button
                                    key={s.step_number}
                                    type="button"
                                    className={'tpae_onb__step' + (done ? ' is-done' : current ? ' is-current' : '')}

                                    disabled={!done}
                                    aria-current={current ? 'step' : undefined}
                                    onClick={() => done && onStepClick(s.step_number)}
                                >
                                    <span className="tpae_onb__marker">
                                        {done
                                            ? <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.25 13.5 8.75 18 19.75 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
                                            : i + 1}
                                    </span>
                                    <span className="tpae_onb__step_label">{s.step_name}</span>
                                </button>
                            );
                        })}
                    </nav>
                </div>

                <div className="tpae_onb__rail_foot">
                    <button type="button" className="tpae_onb__skip" onClick={onSkipSetup}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /></svg>
                        {__('Skip setup', 'the-plus-addons-for-elementor-page-builder')}
                    </button>
                </div>
            </aside>

            <div className="tpae_onb__stage">
                {(title || subtitle) &&
                    <div className="tpae_onb__head">
                        {title && <h3 className="tpae_onb__title">{title}</h3>}
                        {subtitle && <p className="tpae_onb__sub">{subtitle}</p>}
                    </div>
                }

                <div className="tpae_onb__scroll">
                    <div className={'tpae_onb__content' + (centre ? ' tpae_onb__content--centre' : '') + (wide ? ' tpae_onb__content--wide' : '')}>
                        {children}
                    </div>
                </div>

                {(onBack || skipAction || primary) &&
                    <div className="tpae_onb__foot">
                        {onBack
                            ? <button type="button" className="nx-btn nx-btn--secondary nx-btn--sm" onClick={onBack}>{backLabel || __('Back', 'the-plus-addons-for-elementor-page-builder')}</button>
                            : <span />
                        }
                        <span className="tpae_onb__foot_end">
                            {skipAction && <button type="button" className="nx-btn nx-btn--plain nx-btn--sm" onClick={skipAction}>{skipLabel || __('Skip', 'the-plus-addons-for-elementor-page-builder')}</button>}
                            {primary}
                        </span>
                    </div>
                }
            </div>
        </div>
    );
};


const Onboarding = (props) => {
    const plugin_url = tpae_db_object.tpae_url;
    const nonce = tpae_db_object.nonce;
    const ajax_url = tpae_db_object.ajax_url;
    const TpaePro = tpae_db_object.tpae_pro == '1';
    const [onBoardingStep, setOnBoardingStep] = useState(() => { const saved = parseInt(localStorage.getItem('tpae_onboarding_step'), 10); return 8 === saved ? 1 : saved || 1; });
    const [nextstep, setNextstep] = useState(() => localStorage.getItem('tpae_import_step') || '');
    const [widgetState, setWidgetState] = useState(widget_json.widgetList);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [showPopup, setShowPopup] = useState(false);
    const [WDK_plugin, setWDK_plugin] = useState(tpae_db_object.wdkit_plugin_status === 'active');
    const [Nexter_plugin, setNexter_plugin] = useState(false);
    /* Whether Nexter is installed is unknown until the plugin check is in (the
       store starts with a placeholder entry that names no plugin): until then
       step 4 offers no Enable button, so it does not show and then vanish. */
    const pluginsKnown = (props.plugin_check || []).some((p) => p?.name);
    const [installing, setInstalling] = useState('');
    const [template_list, settemplate_list] = useState([]);
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState(true);
    const [subscribe_btn, setSubscribe_btn] = useState(__('Subscribe', 'the-plus-addons-for-elementor-page-builder'));

    useEffect(() => {
        const plugins = props.plugin_check || [];
        setWDK_plugin(tpae_db_object.wdkit_plugin_status === 'active' || plugins.some(p => p.name === 'wdesignkit' && p.status === 'active'));
        setNexter_plugin(plugins.some(p => p.name === 'nexter-extension' && p.status === 'active'));
        if (props.tpae_dashboard_data?.success) setEmail(props.tpae_dashboard_data.user_email || '');
    }, [props.plugin_check, props.tpae_dashboard_data?.success]);

    useEffect(() => {
        let cancelled = false;
        const form = new FormData();
        form.append('action', 'tpae_dashboard_ajax_call');
        form.append('nonce', nonce);
        form.append('type', 'tpae_api_call');
        form.append('method', 'POST');
        form.append('api_url', tpae_db_object.tpae_wdkit_url + 'api/front/getfilterbrowsetemplates');
        form.append('url_body', JSON.stringify({ParPage: 12, CurrentPage: 1, builder_req: 1001, temp_type_req: 'websitekit', freepro_req: 'all'}));
        axios.post(ajax_url, form).then(({data}) => {
            if (!cancelled && data.HTTP_CODE === 200 && data.posts) settemplate_list(data.posts);
        }).catch(() => {});
        return () => { cancelled = true; };
    }, []);

    const go = (step) => {
        setError('');
        setOnBoardingStep(step);
        localStorage.setItem('tpae_onboarding_step', step);
        document.querySelector('.tpae_onb__scroll')?.scrollTo({top: 0});
    };
    const handle_import_step = (value) => {
        setNextstep(value);
        localStorage.setItem('tpae_import_step', value);
    };
    const handle_onbording_step = () => go(nextstep === 'import_web' ? 8 : 2);
    const afterTheme = () => go(TpaePro ? 6 : 5);
    /* Only PRO widgets are locked on a Free install - the same rule the Widgets page uses.
       The list used to name the free tags instead, which locked the DEPRECATED ones
       (Syntax Highlighter, Hover Card) without giving them a Pro badge. */
    const eligible = (widget) => TpaePro || widget.tag !== 'pro';
    const selectedCount = widgetState.flatMap(c => c.widgets).filter(w => eligible(w) && w.checked).length;
    const toggleWidget = (category, name, checked) => setWidgetState(previous => previous.map(c => c.name === category ? {...c, widgets:c.widgets.map(w => w.name === name ? {...w, checked} : w)} : c));
    const toggleCategory = (category, checked) => setWidgetState(previous => previous.map(c => c.name === category ? {...c, widgets:c.widgets.map(w => eligible(w) ? {...w, checked} : w)} : c));

    const saveWidgets = async () => {
        setSaving(true);
        setError('');
        const updated = {...props.tpae_widgets_list};
        let selected = [...(updated.check_elements || [])];
        widgetState.forEach(c => c.widgets.forEach(w => {
            if (w.checked) { if (!selected.includes(w.name)) selected.push(w.name); }
            else selected = selected.filter(name => name !== w.name);
        }));
        updated.check_elements = selected;
        const form = new FormData();
        form.append('action', 'tpae_dashboard_ajax_call');
        form.append('nonce', nonce);
        form.append('type', 'tpae_set_widget_list');
        form.append('widget_data', JSON.stringify(updated));
        try {
            const response = await axios.post(ajax_url, form);
            if (!response.data.success) throw new Error();
            props.tpae_set_widgets(updated);
            go(3);
        } catch (_) { setError(__('Could not save your widgets. Please try again.', 'the-plus-addons-for-elementor-page-builder')); }
        finally { setSaving(false); }
    };
    const installPlugin = async (name) => {
        setInstalling(name);
        setError('');
        const form = new FormData();
        form.append('action', 'tpae_dashboard_ajax_call');
        form.append('nonce', nonce);
        form.append('type', 'tpae_plugin_install');
        form.append('slug', name + '/' + name + '.php');
        form.append('name', name);
        try {
            const {data} = await axios.post(ajax_url, form);
            if (!data.success) throw new Error();
            if (name === 'wdesignkit') setWDK_plugin(true);
            else { setNexter_plugin(true); afterTheme(); }
        } catch (_) { setError(__('Installation failed. Please try again.', 'the-plus-addons-for-elementor-page-builder')); }
        finally { setInstalling(''); }
    };
        const subscribe_tpae = async (e) => {

            if (!isValidEmail(email)) {
                setEmailError(false);
                return;
            }

            setEmailError(true);
            const btn = e && e.target ? e.target : null;
            setSubscribe_btn(__('Subscribing…', 'the-plus-addons-for-elementor-page-builder'));
            if (btn) {
                btn.style.pointerEvents = 'none';
            }

            const encodedEmail = encodeURIComponent(email);
            const welcomeEmailUrl = `https://store.posimyth.com/?fluentcrm=1&route=contact&hash=f808721e-d3c0-4554-9146-2bc6a63a2974&email=${encodedEmail}`;

            await fetch(welcomeEmailUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': 'http://localhost/',
                },
                mode: 'no-cors',
            });
            setEmail('');
            setSubscribe_btn(__('Submitted !', 'the-plus-addons-for-elementor-page-builder'));

            setTimeout(() => {
                setSubscribe_btn(__('Subscribe', 'the-plus-addons-for-elementor-page-builder'));
                if (btn) {
                    btn.removeAttribute('style');
                }
            }, 2000);
        };

        const isValidEmail = (email) => {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        };

    const select_mode = () => {

        const handleSelection = (selection) => {
            handle_import_step(selection);
        };

        const importWebIcon = (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" aria-hidden="true" viewBox="0 0 40 40"><path fill="currentColor" d="M12.5 12a.5.5 0 0 0-.5.5v3h16v-3a.5.5 0 0 0-.5-.5zm3 5.5H12v10a.5.5 0 0 0 .5.5h3zm2 10.5V17.5H28v10a.5.5 0 0 1-.5.5zm-1 2h-4a2.5 2.5 0 0 1-2.5-2.5v-15a2.5 2.5 0 0 1 2.5-2.5h15a2.5 2.5 0 0 1 2.5 2.5v15a2.5 2.5 0 0 1-2.5 2.5z"/></svg>
        );

        const blocksIcon = (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" aria-hidden="true" viewBox="0 0 40 40"><path fill="currentColor" d="M12 10a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2zm0 2h5v5h-5zm0 9a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2zm0 2h5v5h-5zm9-11a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2zm7 0h-5v5h5zm-5 9a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2zm0 2h5v5h-5z"/></svg>
        );


        const Choice = ({ value, icon, title, description, note }) => {
            const selected = value === nextstep;

            return (
                <button
                    type="button"
                    className={'tpae_onb__choice' + (selected ? ' is-selected' : '')}
                    aria-pressed={selected}
                    onClick={() => handleSelection(value)}
                >
                    <span className="tpae_onb__choice_top">
                        <span className="tpae_onb__choice_icon">{icon}</span>
                        {selected &&
                            <span className="tpae_onb__choice_mark" aria-hidden="true">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M4.25 13.5 8.75 18 19.75 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" /></svg>
                            </span>
                        }
                    </span>

                    <span className="tpae_onb__choice_text">
                        <span className="tpae_onb__choice_title">{title}</span>
                        <span className="tpae_onb__choice_desc">{description}</span>
                    </span>

                    {note &&
                        <span className="tpae_onb__choice_note">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.6" /><path d="M12 16v-5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" /><path d="M12 8h.01" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /></svg>
                            {note}
                        </span>
                    }
                </button>
            );
        };

        return (
            <>
                <div className="tpae_onb__choices">
                    <Choice
                        value="import_web"
                        icon={importWebIcon}
                        title={__('Import a ready-made website', 'the-plus-addons-for-elementor-page-builder')}
                        description={__('Start from a finished design and change what you need. Quickest way to a complete site.', 'the-plus-addons-for-elementor-page-builder')}
                        note={__('Installs the WDesignKit plugin, which imports the templates and sections.', 'the-plus-addons-for-elementor-page-builder')}
                    />

                    <Choice
                        value="ele_widgets"
                        icon={blocksIcon}
                        title={__('Build with widgets', 'the-plus-addons-for-elementor-page-builder')}
                        description={__('Start from a blank page and design it yourself with The Plus Addons widgets.', 'the-plus-addons-for-elementor-page-builder')}
                    />
                </div>

            </>
        )
    }


    const select_widgets = () => (
        <div className="tpae_onb__cats">
            {widgetState.map(category => {
                const available = category.widgets.filter(eligible);
                return (
                    <section className="tpae_onb__cat" key={category.name}>
                        <header className="tpae_onb__cat_head">
                            <h3 className="tpae_onb__cat_title">{category.label}</h3>
                            <span className="tpae_onb__cat_count">{sprintf(__('%1$d of %2$d', 'the-plus-addons-for-elementor-page-builder'), available.filter(w => w.checked).length, available.length)}</span>
                            <Toggle label={sprintf(__('Enable all %s widgets', 'the-plus-addons-for-elementor-page-builder'), category.label)} checked={available.length > 0 && available.every(w => w.checked)} lock={category.widgets.length > 0 && available.length === 0} onLockClick={() => setShowPopup(true)} onChange={checked => toggleCategory(category.name, checked)} />
                        </header>
                        <div className="tpae_onb__cat_grid">
                            {category.widgets.map(widget => (
                                <div className="tpae_onb__block" key={widget.name}>
                                    <Checkbox label={widget.label} checked={!!widget.checked} lock={!eligible(widget)} onLockClick={() => setShowPopup(true)} onChange={checked => toggleWidget(category.name, widget.name, checked)} />
                                    {widget.tag === 'pro' && !TpaePro && <span className="nx-badge nx-badge--sm nx-badge--primary">{__('Pro', 'the-plus-addons-for-elementor-page-builder')}</span>}
                                    {widget.demoUrl && <a className="tpae_onb__block_demo" href={widget.demoUrl + '?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings'} target="_blank" rel="noopener noreferrer" aria-label={sprintf(__('Preview %s', 'the-plus-addons-for-elementor-page-builder'), widget.label)}><NxIcon.external size={12} /></a>}
                                </div>
                            ))}
                        </div>
                    </section>
                );
            })}
        </div>
    );
    const templates = () => (
        <div className="tpae_onb__tpl_grid">
            {template_list.length ? template_list.map((template, index) => (
                <a key={template.id || index} className="tpae_onb__tpl" href={template.post_url + '?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings'} target="_blank" rel="noopener noreferrer">
                    <span className="tpae_onb__tpl_shot"><img src={template.image_url || template.responsive_image?.[1]?.url} alt="" draggable={false} /></span>
                    <span className="tpae_onb__tpl_name">{template.title}</span>
                </a>
            )) : Array.from({length:8}, (_,index) => <div className="tpae_onb__tpl" key={index} aria-hidden="true"><span className="tpae_onb__tpl_placeholder" /><span className="tpae_onb__tpl_placeholder_name" /></div>)}
        </div>
    );
    const theme_builder = () => {
        const items = [
            {
                question: __('Why Do I Need a Theme Builder?', 'the-plus-addons-for-elementor-page-builder'),
                answer: (
                    <>
                        {__('Our Theme Builder gives you the capability to customize the Header, Footer, Single, and Archive Pages using The Plus Addons for Elementor dynamic Widgets.', 'the-plus-addons-for-elementor-page-builder')}
                        <br />
                        <br />
                        {__('You don’t need to rely on the limited controls of the customizer like Other themes. This makes the The Plus Addons for Elementor ecosystem truly limitless, allowing you to create every element with Widgets.', 'the-plus-addons-for-elementor-page-builder')}
                    </>
                )

            },
            {
                question: __('Will this work with any WordPress theme?', 'the-plus-addons-for-elementor-page-builder'),
                answer: __("Yes, the Nexter Extension works with any WordPress theme. That said, we highly recommend using it with the Nexter theme — it’s the lightest theme available, under 10KB, built with pure vanilla JavaScript and no jQuery. This ensures your website stays lightning fast and optimized. But don’t worry, you’re free to use any theme you like!", 'the-plus-addons-for-elementor-page-builder')
            },
            {
                question: __('Will it break my current website?', 'the-plus-addons-for-elementor-page-builder'),
                answer: __("Not at all! The Theme Builder is designed to integrate smoothly with your existing site. It won’t interfere with your current layout or content. You can activate and use it gradually, applying changes only when you’re ready.", 'the-plus-addons-for-elementor-page-builder')
            },
        ]


        return <div className="tpae_onb__builder">
            <div className="tpae_onb__builder_hero">
                <div className="tpae_onb__builder_intro">
                    <h2>{__('Design the whole site, not just its pages.', 'the-plus-addons-for-elementor-page-builder')}</h2>
                    <p>{__('Use the widgets you already know to shape the parts of your site that a theme usually controls.', 'the-plus-addons-for-elementor-page-builder')}</p>
                    <FeatureList columns={2} items={[
                        __('Free Elementor Header & Footer Builder', 'the-plus-addons-for-elementor-page-builder'),
                        __('Free Single, Archive & 404 Page Builder', 'the-plus-addons-for-elementor-page-builder'),
                        __('Pre-Made Theme Builder Section Templates', 'the-plus-addons-for-elementor-page-builder'),
                        __('100% Customisable with Widgets', 'the-plus-addons-for-elementor-page-builder'),
                    ]} />
                </div>
            </div>
            <div className="tpae_onb__builder_faq">
                <div className="tpae_onb__builder_faq_intro">
                    <h3>{__('Before you enable it', 'the-plus-addons-for-elementor-page-builder')}</h3>
                    <p>{__('A few quick answers about compatibility and what changes on your site.', 'the-plus-addons-for-elementor-page-builder')}</p>
                </div>
                <Accordion items={items.map((item, index) => ({id:index, title:item.question, content:item.answer}))} />
            </div>
        </div>;
    };
    const special_offer = () => {
        let spoffer_widlist = [
            {
                img_url: plugin_url + 'assets/images/on-boarding/image-1.png',
                wid_name: __('Horizontal & Vertical Mega Menu and Mobile Menus', 'the-plus-addons-for-elementor-page-builder')
            },

            {
                img_url: plugin_url + 'assets/images/on-boarding/image-2.png',
                wid_name: __('Complete WooCommerce Store Builder', 'the-plus-addons-for-elementor-page-builder')
            },

            {
                img_url: plugin_url + 'assets/images/on-boarding/image-3.png',
                wid_name: __('Ultimate Popup Builder,Off Canvas & Slide-ins', 'the-plus-addons-for-elementor-page-builder')
            },

            {
                img_url: plugin_url + 'assets/images/on-boarding/image-4.png',
                wid_name: __('Advanced Display Conditions for WooCommerce & more', 'the-plus-addons-for-elementor-page-builder')
            },

            {
                img_url: plugin_url + 'assets/images/on-boarding/image-5.png',
                wid_name: __('Listings with Ajax Search Bar & 15+ Filters', 'the-plus-addons-for-elementor-page-builder')
            },

            {
                img_url: plugin_url + 'assets/images/on-boarding/image-6.png',
                wid_name: __('Social Media Live Feed & Review Widgets', 'the-plus-addons-for-elementor-page-builder')
            },

            {
                img_url: plugin_url + 'assets/images/on-boarding/image-7.png',
                wid_name: __('Login/Register & Password Reset Form', 'the-plus-addons-for-elementor-page-builder')
            },

            {
                img_url: plugin_url + 'assets/images/on-boarding/image-1.png',
                wid_name: __('Custom Loop Skin for Posts,CPT & Woo Products', 'the-plus-addons-for-elementor-page-builder')
            },

        ]

        const offerFeatureItems = [
            __('Performance Optimized', 'the-plus-addons-for-elementor-page-builder'),
            __('120+ Elementor Widgets', 'the-plus-addons-for-elementor-page-builder'),
            __('160+ AI Abilities', 'the-plus-addons-for-elementor-page-builder'),
        ];


        return (
            <div className="tpae_onb__offer">

                <div className="nx-card tpae_onb__offer_card">
                    <div className="tpae_onb__offer_pitch">
                        <span className="nx-badge nx-badge--success nx-badge--sm">
                            {__('30 days money-back guarantee', 'the-plus-addons-for-elementor-page-builder')}
                        </span>

                        <h3 className="tpae_onb__offer_title">
                            {__('120+ Elementor widgets, FLAT 20% OFF', 'the-plus-addons-for-elementor-page-builder')}
                        </h3>

                        <div className="tpae_onb__offer_code">
                            <CopyInput
                                value="FIRST20"
                                label={__('Use code', 'the-plus-addons-for-elementor-page-builder')}
                                copyText={__('Copy', 'the-plus-addons-for-elementor-page-builder')}
                                copiedText={__('Copied', 'the-plus-addons-for-elementor-page-builder')}
                            />
                        </div>

                        <div className="tpae_onb__offer_actions">
                            <a
                                className="nx-btn nx-btn--primary nx-btn--sm"
                                href="https://theplusaddons.com/pricing/?utm_source=wpbackend&utm_medium=widgets&utm_campaign=plussettings"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {__('Upgrade now', 'the-plus-addons-for-elementor-page-builder')}
                            </a>
                            <a
                                className="nx-btn nx-btn--plain nx-btn--sm"
                                href="https://theplusaddons.com/elementor-widget/?utm_source=wpbackend&utm_medium=widgets&utm_campaign=plussettings"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {__('See every widget', 'the-plus-addons-for-elementor-page-builder')}
                            </a>
                        </div>
                    </div>

                    <aside className="tpae_onb__offer_aside">
                        <FeatureList items={offerFeatureItems} />
                    </aside>
                </div>

                <section className="tpae_onb__offer_more">
                    <h4 className="tpae_onb__offer_more_title">
                        {__('What PRO adds', 'the-plus-addons-for-elementor-page-builder')}
                    </h4>

                    <div className="tpae_onb__offer_grid">
                        {spoffer_widlist.map((data, index) => (
                            <figure className="tpae_onb__offer_item" key={index}>
                                <img src={data.img_url} alt="" draggable={false} />
                                <figcaption>{data.wid_name}</figcaption>
                            </figure>
                        ))}
                    </div>
                </section>
            </div>
        );
    }

    const stay_updated = () => (
        <div className="tpae_onb__updates">
            <div className="nx-card tpae_onb__panel">
                <div className="tpae_onb__panel_head">
                    <p className="tpae_onb__panel_note">{__('Join our 200K+ business owners, marketers and WordPress users.', 'the-plus-addons-for-elementor-page-builder')}</p>
                    <span className="nx-badge nx-badge--success nx-badge--sm">{__('No spam, ever', 'the-plus-addons-for-elementor-page-builder')}</span>
                </div>
                <div className="tpae_onb__subscribe">
                    <div className="tpae_onb__subscribe_field">
                        <Input type="email" aria-label={__('Email address', 'the-plus-addons-for-elementor-page-builder')} value={email} onChange={e => {setEmail(e.target.value); setEmailError(true);}} aria-invalid={!emailError} />
                        {!emailError && <span className="nx-error">{__('Enter a valid email address to subscribe.', 'the-plus-addons-for-elementor-page-builder')}</span>}
                    </div>
                    <button type="button" className="nx-btn nx-btn--secondary nx-btn--sm" onClick={subscribe_tpae}>{subscribe_btn}</button>
                </div>
            </div>
        </div>
    );
    const confirmation_all = () => {
        const twitterShareText = sprintf(__('Just added The Plus Addons for Elementor - @tpaelementor %s to my WordPress site.\n\nIt comes with 120+ widgets, so I can drop a bunch of extra plugins without slowing things down. Excited to see how it improves my build process.\n\n#WordPress #Elementor', 'the-plus-addons-for-elementor-page-builder'), window.location.origin);
        const shareText = twitterShareText;

        const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(twitterShareText)}`;


        const adminUrl = ajax_url.replace('admin-ajax.php', '');


        const nextSteps = [
            {
                key: 'page',
                icon: NxIcon.edit,
                title: __('Build your first page', 'the-plus-addons-for-elementor-page-builder'),
                body: __('Open the editor and drop in the widgets you just turned on.', 'the-plus-addons-for-elementor-page-builder'),
                href: adminUrl + 'post-new.php?post_type=page',
            },
            'import_web' === nextstep
                ? {
                    key: 'templates',
                    icon: NxIcon.grid,
                    title: __('Import a template', 'the-plus-addons-for-elementor-page-builder'),
                    body: __('Start from a finished design and change what you need.', 'the-plus-addons-for-elementor-page-builder'),
                    href: adminUrl + 'admin.php?page=theplus_welcome_page#/elementor_templates',
                }
                : {
                    key: 'blocks',
                    icon: NxIcon.grid,
                    title: __('Manage your widgets', 'the-plus-addons-for-elementor-page-builder'),
                    body: __('Turn any widget on or off later, whenever you need it.', 'the-plus-addons-for-elementor-page-builder'),
                    href: adminUrl + 'admin.php?page=theplus_welcome_page#/widgets',
                },
            {
                key: 'docs',
                icon: NxIcon.file,
                title: __('Read the docs', 'the-plus-addons-for-elementor-page-builder'),
                body: __('Guides for every widget, with examples you can copy.', 'the-plus-addons-for-elementor-page-builder'),
                href: 'https://theplusaddons.com/docs/?utm_source=wpbackend&utm_medium=widgets&utm_campaign=plussettings',
                external: true,
            },
        ];

        return (
            <div className="tpae_onb__done">

                <p className="tpae_onb__done_line">
                    <span className="tpae_onb__done_mark">
                        <NxIcon.check size={16} />
                    </span>
                    {/* translators: %d: Number of enabled widgets. */ sprintf(
                        _n(
                            '%d widget is enabled and ready in the editor.',
                            '%d widgets are enabled and ready in the editor.',
                            selectedCount,
                            'the-plus-addons-for-elementor-page-builder'
                        ),
                        selectedCount
                    )}
                </p>

                <section className="tpae_onb__next">
                    <h4 className="tpae_onb__next_title">{__('Where to go next', 'the-plus-addons-for-elementor-page-builder')}</h4>

                    <div className="tpae_onb__next_grid">
                        {nextSteps.map(({ key, icon: Icon, title, body, href, external }) => (
                            <a
                                className="tpae_onb__next_card"
                                key={key}
                                href={href}
                                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                {...(!external ? { onClick: openDashboardScreen(href) } : {})}
                            >
                                <span className="tpae_onb__next_icon"><Icon size={20} /></span>
                                <span className="tpae_onb__next_name">{title}</span>
                                <span className="tpae_onb__next_body">{body}</span>
                                <span className="tpae_onb__next_go" aria-hidden="true">
                                    <NxIcon.arrowRight size={16} />
                                </span>
                            </a>
                        ))}
                    </div>
                </section>

                <div className="tpae_onb__share">
                    <div className="tpae_onb__share_copy">
                        <p className="tpae_onb__share_ask">{__('Enjoying The Plus Addons so far?', 'the-plus-addons-for-elementor-page-builder')}</p>
                        <p className="tpae_onb__share_text">

                            {shareText}
                        </p>
                    </div>
                    <a
                        className="nx-btn nx-btn--secondary nx-btn--sm tpae_onb__share_btn"
                        href={twitterShareUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {__('Post on', 'the-plus-addons-for-elementor-page-builder')}
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M9.49 6.775 15.317 0h-1.382l-5.06 5.883L4.834 0H.172l6.112 8.895L.172 16h1.381l5.344-6.212L11.166 16h4.662l-6.34-9.225h.001zM7.597 8.974l-.62-.886L2.051 1.04h2.122L8.15 6.728l.618.886 5.17 7.393h-2.122L7.598 8.974z" /></svg>
                    </a>
                </div>
            </div>
        );

    };

    let nav_array = () => {
        if (!nextstep || 'ele_widgets' === nextstep) {
            let steps = [
                { step_number: 1, step_name: __('Select Mode', 'the-plus-addons-for-elementor-page-builder') },
                { step_number: 2, step_name: __('Select Widgets', 'the-plus-addons-for-elementor-page-builder') },
                { step_number: 3, step_name: __('Enable Template', 'the-plus-addons-for-elementor-page-builder') },
                { step_number: 4, step_name: __('Theme Builder', 'the-plus-addons-for-elementor-page-builder') },
            ];

            if (!TpaePro) {
                steps.push({ step_number: 5, step_name: __('Special Offer', 'the-plus-addons-for-elementor-page-builder') });
            }

            steps.push(
                { step_number: 6, step_name: __('Stay Updated', 'the-plus-addons-for-elementor-page-builder') },
                { step_number: 7, step_name: __('Confirmation', 'the-plus-addons-for-elementor-page-builder') }
            );
            return steps;
        } else if ('import_web' === nextstep) {
            let steps = [
                { step_number: 1, step_name: __('Select Mode', 'the-plus-addons-for-elementor-page-builder') },
                { step_number: 8, step_name: __('Select Template', 'the-plus-addons-for-elementor-page-builder') },
            ];
            return steps;
        }
        return [];
    };

    /* A card that opens another screen of this site's admin (a dashboard screen, or the
       editor for a new page). Setup counts as finished when you head there: for a
       dashboard screen the link alone would only change the hash and leave the wizard
       on screen, and for the editor the wizard would be waiting on step 7 when you
       came back. Finish setup first, then go. External cards (the docs) stay as they are. */
    const openDashboardScreen = (href) => async (e) => {
        e.preventDefault();
        await CloseOnboarding();
        window.location.href = href;
    };

    const CloseOnboarding = async () => {

        props.tpae_onbording_({ check_onboarding: 'hide' });

        let form = new FormData();
        form.append('action', 'tpae_dashboard_ajax_call');
        form.append('nonce', nonce);
        form.append('type', 'tpae_onboarding_setup');

        await axios.post(ajax_url, form);

        var menuItem = document.querySelector('#toplevel_page_theplus_welcome_page');

        if (menuItem) {
            menuItem.classList.remove('tpae-admin-notice-active');
        }

        localStorage.removeItem('tpae_import_step');
        localStorage.removeItem('tpae_onboarding_step');
    }

    const button = (label, onClick, disabled = false) => <button type="button" className="nx-btn nx-btn--primary nx-btn--sm" onClick={onClick} disabled={disabled}>{label}</button>;
    const next = () => go(onBoardingStep + 1);
    const chrome = (() => {
        const back = () => go(onBoardingStep === 6 && TpaePro ? 4 : onBoardingStep === 8 ? 1 : onBoardingStep - 1);
        switch (onBoardingStep) {
            case 1: return {title:__('How would you like to start?', 'the-plus-addons-for-elementor-page-builder'), subtitle:__('Either way you can change your mind later - nothing here is permanent.', 'the-plus-addons-for-elementor-page-builder'), centre:true, primary:button('import_web' !== nextstep || WDK_plugin ? __('Continue', 'the-plus-addons-for-elementor-page-builder') : __('Install & Activate WDesignKit', 'the-plus-addons-for-elementor-page-builder'), handle_onbording_step, !nextstep)};
            case 2: return {title:__('Which widgets do you want?', 'the-plus-addons-for-elementor-page-builder'), subtitle:sprintf(__('%d selected. Turn off what you will not use to keep the editor light - every widget stays available, and you can enable any of them later from the Widgets page.', 'the-plus-addons-for-elementor-page-builder'), selectedCount), wide:true, onBack:back, primary:button(saving ? __('Saving…', 'the-plus-addons-for-elementor-page-builder') : __('Continue', 'the-plus-addons-for-elementor-page-builder'), saveWidgets, saving)};
            case 3: return {title:__('Start from a ready-made website', 'the-plus-addons-for-elementor-page-builder'), subtitle:__('A thousand designs you can import whole and edit like anything else. Clicking the button installs and activates the free WDesignKit plugin from WordPress.org, which does the importing.', 'the-plus-addons-for-elementor-page-builder'), wide:true, onBack:back, skipAction:next, primary:button(installing ? __('Installing…', 'the-plus-addons-for-elementor-page-builder') : WDK_plugin ? __('Continue', 'the-plus-addons-for-elementor-page-builder') : __('Install & Activate WDesignKit', 'the-plus-addons-for-elementor-page-builder'), WDK_plugin ? next : () => installPlugin('wdesignkit'), !!installing)};
            case 4: return {title:__('Theme Builder', 'the-plus-addons-for-elementor-page-builder'), subtitle:__('Build headers, footers, archives and 404 pages with the Elementor widgets you already use. Clicking the button installs and activates the free Nexter Extension plugin from WordPress.org.', 'the-plus-addons-for-elementor-page-builder'), wide:true, onBack:back, skipAction:afterTheme, skipLabel:__('Not now', 'the-plus-addons-for-elementor-page-builder'), primary:pluginsKnown && !Nexter_plugin && button(installing ? __('Installing…', 'the-plus-addons-for-elementor-page-builder') : __('Install & Activate Nexter Extension', 'the-plus-addons-for-elementor-page-builder'), () => installPlugin('nexter-extension'), !!installing)};
            case 5: return {title:__('One offer before you go', 'the-plus-addons-for-elementor-page-builder'), subtitle:__('Nothing here expires if you skip it - the code works from the Dashboard too.', 'the-plus-addons-for-elementor-page-builder'), wide:true, onBack:back, primary:button(__('Continue', 'the-plus-addons-for-elementor-page-builder'), next)};
            case 6: return {title:__('Stay in the loop', 'the-plus-addons-for-elementor-page-builder'), subtitle:__('Occasional notes on new widgets and releases. Unsubscribe whenever you like.', 'the-plus-addons-for-elementor-page-builder'), centre:true, onBack:back, skipAction:() => go(7), primary:button(__('Continue', 'the-plus-addons-for-elementor-page-builder'), () => go(7))};
            case 7: return {title:__('You are set up', 'the-plus-addons-for-elementor-page-builder'), subtitle:__('Every widget you turned on is in the editor now. Change any of it from the Widgets page whenever you like.', 'the-plus-addons-for-elementor-page-builder'), wide:true, onBack:back, primary:button(__('Start using The Plus Addons', 'the-plus-addons-for-elementor-page-builder'), CloseOnboarding)};
            case 8: return {title:__('Setting up for website templates', 'the-plus-addons-for-elementor-page-builder'), subtitle:__('Getting WDesignKit ready to import Elementor templates and sections.', 'the-plus-addons-for-elementor-page-builder'), centre:true, onBack:back};
            default: return {};
        }
    })();
    const bodies = {1:select_mode, 2:select_widgets, 3:templates, 4:theme_builder, 5:special_offer, 6:stay_updated, 7:confirmation_all, 8:() => <Tpae_wdkit />};
    return <>
        <OnboardingShell steps={nav_array()} currentStep={onBoardingStep} onStepClick={go} onSkipSetup={CloseOnboarding} {...chrome}>
            {error && <p className="nx-error" role="alert">{error}</p>}
            {bodies[onBoardingStep]?.()}
        </OnboardingShell>
        {showPopup && <ProNotice setShowPopup={setShowPopup} />}
    </>;
};
const get_redux = state => ({tpae_widgets_list:state.widgets_data.widgets_rx, tpae_dashboard_data:state.Dashboard_data.db_rx, plugin_check:state.check_plugin.plugin_status_rx});
const set_redux = dispatch => ({tpae_set_widgets:data => dispatch(widgets_a_rx(data)), tpae_onbording_:data => dispatch(tpae_onbording_a_rx(data))});
export default connect(get_redux, set_redux)(Onboarding);
