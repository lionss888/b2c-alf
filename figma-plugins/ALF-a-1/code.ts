const TOOL_ID = '8966b8df-bd0a-43a3-affe-14998c719489'
const DISPLAY_NAME = 'Конструктор макетов Alfa'
const PARAMS = 'recipe'
const KIT_FILE = 'XW4ij2XlsfovsXqkWE7etY'

const SOURCES: Record<string, [string, string, string]> = {
  shellS: ['28:121','cf7fbb557ec74891ef31d2488c297b857a81d85c','Телефон · S · 390 px'],
  shellM: ['28:175','dc1df0379b83eed940587b794ceb0bb0301a1881','Планшет · M · 768 px'],
  shellL: ['28:227','2057ae9ea3a625507118755444d1515c00b16db4','ПК · L · 1440 px'],
  iconPlus: ['12:672','5842ce497aaf076303767a6b510b4d662741caef','Плюс'],
  iconArrow: ['12:675','541fd81c54eb6b8caabcba4e0757822186efaf0b','Стрелка вправо'],
  promoHeader: ['59:723','8647362228ee5c25598b9e45d345c052415cd19f','Шапка'],
  promoFooter: ['59:730','7cbb2a5f9c0acaa837580625dcc7e30fa37cf6c3','Подвал'],
  promoCard: ['59:734','ba6315d877182192cd69d7cdf78d87de1f4dc5a3','Карточка'],
  markS: ['59:747','0639f17fc455e96bb3ba0162b5e85cb46862b95c','S · Телефон'],
  markM: ['59:755','a38ee1ff02a4154969f01e6190381e254c05b6bc','M · Планшет'],
  markL: ['59:763','5afaa8ca7e9ef0dfac21b6c9d3c3fc3878183c3e','L · ПК'],
  heroS: ['59:773','6385709d54bb103004d26afe9313277c86e497fa','S · Телефон'],
  heroM: ['59:818','563fe697b2554c2cec897528e6b20d4e580b7510','M · Планшет'],
  heroL: ['59:859','f833ae74a54c66f21ebaede60cae7a5d041f5993','L · ПК'],
  gridS: ['59:794','c9c193f959ee2a094d558bd5621d1ebb25d873fa','S · Телефон'],
  gridM: ['59:834','82bb84837479a3b89800370d385f0e92a663d2bf','M · Планшет'],
  gridL: ['59:874','825814b08c0f9e1b774b4b8038c5614684096078','L · ПК'],
  introS: ['66:463','baf2fdad423ffe91ec33d2275cc0ecb0f03c12be','S · Телефон'],
  mainS: ['66:464','8557034abdd0a47f954b60cd76212c2f6ef346ef','S · Телефон'],
  introM: ['68:476','3d5c222e11f2971bafb1fc113e83c1a12e779a57','M · Планшет'],
  mainM: ['68:477','0f701fb2fe5aca0da5444070b68052eade71c24d','M · Планшет'],
  introL: ['68:491','debe39554ed88c82ae141aff596f5b2439e80f20','L · ПК'],
  mainL: ['68:492','ddc21686d77d637415498e7c44df5262b8fcbd6e','L · ПК'],
  kitHeader: ['163:27','43d1c95ad16331eb1b17c821b6ac676d28c86235','Шапка'],
  kitIntro: ['163:54','f7f6933915e7d7167635977cc5b724081dae581b','Вводная секция'],
  kitAccount: ['163:108','82104fe20bca8fa9fdb54d926a27274f08343d13','Счёт'],
  kitCover: ['163:118','b8ba9e80281c4b885251fb699008c4f7a877ce17','Обложка'],
  kitBank: ['163:127','43ebf82b2fbeb67c06603a248bc344216e1a7ea9','Банковские продукты'],
  kitPromo: ['163:138','f89b5d9412a6927c38abf10a2e2546512066098c','Промо'],
  kitFooter: ['163:215','50b4c7a3fd5ba3fc76f5df72a4c9936ad9c2b093','Подвал'],
  phHeader: ['33:337','645694ac1d46936859a571914278c9ecb66263ff','Шапка · Общий'],
  phIntroS: ['33:339','39f8d74a3603b3718ce7240cfe20a5a273673a3a','Вводная зона · S'],
  phIntroM: ['33:341','5a903aa058204dbca9e1c6dc025b5a0f18bf285c','Вводная зона · M'],
  phIntroL: ['33:343','6e0045da37f703d1b5445fae43b8b857b5249eb7','Вводная зона · L'],
  phBodyS: ['33:345','1bb1ff7d76f94a631f96447be390a02f1cd70c6b','Модуль · S'],
  phBodyM: ['33:347','a66ac155de077b8781c8c32457e56e3007864f69','Модуль · M'],
  phBodyL: ['33:349','fc1622dad077f07fb3045ee29e3cff0269a4d28f','Модуль · L'],
  phFooter: ['33:351','42191a67fe45cae190403d752b5684018e96191f','Подвал · Общий'],
  input: ['47:6346', '1207314db692e800ddd05618f04d9f59816a0d1b', 'Обычное'],
  inputError: ['47:6361', '818f4af8a9e8e3680feee9bba872feb4e474f2de', 'Ошибка'],
  inputDisabled: ['47:6387', 'cb3caca34cd55a416adb6384a429af94307ac3af', 'Недоступно'],
  primary: ['47:6413', 'b75c06c463f51106ea9bf3ed9cb5f3ccf2d86de9', 'Основная'],
  secondary: ['47:6423', '88ad18dbb60ce80b81ef34e76acd26231de45265', 'Вторичная'],
  hover: ['47:6418', '102acd57b48981d2dea89fbd76c08a56d3831331', 'Наведение'],
  buttonDisabled: ['47:6428', 'fe2925409e8410bdfe5ca21fbd68aa505f2c635a', 'Недоступна'],
  unchecked: ['47:6438', '9dff9d633d20caae10ae63463f0d4640f0cec9f2', 'Не выбран'],
  checked: ['47:6446', '09f39512c649927990af1e1b5ca3a99fd022ad98', 'Выбран'],
  checkDisabled: ['47:6457', '527265b0264471f99790b5bb70b0e892b8b69360', 'Недоступен'],
  row: ['47:6475', '720656a2f571ce8dde04985e892df73e7e5f5fb3', 'С подписью'],
  success: ['47:6500', '65dd2cb377ceda0258fc37a4b8762019621761e7', 'Успех'],
  error: ['47:6505', '117d0570fa7fc17d58dd4e3d2182f663d3226716', 'Ошибка'],
}

type Block = { id: string; label: string; options: string[]; optional?: boolean }
type Item = { id: string; title: string; note: string; kind: string; scenario: string[]; user: string[]; view: string[]; terms: string; blocks: Block[]; asset?: boolean; reference?: string; copy?: boolean; steps?: string[] }
const catalog: Item[] = [
  { id:'alfaPlus',title:'Альфа Плюс',note:'Промоэкран подписки на адаптивном каркасе',kind:'Экран',scenario:['Продажа продукта'],user:['Клиент'],view:['Промоэкран'],terms:'альфа-плюс альфа плюс подписка промоэкран промо лендинг продукт alfa plus subscription product sales',blocks:[{id:'device',label:'Размер экрана',options:['desktop','tablet','mobile']}] },
  { id: 'notifications', title: 'Настройки уведомлений', note: 'Почта, подписка и сохранение', kind: 'Секция', scenario: ['Настройки'], user: ['Клиент'], view: ['Форма'], terms: 'уведомл подписк рассыл email почт профиль изменить сменить preferences settings notifications subscription opt in', blocks: [
    {id:'email', label:'Поле почты', options:['input','inputError','inputDisabled']}, {id:'consent', label:'Подписка', options:['checked','unchecked','checkDisabled'], optional:true}, {id:'action', label:'Кнопка сохранения', options:['primary','secondary']},
  ] },
  { id: 'requests', title: 'Список заявок', note: 'Две заявки со статусами', kind: 'Секция', scenario: ['Работа с заявками'], user: ['Оператор'], view: ['Список'], terms: 'заяв заявк заявок оператор обработка проверка обращ заявки тикеты inbox requests queue список клиентов', blocks: [
    {id:'first', label:'Статус первой заявки', options:['success','error'], optional:true}, {id:'second', label:'Статус второй заявки', options:['error','success'], optional:true},
  ] },
  { id: 'field', title: 'Поле ввода', note: 'Текстовое поле с подписью', kind:'Компонент', scenario:['Настройки'], user:[], view:['Форма'], terms:'input текст почта email поле ошибка', blocks:[{id:'variant', label:'Состояние', options:['input','inputError','inputDisabled']}] },
  { id: 'button', title:'Кнопка', note:'Основное и вторичное действие', kind:'Компонент', scenario:[], user:[], view:['Форма'], terms:'button сохранить submit действие кнопк', blocks:[{id:'variant',label:'Вариант',options:['primary','secondary','hover','buttonDisabled']}] },
  { id: 'checkbox', title:'Чекбокс', note:'Выбор и подписка', kind:'Компонент', scenario:['Настройки'], user:[], view:['Форма'], terms:'checkbox флажок согласие подписка выбор', blocks:[{id:'variant',label:'Состояние',options:['unchecked','checked','checkDisabled']}] },
  { id: 'listrow', title:'Строка списка', note:'Заголовок и подпись', kind:'Компонент', scenario:['Работа с заявками'], user:[], view:['Список'], terms:'row cell список строка ячейка', blocks:[{id:'variant',label:'Вариант',options:['row']}] },
  { id: 'badge', title:'Бейдж статуса', note:'Успех или ошибка', kind:'Компонент', scenario:['Работа с заявками'], user:[], view:['Список'], terms:'badge tag тег метка статус ошибка успех', blocks:[{id:'variant',label:'Статус',options:['success','error']}] },
]

