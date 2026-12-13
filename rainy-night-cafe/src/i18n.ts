import { extraActions, extraDish, local, stepLabels } from './extraMenu';
import type { BaseRecipeId, BaseIntermediateId, BaseStationOptionId } from './types';
import { loadSetting, saveSetting } from './platform';
import type {
  CounterSpotId,
  HeldItem,
  IntermediateId,
  KitchenStationId,
  Language,
  LocalizedText,
  RecipeId,
  StationOptionId,
} from './types';

export const LANG_STORAGE_KEY = 'hk_cafe_lang';

type ParamMap = Record<string, string | number>;

const MESSAGES = {
  'zh-HK': {
    // Document & Branding
    'game.title': '港式茶記',
    'lang.toggleLabel': '繁/EN',
    'lang.switchAria': '切換語言：繁體中文 / English',
    'lang.switchTitle': '切換語言 (繁/EN)',

    // Touch controls
    'touch.interact': '互動',

    // Title screen
    'title.start': '開舖',
    'market.title': '無盡夜市',
    'market.best': '最佳：{n} 單',
    'market.tier': '夜市 · {n}',
    'market.lives': '可走單 {n} 次',
    'market.stop': '收檔計分',
    'market.home': '返回主頁',
    'market.open': '夜市開檔！',
    'title.menu': '餐牌',
    'title.helpAria': '玩法說明',

    // HUD labels & aria
    'hud.night': '第{n}晚',
    'hud.nightAria': '營業晚數',
    'hud.timerAria': '時間',
    'hud.clearing': '清場',
    'hud.cashAria': '現金',
    'hud.ordersAria': '訂單進度',
    'hud.checkoutAria': '出口收銀排隊',
    'hud.queueAria': '門外等位',
    'hud.menu': '餐牌',
    'hud.menuAria': '餐牌',
    'hud.helpAria': '玩法說明',
    'hud.soundOnAria': '聲效',
    'hud.soundOffAria': '靜音中',
    'hud.pauseAria': '暫停',
    'hud.resumeAria': '繼續',
    'hud.heldAria': '手上食物',
    'hud.emptyHands': '空手',

    // Menu modal
    'menu.title': '茶記餐牌 ({count}款)',
    'menu.close': '收起餐牌',

    // Help modal
    'help.title': '點玩？',
    'help.ctrlTag': '操控',
    'help.ctrlBody': 'WASD走動 ・ <b>E</b> 互動 ・ <b>1/2</b> 揀冷熱 ・ <b>C</b> 餐牌',
    'help.dineTag': '堂食',
    'help.dineBody': '落單 → 依步驟煮餐 → 上菜 → <b>執枱</b>',
    'help.checkoutTag': '出口收銀',
    'help.checkoutBody': '堂食/多人食完排隊，行去出口按 <b>E 埋單</b>先收錢',
    'help.takeawayTag': '外賣',
    'help.takeawayBody': '外賣落單 → 打包枱 → 取餐交餐即收錢',
    'help.groupTag': '多人',
    'help.groupBody': '2 款餐上齊 → 出口收銀埋單一次',
    'help.close': '明晒',

    // Pause modal
    'pause.title': '暫停',
    'pause.resume': '繼續',
    'pause.restart': '重玩',

    // Night summary & upgrades
    'summary.title': '第 {n} 晚結算',
    'summary.orders': '訂單',
    'summary.lost': '流失',
    'summary.tonight': '今晚',
    'summary.cash': '現金',
    'summary.nextNight': '第 {n} 晚 →',
    'upg.fastPrep.name': '快手爐頭',
    'upg.fastPrep.sub': '製作快 38%',
    'upg.extraTable.name': '加開 5 號枱',
    'upg.extraTable.sub': '多 1 張卡位',
    'upg.owned': '已升級 ✓',

    // Final settlement
    'gameover.win': '大旺市！',
    'gameover.done': '營業完結',
    'gameover.goal': '目標',
    'gameover.revenue': '總額',
    'gameover.lost': '流失',
    'gameover.cash': '現金',
    'gameover.replay': '再玩一次',

    // World badges & labels
    'table.number': '{n}號枱',
    'table.group': '多人枱',
    'ledger.priority': '優先',
    'ledger.trackPriority': '追蹤最急訂單：{table}，{dish}',
    'ledger.expand': '展開訂單',
    'ledger.collapse': '收起訂單',
    'badge.discard': '棄置',
    'badge.clearTable': '執枱',
    'badge.order': '落單',
    'badge.groupOrder': '多人落單',
    'badge.takeawayOrder': '外賣落單',
    'badge.eating': '😋 食緊',
    'badge.queuePos': '排{n}',

    // Context action chips
    'action.clearTable': '執枱',
    'action.takeOrder': '落單',
    'action.serve': '上菜',
    'action.checkoutPay': '埋單 ${amount}',
    'action.waitCheckout': '等客埋單',
    'action.handsFull': '雙手已滿',
    'action.pickupItem': '攞{item}',
    'action.takeawayOrder': '外賣落單',
    'action.pack': '打包',
    'action.handoff': '交餐',
    'action.packFirst': '要先打包',
    'action.discard': '棄置重整',

    // Next-step hints
    'next.serveOrPack': '上菜/打包',
    'next.deliver': '送餐',
    'next.pickupCounter': '外賣取餐',
    'next.handoff': '交餐',

    // Toasts & tutorial hints
    'toast.openShop': '開舖！',
    'toast.openNight': '第 {n} 晚 開舖！',
    'toast.rush': '尾市高峰！',
    'toast.combo': '準時連單 ×{n}',
    'popup.scorched': '過火！',
    'toast.clearing': '截單清場！收齊尾單',
    'toast.tutDineIn': '堂食：落單 → 上菜 → 出口收銀埋單',
    'toast.tutTakeaway': '外賣：落單 → 打包 → 取餐即收錢',
    'toast.tutGroup': '多人：兩道上齊 → 出口收銀埋單',
    'toast.tutCheckout': '客人去出口收銀排隊，按 E 埋單！',
    'toast.tableLeft': '{table} 等唔切！',
    'toast.groupLeft': '多人枱 等唔切！',
    'toast.checkoutLeft': '收銀排隊等唔切！',
    'toast.takeawayLeft': '外賣客 等唔切！',
    'toast.emptyHands': '空手！',
    'toast.bagToPickup': '外賣袋要去取餐！',
    'toast.prepNotReady': '{item} 未整好！{hint}',
    'toast.prepNotReadyShort': '{item} 未整好！',
    'toast.wrongTableTemp': '{table}要{recipe}（冷熱唔啱）',
    'toast.wrongTableDish': '{table}要{recipe}，唔係{held}',
    'toast.alreadyServed': '已有{recipe}！',
    'toast.wrongGroupPair': '多人枱要{first}＋{second}',
    'toast.wrongGroupSingle': '多人枱仲欠{recipe}',
    'toast.noMatchingTakeaway': '無對應外賣單！',
    'toast.packFirst': '去打包枱打包先！',
    'toast.customerGone': '客人已離開！',
    'toast.handsFull': '雙手已滿！先放低或棄置',
    'toast.wrongIngredient': '材料唔啱，去棄置區重整',

    // Floating popups
    'popup.ready': '{item} 整好！',
    'popup.dineIn': '堂食！',
    'popup.takeaway': '外賣！',
    'popup.group': '多人套餐！',
    'popup.left': '走咗！',
    'popup.groupLeft': '多人枱走咗！',
    'popup.clearAndPay': '執枱＋埋單！',
    'popup.goPay': '去出口埋單！',
    'popup.walkout': '走單！',
    'popup.takeawayNumLeft': '{code} 走咗！',
    'popup.takeawayLeft': '外賣走咗！',
    'popup.cleaned': '執乾淨！',
    'popup.orderItem': '{item}！',
    'popup.serveTip': '開餐 ★+${tip}',
    'popup.serveGood': '開餐！',
    'popup.wrongDish': '錯餐！',
    'popup.comboDoneTip': '套餐齊 ★+${tip}',
    'popup.comboDone': '套餐齊！',
    'popup.paidTip': '+${amount} 埋單★',
    'popup.paid': '+${amount} 埋單',
    'popup.packed': '{code} 打包好！',
    'popup.takeawayPaidTip': '+${amount} 外賣★',
    'popup.takeawayPaid': '+${amount} 外賣',
    'popup.pickedUp': '攞起 {item}',
    'popup.discarded': '已棄置重整',

    // In-world signs
    'sign.menuTitle': '港 式 茶 記',
    'sign.menuLine1': '菠蘿包$18・菠蘿油$25・奶茶$20・餐蛋麵$38',
    'sign.menuLine2': '西多$32・公司治$36・魚蛋$28・堂食出口埋單',
    'sign.neonTitle': '港 式 茶 記',
    'sign.neonSub': '堂食 ・ 外賣 ・ 奶茶',
  },
  en: {
    // Document & Branding
    'game.title': 'Hong Kong Café',
    'lang.toggleLabel': '繁/EN',
    'lang.switchAria': 'Switch Language: Traditional Chinese / English',
    'lang.switchTitle': 'Switch Language (繁/EN)',

    // Touch controls
    'touch.interact': 'Act',

    // Title screen
    'title.start': 'Open Shop',
    'market.title': 'Endless Night Market',
    'market.best': 'Best: {n} orders',
    'market.tier': 'Market · {n}',
    'market.lives': '{n} misses left',
    'market.stop': 'Close & Score',
    'market.home': 'Main Menu',
    'market.open': 'Night Market is open!',
    'title.menu': 'Menu',
    'title.helpAria': 'How to Play',

    // HUD labels & aria
    'hud.night': 'Night {n}',
    'hud.nightAria': 'Current Night',
    'hud.timerAria': 'Shift Timer',
    'hud.clearing': 'Closing',
    'hud.cashAria': 'Cash',
    'hud.ordersAria': 'Order Goal',
    'hud.checkoutAria': 'Exit Checkout Queue',
    'hud.queueAria': 'Waiting Outside',
    'hud.menu': 'Menu',
    'hud.menuAria': 'Recipe Menu',
    'hud.helpAria': 'How to Play',
    'hud.soundOnAria': 'Sound On',
    'hud.soundOffAria': 'Muted',
    'hud.pauseAria': 'Pause',
    'hud.resumeAria': 'Resume',
    'hud.heldAria': 'Held Item',
    'hud.emptyHands': 'Empty',

    // Menu modal
    'menu.title': 'Café Menu ({count} Items)',
    'menu.close': 'Close Menu',

    // Help modal
    'help.title': 'How to Play',
    'help.ctrlTag': 'Controls',
    'help.ctrlBody': 'WASD Move · <b>E</b> Act · <b>1/2</b> Hot/Iced · <b>C</b> Menu',
    'help.dineTag': 'Dine-In',
    'help.dineBody': 'Order → Cook Steps → Serve → <b>Clear Table</b>',
    'help.checkoutTag': 'Checkout',
    'help.checkoutBody': 'Diners queue at exit register — press <b>E Pay</b> to collect',
    'help.takeawayTag': 'To-Go',
    'help.takeawayBody': 'Take Order → Pack at Bench → Handoff at Pickup',
    'help.groupTag': 'Group',
    'help.groupBody': 'Serve both dishes → Pays once at Exit Checkout',
    'help.close': 'Got It',

    // Pause modal
    'pause.title': 'Paused',
    'pause.resume': 'Resume',
    'pause.restart': 'Restart',

    // Night summary & upgrades
    'summary.title': 'Night {n} Summary',
    'summary.orders': 'Orders',
    'summary.lost': 'Lost',
    'summary.tonight': 'Tonight',
    'summary.cash': 'Cash',
    'summary.nextNight': 'Night {n} →',
    'upg.fastPrep.name': 'Turbo Burners',
    'upg.fastPrep.sub': '38% faster prep',
    'upg.extraTable.name': 'Unlock Table 5',
    'upg.extraTable.sub': '+1 dining booth',
    'upg.owned': 'Owned ✓',

    // Final settlement
    'gameover.win': 'Full House!',
    'gameover.done': 'Shift Complete',
    'gameover.goal': 'Goal',
    'gameover.revenue': 'Revenue',
    'gameover.lost': 'Lost',
    'gameover.cash': 'Cash',
    'gameover.replay': 'Play Again',

    // World badges & labels
    'table.number': 'Table {n}',
    'table.group': 'Group',
    'ledger.priority': 'Next up',
    'ledger.trackPriority': 'Track most urgent: {table}, {dish}',
    'ledger.expand': 'Expand orders',
    'ledger.collapse': 'Collapse orders',
    'badge.discard': 'Trash',
    'badge.clearTable': 'Clear',
    'badge.order': 'Order',
    'badge.groupOrder': 'Group Order',
    'badge.takeawayOrder': 'To-Go Order',
    'badge.eating': '😋 Eating',
    'badge.queuePos': 'Q{n}',

    // Context action chips
    'action.clearTable': 'Clear',
    'action.takeOrder': 'Order',
    'action.serve': 'Serve',
    'action.checkoutPay': 'Pay ${amount}',
    'action.waitCheckout': 'Walking to Pay',
    'action.handsFull': 'Hands Full',
    'action.pickupItem': 'Take {item}',
    'action.takeawayOrder': 'To-Go Order',
    'action.pack': 'Pack',
    'action.handoff': 'Handoff',
    'action.packFirst': 'Pack First',
    'action.discard': 'Discard',

    // Next-step hints
    'next.serveOrPack': 'Serve/Pack',
    'next.deliver': 'Deliver',
    'next.pickupCounter': 'Pickup',
    'next.handoff': 'Handoff',

    // Toasts & tutorial hints
    'toast.openShop': 'Shop Open!',
    'toast.openNight': 'Night {n} Open!',
    'toast.rush': 'Late Rush!',
    'toast.combo': 'On-time combo ×{n}',
    'popup.scorched': 'Overcooked!',
    'toast.clearing': 'Last Orders! Finish Remaining',
    'toast.tutDineIn': 'Dine-In: Order → Serve → Pay at Exit Register',
    'toast.tutTakeaway': 'To-Go: Order → Pack → Handoff & Collect',
    'toast.tutGroup': 'Group: Serve Both → Pay at Exit Register',
    'toast.tutCheckout': 'Guest queued at Exit Register — press E to Pay!',
    'toast.tableLeft': '{table} ran out of patience!',
    'toast.groupLeft': 'Group table walked out!',
    'toast.checkoutLeft': 'Checkout guest left!',
    'toast.takeawayLeft': 'To-Go guest left!',
    'toast.emptyHands': 'Hands empty!',
    'toast.bagToPickup': 'Take bagged orders to Pickup!',
    'toast.prepNotReady': '{item} not done! {hint}',
    'toast.prepNotReadyShort': '{item} not finished!',
    'toast.wrongTableTemp': '{table} needs {recipe} (wrong temperature)',
    'toast.wrongTableDish': '{table} needs {recipe}, not {held}',
    'toast.alreadyServed': 'Already served {recipe}!',
    'toast.wrongGroupPair': 'Group needs {first} + {second}',
    'toast.wrongGroupSingle': 'Group still needs {recipe}',
    'toast.noMatchingTakeaway': 'No matching To-Go order!',
    'toast.packFirst': 'Pack it at Packing Bench first!',
    'toast.customerGone': 'Guest already left!',
    'toast.handsFull': 'Hands full! Serve or discard',
    'toast.wrongIngredient': 'Wrong item — discard to reset',

    // Floating popups
    'popup.ready': '{item} Ready!',
    'popup.dineIn': 'Dine-In!',
    'popup.takeaway': 'To-Go!',
    'popup.group': 'Group Combo!',
    'popup.left': 'Left!',
    'popup.groupLeft': 'Group Left!',
    'popup.clearAndPay': 'Clear + Pay!',
    'popup.goPay': 'Pay at Exit!',
    'popup.walkout': 'Walkout!',
    'popup.takeawayNumLeft': '{code} Left!',
    'popup.takeawayLeft': 'To-Go Left!',
    'popup.cleaned': 'Cleared!',
    'popup.orderItem': '{item}!',
    'popup.serveTip': 'Served ★+${tip}',
    'popup.serveGood': 'Served!',
    'popup.wrongDish': 'Wrong!',
    'popup.comboDoneTip': 'Combo ★+${tip}',
    'popup.comboDone': 'Combo Done!',
    'popup.paidTip': '+${amount} Paid★',
    'popup.paid': '+${amount} Paid',
    'popup.packed': '{code} Packed!',
    'popup.takeawayPaidTip': '+${amount} To-Go★',
    'popup.takeawayPaid': '+${amount} To-Go',
    'popup.pickedUp': 'Took {item}',
    'popup.discarded': 'Discarded',

    // In-world signs
    'sign.menuTitle': 'HONG KONG CAFÉ',
    'sign.menuLine1': 'Bolo Bun $18 · Milk Tea $20 · Noodles $38',
    'sign.menuLine2': 'Toast $32 · Club $36 · Fishballs $28 · Pay at Exit',
    'sign.neonTitle': 'HK CAFÉ',
    'sign.neonSub': 'DINE-IN · TO-GO · MILK TEA',
  },
} as const;

