/* Tells people when a newer version is out. dev/release.js writes the number here, in version.json and in index.html. */
const Version = {
  build: "e3f6224b92",
  async check() { if (!/^https?:$/.test(location.protocol) || /^(localhost|127\.)/.test(location.hostname)) return; try { const r = await fetch("version.json?t=" + Date.now(), { cache: "no-store" }); const v = (await r.json()).build; if (v && v !== this.build && v !== this.told) { this.told = v; toast("A newer version of Land Logic is ready.", "Update", () => location.reload(), 60000); } } catch (e) { /* offline, or not hosted */ } },
  watch() { setTimeout(() => this.check(), 5000); setInterval(() => this.check(), 15 * 60000); document.addEventListener("visibilitychange", () => { if (!document.hidden) this.check(); }); }
};
