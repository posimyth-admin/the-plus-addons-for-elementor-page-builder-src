import NxSidePanel from '../../components/nx-side-panel';
import { NxPanelGroup, NxPanelRow } from '../../components/nx-panel';
import { NxFeatureGrid, NxTitlebar } from '../../components/nx-page';
import { NxBlockGridSkeleton } from '../../components/nx-feedback';
import { NxTabs } from '../../components/nx-form';
import NxProNotice from '../../components/nx-pro-notice';
import NxSelect from '../../components/nx-select';
import NxSwitch from '../../components/nx-switch';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { saveWidgetList } from '../reusable/save_queue';
import { NxToasts, useNxToasts } from '../../components/nx-toast';
/* Only the WDesignKit install/download dialog still reads these rules. */
import './widgets.scss';
import widget_json from './widget_list.jsx'
import NotFound from './not_found.jsx'
import Setting_popup from './setting_popup/setting_popup.jsx'

import { connect } from 'react-redux';
import SwitcherBox from './setting_popup/widgets_setting.jsx';
import { wdkit_widgets_a_rx, widgets_a_rx, widgets_setting_a_rx } from '../../redux/action.js';

import { __, sprintf } from '@wordpress/i18n';

/* The icon font names a glyph after the widget's label, not its key. These are
   the widgets whose key does not give the glyph's class on its own. */
const WIDGET_ICON_CLASS = {
  tp_countdown: 'count-down',
  tp_messagebox: 'message-box',
  tp_post_navigation: 'post-prev-next',
  tp_style_list: 'stylish-list',
  tp_table_content: 'table-of-content',
  tp_adv_text_block: 'advance-text-block',
  tp_header_extras: 'header-meta-content',
  tp_horizontal_scroll_advance: 'horizontal-scroll',
  tp_image_factory: 'creative-image',
  tp_advanced_typography: 'advanced-tpography',
  tp_shape_divider: 'advanced-separators',
  tp_hovercard: 'hover-card',
  tp_wp_bodymovin: 'lottiefiles-animation',
  tp_off_canvas: 'popup-builder-offcanvas',
  tp_blog_listout: 'blog-listing',
  tp_clients_listout: 'clients-listing',
  tp_gallery_listout: 'gallery-listing',
  tp_team_member_listout: 'team-members',
  tp_testimonial_listout: 'testimonial',
  tp_search_filter: 'search-filters',
  tp_plus_form: 'form',
  tp_product_listout: 'product-listing',
  tp_wp_quickview: 'quick-view',
  tp_woo_myaccount: 'woo-my-account',
  tp_woo_single_image: 'woo-product-images',
};

const widgetIconClass = (name = '') =>
  'theplus-i-' + (WIDGET_ICON_CLASS[name] || name.replace(/^tp_/, '').replace(/_/g, '-'));