export type TranslationKey = keyof (typeof MESSAGES)['zh-HK'];

interface RecipeStrings {
  name: string;
  short: string;
  stepSummary: string;
  stepVerbs: string[];
}

const RECIPE_STRINGS: Record<Language, Record<BaseRecipeId, RecipeStrings>> = {
  'zh-HK': {
    pineapple_bun: {
      name: '菠蘿包',
      short: '菠蘿包',
      stepSummary: '麵包櫃即攞',
      stepVerbs: ['即攞'],
    },
    pineapple_butter: {
      name: '菠蘿油',
      short: '菠蘿油',
      stepSummary: '麵包櫃 → 備餐板夾油',
      stepVerbs: ['攞包', '切夾牛油'],
    },
    hot_milk_tea: {
      name: '熱奶茶',
      short: '熱奶茶',
      stepSummary: '茶壺 → 杯架熱杯',
      stepVerbs: ['煲茶', '熱杯沖奶'],
    },
    iced_milk_tea: {
      name: '凍奶茶',
      short: '凍奶茶',
      stepSummary: '茶壺 → 杯架凍杯 → 冰櫃',
      stepVerbs: ['煲茶', '凍杯沖奶', '加冰'],
    },
    iced_lemon_tea: {
      name: '凍檸茶',
      short: '凍檸茶',
      stepSummary: '茶壺 → 備餐板篤檸 → 冰櫃',
      stepVerbs: ['煲茶', '篤檸檬', '加冰'],
    },
    yuenyeung: {
      name: '鴛鴦',
      short: '鴛鴦',
      stepSummary: '茶壺 → 咖啡機 → 杯架混合',
      stepVerbs: ['煲茶', '拉啡', '混合上杯'],
    },
    luncheon_noodles: {
      name: '餐蛋麵',
      short: '餐蛋麵',
      stepSummary: '煮麵爐 → 備餐板裝碗 → 煎板',
      stepVerbs: ['烚麵', '撈入碗', '加煎餐蛋'],
    },
    french_toast: {
      name: '西多士',
      short: '西多士',
      stepSummary: '備餐板沾蛋 → 煎板 → 淋糖漿',
      stepVerbs: ['沾蛋漿', '煎金黃', '淋糖漿'],
    },
    club_sandwich: {
      name: '公司三文治',
      short: '公司治',
      stepSummary: '煎板烘底 → 備餐板夾餡 → 斜切',
      stepVerbs: ['烘多士', '夾火腿蛋菜', '斜切上碟'],
    },
    curry_fishballs: {
      name: '咖喱魚蛋',
      short: '魚蛋',
      stepSummary: '咖喱鍋 → 備餐板串起',
      stepVerbs: ['炆魚蛋', '串起上碟'],
    },
  },
  en: {
    pineapple_bun: {
      name: 'Pineapple Bun',
      short: 'Bolo Bun',
      stepSummary: 'Bakery grab',
      stepVerbs: ['Grab'],
    },
    pineapple_butter: {
      name: 'Butter Bolo Bun',
      short: 'Bolo Oil',
      stepSummary: 'Bakery → Prep butter',
      stepVerbs: ['Grab Bun', 'Add Butter'],
    },
    hot_milk_tea: {
      name: 'Hot Milk Tea',
      short: 'Hot Tea',
      stepSummary: 'Kettle → Cups (Hot)',
      stepVerbs: ['Brew Tea', 'Hot Milk'],
    },
    iced_milk_tea: {
      name: 'Iced Milk Tea',
      short: 'Iced Tea',
      stepSummary: 'Kettle → Cups (Cold) → Ice',
      stepVerbs: ['Brew Tea', 'Cold Milk', 'Add Ice'],
    },
    iced_lemon_tea: {
      name: 'Iced Lemon Tea',
      short: 'Lemon Tea',
      stepSummary: 'Kettle → Prep lemon → Ice',
      stepVerbs: ['Brew Tea', 'Muddle Lemon', 'Add Ice'],
    },
    yuenyeung: {
      name: 'Yuenyeung',
      short: 'Yuenyeung',
      stepSummary: 'Kettle → Espresso → Cups',
      stepVerbs: ['Brew Tea', 'Pull Shot', 'Mix Cup'],
    },
    luncheon_noodles: {
      name: 'Spam & Egg Noodles',
      short: 'Spam Ndl',
      stepSummary: 'Stove → Prep bowl → Griddle',
      stepVerbs: ['Boil Ndl', 'Bowl It', 'Add Spam&Egg'],
    },
    french_toast: {
      name: 'HK French Toast',
      short: 'Fr. Toast',
      stepSummary: 'Prep egg → Griddle → Syrup',
      stepVerbs: ['Dip Egg', 'Pan-Fry', 'Add Syrup'],
    },
    club_sandwich: {
      name: 'Club Sandwich',
      short: 'Club Sdw',
      stepSummary: 'Griddle → Prep fill → Slice',
      stepVerbs: ['Toast', 'Layer Fill', 'Slice'],
    },
    curry_fishballs: {
      name: 'Curry Fishballs',
      short: 'Fishballs',
      stepSummary: 'Curry Pot → Prep skewer',
      stepVerbs: ['Simmer', 'Skewer'],
    },
  },
};

