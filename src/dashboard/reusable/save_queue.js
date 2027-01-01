/**
 * Runs saves one after another, in the order they were started.
 *
 * Each switch click posts the whole list. Sent in parallel, a slow earlier save
 * can finish last and overwrite a newer one, leaving the database different
 * from what the screen shows. Queued, the last click is always saved last.
 *
 * Saves still waiting when the page is reloaded or closed would never leave
 * the browser. As each one carries the whole list, only the newest matters:
 * it is kept until its turn comes, and sent as a beacon if the page goes first.
 * A reload can read the list before that beacon lands, so the newest list is
 * also kept for this tab, and the next load shows it and saves it again.
 */
import axios from 'axios';

const UNSENT_KEY = 'tpae_unsent_widget_list';

let chain = Promise.resolve();
let seq = 0;
let unsent = null;
let unsentId = 0;
let latest = null;
let pending = 0;

if (typeof window !== 'undefined') {
	window.addEventListener('pagehide', () => {
		if (unsent && navigator.sendBeacon) {
			/* The newest list replaces the stored one whole: its base would apply
			   only the last click, and earlier ones still queued would be lost. */
			unsent.delete('widget_base');
			navigator.sendBeacon(tpae_db_object.ajax_url, unsent);
		}
		if (pending > 0 && latest) {
			try {
				sessionStorage.setItem(UNSENT_KEY, JSON.stringify({ t: Date.now(), list: latest.get('widget_data') }));
			} catch (e) {}
		}
		unsent = null;
	});
}

export const queueSave = (task, form) => {
	const id = ++seq;
	if (form) {
		unsent = form;
		unsentId = id;
		latest = form;
	}
	pending++;
	const start = () => {
		if (unsentId === id) {
			unsent = null;
		}
		return task();
	};
	const run = chain.then(start, start);
	chain = run.catch(() => {});
	chain.then(() => { pending--; });
	return run;
};

const WIDGET_KEYS = ['check_elements', 'extras_elements'];

/* The list on screen, as the newest save or revert left it. Kept here rather
   than in a screen, so a save that fails after the user has moved from Widgets
   to Extensions still reverts against what is shown now. */
let shown = null;
let saveId = 0;
/* Which save last changed each switch, as 'key:name'. A failed save takes back
   only the switches no later save has changed since. */
const owner = {};

const listOf = (data, key) => (Array.isArray(data?.[key]) ? data[key] : []);

/**
 * Saves the widget and extension lists through the queue.
 *
 * `base` is the list the change was made from. With it the server applies only
 * this change - what was turned on and off - to the list it holds, so a second
 * dashboard tab working from an older list no longer undoes the first tab's
 * changes.
 *
 * Resolves null once saved. On a refusal or a failed request it resolves the
 * list to show instead: what is on screen with this save's switches set back,
 * except any a later click has changed. Never rejects.
 */
export const saveWidgetList = (next, base) => {
	const id = ++saveId;
	const changes = [];
	WIDGET_KEYS.forEach((key) => {
		const was = listOf(base, key);
		const now = listOf(next, key);
		now.filter((name) => !was.includes(name)).forEach((name) => changes.push({ key, name, on: true }));
		was.filter((name) => !now.includes(name)).forEach((name) => changes.push({ key, name, on: false }));
	});
	changes.forEach((c) => { owner[c.key + ':' + c.name] = id; });
	shown = next;

	const form = new FormData();
	form.append('action', 'tpae_dashboard_ajax_call');
	form.append('nonce', tpae_db_object.nonce);
	form.append('type', 'tpae_set_widget_list');
	form.append('widget_data', JSON.stringify(next));
	if (base) {
		form.append('widget_base', JSON.stringify(base));
	}

	return queueSave(() => axios.post(tpae_db_object.ajax_url, form), form)
		.then((res) => !!res?.data?.success, () => false)
		.then((ok) => {
			const mine = changes.filter((c) => owner[c.key + ':' + c.name] === id);
			mine.forEach((c) => { delete owner[c.key + ':' + c.name]; });
			/* Saved, or every switch it changed has been changed again since -
			   then there is nothing to set back. */
			if (ok || !mine.length) {
				return null;
			}

			const out = Object.assign({}, shown);
			WIDGET_KEYS.forEach((key) => {
				const list = listOf(shown, key).slice();
				mine.filter((c) => c.key === key).forEach((c) => {
					const at = list.indexOf(c.name);
					if (c.on && -1 !== at) list.splice(at, 1);
					if (!c.on && -1 === at) list.push(c.name);
				});
				out[key] = list;
			});
			shown = out;
			return out;
		});
};

/**
 * The list a reload interrupted, if any, removed once read. Only a recent one:
 * coming back much later, another tab may have saved newer changes since.
 */
export const takeUnsent = () => {
	try {
		const kept = JSON.parse(sessionStorage.getItem(UNSENT_KEY) || 'null');
		sessionStorage.removeItem(UNSENT_KEY);
		return kept && Date.now() - kept.t < 60000 ? JSON.parse(kept.list) : null;
	} catch (e) {
		return null;
	}
};
