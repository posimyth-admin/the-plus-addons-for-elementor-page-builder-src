import NxSidePanel from '../../components/nx-side-panel';
import { NxPanelGroup, NxPanelRow } from '../../components/nx-panel';
import { NxFeatureGrid, NxTitlebar } from '../../components/nx-page';
import { NxBlockGridSkeleton } from '../../components/nx-feedback';
import { NxTabs } from '../../components/nx-form';
import NxProNotice from '../../components/nx-pro-notice';
import NxSelect from '../../components/nx-select';
import NxSwitch from '../../components/nx-switch';
import { NxIcon } from '../../components/nx-ui-icons';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { saveWidgetList } from '../reusable/save_queue';
import { NxToasts, useNxToasts } from '../../components/nx-toast';
import extension_json from './extension.list.jsx'
import '../../style/plugin.scss';
import './extension.scss';
import { connect } from 'react-redux';
import { widgets_a_rx } from '../../redux/action.js';
import NotFound from '../widgets/not_found.jsx'
import SwitcherBox from '../widgets/setting_popup/widgets_setting.jsx';
import { __, sprintf } from '@wordpress/i18n';

/* Extension icons. The TPAE extensions have a glyph in the icon font
   (assets/fonts/style.css); the Nexter Extension features have none, so they
   take a matching interface icon. Anything unmapped keeps its first letter. */
const EXTENSION_GLYPH = {
  plus_cross_cp: 'cross-domain-copy-paste',
  plus_equal_height: 'equal-height',
  plus_section_column_link: 'wrapper-link',
  plus_custom_css: 'custom-css',
  plus_adv_scroll_interactions: 'smooth-scroll',
  plus_dynamic_tag: 'tp-custom-field',
  plus_text_global_animation: 'heading-animation',
  plus_image_global_animation: 'creative-image',
  plus_global_box_shadow: 'advanced-shadows',
  plus_global_gradient_color: 'design-tool',
  plus_global_dimensions: 'expand',
  plus_global_button: 'button',
  plus_global_scroll_animation: 'page-scroll',
  custom_width_column: 'custom-media-width-column',
  column_mouse_cursor: 'column-mouse-cursor',
  order_sort_column: 'order-width-column',
  column_sticky: 'sticky-column',
  plus_adv_shadow: 'advanced-shadows',
  plus_glass_morphism: 'glass-morphism',
  section_scroll_animation: 'section-scroll-animation',
  plus_display_rules: 'display-condition',
  plus_event_tracker: 'event-tracker',
  plus_continuous_animation: 'continuous-animation',
  plus_magic_scroll: 'magic-scroll',
  plus_mouse_move_parallax: 'mouse-move-parallax',
  plus_overlay_effect: 'overlay-special-effect',
  plus_tilt_parallax: 'tilt-3d-parallax',
  plus_tooltip: 'tooltip',
};

const EXTENSION_NX_ICON = {
  nexter_extension: 'sparkle',
  admin_role_switcher: 'eye',
  advanced_performance: 'power',
  branded_wp_admin: 'image',
  code_snippets: 'code',
  custom_font_upload: 'upload',
  custom_login_url: 'link',
  duplicate_post: 'copy',
  elementor_adfree: 'eye',
  image_upload_optimize: 'image',
  limit_login_attempt: 'lock',
  nexter_captcha: 'checkCircle',
  replace_text_url: 'edit',
  smtp_email: 'globe',
  theme_builder: 'grid',
  wp_debug_mode: 'warning',
};

const ExtensionIcon = ({ data }) => {
  const glyph = EXTENSION_GLYPH[data.name];
  if (glyph) {
    return <span className="nxt_block_icon tpae_block_icon" aria-hidden="true"><i className={'theplus-i-' + glyph} /></span>;
  }
  const Icon = NxIcon[EXTENSION_NX_ICON[data.name]];
  if (Icon) {
    return <span className="nxt_block_icon" aria-hidden="true"><Icon size={20} /></span>;
  }
  return <span className="nxt_block_icon is-fallback" aria-hidden="true">{(data.label || '').charAt(0)}</span>;
};