interface IntermediateStrings {
  name: string;
  short: string;
  nextHint: string;
}

const INTERMEDIATE_STRINGS: Record<Language, Record<BaseIntermediateId, IntermediateStrings>> = {
  'zh-HK': {
    brewed_tea: { name: '茶底', short: '茶底', nextHint: '杯架(奶) / 備餐板(檸) / 咖啡機(鴛鴦)' },
    cold_milk_tea_base: { name: '凍奶茶底', short: '凍奶底', nextHint: '去冰櫃加冰' },
    lemon_tea_base: { name: '檸茶底', short: '檸茶底', nextHint: '去冰櫃加冰' },
    tea_with_coffee: { name: '茶啡底', short: '茶啡底', nextHint: '去杯架混合' },
    boiled_noodles: { name: '熟麵', short: '熟麵', nextHint: '去備餐板裝碗' },
    noodle_bowl: { name: '湯麵碗', short: '麵碗', nextHint: '去煎板加餐蛋' },
    egg_bread: { name: '蛋漿包', short: '蛋漿包', nextHint: '去煎板煎西多' },
    fried_toast: { name: '煎西多', short: '煎西多', nextHint: '去備餐板淋糖漿' },
    toasted_bread: { name: '烘多士', short: '烘多士', nextHint: '去備餐板夾餡' },
    assembled_sandwich: { name: '未切三文治', short: '未切治', nextHint: '喺備餐板斜切' },
    simmered_fishballs: { name: '咖喱魚蛋料', short: '鍋魚蛋', nextHint: '去備餐板串起' },
  },
  en: {
    brewed_tea: { name: 'Brewed Tea', short: 'Tea Base', nextHint: 'Cups (Milk) / Prep (Lemon) / Espresso' },
    cold_milk_tea_base: { name: 'Cold Tea Base', short: 'Cold Base', nextHint: 'Add ice at Ice Bin' },
    lemon_tea_base: { name: 'Lemon Tea Base', short: 'Lemon Base', nextHint: 'Add ice at Ice Bin' },
    tea_with_coffee: { name: 'Tea+Coffee', short: 'Tea+Esp', nextHint: 'Mix at Cups' },
    boiled_noodles: { name: 'Boiled Noodles', short: 'Noodles', nextHint: 'Bowl at Prep' },
    noodle_bowl: { name: 'Noodle Bowl', short: 'Ndl Bowl', nextHint: 'Top at Griddle' },
    egg_bread: { name: 'Egg Bread', short: 'Egg Bread', nextHint: 'Fry at Griddle' },
    fried_toast: { name: 'Fried Toast', short: 'Fry Toast', nextHint: 'Syrup at Prep' },
    toasted_bread: { name: 'Toasted Bread', short: 'Toast', nextHint: 'Fill at Prep' },
    assembled_sandwich: { name: 'Uncut Club', short: 'Uncut', nextHint: 'Slice at Prep' },
    simmered_fishballs: { name: 'Simmered Balls', short: 'Pot Balls', nextHint: 'Skewer at Prep' },
  },
};

