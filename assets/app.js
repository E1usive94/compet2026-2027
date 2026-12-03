"use strict";

const main = document.querySelector("main");
const dialog = document.querySelector("#dialog");
const dialogContent = document.querySelector("#dialog-content");
const levels = ["Базовый", "Продвинутый", "Экспертный"];
const profiles = [
  {name: "Экзамены", goal: "Готовить учеников к экзаменам", focus: [3, 4, 9], evidence: ["Диагностическая работа с разбором", "План подготовки к экзамену", "Результаты повторной диагностики"]},
  {name: "Олимпиады", goal: "Готовить учеников к олимпиадам", focus: [10, 11, 12, 13], evidence: ["План выявления способных учеников", "Решения задач муниципального этапа и разбор ошибок", "План работы олимпиадного кружка"]},
  {name: "Проекты и профориентация", goal: "Стать наставником ученических проектов", focus: [0, 7, 8], evidence: ["Паспорт индивидуального или группового проекта", "Критерии защиты проекта", "Отзыв о профориентационном мероприятии"]},
  {name: "Сопровождение учеников", goal: "Помогать ученикам справляться с трудностями в учёбе", focus: [4, 5, 6], evidence: ["План индивидуального сопровождения", "Пример развивающей обратной связи", "Динамика ученика по итогам маршрута"]}
];
const competencies = [
  "Предметная экспертиза", "Проектирование урока", "Методика преподавания",
  "Оценивание и обратная связь", "Анализ результатов обучения", "Индивидуализация обучения",
  "Работа с учебной мотивацией", "Цифровые инструменты", "Проектная деятельность",
  "Подготовка к экзаменам", "Т1 · Выявление способных и одарённых учеников", "Т2 · Решение олимпиадных задач",
  "Т3 · Подготовка сильных учеников", "Т4 · Поддержка олимпиадников при неудачах и перегрузке"
];
const staff = [
  {name: "Анна Сергеевна", subject: "Химия", step: 0, profile: 1, scores: [2, 2, 2, 2, 1, 2, 2, 3, 2, 2, 1, 1, 1, 1]},
  {name: "Михаил Орлов", subject: "Информатика", step: 1, profile: 0, scores: [3, 3, 2, 2, 2, 1, 2, 3, 3, 3, 2, 2, 1, 1]},
  {name: "Елена Волкова", subject: "Математика", step: 2, profile: 1, scores: [3, 3, 3, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 2]},
  {name: "Ирина Белова", subject: "Биология", step: 0, profile: 2, scores: [2, 2, 2, 1, 1, 2, 2, 2, 3, 1, 1, 1, 1, 1]},
  {name: "Павел Романов", subject: "Информатика", step: 1, profile: 2, scores: [3, 2, 2, 2, 2, 2, 1, 3, 3, 2, 2, 2, 2, 1]},
  {name: "Мария Кузнецова", subject: "Биология", step: 1, profile: 3, scores: [2, 2, 3, 3, 2, 3, 3, 2, 2, 2, 1, 1, 1, 1]}
];
const stages = ["Учитель", "Старший учитель", "Ведущий учитель"];
const teacher = staff[0];
const tabs = {
  teacher: [["portfolio", "Портфолио"], ["route", "Маршрут и КПК"], ["attestation", "Аттестация"]],
  director: [["overview", "Обзор команды"], ["team", "Педагоги"], ["profiles", "Профили и ступени"]]
};
const subjects = ["Все предметы", ...new Set(staff.map(person => person.subject))];
let goal = teacher.profile;
const diagnosticResults = new Map();
let assignedCourse = null;
let subject = subjects[0];
let returnFocus = null;

