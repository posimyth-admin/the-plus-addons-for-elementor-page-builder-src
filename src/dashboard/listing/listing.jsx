import { NxField } from '../../components/nx-form';
import NxPage, { NxSection } from '../../components/nx-page';
import NxSwitch from '../../components/nx-switch';
import { NxSkelText } from '../../components/nx-feedback';
import { NxToasts, useNxToasts } from '../../components/nx-toast';
import React from 'react'
import { useState, useEffect, useRef } from 'react';
import { connect } from 'react-redux';
import axios from 'axios';
import { listing_data_a_rx } from '../../redux/action';

import { __ , sprintf} from '@wordpress/i18n';

const Listing = (props) => {
  var plugin_url = tpae_db_object.tpae_url;

  const [listing_data, setlisting_data] = useState({});
  /* The source last picked for each type, so switching a card off and on
     again brings back what was there rather than resetting it. */
  const lastSource = useRef({});
  var nonce = tpae_db_object.nonce;
  var ajax_url = tpae_db_object.ajax_url;

  let Default_data = {
    'client': {
      'plugin': {
        'category_plugin_name': 'theplus_clients_cat',
        'plugin_name': 'theplus_clients',
        'plugin_title': 'Tp Clients',
      },
      'themes': {
        'theme_name': 'theplus_clients',
        'category_name': 'theplus_clients_cat',
      }
    },
    'team_member': {
      'plugin': {
        'category_plugin_name': 'theplus_team_member_cat',
        'plugin_name': 'theplus_team_member',
        'plugin_title': 'TP Team Members',
      },
      'themes': {
        'theme_name': 'theplus_team_member',
        'category_name': 'theplus_team_member_cat',
      }
    },
    'testimonial': {
      'plugin': {
        'category_plugin_name': 'theplus_testimonial_cat',
        'plugin_name': 'theplus_testimonial',
        'plugin_title': 'TP Testimonials',
      },
      'themes': {
        'theme_name': 'theplus_testimonial',
        'category_name': 'theplus_testimonial_cat',
      }
    }
  }

  useEffect(() => {

    let listing_data = props.tpae_listing_data;
    let listing_obj = {
      'client': {
        'post_type': listing_data?.client_post_type ? listing_data.client_post_type : 'disable',
        'category_plugin_name': listing_data?.client_category_plugin_name ? listing_data.client_category_plugin_name : '',
        'plugin_name': listing_data?.client_plugin_name ? listing_data.client_plugin_name : '',
        'plugin_title': listing_data?.client_plugin_title ? listing_data.client_plugin_title : '',
        'theme_name': listing_data?.client_theme_name ? listing_data.client_theme_name : '',
        'category_name': listing_data?.client_category_name ? listing_data.client_category_name : '',
      },
      'team_member': {
        'post_type': listing_data?.team_member_post_type ? listing_data.team_member_post_type : 'disable',
        'category_plugin_name': listing_data?.team_member_category_plugin_name ? listing_data.team_member_category_plugin_name : '',
        'plugin_name': listing_data?.team_member_plugin_name ? listing_data.team_member_plugin_name : '',
        'plugin_title': listing_data?.team_member_plugin_title ? listing_data.team_member_plugin_title : '',
        'theme_name': listing_data?.team_member_theme_name ? listing_data.team_member_theme_name : '',
        'category_name': listing_data?.team_member_category_name ? listing_data.team_member_category_name : '',
      },
      'testimonial': {
        'post_type': listing_data?.testimonial_post_type ? listing_data.testimonial_post_type : 'disable',
        'category_plugin_name': listing_data?.testimonial_category_plugin_name ? listing_data.testimonial_category_plugin_name : '',
        'plugin_name': listing_data?.testimonial_plugin_name ? listing_data.testimonial_plugin_name : '',
        'plugin_title': listing_data?.testimonial_plugin_title ? listing_data.testimonial_plugin_title : '',
        'theme_name': listing_data?.testimonial_theme_name ? listing_data.testimonial_theme_name : '',
        'category_name': listing_data?.testimonial_category_name ? listing_data.testimonial_category_name : '',
      }
    }
    Object.entries(listing_obj).forEach(([type, data]) => {
      if ('disable' !== data.post_type) lastSource.current[type] = data.post_type;
    });
    setlisting_data(listing_obj);
  }, [props.tpae_listing_data])

  const Handler_change_event = (Type, value, sub_tp) => {
    let parent_obj = Object.assign({}, listing_data?.[Type]);

    if (Object.values(parent_obj).length > 0) {
      var new_data = Object.assign({}, parent_obj, { [sub_tp]: value })
    } else {
      var new_data = Object.assign({}, parent_obj)
    }

    let final_data = Object.assign({}, listing_data, { [Type]: new_data });

    setlisting_data(final_data);
  }
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const toasts = useNxToasts();

  const Save_settings = async () => {

    setIsButtonDisabled(true);
    var save_data = Object.assign({}, props.tpae_listing_data);
    let parent_array = Object.entries(listing_data);

    parent_array.length > 0 && parent_array.map((sub_data) => {
      let sub_array = Object.entries(sub_data[1]);

      sub_array.length > 0 && sub_array.map((data) => {
        let obj_name = sub_data[0] + '_' + data[0];
        let parent_obj = listing_data?.[sub_data[0]]?.post_type;

        if (!data[1] && parent_obj && parent_obj != 'disable') {
          let parent = sub_data[0];
          let child = data[0];
          let default_val = Default_data?.[parent]?.[parent_obj]?.[child] ? Default_data[parent][parent_obj][child] : '';

          save_data = Object.assign({}, save_data, { [obj_name]: default_val });
        } else {
          save_data = Object.assign({}, save_data, { [obj_name]: data[1] });
        }

      })
    })

    let form = new FormData();
    form.append('action', 'tpae_dashboard_ajax_call');
    form.append('nonce', nonce);
    form.append('type', 'tpae_set_listing_data');
    form.append('listing_data', JSON.stringify(save_data));

    var data = null;
    try {
      var response = await axios.post(ajax_url, form);
      data = response.data;
    } catch (error) {
      data = null;
    }

    if (data?.success) {
      props.tpae_set_listing(save_data);
      window.location.reload();

      setTimeout(() => {
        setIsButtonDisabled(false);
      }, 1000);
      return;
    }

    /* Not saved: the store still holds the saved values and the screen keeps
       the edits, so it can be tried again. Say so instead of leaving the
       button disabled with no word. */
    setIsButtonDisabled(false);
    toasts.push({
      tone: 'error',
      title: __('Listing settings were not saved.', 'the-plus-addons-for-elementor-page-builder'),
      body: __('Please try again.', 'the-plus-addons-for-elementor-page-builder'),
      duration: 8000,
    });
  }

  /* Each listing type, said once: what it is called and which mark it wears. */
  const TYPES = [
    {
      key: 'client',
      label: __('Clients', 'the-plus-addons-for-elementor-page-builder'),
      desc: __('A custom post type for your client entries.', 'the-plus-addons-for-elementor-page-builder'),
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" /><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>,
    },
    {
      key: 'testimonial',
      label: __('Testimonial', 'the-plus-addons-for-elementor-page-builder'),
      desc: __('A custom post type for your testimonials.', 'the-plus-addons-for-elementor-page-builder'),
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 15.5a2 2 0 0 1-2 2H9l-4.5 3.5v-3.5H6a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M9 9.5v2.5M9 9.5h1.5M14 9.5v2.5M14 9.5h1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>,
    },
    {
      key: 'team_member',
      label: __('Team Member', 'the-plus-addons-for-elementor-page-builder'),
      desc: __('A custom post type for your team members.', 'the-plus-addons-for-elementor-page-builder'),
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="9" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.5" /><path d="M3 19.5c.6-3 3-5 6-5s5.4 2 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><path d="M15.5 4.9a3.25 3.25 0 0 1 0 6.2M17.5 14.8c1.8.7 3.1 2.4 3.5 4.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>,
    },
  ];

  /* The two places a post type can come from, in the order people reach for them. */
  const SOURCES = [
    // White Label: name the rebranded plugin, not ours.
    tpae_db_object?.tpae_whitelabel?.tp_plugin_name
      /* translators: %s: White Label plugin name. */
      ? { value: 'plugin', label: __('Plugin Post Type', 'the-plus-addons-for-elementor-page-builder'), desc: sprintf(__('Create a new post type with %s.', 'the-plus-addons-for-elementor-page-builder'), tpae_db_object.tpae_whitelabel.tp_plugin_name) }
      : { value: 'plugin', label: __('ThePlus Post Type', 'the-plus-addons-for-elementor-page-builder'), desc: __('Create a new post type with The Plus Addons.', 'the-plus-addons-for-elementor-page-builder') },
    { value: 'themes', label: __('Prebuilt Theme Based', 'the-plus-addons-for-elementor-page-builder'), desc: __('Use a post type your theme already registers.', 'the-plus-addons-for-elementor-page-builder') },
  ];

  const capitalize = (type) => type.replaceAll('_', ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  /* On or off is the card's switch; which source is the choice inside it.
     Stored as the same three values as before - disable, plugin, themes. */
  const setEnabled = (type, on) => {
    Handler_change_event(type, on ? (lastSource.current[type] || 'plugin') : 'disable', 'post_type');
  };

  const setSource = (type, source) => {
    lastSource.current[type] = source;
    Handler_change_event(type, source, 'post_type');
  };

  const field = (type, key, label, hint) => (
    <NxField key={key} label={label} htmlFor={`listing-${type}-${key}`} tooltip={__('*Keep Blank if you want to keep default Name', 'the-plus-addons-for-elementor-page-builder')} hint={hint}>
      <input id={`listing-${type}-${key}`} className="nx-input" type="text" value={listing_data?.[type]?.[key] || ''} onChange={e => Handler_change_event(type, e.target.value, key)} />
    </NxField>
  );

  /* Until the site's data is in, every post type reads as off, and a save
     would store that. */
  const loaded = !!props.tpae_dashboard_data?.success;

  const card = ({ key: type, label, desc, icon }) => {
    const source = listing_data?.[type]?.post_type || 'disable';
    const on = 'disable' !== source;
    const name = capitalize(type);
    const headingId = `listing-${type}-title`;

    return (
      <section key={type} className={'nxt_card nxt_listing_card' + (!loaded ? '' : on ? ' is-on' : ' is-off')} aria-labelledby={headingId}>
        <div className="nxt_listing_card__head">
          <span className="nxt_feature__icon">{icon}</span>
          <div className="nxt_listing_card__heading">
            <h4 className="nxt_listing_card__title" id={headingId}>{label}</h4>
            {loaded
              ? <p className="nxt_listing_card__desc">
                {on ? desc : sprintf(__('Off - no %s post type is registered.', 'the-plus-addons-for-elementor-page-builder'), name)}
              </p>
              : <p className="nxt_listing_card__desc"><NxSkelText w="220px" /></p>}
          </div>
          {loaded
            ? <NxSwitch
              checked={on}
              onChange={(checked) => setEnabled(type, checked)}
              label={sprintf(__('Enable %s post type', 'the-plus-addons-for-elementor-page-builder'), name)}
            />
            : <span className="nx-skeleton nxt_listing_skel_switch" aria-hidden="true" />}
        </div>

        {loaded && on &&
          <div className="nxt_listing_card__body">
            <div className="nxt_listing_sources" role="radiogroup" aria-label={sprintf(__('%s post type source', 'the-plus-addons-for-elementor-page-builder'), name)}>
              {SOURCES.map((opt) => (
                <label key={opt.value} className="nx-radio nx-radio-card nxt_listing_source">
                  <input
                    type="radio"
                    name={`listing-${type}-source`}
                    value={opt.value}
                    checked={source === opt.value}
                    onChange={() => setSource(type, opt.value)}
                  />
                  <span className="nx-radio__box"><span className="nx-radio__dot" /></span>
                  <span className="nxt_listing_source__text">
                    <span className="nxt_listing_source__label">{opt.label}</span>
                    <span className="nx-caption">{opt.desc}</span>
                  </span>
                </label>
              ))}
            </div>

            <div className="nxt_listing_fields">
              {'plugin' === source && <>
                {field(type, 'plugin_name', __('Post Name', 'the-plus-addons-for-elementor-page-builder'), sprintf(__('Custom post type name. Default: "%s"', 'the-plus-addons-for-elementor-page-builder'), Default_data[type].plugin.plugin_name))}
                {field(type, 'plugin_title', __('Post Title', 'the-plus-addons-for-elementor-page-builder'), sprintf(__('Custom post type title. Default: "%s"', 'the-plus-addons-for-elementor-page-builder'), Default_data[type].plugin.plugin_title))}
                {field(type, 'category_plugin_name', __('Category Taxonomy Value', 'the-plus-addons-for-elementor-page-builder'), sprintf(__('Category taxonomy value. Default: "%s"', 'the-plus-addons-for-elementor-page-builder'), Default_data[type].plugin.category_plugin_name))}
              </>}
              {'themes' === source && <>
                {field(type, 'theme_name', __('Prebuilt Post Name', 'the-plus-addons-for-elementor-page-builder'), sprintf(__('The post type name your theme registers. E.g.: "%s".', 'the-plus-addons-for-elementor-page-builder'), Default_data[type].themes.theme_name))}
                {field(type, 'category_name', __('Prebuilt Category Taxonomy Value', 'the-plus-addons-for-elementor-page-builder'), sprintf(__('The category taxonomy value your theme registers. E.g.: "%s".', 'the-plus-addons-for-elementor-page-builder'), Default_data[type].themes.category_name))}
              </>}
            </div>
          </div>
        }
      </section>
    );
  };

  return (
    <NxPage
      narrow
      title={__('Listing', 'the-plus-addons-for-elementor-page-builder')}
      actions={
        <button type="button" className="nx-btn nx-btn--primary nx-btn--sm" disabled={isButtonDisabled || !loaded} onClick={Save_settings}>
          {isButtonDisabled ? __('Saving…', 'the-plus-addons-for-elementor-page-builder') : __('Save settings', 'the-plus-addons-for-elementor-page-builder')}
        </button>
      }
    >
      <NxSection
        title={__('Post types', 'the-plus-addons-for-elementor-page-builder')}
        description={__('Turn on the listing types you use, then choose where each post type comes from.', 'the-plus-addons-for-elementor-page-builder')}
      >
        <div className="nxt_listing_stack">
          {TYPES.map(card)}
        </div>
      </NxSection>

      <NxToasts items={toasts.items} dismiss={toasts.dismiss} />
    </NxPage>
  )

}

const get_redux = state => ({
  tpae_listing_data: state.Listing_data.lising_data_rx,
  tpae_dashboard_data: state.Dashboard_data.db_rx,
})

const set_redux = dispatch => ({
  tpae_set_listing: data => dispatch(listing_data_a_rx(data)),
})

export default connect(get_redux, set_redux)(Listing)