const STATION_STRINGS: Record<Language, Record<KitchenStationId, string>> = {
  'zh-HK': {
    bakery: '麵包櫃',
    kettle: '茶壺',
    espresso: '咖啡機',
    cup: '杯架',
    ice: '冰櫃',
    stove: '煮麵爐',
    griddle: '煎板',
    curry: '咖喱鍋',
    prep: '備餐板',
  },
  en: {
    bakery: 'Bakery',
    kettle: 'Kettle',
    espresso: 'Espresso',
    cup: 'Cups',
    ice: 'Ice Bin',
    stove: 'Stove',
    griddle: 'Griddle',
    curry: 'Curry Pot',
    prep: 'Prep',
  },
};

const COUNTER_STRINGS: Record<Language, Record<CounterSpotId, string>> = {
  'zh-HK': {
    exit_register: '出口收銀',
    packing: '打包枱',
    cashier: '外賣落單',
    pickup: '外賣取餐',
    discard: '棄置區',
  },
  en: {
    exit_register: 'Checkout',
    packing: 'Packing',
    cashier: 'To-Go Order',
    pickup: 'Pickup',
    discard: 'Discard',
  },
};

const STATION_OPTION_STRINGS: Record<Language, Record<BaseStationOptionId, { label: string; verb: string }>> = {
  'zh-HK': {
    take_bun: { label: '菠蘿包', verb: '攞菠蘿包' },
    brew_tea: { label: '茶底', verb: '煲茶' },
    pull_coffee: { label: '茶啡底', verb: '拉啡' },
    pour_hot_tea: { label: '熱奶茶', verb: '熱杯沖奶' },
    pour_cold_tea: { label: '凍奶茶底', verb: '凍杯沖奶' },
    mix_yuenyeung: { label: '鴛鴦', verb: '混合鴛鴦' },
    ice_milk_tea: { label: '凍奶茶', verb: '加冰' },
    ice_lemon_tea: { label: '凍檸茶', verb: '加冰' },
    boil_noodles: { label: '熟麵', verb: '烚麵' },
    simmer_fishballs: { label: '咖喱魚蛋', verb: '炆魚蛋' },
    toast_bread: { label: '烘多士', verb: '烘多士' },
    fry_luncheon_egg: { label: '餐蛋麵', verb: '加煎餐蛋' },
    fry_french_toast: { label: '煎西多', verb: '煎西多' },
    dip_egg_bread: { label: '蛋漿包', verb: '沾蛋漿' },
    butter_bun: { label: '菠蘿油', verb: '切夾牛油' },
    muddle_lemon: { label: '檸茶底', verb: '篤檸檬' },
    scoop_noodles: { label: '湯麵碗', verb: '撈入碗' },
    plate_syrup: { label: '西多士', verb: '淋糖漿' },
    assemble_club: { label: '夾餡三文治', verb: '夾火腿蛋菜' },
    slice_club: { label: '公司三文治', verb: '斜切上碟' },
    skewer_fishballs: { label: '咖喱魚蛋', verb: '串起上碟' },
  },
  en: {
    take_bun: { label: 'Bolo Bun', verb: 'Grab Bun' },
    brew_tea: { label: 'Tea Base', verb: 'Brew Tea' },
    pull_coffee: { label: 'Tea+Esp', verb: 'Pull Shot' },
    pour_hot_tea: { label: 'Hot Tea', verb: 'Hot Milk' },
    pour_cold_tea: { label: 'Cold Tea', verb: 'Cold Milk' },
    mix_yuenyeung: { label: 'Yuenyeung', verb: 'Mix Cup' },
    ice_milk_tea: { label: 'Iced Tea', verb: 'Add Ice' },
    ice_lemon_tea: { label: 'Lemon Tea', verb: 'Add Ice' },
    boil_noodles: { label: 'Noodles', verb: 'Boil Ndl' },
    simmer_fishballs: { label: 'Fishballs', verb: 'Simmer' },
    toast_bread: { label: 'Toast', verb: 'Toast' },
    fry_luncheon_egg: { label: 'Spam Ndl', verb: 'Add Spam&Egg' },
    fry_french_toast: { label: 'Fry Toast', verb: 'Pan-Fry' },
    dip_egg_bread: { label: 'Egg Bread', verb: 'Dip Egg' },
    butter_bun: { label: 'Bolo Oil', verb: 'Add Butter' },
    muddle_lemon: { label: 'Lemon Base', verb: 'Muddle Lemon' },
    scoop_noodles: { label: 'Ndl Bowl', verb: 'Bowl It' },
    plate_syrup: { label: 'Fr. Toast', verb: 'Add Syrup' },
    assemble_club: { label: 'Uncut Club', verb: 'Layer Fill' },
    slice_club: { label: 'Club Sdw', verb: 'Slice' },
    skewer_fishballs: { label: 'Fishballs', verb: 'Skewer' },
  },
};