const buttonVariants: Record<string, [string,string,string,string]> = {}
const stateLabels: Record<string,string> = {Default:'Обычная', Hover:'Наведение', Pressed:'Нажатие', Focus:'Фокус', Disabled:'Недоступна', Loading:'Загрузка'}
for(const size of ['S','M','L']) for(const type of ['Primary','Secondary']) for(const state of Object.keys(stateLabels)) {
  const name = `button-${type}-${size}-${state}`
  buttonVariants[name] = [type,size,state,`${type==='Primary'?'Основная':'Вторичная'} · ${size} · ${stateLabels[state]}`]
}
function entry(id: string,title: string,note: string,kind: string,opts:string[],view:string,terms:string):Item {
  return {id,title,note,kind,scenario:view==='Промоблок'?['Продажа продукта']:[],user:[],view:[view],terms,blocks:opts.length>1?[{id:'variant',label:'Вариант',options:opts}]:[{id:'variant',label:'Компонент',options:opts}],asset:true}
}
function reference(id:string,ref:string,title:string,note:string,copy=false):Item {
  return {id,title,note,kind:copy?'Экран':'Справка',scenario:copy?['Продажа продукта']:[],user:[],view:[copy?'Промоэкран':'Документация'],terms:copy?'пример телефон промо 390':'спецификация руководство пример правила',blocks:[],reference:ref,copy}
}
catalog.splice(1,0,
  entry('adaptive','Адаптивный каркас','Экран с четырьмя слотами и вариантами S, M и L.','Каркас',['shellS','shellM','shellL'],'Каркас','screen shell адаптив телефон планшет пк'),
  reference('alfaExample','79:31669','Альфа Плюс · пример 390 px','Готовый экран с заполненными слотами. Вставляется копия.',true),
  entry('promo-header','Шапка промо','Бренд и название раздела.','Промоблок',['promoHeader'],'Промоблок','header шапка'),
  entry('promo-hero','Вводная зона промо','Предложение, знак и основное действие.','Промоблок',['heroS','heroM','heroL'],'Промоблок','intro hero оффер'),
  entry('promo-grid','Сетка промо','Четыре карточки, разложенные под S, M и L.','Промоблок',['gridS','gridM','gridL'],'Промоблок','main grid преимущества'),
  entry('promo-card','Карточка промо','Отдельная карточка преимущества.','Промоблок',['promoCard'],'Промоблок','card преимущества'),
  entry('promo-mark','Знак промо','Красный знак «плюс» в трёх размерах.','Промоблок',['markS','markM','markL'],'Промоблок','mark плюс'),
  entry('promo-footer','Подвал промо','Примечание в конце экрана.','Промоблок',['promoFooter'],'Промоблок','footer подвал'),
  entry('swap-intro','Сменная вводная секция','Вводная зона с заменяемым блоком · S, M и L.','Секция',['introS','introM','introL'],'Каркас','intro секция телефон'),
  entry('swap-main','Сменная основная секция','Четыре заменяемых блока · S, M и L.','Секция',['mainS','mainM','mainL'],'Каркас','main секция телефон'),
  entry('placeholders','Плейсхолдеры экрана','Шапка, вводная зона, модуль и подвал · 8 вариантов.','Компонент',['phHeader','phIntroS','phIntroM','phIntroL','phBodyS','phBodyM','phBodyL','phFooter'],'Каркас','placeholder заглушка модуль'),
)
catalog.push(
  reference('screen-kit','107:559','02 Screen kit','Приложенный набор: каркас, правила, плейсхолдеры, сменные секции и промо.'),
  reference('b2c-defaults','164:137','B2C kit · дефолты Screen kit','Образец заполнения четырёх зон каркаса.'),
  entry('b2c-components','B2C kit · дефолтные компоненты','Шапка, вводная секция, четыре модуля и подвал из набора.','Компонент',['kitHeader','kitIntro','kitAccount','kitCover','kitBank','kitPromo','kitFooter'],'Каркас','b2c default screen kit header intro footer'),
  {id:'b2c-screen',title:'Базовый экран B2C',note:'Мобильный каркас из Screen kit с дефолтными компонентами B2C.',kind:'Шаблон',scenario:[],user:['Клиент'],view:['Каркас'],terms:'b2c screen kit дефолты',blocks:[]},
  entry('button-set','Кнопка · полный набор','Два типа, три размера, шесть состояний · 36 вариантов.','Компонент',Object.keys(buttonVariants),'Форма','button primary secondary state размеры'),
  entry('icons','Базовые иконки кнопок','Плюс и стрелка вправо.','Компонент',['iconPlus','iconArrow'],'Иконка','icon plus arrow'),
  reference('buttons-board','12:659','Button · библиотека компонентов','Матрица состояний, темы, размеры и иконки.'),
  reference('button-spec','12:1028','Button · веб-спецификация','Состояния и правила использования кнопки.'),
  reference('screen-rules','27:121','Конструктор экранов · правила','Диапазоны экранов и правила переноса.'),
  reference('screen-spec','39:215','Экран · Веб-спецификация каркаса','Сетка, поля и поведение каркаса.'),
  reference('placeholder-spec','39:350','Экран · Спецификация плейсхолдеров','Зоны, минимальные размеры и оформление.'),
  reference('promo-board','59:722','Экран / Библиотека промоблоков','Все исходные промоблоки на холсте.'),
  reference('device-s','27:125','Телефон · 390 px','Пример каркаса S на холсте.'),
  reference('device-m','27:127','Планшет · 768 px','Пример каркаса M на холсте.'),
  reference('device-l','27:129','ПК · 1440 px','Пример каркаса L на холсте.'),
  reference('alfa-board','47:6305','ALF-a · Базовые компоненты','Палитра, компоненты и их состояния.'),
  reference('swap-board','66:462','Screen / Сменные секции S','Две исходные секции и их заменяемые блоки.'),
)

type SubBlock = {title:string; body?:string; to?:string; tone?:'selected'|'success'|'muted'|'error'}
type SubAction = {label:string; to?:string; secondary?:boolean}
type SubScreen = {title:string; subtitle:string; eyebrow:string; blocks:SubBlock[]; actions:SubAction[]}
const sub = (title:string, body?:string, to?:string, tone?:SubBlock['tone']):SubBlock => ({title,body,to,tone})
const go = (label:string,to?:string,secondary=false):SubAction => ({label,to,secondary})
const subscriptionScreens: Record<string,SubScreen> = {}
function defineSubscriptionScreen(id:string,title:string,eyebrow:string,subtitle:string,blocks:SubBlock[],actions:SubAction[]):void {
  subscriptionScreens[id]={title,eyebrow,subtitle,blocks,actions}
}
const plans = [['12','На 12 месяцев','Оплата за год'],['6','На 6 месяцев','Оплата за полгода'],['1','На месяц','Оплата каждый месяц']]
const detailChoices = [sub('Предложения партнёров','Покупки, такси и доставка.','partner-benefit'),sub('Дополнительные категории','Выбор категорий кешбэка.','category-benefit'),sub('Накопительный счёт','Сравнение условий с подпиской и без неё.','savings-benefit'),sub('Уведомления','Оповещения по операциям.','alerts-benefit')]
const extraChoices = [sub('Онлайн-кинотеатр','Фильмы, сериалы и ТВ.','entertainment'),sub('Пробный период','Когда начнётся оплата.','trial'),sub('Кешбэк на выходных','Вход в отдельное предложение.','weekend'),sub('Другие возможности','Страхование, связь, переводы и обмен валют.','other-benefits')]
const planChoices = (current?:string):SubBlock[]=>plans.map(([id,name,body])=>sub(name,body,'plan-'+id,id===current?'selected':undefined))
defineSubscriptionScreen('entry','Подписки','Каталог продуктов','Откройте предложение и сравните возможные условия.',[sub('Альфа Плюс','Подписка для повседневных покупок.','offer')],[go('Открыть предложение','offer')])
defineSubscriptionScreen('offer','Альфа Плюс','Подключение подписки','Проверьте, какие возможности доступны с подпиской, и выберите период оплаты.',[
  ...detailChoices,...extraChoices,sub('Тариф после пробного периода','Выбор на этом экране сохраняется при оформлении.'),...planChoices(),
  sub('Как подключить','Выберите тариф, проверьте условия и подтвердите подключение.'),sub('После подключения','На экране подтверждения будут доступны переход к подписке и привязка карты.'),sub('Подробнее о подписке','Ответы на вопросы, тарифы и правила.','help')],[go('Выбрать тариф','plan-1'),go('К списку подписок','entry',true)])