const Widgets = (props) => {

  const [EnableWidget, setEnableWidget] = useState([]);
  const toasts = useNxToasts();
  const [FreePro, setFreePro] = useState('all');
  const [search_filter, setsearch_filter] = useState('');
  const [used_widget, setused_widget] = useState();
  /* Where each used widget is, from the scan: { widget_name: [ { id, title, type, status, status_label, edit_url, view_url } ] }. */
  const [used_in, setused_in] = useState({});
  const [usedInWidget, setUsedInWidget] = useState(null);
  const [ActiveTab, setActiveTab] = useState('all');
  const [scanning_txt, setscanning_txt] = useState('');
  const [unused_widget_txt, setunused_widget_txt] = useState('');
  const [showPopup, setShowPopup] = useState({ 'plus_extra': false, 'widgets': false });
  const [buttonText, setButtonText] = useState('Install & Activate WDesignKit');
  const [WDK_plugin, setWDK_plugin] = useState(false);
  const [widget_data, setwidget_data] = useState('');
  const [WshowPopup, WsetShowPopup] = useState(false);
  const [wdkloader, setwdkloader] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [update_wdk, setupdate_wdk] = useState(false);

  const [filtered_widget, setfiltered_widget] = useState([]);
  const [wdk_filtered_widget, setwdk_filtered_widget] = useState([]);
  const [widget_notfound, setwidget_notfound] = useState(false);

  const [isPopupVisible, setisPopupVisible] = useState(false);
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
    const params = new URLSearchParams(window.location.search);
    const openSetting = params.get('open_setting');
    if (openSetting === 'form') {
      setisPopupVisible(true);
      setMoreOptionsData({
        name: 'Form',
        options: [],
        type: 'setting',
        widget_name: 'Form',
        discription: ''
      });
    }
  }, []);

  const wdkit_poup_accordian = [
    {
      question: __("Why Do I Need to Install WDesignKit If I Already Have The Plus Addons for Elementor?", 'the-plus-addons-for-elementor-page-builder'),
      answer: __("Using WDesignKit you will get access of extra Elementor Widgets, which is not part of The Plus Addons for Elementor. Those widgets built from Widget Builder of WDesignKit and You can edit them from our Easy to Use Widget Builder as well.", 'the-plus-addons-for-elementor-page-builder')
    },
    {
      question: __("Why Can’t These Widgets Be Part of The Plus Addons for Elementor?", 'the-plus-addons-for-elementor-page-builder'),
      answer: __("We designed The Plus Addons to focus on essential and core widgets that are required for most websites. WDesignKit, on the other hand, is a library with specialized widgets. You can download only those you want to use in WDesignKit.", 'the-plus-addons-for-elementor-page-builder')
    },
    {
      question: __("Will the Widgets Remain If I Remove WDesignKit?", 'the-plus-addons-for-elementor-page-builder'),
      answer: __("No, the widgets will be removed if you delete WDesignKit, as it is required for widgets used from WDesignKit.", 'the-plus-addons-for-elementor-page-builder')
    },
    {
      question: __("Will This Affect My Website Performance?", 'the-plus-addons-for-elementor-page-builder'),
      answer: __("Not at all. Performance is our priority. WDesignKit will load assets of only widgets you downloaded and used on on that page. No extra assets will be loaded ever.", 'the-plus-addons-for-elementor-page-builder')
    }
  ];

  var plugin_url = tpae_db_object.tpae_url;
  var nonce = tpae_db_object.nonce;
  var ajax_url = tpae_db_object.ajax_url;
  var pro_plugin = tpae_db_object.tpae_pro;
  const free_pro = tpae_db_object?.tpae_pro == '1' ? true : false;

  useEffect(() => {
    setTpWidget_Setting(props?.tp_widgets_setting);
  }, [props?.tp_widgets_setting]);

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape") {
        let updatepopup = { 'plus_extra': false, 'widgets': false };
        setShowPopup(updatepopup);
        setisPopupVisible(false);
        WsetShowPopup(false);
        removeUrlParam("open_setting")
      }
    };

    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  useEffect(() => {

    // close iframe after widget successfully downloaded.
    const handleIframe = (event) => {
      if (event.data && event.data === "closePopup") {
        setupdate_wdk(true);
      }
    };
    window.addEventListener("message", handleIframe);

    return () => { window.removeEventListener('message', handleIframe); };
  }, [])

  useEffect(() => {
    // Check Installed plugins
    if (props?.tpae_dashboard_data?.success) {
      let plugin_list = props.plugin_check;

      if (plugin_list.length > 0) {
        let index = plugin_list.findIndex((plg) => plg.name == 'wdesignkit')
        if (index > -1 && plugin_list[index]?.status == "active") {
          setWDK_plugin(true);
        }
      }

      // Get Enabled Widget list
      setEnableWidget(props?.tpae_widgets_list);
    }
  }, [props?.tpae_dashboard_data?.success])

  /* Follow the store, as Extensions does: an Extensions save that fails after
     the user has come here sets the shared list back there. */
  useEffect(() => {
    if (props?.tpae_dashboard_data?.success && props?.tpae_widgets_list) {
      setEnableWidget(props.tpae_widgets_list);
    }
  }, [props?.tpae_widgets_list]);

  useEffect(() => {
    Update_filter();
  }, [FreePro, search_filter, props.wdkit_widgets_list]);

  const Update_filter = () => {

    // --- WDKit Widgets Filter ---
    let wdkit_widgets_list = [];

    if (props?.tpae_white_lable_data?.plugin_ads !== 'on' && props.wdkit_widgets_list?.length > 0) {
      wdkit_widgets_list = props.wdkit_widgets_list
        .filter((data) => {
          if (FreePro === 'all') return true;
          return data?.free_pro === FreePro;
        })
        .filter((data) => {
          if (search_filter === '') return true;
          const search = search_filter.toLowerCase();
          return (
            data?.title?.toLowerCase().includes(search) ||
            data?.name?.toLowerCase().includes(search)
          );
        });
    }

    setwdk_filtered_widget(wdkit_widgets_list);

    // --- TPAE Widgets Filter ---
    const tpae_widgets = widget_json.widgetList
      .map((categoryKey) => {
        const filteredWidgets = categoryKey.widgets
          .filter((data) => {
            if (FreePro === 'all') return true;
            return data?.tag === FreePro;
          })
          .filter((data) => {
            if (search_filter === '') return true;

            const search = search_filter.toLowerCase();

            // Search in multiple fields
            return (
              data?.label?.toLowerCase().includes(search) ||
              data?.name?.toLowerCase().includes(search) ||
              data?.tag?.toLowerCase().includes(search) ||
              data?.status?.toLowerCase().includes(search) ||
              data?.pro_status?.toLowerCase().includes(search) ||
              (data?.keyword?.some?.((kw) => kw.toLowerCase().includes(search)))
            );
          });

        if (filteredWidgets.length > 0) {
          return { ...categoryKey, widgets: filteredWidgets };
        }
        return undefined;
      })
      .filter(Boolean);

    setfiltered_widget(tpae_widgets);

    setwidget_notfound(!(tpae_widgets.length > 0) && !(wdkit_widgets_list.length > 0));
  };


  const Wdk_accordian = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handleClick = async () => {

    setButtonText('Installing WDesignKit');

    let form = new FormData();
    form.append('action', 'tpae_dashboard_ajax_call');
    form.append('nonce', nonce);
    form.append('type', 'tpae_plugin_install');
    form.append('slug', 'wdesignkit/wdesignkit.php');
    form.append('name', 'wdesignkit');

    var response = await axios.post(ajax_url, form);
    var data = response.data;

    if (data.success) {
      setButtonText('Installed WDesignKit');
      setWDK_plugin(true);
      setwdkloader(true);
      WsetShowPopup('download');
    } else {
      setButtonText('Installation Failed');
    }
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

  const Get_unused_widget = async () => {

    setscanning_txt('Scanning Widgets...');

    let form = new FormData();
    form.append('action', 'tpae_dashboard_ajax_call');
    form.append('nonce', nonce);
    form.append('type', 'tpae_get_scan_widgets');

    var response = await axios.post(ajax_url, form);
    if (response.status == 200) {
      setunused_widget_txt(response.data.message);

      let used_widgets = response?.data?.widgets ? Object.keys(response.data.widgets) : []
      setused_widget(used_widgets);
      setused_in(response?.data?.used_in && 'object' === typeof response.data.used_in ? response.data.used_in : {});
    }

    setTimeout(() => {
      setscanning_txt('');
    }, 1200);
  }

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

  const Disable_unused = async () => {

    const prev = EnableWidget;
    let new_data = { check_elements: [], extras_elements: props.tpae_widgets_list.extras_elements };
    new_data = Object.assign({}, new_data, { 'check_elements': used_widget })
    setEnableWidget(new_data);
    props.tpae_set_widgets(new_data);

    /* Set back what did not save; switches clicked since stay as they are. */
    const back = await saveWidgetList(new_data, prev);
    if (back) {
      setEnableWidget(back);
      props.tpae_set_widgets(back);
      saveFailed();
    }

    clearScan()
  }

  const clearScan = () => {
    setused_widget()
    setused_in({})
    setUsedInWidget(null)
    setunused_widget_txt('')
  }

  const EnableAllWidget = async (status) => {
    const prev = EnableWidget;
    let new_data = { check_elements: [], extras_elements: props.tpae_widgets_list.extras_elements };

    if (status) {
      widget_json.widgetList.map((categoryKey) => {
        categoryKey.widgets.map((w_data) => {
          if (free_pro || w_data.tag != 'pro') {
            new_data.check_elements.push(w_data.name);
          }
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

  const Total_widget_count = (cat_name) => {

    let w_array = widget_json?.widgetList ? widget_json.widgetList : [];
    let index = w_array.findIndex((w_data) => w_data.name == cat_name);

    if (index > -1) {
      var total_widget = widget_json.widgetList[index].widgets.length;
      return total_widget;
    } else {
      return '0';
    }
  };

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

  const isCategoryEnabled = (categoryWidgets) => {
    return categoryWidgets.some((widget) => get_enabel(widget.name, 'check_elements', widget));
  };

  const isCategoryAllPro = (categoryWidgets) => {
    return categoryWidgets.length > 0 && categoryWidgets.every((widget) => widget.tag === 'pro');
  };

  const toggleCategory = async (categoryWidgets, enable) => {
    const prev = EnableWidget;
    let list_array = EnableWidget?.['check_elements'] ? [...EnableWidget['check_elements']] : [];

    categoryWidgets.forEach((widget) => {
      if (widget.tag === 'pro' && !free_pro) return;
      const idx = list_array.indexOf(widget.name);
      if (enable) {
        if (idx === -1) list_array.push(widget.name);
      } else {
        if (idx > -1) list_array.splice(idx, 1);
      }
    });

    const new_data = Object.assign({}, EnableWidget, { 'check_elements': list_array });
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

  const Pro_requirement = (type) => {
    let updatepopup = Object.assign({}, showPopup, { [type]: true })
    setShowPopup(updatepopup);
  }

  const Close_pro = () => {
    let updatepopup = { 'plus_extra': false, 'widgets': false };
    setShowPopup(updatepopup);
  }

  const wdk_ifram = () => {
    const Close_loader = () => {

      if (wdkloader) {
        const handleIframe = (event) => {
          if (event.data && event.data === "openPopup") {
            setwdkloader(false);
          }
        };

        window.addEventListener("message", handleIframe);
      }
    }

    let path_name = window?.location?.pathname ? window.location.pathname : '';
    let site_url = window.location.origin + path_name + `?page=wdesign-kit#/theplus_popup?id=${widget_data}`;

    return (
      <div className='tpae-popup-ifram-content'>
        <iframe id='wdk-ifram-content' src={site_url}></iframe>
        {Close_loader()}
      </div>
    );
  }

  const Handle_widget = (status, id, name) => {

    if (status) {
      var wd_type = 'Publish';
    } else {
      var wd_type = 'Darft';
    }

    let form = new FormData();
    form.append('action', 'tpae_dashboard_ajax_call');
    form.append('nonce', nonce);
    form.append('type', 'tpae_update_wdk_widget');
    form.append('p_type', wd_type);
    form.append('w_unique', id);
    form.append('w_name', name);

    var response = axios.post(ajax_url, form);

    var old_list = wdk_filtered_widget ? wdk_filtered_widget : [];
    let fn_index = old_list.findIndex((wdk) => wdk.w_unique == id);

    if (fn_index > -1) {
      let new_obj = Object.assign({}, old_list[fn_index], { 'w_type': wd_type })
      old_list.splice(fn_index, 1, new_obj);

      setwdk_filtered_widget(old_list);
      props.set_wdkit_widgets(old_list);
    }
  }

  const Install_wdk = () => {

    var content_tik = <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none"><path fill="#020202" d="M5.5 0a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm1.767 3.47L4.875 5.868 3.712 4.705a.417.417 0 0 0-.59.59L4.58 6.753a.417.417 0 0 0 .59 0l2.687-2.695a.417.417 0 0 0-.59-.588Z" /></svg>

    return (
      <div className="tpae-popup-content">
        <div className="tpae-popup-title">
          {__('Get Access to 50+ More Unique Elementor', 'the-plus-addons-for-elementor-page-builder')}<br />
          {__('Widgets from WDesignKit', 'the-plus-addons-for-elementor-page-builder')}
        </div>
        <div className="tpae-features-dic">
          <ul>
            <li>{content_tik}{__('Get Access to 1000+ Elementor Templates', 'the-plus-addons-for-elementor-page-builder')}</li>
            <li>{content_tik}{__('50+ Unique Elementor Widgets', 'the-plus-addons-for-elementor-page-builder')}</li></ul>
          <ul>
            <li>{content_tik}{__('Custom Elementor Widget Builder', 'the-plus-addons-for-elementor-page-builder')}</li>
            <li>{content_tik}{__('100% Customizable Widgets', 'the-plus-addons-for-elementor-page-builder')}</li>
          </ul>
        </div>
        <div className="tpae-install-activate">
          <a className='tpae-install-btn' onClick={(e) => handleClick(e)}>{buttonText}</a>
          <a className='tpae-learn-more' href='https://wdesignkit.com/' target='_blank' rel="noopener noreferrer">{__('Learn More', 'the-plus-addons-for-elementor-page-builder')}</a>
        </div>

        <div className="tpae-popup-accordion">
          {wdkit_poup_accordian.map((item, index) => (
            <div key={index} className="tpae-accordion-item">
              <div className={`tpae-accordio-content ${activeIndex === index ? "tpae-content-opan" : ""}`} onClick={() => Wdk_accordian(index)}>
                <div className="tpae-accd-qui">{item.question}</div>
                <div className="tpae-accd-ans-svg">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {activeIndex !== index && (<path d="M10 4.16675V15.8334" stroke="#020202" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />)}
                    <path d="M4.16797 10H15.8346" stroke="#020202" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div className={`tpae-accd-ans ${activeIndex === index ? "opan-accordion" : ""}`}>{item.answer}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const WdsignPopup = (props) => {

    return (
      <div className="tpae-wdkit-popup" onClick={() => Close_popup()}>
        <div className="tpae-content-bg" onClick={(e) => e.stopPropagation()}>
          <div className='tpae-popup-wdk-body'>
            {wdkloader && (WshowPopup == 'download') &&
              <div className='theplus-wkit-loader'>
                <div className='theplus-wkit-loader-outer'>
                  <div className='theplus-wkit-loader-inner'></div>
                </div>
              </div>
            }
            {WshowPopup == 'install' &&
              Install_wdk()
            }
            {WshowPopup == 'download' &&
              wdk_ifram()
            }
          </div>
        </div>
      </div>
    )
  }

  function tpae_more_options(data) {

    setisPopupVisible(true);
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
        {moreOptionsData.type === 'setting' ? (
          <Setting_popup setisPopupVisible={setisPopupVisible} />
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
          <div className="nxt_panel_stack">
            <NxPanelGroup>
              {moreOptionsData.options?.map((data, index) => (
                <NxPanelRow
                  key={index}
                  label={data.name}
                  control={!(props.tpae_white_lable_data?.help_link == 'on') && data.url && '#' !== data.url &&
                    <a className="nx-iconbtn nx-iconbtn--sm" href={data.url + '?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings'} target="_blank" rel="noopener noreferrer" aria-label={__('Open', 'the-plus-addons-for-elementor-page-builder') + ' ' + data.name} title={__('Read Docs', 'the-plus-addons-for-elementor-page-builder')}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M12 8.667v4A1.333 1.333 0 0 1 10.667 14H3.333A1.333 1.333 0 0 1 2 12.667V5.333A1.333 1.333 0 0 1 3.333 4h4M10 2h4v4M6.667 9.333 14 2" stroke="currentColor" strokeWidth="1.333" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </a>
                  }
                />
              ))}
            </NxPanelGroup>
          </div>
        )
        }

      </>
    )
  }

  /* The scan sends at most 51 places per widget; 50 are listed and a 51st means "50+". */
  const USED_IN_MAX = 50;
  const usedInCount = (list) => (list.length > USED_IN_MAX ? USED_IN_MAX + '+' : String(list.length));

  function usedInList(list) {
    return (
      <div className="nxt_panel_stack">
        <NxPanelGroup>
          {list.slice(0, USED_IN_MAX).map((item) => (
            <NxPanelRow
              key={item.id}
              className={'tpae_usage_row' + ('trash' === item.status ? ' is-trash' : '')}
              label={item.title}
              description={[item.type, item.status_label].filter(Boolean).join(' · ')}
              control={
                <span className="tpae_usage_links">
                  {item.view_url &&
                    <a className="nx-btn nx-btn--secondary nx-btn--sm" href={item.view_url} target="_blank" rel="noopener noreferrer" aria-label={/* translators: %s: Page, post or template title. */ sprintf(__('View %s', 'the-plus-addons-for-elementor-page-builder'), item.title)}>{__('View', 'the-plus-addons-for-elementor-page-builder')}</a>
                  }
                  {item.edit_url &&
                    <a className="nx-btn nx-btn--secondary nx-btn--sm" href={item.edit_url} target="_blank" rel="noopener noreferrer" aria-label={'trash' === item.status
                      ? /* translators: %s: Page, post or template title. */ sprintf(__('Open %s in the trash', 'the-plus-addons-for-elementor-page-builder'), item.title)
                      : /* translators: %s: Page, post or template title. */ sprintf(__('Edit %s with Elementor', 'the-plus-addons-for-elementor-page-builder'), item.title)}>
                      {'trash' === item.status ? __('Open Trash', 'the-plus-addons-for-elementor-page-builder') : __('Edit', 'the-plus-addons-for-elementor-page-builder')}
                    </a>
                  }
                </span>
              }
            />
          ))}
        </NxPanelGroup>
        {list.length > USED_IN_MAX &&
          <p className="tpae_usage_more">{__('Only the first 50 are shown.', 'the-plus-addons-for-elementor-page-builder')}</p>
        }
      </div>
    );
  }

  const removeUrlParam = (param) => {
    const url = new URL(window.location.href);
    url.searchParams.delete(param);
    window.history.replaceState({}, "", url.toString());
  };

  const TIER_TONE = { free: '', freemium: ' nx-badge--warning', pro: ' nx-badge--primary' };
  const tierOptions = [
    { value: 'all', label: __('All', 'the-plus-addons-for-elementor-page-builder') },
    { value: 'free', label: __('Free', 'the-plus-addons-for-elementor-page-builder') },
    { value: 'freemium', label: __('Freemium', 'the-plus-addons-for-elementor-page-builder') },
    { value: 'pro', label: __('Pro', 'the-plus-addons-for-elementor-page-builder') },
  ];

  const showWdk = props?.tpae_white_lable_data?.plugin_ads != 'on';
  const helpOff = props.tpae_white_lable_data?.help_link == 'on';

  /* How many enabled widgets the scan found on no page - what "Disable
     unused" would switch off. */
  const unusedCount = used_widget
    ? (EnableWidget?.check_elements || []).filter((name) => !used_widget.includes(name)).length
    : null;

  const categoryTabs = [
    { value: 'all', label: __('All', 'the-plus-addons-for-elementor-page-builder') },
    ...filtered_widget.map((c) => ({ value: c.name, label: c.label })),
    ...(showWdk && wdk_filtered_widget.length > 0 ? [{ value: 'tp_wd_widgets', label: __('WDesignKit', 'the-plus-addons-for-elementor-page-builder') }] : []),
  ];

  /* A tab that the current search has emptied falls back to All rather than
     leaving the page blank under a selected tab with no count. */
  const currentCat = categoryTabs.some((t) => t.value === ActiveTab) ? ActiveTab : 'all';

  const SettingsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><circle cx="16" cy="7" r="2" stroke="currentColor" strokeWidth="1.5" /><circle cx="10" cy="17" r="2" stroke="currentColor" strokeWidth="1.5" /></svg>
  );

  const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M4 17v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );

  const widgetCard = (data, index) => {
    const locked = data?.tag == 'pro' && !free_pro;
    const setting = data?.setting?.[0];
    const hasSettings = setting?.show === 'yes' && (setting?.type === 'features' || setting?.type === 'swicher' || (setting?.type === 'setting' && free_pro));
    const status = pro_plugin == '1' ? data.pro_status : data.status;

    return (
      <div className={'nxt_card nxt_block_manage_box' + (locked ? ' block-pro' : '')} key={data.name || index}>
        <div className="nxt_block_top">
          <span className="nxt_block_icon tpae_block_icon" aria-hidden="true"><i className={widgetIconClass(data.name)} /></span>

          {used_widget && (used_widget.includes(data.name) && used_in?.[data.name]?.length
            ? <button
                type="button"
                data-nxt-panel-keep
                className="nx-badge nx-badge--sm nx-badge--outline nxt_block_usage tpae_usage_btn"
                aria-label={/* translators: %s: Widget name. */ sprintf(__('See where %s is used', 'the-plus-addons-for-elementor-page-builder'), data.label)}
                onClick={() => setUsedInWidget(data)}
              >
                {/* translators: %s: Number of pages, posts or templates the widget is on. */ sprintf(
                  __('Used · %s', 'the-plus-addons-for-elementor-page-builder'),
                  usedInCount(used_in[data.name])
                )}
              </button>
            : <span className={'nx-badge nx-badge--sm nx-badge--outline nxt_block_usage' + (used_widget.includes(data.name) ? '' : ' is-unused')}>
                {used_widget.includes(data.name) ? __('Used', 'the-plus-addons-for-elementor-page-builder') : __('Unused', 'the-plus-addons-for-elementor-page-builder')}
              </span>
          )}

          <div className="tpae_block_ctrls">
            {hasSettings &&
              <button type="button" data-nxt-panel-keep className="nx-iconbtn nx-iconbtn--sm" aria-label={sprintf(__('%s settings', 'the-plus-addons-for-elementor-page-builder'), data.label)} onClick={() => tpae_more_options(data)}>
                <SettingsIcon />
              </button>
            }
            <span onClick={() => { locked && Pro_requirement('widgets') }}>
              <NxSwitch
                label={sprintf(__('Enable %s widget', 'the-plus-addons-for-elementor-page-builder'), data.label)}
                onChange={() => set_enabel(data.name, 'check_elements')}
                checked={get_enabel(data.name, 'check_elements', data)}
                disabled={Widget_disable(data)}
              />
            </span>
          </div>
        </div>

        <div className="nxt_block_meta">
          <span className="nxt_block_title">
            {data.label}
            {status &&
              <span className="nx-badge nx-badge--sm nx-badge--primary">{status}</span>
            }
          </span>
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

  /* WDesignKit widgets have no icon of their own: show the WDesignKit "W"
     (from assets/images/wdesignkit/wdkit-tredmark.svg) in the icon colour. */
  const WdkMark = () => (
    <svg width="24" height="16" viewBox="0 6 36 24" fill="currentColor" focusable="false"><path d="M36 16.4633L24.5182 30L18 24.0387L11.4817 30L0 16.4633L6.51825 10.502L13.6644 18.9161V6H22.3356V18.9161L29.4818 10.502L33.6379 14.2897L36 16.4633Z" /></svg>
  );

  const wdkCard = (data, index) => (
    <div className="nxt_card nxt_block_manage_box nxt_wdesign_block_list" key={data.id || index}>
      <div className="nxt_block_top">
        <span className="nxt_block_icon tpae_block_icon" aria-hidden="true"><WdkMark /></span>
        <div className="tpae_block_ctrls">
          {WDK_plugin && data.w_type
            ? <NxSwitch label={sprintf(__('Publish %s', 'the-plus-addons-for-elementor-page-builder'), data.title)} checked={data.w_type === 'Publish'} onChange={(checked) => Handle_widget(checked, data.w_unique, data.title)} />
            : <button type="button" className="nx-iconbtn nx-iconbtn--sm nxt_wdk_get" aria-label={sprintf(__('Download %s', 'the-plus-addons-for-elementor-page-builder'), data.title)} onClick={() => { if (WDK_plugin) { WsetShowPopup('download'); setwdkloader(true); } else { WsetShowPopup('install'); } setwidget_data(data.id); }}><DownloadIcon /></button>
          }
        </div>
      </div>

      <div className="nxt_block_meta">
        <span className="nxt_block_title">{data.title}</span>
        <span className={'nx-badge nx-badge--sm' + (TIER_TONE[data.free_pro] || '')}>{data.free_pro}</span>
      </div>

      {data.live_demo && !helpOff &&
        <div className="nxt_block_actions nxt_feature__actions--single">
          <a className="nx-btn nx-btn--secondary nx-btn--sm" target="_blank" rel="noopener noreferrer" href={data.live_demo + '?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings'}>{__('Live Demo', 'the-plus-addons-for-elementor-page-builder')}</a>
        </div>
      }
    </div>
  );

  const Widget_data = () => (
    <div className="nxt_cats">
      {filtered_widget.map((categoryKey) => {
        if ('all' !== currentCat && currentCat !== categoryKey.name) return null;

        const allPro = isCategoryAllPro(categoryKey.widgets);

        return (
          <div className="nxt_cat" key={categoryKey.name} id={'tp_' + categoryKey.name}>
            <div className="nxt_cat__head">
              <div className="nxt_cat__heading">
                <h3 className="nxt_cat__title">{categoryKey.label}</h3>
                <span className="nx-badge nx-badge--outline">{Total_widget_count(categoryKey.name)}{__(' Total Widgets', 'the-plus-addons-for-elementor-page-builder')} •{Active_widget_count(categoryKey.widgets, 'check_elements')}{__(' Active', 'the-plus-addons-for-elementor-page-builder')}</span>
              </div>
              <span onClick={() => { allPro && !free_pro && Pro_requirement('widgets') }}>
                <NxSwitch
                  label={sprintf(__('Enable all %s widgets', 'the-plus-addons-for-elementor-page-builder'), categoryKey.label)}
                  checked={isCategoryEnabled(categoryKey.widgets)}
                  disabled={allPro && !free_pro}
                  onChange={(checked) => { (!allPro || free_pro) && toggleCategory(categoryKey.widgets, checked) }}
                />
              </span>
            </div>
            <NxFeatureGrid cols={4}>
              {categoryKey.widgets.map(widgetCard)}
            </NxFeatureGrid>
          </div>
        );
      })}

      {showWdk && wdk_filtered_widget.length > 0 && ('all' === currentCat || 'tp_wd_widgets' === currentCat) &&
        <div className="nxt_cat" id="tp_wd_widgets">
          <div className="nxt_cat__head">
            <div className="nxt_cat__heading">
              <h3 className="nxt_cat__title">{__('WDesignKit Widgets', 'the-plus-addons-for-elementor-page-builder')}</h3>
              <span className="nx-badge nx-badge--outline">{(props.wdkit_widgets_list?.length || 0)}{__(' Total Widgets', 'the-plus-addons-for-elementor-page-builder')}</span>
            </div>
          </div>
          <NxFeatureGrid cols={4}>
            {(search_filter ? wdk_filtered_widget : wdk_filtered_widget.slice(0, 30)).map(wdkCard)}
          </NxFeatureGrid>
          {!search_filter && wdk_filtered_widget.length > 30 &&
            <div className="nxt_cat__more">
              <a className="nx-btn nx-btn--secondary nx-btn--sm" href={WDK_plugin ? 'admin.php?page=wdesign-kit#/browse' : 'https://wdesignkit.com/widgets/?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings'} target={WDK_plugin ? '_self' : '_blank'} rel="noopener noreferrer">
                {__('Browse All Widgets', 'the-plus-addons-for-elementor-page-builder')}
              </a>
            </div>
          }
        </div>
      }

      {WshowPopup &&
        /* The popup's rules live under these two old class names; the scope
           class flattens their layout so the pair adds nothing to the page. */
        <div className="tpae-catwise-wid-manage-cov tpae-wdkit-scope">
          <div className="tpae-wid-box-cover">
            {WdsignPopup()}
          </div>
        </div>
      }

      <NxSidePanel open={isPopupVisible} title={sprintf(__('%s Features', 'the-plus-addons-for-elementor-page-builder'), moreOptionsData.name)} byline={moreOptionsData.discription} onClose={() => { setisPopupVisible(false); removeUrlParam('open_setting'); }}>
        {isPopupVisible && tpae_setting_popup()}
      </NxSidePanel>

      <NxSidePanel
        open={!!usedInWidget}
        title={usedInWidget
          ? /* translators: %s: Widget name. */ sprintf(__('Where %s is used', 'the-plus-addons-for-elementor-page-builder'), usedInWidget.label)
          : ''}
        byline={__('Pages, posts and templates that have this widget, including drafts and items in the trash.', 'the-plus-addons-for-elementor-page-builder')}
        onClose={() => setUsedInWidget(null)}
      >
        {usedInWidget && usedInList(used_in?.[usedInWidget.name] || [])}
      </NxSidePanel>
    </div>
  );

  const Close_popup = (update) => {

    if (update || update_wdk) {

      var old_list = wdk_filtered_widget ? wdk_filtered_widget : [];
      let fn_index = old_list.findIndex((wdk) => wdk.id == widget_data);

      if (fn_index > -1) {
        let new_obj = Object.assign({}, old_list[fn_index], { 'w_type': "Publish" })
        old_list.splice(fn_index, 1, new_obj)

        setwdk_filtered_widget(old_list);
        props.set_wdkit_widgets(old_list);
      }
    }

    WsetShowPopup(false);
    setupdate_wdk(false);
  }

  /* On only when every widget "Enable All" would switch on is on, so the
     first click on a partly enabled site enables all instead of clearing all. */
  const allEnabled = widget_json.widgetList.every((categoryKey) =>
    categoryKey.widgets.every((w_data) => (!free_pro && w_data.tag == 'pro') || (EnableWidget?.check_elements || []).includes(w_data.name))
  );

  return (
    <div className="nxt_page">
      <div className="nxt_page_head">
        <NxTitlebar title={__('Widgets', 'the-plus-addons-for-elementor-page-builder')}>
          <div className="nxt_head_toggle">
            <span className="nxt_head_toggle__label">{__('Disable All', 'the-plus-addons-for-elementor-page-builder')}</span>
            <NxSwitch label={__('Enable or disable all widgets', 'the-plus-addons-for-elementor-page-builder')} checked={allEnabled} onChange={(checked) => EnableAllWidget(checked)} />
            <span className="nxt_head_toggle__label">{__('Enable All', 'the-plus-addons-for-elementor-page-builder')}</span>
          </div>
        </NxTitlebar>

        {/* Controls at the top, the category tabs under them, sharing the
            head's rule - the Nexter Blocks bar. */}
        <div className="nxt_blocks_bar">
          <div className="nxt_blocks_bar_ctrls">
            <div className="nx-inputwrap nxt_search">
              <span className="nx-inputwrap__icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M17 17L21 21" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /><path d="M19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19C15.4183 19 19 15.4183 19 11Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>
              </span>
              <input
                type="search"
                className="nx-input"
                value={search_filter}
                onChange={(e) => { setsearch_filter(e.target.value); document.querySelector('.tpae_dash_inner_main_cover')?.scrollTo({ top: 0 }); }}
                placeholder={__('Search widgets…', 'the-plus-addons-for-elementor-page-builder')}
                aria-label={__('Search widgets', 'the-plus-addons-for-elementor-page-builder')}
              />
            </div>

            <NxSelect className="nxt_tier" ariaLabel={__('Filter widgets by licence', 'the-plus-addons-for-elementor-page-builder')} value={FreePro} onChange={setFreePro} options={tierOptions} />

            {/* One control with two states: off it offers the scan, on it
                carries the result and gives it back. */}
            <div className="nxt_scan">
              {unusedCount !== null &&
                <span className="nx-badge nx-badge--sm nx-badge--danger nxt_scan__count">{sprintf(__('%d unused', 'the-plus-addons-for-elementor-page-builder'), unusedCount)}</span>
              }
              <button
                type="button"
                className={'nx-btn nx-btn--secondary nx-btn--sm nxt_scan__btn' + (used_widget ? ' is-on' : '')}
                onClick={() => { used_widget ? clearScan() : Get_unused_widget() }}
                disabled={!!scanning_txt}
                aria-pressed={!!used_widget}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" fill="none" viewBox="0 0 16 17" aria-hidden="true"><path fill="currentColor" d="M1.5 6a.5.5 0 0 0 .5-.5V3a.5.5 0 0 1 .5-.5h2.75a.5.5 0 1 0 0-1H2.5A1.5 1.5 0 0 0 1 3v2.5a.5.5 0 0 0 .5.5Zm12-4.5h-2.75a.5.5 0 0 0 0 1h2.75a.5.5 0 0 1 .5.5v2.5a.5.5 0 0 0 1 0V3a1.5 1.5 0 0 0-1.5-1.5Zm1 9.5a.5.5 0 0 0-.5.5V14a.5.5 0 0 1-.5.5h-2.75a.5.5 0 0 0 0 1h2.75A1.5 1.5 0 0 0 15 14v-2.5a.5.5 0 0 0-.5-.5Zm-9.25 3.5H2.5A.5.5 0 0 1 2 14v-2.5a.5.5 0 0 0-1 0V14a1.5 1.5 0 0 0 1.5 1.5h2.75a.5.5 0 0 0 0-1ZM14.5 8h-13a.5.5 0 1 0 0 1h13a.5.5 0 0 0 0-1Z" /></svg>
                {scanning_txt ? __('Scanning…', 'the-plus-addons-for-elementor-page-builder') : (used_widget ? __('Clear scan', 'the-plus-addons-for-elementor-page-builder') : __('Scan unused', 'the-plus-addons-for-elementor-page-builder'))}
              </button>
              {unusedCount > 0 &&
                <button type="button" className="nx-btn nx-btn--secondary nx-btn--sm nxt_scan__disable" onClick={Disable_unused}>
                  {__('Disable unused', 'the-plus-addons-for-elementor-page-builder')}
                </button>
              }
            </div>
          </div>

          <NxTabs
            variant="pill"
            className="nxt_cate_tabs"
            ariaLabel={__('Widget categories', 'the-plus-addons-for-elementor-page-builder')}
            options={categoryTabs}
            value={currentCat}
            onChange={(value) => { setActiveTab(value); document.querySelector('.tpae_dash_inner_main_cover')?.scrollTo({ top: 0 }); }}
          />
        </div>
      </div>

      <div className="nxt_page_body">
        {props?.tpae_dashboard_data?.success ? Widget_data() : <NxBlockGridSkeleton />}
        {widget_notfound && <NotFound />}
      </div>

      {showPopup.widgets &&
        <NxProNotice
          modal
          onClose={Close_pro}
          heading={__('This widget is a PRO feature', 'the-plus-addons-for-elementor-page-builder')}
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
  wdkit_widgets_list: state.Wdkit_widgets_list.wdkit_widgets_rx,
  tp_widgets_setting: state.tpae_check_widgets_setting.tpae_widget_setting_rx,
})

const set_redux = dispatch => ({
  tpae_set_extra_option: data => dispatch(extra_option_a_rx(data)),
  tpae_set_widgets: data => dispatch(widgets_a_rx(data)),
  set_wdkit_widgets: data => dispatch(wdkit_widgets_a_rx(data)),
  tpae_set_widgets_setting: data => dispatch(widgets_setting_a_rx(data)),
})

export default connect(get_redux, set_redux)(Widgets)