function parseLanguage(raw: string | null | undefined): Language | null {
  if (raw === 'en' || raw === 'zh-HK') return raw;
  return null;
}

function readSyncLocalLanguage(): Language {
  try {
    const saved = parseLanguage(window.localStorage.getItem(LANG_STORAGE_KEY));
    if (saved) return saved;
  } catch {
    // Sandboxed iframe or disabled localStorage
  }
  return 'zh-HK';
}

let currentLanguage: Language = readSyncLocalLanguage();
const listeners = new Set<(lang: Language) => void>();

export function getLanguage(): Language {
  return currentLanguage;
}

export function applyDocumentLanguage(lang: Language = currentLanguage): void {
  try {
    document.documentElement.lang = lang;
    document.title = t('game.title', undefined, lang);
  } catch {
    // Ignore in non-DOM contexts
  }
}

export function setLanguage(lang: Language, persist = true): void {
  if (lang === currentLanguage) {
    applyDocumentLanguage(lang);
    return;
  }
  currentLanguage = lang;
  applyDocumentLanguage(lang);

  if (persist) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore in sandboxed iframe
    }
    void saveSetting(LANG_STORAGE_KEY, lang);
  }

  for (const fn of listeners) {
    fn(lang);
  }
}

export function toggleLanguage(): Language {
  const next: Language = currentLanguage === 'zh-HK' ? 'en' : 'zh-HK';
  setLanguage(next, true);
  return next;
}