for(const [id,name,body] of plans){
  defineSubscriptionScreen('plan-'+id,'Выберите тариф','Подключение подписки','Выбранный на промо период уже отмечен. До подтверждения его можно изменить.',[...planChoices(id),sub('Выбранный период',name+' · '+body,undefined,'selected'),sub('Что проверить перед подтверждением','Пробный период, полную стоимость и правила продления уточняйте в условиях.','docs')],[go('Подключить подписку','pending-'+id),go('К предложению','offer',true)])
  defineSubscriptionScreen('pending-'+id,'Подключение в обработке','Модель состояния','Тариф: '+name.toLowerCase()+'. В демонстрации можно выбрать исход проверки.',[sub('Ожидаем подтверждения','Не отправляйте повторную заявку, пока результат неизвестен.',undefined,'muted')],[go('Подтверждено','success-'+id),go('Не удалось подключить','failure-'+id,true)])
  defineSubscriptionScreen('failure-'+id,'Не удалось подключить подписку','Модель ошибки','Выбранный период сохранён: '+name.toLowerCase()+'.',[sub('Заявка не подтверждена','Проверьте соединение и попробуйте снова. Если результат предыдущей заявки неизвестен, сначала проверьте статус.',undefined,'error')],[go('Проверить статус / повторить','pending-'+id),go('Изменить тариф','plan-'+id,true),go('Выйти к предложению','offer',true)])
  defineSubscriptionScreen('success-'+id,'Подписка подключена','Результат подключения','В этом сценарии выбран тариф «'+name.toLowerCase()+'».',[sub('Активна',body+'. Дата следующего списания и стоимость отображаются в настройках.',undefined,'success'),sub('Карта для покупок у партнёров','Если сервис поддерживает привязку, добавьте карту и выберите её для оплаты.','link-card')],[go('Привязать карту','link-card'),go('Перейти к подписке','manage',true),go('На главный экран','home',true)])
}
defineSubscriptionScreen('partner-benefit','Кешбэк у партнёров','Преимущества','Посмотрите, какие покупки могут участвовать в предложении.',[sub('Такси и поездки','Проверьте, какие сервисы участвуют.'),sub('Маркетплейсы','Проверьте категории заказов.'),sub('Еда и продукты','Для доставки могут действовать отдельные условия.'),sub('Лимиты и начисление','Проверьте правила акции до оплаты.','doc-promo')],[go('Выбрать тариф','plan-1'),go('К предложению','offer',true)])
defineSubscriptionScreen('category-benefit','Дополнительные категории кешбэка','Преимущества','Перед выбором посмотрите доступные категории и лимиты.',[sub('Категории на месяц','Пример отображения персонального списка.'),sub('Примеры категорий','Продукты, кафе, транспорт, покупки для дома и развлечения.'),sub('Общий лимит','Проверьте, какие покупки засчитываются.','doc-promo')],[go('Выбрать тариф','plan-1'),go('К предложению','offer',true)])
defineSubscriptionScreen('savings-benefit','Накопительный счёт','Преимущества','Сравните условия, прежде чем открывать счёт.',[sub('С подпиской','Проверьте, применяется ли надбавка к базовой ставке.'),sub('Без подписки','Проверьте базовую ставку и условия начисления.'),sub('Как начисляются проценты','Уточните требуемый остаток, правила пополнения и сочетание с другими предложениями.'),sub('Документы','Ставки и условия требуют подтверждения.','doc-rules')],[go('Выбрать тариф','plan-1'),go('К предложению','offer',true)])
defineSubscriptionScreen('alerts-benefit','Уведомления по операциям','Преимущества','Узнайте, какие уведомления доступны и где их настроить.',[sub('Push и СМС','Возможные события: покупки, переводы, поступления и начисления.'),sub('Настройки уведомлений','После подключения проверьте каналы, состав пакета и его стоимость.','manage')],[go('Выбрать тариф','plan-1'),go('К предложению','offer',true)])
defineSubscriptionScreen('entertainment','Онлайн-кинотеатр','Развлечения','Посмотрите, какой контент и какие устройства поддерживает сервис.',[sub('Фильмы и сериалы','Каталог, новинки и оригинальные проекты.'),sub('ТВ-каналы','Доступность зависит от пакета.'),sub('Где смотреть','Смартфон, планшет, компьютер или телевизор.'),sub('Статус доступа','После подключения проверьте доступ к сервису.','entertainment-status')],[go('Выбрать тариф','plan-1'),go('К предложению','offer',true)])
defineSubscriptionScreen('entertainment-status','Статус доступа к кинотеатру','Точка перехода','Сам статусный путь не раскрыт в исходной схеме.',[sub('Проверка доступа','Отсюда открывается отдельный сценарий сервиса.',undefined,'muted')],[go('К кинотеатру','entertainment',true)])
defineSubscriptionScreen('trial','Пробный период','Условия подключения','Проверьте, доступен ли пробный период и когда начнётся оплата.',[sub('Первое подключение','Пробный период зависит от предложения.'),sub('По окончании периода','Проверьте сумму и дату первого списания.'),sub('Правила предложения','Где уточнить условия пробного периода.','doc-promo')],[go('Выбрать тариф','plan-1'),go('К предложению','offer',true)])
defineSubscriptionScreen('weekend','Кешбэк на выходных','Точка перехода','В схеме отмечен переход к отдельному предложению; его условия не раскрыты.',[sub('Что проверить','Доступные категории, даты, размер кешбэка и лимит.',undefined,'muted')],[go('К предложению','offer',true)])
defineSubscriptionScreen('other-benefits','Другие возможности','Преимущества','Проверьте применимость каждого предложения и его условия.',[sub('Страхование','Возможная скидка по промокоду.'),sub('Мобильная связь','Предложение на тарифы связи.'),sub('Международные переводы','Проверьте направление, комиссию и условия.'),sub('Обмен валют','Сравните доступные валюты и курс.')],[go('К предложению','offer',true)])
defineSubscriptionScreen('help','Подробнее о подписке','Помощь','Выберите раздел справки.',[sub('Ответы на вопросы','Подключение, оплата и управление.','faq'),sub('Документы','Тарифы, правила и условия акции.','docs')],[go('К предложению','offer',true)])
const answers = [
  sub('Что входит в подписку?','Кешбэк, предложения партнёров и уведомления зависят от условий выбранного предложения.'),
  sub('Сколько стоит подписка?','Сумма зависит от периода оплаты. Проверьте её перед подтверждением.'),
  sub('Совмещаются ли бонусы банка и партнёра?','Это зависит от правил обеих программ.'),
  sub('Как получить кешбэк у партнёров?','Проверьте участвующие сервисы, лимиты и способ оплаты.','link-card'),
  sub('Можно ли попробовать подписку?','Доступность пробного периода показывается перед оформлением.'),
  sub('Как настроить уведомления?','После подключения проверьте список доступных каналов и стоимость пакета.'),
  sub('Как долго действует подписка?','До даты окончания выбранного периода. Проверьте её в настройках.'),
  sub('Как продлить подписку?','Проверьте состояние автопродления и дату следующей оплаты.','renew'),
  sub('Как отменить подписку?','Отключите автопродление в настройках; точная дата окончания указана в условиях.','cancel'),
  sub('Где найти подробные условия?','Откройте тарифы, правила и условия акции.','docs'),
]
defineSubscriptionScreen('faq','Вопросы о подписке','Помощь','Выберите вопрос, чтобы перейти к ответам.',answers.map(x=>sub(x.title,undefined,'answers')),[go('Назад','help',true)])
defineSubscriptionScreen('answers','Ответы на вопросы','Помощь','Подключение, использование и прекращение подписки.',answers,[go('К списку вопросов','faq',true)])
defineSubscriptionScreen('docs','Документы','Справочный экран','Выберите документ. В макете показана структура документов, а не юридическая редакция.',[sub('Тарифы','Цена, период и порядок списаний.','doc-tariff'),sub('Правила подписки','Подключение, использование и отключение.','doc-rules'),sub('Условия акции','Участники, сроки и ограничения.','doc-promo')],[go('Назад','help',true)])
defineSubscriptionScreen('doc-tariff','Тарифы','Материал · структура','Согласованные суммы и даты подставляются перед публикацией.',[sub('Период оплаты','Месяц, полгода или год.'),sub('Стоимость и списание','Сумма за период, дата и способ списания.'),sub('Изменение тарифа','Дата вступления в силу и применение к действующему периоду.')],[go('К документам','docs',true)])
defineSubscriptionScreen('doc-rules','Правила подписки','Материал · структура','Структура документа без переноса исходной юридической редакции.',[sub('Подключение и доступ','Порядок подтверждения, начало действия и состав возможностей.'),sub('Продление и отключение','Правила списания и прекращения доступа.'),sub('Ограничения','Условия по клиенту, способу оплаты и совместимости предложений.')],[go('К документам','docs',true)])
defineSubscriptionScreen('doc-promo','Условия акции','Материал · структура','Используйте актуальные условия конкретного предложения.',[sub('Кто может участвовать','Требования и исключения.'),sub('Сроки и действия','Когда действует акция и что требуется от клиента.'),sub('Начисление','Ставка, лимиты, сроки и основания для отказа.')],[go('К документам','docs',true)])
defineSubscriptionScreen('link-card','Привязка карты у партнёра','Точка перехода','Это вход в отдельный путь. Действия внутри сервиса партнёра не показаны в схеме.',[sub('Что происходит дальше','Откроется сервис партнёра. Привязка карты выполняется там.',undefined,'muted')],[go('К подписке','manage',true)])
defineSubscriptionScreen('manage','Управление подпиской','Точка перехода','Здесь клиент проверяет текущий период и может изменить настройки.',[sub('Текущий тариф','Период оплаты и следующее списание.'),sub('Изменить тариф','Выберите период оплаты.','plan-1'),sub('Автопродление','Проверьте или отключите повторную оплату.','renew'),sub('Отмена подписки','Уточните, когда завершится доступ.','cancel')],[go('На главный экран','home',true)])
defineSubscriptionScreen('home','Главный экран','Выход из сценария','После закрытия подтверждения пользователь возвращается на главный экран.',[sub('Подписки','К списку продуктов.','entry')],[go('К подпискам','entry',true)])
defineSubscriptionScreen('renew','Автопродление','Ответ из справки','Проверьте дату окончания периода и состояние автопродления.',[sub('После подаренного периода','Если продление не включено, доступ может завершиться.'),sub('После самостоятельного подключения','Статус автопродления и дата оплаты видны в настройках.')],[go('К управлению подпиской','manage',true)])
defineSubscriptionScreen('cancel','Отключение автопродления','Ответ из справки','Прежде чем отменить продление, проверьте, до какой даты действует оплаченный доступ.',[sub('Текущий период','Уточните дату его окончания.'),sub('Следующий период','При отключённом автопродлении новое списание не планируется.')],[go('К управлению подпиской','manage',true)])