const articles = [
  {id: "teachers", icon: "✦", title: "Педагогам", brief: "Курсы повышения квалификации и методические материалы.", full: "Тестовый раздел каталога. Здесь можно представить программы по школьным предметам, подготовке к экзаменам, работе с олимпиадными задачами и оцениванию. В личном кабинете пример курса привязан к конкретной компетенции и цели учителя."},
  {id: "leaders", icon: "▦", title: "Руководителям школ", brief: "Поддержка школьных команд и развитие педагогов.", full: "Тестовый раздел для руководителей. В кабинете директора видно, как распределены компетенции в школе, где команде нужна поддержка и у каких педагогов есть опыт, которым можно поделиться."},
  {id: "olympiads", icon: "◇", title: "Олимпиады", brief: "Олимпиадная подготовка и работа с талантливыми школьниками.", full: "Тестовый раздел о работе с олимпиадами. Здесь могут появиться календарь, материалы для занятий и информация о подготовке школьников. В демо эта область представлена одним из четырёх профессиональных профилей."},
  {id: "calendar", title: "Календарь методических встреч", brief: "Пример новости о семинарах и встречах для педагогов.", full: "Тестовая публикация. Здесь могут быть программа методической встречи, список участников и материалы для обсуждения. Даты и регистрация в демонстрационной версии не используются."},
  {id: "materials", title: "Материалы для школьных команд", brief: "Пример публикации о диагностике и планировании развития команды.", full: "Тестовая публикация. В разделе можно показать шаблон карты компетенций, пример плана профессионального развития и материалы для обсуждения результатов диагностики внутри школы."}
];

function landing() {
  const tiles = Array.from({length: 9}, () => '<i class="tile"></i>').join("");
  return `<div class="wrap">
    <section class="intro" aria-labelledby="main-title">
      <div class="intro-copy">
        <p class="kicker">Тестовая страница ЦПМ</p>
        <h1 id="main-title">Центр педагогического мастерства</h1>
        <p>Олимпиады, методические материалы и повышение квалификации для педагогов и школьных команд.</p>
        <a class="button accent" href="#areas">Смотреть направления</a>
      </div>
      <div class="hero-art" aria-hidden="true"><div class="hero-grid"></div><div class="tiles">${tiles}</div><span class="hero-label kicker">Педагоги · Школы · Олимпиады</span></div>
    </section>
    <section class="section" id="areas">
      <div class="headline"><div><p class="kicker">Тестовая страница</p><h2>Направления работы</h2></div></div>
      <div class="cards">${articles.slice(0, 3).map(articleCard).join("")}</div>
    </section>
    <section class="section about" id="about">
      <div><p class="kicker">О центре</p><h2>Педагоги и школьные команды</h2></div>
      <div class="subtle">
        <p>Центр педагогического мастерства занимается олимпиадным движением и поддерживает профессиональное развитие педагогов. На тестовой главной собраны примеры разделов, которые может видеть посетитель сайта.</p>
        <p>В личном кабинете учитель может посмотреть свои компетенции, поставить профессиональную цель и подобрать обучение. Руководителю доступны показатели школы и карточки педагогов.</p>
      </div>
    </section>
    <section class="section" id="news">
      <div class="headline"><div><p class="kicker">Тестовая страница</p><h2>Новости и материалы</h2></div></div>
      <div class="profile-grid">${articles.slice(3).map(articleCard).join("")}</div>
    </section>
  </div>`;
}

function articleCard(item) {
  return `<article class="card">${item.icon ? `<span class="card-icon" aria-hidden="true">${item.icon}</span>` : ""}
    <h3>${item.title}</h3><p>${item.brief}</p><a class="text-link" href="#article/${item.id}">Подробнее</a></article>`;
}

function entrance() {
  return `<div class="wrap entry">
    <section class="panel entry-panel" aria-labelledby="entry-title">
      <p class="kicker">Демоверсия</p>
      <h1 id="entry-title">Вход в личный кабинет</h1>
      <p>Выберите, какой кабинет открыть.</p>
      ${roleCards()}
    </section>
  </div>`;
}

function dashboard(role, page, screen) {
  const isTeacher = role === "teacher";
  const nav = tabs[role].map(([slug, label]) => {
    const current = page === slug ? ' aria-current="page"' : "";
    return `<a href="#${role}/${slug}"${current}>${label}</a>`;
  }).join("");
  return `<div class="wrap dashboard">
    <div class="toolbar"><a class="text-link" href="#">К выбору кабинета</a><button class="button secondary" data-choose>Сменить кабинет</button></div>
    <section class="dash-hero">
      <p class="kicker">Личный кабинет · Деморежим</p>
      <h1>${isTeacher ? "Кабинет учителя" : "Кабинет директора"}</h1>
      <p>${isTeacher ? `${teacher.name} · ${teacher.subject} · Школа «Горизонт»` : "Школа «Горизонт» · Обзор педагогической команды"}</p>
    </section>
    <nav class="tabs" aria-label="Разделы кабинета">${nav}</nav>
    ${screen()}
  </div>`;
}

