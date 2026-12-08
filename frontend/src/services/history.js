// Analysis history stored in the browser's Local Storage.
const KEY = "truthlens_history_v1";

export function loadHistory() {
  try {
    const raw = localStorage.getItem(KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function save(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* storage full or blocked - ignore */
  }
}

export function addToHistory(result) {
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    savedAt: new Date().toISOString(),
    result,
  };
  const list = [entry, ...loadHistory()].slice(0, 50); // keep latest 50
  save(list);
  return entry;
}

export function deleteFromHistory(id) {
  const list = loadHistory().filter((e) => e.id !== id);
  save(list);
  return list;
}

export function clearHistory() {
  save([]);
  return [];
}