const subscriptionTemplates: Record<string,{title:string;blocks:SubBlock[];actions?:SubAction[]}> = {
  'benefit-cards':{title:'Карточки преимуществ',blocks:detailChoices},
  'extra-benefits':{title:'Развлечения и дополнительные предложения',blocks:extraChoices},
  'plan-selector':{title:'Переключатель тарифов',blocks:planChoices('1')},
  'plan-summary':{title:'Сводка выбранного тарифа',blocks:subscriptionScreens['plan-1'].blocks.slice(-2)},
  'activation-steps':{title:'Как работает подписка',blocks:[sub('Выберите тариф','Укажите период оплаты.'),sub('Проверьте условия','Посмотрите цену, окончание пробного периода и порядок продления.'),sub('Подтвердите подключение','Дождитесь подтверждения об активации.')]},
  'success-status':{title:'Подтверждение подключения',blocks:[subscriptionScreens['success-1'].blocks[0]]},
  'link-card-cta':{title:'Предложение привязать карту',blocks:[subscriptionScreens['success-1'].blocks[1]],actions:[go('Привязать карту')]},
  'help-menu':{title:'Меню справки',blocks:subscriptionScreens.help.blocks},
  'document-menu':{title:'Список документов',blocks:subscriptionScreens.docs.blocks},
  'faq-template':{title:'Вопросы и ответы',blocks:answers},
  'document-reader':{title:'Просмотр документа',blocks:subscriptionScreens['doc-rules'].blocks,actions:[go('К документам',undefined,true)]},
}
const subscriptionFlows: Record<string,{title:string;steps:string[]}> = {
  'subscribe-all':{title:'Подключение подписки · все ветки',steps:Object.keys(subscriptionScreens)},
  'subscribe-month':{title:'Подключение на месяц',steps:['entry','offer','plan-1','success-1','link-card','manage','home']},
  'subscribe-half-year':{title:'Подключение на полгода',steps:['entry','offer','plan-6','success-6','link-card','manage','home']},
  'subscribe-year':{title:'Подключение на год',steps:['entry','offer','plan-12','success-12','link-card','manage','home']},
  'compare-plans':{title:'Выбор тарифа и сохранение выбора',steps:['offer','plan-1','plan-6','plan-12','success-1','success-6','success-12']},
  'link-after-activation':{title:'Привязка карты после подключения',steps:['success-1','link-card','manage','home']},
  'post-activation':{title:'Что делать после подключения',steps:['success-1','manage','home','entry','link-card']},
  'open-benefits':{title:'Просмотр преимуществ',steps:['offer','partner-benefit','category-benefit','savings-benefit','alerts-benefit','other-benefits','plan-1','success-1','doc-promo','doc-rules']},
  'open-partners':{title:'Кешбэк у партнёров',steps:['offer','partner-benefit','doc-promo','docs','plan-1','success-1']},
  'open-categories':{title:'Выбор категорий кешбэка',steps:['offer','category-benefit','doc-promo','docs','plan-1','success-1']},
  'open-savings':{title:'Сравнение условий накопительного счёта',steps:['offer','savings-benefit','doc-rules','docs','plan-1','success-1']},
  'open-alerts':{title:'Просмотр условий уведомлений',steps:['offer','alerts-benefit','manage','plan-1','success-1']},
  'open-cinema':{title:'Переход к онлайн-кинотеатру',steps:['offer','entertainment','entertainment-status','plan-1','success-1']},
  'open-trial':{title:'Проверка пробного периода',steps:['offer','trial','doc-promo','docs','plan-1','success-1']},
  'open-weekend':{title:'Переход к кешбэку на выходных',steps:['offer','weekend']},
  'open-other':{title:'Просмотр дополнительных предложений',steps:['offer','other-benefits']},
  'open-faq':{title:'Поиск ответа о подписке',steps:['help','faq','answers','docs','link-card','renew','cancel','manage']},
  'open-documents':{title:'Просмотр тарифов, правил и условий акции',steps:['help','docs','doc-tariff','doc-rules','doc-promo']},
  'manage-renewal':{title:'Проверка и отключение автопродления',steps:['manage','renew','cancel','home']},
}

for(const flow of Object.values(subscriptionFlows)) {
  flow.steps=[...new Set(flow.steps.reduce<string[]>((out,id)=>{
    out.push(id)
    if(id.startsWith('plan-')) {
      const term=id.slice(5)
      out.push('pending-'+term,'failure-'+term,'success-'+term)
    }
    return out
  },[]))]
}
subscriptionFlows['activation-recovery']={title:'Ошибка подключения и повторная попытка',steps:['plan-1','pending-1','failure-1','success-1']}

function subscriptionEntry(id:string,title:string,note:string,kind:string,view:string,steps?:string[]):Item {
  return {id,title,note,kind,scenario:['Подключение подписки'],user:['Клиент'],view:[view],terms:'альфа плюс подключить оформить подписку '+title,blocks:[],steps}
}
catalog.splice(1,0,
  ...Object.entries(subscriptionFlows).map(([id,s])=>subscriptionEntry(id,s.title,`${s.steps.length} экранов · «Альфа Плюс»`, 'Сценарий','Путь пользователя',s.steps.map(flowTitle))),
  ...Object.entries(subscriptionScreens).map(([id,s])=>subscriptionEntry(id,flowTitle(id),s.subtitle,'Экран',id.startsWith('doc-')?'Документы':id.startsWith('plan-')?'Выбор тарифа':id.startsWith('success-')?'Подтверждение':s.eyebrow)),
  ...Object.entries(subscriptionTemplates).map(([id,s])=>subscriptionEntry(id,s.title,`${s.blocks.length} блоков для повторного использования`,'Шаблон','Подписка')),
)
function isSubscription(id:string): boolean {
  return [subscriptionScreens,subscriptionTemplates,subscriptionFlows].some(store => Object.prototype.hasOwnProperty.call(store,id))
}

type Settings = { id: string; choices: Record<string,string> }
type Payload = Settings & { title?: string }
type Msg = {type:'ready'} | {type:'resize';height:number} | {type:'thumb'; id:string} | {type:'preview'; request:number; data:Payload} | {type:'run';data:Payload}
const catalogById = new Map(catalog.map(item => [item.id,item]))
function stored(node: SceneNode | undefined): Settings | null {
  try {
    const parsed = JSON.parse(node?.getPluginData(PARAMS) || 'null') as Settings | null
    return parsed && catalogById.has(parsed.id) && typeof parsed.choices === 'object' && parsed.choices !== null ? sanitize(parsed) : null
  } catch { return null }
}
function sanitize(data: Payload): Settings {
  const item = catalogById.get(data.id)
  const choices: Record<string,string> = {}
  for (const block of item?.blocks ?? []) {
    const candidate = data.choices?.[block.id] ?? ''
    choices[block.id] = block.options.includes(candidate) || (block.optional && candidate === 'none') ? candidate : block.options[0]
  }
  return { id:item?.id ?? '', choices }
}

class MissingKit extends Error {}
const assets = new Map<string, Promise<ComponentNode>>()
async function loadSource(name: string): Promise<ComponentNode> {
  if (buttonVariants[name]) {
    const [type,size,state] = buttonVariants[name]
    const key = '2743bb8196caa45729ad3dcc585cbd0487af6d10'
    const local = await figma.getNodeByIdAsync('12:981')
    const set = local?.type === 'COMPONENT_SET' && local.key === key ? local : await figma.importComponentSetByKeyAsync(key).catch(() => { throw new MissingKit('Откройте исходный набор кнопок ALF-a.') })
    const selected = set.children.find(n=>n.type==='COMPONENT' && n.variantProperties?.Variant===type && n.variantProperties.Size===size && n.variantProperties.State===state)
    if (selected?.type === 'COMPONENT') return selected
    throw new MissingKit('Вариант кнопки отсутствует в исходном наборе.')
  }
  const [id,key] = SOURCES[name]
  const local = await figma.getNodeByIdAsync(id)
  if (local?.type === 'COMPONENT' && local.key === key) return local
  try { return await figma.importComponentByKeyAsync(key) }
  catch { throw new MissingKit('Не найден компонент «'+SOURCES[name][2]+'». Откройте исходный Screen kit или подключите его библиотеку.') }
}
function source(name: string): Promise<ComponentNode> {
  const existing = assets.get(name)
  if (existing) return existing
  const pending = loadSource(name).catch((error: unknown) => { assets.delete(name); throw error })
  assets.set(name, pending)
  return pending
}