function stat(label, value, note) {
  return `<article class="stat"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`;
}

function meterRows(values, mode, start = 0) {
  return `<div class="metric-list">${values.map((value, index) => {
    const skill = start + index;
    const label = mode === "staff" ? `${value} / 3` : format(value);
    const description = mode === "staff" ? levels[value - 1] : `${format(value)} из 3`;
    const name = mode === "teacher"
      ? `<button data-competency="${skill}">${competencies[skill]}</button>`
      : `<span>${competencies[skill]}</span>`;
    return `<div class="metric">${name}<span class="meter ${value < 2 ? "low" : ""}" aria-hidden="true"><i style="width:${value / 3 * 100}%"></i></span>
      <strong title="${description}">${label}</strong></div>`;
  }).join("")}</div>`;
}

function format(number) {
  return number.toLocaleString("ru-RU", {minimumFractionDigits: 1, maximumFractionDigits: 1});
}

function teacherPortfolio() {
  const profile = profiles[goal];
  return `<div class="stats">
      ${stat("Текущая категория в модели", `${stages[teacher.step]} · ${profiles[teacher.profile].name}`, "Подтверждён базовый уровень Т1–Т4")}
      ${stat("Целевая категория в модели", `${stages[1]} · ${profile.name}`, profile.goal)}
      ${stat("Компетенции на уровне 2–3", teacher.scores.filter(score => score >= 2).length + " из 14", "По демонстрационной карте")}
    </div>
    <div class="columns">
      <div class="panel">
        <div class="panel-head"><h2>Карта компетенций</h2><span class="chip">14 компетенций</span></div>
        <p class="legend">1 — базовый · 2 — продвинутый · 3 — экспертный. Нажмите на компетенцию, чтобы узнать подробнее.</p>
        <h3 class="group-title">Универсальные</h3>${meterRows(teacher.scores.slice(0, 10), "teacher")}
        <h3 class="group-title">Олимпиадные</h3>${meterRows(teacher.scores.slice(10), "teacher", 10)}
      </div>
      <div>
        <section class="panel callout">
          <div class="panel-head"><h2>Профессиональная цель</h2></div>
          <label class="field-label" for="goal">Что вы хотите делать?</label>
          <select id="goal">${profiles.map((item, index) => `<option value="${index}"${index === goal ? " selected" : ""}>${item.goal}</option>`).join("")}</select>
          <a class="button primary" href="#teacher/route">Открыть мой маршрут</a>
        </section>
        <section class="panel">
          <div class="panel-head"><h2>Диагностика</h2></div>
          <p>${diagnosticResults.get(goal) || "Оцените следующий шаг для развития компетенции."}</p>
          <button class="button secondary" data-diagnostic>Пройти пример диагностики</button>
        </section>
        <section class="panel">
          <div class="panel-head"><h2>История развития</h2></div>
          <ul class="plain-list">
            <li>Анна Сергеевна подтвердила базовый уровень олимпиадных компетенций: составила план выявления способных учеников, разобрала задачи муниципального этапа и защитила план кружка.</li>
            <li>Кружок прошёл школьный этап, трое учеников стали призёрами муниципального этапа.</li>
          </ul>
        </section>
      </div>
    </div>`;
}

function teacherRoute() {
  const profile = profiles[goal];
  const focus = [...profile.focus].sort((a, b) => teacher.scores[a] - teacher.scores[b])[0];
  const courses = ["Оценивание и диагностика по математике", "Методика олимпиадной подготовки", "Организация ученических проектов", "Индивидуальные образовательные маршруты"];
  return `<div class="columns">
    <section class="panel">
      <div class="panel-head"><h2>Маршрут развития</h2><span class="chip">${profile.name}</span></div>
      <p>Ближайшая точка роста — <strong>${competencies[focus]}</strong>.</p>
      ${goal === teacher.profile ? "<p>К следующей ступени нужно системно готовить учеников к муниципальному этапу и подтвердить продвинутый уровень по Т1–Т4.</p>" : ""}
      <ol class="steps">
        <li><strong>Диагностика.</strong> Зафиксировать исходный уровень.</li>
        <li><strong>КПК и практика.</strong> Применить инструменты курса в работе с классом.</li>
        <li><strong>Повторная проверка.</strong> Сопоставить результаты до и после практики.</li>
        <li><strong>Подтверждение.</strong> Добавить результаты в доказательную базу.</li>
      </ol>
      <p>Уровень меняется после подтверждения результата диагностики.</p>
      <button class="button secondary" data-diagnostic>Открыть диагностику</button>
    </section>
    <section class="panel callout">
      <div class="panel-head"><h2>Рекомендация КПК</h2><span class="chip">ЦПМ. Учителям</span></div>
      <h3>${courses[goal]}</h3><p>Практическая работа поможет продвинуться к цели «${profile.goal}».</p>
      <button class="button primary" data-course="${goal}" aria-pressed="${assignedCourse === goal}">${assignedCourse === goal ? "Убрать курс из маршрута" : "Добавить курс в маршрут"}</button>
      ${assignedCourse === goal ? '<p class="inline-status" role="status">Курс добавлен в демонстрационный маршрут.</p>' : ""}
    </section>
  </div>`;
}

