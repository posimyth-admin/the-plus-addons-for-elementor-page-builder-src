import NxPage, { NxSection } from '../../components/nx-page';
import { NxIcon } from '../../components/nx-ui-icons';
import { NxSkelText } from '../../components/nx-feedback';
import React, { useEffect, useState, useRef } from 'react';
import productsData from './product_list.jsx';
import { useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import axios from 'axios';
import { plugin_status_a_rx } from '../../redux/action.js';
import { __ } from '@wordpress/i18n';

const MoreProducts = (props) => {

    const [Btnloader, setBtnloader] = useState({
        'the-plus-addons-for-block-editor': 'done',
        'uichemy': 'done',
        'wdesignkit': 'done',
        'nexter-extension': 'done',
        'sticky-header-effects-for-elementor': 'done'
    })
    /* The 'done' above renders as Activated, so until the real statuses are
       copied in every product would read as installed and active. */
    const [synced, setSynced] = useState(false);
    const pluginInstaller = useRef([]);
    const pluginStatus = useRef(Btnloader);

    var plugin_url = tpae_db_object.tpae_url;
    var nonce = tpae_db_object.nonce;
    var ajax_url = tpae_db_object.ajax_url;

    const Navigate = useNavigate();

    useEffect(() => {
        var new_obj = Object.assign({}, Btnloader)

        props?.plugin_check?.length > 0 && props?.plugin_check.map((data) => {
            if (new_obj[data.name]) {
                new_obj = Object.assign({}, new_obj, { [data.name]: data.status })
            }
        })
        setBtnloader(new_obj);
        pluginStatus.current = new_obj;
        /* The store starts with a placeholder entry that names no plugin. */
        if (props?.plugin_check?.some((data) => data?.name)) {
            setSynced(true);
        }

    }, [props?.plugin_check])


    useEffect(() => {
        if (props?.tpae_white_lable_data?.plugin_ads && props?.tpae_white_lable_data?.plugin_ads == 'on') {
            Navigate('/');
        }
    }, [props?.tpae_white_lable_data?.plugin_ads]);

    const Get_install_list = async (name, slug) => {
        pluginStatus.current = Object.assign({}, pluginStatus.current, { [name]: 'loading' });
        setBtnloader(pluginStatus.current);

        let loader_array = pluginInstaller.current.filter((p_data) => p_data.status == 'loading')

        if (loader_array.length > 0) {
            pluginInstaller.current.push({ 'status': 'pending', 'data': name, 'type': slug })
        }
        else {
            pluginInstaller.current.push({ 'status': 'loading', 'data': name, 'type': slug })
            await Install_Plugin(name, slug).then(async (res) => {

                if (undefined != res && pluginInstaller.current.length > 0) {
                    let index = pluginInstaller.current.findIndex((id) => id.status == 'loading');
                    await pluginInstaller.current.splice(index, 1)

                    if (pluginInstaller.current.length > 0) {
                        let next_data = pluginInstaller.current[0].data;
                        let next_type = pluginInstaller.current[0].type;

                        await pluginInstaller.current.splice(0, 1)
                        await Get_install_list(next_data, next_type);
                    }
                }
            })
        }

    }

    const Install_Plugin = async (p_name, p_slug) => {

        let form = new FormData();
        form.append('action', 'tpae_dashboard_ajax_call');
        form.append('nonce', nonce);
        form.append('type', 'tpae_plugin_install');
        form.append('slug', p_slug);
        form.append('name', p_name);

        /* The reply is `response.data`; reading `response.success` was always
           undefined, so a failed install was shown as Activated. A failure puts
           back the status the product had before. */
        let installed = false;
        try {
            let response = await axios.post(ajax_url, form);
            installed = !!response?.data?.success;
        } catch (e) { }

        const before = props?.plugin_check?.find((plugin) => plugin.name === p_name)?.status || 'unavailable';
        let old_data = Object.assign({}, pluginStatus.current, { [p_name]: installed ? 'active' : before })
        pluginStatus.current = old_data;
        setBtnloader(pluginStatus.current);

        const updatedPluginCheck = props?.plugin_check.map(plugin => {
            const newStatus = pluginStatus.current[plugin.name];
            return {
                ...plugin,
                status: newStatus
            };
        });
        props.tpae_set_plugin_status(updatedPluginCheck);
        return true;
    }

    const ActivatedBadge = () => (
        <span className="nx-badge nx-badge--success nxt_product__state">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.25 13.5 8.75 18 19.75 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
            {__('Activated', 'the-plus-addons-for-elementor-page-builder')}
        </span>
    );

    /* Already installed is a state, not an action - a badge rather than a
       button that looks pressable but does nothing. */
    const PluginStatusBtn = (name, slug) => {
        const status = Btnloader[name];

        if (status === 'unavailable' || status === 'inactive') {
            return (
                <button type="button" className="nx-btn nx-btn--secondary nx-btn--sm" onClick={() => { Get_install_list(name, slug) }}>
                    {status === 'unavailable' ? __('Install & Activate', 'the-plus-addons-for-elementor-page-builder') : __('Activate', 'the-plus-addons-for-elementor-page-builder')}
                </button>
            );
        }

        if (status === 'loading') {
            return (
                <button type="button" className="nx-btn nx-btn--secondary nx-btn--sm nx-btn--loading" disabled>
                    {__('Installing…', 'the-plus-addons-for-elementor-page-builder')}
                </button>
            );
        }

        return <ActivatedBadge />;
    };

    /* One row per product, in a single card - the same list the Nexter
       dashboard uses, so a product reads the same in both places. */
    const row = ([ key, product ]) => {
        const index = props.plugin_check.findIndex(item => item.name === product.id),
            slug = props.plugin_check[index]?.plugin_slug,
            name = props.plugin_check[index]?.name;

        return (
            <li className="nxt_list__row nxt_product" key={key}>
                <img src={plugin_url + 'assets/images/products/' + product.logo} draggable={false} className={'nxt_product__logo nxt_product__logo--square' + (product.logo_as_is ? ' nxt_product__logo--as-is' : '')} alt="" />

                <div className="nxt_product__text">
                    <h4 className="nxt_product__name">{product.product_txt}</h4>
                    {product.desc && <p className="nxt_product__desc">{product.desc}</p>}
                </div>

                <div className="nxt_product__actions">
                    {product.id && (synced
                        ? PluginStatusBtn(name, slug)
                        : <span className="nx-skeleton nxt_home_skel_btn" aria-hidden="true" />)}

                    <a
                        className="nx-iconbtn nx-iconbtn--sm"
                        href={product.Product_Url}
                        target='_blank'
                        rel="nofollow noopener noreferrer"
                        aria-label={__('Learn more', 'the-plus-addons-for-elementor-page-builder') + ': ' + product.product_txt}
                        title={__('Learn more', 'the-plus-addons-for-elementor-page-builder')}
                    >
                        <NxIcon.external size={16} />
                    </a>
                </div>
            </li>
        );
    };

    const list = (items) => <ul className="nxt_card nxt_list">{items.map(row)}</ul>;

    /* A product counts as installed once its plugin reports a status other
       than "not there" - the rest are things the user could add. */
    const entries = Object.entries(productsData);
    const isInstalled = ([ , product ]) => product.id && 'unavailable' !== Btnloader[ product.id ];
    const installed = entries.filter(isInstalled);
    const available = entries.filter((e) => !isInstalled(e));

    return (
        <NxPage
            narrow
            title={__('More Products', 'the-plus-addons-for-elementor-page-builder')}
            actions={
                <a className="nx-btn nx-btn--primary nx-btn--sm" href='https://posimyth.com/' target='_blank' rel="noopener noreferrer">
                    {__('Visit official website', 'the-plus-addons-for-elementor-page-builder')}
                </a>
            }
        >
            {/* Which products are installed is unknown until the statuses are in:
                one list, with a skeleton where each button goes. */}
            {!synced &&
                <div aria-busy="true" aria-label={__('Loading', 'the-plus-addons-for-elementor-page-builder')}>
                    <ul className="nxt_card nxt_list nxt_products_skel">
                        {entries.map(([key], i) => (
                            <li className="nxt_list__row nxt_product" key={key} aria-hidden="true">
                                <span className="nx-skeleton nxt_product__logo nxt_product__logo--square" />
                                <div className="nxt_product__text">
                                    <h4 className="nxt_product__name"><NxSkelText w={[ 360, 300, 140, 120, 150, 230 ][ i % 6 ] + 'px'} /></h4>
                                    <p className="nxt_product__desc"><NxSkelText w={[ 420, 280, 300, 290, 280, 380 ][ i % 6 ] + 'px'} /></p>
                                </div>
                                <div className="nxt_product__actions">
                                    {entries[i][1].id && <span className="nx-skeleton nxt_home_skel_btn" />}
                                    <span className="nx-skeleton nxt_products_skel__link" />
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            }
            {synced && installed.length > 0 &&
                <NxSection
                    title={__('Installed', 'the-plus-addons-for-elementor-page-builder')}
                    description={__('POSIMYTH products already running on this site.', 'the-plus-addons-for-elementor-page-builder')}
                >
                    {list(installed)}
                </NxSection>
            }
            {synced && available.length > 0 &&
                <NxSection
                    title={__('Available to install', 'the-plus-addons-for-elementor-page-builder')}
                    description={__('Free tools from the same team, one click away.', 'the-plus-addons-for-elementor-page-builder')}
                >
                    {list(available)}
                </NxSection>
            }
        </NxPage>
    )
}

const get_redux = state => ({
    tpae_white_lable_data: state.White_label.white_lable_rx,
    plugin_check: state.check_plugin.plugin_status_rx,
})

const set_redux = dispatch => ({
    tpae_set_plugin_status: data => dispatch(plugin_status_a_rx(data)),
})

export default connect(get_redux, set_redux)(MoreProducts);