const colors: Record<string, [string,string]> = {
  'status/error/surface':['643e80f82a1c5ad76a26c7240ee5672a9f1d7aa5','#feebea'],
  'status/error/text':['715fc8b3ed5dcbbb46be1e1615c35747b4ca7d6b','#d91d0b'],
  'status/success/surface':['396689e0c11d19cb502bec5b652c115e1c6af1e6','#ebf9f1'],
  'status/success/text':['68599e2657f4b0f17b9eb6c6cc8a54b20d387d79','#21884d'],
  'surface/primary':['0cea6fe6c110b246593e7c76489d8f2df4e76316','#ffffff'],
  'action/primary':['5bd7a2922ed2fe385cd7a73e80f58958c3b0bb2e','#ef3124'],
  'surface/canvas':['47344c8858eb8b4e67d8c0b224ab3ce45e7d7cc5','#f3f4f5'],
  'border/subtle':['4b91a89bf122bb5df2853cddd1c54294805e448d','#dbdee1'],
  'text/primary':['3e29b1d967e51b6d86404646a294c15e4a98c765','#0b1f35'],
  'text/secondary':['9de9f52e1645b2cda5c1b8934098024ed79dfcd4','#546272'],
}
const styleKeys = ['98da6bfade4af47e4128e04c9f55e18eb2a3f589','ee9468566acfa701d5a8fb23b47a5f953e131e07']
const fonts = new Map<string, Promise<void>>()
function loadFont(font: FontName): Promise<void> {
  const name = `${font.family}/${font.style}`
  const current = fonts.get(name)
  if (current) return current
  const next = figma.loadFontAsync(font).catch((error: unknown) => { fonts.delete(name); throw error })
  fonts.set(name,next)
  return next
}
async function theme(): Promise<{ paints: Record<string,SolidPaint>; title:TextStyle; body:TextStyle }> {
  const [styles, variables] = await Promise.all([
    Promise.all(styleKeys.map(key => figma.importStyleByKeyAsync(key))),
    figma.variables.getLocalVariablesAsync('COLOR'),
  ])
  const [title,body] = styles
  if (title.type !== 'TEXT' || body.type !== 'TEXT') throw new Error('Не удалось открыть типографику ALF-a.')
  await Promise.all([loadFont(title.fontName),loadFont(body.fontName)])
  const paints: Record<string,SolidPaint> = {}
  await Promise.all(Object.entries(colors).map(async ([role,[key,hex]]) => {
    let v = variables.find(candidate => candidate.key === key)
    if (!v) {
      try { v = await figma.variables.importVariableByKeyAsync(key) }
      catch { throw new MissingKit('В этом макете нет доступных переменных Alfa Core. Откройте базовый набор или подключите его библиотеку.') }
    }
    const c = [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)/255)
    paints[role] = figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:c[0],g:c[1],b:c[2]}},'color',v)
  }))
  return {paints,title,body}
}
function stack(parent: FrameNode, name: string, gap: number, padding = 0): FrameNode {
  const f = figma.createFrame()
  f.name = name
  f.layoutMode = 'VERTICAL'
  f.counterAxisSizingMode = 'AUTO'
  f.primaryAxisSizingMode = 'AUTO'
  f.itemSpacing = gap
  f.paddingTop = f.paddingBottom = f.paddingLeft = f.paddingRight = padding
  f.fills = []
  f.clipsContent = false
  parent.appendChild(f)
  f.layoutSizingHorizontal = 'FILL'
  return f
}
async function text(parent: FrameNode, value: string, style:TextStyle, paint:SolidPaint): Promise<void> {
  const n = figma.createText()
  n.fontName = style.fontName
  n.characters = value
  await n.setTextStyleIdAsync(style.id)
  parent.appendChild(n)
  n.layoutSizingHorizontal = 'FILL'
  n.textAutoResize = 'HEIGHT'
  n.fills = [paint]
}
async function replaceText(instance: InstanceNode, before:string, value:string): Promise<void> {
  const labels = instance.findAllWithCriteria({types:['TEXT']})
  const label = labels.find(n => n.characters === before && shown(n,instance))
  if (!label) return
  await Promise.all(label.getRangeAllFontNames(0,label.characters.length).map(loadFont))
  label.characters = value
}
function shown(node: BaseNode, root: InstanceNode): boolean {
  for (let n: BaseNode | null = node; n && n !== root; n = n.parent) {
    if ('visible' in n && !n.visible) return false
  }
  return true
}
function place(node: FrameNode | InstanceNode | SectionNode, existing: readonly SceneNode[], preview: boolean): void {
  if (preview) { node.x = -50000; node.y = -50000; return }
  const p = figma.viewport.center
  node.x = Math.round(p.x-node.width/2)
  node.y = Math.round(p.y-node.height/2)
  const boxes = existing.filter(n => n.visible).map(n => n.absoluteBoundingBox).filter((b): b is Rect => b !== null)
  for (let i = 0; i < boxes.length; i += 1) {
    const hits = boxes.filter(b => node.x < b.x+b.width+24 && node.x+node.width+24 > b.x && node.y < b.y+b.height+24 && node.y+node.height+24 > b.y)
    if (!hits.length) break
    node.x = Math.ceil(Math.max(...hits.map(b => b.x+b.width+48)))
  }
}
async function assemblePromo(opts: Settings, title: string, page: PageNode, existing: readonly SceneNode[], isPreview: boolean): Promise<InstanceNode> {
  const size = opts.choices.device === 'mobile' ? 'S' : opts.choices.device === 'tablet' ? 'M' : 'L'
  const [shell,header,hero,grid,footer] = await Promise.all(['shell'+size,'promoHeader','hero'+size,'grid'+size,'promoFooter'].map(source))
  const screen = shell.createInstance()
  page.appendChild(screen)
  if (isPreview) place(screen,[],true)
  screen.name = `${title} · ${size} · ${shell.width} px`
  try {
    const slots = screen.findAllWithCriteria({types:['SLOT']})
    for (const [names,component] of [[['Шапка'],header],[['Section: intro','Вводная зона'],hero],[['Section: main','Основная область'],grid],[['Подвал'],footer]] as const) {
      const slot = slots.find(n => names.some(name => name === n.name))
      if (!slot) throw new MissingKit('В адаптивном каркасе отсутствует один из четырёх слотов.')
      const old = [...slot.children]
      const child = component.createInstance()
      slot.appendChild(child)
      child.layoutSizingHorizontal = 'FILL'
      for (const n of old) if (!n.removed) n.remove()
      if (component === hero) {
        const key = Object.keys(child.componentProperties).find(k => k.startsWith('Заголовок#'))
        if (key && child.componentProperties[key].value !== title) {
          const heading = child.findAllWithCriteria({types:['TEXT']}).find(n => n.componentPropertyReferences?.characters===key)
          if (heading?.characters) await Promise.all(heading.getRangeAllFontNames(0,heading.characters.length).map(loadFont))
          child.setProperties({[key]:title})
        }
      }
      if (slot.limitViolations.length) throw new MissingKit('Промоблок не подходит для слота каркаса.')
    }
    const paper = header.fills
    if (Array.isArray(paper) && paper.length) {
      screen.fills = paper
      const chrome = screen.findAllWithCriteria({types:['FRAME']}).filter(n => n.name==='Header (chrome)' || n.name==='Footer (chrome)')
      for (const band of chrome) band.fills = paper
    }
    place(screen,existing,isPreview)
    return screen
  } catch(error) { screen.remove();throw error }
}

async function referenceNode(item: Item): Promise<BaseNode | null> {
  if (!item.reference || (figma.fileKey && figma.fileKey !== KIT_FILE)) return null
  const n = await figma.getNodeByIdAsync(item.reference)
  if (item.copy) {
    if (n?.type !== 'INSTANCE' || !n.name.includes('Альфа Плюс')) return null
    const main = await n.getMainComponentAsync()
    return main?.key === SOURCES.shellS[1] ? n : null
  }
  return n && ['FRAME','SECTION','SPEC_BLOCK'].includes(n.type) ? n : null
}
async function reveal(item: Item): Promise<void> {
  const n = await referenceNode(item)
  if (n) {
    let page = n.parent
    for (let i=0; i<40 && page && page.type!=='PAGE'; i++) page=page.parent
    if (page?.type==='PAGE' && page!==figma.currentPage) await figma.setCurrentPageAsync(page)
    figma.viewport.scrollAndZoomIntoView([n])
  } else if(item.reference) {
    figma.openExternal('https://www.figma.com/design/'+KIT_FILE+'?node-id='+item.reference.replace(':','-'))
  }
}

type SubRenderTheme = Awaited<ReturnType<typeof theme>>
type SubRenderKit = {
  design: SubRenderTheme
  shell: ComponentNode
  header: ComponentNode
  footer: ComponentNode
  primary: ComponentNode
  secondary: ComponentNode
  success: ComponentNode
}
type SubRoute = { control: FrameNode; target: string }
type SubRendered = { frame: FrameNode; routes: SubRoute[] }
const SUB_WIDTH = 390
const SUB_STEP_LIMIT = 80
const flowWarnings = new Map<string,string>()

function subBaseFrame(name: string, width: number): FrameNode {
  const frame = figma.createFrame()
  frame.name = name
  frame.layoutMode = 'VERTICAL'
  frame.resize(width, 1)
  frame.primaryAxisSizingMode = 'AUTO'
  frame.counterAxisSizingMode = 'FIXED'
  frame.clipsContent = false
  frame.fills = []
  return frame
}

async function subLabelProperty(instance: InstanceNode, prefix: string, value: string): Promise<boolean> {
  const key = Object.keys(instance.componentProperties).find(k => k.startsWith(prefix + '#') && instance.componentProperties[k].type === 'TEXT')
  if (!key) return false
  if (instance.componentProperties[key].value === value) return true
  const label = instance.findAllWithCriteria({types:['TEXT']}).find(n => n.componentPropertyReferences?.characters === key)
  if (label?.characters) await Promise.all(label.getRangeAllFontNames(0,label.characters.length).map(loadFont))
  instance.setProperties({[key]:value})
  return true
}