function teacherAttestation() {
  return `<section class="panel">
    <div class="panel-head"><h2>Проектные ступени</h2></div>
    <p>Готовность к следующей ступени определяется по подтверждённым компетенциям и материалам портфолио. Официальная аттестация проходит отдельно.</p>
    <div class="profile-grid">${profiles.map((profile, index) => {
      const confirmed = profile.focus.filter(skill => teacher.scores[skill] >= 2).length;
      return `<article class="card profile"><h3>${profile.name}</h3>
        <span class="chip${confirmed === profile.focus.length ? " good" : ""}">${confirmed} из ${profile.focus.length} компетенций на уровне 2+</span>
        <p>Целевая ступень · ${stages[1]}</p>
        <button class="button secondary" data-evidence="${index}">Доказательная база</button>
      </article>`;
    }).join("")}</div>
    <p class="legend">Ступени модели · ${stages.join(" / ")}</p>
  </section>`;
}

function filteredTeam() {
  return subject === subjects[0] ? staff : staff.filter(person => person.subject === subject);
}

function subjectField() {
  return `<label class="subject-label" for="subject"><span>Предмет</span><select id="subject">${subjects.map(item => `<option${subject === item ? " selected" : ""}>${item}</option>`).join("")}</select></label>`;
}

function directorOverview() {
  const team = filteredTeam();
  const averages = competencies.map((_, index) => team.reduce((sum, person) => sum + person.scores[index], 0) / team.length);
  const overall = averages.reduce((sum, score) => sum + score, 0) / averages.length;
  const needs = averages.map((value, index) => ({value, index})).filter(item => item.value < 2)
    .sort((a, b) => a.value - b.value);
  const strongest = averages.indexOf(Math.max(...averages));
  return `<div class="toolbar"><h2>Компетенции педагогической команды</h2>${subjectField()}</div>
    <div class="stats">
      ${stat("Средний уровень", format(overall) + " / 3", "По 14 компетенциям")}
      ${stat("Зоны роста", needs.length + " из 14", "Средний уровень ниже 2,0")}
      ${stat("Сильная компетенция", format(averages[strongest]) + " / 3", competencies[strongest])}
    </div>
    <div class="columns">
      <section class="panel">
        <div class="panel-head"><h2>Средние уровни команды</h2></div>
        <p class="legend">1 — базовый · 2 — продвинутый · 3 — экспертный.</p>
        <h3 class="group-title">Универсальные</h3>${meterRows(averages.slice(0, 10), "director")}
        <h3 class="group-title">Олимпиадные</h3>${meterRows(averages.slice(10), "director", 10)}
      </section>
      <section class="panel callout">
        <div class="panel-head"><h2>Приоритеты развития</h2></div>
        ${needs.length ? `<ol class="plain-list">${needs.slice(0, 3).map(item => `<li>${competencies[item.index]} · <strong>${format(item.value)}</strong></li>`).join("")}</ol>` : "<p>В выбранной группе средние уровни по всем компетенциям достигли 2,0.</p>"}
        <a class="button primary" href="#director/team">Посмотреть педагогов</a>
      </section>
    </div>`;
}

