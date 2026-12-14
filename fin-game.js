/* Finance Platform — трансформационная игра «Денежная река»
   Играют 1–6 человек на одном экране (ведущий может показывать экран в Zoom)
   Цель: пассивный доход ≥ расходов — вы «выходите в реку» и идёте к своей мечте */
(function(){
  const R = (ru, kz, uz) => ({ ru, kz, uz });
  const UI = {
    title:R("Денежная река","Ақша өзені","Пул дарёси"),
    intro:R("Игра о том, как деньги начинают работать на вас. Каждый ход — решение: купить актив, отложить на будущее, отдать долг, устоять перед соблазном. Побеждает не тот, кто быстрее, а тот, кто понял свои денежные привычки","Ақшаның сіз үшін жұмыс істей бастауы туралы ойын. Әр жүріс — шешім: актив сатып алу, болашаққа жинау, қарызды қайтару, азғыруға берілмеу. Тезірек жеткен емес, өзінің ақша әдеттерін түсінген жеңеді","Пул сиз учун ишлай бошлаши ҳақидаги ўйин. Ҳар бир юриш — қарор: актив сотиб олиш, келажакка жамғариш, қарзни қайтариш, васвасага берилмаслик. Тезроқ етган эмас, ўз пул одатларини тушунган ғолиб бўлади"),
    rules:R("Как играть","Қалай ойнау керек","Қандай ўйналади"),
    rulesText:R("1. Каждый игрок пишет свой денежный запрос и выбирает профессию\n2. Бросайте кубик и проходите по клеткам\n3. На клетке «Зарплата» получаете денежный поток и решаете: отложить 10% в Фонд будущего, отдать часть долгов\n4. Фонд будущего защищает от непредвиденных расходов и потери работы\n5. Покупайте активы — они дают пассивный доход\n6. Когда пассивный доход станет не меньше расходов, вы выходите в Денежную реку\n7. В конце — разбор: что вы узнали о себе","1. Әр ойыншы өз ақша сұрауын жазып, мамандық таңдайды\n2. Сүйекті лақтырып, торлар бойымен жүріңіз\n3. «Жалақы» торында ақша ағынын алып, шешесіз: болашақ қорына 10% салу, қарыздың бір бөлігін қайтару\n4. Болашақ қоры күтпеген шығындар мен жұмыстан айырылудан қорғайды\n5. Активтер сатып алыңыз — олар пассивті табыс әкеледі\n6. Пассивті табыс шығыннан кем болмағанда, Ақша өзеніне шығасыз\n7. Соңында — талдау: өзіңіз туралы не білдіңіз","1. Ҳар бир ўйинчи ўз пул сўровини ёзади ва касб танлайди\n2. Кубикни ташланг ва катаклар бўйлаб юринг\n3. «Маош» катагида пул оқимини оласиз ва қарор қиласиз: Келажак жамғармасига 10% қўйиш, қарзнинг бир қисмини тўлаш\n4. Келажак жамғармаси кутилмаган харажатлар ва ишдан айрилишдан ҳимоя қилади\n5. Активлар сотиб олинг — улар пассив даромад келтиради\n6. Пассив даромад харажатлардан кам бўлмаганда, Пул дарёсига чиқасиз\n7. Охирида — таҳлил: ўзингиз ҳақида нимани билдингиз"),
    players:R("Игроки","Ойыншылар","Ўйинчилар"), addPlayer:R("+ Игрок","+ Ойыншы","+ Ўйинчи"), name:R("Имя","Аты","Исм"),
    request:R("Денежный запрос (чего хочу достичь)","Ақша сұрауы (неге жеткім келеді)","Пул сўрови (нимага эришмоқчиман)"),
    prof:R("Профессия","Мамандық","Касб"), start:R("Начать игру","Ойынды бастау","Ўйинни бошлаш"), cont:R("Продолжить игру","Ойынды жалғастыру","Ўйинни давом эттириш"), newGame:R("Новая игра","Жаңа ойын","Янги ўйин"),
    roll:R("Бросить кубик","Сүйекті лақтыру","Кубикни ташлаш"), turn:R("Ходит","Жүреді","Юради"), next:R("Следующий игрок","Келесі ойыншы","Кейинги ўйинчи"),
    cash:R("Наличные","Қолма-қол","Нақд пул"), salary:R("Зарплата","Жалақы","Маош"), passive:R("Пассивный доход","Пассивті табыс","Пассив даромад"), expenses:R("Расходы","Шығындар","Харажатлар"), flow:R("Денежный поток","Ақша ағыны","Пул оқими"),
    fund:R("Фонд будущего","Болашақ қоры","Келажак жамғармаси"), assets:R("Активы","Активтер","Активлар"), debts:R("Долги","Қарыздар","Қарзлар"), none:R("нет","жоқ","йўқ"),
    buy:R("Купить","Сатып алу","Сотиб олиш"), pass:R("Пропустить","Өткізу","Ўтказиб юбориш"), buyLoan:R("Купить в долг","Қарызға сатып алу","Қарзга сотиб олиш"),
    pay:R("Оплатить","Төлеу","Тўлаш"), ok:R("Понятно","Түсінікті","Тушунарли"), sell:R("Продать","Сату","Сотиш"),
    price:R("Цена","Бағасы","Нархи"), down:R("Нужно наличными","Қолма-қол керек","Нақд керак"), income:R("Доход в месяц","Айлық табыс","Ойлик даромад"),
    save10:R("Отложить 10% в Фонд будущего","Болашақ қорына 10% салу","Келажак жамғармасига 10% қўйиш"), payDebt:R("Отдать 20% на долги","Қарызға 20% беру","Қарзга 20% бериш"), skip:R("Ничего не откладывать","Ештеңе жинамау","Ҳеч нарса жамғармаслик"),
    payday:R("Зарплата! Ваш денежный поток","Жалақы! Сіздің ақша ағыныңыз","Маош! Сизнинг пул оқимингиз"),
    lack:R("Не хватает наличных — берётся долг","Қолма-қол жетпейді — қарыз алынады","Нақд етмайди — қарз олинади"),
    fromFund:R("Оплачено из Фонда будущего","Болашақ қорынан төленді","Келажак жамғармасидан тўланди"),
    river:R("Вы вышли в Денежную реку! Пассивный доход покрывает расходы","Сіз Ақша өзеніне шықтыңыз! Пассивті табыс шығынды жабады","Сиз Пул дарёсига чиқдингиз! Пассив даромад харажатларни қоплайди"),
    finish:R("Завершить и перейти к разбору","Аяқтап, талдауға өту","Якунлаб, таҳлилга ўтиш"), debrief:R("Разбор игры","Ойын талдауы","Ўйин таҳлили"),
    log:R("Ход игры","Ойын барысы","Ўйин жараёни"), answer:R("Ответ игрока (можно записать)","Ойыншының жауабы (жазуға болады)","Ўйинчи жавоби (ёзиш мумкин)"),
    skipTurn:R("пропускает ход","жүрісті өткізеді","юришни ўтказиб юборади"), safeJob:R("Фонд будущего спас: ход не пропускается","Болашақ қоры құтқарды: жүріс өткізілмейді","Келажак жамғармаси қутқарди: юриш ўтказилмайди"),
    learnBonus:R("Обучение пройдено: на следующей возможности выберете из двух карточек","Оқу аяқталды: келесі мүмкіндікте екі карточкадан таңдайсыз","Ўқиш тугади: кейинги имкониятда иккита карточкадан танлайсиз"),
    giveBonus:R("Вы помогли другим: следующие 3 хода можно бросать два кубика","Сіз басқаларға көмектестіңіз: келесі 3 жүрісте екі сүйек лақтыруға болады","Сиз бошқаларга ёрдам бердингиз: кейинги 3 юришда иккита кубик ташлаш мумкин"),
    dice2:R("Два кубика","Екі сүйек","Иккита кубик"), chooseOne:R("Выберите одну","Біреуін таңдаңыз","Биттасини танланг"),
    debtWarn:R("Платежи по долгам больше 20% зарплаты — вы работаете на кредиторов","Қарыз төлемдері жалақының 20%-нан көп — сіз несие берушілер үшін жұмыс істейсіз","Қарз тўловлари маошнинг 20%идан кўп — сиз кредиторлар учун ишлаяпсиз"),
    payOff:R("Погасить долг полностью","Қарызды толық өтеу","Қарзни тўлиқ узиш"), closeOne:R("Закрыть","Жабу","Ёпиш"),
    left:R("остаток","қалдық","қолдиқ"), perMonth:R("в мес.","айына","ойига"), reqLabel:R("Запрос","Сұрау","Сўров"),
    stats:R("Итоги игрока","Ойыншы қорытындысы","Ўйинчи якуни"), saved:R("Отложено в Фонд будущего","Болашақ қорына салынды","Келажак жамғармасига қўйилди"), tempt:R("Принято соблазнов","Қабылданған азғырулар","Берилган васвасалар"), bought:R("Куплено активов","Сатып алынған активтер","Сотиб олинган активлар"),
    online:R("Сейчас игра идёт на одном экране: ведущий может показать её участникам через демонстрацию экрана","Қазір ойын бір экранда өтеді: жүргізуші оны қатысушыларға экранды көрсету арқылы көрсете алады","Ҳозир ўйин битта экранда ўтади: бошловчи уни иштирокчиларга экранни кўрсатиш орқали кўрсатиши мумкин")
  };
  const CELL = {
    pay:{ i:"💰", n:R("Зарплата","Жалақы","Маош") }, small:{ i:"🌱", n:R("Малая возможность","Шағын мүмкіндік","Кичик имконият") }, big:{ i:"🏢", n:R("Крупная возможность","Ірі мүмкіндік","Йирик имконият") },
    cost:{ i:"💸", n:R("Непредвиденный расход","Күтпеген шығын","Кутилмаган харажат") }, tempt:{ i:"🛍️", n:R("Соблазн","Азғыру","Васваса") }, learn:{ i:"🎓", n:R("Обучение","Оқу","Ўқиш") },
    give:{ i:"🤝", n:R("Помощь другим","Басқаларға көмек","Бошқаларга ёрдам") }, market:{ i:"📈", n:R("Рынок","Нарық","Бозор") }, aware:{ i:"🪞", n:R("Осознание","Сезіну","Англаш") }, pause:{ i:"⏸️", n:R("Потеря дохода","Табыстан айырылу","Даромаддан айрилиш") }
  };
  const BOARD = ["pay","small","aware","cost","small","tempt","market","pay","big","aware","learn","small","cost","pay","give","small","aware","market","pause","big","tempt","small"];
  const PROFS = [
    { n:R("Учитель","Мұғалім","Ўқитувчи"), s:280000, e:170000, d:[[R("Кредит на ремонт","Жөндеуге несие","Таъмирга кредит"),1200000,45000]] },
    { n:R("Медсестра","Медбике","Ҳамшира"), s:250000, e:160000, d:[[R("Рассрочка за технику","Техникаға бөліп төлеу","Техникага бўлиб тўлаш"),400000,35000]] },
    { n:R("Менеджер","Менеджер","Менежер"), s:450000, e:260000, d:[[R("Автокредит","Автонесие","Автокредит"),3000000,95000]] },
    { n:R("Программист","Бағдарламашы","Дастурчи"), s:850000, e:420000, d:[[R("Ипотека","Ипотека","Ипотека"),18000000,210000]] },
    { n:R("Предприниматель","Кәсіпкер","Тадбиркор"), s:650000, e:380000, d:[[R("Кредит на бизнес","Бизнеске несие","Бизнесга кредит"),5000000,160000]] },
    { n:R("Водитель такси","Такси жүргізушісі","Такси ҳайдовчиси"), s:330000, e:200000, d:[[R("Автокредит","Автонесие","Автокредит"),2500000,75000]] },
    { n:R("Бухгалтер","Бухгалтер","Бухгалтер"), s:380000, e:240000, d:[[R("Потребкредит","Тұтыну несиесі","Истеъмол кредити"),900000,40000]] },
    { n:R("Врач","Дәрігер","Шифокор"), s:550000, e:330000, d:[[R("Ипотека","Ипотека","Ипотека"),12000000,150000]] },
    { n:R("Мастер красоты","Сұлулық шебері","Гўзаллик устаси"), s:400000, e:230000, d:[[R("Рассрочка за оборудование","Жабдыққа бөліп төлеу","Ускунага бўлиб тўлаш"),600000,50000]] }
  ];
  // type: акции, квартира, бизнес, земля, авто, вклад
  const SMALL = [
    { n:R("Акции крупной компании","Ірі компания акциялары","Йирик компания акциялари"), k:"stock", p:500000, d:500000, i:5000 },
    { n:R("Депозит в банке","Банктегі депозит","Банкдаги депозит"), k:"dep", p:1000000, d:1000000, i:11000 },
    { n:R("Гараж под аренду","Жалға беретін гараж","Ижарага гараж"), k:"flat", p:2500000, d:500000, i:25000 },
    { n:R("Кофейный автомат","Кофе автоматы","Қаҳва автомати"), k:"biz", p:900000, d:900000, i:40000 },
    { n:R("Участок земли за городом","Қала сыртындағы жер учаскесі","Шаҳар ташқарисидаги ер участкаси"), k:"land", p:3000000, d:3000000, i:0 },
    { n:R("Онлайн-курс, который вы создали","Өзіңіз жасаған онлайн курс","Ўзингиз яратган онлайн курс"), k:"biz", p:300000, d:300000, i:30000 },
    { n:R("Массажное кресло в торговом центре","Сауда орталығындағы массаж креслосы","Савдо марказидаги массаж креслоси"), k:"biz", p:700000, d:700000, i:35000 },
    { n:R("Облигации","Облигациялар","Облигациялар"), k:"stock", p:800000, d:800000, i:9000 },
    { n:R("Студия под посуточную аренду","Тәуліктік жалға беретін студия","Кунлик ижарага студия"), k:"flat", p:14000000, d:2800000, i:90000 },
    { n:R("Доля в маленькой пекарне","Шағын наубайханадағы үлес","Кичик новвойхонадаги улуш"), k:"biz", p:1500000, d:1500000, i:60000 },
    { n:R("Фотостудия почасово","Сағаттық фотостудия","Соатбай фотостудия"), k:"biz", p:1200000, d:1200000, i:55000 },
    { n:R("Паи инвестиционного фонда","Инвестициялық қор пайлары","Инвестиция фонди улушлари"), k:"stock", p:600000, d:600000, i:7000 }
  ];
  const BIG = [
    { n:R("Двухкомнатная квартира в аренду","Жалға беретін екі бөлмелі пәтер","Ижарага икки хонали квартира"), k:"flat", p:30000000, d:6000000, i:140000 },
    { n:R("Автомойка","Автожуғыш","Автомойка"), k:"biz", p:15000000, d:5000000, i:260000 },
    { n:R("Небольшой магазин у дома","Үй жанындағы шағын дүкен","Уй ёнидаги кичик дўкон"), k:"biz", p:12000000, d:4000000, i:220000 },
    { n:R("Коммерческое помещение","Коммерциялық үй-жай","Тижорат биноси"), k:"flat", p:45000000, d:9000000, i:320000 },
    { n:R("Гостевой дом в горах","Таудағы қонақ үй","Тоғдаги меҳмон уйи"), k:"biz", p:60000000, d:12000000, i:450000 },
    { n:R("Франшиза кофейни","Кофехана франшизасы","Қаҳвахона франшизаси"), k:"biz", p:20000000, d:7000000, i:300000 },
    { n:R("Небольшой склад в аренду","Жалға беретін шағын қойма","Ижарага кичик омбор"), k:"flat", p:35000000, d:8000000, i:260000 },
    { n:R("Детский развивающий центр","Балалар дамыту орталығы","Болалар ривожлантириш маркази"), k:"biz", p:18000000, d:6000000, i:280000 },
    { n:R("Ферма с теплицей","Жылыжайы бар ферма","Иссиқхонали ферма"), k:"biz", p:25000000, d:8000000, i:330000 }
  ];
  const COSTS = [
    { n:R("Сломался телефон","Телефон бұзылды","Телефон бузилди"), a:120000 }, { n:R("Ремонт машины","Көлік жөндеу","Машина таъмири"), a:250000 },
    { n:R("Свадьба у родственников, нужен подарок","Туыстардың тойы, сыйлық керек","Қариндошларнинг тўйи, совға керак"), a:100000 }, { n:R("Лечение зуба","Тіс емдеу","Тиш даволаш"), a:90000 },
    { n:R("Протекла крыша","Шатыр ақты","Том чакки қилди"), a:300000 }, { n:R("Штраф","Айыппұл","Жарима"), a:40000 },
    { n:R("Дети пошли в школу: форма и книги","Балалар мектепке барды: форма мен кітаптар","Болалар мактабга борди: форма ва китоблар"), a:150000 },
    { n:R("Сломалась стиральная машина","Кір жуғыш машина бұзылды","Кир ювиш машинаси бузилди"), a:180000 },
    { n:R("Подорожала аренда","Жалдау қымбаттады","Ижара қимматлади"), a:200000 }, { n:R("Родственник просит помочь деньгами","Туысқан ақшалай көмек сұрайды","Қариндош пул билан ёрдам сўраяпти"), a:150000 }
  ];
  const TEMPT = [
    { n:R("Новый телефон в рассрочку","Бөліп төлеуге жаңа телефон","Бўлиб тўлашга янги телефон"), a:600000, m:30000 },
    { n:R("Отпуск за границей","Шетелде демалыс","Чет элда дам олиш"), a:900000, m:0 },
    { n:R("Дорогая шуба на распродаже","Жеңілдіктегі қымбат тон","Чегирмадаги қиммат пўстин"), a:700000, m:0 },
    { n:R("Машина побольше в кредит","Несиеге үлкенірек көлік","Кредитга каттароқ машина"), a:2000000, m:90000 },
    { n:R("Пышный той в долг","Қарызға салтанатты той","Қарзга дабдабали тўй"), a:3000000, m:120000 },
    { n:R("Модный гаджет","Сәнді гаджет","Модали гаджет"), a:350000, m:0 },
    { n:R("Ресторан с друзьями каждую неделю","Достармен әр апта мейрамхана","Дўстлар билан ҳар ҳафта ресторан"), a:0, m:60000 },
    { n:R("Новая мебель в кредит","Несиеге жаңа жиһаз","Кредитга янги мебель"), a:1200000, m:55000 }
  ];
  const MARKET = [
    { n:R("Покупатель хочет квартиру или помещение","Сатып алушы пәтер немесе үй-жай қалайды","Харидор квартира ёки бино истайди"), k:"flat", x:1.4 },
    { n:R("Инвестор покупает готовый бизнес","Инвестор дайын бизнесті сатып алады","Инвестор тайёр бизнесни сотиб олади"), k:"biz", x:1.6 },
    { n:R("Акции выросли","Акциялар өсті","Акциялар ўсди"), k:"stock", x:1.8 },
    { n:R("Акции упали — паника на рынке","Акциялар құлады — нарықта дүрбелең","Акциялар тушди — бозорда ваҳима"), k:"stock", x:0.5 },
    { n:R("Рядом строят трассу — земля дорожает","Жанынан жол салынуда — жер қымбаттауда","Ёнидан йўл қурилмоқда — ер қимматламоқда"), k:"land", x:3 },
    { n:R("Кризис: недвижимость продаётся дешевле","Дағдарыс: жылжымайтын мүлік арзанырақ сатылады","Инқироз: кўчмас мулк арзонроқ сотилади"), k:"flat", x:0.8 },
    { n:R("Хороший спрос на малый бизнес","Шағын бизнеске сұраныс жақсы","Кичик бизнесга талаб яхши"), k:"biz", x:1.3 }
  ];
  const AWARE = {
    ru:["Что вы почувствовали, когда получили деньги в этот раз?","Какую фразу о деньгах вы часто слышали в детстве?","На что вы тратите деньги, когда вам грустно?","Что для вас значит «достаточно денег»?","Кому в жизни вы должны — не только деньги?","Какой самый смелый денежный шаг вы сделали в жизни?","Чего вы боитесь, когда думаете о больших деньгах?","Что вы делаете, когда вам предлагают выгодную сделку?","Сколько месяцев вы прожили бы без дохода сегодня?","Что вы бы сделали первым делом, если бы долгов не было?","Кто из окружения живёт так, как вы мечтаете? Чему у него учиться?","Какое ваше умение могло бы приносить деньги?","Что вы откладываете «на потом» уже больше года?","Как вы реагируете, когда кто-то рядом зарабатывает больше вас?","Что для вас важнее: безопасность или свобода? Почему?","Какой расход вы бы убрали прямо сейчас без потери радости?","Вы ставите свои возможности выше денег или деньги выше возможностей?","Что вам мешает откладывать 10% каждый месяц?","Как вы относитесь к людям, которые вам должны?","За что вы можете поблагодарить деньги сегодня?","Какой символ богатства вы бы выбрали для себя?","Какую идею вы откладываете дольше 72 часов?","Что изменится в вашей семье, когда вы выйдете в Денежную реку?","Чему вас научила последняя денежная ошибка?"],
    kz:["Бұл жолы ақша алғанда не сездіңіз?","Балалық шақта ақша туралы қандай сөзді жиі естідіңіз?","Көңіліңіз түскенде ақшаны неге жұмсайсыз?","Сіз үшін «жеткілікті ақша» нені білдіреді?","Өмірде кімге қарызсыз — тек ақша емес?","Өміріңіздегі ең батыл ақша қадамы қандай болды?","Үлкен ақша туралы ойлағанда неден қорқасыз?","Тиімді мәміле ұсынылғанда не істейсіз?","Бүгін табыссыз неше ай өмір сүрер едіңіз?","Қарыз болмаса, ең алдымен не істер едіңіз?","Айналаңызда кім сіз армандағандай өмір сүреді? Одан неге үйренуге болады?","Қай шеберлігіңіз ақша әкеле алар еді?","Бір жылдан астам «кейінге» қалдырып жүрген не?","Жаныңыздағы адам сізден көп тапқанда қалай қабылдайсыз?","Сіз үшін не маңыздырақ: қауіпсіздік пе, еркіндік пе? Неге?","Қуанышыңызды жоғалтпай, дәл қазір қай шығынды алып тастар едіңіз?","Мүмкіндіктеріңізді ақшадан жоғары қоясыз ба, әлде ақшаны мүмкіндіктен жоғары ма?","Ай сайын 10% жинауға не кедергі?","Сізге қарыз адамдарға қалай қарайсыз?","Бүгін ақшаға не үшін алғыс айта аласыз?","Өзіңізге байлықтың қандай символын таңдар едіңіз?","Қай идеяны 72 сағаттан ұзақ кейінге қалдырып жүрсіз?","Ақша өзеніне шыққанда отбасыңызда не өзгереді?","Соңғы ақша қатесі сізді неге үйретті?"],
    uz:["Бу сафар пул олганингизда нимани ҳис қилдингиз?","Болалигингизда пул ҳақида қайси гапни кўп эшитгансиз?","Кайфиятингиз тушганда пулни нимага сарфлайсиз?","Сиз учун «етарли пул» нимани англатади?","Ҳаётда кимга қарздорсиз — фақат пул эмас?","Ҳаётингиздаги энг жасур пул қадами қандай бўлган?","Катта пул ҳақида ўйлаганда нимадан қўрқасиз?","Фойдали битим таклиф қилинганда нима қиласиз?","Бугун даромадсиз неча ой яшай олардингиз?","Қарз бўлмаганда, биринчи навбатда нима қилардингиз?","Атрофингизда ким сиз орзу қилгандек яшайди? Ундан нимани ўрганиш мумкин?","Қайси маҳоратингиз пул келтириши мумкин эди?","Бир йилдан кўп «кейинга» қолдириб юрган нарсангиз нима?","Ёнингиздаги одам сиздан кўп топганда қандай қабул қиласиз?","Сиз учун нима муҳимроқ: хавфсизликми ёки эркинлик? Нега?","Қувончингизни йўқотмасдан, ҳозироқ қайси харажатни олиб ташлардингиз?","Имкониятларингизни пулдан юқори қўясизми ёки пулни имкониятлардан юқори?","Ҳар ойда 10% жамғаришга нима халақит беради?","Сизга қарздор одамларга қандай муносабатдасиз?","Бугун пулга нима учун раҳмат айта оласиз?","Ўзингиз учун бойликнинг қайси рамзини танлардингиз?","Қайси ғояни 72 соатдан узоқ кейинга қолдириб юрибсиз?","Пул дарёсига чиққанда оилангизда нима ўзгаради?","Охирги пул хатоси сизга нимани ўргатди?"]
  };
  const LEARN = [ { n:R("Курс по финансовой грамотности","Қаржылық сауаттылық курсы","Молиявий саводхонлик курси"), a:150000 }, { n:R("Тренинг по продажам","Сату тренингі","Сотув тренинги"), a:250000 }, { n:R("Наставник по инвестициям","Инвестициялар бойынша тәлімгер","Инвестициялар бўйича устоз"), a:400000 }, { n:R("Книги о деньгах на год вперёд","Бір жылға ақша туралы кітаптар","Бир йилга пул ҳақида китоблар"), a:60000 } ];
  const DEBRIEF = {
    ru:["Какой момент в игре был для вас самым важным?","Какие решения вы принимали так же, как в жизни?","Откладывали ли вы в Фонд будущего? Что это изменило?","Каким соблазнам вы поддались и почему?","Что вы поняли о своём денежном запросе?","Какой один шаг вы сделаете в ближайшие 72 часа?"],
    kz:["Ойындағы сіз үшін ең маңызды сәт қандай болды?","Қандай шешімдерді өмірдегідей қабылдадыңыз?","Болашақ қорына жинадыңыз ба? Бұл нені өзгертті?","Қандай азғыруларға бердіңіз және неге?","Өз ақша сұрауыңыз туралы не түсіндіңіз?","Жақын 72 сағатта қандай бір қадам жасайсыз?"],
    uz:["Ўйиндаги сиз учун энг муҳим лаҳза қайси бўлди?","Қайси қарорларни ҳаётдагидек қабул қилдингиз?","Келажак жамғармасига жамғардингизми? Бу нимани ўзгартирди?","Қайси васвасаларга берилдингиз ва нега?","Ўз пул сўровингиз ҳақида нимани тушундингиз?","Яқин 72 соатда қандай битта қадам қўясиз?"]
  };

  /* ---------- состояние ---------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const ctx = () => (window.FIN_CTX ? window.FIN_CTX() : { lang:"ru" });
  const lang = () => ["ru","kz","uz"].includes(ctx().lang) ? ctx().lang : "ru";
  const L = o => o ? (o[lang()] || o.ru) : "";
  const u = k => L(UI[k]);
  const money = n => Math.round(n).toLocaleString("ru-RU") + " ₸";
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const COLORS = ["#f4dc9a","#7fd6b0","#f29e8e","#9ec5ff","#d3a6ff","#ffd27a"];
  let G = null, root = null;

  const passive = p => p.assets.reduce((s, a) => s + a.i, 0);
  const debtPay = p => p.debts.reduce((s, d) => s + d.m, 0);
  const expenses = p => p.base + debtPay(p) + p.extra;
  const flowOf = p => p.salary * (p.paused ? 0 : 1) + passive(p) - expenses(p);

  async function store(){
    const c = ctx(); try { localStorage.setItem("fin_game_" + (c.user || "x"), JSON.stringify(G)); } catch(e){}
    if (c.sb && c.user) c.sb.from(c.prefix + "_tool_data").upsert({ user_id:c.user, tool:"game", data:G || {}, updated_at:new Date().toISOString() }).then(() => {});
  }
  async function restore(){
    const c = ctx();
    if (c.sb && c.user) { const { data } = await c.sb.from(c.prefix + "_tool_data").select("data").eq("user_id", c.user).eq("tool", "game").maybeSingle(); if (data && data.data && data.data.players) return data.data; }
    try { const v = JSON.parse(localStorage.getItem("fin_game_" + (c.user || "x")) || "null"); if (v && v.players) return v; } catch(e){}
    return null;
  }
  const log = txt => { G.log.unshift(txt); G.log = G.log.slice(0, 60); };

  function css(){
    if (document.getElementById("fg-css")) return;
    const s = document.createElement("style"); s.id = "fg-css";
    s.textContent = `
.fg{max-width:1000px;margin:10px 0}
.fg .card{margin-bottom:14px}
.fg-board{display:grid;grid-template-columns:repeat(11,minmax(0,1fr));gap:5px;margin:12px 0}
.fg-cell{position:relative;aspect-ratio:1;min-width:0;overflow:hidden;border:1px solid var(--line-soft);border-radius:12px;background:rgba(0,0,0,.16);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:22px;text-align:center}
.fg-cell small{font-size:8.5px;max-width:100%;overflow-wrap:anywhere;color:var(--muted);line-height:1.1;margin-top:2px;padding:0 2px}
.fg-cell.on{border-color:var(--gold);box-shadow:0 0 14px var(--glow)}
.fg-tok{position:absolute;bottom:3px;display:flex;gap:2px;flex-wrap:wrap;justify-content:center}
.fg-tok i{width:11px;height:11px;border-radius:50%;border:1px solid rgba(0,0,0,.4)}
.fg-river{grid-column:1/-1;text-align:center;padding:8px;border-radius:12px;border:1px dashed var(--gold2);color:var(--gold);font-family:"PT Serif",Georgia,serif}
.fg-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.fg-dice{font-size:46px;line-height:1}
.fg-pl{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
.fg-p{border:1px solid var(--line-soft);border-radius:14px;padding:12px;background:rgba(0,0,0,.12);font-size:14px}
.fg-p.cur{border-color:var(--gold);box-shadow:0 0 16px var(--glow)}
.fg-p h4{margin:0 0 6px;font-family:"PT Serif",Georgia,serif;color:var(--gold);font-weight:normal;font-size:18px;display:flex;align-items:center;gap:8px}
.fg-p .r{display:flex;justify-content:space-between;gap:8px;padding:2px 0}
.fg-p .r b{color:var(--gold);font-weight:normal}
.fg-p ul{margin:4px 0;padding-left:18px;font-size:13px;color:var(--muted)}
.fg-bar{height:10px;border-radius:999px;background:rgba(0,0,0,.25);overflow:hidden;margin:6px 0}
.fg-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--btn1),var(--gold2))}
.fg-cardbig{border:1px solid var(--gold2);border-radius:16px;padding:16px;background:linear-gradient(145deg,var(--card1),var(--card2))}
.fg-cardbig .ic{font-size:40px}
.fg-log{font-size:13px;color:var(--muted);max-height:180px;overflow:auto;line-height:1.6}
.fg-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.fg-setup .pr{display:grid;grid-template-columns:1fr 1fr 2fr auto;gap:8px;align-items:end;margin-bottom:8px}
@media(max-width:720px){.fg-board{grid-template-columns:repeat(6,minmax(0,1fr))}.fg-cell small{display:none}.fg-setup .pr{grid-template-columns:1fr}.fg-two{grid-template-columns:1fr}}`;
    document.head.appendChild(s);
  }

  /* ---------- экраны ---------- */
  async function mountAll(r){
    const el = (r || document).querySelector("[data-fin-game]"); if (!el) return;
    root = el; css(); G = await restore(); if (!G) renderSetup(); else if (G.over) renderDebrief(); else renderGame();
  }

  let draft = null;
  function renderSetup(){
    draft = draft || { players:[{ name:"", req:"", prof:0 }, { name:"", req:"", prof:1 }] };
    root.innerHTML = `<div class="fg fg-setup">
      <div class="card"><h2>🌊 ${u("title")}</h2><p class="intro">${u("intro")}</p>
      <details><summary style="cursor:pointer;color:var(--gold2)">${u("rules")}</summary><p class="intro" style="white-space:pre-line;margin-top:8px">${u("rulesText")}</p></details>
      <p class="muted" style="font-size:13px">${u("online")}</p></div>
      <div class="card"><h3>${u("players")}</h3><div id="fgP"></div>
      <div class="row"><button class="btn ghost small" id="fgAdd">${u("addPlayer")}</button><button class="btn" id="fgGo">${u("start")}</button></div></div></div>`;
    const draw = () => {
      root.querySelector("#fgP").innerHTML = draft.players.map((p, i) => `<div class="pr">
        <div><label class="f">${u("name")}</label><input data-i="${i}" data-f="name" value="${esc(p.name)}"></div>
        <div><label class="f">${u("prof")}</label><select data-i="${i}" data-f="prof">${PROFS.map((x, j) => `<option value="${j}" ${+p.prof === j ? "selected" : ""}>${esc(L(x.n))} · ${money(x.s)}</option>`).join("")}</select></div>
        <div><label class="f">${u("request")}</label><input data-i="${i}" data-f="req" value="${esc(p.req)}"></div>
        <button class="btn ghost small" data-x="${i}" ${draft.players.length < 2 ? "disabled" : ""}>✕</button></div>`).join("");
      root.querySelectorAll("[data-f]").forEach(x => x.oninput = x.onchange = () => { draft.players[+x.dataset.i][x.dataset.f] = x.value; });
      root.querySelectorAll("[data-x]").forEach(x => x.onclick = () => { draft.players.splice(+x.dataset.x, 1); draw(); });
    };
    draw();
    root.querySelector("#fgAdd").onclick = () => { if (draft.players.length < 6) { draft.players.push({ name:"", req:"", prof:draft.players.length % PROFS.length }); draw(); } };
    root.querySelector("#fgGo").onclick = () => {
      G = { turn:0, card:null, log:[], over:false, players:draft.players.map((p, i) => { const pr = PROFS[+p.prof];
        return { name:p.name.trim() || (u("name") + " " + (i + 1)), req:p.req.trim(), prof:+p.prof, salary:pr.s, base:pr.e, extra:0, cash:pr.s - pr.e, fund:0, pos:0, assets:[], debts:pr.d.map(d => ({ n:d[0], left:d[1], m:d[2] })), paused:false, skip:0, learn:false, give:0, river:false, notes:[], st:{ saved:0, tempt:0, bought:0 } }; }) };
      draft = null; store(); renderGame();
    };
  }

  function renderGame(){
    const P = G.players[G.turn];
    const tokens = idx => G.players.map((p, i) => p.pos === idx ? `<i style="background:${COLORS[i]}" title="${esc(p.name)}"></i>` : "").join("");
    root.innerHTML = `<div class="fg">
      <div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">🌊 ${u("title")}</h2><button class="btn ghost small" id="fgNew">${u("newGame")}</button></div>
        <div class="fg-board">${BOARD.map((c, i) => `<div class="fg-cell ${G.players.some(p => p.pos === i) && P.pos === i ? "on" : ""}">${CELL[c].i}<small>${esc(L(CELL[c].n))}</small><div class="fg-tok">${tokens(i)}</div></div>`).join("")}
        ${G.players.some(p => p.river) ? `<div class="fg-river">🌊 ${G.players.filter(p => p.river).map(p => esc(p.name)).join(", ")}</div>` : ""}</div>
        <div id="fgCard"></div></div>
      <div class="fg-pl">${G.players.map((p, i) => playerHtml(p, i)).join("")}</div>
      <div class="card" style="margin-top:14px"><h3 class="sub">${u("log")}</h3><div class="fg-log">${G.log.map(esc).join("<br>")}</div>
        <div class="row" style="margin-top:10px"><button class="btn small" id="fgFin">${u("finish")}</button></div></div></div>`;
    root.querySelector("#fgNew").onclick = () => { if (confirm(u("newGame") + "?")) { G = null; store(); renderSetup(); } };
    root.querySelector("#fgFin").onclick = () => { G.over = true; store(); renderDebrief(); };
    root.querySelectorAll("[data-close]").forEach(b => b.onclick = () => { const [pi, di] = b.dataset.close.split(":").map(Number); const p = G.players[pi], d = p.debts[di]; if (p.cash >= d.left) { p.cash -= d.left; log(`${p.name}: ${u("closeOne")} — ${L(d.n)}`); p.debts.splice(di, 1); checkRiver(p); store(); renderGame(); } });
    root.querySelectorAll("[data-sell]").forEach(b => b.onclick = () => { const [pi, ai] = b.dataset.sell.split(":").map(Number); doSell(G.players[pi], ai); });
    renderCard();
  }

  function playerHtml(p, i){
    const pas = passive(p), ex = expenses(p), pct = ex ? Math.min(100, pas / ex * 100) : 100;
    const mk = G.card && G.card.t === "market" && G.turn === i ? G.card.c : null;
    return `<div class="fg-p ${i === G.turn ? "cur" : ""}"><h4><span style="width:14px;height:14px;border-radius:50%;background:${COLORS[i]};display:inline-block"></span>${esc(p.name)}${p.river ? " 🌊" : ""}</h4>
      <div class="muted" style="font-size:12px;margin-bottom:6px">${esc(L(PROFS[p.prof].n))}${p.req ? ` · ${u("reqLabel")}: ${esc(p.req)}` : ""}</div>
      <div class="r"><span>${u("cash")}</span><b>${money(p.cash)}</b></div>
      <div class="r"><span>${u("fund")}</span><b>${money(p.fund)}</b></div>
      <div class="r"><span>${u("salary")}</span><b>${money(p.paused ? 0 : p.salary)}</b></div>
      <div class="r"><span>${u("passive")}</span><b>${money(pas)}</b></div>
      <div class="r"><span>${u("expenses")}</span><b>${money(ex)}</b></div>
      <div class="r"><span>${u("flow")}</span><b>${money(flowOf(p))}</b></div>
      <div class="fg-bar" title="${u("passive")} / ${u("expenses")}"><i style="width:${pct}%"></i></div>
      ${debtPay(p) > p.salary * .2 ? `<div style="font-size:12px;color:#ffcf8a">⚠ ${u("debtWarn")}</div>` : ""}
      <div style="font-size:13px;margin-top:6px">${u("assets")}:</div><ul>${p.assets.length ? p.assets.map((a, ai) => `<li>${esc(L(a.n))} · +${money(a.i)} ${mk && mk.k === a.k ? `<button class="btn small" data-sell="${i}:${ai}">${u("sell")} ${money(a.p * mk.x)}</button>` : ""}</li>`).join("") : `<li>${u("none")}</li>`}</ul>
      <div style="font-size:13px">${u("debts")}:</div><ul>${p.debts.length ? p.debts.map((d, di) => `<li>${esc(L(d.n))}: ${u("left")} ${money(d.left)}, ${money(d.m)} ${u("perMonth")} ${i === G.turn && p.cash >= d.left ? `<button class="btn ghost small" data-close="${i}:${di}">${u("closeOne")}</button>` : ""}</li>`).join("") : `<li>${u("none")}</li>`}</ul></div>`;
  }

  function cardBox(cell, title, body, actions){
    return `<div class="fg-cardbig"><div class="row"><span class="ic">${CELL[cell].i}</span><div><div class="muted" style="font-size:13px">${esc(L(CELL[cell].n))}</div><h3 style="margin:2px 0 0">${title}</h3></div></div>${body ? `<div class="intro" style="margin:10px 0 0">${body}</div>` : ""}<div class="fg-act">${actions}</div></div>`;
  }

  function renderCard(){
    const box = root.querySelector("#fgCard"), P = G.players[G.turn], c = G.card;
    const btn = (id, txt, cls) => `<button class="btn ${cls || ""}" id="${id}">${txt}</button>`;
    if (!c) {
      box.innerHTML = `<div class="row" style="align-items:center;gap:14px"><span class="fg-dice">🎲</span><div><b style="color:${COLORS[G.turn]}">${u("turn")}: ${esc(P.name)}</b>${P.give > 0 ? `<div class="muted" style="font-size:13px">${u("dice2")}: ${P.give}</div>` : ""}</div>
        ${btn("fgRoll", u("roll"))}${P.give > 0 ? btn("fgRoll2", u("dice2"), "ghost") : ""}</div>`;
      box.querySelector("#fgRoll").onclick = () => move(1 + Math.floor(Math.random() * 6));
      if (P.give > 0) box.querySelector("#fgRoll2").onclick = () => { P.give--; move(2 + Math.floor(Math.random() * 6) + Math.floor(Math.random() * 6)); };
      return;
    }
    const done = () => { if (G.pending) { G.card = G.pending; G.pending = null; store(); return renderGame(); } G.card = null; nextTurn(); };
    if (c.t === "info") { box.innerHTML = cardBox(c.cell, c.title, c.body, btn("fgOk", u("ok"))); box.querySelector("#fgOk").onclick = () => { if (c.stay) { G.card = null; store(); renderGame(); } else done(); }; return; }
    if (c.t === "pay") {
      const f = flowOf(P);
      box.innerHTML = cardBox("pay", `${u("payday")}: ${money(f)}`, `${u("cash")}: ${money(P.cash)}`,
        btn("a1", u("save10")) + (P.debts.length ? btn("a2", u("payDebt"), "ghost") : "") + btn("a3", u("skip"), "ghost"));
      box.querySelector("#a1").onclick = () => { const v = Math.max(0, Math.round(P.salary * .1)); const x = Math.min(v, Math.max(0, P.cash)); P.cash -= x; P.fund += x; P.st.saved += x; log(`${P.name}: ${u("save10")} — ${money(x)}`); done(); };
      if (P.debts.length) box.querySelector("#a2").onclick = () => { let v = Math.min(Math.round((P.salary + passive(P)) * .2), Math.max(0, P.cash)); P.cash -= v; log(`${P.name}: ${u("payDebt")} — ${money(v)}`);
        P.debts.sort((a, b) => a.left - b.left); for (const d of P.debts) { const k = Math.min(d.left, v); d.left -= k; v -= k; if (v <= 0) break; }
        P.debts = P.debts.filter(d => d.left > 0); checkRiver(P); done(); };
      box.querySelector("#a3").onclick = done; return;
    }
    if (c.t === "deal") {
      const show = c.opts.map((o, k) => `<div class="fg-cardbig" style="margin-top:8px"><b>${esc(L(o.n))}</b><div class="muted" style="font-size:14px;margin-top:4px">${u("price")}: ${money(o.p)} · ${u("down")}: ${money(o.d)} · ${u("income")}: ${money(o.i)}</div>
        <div class="fg-act"><button class="btn" data-b="${k}">${u("buy")}</button>${P.cash < o.d ? `<button class="btn ghost" data-l="${k}">${u("buyLoan")}</button>` : ""}</div></div>`).join("");
      box.innerHTML = cardBox(c.cell, c.opts.length > 1 ? u("chooseOne") : "", show, btn("fgP", u("pass"), "ghost"));
      const buy = (o, loan) => { if (!loan && P.cash < o.d) return alert(u("lack"));
        if (loan) { const need = o.d - Math.max(0, P.cash); P.cash = Math.max(0, P.cash) - (o.d - need); P.debts.push({ n:R("Заём на " + L(o.n).toLowerCase(), "Қарыз: " + L(o.n), "Қарз: " + L(o.n)), left:need, m:Math.round(need * .04) }); } else P.cash -= o.d;
        P.assets.push({ n:o.n, k:o.k, p:o.p, i:o.i, debt:o.p - o.d }); P.st.bought++; log(`${P.name}: ${u("buy")} — ${L(o.n)} (+${money(o.i)})`); checkRiver(P); done(); };
      box.querySelectorAll("[data-b]").forEach(b => b.onclick = () => buy(c.opts[+b.dataset.b], false));
      box.querySelectorAll("[data-l]").forEach(b => b.onclick = () => buy(c.opts[+b.dataset.l], true));
      box.querySelector("#fgP").onclick = done; return;
    }
    if (c.t === "cost") {
      box.innerHTML = cardBox("cost", esc(L(c.c.n)), money(c.c.a), btn("fgPay", u("pay")));
      box.querySelector("#fgPay").onclick = () => { let a = c.c.a; const f = Math.min(P.fund, a); if (f) { P.fund -= f; a -= f; log(`${P.name}: ${u("fromFund")} — ${money(f)}`); }
        if (a > P.cash) { const need = a - Math.max(0, P.cash); P.cash = Math.max(0, P.cash); a -= need; P.debts.push({ n:c.c.n, left:need, m:Math.round(need * .05) }); log(`${P.name}: ${u("lack")} — ${money(need)}`); }
        P.cash -= a; done(); }; return;
    }
    if (c.t === "tempt") {
      const o = c.c, body = (o.a ? money(o.a) : "") + (o.m ? ` · +${money(o.m)} ${u("perMonth")}` : "");
      box.innerHTML = cardBox("tempt", esc(L(o.n)), body, btn("y", u("buy")) + btn("n", u("pass"), "ghost"));
      box.querySelector("#y").onclick = () => { P.st.tempt++;
        if (o.m && o.a) P.debts.push({ n:o.n, left:o.a, m:o.m }); else if (o.m) P.extra += o.m; else { if (P.cash >= o.a) P.cash -= o.a; else { const need = o.a - Math.max(0, P.cash); P.cash = 0; P.debts.push({ n:o.n, left:need, m:Math.round(need * .05) }); } }
        log(`${P.name}: 🛍️ ${L(o.n)}`); done(); };
      box.querySelector("#n").onclick = done; return;
    }
    if (c.t === "learn") {
      box.innerHTML = cardBox("learn", esc(L(c.c.n)), money(c.c.a), btn("y", u("pay")) + btn("n", u("pass"), "ghost"));
      box.querySelector("#y").onclick = () => { if (P.cash < c.c.a) return alert(u("lack")); P.cash -= c.c.a; P.learn = true; log(`${P.name}: 🎓 ${L(c.c.n)}`); G.card = { t:"info", cell:"learn", title:"🎓", body:u("learnBonus") }; store(); renderGame(); };
      box.querySelector("#n").onclick = done; return;
    }
    if (c.t === "give") {
      const a = Math.round(P.salary * .1);
      box.innerHTML = cardBox("give", money(a), u("giveBonus"), btn("y", u("pay")) + btn("n", u("pass"), "ghost"));
      box.querySelector("#y").onclick = () => { if (P.cash < a) return alert(u("lack")); P.cash -= a; P.give = 3; log(`${P.name}: 🤝 ${money(a)}`); done(); };
      box.querySelector("#n").onclick = done; return;
    }
    if (c.t === "market") { box.innerHTML = cardBox("market", esc(L(c.c.n)), "", btn("fgOk", u("ok"))); box.querySelector("#fgOk").onclick = done; return; }
    if (c.t === "aware") {
      box.innerHTML = cardBox("aware", esc(c.q), `<label class="f">${u("answer")}</label><textarea id="ans"></textarea>`, btn("fgOk", u("next")));
      box.querySelector("#fgOk").onclick = () => { const v = box.querySelector("#ans").value.trim(); P.notes.push({ q:c.q, a:v }); if (v) log(`${P.name} 🪞 ${v}`); done(); }; return;
    }
  }

  function doSell(p, ai){
    const mk = G.card && G.card.c, a = p.assets[ai]; if (!mk) return;
    const got = Math.round(a.p * mk.x) - (a.debt || 0); p.cash += got; p.assets.splice(ai, 1);
    log(`${p.name}: ${u("sell")} — ${L(a.n)} (${money(got)})`); store(); renderGame();
  }
  function checkRiver(p){ if (!p.river && passive(p) >= expenses(p) && p.assets.length) { p.river = true; log(`🌊 ${p.name}: ${u("river")}`); const info = { t:"info", cell:"pay", title:"🌊 " + esc(p.name), body:u("river") };
    if (G.card) G.pending = info; else { info.stay = true; G.card = info; } } }

  function move(n){
    const P = G.players[G.turn];
    const before = P.pos; P.pos = (P.pos + n) % BOARD.length;
    log(`${P.name}: 🎲 ${n}`);
    // пройденная зарплата тоже выплачивается
    for (let k = 1; k < n; k++) if (BOARD[(before + k) % BOARD.length] === "pay") { P.cash += flowOf(P); }
    if (P.paused) P.paused = false;
    const cell = BOARD[P.pos];
    if (cell === "pay") { P.cash += flowOf(P); G.card = { t:"pay" }; }
    else if (cell === "small" || cell === "big") { const src = cell === "small" ? SMALL : BIG; const opts = [pick(src)]; if (P.learn) { let o2 = pick(src); let g = 0; while (o2 === opts[0] && g++ < 10) o2 = pick(src); opts.push(o2); P.learn = false; } G.card = { t:"deal", cell, opts }; }
    else if (cell === "cost") G.card = { t:"cost", c:pick(COSTS) };
    else if (cell === "tempt") G.card = { t:"tempt", c:pick(TEMPT) };
    else if (cell === "learn") G.card = { t:"learn", c:pick(LEARN) };
    else if (cell === "give") G.card = { t:"give" };
    else if (cell === "market") G.card = { t:"market", c:pick(MARKET) };
    else if (cell === "aware") G.card = { t:"aware", q:pick(AWARE[lang()]) };
    else if (cell === "pause") {
      if (P.fund >= expenses(P)) G.card = { t:"info", cell:"pause", title:"🛡️", body:u("safeJob") };
      else { P.skip = 1; P.paused = true; G.card = { t:"info", cell:"pause", title:esc(P.name) + " " + u("skipTurn"), body:"" }; }
    }
    store(); renderGame();
  }
  function nextTurn(){
    let n = G.turn; for (let k = 0; k < G.players.length; k++) { n = (n + 1) % G.players.length; const p = G.players[n]; if (p.skip > 0) { p.skip--; log(`${p.name} ${u("skipTurn")}`); continue; } break; }
    G.turn = n; store(); renderGame();
  }

  function renderDebrief(){
    const qs = DEBRIEF[lang()];
    root.innerHTML = `<div class="fg"><div class="card"><div class="row" style="justify-content:space-between"><h2 style="margin:0">🪞 ${u("debrief")}</h2><button class="btn ghost small" id="fgBack">← ${u("cont")}</button></div>
      <ol class="intro" style="margin-top:12px">${qs.map(q => `<li style="margin-bottom:6px">${esc(q)}</li>`).join("")}</ol></div>
      <div class="fg-pl">${G.players.map((p, i) => `<div class="fg-p"><h4><span style="width:14px;height:14px;border-radius:50%;background:${COLORS[i]};display:inline-block"></span>${esc(p.name)}${p.river ? " 🌊" : ""}</h4>
        ${p.req ? `<div class="muted" style="font-size:13px">${u("reqLabel")}: ${esc(p.req)}</div>` : ""}
        <div class="r"><span>${u("passive")}</span><b>${money(passive(p))}</b></div><div class="r"><span>${u("expenses")}</span><b>${money(expenses(p))}</b></div>
        <div class="r"><span>${u("saved")}</span><b>${money(p.st.saved)}</b></div><div class="r"><span>${u("bought")}</span><b>${p.st.bought}</b></div><div class="r"><span>${u("tempt")}</span><b>${p.st.tempt}</b></div>
        ${p.notes.filter(n => n.a).length ? `<ul>${p.notes.filter(n => n.a).map(n => `<li><i>${esc(n.q)}</i><br>${esc(n.a)}</li>`).join("")}</ul>` : ""}</div>`).join("")}</div>
      <div class="row" style="margin-top:14px"><button class="btn" id="fgNew2">${u("newGame")}</button></div></div>`;
    root.querySelector("#fgBack").onclick = () => { G.over = false; store(); renderGame(); };
    root.querySelector("#fgNew2").onclick = () => { G = null; store(); renderSetup(); };
  }

  window.FinGame = { mountAll };
})();