async function subButton(parent:FrameNode, action:SubAction, kit:SubRenderKit, routes:SubRoute[]): Promise<void> {
  const control = stack(parent, action.label, 0)
  // Keep the linked button at its intrinsic width, and give its wrapper the same hit area.
  control.layoutSizingHorizontal = 'HUG'
  const button = (action.secondary ? kit.secondary : kit.primary).createInstance()
  control.appendChild(button)
  let applied = await subLabelProperty(button,'Label',action.label)
  for (const inner of button.exposedInstances) {
    if (applied) break
    applied = await subLabelProperty(inner,'Label',action.label)
  }
  if (!applied) await replaceText(button,action.secondary?'Отмена':'Продолжить',action.label)
  if (action.to) routes.push({control,target:action.to})
}

async function subBlock(parent:FrameNode, block:SubBlock, kit:SubRenderKit, routes:SubRoute[]): Promise<void> {
  const {paints,title,body}=kit.design
  const card = stack(parent,block.title,8,16)
  card.cornerRadius=16
  card.fills=[paints[block.tone==='muted'?'surface/primary':'surface/canvas']]
  if (block.tone==='muted') {
    card.strokes=[paints['border/subtle']]
    card.strokeAlign='INSIDE'
  }
  if (block.tone === 'selected') {
    card.strokes=[paints['action/primary']]
    card.strokeAlign='INSIDE'
    card.strokeWeight=2
    await text(card,'Выбрано',body,paints['text/secondary'])
  }
  if (block.tone === 'error') {
    card.fills=[paints['status/error/surface']]
    await text(card,'Ошибка',body,paints['status/error/text'])
  }
  if (block.tone === 'success') {
    const status=kit.success.createInstance()
    card.appendChild(status)
  }
  await text(card,block.title,title,paints['text/primary'])
  if (block.body) await text(card,block.body,body,paints['text/secondary'])
  if (block.to) {
    await text(card,'Подробнее  →',body,paints['text/primary'])
    routes.push({control:card,target:block.to})
  }
}

async function subFillContent(parent:FrameNode, blocks:SubBlock[], actions:SubAction[], kit:SubRenderKit, routes:SubRoute[]): Promise<void> {
  for (const entry of blocks) await subBlock(parent,entry,kit,routes)
  if (actions.length) {
    const controls=stack(parent,'Действия',10)
    for (const action of actions) await subButton(controls,action,kit,routes)
  }
}

function subSlot(screen:InstanceNode, names:string[]): SlotNode {
  const region=screen.findAllWithCriteria({types:['SLOT']}).find(n=>names.indexOf(n.name)>=0)
  if (!region) throw new MissingKit('В мобильном каркасе не найден слот «'+names[0]+'».')
  return region
}

function subCommitSlot(slot:SlotNode, child:FrameNode|InstanceNode):void {
  const old=[...slot.children]
  slot.appendChild(child)
  child.layoutSizingHorizontal='FILL'
  for (const placeholder of old) if (!placeholder.removed) placeholder.remove()
  if (slot.limitViolations.length) throw new MissingKit('Каркас не принимает содержимое слота «'+slot.name+'».')
}

async function assembleDefaultB2C(page:PageNode, existing:readonly SceneNode[], preview:boolean):Promise<InstanceNode> {
  const [shell,header,intro,main,account,cover,bank,promo,footer] = await Promise.all(
    ['shellS','kitHeader','kitIntro','mainS','kitAccount','kitCover','kitBank','kitPromo','kitFooter'].map(source))
  const n=shell.createInstance()
  let content:InstanceNode|undefined
  try {
    page.appendChild(n)
    if (preview) place(n,[],true)
    n.name='Базовый экран B2C · 390 px'
    content=main.createInstance()
    const properties=content.componentProperties
    const swaps:Record<string,string>={}
    for (const [index,block] of [account,cover,bank,promo].entries()) {
      const prefix=`Block 0${index+1}#`
      const key=Object.keys(properties).find(k=>k.startsWith(prefix)&&properties[k].type==='INSTANCE_SWAP')
      if (!key) throw new MissingKit(`В секции Screen kit не найден блок 0${index+1}.`)
      swaps[key]=block.id
    }
    subCommitSlot(subSlot(n,['Section: main','Основная область']),content)
    content.setProperties(swaps)
    subCommitSlot(subSlot(n,['Шапка','Header']),header.createInstance())
    subCommitSlot(subSlot(n,['Section: intro','Вводная зона']),intro.createInstance())
    subCommitSlot(subSlot(n,['Подвал','Footer']),footer.createInstance())
    place(n,existing,preview)
    return n
  } catch(error) {if (content && !content.removed) content.remove();n.remove();throw error}
}

async function subRenderScreen(definition:SubScreen, kit:SubRenderKit, parent:PageNode|SectionNode): Promise<SubRendered> {
  const {paints,title,body}=kit.design
  const frame=subBaseFrame(definition.title,SUB_WIDTH)
  const routes:SubRoute[]=[]
  try {
    parent.appendChild(frame)
    frame.fills=[paints['surface/primary']]
    const shell=kit.shell.createInstance()
    frame.appendChild(shell)
    shell.layoutSizingHorizontal='FILL'
    shell.fills=[paints['surface/primary']]
    for (const band of shell.findAllWithCriteria({types:['FRAME']})) {
      if (['Header (chrome)','Footer (chrome)','Полоса шапки','Полоса подвала'].indexOf(band.name)>=0) band.fills=[paints['surface/primary']]
    }
    const header=kit.header.createInstance()
    subCommitSlot(subSlot(shell,['Шапка','Header (chrome)','Header']),header)
    await subLabelProperty(header,'Раздел','Подписка')

    const intro=subBaseFrame('Вводная зона',356)
    subCommitSlot(subSlot(shell,['Section: intro','Вводная зона']),intro)
    const lead=stack(intro,'Заголовок экрана',8,20)
    lead.cornerRadius=16
    lead.fills=[paints['surface/canvas']]
    if (definition.eyebrow) await text(lead,definition.eyebrow,body,paints['text/secondary'])
    await text(lead,definition.title,title,paints['text/primary'])
    if (definition.subtitle) await text(lead,definition.subtitle,body,paints['text/secondary'])

    const content=subBaseFrame('Основная область',356)
    content.itemSpacing=12
    subCommitSlot(subSlot(shell,['Section: main','Основная область']),content)
    await subFillContent(content,definition.blocks,definition.actions,kit,routes)

    const footer=kit.footer.createInstance()
    subCommitSlot(subSlot(shell,['Подвал','Footer (chrome)','Footer']),footer)
    await subLabelProperty(footer,'Примечание','Учебный макет · не является предложением банка.')
    return {frame,routes}
  } catch(error) {
    frame.remove()
    throw error
  }
}

function subPlaceSection(section:SectionNode, existing:readonly SceneNode[]):void {
  const center=figma.viewport.center
  section.x=Math.round(center.x-section.width/2)
  section.y=Math.round(center.y-section.height/2)
  const boxes=existing.filter(n=>n.visible).map(n=>n.absoluteBoundingBox).filter((box):box is Rect=>box!==null)
  for (let pass=0; pass<boxes.length; pass+=1) {
    const overlaps=boxes.filter(b=>section.x<b.x+b.width+36 && section.x+section.width+36>b.x && section.y<b.y+b.height+36 && section.y+section.height+36>b.y)
    if (!overlaps.length) break
    section.x=Math.ceil(overlaps.reduce((max,b)=>Math.max(max,b.x+b.width+64),section.x))
  }
}