function directorTeam() {
  return `<section class="panel">
    <div class="panel-head"><h2>Педагоги школы</h2>${subjectField()}</div>
    <p>Откройте карточку педагога, чтобы посмотреть его уровни по всем компетенциям.</p>
    <div class="table-scroll" tabindex="0" role="region" aria-label="Список педагогов">
      <table>
        <thead><tr><th>Педагог</th><th>Предмет</th><th>Профиль</th><th>Ступень</th><th>Карточка</th></tr></thead>
        <tbody>${filteredTeam().map(person => `<tr><th scope="row">${person.name}</th><td>${person.subject}</td>
          <td>${profiles[person.profile].name}</td><td>${stages[person.step]}</td>
          <td><button class="button secondary" data-staff="${staff.indexOf(person)}" aria-label="Открыть карточку: ${person.name}">Открыть</button></td></tr>`).join("")}</tbody>
      </table>
    </div>
  </section>`;
}

function directorProfiles() {
  const team = filteredTeam();
  return `<section class="panel">
    <div class="panel-head"><h2>Профили и ступени</h2>${subjectField()}</div>
    <div class="profile-grid">${profiles.map((profile, index) => {
      const people = team.filter(person => person.profile === index);
      return `<article class="card profile">
        <h3>${profile.name}</h3>
        <p>Педагогов в профиле · <strong>${people.length}</strong></p>
        <ul class="plain-list">${stages.map((stage, step) => `<li>${stage} · ${people.filter(person => person.step === step).length}</li>`).join("")}</ul>
      </article>`;
    }).join("")}</div>
  </section>`;
}

const screens = {
  teacher: {portfolio: teacherPortfolio, route: teacherRoute, attestation: teacherAttestation},
  director: {overview: directorOverview, team: directorTeam, profiles: directorProfiles}
};

function showDialog(title, body) {
  if (!dialog.open) returnFocus = document.activeElement;
  dialogContent.innerHTML = `<div class="dialog-top"><h2 id="dialog-title">${title}</h2><button class="close" aria-label="Закрыть" data-close>×</button></div>
    <div class="dialog-body">${body}</div>`;
  if (!dialog.open) dialog.showModal();
  dialog.querySelector(".close").focus();
}

function roleCards() {
  return `<div class="role-cards">
    <a class="role-card" href="#teacher/portfolio" data-enter><strong>Я учитель</strong><span>Портфолио, компетенции, маршрут и аттестация</span></a>
    <a class="role-card" href="#director/overview" data-enter><strong>Я директор</strong><span>Компетенции команды, зоны роста и карточки педагогов</span></a>
  </div>`;
}

function render(moveFocus = false) {
  const [role, requestedPage] = location.hash.slice(1).split("/");
  const isPublic = ["site", "about", "areas", "news", "article"].includes(role);
  document.querySelector(".public-nav").hidden = !isPublic;
  document.querySelector(".login").hidden = !isPublic;
  if (Object.hasOwn(screens, role)) {
    const page = Object.hasOwn(screens[role], requestedPage) ? requestedPage : tabs[role][0][0];
    main.innerHTML = dashboard(role, page, screens[role][page]);
    document.title = role === "teacher" ? "Кабинет учителя · ЦПМ" : "Кабинет директора · ЦПМ";
    if (moveFocus) {
      main.focus({preventScroll: true});
      window.scrollTo(0, 0);
    }
    return;
  }
  main.innerHTML = isPublic ? landing() : entrance();
  document.title = "ЦПМ · Демо личного кабинета";
  if (role === "article") {
    const article = articles.find(item => item.id === requestedPage);
    if (article) showDialog(article.title, `<p class="subtle">${article.full}</p>`);
  } else {
    const section = ["about", "areas", "news"].includes(role) && document.getElementById(role);
    if (section) section.scrollIntoView();
    if (moveFocus && !section) {
      main.focus({preventScroll: true});
      window.scrollTo(0, 0);
    }
  }
}

function openDiagnostic() {
  const isOlympiad = goal === teacher.profile;
  const question = isOlympiad
    ? "Как выявить учеников для олимпиадного кружка по химии?"
    : "Средний балл класса вырос, но большинство ошибок всё ещё приходится на один тип задач. Что стоит проверить первым?";
  const answers = isOlympiad
    ? ["Пригласить только учеников с отличными четвертными оценками.", "Предложить классу несколько нестандартных задач и посмотреть, как ученики рассуждают.", "Выбрать тех, кто быстрее всех справляется с типовыми упражнениями."]
    : ["Средний результат класса за весь учебный год.", "Ошибки по этому типу задач и их причины.", "Число выполненных заданий в целом."];
  showDialog("Пример диагностики", `<p>${question}</p>
    <form id="diagnostic-form">
      ${answers.map((answer, index) => `<label class="answer"><input type="radio" name="answer" value="${index}" required> ${answer}</label>`).join("")}
      <button class="button primary" type="submit">Проверить ответ</button>
      <p id="diagnostic-result" class="inline-status" role="status"></p>
    </form>`);
}

