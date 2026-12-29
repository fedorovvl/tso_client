var SunflowerLimit = (function () {
    var KEY = '_usSunflowerLimit', buying = false, swapped = false, statusEl = null, toggleBtn = null;
    var isFr = String(navigator.language || '').toLowerCase().indexOf('fr') === 0;
    var T = isFr ? {
        menu: 'Ferme de tournesols', active: 'Tournesols : {s} (seuil < {a}, cible = {b})',
        noFarm: 'Tournesols : OFF (aucune ferme detectee)', bought: 'Tournesols : achat de 1 fertilisant',
        miss: 'Tournesols : ressource manquante : {r} (restant : {n})', notHome: 'Tournesols : va sur ton ile principale pour exporter',
        tplFile: 'tournesolsbuffTemplate.txt', expOk: 'Tournesols : modele exporte ({n} fermes) -> {p}', expErr: 'Tournesols : erreur export : {e}',
        qSeuil: 'Declencher le rachat quand le stock en Etoile est inferieur a :', qCible: 'Nombre de fertilisants a avoir en Etoile apres rachat :',
        saved: 'Tournesols : seuil < {a}, cible = {b}', state: 'Tournesols : {s}', status: 'Etat : {s} | Seuil &lt; {a} | Cible = {b}',
        btnTog: 'Script : {s} (cliquer pour basculer)', btnExp: 'Generer le fichier pour booster les fermes', btnCfg: 'Quantites et seuils'
    } : {
        menu: 'Sunflower Farm', active: 'Sunflowers: {s} (threshold < {a}, target = {b})',
        noFarm: 'Sunflowers: OFF (no farm detected)', bought: 'Sunflowers: bought 1 fertilizer',
        miss: 'Sunflowers: missing resource: {r} (remaining: {n})', notHome: 'Sunflowers: go to your home island to export',
        tplFile: 'sunflowersbuffTemplate.txt', expOk: 'Sunflowers: template exported ({n} farms) -> {p}', expErr: 'Sunflowers: export error: {e}',
        qSeuil: 'Trigger purchase when Star Menu stock is below:', qCible: 'Target Sunflower Fertilizers in Star Menu after purchase:',
        saved: 'Sunflowers: threshold < {a}, target = {b}', state: 'Sunflowers: {s}', status: 'Status: {s} | Threshold &lt; {a} | Target = {b}',
        btnTog: 'Script: {s} (click to toggle)', btnExp: 'Generate buff template file', btnCfg: 'Quantities and thresholds'
    };
    var cfg = { seuil: 9, cible: 9, enabled: true };
    try { var s = readSettings(null, KEY); if (s && typeof s.seuil === 'number') { cfg.seuil = s.seuil; } if (s && typeof s.cible === 'number') { cfg.cible = s.cible; } if (s && typeof s.enabled === 'boolean') { cfg.enabled = s.enabled; } } catch (e) {}
    function fmt(t, a, b) { return t.replace('{a}', a).replace('{b}', b).replace('{s}', cfg.enabled ? 'ON' : 'OFF'); }
    function saveCfg() { try { storeSettings({ seuil: cfg.seuil, cible: cfg.cible, enabled: cfg.enabled }, KEY); } catch (e) {} }
    function notify(m) { try { game.showAlert(m); } catch (e) {} try { game.chatMessage(m, 'sunflower'); } catch (e) {} }
    function tm(ms, rep, fn) { var t = new window.runtime.flash.utils.Timer(ms, rep); t.addEventListener(window.runtime.flash.events.TimerEvent.TIMER, fn); t.start(); return t; }
    function resLabel(c) { try { var t = (typeof loca !== 'undefined' && loca && loca.GetText) ? loca.GetText('RES', c) : ''; if (t && String(t).toLowerCase().indexOf('undefined') < 0) { return String(t); } } catch (e) {} return String(c || ''); }
    function scan() { var tot = 0, out = []; try { swmmo.application.mGameInterface.mCurrentPlayerZone.mStreetDataMap.GetBuildings_vector().forEach(function (b) { tot++; var n = ''; try { n = String(b.GetBuildingName_string() || ''); } catch (e) {} if (n.toLowerCase().indexOf('sunflower') >= 0) { out.push({ buffName: 'ProductivityBuffSunflowerFertilizer', buiGrid: b.GetGrid(), buiName: n }); } }); } catch (e) { return null; } return tot > 0 ? out : null; }
    function stock() { var n = 0; try { game.gi.mCurrentPlayer.getAvailableBuffs_vector().forEach(function (i) { if (i.GetBuffDefinition().GetName_string() === 'ProductivityBuffSunflowerFertilizer') { n = i.amount; } }); } catch (e) {} return n; }
    function offer() { var f = null; try { swmmo.getDefinitionByName('ShopSystem::cShopItemGroup').GetShopItemGroup(3).shopItems_vector.forEach(function (i) { if (i.GetName_string() === 'SunflowerFertilizer' && i.GetId() === 50924) { f = i; } }); } catch (e) {} return f; }
    function step(o, c, r, rem) {
        if (!cfg.enabled || rem <= 0) { buying = false; return; }
        if (r.HasPlayerResource(c.name_string, c.amount)) { game.gi.shopManager.buy(o, 0, 0); notify(T.bought); tm(500, 1, function () { step(o, c, r, rem - 1); }); }
        else { notify(T.miss.replace('{r}', resLabel(c.name_string)).replace('{n}', rem)); buying = false; }
    }
    function check() {
        if (!cfg.enabled || buying) { return false; }
        try {
            var farms = game.gi.isOnHomzone() ? scan() : null, o = farms && farms.length ? offer() : null;
            if (!o || !game.gi.shopManager.buyable(o)) { return false; }
            var st = stock(); if (st >= cfg.seuil) { return true; }
            var c = (o.GetCosts_vector() || [])[0]; if (!c || c.name_string === 'HardCurrency') { return true; }
            buying = true; step(o, c, game.gi.mCurrentPlayerZone.GetResources(game.gi.mCurrentPlayer), cfg.cible - st); return true;
        } catch (e) { buying = false; return false; }
    }
    function outFile() { try { var d = new air.File(readLastDir('buff')); if (d.exists && d.isDirectory) { return d.resolvePath(T.tplFile); } } catch (e) {} return air.File.documentsDirectory.resolvePath(T.tplFile); }
    function exportTpl() {
        try {
            if (!game.gi.isOnHomzone()) { notify(T.notHome); return; }
            var list = scan() || [], f = outFile(), st = new air.FileStream();
            st.open(f, air.FileMode.WRITE); st.writeUTFBytes(JSON.stringify({ zoneId: game.gi.mCurrentViewedZoneID, zoneUser: game.player.GetPlayerName_string(), data: list }, null, 1)); st.close();
            notify(T.expOk.replace('{n}', list.length).replace('{p}', f.nativePath));
        } catch (e) { notify(T.expErr.replace('{e}', e)); }
    }
    function config() {
        var s = String(prompt(T.qSeuil, cfg.seuil) || '').replace(/^\s+|\s+$/g, ''); if (!/^\d+$/.test(s) || parseInt(s, 10) < 1) { return; }
        var a = parseInt(s, 10), c = String(prompt(T.qCible, Math.max(a, cfg.cible)) || '').replace(/^\s+|\s+$/g, ''); if (!/^\d+$/.test(c) || parseInt(c, 10) < a) { return; }
        cfg.seuil = a; cfg.cible = parseInt(c, 10); saveCfg(); notify(fmt(T.saved, a, cfg.cible)); refresh(); check();
    }
    function toggle() { cfg.enabled = !cfg.enabled; saveCfg(); notify(T.state.replace('{s}', cfg.enabled ? 'ON' : 'OFF')); refresh(); if (cfg.enabled) { check(); } }
    function refresh() { var st = cfg.enabled ? 'ON' : 'OFF'; if (statusEl) { statusEl.innerHTML = fmt(T.status, cfg.seuil, cfg.cible); } if (toggleBtn) { toggleBtn.innerHTML = T.btnTog.replace('{s}', st); toggleBtn.style.backgroundColor = cfg.enabled ? '#337ab7' : '#777777'; } }
    function swap() { try { window.nativeWindow.stage.swapChildrenAt(0, 1); } catch (e) {} }
    function close() { var el = document.getElementById('sfDirectPanel'); if (el && el.parentNode) { el.parentNode.removeChild(el); } statusEl = null; toggleBtn = null; if (swapped) { swapped = false; swap(); } }
    function btn(txt, bg, col, fn) { var b = document.createElement('button'); b.type = 'button'; b.innerHTML = txt; b.onclick = fn; b.style.cssText = 'display:block;width:100%;padding:8px;margin-bottom:8px;border:1px solid #444;border-radius:4px;cursor:pointer;background-color:' + bg + ';color:' + col + ';'; return b; }
    function open() {
        if (document.getElementById('sfDirectPanel')) { close(); return; }
        var box = document.createElement('div'); box.id = 'sfDirectPanel';
        box.style.cssText = 'position:fixed;top:90px;left:50%;margin-left:-165px;width:330px;background-color:#f5f5f5;color:#222;border:2px solid #333;border-radius:6px;padding:14px;z-index:999999;font-family:Arial,sans-serif;';
        var hd = document.createElement('div'); hd.style.cssText = 'margin-bottom:10px;border-bottom:1px solid #ccc;padding-bottom:6px;overflow:hidden;';
        var x = document.createElement('button'); x.type = 'button'; x.innerHTML = 'X'; x.onclick = close; x.style.cssText = 'float:right;cursor:pointer;';
        hd.innerHTML = '<strong>' + T.menu + '</strong>'; hd.appendChild(x);
        statusEl = document.createElement('div'); statusEl.style.cssText = 'margin-bottom:12px;font-weight:bold;text-align:center;';
        toggleBtn = btn('', '#337ab7', '#fff', toggle);
        box.appendChild(hd); box.appendChild(statusEl); box.appendChild(toggleBtn); box.appendChild(btn(T.btnExp, '#fff', '#222', exportTpl)); box.appendChild(btn(T.btnCfg, '#fff', '#222', config));
        document.body.appendChild(box); refresh(); if (!swapped) { swapped = true; swap(); }
    }
    function init() {
        var id = (window.__sfRunId = (window.__sfRunId || 0) + 1), z = 0;
        try {
            if (window.__sfBootTimer) { try { window.__sfBootTimer.stop(); } catch (e) {} }
            if (window.__sfLoopTimer) { try { window.__sfLoopTimer.stop(); } catch (e) {} }
            addToolsMenuItem(T.menu, open); notify(fmt(T.active, cfg.seuil, cfg.cible));
            window.__sfLoopTimer = tm(1800000, 0, function () { if (window.__sfRunId === id) { try { check(); } catch (e) {} } });
            window.__sfBootTimer = tm(5000, 0, function () {
                if (window.__sfRunId !== id) { return; }
                try {
                    if (!cfg.enabled) { window.__sfBootTimer.stop(); return; }
                    var farms = scan();
                    if (farms !== null && !farms.length) { if (++z >= 6) { window.__sfBootTimer.stop(); cfg.enabled = false; saveCfg(); refresh(); notify(T.noFarm); } return; }
                    if (farms !== null && farms.length && check()) { window.__sfBootTimer.stop(); }
                } catch (e) {}
            });
        } catch (e) {}
    }
    return { init: init };
})();
SunflowerLimit.init();