const ALFA_TAG = 'ALF-a'
type SubRouteEdge = {label:string;to:string}
function flowTitle(id:string):string {
  const term=id.match(/^(?:plan|success|pending|failure)-(12|6|1)$/)?.[1]
  return subscriptionScreens[id].title+(term?' · '+(term==='12'?'год':term==='6'?'полгода':'месяц'):'')
}
function flowScreen(id:string,ids:string[]):SubScreen {
  const definition=subscriptionScreens[id]
  const allowed=(target:string|undefined)=>Boolean(target&&target!==id&&ids.includes(target))
  const defaultPlan=ids.includes('plan-1')?'plan-1':ids.find(key=>key.startsWith('plan-'))
  const actions=definition.actions.map(action=>action.to==='plan-1'&&id==='offer'&&defaultPlan?{...action,to:defaultPlan}:action).filter(action=>allowed(action.to))
  const blocks=definition.blocks.map(block=>allowed(block.to)?block:{...block,to:undefined})
  return {...definition,actions,blocks}
}
function flowEdges(id:string,ids:string[]):SubRouteEdge[] {
  const definition=flowScreen(id,ids)
  const byTarget=new Map<string,SubRouteEdge>()
  for (const e of [...definition.actions,...definition.blocks.map(block=>({label:block.title,to:block.to}))])
    if(e.to&&!byTarget.has(e.to))byTarget.set(e.to,{label:e.label,to:e.to})
  return [...byTarget.values()]
}
function flowTone(id:string,ids:string[],edgeCount:number):[string,string,string] {
  if(id.startsWith('failure-'))return ['Ошибка','status/error/surface','status/error/text']
  if(id.startsWith('success-'))return ['Успех','status/success/surface','status/success/text']
  if(id.startsWith('pending-'))return ['В обработке','surface/canvas','text/primary']
  if(id===ids[0])return ['Старт','surface/canvas','text/primary']
  if(edgeCount>1)return ['Развилка','surface/canvas','text/primary']
  if(edgeCount===0)return ['Конец ветки','surface/canvas','text/secondary']
  return ['Шаг','surface/canvas','text/secondary']
}
async function flowBoard(title:string,ids:string[],design:SubRenderTheme,parent:PageNode|SectionNode,preview:boolean):Promise<FrameNode> {
  const {paints}=design
  const width=preview?642:1704, pad=32, gap=16, lanes=preview?1:3
  const laneWidth=(width-pad*2-gap*(lanes-1))/lanes
  const map=figma.createFrame()
  map.name='ALF-a · Карта переходов'
  try {
    parent.appendChild(map)
    if(preview)place(map,[],true)
    map.cornerRadius=24;map.fills=[paints['surface/primary']]
    function box(p:FrameNode,name:string,x:number,y:number,w:number,h:number,fill?:SolidPaint):FrameNode {
      const n=figma.createFrame();p.appendChild(n);n.name=name;n.resize(w,h);n.x=x;n.y=y;n.fills=fill?[fill]:[];n.clipsContent=false;return n
    }
    async function label(p:FrameNode,value:string,x:number,y:number,w:number,style:TextStyle,color:SolidPaint):Promise<void> {
      const n=figma.createText();p.appendChild(n);n.fontName=style.fontName;n.characters=value;await n.setTextStyleIdAsync(style.id);n.textAutoResize='HEIGHT';n.resize(w,1);n.x=x;n.y=y;n.fills=[color];n.name=value.slice(0,64)
    }
    function line(p:FrameNode,x1:number,y1:number,x2:number,y2:number,paint:SolidPaint):void {
      const length=Math.hypot(x2-x1,y2-y1)
      if(length<0.01)return
      const n=figma.createLine();p.appendChild(n);n.name='Направление перехода';n.resize(length,0)
      const c=(x2-x1)/length,s=(y2-y1)/length;n.relativeTransform=[[c,-s,x1],[s,c,y1]];n.strokes=[paint];n.strokeWeight=1.5
    }
    const tag=box(map,'Тег ALF-a',pad,24,74,29,paints['surface/canvas']);tag.cornerRadius=8
    await label(tag,ALFA_TAG,10,4,54,design.body,paints['text/primary'])
    await label(map,title,pad,64,width-2*pad,design.title,paints['text/primary'])
    await label(map,preview?'Фрагмент карты · номера указывают на экраны':'Переходы идут слева направо. Один номер обозначает один экран. Успех, ожидание и ошибки отмечены статусами.',pad,106,width-2*pad,design.body,paints['text/secondary'])
    const visible=preview?ids.slice(0,2):ids
    const number=(id:string)=>String(ids.indexOf(id)+1).padStart(2,'0')
    let y=146
    for(let i=0;i<visible.length;i+=lanes){
      let rowH=64
      for(const [j,id] of visible.slice(i,i+lanes).entries()){
        const allEdges=flowEdges(id,ids),edges=preview?allEdges.slice(0,2):allEdges
        const height=Math.max(112,edges.length*112+(allEdges.length>edges.length?34:0)+24)
        rowH=Math.max(rowH,height)
        const card=box(map,'Шаг '+number(id)+' · '+flowTitle(id),pad+j*(laneWidth+gap),y,laneWidth,height,paints['surface/canvas']);card.cornerRadius=16
        const sourceW=184, x0=12, destX=sourceW+58, branchX=sourceW+30
        const origin=box(card,'Исходный экран',x0,12,sourceW,88,paints['surface/primary']);origin.cornerRadius=10
        const [status,surface,ink]=flowTone(id,ids,allEdges.length)
        const flag=box(origin,status,10,8,sourceW-20,24,paints[surface]);flag.cornerRadius=6
        await label(flag,number(id)+'  ·  '+status,6,2,sourceW-32,design.body,paints[ink])
        await label(origin,flowTitle(id),10,40,sourceW-20,design.body,paints['text/primary'])
        if(!edges.length)await label(card,'Дальше в этой ветке нет переходов.',destX,33,laneWidth-destX-12,design.body,paints['text/secondary'])
        const arrow=paints['text/secondary']
        if(edges.length){line(card,x0+sourceW,56,branchX,56,arrow);line(card,branchX,46,branchX,Math.max(56,46+(edges.length-1)*112),arrow)}
        for(const [k,e] of edges.entries()){
          const top=12+k*112, cy=top+34, tip=destX-3
          line(card,branchX,cy,tip,cy,arrow);line(card,tip-6,cy-4,tip,cy,arrow);line(card,tip-6,cy+4,tip,cy,arrow)
          const dest=box(card,'Переход → '+flowTitle(e.to),destX,top,laneWidth-destX-12,100,paints['surface/primary']);dest.cornerRadius=9
          const [, , destInk]=flowTone(e.to,ids,flowEdges(e.to,ids).length)
          await label(dest,number(e.to)+'  '+flowTitle(e.to),9,7,dest.width-18,design.body,paints[destInk])
          await label(dest,e.label,9,66,dest.width-18,design.body,paints['text/secondary'])
        }
        if(allEdges.length>edges.length)await label(card,'+ ещё '+(allEdges.length-edges.length)+' переходов',destX,12+edges.length*112,laneWidth-destX-12,design.body,paints['text/secondary'])
      }
      y+=rowH+gap
    }
    map.resize(width,y+pad-gap)
    return map
  } catch(error) {map.remove();throw error}
}

async function subAssembleFlow(flow:{title:string;steps:string[]},kit:SubRenderKit,page:PageNode,existing:readonly SceneNode[],preview:boolean):Promise<FrameNode|SectionNode> {
  const ids=[...new Set(flow.steps)].filter(id=>Object.prototype.hasOwnProperty.call(subscriptionScreens,id))
  if (!ids.length) throw new MissingKit('В сценарии нет доступных экранов.')
  if (preview) return flowBoard(flow.title,ids,kit.design,page,true)
  if (ids.length>SUB_STEP_LIMIT) throw new MissingKit('Разбейте сценарий на части: слишком много экранов для одной сборки.')
  const section=figma.createSection()
  section.name=flow.title
  const rendered=new Map<string,SubRendered>()
  let wiringFailures = 0
  try {
    page.appendChild(section)
    section.fills=[kit.design.paints['surface/canvas']]
    const pad=48, gap=48, columns=Math.min(ids.length,4)
    const board=await flowBoard(flow.title,ids,kit.design,section,false)
    board.x=pad;board.y=pad
    let y=pad+board.height+gap, rowHeight=0
    for (const [index,id] of ids.entries()) {
      const step=await subRenderScreen(flowScreen(id,ids),kit,section)
      step.frame.name=String(index+1).padStart(2,'0')+' · '+flowTitle(id)
      const column=index%columns
      if (column===0 && index>0) {y+=rowHeight+gap;rowHeight=0}
      step.frame.x=pad+column*(SUB_WIDTH+gap)
      step.frame.y=y
      rowHeight=Math.max(rowHeight,step.frame.height)
      rendered.set(id,step)
    }
    section.resize(Math.max(pad*2+columns*SUB_WIDTH+(columns-1)*gap,pad*2+board.width),y+rowHeight+pad)
    for (const [id, step] of rendered) {
      for (const {control,target} of step.routes) {
        const destination=rendered.get(target)?.frame
        if (!destination || target===id) continue
        // The bundled DOM Navigation type shadows the Figma navigation string alias.
        const action: Action = {type:'NODE',navigation:'NAVIGATE' as unknown as Extract<Action, {type: 'NODE'}>['navigation'],destinationId:destination.id,transition:null}
        const reaction: Reaction = {trigger:{type:'ON_CLICK'},actions:[action]}
        try {
          if (typeof control.setReactionsAsync !== 'function') throw new Error('Prototype navigation is unavailable')
          await control.setReactionsAsync([reaction])
        } catch (error) {
          console.warn(error)
          const outer=step.frame.absoluteBoundingBox
          const area=control.absoluteBoundingBox
          if (!outer || !area || area.width < 1 || area.height < 1) { wiringFailures++; continue }
          const hotspot=figma.createFrame()
          try {
            hotspot.name=control.name+' · переход'
            step.frame.appendChild(hotspot)
            hotspot.layoutPositioning='ABSOLUTE'
            hotspot.resize(area.width,area.height)
            hotspot.x=area.x-outer.x
            hotspot.y=area.y-outer.y
            hotspot.fills=[]
            await hotspot.setReactionsAsync([reaction])
          } catch (fallbackError) {
            console.warn(fallbackError)
            hotspot.remove()
            wiringFailures++
          }
        }
      }
    }
    const first=rendered.get(ids[0])?.frame
    subPlaceSection(section,existing)
    if (first) {
      try { page.flowStartingPoints=[...(page.flowStartingPoints??[]),{nodeId:first.id,name:flow.title}] }
      catch (error) { console.warn(error); wiringFailures++ }
    }
    if (wiringFailures) flowWarnings.set(section.id,'Экраны добавлены. Не все переходы удалось подключить.')
    return section
  } catch(error) {
    section.remove()
    throw error
  }
}

async function assembleSubscription(id:string,page:PageNode,existing:readonly SceneNode[],isPreview:boolean):Promise<FrameNode|SectionNode> {
  const def=subscriptionScreens[id]
  const template=subscriptionTemplates[id]
  const flow=subscriptionFlows[id]
  if (!def && !template && !flow) throw new MissingKit('Не найден материал подписки.')
  const [design,shell,header,footer,primary,secondary,success]=await Promise.all([
    theme(),source('shellS'),source('promoHeader'),source('promoFooter'),source('primary'),source('secondary'),source('success'),
  ])
  const kit={design,shell,header,footer,primary,secondary,success}
  if (flow) return subAssembleFlow(flow,kit,page,existing,isPreview)
  if (template) {
    const frame=subBaseFrame(template.title,SUB_WIDTH)
    try {
      page.appendChild(frame)
      frame.fills=[design.paints['surface/primary']]
      frame.itemSpacing=12
      frame.cornerRadius=20
      frame.paddingLeft=frame.paddingRight=frame.paddingTop=frame.paddingBottom=16
      await text(frame,template.title,design.title,design.paints['text/primary'])
      await subFillContent(frame,template.blocks,template.actions??[],kit,[])
      place(frame,existing,isPreview)
      return frame
    } catch(error) {frame.remove();throw error}
  }
  const rendered=await subRenderScreen(def,kit,page)
  try {place(rendered.frame,existing,isPreview);return rendered.frame}
  catch(error) {rendered.frame.remove();throw error}
}

