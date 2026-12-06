// Windows-Buildtest mit echter Mauszustellung durch das Betriebssystem.
const assert = require('node:assert/strict');
const { setTimeout: delay } = require('node:timers/promises');
const { screen } = require('electron');

async function waitFor(check, message) {
  const end = Date.now() + 4000;
  do {
    if (await check()) return;
    await delay(50);
  } while (Date.now() < end);
  throw new Error(message);
}

async function testResumeMouse(overlay, setGaming, getTarget) {
  const koffi = require('koffi');
  const user32 = koffi.load('user32.dll');
  koffi.struct('SelftestPoint', { x: 'int32_t', y: 'int32_t' });
  const windowFromPoint = user32.func('intptr_t __stdcall WindowFromPoint(SelftestPoint p)');
  const getAncestor = user32.func('intptr_t __stdcall GetAncestor(intptr_t hwnd, uint32_t flags)');
  const setCursor = user32.func('int __stdcall SetCursorPos(int x, int y)');
  const mouseEvent = user32.func('void __stdcall mouse_event(uint32_t flags, uint32_t dx, uint32_t dy, uint32_t data, uintptr_t extra)');
  const original = screen.dipToScreenPoint(screen.getCursorScreenPoint());
  const evaluate = async (code) => {
    const result = await overlay.webContents.executeJavaScript(`(() => {
      try { return { value: (${code}) }; }
      catch (e) { return { error: e.stack }; }
    })()`);
    if (result.error) throw new Error(result.error);
    return result.value;
  };
  const move = ({ x, y }) => {
    const b = overlay.getBounds();
    const p = screen.dipToScreenPoint({ x: Math.round(b.x + x), y: Math.round(b.y + y) });
    assert.ok(setCursor(p.x, p.y), 'Windows-Mausposition konnte nicht gesetzt werden');
  };
  const down = () => mouseEvent(0x0002, 0, 0, 0, 0);
  const up = () => mouseEvent(0x0004, 0, 0, 0, 0);

  await waitFor(() => evaluate('!!window.PET?.input && PET.world.presentHeroes().length > 0'), 'Keine Figur nach dem Start sichtbar');
  const points = await evaluate(`(() => {
    const { world, ui } = PET;
    world.director.update = () => {};
    const hero = world.presentHeroes()[0];
    for (const h of world.heroes) { h.update = () => {}; if (h !== hero) h.absent = true; }
    hero.x = innerWidth * 0.8;
    hero.y = innerHeight * 0.85;
    hero.alpha = 1;
    world.settings.menuPos = { x: 30, y: Math.round(innerHeight * 0.16) };
    ui.open(30, innerHeight * 0.45);
    window.testMouseEvents = [];
    for (const type of ['mousedown', 'mouseup', 'click']) {
      window.addEventListener(type, (e) => testMouseEvents.push([type, e.target.dataset.tab || e.target.tagName, e.clientX, e.clientY]), true);
    }
    const tab = ui.menu.querySelector('[data-tab="scenes"]').getBoundingClientRect();
    return { menu: { x: tab.x + tab.width / 2, y: tab.y + tab.height / 2 }, hero: hero.center() };
  })()`);

  let pressed = false;
  try {
    setGaming(true);
    assert.ok(!overlay.isVisible(), 'Overlay blieb während des Spielmodus sichtbar');
    await waitFor(() => evaluate('PET.world.gaming === true'), 'Spielmodus kam im Renderer nicht an');
    move(points.menu);
    setGaming(false);
    assert.ok(overlay.isVisible(), 'Overlay nach dem Spielmodus nicht sichtbar');
    await waitFor(() => getTarget() === 'home', 'Menü unter ruhendem Mauszeiger wird nicht erfasst');
    assert.ok(!overlay.isFocused(), 'Overlay übernimmt beim Einblenden den Tastaturfokus');
    // Nach der Trefferprüfung die Maus im selben Tab leicht bewegen wie bei der Bedienung.
    move({ x: points.menu.x + 2, y: points.menu.y });
    await delay(100);
    down();
    pressed = true;
    await delay(60);
    up();
    pressed = false;
    await waitFor(() => evaluate('PET.ui.tab === "scenes"'), 'Menü nach dem Spielmodus nicht anklickbar');

    move({ x: 10, y: 10 });
    await waitFor(() => getTarget() === null, 'Freie Desktop-Fläche lässt keine Klicks durch');
    move(points.hero);
    await waitFor(() => getTarget() === 'home', 'Figur erfasst den Mauszeiger nicht');
    down();
    pressed = true;
    await waitFor(() => evaluate('!!PET.input.pending'), 'Figur erhält keinen Mausklick');
    move({ x: points.hero.x - 50, y: points.hero.y - 40 });
    await waitFor(() => evaluate('PET.input.drag?.ent.dragged === true'), 'Figur lässt sich nicht ziehen');
    up();
    pressed = false;
    await waitFor(() => evaluate('!PET.input.drag && !PET.world.presentHeroes()[0].dragged'), 'Figur bleibt nach dem Loslassen hängen');
  } catch (e) {
    const cursor = screen.getCursorScreenPoint();
    const hit = windowFromPoint(screen.dipToScreenPoint(cursor));
    const root = hit ? getAncestor(hit, 2) : 0;
    const hwnd = overlay.getNativeWindowHandle().readBigUInt64LE();
    const events = await evaluate('window.testMouseEvents');
    throw new Error(`${e.message} (Ziel ${getTarget()}, Overlay unter der Maus ${String(root) === String(hwnd)}, Position ${cursor.x},${cursor.y}, Ereignisse ${JSON.stringify(events)})`);
  } finally {
    if (pressed) up();
    setCursor(original.x, original.y);
  }
}

module.exports = { testResumeMouse };
