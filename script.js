* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  overflow: hidden;
  font-family: "Segoe UI", Arial, sans-serif;
  background: #2b2140;
  color: #fff;
  user-select: none;
}

#game { position: fixed; inset: 0; display: block; cursor: grab; }
#game:active { cursor: grabbing; }

.hidden { display: none !important; }

button { font-family: inherit; color: #fff; cursor: pointer; border: none; }

/* ---------- Выбор жизни ---------- */
.screen {
  position: fixed; inset: 0;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 18px; padding: 20px; overflow: auto;
  background: linear-gradient(135deg, #2b2140, #6b3a6e);
}
.screen h1 { font-size: 46px; }
.screen p { opacity: .85; font-size: 18px; }
.cards { display: flex; gap: 24px; flex-wrap: wrap; justify-content: center; margin-top: 16px; }
.card {
  width: 240px; padding: 28px 18px;
  display: flex; flex-direction: column; align-items: center; gap: 10px;
  font-size: 16px; border-radius: 20px;
  background: rgba(255,255,255,.1); border: 2px solid rgba(255,255,255,.2);
  transition: .2s;
}
.card:hover { transform: translateY(-8px); background: rgba(255,255,255,.2); border-color: #ff8fc2; }
.card .icon { font-size: 56px; }
.card b { font-size: 21px; }
.card em { font-style: normal; font-weight: bold; color: #9dffb0; font-size: 20px; }

/* ---------- Редактор внешности ---------- */
#editor {
  position: fixed; top: 0; right: 0; bottom: 0; width: 380px;
  padding: 20px; overflow-y: auto;
  background: rgba(30, 20, 48, .94);
}
#editor h2 { margin-bottom: 12px; }
.group { margin-bottom: 12px; }
.group h3 { font-size: 13px; opacity: .7; margin-bottom: 6px; font-weight: normal; text-transform: uppercase; }
.choices { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.choice {
  padding: 8px; border-radius: 8px; font-size: 13px;
  background: rgba(255,255,255,.1); border: 2px solid transparent;
}
.choice:hover { background: rgba(255,255,255,.2); }
.choice.active { border-color: #ff8fc2; background: rgba(255,143,194,.25); }
.swatches { display: flex; gap: 12px; }
.swatch { width: 38px; height: 38px; border-radius: 50%; border: 3px solid rgba(255,255,255,.2); }
.swatch.active { border-color: #fff; box-shadow: 0 0 0 3px #ff8fc2; }

.row { display: flex; gap: 8px; margin: 16px 0 8px; }
.small { padding: 9px 14px; border-radius: 8px; background: rgba(255,255,255,.15); font-size: 13px; }
.small:hover { background: rgba(255,255,255,.28); }
.small.active { background: #8d4f8f; }
.row .small { flex: 1; }
.wide { width: 100%; margin-bottom: 8px; }
.big {
  width: 100%; padding: 15px; margin-bottom: 8px; border-radius: 12px;
  background: #e8509a; font-size: 18px; font-weight: bold;
}
.big:hover { background: #ff66ae; }

.hint {
  position: fixed; bottom: 16px; left: 16px;
  padding: 10px 14px; border-radius: 10px;
  background: rgba(0,0,0,.55); font-size: 13px;
}

/* ---------- Игровой интерфейс ---------- */
.info {
  position: fixed; top: 16px; left: 16px;
  display: flex; flex-direction: column; gap: 4px;
  padding: 14px 20px; border-radius: 12px; background: rgba(0,0,0,.55);
}
.info b { font-size: 20px; }
#hud-money { color: #9dffb0; font-weight: bold; font-size: 18px; }
.buttons { position: fixed; top: 16px; right: 16px; display: flex; gap: 8px; }
.buttons .small { background: rgba(0,0,0,.55); }

#error {
  position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
  padding: 14px 20px; border-radius: 10px; background: #b3263c; z-index: 10;
}