async function assemble(data: Payload, preview: boolean): Promise<FrameNode | InstanceNode | SectionNode> {
  const opts = sanitize(data)
  const item = catalogById.get(opts.id)
  if (!item) throw new MissingKit('Выберите результат в каталоге.')
  const title = typeof data.title === 'string' ? data.title.trim().slice(0,64) || item.title : item.title
  const page = figma.currentPage
  const existing = preview ? [] : [...page.children]
  if (isSubscription(item.id)) return assembleSubscription(item.id,page,existing,preview)
  if (item.id === 'b2c-screen') return assembleDefaultB2C(page,existing,preview)
  if (item.id === 'alfaPlus') return assemblePromo(opts,title,page,existing,preview)
  if (item.copy) {
    const original = await referenceNode(item)
    if (original?.type !== 'INSTANCE') return assemblePromo({id:'alfaPlus',choices:{device:'mobile'}},'Альфа Плюс',page,existing,preview)
    const copy = original.clone()
    page.appendChild(copy)
    place(copy,existing,preview)
    return copy
  }
  if (item.asset || item.kind === 'Компонент') {
    const component = await source(opts.choices.variant)
    const n = component.createInstance()
    page.appendChild(n)
    place(n,existing,preview)
    return n
  }
  const keys = [...new Set([...Object.values(opts.choices).filter(key => key !== 'none'), ...(item.id === 'requests' ? ['row'] : [])])]
  const [design,components] = await Promise.all([theme(),Promise.all(keys.map(async key => [key,await source(key)] as const))])
  const byKey = new Map(components)
  const {paints} = design
  const root = figma.createFrame()
  page.appendChild(root)
  root.name = title
  root.layoutMode = 'VERTICAL'
  root.resize(440,100)
  root.counterAxisSizingMode = 'FIXED'
  root.primaryAxisSizingMode = 'AUTO'
  root.itemSpacing = 20
  root.paddingTop = root.paddingBottom = root.paddingLeft = root.paddingRight = 24
  root.cornerRadius = 24
  root.fills = [paints['surface/canvas']]
  root.clipsContent = false
  if (preview) place(root, [], true)
  function insert(parent:FrameNode,key:string):InstanceNode {
    const main = byKey.get(key)
    if (!main) throw new Error('Компонент не найден: '+key)
    const instance = main.createInstance()
    parent.appendChild(instance)
    return instance
  }
  try {
    const heading = stack(root,'Заголовок',6)
    await text(heading,title,design.title,paints['text/primary'])
    await text(heading,item.id === 'notifications' ? 'Управляйте тем, что приходит на почту.' : 'Входящие обращения клиентов',design.body,paints['text/secondary'])
    const content = stack(root,item.id === 'notifications' ? 'Параметры уведомлений' : 'Входящие заявки',14,item.id==='notifications'?20:12)
    content.cornerRadius = 16
    content.fills = [paints['surface/primary']]
    if (item.id === 'notifications') {
      insert(content,opts.choices.email)
      if (opts.choices.consent !== 'none') insert(content,opts.choices.consent)
      const action = insert(content,opts.choices.action)
      await replaceText(action,opts.choices.action === 'secondary' ? 'Отмена' : 'Продолжить','Сохранить')
    } else {
      for (const [index,slot] of ['first','second'].entries()) {
        const card = stack(content,index===0?'Заявка №1042':'Заявка №1043',1)
        const entry = insert(card,'row')
        await replaceText(entry,'Уведомления',index===0?'Обновление контактов':'Восстановление доступа')
        await replaceText(entry,'Настройки рассылки',index===0?'Заявка №1042 · Мария К.':'Заявка №1043 · Иван С.')
        if (opts.choices[slot] !== 'none') {
          const status = stack(card,'Статус',0)
          status.paddingLeft = 16
          status.paddingBottom = 10
          insert(status,opts.choices[slot])
        }
        if (index === 0) {
          const divider = figma.createRectangle()
          divider.name = 'Разделитель'
          divider.resize(1,1)
          content.appendChild(divider)
          divider.layoutSizingHorizontal = 'FILL'
          divider.fills = [paints['border/subtle']]
        }
      }
    }
    place(root,existing,preview)
    return root
  } catch (error) { root.remove(); throw error }
}

async function image(node: {width:number;height:number;exportAsync(settings: ExportSettingsImage): Promise<Uint8Array>}): Promise<string> {
  const bytes = await node.exportAsync({format:'PNG',constraint:{type:'SCALE',value:Math.min(1.5,300/Math.max(node.width,node.height,1))}})
  return 'data:image/png;base64,' + figma.base64Encode(bytes)
}
const thumbs = new Map<string, string>()
async function preview(data:Payload): Promise<string> {
  const opts = sanitize(data)
  const item = catalogById.get(opts.id)
  if (!item) throw new MissingKit('Нет результата для предпросмотра.')
  if (item.reference) {
    const n = await referenceNode(item)
    if (n && 'exportAsync' in n && 'width' in n && 'height' in n) return image(n)
    if (!item.copy) return ''
  }
  if (item.asset || item.kind === 'Компонент') return image(await source(opts.choices.variant))
  const n = await assemble(data,true)
  try { return 'exportAsync' in n ? await image(n) : '' } finally { n.remove() }
}
let queue: Promise<void> = Promise.resolve()
let newestPreview = 0
function enqueue(task:()=>Promise<void>):void {
  queue = queue.catch(() => undefined).then(task)
}
function report(error:unknown): string {
  return error instanceof MissingKit ? error.message : 'Не удалось собрать макет. Проверьте доступ к компонентам и шрифтам.'
}
const restored = stored(figma.currentPage.selection[0])
figma.root.setRelaunchData({[TOOL_ID]:DISPLAY_NAME})
figma.showUI(__html__,{width:280,height:320,themeColors:true})
figma.ui.onmessage = (msg:Msg):void => {
  if (!msg || typeof msg.type !== 'string') return
  if (msg.type === 'resize' && Number.isFinite(msg.height)) { figma.ui.resize(280,Math.max(180,Math.min(700,Math.ceil(msg.height)))); return }
  if (msg.type === 'ready') {
    const labels: Record<string,string> = {desktop:'ПК · 1440 px',tablet:'Планшет · 768 px',mobile:'Телефон · 390 px'}
    for (const [key,entry] of Object.entries(SOURCES)) labels[key] = entry[2]
    for (const [key,entry] of Object.entries(buttonVariants)) labels[key] = entry[3]
    figma.ui.postMessage({type:'catalog',items:catalog.map(item=>({...item,terms:item.terms+' '+ALFA_TAG})),labels,restored})
    return
  }
  if (msg.type === 'thumb') {
    const item = catalogById.get(msg.id)
    if (!item) return
    enqueue(async () => {
      try {
        const src = thumbs.get(item.id) ?? await preview({id:item.id,choices:{}})
        thumbs.set(item.id,src)
        figma.ui.postMessage({type:'thumb',id:item.id,src})
      } catch (error) {
        figma.ui.postMessage({type:'thumb',id:item.id,src:''})
        if (!(error instanceof MissingKit)) console.error(error)
      }
    })
    return
  }
  if (msg.type === 'preview') {
    newestPreview = msg.request
    enqueue(async () => {
      if (msg.request !== newestPreview) return
      try {
        const src = await preview(msg.data)
        if (msg.request === newestPreview) figma.ui.postMessage({type:'preview',request:msg.request,src})
      } catch(error) {
        if (msg.request === newestPreview) figma.ui.postMessage({type:'preview',request:msg.request,src:'',message:report(error)})
        if (!(error instanceof MissingKit)) console.error(error)
      }
    })
    return
  }
  if (msg.type === 'run') enqueue(async () => {
    try {
      const item = catalogById.get(msg.data.id)
      if (item?.reference && !item.copy) {
        await reveal(item)
        figma.ui.postMessage({type:'done',message:'Источник открыт'})
        return
      }
      const n = await assemble(msg.data,false)
      // A presentation or relaunch capability must not invalidate successful assembly.
      try { n.setPluginData(PARAMS,JSON.stringify(sanitize(msg.data)));n.setRelaunchData({[TOOL_ID]:DISPLAY_NAME}) }
      catch (error) { console.warn(error) }
      try {
        figma.currentPage.selection = [n]
        const overview = n.type==='SECTION' ? n.children.find(child=>child.name==='ALF-a · Карта переходов') : undefined
        figma.viewport.scrollAndZoomIntoView([overview??n])
      }
      catch (error) { console.warn(error) }
      try { if (typeof figma.commitUndo==='function') figma.commitUndo() }
      catch (error) { console.warn(error) }
      const warning=flowWarnings.get(n.id)
      flowWarnings.delete(n.id)
      figma.ui.postMessage({type:'done',message:warning})
      figma.notify(warning||'Готово: '+n.name)
    } catch(error) {
      const message = report(error)
      figma.ui.postMessage({type:'failed',message})
      figma.notify(message,{error:true})
      if (!(error instanceof MissingKit)) throw error
    }
  })
}
