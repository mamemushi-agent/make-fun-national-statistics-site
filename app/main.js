// main.js — the hash router. Each route renders one page from views.js into
// <main id="app">, marks the matching nav link current, and scrolls to the top.
// Unknown routes fall back to the overview.

import { economyPage, overviewPage, populationPage, societyPage, sourcesPage } from './views.js';

const ROUTES = {
  '/': { key: 'overview', title: 'Japan by the Numbers — official statistics, explained', render: overviewPage },
  '/population': { key: 'population', title: 'Population — Japan by the Numbers', render: populationPage },
  '/economy': { key: 'economy', title: 'Economy — Japan by the Numbers', render: economyPage },
  '/society': { key: 'society', title: 'Society — Japan by the Numbers', render: societyPage },
  '/sources': { key: 'sources', title: 'Sources and methods — Japan by the Numbers', render: sourcesPage },
};

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const route = ROUTES[currentPath()];
  document.getElementById('app').innerHTML = route.render();
  document.title = route.title;
  for (const link of document.querySelectorAll('.mainnav a')) {
    link.classList.toggle('current', link.dataset.route === route.key);
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
