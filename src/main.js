/**
 * Opens on the title card, then loads the river. The text version holds every fact and is shown by choice,
 * with ?text, or whenever the 3D picture cannot start or stops working.
 */
import '@fontsource/jersey-10/latin-400.css';
import '@fontsource/lexend/latin-400.css';
import '@fontsource/lexend/latin-600.css';
import '@fontsource/lexend/latin-700.css';
import './style.css';
import { STORY } from './story.js';
import { showText } from './ui/textPage.js';
import { showTitle } from './ui/title.js';
import { load } from './journey/progress.js';
import { STOPS } from './data/stops.js';

const $ = (s) => document.querySelector(s);
const start = $('#start'), fresh = $('#fresh'), back = $('#back'); let trip = null;
document.title = STORY.title;
const saved = load(STOPS).reach;
showTitle({ saved, ready: false });

function text(notice = '') {
  trip?.stop(); document.body.dataset.view = 'text'; back.hidden = !trip; showText($('#text'), notice); scrollTo(0, 0); $('#text-title').focus({ preventScroll: true });
}
function failed() { trip = null; text('The river picture could not run on this device, so here is the whole story as text.'); }
function river() { document.body.dataset.view = 'river'; scrollTo(0, 0); trip.run(); ($('#talk h2') ?? (document.body.dataset.phase === 'title' ? start : $('#river'))).focus({ preventScroll: true }); }

back.addEventListener('click', river);
$('#astext').addEventListener('click', () => text());
const getIn = (how) => { if (!trip) return; $('#title').hidden = true; $('#hud').hidden = false; trip.start(how); };
start.addEventListener('click', () => getIn());
fresh.addEventListener('click', () => getIn({ fresh: true }));

if (new URLSearchParams(location.search).has('text')) text();
else {
  try {
    const { makeTrip } = await import('./journey/trip.js');
    // let the title card appear before the first reach is built, which holds the page for a moment
    await new Promise((r) => setTimeout(r, 60));
    trip = makeTrip({ onLost: failed, onText: () => text() });
    if (!trip) failed();
    else {
      showTitle({ saved, ready: true });
      if (document.body.dataset.view === 'river') { trip.run(); if (document.activeElement === document.body) start.focus({ preventScroll: true }); } else back.hidden = false;
    }
  } catch (e) { console.error(e); failed(); }
}
