import NxPage from '../../components/nx-page';
import NxSwitch from '../../components/nx-switch';
import { NxSegmented, NxCheck, NxTip } from '../../components/nx-form';
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';

import { __, sprintf } from '@wordpress/i18n';

const PER_PAGE = 12;

// Elementor builder id, and the parent term the Page Kit categories sit under.
const BUILDER_ID = 1001;
const KIT_CATEGORY_PARENT = 1003;

// Server-side cache lifetime for template results (6 hours).
const TEMPLATES_CACHE_TTL = 6 * 60 * 60;

const FREE_PRO_OPTIONS = [
    { value: 'all', label: __('All', 'the-plus-addons-for-elementor-page-builder') },
    { value: 'free', label: __('Free', 'the-plus-addons-for-elementor-page-builder') },
    {
        value: 'pro',
        label: __('Pro', 'the-plus-addons-for-elementor-page-builder'),
        tooltip: __('Free with The Plus Addons PRO', 'the-plus-addons-for-elementor-page-builder'),
    },
];

// Page numbers with ellipsis, e.g. 1 2 … 10
const getPageItems = (current, total) => {
    if (total <= 4) {
        return Array.from({ length: total }, (_, i) => i + 1);
    }

    const items = [1];

    // Only the page next to the current one, so the run stays short.
    let start = current;
    let end = current;

    if (current <= 2) {
        start = 2;
        end = 2;
    } else if (current >= total - 1) {
        start = total - 1;
        end = total - 1;
    }

    if (start > 2) {
        items.push('...');
    }

    for (let i = start; i <= end; i++) {
        items.push(i);
    }

    if (end < total - 1) {
        items.push('...');
    }

    items.push(total);

    return items;
};