export function onLanguageChange(fn: (lang: Language) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export async function hydrateLanguage(): Promise<void> {
  // If localStorage already had a valid language, prefer it immediately.
  let hasLocal = false;
  try {
    hasLocal = parseLanguage(window.localStorage.getItem(LANG_STORAGE_KEY)) !== null;
  } catch {
    hasLocal = false;
  }
  if (hasLocal) {
    applyDocumentLanguage(currentLanguage);
    return;
  }

  const stored = parseLanguage(await loadSetting(LANG_STORAGE_KEY));
  if (stored && stored !== currentLanguage) {
    setLanguage(stored, false);
  } else {
    applyDocumentLanguage(currentLanguage);
  }
}

export function t(key: TranslationKey, params?: ParamMap, lang: Language = currentLanguage): string {
  const template: string = MESSAGES[lang][key];
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, name: string) =>
    params[name] !== undefined ? String(params[name]) : `{${name}}`
  );
}

export function formatLocalized(spec: LocalizedText | null, lang: Language = currentLanguage): string {
  if (!spec) return '';
  if (spec.kind === 'key') {
    const resolvedParams: ParamMap | undefined = spec.params
      ? Object.fromEntries(
          Object.entries(spec.params).map(([k, v]) => [k, resolveParamValue(v, lang)])
        )
      : undefined;
    return t(spec.key as TranslationKey, resolvedParams, lang);
  }
  if (spec.kind === 'group_order_pair') {
    const sep = lang === 'zh-HK' ? '＋' : ' + ';
    return `${getRecipeShort(spec.items[0], lang)}${sep}${getRecipeShort(spec.items[1], lang)}`;
  }
  if (spec.kind === 'group_partial') {
    return `✓ ${getRecipeShort(spec.recipe, lang)} (1/2)`;
  }
  if (spec.kind === 'takeaway_ticket') {
    return `${spec.code} ${getRecipeShort(spec.recipe, lang)}`;
  }
  if (spec.kind === 'intermediate_hint') {
    return getIntermediateNextHint(spec.item, lang);
  }
  return '';
}

