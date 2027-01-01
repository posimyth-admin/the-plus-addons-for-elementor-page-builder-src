import NxSwitch from '../../../components/nx-switch';
import { NxPanelGroup, NxPanelRow } from '../../../components/nx-panel';
import { __ } from '@wordpress/i18n';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { connect } from 'react-redux';
import { widgets_setting_a_rx } from '../../../redux/action.js';


const SwitcherBox = ({ moreOptionsData, WidgetsOptionsKey, tp_widgets_setting, tpae_set_widgets_setting }) => {

  const [tpWidget_Setting, setTpWidget_Setting] = useState({});
  const nonce = tpae_db_object.nonce;
  const ajax_url = tpae_db_object.ajax_url;
  const free_pro = tpae_db_object?.tpae_pro === '1';

  useEffect(() => {
    setTpWidget_Setting(tp_widgets_setting || {});
  }, [tp_widgets_setting]);

  if (moreOptionsData?.type !== 'swicher') return null;

  const handleSwitchChange = async (key, checked) => {
    const updatedValue = checked ? 'show' : 'hide';

    const updatedSetting = { ...tpWidget_Setting, [WidgetsOptionsKey]: { ...tpWidget_Setting[WidgetsOptionsKey], [key]: updatedValue, }, };

    setTpWidget_Setting(updatedSetting);
    tpae_set_widgets_setting(updatedSetting);

    const form = new FormData();
    form.append('action', 'tpae_dashboard_ajax_call');
    form.append('nonce', nonce);
    form.append('type', 'tpae_widgets_setting_data');
    form.append('tp_widgets_setting', JSON.stringify(updatedSetting));

    try {
      await axios.post(ajax_url, form);
    } catch (error) {
      console.error('Switcher save error:', error);
    }
  };

  /* One row per feature, switch at its end. A PRO feature on the free plugin
     says so with a badge and keeps its switch off and disabled. */
  return (
    <div className="nxt_panel_stack">
      <NxPanelGroup>
        {moreOptionsData.options?.map((data, index) => {
          const locked = !free_pro && data.tag === 'pro';
          const saved = tpWidget_Setting?.[WidgetsOptionsKey]?.[data.key];
          return (
            <NxPanelRow
              key={index}
              disabled={locked}
              label={locked
                ? <span className="tpae_prow_label">{data.name}<span className="nx-badge nx-badge--sm nx-badge--primary">{__('PRO', 'the-plus-addons-for-elementor-page-builder')}</span></span>
                : data.name}
              control={
                <NxSwitch
                  label={data.name}
                  checked={locked ? false : (saved !== undefined ? saved === 'show' : true)}
                  disabled={locked}
                  onChange={(checked) => handleSwitchChange(data.key, checked)}
                />
              }
            />
          );
        })}
      </NxPanelGroup>
    </div>
  );
};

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

export default connect(get_redux, set_redux)(SwitcherBox)
