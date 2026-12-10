type Item = { name: string; url: string; description?: string; type?: 'article' | 'video' };
type Section = { id: string; title: string; items: Item[] };

function byId<T extends HTMLElement = HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`missing #${id}`);
  return element as T;
}

// Entries are hand-curated JSON; only web links may become anchors.
function safeUrl(url: string): string | null {
  try {
    const parsed = new URL(url, window.location.href);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : null;
  } catch {
    return null;
  }
}

// The list is data: render it from the published JSON so editing an entry
// never needs a code change.
async function render(): Promise<void> {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const response = await fetch(`${base}entries.json`, { signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`entries.json: HTTP ${response.status}`);
  const sections = (await response.json()) as Section[];

  const nav = byId('nav');
  const main = byId('sections');
  const search = byId<HTMLInputElement>('search');

  const sectionNodes: {
    element: HTMLElement;
    link: HTMLAnchorElement;
    count: HTMLSpanElement;
    entries: HTMLLIElement[];
  }[] = [];

  for (const section of sections) {
    const link = document.createElement('a');
    link.href = `#${section.id}`;
    const label = document.createElement('span');
    label.textContent = section.title;
    const count = document.createElement('span');
    count.className = 'count';
    count.textContent = String(section.items.length);
    link.append(label, count);
    nav.append(link);

    const element = document.createElement('section');
    element.id = section.id;
    const heading = document.createElement('h2');
    heading.textContent = section.title;
    element.append(heading);

    const list = document.createElement('ul');
    const entries: HTMLLIElement[] = [];
    for (const item of section.items) {
      const entry = document.createElement('li');
      entry.dataset.search = `${item.name} ${item.description ?? ''} ${item.url}`.toLowerCase();
      const href = safeUrl(item.url);
      const anchor = href ? document.createElement('a') : document.createElement('span');
      if (href && anchor instanceof HTMLAnchorElement) anchor.href = href;
      anchor.textContent = item.name;
      entry.append(anchor);
      if (item.type === 'video') {
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = 'Video';
        entry.append(tag);
      }
      if (item.description) {
        const description = document.createElement('span');
        description.className = 'description';
        description.textContent = ` - ${item.description}`;
        entry.append(description);
      }
      list.append(entry);
      entries.push(entry);
    }
    element.append(list);
    main.append(element);
    sectionNodes.push({ element, link, count, entries });
  }

  function filter(): void {
    const query = search.value.trim().toLowerCase();
    let shown = 0;
    for (const { element, link, count, entries } of sectionNodes) {
      let visible = 0;
      for (const entry of entries) {
        const match = !query || (entry.dataset.search ?? '').includes(query);
        entry.hidden = !match;
        if (match) visible += 1;
      }
      element.hidden = visible === 0;
      link.hidden = visible === 0;
      count.textContent = String(visible);
      shown += visible;
    }
    search.setAttribute('aria-label', query ? `${shown} resources match “${search.value.trim()}”` : 'Search entries');
  }

  search.addEventListener('input', filter);
  document.addEventListener('keydown', (event) => {
    const active = document.activeElement;
    const typing =
      active instanceof HTMLElement && (active.matches('input, textarea, select') || active.isContentEditable);
    if (event.key === '/' && !typing) {
      event.preventDefault();
      search.focus();
    } else if (event.key === 'Escape' && active === search) {
      search.value = '';
      filter();
      search.blur();
    }
  });
}

render().catch(console.error);