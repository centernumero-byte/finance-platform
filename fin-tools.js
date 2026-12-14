/* Finance Platform — интерактивные инструменты (калькуляторы, таблицы, дневники)
   В тексте материала ставится строка [[tool:имя]] — на её месте появляется инструмент.
   Данные ученика сохраняются в его кабинете (таблица fin_tool_data) */
(function(){
  const LT = {
    ru:{ save:"Сохранено", saving:"Сохраняется…", print:"Распечатать", add:"Добавить", del:"Удалить", income:"Доход в месяц", total:"Итого", month:"Месяц", date:"Дата", amount:"Сумма", note:"Заметка", months:"мес.", years:"лет", cur:"Валюта", clear:"Очистить", reallyDel:"Удалить запись?", done:"Готово", name:"Название",
      // модель счета
      m_title:"Модель счета", m_mode:"Режим", m_norm:"Без долгов", m_debt:"Есть долги", m_future:"Счёт будущего (10%)", m_fun:"Счёт развлечений (10% от остатка)", m_company:"Счёт капитала (55%)", m_own:"Собственный счёт на жизнь (45%)", m_debts:"Выплата долгов (20%)", m_hint:"Сначала платите себе, тратьте то, что остаётся", m_nofun:"Пока есть долги, счёта развлечений нет",
      // зарплата
      s_title:"Фиксированная зарплата самому себе", s_year:"Доход за последний год", s_res:"Ваша зарплата в месяц", s_hint:"45% годового дохода ÷ 12. Живите на эту сумму, даже если доход растёт",
      // уровни
      l_title:"Защищённость, безопасность, свобода", l_exp:"Расходы семьи в месяц", l_rate:"Доходность вклада, % годовых", l_dream:"Желаемый доход в месяц", l_save:"Сколько откладываете в месяц", l_p6:"Защищённость на 6 месяцев", l_p12:"Защищённость на 12 месяцев", l_safe:"Финансовая безопасность", l_free:"Финансовая свобода", l_when:"Срок при нынешних накоплениях", l_hint:"Капитал, проценты с которого покрывают ваши расходы", l_never:"Начните откладывать, чтобы увидеть срок",
      // долги
      d_title:"Долги тают на глазах", d_cred:"Кредитор (банк или человек)", d_sum:"Сумма долга", d_bank:"Это банк", d_bankpay:"Платёж банку в месяц", d_budget:"На долги в месяц (20% дохода)", d_min:"Минимум каждому кредитору", d_plan:"План выплат на этот месяц", d_left:"Остаток", d_paid:"Выплачено", d_pay:"Записать выплату", d_sign:"Подпись кредитора получена", d_log:"Журнал выплат", d_closed:"Закрыт", d_allleft:"Осталось всего", d_progress:"Уже выплачено", d_small:"остаток — самому маленькому долгу", d_empty:"Добавьте всех, кому вы должны",
      // кредит
      c_title:"Три формулы кредита", c_year:"Годовой доход семьи (или оборот бизнеса)", c_max:"Можно взять не больше", c_month:"Доход в месяц", c_maxpay:"Платёж не больше", c_loan:"Сумма кредита", c_rate:"Ставка, % годовых", c_term:"Срок, месяцев", c_ann:"Равные платежи (аннуитет)", c_diff:"Основной долг равными частями", c_pay:"Платёж в месяц", c_first:"Первый платёж", c_last:"Последний платёж", c_over:"Переплата", c_ok:"Платёж в пределах 20% дохода", c_bad:"Платёж больше 20% дохода — такой кредит будет в тягость", c_too:"Сумма больше 20% годового дохода",
      // 4 книги
      b_title:"Четыре книги", b_succ:"Книга успехов", b_wis:"Книга мудрости", b_win:"Книга побед", b_idea:"Книга идей", b_ph:"Что записать сегодня", b_empty:"Пока нет записей",
      // 72 часа
      h_title:"Правило 72 часов", h_ph:"Новая идея или план", h_seen:"Сделала шаг", h_ago:"последний шаг", h_hours:"ч назад", h_late:"Прошло больше 72 часов — сделайте хотя бы один шаг", h_ok:"В работе", h_first:"Первый шаг",
      // вопросы
      q_title:"Пять вопросов о деньгах",
      // 12 шагов
      t_title:"12 шагов к финансовой стабильности", t_prog:"Пройдено шагов",
      // трекер
      r_title:"Доходы и расходы", r_in:"Доход", r_out:"Расход", r_cat:"Категория", r_bal:"Остаток месяца", r_byCat:"Куда ушли деньги",
      // сложный процент
      p_title:"Сложный процент", p_start:"Начальная сумма", p_month:"Пополнение в месяц", p_rate:"Доходность, % годовых", p_years:"Срок, лет", p_res:"Накопится", p_put:"Вложено своих", p_earn:"Заработали проценты",
      // цель
      g_title:"Калькулятор цели", g_goal:"Сколько нужно", g_have:"Уже есть", g_term:"За сколько месяцев", g_need:"Откладывать в месяц",
      // цена услуги
      v_title:"Цена моей услуги", v_costs:"Расходы на работу в месяц", v_want:"Хочу зарабатывать в месяц", v_hours:"Рабочих часов в месяц", v_tax:"Налог, %", v_res:"Цена одного часа не ниже",
      // безубыточность
      e_title:"Точка безубыточности", e_fixed:"Постоянные расходы в месяц", e_price:"Цена одной продажи", e_var:"Затраты на одну продажу", e_res:"Нужно продаж в месяц", e_no:"Цена должна быть выше затрат на одну продажу",
      // кувшины
      j_title:"Шесть кувшинов", j_nec:"Необходимые расходы", j_ffa:"Финансовая свобода", j_edu:"Обучение", j_ltss:"Крупные покупки", j_play:"Отдых и удовольствия", j_give:"Помощь другим",
      // марафон
      n_title:"30 дней без лишних трат", n_hint:"Отмечайте день, если не потратили ничего лишнего", n_days:"Дней без лишних трат"
    },
    kz:{ save:"Сақталды", saving:"Сақталуда…", print:"Басып шығару", add:"Қосу", del:"Жою", income:"Айлық табыс", total:"Барлығы", month:"Ай", date:"Күні", amount:"Сомасы", note:"Ескертпе", months:"ай", years:"жыл", cur:"Валюта", clear:"Тазалау", reallyDel:"Жазбаны жою керек пе?", done:"Дайын", name:"Атауы",
      m_title:"Шот моделі", m_mode:"Режим", m_norm:"Қарызсыз", m_debt:"Қарыз бар", m_future:"Болашақ шоты (10%)", m_fun:"Демалыс шоты (қалдықтың 10%)", m_company:"Капитал шоты (55%)", m_own:"Өмір сүруге арналған жеке шот (45%)", m_debts:"Қарызды өтеу (20%)", m_hint:"Алдымен өзіңізге төлеңіз, қалғанын жұмсаңыз", m_nofun:"Қарыз бар кезде демалыс шоты болмайды",
      s_title:"Өзіңізге тұрақты жалақы", s_year:"Соңғы жылдағы табыс", s_res:"Айлық жалақыңыз", s_hint:"Жылдық табыстың 45% ÷ 12. Табыс өссе де, осы сомамен өмір сүріңіз",
      l_title:"Қорғалу, қауіпсіздік, еркіндік", l_exp:"Отбасының айлық шығыны", l_rate:"Салым табыстылығы, жылдық %", l_dream:"Қалаған айлық табыс", l_save:"Айына қанша жинайсыз", l_p6:"6 айға қорғалу", l_p12:"12 айға қорғалу", l_safe:"Қаржылық қауіпсіздік", l_free:"Қаржылық еркіндік", l_when:"Қазіргі жинақпен мерзімі", l_hint:"Пайызы шығындарыңызды жабатын капитал", l_never:"Мерзімді көру үшін ақша жинай бастаңыз",
      d_title:"Қарыздар көз алдында ериді", d_cred:"Несие беруші (банк немесе адам)", d_sum:"Қарыз сомасы", d_bank:"Бұл банк", d_bankpay:"Банкке айлық төлем", d_budget:"Айына қарызға (табыстың 20%)", d_min:"Әр несие берушіге ең аз сома", d_plan:"Осы айдың төлем жоспары", d_left:"Қалдық", d_paid:"Төленді", d_pay:"Төлемді жазу", d_sign:"Несие берушінің қолы алынды", d_log:"Төлемдер журналы", d_closed:"Жабылды", d_allleft:"Барлығы қалды", d_progress:"Төленіп қойды", d_small:"қалғаны — ең кіші қарызға", d_empty:"Қарыз болған барлық адамды қосыңыз",
      c_title:"Несиенің үш формуласы", c_year:"Отбасының жылдық табысы (немесе бизнес айналымы)", c_max:"Алуға болатын ең көп сома", c_month:"Айлық табыс", c_maxpay:"Төлем ең көбі", c_loan:"Несие сомасы", c_rate:"Мөлшерлеме, жылдық %", c_term:"Мерзімі, ай", c_ann:"Тең төлемдер (аннуитет)", c_diff:"Негізгі қарыз тең бөліктермен", c_pay:"Айлық төлем", c_first:"Бірінші төлем", c_last:"Соңғы төлем", c_over:"Артық төлем", c_ok:"Төлем табыстың 20% шегінде", c_bad:"Төлем табыстың 20%-нан көп — мұндай несие ауыр болады", c_too:"Сома жылдық табыстың 20%-нан көп",
      b_title:"Төрт кітап", b_succ:"Жетістіктер кітабы", b_wis:"Даналық кітабы", b_win:"Жеңістер кітабы", b_idea:"Идеялар кітабы", b_ph:"Бүгін не жазасыз", b_empty:"Әзірге жазба жоқ",
      h_title:"72 сағат ережесі", h_ph:"Жаңа идея немесе жоспар", h_seen:"Қадам жасадым", h_ago:"соңғы қадам", h_hours:"сағ бұрын", h_late:"72 сағаттан көп өтті — кемінде бір қадам жасаңыз", h_ok:"Жұмыста", h_first:"Бірінші қадам",
      q_title:"Ақша туралы бес сұрақ",
      t_title:"Қаржылық тұрақтылыққа 12 қадам", t_prog:"Өтілген қадамдар",
      r_title:"Кірістер мен шығыстар", r_in:"Кіріс", r_out:"Шығыс", r_cat:"Санат", r_bal:"Ай қалдығы", r_byCat:"Ақша қайда кетті",
      p_title:"Күрделі пайыз", p_start:"Бастапқы сома", p_month:"Айлық толықтыру", p_rate:"Табыстылық, жылдық %", p_years:"Мерзімі, жыл", p_res:"Жиналады", p_put:"Өз салымыңыз", p_earn:"Пайыз әкелді",
      g_title:"Мақсат калькуляторы", g_goal:"Қанша керек", g_have:"Қазір бар", g_term:"Неше айда", g_need:"Айына жинау",
      v_title:"Қызметімнің бағасы", v_costs:"Жұмысқа айлық шығын", v_want:"Айына табысым", v_hours:"Айына жұмыс сағаты", v_tax:"Салық, %", v_res:"Бір сағаттың бағасы кемінде",
      e_title:"Залалсыздық нүктесі", e_fixed:"Айлық тұрақты шығын", e_price:"Бір сатылымның бағасы", e_var:"Бір сатылымға шығын", e_res:"Айына қажет сатылым", e_no:"Баға бір сатылымға кететін шығыннан жоғары болуы керек",
      j_title:"Алты құмыра", j_nec:"Қажетті шығындар", j_ffa:"Қаржылық еркіндік", j_edu:"Оқу", j_ltss:"Ірі сатып алулар", j_play:"Демалыс пен қуаныш", j_give:"Басқаларға көмек",
      n_title:"Артық шығынсыз 30 күн", n_hint:"Артық ештеңе жұмсамаған күнді белгілеңіз", n_days:"Артық шығынсыз күндер"
    },
    uz:{ save:"Сақланди", saving:"Сақланмоқда…", print:"Чоп этиш", add:"Қўшиш", del:"Ўчириш", income:"Ойлик даромад", total:"Жами", month:"Ой", date:"Сана", amount:"Сумма", note:"Изоҳ", months:"ой", years:"йил", cur:"Валюта", clear:"Тозалаш", reallyDel:"Ёзувни ўчирасизми?", done:"Тайёр", name:"Номи",
      m_title:"Ҳисоб модели", m_mode:"Режим", m_norm:"Қарзсиз", m_debt:"Қарз бор", m_future:"Келажак ҳисоби (10%)", m_fun:"Дам олиш ҳисоби (қолдиқнинг 10%)", m_company:"Капитал ҳисоби (55%)", m_own:"Яшаш учун шахсий ҳисоб (45%)", m_debts:"Қарзни тўлаш (20%)", m_hint:"Аввал ўзингизга тўланг, қолганини сарфланг", m_nofun:"Қарз бор пайтда дам олиш ҳисоби йўқ",
      s_title:"Ўзингизга қатъий маош", s_year:"Ўтган йилги даромад", s_res:"Ойлик маошингиз", s_hint:"Йиллик даромаднинг 45% ÷ 12. Даромад ўсса ҳам, шу сумма билан яшанг",
      l_title:"Ҳимоя, хавфсизлик, эркинлик", l_exp:"Оиланинг ойлик харажати", l_rate:"Омонат даромадлилиги, йиллик %", l_dream:"Истаган ойлик даромад", l_save:"Ойига қанча жамғарасиз", l_p6:"6 ойлик ҳимоя", l_p12:"12 ойлик ҳимоя", l_safe:"Молиявий хавфсизлик", l_free:"Молиявий эркинлик", l_when:"Ҳозирги жамғарма билан муддат", l_hint:"Фоизи харажатларингизни қоплайдиган капитал", l_never:"Муддатни кўриш учун жамғаришни бошланг",
      d_title:"Қарзлар кўз олдида эрийди", d_cred:"Кредитор (банк ёки одам)", d_sum:"Қарз суммаси", d_bank:"Бу банк", d_bankpay:"Банкка ойлик тўлов", d_budget:"Ойига қарзга (даромаднинг 20%)", d_min:"Ҳар бир кредиторга энг кам", d_plan:"Шу ойнинг тўлов режаси", d_left:"Қолдиқ", d_paid:"Тўланди", d_pay:"Тўловни ёзиш", d_sign:"Кредитор имзоси олинди", d_log:"Тўловлар журнали", d_closed:"Ёпилди", d_allleft:"Жами қолди", d_progress:"Тўлаб бўлинди", d_small:"қолгани — энг кичик қарзга", d_empty:"Қарздор бўлган барча одамларни қўшинг",
      c_title:"Кредитнинг учта формуласи", c_year:"Оиланинг йиллик даромади (ёки бизнес айланмаси)", c_max:"Олиш мумкин бўлган энг кўп сумма", c_month:"Ойлик даромад", c_maxpay:"Тўлов энг кўпи", c_loan:"Кредит суммаси", c_rate:"Ставка, йиллик %", c_term:"Муддати, ой", c_ann:"Тенг тўловлар (аннуитет)", c_diff:"Асосий қарз тенг қисмларда", c_pay:"Ойлик тўлов", c_first:"Биринчи тўлов", c_last:"Охирги тўлов", c_over:"Ортиқча тўлов", c_ok:"Тўлов даромаднинг 20% доирасида", c_bad:"Тўлов даромаднинг 20%дан кўп — бундай кредит оғир бўлади", c_too:"Сумма йиллик даромаднинг 20%дан кўп",
      b_title:"Тўртта китоб", b_succ:"Ютуқлар китоби", b_wis:"Донолик китоби", b_win:"Ғалабалар китоби", b_idea:"Ғоялар китоби", b_ph:"Бугун нима ёзасиз", b_empty:"Ҳозирча ёзув йўқ",
      h_title:"72 соат қоидаси", h_ph:"Янги ғоя ёки режа", h_seen:"Қадам қўйдим", h_ago:"охирги қадам", h_hours:"соат олдин", h_late:"72 соатдан кўп ўтди — камида битта қадам қўйинг", h_ok:"Ишда", h_first:"Биринчи қадам",
      q_title:"Пул ҳақида бешта савол",
      t_title:"Молиявий барқарорликка 12 қадам", t_prog:"Ўтилган қадамлар",
      r_title:"Даромад ва харажатлар", r_in:"Даромад", r_out:"Харажат", r_cat:"Тоифа", r_bal:"Ой қолдиғи", r_byCat:"Пул қаерга кетди",
      p_title:"Мураккаб фоиз", p_start:"Бошланғич сумма", p_month:"Ойлик тўлдириш", p_rate:"Даромадлилик, йиллик %", p_years:"Муддати, йил", p_res:"Жамғарилади", p_put:"Ўз маблағингиз", p_earn:"Фоиз келтирди",
      g_title:"Мақсад калькулятори", g_goal:"Қанча керак", g_have:"Ҳозир бор", g_term:"Неча ойда", g_need:"Ойига жамғариш",
      v_title:"Хизматимнинг нархи", v_costs:"Ишга ойлик харажат", v_want:"Ойига топмоқчиман", v_hours:"Ойига иш соати", v_tax:"Солиқ, %", v_res:"Бир соат нархи камида",
      e_title:"Зарарсизлик нуқтаси", e_fixed:"Ойлик доимий харажат", e_price:"Битта сотув нархи", e_var:"Битта сотувга харажат", e_res:"Ойига керакли сотув", e_no:"Нарх битта сотув харажатидан юқори бўлиши керак",
      j_title:"Олтита кўза", j_nec:"Зарур харажатлар", j_ffa:"Молиявий эркинлик", j_edu:"Ўқиш", j_ltss:"Йирик харидлар", j_play:"Дам олиш ва завқ", j_give:"Бошқаларга ёрдам",
      n_title:"Ортиқча харажатсиз 30 кун", n_hint:"Ортиқча ҳеч нарса сарфламаган кунни белгиланг", n_days:"Ортиқча харажатсиз кунлар"
    }
  };
  const QUESTIONS = {
    ru:["Сколько месяцев вы сможете прожить на отложенные деньги, если доход вдруг прекратится?","Достаточно ли вы откладываете и могли бы откладывать больше?","Есть ли у вас план умножения денег, а не только план трат?","Когда, по-вашему, вы сможете жить на доход от вложенных денег?","Получаете ли вы столько, сколько заслуживаете? Почему именно столько?"],
    kz:["Табыс кенет тоқтаса, жинаған ақшаңызбен неше ай өмір сүре аласыз?","Жеткілікті жинап жүрсіз бе, көбірек жинай алар ма едіңіз?","Сізде тек жұмсау жоспары емес, ақшаны көбейту жоспары бар ма?","Салынған ақшаның табысымен қашан өмір сүре аласыз деп ойлайсыз?","Лайықты мөлшерде табасыз ба? Неліктен дәл осынша?"],
    uz:["Даромад тўсатдан тўхтаса, жамғарган пулингизга неча ой яшай оласиз?","Етарлича жамғаряпсизми, кўпроқ жамғара олармидингиз?","Сизда фақат сарфлаш режаси эмас, пулни кўпайтириш режаси борми?","Қачон қўйилган пулдан келадиган даромадга яшай оласиз деб ўйлайсиз?","Муносиб даражада топяпсизми? Нега айнан шунча?"]
  };
  const STEPS = {
    ru:["Составьте список только необходимых ежемесячных расходов и держите их на этом уровне, даже если доход растёт","Каждый месяц откладывайте 10% дохода, как бы трудно ни было","Из этих 10% соберите подушку: расходы на 6–12 месяцев","Поставьте цель увеличить доход минимум на 20% за полгода и распишите план","Подушку безопасности не вкладывайте в бизнес — это деньги семьи","Заложите 10–15% сверху на непредвиденные расходы","Вкладывайте туда, где у вас уже есть опыт","В начале выбирайте проекты, которые окупаются за 1–4 месяца","Не берите кредит под непроверенную идею — сначала проверьте на малом объёме","Контролируйте риски: это важнее, чем гонка за прибылью","Ведите учёт каждого поступления и каждой траты","Каждый год увеличивайте активы и уменьшайте обязательства минимум на 20%"],
    kz:["Тек қажетті айлық шығындар тізімін жасап, табыс өссе де осы деңгейде ұстаңыз","Қанша қиын болса да, ай сайын табыстың 10%-ын жинаңыз","Осы 10%-дан 6–12 айлық шығынға тең қорғаныс қорын жинаңыз","Жарты жылда табысты кемінде 20%-ға арттыруды мақсат етіп, жоспар жазыңыз","Қауіпсіздік қорын бизнеске салмаңыз — бұл отбасының ақшасы","Күтпеген шығындарға үстінен 10–15% қосып қойыңыз","Тәжірибеңіз бар салаға салыңыз","Басында 1–4 айда өзін-өзі ақтайтын жобаларды таңдаңыз","Тексерілмеген идеяға несие алмаңыз — алдымен аз көлемде тексеріңіз","Тәуекелді бақылаңыз: бұл пайда қуудан маңыздырақ","Әр кіріс пен әр шығынды есепке алыңыз","Жыл сайын активтерді көбейтіп, міндеттемелерді кемінде 20%-ға азайтыңыз"],
    uz:["Фақат зарур ойлик харажатлар рўйхатини тузинг ва даромад ўсса ҳам шу даражада ушланг","Қанчалик қийин бўлмасин, ҳар ойда даромаднинг 10%ини жамғаринг","Шу 10%дан 6–12 ойлик харажатга тенг ёстиқ тўпланг","Ярим йилда даромадни камида 20%га ошириш мақсадини қўйиб, режа ёзинг","Хавфсизлик ёстиғини бизнесга қўйманг — бу оиланинг пули","Кутилмаган харажатларга устидан 10–15% қўшиб қўйинг","Тажрибангиз бор соҳага сармоя қилинг","Аввалида 1–4 ойда ўзини оқлайдиган лойиҳаларни танланг","Текширилмаган ғояга кредит олманг — аввал кичик ҳажмда текширинг","Таваккални назорат қилинг: бу фойда қувишдан муҳимроқ","Ҳар бир тушум ва ҳар бир харажатни ҳисобга олинг","Ҳар йили активларни кўпайтириб, мажбуриятларни камида 20%га камайтиринг"]
  };
  const CATS = {
    ru:["Продукты","Жильё и коммуналка","Транспорт","Дети","Здоровье","Одежда","Связь и интернет","Кредиты и долги","Обучение","Отдых","Подарки","Прочее"],
    kz:["Азық-түлік","Тұрғын үй мен коммуналдық","Көлік","Балалар","Денсаулық","Киім","Байланыс пен интернет","Несие мен қарыз","Оқу","Демалыс","Сыйлықтар","Басқа"],
    uz:["Озиқ-овқат","Уй-жой ва коммунал","Транспорт","Болалар","Саломатлик","Кийим","Алоқа ва интернет","Кредит ва қарзлар","Ўқиш","Дам олиш","Совғалар","Бошқа"]
  };
  const INCATS = { ru:["Зарплата","Бизнес","Подработка","Проценты и аренда","Прочее"], kz:["Жалақы","Бизнес","Қосымша жұмыс","Пайыз бен жалға беру","Басқа"], uz:["Маош","Бизнес","Қўшимча иш","Фоиз ва ижара","Бошқа"] };

  /* ---------- общее ---------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  let ctx = () => ({ lang:"ru" });
  const lang = () => { const l = ctx().lang; return LT[l] ? l : "ru"; };
  const t = k => LT[lang()][k] || LT.ru[k] || k;
  const CURS = ["₸","₽","сўм","$","€"];
  const curGet = () => { try { return localStorage.getItem("fin_cur") || "₸"; } catch(e){ return "₸"; } };
  const num = v => { const n = parseFloat(String(v == null ? "" : v).replace(/\s/g, "").replace(",", ".")); return isFinite(n) ? n : 0; };
  const fmt = (n, cur) => (isFinite(n) ? Math.round(n).toLocaleString("ru-RU") : "—") + (cur === false ? "" : " " + curGet());
  const today = () => new Date().toISOString().slice(0, 10);
  const uid = () => Math.random().toString(36).slice(2, 10);

  async function load(tool){
    const c = ctx(); if (!c.sb || !c.user) return {};
    const { data } = await c.sb.from(c.prefix + "_tool_data").select("data").eq("user_id", c.user).eq("tool", tool).maybeSingle();
    return (data && data.data) || {};
  }
  const timers = {};
  function save(tool, data, el){
    const c = ctx(); if (!c.sb || !c.user) return;
    const st = el && el.querySelector(".ft-status"); if (st) st.textContent = t("saving");
    clearTimeout(timers[tool]);
    timers[tool] = setTimeout(async () => {
      const { error } = await c.sb.from(c.prefix + "_tool_data").upsert({ user_id:c.user, tool, data, updated_at:new Date().toISOString() });
      if (st) st.textContent = error ? "⚠" : t("save");
    }, 600);
  }

  function css(){
    if (document.getElementById("ft-css")) return;
    const s = document.createElement("style"); s.id = "ft-css";
    s.textContent = `
.ft{border:1px solid var(--line);border-radius:18px;padding:18px;margin:16px 0;background:linear-gradient(145deg,var(--card1),var(--card2));box-shadow:0 10px 26px rgba(0,0,0,.16);max-width:900px}
.ft h3.ft-h{margin:0 0 12px;font-size:21px}
.ft-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px}
.ft-status{font-size:12px;color:var(--muted)}
.ft-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px 14px}
.ft label{display:block;font-size:13px;color:var(--muted);margin:8px 0 4px}
.ft input,.ft select,.ft textarea{width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line-soft);background:var(--input);color:var(--text);font:inherit}
.ft textarea{min-height:70px}
.ft-res{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:14px}
.ft-box{border:1px solid var(--line-soft);border-radius:14px;padding:12px 14px;background:rgba(0,0,0,.14)}
.ft-box .k{font-size:13px;color:var(--muted)} .ft-box .v{font-size:22px;color:var(--gold);margin-top:4px;font-family:"PT Serif",Georgia,serif}
.ft-box .s{font-size:12px;color:var(--muted);margin-top:4px}
.ft-hint{font-size:13px;color:var(--muted);margin-top:10px;line-height:1.5}
.ft-warn{color:#ffcf8a} .ft-good{color:#a8f0bf}
.ft-bar{height:12px;border-radius:999px;background:rgba(0,0,0,.25);overflow:hidden;margin-top:6px}
.ft-bar i{display:block;height:100%;background:linear-gradient(90deg,var(--btn1),var(--gold2))}
.ft-row{display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end}
.ft-row>*{flex:1;min-width:120px}
.ft-btn{border:1px solid var(--gold2);background:linear-gradient(90deg,var(--btn1),var(--btn2));color:var(--gold);padding:9px 14px;border-radius:10px;cursor:pointer;font:inherit;font-size:14px;flex:0 0 auto}
.ft-btn.ghost{background:transparent;color:var(--text);border-color:var(--line-soft)}
.ft-btn.sm{padding:5px 9px;font-size:12px}
.ft-tbl{width:100%;border-collapse:collapse;font-size:14px;margin-top:10px}
.ft-tbl th,.ft-tbl td{border-bottom:1px solid var(--line-soft);padding:8px 6px;text-align:left;vertical-align:middle}
.ft-tbl th{color:var(--gold2);font-weight:normal;font-size:12px}
.ft-tbl tr.closed td{opacity:.55;text-decoration:line-through}
.ft-wrap{overflow-x:auto}
.ft-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.ft-tabs button{border:1px solid var(--line-soft);background:transparent;color:var(--text);border-radius:999px;padding:6px 12px;cursor:pointer;font:inherit;font-size:13px}
.ft-tabs button.on{background:var(--active1);border-color:var(--gold2);color:var(--gold)}
.ft-list{list-style:none;padding:0;margin:10px 0 0}
.ft-list li{border-bottom:1px solid var(--line-soft);padding:8px 0;display:flex;gap:10px;align-items:flex-start;justify-content:space-between}
.ft-list li small{color:var(--muted);display:block}
.ft-check{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--line-soft);cursor:pointer}
.ft-check input{width:20px;height:20px;flex:0 0 auto;margin-top:2px}
.ft-days{display:grid;grid-template-columns:repeat(10,1fr);gap:6px;margin-top:10px}
.ft-days button{aspect-ratio:1;border-radius:10px;border:1px solid var(--line-soft);background:rgba(0,0,0,.15);color:var(--text);cursor:pointer;font:inherit}
.ft-days button.on{background:linear-gradient(135deg,var(--btn1),var(--gold2));color:#fff;border-color:var(--gold)}
.ft-cur{width:auto!important;padding:4px 8px!important;font-size:13px}
@media(max-width:520px){.ft{padding:14px}.ft-days{grid-template-columns:repeat(6,1fr)}}
@media print{body *{visibility:hidden}.ft.printing,.ft.printing *{visibility:visible}.ft.printing{position:absolute;left:0;top:0;background:#fff!important;color:#000!important;box-shadow:none;border:0}.ft.printing button,.ft.printing .ft-status{display:none}}`;
    document.head.appendChild(s);
  }
  function shell(el, title, body){
    el.innerHTML = `<div class="ft"><div class="ft-top"><h3 class="ft-h">${esc(title)}</h3><div class="ft-row" style="flex:0 0 auto;gap:8px;align-items:center">
      <select class="ft-cur">${CURS.map(c => `<option ${c === curGet() ? "selected" : ""}>${c}</option>`).join("")}</select><span class="ft-status"></span></div></div>${body}</div>`;
    const box = el.firstChild;
    box.querySelector(".ft-cur").onchange = e => { try { localStorage.setItem("fin_cur", e.target.value); } catch(x){} mountAll(document); };
    return box;
  }
  const inp = (id, label, val, type) => `<div><label>${esc(label)}</label><input data-k="${id}" type="${type || "text"}" inputmode="decimal" value="${esc(val == null ? "" : val)}"></div>`;
  const box = (k, v, s) => `<div class="ft-box"><div class="k">${esc(k)}</div><div class="v">${v}</div>${s ? `<div class="s">${s}</div>` : ""}</div>`;
  function bindInputs(root, data, onChange){
    root.querySelectorAll("[data-k]").forEach(i => i.addEventListener("input", () => { data[i.dataset.k] = i.type === "checkbox" ? i.checked : i.value; onChange(); }));
  }
  const monthsTo = (need, perMonth) => perMonth > 0 ? Math.ceil(Math.max(0, need) / perMonth) : null;
  const termTxt = m => m == null ? t("l_never") : (m >= 12 ? `${Math.floor(m / 12)} ${t("years")} ${m % 12} ${t("months")}` : `${m} ${t("months")}`);

  /* ---------- инструменты ---------- */
  const TOOLS = {};

  TOOLS.model = async el => {
    const d = Object.assign({ income:"", mode:"norm" }, await load("model"));
    const b = shell(el, t("m_title"), `<div class="ft-grid">${inp("income", t("income"), d.income)}
      <div><label>${t("m_mode")}</label><select data-k="mode"><option value="norm" ${d.mode==="norm"?"selected":""}>${t("m_norm")}</option><option value="debt" ${d.mode==="debt"?"selected":""}>${t("m_debt")}</option></select></div></div>
      <div class="ft-res" id="r"></div><div class="ft-hint">${t("m_hint")}</div>`);
    const draw = () => {
      const I = num(d.income); let rows;
      if (d.mode === "debt") { const rest = I * 0.7; rows = [[t("m_future"), I*.1], [t("m_debts"), I*.2], [t("m_company"), rest*.55], [t("m_own"), rest*.45]]; }
      else { const rest = I * 0.9, fun = rest * 0.1, r2 = rest - fun; rows = [[t("m_future"), I*.1], [t("m_fun"), fun], [t("m_company"), r2*.55], [t("m_own"), r2*.45]]; }
      b.querySelector("#r").innerHTML = rows.map(r => box(r[0], fmt(r[1]), `<div class="ft-bar"><i style="width:${I ? Math.min(100, r[1]/I*100) : 0}%"></i></div>`)).join("") + (d.mode === "debt" ? `<div class="ft-hint ft-warn" style="grid-column:1/-1">${t("m_nofun")}</div>` : "");
    };
    bindInputs(b, d, () => { draw(); save("model", d, b); }); draw();
  };

  TOOLS.salary = async el => {
    const d = Object.assign({ year:"" }, await load("salary"));
    const b = shell(el, t("s_title"), `<div class="ft-grid">${inp("year", t("s_year"), d.year)}</div><div class="ft-res" id="r"></div><div class="ft-hint">${t("s_hint")}</div>`);
    const draw = () => { b.querySelector("#r").innerHTML = box(t("s_res"), fmt(num(d.year) * 0.45 / 12)); };
    bindInputs(b, d, () => { draw(); save("salary", d, b); }); draw();
  };

  TOOLS.levels = async el => {
    const d = Object.assign({ exp:"", rate:"8", dream:"", save:"" }, await load("levels"));
    const b = shell(el, t("l_title"), `<div class="ft-grid">${inp("exp", t("l_exp"), d.exp)}${inp("dream", t("l_dream"), d.dream)}${inp("rate", t("l_rate"), d.rate)}${inp("save", t("l_save"), d.save)}</div><div class="ft-res" id="r"></div><div class="ft-hint">${t("l_hint")}</div>`);
    const draw = () => {
      const E = num(d.exp), D = num(d.dream) || E, r = num(d.rate) / 100, S = num(d.save);
      const cap = m => r > 0 ? m * 12 / r : NaN;
      const items = [[t("l_p6"), E*6], [t("l_p12"), E*12], [t("l_safe"), cap(E)], [t("l_free"), cap(D)]];
      b.querySelector("#r").innerHTML = items.map(x => box(x[0], fmt(x[1]), `${t("l_when")}: ${termTxt(monthsTo(x[1], S))}`)).join("");
    };
    bindInputs(b, d, () => { draw(); save("levels", d, b); }); draw();
  };

  TOOLS.debts = async el => {
    const d = Object.assign({ income:"", bankPay:"", min:"", list:[], log:[] }, await load("debts"));
    const b = shell(el, t("d_title"), `<div class="ft-grid">${inp("income", t("income"), d.income)}${inp("bankPay", t("d_bankpay"), d.bankPay)}${inp("min", t("d_min"), d.min)}</div>
      <div class="ft-row" style="margin-top:12px"><div><label>${t("d_cred")}</label><input id="nName"></div><div><label>${t("d_sum")}</label><input id="nSum" inputmode="decimal"></div>
      <label style="flex:0 0 auto;display:flex;gap:6px;align-items:center;margin-bottom:10px"><input type="checkbox" id="nBank" style="width:18px;height:18px"> ${t("d_bank")}</label><button class="ft-btn" id="nAdd">${t("add")}</button></div>
      <div id="r"></div><div class="row" style="margin-top:12px"><button class="ft-btn ghost" id="pr">🖨 ${t("print")}</button></div>`);
    const paid = id => d.log.filter(x => x.cid === id).reduce((s, x) => s + num(x.amount), 0);
    const left = c => Math.max(0, num(c.total) - paid(c.id));
    const plan = () => {
      const budget = num(d.income) * 0.2; let restB = budget; const p = {};
      const open = d.list.filter(c => left(c) > 0);
      open.filter(c => c.bank).forEach(c => { const v = Math.min(left(c), num(d.bankPay) || 0, restB); p[c.id] = v; restB -= v; });
      const people = open.filter(c => !c.bank);
      let base = num(d.min); if (!base && people.length) base = Math.floor(restB / people.length / 100) * 100 || Math.floor(restB / people.length);
      people.forEach(c => { const v = Math.max(0, Math.min(left(c), base, restB)); p[c.id] = v; restB -= v; });
      if (restB > 0 && people.length) { const sm = people.slice().sort((a, b) => left(a) - left(b)); for (const c of sm) { const room = left(c) - p[c.id]; const v = Math.min(room, restB); p[c.id] += v; restB -= v; if (restB <= 0) break; } }
      return { p, budget };
    };
    const draw = () => {
      const { p, budget } = plan();
      const totalAll = d.list.reduce((s, c) => s + num(c.total), 0), leftAll = d.list.reduce((s, c) => s + left(c), 0);
      const pct = totalAll ? (1 - leftAll / totalAll) * 100 : 0;
      b.querySelector("#r").innerHTML = d.list.length ? `
        <div class="ft-res">${box(t("d_budget"), fmt(budget))}${box(t("d_allleft"), fmt(leftAll))}${box(t("d_progress"), Math.round(pct) + "%", `<div class="ft-bar"><i style="width:${pct}%"></i></div>`)}</div>
        <h3 class="sub" style="margin-top:16px">${t("d_plan")} <span class="ft-hint">(${t("d_small")})</span></h3>
        <div class="ft-wrap"><table class="ft-tbl"><tr><th>${t("d_cred")}</th><th>${t("d_sum")}</th><th>${t("d_paid")}</th><th>${t("d_left")}</th><th>${t("d_plan")}</th><th></th></tr>
        ${d.list.map(c => `<tr class="${left(c) <= 0 ? "closed" : ""}"><td>${c.bank ? "🏦 " : ""}${esc(c.name)}</td><td>${fmt(num(c.total))}</td><td>${fmt(paid(c.id))}</td><td>${left(c) <= 0 ? t("d_closed") : fmt(left(c))}</td><td><b>${left(c) > 0 ? fmt(p[c.id] || 0) : "—"}</b></td>
          <td style="white-space:nowrap">${left(c) > 0 ? `<button class="ft-btn sm" data-pay="${c.id}">${t("d_pay")}</button>` : ""} <button class="ft-btn sm ghost" data-del="${c.id}">✕</button></td></tr>`).join("")}</table></div>
        <div id="payBox"></div>
        <h3 class="sub" style="margin-top:16px">${t("d_log")}</h3>
        <div class="ft-wrap"><table class="ft-tbl"><tr><th>${t("date")}</th><th>${t("d_cred")}</th><th>${t("amount")}</th><th>${t("d_sign")}</th><th></th></tr>
        ${d.log.slice().reverse().map(x => { const c = d.list.find(y => y.id === x.cid); return `<tr><td>${esc(x.date)}</td><td>${esc(c ? c.name : "—")}</td><td>${fmt(num(x.amount))}</td><td><input type="checkbox" data-sign="${x.id}" ${x.signed ? "checked" : ""} style="width:18px;height:18px"></td><td><button class="ft-btn sm ghost" data-ldel="${x.id}">✕</button></td></tr>`; }).join("")}</table></div>`
        : `<div class="ft-hint">${t("d_empty")}</div>`;
      b.querySelectorAll("[data-del]").forEach(x => x.onclick = () => { if (!confirm(t("reallyDel"))) return; d.list = d.list.filter(c => c.id !== x.dataset.del); d.log = d.log.filter(l => l.cid !== x.dataset.del); ch(); });
      b.querySelectorAll("[data-ldel]").forEach(x => x.onclick = () => { if (!confirm(t("reallyDel"))) return; d.log = d.log.filter(l => l.id !== x.dataset.ldel); ch(); });
      b.querySelectorAll("[data-sign]").forEach(x => x.onchange = () => { const l = d.log.find(y => y.id === x.dataset.sign); if (l) l.signed = x.checked; save("debts", d, b); });
      b.querySelectorAll("[data-pay]").forEach(x => x.onclick = () => {
        const c = d.list.find(y => y.id === x.dataset.pay);
        b.querySelector("#payBox").innerHTML = `<div class="ft-box" style="margin-top:10px"><div class="k">${esc(c.name)}</div><div class="ft-row"><div><label>${t("amount")}</label><input id="pA" inputmode="decimal" value="${Math.round(p[c.id] || 0)}"></div><div><label>${t("date")}</label><input id="pD" type="date" value="${today()}"></div>
          <label style="flex:0 0 auto;display:flex;gap:6px;align-items:center;margin-bottom:10px"><input type="checkbox" id="pS" style="width:18px;height:18px"> ${t("d_sign")}</label><button class="ft-btn" id="pOk">${t("done")}</button></div></div>`;
        b.querySelector("#pOk").onclick = () => { const a = num(b.querySelector("#pA").value); if (a > 0) { d.log.push({ id:uid(), cid:c.id, amount:a, date:b.querySelector("#pD").value || today(), signed:b.querySelector("#pS").checked }); ch(); } };
      });
    };
    const ch = () => { draw(); save("debts", d, b); };
    b.querySelector("#nAdd").onclick = () => { const n = b.querySelector("#nName").value.trim(), s = num(b.querySelector("#nSum").value); if (!n || !s) return; d.list.push({ id:uid(), name:n, total:s, bank:b.querySelector("#nBank").checked }); b.querySelector("#nName").value = ""; b.querySelector("#nSum").value = ""; b.querySelector("#nBank").checked = false; ch(); };
    b.querySelector("#pr").onclick = () => { b.classList.add("printing"); window.print(); setTimeout(() => b.classList.remove("printing"), 500); };
    bindInputs(b, d, ch); draw();
  };

  TOOLS.credit = async el => {
    const d = Object.assign({ year:"", month:"", loan:"", rate:"", term:"" }, await load("credit"));
    const b = shell(el, t("c_title"), `<div class="ft-grid">${inp("year", t("c_year"), d.year)}${inp("month", t("c_month"), d.month)}${inp("loan", t("c_loan"), d.loan)}${inp("rate", t("c_rate"), d.rate)}${inp("term", t("c_term"), d.term)}</div><div class="ft-res" id="r"></div><div id="v" class="ft-hint"></div>`);
    const draw = () => {
      const Y = num(d.year), M = num(d.month) || Y / 12, L = num(d.loan), r = num(d.rate) / 1200, n = Math.round(num(d.term));
      let html = box(t("c_max"), fmt(Y * .2)) + box(t("c_maxpay"), fmt(M * .2));
      let v = "";
      if (L && n) {
        const ann = r ? L * r / (1 - Math.pow(1 + r, -n)) : L / n;
        const d1 = L / n + L * r, dn = L / n + (L / n) * r, dOver = r * L * (n + 1) / 2;
        html += box(t("c_ann"), fmt(ann), `${t("c_over")}: ${fmt(ann * n - L)}`) + box(t("c_diff"), fmt(d1), `${t("c_first")} → ${t("c_last")}: ${fmt(dn)}<br>${t("c_over")}: ${fmt(dOver)}`);
        const okPay = M ? ann <= M * .2 + 0.5 : true;
        v = (Y && L > Y * .2 ? `<div class="ft-warn">⚠ ${t("c_too")}</div>` : "") + (M ? `<div class="${okPay ? "ft-good" : "ft-warn"}">${okPay ? "✓ " + t("c_ok") : "⚠ " + t("c_bad")}</div>` : "");
      }
      b.querySelector("#r").innerHTML = html; b.querySelector("#v").innerHTML = v;
    };
    bindInputs(b, d, () => { draw(); save("credit", d, b); }); draw();
  };

  TOOLS.books4 = async el => {
    const d = Object.assign({ tab:"succ", succ:[], wis:[], win:[], idea:[] }, await load("books4"));
    const tabs = ["succ","wis","win","idea"];
    const b = shell(el, t("b_title"), `<div class="ft-tabs" id="tb"></div><div class="ft-row"><div style="flex:4"><textarea id="tx" placeholder="${t("b_ph")}"></textarea></div><button class="ft-btn" id="ad">${t("add")}</button></div><ul class="ft-list" id="ls"></ul>`);
    const draw = () => {
      b.querySelector("#tb").innerHTML = tabs.map(k => `<button class="${d.tab === k ? "on" : ""}" data-t="${k}">${t("b_" + k)} · ${d[k].length}</button>`).join("");
      b.querySelectorAll("[data-t]").forEach(x => x.onclick = () => { d.tab = x.dataset.t; draw(); save("books4", d, b); });
      const list = d[d.tab];
      b.querySelector("#ls").innerHTML = list.length ? list.slice().reverse().map(x => `<li><div><small>${esc(x.date)}</small>${esc(x.text).replace(/\n/g, "<br>")}</div><button class="ft-btn sm ghost" data-x="${x.id}">✕</button></li>`).join("") : `<li class="ft-hint">${t("b_empty")}</li>`;
      b.querySelectorAll("[data-x]").forEach(x => x.onclick = () => { if (!confirm(t("reallyDel"))) return; d[d.tab] = d[d.tab].filter(y => y.id !== x.dataset.x); draw(); save("books4", d, b); });
    };
    b.querySelector("#ad").onclick = () => { const v = b.querySelector("#tx").value.trim(); if (!v) return; d[d.tab].push({ id:uid(), date:today(), text:v }); b.querySelector("#tx").value = ""; draw(); save("books4", d, b); };
    draw();
  };

  TOOLS.ideas72 = async el => {
    const d = Object.assign({ list:[] }, await load("ideas72"));
    const b = shell(el, t("h_title"), `<div class="ft-row"><div style="flex:3"><label>${t("h_ph")}</label><input id="nI"></div><div style="flex:3"><label>${t("h_first")}</label><input id="nS"></div><button class="ft-btn" id="ad">${t("add")}</button></div><ul class="ft-list" id="ls"></ul>`);
    const draw = () => {
      const now = Date.now();
      b.querySelector("#ls").innerHTML = d.list.map(x => { const h = Math.floor((now - x.seen) / 36e5), late = h >= 72;
        return `<li><div><b>${esc(x.idea)}</b>${x.step ? `<small>→ ${esc(x.step)}</small>` : ""}<small class="${late ? "ft-warn" : "ft-good"}">${late ? "⚠ " + t("h_late") : "✓ " + t("h_ok")} · ${t("h_ago")}: ${h} ${t("h_hours")}</small></div>
          <div style="display:flex;gap:6px;flex:0 0 auto"><button class="ft-btn sm" data-s="${x.id}">${t("h_seen")}</button><button class="ft-btn sm ghost" data-x="${x.id}">✕</button></div></li>`; }).join("");
      b.querySelectorAll("[data-s]").forEach(x => x.onclick = () => { const i = d.list.find(y => y.id === x.dataset.s); i.seen = Date.now(); ch(); });
      b.querySelectorAll("[data-x]").forEach(x => x.onclick = () => { if (!confirm(t("reallyDel"))) return; d.list = d.list.filter(y => y.id !== x.dataset.x); ch(); });
    };
    const ch = () => { draw(); save("ideas72", d, b); };
    b.querySelector("#ad").onclick = () => { const v = b.querySelector("#nI").value.trim(); if (!v) return; d.list.push({ id:uid(), idea:v, step:b.querySelector("#nS").value.trim(), seen:Date.now() }); b.querySelector("#nI").value = ""; b.querySelector("#nS").value = ""; ch(); };
    draw();
  };

  TOOLS.questions5 = async el => {
    const d = Object.assign({ a:[] }, await load("questions5"));
    const qs = QUESTIONS[lang()];
    const b = shell(el, t("q_title"), qs.map((q, i) => `<label>${i + 1}. ${esc(q)}</label><textarea data-i="${i}">${esc(d.a[i] || "")}</textarea>`).join(""));
    b.querySelectorAll("[data-i]").forEach(x => x.addEventListener("input", () => { d.a[+x.dataset.i] = x.value; save("questions5", d, b); }));
  };

  TOOLS.steps12 = async el => {
    const d = Object.assign({ done:[] }, await load("steps12"));
    const st = STEPS[lang()];
    const b = shell(el, t("t_title"), `<div id="pg"></div>` + st.map((s, i) => `<label class="ft-check"><input type="checkbox" data-i="${i}" ${d.done[i] ? "checked" : ""}><span><b>${i + 1}.</b> ${esc(s)}</span></label>`).join(""));
    const pg = () => { const n = d.done.filter(Boolean).length; b.querySelector("#pg").innerHTML = `<div class="ft-hint">${t("t_prog")}: ${n} / 12</div><div class="ft-bar"><i style="width:${n / 12 * 100}%"></i></div>`; };
    b.querySelectorAll("[data-i]").forEach(x => x.onchange = () => { d.done[+x.dataset.i] = x.checked; pg(); save("steps12", d, b); });
    pg();
  };

  TOOLS.tracker = async el => {
    const d = Object.assign({ m:today().slice(0, 7), list:[] }, await load("tracker"));
    const b = shell(el, t("r_title"), `<div class="ft-row"><div><label>${t("month")}</label><input type="month" id="mm" value="${d.m}"></div></div>
      <div class="ft-row" style="margin-top:6px"><div><label>${t("date")}</label><input type="date" id="nD" value="${today()}"></div>
      <div><label>&nbsp;</label><select id="nT"><option value="out">${t("r_out")}</option><option value="in">${t("r_in")}</option></select></div>
      <div><label>${t("r_cat")}</label><select id="nC"></select></div><div><label>${t("amount")}</label><input id="nA" inputmode="decimal"></div>
      <div><label>${t("note")}</label><input id="nN"></div><button class="ft-btn" id="ad">${t("add")}</button></div><div id="r"></div>`);
    const cats = () => { b.querySelector("#nC").innerHTML = (b.querySelector("#nT").value === "in" ? INCATS : CATS)[lang()].map((c, i) => `<option value="${i}">${esc(c)}</option>`).join(""); };
    b.querySelector("#nT").onchange = cats; cats();
    const draw = () => {
      const L = d.list.filter(x => x.date.slice(0, 7) === d.m);
      const inc = L.filter(x => x.type === "in").reduce((s, x) => s + num(x.amount), 0), out = L.filter(x => x.type === "out").reduce((s, x) => s + num(x.amount), 0);
      const by = {}; L.filter(x => x.type === "out").forEach(x => by[x.cat] = (by[x.cat] || 0) + num(x.amount));
      const rows = Object.keys(by).sort((a, c) => by[c] - by[a]);
      b.querySelector("#r").innerHTML = `<div class="ft-res">${box(t("r_in"), fmt(inc))}${box(t("r_out"), fmt(out))}${box(t("r_bal"), `<span class="${inc - out >= 0 ? "ft-good" : "ft-warn"}">${fmt(inc - out)}</span>`)}</div>
        ${rows.length ? `<h3 class="sub" style="margin-top:14px">${t("r_byCat")}</h3>` + rows.map(k => `<div style="margin:6px 0"><div class="ft-row" style="justify-content:space-between"><span>${esc(CATS[lang()][k] || "")}</span><span style="flex:0 0 auto">${fmt(by[k])} · ${Math.round(by[k] / out * 100)}%</span></div><div class="ft-bar"><i style="width:${by[k] / out * 100}%"></i></div></div>`).join("") : ""}
        <div class="ft-wrap"><table class="ft-tbl">${L.slice().sort((a, c) => c.date.localeCompare(a.date)).map(x => `<tr><td>${esc(x.date)}</td><td>${x.type === "in" ? "➕" : "➖"} ${esc((x.type === "in" ? INCATS : CATS)[lang()][x.cat] || "")}</td><td>${fmt(num(x.amount))}</td><td>${esc(x.note || "")}</td><td><button class="ft-btn sm ghost" data-x="${x.id}">✕</button></td></tr>`).join("")}</table></div>`;
      b.querySelectorAll("[data-x]").forEach(x => x.onclick = () => { if (!confirm(t("reallyDel"))) return; d.list = d.list.filter(y => y.id !== x.dataset.x); ch(); });
    };
    const ch = () => { draw(); save("tracker", d, b); };
    b.querySelector("#mm").onchange = e => { d.m = e.target.value; ch(); };
    b.querySelector("#ad").onclick = () => { const a = num(b.querySelector("#nA").value); if (!a) return; d.list.push({ id:uid(), date:b.querySelector("#nD").value || today(), type:b.querySelector("#nT").value, cat:b.querySelector("#nC").value, amount:a, note:b.querySelector("#nN").value.trim() }); b.querySelector("#nA").value = ""; b.querySelector("#nN").value = ""; ch(); };
    draw();
  };

  TOOLS.compound = async el => {
    const d = Object.assign({ start:"", month:"", rate:"10", years:"10" }, await load("compound"));
    const b = shell(el, t("p_title"), `<div class="ft-grid">${inp("start", t("p_start"), d.start)}${inp("month", t("p_month"), d.month)}${inp("rate", t("p_rate"), d.rate)}${inp("years", t("p_years"), d.years)}</div><div class="ft-res" id="r"></div><div id="ch"></div>`);
    const draw = () => {
      const r = num(d.rate) / 1200, Y = Math.min(60, Math.round(num(d.years))); let bal = num(d.start), put = bal; const pts = [bal];
      for (let m = 1; m <= Y * 12; m++) { bal = bal * (1 + r) + num(d.month); put += num(d.month); if (m % 12 === 0) pts.push(bal); }
      b.querySelector("#r").innerHTML = box(t("p_res"), fmt(bal)) + box(t("p_put"), fmt(put)) + box(t("p_earn"), fmt(bal - put));
      const mx = Math.max(...pts, 1), w = 100 / Math.max(pts.length, 1);
      b.querySelector("#ch").innerHTML = pts.length > 1 ? `<svg viewBox="0 0 100 40" preserveAspectRatio="none" style="width:100%;height:140px;margin-top:12px">${pts.map((p, i) => `<rect x="${i * w + w * .15}" y="${40 - p / mx * 38}" width="${w * .7}" height="${p / mx * 38}" rx="0.6" fill="var(--gold2)" opacity="${.45 + .55 * i / pts.length}"></rect>`).join("")}</svg>` : "";
    };
    bindInputs(b, d, () => { draw(); save("compound", d, b); }); draw();
  };

  TOOLS.goal = async el => {
    const d = Object.assign({ goal:"", have:"", term:"" }, await load("goal"));
    const b = shell(el, t("g_title"), `<div class="ft-grid">${inp("goal", t("g_goal"), d.goal)}${inp("have", t("g_have"), d.have)}${inp("term", t("g_term"), d.term)}</div><div class="ft-res" id="r"></div>`);
    const draw = () => { const n = num(d.term), need = Math.max(0, num(d.goal) - num(d.have)); const pct = num(d.goal) ? Math.min(100, num(d.have) / num(d.goal) * 100) : 0;
      b.querySelector("#r").innerHTML = box(t("g_need"), n ? fmt(need / n) : "—") + box(t("d_progress"), Math.round(pct) + "%", `<div class="ft-bar"><i style="width:${pct}%"></i></div>`); };
    bindInputs(b, d, () => { draw(); save("goal", d, b); }); draw();
  };

  TOOLS.price = async el => {
    const d = Object.assign({ costs:"", want:"", hours:"", tax:"" }, await load("price"));
    const b = shell(el, t("v_title"), `<div class="ft-grid">${inp("costs", t("v_costs"), d.costs)}${inp("want", t("v_want"), d.want)}${inp("hours", t("v_hours"), d.hours)}${inp("tax", t("v_tax"), d.tax)}</div><div class="ft-res" id="r"></div>`);
    const draw = () => { const h = num(d.hours), tax = Math.min(90, num(d.tax)) / 100; const v = h ? (num(d.costs) + num(d.want)) / (1 - tax) / h : NaN; b.querySelector("#r").innerHTML = box(t("v_res"), fmt(v)); };
    bindInputs(b, d, () => { draw(); save("price", d, b); }); draw();
  };

  TOOLS.breakeven = async el => {
    const d = Object.assign({ fixed:"", price:"", v:"" }, await load("breakeven"));
    const b = shell(el, t("e_title"), `<div class="ft-grid">${inp("fixed", t("e_fixed"), d.fixed)}${inp("price", t("e_price"), d.price)}${inp("v", t("e_var"), d.v)}</div><div class="ft-res" id="r"></div>`);
    const draw = () => { const m = num(d.price) - num(d.v); b.querySelector("#r").innerHTML = num(d.price) ? (m > 0 ? box(t("e_res"), fmt(Math.ceil(num(d.fixed) / m), false)) : `<div class="ft-hint ft-warn">${t("e_no")}</div>`) : ""; };
    bindInputs(b, d, () => { draw(); save("breakeven", d, b); }); draw();
  };

  TOOLS.jars = async el => {
    const d = Object.assign({ income:"" }, await load("jars"));
    const J = [["j_nec",55],["j_ffa",10],["j_edu",10],["j_ltss",10],["j_play",10],["j_give",5]];
    const b = shell(el, t("j_title"), `<div class="ft-grid">${inp("income", t("income"), d.income)}</div><div class="ft-res" id="r"></div>`);
    const draw = () => { const I = num(d.income); b.querySelector("#r").innerHTML = J.map(j => box(`${t(j[0])} · ${j[1]}%`, fmt(I * j[1] / 100), `<div class="ft-bar"><i style="width:${j[1]}%"></i></div>`)).join(""); };
    bindInputs(b, d, () => { draw(); save("jars", d, b); }); draw();
  };

  TOOLS.nospend = async el => {
    const d = Object.assign({ days:[] }, await load("nospend"));
    const b = shell(el, t("n_title"), `<div class="ft-hint" style="margin-top:0">${t("n_hint")}</div><div class="ft-days" id="dd"></div><div id="pg"></div>`);
    const draw = () => {
      b.querySelector("#dd").innerHTML = Array.from({ length:30 }, (_, i) => `<button class="${d.days[i] ? "on" : ""}" data-i="${i}">${i + 1}</button>`).join("");
      const n = d.days.filter(Boolean).length; b.querySelector("#pg").innerHTML = `<div class="ft-hint">${t("n_days")}: ${n} / 30</div><div class="ft-bar"><i style="width:${n / 30 * 100}%"></i></div>`;
      b.querySelectorAll("[data-i]").forEach(x => x.onclick = () => { d.days[+x.dataset.i] = !d.days[+x.dataset.i]; draw(); save("nospend", d, b); });
    };
    draw();
  };

  /* ---------- подключение ---------- */
  function mountAll(root){
    css();
    (root || document).querySelectorAll("[data-tool]").forEach(el => { const f = TOOLS[el.dataset.tool]; if (f) f(el).catch(e => { console.error(e); el.innerHTML = ""; }); });
  }
  window.FinTools = { mountAll, list:Object.keys(TOOLS), setContext(f){ ctx = f; } };
})();