const Extension = (props) => {

    var plugin_url = tpae_db_object.tpae_url;
    var nonce = tpae_db_object.nonce;
    var ajax_url = tpae_db_object.ajax_url;
    var pro_plugin = tpae_db_object.tpae_pro;
    var plugin_status = props.plugin_check;

    const free_pro = tpae_db_object?.tpae_pro == '1' ? true : false;
    const [EnableWidget, setEnableWidget] = useState([]);
    const toasts = useNxToasts();

    /* A save the server did not take: the switches go back to what is saved and
       the screen says so, rather than showing a state that is not in the database. */
    const saveFailed = () => {
        toasts.push({
            tone: 'error',
            title: __('Your change was not saved.', 'the-plus-addons-for-elementor-page-builder'),
            body: __('The switch has been set back. Please check your connection and try again.', 'the-plus-addons-for-elementor-page-builder'),
            duration: 8000,
        });
    };
    const [FreePro, setFreePro] = useState('all');
    const [search_filter, setsearch_filter] = useState('');
    const [ActiveTab, setActiveTab] = useState('all');
    const [showPopup, setShowPopup] = useState(false);
    const [Nextercheck, SetNexter] = useState(false);
    const [NShowPopup, NexterPopup] = useState(false);
    const [NexterBtn, SetNexterBtn] = useState('Install & Activate Nexter Extension');
    const [activeIndex, setActiveIndex] = useState(0);
    const [Wlabel, setWlabel] = useState(0);

    const [scanning_txt, setscanning_txt] = useState('');
    const [used_ext, setused_ext] = useState();


    const [isPopupVisible, setisPopupVisible] = useState(false);
    const [moreoptionsName, SetMoreOptionsName] = useState();
    const [moreoptions, SetMoreOptions] = useState();
    const [tpWidget_Setting, setTpWidget_Setting] = useState([]);
    const [WidgetsOptionsKey, setWidgetsOptionsKey] = useState('');
    const [moreOptionsData, setMoreOptionsData] = useState({
        name: '',
        options: [],
        type: '',
        widget_name: '',
        discription: ''
    });


    useEffect(() => {
        const handleEsc = (event) => {
            if (event.key === "Escape") {
                setShowPopup(false);
                NexterPopup(false);
                setisPopupVisible(false);
            }
        };

        window.addEventListener("keydown", handleEsc);
        return () => {
            window.removeEventListener("keydown", handleEsc);
        };
    }, []);

    useEffect(() => {

        const nexterStatus = plugin_status?.find(
            (check_status) => check_status.name === 'nexter-extension' && check_status.status === 'active'
        );

        if (nexterStatus) {
            SetNexter(true);
        } else {
            SetNexter(false);
        }
    }, [plugin_status]);

    useEffect(() => {
        document.querySelector('.tpae_dash_inner_main_cover')?.scrollTo({ top: 0 });
    }, [FreePro, search_filter]);

    useEffect(() => {
        setEnableWidget(props?.tpae_widgets_list);
    }, [props?.tpae_widgets_list]);

    useEffect(() => {
        setWlabel(props.tpae_white_lable_data);
    }, [props.tpae_white_lable_data]);

    const EnableAllextension = async (status) => {

        const prev = EnableWidget;
        let new_data = { check_elements: props.tpae_widgets_list.check_elements, extras_elements: [] };

        if (status) {
            extension_json.widgetListExtra.map((categoryKey) => {
                categoryKey.widgets.map((w_data) => {
                    // if (w_data.name !== 'plus_adv_scroll_interactions') {
                    new_data.extras_elements.push(w_data.name);
                    // }
                })
            })

            setEnableWidget(new_data);
            props.tpae_set_widgets(new_data);
        } else {
            setEnableWidget(new_data);
            props.tpae_set_widgets(new_data);
        }

        /* Set back what did not save; switches clicked since stay as they are. */
        const back = await saveWidgetList(new_data, prev);
        if (back) {
          setEnableWidget(back);
          props.tpae_set_widgets(back);
          saveFailed();
        }
    }

    const Active_widget_count = (array, type) => {

        var w_count = 0;
        if (array?.length > 0) {
            array.map((widget) => {
                if (EnableWidget?.[type]?.includes(widget.name) && (widget.tag != 'pro' || free_pro)) {
                    w_count++;
                }
            })
        }

        return ' ' + w_count;
    };

    const get_enabel = (name, type, data) => {

        if (data.tag != 'pro' || free_pro) {
            if (EnableWidget?.[type]?.includes(name)) {
                return true;
            }
        }

        return false;
    }

    const Widget_disable = (w_data) => {

        if (free_pro) {
            return false;
        } else if (w_data.tag != 'pro') {
            return false;
        }

        return true;
    }

    const set_enabel = async (name, type) => {

        const prev = EnableWidget;
        /* A copy: the list is shared with the store, and editing it in place
           changed the saved-state snapshot along with the screen. */
        let list_array = EnableWidget?.[type] ? [...EnableWidget[type]] : [];
        var get_index = list_array.findIndex(widget => widget === name);

        if (-1 == get_index) {
            list_array.push(name);
        } else {
            list_array.splice(get_index, 1);
        }

        let new_data = Object.assign({}, EnableWidget, { [type]: list_array })

        setEnableWidget(new_data);
        props.tpae_set_widgets(new_data);

        /* Set back what did not save; switches clicked since stay as they are. */
        const back = await saveWidgetList(new_data, prev);
        if (back) {
          setEnableWidget(back);
          props.tpae_set_widgets(back);
          saveFailed();
        }
    }

    const isCategoryEnabled = (categoryWidgets) => {
        return categoryWidgets.some((widget) => get_enabel(widget.name, 'extras_elements', widget));
    };

    const isCategoryAllPro = (categoryWidgets) => {
        return categoryWidgets.length > 0 && categoryWidgets.every((widget) => widget.tag === 'pro');
    };

    const toggleCategory = async (categoryWidgets, enable) => {
        const prev = EnableWidget;
        let list_array = EnableWidget?.['extras_elements'] ? [...EnableWidget['extras_elements']] : [];

        categoryWidgets.forEach((widget) => {
            if (widget.tag === 'pro' && !free_pro) return;
            const idx = list_array.indexOf(widget.name);
            if (enable) {
                if (idx === -1) list_array.push(widget.name);
            } else {
                if (idx > -1) list_array.splice(idx, 1);
            }
        });

        const new_data = Object.assign({}, EnableWidget, { 'extras_elements': list_array });
        setEnableWidget(new_data);
        props.tpae_set_widgets(new_data);

        /* Set back what did not save; switches clicked since stay as they are. */
        const back = await saveWidgetList(new_data, prev);
        if (back) {
          setEnableWidget(back);
          props.tpae_set_widgets(back);
          saveFailed();
        }
    };

    const closePopup = () => {
        NexterPopup(false);
    };

    const nexter_poup_accordian = [
        {
            question: __('What is Nexter Extension? Why Do I Need an Extra Plugin for These Features?', 'the-plus-addons-for-elementor-page-builder'),
            answer: __('Nexter Extension is a unique set of features provided through a separate plugin. We’ve made it independent from The Plus Addons for Elementor widgets. While The Plus Addons focuses on extra Elementor widgets, Nexter Extension helps you prepare your WordPress site for production with better security and higher performance.', 'the-plus-addons-for-elementor-page-builder'),
        },
        {
            question: __('Do I Need to Pay Anything to Use These Features?', 'the-plus-addons-for-elementor-page-builder'),
            answer: __('Most of the Nexter Extensions are free, while only some are paid. These paid features are included for Pro users of The Plus Addons for Elementor. All Pro users also unlock Nexter Extension Pro.', 'the-plus-addons-for-elementor-page-builder'),
        },
        {
            question: __('Will This Affect My Site’s Performance?', 'the-plus-addons-for-elementor-page-builder'),
            answer: __('Not at all! These are great features designed to make your WordPress website more secure, faster, and smarter, saving you a lot of time. It’s a single plugin that eliminates multiple hassles, making it easy to create a powerful WordPress website.', 'the-plus-addons-for-elementor-page-builder'),
        }
    ];

    const CheckIcon = (<svg width="11" height="10" viewBox="0 0 11 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.5 0C6.15661 -9.78424e-09 6.80679 0.129329 7.41342 0.380602C8.02004 0.631876 8.57124 1.00017 9.03553 1.46447C9.49983 1.92876 9.86812 2.47995 10.1194 3.08658C10.3707 3.69321 10.5 4.34339 10.5 5C10.5 5.65661 10.3707 6.30679 10.1194 6.91342C9.86812 7.52004 9.49983 8.07124 9.03553 8.53553C8.57124 8.99983 8.02004 9.36812 7.41342 9.6194C6.80679 9.87067 6.15661 10 5.5 10C4.17392 10 2.90215 9.47322 1.96447 8.53553C1.02678 7.59785 0.5 6.32608 0.5 5C0.5 3.67392 1.02678 2.40215 1.96447 1.46447C2.90215 0.526784 4.17392 1.97602e-08 5.5 0ZM7.26667 3.47L4.875 5.86833L3.71167 4.705C3.67293 4.66626 3.62694 4.63553 3.57632 4.61456C3.5257 4.5936 3.47145 4.58281 3.41667 4.58281C3.36188 4.58281 3.30763 4.5936 3.25701 4.61456C3.2064 4.63553 3.16041 4.66626 3.12167 4.705C3.08293 4.74374 3.0522 4.78973 3.03123 4.84035C3.01026 4.89096 2.99947 4.94521 2.99947 5C2.99947 5.05479 3.01026 5.10904 3.03123 5.15965C3.0522 5.21027 3.08293 5.25626 3.12167 5.295L4.58 6.75333C4.6187 6.79214 4.66468 6.82292 4.71531 6.84393C4.76593 6.86493 4.82019 6.87574 4.875 6.87574C4.92981 6.87574 4.98407 6.86493 5.03469 6.84393C5.08532 6.82292 5.1313 6.79214 5.17 6.75333L7.85667 4.05833C7.93246 3.97964 7.97432 3.87433 7.97322 3.76508C7.97212 3.65583 7.92815 3.55138 7.85078 3.47423C7.77342 3.39709 7.66884 3.35341 7.55959 3.35262C7.45034 3.35183 7.34514 3.39398 7.26667 3.47Z" fill="white" /></svg>);

    const InstallPopup = () => {
        return (
            <div className="tpae-nexter-content">
                <div className="tpae-nexter-title">
                    {__('Get 22+ More Extensions for your WordPress Website', 'the-plus-addons-for-elementor-page-builder')}<br />
                    {__('with Nexter Extension', 'the-plus-addons-for-elementor-page-builder')}
                </div>
                <div className="tpae-features-ndic">
                    <ul><li>{CheckIcon}{__('Free Theme Builder for Elementor', 'the-plus-addons-for-elementor-page-builder')}</li>
                        <li>{CheckIcon}{__('Code Snippets', 'the-plus-addons-for-elementor-page-builder')}</li>
                        <li>{CheckIcon}{__('Extra Features', 'the-plus-addons-for-elementor-page-builder')}</li></ul>
                    <ul><li>{CheckIcon}{__('Security Hardener', 'the-plus-addons-for-elementor-page-builder')}</li>
                        <li>{CheckIcon}{__('Performance Booster', 'the-plus-addons-for-elementor-page-builder')}</li></ul>
                </div>
                <div className="tpae-install-activate">
                    <a className='tpae-nexter-btn' onClick={(e) => handleClick(e)}>{NexterBtn}</a>
                    <a href='https://nexterwp.com/nexter-extension/features/?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings' target="_blank" rel="noopener noreferrer" className='tpae-nexter-learn'>{__('Learn More', 'the-plus-addons-for-elementor-page-builder')}</a>
                </div>

                <div className="tpae-nexter-accordion">
                    {nexter_poup_accordian.map((item, index) => (
                        <div key={index} className="nexter-accordion-item">
                            <div className={`nexter-accordio-content ${activeIndex === index ? "tpae-nxt-content-opan" : ""}`} onClick={() => handleToggle(index)}>
                                <div className="tpae-next-accd-qui">{item.question}</div>
                                <div className='tpae-pm-lable'>
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        {activeIndex !== index && (<path d="M10 4.16675V15.8334" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />)}
                                        <path d="M4.16797 10H15.8346" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                            <div className={`tpae-accordion-ans ${activeIndex === index ? "opan-accordion" : ""}`}>{item.answer}</div>
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    const handleToggle = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const handleClick = async () => {

        SetNexterBtn('Installing Nexter');

        let form = new FormData();
        form.append('action', 'tpae_dashboard_ajax_call');
        form.append('nonce', nonce);
        form.append('type', 'tpae_plugin_install');
        form.append('slug', 'nexter-extension/nexter-extension.php');
        form.append('name', 'nexter-extension');

        var response = await axios.post(ajax_url, form);
        var data = response.data;

        if (data.success) {
            SetNexter(true);
            NexterPopup(false)
            SetNexterBtn('Installing Success');
        } else {
            SetNexterBtn('Installing Failed');
        }
    };

    const nexter_Plugin_url = (url, name) => {

        if ('theme_builder' === name) {
            const fullUrl = window.location.href;
            const baseUrl = fullUrl.split('wp-admin/')[0] + 'wp-admin/';
            return baseUrl + `edit.php?${url}`;
        } else {
            const fullUrl = window.location.href;
            const baseUrl = fullUrl.split('wp-admin/')[0] + 'wp-admin/';
            return baseUrl + `admin.php?${url}`;
        }
    }

    const Get_unused_widget = async () => {

        setscanning_txt('Scanning Extension...');

        let form = new FormData();
        form.append('action', 'tpae_dashboard_ajax_call');
        form.append('nonce', nonce);
        form.append('type', 'tpae_get_scan_extension');

        var response = await axios.post(ajax_url, form);

        if (response.status == 200) {
            setused_ext(response.data.used_extension);
        }
        setTimeout(() => {
            setscanning_txt('');
        }, 1200);
    }

    const Disable_unused = async () => {

        const prev = EnableWidget;
        let new_data = { check_elements: props.tpae_widgets_list.check_elements, extras_elements: props.tpae_widgets_list.extras_elements };
        new_data = Object.assign({}, new_data, { 'extras_elements': used_ext })

        setEnableWidget(new_data);
        props.tpae_set_widgets(new_data);

        /* Set back what did not save; switches clicked since stay as they are. */
        const back = await saveWidgetList(new_data, prev);
        if (back) {
          setEnableWidget(back);
          props.tpae_set_widgets(back);
          saveFailed();
        }
    }

    function tpae_scan_tag(data) {

        if ("plus_cross_cp" === data?.name || "plus_dynamic_tag" === data?.name) {
            return <div className='theplus_widget_used_top_tip'>{__("Default", 'the-plus-addons-for-elementor-page-builder')}</div>
        }

        if (Array.isArray(used_ext) && used_ext.includes(data?.name)) {
            return <div className='theplus_widget_used_top_tip'>{__("Used", 'the-plus-addons-for-elementor-page-builder')}</div>
        } else {
            return <div className='theplus_widget_used_top_tip'>{__("Unused", 'the-plus-addons-for-elementor-page-builder')}</div>
        }
    }

    function tpae_more_options(data) {
        setisPopupVisible(true)
        SetMoreOptionsName(data?.label)
        SetMoreOptions(data?.setting?.[0]?.option)
        setWidgetsOptionsKey(data?.name || '');
        setMoreOptionsData({
            name: data?.label || '',
            options: data?.setting?.[0]?.option || [],
            type: data?.setting?.[0]?.type || '',
            widget_name: data?.name || '',
            discription: data?.setting?.[0]?.discription || ''
        });
    }

    function tpae_setting_popup() {
        return (
            <>
                {moreOptionsData.type === 'features' ? (
                    <div className="nxt_panel_stack">
                        <NxPanelGroup>
                            {moreoptions?.map((data, index) => (
                                <NxPanelRow
                                    key={index}
                                    label={data.name}
                                    control={!(props.tpae_white_lable_data?.help_link == 'on') && data.url && '#' !== data.url &&
                                        <a className="nx-iconbtn nx-iconbtn--sm" href={data.url} target="_blank" rel="noopener noreferrer" aria-label={__('Open', 'the-plus-addons-for-elementor-page-builder') + ' ' + data.name} title={__('Read Docs', 'the-plus-addons-for-elementor-page-builder')}>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M12 8.667v4A1.333 1.333 0 0 1 10.667 14H3.333A1.333 1.333 0 0 1 2 12.667V5.333A1.333 1.333 0 0 1 3.333 4h4M10 2h4v4M6.667 9.333 14 2" stroke="currentColor" strokeWidth="1.333" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        </a>
                                    }
                                />
                            ))}
                        </NxPanelGroup>
                    </div>
                ) : moreOptionsData.type === 'swicher' ? (
                    <SwitcherBox
                        moreOptionsData={moreOptionsData}
                        // handleSwitchChange={handleSwitchChange}
                        WidgetsOptionsKey={WidgetsOptionsKey}
                        tpWidget_Setting={tpWidget_Setting}
                        free_pro={free_pro}
                        plugin_url={plugin_url}
                    />
                ) : (
                    null
                )
                }
            </>
        )
    }

    const TIER_TONE = { free: '', freemium: ' nx-badge--warning', Freemium: ' nx-badge--warning', pro: ' nx-badge--primary' };
    const helpOff = props.tpae_white_lable_data?.help_link == 'on';
    const showNexter = !(Wlabel?.plugin_ads == 'on');

    const matches = (data, keywords) => {
        if ('all' != FreePro && data?.tag != FreePro) return false;
        if (!search_filter) return true;
        const search = search_filter.toLowerCase();
        return data?.label?.toLowerCase().includes(search)
            || (keywords && Array.isArray(data?.keyword) && data.keyword.some((key) => key.toLowerCase().includes(search)));
    };

    const plusCats = extension_json.widgetListExtra
        .map((c) => ({ ...c, widgets: c.widgets.filter((d) => matches(d, true)) }))
        .filter((c) => c.widgets.length > 0);
    const nexterCats = showNexter
        ? extension_json.plus_extension.map((c) => ({ ...c, widgets: c.widgets.filter((d) => matches(d, false)) })).filter((c) => c.widgets.length > 0)
        : [];

    const categoryTabs = [
        { value: 'all', label: __('All', 'the-plus-addons-for-elementor-page-builder') },
        ...[...plusCats, ...nexterCats].map((c) => ({ value: c.name, label: c.label })),
    ];
    const currentCat = categoryTabs.some((t) => t.value === ActiveTab) ? ActiveTab : 'all';

    /* How many enabled extensions the scan found on no page. */
    const unusedCount = Array.isArray(used_ext)
        ? (EnableWidget?.extras_elements || []).filter((name) => !used_ext.includes(name) && 'plus_cross_cp' !== name && 'plus_dynamic_tag' !== name).length
        : null;

    const usageBadge = (data) => {
        if (!Array.isArray(used_ext)) return null;
        const always = 'plus_cross_cp' === data?.name || 'plus_dynamic_tag' === data?.name;
        const used = always || used_ext.includes(data?.name);
        return (
            <span className={'nx-badge nx-badge--sm nx-badge--outline nxt_block_usage' + (used ? '' : ' is-unused')}>
                {always ? __('Default', 'the-plus-addons-for-elementor-page-builder') : (used ? __('Used', 'the-plus-addons-for-elementor-page-builder') : __('Unused', 'the-plus-addons-for-elementor-page-builder'))}
            </span>
        );
    };

    /* The plugin's icon font carries widget marks only, so an extension shows
       its initial - the fallback the Nexter block cards use for blocks that
       register no icon. */
    const SettingsIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><circle cx="16" cy="7" r="2" stroke="currentColor" strokeWidth="1.5" /><circle cx="10" cy="17" r="2" stroke="currentColor" strokeWidth="1.5" /></svg>
    );

    const statusBadge = (data) => {
        const status = pro_plugin == '1' ? data.pro_status : data.status;
        return status
            ? <span className="nx-badge nx-badge--sm nx-badge--primary">{status}</span>
            : null;
    };

    const extensionCard = (data, index) => {
        const locked = data?.tag == 'pro' && !free_pro;
        const setting = data?.setting?.[0];
        const hasSettings = setting?.show === 'yes' && (setting?.type === 'features' || ((setting?.type === 'setting' || setting?.type === 'swicher') && free_pro));

        return (
            <div className={'nxt_card nxt_block_manage_box' + (locked ? ' block-pro' : '')} key={data.name || index}>
                <div className="nxt_block_top">
                    <ExtensionIcon data={data} />
                    {usageBadge(data)}
                    <div className="tpae_block_ctrls">
                        {hasSettings &&
                            <button type="button" data-nxt-panel-keep className="nx-iconbtn nx-iconbtn--sm" aria-label={sprintf(__('%s settings', 'the-plus-addons-for-elementor-page-builder'), data.label)} onClick={() => tpae_more_options(data)}>
                                <SettingsIcon />
                            </button>
                        }
                        <span onClick={() => { locked && setShowPopup(true) }}>
                            <NxSwitch
                                label={sprintf(__('Enable %s', 'the-plus-addons-for-elementor-page-builder'), data.label)}
                                onChange={() => set_enabel(data.name, 'extras_elements')}
                                checked={get_enabel(data.name, 'extras_elements', data)}
                                disabled={Widget_disable(data)}
                            />
                        </span>
                    </div>
                </div>

                <div className="nxt_block_meta">
                    <span className="nxt_block_title">{data.label}{statusBadge(data)}</span>
                    <span className={'nx-badge nx-badge--sm' + (TIER_TONE[data.tag] || '') + (data.tag === 'DEPRECATED' ? ' nx-badge--danger' : '')}>{data.tag}</span>
                </div>

                {(data.demoUrl || data.docUrl) && !helpOff &&
                    <div className="nxt_block_actions">
                        {data.demoUrl && <a className="nx-btn nx-btn--secondary nx-btn--sm" target="_blank" rel="noopener noreferrer" href={data.demoUrl + '?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings'}>{__('Live Demo', 'the-plus-addons-for-elementor-page-builder')}</a>}
                        {data.docUrl && <a className="nx-btn nx-btn--secondary nx-btn--sm" target="_blank" rel="noopener noreferrer" href={data.docUrl + '?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings'}>{__('Read Docs', 'the-plus-addons-for-elementor-page-builder')}</a>}
                    </div>
                }
            </div>
        );
    };

    /* A Nexter Extension feature: opens in Nexter once that plugin is
       active, and offers to install it until then. */
    const nexterCard = (data, index) => (
        <div className="nxt_card nxt_block_manage_box" key={data.name || index}>
            <div className="nxt_block_top">
                <ExtensionIcon data={data} />
                <div className="tpae_block_ctrls">
                    {!Nextercheck
                        ? <button type="button" className="nx-iconbtn nx-iconbtn--sm" aria-label={__('Install & Activate Nexter Extension', 'the-plus-addons-for-elementor-page-builder')} onClick={() => NexterPopup(true)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M4 17v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </button>
                        : <a className="nx-iconbtn nx-iconbtn--sm" href={nexter_Plugin_url(data.category_url, data.name)} target="_blank" rel="noopener noreferrer" aria-label={sprintf(__('Open %s in Nexter', 'the-plus-addons-for-elementor-page-builder'), data.label)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M12 8.667v4A1.333 1.333 0 0 1 10.667 14H3.333A1.333 1.333 0 0 1 2 12.667V5.333A1.333 1.333 0 0 1 3.333 4h4M10 2h4v4M6.667 9.333 14 2" stroke="currentColor" strokeWidth="1.333" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </a>
                    }
                </div>
            </div>

            <div className="nxt_block_meta">
                <span className="nxt_block_title">{data.label}{statusBadge(data)}</span>
                <span className={'nx-badge nx-badge--sm' + (TIER_TONE[data.tag] || '')}>{data.tag}</span>
            </div>

            {!helpOff &&
                <div className="nxt_block_actions">
                    <a className="nx-btn nx-btn--secondary nx-btn--sm" target="_blank" rel="noopener noreferrer" href="https://nexterwp.com/nexter-extension/features/?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings">{__('Live Demo', 'the-plus-addons-for-elementor-page-builder')}</a>
                    {data.docUrl && <a className="nx-btn nx-btn--secondary nx-btn--sm" target="_blank" rel="noopener noreferrer" href={data.docUrl + '?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings'}>{__('Read Docs', 'the-plus-addons-for-elementor-page-builder')}</a>}
                </div>
            }
        </div>
    );

    const category = (categoryKey, cards, nexter) => {
        const allPro = isCategoryAllPro(categoryKey.widgets);

        return (
            <div className="nxt_cat" key={categoryKey.name} id={'tp_' + categoryKey.name}>
                <div className="nxt_cat__head">
                    <div className="nxt_cat__heading">
                        <h3 className="nxt_cat__title">{categoryKey.label}</h3>
                        <span className="nx-badge nx-badge--outline">
                            {categoryKey.widgets.length}{__(' Total Extensions', 'the-plus-addons-for-elementor-page-builder')}
                            {!nexter && <> •{' '}{Active_widget_count(categoryKey.widgets, 'extras_elements')}{__(' Active', 'the-plus-addons-for-elementor-page-builder')}</>}
                        </span>
                    </div>
                    {!nexter &&
                        <span onClick={() => { allPro && !free_pro && setShowPopup(true) }}>
                            <NxSwitch
                                label={sprintf(__('Enable all %s', 'the-plus-addons-for-elementor-page-builder'), categoryKey.label)}
                                checked={isCategoryEnabled(categoryKey.widgets)}
                                disabled={allPro && !free_pro}
                                onChange={(checked) => { (!allPro || free_pro) && toggleCategory(categoryKey.widgets, checked) }}
                            />
                        </span>
                    }
                </div>
                <NxFeatureGrid cols={4}>
                    {categoryKey.widgets.map(cards)}
                </NxFeatureGrid>
            </div>
        );
    };

    /* On only when every extension "Enable All" would switch on is on, so the
       first click on a partly enabled site enables all instead of clearing all. */
    const allEnabled = extension_json.widgetListExtra.every((categoryKey) =>
        categoryKey.widgets.every((w_data) => (EnableWidget?.extras_elements || []).includes(w_data.name))
    );

    return (
        <div className="nxt_page">
            <div className="nxt_page_head">
                <NxTitlebar title={__('Extensions', 'the-plus-addons-for-elementor-page-builder')}>
                    <div className="nxt_head_toggle">
                        <span className="nxt_head_toggle__label">{__('Disable All', 'the-plus-addons-for-elementor-page-builder')}</span>
                        <NxSwitch label={__('Enable or disable all extensions', 'the-plus-addons-for-elementor-page-builder')} checked={allEnabled} onChange={(checked) => EnableAllextension(checked)} />
                        <span className="nxt_head_toggle__label">{__('Enable All', 'the-plus-addons-for-elementor-page-builder')}</span>
                    </div>
                </NxTitlebar>

                <div className="nxt_blocks_bar">
                    <div className="nxt_blocks_bar_ctrls">
                        <div className="nx-inputwrap nxt_search">
                            <span className="nx-inputwrap__icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M17 17L21 21" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /><path d="M19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19C15.4183 19 19 15.4183 19 11Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>
                            </span>
                            <input type="search" className="nx-input" value={search_filter} onChange={(e) => { setsearch_filter(e.target.value); document.querySelector('.tpae_dash_inner_main_cover')?.scrollTo({ top: 0 }); }} placeholder={__('Search extensions…', 'the-plus-addons-for-elementor-page-builder')} aria-label={__('Search extensions', 'the-plus-addons-for-elementor-page-builder')} />
                        </div>

                        <NxSelect className="nxt_tier" ariaLabel={__('Filter extensions by licence', 'the-plus-addons-for-elementor-page-builder')} value={FreePro} onChange={setFreePro} options={[{ value: 'all', label: __('All', 'the-plus-addons-for-elementor-page-builder') }, { value: 'free', label: __('Free', 'the-plus-addons-for-elementor-page-builder') }, { value: 'Freemium', label: __('Freemium', 'the-plus-addons-for-elementor-page-builder') }, { value: 'pro', label: __('Pro', 'the-plus-addons-for-elementor-page-builder') }]} />

                        <div className="nxt_scan">
                            {unusedCount !== null &&
                                <span className="nx-badge nx-badge--sm nx-badge--danger nxt_scan__count">{sprintf(__('%d unused', 'the-plus-addons-for-elementor-page-builder'), unusedCount)}</span>
                            }
                            <button
                                type="button"
                                className={'nx-btn nx-btn--secondary nx-btn--sm nxt_scan__btn' + (used_ext ? ' is-on' : '')}
                                onClick={() => { used_ext ? setused_ext() : Get_unused_widget() }}
                                disabled={!!scanning_txt}
                                aria-pressed={!!used_ext}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" fill="none" viewBox="0 0 16 17" aria-hidden="true"><path fill="currentColor" d="M1.5 6a.5.5 0 0 0 .5-.5V3a.5.5 0 0 1 .5-.5h2.75a.5.5 0 1 0 0-1H2.5A1.5 1.5 0 0 0 1 3v2.5a.5.5 0 0 0 .5.5Zm12-4.5h-2.75a.5.5 0 0 0 0 1h2.75a.5.5 0 0 1 .5.5v2.5a.5.5 0 0 0 1 0V3a1.5 1.5 0 0 0-1.5-1.5Zm1 9.5a.5.5 0 0 0-.5.5V14a.5.5 0 0 1-.5.5h-2.75a.5.5 0 0 0 0 1h2.75A1.5 1.5 0 0 0 15 14v-2.5a.5.5 0 0 0-.5-.5Zm-9.25 3.5H2.5A.5.5 0 0 1 2 14v-2.5a.5.5 0 0 0-1 0V14a1.5 1.5 0 0 0 1.5 1.5h2.75a.5.5 0 0 0 0-1ZM14.5 8h-13a.5.5 0 1 0 0 1h13a.5.5 0 0 0 0-1Z" /></svg>
                                {scanning_txt ? __('Scanning…', 'the-plus-addons-for-elementor-page-builder') : (used_ext ? __('Clear scan', 'the-plus-addons-for-elementor-page-builder') : __('Scan unused', 'the-plus-addons-for-elementor-page-builder'))}
                            </button>
                            {unusedCount > 0 &&
                                <button type="button" className="nx-btn nx-btn--secondary nx-btn--sm nxt_scan__disable" onClick={Disable_unused}>{__('Disable unused', 'the-plus-addons-for-elementor-page-builder')}</button>
                            }
                        </div>
                    </div>

                    <NxTabs
                        variant="pill"
                        className="nxt_cate_tabs"
                        ariaLabel={__('Extension categories', 'the-plus-addons-for-elementor-page-builder')}
                        options={categoryTabs}
                        value={currentCat}
                        onChange={(value) => { setActiveTab(value); document.querySelector('.tpae_dash_inner_main_cover')?.scrollTo({ top: 0 }); }}
                    />
                </div>
            </div>

            <div className="nxt_page_body">
                {props?.tpae_dashboard_data?.success &&
                    <div className="nxt_cats">
                        {plusCats.filter((c) => 'all' === currentCat || currentCat === c.name).map((c) => category(c, extensionCard, false))}
                        {nexterCats.filter((c) => 'all' === currentCat || currentCat === c.name).map((c) => category(c, nexterCard, true))}
                    </div>
                }
                {!props?.tpae_dashboard_data?.success && <NxBlockGridSkeleton className="is-extensions" />}
                {props?.tpae_dashboard_data?.success && 1 === categoryTabs.length && <NotFound type="extension" />}
            </div>

            <NxSidePanel open={isPopupVisible} title={`${moreoptionsName} ${moreOptionsData?.widget_name === 'plus_adv_scroll_interactions' ? __('Options', 'the-plus-addons-for-elementor-page-builder') : __('Features', 'the-plus-addons-for-elementor-page-builder')}`} byline={moreOptionsData.discription} onClose={() => setisPopupVisible(false)}>
                {isPopupVisible && tpae_setting_popup()}
            </NxSidePanel>

            {NShowPopup && (
                <div className="tpae-nexter-popup-scope">
                    <div className="tpae-nexter-popup" onClick={closePopup}>
                        <div className="tpae-nexter-bg" onClick={(e) => e.stopPropagation()}>
                            <button type="button" className="tpae-model-close nxt_pp__close" onClick={closePopup} aria-label={__('Close', 'the-plus-addons-for-elementor-page-builder')}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /></svg>
                            </button>
                            <InstallPopup />
                        </div>
                    </div>
                </div>
            )}

            {showPopup &&
                <NxProNotice
                    modal
                    onClose={() => setShowPopup(false)}
                    heading={__('This extension is a PRO feature', 'the-plus-addons-for-elementor-page-builder')}
                />
            }

            <NxToasts items={toasts.items} dismiss={toasts.dismiss} />
        </div>
    )
}

const get_redux = state => ({
    plugin_check: state.check_plugin.plugin_status_rx,
    tpae_widgets_list: state.widgets_data.widgets_rx,
    tpae_dashboard_data: state.Dashboard_data.db_rx,
    tpae_white_lable_data: state.White_label.white_lable_rx,
})

const set_redux = dispatch => ({
    tpae_set_extra_option: data => dispatch(extra_option_a_rx(data)),
    tpae_set_widgets: data => dispatch(widgets_a_rx(data)),
})

export default connect(get_redux, set_redux)(Extension)
