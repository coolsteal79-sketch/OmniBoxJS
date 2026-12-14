(async function () {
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

  if (!document.body) {
    await new Promise((r) => window.addEventListener('DOMContentLoaded', r));
  }

  // Библиотеки (unpkg, не jsDelivr)
  loadCSS('https://unpkg.com/animate.css@4.1.1/animate.min.css');
  await Promise.all([
    loadJS('https://unpkg.com/lucide@0.469.0/dist/umd/lucide.min.js'),
    loadJS('https://unpkg.com/pptxviewjs@3.7.0/dist/pptxviewjs.umd.js'),
    loadJS('https://unpkg.com/jszip@3.10.1/dist/jszip.min.js'),
    loadJS('https://unpkg.com/marked@12.0.2/marked.min.js'),
    loadJS('https://unpkg.com/sweetalert2@11/dist/sweetalert2.all.min.js')
  ]);

  const st = document.createElement('style');
  st.textContent = `
    [ob-app] {
      --bg: #090d16; --grid: rgba(56,189,248,0.06); --panel: rgba(15,23,42,0.88);
      --text: #e2e8f0; --neon: #38bdf8; --neon-soft: rgba(56,189,248,0.2);
      --border: rgba(56,189,248,0.25);
      font-family: 'Segoe UI', system-ui, sans-serif;
      background-color: var(--bg);
      background-image: linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px);
      background-size: 26px 26px;
      color: var(--text); height: 100vh; display: flex; flex-direction: column; overflow: hidden;
    }
    [ob-app].purple { --neon: #c084fc; --neon-soft: rgba(192,132,252,0.2); --grid: rgba(192,132,252,0.06); --border: rgba(192,132,252,0.25); }
    [ob-app].emerald { --neon: #34d399; --neon-soft: rgba(52,211,153,0.2); --grid: rgba(52,211,153,0.06); --border: rgba(52,211,153,0.25); }
    [ob-app] * { box-sizing: border-box; margin: 0; padding: 0; }

    [ob-app] header { background: var(--panel); backdrop-filter: blur(14px); border-bottom: 1px solid var(--border); padding: 10px 18px; display: flex; align-items: center; justify-content: space-between; gap: 12px; z-index: 20; }
    .ob-brand { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 16px; color: #fff; text-shadow: 0 0 12px var(--neon-soft); }
    .ob-clock { background: rgba(0,0,0,0.35); border: 1px solid var(--border); padding: 5px 14px; border-radius: 10px; font-variant-numeric: tabular-nums; font-size: 14px; color: var(--neon); display: flex; align-items: center; gap: 8px; box-shadow: inset 0 0 10px var(--neon-soft); }
    .ob-g { display: flex; align-items: center; gap: 8px; }

    [ob-app] button, [ob-app] label.btn { background: rgba(15,23,42,0.95); color: var(--text); border: 1px solid var(--border); padding: 7px 13px; border-radius: 10px; cursor: pointer; font-size: 13.5px; font-weight: 500; display: inline-flex; align-items: center; gap: 6px; user-select: none; transition: 0.2s; }
    [ob-app] button:hover, [ob-app] label.btn:hover { border-color: var(--neon); box-shadow: 0 0 12px var(--neon-soft); color: #fff; transform: translateY(-1px); }
    [ob-app] button.pri, [ob-app] label.pri { background: linear-gradient(135deg, rgba(56,189,248,0.2), rgba(192,132,252,0.2)); border-color: var(--neon); box-shadow: 0 0 12px var(--neon-soft); color: #fff; }
    [ob-app] input[type="file"] { display: none; }

    .ob-body { flex: 1; display: flex; overflow: hidden; }
    aside { width: 220px; background: var(--panel); backdrop-filter: blur(12px); border-right: 1px solid var(--border); padding: 14px 10px; display: flex; flex-direction: column; gap: 6px; z-index: 15; }
    .ob-tab { justify-content: flex-start; width: 100%; border: 1px solid transparent; background: transparent; padding: 10px 12px; }
    .ob-tab.active { background: var(--neon-soft); border-color: var(--neon); color: #fff; }

    main { flex: 1; display: flex; align-items: center; justify-content: center; position: relative; padding: 20px; overflow: auto; }
    .ob-pane { display: none; width: 100%; height: 100%; align-items: center; justify-content: center; flex-direction: column; }
    .ob-pane.active { display: flex; }

    #ob-dz { background: var(--panel); border: 1.5px dashed var(--border); box-shadow: 0 0 35px rgba(0,0,0,0.5), inset 0 0 20px var(--neon-soft); border-radius: 20px; padding: 42px 34px; text-align: center; max-width: 560px; transition: 0.25s; }
    #ob-dz.drag { border-color: var(--neon); transform: scale(1.02); }
    .ob-badges { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 16px 0 22px; }
    .ob-badge { font-size: 12px; padding: 4px 10px; border-radius: 20px; background: rgba(255,255,255,0.04); border: 1px solid var(--border); color: var(--neon); }

    #ob-view { display: none; width: 100%; height: 100%; align-items: center; justify-content: center; flex-direction: column; transform-origin: center center; }
    #ob-cv, #ob-img, #ob-vid { max-width: 100%; max-height: calc(100vh - 120px); border-radius: 10px; border: 1px solid var(--border); box-shadow: 0 0 25px rgba(0,0,0,0.6), 0 0 15px var(--neon-soft); background: #fff; }
    #ob-vid { background: #000; }
    #ob-frame { width: 100%; height: calc(100vh - 120px); border: 1px solid var(--border); border-radius: 10px; background: #fff; }
    #ob-book { width: 100%; max-width: 860px; height: calc(100vh - 120px); background: var(--panel); border: 1px solid var(--border); border-radius: 14px; padding: 30px 38px; overflow-y: auto; line-height: 1.75; font-size: 18px; }
    #ob-book img { max-width: 100%; border-radius: 8px; margin: 10px 0; }

    .pptx-fallback { background: #fff; color: #111; width: 100%; max-width: 960px; min-height: 500px; max-height: calc(100vh - 130px); overflow-y: auto; border-radius: 10px; padding: 36px; border: 2px solid var(--neon); box-shadow: 0 0 25px var(--neon-soft); }
    .pptx-fallback h3 { color: #1e293b; margin-bottom: 16px; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px; }
    .pptx-fallback p { font-size: 18px; line-height: 1.6; margin-bottom: 12px; }
    .pptx-fallback img { max-width: 100%; max-height: 360px; border-radius: 8px; margin: 10px 0; display: block; }

    .ob-sandbox { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; width: 100%; height: 100%; }
    .ob-sandbox textarea { width: 100%; height: 100%; background: #060911; color: #38bdf8; border: 1px solid var(--border); border-radius: 12px; padding: 14px; font-family: Consolas, monospace; font-size: 14px; resize: none; outline: none; }
    .ob-sandbox iframe { width: 100%; height: 100%; background: #fff; border: 1px solid var(--border); border-radius: 12px; }

    #ob-mcard { background: var(--panel); border: 1px solid var(--border); box-shadow: 0 0 25px var(--neon-soft); padding: 24px; border-radius: 18px; width: 100%; max-width: 480px; text-align: center; }
    #ob-eq { width: 100%; height: 70px; background: rgba(0,0,0,0.3); border-radius: 10px; margin-bottom: 14px; border: 1px solid var(--border); }
    #ob-plist { margin-top: 14px; max-height: 150px; overflow-y: auto; text-align: left; border-top: 1px solid var(--border); padding-top: 8px; }
    .ob-tr { padding: 6px 10px; border-radius: 6px; cursor: pointer; font-size: 13px; display: flex; justify-content: space-between; }
    .ob-tr.active { color: var(--neon); background: var(--neon-soft); font-weight: 600; }

    #ob-set { position: absolute; top: 14px; right: 18px; background: var(--panel); backdrop-filter: blur(16px); border: 1px solid var(--border); box-shadow: 0 10px 30px rgba(0,0,0,0.7); border-radius: 14px; padding: 16px; width: 280px; display: none; flex-direction: column; gap: 12px; z-index: 30; }
    #ob-set.open { display: flex; }
    .ob-sr { display: flex; justify-content: space-between; align-items: center; font-size: 13.5px; }
    [ob-app] select, [ob-app] input[type="number"] { background: #090d16; color: var(--text); border: 1px solid var(--border); padding: 4px 8px; border-radius: 6px; width: 105px; }
  `;
  document.head.appendChild(st);
  document.body.style.margin = '0';

  const app = document.createElement('div');
  app.setAttribute('ob-app', '');
  app.innerHTML = `
    <header>
      <div class="ob-brand"><i data-lucide="sparkles"></i> OmniBox OS</div>

      <div class="ob-g" id="ob-nav" style="display:none">
        <button id="ob-pr"><i data-lucide="chevron-left"></i> Назад</button>
        <span id="ob-st" style="font-weight:700;min-width:75px;text-align:center;color:var(--neon)">0 / 0</span>
        <button id="ob-nx">Вперёд <i data-lucide="chevron-right"></i></button>
      </div>

      <div class="ob-g">
        <div class="ob-clock"><i data-lucide="clock" style="width:15px"></i><span id="ob-time">00:00:00</span></div>
        <label class="btn pri"><i data-lucide="folder-open"></i> Открыть <input type="file" id="ob-f1" multiple></label>
        <button id="ob-sn" title="Звук кнопок"><i data-lucide="volume-2"></i></button>
        <button id="ob-sb"><i data-lucide="settings"></i></button>
        <button id="ob-fs"><i data-lucide="maximize"></i></button>
      </div>
    </header>

    <div class="ob-body">
      <aside>
        <button class="ob-tab active" data-pane="pane-media"><i data-lucide="layers"></i> Файлы и PPTX</button>
        <button class="ob-tab" data-pane="pane-html"><i data-lucide="code-2"></i> HTML Онлайн</button>
        <button class="ob-tab" data-pane="pane-tools"><i data-lucide="timer"></i> Таймер / Часы</button>
        <div style="margin-top:auto;font-size:12px;opacity:0.6;padding:8px">
          Используйте код с осторожностью.<br>
          Нет активного файла: <span id="ob-fn">—</span>
        </div>
      </aside>

      <main id="ob-mn">
        <div class="ob-pane active" id="pane-media">
          <div id="ob-dz">
            <h3 style="color:#fff;margin-bottom:8px">Универсальный Медиа-Центр</h3>
            <p style="opacity:.8">Перетащите сюда файлы или нажмите кнопку выбора</p>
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

        <div class="ob-pane" id="pane-html">
          <div class="ob-sandbox">
            <textarea id="ob-code" spellcheck="false"><style>
body { background: #0f172a; color: #38bdf8; font-family: sans-serif; display: grid; place-items: center; height: 90vh; margin: 0; }
button { padding: 12px 24px; border-radius: 10px; border: 1px solid #38bdf8; background: transparent; color: #fff; cursor: pointer; font-size: 16px; }
</style>
<div style="text-align:center">
  <h1>Привет из OmniBox HTML!</h1>
  <button onclick="alert('Работает!')">Нажми меня</button>
</div></textarea>
            <iframe id="ob-preview" sandbox="allow-scripts allow-modals"></iframe>
          </div>
          <button id="ob-run-html" class="pri" style="margin-top:10px"><i data-lucide="play"></i> Запустить код</button>
        </div>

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

        <div id="ob-set">
          <div style="font-weight:700;color:#fff">Настройки OmniBox</div>
          <div class="ob-sr"><span>Цвет неона</span>
            <select id="ob-neon">
              <option value="cyan">Голубой</option>
              <option value="purple">Фиолетовый</option>
              <option value="emerald">Изумрудный</option>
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
      </main>
    </div>
  `;
  document.body.appendChild(app);
  if (window.lucide) lucide.createIcons();

  const $ = (id) => document.getElementById(id);

  let soundOn = true, mode = '', items = [], idx = 0, pptxViewer = null, fallbackSlides = [];

  setInterval(() => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('ru-RU');
    const dateStr = $('ob-showdate').checked ? ' • ' + now.toLocaleDateString('ru-RU') : '';
    $('ob-time').textContent = timeStr + dateStr;
  }, 500);

  const ac = new (window.AudioContext || window.webkitAudioContext)();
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

  // Переключение вкладок
  document.querySelectorAll('.ob-tab').forEach(btn => {
    btn.onclick = () => {
      beep(620);
      const isMedia = btn.dataset.pane === 'pane-media';
      const wasActive = btn.classList.contains('active');
      document.querySelectorAll('.ob-tab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.ob-pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      $(btn.dataset.pane).classList.add('active');
      // Повторный клик по «Файлы и PPTX» — сброс к dropzone
      if (isMedia && wasActive) {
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

  // Резервный парсер PPTX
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
    // тихий переход на вкладку media (без beep)
    document.querySelectorAll('.ob-tab').forEach(b => b.classList.toggle('active', b.dataset.pane === 'pane-media'));
    document.querySelectorAll('.ob-pane').forEach(p => p.classList.toggle('active', p.id === 'pane-media'));

    const files = Array.from(fileList);
    const f = files[0];
    const ext = (f.name.split('.').pop() || '').toLowerCase();

    $('ob-dz').style.display = 'none';
    const view = $('ob-view');
    view.style.display = 'flex';
    view.innerHTML = '';
    $('ob-nav').style.display = 'none';
    $('ob-fn').textContent = files.length > 1 ? `Файлов: ${files.length}` : f.name;

    // 1. Изображения
    if (f.type.startsWith('image/') || ['jpg','jpeg','png','gif','webp','svg','bmp','ico','avif'].includes(ext)) {
      mode = 'img';
      items = files.map(file => URL.createObjectURL(file));
      idx = 0;
      view.innerHTML = `<img id="ob-img" class="animate__animated animate__zoomIn animate__faster" src="${items[0]}">`;
      if (items.length > 1) { $('ob-nav').style.display = 'flex'; $('ob-st').textContent = `1 / ${items.length}`; }
      return;
    }

    // 2. Аудио + эквалайзер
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
        analyser.fftSize = 64; src.connect(analyser); analyser.connect(ac.destination);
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
      } catch (e) { /* игнорируем проблемы WebAudio */ }
      if (items.length > 1) {
        $('ob-nav').style.display = 'flex';
        $('ob-st').textContent = `1 / ${items.length}`;
        $('ob-aud').onended = () => step(idx + 1);
        document.querySelectorAll('.ob-tr').forEach(el => el.onclick = () => step(Number(el.dataset.i)));
      }
      return;
    }

    // 3. Видео
    if (f.type.startsWith('video/') || ['mp4','webm','mkv','mov','avi'].includes(ext)) {
      mode = 'video';
      view.innerHTML = `<video id="ob-vid" controls autoplay src="${URL.createObjectURL(f)}"></video>`;
      return;
    }

    // 4. PDF / HTML как iframe
    if (ext === 'pdf' || ext === 'html' || ext === 'htm') {
      mode = 'frame';
      view.innerHTML = `<iframe id="ob-frame" src="${URL.createObjectURL(f)}"></iframe>`;
      return;
    }

    // 5. PPTX
    if (ext === 'pptx') {
      try {
        const Lib = window.PptxViewJS;
        if (!Lib || !Lib.PPTXViewer) throw new Error('Движок недоступен');
        view.innerHTML = `<canvas id="ob-cv" width="1280" height="720"></canvas>`;
        pptxViewer = new Lib.PPTXViewer({ canvas: $('ob-cv') });
        await pptxViewer.loadFile(f);
        const count = (typeof pptxViewer.getSlideCount === 'function' && pptxViewer.getSlideCount())
          || (pptxViewer.slides && pptxViewer.slides.length) || 0;
        if (!count) throw new Error('Пустые слайды');
        items = count; idx = 0;
        mode = 'pptx';
        $('ob-nav').style.display = 'flex';
        await step(0);
      } catch (err) {
        fallbackSlides = await parsePptxFallback(f);
        if (!fallbackSlides.length) {
          if (window.Swal) Swal.fire({ icon: 'error', title: 'Ошибка файла', text: 'Не удалось прочитать слайды из этого файла.', background: '#0f172a', color: '#fff' });
          return;
        }
        mode = 'pptx-fb';
        items = fallbackSlides.length; idx = 0;
        $('ob-nav').style.display = 'flex';
        if (window.Swal) Swal.fire({ toast: true, position: 'bottom-end', icon: 'info', title: 'Включён совместимый режим слайдов', showConfirmButton: false, timer: 3000, background: '#0f172a', color: '#38bdf8' });
        await step(0);
      }
      return;
    }

    // 6. Книги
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
      document.querySelectorAll('.ob-tr').forEach((el, i) => el.classList.toggle('active', i === idx));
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

  // HTML-песочница
  const runHtml = () => { $('ob-preview').srcdoc = $('ob-code').value; };
  $('ob-run-html').onclick = () => { beep(680); runHtml(); };
  runHtml();

  // Секундомер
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

  // События
  $('ob-f1').onchange = e => openFiles(e.target.files);
  $('ob-f2').onchange = e => openFiles(e.target.files);
  $('ob-pr').onclick = () => { beep(460); step(idx - 1); };
  $('ob-nx').onclick = () => { beep(620); step(idx + 1); };

  $('ob-sn').onclick = () => {
    soundOn = !soundOn;
    $('ob-sn').innerHTML = soundOn ? '<i data-lucide="volume-2"></i>' : '<i data-lucide="volume-x"></i>';
    if (window.lucide) lucide.createIcons();
    if (soundOn) beep(660);
  };

  $('ob-sb').onclick = () => $('ob-set').classList.toggle('open');
  $('ob-neon').onchange = e => { app.className = e.target.value === 'cyan' ? '' : e.target.value; };
  $('ob-grid').onchange = e => {
    app.style.backgroundSize = e.target.value === '0px' ? '0 0' : `${e.target.value} ${e.target.value}`;
  };
  $('ob-fz').oninput = e => { const b = $('ob-book'); if (b) b.style.fontSize = e.target.value + 'px'; };
  $('ob-zm').onchange = e => { $('ob-view').style.transform = `scale(${e.target.value})`; };
  $('ob-fs').onclick = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else app.requestFullscreen().catch(() => {});
  };

  // Drag & Drop
  const mn = $('ob-mn');
  mn.ondragover = e => { e.preventDefault(); $('ob-dz').classList.add('drag'); };
  mn.ondragleave = () => $('ob-dz').classList.remove('drag');
  mn.ondrop = e => { e.preventDefault(); $('ob-dz').classList.remove('drag'); openFiles(e.dataTransfer.files); };

  window.onkeydown = e => {
    const t = (document.activeElement && document.activeElement.tagName) || '';
    if (['TEXTAREA','INPUT','SELECT'].includes(t)) return;
    if (e.key === 'ArrowRight') $('ob-nx').click();
    if (e.key === 'ArrowLeft') $('ob-pr').click();
    if (e.key.toLowerCase() === 'f') $('ob-fs').click();
  };
})();
