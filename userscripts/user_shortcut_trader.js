var ShortcutTrader = (function () {

    // Clean up any stale injected styles or modal nodes from previous reloads
    try {
        $('#FT_TraderSettlersStyle').remove();
        $('#FT_TraderSettlersIcons').remove();
        $('#FT_FriendTraderModal').remove();
        $('#FT_ItemPickerModal').remove();
    } catch (e) {}

    // ─── Localization (native game loca + multi-language fallbacks) ─────────

    var TRANSLATIONS = {
        'en-uk': {
            cat_WarehouseTab1: 'Basic',
            cat_WarehouseTab2: 'Improved',
            cat_WarehouseTab3: 'Advanced',
            cat_WarehouseTab4: 'Expert',
            cat_WarehouseTab5: 'Military',
            cat_WarehouseTab6: 'Event',
            cat_WarehouseTab7: 'Collectibles',
            cat_WarehouseTab8: 'Elite',
            cat_Buffs:         'Buffs',
            cat_Adventures:    'Adventures',
            cat_Buildings:     'Buildings',
            fill_deposit:      'Add to deposit',
            select_item:       'Select item',
            search_placeholder:'Search...',
            available:         'Available',
            available_only:    'In stock only',
            include_star:      'Include Star Menu stock',
            star_menu:         'Star',
            confirm:           'Confirm',
            close:             'Close',
            offer:             'Offer',
            cost:              'Cost',
            loading:           'Loading...',
            all:               'All',
            not_found:         'Nothing found',
            current_selection: 'Current selection',
            seconds_short:     '{0} s',
            send_delay:        'Delay between orders:',
            catalog_ui_on:     'Catalog UI (picker with search): ON',
            catalog_ui_off:    'Catalog UI (picker with search): OFF — quick input',
            settings:          'Settings',
            lot:               'Lot',
            friends:           'Friends',
            select_all:        'Select all',
            no_slots:          'No free slots!',
            slot:              'Slot',
            selected:          'Selected',
            click_select:      'Click to select',
            none:              'None',
            add_lot:           'Add',
            delete:            'Delete',
            send_lot:          'Send',
            select:            'Select',
            cannot_afford:     'Not enough resources!',
            add_friend:        'Add friend',
            orders_waiting:    'Orders waiting',
            allowed_slots:     'Allowed slots',
            trade_offer:       'Trade offer',
            trade_initiated:   'placed on market',
            player:            'Player',
            not_home:          'Not your home zone!'
        },
        'ru-ru': {
            cat_WarehouseTab1: 'Базовые',
            cat_WarehouseTab2: 'Улучшенные',
            cat_WarehouseTab3: 'Усовершенствованные',
            cat_WarehouseTab4: 'Искусные',
            cat_WarehouseTab5: 'Войска',
            cat_WarehouseTab6: 'Событие',
            cat_WarehouseTab7: 'Коллекции',
            cat_WarehouseTab8: 'Элита',
            cat_Buffs:         'Усилители',
            cat_Adventures:    'Приключения',
            cat_Buildings:     'Здания',
            fill_deposit:      'Добавить к залежи',
            select_item:       'Выбор товара',
            search_placeholder:'Поиск...',
            available:         'В наличии',
            available_only:    'Только в наличии',
            include_star:      'Учитывать запасы в звездном меню',
            star_menu:         'Звезда',
            confirm:           'Подтвердить',
            close:             'Закрыть',
            offer:             'Предложение',
            cost:              'Стоимость',
            loading:           'Загрузка...',
            all:               'Все',
            not_found:         'Ничего не найдено',
            current_selection: 'Текущий выбор',
            seconds_short:     '{0} сек',
            send_delay:        'Пауза между ордерами:',
            catalog_ui_on:     'Удобный UI (каталог с поиском): ВКЛ',
            catalog_ui_off:    'Удобный UI (каталог с поиском): ВЫКЛ — быстрый ввод',
            settings:          'Настройки',
            lot:               'Лот',
            friends:           'Друзья',
            select_all:        'Выбрать все',
            no_slots:          'Нет свободных торговых слотов!',
            slot:              'Место',
            selected:          'Выбрано',
            click_select:      'Нажмите для выбора',
            none:              'Нет',
            add_lot:           'Добавить лот',
            delete:            'Удалить',
            send_lot:          'Отправить лот',
            select:            'Выбрать',
            cannot_afford:     'Недостаточно ресурсов на складе!',
            add_friend:        'Добавить друга',
            orders_waiting:    'Заказов ожидает',
            allowed_slots:     'Разрешено слотов',
            trade_offer:       'Предложение сделки',
            trade_initiated:   'выставлено на рынок',
            player:            'Игрок',
            not_home:          'Вы должны быть на домашнем острове!'
        },
        'de-de': {
            cat_WarehouseTab1: 'Einfach',
            cat_WarehouseTab2: 'Verbessert',
            cat_WarehouseTab3: 'Gehoben',
            cat_WarehouseTab4: 'Luxus',
            cat_WarehouseTab5: 'Militär',
            cat_WarehouseTab6: 'Event',
            cat_WarehouseTab7: 'Sammelgegenstände',
            cat_WarehouseTab8: 'Elite',
            cat_Buffs:         'Förderungen',
            cat_Adventures:    'Abenteuer',
            cat_Buildings:     'Gebäude',
            fill_deposit:      'Vorkommen auffüllen',
            select_item:       'Artikel wählen',
            search_placeholder:'Suche...',
            available:         'Verfügbar',
            available_only:    'Nur verfügbare',
            include_star:      'Sternmenü-Bestand einbeziehen',
            star_menu:         'Stern',
            confirm:           'Bestätigen',
            close:             'Schließen',
            offer:             'Angebot',
            cost:              'Kosten',
            loading:           'Laden...',
            all:               'Alle',
            not_found:         'Nichts gefunden',
            current_selection: 'Aktuelle Auswahl',
            seconds_short:     '{0} Sek.',
            send_delay:        'Pause zwischen Angeboten:',
            catalog_ui_on:     'Katalog-UI (Auswahl mit Suche): EIN',
            catalog_ui_off:    'Katalog-UI (Auswahl mit Suche): AUS — Schnelleingabe',
            settings:          'Einstellungen',
            lot:               'Posten',
            friends:           'Freunde',
            select_all:        'Alle auswählen',
            no_slots:          'Keine freien Plätze!',
            slot:              'Platz',
            selected:          'Ausgewählt',
            click_select:      'Zum Auswählen klicken',
            none:              'Keine',
            add_lot:           'Hinzufügen',
            delete:            'Löschen',
            send_lot:          'Senden',
            select:            'Auswählen',
            cannot_afford:     'Nicht genügend Rohstoffe!',
            add_friend:        'Freund hinzufügen',
            orders_waiting:    'Wartende Aufträge',
            allowed_slots:     'Erlaubte Plätze',
            trade_offer:       'Handelsangebot',
            trade_initiated:   'auf den Markt gestellt',
            player:            'Spieler',
            not_home:          'Das ist nicht Ihre Heimatzone!'
        },
        'fr-fr': {
            cat_WarehouseTab1: 'Basique',
            cat_WarehouseTab2: 'Intermédiaire',
            cat_WarehouseTab3: 'Avancé',
            cat_WarehouseTab4: 'Expert',
            cat_WarehouseTab5: 'Militaire',
            cat_WarehouseTab6: 'Événement',
            cat_WarehouseTab7: 'Objets à ramasser',
            cat_WarehouseTab8: 'Élite',
            cat_Buffs:         'Fortifiants',
            cat_Adventures:    'Aventures',
            cat_Buildings:     'Bâtiments',
            fill_deposit:      'Ajouter au dépôt',
            select_item:       'Choisir un objet',
            search_placeholder:'Rechercher...',
            available:         'Disponible',
            available_only:    'En stock uniquement',
            include_star:      'Inclure le stock du menu Étoile',
            star_menu:         'Étoile',
            confirm:           'Confirmer',
            close:             'Fermer',
            offer:             'Offre',
            cost:              'Coût',
            loading:           'Chargement...',
            all:               'Tout',
            not_found:         'Aucun résultat',
            current_selection: 'Sélection actuelle',
            seconds_short:     '{0} s',
            send_delay:        'Délai entre les offres :',
            catalog_ui_on:     'Catalogue UI (avec recherche) : ACTIVÉ',
            catalog_ui_off:    'Catalogue UI (avec recherche) : DÉSACTIVÉ — saisie rapide',
            settings:          'Paramètres',
            lot:               'Lot',
            friends:           'Amis',
            select_all:        'Tout sélectionner',
            no_slots:          'Aucun emplacement libre !',
            slot:              'Emplacement',
            selected:          'Sélectionné',
            click_select:      'Cliquer pour choisir',
            none:              'Aucun',
            add_lot:           'Ajouter',
            delete:            'Supprimer',
            send_lot:          'Envoyer',
            select:            'Choisir',
            cannot_afford:     'Ressources insuffisantes !',
            add_friend:        'Ajouter un ami',
            orders_waiting:    'Ordres en attente',
            allowed_slots:     'Emplacements autorisés',
            trade_offer:       'Offre commerciale',
            trade_initiated:   'mise sur le marché',
            player:            'Joueur',
            not_home:          'Ce n\'est pas votre île !'
        },
        'es-es': {
            cat_WarehouseTab1: 'Básico',
            cat_WarehouseTab2: 'Mejorado',
            cat_WarehouseTab3: 'Avanzado',
            cat_WarehouseTab4: 'Experto',
            cat_WarehouseTab5: 'Militar',
            cat_WarehouseTab6: 'Evento',
            cat_WarehouseTab7: 'Coleccionables',
            cat_WarehouseTab8: 'Élite',
            cat_Buffs:         'Potenciadores',
            cat_Adventures:    'Aventuras',
            cat_Buildings:     'Edificios',
            fill_deposit:      'Añadir al depósito',
            select_item:       'Seleccionar artículo',
            search_placeholder:'Buscar...',
            available:         'Disponible',
            available_only:    'Solo disponibles',
            include_star:      'Incluir menú Estrella',
            star_menu:         'Estrella',
            confirm:           'Confirmar',
            close:             'Cerrar',
            offer:             'Oferta',
            cost:              'Coste',
            loading:           'Cargando...',
            all:               'Todo',
            not_found:         'No se encontró nada',
            current_selection: 'Selección actual',
            seconds_short:     '{0} s',
            send_delay:        'Pausa entre ofertas:',
            catalog_ui_on:     'UI de catálogo (con búsqueda): ACTIVADA',
            catalog_ui_off:    'UI de catálogo (con búsqueda): DESACTIVADA — entrada rápida',
            settings:          'Ajustes',
            lot:               'Lote',
            friends:           'Amigos',
            select_all:        'Seleccionar todo',
            no_slots:          '¡No hay espacios libres!',
            slot:              'Espacio',
            selected:          'Seleccionado',
            click_select:      'Clic para elegir',
            none:              'Ninguno',
            add_lot:           'Añadir',
            delete:            'Eliminar',
            send_lot:          'Enviar',
            select:            'Seleccionar',
            cannot_afford:     '¡Recursos insuficientes!',
            add_friend:        'Añadir amigo',
            orders_waiting:    'Órdenes en espera',
            allowed_slots:     'Espacios permitidos',
            trade_offer:       'Oferta comercial',
            trade_initiated:   'publicada en el mercado',
            player:            'Jugador',
            not_home:          '¡Esta no es tu isla!'
        },
        'pl-pl': {
            cat_WarehouseTab1: 'Podstawowe',
            cat_WarehouseTab2: 'Ulepszone',
            cat_WarehouseTab3: 'Zaawansowane',
            cat_WarehouseTab4: 'Mistrzowskie',
            cat_WarehouseTab5: 'Wojsko',
            cat_WarehouseTab6: 'Wydarzenie',
            cat_WarehouseTab7: 'Kolekcje',
            cat_WarehouseTab8: 'Elita',
            cat_Buffs:         'Premie',
            cat_Adventures:    'Przygody',
            cat_Buildings:     'Budynki',
            fill_deposit:      'Uzupełnij złoże',
            select_item:       'Wybierz przedmiot',
            search_placeholder:'Szukaj...',
            available:         'Dostępne',
            available_only:    'Tylko dostępne',
            include_star:      'Uwzględnij menu Gwiazdy',
            star_menu:         'Gwiazda',
            confirm:           'Potwierdź',
            close:             'Zamknij',
            offer:             'Oferta',
            cost:              'Koszt',
            loading:           'Ładowanie...',
            all:               'Wszystkie',
            not_found:         'Nic nie znaleziono',
            current_selection: 'Aktualny wybór',
            seconds_short:     '{0} s',
            send_delay:        'Przerwa między ofertami:',
            catalog_ui_on:     'Widok katalogu (z wyszukiwaniem): WŁ.',
            catalog_ui_off:    'Widok katalogu (z wyszukiwaniem): WYŁ. — szybki wpis',
            settings:          'Ustawienia',
            lot:               'Partia',
            friends:           'Znajomi',
            select_all:        'Zaznacz wszystko',
            no_slots:          'Brak wolnych miejsc!',
            slot:              'Miejsce',
            selected:          'Wybrano',
            click_select:      'Kliknij, aby wybrać',
            none:              'Brak',
            add_lot:           'Dodaj',
            delete:            'Usuń',
            send_lot:          'Wyślij',
            select:            'Wybierz',
            cannot_afford:     'Za mało zasobów!',
            add_friend:        'Dodaj znajomego',
            orders_waiting:    'Oczekujące oferty',
            allowed_slots:     'Dostępne miejsca',
            trade_offer:       'Oferta handlowa',
            trade_initiated:   'wystawiona na rynek',
            player:            'Gracz',
            not_home:          'To nie jest twoja strefa domowa!'
        },
        'pt-br': {
            cat_WarehouseTab1: 'Básico',
            cat_WarehouseTab2: 'Avançado',
            cat_WarehouseTab3: 'Superior',
            cat_WarehouseTab4: 'Perito',
            cat_WarehouseTab5: 'Militar',
            cat_WarehouseTab6: 'Evento',
            cat_WarehouseTab7: 'Colecionáveis',
            cat_WarehouseTab8: 'Elite',
            cat_Buffs:         'Catalisadores',
            cat_Adventures:    'Aventuras',
            cat_Buildings:     'Edifícios',
            fill_deposit:      'Adicionar ao depósito',
            select_item:       'Selecionar item',
            search_placeholder:'Buscar...',
            available:         'Disponível',
            available_only:    'Apenas disponíveis',
            include_star:      'Incluir estoque do Menu Estrela',
            star_menu:         'Estrela',
            confirm:           'Confirmar',
            close:             'Fechar',
            offer:             'Oferta',
            cost:              'Custo',
            loading:           'Carregando...',
            all:               'Todos',
            not_found:         'Nada encontrado',
            current_selection: 'Seleção atual',
            seconds_short:     '{0} s',
            send_delay:        'Intervalo entre ofertas:',
            catalog_ui_on:     'Catálogo UI (com busca): ATIVADO',
            catalog_ui_off:    'Catálogo UI (com busca): DESATIVADO — entrada rápida',
            settings:          'Configurações',
            lot:               'Lote',
            friends:           'Amigos',
            select_all:        'Selecionar tudo',
            no_slots:          'Sem espaços livres!',
            slot:              'Espaço',
            selected:          'Selecionado',
            click_select:      'Clique para selecionar',
            none:              'Nenhum',
            add_lot:           'Adicionar',
            delete:            'Excluir',
            send_lot:          'Enviar',
            select:            'Selecionar',
            cannot_afford:     'Recursos insuficientes!',
            add_friend:        'Adicionar amigo',
            orders_waiting:    'Ordens aguardando',
            allowed_slots:     'Espaços permitidos',
            trade_offer:       'Oferta comercial',
            trade_initiated:   'colocada no mercado',
            player:            'Jogador',
            not_home:          'Esta não é sua ilha!'
        }
    };

    try {
        if (typeof extendBaseLang === 'function') {
            extendBaseLang(TRANSLATIONS, 'ShortcutTrader');
        }
    } catch (eLang) {}

    function t(id) {
        try {
            if (typeof getText === 'function') {
                var v = getText(id, 'ShortcutTrader');
                if (v && v.indexOf('RES not found') !== 0) return v;
            }
        } catch (e) {}
        var lang = (typeof gameLang === 'string' && TRANSLATIONS[gameLang]) ? gameLang : 'en-uk';
        return TRANSLATIONS[lang][id] || TRANSLATIONS['en-uk'][id] || id;
    }

    // ─── Constants & Configuration ───────────────────────────────────────────

    var SCRIPT_CONST = {
        PREFIX:            'FT',
        NAME:              loca.GetText("QUL", "MiadTropicalSunQ2") + ', ' + loca.GetText("ACL", "SellGoods_1"),
        TRADE_TYPES:       { MARKET: 'market', FRIEND: 'friend' },
        TRADE_QUEUE_DELAY: 3000,
        BUTTON_COOLDOWN:   3000,
        SLOT_TYPE: {
            FREE_SLOT:            0,
            PAID_SLOT_WITH_GEMS:  1,
            PAID_SLOT_WITH_COINS: 2,
            FRIEND_TO_FRIEND:     4
        },
        TRADE_STATUS: {
            ACTIVE:            0,
            EXPIRED:           1,
            EXPIRED_SOLDTO:    2,
            EXPIRED_SOME_SOLD: 3,
            EXPIRED_ALL_SOLD:  4
        },
        MSG: {
            SEND_TRADE:         1049,
            REFRESH_TRADES:     1062,
            REQUEST_TRADE_DATA: 1061
        },
        MODE_ICONS: {
            MARKET: 'ChristmasMarketNormal',
            FRIEND: 'MultiplierBuffZone2_PremiumFriendBuff1DaySoccer'
        }
    };

    var buildTemplates;
    var _selectedOfferRes = 'Fish';
    var _selectedCostRes  = 'Coin';
    var _iconCache        = {};

    // ─── Safe Localization & Format Helpers ───────────────────────────────────

    function safeLoca(group, id, fallback) {
        try {
            if (typeof loca !== 'undefined' && loca && loca.GetText) {
                var txt = loca.GetText(group, id);
                if (txt && txt !== 'undefined' && txt.indexOf('[undefined') === -1 && txt.indexOf('[missing') === -1) {
                    return txt;
                }
            }
        } catch (e) {}
        return fallback !== undefined ? fallback : id;
    }

    function getCategoryLocalizedName(catKey) {
        var translated = safeLoca("LAB", catKey, null);
        if (translated) return translated;
        var key = 'cat_' + catKey;
        var fb = t(key);
        return (fb && fb !== key) ? fb : catKey;
    }

    // Real FillDeposit_* buff names from gfx_settings (Buff name="FillDeposit_*").
    // Used only as a fallback after the composite icon (see getDepositCompositeIcon).
    var DEPOSIT_ICON_MAP = {
        'Fish':        ['FillDeposit_Fishfood'],
        'Meat':        ['FillDeposit_Hunter'],
        'Corn':        ['FillDeposit_Wheat_01'],
        'Marble':      ['FillDeposit_Marble'],
        'Stone':       ['FillDeposit_Stone'],
        'Granite':     ['FillDeposit_Granite'],
        'TitaniumOre': ['FillDeposit_Titanium'],
        'Salpeter':    ['FillDeposit_Salpeter'],
        'IronOre':     ['buff_fill_deposit_iron']
    };
    // Legacy keys that do not exist as game resources
    var DEPOSIT_RES_ALIASES = { 'Wheat': 'Corn' };
    function isValidBitmap(obj) {
        if (!obj) return false;
        var bd = obj.bitmapData || obj;
        return !!(bd && typeof bd.width === 'number' && bd.width > 1 && bd.height > 1);
    }

    function safeGetImage(obj, size) {
        if (!obj) return '';
        var bd = obj.bitmapData || obj;
        if (isValidBitmap(bd) && typeof utils !== 'undefined' && utils.getImage) {
            try {
                return utils.getImage(bd, size, size);
            } catch (e) {}
        }
        return '';
    }

    function closeSelectMenus() {
        try {
            $('.st-select-menu').each(function () {
                var $m = $(this);
                $m.hide();
                if (!$m.hasClass('st-portal')) return;
                var w = $m.data('stWrap');
                if (w && $.contains(document.documentElement, w)) {
                    $m.removeClass('st-portal');
                    this.setAttribute('style', $m.data('stOrigStyle') || '');
                    this.style.display = 'none';
                    w.appendChild(this);
                } else {
                    $m.remove();
                }
            });
        } catch (e) {}
    }

    // Menu is moved into the modal root (outside overflow:hidden rows) and positioned absolutely.
    function positionSelectMenu($trigger, $menu, $wrap, host) {
        var t = $trigger && $trigger[0], m = $menu && $menu[0];
        if (!t || !m || !host || !t.getBoundingClientRect) return;
        if (!$menu.hasClass('st-portal')) {
            $menu.data('stWrap', $wrap[0]);
            $menu.data('stOrigStyle', m.getAttribute('style') || '');
            $menu.addClass('st-portal');
            host.appendChild(m);
        }
        var sp = function (k, v) { m.style.setProperty(k, v, 'important'); };
        var isRes = $menu.hasClass('st-res-menu');
        sp('display', 'block'); sp('position', 'absolute');
        sp('top', '0px'); sp('left', '0px'); sp('right', 'auto'); sp('bottom', 'auto');
        sp('margin', '0px'); sp('z-index', '100000');
        var vw = window.innerWidth || document.documentElement.clientWidth || 1024;
        var vh = window.innerHeight || document.documentElement.clientHeight || 768;
        var hr = host.getBoundingClientRect();
        var bTop = Math.max(0, hr.top) + 4, bBot = Math.min(vh, hr.bottom) - 4;
        var bLeft = Math.max(0, hr.left) + 4, bRight = Math.min(vw, hr.right) - 4;
        var r = t.getBoundingClientRect();
        var w = Math.min(Math.max(r.width, isRes ? 280 : 230), bRight - bLeft);
        var below = bBot - r.bottom - 2, above = r.top - bTop - 2;
        var maxH = isRes ? 360 : 320;
        var up = below < 160 && above > below;
        var h = Math.max(60, Math.min(maxH, up ? above : below));
        var left = Math.min(Math.max(bLeft, r.left), bRight - w);
        sp('width', w + 'px'); sp('max-height', h + 'px');
        var mh = Math.min(h, m.offsetHeight || h);
        var top = up ? Math.max(bTop, r.top - 2 - mh) : r.bottom + 2;
        var o = m.getBoundingClientRect();
        sp('top', Math.round(top - o.top) + 'px');
        sp('left', Math.round(left - o.left) + 'px');
    }

    function cleanFillDepositLabel(str) {
        var cleaned = String(str || '')
            .replace(/\{\d+,?[A-Z]*\}/g, '')
            .replace(/ед\.\s*ресурса/gi, '')
            .replace(/[:\s]+$/, '')
            .trim();
        return cleaned || t('fill_deposit');
    }

    function getFillDepositLocalizedName(resKey) {
        var resLoc = getItemLocalizedName(resKey, 'resource') || resKey;
        var base = cleanFillDepositLabel(safeLoca("RES", "FillDeposit", t('fill_deposit')));
        return base + ': ' + resLoc;
    }

    function getItemLocalizedName(name, type) {
        if (!name) return '';
        try {
            if (name === 'Adventure_Gunpowder') { name = 'Gunpowder'; type = 'adventure'; }
            if (name.indexOf("FillDeposit_") === 0) {
                var resKey1 = name.replace("FillDeposit_", "");
                return getFillDepositLocalizedName(resKey1);
            }
            if (name.indexOf("FillDeposit") === 0 && name !== "FillDeposit") {
                var resKey2 = name.replace("FillDeposit", "");
                return getFillDepositLocalizedName(resKey2);
            }
            if (name === "FillDeposit") {
                return cleanFillDepositLabel(safeLoca("RES", "FillDeposit", t('fill_deposit')));
            }
            var groups = type === 'adventure' ? ['ADN', 'RES', 'SHI', 'LAB']
                : type === 'building'  ? ['BUI', 'RES', 'SHI', 'LAB']
                    : type === 'buff'      ? ['SHI', 'RES', 'BUI', 'ADN', 'LAB']
                        : ['RES', 'SHI', 'BUI', 'ADN', 'LAB'];
            for (var i = 0; i < groups.length; i++) {
                var val = safeLoca(groups[i], name, null);
                if (val) return val;
            }
        } catch (e) {}
        return name;
    }

    // Read the full inventory, not the zone-filtered/cached star-menu view.
    // An accessible empty vector is authoritative: do not resurrect old stock.
    function getStarBuffs() {
        var gi = (typeof game !== 'undefined' && game) ? game.gi : null;
        if (!gi) return [];
        var players = [gi.mCurrentPlayer, gi.mHomePlayer];
        for (var p = 0; p < players.length; p++) {
            try {
                var vec = players[p] ? players[p].mAvailableBuffs_vector : null;
                if (vec && typeof vec.length === 'number') return vec;
            } catch (eSv) {}
        }
        // Compatibility fallback only when the raw inventory is unavailable.
        for (var q = 0; q < players.length; q++) {
            try {
                if (players[q] && players[q].getBuffsSortedForStarMenu) {
                    var arr = players[q].getBuffsSortedForStarMenu();
                    if (arr && typeof arr.length === 'number') return arr;
                }
            } catch (eSb) {}
        }
        return [];
    }

    var _starBuffIconMap = null;
    var _starBuffIconMapTs = 0;
    function getStarBuffIconMap() {
        var nowTs = Date.now();
        if (_starBuffIconMap && (nowTs - _starBuffIconMapTs) < 30000) return _starBuffIconMap;
        _starBuffIconMapTs = nowTs;
        _starBuffIconMap = {};
        try {
            if (typeof game !== 'undefined' && game && game.gi) {
                var starBuffs = getStarBuffs();
                if (starBuffs) {
                    var sLen = starBuffs.length || 0;
                    for (var s = 0; s < sLen; s++) {
                        var sItem = starBuffs[s];
                        if (!sItem && starBuffs.getItemAt) sItem = starBuffs.getItemAt(s);
                        if (!sItem) continue;
                        var sType = sItem.GetType ? sItem.GetType() : '';
                        var sDef  = sItem.GetBuffDefinition ? sItem.GetBuffDefinition() : null;
                        var sbName = sDef ? sDef.GetName_string() : sType;
                        var srName = sItem.GetResourceName_string ? sItem.GetResourceName_string() : '';
                        if (sItem.GetBuffIconData) {
                            var sData = sItem.GetBuffIconData();
                            if (sData) {
                                if (sbName && !_starBuffIconMap[sbName]) _starBuffIconMap[sbName] = sData;
                                if (srName && srName !== 'Gunpowder' && !_starBuffIconMap[srName]) _starBuffIconMap[srName] = sData;
                                if (srName === 'Gunpowder' && (sType === 'Adventure' || sbName === 'Adventure')) {
                                    _starBuffIconMap['Adventure|Gunpowder'] = sData;
                                }
                                if (sType === 'FillDeposit' && srName) _starBuffIconMap['FillDeposit_' + srName] = sData;
                            }
                        }
                    }
                }
            }
        } catch (e) {}
        return _starBuffIconMap;
    }

    function getDepositFallbackSvg(size) {
        size = size || '32px';
        return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 32 32" style="display:block;margin:auto;">' +
            '<defs>' +
            '  <radialGradient id="ft_dep_bg" cx="50%" cy="40%" r="55%">' +
            '    <stop offset="0%" stop-color="#8a6435"/>' +
            '    <stop offset="100%" stop-color="#3b2512"/>' +
            '  </radialGradient>' +
            '  <linearGradient id="ft_dep_gold" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '    <stop offset="0%" stop-color="#ffe8a1"/>' +
            '    <stop offset="50%" stop-color="#d4a34b"/>' +
            '    <stop offset="100%" stop-color="#8c5e21"/>' +
            '  </linearGradient>' +
            '</defs>' +
            '<rect x="2" y="2" width="28" height="28" rx="4" fill="url(#ft_dep_bg)" stroke="url(#ft_dep_gold)" stroke-width="1.5"/>' +
            '<path d="M4 25 L10 13 L15 18 L21 11 L28 25 Z" fill="#6d502f" stroke="#967142" stroke-width="0.8"/>' +
            '<path d="M9 25 L12 18 L19 18 L22 25 Z" fill="#42301c" stroke="#d4a34b" stroke-width="0.8"/>' +
            '<circle cx="13" cy="21" r="1.5" fill="#ffe8a1"/>' +
            '<circle cx="18" cy="21" r="1.5" fill="#ffe8a1"/>' +
            '<circle cx="23" cy="9" r="6" fill="#1e4620" stroke="#ffd88a" stroke-width="1"/>' +
            '<path d="M23 5.5 L23 12.5 M19.5 9 L26.5 9" stroke="#75e075" stroke-width="1.8" stroke-linecap="round"/>' +
            '</svg>';
    }

    // Same as the original client (Frame.DisplayContent, CONTENT_TYPE_DEPOSIT_BUFF):
    // background = GetBuffIcon("FillDeposit") ("FillDeposit_Fishfood" for Fish),
    // foreground = GetResourceIcon(resource).
    function getDepositCompositeIcon(res, size) {
        if (!res || typeof assets === 'undefined' || !assets) return '';
        var px = parseInt(size, 10) || 34;
        var fgPx = Math.round(px * 0.68);
        var bg = '';
        if (assets.GetBuffIcon) {
            var bgKeys = (res === 'Fish') ? ['FillDeposit_Fishfood', 'FillDeposit'] : ['FillDeposit'];
            for (var b = 0; b < bgKeys.length && !bg; b++) {
                try { bg = safeGetImage(assets.GetBuffIcon(bgKeys[b]), px + 'px'); } catch (eBg) {}
            }
        }
        var fg = '';
        if (assets.GetResourceIcon) {
            try { fg = safeGetImage(assets.GetResourceIcon(res), fgPx + 'px'); } catch (eFg) {}
        }
        if (!fg) return '';
        return '<div class="ft-dep-icon" style="width:' + px + 'px;height:' + px + 'px;">' +
            (bg ? '<div class="ft-dep-layer ft-dep-bg">' + bg + '</div>' : '') +
            '<div class="ft-dep-layer ft-dep-fg">' + fg + '</div>' +
            '</div>';
    }

    // Cache of single-key lookups: hits forever, misses for 60s (each miss in
    // gAssetManager.GetGfx logs a warning and scans loadedGfxVector - expensive).
    var _singleIconCache = {};
    function tryLoadSingleIcon(key, size, type) {
        if (!key || typeof key !== 'string') return '';
        var ck = key + '|' + (type || '') + '|' + size;
        var hit = _singleIconCache[ck];
        var now = Date.now();
        if (hit && (hit.v || (now - hit.t) < 60000)) return hit.v;
        var v = tryLoadSingleIconRaw(key, size, type);
        _singleIconCache[ck] = { v: v, t: now };
        return v;
    }

    function tryLoadSingleIconRaw(key, size, type) {
        if (!key || typeof key !== 'string') return '';
        var k = key.trim();
        if (!k) return '';
        var tag = '';

        // These names collide in assets: never try the other item's namespace.
        if (k === 'Gunpowder' && (type === 'resource' || type === 'adventure')) {
            var moduleName = type === 'resource' ? 'resources' : 'buffs';
            if (typeof assets !== 'undefined' && assets) {
                try {
                    if (type === 'resource' && assets.GetResourceIcon) tag = safeGetImage(assets.GetResourceIcon(k, true), size);
                    else if (type === 'adventure' && assets.GetBuffIcon) tag = safeGetImage(assets.GetBuffIcon(k, true), size);
                } catch (eGp) {}
                if (!tag && assets.GetDummyIcon) {
                    try { tag = safeGetImage(assets.GetDummyIcon(moduleName + ':' + k), size); } catch (eGd) {}
                }
            }
            if (!tag && typeof getImageByModule === 'function') {
                try {
                    tag = getImageByModule(moduleName, k, size, size) || '';
                    if (tag.indexOf('<img') === -1) tag = ''; // ignore helper's neutral span
                } catch (eGm) { tag = ''; }
            }
            return tag;
        }

        if (typeof assets !== 'undefined' && assets) {
            // 1. Buff icon
            if (!tag && assets.GetBuffIcon) {
                try { tag = safeGetImage(assets.GetBuffIcon(k, true), size); } catch (e1) {}
            }
            // 2. Resource icon
            if (!tag && assets.GetResourceIcon) {
                try { tag = safeGetImage(assets.GetResourceIcon(k, true), size); } catch (e2) {}
            }
            // 3. Direct BitmapData
            if (!tag && assets.GetBitmapData) {
                try {
                    tag = safeGetImage(assets.GetBitmapData(k), size) ||
                        safeGetImage(assets.GetBitmapData(k + '.png'), size);
                } catch (e3) {}
            }
            // 4. Dummy Icon with lowercase module prefixes (matching AS3 getIconFromLookupName)
            if (!tag && assets.GetDummyIcon) {
                try {
                    tag = safeGetImage(assets.GetDummyIcon("buffs:" + k), size) ||
                        safeGetImage(assets.GetDummyIcon("resources:" + k), size) ||
                        safeGetImage(assets.GetDummyIcon("shopitems:" + k), size) ||
                        safeGetImage(assets.GetDummyIcon("buildings:" + k), size);
                } catch (e4) {}
            }
            // 5. Building icon
            if (!tag && assets.GetBuildingIcon) {
                try { tag = safeGetImage(assets.GetBuildingIcon(k, true), size); } catch (e5) {}
            }
        }

        // 6. getImageByModule helper from 0-common.js
        if (!tag && typeof getImageByModule === 'function') {
            try {
                tag = getImageByModule('buffs', k, size, size) ||
                    getImageByModule('resources', k, size, size);
            } catch (e6) {}
        }

        return tag;
    }

    // Constant-time, typed path: no catalog construction or resource classification.
    function getGunpowderIconTag(name, type, size) {
        var kind = (name === 'Adventure_Gunpowder' || type === 'adventure') ? 'adventure' : 'resource';
        var cacheKey = name + '_' + kind + '_' + size;
        if (_iconCache[cacheKey]) return _iconCache[cacheKey];
        var tag = tryLoadSingleIcon('Gunpowder', size, kind);
        if (!tag && kind === 'adventure') {
            var data = getStarBuffIconMap()['Adventure|Gunpowder'];
            if (data) {
                if ($.isArray(data) && data.length >= 2 && typeof getImageByModule === 'function') {
                    try { tag = getImageByModule(data[0], data[1], size, size); } catch (eGi) {}
                } else tag = safeGetImage(data, size);
            }
        }
        if (!tag) tag = '<span style="display:inline-block;width:' + size + ';height:' + size + ';background:rgba(212,163,75,0.15);border:1px dashed #7c5828;border-radius:4px;line-height:' + size + ';text-align:center;font-size:10px;color:#d4a34b;">?</span>';
        _iconCache[cacheKey] = tag;
        return tag;
    }

    function getItemIconTag(name, type, size) {
        size = size || '34px';
        if (!name || typeof name !== 'string') {
            return '<span style="display:inline-block;width:' + size + ';height:' + size + ';background:rgba(0,0,0,0.3);border-radius:3px;"></span>';
        }
        if (name === 'Gunpowder' || name === 'Adventure_Gunpowder') return getGunpowderIconTag(name, type, size);
        var cacheKey = name + '_' + (type || '') + '_' + size;
        if (_iconCache[cacheKey]) {
            return _iconCache[cacheKey];
        }

        var isDepositRefill = false;
        var rawRes = '';
        if (name.indexOf('FillDeposit_') === 0) {
            isDepositRefill = true;
            rawRes = name.replace('FillDeposit_', '').trim();
        } else if (name.indexOf('FillDeposit') === 0) {
            isDepositRefill = true;
            if (name !== 'FillDeposit') rawRes = name.replace('FillDeposit', '').trim();
        } else if (name.indexOf('AddResource_') === 0) {
            rawRes = name.replace('AddResource_', '').trim();
        }

        if (rawRes && DEPOSIT_RES_ALIASES[rawRes]) rawRes = DEPOSIT_RES_ALIASES[rawRes];

        if (isDepositRefill && rawRes) {
            var depTag = getDepositCompositeIcon(rawRes, size);
            if (depTag) {
                _iconCache[cacheKey] = depTag;
                return depTag;
            }
        }

        var candidates = [];
        if (isDepositRefill) {            if (rawRes && DEPOSIT_ICON_MAP[rawRes]) {
            var depCandidates = DEPOSIT_ICON_MAP[rawRes];
            for (var dc = 0; dc < depCandidates.length; dc++) {
                if (candidates.indexOf(depCandidates[dc]) === -1) candidates.push(depCandidates[dc]);
            }
        }
            if (rawRes) {
                if (candidates.indexOf('FillDeposit_' + rawRes) === -1) candidates.push('FillDeposit_' + rawRes);
                if (candidates.indexOf(rawRes) === -1) candidates.push(rawRes);
                if (candidates.indexOf('Deposit' + rawRes) === -1) candidates.push('Deposit' + rawRes);
                if (candidates.indexOf('deposit_' + rawRes.toLowerCase()) === -1) candidates.push('deposit_' + rawRes.toLowerCase());
            }
            if (candidates.indexOf('buff_fill_deposit') === -1) candidates.push('buff_fill_deposit');
            if (candidates.indexOf('FillDeposit') === -1) candidates.push('FillDeposit');
            if (candidates.indexOf('buff_fill_deposit_iron') === -1) candidates.push('buff_fill_deposit_iron');
            if (candidates.indexOf('AddResource') === -1) candidates.push('AddResource');
            if (candidates.indexOf(name) === -1) candidates.push(name);
        } else {
            candidates.push(name);
        }

        var itemInfo = null;
        try {
            if (typeof GameDataSource !== 'undefined' && GameDataSource.getItemInfo) {
                itemInfo = GameDataSource.getItemInfo(name);
            }
        } catch (eInfo) {}

        if (itemInfo) {
            if (itemInfo.buffName && candidates.indexOf(itemInfo.buffName) === -1) candidates.push(itemInfo.buffName);
            if (itemInfo.resourceName && candidates.indexOf(itemInfo.resourceName) === -1) candidates.push(itemInfo.resourceName);
            if (itemInfo.iconName && candidates.indexOf(itemInfo.iconName) === -1) candidates.push(itemInfo.iconName);
        }

        var tag = '';
        for (var c = 0; c < candidates.length && !tag; c++) {
            tag = tryLoadSingleIcon(candidates[c], size);
        }

        // Star Menu live icon data if present in inventory (cached lookup)
        if (!tag && typeof game !== 'undefined' && game.gi) {
            var sMap = getStarBuffIconMap();
            for (var sc = 0; sc < candidates.length && !tag; sc++) {
                var sData = sMap[candidates[sc]];
                if (sData) {
                    if ($.isArray(sData) && sData.length >= 2 && typeof getImageByModule === 'function') {
                        try { tag = getImageByModule(sData[0], sData[1], size, size); } catch (eSm1) {}
                    } else {
                        try { tag = safeGetImage(sData, size); } catch (eSm2) {}
                    }
                }
            }
        }

        // Dedicated deposit fallback SVG ensuring an icon ALWAYS appears
        if (!tag && isDepositRefill) {
            tag = getDepositFallbackSvg(size);
        }

        if (!tag) {
            tag = '<span style="display:inline-block;width:' + size + ';height:' + size + ';background:rgba(212,163,75,0.15);border:1px dashed #7c5828;border-radius:4px;line-height:' + size + ';text-align:center;font-size:10px;color:#d4a34b;">?</span>';
        }

        _iconCache[cacheKey] = tag;
        return tag;
    }

    function formatStockBadge(num) {
        if (!num) return '';
        var n = typeof num === 'number' ? num : parseInt(String(num).replace(/[^\d]/g, ''), 10);
        if (!n || isNaN(n) || n <= 0) return '';
        // Always floor (never overstate stock). One decimal while value < 10 units:
        // 1 500 -> 1.5k, 999 999 -> 999k, 2 995 000 -> 2.9M, 12 400 000 -> 12M
        function cut(v, div, suffix) {
            var tenths = Math.floor(v / (div / 10));
            var s = tenths < 100 ? String(tenths / 10) : String(Math.floor(tenths / 10));
            return s + suffix;
        }
        if (n >= 1000000000) return cut(n, 1000000000, 'B');
        if (n >= 1000000)    return cut(n, 1000000, 'M');
        if (n >= 1000)       return cut(n, 1000, 'k');
        return String(n);
    }

    function formatExactNumber(n) {
        return String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    }

    function escAttr(s) {
        return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function getCachedIconTag(name, type, size) {
        if (!name || typeof name !== 'string') return '';
        if (name === 'Adventure_Gunpowder') type = 'adventure';
        else if (name === 'Gunpowder') type = type === 'adventure' ? 'adventure' : 'resource';
        return _iconCache[name + '_' + (type || '') + '_' + size] || '';
    }

    function formatFraction(input) {
        var n = parseInt(input, 10);
        return (n >= 1 && n <= 4) ? (n + '/4') : String(input);
    }

    // Loca label without its own trailing colon (callers add their own).
    function lbl(t) {
        t = String(t === undefined || t === null ? '' : t);
        while (t.length && (t.charAt(t.length - 1) === ':' || t.charAt(t.length - 1) === ' ')) t = t.slice(0, -1);
        return t;
    }

    // ─── Design Kit (Buff Manager look) ───────────────────────────────────────
    // Game textures for buttons, the client's native checkbox bitmaps, window
    // icons and own tooltips (the HTML layer shows no native ones). Everything is
    // scoped to the trader windows, which carry the .st-ui class.

    var Design = (function () {
        var STYLE_ID = 'FT_TraderSettlersStyle';
        var ICONS_ID = 'FT_TraderSettlersIcons';
        var P = '.st-ui ';
        var M = '#FT_FriendTraderModal ';
        var K = '#FT_ItemPickerModal ';
        var F = 'font-family:Arial,Helvetica,sans-serif;';
        var _uri = {}, _icls = {}, _icss = [], _iseq = 0, _flushTimer = null;
        var _tip = null;

        function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

        function safe(fn, d) {
            try { var v = fn(); return (v === undefined || v === null) ? d : v; } catch (e) { return d; }
        }

        /* Game images -> CSS classes (each bitmap is encoded only once) */

        function bdValid(b) {
            return !!b && Number(safe(function () { return b.width; }, 0)) > 1 &&
                Number(safe(function () { return b.height; }, 0)) > 1;
        }

        function bdAsset(name) {
            return safe(function () { return assets.GetBitmapData(name); }, null);
        }

        function bdClass(qname) {
            return safe(function () {
                var C = swmmo.getDefinitionByName(qname);
                var o = C ? new C() : null;
                return o ? o.bitmapData : null;
            }, null);
        }

        function uriOf(key, getter) {
            if (own(_uri, key)) return _uri[key];
            var u = null;
            try {
                var b = getter();
                if (bdValid(b)) {
                    var w = Number(b.width), h = Number(b.height);
                    var html = String(utils.getImage(b, w + 'px', h + 'px') || '');
                    var i = html.indexOf('src="data:image/png;base64,');
                    var j = i === -1 ? -1 : html.indexOf('"', i + 5);
                    if (j > i) u = { src: html.substring(i + 5, j), w: w, h: h };
                }
            } catch (e) {}
            _uri[key] = u;
            return u;
        }

        function assetUri(name) {
            return uriOf('a:' + name, function () { return bdAsset(name); });
        }

        function has(name) { return !!(name && assetUri(name)); }

        function flushIcons() {
            if (_flushTimer) { clearTimeout(_flushTimer); _flushTimer = null; }
            if (!_icss.length) return;
            try {
                var el = document.getElementById(ICONS_ID);
                if (!el) {
                    el = document.createElement('style');
                    el.type = 'text/css';
                    el.id = ICONS_ID;
                    (document.head || document.getElementsByTagName('head')[0]).appendChild(el);
                }
                el.appendChild(document.createTextNode(_icss.join(' ') + ' '));
            } catch (e) {}
            _icss = [];
        }

        // CSS class that draws the game bitmap fitted into a w x h box ('' when missing).
        function icCls(name, w, h) {
            var k = name + '|' + w + '|' + h;
            if (own(_icls, k)) return _icls[k];
            var u = name ? assetUri(name) : null, c = '';
            if (u) {
                c = 'stI' + (++_iseq);
                var sc = Math.min(w / u.w, h / u.h, 1.5),
                    bw = Math.max(1, Math.round(u.w * sc)),
                    bh = Math.max(1, Math.round(u.h * sc));
                _icss.push(P + '.' + c + '{width:' + w + 'px;height:' + h + 'px;background-image:url(' + u.src +
                    ');-webkit-background-size:' + bw + 'px ' + bh + 'px;background-size:' + bw + 'px ' + bh + 'px}');
                if (!_flushTimer) _flushTimer = setTimeout(flushIcons, 0);
            }
            _icls[k] = c;
            return c;
        }

        function firstCls(names, w, h) {
            var list = (typeof names === 'string') ? [names] : (names || []), c = '';
            for (var i = 0; i < list.length && !c; i++) c = icCls(list[i], w, h);
            return c;
        }

        // Icon of the first available bitmap; '' when none of them exists.
        function icon(names, w, h, extra) {
            var c = firstCls(names, w, h);
            return c ? '<i class="st-i ' + c + (extra ? ' ' + extra : '') + '"></i>' : '';
        }

        // Same, but keeps an empty w x h box when no bitmap exists.
        function ic(names, w, h, extra) {
            var c = firstCls(names, w, h);
            return '<i class="st-i' + (c ? ' ' + c : '') + (extra ? ' ' + extra : '') + '"' +
                (c ? '' : ' style="width:' + w + 'px;height:' + h + 'px"') + '></i>';
        }

        function btn(cls, icons, w, h, label, tip, extra, attrs) {
            return '<button type="button" class="st-btn' + (cls ? ' ' + cls : '') + '"' +
                (tip ? ' title="' + escAttr(tip) + '"' : '') + (attrs ? ' ' + attrs : '') + '>' +
                icon(icons, w, h) + (label ? '<span>' + escAttr(label) + '</span>' : '') + (extra || '') + '</button>';
        }

        /* Styles */

        function btnBg(kind) {
            return 'background-image:url(images/btn_' + kind + '_left.png),url(images/btn_' + kind + '_right.png),url(images/btn_' + kind + '_middle.png);';
        }

        function radius(r) {
            return '-webkit-border-radius:' + r + ';border-radius:' + r + ';';
        }

        function shadow(s) {
            return '-webkit-box-shadow:' + s + ';box-shadow:' + s + ';';
        }

        function scrollbars(list) {
            var a = [], b = [], c = [], d = [];
            for (var i = 0; i < list.length; i++) {
                a.push(list[i] + '::-webkit-scrollbar');
                b.push(list[i] + '::-webkit-scrollbar-track');
                c.push(list[i] + '::-webkit-scrollbar-thumb');
                d.push(list[i] + '::-webkit-scrollbar-thumb:hover');
            }
            return [
                a.join(',') + '{width:10px}',
                b.join(',') + '{background-color:#2A231B}',
                c.join(',') + '{background-color:#8B6B3E;border:2px solid #2A231B;' + radius('5px') + '}',
                d.join(',') + '{background-color:#A8844C}'
            ];
        }

        function rules() {
            var PANEL = 'background-color:rgba(0,0,0,.22);border:1px solid #6B5634;' + radius('4px');
            var G = P + '.st-grid ';
            var T = G + '.FT_Trades ';
            var R = [
                /* window */
                M + '.modal-dialog{width:900px;margin-top:50px!important}',
                '@media (max-width:919px){' + M + '.modal-dialog{width:auto;margin:50px 10px 10px!important}}',
                P + '.modal-content{' + F + 'font-size:13px;color:#F1E6CC}',
                P + '.st-i{display:inline-block;vertical-align:middle;font-style:normal;background-repeat:no-repeat;background-position:center center}',

                /* header */
                P + '.modal-header{position:relative;min-height:56px;padding:11px 84px 11px 18px;white-space:nowrap;' +
                    '-webkit-user-select:none;user-select:none}',
                '.st-ui.floating-modal-minimized .modal-header{min-height:56px;padding:11px 84px 11px 18px}',
                P + '.modal-title{display:inline-block;max-width:100%;margin-top:20px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:top;' +
                    F + 'font-size:17px;font-weight:bold;line-height:34px;color:#F6E7C1;text-shadow:0 1px 2px #000}',
                P + '.modal-title .st-ti{vertical-align:top;margin:0 8px 0 -4px}',
                P + '.st-tag{display:inline-block;vertical-align:top;max-width:260px;height:22px;margin:6px 0 0 10px;padding:0 10px 0 5px;' +
                    'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:default;' + F + 'font-size:12px;font-weight:bold;' +
                    'line-height:20px;color:#3B2A14;text-shadow:none;background-color:#E9D9AE;border:1px solid #8C6A3C;' + radius('11px') + '}',
                P + '.st-tag .st-i{vertical-align:top;margin:1px 4px 0 0}',
                P + '.st-x{position:absolute;z-index:3;right:10px;top:3px;width:25px;height:23px;margin:0;padding:0;border:0;outline:none;' +
                    'cursor:pointer;-webkit-appearance:none;background-color:transparent;background-repeat:no-repeat;background-position:center center}',

                /* body / footer */
                M + '.modal-body{height:auto;max-height:none;overflow:visible;padding:8px 16px 4px;color:#F1E6CC;' + F + 'font-size:13px;line-height:18px}',
                M + '.modal-body .container-fluid{height:auto;overflow:visible;padding:0}',
                P + '.modal-body b{color:#FFE7A8}',
                M + '.modal-footer{padding:12px 18px 16px;text-align:left;white-space:nowrap}',
                P + '.st-fl{float:left}',
                P + '.st-frt{float:right}',
                P + '.st-fl .st-btn{margin:0 6px 0 0}',
                P + '.st-frt .st-btn{margin:0 0 0 6px}',

                /* buttons: game textures, no Bootstrap .btn involved */
                P + '.st-btn{position:relative;display:inline-block;vertical-align:middle;height:32px;margin:0;padding:0 14px;border:0;outline:none;' +
                    '-webkit-appearance:none;cursor:pointer;white-space:nowrap;text-align:center;text-decoration:none;' + F +
                    'font-size:13px;font-weight:bold;line-height:32px;color:#2B1D0E;text-shadow:0 1px 0 rgba(255,240,200,.45);' +
                    'background-color:transparent;' + btnBg('normal') + 'background-repeat:no-repeat,no-repeat,repeat-x;' +
                    'background-position:left top,right top,left top;' +
                    '-webkit-background-size:auto 100%,auto 100%,100% 100%;background-size:auto 100%,auto 100%,100% 100%;' +
                    '-webkit-background-origin:border-box,border-box,content-box;background-origin:border-box,border-box,content-box;' +
                    '-webkit-background-clip:border-box,border-box,content-box;background-clip:border-box,border-box,content-box;' +
                    shadow('none') + '-webkit-user-select:none;user-select:none}',
                P + '.st-btn:hover,' + P + '.st-btn.st-act,' + P + '.st-btn.active{' + btnBg('hover') + '}',
                P + '.st-btn.st-act,' + P + '.st-btn.active{' + shadow('0 0 6px rgba(255,205,90,.6)') + '}',
                P + '.st-btn:active{top:1px}',
                P + '.st-btn[disabled],' + P + '.st-btn[disabled]:hover,' + P + '.st-btn[disabled]:active{top:0;cursor:default;color:#5E5E5E;' +
                    'text-shadow:none;' + shadow('none') + btnBg('disabled') + '}',
                P + '.st-btn[disabled] .st-i,' + P + '.st-btn[disabled] img{opacity:.45}',
                P + '.st-btn .st-i{margin:-2px 0 0}',
                P + '.st-btn .st-i+span{margin-left:6px}',
                P + '.st-btn img{display:inline-block;vertical-align:middle;margin-top:-2px;pointer-events:none}',
                P + '.st-sm{height:26px;padding:0 10px;font-size:12px;line-height:26px}',
                P + '.st-icon{padding:0 7px}',
                P + '.st-btn.st-icon{display:-webkit-inline-box!important;-webkit-box-align:center;-webkit-box-pack:center}',
                P + '.st-btn.st-icon > *{margin:0!important;vertical-align:top}',
                P + '.st-badge{display:inline-block;vertical-align:middle;min-width:12px;height:18px;margin:-2px -4px 0 7px;padding:0 4px;' +
                    F + 'font-size:11px;font-weight:bold;line-height:16px;text-align:center;color:#FFF3D6;text-shadow:none;' +
                    'background-color:#8E3B1E;border:1px solid #5A2210;' + radius('9px') + '}',
                P + '.st-btn[disabled] .st-badge{color:#EDEDED;background-color:#8A8A8A;border-color:#6A6A6A}',

                /* info bar: slot status on the left, switches on the right */
                P + '.st-info{height:32px;margin:0 0 8px;padding:0 3px;line-height:30px;white-space:nowrap;' + PANEL + '}',
                P + '.st-infol{overflow:hidden;white-space:nowrap}',
                P + '.st-it{display:inline-block;vertical-align:top;margin-right:18px}',
                P + '.st-it .st-i{margin:-3px 6px 0 0}',
                P + '.st-tools{float:right;height:30px;white-space:nowrap}',
                P + '.st-tools .st-btn{vertical-align:top;margin:2px 0 0 5px}',
                P + '.st-infol .st-segs{margin:2px 16px 0 0}',
                P + '.st-segs{display:inline-block;vertical-align:top;margin:2px 0 0;white-space:nowrap;font-size:0;line-height:0}',
                P + '.st-seg{display:inline-block;vertical-align:top;height:26px;margin:0;padding:0 10px;cursor:pointer;white-space:nowrap;' + F +
                    'font-size:12px;font-weight:bold;line-height:24px;color:#E9DDBF;background-color:rgba(0,0,0,.3);' +
                    'border:1px solid #6B5634;border-left-width:0;-webkit-user-select:none;user-select:none}',
                P + '.st-seg.st-first{border-left-width:1px;-webkit-border-top-left-radius:13px;-webkit-border-bottom-left-radius:13px;' +
                    'border-top-left-radius:13px;border-bottom-left-radius:13px}',
                P + '.st-seg.st-last{-webkit-border-top-right-radius:13px;-webkit-border-bottom-right-radius:13px;' +
                    'border-top-right-radius:13px;border-bottom-right-radius:13px}',
                P + '.st-seg:hover{color:#FFF1CF;background-color:rgba(255,220,150,.12)}',
                P + '.st-seg.st-act,' + P + '.st-seg.st-act:hover{color:#2B1D0E;background-color:#E2C27A;cursor:default}',
                P + '.st-seg .st-i{margin:-2px 5px 0 -3px}',
                P + '.st-good,' + P + '.modal-body .st-good{color:#A6DC74}',
                P + '.st-warn,' + P + '.modal-body .st-warn{color:#FFC66B}',
                P + '.st-bad,' + P + '.modal-body .st-bad{color:#FF8A6A}',
                P + '.st-dim,' + P + '.modal-body .st-dim{color:#A89A80}',
                P + '.st-ghead .st-check .st-check-text{color:#2B1D0E;text-shadow:0 1px 0 rgba(255,245,215,.4)}',
                P + '.st-ghead .st-check:hover .st-check-text,' + P + '.st-ghead .st-check input:checked ~ .st-check-text{color:#000}',
                P + '.st-set{margin:0 0 8px;padding:6px 10px 2px;overflow:hidden;white-space:nowrap;' + PANEL + '}',
                P + '.st-sg{float:left;margin:0 26px 4px 0;white-space:nowrap}',
                P + '.st-sl{display:inline-block;vertical-align:top;margin-right:8px;font-weight:bold;line-height:26px;color:#F6E7C1}',
                P + '.st-set .st-segs{margin:0}',

                /* trade table: header, input row, scrollable list */
                P + '.st-grid{margin:0 0 6px;background-color:rgba(0,0,0,.2);border:1px solid #5A4527;' + radius('4px') + '}',
                G + '.row{margin:0;padding:0;white-space:nowrap}',
                G + '.row > div{float:none;display:inline-block;vertical-align:top;padding:0 6px;min-height:1px}',
                P + '.st-ghead{background-color:#B2A589;-webkit-border-top-left-radius:3px;-webkit-border-top-right-radius:3px;' +
                    'border-top-left-radius:3px;border-top-right-radius:3px}',
                P + '.st-ghead > .row{background-color:#B2A589;-webkit-border-top-left-radius:3px;-webkit-border-top-right-radius:3px;' +
                    'border-top-left-radius:3px;border-top-right-radius:3px}',
                P + '.st-ghead > .row > .tblHeader{height:26px;padding:0 6px;border:0;background-color:#B2A589;' +
                    '-webkit-border-radius:0!important;border-radius:0!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;' +
                    F + 'font-size:12px;font-weight:bold;line-height:26px;color:#2B1D0E;text-shadow:0 1px 0 rgba(255,245,215,.4)}',
                P + '.st-ghead > .row > .tblHeader:first-child{-webkit-border-top-left-radius:3px!important;border-top-left-radius:3px!important}',
                P + '.st-ghead > .row > .tblHeader:last-child{-webkit-border-top-right-radius:3px!important;border-top-right-radius:3px!important}',
                G + '.FT_AddRowContainer .row{min-height:36px;padding:4px 0;background-color:rgba(0,0,0,.28);border-bottom:1px solid #6B5634}',
                G + '.FT_AddRowContainer .row,' + G + '.FT_AddRowContainer .row > div{overflow:visible}',
                G + '.FT_AddRowContainer .row > div{line-height:28px;white-space:nowrap}',
                G + '.FT_AddRowContainer .row{white-space:nowrap}',
                G + '.FT_AddRowContainer .row > div{float:none;display:inline-block;vertical-align:middle}',
                G + '.FT_Trades{overflow-x:hidden;overflow-y:auto;max-height:400px}',
                T + '.row{min-height:32px;border-top:1px solid rgba(0,0,0,.25)}',
                T + '.row:first-child{border-top:0}',
                T + '.row:nth-child(even){background-color:rgba(0,0,0,.14)}',
                T + '.row:hover{background-color:rgba(255,222,140,.28);' + shadow('inset 0 0 0 1px rgba(255,214,120,.65)') + '}',
                T + '.row.st-sel{background-color:rgba(217,164,65,.30);' + shadow('inset 3px 0 0 #E2B04A') + '}',
                T + '.row.st-sel:hover{background-color:rgba(230,180,80,.40);' + shadow('inset 3px 0 0 #E2B04A, inset 0 0 0 1px rgba(255,214,120,.75)') + '}',
                T + '.row.ui-sortable-helper{background-color:#3A2B1A;' + shadow('0 2px 8px rgba(0,0,0,.6)') + '}',
                T + '.row > div{height:32px;line-height:32px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;' + F + 'font-size:13px}',
                P + '.st-res img,' + P + '.st-res .st-i,' + P + '.st-res .ft-dep-icon{vertical-align:middle}',
                P + '.st-res b{margin-left:6px;font-weight:bold;color:#F6E7C1}',
                P + '.st-rn{margin-left:6px;font-size:12px;color:#CDBF9E}',
                P + '.st-tv{font-size:12px;font-weight:bold;color:#E9DDBF}',
                P + '.st-acts{white-space:nowrap}',
                P + '.st-acts .st-btn{vertical-align:middle;margin:0 8px 0 0}',
                P + '.st-acts .st-check{margin:0 8px 0 0}',
                P + '.st-ico-btn{position:relative;display:inline-block;display:-webkit-inline-box;-webkit-box-align:center;-webkit-box-pack:center;' +
                    'vertical-align:middle;width:28px;height:26px;cursor:pointer;opacity:.85}',
                P + '.st-ico-btn:hover{opacity:1}',
                P + '.st-ico-btn:active{top:1px}',
                P + '.st-ico-btn > *{margin:0;vertical-align:top;pointer-events:none}',
                P + '.st-acts .st-ico-btn{margin:0 6px 0 0}',
                P + '.st-del{display:inline-block;vertical-align:middle;width:25px;height:23px;margin-top:-2px;cursor:pointer;opacity:.85;' +
                    'background-repeat:no-repeat;background-position:center center;-webkit-background-size:20px 18px;background-size:20px 18px}',
                P + '.st-del:hover{opacity:1}',
                P + '.st-del img{display:block;margin:2px auto 0;max-width:20px;max-height:20px;pointer-events:none}',

                /* checkboxes: layout here, textures in checkboxRules() */
                P + '.st-check{position:relative;display:inline-block;vertical-align:middle;margin:0;padding:0;cursor:pointer;white-space:nowrap;' +
                    'font-weight:normal;line-height:19px;-webkit-user-select:none;user-select:none}',
                P + '.st-check input[type=checkbox]{position:absolute;left:0;top:0;width:1px;height:1px;margin:0;padding:0;opacity:0;overflow:hidden}',
                P + '.st-check .st-check-box{position:relative;display:inline-block;vertical-align:middle;cursor:pointer;' +
                    'background-repeat:no-repeat;background-position:0 0}',
                P + '.st-check .st-check-text{display:inline-block;vertical-align:middle;margin-left:6px;' + F +
                    'font-size:12px;font-weight:bold;color:#E9DDBF;white-space:nowrap;text-shadow:0 1px 1px #000}',
                P + '.st-check:hover .st-check-text{color:#FFF1CF}',
                P + '.st-check input:checked ~ .st-check-text{color:#FFE7A8}',
                P + '.st-check input:disabled ~ .st-check-text{opacity:.45}',
                P + '.st-check-pill{height:26px;line-height:26px;margin-left:14px}',
                P + '.st-check-pill .st-check-box{margin-top:-2px}',

                /* inputs */
                M + 'input[type="number"],' + M + 'input[type="text"]:not(.st-select-search),' + M + '.form-control{' +
                    'color-scheme:dark!important;background-color:#1a1209!important;' +
                    'background-image:-webkit-linear-gradient(top,#22160c 0%,#150d06 100%)!important;' +
                    'background-image:linear-gradient(180deg,#22160c 0%,#150d06 100%)!important;' +
                    'color:#f7e2be!important;border:1px solid #7c5828!important;' + radius('4px') +
                    shadow('inset 0 1px 3px rgba(0,0,0,0.8)') + 'padding:2px 6px!important;height:26px!important;' +
                    'font-size:12px!important;font-weight:600!important;display:inline-block!important;vertical-align:middle!important}',
                M + 'input:focus{border-color:#d4a34b!important;' +
                    shadow('0 0 6px rgba(212,163,75,0.7),inset 0 1px 3px rgba(0,0,0,0.8)') + 'outline:none!important}',

                /* custom settlers dropdown */
                P + '.st-select-wrapper{position:relative!important;display:inline-block!important;vertical-align:middle!important;box-sizing:border-box!important}',
                P + '.st-select-trigger{display:block!important;width:100%!important;height:26px!important;line-height:20px!important;' +
                    'padding:2px 20px 2px 7px!important;background-color:#1a1209!important;' +
                    'background-image:-webkit-linear-gradient(top,#22160c 0%,#150d06 100%)!important;' +
                    'background-image:linear-gradient(180deg,#22160c 0%,#150d06 100%)!important;' +
                    'color:#f7e2be!important;border:1px solid #7c5828!important;' + radius('4px') +
                    shadow('inset 0 1px 3px rgba(0,0,0,0.8)') + 'cursor:pointer!important;-webkit-user-select:none!important;user-select:none!important;' +
                    'font-size:12px!important;font-weight:600!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;' +
                    'position:relative!important;box-sizing:border-box!important}',
                P + '.st-select-trigger:hover,' + P + '.st-select-trigger:focus{border-color:#d4a34b!important;' +
                    shadow('0 0 6px rgba(212,163,75,0.7),inset 0 1px 3px rgba(0,0,0,0.8)') + '}',
                P + '.st-select-label{display:inline-block!important;vertical-align:middle!important;overflow:hidden!important;' +
                    'text-overflow:ellipsis!important;white-space:nowrap!important;max-width:85%!important;color:#f7e2be!important}',
                P + '.st-select-arrow{position:absolute!important;right:6px!important;top:50%!important;margin-top:-6px!important;font-size:8px!important;' +
                    'color:#d4a34b!important;pointer-events:none!important;line-height:12px!important;-webkit-user-select:none!important;user-select:none!important}',
                P + '.st-select-menu{display:none;position:absolute!important;top:100%!important;left:0!important;right:0!important;z-index:1070!important;' +
                    'margin-top:2px!important;overflow-y:auto!important;overflow-x:hidden!important;background-color:#1a1209!important;' +
                    'background-image:none!important;border:1px solid #7c5828!important;' + radius('4px') +
                    shadow('0 3px 6px rgba(0,0,0,0.8)') + 'padding:2px 0!important;box-sizing:border-box!important}',
                P + '.st-res-menu{right:auto!important;width:270px!important}',
                P + '.st-select-search-wrap{position:-webkit-sticky;position:sticky;top:0;z-index:2;padding:4px 6px!important;' +
                    'background:#1a1209!important;border-bottom:1px solid #5a3d1c!important}',
                M + 'input.st-select-search{display:block!important;width:100%!important;height:24px!important;box-sizing:border-box!important;' +
                    'padding:2px 7px!important;background:#0e0904!important;color:#f7e2be!important;border:1px solid #7c5828!important;' +
                    radius('3px') + 'font-size:12px!important;outline:none!important;' + shadow('inset 0 1px 2px rgba(0,0,0,0.9)') + '}',
                M + 'input.st-select-search:focus{border-color:#d4a34b!important;' +
                    shadow('0 0 5px rgba(212,163,75,0.6),inset 0 1px 2px rgba(0,0,0,0.9)') + '}',
                P + '.st-select-group{padding:6px 8px 3px 8px!important;font-size:11px!important;font-weight:bold!important;color:#d4a34b!important;' +
                    'text-transform:uppercase;letter-spacing:.5px;border-top:1px solid rgba(124,88,40,0.5)!important;cursor:default!important;' +
                    '-webkit-user-select:none!important;user-select:none!important}',
                P + '.st-select-option{padding:4px 8px!important;font-size:12px!important;font-weight:600!important;color:#f7e2be!important;' +
                    'cursor:pointer!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;' +
                    '-webkit-user-select:none!important;user-select:none!important;-webkit-transition:background .12s,color .12s;transition:background .12s,color .12s}',
                P + '.st-select-option:hover{background-color:rgba(212,163,75,0.35)!important;color:#fff!important}',
                P + '.st-select-option.selected{background-color:#5a3d1c!important;color:#ffd88a!important;font-weight:bold!important}',

                /* item picker modal, search pill, chips, tile matrix, footer */
                '#FT_ItemPickerModal{z-index:1060!important}',
                K + '.modal-dialog{width:630px!important;max-width:95vw!important;margin:30px auto!important}',
                K + '.modal-content{border:none!important;' + shadow('none') + 'background:transparent!important}',
                K + '.modal-body{height:auto!important;max-height:80vh!important;overflow:visible!important;padding:6px 22px!important}',
                K + '.modal-footer{padding:10px 22px 18px 22px!important;margin-top:0!important;border-top:0!important;text-align:right!important}',
                K + '.modal-footer .st-btn{margin:0 0 0 6px}',
                K + '#FT_ItemPickerModal_PreviewBar{max-width:300px!important}',
                K + '#FT_ItemPickerModal_PreviewName{max-width:250px!important}',
                P + '.st-picker-search-bar{display:table!important;width:100%!important;table-layout:auto!important;margin-bottom:8px!important}',
                P + '.st-psb-search{display:table-cell!important;width:100%!important;vertical-align:middle!important;padding-right:10px!important}',
                P + '.st-psb-toggles{display:table-cell!important;vertical-align:middle!important;white-space:nowrap!important}',
                P + '.st-search{position:relative;display:block}',
                P + '.st-search .st-i{position:absolute;z-index:1;left:7px;top:4px}',
                P + '.st-search input{display:block;width:100%;height:26px;margin:0;padding:0 10px 0 29px;-webkit-box-sizing:border-box;box-sizing:border-box;' +
                    F + 'font-size:12px;line-height:normal;color:#2B1D0E;background-color:#F4E6C3;border:1px solid #8C6A3C;outline:none;' +
                    '-webkit-appearance:none;' + radius('13px') + shadow('inset 0 1px 2px rgba(0,0,0,.35)') + '}',
                P + '.st-search input:focus{border-color:#D9A441}',
                P + '.st-search input::-webkit-input-placeholder{color:#8C7A5A}',
                P + '.st-picker-tabs{margin:0 0 6px;padding:0;white-space:normal;overflow:hidden}',
                P + '.st-picker-tab{display:inline-block;vertical-align:top;height:26px;margin:2px 5px 2px 0;padding:0 10px;cursor:pointer;white-space:nowrap;' +
                    F + 'font-size:12px;font-weight:bold;line-height:24px;color:#E9DDBF;background-color:rgba(0,0,0,.25);' +
                    'border:1px solid #6B5634;' + radius('13px') + '-webkit-user-select:none;user-select:none}',
                P + '.st-picker-tab:hover{color:#FFF1CF;border-color:#D9A441}',
                P + '.st-picker-tab.active,' + P + '.st-picker-tab.active:hover{color:#2B1D0E;background-color:#E2C27A;border-color:#F3DDA0;cursor:default}',
                P + '.st-picker-grid{display:block!important;text-align:left!important;height:360px!important;max-height:360px!important;' +
                    'overflow-y:auto!important;overflow-x:hidden!important;padding:6px!important;margin:0!important;' +
                    'background:rgba(0,0,0,0.3)!important;border:1px solid #7c5828!important;' + radius('4px') + 'box-sizing:border-box!important}',
                P + '.st-item-tile{display:inline-block!important;vertical-align:top!important;width:86px!important;height:42px!important;' +
                    'margin:2px!important;background-color:#836641!important;' +
                    'background-image:-webkit-linear-gradient(top,#91754f 0%,#755734 100%)!important;' +
                    'background-image:linear-gradient(180deg,#91754f 0%,#755734 100%)!important;' +
                    'border-top:1px solid #a88d66!important;border-left:1px solid #a88d66!important;' +
                    'border-right:1px solid #48341e!important;border-bottom:1px solid #48341e!important;' + radius('2px') +
                    'position:relative!important;cursor:pointer!important;text-align:left!important;' +
                    shadow('0 1px 2px rgba(0,0,0,0.5),inset 1px 1px 0 rgba(255,255,255,0.18),inset -1px -1px 0 rgba(0,0,0,0.3)') +
                    'box-sizing:border-box!important;padding:0!important;overflow:hidden!important;-webkit-user-select:none!important;user-select:none!important}',
                P + '.st-item-tile.st-hidden{display:none!important}',
                P + '.st-item-tile:hover{border:1px solid #ffd88a!important;' +
                    shadow('0 0 6px rgba(255,216,138,0.85),inset 1px 1px 0 rgba(255,255,255,0.25)') + 'z-index:5!important}',
                P + '.st-item-tile.selected{border:2px solid #ffd88a!important;' +
                    shadow('0 0 8px rgba(255,216,138,0.95),inset 0 0 4px rgba(255,216,138,0.4)') +
                    'background-image:-webkit-linear-gradient(top,#9f835b 0%,#856642 100%)!important;' +
                    'background-image:linear-gradient(180deg,#9f835b 0%,#856642 100%)!important;z-index:6!important}',
                P + '.st-tile-icon-box{position:absolute!important;left:3px!important;top:0!important;bottom:0!important;width:38px!important;height:42px!important;' +
                    'margin:0!important;padding:0!important;overflow:visible!important;pointer-events:none!important;text-align:center!important}',
                P + '.st-tile-icon-box img,' + P + '.st-tile-icon-box svg,' + P + '.st-tile-icon-box span{' +
                    'position:absolute!important;top:0!important;bottom:0!important;left:0!important;right:0!important;margin:auto!important;' +
                    'max-width:32px!important;max-height:32px!important;width:auto!important;height:auto!important;display:block!important;' +
                    'object-fit:contain!important;image-rendering:-webkit-optimize-contrast!important;image-rendering:crisp-edges!important;pointer-events:none!important}',
                P + '.ft-dep-icon{position:relative!important;display:inline-block!important;vertical-align:middle;overflow:visible!important}',
                P + '.st-tile-icon-box > .ft-dep-icon{position:absolute!important;top:0!important;bottom:0!important;left:0!important;right:0!important;margin:auto!important}',
                P + '.ft-dep-icon > .ft-dep-layer{position:absolute!important;top:0!important;left:0!important;right:0!important;bottom:0!important}',
                P + '.ft-dep-icon > .ft-dep-layer > img{position:absolute!important;top:0!important;bottom:0!important;left:0!important;right:0!important;margin:auto!important;width:auto!important;height:auto!important}',
                P + '.ft-dep-icon > .ft-dep-bg > img{max-width:100%!important;max-height:100%!important}',
                P + '.ft-dep-icon > .ft-dep-fg > img{max-width:68%!important;max-height:68%!important}',
                K + '#FT_ItemPickerModal_PreviewIcon{position:relative!important}',
                K + '#FT_ItemPickerModal_PreviewIcon img,' + K + '#FT_ItemPickerModal_PreviewIcon svg{' +
                    'position:absolute!important;top:0!important;bottom:0!important;left:0!important;right:0!important;margin:auto!important;max-width:32px!important;max-height:32px!important}',
                P + '.st-tile-stock{position:absolute!important;right:5px!important;top:0!important;bottom:0!important;left:45px!important;' +
                    'line-height:42px!important;text-align:right!important;color:#1a140d!important;font-size:11px!important;font-weight:bold!important;' +
                    'text-shadow:0 1px 0 rgba(255,255,255,0.3)!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:clip!important;pointer-events:none!important}',

                /* tooltip */
                P + '.st-tip{position:absolute;z-index:3000;display:none;max-width:320px;padding:5px 8px;white-space:pre-line;text-align:left;' +
                    'pointer-events:none;' + F + 'font-size:12px;font-weight:normal;line-height:16px;color:#2B1D0E;text-shadow:none;' +
                    'background-color:#F4E6C3;border:1px solid #6B4A2B;' + radius('4px') + shadow('0 2px 6px rgba(0,0,0,.5)') + '}'
            ];
            return R.concat(scrollbars([G + '.FT_Trades', P + '.st-picker-grid', P + '.st-select-menu']));
        }

        // Native checkbox textures of the game client (StandardCheckBox), with fallbacks.
        function checkboxRules() {
            var R = [], B = P + '.st-check .st-check-box', IN = P + '.st-check input';
            var off = uriOf('cb:off', function () {
                var b = bdClass('GUI.Components::StandardCheckBox_icon_normal');
                return bdValid(b) ? b : bdAsset('RadioButtonInactive');
            });
            var offH = uriOf('cb:offH', function () { return bdClass('GUI.Components::StandardCheckBox_iconInactiveMouseOver'); });
            var on = uriOf('cb:on', function () { return bdClass('GUI.Components::StandardCheckBox_iconActive'); });
            var onH = uriOf('cb:onH', function () { return bdClass('GUI.Components::StandardCheckBox_iconActiveMouseOver'); });
            var mark = assetUri('CheckMarkYellow');
            var HOV = P + '.st-check:hover input:not(:checked):not(:disabled) + .st-check-box,' +
                P + '.st-grid .row:hover input:not(:checked):not(:disabled) + .st-check-box';
            var ON = IN + ':checked + .st-check-box';
            var ONH = P + '.st-check:hover input:checked:not(:disabled) + .st-check-box,' +
                P + '.st-grid .row:hover input:checked:not(:disabled) + .st-check-box';
            var DIS = IN + ':disabled + .st-check-box';
            if (off) {
                R.push(B + '{width:19px;height:19px;border:0;background-color:transparent;background-image:url(' + off.src + ')}');
                if (offH) R.push(HOV + '{background-image:url(' + offH.src + ')}');
                if (on) {
                    R.push(ON + '{background-image:url(' + on.src + ')}');
                    if (onH) R.push(ONH + '{background-image:url(' + onH.src + ')}');
                } else if (mark) {
                    R.push(ON + '{background-image:url(' + mark.src + '),url(' + off.src + ');' +
                        '-webkit-background-size:15px 15px,19px 19px;background-size:15px 15px,19px 19px;background-position:2px 1px,0 0}');
                }
                R.push(DIS + '{opacity:.35;cursor:default}');
            } else {
                R.push(B + '{width:17px;height:17px;border:1px solid #9C7A45;background-color:#2B241B;' + radius('3px') +
                    shadow('inset 0 1px 3px rgba(0,0,0,.7)') + '}');
                R.push(HOV + '{border-color:#E0B050}');
                if (mark) {
                    R.push(ON + '{background-image:url(' + mark.src + ');-webkit-background-size:13px 13px;background-size:13px 13px;' +
                        'background-position:center center}');
                } else {
                    R.push(ON + '{border-color:#E0B866;background-color:#8A5F2C}');
                    R.push(ON + ':after{content:"";position:absolute;left:5px;top:1px;width:4px;height:9px;border:solid #F3D9A4;' +
                        'border-width:0 2px 2px 0;-webkit-transform:rotate(45deg);transform:rotate(45deg)}');
                }
                R.push(DIS + '{opacity:.35;cursor:default}');
            }
            return R;
        }

        // Partly ticked "select all" box: the client's half-selected texture.
        function partRules() {
            var half = uriOf('cb:half', function () { return bdClass('GUI.Components::StandardCheckBox_icon_half_selected'); });
            var off = uriOf('cb:off', function () {
                var b = bdClass('GUI.Components::StandardCheckBox_icon_normal');
                return bdValid(b) ? b : bdAsset('RadioButtonInactive');
            });
            var mark = assetUri('CheckMarkYellow');
            var PART = P + '.st-check.st-part input:not(:checked) + .st-check-box,' +
                P + '.st-check.st-part:hover input:not(:checked) + .st-check-box';
            if (half) return [PART + '{background-image:url(' + half.src + ')}'];
            if (mark && off) {
                return [PART + '{background-image:url(' + mark.src + '),url(' + off.src + ');' +
                    '-webkit-background-size:9px 9px,19px 19px;background-size:9px 9px,19px 19px;background-position:5px 5px,0 0}'];
            }
            return [PART + '{background-color:#8A5F2C}'];
        }

        // Close / highlight textures for the window and row buttons, arrows for minimise.
        function windowIconRules() {
            var R = [], c = assetUri('Close'), ch = assetUri('CloseHighlight');
            if (c) {
                R.push(P + '.st-del,' + P + '.st-x{background-image:url(' + c.src + ')}');
                if (ch) R.push(P + '.st-del:hover,' + P + '.st-x:hover{background-image:url(' + ch.src + ')}');
            } else {
                R.push(P + '.st-x:after{content:"×";display:block;' + F + 'font-size:22px;font-weight:bold;line-height:23px;' +
                    'color:#F6E7C1;text-shadow:0 1px 2px #000}');
            }
            var up = assetUri('ArrowUp'), uph = assetUri('ArrowUpHighlight'),
                dn = assetUri('ArrowDown'), dnh = assetUri('ArrowDownHighlight');
            var T = P + '.modal-header .floating-modal-toggle';
            var TM = '.st-ui.floating-modal-minimized .modal-header .floating-modal-toggle';
            if (up && dn) {
                R.push(T + '{width:25px!important;height:23px!important;right:40px!important;top:3px!important;' +
                    'margin:0!important;padding:0!important;border:0!important;font-size:0!important;' +
                    'line-height:0!important;color:transparent!important;text-indent:-9999px;overflow:hidden;' +
                    'outline:none!important;-webkit-box-shadow:none!important;box-shadow:none!important;' +
                    'background:url(' + up.src + ') no-repeat center center!important;' +
                    '-webkit-background-size:22px 20px!important;background-size:22px 20px!important}');
                if (uph) R.push(T + ':hover{background-image:url(' + uph.src + ')!important}');
                R.push(TM + '{background-image:url(' + dn.src + ')!important}');
                if (dnh) R.push(TM + ':hover{background-image:url(' + dnh.src + ')!important}');
            }
            return R;
        }

        function inject() {
            try {
                $('#' + STYLE_ID).remove();
                var el = document.createElement('style');
                el.type = 'text/css';
                el.id = STYLE_ID;
                el.appendChild(document.createTextNode(rules().concat(checkboxRules(), partRules(), windowIconRules()).join(' ')));
                (document.head || document.getElementsByTagName('head')[0]).appendChild(el);
            } catch (e) {
                try { debug('Design.inject error: ' + e); } catch (eD) {}
            }
        }

        /* Tooltips: own, inside the dialog. A title attribute moves to
           data-st-tip on the first hover, so later title updates still apply. */

        function hideTip() {
            if (_tip) _tip.style.display = 'none';
        }

        function showTip(el) {
            if (!el || !el.getAttribute) return;
            var t = el.getAttribute('title');
            if (t) {
                el.setAttribute('data-st-tip', t);
                el.removeAttribute('title');
            }
            var text = el.getAttribute('data-st-tip');
            var content = $(el).closest('.modal-content')[0];
            if (!text || !content) { hideTip(); return; }
            var tip = _tip;
            if (!tip || tip.parentNode !== content) {
                if (tip && tip.parentNode) tip.parentNode.removeChild(tip);
                tip = document.createElement('div');
                tip.className = 'st-tip';
                content.appendChild(tip);
                _tip = tip;
            }
            tip.textContent = text;
            tip.style.left = '0px';
            tip.style.top = '0px';
            tip.style.display = 'block';
            var cr = content.getBoundingClientRect(), er = el.getBoundingClientRect();
            var cw = cr.right - cr.left, ch = cr.bottom - cr.top, tw = tip.offsetWidth, th = tip.offsetHeight;
            var x = er.left - cr.left + ((er.right - er.left) - tw) / 2;
            var y = er.bottom - cr.top + 6;
            if (y + th > ch - 4) y = er.top - cr.top - th - 6;
            x = Math.max(4, Math.min(x, cw - tw - 4));
            y = Math.max(4, Math.min(y, ch - th - 4));
            tip.style.left = Math.round(x) + 'px';
            tip.style.top = Math.round(y) + 'px';
        }

        function bindTips($m) {
            if (!$m || !$m.length) return;
            $m.off('.stTip')
                .on('mouseenter.stTip', '[title],[data-st-tip]', function (e) {
                    e.stopPropagation();
                    showTip(this);
                })
                .on('mouseleave.stTip', '[title],[data-st-tip]', function () { hideTip(); })
                .on('mousedown.stTip', function () { hideTip(); })
                .on('hide.bs.modal.stTip', function () { hideTip(); });
        }

        return {
            inject:     inject,
            flushIcons: flushIcons,
            icon:       icon,
            ic:         ic,
            btn:        btn,
            has:        has,
            bindTips:   bindTips,
            hideTip:    hideTip
        };
    })();

    // ─── Game Data Source ─────────────────────────────────────────────────────

    var GameDataSource = (function () {
        var _friendsList  = null;
        var _resourceList = null;
        var _itemsMap     = {};
        var _loading      = false;

        function getFriendsList() {
            if (!_friendsList) {
                try {
                    var raw = globalFlash.gui.mFriendsList.GetFilteredFriends('', true);
                    _friendsList = [];
                    for (var i = 0; i < raw.length; i++) {
                        _friendsList.push({ id: raw[i].id, name: raw[i].username });
                    }
                    _friendsList.sort(function (a, b) {
                        var nameA = (a.name || '').toLowerCase();
                        var nameB = (b.name || '').toLowerCase();
                        return nameA.localeCompare(nameB);
                    });
                } catch (e) {
                    _friendsList = [];
                }
            }
            return _friendsList;
        }

        function getResourceList() {
            if (_resourceList) return _resourceList;
            if (_loading) return []; // bridge callbacks may re-enter during construction
            _loading = true;

            var byCategory = {};
            var catNames = [];
            _itemsMap = {};

            function addCat(cat) {
                if (!byCategory.hasOwnProperty(cat)) {
                    byCategory[cat] = [];
                    catNames.push(cat);
                }
            }

            function addItem(cat, itemObj) {
                if (!itemObj || !itemObj.name || typeof itemObj.name !== 'string') return;
                var trimmedName = itemObj.name.trim();
                if (!trimmedName || trimmedName === 'null' || trimmedName === 'undefined') return;
                if (trimmedName === 'AddResource' || trimmedName.indexOf('AddResource_') === 0 || trimmedName === 'FillDeposit') return;
                itemObj.name = trimmedName;
                if (!itemObj.localizedName || itemObj.localizedName === 'undefined' || itemObj.localizedName === 'null') {
                    itemObj.localizedName = getItemLocalizedName(trimmedName, itemObj.type);
                }
                if (_itemsMap[trimmedName]) return;
                _itemsMap[trimmedName] = itemObj;
                addCat(cat);
                byCategory[cat].push(itemObj);
            }

            try {
                var gEconomics = swmmo.getDefinitionByName("ServerState::gEconomics");
                var products   = gEconomics.mResourceDefaultDefinition_vector;
                var eventMgr   = game.gi.mEventManager;
                var allWarehouseRes = [];

                // 1. Warehouse Resources
                for (var p = 0; p < products.length; p++) {
                    var prod = products[p];
                    if (!prod.tradable) continue;

                    var evtDef = gEconomics.mMap_EventResourceDefaultDefinition
                        ? gEconomics.mMap_EventResourceDefaultDefinition[prod.resourceName_string]
                        : null;
                    if (evtDef && evtDef.requiredEventName_string && eventMgr && !eventMgr.isEventStarted(evtDef.requiredEventName_string)) {
                        continue;
                    }

                    var cat = prod.group_string || prod.category_string || "WarehouseTab7";
                    var clMatch = cat.match(/^CL(\d+)$/);
                    if (clMatch) { cat = "WarehouseTab" + clMatch[1]; }
                    else if (cat === "Event") { cat = "WarehouseTab6"; }
                    else if (cat === "Collectibles") { cat = "WarehouseTab7"; }
                    if (cat === "WarehouseTab5") cat = "WarehouseTab8";

                    allWarehouseRes.push(prod.resourceName_string);
                    addItem(cat, {
                        name:          prod.resourceName_string,
                        type:          'resource',
                        category:      cat,
                        localizedName: getItemLocalizedName(prod.resourceName_string, 'resource')
                    });
                }

                // 2. Buffs from global definitions
                var buffMap = swmmo.getDefinitionByName("global").map_BuffName_BuffDefinition;
                var defines = game.def("defines");
                var seenBuffKeys = {};

                for (var bk in buffMap) {
                    var bd = buffMap[bk];
                    if (!bd) continue;
                    var bId   = bd.GetId ? bd.GetId() : -1;
                    var bName = bd.GetName_string ? bd.GetName_string() : bk;
                    var rName = bd.GetResourceName_string ? bd.GetResourceName_string() : '';

                    if (bId === defines.ADVENTURE_BUFF_ID ||
                        bId === defines.BUILD_BUILDING_BUFF_ID ||
                        bId === defines.HIRED_MILITARY_BUFF_ID ||
                        bName.indexOf(defines.CHANGE_COLOR_SCHEME_BUFF) === 0 ||
                        (bd.IsChangeSkinBuff && bd.IsChangeSkinBuff()) ||
                        (bd.IsChangeDefaultSkinBuff && bd.IsChangeDefaultSkinBuff())) {
                        continue;
                    }

                    var reqEvt = bd.GetRequieredEvent ? bd.GetRequieredEvent() : null;
                    if (reqEvt && eventMgr && !eventMgr.isEventStarted(reqEvt)) {
                        continue;
                    }

                    var isFillDeposit = (bName === defines.FILL_DEPOSIT_BUFF || bName === 'FillDeposit' || bk === 'FillDeposit');
                    var isAddResource = (bName === 'AddResource' || bk === 'AddResource');
                    if (isAddResource) continue;
                    if (!isFillDeposit && !bd.IsTradable(rName)) continue;

                    if (isFillDeposit) {
                        var subRes = rName ? rName.split(',') : [];
                        var defaultDepositRes = [
                            'IronOre', 'GoldOre', 'Coal', 'BronzeOre', 'Marble',
                            'Stone', 'Granite', 'Salpeter', 'TitaniumOre', 'Meat', 'Fish',
                            'Corn'
                        ];
                        for (var d = 0; d < defaultDepositRes.length; d++) {
                            if (subRes.indexOf(defaultDepositRes[d]) === -1) {
                                subRes.push(defaultDepositRes[d]);
                            }
                        }
                        try {
                            var starItemsF = getStarBuffs();
                            if (starItemsF) {
                                var sLenF = starItemsF.length || 0;
                                for (var stF = 0; stF < sLenF; stF++) {
                                    var siF = starItemsF[stF];
                                    if (!siF && starItemsF.getItemAt) siF = starItemsF.getItemAt(stF);
                                    if (siF && (siF.GetType && siF.GetType() === 'FillDeposit')) {
                                        var sResF = siF.GetResourceName_string ? siF.GetResourceName_string() : '';
                                        if (sResF && subRes.indexOf(sResF) === -1) {
                                            subRes.push(sResF);
                                        }
                                    }
                                }
                            }
                        } catch (eStarFill) {}

                        for (var s = 0; s < subRes.length; s++) {
                            var sub = subRes[s].trim();
                            if (!sub || seenBuffKeys['FillDeposit_' + sub]) continue;
                            seenBuffKeys['FillDeposit_' + sub] = true;
                            seenBuffKeys['FillDeposit'] = true;
                            addItem('Buffs', {
                                name:          'FillDeposit_' + sub,
                                type:          'buff',
                                buffName:      'FillDeposit',
                                resourceName:  sub,
                                category:      'Buffs',
                                localizedName: getFillDepositLocalizedName(sub)
                            });
                        }
                    } else {
                        var keyName = bName || rName;
                        if (!keyName || seenBuffKeys[keyName]) continue;
                        if (keyName === 'AddResource' || keyName === 'FillDeposit') continue;
                        seenBuffKeys[keyName] = true;
                        var iconCandidate = '';
                        if (bd.GetIcon_string) {
                            try { iconCandidate = bd.GetIcon_string(); } catch (eIco) {}
                        }
                        if (!iconCandidate && bd.GetIconName_string) {
                            try { iconCandidate = bd.GetIconName_string(); } catch (eIco2) {}
                        }
                        addItem('Buffs', {
                            name:          keyName,
                            type:          'buff',
                            buffName:      bName,
                            resourceName:  rName,
                            iconName:      iconCandidate,
                            category:      'Buffs',
                            localizedName: getItemLocalizedName(keyName, 'buff')
                        });
                    }
                }

                // 3. Shop Items (Strict Tradability Check matching client_scripts.txt:310614)
                try {
                    var ShopItemGroupClass = swmmo.getDefinitionByName("ShopSystem::cShopItemGroup");
                    var shopGroups = ShopItemGroupClass.GetAllShopItemGroups(true, game.gi);
                    if (shopGroups) {
                        for (var sg = 0; sg < shopGroups.length; sg++) {
                            var sGroup = shopGroups[sg];
                            if (!sGroup || !sGroup.shopItems_vector) continue;
                            for (var si = 0; si < sGroup.shopItems_vector.length; si++) {
                                var shopItem = sGroup.shopItems_vector[si];
                                var shopItemName = shopItem.GetName_string ? shopItem.GetName_string() : '';
                                var contents = shopItem.GetShopItemContent_vector ? shopItem.GetShopItemContent_vector() : [];
                                for (var sc = 0; sc < contents.length; sc++) {
                                    var itemContent = contents[sc];
                                    var cName = itemContent.GetName_string ? itemContent.GetName_string().trim() : '';
                                    var cRes  = itemContent.GetResourceName_string ? itemContent.GetResourceName_string().trim() : '';
                                    if (!cName || cName === 'AddResource' || cName === 'FillDeposit') continue;
                                    var bDef  = buffMap[cName];
                                    if (bDef && ((bDef.GetId && bDef.GetId() === defines.HIRED_MILITARY_BUFF_ID) ||
                                        (cName.indexOf(defines.CHANGE_COLOR_SCHEME_BUFF) === 0) ||
                                        (bDef.IsChangeSkinBuff && bDef.IsChangeSkinBuff()) ||
                                        (bDef.IsChangeDefaultSkinBuff && bDef.IsChangeDefaultSkinBuff()))) {
                                        if (bDef.IsTradable(cRes)) {
                                            var kName = cRes || cName;
                                            if (!kName || kName === 'AddResource' || kName === 'FillDeposit') continue;
                                            if (!seenBuffKeys[kName]) {
                                                seenBuffKeys[kName] = true;
                                                addItem('Buffs', {
                                                    name:          kName,
                                                    type:          'buff',
                                                    buffName:      cName,
                                                    resourceName:  cRes,
                                                    iconName:      shopItemName,
                                                    category:      'Buffs',
                                                    localizedName: getItemLocalizedName(kName, 'buff')
                                                });
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                } catch (eShop) {}

                // 4. Adventures
                try {
                    var AdvDef = swmmo.getDefinitionByName("AdventureSystem::cAdventureDefinition");
                    var advs   = AdvDef.map_AdventureName_AdventureDefinition.valueSet();
                    for (var ak in advs) {
                        var adv = advs[ak];
                        if (adv && adv.IsTradable && adv.IsTradable()) {
                            var advName = adv.GetName ? adv.GetName() : adv.mName_string;
                            if (advName && typeof advName === 'string') advName = advName.trim();
                            if (!advName) continue;
                            var isGunpowder = advName === 'Gunpowder';
                            addItem('Adventures', {
                                name:          isGunpowder ? 'Adventure_Gunpowder' : advName,
                                type:          'adventure',
                                buffName:      isGunpowder ? 'Adventure' : '',
                                resourceName:  isGunpowder ? advName : '',
                                stockKeys:     isGunpowder ? ['Adventure|Gunpowder'] : ['Adventure|' + advName, String(adv.mName_string || '')],
                                category:      'Adventures',
                                localizedName: getItemLocalizedName(advName, 'adventure')
                            });
                        }
                    }
                } catch (eAdv) {}

                // 5. Buildings
                try {
                    var blds = swmmo.getDefinitionByName("global").buildingGroup.mGOList_vector;
                    for (var bl = 0; bl < blds.length; bl++) {
                        var bld = blds[bl];
                        if (bld && bld.isTradable && bld.isTradable()) {
                            var bldGfx = bld.mGfxResourceListName_string;
                            if (bldGfx && typeof bldGfx === 'string') bldGfx = bldGfx.trim();
                            if (!bldGfx) continue;
                            var bldAlt = '';
                            try { bldAlt = String(bld.GetName_string ? bld.GetName_string() : (bld.mName_string || '')); } catch (eBn) {}
                            addItem('Buildings', {
                                name:          bldGfx,
                                type:          'building',
                                stockKeys:     ['BuildBuilding|' + bldGfx, bldAlt ? 'BuildBuilding|' + bldAlt : '', bldAlt],
                                category:      'Buildings',
                                localizedName: getItemLocalizedName(bldGfx, 'building')
                            });
                        }
                    }
                } catch (eBld) {}

                var categoryOrder = [
                    "WarehouseTab1", "WarehouseTab2", "WarehouseTab3", "WarehouseTab4",
                    "WarehouseTab8", "WarehouseTab6", "WarehouseTab7",
                    "Buffs", "Adventures", "Buildings"
                ];

                _resourceList = [];
                for (var co = 0; co < categoryOrder.length; co++) {
                    var cNameOrder = categoryOrder[co];
                    if (byCategory[cNameOrder] && byCategory[cNameOrder].length > 0) {
                        byCategory[cNameOrder].sort(function(a, b) {
                            return a.localizedName.localeCompare(b.localizedName);
                        });
                        _resourceList.push({
                            categoryName:          cNameOrder,
                            localizedCategoryName: getCategoryLocalizedName(cNameOrder),
                            items:                 byCategory[cNameOrder]
                        });
                    }
                }

                for (var cRest in byCategory) {
                    if (categoryOrder.indexOf(cRest) === -1 && byCategory[cRest].length > 0) {
                        byCategory[cRest].sort(function(a, b) {
                            return a.localizedName.localeCompare(b.localizedName);
                        });
                        _resourceList.push({
                            categoryName:          cRest,
                            localizedCategoryName: getCategoryLocalizedName(cRest),
                            items:                 byCategory[cRest]
                        });
                    }
                }
            } catch (e) {
                debug("getResourceList error: " + e);
                _resourceList = [];
            } finally {
                _loading = false;
            }
            return _resourceList;
        }

        function getPlayerStockMap(includeStar) {
            if (includeStar === undefined) includeStar = true;
            var stockMap = {};

            // 1. Warehouse Resources
            try {
                var pRes = null;
                if (typeof game !== 'undefined' && game) {
                    if (typeof game.getResources === 'function') {
                        try { pRes = game.getResources(); } catch (eGr) {}
                    }
                    if (!pRes && game.gi && game.gi.mCurrentPlayerZone && game.gi.mHomePlayer) {
                        try { pRes = game.gi.mCurrentPlayerZone.GetResources(game.gi.mHomePlayer); } catch (ePr) {}
                    }
                }
                if (pRes) {
                    var rVec = null;
                    if (typeof pRes.GetResources_Vector === 'function') {
                        try { rVec = pRes.GetResources_Vector(); } catch (eRv) {}
                    }
                    if (!rVec && typeof pRes.GetPlayerResources_vector === 'function') {
                        try {
                            var rGroup = 0;
                            try {
                                var rEnum = game.def("Enums::RESOURCE_GROUP") || game.def("Enums.RESOURCE_GROUP");
                                if (rEnum && rEnum.ALL !== undefined) rGroup = rEnum.ALL;
                            } catch (eEnum) {}
                            rVec = pRes.GetPlayerResources_vector(rGroup);
                        } catch (ePrv) {}
                    }
                    if (rVec) {
                        for (var r = 0; r < rVec.length; r++) {
                            var resItem = rVec[r];
                            if (resItem && resItem.name_string) {
                                var rawAmt = resItem.amount;
                                var parsedAmt = typeof rawAmt === 'number' ? rawAmt : parseInt(String(rawAmt).replace(/[^\d]/g, ''), 10);
                                stockMap[resItem.name_string] = isNaN(parsedAmt) ? 0 : parsedAmt;
                            }
                        }
                    }
                }
            } catch (eRes) {
                debug("getPlayerStockMap resources error: " + eRes);
            }

            // 2. Star menu items (Buffs, FillDeposit, Adventures, Buildings)
            if (includeStar) {
                try {
                    if (typeof game !== 'undefined' && game && game.gi) {
                        var bList = getStarBuffs();
                        if (bList) {
                            var bCount = bList.length || 0;
                            for (var b = 0; b < bCount; b++) {
                                try {
                                    var item = bList[b];
                                    if (!item && bList.getItemAt) item = bList.getItemAt(b);
                                    if (!item) continue;
                                    var def   = item.GetBuffDefinition ? item.GetBuffDefinition() : null;
                                    var sType = String((item.GetType ? item.GetType() : '') || '');
                                    var bName = String((def && def.GetName_string ? def.GetName_string() : '') || sType);
                                    var rName = String((item.GetResourceName_string ? item.GetResourceName_string() : '') || '');
                                    var rawAmtStar = item.GetAmount ? item.GetAmount() : (item.amount || 1);
                                    var amt = typeof rawAmtStar === 'number' ? rawAmtStar : parseInt(String(rawAmtStar).replace(/[^\d]/g, ''), 10);
                                    if (isNaN(amt) || amt <= 0) amt = 1;

                                    if (bName) stockMap[bName] = (stockMap[bName] || 0) + amt;
                                    var isDepositBuff = (String(bName || '').indexOf('FillDeposit') === 0 ||
                                        String(sType || '').indexOf('FillDeposit') === 0);
                                    var isGunpowderAdventure = rName === 'Gunpowder' && (sType === 'Adventure' || bName === 'Adventure');
                                    if (rName && rName !== bName && !isDepositBuff && !isGunpowderAdventure) stockMap[rName] = (stockMap[rName] || 0) + amt;
                                    if (isGunpowderAdventure) stockMap['Adventure_Gunpowder'] = (stockMap['Adventure_Gunpowder'] || 0) + amt;
                                    if (rName) stockMap[bName + '|' + rName] = (stockMap[bName + '|' + rName] || 0) + amt;

                                    if (sType === 'FillDeposit' || bName === 'FillDeposit') {
                                        if (rName) {
                                            stockMap['FillDeposit_' + rName] = (stockMap['FillDeposit_' + rName] || 0) + amt;
                                        }
                                    }
                                } catch (eItem) {
                                    debug('getPlayerStockMap star item error: ' + eItem);
                                }
                            }
                        }
                    }
                } catch (eBuff) {
                    debug("getPlayerStockMap buffs error: " + eBuff);
                }
            }

            return stockMap;
        }

        // Stock for a picker item: exact name, then "buff|resource", then extra keys
        function getItemStock(item, map) {
            if (!item || !map) return 0;
            var v = map[item.name] || 0;
            if (!v && item.buffName && item.resourceName) v = map[item.buffName + '|' + item.resourceName] || 0;
            if (!v && item.stockKeys) {
                for (var k = 0; k < item.stockKeys.length && !v; k++) {
                    if (item.stockKeys[k]) v = map[item.stockKeys[k]] || 0;
                }
            }
            return v;
        }

        function getItemInfo(name) {
            if (!_resourceList && !_loading) getResourceList();
            return _itemsMap[name] || null;
        }

        function invalidate() {
            _friendsList  = null;
            _resourceList = null;
            _itemsMap     = {};
            _loading      = false;
        }

        return {
            getFriendsList:    getFriendsList,
            getResourceList:   getResourceList,
            getPlayerStockMap: getPlayerStockMap,
            getItemStock:      getItemStock,
            getItemInfo:       getItemInfo,
            invalidate:        invalidate
        };
    })();

    // ─── Item Picker Modal ────────────────────────────────────────────────────

    var ItemPickerModal = (function () {
        var MODAL_ID          = 'FT_ItemPickerModal';
        var _initialized      = false;
        var _targetSlot       = 'offer';
        var _curCategory      = 'ALL';
        var _searchQuery      = '';
        var _onlyInStock      = false;
        var _includeStar      = true;
        var _onSelectCb       = null;
        var _stockMap         = {};
        var _filteredList     = [];
        var _searchTimer      = null;
        var _selectedItemName = null;
        var _iconJob          = 0;

        // Fill icons that are not cached yet in small batches, so the grid
        // appears immediately and the UI does not freeze on the first open.
        function loadPendingIcons($grid) {
            var job   = ++_iconJob;
            var boxes = $grid.find('.st-tile-icon-box[data-pending]').get();
            var idx   = 0;
            function step() {
                if (job !== _iconJob) return;
                var t0 = Date.now();
                while (idx < boxes.length) {
                    var box  = boxes[idx++];
                    var tile = box.parentNode;
                    if (!tile || !box.getAttribute('data-pending')) continue;
                    if ((' ' + tile.className + ' ').indexOf(' st-hidden ') !== -1) continue;
                    var nm   = tile.getAttribute('data-name');
                    if (!nm) continue;
                    var inf  = GameDataSource.getItemInfo(nm);
                    try { box.innerHTML = getItemIconTag(nm, inf ? inf.type : null, '34px'); } catch (eIc) {}
                    box.removeAttribute('data-pending');
                    if (Date.now() - t0 >= 12) break;
                }
                if (idx < boxes.length) setTimeout(step, 0);
            }
            step();
        }

        function create() {
            if (_initialized && $('#' + MODAL_ID).length) return;
            $('#' + MODAL_ID).remove();
            _tiles   = null;
            _emptyEl = null;

            var modalHtml =
                '<div class="modal fade st-ui" id="' + MODAL_ID + '" role="dialog" tabindex="-1">' +
                '  <div class="modal-dialog modal-lg">' +
                '    <div class="modal-content">' +
                '      <div class="modal-header">' +
                '        <button type="button" class="st-x" data-dismiss="modal" title="' + escAttr(safeLoca('LAB', 'Close', t('close'))) + '"></button>' +
                '        <h4 class="modal-title" id="' + MODAL_ID + '_Title">' + escAttr(safeLoca("LAB", "SelectTradeResources", t('select_item'))) + '</h4>' +
                '      </div>' +
                '      <div class="modal-body">' +
                '        <div class="st-picker-search-bar">' +
                '          <div class="st-psb-search">' +
                '            <span class="st-search">' + Design.ic('SearchBtnIcon', 18, 18) + '<input type="text" id="' + MODAL_ID + '_Search" placeholder="' + escAttr(safeLoca('LAB', 'Filter', t('search_placeholder'))) + '"></span>' +
                '          </div>' +
                '          <div class="st-psb-toggles">' +
                '            <label class="st-check st-check-pill" title="' + escAttr(safeLoca("LAB", "Available", t('available_only'))) + '">' +
                '              <input type="checkbox" id="' + MODAL_ID + '_StockOnly">' +
                '              <span class="st-check-box"></span>' +
                '              <span class="st-check-text">' + escAttr(safeLoca("LAB", "Available", t('available'))) + '</span>' +
                '            </label>' +
                '            <label class="st-check st-check-pill" title="' + escAttr(t('include_star')) + '">' +
                '              <input type="checkbox" id="' + MODAL_ID + '_IncludeStar" checked="checked">' +
                '              <span class="st-check-box"></span>' +
                '              <span class="st-check-text">+ ' + escAttr(safeLoca("LAB", "StarMenu", t('star_menu'))) + '</span>' +
                '            </label>' +
                '          </div>' +
                '        </div>' +
                '        <div class="st-picker-tabs" id="' + MODAL_ID + '_Tabs"></div>' +
                '        <div class="st-picker-grid" id="' + MODAL_ID + '_Grid"></div>' +
                '      </div>' +
                '      <div class="modal-footer">' +
                '        <div id="' + MODAL_ID + '_PreviewBar" style="float:left;text-align:left;max-width:300px;height:36px;line-height:36px;overflow:hidden;white-space:nowrap;">' +
                '          <span id="' + MODAL_ID + '_PreviewIcon" style="display:inline-block;vertical-align:middle;margin-right:8px;width:34px;height:34px;"></span>' +
                '          <span id="' + MODAL_ID + '_PreviewName" style="display:inline-block;vertical-align:middle;color:#ffd88a;font-weight:bold;font-size:13px;text-shadow:1px 1px 2px #000;overflow:hidden;text-overflow:ellipsis;max-width:250px;"></span>' +
                '        </div>' +
                '        <div style="float:right;">' +
                '          <button type="button" class="st-btn st-act" id="' + MODAL_ID + '_ConfirmBtn" disabled="disabled">' + Design.icon('ButtonIconAcceptLoot', 36, 20) + '<span>' + escAttr(safeLoca('LAB', 'Confirm', t('confirm'))) + '</span></button>' +
                '          <button type="button" class="st-btn btnClose" data-dismiss="modal">' + Design.icon('Close', 20, 18) + '<span>' + escAttr(safeLoca('LAB', 'Close', t('close'))) + '</span></button>' +
                '        </div>' +
                '        <div style="clear:both;"></div>' +
                '      </div>' +
                '    </div>' +
                '  </div>' +
                '</div>';

            $('body').append(modalHtml);
            Design.flushIcons();
            Design.bindTips($('#' + MODAL_ID));
            $('#' + MODAL_ID + '_Grid').on('scroll', Design.hideTip);

            $('#' + MODAL_ID + '_Search').on('input', function () {
                var val = $(this).val().toLowerCase().trim();
                if (_searchTimer) clearTimeout(_searchTimer);
                _searchTimer = setTimeout(function () {
                    _searchQuery = val;
                    renderGrid();
                }, 150);
            });

            $('#' + MODAL_ID + '_StockOnly').on('change', function () {
                _onlyInStock = $(this).is(':checked');
                renderGrid();
            });

            $('#' + MODAL_ID + '_IncludeStar').on('change', function () {
                _includeStar = $(this).is(':checked');
                refreshStock();
                renderGrid();
            });

            $('#' + MODAL_ID + '_Tabs').on('click', '.st-picker-tab', function () {
                _curCategory = $(this).data('cat');
                $('#' + MODAL_ID + '_Tabs .st-picker-tab').removeClass('active');
                $(this).addClass('active');
                renderGrid();
            });

            var $grid = $('#' + MODAL_ID + '_Grid');

            $('#' + MODAL_ID).on('hidden.bs.modal', function () {
                _iconJob++;
                _buildJob++;
                if (_searchTimer) { clearTimeout(_searchTimer); _searchTimer = null; }
                try { $('.tooltip').remove(); } catch (eTip) {}
            });

            // Clicking an item tile ONLY selects it and displays preview.
            // Confirmation via Confirm button is strictly required.
            $grid.on('click', '.st-item-tile', function () {
                var itemName = $(this).attr('data-name');
                if (itemName) {
                    selectItem(itemName);
                }
            });

            $('#' + MODAL_ID + '_ConfirmBtn').on('click', function () {
                confirmSelection();
            });

            _initialized = true;
        }

        function selectItem(itemName) {
            _selectedItemName = itemName;
            var $grid = $('#' + MODAL_ID + '_Grid');
            $grid.find('.st-item-tile').removeClass('selected');
            $grid.find('.st-item-tile').filter(function () {
                return this.getAttribute('data-name') === itemName;
            }).addClass('selected');

            var info = GameDataSource.getItemInfo(itemName);
            var locName = info ? info.localizedName : getItemLocalizedName(itemName);
            var itemType = info ? info.type : null;
            var iconTag = getItemIconTag(itemName, itemType, '34px');

            $('#' + MODAL_ID + '_PreviewIcon').html(iconTag);
            $('#' + MODAL_ID + '_PreviewName')
                .css({ color: '#ffd88a', fontStyle: 'normal' })
                .text(locName)
                .attr('title', locName);
            $('#' + MODAL_ID + '_PreviewBar').show();
            $('#' + MODAL_ID + '_ConfirmBtn')
                .prop('disabled', false)
                .removeAttr('disabled');
        }

        function confirmSelection() {
            if (_selectedItemName && _onSelectCb) {
                _onSelectCb(_selectedItemName);
            }
            $('#' + MODAL_ID).modal('hide');
        }

        function open(targetSlot, onSelectCallback, initialItemName) {
            create();
            _targetSlot       = targetSlot;
            _onSelectCb       = onSelectCallback;
            _searchQuery      = '';
            _includeStar      = true;
            _stockMap         = null;
            _onlyInStock      = false;
            if (_searchTimer) { clearTimeout(_searchTimer); _searchTimer = null; }
            _curCategory      = 'ALL';
            _selectedItemName = null;

            $('#' + MODAL_ID + '_StockOnly').prop('checked', false);
            $('#' + MODAL_ID + '_IncludeStar').prop('checked', true);
            $('#' + MODAL_ID + '_Search').val('');

            var titleText = targetSlot === 'offer'
                ? safeLoca("QUL", "DaiTheProposal", t('offer'))
                : safeLoca("LAB", "Cost", t('cost'));
            $('#' + MODAL_ID + '_Title').html(Design.icon('StarMenuTabIconAll', 34, 34, 'st-ti') + escAttr(titleText));
            Design.flushIcons();

            // Preview initial state
            $('#' + MODAL_ID + '_Grid .st-item-tile').removeClass('selected');
            $('#' + MODAL_ID + '_PreviewIcon').empty();
            $('#' + MODAL_ID + '_PreviewName')
                .css({ color: '#c4a675', fontStyle: 'italic' })
                .text(safeLoca("LAB", "SelectTradeResources", t('select_item')))
                .removeAttr('title')
                .removeAttr('data-st-tip');
            $('#' + MODAL_ID + '_PreviewBar').show();
            $('#' + MODAL_ID + '_ConfirmBtn')
                .prop('disabled', true)
                .attr('disabled', 'disabled');

            if (initialItemName) {
                selectItem(initialItemName);
            }

            renderTabs();
            $('#' + MODAL_ID).modal({ backdrop: 'static', show: true });

            var buildJob = ++_buildJob;
            if (_tiles) {
                refreshStock();
                renderGrid();
            } else {
                $('#' + MODAL_ID + '_Grid').html('<div style="text-align:center;padding:25px;color:#8a7050;">' +
                    escAttr(safeLoca("LAB", "Loading", t('loading'))) + '</div>');
                setTimeout(function () {
                    if (buildJob !== _buildJob) return;
                    renderGrid();
                }, 30);
            }
            setTimeout(function () {
                $('#' + MODAL_ID + '_Search').focus();
            }, 200);
        }

        function renderTabs() {
            var categories = GameDataSource.getResourceList();
            var tabsHtml   = [];

            var allLabel = safeLoca("LAB", "All", t('all'));
            tabsHtml.push('<span class="st-picker-tab' + (_curCategory === 'ALL' ? ' active' : '') + '" data-cat="ALL">' + allLabel + '</span>');

            for (var c = 0; c < categories.length; c++) {
                var cat = categories[c];
                var isActive = (_curCategory === cat.categoryName);
                tabsHtml.push(
                    '<span class="st-picker-tab' + (isActive ? ' active' : '') + '" data-cat="' + cat.categoryName + '">' +
                    cat.localizedCategoryName + '</span>'
                );
            }

            $('#' + MODAL_ID + '_Tabs').html(tabsHtml.join(''));
        }

        var _tiles    = null;
        var _emptyEl  = null;
        var _buildJob = 0;
        var _stockTs  = 0;
        var STOCK_TTL = 5000;

        function tileTitle(item, stk) {
            return (item.localizedName || item.name) + (stk > 0 ? ' — ' + formatExactNumber(stk) : '');
        }

        // Re-read warehouse/star stock and patch only tiles whose amount changed.
        function refreshStock() {
            _stockMap = GameDataSource.getPlayerStockMap(_includeStar);
            _stockTs  = Date.now();
            if (!_tiles) return;
            for (var i = 0; i < _tiles.length; i++) {
                var tile = _tiles[i];
                var stk  = GameDataSource.getItemStock(tile.item, _stockMap);
                if (stk === tile.stock) continue;
                tile.stock = stk;
                if (tile.badge) tile.badge.innerHTML = stk > 0 ? formatStockBadge(stk) : '';
                tile.el.setAttribute('title', tileTitle(tile.item, stk));
            }
        }

        // Build every tile once per picker window; filters then just hide/show.
        function buildTiles() {
            var grid = document.getElementById(MODAL_ID + '_Grid');
            if (!grid) return;
            var categories = GameDataSource.getResourceList();
            if (!_stockMap) refreshStock();
            var byName = {}, list = [], html = [];

            for (var c = 0; c < categories.length; c++) {
                var cat = categories[c];
                for (var i = 0; i < cat.items.length; i++) {
                    var item = cat.items[i];
                    if (!item || !item.name) continue;
                    if (byName[item.name]) { byName[item.name].cats[cat.categoryName] = true; continue; }
                    if (item._searchKey === undefined) {
                        item._searchKey = ((item.localizedName || '') + '\n' + (item.name || '') + '\n' +
                            (cat.localizedCategoryName || '')).toLowerCase();
                    }
                    var stk  = GameDataSource.getItemStock(item, _stockMap);
                    var cats = {}; cats[cat.categoryName] = true;
                    var entry = { item: item, cats: cats, stock: stk, visible: true, el: null, badge: null };
                    byName[item.name] = entry;
                    list.push(entry);

                    var iconHtml = getCachedIconTag(item.name, item.type, '34px');
                    html.push(
                        '<div class="st-item-tile' + (item.name === _selectedItemName ? ' selected' : '') + '" data-name="' + escAttr(item.name) +
                        '" title="' + escAttr(tileTitle(item, stk)) + '">' +
                        '<div class="st-tile-icon-box"' + (iconHtml ? '' : ' data-pending="1"') + '>' + iconHtml + '</div>' +
                        '<div class="st-tile-stock">' + (stk > 0 ? formatStockBadge(stk) : '') + '</div>' +
                        '</div>'
                    );
                }
            }
            html.push('<div class="st-picker-empty" style="display:none;text-align:center;padding:25px;color:#8a7050;">' +
                escAttr(safeLoca("LAB", "NotFound", t('not_found'))) + '</div>');

            grid.innerHTML = html.join('');
            var nodes = grid.children;
            for (var k = 0; k < list.length; k++) {
                list[k].el    = nodes[k];
                list[k].badge = nodes[k].children[1] || null;
            }
            _emptyEl = nodes[list.length] || null;
            _tiles   = list;
        }

        function renderGrid() {
            try { $('.tooltip').remove(); } catch (eRem) {}
            _iconJob++;
            if (!_tiles) buildTiles();
            if (!_tiles) return;
            if (!_stockMap || (Date.now() - _stockTs) > STOCK_TTL) refreshStock();

            var shown = 0;
            for (var i = 0; i < _tiles.length; i++) {
                var t   = _tiles[i];
                var vis = (_curCategory === 'ALL' || t.cats[_curCategory] === true) &&
                    (!_onlyInStock || t.stock > 0) &&
                    (!_searchQuery || t.item._searchKey.indexOf(_searchQuery) !== -1);
                if (vis !== t.visible) {
                    t.visible = vis;
                    if (vis) t.el.className = (' ' + t.el.className + ' ').replace(' st-hidden ', ' ').replace(/^\s+|\s+$/g, '');
                    else     t.el.className += ' st-hidden';
                }
                if (vis) shown++;
            }
            if (_emptyEl) _emptyEl.style.display = shown ? 'none' : 'block';

            var $grid = $('#' + MODAL_ID + '_Grid');
            $grid.scrollTop(0);
            if (shown) loadPendingIcons($grid);
        }

        return { open: open };
    })();

    // ─── User Trades Reader ───────────────────────────────────────────────────

    var UserTradesReader = (function () {

        function getDataProvider() {
            try {
                var GuiBase = swmmo.getDefinitionByName("GUI::cGuiBaseElement");
                var tw      = GuiBase.GetPanel("GAMESTATE_ID_TRADE_WINDOW");
                if (!tw || !tw.userPlaceOffersList) return null;
                return tw.userPlaceOffersList.dataProvider;
            } catch (e) {
                return null;
            }
        }

        function isReady() {
            var dp = getDataProvider();
            return !!(dp && dp.length > 0);
        }

        function isActiveOrder(t) {
            if (!t || !t.offer) return false;
            var hasOffer = !!(t.offer.name_string || t.offer.buffName_string || t.offer.resourceName_string);
            if (!hasOffer) return false;
            return (t.status === SCRIPT_CONST.TRADE_STATUS.ACTIVE) || (t.coolDownTime > 0);
        }

        function extractTradeItemName(itemVO) {
            if (!itemVO) return '';
            var bName = itemVO.buffName_string || '';
            var rName = itemVO.resourceName_string || '';
            var nName = itemVO.name_string || '';
            if (bName === 'FillDeposit' || nName === 'FillDeposit') {
                return rName ? ('FillDeposit_' + rName) : 'FillDeposit';
            }
            if ((bName === 'Adventure' || nName === 'Adventure') && rName === 'Gunpowder') return 'Adventure_Gunpowder';
            return nName || rName || bName || '';
        }

        function getUserTrades() {
            var dp = getDataProvider();
            if (!dp) return [];
            var result = [];
            for (var i = 0; i < dp.length; i++) {
                var t = dp.getItemAt(i);
                if (!isActiveOrder(t)) continue;
                var offerName = extractTradeItemName(t.offer);
                var costName  = extractTradeItemName(t.costs);
                result.push({
                    tradeID:       t.tradeID,
                    slotType:      t.slotType,
                    slotPos:       t.slotPos,
                    status:        t.status,
                    coolDownTime:  t.coolDownTime,
                    runningTime:   t.runningTime || '',
                    remainingLots: t.remainingLots,
                    totalLots:     t.totalLots,
                    lots:          t.totalLots || 1,
                    offerResName:  offerName,
                    offerResAmount:t.offer ? (t.offer.amount || 0) : 0,
                    costResName:   costName,
                    costResAmount: t.costs ? (t.costs.amount  || 0) : 0
                });
            }
            return result;
        }

        // Trades sent in this session that the client data does not show yet.
        // The server / trade window update with a delay, so they are counted
        // right away and dropped once the real data has them (or after 90 s).
        var PENDING_TTL = 90000;
        var _pending = {};

        function isMarketSlotType(st) {
            return st === SCRIPT_CONST.SLOT_TYPE.FREE_SLOT || st === SCRIPT_CONST.SLOT_TYPE.PAID_SLOT_WITH_COINS;
        }

        function getRealMarketSlotKeys() {
            var keys = {};
            try {
                var trades = getUserTrades();
                for (var i = 0; i < trades.length; i++) {
                    if (isMarketSlotType(trades[i].slotType)) keys[trades[i].slotType + '_' + trades[i].slotPos] = true;
                }
            } catch (eT) {}
            try {
                var td    = game.gi.mHomePlayer.mTradeData;
                var free  = td.getNextFreeSlotForType(SCRIPT_CONST.SLOT_TYPE.FREE_SLOT);
                var coins = td.getNextFreeSlotForType(SCRIPT_CONST.SLOT_TYPE.PAID_SLOT_WITH_COINS);
                if (free > 0) keys[SCRIPT_CONST.SLOT_TYPE.FREE_SLOT + '_0'] = true;
                for (var c = 0; c < coins; c++) keys[SCRIPT_CONST.SLOT_TYPE.PAID_SLOT_WITH_COINS + '_' + c] = true;
            } catch (eN) {}
            return keys;
        }

        // Busy market slots: real ones + pending ones (keys "slotType_slotPos")
        function getBusyMarketSlotKeys() {
            var keys = getRealMarketSlotKeys();
            var now  = Date.now();
            for (var k in _pending) {
                if (!_pending.hasOwnProperty(k)) continue;
                if (keys[k] || (now - _pending[k]) > PENDING_TTL) { delete _pending[k]; continue; }
                keys[k] = true;
            }
            return keys;
        }

        function notePlaced(slotType, slotPos) {
            if (!isMarketSlotType(slotType)) return;
            _pending[slotType + '_' + slotPos] = Date.now();
        }

        function hasPending() {
            var now = Date.now();
            for (var k in _pending) {
                if (!_pending.hasOwnProperty(k)) continue;
                if ((now - _pending[k]) > PENDING_TTL) { delete _pending[k]; continue; }
                return true;
            }
            return false;
        }

        function getCountActiveTrades() {
            var keys = getBusyMarketSlotKeys(), n = 0;
            for (var k in keys) { if (keys.hasOwnProperty(k)) n++; }
            return n;
        }

        return {
            isReady:               isReady,
            getUserTrades:         getUserTrades,
            getCountActiveTrades:  getCountActiveTrades,
            getBusyMarketSlotKeys: getBusyMarketSlotKeys,
            notePlaced:            notePlaced,
            hasPending:            hasPending
        };
    })();

    // ─── Slot Capacity ────────────────────────────────────────────────────────

    var SlotCapacity = (function () {

        function getMaxCoinsSlots() {
            try { return swmmo.getDefinitionByName("global").activateSlotsWithCoins_vector.length; }
            catch (e) { return 10; }
        }

        function getUsedSlotsForType(slotType) {
            try {
                return game.gi.mHomePlayer.mTradeData.getNextFreeSlotForType(slotType);
            } catch (e) {
                return 0;
            }
        }

        function getRemainingMarketCapacity() {
            var activeCount = UserTradesReader.getCountActiveTrades();
            return Math.max(0, getMaxCoinsSlots() + 1 - activeCount);
        }

        // Picks the first free market slot not in busyKeys and marks it as taken.
        function resolveSlot(busyKeys) {
            var FREE  = SCRIPT_CONST.SLOT_TYPE.FREE_SLOT;
            var COINS = SCRIPT_CONST.SLOT_TYPE.PAID_SLOT_WITH_COINS;
            if (!busyKeys[FREE + '_0']) {
                busyKeys[FREE + '_0'] = true;
                return { slotType: FREE, slotPos: 0 };
            }
            var maxCoins = getMaxCoinsSlots();
            for (var pos = 0; pos < maxCoins; pos++) {
                if (!busyKeys[COINS + '_' + pos]) {
                    busyKeys[COINS + '_' + pos] = true;
                    return { slotType: COINS, slotPos: pos };
                }
            }
            return null;
        }

        return {
            getRemainingMarketCapacity: getRemainingMarketCapacity,
            getUsedSlotsForType:        getUsedSlotsForType,
            getMaxCoinsSlots:           getMaxCoinsSlots,
            resolveSlot:                resolveSlot
        };
    })();

    // ─── Local Trade Injector ─────────────────────────────────────────────────

    var LocalTradeInjector = (function () {
        var _idCounter = -1000;

        function inject(slotType, slotPos, offerName, offerAmount, costName, costAmount, lots) {
            try {
                var VOClass = game.def("Communication.VO.TradeWindow::dTradeObjectVO");
                var ACClass = swmmo.getDefinitionByName("mx.collections::ArrayCollection");

                var vo            = new VOClass();
                vo.id             = _idCounter--;
                vo.senderID       = game.gi.mHomePlayer.GetPlayerId();
                vo.receiverID     = 0;
                vo.type           = 0;
                vo.slotType       = slotType;
                vo.slotPos        = slotPos;
                vo.created        = new Date().getTime();
                vo.remainingTime  = 3600000 * 6;
                vo.lotsRemaining  = lots || 1;
                vo.deleted        = 0;
                vo.coolDownTime   = 0;
                vo.isTradeCancled = false;
                vo.senderName     = '';
                vo.offer          = offerName + ',' + offerAmount + '|' + costName + ',' + costAmount + '|' + (lots || 1);

                var col = new ACClass();
                col.addItem(vo);
                game.gi.mHomePlayer.mTradeData.setUserPlacedOffers(col);
            } catch (e) {
                debug('LocalTradeInjector.inject error: ' + e);
            }
        }

        function injectMissing(slots) {
            var existing     = UserTradesReader.getUserTrades();
            var existingKeys = {};
            for (var e = 0; e < existing.length; e++) {
                existingKeys[existing[e].slotType + '_' + existing[e].slotPos] = true;
            }
            try {
                var td = game.gi.mHomePlayer.mTradeData;
                if (td.getNextFreeSlotForType(SCRIPT_CONST.SLOT_TYPE.FREE_SLOT) > 0) existingKeys[SCRIPT_CONST.SLOT_TYPE.FREE_SLOT + '_0'] = true;
                var nc = td.getNextFreeSlotForType(SCRIPT_CONST.SLOT_TYPE.PAID_SLOT_WITH_COINS);
                for (var c = 0; c < nc; c++) existingKeys[SCRIPT_CONST.SLOT_TYPE.PAID_SLOT_WITH_COINS + '_' + c] = true;
            } catch (eTd) {}
            for (var i = 0; i < slots.length; i++) {
                var s = slots[i];
                if (!s || !s.slot) continue;
                var key = s.slot.slotType + '_' + s.slot.slotPos;
                if (existingKeys[key]) continue;
                inject(
                    s.slot.slotType, s.slot.slotPos,
                    s.tr.offerResName, s.tr.offerResAmount,
                    s.tr.costResName,  s.tr.costResAmount,
                    s.tr.UserName
                );
            }
        }

        return { inject: inject, injectMissing: injectMissing };
    })();

    // ─── Settings Service ─────────────────────────────────────────────────────

    var SettingsService = (function () {
        var STATE = initStateData();

        function initStateData() {
            return {
                tradesData: {
                    isMarketTradeMode: true,
                    zone_id:           game.gi ? game.gi.mCurrentViewedZoneID : 0,
                    friendsTrades:     [],
                    marketTrades:      [],
                    useClassicInput:   false
                }
            };
        }

        function resetState()  {
            var keepClassic = !!(STATE && STATE.tradesData && STATE.tradesData.useClassicInput);
            STATE = initStateData();
            STATE.tradesData.useClassicInput = keepClassic;
            return STATE;
        }
        function getState()    { return STATE; }
        function setState(s)   { STATE = s; }

        function saveSettings() {
            settings.settings[SCRIPT_CONST.PREFIX + '_SETTINGS'] = {};
            settings.store(STATE.tradesData, SCRIPT_CONST.PREFIX + '_SETTINGS');
        }

        function getCurrentTrades() {
            return STATE.tradesData.isMarketTradeMode
                ? STATE.tradesData.marketTrades
                : STATE.tradesData.friendsTrades;
        }

        function removeTrade(index) {
            if (STATE.tradesData.isMarketTradeMode) {
                STATE.tradesData.marketTrades.splice(index, 1);
            } else {
                STATE.tradesData.friendsTrades.splice(index, 1);
            }
        }

        function getTradeModeType() {
            return STATE.tradesData.isMarketTradeMode
                ? SCRIPT_CONST.TRADE_TYPES.MARKET
                : SCRIPT_CONST.TRADE_TYPES.FRIEND;
        }

        function isMarketModeON() { return STATE.tradesData.isMarketTradeMode; }

        // Input mode lives in its own settings key (FT_UI), so Reset and template
        // loading (which replace tradesData) never lose it between launches.
        var UI_KEY = SCRIPT_CONST.PREFIX + '_UI';

        function isClassicInput() {
            try {
                var m = settings.read('inputMode', UI_KEY);
                if (m === 'classic') return true;
                if (m === 'rich')    return false;
            } catch (eR) {}
            return !!(STATE.tradesData && STATE.tradesData.useClassicInput);
        }

        function setClassicInput(val) {
            if (!STATE.tradesData) STATE.tradesData = {};
            STATE.tradesData.useClassicInput = !!val;
            try { settings.store({ inputMode: val ? 'classic' : 'rich' }, UI_KEY); } catch (eS) {}
            saveSettings();
        }

        // Pause between the orders of a batch (ms), kept in FT_UI next to the input mode.
        function getSendDelay() {
            var v = NaN;
            try { v = parseInt(settings.read('sendDelay', UI_KEY), 10); } catch (eR) {}
            return (v >= 500 && v <= 60000) ? v : SCRIPT_CONST.TRADE_QUEUE_DELAY;
        }

        function setSendDelay(ms) {
            var v = parseInt(ms, 10);
            if (!(v >= 500 && v <= 60000)) return;
            try { settings.store({ sendDelay: v }, UI_KEY); } catch (eS) {}
        }

        return {
            getState: getState, setState: setState, resetState: resetState, getSendDelay: getSendDelay, setSendDelay: setSendDelay,
            saveSettings: saveSettings, removeTrade: removeTrade,
            getCurrentTrades: getCurrentTrades, getTradeModeType: getTradeModeType,
            isMarketModeON: isMarketModeON,
            isClassicInput: isClassicInput, setClassicInput: setClassicInput
        };
    })();

    // ─── UI Map ───────────────────────────────────────────────────────────────

    var UIMap = {
        ids: {
            modal:             SCRIPT_CONST.PREFIX + '_FriendTraderModal',
            modalData:         SCRIPT_CONST.PREFIX + '_FriendTraderModalData',
            modeMarketBtn:     SCRIPT_CONST.PREFIX + '_ModeMarket',
            modeFriendBtn:     SCRIPT_CONST.PREFIX + '_ModeFriend',
            modeRichBtn:       SCRIPT_CONST.PREFIX + '_ModeRichBtn',
            slotInfo:          SCRIPT_CONST.PREFIX + '_SlotInfo',
            selectCounter:     SCRIPT_CONST.PREFIX + '_SelectCounter',

            offerSlotBtn:      SCRIPT_CONST.PREFIX + '_OfferSlotBtn',
            costSlotBtn:       SCRIPT_CONST.PREFIX + '_CostSlotBtn',
            offerInputStr:     SCRIPT_CONST.PREFIX + '_AddOffer_',
            costInputStr:      SCRIPT_CONST.PREFIX + '_AddCost_',
            offerSelectStr:    SCRIPT_CONST.PREFIX + '_OfferList_',
            costSelectStr:     SCRIPT_CONST.PREFIX + '_CostList_',

            addOfferInput:  function (m) { return this.offerInputStr  + m; },
            addCostInput:   function (m) { return this.costInputStr   + m; },
            offerSelect:    function (m) { return this.offerSelectStr + m; },
            costSelect:     function (m) { return this.costSelectStr  + m; },
            friendSelector: function (m) { return SCRIPT_CONST.PREFIX + '_friend_selector_' + m; },
            marketSelector: function (m) { return SCRIPT_CONST.PREFIX + '_market_scroll_'   + m; }
        },
        classes: {
            modeBtn:          SCRIPT_CONST.PREFIX + '_ModeBtn',
            addRowContainer:  SCRIPT_CONST.PREFIX + '_AddRowContainer',
            tradesContainer:  SCRIPT_CONST.PREFIX + '_Trades',
            deleteTrade:      SCRIPT_CONST.PREFIX + '_delTrade',
            sendTrade:        SCRIPT_CONST.PREFIX + '_SendTrade',
            addTradeBtn:      SCRIPT_CONST.PREFIX + '_AddTradeBtn',
            offerResourceImg: SCRIPT_CONST.PREFIX + '_OfferResourceImg',
            costResourceImg:  SCRIPT_CONST.PREFIX + '_CostResourceImg',
            resetBtn:         SCRIPT_CONST.PREFIX + '_reset-btn',
            selectTrade:      SCRIPT_CONST.PREFIX + '_select-trade-chkbox',
            selectAllBtn:     SCRIPT_CONST.PREFIX + '_select-trade-btn',
            saveTemplateBtn:  SCRIPT_CONST.PREFIX + '_save-temp-btn',
            loadTemplateBtn:  SCRIPT_CONST.PREFIX + '_load-temp-btn'
        }
    };

    // ─── UI Renderer ──────────────────────────────────────────────────────────

    var UIRenderer = (function () {

        // Window title with icon; a loaded template is shown as a tag (Buff Manager header).
        function renderTitle(templateName) {
            var $t = $('#' + UIMap.ids.modal + ' .modal-title');
            if (!$t.length) return;
            var h = Design.icon(['Trade', SCRIPT_CONST.MODE_ICONS.MARKET], 34, 34, 'st-ti') + escAttr(SCRIPT_CONST.NAME);
            if (templateName) {
                h += '<span class="st-tag" title="' + escAttr(safeLoca('LAB', 'AvatarCurrentSelection', t('current_selection'))) + '">' +
                     Design.icon('ChangeLogIcon', 18, 18) + escAttr(templateName) + '</span>';
            }
            $t.html(h);
            Design.flushIcons();
        }

        // Settings panel under the info bar (Buff Manager settings look).
        var _showSettings = false;
        var SEND_DELAYS = [1000, 2000, 3000, 5000, 10000];

        function isSettingsOpen() { return _showSettings; }

        function secondsText(ms) {
            var n = ms / 1000, p = String(safeLoca('FOR', 'SecondsShort', t('seconds_short')));
            return p.indexOf('{0}') >= 0 ? p.replace('{0}', n) : n + ' ' + p;
        }

        function renderSettings() {
            var $m = $('#' + UIMap.ids.modal), $w = $m.find('.st-setw');
            $m.find('.FT_SettingsBtn').toggleClass('active', _showSettings);
            if (!$w.length) return;
            if (!_showSettings) { $w.empty(); return; }
            var cur = SettingsService.getSendDelay(), seg = '';
            for (var i = 0; i < SEND_DELAYS.length; i++) {
                seg += '<span class="FT_DelaySeg st-seg' + (i === 0 ? ' st-first' : '') +
                    (i === SEND_DELAYS.length - 1 ? ' st-last' : '') + (cur === SEND_DELAYS[i] ? ' st-act' : '') +
                    '" data-v="' + SEND_DELAYS[i] + '">' + escAttr(secondsText(SEND_DELAYS[i])) + '</span>';
            }
            $w.html('<div class="st-set"><div class="st-sg"><span class="st-sl">' + escAttr(t('send_delay')) + '</span>' +
                '<span class="st-segs">' + seg + '</span></div></div>');
        }

        function toggleSettings() {
            _showSettings = !_showSettings;
            renderSettings();
            fitTable();
        }

        function renderHeader() {
            var isMarket  = SettingsService.isMarketModeON();
            var marketLbl = safeLoca('LAB', 'Marketplace', 'Marketplace');
            var friendLbl = safeLoca('LAB', 'Friends', t('friends'));

            // Market / friends as a segmented switch (Buff Manager settings look).
            var modeSwitch =
                '<span class="st-segs">' +
                '<span id="' + UIMap.ids.modeMarketBtn + '" class="' + UIMap.classes.modeBtn + ' st-seg st-first' + (isMarket ? ' st-act' : '') + '"' +
                ' data-mode="' + SCRIPT_CONST.TRADE_TYPES.MARKET + '" title="' + escAttr(marketLbl) + '">' +
                Design.icon(SCRIPT_CONST.MODE_ICONS.MARKET, 22, 20) + '<span>' + escAttr(marketLbl) + '</span></span>' +
                '<span id="' + UIMap.ids.modeFriendBtn + '" class="' + UIMap.classes.modeBtn + ' st-seg st-last' + (!isMarket ? ' st-act' : '') + '"' +
                ' data-mode="' + SCRIPT_CONST.TRADE_TYPES.FRIEND + '" title="' + escAttr(friendLbl) + '">' +
                Design.icon(SCRIPT_CONST.MODE_ICONS.FRIEND, 22, 20) + '<span>' + escAttr(friendLbl) + '</span></span>' +
                '</span>';

            var isClassic = SettingsService.isClassicInput();
            var richIcon  = Design.icon(['StarMenuTabIconAll', 'SearchBtnIcon', 'ButtonIconMagnifier'], 20, 20) || '<span>&#8862;</span>';
            var modeTitleRich  = t('catalog_ui_on');
            var modeTitleQuick = t('catalog_ui_off');
            var inputModeSwitch =
                '<button type="button" class="st-btn st-sm st-icon' + (!isClassic ? ' active' : '') + '" id="' + UIMap.ids.modeRichBtn + '"' +
                ' data-title-on="' + escAttr(modeTitleRich) + '" data-title-off="' + escAttr(modeTitleQuick) + '"' +
                ' title="' + escAttr(isClassic ? modeTitleQuick : modeTitleRich) + '">' + richIcon + '</button>';

            var settingsBtn =
                '<button type="button" class="st-btn st-sm st-icon FT_SettingsBtn' + (isSettingsOpen() ? ' active' : '') + '"' +
                ' title="' + escAttr(safeLoca('LAB', 'ToggleOptionsPanel', t('settings'))) + '">' +
                (Design.icon('OptionsButtonOptions', 22, 22) || '<span>&#9881;</span>') + '</button>';

            // Info bar: mode switch and slot status on the left, input mode on the right.
            var infoBar =
                '<div class="st-info">' +
                '<div class="st-tools">' + inputModeSwitch + settingsBtn + '</div>' +
                '<div class="st-infol">' + modeSwitch +
                '<span id="' + UIMap.ids.slotInfo + '" class="st-it"></span>' +
                '<span id="' + UIMap.ids.selectCounter + '" class="st-it"></span>' +
                '</div>' +
                '</div>';

            var tableHeadHtml = createTableRow([
                [4, safeLoca('QUL', 'DaiTheProposal', t('offer'))],
                [4, safeLoca('LAB', 'Cost', t('cost'))],
                [2, '<span id="tableHeader">' + escAttr(safeLoca('LAB', isMarket ? 'Lot' : 'Friends', isMarket ? t('lot') : t('friends'))) + '</span>'],
                [2, '<label class="st-check st-check-all" title="' + escAttr(safeLoca('TOT', 'SelectAllTip', t('select_all'))) + '">' +
                    '<input type="checkbox" class="FT_SelectAllChk"><span class="st-check-box"></span>' +
                    '<span class="st-check-text">' + escAttr(safeLoca('LAB', 'SelectAll', t('select_all'))) + '</span></label>']
            ], true);

            var $modal = $('#' + UIMap.ids.modalData);
            $modal.append('<div class="container-fluid">' + infoBar + '<div class="st-setw"></div><div class="st-grid"><div class="st-ghead">' + tableHeadHtml + '</div></div></div>');

            // Table: header, input row, then the sortable list of lots.
            var $grid = $modal.find('.st-grid');
            $grid.append('<div class="' + UIMap.classes.addRowContainer + '"></div>');
            addTradeRow(SettingsService.getTradeModeType());
            $grid.append('<div class="' + UIMap.classes.tradesContainer + '"></div>');
            $grid.find('.' + UIMap.classes.tradesContainer).on('scroll', Design.hideTip);
            renderSettings();

            Design.flushIcons();
            var remaining = SettingsService.isMarketModeON() ? SlotCapacity.getRemainingMarketCapacity() : 0;
            renderSlotInfo(remaining);
            updateSelectCounter(remaining);
        }

        function renderBody() {
            var isMarket = SettingsService.isMarketModeON();
            var trades   = isMarket
                ? SettingsService.getState().tradesData.marketTrades
                : SettingsService.getState().tradesData.friendsTrades;

            var $container = $('#' + UIMap.ids.modal)
                .find('.container-fluid')
                .find('.' + UIMap.classes.tradesContainer)
                .empty();

            var rows = [];
            for (var i = 0; i < trades.length; i++) {
                var trade = trades[i];
                if (isMarket  && trade.userId !== 0) continue;
                if (!isMarket && trade.userId === 0) continue;
                rows.push(renderTradeRow(trade, i));
            }
            if (rows.length) $container.append(rows.join(''));

            Design.flushIcons();
            var remaining = SettingsService.isMarketModeON() ? SlotCapacity.getRemainingMarketCapacity() : 0;
            renderSlotInfo(remaining);
            updateSelectCounter(remaining);
            fitTable();
        }

        function renderFooter() {
            var $footer = $('#' + UIMap.ids.modal).find('.modal-footer');
            var sendTxt = getText('btn_submit');

            // Buff Manager footer: templates on the left, actions on the right.
            $footer.html(
                '<div class="st-fl">' +
                Design.btn(UIMap.classes.saveTemplateBtn, 'IconMailWrite', 24, 24,
                    safeLoca('LAB', 'Save', getText('save_template')), getText('save_template')) +
                Design.btn(UIMap.classes.loadTemplateBtn, 'ChangeLogIcon', 24, 23,
                    safeLoca('LAB', 'Select', getText('load_template')), getText('load_template')) +
                '</div>' +
                '<div class="st-frt">' +
                Design.btn(UIMap.classes.resetBtn, 'ButtonIconThrowAway', 24, 23, getText('btn_reset')) +
                Design.btn(UIMap.classes.selectAllBtn + ' st-act', 'ButtonIconAcceptLoot', 36, 20, sendTxt,
                    sendTxt + ' ' + safeLoca('LAB', 'SelectedResource', t('selected')), '<span class="st-badge">0</span>') +
                Design.btn('btnClose', 'Close', 20, 18, safeLoca('LAB', 'Close', t('close')), '', '', 'data-dismiss="modal"') +
                '</div>'
            );
            Design.flushIcons();
            updateSelectCounter();
        }

        // Keeps the dialog inside the window: the list of lots gets the remaining
        // height and the header follows its scrollbar (Buff Manager fitTable).
        function fitTable() {
            try {
                var $m = $('#' + UIMap.ids.modal);
                if (!$m.length || !$m.is(':visible')) return;
                var tb  = $m.find('.' + UIMap.classes.tradesContainer)[0];
                var dlg = $m.find('.modal-dialog')[0];
                if (!tb || !dlg) return;
                var winH   = Number($(window).height()) || 700;
                var chrome = dlg.offsetHeight - tb.offsetHeight;
                tb.style.maxHeight = Math.max(150, Math.min(520, winH - 60 - chrome)) + 'px';
                var sw = tb.offsetWidth - tb.clientWidth;
                $m.find('.st-ghead, .st-grid .' + UIMap.classes.addRowContainer)
                    .css('padding-right', (sw > 0 ? sw : 0) + 'px');
            } catch (e) {}
        }

        function updateModeButtons() {
            var isMarket = SettingsService.isMarketModeON();
            $('#' + UIMap.ids.modeMarketBtn).toggleClass('st-act', isMarket);
            $('#' + UIMap.ids.modeFriendBtn).toggleClass('st-act', !isMarket);
            $('#tableHeader').text(safeLoca('LAB', isMarket ? 'Lot' : 'Friends', isMarket ? t('lot') : t('friends')));
        }

        function renderSlotInfo(remaining) {
            if (!SettingsService.isMarketModeON()) {
                $('#' + UIMap.ids.slotInfo).hide();
                return;
            }
            if (remaining === undefined) remaining = SlotCapacity.getRemainingMarketCapacity();
            var maxCoins  = SlotCapacity.getMaxCoinsSlots();
            var total     = maxCoins + 1;
            var used      = total - remaining;
            var cls  = remaining === 0 ? 'st-bad' : remaining <= 2 ? 'st-warn' : 'st-good';
            var warn = remaining === 0
                ? ' <span class="st-bad">&#9888; ' + escAttr(safeLoca('LAB', 'NoSlots', t('no_slots'))) + '</span>'
                : ' <span class="st-dim">(' + escAttr(lbl(safeLoca('LAB', 'Available', t('available')))) + ': ' + remaining + ')</span>';

            $('#' + UIMap.ids.slotInfo)
                .show()
                .html(Design.icon(['Trade', SCRIPT_CONST.MODE_ICONS.MARKET], 20, 18) +
                    escAttr(lbl(safeLoca('LAB', 'Slot', t('slot')))) + ': <b class="' + cls + '">' + used + ' / ' + total + '</b>' + warn);
            Design.flushIcons();
        }

        // The "select all" box in the table header follows the row checkboxes.
        function syncSelectAll($boxes, checked, remaining) {
            var $all = $('#' + UIMap.ids.modal).find('.FT_SelectAllChk');
            if (!$all.length) return;
            var total = $boxes.length;
            var limit = SettingsService.isMarketModeON()
                ? Math.min(total, remaining !== undefined ? remaining : SlotCapacity.getRemainingMarketCapacity()) : total;
            $all.prop('disabled', limit <= 0 && checked === 0)
                .prop('checked', checked > 0 && checked >= limit);
            $all.closest('.st-check').toggleClass('st-part', checked > 0 && checked < limit);
        }

        function updateSelectCounter(remaining) {
            var $counter = $('#' + UIMap.ids.selectCounter);
            var $boxes   = $('.' + UIMap.classes.selectTrade);
            var checked  = $boxes.filter(':checked').length;
            var isMarket = SettingsService.isMarketModeON();

            if (isMarket && remaining === undefined) {
                remaining = SlotCapacity.getRemainingMarketCapacity();
            }

            // Selected rows are highlighted; the footer buttons follow the selection.
            $boxes.each(function () {
                $(this).closest('.row').toggleClass('st-sel', !!this.checked);
            });
            var $m = $('#' + UIMap.ids.modal);
            $m.find('.' + UIMap.classes.selectAllBtn).prop('disabled', checked === 0)
                .find('.st-badge').text(checked);
            syncSelectAll($boxes, checked, remaining);

            if (!isMarket) {
                $counter.text('');
                $boxes.prop('disabled', false);
                return;
            }

            var cls = checked === 0 ? ''
                : checked < remaining ? 'st-good'
                : checked === remaining ? 'st-warn'
                : 'st-bad';

            $counter.html(
                Design.icon('CheckMarkYellow', 18, 18) +
                escAttr(lbl(t('selected'))) + ': <b' + (cls ? ' class="' + cls + '"' : '') + '>' +
                checked + ' / ' + remaining + '</b>'
            );
            Design.flushIcons();

            $boxes.each(function () {
                if (!$(this).prop('checked')) {
                    $(this).prop('disabled', checked >= remaining);
                }
            });
        }

        function createSettlersDropdown(selectId, items, width) {
            var $wrapper = $('<div>', {
                'class': 'st-select-wrapper',
                style:   'width:100%;max-width:' + (width || '110px') + ';'
            });

            var $hiddenSelect = $('<select>', {
                id:      selectId,
                style:   'display:none !important;'
            });

            var firstVal   = items.length ? items[0].value : '';
            var firstLabel = items.length ? items[0].label : '';

            for (var i = 0; i < items.length; i++) {
                var it = items[i];
                var $opt = $('<option>', { value: it.value }).text(it.label);
                if (i === 0) $opt.prop('selected', true);
                $hiddenSelect.append($opt);
            }

            var $trigger = $('<div>', {
                'class': 'st-select-trigger',
                title:   firstLabel,
                html:    '<span class="st-select-label">' + firstLabel + '</span>' +
                    '<span class="st-select-arrow">&#9660;</span>'
            });

            var $menu = $('<div>', {
                'class': 'st-select-menu'
            });
            if (items.length > 5) {
                $menu.append('<div class="st-select-search-wrap"><input type="text" class="st-select-search" placeholder="' +
                    escAttr(safeLoca("LAB", "Filter", t('search_placeholder'))) + '"></div>');
            }

            for (var j = 0; j < items.length; j++) {
                var item = items[j];
                var $optDiv = $('<div>', {
                    'class':      'st-select-option' + (j === 0 ? ' selected' : ''),
                    'data-value': item.value,
                    title:        item.label,
                    text:         item.label
                });
                $menu.append($optDiv);
            }

            $wrapper.append($hiddenSelect, $trigger, $menu);
            return $wrapper;
        }

        function addTradeRow(mode) {
            var isClassic  = SettingsService.isClassicInput();
            var inputOffer = createNumberInput(UIMap.ids.addOfferInput(mode), 1, isClassic ? '65px' : '75px');
            var inputCost  = createNumberInput(UIMap.ids.addCostInput(mode), 1, isClassic ? '65px' : '75px');

            var offerCol, costCol;

            if (isClassic) {
                var categories = GameDataSource.getResourceList();
                var selectOffer = createResourceSelect(UIMap.ids.offerSelect(mode), categories, _selectedOfferRes);
                var selectCost  = createResourceSelect(UIMap.ids.costSelect(mode), categories, _selectedCostRes);

                var offerIcon = $('<div>', {
                    'class': UIMap.classes.offerResourceImg,
                    style:   'display:inline-block;vertical-align:middle;margin-right:4px;',
                    html:    getItemIconTag(_selectedOfferRes, null, '20px')
                });

                var costIcon = $('<div>', {
                    'class': UIMap.classes.costResourceImg,
                    style:   'display:inline-block;vertical-align:middle;margin-right:4px;',
                    html:    getItemIconTag(_selectedCostRes, null, '20px')
                });

                offerCol = $('<div>', { style: 'white-space:nowrap;line-height:26px;' })
                    .append(offerIcon, inputOffer, selectOffer);
                costCol  = $('<div>', { style: 'white-space:nowrap;line-height:26px;' })
                    .append(costIcon, inputCost, selectCost);
            } else {
                var offerItemInfo = GameDataSource.getItemInfo(_selectedOfferRes);
                var offerItemName = offerItemInfo ? offerItemInfo.localizedName : getItemLocalizedName(_selectedOfferRes);
                var offerSlotBtn  = $('<div>', {
                    id:        UIMap.ids.offerSlotBtn,
                    'class':   'st-slot-btn st-btn st-sm st-icon',
                    title:     offerItemName + ' (' + safeLoca("LAB", "Select", t('click_select')) + ')',
                    style:     'display:inline-block;vertical-align:middle;margin-right:6px;',
                    html:      getItemIconTag(_selectedOfferRes, null, '20px')
                });

                var costItemInfo = GameDataSource.getItemInfo(_selectedCostRes);
                var costItemName = costItemInfo ? costItemInfo.localizedName : getItemLocalizedName(_selectedCostRes);
                var costSlotBtn  = $('<div>', {
                    id:        UIMap.ids.costSlotBtn,
                    'class':   'st-slot-btn st-btn st-sm st-icon',
                    title:     costItemName + ' (' + safeLoca("LAB", "Select", t('click_select')) + ')',
                    style:     'display:inline-block;vertical-align:middle;margin-right:6px;',
                    html:      getItemIconTag(_selectedCostRes, null, '20px')
                });

                offerCol = $('<div>', { style: 'white-space:nowrap;line-height:26px;' })
                    .append(offerSlotBtn, inputOffer);
                costCol  = $('<div>', { style: 'white-space:nowrap;line-height:26px;' })
                    .append(costSlotBtn, inputCost);
            }

            var targetDropdown;
            if (mode === SCRIPT_CONST.TRADE_TYPES.FRIEND) {
                var friends = GameDataSource.getFriendsList();
                var friendItems = [];
                for (var f = 0; f < friends.length; f++) {
                    friendItems.push({ value: friends[f].id, label: friends[f].name });
                }
                if (!friendItems.length) {
                    friendItems.push({ value: 0, label: safeLoca("LAB", "None", t('none')) });
                }
                targetDropdown = createSettlersDropdown(UIMap.ids.friendSelector(mode), friendItems, '140px');
            } else {
                var marketItems = [];
                for (var l = 1; l <= 4; l++) {
                    marketItems.push({ value: l, label: formatFraction(l) });
                }
                targetDropdown = createSettlersDropdown(UIMap.ids.marketSelector(mode), marketItems, '90px');
            }

            var addBtnImg = '';
            addBtnImg = Design.icon('AvatarAdd', 20, 20);
            if (!addBtnImg) {
                addBtnImg = '<span>+</span>';
            }

            var addBtn = $('<div>', {
                id:        UIMap.classes.addTradeBtn,
                'class':   UIMap.classes.addTradeBtn + ' st-add-btn st-btn st-sm st-icon',
                title:     safeLoca("LAB", "Add", t('add_lot')),
                html:      addBtnImg
            });

            var targetCol = $('<div>', { 'class': 'nohide', style: 'white-space:nowrap;line-height:26px;overflow:visible;' })
                .append(targetDropdown);
            var actionCol = $('<div>', { style: 'white-space:nowrap;line-height:26px;' })
                .append(addBtn);

            var row = createTableRow([
                [4, offerCol],
                [4, costCol],
                [2, targetCol],
                [2, actionCol]
            ], false);

            $('#' + UIMap.ids.modalData + ' .container-fluid .' + UIMap.classes.addRowContainer).append(row);
            Design.flushIcons();
        }

        function renderTradeRow(item, index) {
            var delBtn = $('<div>', {
                'class':      UIMap.classes.deleteTrade + ' st-del',
                'data-index': index,
                title:        safeLoca('LAB', 'Delete', t('delete')),
                html:         Design.has('Close') ? '' : getItemIconTag('Close', null, '20px')
            });

            var sendBtn = $('<div>', {
                'class':      UIMap.classes.sendTrade + ' st-ico-btn',
                'data-index': index,
                title:        safeLoca('LAB', 'Trade', t('send_lot')),
                html:         Design.icon('Trade', 24, 22) || getItemIconTag('Trade', null, '22px')
            });

            var checkBox = $('<label>', { 'class': 'st-check st-check-row', title: safeLoca('LAB', 'Select', t('select')) })
                .append($('<input>', {
                    type:         'checkbox',
                    'class':      UIMap.classes.selectTrade,
                    'data-index': index
                }))
                .append('<span class="st-check-box"></span>');

            var actions = $('<div>', { 'class': 'st-acts' }).append(checkBox, sendBtn, delBtn);

            var offerName = getItemLocalizedName(item.offerResName);
            var costName  = getItemLocalizedName(item.costResName);

            // Icon, amount and name, like the buff column of the Buff Manager table.
            var offerView = '<span class="st-res" title="' + escAttr(offerName) + '">' +
                getItemIconTag(item.offerResName, null, '22px') + '<b>' + escAttr(item.offerResAmount) + '</b>' +
                '<span class="st-rn">' + escAttr(offerName) + '</span></span>';
            var costView  = '<span class="st-res" title="' + escAttr(costName) + '">' +
                getItemIconTag(item.costResName, null, '22px') + '<b>' + escAttr(item.costResAmount) + '</b>' +
                '<span class="st-rn">' + escAttr(costName) + '</span></span>';

            var targetView = '<span class="st-tv">' + escAttr(formatFraction(item.UserName)) + '</span>';

            return createTableRow([
                [4, offerView],
                [4, costView],
                [2, targetView],
                [2, actions]
            ], false);
        }

        // Game-styled dropdown (same look as .st-select-*): the hidden <select> keeps
        // the value for handleAddTrade; the visible menu has category headers + search.
        function createResourceSelect(id, categories, selectedVal) {
            var optHtml = [], menuHtml = [];
            var selLabel = '', firstLabel = '';
            menuHtml.push('<div class="st-select-search-wrap"><input type="text" class="st-select-search" placeholder="' +
                escAttr(safeLoca("LAB", "Filter", t('search_placeholder'))) + '"></div>');
            for (var c = 0; c < categories.length; c++) {
                var cat = categories[c];
                optHtml.push('<optgroup label="' + escAttr(cat.localizedCategoryName) + '">');
                menuHtml.push('<div class="st-select-group">' + escAttr(cat.localizedCategoryName) + '</div>');
                for (var i = 0; i < cat.items.length; i++) {
                    var it    = cat.items[i];
                    var lbl   = it.localizedName || it.name;
                    var isSel = !!selectedVal && selectedVal === it.name;
                    if (!firstLabel) firstLabel = lbl;
                    if (isSel) selLabel = lbl;
                    optHtml.push('<option value="' + escAttr(it.name) + '"' + (isSel ? ' selected="selected"' : '') + '>' + escAttr(lbl) + '</option>');
                    menuHtml.push('<div class="st-select-option' + (isSel ? ' selected' : '') + '" data-value="' + escAttr(it.name) +
                        '" title="' + escAttr(lbl) + '">' + escAttr(lbl) + '</div>');
                }
                optHtml.push('</optgroup>');
            }
            if (!selLabel) selLabel = firstLabel;
            return $(
                '<div class="st-select-wrapper st-res-select" style="width:150px;margin-left:4px;">' +
                '<select id="' + id + '" style="display:none !important;">' + optHtml.join('') + '</select>' +
                '<div class="st-select-trigger" title="' + escAttr(selLabel) + '">' +
                '<span class="st-select-label">' + escAttr(selLabel) + '</span>' +
                '<span class="st-select-arrow">&#9660;</span>' +
                '</div>' +
                '<div class="st-select-menu st-res-menu">' + menuHtml.join('') + '</div>' +
                '</div>'
            );
        }

        function createNumberInput(id, value, width) {
            return $('<input>', {
                type:    'number',
                id:      id,
                name:    id,
                value:   value || 1,
                min:     1,
                'class': 'form-control',
                style:   'display:inline-block;width:' + (width || '75px') + ';height:26px;vertical-align:middle;text-align:right;'
            });
        }

        return {
            renderHeader:        renderHeader,
            renderBody:          renderBody,
            renderFooter:        renderFooter,
            addTradeRow:         addTradeRow,
            renderTradeRow:      renderTradeRow,
            renderSlotInfo:      renderSlotInfo,
            updateModeButtons:   updateModeButtons,
            updateSelectCounter: updateSelectCounter,
            fitTable:            fitTable,
            renderTitle:         renderTitle,
            toggleSettings:      toggleSettings,
            renderSettings:      renderSettings
        };
    })();

    // ─── Actions Service ──────────────────────────────────────────────────────

    var ActionsService = (function () {

        function init() {
            var $modal     = $('#' + UIMap.ids.modal);
            var $modalData = $('#' + UIMap.ids.modalData).css({ 'padding-top': '4px' });

            $modalData
                .off('click', '.' + UIMap.classes.modeBtn)
                .on('click',  '.' + UIMap.classes.modeBtn, handleModeSwitch)
                .off('click', '.' + UIMap.classes.deleteTrade)
                .on('click',  '.' + UIMap.classes.deleteTrade, handleDeleteTrade)
                .off('click', '.' + UIMap.classes.sendTrade)
                .on('click',  '.' + UIMap.classes.sendTrade, handleSendTrade)
                .off('click', '.' + UIMap.classes.addTradeBtn)
                .on('click',  '.' + UIMap.classes.addTradeBtn, handleAddTrade)
                .off('click', '#' + UIMap.ids.offerSlotBtn)
                .on('click',  '#' + UIMap.ids.offerSlotBtn, function () {
                    ItemPickerModal.open('offer', function (selectedName) {
                        _selectedOfferRes = selectedName;
                        var info = GameDataSource.getItemInfo(selectedName);
                        var locName = info ? info.localizedName : getItemLocalizedName(selectedName);
                        $('#' + UIMap.ids.offerSlotBtn)
                            .html(getItemIconTag(selectedName, null, '20px'))
                            .attr('title', locName + ' (' + safeLoca("LAB", "Select", t('click_select')) + ')');
                    }, _selectedOfferRes);
                })
                .off('click', '#' + UIMap.ids.costSlotBtn)
                .on('click',  '#' + UIMap.ids.costSlotBtn, function () {
                    ItemPickerModal.open('cost', function (selectedName) {
                        _selectedCostRes = selectedName;
                        var info = GameDataSource.getItemInfo(selectedName);
                        var locName = info ? info.localizedName : getItemLocalizedName(selectedName);
                        $('#' + UIMap.ids.costSlotBtn)
                            .html(getItemIconTag(selectedName, null, '20px'))
                            .attr('title', locName + ' (' + safeLoca("LAB", "Select", t('click_select')) + ')');
                    }, _selectedCostRes);
                })
                .off('click', '#' + UIMap.ids.modeRichBtn)
                .on('click',  '#' + UIMap.ids.modeRichBtn, function () {
                    var $b = $(this);
                    var toRich = SettingsService.isClassicInput ? SettingsService.isClassicInput() : !$b.hasClass('active');
                    SettingsService.setClassicInput(!toRich);
                    $b.toggleClass('active', toRich);
                    $b.attr('title', $b.attr(toRich ? 'data-title-on' : 'data-title-off') || '');
                    closeSelectMenus();
                    $('.' + UIMap.classes.addRowContainer).empty();
                    UIRenderer.addTradeRow(SettingsService.getTradeModeType());
                    UIRenderer.fitTable();
                })
                .off('change', '[id^="' + UIMap.ids.offerSelectStr + '"]')
                .on('change',  '[id^="' + UIMap.ids.offerSelectStr + '"]', function () {
                    var val = $(this).val();
                    _selectedOfferRes = val;
                    $('.' + UIMap.classes.offerResourceImg).html(getItemIconTag(val, null, '20px'));
                })
                .off('change', '[id^="' + UIMap.ids.costSelectStr + '"]')
                .on('change',  '[id^="' + UIMap.ids.costSelectStr + '"]', function () {
                    var val = $(this).val();
                    _selectedCostRes = val;
                    $('.' + UIMap.classes.costResourceImg).html(getItemIconTag(val, null, '20px'));
                })
                .off('change', '.' + UIMap.classes.selectTrade)
                .on('change',  '.' + UIMap.classes.selectTrade, handleCheckboxChange)
                .off('input change', '[id^="' + UIMap.ids.offerInputStr + '"]')
                .on('input change',  '[id^="' + UIMap.ids.offerInputStr + '"]', handleInputSanitize)
                .off('input change', '[id^="' + UIMap.ids.costInputStr  + '"]')
                .on('input change',  '[id^="' + UIMap.ids.costInputStr  + '"]', handleInputSanitize)
                .off('click', '.st-select-trigger')
                .on('click',  '.st-select-trigger', function (e) {
                    e.stopPropagation();
                    var $wrap = $(this).closest('.st-select-wrapper');
                    var $menu = $wrap.find('.st-select-menu');
                    var wasOpen = $menu.is(':visible') || $('.st-select-menu.st-portal:visible').filter(function () { return $(this).data('stWrap') === $wrap[0]; }).length > 0;
                    closeSelectMenus();
                    $menu = $wrap.find('.st-select-menu');
                    if (!wasOpen && $menu.length) {
                        try { positionSelectMenu($(this), $menu, $wrap, $modal[0]); } catch (eP) { $menu.show(); }
                        var $srch = $menu.find('.st-select-search');
                        if ($srch.length) {
                            $srch.val('').trigger('input');
                            setTimeout(function () { try { $srch.focus(); } catch (eF) {} }, 0);
                        }
                        var $cur = $menu.find('.st-select-option.selected');
                        if ($cur.length) $menu.scrollTop(Math.max(0, $cur[0].offsetTop - 70));
                    }
                });

            // Menu handlers live on the modal root: open menus are moved there (outside modalData).
            $modal
                .off('keydown keypress', '.st-select-search')
                .on('keydown keypress',  '.st-select-search', function (e) {
                    e.stopPropagation();
                    if (e.type === 'keydown' && (e.keyCode === 13 || e.which === 13)) {
                        e.preventDefault();
                        var $first = $(this).closest('.st-select-menu').children('.st-select-option').filter(function () { return this.style.display !== 'none'; }).first();
                        if ($first.length) $first.trigger('click');
                    }
                })
                .off('mousedown', '.st-select-search')
                .on('mousedown',  '.st-select-search', function (e) {
                    e.stopPropagation();
                    var el = this; setTimeout(function () { try { el.focus(); } catch (eF) {} }, 0);
                })
                .off('input keyup change paste', '.st-select-search')
                .on('input keyup change paste',  '.st-select-search', function (e) {
                    if (e && e.type === 'keyup') e.stopPropagation();
                    var inp = this;
                    if (e && e.type === 'paste') { setTimeout(function () { $(inp).trigger('change'); }, 0); return; }
                    if (inp._stLastQ === inp.value && e && e.type !== 'change') return;
                    inp._stLastQ = inp.value;
                    var q = String(this.value || '').toLowerCase().trim();
                    var $head = null, headHas = false;
                    $(this).closest('.st-select-menu').children('.st-select-group, .st-select-option').each(function () {
                        if (this.className.indexOf('st-select-group') !== -1) {
                            if ($head) $head.toggle(headHas);
                            $head = $(this); headHas = false;
                            return;
                        }
                        var txt = String(this.textContent || '').toLowerCase();
                        var val = String(this.getAttribute('data-value') || '').toLowerCase();
                        var ok  = !q || txt.indexOf(q) !== -1 || val.indexOf(q) !== -1;
                        this.style.display = ok ? '' : 'none';
                        if (ok) headHas = true;
                    });
                    if ($head) $head.toggle(headHas);
                })
                .off('click', '.st-select-menu')
                .on('click',  '.st-select-menu', function (e) { e.stopPropagation(); })
                .off('click', '.st-select-option')
                .on('click',  '.st-select-option', function (e) {
                    e.stopPropagation();
                    var $optDiv  = $(this);
                    var val      = $optDiv.attr('data-value');
                    var label    = $optDiv.text();
                    var $ownMenu = $optDiv.closest('.st-select-menu');
                    var $wrap    = $optDiv.closest('.st-select-wrapper');
                    if (!$wrap.length) $wrap = $($ownMenu.data('stWrap'));
                    var $select  = $wrap.find('select');
                    var $trigger = $wrap.find('.st-select-trigger');

                    $select.val(val).trigger('change');
                    $select.find('option').prop('selected', false);
                    $select.find('option[value="' + val + '"]').prop('selected', true);

                    $trigger.find('.st-select-label').text(label);
                    $trigger.attr('title', label);

                    $ownMenu.find('.st-select-option').removeClass('selected');
                    $optDiv.addClass('selected');

                    closeSelectMenus();
                });

            $modal.off('click.stDropdown').on('click.stDropdown', function () {
                closeSelectMenus();
            });
            $modal.find('.modal-body, .container-fluid').off('scroll.stDropdown').on('scroll.stDropdown', function () {
                closeSelectMenus();
            });
            $(window).off('resize.stDropdown').on('resize.stDropdown', function () {
                closeSelectMenus();
            });

            $modal
                .off('click', '.' + UIMap.classes.resetBtn)
                .on('click',  '.' + UIMap.classes.resetBtn, handleReset)
                .off('click', '.' + UIMap.classes.selectAllBtn)
                .on('click',  '.' + UIMap.classes.selectAllBtn, handleSubmitAllSelected)
                .off('click', '.' + UIMap.classes.saveTemplateBtn)
                .on('click',  '.' + UIMap.classes.saveTemplateBtn, handleSaveTemplate)
                .off('click', '.' + UIMap.classes.loadTemplateBtn)
                .on('click',  '.' + UIMap.classes.loadTemplateBtn, handleLoadTemplate);

            $('.' + UIMap.classes.tradesContainer).sortable({ items: '.row', update: handleSortTrades });

            Design.bindTips($modal);

            // "Select all" in the table header ticks rows up to the free market slots.
            $modalData.off('change.stAll').on('change.stAll', '.FT_SelectAllChk', function () {
                var $boxes = $('.' + UIMap.classes.selectTrade);
                if (!$(this).prop('checked')) {
                    $boxes.prop('checked', false);
                } else {
                    var limit = SettingsService.isMarketModeON() ? SlotCapacity.getRemainingMarketCapacity() : $boxes.length;
                    var n = $boxes.filter(':checked').length;
                    $boxes.each(function () {
                        if (n >= limit) return false;
                        if (!this.checked) { this.checked = true; n++; }
                    });
                }
                UIRenderer.updateSelectCounter();
            });
            $modalData.off('click.stSet').on('click.stSet', '.FT_SettingsBtn', function () { UIRenderer.toggleSettings(); });
            $modalData.off('click.stDelay').on('click.stDelay', '.FT_DelaySeg', function () {
                SettingsService.setSendDelay($(this).attr('data-v'));
                UIRenderer.renderSettings();
            });
            $modal.off('shown.bs.modal.stFit').on('shown.bs.modal.stFit', function () { UIRenderer.fitTable(); });
            $(window).off('resize.stFit').on('resize.stFit', function () { UIRenderer.fitTable(); });
        }

        function handleCheckboxChange() {
            UIRenderer.updateSelectCounter();
        }

        function handleModeSwitch() {
            var clickedMode = $(this).attr('data-mode');
            var isMarket    = SettingsService.isMarketModeON();
            var currentMode = isMarket ? SCRIPT_CONST.TRADE_TYPES.MARKET : SCRIPT_CONST.TRADE_TYPES.FRIEND;
            if (clickedMode === currentMode) return;

            SettingsService.getState().tradesData.isMarketTradeMode =
                (clickedMode === SCRIPT_CONST.TRADE_TYPES.MARKET);

            UIRenderer.updateModeButtons();
            $('.' + UIMap.classes.addRowContainer).empty();
            UIRenderer.addTradeRow(clickedMode);
            UIRenderer.renderBody();
            SettingsService.saveSettings();
        }

        function handleSendTrade() {
            if ($(this).css('pointer-events') === 'none') return;
            var index  = $(this).data('index');
            var trades = SettingsService.getCurrentTrades();
            disableSendButtons();
            TradeService.send([trades[index]]);
        }

        function handleSortTrades(event, ui) {
            var currentIndex = ui.item.find('.' + UIMap.classes.deleteTrade).data('index');
            var nextElement  = ui.item.nextAll('.row').find('.' + UIMap.classes.deleteTrade).first();
            var nextIndex    = nextElement.length ? nextElement.data('index') : null;
            var state        = SettingsService.getState();
            var trades       = SettingsService.getCurrentTrades();
            var moved        = trades[currentIndex];
            if (moved === undefined) return;
            trades.splice(currentIndex, 1);
            if (nextIndex !== null && trades[nextIndex] !== undefined) {
                trades.splice(trades.indexOf(trades[nextIndex]), 0, moved);
            } else {
                trades.push(moved);
            }
            if (SettingsService.isMarketModeON()) { state.tradesData.marketTrades  = trades; }
            else                                  { state.tradesData.friendsTrades = trades; }
            SettingsService.setState(state);
            SettingsService.saveSettings();
            UIRenderer.renderBody();
        }

        function handleDeleteTrade() {
            SettingsService.removeTrade($(this).data('index'));
            UIRenderer.renderBody();
            SettingsService.saveSettings();
        }

        function handleAddTrade() {
            var mode           = SettingsService.getTradeModeType();
            var isClassic      = SettingsService.isClassicInput();
            var offerResName   = isClassic
                ? ($('#' + UIMap.ids.offerSelect(mode)).val() || _selectedOfferRes || 'Fish')
                : (_selectedOfferRes || 'Fish');
            var offerResAmount = parseInt($('#' + UIMap.ids.addOfferInput(mode)).val(), 10);
            var costResName    = isClassic
                ? ($('#' + UIMap.ids.costSelect(mode)).val() || _selectedCostRes || 'Coin')
                : (_selectedCostRes || 'Coin');
            var costResAmount  = parseInt($('#' + UIMap.ids.addCostInput(mode)).val(), 10);

            if (!offerResAmount || !costResAmount || offerResAmount <= 0 || costResAmount <= 0) {
                TradeNotify.alertCannotAfford();
                return;
            }

            var userId = 0, userName;
            if (mode === SCRIPT_CONST.TRADE_TYPES.FRIEND) {
                var $fs = $('#' + UIMap.ids.friendSelector(mode));
                userId   = parseInt($fs.val(), 10);
                userName = $fs.find('option:selected').text();
            } else {
                userName = parseInt($('#' + UIMap.ids.marketSelector(mode)).find('option:selected').val(), 10);
            }

            SettingsService.getCurrentTrades().push({
                offerResName:   offerResName,
                offerResAmount: offerResAmount,
                costResName:    costResName,
                costResAmount:  costResAmount,
                userId:         userId,
                UserName:       userName
            });

            SettingsService.saveSettings();
            UIRenderer.renderBody();
        }

        function handleReset() {
            var wasMarket = SettingsService.isMarketModeON();
            SettingsService.resetState();
            SettingsService.saveSettings();
            UIRenderer.renderTitle('');
            if (!wasMarket) {
                UIRenderer.updateModeButtons();
                $('.' + UIMap.classes.addRowContainer).empty();
                UIRenderer.addTradeRow(SettingsService.getTradeModeType());
            }
            UIRenderer.renderBody();
        }

        function handleSubmitAllSelected() {
            var current = SettingsService.getCurrentTrades();
            var trades  = [];
            $('.' + UIMap.classes.selectTrade + ':checked').each(function () {
                var idx = $(this).data('index');
                if (idx !== undefined) trades.push(current[parseInt(idx, 10)]);
            });
            if (!trades.length) return;
            $('#' + UIMap.ids.modal).modal('hide');
            TradeService.send(trades);
        }

        function handleSaveTemplate() {
            if (buildTemplates) buildTemplates.save(SettingsService.getState().tradesData);
        }

        function handleLoadTemplate() {
            if (buildTemplates) buildTemplates.load();
        }

        function handleInputSanitize() {
            var v = this.value.replace(/\D/g, '');
            this.value = v ? Math.max(1, parseInt(v, 10)) : 1;
        }

        function disableSendButtons() {
            $('.' + UIMap.classes.sendTrade).css({ opacity: 0.5, 'pointer-events': 'none' });
            setTimeout(function () {
                $('.' + UIMap.classes.sendTrade).css({ opacity: 1, 'pointer-events': '' });
            }, SCRIPT_CONST.BUTTON_COOLDOWN);
        }

        return { init: init };
    })();

    // ─── Trade Service ────────────────────────────────────────────────────────

    var TradeService = (function () {

        function send(trades) {
            if (!Array.isArray(trades) || !trades.length) { TradeNotify.alertCannotAfford(); return; }

            var isMarket = SettingsService.isMarketModeON();

            var filtered = [];
            for (var t = 0; t < trades.length; t++) {
                var ok = isMarket ? (trades[t].userId === 0) : (trades[t].userId !== 0);
                if (ok) filtered.push(trades[t]);
            }
            if (!filtered.length) return;

            if (isMarket) {
                var remaining = SlotCapacity.getRemainingMarketCapacity();
                if (remaining <= 0) { TradeNotify.alertNoSlots(); return; }
                if (filtered.length > remaining) {
                    TradeNotify.alertSlotsTrimmed(filtered.length, remaining);
                    filtered = filtered.slice(0, remaining);
                }
            }

            var slots           = [];
            var queue           = new TimedQueue(SettingsService.getSendDelay());
            var successCount    = 0;
            var totalTrades     = filtered.length;
            var playerResources = game.gi.mCurrentPlayerZone.GetResources(game.gi.mHomePlayer);

            var busyKeys = isMarket ? UserTradesReader.getBusyMarketSlotKeys() : {};

            for (var i = 0; i < filtered.length; i++) {
                var trade = filtered[i];
                if (!TradeValidator.isTradeAllowed(trade)) { totalTrades--; continue; }

                var tradeOffer = TradeOfferFactory.create(trade, playerResources);
                if (!tradeOffer) { totalTrades--; continue; }

                var slotInfo = null;
                if (isMarket) {
                    slotInfo = SlotCapacity.resolveSlot(busyKeys);
                    if (!slotInfo) { totalTrades--; continue; }
                    TradeOfferFactory.applyMarketRecipient(tradeOffer, trade, slotInfo);
                } else {
                    TradeOfferFactory.applyFriendRecipient(tradeOffer, trade);
                }

                slots.push({ slot: slotInfo, tr: trade });

                (function (offer, tr, si) {
                    TradeQueue.enqueue(queue, offer, tr, function () {
                        if (si) UserTradesReader.notePlaced(si.slotType, si.slotPos);
                        successCount++;
                        TradeNotify.showSuccess(tr, successCount, totalTrades);
                        refreshSlotUI();
                        watchSlots();
                    });
                })(tradeOffer, trade, slotInfo);
            }

            if (queue.len() > 0) {
                (function (capturedSlots) {
                    queue.add(function () {
                        setTimeout(function () {
                            LocalTradeInjector.injectMissing(capturedSlots);
                            refreshTrades();
                            refreshSlotUI();
                            watchSlots();
                        }, SCRIPT_CONST.TRADE_QUEUE_DELAY);
                    });
                })(slots);

                queue.run();
            }
        }

        function refreshSlotUI() {
            try {
                if ($('#' + UIMap.ids.slotInfo).length) {
                    var remaining = SettingsService.isMarketModeON() ? SlotCapacity.getRemainingMarketCapacity() : 0;
                    UIRenderer.renderSlotInfo(remaining);
                    UIRenderer.updateSelectCounter(remaining);
                }
            } catch (eR) {}
        }

        // Live slot counter: re-renders every 1.5 s while the trader window is
        // open (only when the numbers changed), so "Место X / Y" follows sends,
        // sales and expirations without reopening the window.
        var _slotTimer = null, _lastSlotSig = '';
        function watchSlots() {
            if (_slotTimer) return;
            _slotTimer = setInterval(function () {
                var $m = $('#' + UIMap.ids.modal);
                if (!$m.length || !$m.is(':visible')) {
                    if (!UserTradesReader.hasPending()) { clearInterval(_slotTimer); _slotTimer = null; }
                    return;
                }
                var sig = '';
                try { sig = String(UserTradesReader.getCountActiveTrades()); } catch (eS) {}
                if (sig !== _lastSlotSig) {
                    _lastSlotSig = sig;
                    refreshSlotUI();
                }
            }, 1500);
        }

        function refreshTrades() {
            try {
                game.gi.mClientMessages.SendMessagetoServer(SCRIPT_CONST.MSG.REFRESH_TRADES,     game.gi.mCurrentViewedZoneID, null);
                game.gi.mClientMessages.SendMessagetoServer(SCRIPT_CONST.MSG.REQUEST_TRADE_DATA, game.gi.mCurrentViewedZoneID, null);
            } catch (e) {}
        }

        return { send: send, refreshTrades: refreshTrades, watchSlots: watchSlots };
    })();

    // ─── Trade Validator ──────────────────────────────────────────────────────

    var TradeValidator = (function () {
        function isTradeAllowed(trade) {
            var isMarket = SettingsService.getState().tradesData.isMarketTradeMode;
            if (!isMarket && trade.userId === 0)  return false;
            if ( isMarket && trade.userId !== 0)  return false;
            if (!isMarket) {
                var friends  = GameDataSource.getFriendsList();
                var isFriend = false;
                for (var f = 0; f < friends.length; f++) {
                    if (friends[f].id == trade.userId) { isFriend = true; break; }
                }
                if (!isFriend) { TradeNotify.alertAddFriend(); return false; }
            }
            return true;
        }
        return { isTradeAllowed: isTradeAllowed };
    })();

    // ─── Trade Offer Factory ──────────────────────────────────────────────────

    var TradeOfferFactory = (function () {
        function create(trade, playerResources) {
            var offer = new (game.def("Communication.VO::dTradeOfferVO"));
            if (!applyOffer(offer, trade, playerResources)) return null;
            applyCost(offer, trade);
            return offer;
        }

        function applyMarketRecipient(offer, trade, slotInfo) {
            offer.receipientId = 0;
            offer.lots         = trade.UserName;
            offer.slotType     = slotInfo.slotType;
            offer.slotPos      = slotInfo.slotPos;
        }

        function applyFriendRecipient(offer, trade) {
            offer.receipientId = trade.userId;
            offer.slotType     = SCRIPT_CONST.SLOT_TYPE.FRIEND_TO_FRIEND;
            offer.lots         = 0;
            offer.slotPos      = 0;
        }

        function applyOffer(offer, trade, playerResources) {
            return TradeResources.getResourceDef(trade.offerResName)
                ? TradeResources.applyOfferResource(offer, trade, playerResources)
                : TradeResources.applyOfferBuff(offer, trade);
        }

        function applyCost(offer, trade) {
            if (TradeResources.getResourceDef(trade.costResName)) {
                TradeResources.applyCostResource(offer, trade);
            } else {
                TradeResources.applyCostBuff(offer, trade);
            }
        }

        return {
            create:               create,
            applyMarketRecipient: applyMarketRecipient,
            applyFriendRecipient: applyFriendRecipient
        };
    })();

    // ─── Trade Resources ──────────────────────────────────────────────────────

    var TradeResources = (function () {

        function getResourceDef(name) {
            if (name === 'Adventure_Gunpowder') return null;
            try {
                return swmmo.getDefinitionByName("ServerState::gEconomics").GetResourcesDefaultDefinition(name);
            } catch (e) {
                return null;
            }
        }

        function findTradableBuff(name, requiredAmount) {
            requiredAmount = requiredAmount || 1;
            try {
                var itemInfo = null;
                try { itemInfo = GameDataSource.getItemInfo(name); } catch (eInfo) {}
                var targetBuffName = itemInfo && itemInfo.buffName ? itemInfo.buffName : name;
                var targetResName  = itemInfo && itemInfo.resourceName ? itemInfo.resourceName : '';

                if (name.indexOf('FillDeposit_') === 0) {
                    targetBuffName = 'FillDeposit';
                    targetResName = name.replace('FillDeposit_', '');
                } else if (name === 'Adventure_Gunpowder') {
                    targetBuffName = 'Adventure';
                    targetResName = 'Gunpowder';
                }

                var buffs = getStarBuffs();
                if (!buffs) buffs = [];

                var candidate = null;
                var bLen = buffs.length || 0;
                for (var i = 0; i < bLen; i++) {
                    var item = buffs[i];
                    if (!item && buffs.getItemAt) item = buffs.getItemAt(i);
                    if (!item) continue;
                    var def = item.GetBuffDefinition ? item.GetBuffDefinition() : null;
                    var bType = item.GetType ? item.GetType() : '';
                    var buffName = def ? def.GetName_string() : bType;
                    if (!buffName) buffName = bType;
                    var resName = item.GetResourceName_string ? item.GetResourceName_string() : '';
                    var isMatch = false;

                    if (targetBuffName === 'FillDeposit' || name.indexOf('FillDeposit_') === 0) {
                        if ((buffName === 'FillDeposit' || bType === 'FillDeposit') && resName === targetResName) isMatch = true;
                    } else if (name === 'Adventure_Gunpowder') {
                        isMatch = (buffName === 'Adventure' || bType === 'Adventure') && resName === 'Gunpowder';
                    } else if (buffName === name || resName === name || (buffName === targetBuffName && (!targetResName || resName === targetResName))) {
                        isMatch = true;
                    }

                    if (isMatch && (!def || (def.IsTradable && def.IsTradable(resName)))) {
                        var vo = item.CreateBuffVOFromBuff ? item.CreateBuffVOFromBuff() : item;
                        if (vo.amount >= requiredAmount) {
                            return vo;
                        }
                        if (!candidate) candidate = vo;
                    }
                }
                return candidate;
            } catch (e) {
                debug("findTradableBuff error: " + e);
                return null;
            }
        }

        function applyOfferResource(offer, trade, playerResources) {
            var amount = trade.offerResAmount;
            if (SettingsService.isMarketModeON()) amount *= trade.UserName;
            try {
                if (!playerResources.HasPlayerResource(trade.offerResName, amount)) {
                    TradeNotify.alertCannotAfford();
                    return false;
                }
            } catch (e) {
                TradeNotify.alertCannotAfford();
                return false;
            }
            var res = new (game.def("Communication.VO::dResourceVO"));
            res.amount = res.producedAmount = trade.offerResAmount;
            res.name_string = trade.offerResName;
            offer.offerRes = res;
            return true;
        }

        function applyOfferBuff(offer, trade) {
            var buff = findTradableBuff(trade.offerResName, trade.offerResAmount);
            if (!buff || buff.amount < trade.offerResAmount) {
                TradeNotify.alertCannotAfford();
                return false;
            }
            buff.amount = trade.offerResAmount;
            offer.offerBuff = buff;
            return true;
        }

        function applyCostResource(offer, trade) {
            var res = new (game.def("Communication.VO::dResourceVO"));
            res.amount = res.producedAmount = trade.costResAmount;
            res.name_string = trade.costResName;
            offer.costsRes = res;
        }

        function applyCostBuff(offer, trade) {
            var buff = new (game.def("Communication.VO::dBuffVO"));
            buff.sourceZoneId = game.gi.mCurrentViewedZoneID;
            buff.amount = trade.costResAmount;
            buff.resourceName_string = trade.costResName;

            var itemInfo = GameDataSource.getItemInfo(trade.costResName);
            if (itemInfo) {
                if (itemInfo.type === 'adventure') {
                    buff.buffName_string = 'Adventure';
                    buff.resourceName_string = itemInfo.resourceName || trade.costResName;
                } else if (itemInfo.type === 'building') {
                    buff.buffName_string = 'BuildBuilding';
                    buff.resourceName_string = itemInfo.resourceName || trade.costResName;
                } else if (itemInfo.buffName === 'FillDeposit' || trade.costResName.indexOf('FillDeposit_') === 0) {
                    buff.buffName_string = 'FillDeposit';
                    buff.resourceName_string = itemInfo.resourceName || trade.costResName.replace('FillDeposit_', '');
                } else if (itemInfo.type === 'buff') {
                    buff.buffName_string = itemInfo.buffName || trade.costResName;
                    buff.resourceName_string = itemInfo.resourceName || trade.costResName;
                } else {
                    buff.buffName_string = getResourceTypeByName(trade.costResName);
                }
            } else if (trade.costResName.indexOf('FillDeposit_') === 0) {
                buff.buffName_string = 'FillDeposit';
                buff.resourceName_string = trade.costResName.replace('FillDeposit_', '');
            } else if (trade.costResName === 'Adventure_Gunpowder') {
                buff.buffName_string = 'Adventure';
                buff.resourceName_string = 'Gunpowder';
            } else {
                buff.buffName_string = getResourceTypeByName(trade.costResName);
            }

            offer.costsBuff = buff;
        }

        function getResourceTypeByName(name) {
            try {
                var nr = swmmo.getDefinitionByName("global").buildingGroup.GetNrFromName(name);
                if (nr !== 195) return 'BuildBuilding';
                var adv = swmmo.getDefinitionByName("AdventureSystem::cAdventureDefinition")
                    .map_AdventureName_AdventureDefinition.getItem(name);
                if (adv) return 'Adventure';
            } catch (e) {}
            return name;
        }

        return {
            getResourceDef:     getResourceDef,
            applyOfferResource: applyOfferResource,
            applyOfferBuff:     applyOfferBuff,
            applyCostResource:  applyCostResource,
            applyCostBuff:      applyCostBuff
        };
    })();

    // ─── Trade Queue ──────────────────────────────────────────────────────────

    var TradeQueue = {
        enqueue: function (queue, offer, trade, cb) {
            queue.add(function () {
                game.gi.mClientMessages.SendMessagetoServer(
                    SCRIPT_CONST.MSG.SEND_TRADE,
                    game.gi.mCurrentViewedZoneID,
                    offer
                );
                cb();
                try {
                    globalFlash.gui.mAvatarMessageList.AddMessage('TradeInitiated');
                } catch (e) {}
            });
        }
    };

    // ─── Trade Notify ─────────────────────────────────────────────────────────

    var TradeNotify = {
        alertCannotAfford: function () {
            game.showAlert(safeLoca('LAB', 'CannotAffordSendTrade', t('cannot_afford')));
        },
        alertAddFriend: function () {
            game.showAlert(safeLoca('QUL', 'SocialMedium8', t('friends')) + ' ' + safeLoca('LAB', 'AddFriend', t('add_friend')));
        },
        alertNoSlots: function () {
            game.showAlert(safeLoca('LAB', 'NoSlots', t('no_slots')));
        },
        alertSlotsTrimmed: function (req, allowed) {
            game.showAlert(
                safeLoca('LAB', 'OrdersWaiting', t('orders_waiting')) + ': ' + req + '. ' +
                safeLoca('LAB', 'RemainingItemsPerPlayer', t('allowed_slots')) + ': ' + allowed
            );
        },
        showSuccess: function (trade, success, total) {
            var msg = safeLoca('LAB', 'TradeOffer', t('trade_offer')) + ' ';
            msg += trade.userId === 0
                ? safeLoca('MES', 'TradeInitiated', t('trade_initiated'))
                : safeLoca('LAB', 'User', t('player')) + ': ' + trade.UserName;
            msg += ' (' + success + '/' + total + ')';
            game.showAlert(msg);
        }
    };

    // ─── Bootstrap & Initialization ───────────────────────────────────────────

    function OpenShortCutTraderModal() {
        try {
            if (!game.gi.isOnHomzone()) {
                var notHomeMsg = (typeof getText === 'function' ? getText('not_home', null) : '');
                if (!notHomeMsg || notHomeMsg.indexOf('RES not found') === 0) notHomeMsg = t('not_home');
                game.showAlert(notHomeMsg);
                return;
            }

            Design.inject();

            var state = SettingsService.getState();
            if (state.tradesData.zone_id !== game.gi.mCurrentViewedZoneID) SettingsService.resetState();

            $("div[role='dialog']:not(#" + UIMap.ids.modal + "):visible").modal('hide');
            $('#' + UIMap.ids.modal).remove();
            $('#FT_ItemPickerModal').remove();

            createModalWindow(UIMap.ids.modal, SCRIPT_CONST.NAME);
            var $win = $('#' + UIMap.ids.modal).addClass('st-ui');
            $win.find('.modal-content').css({ 'border': 'none', 'box-shadow': 'none' });
            // Buff Manager header: icon title, template tag and an own close button.
            var $head = $win.find('.modal-header');
            $head.children('a').remove();
            $head.find('.templateFile').remove();
            $head.append('<button type="button" class="st-x" data-dismiss="modal" title="' +
                escAttr(safeLoca('LAB', 'Close', t('close'))) + '"></button>');
            UIRenderer.renderTitle('');

            buildTemplates = new SaveLoadTemplate('short_trade', function (data, name) {
                UIRenderer.renderTitle(name);
                if (SettingsService.isMarketModeON()) {
                    data.friendsTrades = state.tradesData.friendsTrades;
                } else {
                    data.marketTrades  = state.tradesData.marketTrades;
                }
                data.isMarketTradeMode = state.tradesData.isMarketTradeMode;
                state.tradesData = data;
                SettingsService.setState(state);
                SettingsService.saveSettings();
                UIRenderer.renderBody();
            });

            $.extend(state.tradesData, settings.read(null, SCRIPT_CONST.PREFIX + '_SETTINGS'));
            SettingsService.setState(state);

            UIRenderer.renderHeader();
            UIRenderer.renderBody();
            UIRenderer.renderFooter();

            ActionsService.init();
            $('#' + UIMap.ids.modal + ':not(:visible)').modal({ backdrop: 'static' });
            TradeService.refreshTrades();
            TradeService.watchSlots();
        } catch (e) {
            debug('OpenShortCutTraderModal error: ' + e);
        }
    }

    function init() {
        try {
            TradeService.refreshTrades();
            window.OpenShortCutTraderModal = OpenShortCutTraderModal;
            addToolsMenuItem(SCRIPT_CONST.NAME, window.OpenShortCutTraderModal);
        } catch (e) {
            debug('ShortcutTrader.init error: ' + e);
        }
    }

    return {
        init:                 init,
        openModal:            OpenShortCutTraderModal,
        getUserTrades:        function () { return UserTradesReader.getUserTrades(); },
        getCountActiveTrades: function () { return UserTradesReader.getCountActiveTrades(); },
        isTradesReady:        function () { return UserTradesReader.isReady(); }
    };
})();

ShortcutTrader.init();