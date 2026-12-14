(async function () {
  // ============================================================
  // OMNIBOX OS v2.0 ULTRA — self-contained IIFE
  // Modes: PC / Mobile / TV / Kettle | Tabs: Media, HTML, Timer, DOOM, ByteBeat, Utils
  // ============================================================

  // ---------- 0. LIBRARY BOOTSTRAP ----------
  const loadJS = (u) => new Promise((r) => {
    const s = document.createElement('script');
    s.src = u; s.onload = r; s.onerror = r;
    document.head.appendChild(s);
  });
  const loadCSS = (u) => {
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = u;
    document.head.appendChild(l);
  };

  if (!document.body) await new Promise((r) => window.addEventListener('DOMContentLoaded', r));

  loadCSS('https://unpkg.com/animate.css@4.1.1/animate.min.css');
  await Promise.all([
    loadJS('https://unpkg.com/lucide@0.469.0/dist/umd/lucide.min.js'),
    loadJS('https://unpkg.com/pptxviewjs@3.7.0/dist/pptxviewjs.umd.js'),
    loadJS('https://unpkg.com/jszip@3.10.1/dist/jszip.min.js'),
    loadJS('https://unpkg.com/marked@12.0.2/marked.min.js'),
    loadJS('https://unpkg.com/sweetalert2@11/dist/sweetalert2.all.min.js')
  ]);

  // ---------- 1. GLOBAL STYLES ----------
  const st = document.createElement('style');
  st.textContent = `
    [ob-app] {
      --bg:#090d16; --grid:rgba(56,189,248,0.06); --panel:rgba(15,23,42,0.88);
      --text:#e2e8f0; --neon:#38bdf8; --neon-soft:rgba(56,189,248,0.2);
      --border:rgba(56,189,248,0.25); --danger:#ef4444; --ui-scale:1;
      font-family:'Segoe UI',system-ui,sans-serif;
      background-color:var(--bg);
      background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);
      background-size:26px 26px;
      color:var(--text);height:100vh;display:flex;flex-direction:column;overflow:hidden;
      position:relative;
    }
    [ob-app].purple{--neon:#c084fc;--neon-soft:rgba(192,132,252,0.2);--grid:rgba(192,132,252,0.06);--border:rgba(192,132,252,0.25);}
    [ob-app].emerald{--neon:#34d399;--neon-soft:rgba(52,211,153,0.2);--grid:rgba(52,211,153,0.06);--border:rgba(52,211,153,0.25);}
    [ob-app].doom{--neon:#ef4444;--neon-soft:rgba(239,68,68,0.25);--grid:rgba(239,68,68,0.06);--border:rgba(239,68,68,0.35);--bg:#0a0303;}
    [ob-app] *{box-sizing:border-box;margin:0;padding:0;}
    [ob-app] ::-webkit-scrollbar{width:10px;height:10px;}
    [ob-app] ::-webkit-scrollbar-track{background:rgba(0,0,0,0.25);}
    [ob-app] ::-webkit-scrollbar-thumb{background:var(--neon-soft);border-radius:6px;border:1px solid var(--border);}
    [ob-app] ::-webkit-scrollbar-thumb:hover{background:var(--neon);}

    [ob-app] header{
      background:var(--panel);backdrop-filter:blur(14px);
      border-bottom:1px solid var(--border);padding:10px 18px;
      display:flex;align-items:center;justify-content:space-between;gap:12px;z-index:20;flex-wrap:wrap;
    }
    .ob-brand{display:flex;align-items:center;gap:10px;font-weight:700;font-size:16px;color:#fff;text-shadow:0 0 12px var(--neon-soft);}
    .ob-clock{background:rgba(0,0,0,0.35);border:1px solid var(--border);padding:5px 14px;border-radius:10px;
      font-variant-numeric:tabular-nums;font-size:14px;color:var(--neon);display:flex;align-items:center;gap:8px;
      box-shadow:inset 0 0 10px var(--neon-soft);}
    .ob-g{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}

    [ob-app] button,[ob-app] label.btn{
      background:rgba(15,23,42,0.95);color:var(--text);border:1px solid var(--border);
      padding:7px 13px;border-radius:10px;cursor:pointer;font-size:13.5px;font-weight:500;
      display:inline-flex;align-items:center;gap:6px;user-select:none;transition:0.2s;
    }
    [ob-app] button:hover,[ob-app] label.btn:hover{
      border-color:var(--neon);box-shadow:0 0 12px var(--neon-soft);color:#fff;transform:translateY(-1px);
    }
    [ob-app] button.pri,[ob-app] label.pri{
      background:linear-gradient(135deg,rgba(56,189,248,0.2),rgba(192,132,252,0.2));
      border-color:var(--neon);box-shadow:0 0 12px var(--neon-soft);color:#fff;
    }
    [ob-app] button.active,[ob-app] label.active{
      background:var(--neon-soft);border-color:var(--neon);color:#fff;
    }
    [ob-app] input[type="file"]{display:none;}
    [ob-app] input[type="text"],[ob-app] input[type="number"],[ob-app] textarea,[ob-app] select{
      background:#090d16;color:var(--text);border:1px solid var(--border);
      padding:6px 10px;border-radius:8px;font-family:inherit;font-size:13.5px;outline:none;
    }
    [ob-app] input:focus,[ob-app] textarea:focus,[ob-app] select:focus{border-color:var(--neon);box-shadow:0 0 8px var(--neon-soft);}

    .ob-body{flex:1;display:flex;overflow:hidden;}
    aside{width:230px;background:var(--panel);backdrop-filter:blur(12px);
      border-right:1px solid var(--border);padding:14px 10px;
      display:flex;flex-direction:column;gap:6px;z-index:15;overflow-y:auto;}
    .ob-tab{justify-content:flex-start;width:100%;border:1px solid transparent;background:transparent;padding:10px 12px;}
    .ob-tab.active{background:var(--neon-soft);border-color:var(--neon);color:#fff;}

    main{flex:1;display:flex;align-items:stretch;justify-content:center;position:relative;padding:18px;overflow:auto;}
    .ob-pane{display:none;width:100%;height:100%;align-items:center;justify-content:center;flex-direction:column;}
    .ob-pane.active{display:flex;}

    /* Dropzone */
    #ob-dz{background:var(--panel);border:1.5px dashed var(--border);
      box-shadow:0 0 35px rgba(0,0,0,0.5),inset 0 0 20px var(--neon-soft);
      border-radius:20px;padding:42px 34px;text-align:center;max-width:560px;transition:0.25s;}
    #ob-dz.drag{border-color:var(--neon);transform:scale(1.02);}
    .ob-badges{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:16px 0 22px;}
    .ob-badge{font-size:12px;padding:4px 10px;border-radius:20px;background:rgba(255,255,255,0.04);
      border:1px solid var(--border);color:var(--neon);}

    /* Media view */
    #ob-view{display:none;width:100%;height:100%;align-items:center;justify-content:center;flex-direction:column;transform-origin:center center;}
    #ob-cv,#ob-img,#ob-vid{max-width:100%;max-height:calc(100vh - 140px);border-radius:10px;
      border:1px solid var(--border);box-shadow:0 0 25px rgba(0,0,0,0.6),0 0 15px var(--neon-soft);background:#fff;}
    #ob-vid{background:#000;}
    #ob-frame{width:100%;height:calc(100vh - 140px);border:1px solid var(--border);border-radius:10px;background:#fff;}
    #ob-book{width:100%;max-width:860px;height:calc(100vh - 140px);background:var(--panel);
      border:1px solid var(--border);border-radius:14px;padding:30px 38px;overflow-y:auto;
      line-height:1.75;font-size:18px;}
    #ob-book img{max-width:100%;border-radius:8px;margin:10px 0;}

    .pptx-fallback{background:#fff;color:#111;width:100%;max-width:960px;min-height:400px;
      max-height:calc(100vh - 140px);overflow-y:auto;border-radius:10px;padding:36px;
      border:2px solid var(--neon);box-shadow:0 0 25px var(--neon-soft);}
    .pptx-fallback h3{color:#1e293b;margin-bottom:16px;border-bottom:2px solid #e2e8f0;padding-bottom:8px;}
    .pptx-fallback p{font-size:18px;line-height:1.6;margin-bottom:12px;}
    .pptx-fallback img{max-width:100%;max-height:360px;border-radius:8px;margin:10px 0;display:block;}

    /* HTML sandbox */
    .ob-sandbox{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:100%;height:100%;}
    .ob-sandbox textarea{width:100%;height:100%;background:#060911;color:#38bdf8;
      border:1px solid var(--border);border-radius:12px;padding:14px;
      font-family:Consolas,monospace;font-size:14px;resize:none;outline:none;}
    .ob-sandbox iframe{width:100%;height:100%;background:#fff;border:1px solid var(--border);border-radius:12px;}

    /* Timer / Audio card */
    #ob-mcard{background:var(--panel);border:1px solid var(--border);box-shadow:0 0 25px var(--neon-soft);
      padding:24px;border-radius:18px;width:100%;max-width:520px;text-align:center;}
    #ob-eq{width:100%;height:70px;background:rgba(0,0,0,0.3);border-radius:10px;margin-bottom:14px;border:1px solid var(--border);}
    #ob-plist{margin-top:14px;max-height:150px;overflow-y:auto;text-align:left;
      border-top:1px solid var(--border);padding-top:8px;}
    .ob-tr{padding:6px 10px;border-radius:6px;cursor:pointer;font-size:13px;display:flex;justify-content:space-between;}
    .ob-tr.active{color:var(--neon);background:var(--neon-soft);font-weight:600;}

    /* Settings panel */
    #ob-set{position:absolute;top:14px;right:18px;background:var(--panel);backdrop-filter:blur(16px);
      border:1px solid var(--border);box-shadow:0 10px 30px rgba(0,0,0,0.7);
      border-radius:14px;padding:16px;width:300px;display:none;flex-direction:column;gap:12px;z-index:30;
      max-height:calc(100vh - 120px);overflow-y:auto;}
    #ob-set.open{display:flex;}
    .ob-sr{display:flex;justify-content:space-between;align-items:center;font-size:13.5px;gap:8px;}
    .ob-sr select,.ob-sr input[type="number"]{width:120px;}

    /* ===== DOOM ===== */
    #ob-doom-wrap{width:100%;height:100%;position:relative;display:flex;flex-direction:column;gap:8px;}
    #ob-doom-cv{flex:1;width:100%;background:#000;border:1px solid var(--border);border-radius:10px;
      image-rendering:pixelated;touch-action:none;cursor:crosshair;}
    .ob-doom-hud{position:absolute;top:10px;left:10px;right:10px;display:flex;justify-content:space-between;
      pointer-events:none;color:#0f0;font-family:monospace;font-weight:700;text-shadow:0 0 4px #0f0;font-size:14px;}
    .ob-doom-hud div{background:rgba(0,0,0,0.6);padding:4px 10px;border-radius:6px;border:1px solid rgba(0,255,0,0.4);}
    .ob-joy{position:absolute;bottom:20px;left:20px;width:130px;height:130px;border-radius:50%;
      background:rgba(56,189,248,0.12);border:2px solid rgba(56,189,248,0.4);
      display:none;touch-action:none;user-select:none;}
    .ob-joy-knob{position:absolute;width:60px;height:60px;border-radius:50%;
      background:rgba(56,189,248,0.5);border:2px solid var(--neon);left:35px;top:35px;pointer-events:none;}
    .ob-doom-btn{position:absolute;bottom:20px;right:20px;width:80px;height:80px;border-radius:50%;
      background:rgba(239,68,68,0.3);border:2px solid #ef4444;color:#fff;font-weight:800;font-size:16px;
      display:none;align-items:center;justify-content:center;cursor:pointer;touch-action:none;user-select:none;}
    .ob-doom-btn.right{right:110px;background:rgba(56,189,248,0.3);border-color:#38bdf8;}

    /* ===== BYTEBEAT ===== */
    #ob-bb{width:100%;height:100%;display:flex;flex-direction:column;gap:10px;max-width:1000px;}
    .ob-bb-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:center;}
    #ob-bb-formula{width:100%;min-height:60px;font-family:Consolas,monospace;font-size:14px;
      background:#060911;color:#38bdf8;border:1px solid var(--border);border-radius:10px;padding:10px;resize:vertical;}
    #ob-bb-scope,#ob-bb-mem{width:100%;height:100px;background:#060911;border:1px solid var(--border);border-radius:10px;}
    #ob-bb-mem{height:80px;}
    #ob-bb-presets{padding:6px 10px;border-radius:8px;background:#090d16;color:var(--neon);border:1px solid var(--border);max-width:300px;}
    .ob-bb-stat{font-size:12px;color:var(--neon);font-family:monospace;}

    /* ===== UTILS ===== */
    .ob-utils{width:100%;height:100%;display:flex;flex-direction:column;gap:10px;}
    .ob-utils-tabs{display:flex;gap:8px;flex-wrap:wrap;}
    .ob-util-pane{display:none;flex:1;flex-direction:column;gap:8px;overflow:hidden;}
    .ob-util-pane.active{display:flex;}
    #ob-paint-cv{flex:1;background:#fff;border:1px solid var(--border);border-radius:10px;cursor:crosshair;touch-action:none;max-width:100%;max-height:calc(100vh - 260px);}
    .ob-paint-tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;}
    #ob-calc-screen{background:#060911;border:1px solid var(--border);border-radius:10px;
      padding:14px 16px;font-family:Consolas,monospace;font-size:22px;color:var(--neon);
      text-align:right;min-height:60px;overflow-x:auto;white-space:nowrap;}
    .ob-calc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:400px;width:100%;margin:0 auto;}
    .ob-calc-grid button{padding:14px;font-size:16px;font-weight:600;}
    #ob-notes{flex:1;width:100%;min-height:200px;background:#060911;color:var(--text);
      border:1px solid var(--border);border-radius:10px;padding:14px;font-family:Consolas,monospace;
      font-size:14px;resize:none;outline:none;}

    /* ===== KETTLE MODE ===== */
    #ob-kettle-home{display:none;width:100%;height:100%;align-items:center;justify-content:center;
      grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:20px;padding:20px;}
    #ob-kettle-home button{font-size:26px;padding:40px;font-weight:800;height:100%;width:100%;
      border:3px solid var(--neon);background:var(--panel);color:#fff;border-radius:24px;
      flex-direction:column;gap:12px;}
    #ob-kettle-home button:hover{transform:scale(1.02);box-shadow:0 0 30px var(--neon-soft);}
    #ob-kettle-home .ob-kettle-clock{grid-column:span 2;font-size:80px;font-variant-numeric:tabular-nums;
      display:flex;align-items:center;justify-content:center;color:var(--neon);font-weight:800;
      border:3px solid var(--neon);border-radius:24px;background:var(--panel);padding:20px;}

    /* ===== MODE: MOBILE ===== */
    [ob-app].mode-mobile aside{
      position:fixed;bottom:0;left:0;right:0;width:100%;height:auto;flex-direction:row;
      border-right:none;border-top:1px solid var(--border);padding:6px;justify-content:space-around;
      overflow-x:auto;gap:2px;
    }
    [ob-app].mode-mobile aside .ob-tab{padding:10px 6px;font-size:11px;flex-direction:column;gap:4px;min-width:60px;}
    [ob-app].mode-mobile .ob-body{padding-bottom:70px;}
    [ob-app].mode-mobile header{padding:8px 10px;}
    [ob-app].mode-mobile .ob-brand{font-size:14px;}
    [ob-app].mode-mobile .ob-clock{font-size:12px;padding:4px 8px;}
    [ob-app].mode-mobile .ob-g{gap:4px;}
    [ob-app].mode-mobile main{padding:8px;}
    [ob-app].mode-mobile #ob-set{right:8px;left:8px;width:auto;top:8px;}
    [ob-app].mode-mobile .ob-joy,[ob-app].mode-mobile .ob-doom-btn{display:flex;}
    [ob-app].mode-mobile #ob-dz{padding:24px 16px;}

    /* ===== MODE: TV ===== */
    [ob-app].mode-tv{--ui-scale:1.4;font-size:18px;}
    [ob-app].mode-tv header{padding:16px 26px;}
    [ob-app].mode-tv .ob-brand{font-size:22px;}
    [ob-app].mode-tv .ob-clock{font-size:18px;padding:8px 18px;}
    [ob-app].mode-tv button,[ob-app].mode-tv label.btn{font-size:17px;padding:12px 20px;}
    [ob-app].mode-tv aside{width:280px;}
    [ob-app].mode-tv .ob-tab{font-size:16px;padding:14px 18px;}
    [ob-app].mode-tv button:focus,[ob-app].mode-tv label.btn:focus,
    [ob-app].mode-tv .ob-tab:focus,[ob-app].mode-tv select:focus{
      outline:3px solid var(--neon);outline-offset:3px;box-shadow:0 0 20px var(--neon);
    }

    /* ===== MODE: KETTLE ===== */
    [ob-app].mode-kettle header{display:none;}
    [ob-app].mode-kettle aside{display:none;}
    [ob-app].mode-kettle .ob-body{padding:0;}
    [ob-app].mode-kettle main{padding:0;overflow:hidden;}
    [ob-app].mode-kettle #ob-kettle-home{display:grid;}
    [ob-app].mode-kettle .ob-pane{display:none !important;}
    [ob-app].mode-kettle #ob-kettle-exit{position:absolute;top:14px;right:14px;font-size:14px;padding:10px 16px;z-index:40;}

    /* Scroll for main content in mobile */
    [ob-app].mode-mobile #ob-book{height:calc(100vh - 240px);padding:20px;}
    [ob-app].mode-mobile #ob-frame{height:calc(100vh - 240px);}
    [ob-app].mode-mobile .ob-sandbox{grid-template-columns:1fr;grid-template-rows:1fr 1fr;}
  `;
  document.head.appendChild(st);
  document.body.style.margin = '0';

  // ---------- 2. HTML STRUCTURE ----------
  const app = document.createElement('div');
  app.setAttribute('ob-app', '');
  app.className = 'mode-pc';
  app.innerHTML = `
    <header>
      <div class="ob-brand"><i data-lucide="sparkles"></i> OmniBox OS <span style="opacity:.5;font-size:11px">v2.0</span></div>

      <div class="ob-g" id="ob-nav" style="display:none">
        <button id="ob-pr"><i data-lucide="chevron-left"></i> Назад</button>
        <span id="ob-st" style="font-weight:700;min-width:75px;text-align:center;color:var(--neon)">0 / 0</span>
        <button id="ob-nx">Вперёд <i data-lucide="chevron-right"></i></button>
      </div>

      <div class="ob-g">
        <div class="ob-clock"><i data-lucide="clock" style="width:15px"></i><span id="ob-time">00:00:00</span></div>
        <label class="btn pri"><i data-lucide="folder-open"></i> Открыть <input type="file" id="ob-f1" multiple></label>
        <button id="ob-sn" title="Звук кнопок"><i data-lucide="volume-2"></i></button>
        <button id="ob-sb" title="Настройки"><i data-lucide="settings"></i></button>
        <button id="ob-fs" title="Полный экран"><i data-lucide="maximize"></i></button>
      </div>
    </header>

    <div class="ob-body">
      <aside>
        <button class="ob-tab active" data-pane="pane-media"><i data-lucide="layers"></i> Файлы и PPTX</button>
        <button class="ob-tab" data-pane="pane-html"><i data-lucide="code-2"></i> HTML Онлайн</button>
        <button class="ob-tab" data-pane="pane-tools"><i data-lucide="timer"></i> Таймер / Часы</button>
        <button class="ob-tab" data-pane="pane-doom"><i data-lucide="crosshair"></i> DOOM 3D</button>
        <button class="ob-tab" data-pane="pane-bytebeat"><i data-lucide="music"></i> ByteBeat</button>
        <button class="ob-tab" data-pane="pane-utils"><i data-lucide="pencil"></i> Мини-Утилиты</button>
        <div style="margin-top:auto;font-size:12px;opacity:0.6;padding:8px">
          Режим: <span id="ob-mode-label">ПК</span><br>
          Файл: <span id="ob-fn">—</span>
        </div>
      </aside>

      <main id="ob-mn">
        <!-- MEDIA PANE -->
        <div class="ob-pane active" id="pane-media">
          <div id="ob-dz">
            <h3 style="color:#fff;margin-bottom:8px">Универсальный Медиа-Центр</h3>
            <p style="opacity:.8">Перетащите файлы или нажмите кнопку выбора</p>
            <div class="ob-badges">
              <span class="ob-badge">📊 PPTX (Двойной движок)</span>
              <span class="ob-badge">🖼 Все Фото и GIF</span>
              <span class="ob-badge">🎵 Музыка + Эквалайзер</span>
              <span class="ob-badge">🎬 Видео</span>
              <span class="ob-badge">📚 EPUB / FB2 / PDF / MD / HTML</span>
            </div>
            <label class="btn pri"><i data-lucide="folder-open"></i> Выбрать файлы с ПК <input type="file" id="ob-f2" multiple></label>
          </div>
          <div id="ob-view"></div>
        </div>

        <!-- HTML PANE -->
        <div class="ob-pane" id="pane-html">
          <div class="ob-sandbox" style="flex:1">
            <textarea id="ob-code" spellcheck="false"><style>
body { background: #0f172a; color: #38bdf8; font-family: sans-serif; display: grid; place-items: center; height: 90vh; margin: 0; }
button { padding: 12px 24px; border-radius: 10px; border: 1px solid #38bdf8; background: transparent; color: #fff; cursor: pointer; font-size: 16px; }
</style>
<div style="text-align:center">
  <h1>Привет из OmniBox HTML!</h1>
  <button onclick="alert('Работает!')">Нажми меня</button>
</div></textarea>
            <iframe id="ob-preview" sandbox="allow-scripts allow-modals allow-pointer-lock allow-same-origin allow-forms"></iframe>
          </div>
          <button id="ob-run-html" class="pri" style="margin-top:10px"><i data-lucide="play"></i> Запустить код</button>
        </div>

        <!-- TIMER PANE -->
        <div class="ob-pane" id="pane-tools">
          <div id="ob-mcard">
            <h3 style="color:#fff;letter-spacing:2px;margin-bottom:6px">СЕКУНДОМЕР</h3>
            <div id="ob-sw" style="font-size:48px;font-weight:700;color:var(--neon);margin:14px 0;font-variant-numeric:tabular-nums">00:00.0</div>
            <div class="ob-g" style="justify-content:center">
              <button id="ob-sw-start" class="pri"><i data-lucide="play"></i> Старт / Пауза</button>
              <button id="ob-sw-reset"><i data-lucide="rotate-ccw"></i> Сброс</button>
            </div>
          </div>
        </div>

        <!-- DOOM PANE -->
        <div class="ob-pane" id="pane-doom">
          <div id="ob-doom-wrap">
            <canvas id="ob-doom-cv" width="960" height="600"></canvas>
            <div class="ob-doom-hud">
              <div>HP: <span id="ob-doom-hp">100</span></div>
              <div>AMMO: <span id="ob-doom-ammo">50</span></div>
              <div>KILLS: <span id="ob-doom-kills">0</span></div>
            </div>
            <div class="ob-joy" id="ob-joy"><div class="ob-joy-knob" id="ob-joy-knob"></div></div>
            <div class="ob-doom-btn" id="ob-btn-fire">FIRE</div>
            <div class="ob-doom-btn right" id="ob-btn-turn">TURN</div>
            <div style="display:flex;gap:8px;justify-content:center;padding:8px;">
              <button id="ob-doom-start" class="pri"><i data-lucide="play"></i> Начать игру</button>
              <button id="ob-doom-reset"><i data-lucide="rotate-ccw"></i> Сброс</button>
              <button id="ob-doom-dos"><i data-lucide="monitor"></i> Оригинал (js-dos)</button>
            </div>
          </div>
        </div>

        <!-- BYTEBEAT PANE -->
        <div class="ob-pane" id="pane-bytebeat">
          <div id="ob-bb">
            <div class="ob-bb-row">
              <select id="ob-bb-presets">
                <option value="">— пресеты —</option>
              </select>
              <select id="ob-bb-rate">
                <option value="8000">8000 Hz</option>
                <option value="11025">11025 Hz</option>
                <option value="22050">22050 Hz</option>
                <option value="44100" selected>44100 Hz</option>
              </select>
              <select id="ob-bb-mode">
                <option value="bytebeat">ByteBeat (uint8)</option>
                <option value="floatbeat">FloatBeat</option>
              </select>
              <button id="ob-bb-play" class="pri"><i data-lucide="play"></i> Играть</button>
              <button id="ob-bb-stop"><i data-lucide="square"></i> Стоп</button>
            </div>
            <textarea id="ob-bb-formula" spellcheck="false">t * ((t >> 12 | t >> 8) & 63 & t >> 4)</textarea>
            <canvas id="ob-bb-scope" width="800" height="100"></canvas>
            <canvas id="ob-bb-mem" width="800" height="80"></canvas>
            <div class="ob-bb-row">
              <span class="ob-bb-stat">T: <span id="ob-bb-t">0</span></span>
              <button id="ob-bb-wav">💾 Скачать .WAV</button>
              <label class="btn">🎧 Аудио → Формула <input type="file" id="ob-bb-load" accept="audio/*"></label>
              <span id="ob-bb-status" class="ob-bb-stat"></span>
            </div>
          </div>
        </div>

        <!-- UTILS PANE -->
        <div class="ob-pane" id="pane-utils">
          <div class="ob-utils">
            <div class="ob-utils-tabs">
              <button class="pri ob-util-tab active" data-util="paint">🎨 Paint</button>
              <button class="ob-util-tab" data-util="calc">🧮 Калькулятор</button>
              <button class="ob-util-tab" data-util="notes">📝 Заметки</button>
            </div>

            <div class="ob-util-pane active" id="util-paint">
              <div class="ob-paint-tools">
                <input type="color" id="ob-paint-color" value="#38bdf8">
                <input type="number" id="ob-paint-size" value="4" min="1" max="80" style="width:70px">
                <button id="ob-paint-eraser">🩹 Ластик</button>
                <button id="ob-paint-clear">🗑 Очистить</button>
                <button id="ob-paint-save" class="pri">💾 PNG</button>
              </div>
              <canvas id="ob-paint-cv" width="800" height="500"></canvas>
            </div>

            <div class="ob-util-pane" id="util-calc">
              <div id="ob-calc-screen">0</div>
              <div class="ob-calc-grid">
                <button data-c="7">7</button><button data-c="8">8</button><button data-c="9">9</button><button data-c="/">÷</button>
                <button data-c="4">4</button><button data-c="5">5</button><button data-c="6">6</button><button data-c="*">×</button>
                <button data-c="1">1</button><button data-c="2">2</button><button data-c="3">3</button><button data-c="-">−</button>
                <button data-c="0">0</button><button data-c=".">.</button><button data-c="=">=</button><button data-c="+">+</button>
                <button data-c="C">C</button><button data-c="(">(</button><button data-c=")">)</button><button data-c="%">%</button>
              </div>
            </div>

            <div class="ob-util-pane" id="util-notes">
              <textarea id="ob-notes" placeholder="Пиши сюда — сохраняется автоматически в localStorage..."></textarea>
            </div>
          </div>
        </div>

        <!-- SETTINGS PANEL -->
        <div id="ob-set">
          <div style="font-weight:700;color:#fff">Настройки OmniBox</div>
          <div class="ob-sr"><span>Режим интерфейса</span>
            <select id="ob-mode">
              <option value="pc">💻 ПК</option>
              <option value="mobile">📱 Телефон</option>
              <option value="tv">📺 Телевизор</option>
              <option value="kettle">🫖 Чайник</option>
            </select>
          </div>
          <div class="ob-sr"><span>Цвет неона</span>
            <select id="ob-neon">
              <option value="cyan">Голубой</option>
              <option value="purple">Фиолетовый</option>
              <option value="emerald">Изумрудный</option>
              <option value="doom">Кроваво-красный DOOM</option>
            </select>
          </div>
          <div class="ob-sr"><span>Размер клеточки</span>
            <select id="ob-grid">
              <option value="26px">Средняя</option>
              <option value="18px">Мелкая</option>
              <option value="38px">Крупная</option>
              <option value="0px">Без сетки</option>
            </select>
          </div>
          <div class="ob-sr"><span>Показывать дату</span>
            <input type="checkbox" id="ob-showdate">
          </div>
          <div class="ob-sr"><span>Шрифт книг (px)</span>
            <input type="number" id="ob-fz" value="18" min="10" max="48">
          </div>
          <div class="ob-sr"><span>Масштаб экрана</span>
            <select id="ob-zm">
              <option value="1">100%</option>
              <option value="1.2">120%</option>
              <option value="0.85">85%</option>
            </select>
          </div>
        </div>

        <!-- KETTLE HOME -->
        <div id="ob-kettle-home">
          <div class="ob-kettle-clock" id="ob-kettle-clock">00:00:00</div>
          <button id="ob-kettle-music">🎵<br>Музыка</button>
          <button id="ob-kettle-doom">🔫<br>DOOM</button>
          <button id="ob-kettle-files">📁<br>Файлы</button>
          <button id="ob-kettle-exit">← Выйти</button>
        </div>
      </main>
    </div>
  `;
  document.body.appendChild(app);
  if (window.lucide) lucide.createIcons();

  // ---------- 3. HELPERS & STATE ----------
  const $ = (id) => document.getElementById(id);
  const $$ = (sel) => document.querySelectorAll(sel);

  const savedMode = localStorage.getItem('ob-mode') || 'pc';
  let currentMode = savedMode;
  let soundOn = localStorage.getItem('ob-sound') !== 'off';
  let mode = '';            // media sub-mode
  let items = [];           // media items
  let idx = 0;
  let pptxViewer = null;
  let fallbackSlides = [];
  let currentTab = 'pane-media';

  // Shared AudioContext
  const ac = new (window.AudioContext || window.webkitAudioContext)();

  // ---------- 4. BEEP ----------
  function beep(freq = 560) {
    if (!soundOn) return;
    if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, ac.currentTime);
    o.frequency.exponentialRampToValueAtTime(140, ac.currentTime + 0.05);
    g.gain.setValueAtTime(0.08, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.05);
    o.connect(g); g.connect(ac.destination);
    o.start(); o.stop(ac.currentTime + 0.05);
  }

  // ---------- 5. CLOCK ----------
  function updateClock() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('ru-RU');
    const dateStr = $('ob-showdate')?.checked ? ' • ' + now.toLocaleDateString('ru-RU') : '';
    $('ob-time').textContent = timeStr + dateStr;
    const kc = $('ob-kettle-clock');
    if (kc) kc.textContent = timeStr;
  }
  setInterval(updateClock, 500);
  updateClock();

  // ---------- 6. MODE MANAGEMENT ----------
  const modeLabels = { pc: 'ПК', mobile: 'Телефон', tv: 'Телевизор', kettle: 'Чайник' };
  function setMode(m) {
    currentMode = m;
    app.className = 'mode-' + m;
    localStorage.setItem('ob-mode', m);
    $('ob-mode-label').textContent = modeLabels[m];
    const sel = $('ob-mode');
    if (sel) sel.value = m;
    // Pause DOOM if leaving
    if (m === 'kettle' && doomGame) doomGame.pause();
    if (m === 'kettle') {
      // Also stop bytebeat if playing
      if (bytebeat) bytebeat.stop();
    }
  }
  setMode(currentMode);

  // Auto-detect on load if no saved preference
  if (!localStorage.getItem('ob-mode')) {
    if (window.innerWidth < 768) setMode('mobile');
  }

  // ---------- 7. TAB SWITCHING ----------
  function switchTab(paneId) {
    currentTab = paneId;
    $$('.ob-tab').forEach(b => b.classList.toggle('active', b.dataset.pane === paneId));
    $$('.ob-pane').forEach(p => p.classList.toggle('active', p.id === paneId));
    // Cleanup non-active modules
    if (paneId !== 'pane-doom' && doomGame && doomGame.running) doomGame.pause();
    if (paneId !== 'pane-bytebeat' && bytebeat && bytebeat.isPlaying) bytebeat.stop();
  }

  $$('.ob-tab').forEach(btn => {
    btn.onclick = () => {
      beep(620);
      const target = btn.dataset.pane;
      const wasActive = btn.classList.contains('active');
      switchTab(target);
      // Re-click on media tab resets to dropzone
      if (target === 'pane-media' && wasActive) {
        $('ob-dz').style.display = '';
        const v = $('ob-view');
        v.style.display = 'none';
        v.innerHTML = '';
        $('ob-nav').style.display = 'none';
        $('ob-fn').textContent = '—';
        mode = ''; items = []; idx = 0;
      }
    };
  });

  // ---------- 8. MEDIA MODULE ----------
  async function parsePptxFallback(file) {
    const zip = await JSZip.loadAsync(file);
    const slideKeys = Object.keys(zip.files)
      .filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n))
      .sort((a, b) => parseInt(a.match(/\d+/)[0]) - parseInt(b.match(/\d+/)[0]));
    const mediaMap = {};
    for (const k of Object.keys(zip.files)) {
      if (k.startsWith('ppt/media/')) {
        const blob = await zip.files[k].async('blob');
        mediaMap[k.split('/').pop()] = URL.createObjectURL(blob);
      }
    }
    const slides = [];
    for (let i = 0; i < slideKeys.length; i++) {
      const xml = await zip.files[slideKeys[i]].async('text');
      const doc = new DOMParser().parseFromString(xml, 'text/xml');
      const texts = Array.from(doc.getElementsByTagName('a:t')).map(el => el.textContent).filter(Boolean);
      const relPath = `ppt/slides/_rels/slide${i + 1}.xml.rels`;
      const imgs = [];
      if (zip.files[relPath]) {
        const relXml = await zip.files[relPath].async('text');
        const relDoc = new DOMParser().parseFromString(relXml, 'text/xml');
        Array.from(relDoc.getElementsByTagName('Relationship')).forEach(r => {
          const target = r.getAttribute('Target') || '';
          const fname = target.split('/').pop();
          if (mediaMap[fname]) imgs.push(mediaMap[fname]);
        });
      }
      slides.push({ num: i + 1, texts, imgs });
    }
    return slides;
  }

  async function openFiles(fileList) {
    if (!fileList || !fileList.length) return;
    switchTab('pane-media');
    const files = Array.from(fileList);
    const f = files[0];
    const ext = (f.name.split('.').pop() || '').toLowerCase();

    $('ob-dz').style.display = 'none';
    const view = $('ob-view');
    view.style.display = 'flex';
    view.innerHTML = '';
    $('ob-nav').style.display = 'none';
    $('ob-fn').textContent = files.length > 1 ? `Файлов: ${files.length}` : f.name;

    // Images
    if (f.type.startsWith('image/') || ['jpg','jpeg','png','gif','webp','svg','bmp','ico','avif'].includes(ext)) {
      mode = 'img';
      items = files.map(file => URL.createObjectURL(file));
      idx = 0;
      view.innerHTML = `<img id="ob-img" class="animate__animated animate__zoomIn animate__faster" src="${items[0]}">`;
      if (items.length > 1) { $('ob-nav').style.display = 'flex'; $('ob-st').textContent = `1 / ${items.length}`; }
      return;
    }

    // Audio
    if (f.type.startsWith('audio/') || ['mp3','wav','ogg','m4a','flac','aac'].includes(ext)) {
      mode = 'audio';
      items = files.map(file => ({ name: file.name, url: URL.createObjectURL(file) }));
      idx = 0;
      view.innerHTML = `
        <div id="ob-mcard">
          <canvas id="ob-eq" width="440" height="70"></canvas>
          <audio id="ob-aud" controls src="${items[0].url}" style="width:100%"></audio>
          <div id="ob-tname" style="margin-top:10px;font-weight:600;color:#fff">${items[0].name}</div>
          ${items.length > 1 ? `<div id="ob-plist">${items.map((t, i) => `<div class="ob-tr" data-i="${i}">${i + 1}. ${t.name} ▶</div>`).join('')}</div>` : ''}
        </div>`;
      try {
        const aud = $('ob-aud'), eq = $('ob-eq'), ctx = eq.getContext('2d');
        const src = ac.createMediaElementSource(aud), analyser = ac.createAnalyser();
        analyser.fftSize = 64;
        src.connect(analyser); analyser.connect(ac.destination);
        const data = new Uint8Array(analyser.frequencyBinCount);
        (function drawEq() {
          if (!$('ob-eq')) return;
          requestAnimationFrame(drawEq);
          analyser.getByteFrequencyData(data);
          ctx.clearRect(0, 0, eq.width, eq.height);
          const bw = eq.width / data.length;
          for (let i = 0; i < data.length; i++) {
            const h = (data[i] / 255) * eq.height;
            ctx.fillStyle = getComputedStyle(app).getPropertyValue('--neon').trim() || '#38bdf8';
            ctx.fillRect(i * bw, eq.height - h, bw - 2, h);
          }
        })();
        aud.play().catch(() => {});
      } catch (e) { /* ignore WebAudio failures */ }
      if (items.length > 1) {
        $('ob-nav').style.display = 'flex';
        $('ob-st').textContent = `1 / ${items.length}`;
        $('ob-aud').onended = () => step(idx + 1);
        $$('.ob-tr').forEach(el => el.onclick = () => step(Number(el.dataset.i)));
      }
      return;
    }

    // Video
    if (f.type.startsWith('video/') || ['mp4','webm','mkv','mov','avi'].includes(ext)) {
      mode = 'video';
      view.innerHTML = `<video id="ob-vid" controls autoplay src="${URL.createObjectURL(f)}"></video>`;
      return;
    }

    // PDF/HTML
    if (ext === 'pdf' || ext === 'html' || ext === 'htm') {
      mode = 'frame';
      view.innerHTML = `<iframe id="ob-frame" src="${URL.createObjectURL(f)}"></iframe>`;
      return;
    }

    // PPTX
    if (ext === 'pptx') {
      try {
        const Lib = window.PptxViewJS;
        if (!Lib || !Lib.PPTXViewer) throw new Error('Engine missing');
        view.innerHTML = `<canvas id="ob-cv" width="1280" height="720"></canvas>`;
        pptxViewer = new Lib.PPTXViewer({ canvas: $('ob-cv') });
        await pptxViewer.loadFile(f);
        const count = (typeof pptxViewer.getSlideCount === 'function' && pptxViewer.getSlideCount())
          || (pptxViewer.slides && pptxViewer.slides.length) || 0;
        if (!count) throw new Error('Empty slides');
        items = count; idx = 0;
        mode = 'pptx';
        $('ob-nav').style.display = 'flex';
        await step(0);
      } catch (err) {
        fallbackSlides = await parsePptxFallback(f);
        if (!fallbackSlides.length) {
          if (window.Swal) Swal.fire({ icon: 'error', title: 'Ошибка файла', text: 'Не удалось прочитать слайды.', background: '#0f172a', color: '#fff' });
          return;
        }
        mode = 'pptx-fb';
        items = fallbackSlides.length; idx = 0;
        $('ob-nav').style.display = 'flex';
        if (window.Swal) Swal.fire({ toast: true, position: 'bottom-end', icon: 'info', title: 'Включён совместимый режим', showConfirmButton: false, timer: 3000, background: '#0f172a', color: '#38bdf8' });
        await step(0);
      }
      return;
    }

    // Books
    mode = 'book';
    const book = document.createElement('div');
    book.id = 'ob-book';
    book.style.fontSize = $('ob-fz').value + 'px';

    if (ext === 'md' && (window.marked?.parse || window.marked)) {
      const parse = window.marked.parse || window.marked;
      book.innerHTML = await parse(await f.text());
    } else if (ext === 'epub') {
      const zip = await JSZip.loadAsync(f);
      const chapters = Object.keys(zip.files).filter(n => /\.(x?html|htm)$/i.test(n)).sort();
      let text = '';
      for (const ch of chapters) {
        const html = await zip.files[ch].async('text');
        const doc = new DOMParser().parseFromString(html, 'text/html');
        text += (doc.body ? doc.body.innerText : '') + '\n\n';
      }
      book.style.whiteSpace = 'pre-wrap';
      book.textContent = text;
    } else if (ext === 'fb2') {
      const xml = await f.text();
      const doc = new DOMParser().parseFromString(xml, 'text/xml');
      book.style.whiteSpace = 'pre-wrap';
      book.textContent = Array.from(doc.getElementsByTagName('p')).map(p => p.textContent).join('\n\n');
    } else {
      book.style.whiteSpace = 'pre-wrap';
      book.textContent = await f.text();
    }
    view.appendChild(book);
  }

  async function step(newIdx) {
    const total = (mode === 'pptx' || mode === 'pptx-fb') ? items : items.length;
    if (!total) return;
    idx = (newIdx + total) % total;
    $('ob-st').textContent = `${idx + 1} / ${total}`;

    if (mode === 'img') $('ob-img').src = items[idx];

    if (mode === 'audio') {
      $('ob-tname').textContent = items[idx].name;
      $('ob-aud').src = items[idx].url;
      $('ob-aud').play().catch(() => {});
      $$('.ob-tr').forEach((el, i) => el.classList.toggle('active', i === idx));
    }

    if (mode === 'pptx' && pptxViewer) {
      if (typeof pptxViewer.goToSlide === 'function') await pptxViewer.goToSlide(idx);
      else if (typeof pptxViewer.renderSlide === 'function') await pptxViewer.renderSlide(idx);
      else if (typeof pptxViewer.render === 'function') await pptxViewer.render(idx);
    }

    if (mode === 'pptx-fb') {
      const s = fallbackSlides[idx];
      $('ob-view').innerHTML = `<div class="pptx-fallback animate__animated animate__fadeIn animate__faster">
        <h3>Слайд ${s.num} из ${total}</h3>
        ${s.texts.map(t => `<p>${t}</p>`).join('')}
        ${s.imgs.map(src => `<img src="${src}" alt="">`).join('')}
      </div>`;
    }
  }

  // ---------- 9. HTML SANDBOX ----------
  const runHtml = () => { $('ob-preview').srcdoc = $('ob-code').value; };
  $('ob-run-html').onclick = () => { beep(680); runHtml(); };
  runHtml();

  // ---------- 10. TIMER ----------
  let swMs = 0, swInt = null;
  $('ob-sw-start').onclick = () => {
    beep(600);
    if (swInt) { clearInterval(swInt); swInt = null; }
    else {
      const start = Date.now() - swMs;
      swInt = setInterval(() => {
        swMs = Date.now() - start;
        const m = String(Math.floor(swMs / 60000)).padStart(2, '0');
        const s = String(Math.floor((swMs % 60000) / 1000)).padStart(2, '0');
        const d = Math.floor((swMs % 1000) / 100);
        $('ob-sw').textContent = `${m}:${s}.${d}`;
      }, 100);
    }
  };
  $('ob-sw-reset').onclick = () => { beep(420); clearInterval(swInt); swInt = null; swMs = 0; $('ob-sw').textContent = '00:00.0'; };

  // ---------- 11. DOOM RAYCASTER ----------
  class DoomGame {
    constructor(canvas) {
      this.cv = canvas;
      this.ctx = canvas.getContext('2d');
      this.bufW = 320;
      this.bufH = 200;
      this.buf = document.createElement('canvas');
      this.buf.width = this.bufW; this.buf.height = this.bufH;
      this.bctx = this.buf.getContext('2d');
      this.imgData = this.bctx.createImageData(this.bufW, this.bufH);
      this.zBuffer = new Float32Array(this.bufW);
      this.fov = Math.PI / 3;
      this.keys = {};
      this.mouse = { x: 0, y: 0, locked: false };
      this.rafId = null;
      this.running = false;
      this.paused = false;
      this.lastTime = 0;
      this.map = this.buildMap();
      this.player = { x: 3, y: 3, a: 0, hp: 100, ammo: 50, kills: 0 };
      this.enemies = [];
      this.flash = 0;
      this.audioCtx = null;
      this.spawnEnemies();
      this.bindInput();
      this.lastShot = 0;
      this.mobileTurn = 0;
      this.mobileMove = { x: 0, y: 0 };
    }

    buildMap() {
      const m = [];
      const W = 16, H = 16;
      for (let y = 0; y < H; y++) {
        const row = [];
        for (let x = 0; x < W; x++) {
          if (x === 0 || y === 0 || x === W - 1 || y === H - 1) row.push(1);
          else row.push(0);
        }
        m.push(row);
      }
      // interior walls
      const walls = [
        [3,3],[3,4],[4,3],
        [8,2],[8,3],[8,4],[9,3],
        [12,12],[12,13],[13,12],
        [5,10],[6,10],[7,10],
        [10,8],[11,8]
      ];
      for (const [x, y] of walls) m[y][x] = 2;
      return m;
    }

    spawnEnemies() {
      this.enemies = [
        { x: 10.5, y: 5.5, hp: 2, kind: 'imp', cooldown: 0 },
        { x: 13.5, y: 10.5, hp: 2, kind: 'imp', cooldown: 0 },
        { x: 7.5, y: 12.5, hp: 2, kind: 'imp', cooldown: 0 },
        { x: 4.5, y: 8.5, hp: 2, kind: 'imp', cooldown: 0 }
      ];
    }

    bindInput() {
      this._onKeyDown = (e) => {
        if (currentTab !== 'pane-doom') return;
        this.keys[e.key.toLowerCase()] = true;
        if (['arrowup','arrowdown','arrowleft','arrowright',' '].includes(e.key.toLowerCase())) e.preventDefault();
      };
      this._onKeyUp = (e) => { this.keys[e.key.toLowerCase()] = false; };
      this._onMouseMove = (e) => {
        if (!this.mouse.locked || currentTab !== 'pane-doom') return;
        this.player.a += e.movementX * 0.003;
      };
      this._onClick = (e) => {
        if (currentTab !== 'pane-doom' || !this.running) return;
        if (!this.mouse.locked && this.cv.contains(e.target)) {
          this.cv.requestPointerLock?.();
        }
        this.shoot();
      };
      this._onLockChange = () => { this.mouse.locked = document.pointerLockElement === this.cv; };
      this._onResize = () => {
        const rect = this.cv.getBoundingClientRect();
        this.cv.width = Math.max(320, Math.floor(rect.width));
        this.cv.height = Math.max(200, Math.floor(rect.height));
      };
      window.addEventListener('keydown', this._onKeyDown);
      window.addEventListener('keyup', this._onKeyUp);
      window.addEventListener('mousemove', this._onMouseMove);
      this.cv.addEventListener('click', this._onClick);
      document.addEventListener('pointerlockchange', this._onLockChange);
      window.addEventListener('resize', this._onResize);
    }

    unbindInput() {
      window.removeEventListener('keydown', this._onKeyDown);
      window.removeEventListener('keyup', this._onKeyUp);
      window.removeEventListener('mousemove', this._onMouseMove);
      this.cv.removeEventListener('click', this._onClick);
      document.removeEventListener('pointerlockchange', this._onLockChange);
      window.removeEventListener('resize', this._onResize);
    }

    ensureAudio() {
      if (!this.audioCtx) this.audioCtx = ac;
    }

    sfx(type) {
      this.ensureAudio();
      if (this.audioCtx.state === 'suspended') this.audioCtx.resume();
      const o = this.audioCtx.createOscillator(), g = this.audioCtx.createGain();
      o.connect(g); g.connect(this.audioCtx.destination);
      const t = this.audioCtx.currentTime;
      if (type === 'shot') {
        o.type = 'square';
        o.frequency.setValueAtTime(280, t);
        o.frequency.exponentialRampToValueAtTime(60, t + 0.1);
        g.gain.setValueAtTime(0.15, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        o.start(t); o.stop(t + 0.12);
      } else if (type === 'hit') {
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(400, t);
        o.frequency.exponentialRampToValueAtTime(100, t + 0.15);
        g.gain.setValueAtTime(0.12, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        o.start(t); o.stop(t + 0.18);
      } else if (type === 'death') {
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(200, t);
        o.frequency.exponentialRampToValueAtTime(40, t + 0.5);
        g.gain.setValueAtTime(0.15, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
        o.start(t); o.stop(t + 0.55);
      }
    }

    start() {
      if (this.running) return;
      this.running = true;
      this.paused = false;
      this.lastTime = performance.now();
      this.loop(this.lastTime);
    }

    pause() {
      this.paused = true;
      if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
    }

    resume() {
      if (this.running && this.paused) {
        this.paused = false;
        this.lastTime = performance.now();
        this.loop(this.lastTime);
      }
    }

    stop() {
      this.running = false;
      if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
    }

    reset() {
      this.player = { x: 3, y: 3, a: 0, hp: 100, ammo: 50, kills: 0 };
      this.enemies = [];
      this.spawnEnemies();
      this.flash = 0;
      this.updateHUD();
    }

    updateHUD() {
      $('ob-doom-hp').textContent = Math.max(0, Math.round(this.player.hp));
      $('ob-doom-ammo').textContent = this.player.ammo;
      $('ob-doom-kills').textContent = this.player.kills;
    }

    isWall(x, y) {
      const mx = Math.floor(x), my = Math.floor(y);
      if (mx < 0 || my < 0 || mx >= this.map[0].length || my >= this.map.length) return true;
      return this.map[my][mx] > 0;
    }

    update(dt) {
      const k = this.keys;
      const speed = 3.2 * dt;
      let dx = 0, dy = 0;
      if (k['w'] || k['arrowup']) { dx += Math.cos(this.player.a); dy += Math.sin(this.player.a); }
      if (k['s'] || k['arrowdown']) { dx -= Math.cos(this.player.a); dy -= Math.sin(this.player.a); }
      if (k['a']) { dx += Math.cos(this.player.a - Math.PI / 2); dy += Math.sin(this.player.a - Math.PI / 2); }
      if (k['d']) { dx += Math.cos(this.player.a + Math.PI / 2); dy += Math.sin(this.player.a + Math.PI / 2); }
      if (k['arrowleft']) this.player.a -= 2.2 * dt;
      if (k['arrowright']) this.player.a += 2.2 * dt;
      if (k[' ']) this.shoot();

      // Mobile joystick
      dx += this.mobileMove.x;
      dy += this.mobileMove.y;
      this.player.a += this.mobileTurn * dt * 2;

      const nx = this.player.x + dx * speed;
      const ny = this.player.y + dy * speed;
      if (!this.isWall(nx, this.player.y)) this.player.x = nx;
      if (!this.isWall(this.player.x, ny)) this.player.y = ny;

      // Enemies AI
      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        const dx2 = this.player.x - e.x;
        const dy2 = this.player.y - e.y;
        const dist = Math.hypot(dx2, dy2);
        e.cooldown = Math.max(0, e.cooldown - dt);
        if (dist < 8 && dist > 0.8) {
          const nx2 = e.x + (dx2 / dist) * 1.2 * dt;
          const ny2 = e.y + (dy2 / dist) * 1.2 * dt;
          if (!this.isWall(nx2, e.y)) e.x = nx2;
          if (!this.isWall(e.x, ny2)) e.y = ny2;
        }
        if (dist < 1.2 && e.cooldown <= 0) {
          this.player.hp -= 8;
          e.cooldown = 1.2;
          this.sfx('death');
          if (this.player.hp <= 0) this.gameOver();
        }
      }
      this.flash = Math.max(0, this.flash - dt * 6);
      this.updateHUD();
    }

    shoot() {
      const now = performance.now();
      if (now - this.lastShot < 180) return;
      this.lastShot = now;
      if (this.player.ammo <= 0) return;
      this.player.ammo--;
      this.flash = 1;
      this.sfx('shot');
      // Raycast to find nearest enemy in aim direction
      let hitE = null, hitD = Infinity;
      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        const dx = e.x - this.player.x;
        const dy = e.y - this.player.y;
        const d = Math.hypot(dx, dy);
        const ang = Math.atan2(dy, dx);
        let diff = ang - this.player.a;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        if (Math.abs(diff) < 0.15 && d < hitD) { hitD = d; hitE = e; }
      }
      if (hitE) {
        hitE.hp--;
        this.sfx('hit');
        if (hitE.hp <= 0) { this.player.kills++; this.updateHUD(); }
      }
    }

    gameOver() {
      this.stop();
      if (window.Swal) Swal.fire({
        icon: 'error', title: 'YOU DIED',
        text: `Убийств: ${this.player.kills}`,
        background: '#0f172a', color: '#fff',
        confirmButtonText: 'Заново'
      }).then(() => { this.reset(); this.start(); });
    }

    render() {
      const { bufW, bufH, imgData, player, map } = this;
      const data = imgData.data;

      // Ceiling
      for (let y = 0; y < bufH / 2; y++) {
        const t = y / (bufH / 2);
        const r = 15 + t * 10, g = 20 + t * 15, b = 40 + t * 20;
        for (let x = 0; x < bufW; x++) {
          const i = (y * bufW + x) * 4;
          data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = 255;
        }
      }
      // Floor
      for (let y = bufH / 2; y < bufH; y++) {
        const t = (y - bufH / 2) / (bufH / 2);
        const r = 30 - t * 15, g = 22 - t * 10, b = 18 - t * 8;
        for (let x = 0; x < bufW; x++) {
          const i = (y * bufW + x) * 4;
          data[i] = Math.max(0, r); data[i + 1] = Math.max(0, g); data[i + 2] = Math.max(0, b); data[i + 3] = 255;
        }
      }

      const dirX = Math.cos(player.a);
      const dirY = Math.sin(player.a);
      const planeX = -dirY * Math.tan(this.fov / 2);
      const planeY = dirX * Math.tan(this.fov / 2);

      for (let x = 0; x < bufW; x++) {
        const cameraX = 2 * x / bufW - 1;
        const rayDirX = dirX + planeX * cameraX;
        const rayDirY = dirY + planeY * cameraX;
        let mapX = Math.floor(player.x), mapY = Math.floor(player.y);
        const deltaDistX = Math.abs(1 / rayDirX);
        const deltaDistY = Math.abs(1 / rayDirY);
        let stepX, stepY, sideDistX, sideDistY;
        if (rayDirX < 0) { stepX = -1; sideDistX = (player.x - mapX) * deltaDistX; }
        else { stepX = 1; sideDistX = (mapX + 1 - player.x) * deltaDistX; }
        if (rayDirY < 0) { stepY = -1; sideDistY = (player.y - mapY) * deltaDistY; }
        else { stepY = 1; sideDistY = (mapY + 1 - player.y) * deltaDistY; }

        let hit = 0, side = 0, wallType = 1;
        let guard = 0;
        while (!hit && guard++ < 64) {
          if (sideDistX < sideDistY) { sideDistX += deltaDistX; mapX += stepX; side = 0; }
          else { sideDistY += deltaDistY; mapY += stepY; side = 1; }
          if (mapX < 0 || mapX >= map[0].length || mapY < 0 || mapY >= map.length) { hit = 1; break; }
          if (map[mapY][mapX] > 0) { hit = 1; wallType = map[mapY][mapX]; }
        }
        const perpDist = side === 0 ? (sideDistX - deltaDistX) : (sideDistY - deltaDistY);
        this.zBuffer[x] = perpDist;
        const lineH = Math.floor(bufH / Math.max(0.0001, perpDist));
        let drawStart = Math.max(0, Math.floor(-lineH / 2 + bufH / 2));
        let drawEnd = Math.min(bufH - 1, Math.floor(lineH / 2 + bufH / 2));
        let wallX = side === 0 ? player.y + perpDist * rayDirY : player.x + perpDist * rayDirX;
        wallX -= Math.floor(wallX);
        const shade = Math.min(1, 2 / (1 + perpDist * 0.35)) * (side ? 0.65 : 1);
        const baseR = wallType === 2 ? 180 : 130;
        const baseG = wallType === 2 ? 90 : 65;
        const baseB = wallType === 2 ? 60 : 45;
        // Brick pattern
        for (let y = drawStart; y <= drawEnd; y++) {
          const texY = ((y - drawStart) / Math.max(1, lineH)) * 64;
          const brick = (Math.floor(texY / 8) % 2) ? (Math.floor(wallX * 4) % 2) : (Math.floor(wallX * 4 + 0.5) % 2);
          const bm = brick ? 1 : 0.75;
          const mortar = (texY % 8 < 1) ? 0.5 : 1;
          const i = (y * bufW + x) * 4;
          data[i] = baseR * shade * bm * mortar;
          data[i + 1] = baseG * shade * bm * mortar;
          data[i + 2] = baseB * shade * bm * mortar;
          data[i + 3] = 255;
        }
      }
      this.bctx.putImageData(imgData, 0, 0);

      // Enemies
      const visible = this.enemies
        .filter(e => e.hp > 0)
        .map(e => ({ e, d: Math.hypot(e.x - player.x, e.y - player.y) }))
        .sort((a, b) => b.d - a.d);

      for (const { e, d } of visible) {
        const ang = Math.atan2(e.y - player.y, e.x - player.x) - player.a;
        let adj = ((ang + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        if (Math.abs(adj) > this.fov / 2 + 0.25) continue;
        const screenX = bufW / 2 + Math.tan(adj) / Math.tan(this.fov / 2) * bufW / 2;
        const size = Math.max(8, (bufH / Math.max(0.2, d)) * 0.7);
        const yOff = bufH / 2;
        const xStart = Math.max(0, Math.floor(screenX - size / 2));
        const xEnd = Math.min(bufW - 1, Math.floor(screenX + size / 2));
        const yStart = Math.max(0, Math.floor(yOff - size / 2));
        const yEnd = Math.min(bufH - 1, Math.floor(yOff + size / 2));
        const shade = Math.min(1, 2 / (1 + d * 0.25));
        for (let x = xStart; x <= xEnd; x++) {
          if (d > this.zBuffer[x]) continue;
          for (let y = yStart; y <= yEnd; y++) {
            const dxn = (x - screenX) / (size / 2);
            const dyn = (y - yOff) / (size / 2);
            if (dxn * dxn + dyn * dyn > 1) continue;
            // Draw "imp" - red body with darker head
            const isHead = dyn < -0.2;
            const i = (y * bufW + x) * 4;
            if (isHead) {
              this.bctx.fillStyle = `rgb(${Math.floor(200 * shade)},${Math.floor(50 * shade)},${Math.floor(40 * shade)})`;
            } else {
              this.bctx.fillStyle = `rgb(${Math.floor(180 * shade)},${Math.floor(35 * shade)},${Math.floor(30 * shade)})`;
            }
            this.bctx.fillRect(x, y, 1, 1);
          }
        }
        // Eyes glow
        if (size > 20) {
          const eyeY = yOff - size * 0.15;
          const eyeX1 = screenX - size * 0.15;
          const eyeX2 = screenX + size * 0.15;
          this.bctx.fillStyle = '#ff0';
          this.bctx.fillRect(Math.round(eyeX1), Math.round(eyeY), 3, 3);
          this.bctx.fillRect(Math.round(eyeX2), Math.round(eyeY), 3, 3);
        }
      }

      // Scale buffer to canvas
      this.ctx.imageSmoothingEnabled = false;
      this.ctx.drawImage(this.buf, 0, 0, this.cv.width, this.cv.height);

      // Muzzle flash overlay
      if (this.flash > 0) {
        this.ctx.fillStyle = `rgba(255,180,80,${this.flash * 0.3})`;
        this.ctx.fillRect(0, 0, this.cv.width, this.cv.height);
      }

      // Weapon (simple)
      const wcx = this.cv.width / 2;
      const wcy = this.cv.height - 20;
      this.ctx.fillStyle = '#333';
      this.ctx.fillRect(wcx - 15, wcy - 100, 30, 100);
      this.ctx.fillStyle = '#666';
      this.ctx.fillRect(wcx - 10, wcy - 110, 20, 20);
      if (this.flash > 0.5) {
        this.ctx.fillStyle = '#ffcc00';
        this.ctx.beginPath();
        this.ctx.arc(wcx, wcy - 115, 15 + Math.random() * 10, 0, Math.PI * 2);
        this.ctx.fill();
      }

      // Minimap
      const mmSize = 120;
      const mmX = this.cv.width - mmSize - 20;
      const mmY = this.cv.height - mmSize - 20;
      this.ctx.fillStyle = 'rgba(0,0,0,0.75)';
      this.ctx.fillRect(mmX, mmY, mmSize, mmSize);
      this.ctx.strokeStyle = '#38bdf8';
      this.ctx.strokeRect(mmX, mmY, mmSize, mmSize);
      const cell = mmSize / this.map[0].length;
      for (let y = 0; y < this.map.length; y++) {
        for (let x = 0; x < this.map[y].length; x++) {
          if (this.map[y][x] === 1) {
            this.ctx.fillStyle = '#38bdf8';
            this.ctx.fillRect(mmX + x * cell, mmY + y * cell, cell, cell);
          } else if (this.map[y][x] === 2) {
            this.ctx.fillStyle = '#ef4444';
            this.ctx.fillRect(mmX + x * cell, mmY + y * cell, cell, cell);
          }
        }
      }
      // Enemies on minimap
      this.ctx.fillStyle = '#ff0';
      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        this.ctx.fillRect(mmX + e.x * cell - 2, mmY + e.y * cell - 2, 4, 4);
      }
      // Player on minimap
      this.ctx.fillStyle = '#0f0';
      this.ctx.fillRect(mmX + player.x * cell - 3, mmY + player.y * cell - 3, 6, 6);
      this.ctx.strokeStyle = '#0f0';
      this.ctx.beginPath();
      this.ctx.moveTo(mmX + player.x * cell, mmY + player.y * cell);
      this.ctx.lineTo(mmX + player.x * cell + Math.cos(player.a) * 12, mmY + player.y * cell + Math.sin(player.a) * 12);
      this.ctx.stroke();
    }

    loop(t) {
      if (!this.running || this.paused) return;
      const dt = Math.min(0.05, (t - this.lastTime) / 1000);
      this.lastTime = t;
      this.update(dt);
      this.render();
      this.rafId = requestAnimationFrame((tt) => this.loop(tt));
    }
  }

  // Instantiate DOOM
  let doomGame = null;
  const doomCv = $('ob-doom-cv');
  if (doomCv) {
    doomGame = new DoomGame(doomCv);
  }

  $('ob-doom-start').onclick = () => {
    beep(700);
    if (!doomGame) return;
    if (doomGame.running) {
      doomGame.stop();
      $('ob-doom-start').innerHTML = '<i data-lucide="play"></i> Начать игру';
    } else {
      doomGame.reset();
      doomGame.start();
      $('ob-doom-start').innerHTML = '<i data-lucide="pause"></i> Пауза';
    }
    if (window.lucide) lucide.createIcons();
  };
  $('ob-doom-reset').onclick = () => { beep(420); if (doomGame) { doomGame.stop(); doomGame.reset(); $('ob-doom-start').innerHTML = '<i data-lucide="play"></i> Начать игру'; if (window.lucide) lucide.createIcons(); } };
  $('ob-doom-dos').onclick = () => {
    beep(600);
    // Load js-dos v6 and open original DOOM
    if (!window.Dos) {
      const s = document.createElement('script');
      s.src = 'https://unpkg.com/js-dos@6.22.60/dist/js-dos.js';
      s.onload = () => {
        const l = document.createElement('link');
        l.rel = 'stylesheet'; l.href = 'https://unpkg.com/js-dos@6.22.60/dist/js-dos.css';
        document.head.appendChild(l);
        setTimeout(() => {
          const wrap = $('ob-doom-wrap');
          wrap.innerHTML = `<div id="ob-dos-host" style="width:100%;height:100%;background:#000;border:1px solid var(--border);border-radius:10px;"></div>`;
          if (window.Dos) {
            const ci = window.Dos(document.getElementById('ob-dos-host'));
            ci.run('https://cdn.dos.zone/custom/dos/doom.jsdos').catch(() => {
              alert('Не удалось загрузить оригинальный DOOM. Проверьте интернет.');
            });
          }
        }, 100);
      };
      document.head.appendChild(s);
    } else {
      const wrap = $('ob-doom-wrap');
      wrap.innerHTML = `<div id="ob-dos-host" style="width:100%;height:100%;background:#000;border:1px solid var(--border);border-radius:10px;"></div>`;
      const ci = window.Dos(document.getElementById('ob-dos-host'));
      ci.run('https://cdn.dos.zone/custom/dos/doom.jsdos').catch(() => {});
    }
  };

  // Mobile joystick
  (function setupJoystick() {
    const joy = $('ob-joy');
    const knob = $('ob-joy-knob');
    if (!joy || !doomGame) return;
    let active = false;
    let center = { x: 0, y: 0 };
    let touchId = null;

    const getCenter = () => {
      const r = joy.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 };
    };

    joy.addEventListener('touchstart', (e) => {
      e.preventDefault();
      const t = e.changedTouches[0];
      touchId = t.identifier;
      center = getCenter();
      active = true;
    });
    joy.addEventListener('touchmove', (e) => {
      if (!active) return;
      for (const t of e.touches) {
        if (t.identifier !== touchId) continue;
        const dx = t.clientX - center.x;
        const dy = t.clientY - center.y;
        const dist = Math.hypot(dx, dy);
        const maxDist = center.r;
        const nx = dx / Math.max(1, dist) * Math.min(dist, maxDist);
        const ny = dy / Math.max(1, dist) * Math.min(dist, maxDist);
        knob.style.left = (35 + nx) + 'px';
        knob.style.top = (35 + ny) + 'px';
        doomGame.mobileMove.x = nx / maxDist;
        doomGame.mobileMove.y = ny / maxDist;
      }
    }, { passive: false });
    const end = () => {
      active = false;
      touchId = null;
      knob.style.left = '35px';
      knob.style.top = '35px';
      doomGame.mobileMove.x = 0;
      doomGame.mobileMove.y = 0;
    };
    joy.addEventListener('touchend', end);
    joy.addEventListener('touchcancel', end);
  })();

  // Mobile fire/turn buttons
  (function setupMobileButtons() {
    const fire = $('ob-btn-fire');
    const turn = $('ob-btn-turn');
    if (!fire || !turn || !doomGame) return;
    fire.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (doomGame) doomGame.shoot();
    });
    let turnInt = null;
    turn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (turnInt) clearInterval(turnInt);
      turnInt = setInterval(() => { if (doomGame) doomGame.player.a += 0.06; }, 30);
    });
    const turnEnd = () => { if (turnInt) { clearInterval(turnInt); turnInt = null; } };
    turn.addEventListener('touchend', turnEnd);
    turn.addEventListener('touchcancel', turnEnd);
  })();

  // ---------- 12. BYTEBEAT STUDIO ----------
  class ByteBeat {
    constructor() {
      this.formula = $('ob-bb-formula').value;
      this.rate = 44100;
      this.beatMode = 'bytebeat';
      this.isPlaying = false;
      this.t = 0;
      this.node = null;
      this.scopeCtx = $('ob-bb-scope').getContext('2d');
      this.memCtx = $('ob-bb-mem').getContext('2d');
      this.memBuffer = new Uint8Array(400);
      this.rafId = null;
      this.compiledFn = null;
    }

    compile() {
      this.formula = $('ob-bb-formula').value;
      try {
        this.compiledFn = new Function('t', 'return ' + this.formula);
        return true;
      } catch (e) {
        this.compiledFn = null;
        $('ob-bb-status').textContent = '⚠️ Ошибка: ' + e.message;
        return false;
      }
    }

    start() {
      if (this.isPlaying) return;
      if (!this.compile()) return;
      if (ac.state === 'suspended') ac.resume();
      this.isPlaying = true;
      this.t = 0;
      this.rate = Number($('ob-bb-rate').value);
      this.beatMode = $('ob-bb-mode').value;
      const bufferSize = 4096;
      this.node = ac.createScriptProcessor(bufferSize, 0, 1);
      this.node.onaudioprocess = (e) => {
        if (!this.isPlaying) return;
        const out = e.outputBuffer.getChannelData(0);
        for (let i = 0; i < out.length; i++) {
          const t = this.t++;
          let val = 0;
          try { val = this.compiledFn(t); } catch (_) { val = 0; }
          if (typeof val !== 'number' || !isFinite(val)) val = 0;
          if (this.beatMode === 'bytebeat') {
            out[i] = ((val & 255) / 128) - 1;
            if (i % 20 === 0) this.memBuffer[(Math.floor(t / 20) % this.memBuffer.length)] = val & 255;
          } else {
            out[i] = Math.max(-1, Math.min(1, val));
            if (i % 20 === 0) this.memBuffer[(Math.floor(t / 20) % this.memBuffer.length)] = Math.floor((val + 1) * 127.5) & 255;
          }
        }
      };
      const gain = ac.createGain();
      gain.gain.value = 0.4;
      this.node.connect(gain);
      gain.connect(ac.destination);
      this.gainNode = gain;
      this.visualize();
      $('ob-bb-status').textContent = '▶ Playing…';
    }

    stop() {
      this.isPlaying = false;
      if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
      if (this.node) {
        try { this.node.disconnect(); } catch (_) {}
        this.node.onaudioprocess = null;
        this.node = null;
      }
      if (this.gainNode) { try { this.gainNode.disconnect(); } catch (_) {} this.gainNode = null; }
      $('ob-bb-status').textContent = '⏹ Stopped';
    }

    visualize() {
      const draw = () => {
        if (!this.isPlaying) return;
        this.rafId = requestAnimationFrame(draw);
        $('ob-bb-t').textContent = this.t.toLocaleString();
        const w = 800, h = 100;
        this.scopeCtx.clearRect(0, 0, w, h);
        this.scopeCtx.fillStyle = '#060911';
        this.scopeCtx.fillRect(0, 0, w, h);
        this.scopeCtx.strokeStyle = getComputedStyle(app).getPropertyValue('--neon').trim() || '#38bdf8';
        this.scopeCtx.lineWidth = 1.5;
        this.scopeCtx.beginPath();
        for (let x = 0; x < w; x++) {
          const t = this.t - w + x;
          let v = 0;
          try { v = this.compiledFn(t); } catch (_) { v = 0; }
          if (typeof v !== 'number' || !isFinite(v)) v = 0;
          let norm;
          if (this.beatMode === 'bytebeat') norm = ((v & 255) / 128) - 1;
          else norm = Math.max(-1, Math.min(1, v));
          const y = h / 2 - norm * (h / 2 - 4);
          if (x === 0) this.scopeCtx.moveTo(x, y);
          else this.scopeCtx.lineTo(x, y);
        }
        this.scopeCtx.stroke();

        // Memory map
        this.memCtx.clearRect(0, 0, 800, 80);
        const cellW = 800 / this.memBuffer.length;
        for (let i = 0; i < this.memBuffer.length; i++) {
          const v = this.memBuffer[i];
          const hue = (v / 255) * 280;
          this.memCtx.fillStyle = `hsl(${hue}, 90%, 50%)`;
          this.memCtx.fillRect(i * cellW, 0, Math.ceil(cellW), 80 * (v / 255));
        }
      };
      draw();
    }

    exportWav(duration = 5) {
      if (!this.compile()) return;
      const sr = this.rate || Number($('ob-bb-rate').value);
      const mode = this.beatMode || $('ob-bb-mode').value;
      const total = sr * duration;
      const samples = new Float32Array(total);
      for (let i = 0; i < total; i++) {
        let v = 0;
        try { v = this.compiledFn(i); } catch (_) { v = 0; }
        if (typeof v !== 'number' || !isFinite(v)) v = 0;
        if (mode === 'bytebeat') samples[i] = ((v & 255) / 128) - 1;
        else samples[i] = Math.max(-1, Math.min(1, v));
      }
      const blob = encodeWAV(samples, sr);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `bytebeat_${Date.now()}.wav`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      $('ob-bb-status').textContent = '✅ WAV сохранён';
    }

    async convertAudio(file) {
      $('ob-bb-status').textContent = '🎧 Анализ аудио…';
      try {
        const arrBuf = await file.arrayBuffer();
        const audioBuf = await ac.decodeAudioData(arrBuf);
        const sr = audioBuf.sampleRate;
        const data = audioBuf.getChannelData(0);
        const numWindows = 60;
        const winSize = Math.floor(data.length / numWindows);
        const freqs = [];
        const amps = [];
        for (let w = 0; w < numWindows; w++) {
          const start = w * winSize;
          const end = Math.min(data.length, start + winSize);
          let sumSq = 0;
          for (let i = start; i < end; i++) sumSq += data[i] * data[i];
          const rms = Math.sqrt(sumSq / (end - start));
          amps.push(Math.min(1, rms * 3));
          // Zero-crossing pitch detection
          let zc = 0;
          for (let i = start + 1; i < end; i++) {
            if ((data[i - 1] < 0 && data[i] >= 0)) zc++;
          }
          const dur = (end - start) / sr;
          const freq = zc / Math.max(0.001, dur) / 2;
          freqs.push(Math.max(40, Math.min(4000, Math.round(freq))));
        }
        const srPlay = 8000;
        const winDur = 0.05;
        const freqArr = '[' + freqs.join(',') + ']';
        const ampArr = '[' + amps.map(a => a.toFixed(2)).join(',') + ']';
        const wIdx = `Math.min(Math.floor(t/(${srPlay}*${winDur})),${numWindows - 1})`;
        const formula = `(()=>{const F=${freqArr},A=${ampArr},i=${wIdx},f=F[i],a=A[i];` +
          `return (Math.sin(t*2*Math.PI*f/${srPlay})*0.5 + Math.sin(t*4*Math.PI*f/${srPlay})*0.25) * a * 100 + 128;})()`;
        $('ob-bb-formula').value = formula;
        $('ob-bb-status').textContent = '✅ Формула сгенерирована!';
      } catch (e) {
        $('ob-bb-status').textContent = '⚠️ Ошибка анализа: ' + e.message;
      }
    }
  }

  function encodeWAV(samples, sampleRate) {
    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);
    const ws = (off, str) => { for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i)); };
    ws(0, 'RIFF');
    view.setUint32(4, 36 + samples.length * 2, true);
    ws(8, 'WAVE');
    ws(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    ws(36, 'data');
    view.setUint32(40, samples.length * 2, true);
    for (let i = 0; i < samples.length; i++) {
      const s = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }
    return new Blob([buffer], { type: 'audio/wav' });
  }

  const bytebeat = new ByteBeat();

  // Presets
  const bbPresets = [
    { name: 'Viznut — classic', f: 't * ((t>>12 | t>>8) & 63 & t>>4)' },
    { name: 'Viznut — signature', f: 't*(t>>5|t>>8)>>(t>>16)' },
    { name: 'Sierpinski', f: 't & t>>8' },
    { name: 'Melodic', f: '(t*5 & t>>7) | (t*3 & t>>10)' },
    { name: 'Bass Techno', f: '(t*(t>>8 | t>>9) & 128) + (t>>10)' },
    { name: 'Chip arp', f: '((t>>10) | ((t>>8) & (t>>12))) * 8' },
    { name: 'Ambient', f: 't>>6 | (t>>2 & (t>>4))' },
    { name: 'Rain', f: '(t*(t>>12 | t>>10)) >> 8' },
    { name: 'Jazzy', f: '(t&t>>8) * 3 + (t>>4)' },
    { name: 'Eight bit', f: '(t>>8 | t>>4) & 64' },
    { name: 'Trance', f: '(t*7 & t>>7) | (t*3 & t>>9)' },
    { name: 'Drum loop', f: '(t>>10 ^ t>>8) | (t>>12 & 15)' }
  ];
  const bbPresetsSel = $('ob-bb-presets');
  bbPresets.forEach((p, i) => {
    const o = document.createElement('option');
    o.value = i; o.textContent = p.name;
    bbPresetsSel.appendChild(o);
  });
  bbPresetsSel.onchange = () => {
    const p = bbPresets[bbPresetsSel.value];
    if (p) { $('ob-bb-formula').value = p.f; bytebeat.formula = p.f; }
  };

  $('ob-bb-play').onclick = () => { beep(680); bytebeat.start(); };
  $('ob-bb-stop').onclick = () => { beep(400); bytebeat.stop(); };
  $('ob-bb-wav').onclick = () => { beep(700); bytebeat.exportWav(5); };
  $('ob-bb-load').onchange = (e) => { if (e.target.files[0]) bytebeat.convertAudio(e.target.files[0]); };

  // ---------- 13. UTILITIES: PAINT, CALC, NOTES ----------
  // Paint
  (function setupPaint() {
    const cv = $('ob-paint-cv');
    const ctx = cv.getContext('2d');
    let drawing = false, lastX = 0, lastY = 0;
    let eraser = false;

    const resize = () => {
      const r = cv.getBoundingClientRect();
      const w = Math.max(400, Math.floor(r.width));
      const h = Math.max(250, Math.floor(r.height));
      if (cv.width !== w || cv.height !== h) {
        const img = ctx.getImageData(0, 0, cv.width, cv.height);
        cv.width = w; cv.height = h;
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
        ctx.putImageData(img, 0, 0);
      }
    };
    setTimeout(resize, 100);

    const pos = (e) => {
      const r = cv.getBoundingClientRect();
      const t = e.touches ? e.touches[0] : e;
      return { x: t.clientX - r.left, y: t.clientY - r.top };
    };
    const start = (e) => { e.preventDefault(); drawing = true; const p = pos(e); lastX = p.x; lastY = p.y; };
    const move = (e) => {
      if (!drawing) return;
      e.preventDefault();
      const p = pos(e);
      ctx.strokeStyle = eraser ? '#ffffff' : $('ob-paint-color').value;
      ctx.lineWidth = Number($('ob-paint-size').value);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      lastX = p.x; lastY = p.y;
    };
    const end = () => { drawing = false; };

    cv.addEventListener('mousedown', start);
    cv.addEventListener('mousemove', move);
    cv.addEventListener('mouseup', end);
    cv.addEventListener('mouseleave', end);
    cv.addEventListener('touchstart', start, { passive: false });
    cv.addEventListener('touchmove', move, { passive: false });
    cv.addEventListener('touchend', end);

    $('ob-paint-clear').onclick = () => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height); beep(400); };
    $('ob-paint-eraser').onclick = () => {
      eraser = !eraser;
      $('ob-paint-eraser').classList.toggle('active', eraser);
      beep(500);
    };
    $('ob-paint-save').onclick = () => {
      const a = document.createElement('a');
      a.download = `paint_${Date.now()}.png`;
      a.href = cv.toDataURL('image/png');
      a.click();
      beep(700);
    };
  })();

  // Calc
  (function setupCalc() {
    const screen = $('ob-calc-screen');
    let expr = '0';
    const render = () => { screen.textContent = expr || '0'; };
    const calc = () => {
      try {
        // Whitelist: digits, operators, dots, parentheses, %
        if (!/^[0-9+\-*/().%\s]+$/.test(expr)) throw new Error('bad');
        // Replace % with modulo
        const safeExpr = expr.replace(/%/g, '/100');
        const result = Function('"use strict";return (' + safeExpr + ')')();
        expr = String(result);
      } catch (e) {
        expr = 'Ошибка';
      }
      render();
    };
    $$('.ob-calc-grid button').forEach(b => {
      b.onclick = () => {
        beep(520);
        const c = b.dataset.c;
        if (c === 'C') { expr = '0'; }
        else if (c === '=') { calc(); return; }
        else if (expr === 'Ошибка') { expr = c; }
        else if (expr === '0' && c !== '.') { expr = c; }
        else { expr += c; }
        render();
      };
    });
    render();
  })();

  // Notes
  (function setupNotes() {
    const ta = $('ob-notes');
    const save = () => { try { localStorage.setItem('ob-notes', ta.value); } catch (_) {} };
    const saved = localStorage.getItem('ob-notes');
    if (saved) ta.value = saved;
    ta.addEventListener('input', save);
  })();

  // Utils tab switching
  $$('.ob-util-tab').forEach(btn => {
    btn.onclick = () => {
      beep(560);
      $$('.ob-util-tab').forEach(b => b.classList.remove('active'));
      $$('.ob-util-pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      $('util-' + btn.dataset.util).classList.add('active');
    };
  });

  // ---------- 14. SETTINGS ----------
  $('ob-sb').onclick = () => $('ob-set').classList.toggle('open');

  $('ob-mode').onchange = (e) => { setMode(e.target.value); beep(660); };
  $('ob-neon').onchange = (e) => {
    app.className = 'mode-' + currentMode + (e.target.value === 'cyan' ? '' : ' ' + e.target.value);
  };
  $('ob-grid').onchange = (e) => {
    app.style.backgroundSize = e.target.value === '0px' ? '0 0' : `${e.target.value} ${e.target.value}`;
  };
  $('ob-fz').oninput = (e) => {
    const b = $('ob-book');
    if (b) b.style.fontSize = e.target.value + 'px';
  };
  $('ob-zm').onchange = (e) => { $('ob-view').style.transform = `scale(${e.target.value})`; };
  $('ob-sn').onclick = () => {
    soundOn = !soundOn;
    localStorage.setItem('ob-sound', soundOn ? 'on' : 'off');
    $('ob-sn').innerHTML = soundOn ? '<i data-lucide="volume-2"></i>' : '<i data-lucide="volume-x"></i>';
    if (window.lucide) lucide.createIcons();
    if (soundOn) beep(660);
  };

  $('ob-fs').onclick = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else app.requestFullscreen?.().catch(() => {});
  };

  // Kettle buttons
  $('ob-kettle-music').onclick = () => {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'audio/*';
    inp.onchange = (e) => {
      if (e.target.files[0]) {
        setMode('pc');
        openFiles(e.target.files);
      }
    };
    inp.click();
  };
  $('ob-kettle-doom').onclick = () => {
    setMode('pc');
    switchTab('pane-doom');
    setTimeout(() => { if (doomGame) { doomGame.reset(); doomGame.start(); } }, 200);
  };
  $('ob-kettle-files').onclick = () => {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.multiple = true;
    inp.onchange = (e) => { if (e.target.files.length) { setMode('pc'); openFiles(e.target.files); } };
    inp.click();
  };
  $('ob-kettle-exit').onclick = () => setMode('pc');

  // ---------- 15. FILE INPUTS, NAV, DRAG & DROP ----------
  $('ob-f1').onchange = (e) => openFiles(e.target.files);
  $('ob-f2').onchange = (e) => openFiles(e.target.files);
  $('ob-pr').onclick = () => { beep(460); step(idx - 1); };
  $('ob-nx').onclick = () => { beep(620); step(idx + 1); };

  const mn = $('ob-mn');
  mn.ondragover = (e) => { e.preventDefault(); $('ob-dz').classList.add('drag'); };
  mn.ondragleave = () => $('ob-dz').classList.remove('drag');
  mn.ondrop = (e) => { e.preventDefault(); $('ob-dz').classList.remove('drag'); openFiles(e.dataTransfer.files); };

  // ---------- 16. KEYBOARD ----------
  window.addEventListener('keydown', (e) => {
    const t = (document.activeElement && document.activeElement.tagName) || '';
    if (['TEXTAREA', 'INPUT', 'SELECT'].includes(t)) return;
    if (currentTab === 'pane-doom') return; // handled by DOOM
    if (e.key === 'ArrowRight' && $('ob-nav').style.display !== 'none') $('ob-nx').click();
    if (e.key === 'ArrowLeft' && $('ob-nav').style.display !== 'none') $('ob-pr').click();
    if (e.key.toLowerCase() === 'f') $('ob-fs').click();
  });

  // ---------- 17. INIT ----------
  if (window.lucide) lucide.createIcons();
})();