const ElementorTemplates = (props) => {

    const nonce = tpae_db_object.nonce;
    const ajax_url = tpae_db_object.ajax_url;
    const wdk_api = tpae_db_object.tpae_wdkit_url;
    const isProUser = '1' == tpae_db_object?.tpae_pro;

    const Navigate = useNavigate();

    const [templates, setTemplates] = useState([]);
    const [isFetching, setIsFetching] = useState(true);
    // A failed request is not an empty result: it gets its own message and a retry.
    const [fetchError, setFetchError] = useState(false);
    const [retryKey, setRetryKey] = useState(0);
    const [totalCount, setTotalCount] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);

    const [freePro, setFreePro] = useState('all');
    const [aiCompatible, setAiCompatible] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [categories, setCategories] = useState([]);
    const [categoryCheck, setCategoryCheck] = useState([]);
    const [catOpen, setCatOpen] = useState(false);
    const filtersRef = useRef(null);

    const [installingId, setInstallingId] = useState(null);
    // Template awaiting the install prompt.
    const [promptTemplate, setPromptTemplate] = useState(null);
    const [proNotice, setProNotice] = useState('');
    const [toastLeaving, setToastLeaving] = useState(false);

    // WDesignKit may be activated during this session, so track it in state.
    const [wdkActive, setWdkActive] = useState('active' === props.plugin_check?.[0]?.status);

    useEffect(() => {
        if ('active' === props.plugin_check?.[0]?.status) {
            setWdkActive(true);
        }
    }, [props.plugin_check]);

    useEffect(() => {
        if (props?.tpae_white_lable_data?.template_tab && props?.tpae_white_lable_data?.template_tab == 'on') {
            Navigate('/');
        }
    }, [props?.tpae_white_lable_data?.template_tab]);

    useEffect(() => {
        // Set once the filters change again: an older answer must not overwrite a newer one.
        let stale = false;

        const fetchTemplates = async () => {
            setIsFetching(true);
            let failed = true;

            try {
                // Same endpoint WDesignKit's own browse panel uses, so search and
                // every filter resolve server-side. Note: free_pro must be '' for
                // "all" ('all' returns zero results), and builder is a real array
                // while page_type/category are JSON strings.
                const api_body = {
                    page: currentPage,
                    perpage: PER_PAGE,
                    builder: [BUILDER_ID],
                    page_type: JSON.stringify(['websitekit']),
                    category: JSON.stringify(categoryCheck),
                    free_pro: 'all' === freePro ? '' : freePro,
                    search: searchQuery,
                    ai_compatibility: aiCompatible ? 'yes' : ''
                };

                let form = new FormData();
                form.append('action', 'tpae_dashboard_ajax_call');
                form.append('nonce', nonce);
                form.append('type', 'tpae_api_call');
                form.append('method', 'POST');
                form.append('api_url', wdk_api + 'api/wp/browse_page');
                form.append('url_body', JSON.stringify(api_body));
                // Cached server-side per filter combination (see tpae_api_call).
                form.append('cache_ttl', TEMPLATES_CACHE_TTL);

                const response = await axios.post(ajax_url, form);
                const data = response.data;
                if (stale) return;

                if (data.HTTP_CODE === 200 && Array.isArray(data.template)) {
                    failed = false;
                    setTemplates(data.template);
                    setTotalCount(data.totalcount || 0);

                    // Category list rides along on the same response.
                    if (Array.isArray(data.category)) {
                        setCategories(data.category.filter((c) => c.parent === KIT_CATEGORY_PARENT));
                    }
                }
            } catch (error) {
                if (stale) return;
                console.error('Error fetching templates:', error);
            }

            if (failed) {
                setTemplates([]);
                setTotalCount(0);
            }
            setFetchError(failed);

            setIsFetching(false);
        };

        // Debounced so typing in the search box doesn't fire a request per keystroke.
        const timer = setTimeout(fetchTemplates, searchQuery ? 400 : 0);
        return () => {
            stale = true;
            clearTimeout(timer);
        };
    }, [freePro, aiCompatible, categoryCheck, currentPage, searchQuery, retryKey]);

    // Close the Page Kits dropdown when clicking anywhere outside the filter bar.
    useEffect(() => {
        if (!catOpen) {
            return;
        }

        const onDocClick = (e) => {
            if (filtersRef.current && !filtersRef.current.contains(e.target)) {
                setCatOpen(false);
            }
        };

        document.addEventListener('mousedown', onDocClick);
        return () => document.removeEventListener('mousedown', onDocClick);
    }, [catOpen]);

    // Auto-dismiss the notice: flag it leaving first so the slide-out animation
    // has time to play, then unmount it.
    useEffect(() => {
        if (!proNotice) {
            return;
        }

        setToastLeaving(false);

        const leaveTimer = setTimeout(() => setToastLeaving(true), 3700);
        const clearTimer = setTimeout(() => setProNotice(''), 4000);

        return () => {
            clearTimeout(leaveTimer);
            clearTimeout(clearTimer);
        };
    }, [proNotice]);

    const toggleAiCompatible = () => {
        setCurrentPage(1);
        setAiCompatible((prev) => !prev);
    };

    const handleCategoryToggle = (termId) => {
        setCurrentPage(1);
        setCategoryCheck((prev) =>
            prev.includes(termId) ? prev.filter((id) => id !== termId) : [...prev, termId]
        );
    };

    // Land on the kit's import screen, not WDesignKit's browse listing.
    const importUrlFor = (templateId) => `?page=wdesign-kit#/import-kit/${templateId}`;

    /**
     * Only allow http(s) URLs that arrive from the templates API to reach a link,
     * a window.open or an image.
     *
     * Everything rendered from t_data comes from wdesignkit.com rather than from this
     * site, so a compromised or misconfigured response could otherwise put a
     * `javascript:` or `data:` URL straight into an href or window.open. Returns an
     * empty string for anything that is not a well-formed http/https URL, so callers
     * can fall back rather than emit it.
     */
    const safeRemoteUrl = (url) => {
        if ('string' !== typeof url || '' === url.trim()) {
            return '';
        }

        try {
            // Base makes protocol-relative and relative values resolve rather than throw;
            // the protocol check below still rejects anything that is not http(s).
            const parsed = new URL(url, window.location.origin);

            return ('https:' === parsed.protocol || 'http:' === parsed.protocol) ? parsed.href : '';
        } catch (e) {
            return '';
        }
    };

    const handleImportClick = async (e, template) => {
        e.preventDefault();
        e.stopPropagation();

        // Pro template on a free licence: stop before installing anything.
        if ('pro' === template.free_pro && !isProUser) {
            setProNotice(__('This is a Pro template. Upgrade to The Plus Addons Pro to import it.', 'the-plus-addons-for-elementor-page-builder'));
            return;
        }

        if (wdkActive) {
            window.open(importUrlFor(template.id), '_blank', 'noopener,noreferrer');
            return;
        }

        // WDesignKit is missing — explain what's about to happen rather than
        // installing a plugin silently.
        setPromptTemplate(template);
    };

    const closePrompt = () => {
        if (null !== installingId) {
            return;
        }

        setPromptTemplate(null);
    };

    // Esc closes the install prompt, but not while an install is in flight —
    // the same guard closePrompt applies to the overlay and ✕.
    useEffect(() => {
        if (!promptTemplate) {
            return;
        }

        const previousFocus = document.activeElement;
        const dialog = document.querySelector('.nxt_wdk_modal');
        const focusable = () => Array.from(dialog?.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), [tabindex="0"]') || []);
        focusable()[0]?.focus();
        const onKeyDown = (e) => {
            if ('Escape' === e.key && null === installingId) setPromptTemplate(null);
            if ('Tab' === e.key) {
                const nodes = focusable();
                const first = nodes[0];
                const last = nodes[nodes.length - 1];
                if (e.shiftKey && document.activeElement === first) {e.preventDefault();last?.focus();}
                else if (!e.shiftKey && document.activeElement === last) {e.preventDefault();first?.focus();}
            }
        };
        document.addEventListener('keydown', onKeyDown);
        return () => {document.removeEventListener('keydown', onKeyDown);previousFocus?.focus();};
    }, [promptTemplate, installingId]);

    const confirmInstall = () => {
        if (promptTemplate) {
            runInstall(promptTemplate);
        }
    };

    const runInstall = async (template) => {
        const importUrl = importUrlFor(template.id);

        setInstallingId(template.id);

        try {
            let form = new FormData();
            form.append('action', 'tpae_dashboard_ajax_call');
            form.append('nonce', nonce);
            form.append('type', 'tpae_plugin_install');
            form.append('slug', 'wdesignkit/wdesignkit.php');
            form.append('name', 'wdesignkit');

            const response = await axios.post(ajax_url, form);

            if (response.data?.success) {
                setWdkActive(true);
                window.open(importUrl, '_blank', 'noopener,noreferrer');
            } else {
                setProNotice(__('WDesignKit could not be installed. Please install it manually.', 'the-plus-addons-for-elementor-page-builder'));
            }
        } catch (error) {
            console.error('Error installing WDesignKit:', error);
            setProNotice(__('WDesignKit could not be installed. Please install it manually.', 'the-plus-addons-for-elementor-page-builder'));
        }

        setInstallingId(null);
        setPromptTemplate(null);
    };

    const openPreview = (template) => {
        if (null !== installingId) {
            return;
        }

        // Validated, so a hostile API response cannot turn a card click into a
        // javascript: navigation.
        const previewUrl = safeRemoteUrl(template.post_url);

        if (!previewUrl) {
            return;
        }

        window.open(previewUrl, '_blank', 'noopener,noreferrer');
    };

    const totalPages = Math.max(1, Math.ceil(totalCount / PER_PAGE));

    const Wkit_template_Skeleton = () => (
        <div className="nxt_wdk_skeleton" aria-hidden="true">
            <span style={{ minHeight: 195 }} />
            <span style={{ height: 15, width: '50%' }} />
            <span style={{ height: 20 }} />
        </div>
    );

    return (
        <NxPage title={__('Templates','the-plus-addons-for-elementor-page-builder')} head={<>
                {/* ---------- filters ---------- */}
                <div className="nxt_wdk_filters" ref={filtersRef}>
                    <div className="nxt_wdk_filters_row">
                        <div className="nx-inputwrap nxt_wdk_search_wrap">
                            <span className="nx-inputwrap__icon"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.6" /><path d="M13.5 13.5 17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></span>
                            <input
                                type="search" className="nx-input" aria-label={__('Search templates', 'the-plus-addons-for-elementor-page-builder')}
                                value={searchQuery}
                                onChange={(e) => { setCurrentPage(1); setSearchQuery(e.target.value); }}
                                placeholder={__('Search templates…', 'the-plus-addons-for-elementor-page-builder')}
                            />
                            {searchQuery &&
                                <button type="button" className='nxt_wdk_search_clear' onClick={() => { setCurrentPage(1); setSearchQuery(''); }} aria-label={__('Clear search', 'the-plus-addons-for-elementor-page-builder')}>
                                    <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                                </button>
                            }
                        </div>

                        <NxSegmented className="nxt_wdk_type" ariaLabel={__('Template type','the-plus-addons-for-elementor-page-builder')} options={FREE_PRO_OPTIONS.map(opt => ({value:opt.value,label:<NxTip content={opt.tooltip}>{opt.label}</NxTip>}))} value={freePro} onChange={value => {setCurrentPage(1);setFreePro(value);}} />
                        <div className="nxt_wdk_cat_filter">
                            <button
                                type="button"
                                className={'nx-select nxt_wdk_cat_head' + (categoryCheck.length > 0 ? ' has-value' : '')}
                                onClick={() => setCatOpen(!catOpen)}
                                aria-expanded={catOpen}
                            >
                                <span className="nxt_wdk_cat_head_text">
                                    {categoryCheck.length > 0
                                        ? sprintf(
                                            /* translators: %d: number of selected categories */
                                            __('%d Categories', 'the-plus-addons-for-elementor-page-builder'),
                                            categoryCheck.length
                                        )
                                        : __('All Categories', 'the-plus-addons-for-elementor-page-builder')}
                                </span>
                            </button>

                            {catOpen &&
                                <div className="nx-menu nxt_wdk_cat_list">
                                    {categories.length === 0 ?
                                        <span className="nx-menu__label">{__('Loading…', 'the-plus-addons-for-elementor-page-builder')}</span>
                                        :
                                        <>
                                            {categoryCheck.length > 0 &&
                                                <>
                                                    <button type="button" className="nx-menu__item" onClick={() => { setCurrentPage(1); setCategoryCheck([]); }}>
                                                        {__('Clear all', 'the-plus-addons-for-elementor-page-builder')}
                                                    </button>
                                                    <div className="nx-menu__sep" role="separator" />
                                                </>
                                            }
                                            {categories.map((cat) => (
                                                <NxCheck className="nxt_wdk_cat_item" key={cat.term_id} checked={categoryCheck.includes(cat.term_id)} onChange={() => handleCategoryToggle(cat.term_id)} label={cat.term_name} />
                                            ))}
                                        </>
                                    }
                                </div>
                            }
                        </div>

                        <label className="nxt_wdk_ai_filter">
                            <span className="nxt_wdk_ai_icon" aria-hidden="true">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none">
                                    <rect width="24" height="24" rx="8" fill="url(#tpae_tpl_ai_grad)" />
                                    <path d="M11.518 6.80653L11.5357 6.86293C12.4439 9.76784 14.712 11.994 17.5561 12.772L18.0361 12.9033L17.5561 13.0346C14.712 13.8125 12.4439 16.0387 11.5357 18.9436L11.518 19L11.5004 18.9436C10.5922 16.0387 8.32408 13.8125 5.48004 13.0346L5 12.9033L5.48004 12.772C8.32409 11.994 10.5922 9.76784 11.5004 6.86293L11.518 6.80653Z" fill="white" />
                                    <path d="M16.3445 5C16.719 6.1978 17.6542 7.11573 18.8269 7.43651L19 7.48386L18.8269 7.5312C17.6542 7.85199 16.719 8.76991 16.3445 9.96771C15.97 8.76991 15.0348 7.85199 13.8621 7.5312L13.689 7.48386L13.8621 7.43651C15.0348 7.11573 15.97 6.1978 16.3445 5Z" fill="white" />
                                    <defs>
                                        <linearGradient id="tpae_tpl_ai_grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#3434FF" />
                                            <stop offset="0.251559" stopColor="#3636FF" />
                                            <stop offset="0.770851" stopColor="#FF0087" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                            </span>
                            <span className="nxt_wdk_filter_label">{__('AI Compatible', 'the-plus-addons-for-elementor-page-builder')}</span>
                            <NxSwitch checked={aiCompatible} onChange={toggleAiCompatible} label={__('AI Compatible','the-plus-addons-for-elementor-page-builder')} />
                        </label>
                    </div>
                </div>

            </>}>
                {/* ---------- grid ---------- */}
                <div className="nxt_feature_grid nxt_wdk_grid">

                    {isFetching &&
                        Array.from({ length: PER_PAGE }).map((data, index) => (
                            <Wkit_template_Skeleton key={index} />
                        ))
                    }

                    {!isFetching && fetchError &&
                        <div className="nxt_wdk_empty" role="alert">
                            <p className="nxt_wdk_empty__title">{__('Templates could not load', 'the-plus-addons-for-elementor-page-builder')}</p>
                            <p>{__('We could not reach the template library. Please check your connection and try again.', 'the-plus-addons-for-elementor-page-builder')}</p>
                            <button type="button" className="nx-btn nx-btn--secondary nx-btn--sm" onClick={() => setRetryKey((k) => k + 1)}>
                                {__('Try again', 'the-plus-addons-for-elementor-page-builder')}
                            </button>
                        </div>
                    }

                    {!isFetching && !fetchError && templates.length === 0 &&
                        <div className="nxt_wdk_empty">
                            <span aria-hidden="true">
                                <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="11" cy="11" r="7" />
                                    <path d="m20 20-3.2-3.2" />
                                </svg>
                            </span>

                            <p className="nxt_wdk_empty__title">{__('No templates found', 'the-plus-addons-for-elementor-page-builder')}</p>

                            {/* Name what actually excluded everything, rather than a bare "not
                              * found" — with a search term and two filters in play, the reason is
                              * not obvious from looking at the screen. */}
                            <p>
                                {searchQuery
                                    ? sprintf(
                                        /* translators: %s: the search term the user typed */
                                        __('Nothing matches “%s” with the filters you have applied.', 'the-plus-addons-for-elementor-page-builder'),
                                        searchQuery
                                    )
                                    : __('No templates match the filters you have applied.', 'the-plus-addons-for-elementor-page-builder')
                                }
                            </p>

                            {/* Only offered when something is actually filtering, so the button is
                              * never a no-op. */}
                            {(searchQuery || aiCompatible || 'all' !== freePro || categoryCheck.length > 0) &&
                                <button
                                    type="button"
                                    className='nx-btn nx-btn--secondary nx-btn--sm'
                                    onClick={() => {
                                        setCurrentPage(1);
                                        setSearchQuery('');
                                        setAiCompatible(false);
                                        setFreePro('all');
                                        setCategoryCheck([]);
                                    }}
                                >
                                    {__('Clear all filters', 'the-plus-addons-for-elementor-page-builder')}
                                </button>
                            }
                        </div>
                    }

                    {!isFetching && templates.map((t_data) => {

                        // Only the kit's lead page is shown, not the fanned stack of pages - the
                        // same card as the Nexter templates screen. Mapped through safeRemoteUrl,
                        // so a non-http(s) value from the API never reaches an <img src>.
                        const previewImage = [t_data.post_image, t_data.image_url].map(safeRemoteUrl).find(Boolean);

                        // Validated once here and reused by both the Live Preview link and the
                        // card's own click handler.
                        const previewHref = safeRemoteUrl(t_data.post_url);

                        return (
                            <div
                                className={'nxt_wdk_card' + (null !== installingId ? ' is-installing' : '')}
                                key={t_data.id}
                                role="link"
                                tabIndex={0}
                                title={__('Live Preview', 'the-plus-addons-for-elementor-page-builder')}
                                onClick={() => openPreview(t_data)}
                                onKeyDown={(e) => {
                                    if ('Enter' === e.key) {
                                        openPreview(t_data);
                                    }
                                }}
                            >
                                <div className="nxt_wdk_card_media">
                                    {'yes' === t_data.ai_compatible &&
                                        <span className="nx-badge nx-badge--sm nxt_wdk_badge nxt_wdk_badge_ai">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M11.518 6.80653L11.5357 6.86293C12.4439 9.76784 14.712 11.994 17.5561 12.772L18.0361 12.9033L17.5561 13.0346C14.712 13.8125 12.4439 16.0387 11.5357 18.9436L11.518 19L11.5004 18.9436C10.5922 16.0387 8.32408 13.8125 5.48004 13.0346L5 12.9033L5.48004 12.772C8.32409 11.994 10.5922 9.76784 11.5004 6.86293L11.518 6.80653Z" fill="currentColor" /><path d="M16.3445 5C16.719 6.1978 17.6542 7.11573 18.8269 7.43651L19 7.48386L18.8269 7.5312C17.6542 7.85199 16.719 8.76991 16.3445 9.96771C15.97 8.76991 15.0348 7.85199 13.8621 7.5312L13.689 7.48386L13.8621 7.43651C15.0348 7.11573 15.97 6.1978 16.3445 5Z" fill="currentColor" /></svg>
                                            {__('AI Compatible', 'the-plus-addons-for-elementor-page-builder')}
                                        </span>
                                    }
                                    {'pro' === t_data.free_pro &&
                                        <span className="nx-badge nx-badge--sm nx-badge--primary nxt_wdk_badge nxt_wdk_badge_pro">{__('PRO', 'the-plus-addons-for-elementor-page-builder')}</span>
                                    }
                                    {previewImage &&
                                        <img
                                            className="nxt_wdk_card_img"
                                            src={previewImage}
                                            draggable={false}
                                            alt={t_data.title}
                                        />
                                    }
                                </div>

                                <div className="nxt_wdk_card_footer">
                                    <h4 className="nxt_wdk_card_title nxt_wordpress_template_title">{t_data.title}</h4>

                                    {/* Card itself opens the preview, so keep button clicks from bubbling to it. */}
                                    <div className="nxt_wdk_card_actions" onClick={(e) => e.stopPropagation()} role="presentation">
                                        <a
                                            href={previewHref ? previewHref + '?utm_source=wpbackend&utm_medium=dashboard&utm_campaign=plussettings' : undefined}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className='nx-iconbtn nx-iconbtn--bordered'
                                            title={__('Live Preview', 'the-plus-addons-for-elementor-page-builder')}
                                            aria-label={__('Live Preview', 'the-plus-addons-for-elementor-page-builder')}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 20 20"><path fill="currentColor" d="M10 3.708c2.73 0 4.83 1.559 6.211 3.031a14.6 14.6 0 0 1 1.995 2.711l.105.194.028.053.008.016.003.005.001.002a.63.63 0 0 1 .028.492l-.028.067v.003l-.004.004-.008.016a7 7 0 0 1-.133.248 14.6 14.6 0 0 1-1.994 2.71c-1.381 1.473-3.483 3.03-6.211 3.031-2.73 0-4.832-1.558-6.212-3.03a14.6 14.6 0 0 1-1.994-2.711l-.106-.195-.028-.053-.011-.022a.63.63 0 0 1 0-.56v-.002l.003-.005.008-.016.028-.053.106-.194a14.6 14.6 0 0 1 1.993-2.71c1.381-1.473 3.484-3.032 6.213-3.032m0 1.25c-2.229 0-4.024 1.275-5.3 2.636a13.3 13.3 0 0 0-1.78 2.405 13.3 13.3 0 0 0 1.78 2.406c1.276 1.36 3.071 2.636 5.3 2.636 2.23 0 4.024-1.275 5.3-2.636A13.3 13.3 0 0 0 17.078 10a13.3 13.3 0 0 0-1.78-2.405c-1.275-1.36-3.07-2.636-5.298-2.636m0 2.292a2.75 2.75 0 1 1 0 5.5 2.75 2.75 0 0 1 0-5.5m0 1.25a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3" /></svg>
                                        </a>

                                        <button
                                            type="button"
                                            className={'nx-btn nx-btn--primary nx-btn--sm nxt_wdk_get' + (installingId === t_data.id ? ' nx-btn--loading' : '')}
                                            onClick={(e) => handleImportClick(e, t_data)}
                                            disabled={null !== installingId && installingId !== t_data.id}
                                            title={installingId === t_data.id ? __('Installing WDesignKit…', 'the-plus-addons-for-elementor-page-builder') : __('Download Now', 'the-plus-addons-for-elementor-page-builder')}
                                            aria-label={installingId === t_data.id ? __('Installing WDesignKit…', 'the-plus-addons-for-elementor-page-builder') : __('Download Now', 'the-plus-addons-for-elementor-page-builder')}
                                        >
                                            {installingId !== t_data.id &&
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 20 20"><path d="M17.5 13.543c.345 0 .625.28.625.625 0 .735.005 1.225-.106 1.643a3.13 3.13 0 0 1-2.21 2.209c-.418.111-.908.106-1.642.106H5.833c-.734 0-1.224.005-1.642-.107a3.13 3.13 0 0 1-2.21-2.208c-.111-.418-.106-.909-.106-1.643a.625.625 0 1 1 1.25 0c0 .814.005 1.1.063 1.318.174.647.68 1.153 1.327 1.326.218.059.503.064 1.318.064h8.334c.815 0 1.1-.005 1.318-.064l.12-.036c.589-.2 1.044-.683 1.206-1.29.059-.218.064-.504.064-1.318 0-.345.28-.625.625-.625M10 1.875c.345 0 .625.28.625.625v9.745c.358-.321.762-.75 1.148-1.196a32 32 0 0 0 1.358-1.68l.087-.117.022-.03.005-.007.001-.002h.001a.625.625 0 0 1 1.07.632l-.064.11-.002.002-.007.009-.024.033a25 25 0 0 1-.424.555 33 33 0 0 1-1.078 1.314c-.414.477-.873.97-1.301 1.348a4.6 4.6 0 0 1-.65.491c-.197.12-.47.251-.767.251s-.57-.132-.768-.251a4.6 4.6 0 0 1-.649-.491 15 15 0 0 1-1.3-1.348A33 33 0 0 1 5.78 10l-.024-.033-.007-.009-.002-.002a.625.625 0 1 1 1.006-.742l.002.002.005.007.022.03.087.116a34 34 0 0 0 1.358 1.68c.386.446.79.876 1.148 1.197V2.5c0-.345.28-.625.625-.625" fill='currentColor' /></svg>
                                            }
                                            {__('Import','the-plus-addons-for-elementor-page-builder')}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* ---------- pagination ---------- */}
                {!isFetching && templates.length > 0 &&
                    <div className="nxt_wdk_pagination_bar">
                        <span className="nxt_wdk_result_count">
                            {sprintf(
                                /* translators: 1: number shown on this page, 2: total number of templates */
                                __('Showing %1$s of %2$s Templates', 'the-plus-addons-for-elementor-page-builder'),
                                templates.length,
                                totalCount
                            )}
                        </span>

                        {totalPages > 1 &&
                            <nav className="nxp-pagination" aria-label={__('Pagination', 'the-plus-addons-for-elementor-page-builder')}>
                                <button
                                    type="button"
                                    className="nxp-pagination__item nxp-pagination__item--prev"
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                    disabled={currentPage <= 1}
                                    aria-label={__('Previous page', 'the-plus-addons-for-elementor-page-builder')}
                                >
                                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M12 5l-5 5 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </button>

                                {getPageItems(currentPage, totalPages).map((item, index) => (
                                    item === '...' ?
                                        <span className="nxt_wdk_page_gap" key={`gap-${index}`}>…</span>
                                        :
                                        <button
                                            type="button"
                                            key={item}
                                            className={'nxp-pagination__item' + (currentPage === item ? ' is-active' : '')}
                                            onClick={() => setCurrentPage(item)}
                                            aria-current={currentPage === item ? 'page' : undefined}
                                        >{item}</button>
                                ))}

                                <button
                                    type="button"
                                    className="nxp-pagination__item nxp-pagination__item--next"
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    disabled={currentPage >= totalPages}
                                    aria-label={__('Next page', 'the-plus-addons-for-elementor-page-builder')}
                                >
                                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M8 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </button>
                            </nav>
                        }
                    </div>
                }

            {promptTemplate &&
                <div className="nxt_wdk_modal_overlay" onClick={closePrompt} role="presentation">
                    <div
                        className="nxt_wdk_modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="nxt_wdk_modal_title"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="nxt_wdk_modal_top">
                            <button type="button" className="nxt_wdk_modal_close" onClick={closePrompt} aria-label={__('Close', 'the-plus-addons-for-elementor-page-builder')}>
                                <svg width="22" height="22" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                            </button>
                        </div>

                        <div className="nxt_wdk_modal_body">
                            <h2 className="nxt_wdk_modal_title" id="nxt_wdk_modal_title">
                                {__('Get Ready-to-Use Elementor Templates', 'the-plus-addons-for-elementor-page-builder')}
                            </h2>
                            <p className="nxt_wdk_modal_desc">
                                {__('Choose from professionally designed Elementor templates. Install the WDesignKit plugin to download and import your selected designs into WordPress.', 'the-plus-addons-for-elementor-page-builder')}
                            </p>

                            <div className="nxt_wdk_modal_actions">
                                <button
                                    type="button"
                                    className="nxt_wdk_modal_cta"
                                    onClick={confirmInstall}
                                    disabled={null !== installingId}
                                >
                                    {null !== installingId
                                        ? __('Installing WDesignKit…', 'the-plus-addons-for-elementor-page-builder')
                                        : __('Install WDesignKit', 'the-plus-addons-for-elementor-page-builder')}
                                </button>
                                <a
                                    className="nxt_wdk_modal_secondary"
                                    href="https://wdesignkit.com/templates?temp_type_req=websitekit&builder_req=1001"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {__('Explore More', 'the-plus-addons-for-elementor-page-builder')}
                                </a>
                            </div>
                        </div>

                        <div className="nxt_wdk_modal_strip">
                            <img
                                src={(tpae_db_object?.tpae_url || '') + 'assets/images/wdesignkit/wdkit-frame.png'}
                                alt=""
                                draggable={false}
                            />
                        </div>
                    </div>
                </div>
            }

            {proNotice &&
                <div className="nxt_toasts">
                    <div className={'nx-toast nx-toast--compact' + (toastLeaving ? ' is-leaving' : '')} role="status">
                        <span className="nx-toast__badge" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 16v-5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" /><path d="M12 8h.01" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z" stroke="currentColor" strokeWidth="1.5" /></svg>
                        </span>
                        <div className="nx-toast__content"><div className="nx-toast__head"><p className="nx-toast__title">{proNotice}</p></div></div>
                        <button type="button" className="nx-toast__close" onClick={() => setProNotice('')} aria-label={__('Dismiss', 'the-plus-addons-for-elementor-page-builder')}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /></svg>
                        </button>
                    </div>
                </div>
            }
        </NxPage>
    )
}

const get_redux = state => ({
    plugin_check: state.check_plugin.plugin_status_rx,
    tpae_white_lable_data: state.White_label.white_lable_rx,
})

export default connect(get_redux)(ElementorTemplates);
