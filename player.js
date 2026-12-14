(async function () {
  const load = (u) => new Promise((r) => {
    const s = document.createElement('script');
    s.src = u; s.onload = r; s.onerror = r;
    document.head.appendChild(s);
  });

  if (!document.body) {
    await new Promise((r) => window.addEventListener('DOMContentLoaded', r));
  }

  // Загружаем необходимые библиотеки. При необходимости замените URL на актуальные.
  await Promise.all([
    load('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js'),
    load('https://cdn.jsdelivr.net/npm/pptxviewjs@1.0.0/dist/pptxviewjs.min.js')
  ]);

  const st = document.createElement('style');
  st.textContent = `
    [np-app] {
      --bg: #0b0f19; --grid: rgba(56,189,248,0.06); --panel: rgba(15,23,42,0.85);
      --text: #e2e8f0; --neon: #38bdf8; --neon-soft: rgba(56,189,248,0.22);
      --pink: #c084fc; --border: rgba(56,189,248,0.25);
      font-family: 'Segoe UI', system-ui, sans-serif;
      background-color: var(--bg);
      background-image: linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px);
      background-size: 26px 26px;
      color: var(--text); height: 100vh; display: flex; flex-direction: column; overflow: hidden;
    }
    [np-app].purple { --neon: #c084fc; --neon-soft: rgba(192,132,252,0.22); --grid: rgba(192,132,252,0.06); --border: rgba(192,132,252,0.25); }
    [np-app].emerald { --neon: #34d399; --neon-soft: rgba(52,211,153,0.22); --grid: rgba(52,211,153,0.06); --border: rgba(52,211,153,0.25); }
    [np-app] * { box-sizing: border-box; margin: 0; padding: 0; }
    [np-app] header { background: var(--panel); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); box-shadow: 0 4px 20px rgba(0,0,0,0.4); padding: 10px 18px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; z-index: 10; }
    [np-app] .g { display: flex; align-items: center; gap: 8px; }
    [np-app] button, [np-app] label.btn { background: rgba(15,23,42,0.9); color: var(--text); border: 1px solid var(--border); padding: 7px 14px; border-radius: 10px; cursor: pointer; font-size: 13.5px; font-weight: 500; display: inline-flex; align-items: center; gap: 6px; user-select: none; transition: 0.2s; }
    [np-app] button:hover, [np-app] label.btn:hover { border-color: var(--neon); box-shadow: 0 0 12px var(--neon-soft); color: #fff; }
    [np-app] button.pri, [np-app] label.pri { background: linear-gradient(135deg, rgba(56,189,248,0.18), rgba(192,132,252,0.18)); border-color: var(--neon); box-shadow: 0 0 10px var(--neon-soft); color: #fff; }
    [np-app] button:disabled { opacity: 0.35; cursor: not-allowed; box-shadow: none; }
    [np-app] input[type="file"] { display: none; }
    [np-app] main { flex: 1; display: flex; align-items: center; justify-content: center; position: relative; padding: 20px; overflow: auto; }
    #np-dz { background: var(--panel); backdrop-filter: blur(10px); border: 1.5px dashed var(--border); box-shadow: 0 0 30px rgba(0,0,0,0.4), inset 0 0 20px var(--neon-soft); border-radius: 20px; padding: 46px 38px; text-align: center; max-width: 540px; transition: 0.25s; }
    #np-dz.drag { border-color: var(--neon); box-shadow: 0 0 25px var(--neon-soft); transform: scale(1.01); }
    #np-dz h2 { font-size: 22px; margin-bottom: 10px; color: #fff; text-shadow: 0 0 12px var(--neon-soft); }
    .np-badges { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 16px 0 22px; }
    .np-badge { font-size: 12px; padding: 4px 10px; border-radius: 20px; background: rgba(255,255,255,0.04); border: 1px solid var(--border); color: var(--neon); }
    #np-view { display: none; width: 100%; height: 100%; align-items: center; justify-content: center; flex-direction: column; }
    #np-cv, #np-img, #np-vid { max-width: 100%; max-height: calc(100vh - 105px); border-radius: 10px; border: 1px solid var(--border); box-shadow: 0 0 25px rgba(0,0,0,0.6), 0 0 15px var(--neon-soft); background: #fff; }
    #np-vid { background: #000; }
    #np-pdf { width: 100%; height: calc(100vh - 105px); border: 1px solid var(--border); border-radius: 10px; background: #fff; }
    #np-book { width: 100%; max-width: 840px; height: calc(100vh - 105px); background: var(--panel); backdrop-filter: blur(12px); border: 1px solid var(--border); box-shadow: 0 0 25px rgba(0,0,0,0.5); border-radius: 14px; padding: 32px 40px; overflow-y: auto; line-height: 1.75; font-size: 18px; white-space: pre-wrap; }
    #np-mcard { background: var(--panel); backdrop-filter: blur(12px); border: 1px solid var(--border); box-shadow: 0 0 25px var(--neon-soft); padding: 28px; border-radius: 18px; width: 100%; max-width: 440px; text-align: center; }
    #np-plist { margin-top: 16px; max-height: 160px; overflow-y: auto; text-align: left; border-top: 1px solid var(--border); padding-top: 10px; }
    .np-tr { padding: 6px 10px; border-radius: 6px; cursor: pointer; font-size: 13px; display: flex; justify-content: space-between; }
    .np-tr:hover { background: rgba(255,255,255,0.05); }
    .np-tr.active { color: var(--neon); background: var(--neon-soft); font-weight: 600; }
    #np-set { position: absolute; top: 14px; right: 18px; background: var(--panel); backdrop-filter: blur(14px); border: 1px solid var(--border); box-shadow: 0 10px 30px rgba(0,0,0,0.6), 0 0 15px var(--neon-soft); border-radius: 14px; padding: 16px; width: 275px; display: none; flex-direction: column; gap: 12px; z-index: 20; }
    #np-set.open { display: flex; }
    .np-sr { display: flex; justify-content: space-between; align-items: center; font-size: 13.5px; }
    [np-app] select, [np-app] input[type="number"] { background: #0b0f19; color: var(--text); border: 1px solid var(--border); padding: 4px 8px; border-radius: 6px; width: 100px; }
  `;
  document.head.appendChild(st);
  document.body.style.margin = '0';

  const app = document.createElement('div');
  app.setAttribute('np-app', '');
  app.innerHTML = `
    <header>
      <div class="g">
        <label class="btn pri">📂 Открыть файлы <input type="file" id="np-f1" multiple></label>
        <span id="np-fn" style="font-size:13px;opacity:0.8;max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">Файл не выбран</span>
      </div>
      <div class="g" id="np-nav" style="display:none">
        <button id="np-pr">◀ Назад</button>
        <span id="np-st" style="font-weight:600;min-width:75px;text-align:center;color:var(--neon)">0 / 0</span>
        <button id="np-nx">Вперёд ▶</button>
      </div>
      <div class="g">
        <button id="np-sn">🔊 Звук: ВКЛ</button>
        <button id="np-sb">⚙ Настройки</button>
        <button id="np-fs">⛶ Экран</button>
      </div>
    </header>
    <main id="np-mn">
      <div id="np-dz">
        <h2>Неоновый Медиа-Плеер</h2>
        <p style="font-size:14px;opacity:0.75">Перетащите сюда любые файлы с компьютера или выберите через кнопку ниже</p>
        <div class="np-badges">
          <span class="np-badge">📊 PPTX Презентации</span>
          <span class="np-badge">🖼 Все Фото и GIF</span>
          <span class="np-badge">🎵 Музыка + Плейлист</span>
          <span class="np-badge">🎬 Видео</span>
          <span class="np-badge">📚 Книги EPUB / FB2 / PDF / TXT</span>
        </div>
        <label class="btn pri">Выбрать файлы <input type="file" id="np-f2" multiple></label>
      </div>
      <div id="np-view"></div>
      <div id="np-set">
        <strong style="font-size:15px;color:var(--neon)">Настройки интерфейса</strong>
        <div class="np-sr"><span>Цвет неона</span><select id="np-neon"><option value="cyan">Голубой</option><option value="purple">Фиолетовый</option><option value="emerald">Изумрудный</option></select></div>
        <div class="np-sr"><span>Размер клеточки</span><select id="np-grid"><option value="26px">Средняя</option><option value="16px">Мелкая</option><option value="44px">Крупная</option><option value="0px">Без сетки</option></select></div>
        <div class="np-sr"><span>Шрифт книг (px)</span><input type="number" id="np-fz" value="18" min="12" max="36"></div>
        <div class="np-sr"><span>Масштаб экрана</span><select id="np-zm"><option value="1">100%</option><option value="1.2">120%</option><option value="0.85">85%</option></select></div>
        <div style="font-size:12px;opacity:0.65;border-top:1px solid var(--border);padding-top:8px">Управление: <b>← / →</b> (листать), <b>F</b> (весь экран).</div>
      </div>
    </main>
  `;
  document.body.appendChild(app);

  const $ = (id) => document.getElementById(id);
  let soundOn = true, mode = '', items = [], idx = 0, pptxViewer = null;

  const ac = new (window.AudioContext || window.webkitAudioContext)();
  function beep(freq = 560) {
    if (!soundOn) return;
    if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, ac.currentTime);
    o.frequency.exponentialRampToValueAtTime(140, ac.currentTime + 0.05);
    g.gain.setValueAtTime(0.09, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.05);
    o.connect(g); g.connect(ac.destination);
    o.start(); o.stop(ac.currentTime + 0.05);
  }

  async function openFiles(fileList) {
    if (!fileList || !fileList.length) return;
    const files = Array.from(fileList);
    const f = files[0];
    const ext = f.name.split('.').pop().toLowerCase();

    $('np-dz').style.display = 'none';
    const view = $('np-view');
    view.style.display = 'flex';
    view.innerHTML = '';
    $('np-nav').style.display = 'none';
    $('np-fn').textContent = files.length > 1 ? `Файлов: ${files.length}` : f.name;

    // Изображения
    if (f.type.startsWith('image/') || ['jpg','jpeg','png','gif','webp','svg','bmp','ico','avif'].includes(ext)) {
      mode = 'img';
      items = files.map(file => URL.createObjectURL(file));
      idx = 0;
      view.innerHTML = `<img id="np-img" src="${items[0]}">`;
      if (items.length > 1) {
        $('np-nav').style.display = 'flex';
        $('np-st').textContent = `1 / ${items.length}`;
      }
      return;
    }

    // Аудио
    if (f.type.startsWith('audio/') || ['mp3','wav','ogg','m4a','flac','aac'].includes(ext)) {
      mode = 'audio';
      items = files.map(file => ({ name: file.name, url: URL.createObjectURL(file) }));
      idx = 0;
      view.innerHTML = `
        <div style="text-align:center">
          <div style="font-size:60px">🎧</div>
          <div id="np-tname" style="margin:10px 0;font-weight:600">${items[0].name}</div>
          <audio id="np-aud" controls autoplay src="${items[0].url}" style="width:100%;max-width:500px"></audio>
          ${items.length > 1 ? `<div id="np-plist">${items.map((t, i) => `<div class="np-tr" data-i="${i}">${i+1}. ${t.name}</div>`).join('')}</div>` : ''}
        </div>
      `;
      if (items.length > 1) {
        $('np-nav').style.display = 'flex';
        $('np-st').textContent = `1 / ${items.length}`;
        $('np-aud').onended = () => step(idx + 1);
        document.querySelectorAll('.np-tr').forEach(el => el.onclick = () => step(Number(el.dataset.i)));
      }
      return;
    }

    // Видео
    if (f.type.startsWith('video/') || ['mp4','webm','mkv','mov','avi'].includes(ext)) {
      mode = 'video';
      view.innerHTML = `<video id="np-vid" controls autoplay src="${URL.createObjectURL(f)}"></video>`;
      return;
    }

    // PDF
    if (ext === 'pdf') {
      mode = 'pdf';
      view.innerHTML = `<iframe id="np-pdf" src="${URL.createObjectURL(f)}"></iframe>`;
      return;
    }

    // PPTX
    if (ext === 'pptx') {
      mode = 'pptx';
      view.innerHTML = `<canvas id="np-cv" width="1280" height="720"></canvas>`;
      const Lib = window.PptxViewJS || window;
      pptxViewer = new Lib.PPTXViewer({ canvas: $('np-cv') });
      await pptxViewer.loadFile(f);
      items = pptxViewer.getSlideCount ? pptxViewer.getSlideCount() : (pptxViewer.slides ? pptxViewer.slides.length : 1);
      idx = 0;
      $('np-nav').style.display = 'flex';
      await step(0);
      return;
    }

    // Книги (EPUB / FB2 / TXT)
    mode = 'book';
    let text = '';
    if (ext === 'epub') {
      const zip = await JSZip.loadAsync(f);
      const chapters = Object.keys(zip.files).filter(n => /\.(x?html|htm)$/i.test(n)).sort();
      for (const ch of chapters) {
        const html = await zip.files[ch].async('text');
        const doc = new DOMParser().parseFromString(html, 'text/html');
        text += (doc.body ? doc.body.innerText : '') + '\n\n';
      }
    } else if (ext === 'fb2') {
      const xml = await f.text();
      const doc = new DOMParser().parseFromString(xml, 'text/xml');
      text = Array.from(doc.getElementsByTagName('p')).map(p => p.textContent).join('\n\n');
    } else {
      text = await f.text();
    }
    const book = document.createElement('div');
    book.id = 'np-book';
    book.style.fontSize = $('np-fz').value + 'px';
    book.textContent = text || 'Файл не содержит текста.';
    view.appendChild(book);
  }

  async function step(newIdx) {
    const total = mode === 'pptx' ? items : items.length;
    if (!total) return;
    idx = (newIdx + total) % total;
    $('np-st').textContent = `${idx + 1} / ${total}`;
    if (mode === 'img') $('np-img').src = items[idx];
    if (mode === 'audio') {
      $('np-tname').textContent = items[idx].name;
      $('np-aud').src = items[idx].url;
      $('np-aud').play();
      document.querySelectorAll('.np-tr').forEach((el, i) => el.classList.toggle('active', i === idx));
    }
    if (mode === 'pptx' && pptxViewer) {
      if (pptxViewer.goToSlide) await pptxViewer.goToSlide(idx);
      else if (pptxViewer.renderSlide) await pptxViewer.renderSlide(idx);
      else await pptxViewer.render(idx);
    }
  }

  $('np-f1').onchange = e => openFiles(e.target.files);
  $('np-f2').onchange = e => openFiles(e.target.files);
  $('np-pr').onclick = () => { beep(460); step(idx - 1); };
  $('np-nx').onclick = () => { beep(620); step(idx + 1); };
  $('np-sn').onclick = () => {
    soundOn = !soundOn;
    $('np-sn').textContent = soundOn ? '🔊 Звук: ВКЛ' : '🔇 Звук: ВЫКЛ';
    if (soundOn) beep(660);
  };
  $('np-sb').onclick = () => $('np-set').classList.toggle('open');
  $('np-neon').onchange = e => { app.className = e.target.value === 'cyan' ? '' : e.target.value; };
  $('np-grid').onchange = e => {
    app.style.backgroundSize = e.target.value === '0px' ? '0 0' : `${e.target.value} ${e.target.value}`;
  };
  $('np-fz').oninput = e => {
    if ($('np-book')) $('np-book').style.fontSize = e.target.value + 'px';
  };
  $('np-zm').onchange = e => {
    $('np-view').style.transform = `scale(${e.target.value})`;
  };
  $('np-fs').onclick = () => $('np-view').requestFullscreen();

  const mn = $('np-mn');
  mn.ondragover = e => { e.preventDefault(); $('np-dz').classList.add('drag'); };
  mn.ondragleave = () => $('np-dz').classList.remove('drag');
  mn.ondrop = e => { e.preventDefault(); $('np-dz').classList.remove('drag'); openFiles(e.dataTransfer.files); };

  window.onkeydown = e => {
    if (e.key === 'ArrowRight') $('np-nx').click();
    if (e.key === 'ArrowLeft') $('np-pr').click();
    if (e.key.toLowerCase() === 'f') $('np-fs').click();
  };
})();