function resolveParamValue(
  val: string | number | { recipe: RecipeId } | { intermediate: IntermediateId } | { intermediateHint: IntermediateId } | { held: HeldItem } | { tableId: number },
  lang: Language
): string | number {
  if (typeof val === 'string' || typeof val === 'number') return val;
  if ('recipe' in val) return getRecipeShort(val.recipe, lang);
  if ('intermediate' in val) return getIntermediateShort(val.intermediate, lang);
  if ('intermediateHint' in val) return getIntermediateNextHint(val.intermediateHint, lang);
  if ('held' in val) return getHeldItemLabel(val.held, lang);
  if ('tableId' in val) return getTableLabel(val.tableId, lang);
  return '';
}

export function getRecipeName(id: RecipeId, lang: Language = currentLanguage): string {
  const extra = extraDish(id);
  return extra ? local(extra.names, lang) : RECIPE_STRINGS[lang][id as BaseRecipeId].name;
}

export function getRecipeShort(id: RecipeId, lang: Language = currentLanguage): string {
  const extra = extraDish(id);
  return extra ? local(extra.names, lang) : RECIPE_STRINGS[lang][id as BaseRecipeId].short;
}

export function getRecipeStepSummary(id: RecipeId, lang: Language = currentLanguage): string {
  const extra = extraDish(id);
  return extra ? extra.steps.map(step=>local(step[3], lang)).join(' → ') : RECIPE_STRINGS[lang][id as BaseRecipeId].stepSummary;
}

export function getRecipeStepVerb(id: RecipeId, stepIdx: number, lang: Language = currentLanguage): string {
  const extra = extraDish(id);
  if (extra) return extra.steps[stepIdx] ? local(extra.steps[stepIdx][3], lang) : '';
  return RECIPE_STRINGS[lang][id as BaseRecipeId].stepVerbs[stepIdx] ?? '';
}

export function getIntermediateName(id: IntermediateId, lang: Language = currentLanguage): string {
  const added = extraActions.find(step=>step.next===id && step.item);
  return added?.item ? local(added.item,lang) : INTERMEDIATE_STRINGS[lang][id as BaseIntermediateId].name;
}

export function getIntermediateShort(id: IntermediateId, lang: Language = currentLanguage): string {
  const added = extraActions.find(step=>step.next===id && step.item);
  return added?.item ? local(added.item,lang) : INTERMEDIATE_STRINGS[lang][id as BaseIntermediateId].short;
}

export function getIntermediateNextHint(id: IntermediateId, lang: Language = currentLanguage): string {
  const branches = extraActions.filter(step=>step.input===id);
  if (branches.length>1) {
    const counters = [...new Set(branches.map(step=>getStationLabel(step.station,lang)))];
    return counters.join(' / ');
  }
  const added = extraActions.find(step=>step.next===id && step.item);
  return added?.item ? local(extraDish(added.recipe)!.steps[added.index+1][3],lang) : INTERMEDIATE_STRINGS[lang][id as BaseIntermediateId].nextHint;
}