document.addEventListener("click", event => {
  const trigger = event.target.closest("button, [data-enter]");
  if (!trigger) return;
  const data = trigger.dataset;
  if (Object.hasOwn(data, "choose")) showDialog("Выберите кабинет", roleCards());
  if (dialog.open && (Object.hasOwn(data, "close") || Object.hasOwn(data, "enter"))) dialog.close();
  if (Object.hasOwn(data, "diagnostic")) openDiagnostic();
  if (Object.hasOwn(data, "course")) {
    const course = Number(data.course);
    assignedCourse = assignedCourse === course ? null : course;
    render();
    main.querySelector("[data-course]")?.focus({preventScroll: true});
  }
  if (Object.hasOwn(data, "competency")) {
    const index = Number(data.competency);
    showDialog(competencies[index], `<p>Текущий уровень · <strong>${levels[teacher.scores[index] - 1]}</strong></p>
      <p class="inline-status subtle">В примере уровень подтверждён диагностикой. Результаты практики можно приложить к портфолио.</p>
      <a class="button secondary inline-status" href="#teacher/route" data-enter>Открыть маршрут</a>`);
  }
  if (Object.hasOwn(data, "evidence")) {
    const profile = profiles[Number(data.evidence)];
    const note = profile === profiles[teacher.profile]
      ? "Анна Сергеевна представила эти материалы, чтобы подтвердить базовую ступень «Учитель · Олимпиады»."
      : "Примеры материалов для портфолио.";
    showDialog(profile.name, `<p>${note}</p>
      <ul class="plain-list">${profile.evidence.map(entry => `<li>${entry}</li>`).join("")}</ul>`);
  }
  if (Object.hasOwn(data, "staff")) {
    const person = staff[Number(data.staff)];
    showDialog(person.name, `<p>${person.subject} · ${profiles[person.profile].name} · ${stages[person.step]}</p>
      <p class="subtle">1 — базовый · 2 — продвинутый · 3 — экспертный</p>${meterRows(person.scores, "staff")}`);
  }
});

document.addEventListener("change", event => {
  if (event.target.id === "goal") goal = Number(event.target.value);
  else if (event.target.id === "subject") subject = event.target.value;
  else return;
  render();
  document.getElementById(event.target.id)?.focus({preventScroll: true});
});

dialog.addEventListener("submit", event => {
  if (event.target.id !== "diagnostic-form") return;
  event.preventDefault();
  const correct = new FormData(event.target).get("answer") === "1";
  diagnosticResults.set(goal, correct ? "Демонстрационное задание выполнено верно." : "Демонстрационное задание пройдено. Можно попробовать ещё раз.");
  const feedback = goal === teacher.profile
    ? ["Попробуйте вариант, который покажет, как ученики рассуждают в новой ситуации.", "Верно. Нестандартные задачи помогают заметить учеников, чьи способности могут быть не видны по оценкам."]
    : ["Проверьте вариант, который помогает найти причину ошибок.", "Верно. Анализ ошибок по типу задания подскажет, что именно нужно отработать."];
  dialog.querySelector("#diagnostic-result").textContent = feedback[Number(correct)];
  render();
});

dialog.addEventListener("close", () => {
  if (location.hash.startsWith("#article/")) {
    const index = articles.findIndex(item => location.hash === `#article/${item.id}`);
    const section = index < 3 ? "areas" : "news";
    history.replaceState(null, "", `#${section}`);
    document.getElementById(section)?.scrollIntoView();
    main.querySelector(`a[href="#article/${articles[index]?.id}"]`)?.focus({preventScroll: true});
  } else if (returnFocus?.isConnected) {
    returnFocus.focus({preventScroll: true});
  }
  returnFocus = null;
});

window.addEventListener("hashchange", () => {
  if (dialog.open) dialog.close();
  render(true);
});

render();
