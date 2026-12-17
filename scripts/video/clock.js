// Horloge virtuelle : le jeu n'avance que quand on appelle __step(ms).
// requestAnimationFrame, minuteries, performance.now, Date.now et les
// animations CSS suivent toutes la même horloge → capture image par image fluide.
(() => {
  const realNow = performance.now.bind(performance);
  let vt = realNow();
  const dateBase = Date.now() - vt;
  performance.now = () => vt;
  Date.now = () => Math.floor(dateBase + vt);
  let rafId = 0;
  let rafQ = new Map();
  window.requestAnimationFrame = (cb) => { const id = ++rafId; rafQ.set(id, cb); return id; };
  window.cancelAnimationFrame = (id) => { rafQ.delete(id); };
  let tId = 0;
  const timers = new Map();
  window.setTimeout = (fn, ms = 0, ...args) => { const id = ++tId; timers.set(id, { at: vt + Math.max(0, Number(ms) || 0), fn, args, every: 0 }); return id; };
  window.setInterval = (fn, ms = 0, ...args) => { const id = ++tId; const every = Math.max(1, Number(ms) || 0); timers.set(id, { at: vt + every, fn, args, every }); return id; };
  window.clearTimeout = window.clearInterval = (id) => { timers.delete(Number(id)); };
  const flush = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); });
  window.__vt = () => vt;
  window.__step = async (ms) => {
    const target = vt + ms;
    for (;;) {
      let next = null, nid = null;
      for (const [id, t] of timers) if (t.at <= target && (!next || t.at < next.at)) { next = t; nid = id; }
      if (!next) break;
      vt = Math.max(vt, next.at);
      if (next.every) next.at += next.every; else timers.delete(nid);
      try { if (typeof next.fn === "function") next.fn(...next.args); } catch (e) { console.error(e); }
      await flush();
    }
    vt = target;
    const q = rafQ; rafQ = new Map();
    for (const cb of q.values()) { try { cb(vt); } catch (e) { console.error(e); } }
    await flush();
    for (const a of document.getAnimations()) {
      if (a.__vbase === undefined) { a.__vbase = vt - (a.currentTime || 0); a.pause(); }
      a.currentTime = vt - a.__vbase;
    }
  };
})();