export function getStationLabel(id: KitchenStationId, lang: Language = currentLanguage): string {
  return STATION_STRINGS[lang][id];
}

export function getCounterLabel(id: CounterSpotId, lang: Language = currentLanguage): string {
  return COUNTER_STRINGS[lang][id];
}

export function getTableLabel(tableId: number, lang: Language = currentLanguage): string {
  return t('table.number', { n: tableId }, lang);
}

export function getGroupTableLabel(lang: Language = currentLanguage): string {
  return t('table.group', undefined, lang);
}

export function getStationOptionLabel(id: StationOptionId, lang: Language = currentLanguage): string {
  const base = STATION_OPTION_STRINGS[lang][id as BaseStationOptionId];
  return base?.label ?? local(stepLabels.get(id)!,lang);
}

export function getStationOptionVerb(id: StationOptionId, lang: Language = currentLanguage): string {
  const base = STATION_OPTION_STRINGS[lang][id as BaseStationOptionId];
  return base?.verb ?? local(stepLabels.get(id)!,lang);
}

export function getHeldItemLabel(held: HeldItem | null, lang: Language = currentLanguage): string {
  if (!held) return t('hud.emptyHands', undefined, lang);
  if (held.kind === 'dish') return getRecipeShort(held.recipe, lang);
  if (held.kind === 'prep') return getIntermediateShort(held.item, lang);
  const code = `#${String(held.orderNumber).padStart(2, '0')}`;
  return `${code} ${getRecipeShort(held.recipe, lang)}`;
}

/**
 * Shared canvas painters for the in-world Wall Menu Signboard and Exterior Neon Sign.
 * Used identically by both the WebGL CafeScene and the Canvas 2D SoftwareCafeScene.
 */
export function drawMenuSignCanvas(canvas: HTMLCanvasElement, lang: Language = currentLanguage): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#153a31';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#e5b34b';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, w - 20, h - 20);

  const fontStack =
    lang === 'en'
      ? '"LilitaOne", "VarelaRound", sans-serif'
      : '"PingFang HK", "Noto Sans TC", "Microsoft JhengHei", sans-serif';

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9b8';
  ctx.font = lang === 'en' ? `bold 38px ${fontStack}` : `bold 40px ${fontStack}`;
  ctx.fillText(t('sign.menuTitle', undefined, lang), w / 2, 60);

  const subFont =
    lang === 'en'
      ? 'bold 18px "VarelaRound", sans-serif'
      : 'bold 21px "PingFang HK", "Noto Sans TC", "Microsoft JhengHei", sans-serif';

  ctx.fillStyle = '#ffd166';
  ctx.font = subFont;
  ctx.fillText(t('sign.menuLine1', undefined, lang), w / 2, 110);

  ctx.fillStyle = '#a8e6cf';
  ctx.fillText(t('sign.menuLine2', undefined, lang), w / 2, 152);
}

export function drawNeonSignCanvas(canvas: HTMLCanvasElement, lang: Language = currentLanguage): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#120c1a';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#ff4b9a';
  ctx.lineWidth = 10;
  ctx.strokeRect(16, 16, w - 32, h - 32);

  ctx.strokeStyle = '#3ef2e5';
  ctx.lineWidth = 5;
  ctx.strokeRect(28, 28, w - 56, h - 56);

  const fontStack =
    lang === 'en'
      ? '"LilitaOne", "VarelaRound", sans-serif'
      : '"PingFang HK", "Noto Sans TC", "Microsoft JhengHei", sans-serif';

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff7ab8';
  ctx.font = lang === 'en' ? `bold 66px ${fontStack}` : `bold 62px ${fontStack}`;
  ctx.fillText(t('sign.neonTitle', undefined, lang), w / 2, 128);

  ctx.fillStyle = '#6cf7ec';
  ctx.font =
    lang === 'en'
      ? 'bold 26px "VarelaRound", sans-serif'
      : 'bold 34px "PingFang HK", "Noto Sans TC", "Microsoft JhengHei", sans-serif';
  ctx.fillText(t('sign.neonSub', undefined, lang), w / 2, 194);
}

const optionNames: Record<import('./types').DrinkOption, readonly [string,string]> = {
  lightIced:['少甜 · 走冰','Less sweet · No ice'], eggLarge:['加底 · 加蛋','Large · Egg'],
  toastTrim:['烘底 · 飛邊','Toasted · No crust'], lean:['走青 · 少油','No scallions · Less oil'],
  noIce:['走冰','No ice'], lessSweet:['少甜','Less sweet'], teaSilk:['茶走','Condensed milk'],
  plain:['走甜','Unsweetened'], extra:['加底','Extra portion'], swap:['轉底','Swap base'],
  noCrust:['飛邊','No crust'], toast:['烘底','Toasted'], noGreen:['走青','No scallions'],
  lightOil:['少油','Less oil'], addEgg:['加蛋','Add egg'], separate:['分開上','Separate'],
  later:['飲品後上','Serve later'],
};
export function getOptionName(option: import('./types').DrinkOption, lang:Language = currentLanguage):string {
  return local(optionNames[option],lang);
}
