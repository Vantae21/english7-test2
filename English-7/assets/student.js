/* English 7 · Ms. Kim Anh — họ tên + lớp của học sinh (lưu trên máy, dùng chung mọi trang) */
(function () {
  const CLASSES = ["7A10", "7A11", "7A12", "7A13"];
  const RX = /\s*[–\-,]?\s*(7\s*a\s*1[0-3])\s*$/i;
  function parse(full) {
    full = String(full || "").trim();
    const m = full.match(RX);
    if (!m) return { name: full, cls: "" };
    return { name: full.slice(0, m.index).trim(), cls: m[1].replace(/\s+/g, "").toUpperCase() };
  }
  const get = () => { try { return parse(localStorage.getItem("ka_name") || ""); } catch (e) { return { name: "", cls: "" }; } };
  const full = (p) => p.name && p.cls ? p.name + " – " + p.cls : "";
  function save(name, cls) {
    name = String(name || "").trim().replace(/\s+/g, " ");
    const f = name && cls ? name + " – " + cls : name;
    try { localStorage.setItem("ka_name", f); localStorage.setItem("ka_cls", cls || ""); } catch (e) {}
    return f;
  }
  /* Vẽ ô nhập: <div id="who"></div> → E7Student.mount("who") */
  function mount(id) {
    const box = typeof id === "string" ? document.getElementById(id) : id;
    const p = get();
    box.classList.add("whobox");
    box.innerHTML = `<input class="who-name" placeholder="Họ và tên của em" maxlength="50" autocomplete="name" value="${p.name.replace(/"/g, "&quot;")}">
      <select class="who-cls"><option value="">– Lớp –</option>${CLASSES.map(c => `<option${c === p.cls ? " selected" : ""}>${c}</option>`).join("")}</select>`;
    const upd = () => save(box.querySelector(".who-name").value, box.querySelector(".who-cls").value);
    box.querySelector(".who-name").addEventListener("input", upd);
    box.querySelector(".who-cls").addEventListener("change", upd);
    return {
      /* trả về tên đầy đủ nếu hợp lệ, nếu chưa thì báo lỗi và trả về "" */
      check(toast) {
        const n = box.querySelector(".who-name").value.trim(), c = box.querySelector(".who-cls").value;
        if (n.length < 2) { toast && toast("Em nhập họ và tên trước nhé!"); box.querySelector(".who-name").focus(); return ""; }
        if (!c) { toast && toast("Em chọn lớp của mình nhé!"); box.querySelector(".who-cls").focus(); return ""; }
        return save(n, c);
      }
    };
  }
  const css = document.createElement("style");
  css.textContent = `.whobox{display:flex;gap:8px;flex-wrap:wrap}.whobox input,.whobox select{font:700 16px Quicksand,sans-serif;padding:12px 14px;border-radius:14px;border:2px solid var(--line,#F1E3D3);background:#FFFDF9;color:var(--ink,#3B2A20)}
  .whobox input{flex:1;min-width:190px}.whobox select{flex:0 0 120px;cursor:pointer}.whobox input:focus,.whobox select:focus{outline:none;border-color:var(--tomato,#FF6B4A);box-shadow:0 0 0 4px rgba(255,107,74,.15)}`;
  document.head.appendChild(css);
  window.E7Student = { CLASSES, parse, get, full, save, mount };
})();
