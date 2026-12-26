/* ============ НАСТРОЙКИ ============ */
const START = new Date(2025, 0, 11); // 11 января 2025
const ANNIVERSARY = new Date(2027, 0, 11); // когда откроется письмо

// Принимаются любые варианты: 11.01.2025, 11012025, 11 01 25 и т.д.
const PASSWORDS = ["11012025", "110125"];

const WRONG = [
  "Серьёзно? Ты забыл? 😳",
  "Ммм, нет. Подумай ещё 🤨",
  "Эта дата точно есть в твоём телефоне 📅",
  "Я записала, что ты ошибся. В блокнотик 📝",
  "Подсказка: январь. Остальное сам 😏",
];

/* ============ СОДЕРЖИМОЕ ПРЕДМЕТОВ ============
   Фото, видео и аудио лежат в корне репозитория, добавляем так:
   { type: "img",   src: "foto1.jpg",  caption: "Подпись" }
   { type: "video", src: "video1.mp4", caption: "Подпись" }
   { type: "audio", src: "golos1.mp3", caption: "Подпись" }
   { type: "text",  caption: "Просто текст" }
*/
const SECTIONS = {
  bored: {
    title: "Воспаминания",
    text: "Просто забавные моменты 😁",
    media: [
      { type: "video", src: "video2.mp4", caption: "Словила момент)))" },
      { type: "img", src: "foto6.jpg", caption: "Уебнись)" },
      { type: "video", src: "video6.mp4", caption: "Блатной 😎" },
      { type: "video", src: "video7.mp4", caption: "🙈❤️" },
    ],
  },
  motivation: {
    title: "Для мотивации",
    text: "Знаешь, просто хотела напомнить одну важную вещь: я очень ценю всё, что ты делаешь, и бесконечно тобой горжусь. Для меня ты — настоящая опора. Даже если сейчас непросто и кажется, что всё движется медленно, не сомневайся в себе. У тебя всё получится, пусть и не прямо сегодня. Ты уже не раз доказывал, что способен справиться с самым сложным — справишься и сейчас. Я всегда в тебя верю и всегда на твоей стороне, что бы ни случилось",
    media: [{ type: "video", src: "video1.mp4", caption: "Ты у меня качок)" }],
  },
  sleep: {
    title: "Если не спится",
    text: "Закрывай глазки , слушай эту мелодию и представь что я рядом)",
    media: [{ type: "audio", src: "golos1.mp3", caption: "Может так уснешь хихик" }],
  },
  door: {
    title: "Если мы поссорились",
    text: "Ты знаешь , я всё равно очень тебя люблю и ценю, даже когда мы злимся друг на друга. Не хочу, чтобы обиды делали нас чужими. Давай успокоимся , не будем сейчас делать поспешных выводов — у нас всё наладится, пусть и не в эту секунду.",
    media: [
      { type: "video", src: "video3.mp4", caption: "Теперь ты так можешь кататься на пассажирском)" },
      { type: "video", src: "video4.mp4", caption: "Надо меньше ссориться , что бы таких моментов было больше" },
      { type: "video", src: "video5.mp4", caption: "Ты как всегда 😂" },
      { type: "img", src: "foto8.jpg", caption: "Видишь какие мы милашки,как можно со мной ссориться 🙈" },
    ],
  },
  angry: {
    title: "Если злишься",
    text: "Выдохни. Вот тебе кактус, он злится вместе с тобой 🌵 Что бы разрядить обстановку вот тебе твои смешные фотки , ну может и мои )",
    media: [
      { type: "img", src: "foto1.jpg", caption: "Такой красавчик)" },
      { type: "img", src: "foto2.jpg", caption: "Как будто что то замышляешь" },
      { type: "img", src: "foto3.jpg", caption: "А это ты меня в крысу сфоткал)" },
      { type: "img", src: "foto4.jpg", caption: "Сначала ковыряешься в носу , а потом в меня кидаешься" },
      { type: "img", src: "foto5.jpg", caption: "Свинюшка 🐽" },
      { type: "img", src: "foto6.jpg", caption: "Уебнись)" },
    ],
  },
  miss: {
    title: "Если скучаешь по мне",
    text: "Я тоже. Включай)",
    media: [
      { type: "audio", src: "golos2.m4a", caption: "Какая то частичка меня рядом 💋" },
      { type: "img", src: "foto7.jpg", caption: "Это тебе виртуальный поцелуйчик)" },
    ],
  },
  history: {
    title: "Наша история",
    text: "С чего всё началось и что было дальше.",
    media: [
      { type: "text", caption: "11 января 2025: начало. Добавь сюда фото и подпись." },
      { type: "text", caption: "Первое свидание, поездки, важные дни: добавляй по порядку." },
    ],
  },
  games: {
    title: "Что делаем сегодня?",
    text: "Не можем решить? Пусть решит судьба.",
    random: {
      button: "Крутить колесо",
      list: ["Смотрим фильм 🎬", "Идём гулять 🌳", "Массаж (по очереди) 💆", "Играем во что-нибудь 🎮", "Готовим вместе 🍳", "Просто обнимаемся весь вечер 🫂", "Занимаемся йогой)"],
    },
  },
  love: {
    title: "Почему я тебя люблю",
    text: "Причин много, вот одна из них",
    random: {
      button: "Показать причину",
      list: ["Рядом с тобой спокойно", "За тобой - как за каменной стеной ", "Ты самый трудолюбивый ", "У тебя очень красивые глазки  ", " Ты тупо , но смешно шутишь )", "Когда мне нужна помощь ты никогда не откажешь  ", "Ты покупаешь мне сладости ) ", " За твой БОЛЬШОЙ внутренний мир"],
    },
  },
};

const SECRET = {
  title: "Ты нашёл секрет 🤫",
  text: "Пять раз нажал на луну, внимательный)  Ну вот тебе секретик : у тебя классная попка ❤️",
};

/* ============ ПАРОЛЬ ============ */
const $ = (id) => document.getElementById(id);
let wrongCount = 0;

function tryEnter() {
  const digits = $("pass").value.replace(/\D/g, "");
  if (PASSWORDS.includes(digits)) {
    burst = true;
    $("gate").classList.add("leaving");
    setTimeout(() => {
      $("gate").hidden = true;
      $("app").hidden = false;
      burst = false;
    }, 800);
  } else {
    $("error").textContent = WRONG[wrongCount++ % WRONG.length];
    const f = $("field");
    f.classList.remove("shake");
    void f.offsetWidth;
    f.classList.add("shake");
  }
}
$("enter").onclick = tryEnter;
$("pass").addEventListener("keydown", (e) => e.key === "Enter" && tryEnter());

/* ============ СЧЁТЧИК ============ */
function tick() {
  const s = Math.floor((Date.now() - START) / 1000);
  const d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60;
  $("counter").textContent = `Мы вместе уже ${d} дн. ${h} ч. ${m} мин. ${s % 60} сек. ❤️`;
}
tick();
setInterval(tick, 1000);

/* ============ ОКНО ПРЕДМЕТА ============ */
function openPanel(data) {
  $("p-title").textContent = data.title;
  $("p-text").textContent = data.text || "";
  const rnd = $("p-random");
  rnd.hidden = !data.random;
  $("p-result").textContent = "";
  if (data.random) {
    $("p-btn").textContent = data.random.button;
    $("p-btn").onclick = () => {
      const l = data.random.list;
      $("p-result").textContent = l[Math.floor(Math.random() * l.length)];
    };
  }
  const box = $("p-media");
  box.innerHTML = "";
  (data.media || []).forEach((m) => {
    const fig = document.createElement("figure");
    if (m.type === "img") {
      const i = document.createElement("img");
      i.src = m.src; i.alt = m.caption || "";
      fig.append(i);
    } else if (m.type === "video") {
      const v = document.createElement("video");
      v.src = m.src; v.controls = true; v.playsInline = true;
      fig.append(v);
    } else if (m.type === "audio") {
      const a = document.createElement("audio");
      a.src = m.src; a.controls = true;
      fig.append(a);
    }
    if (m.caption) {
      const c = document.createElement("figcaption");
      c.textContent = m.caption;
      fig.append(c);
    }
    box.append(fig);
  });
  $("panel").hidden = false;
}
const closePanel = () => {
  $("panel").hidden = true;
  $("p-media").innerHTML = "";
};
$("close").onclick = closePanel;
$("panel").addEventListener("click", (e) => e.target.id === "panel" && closePanel());
document.addEventListener("keydown", (e) => e.key === "Escape" && closePanel());

document.querySelectorAll(".obj").forEach((b) => {
  b.onclick = () => {
    if (b.dataset.id === "letter") {
      if (Date.now() < ANNIVERSARY) {
        const left = Math.ceil((ANNIVERSARY - Date.now()) / 86400000);
        return openPanel({ title: "🔒 Пока закрыто", text: `Письмо откроется 11 января 2027. Осталось дней: ${left}. Терпение,малыш 💋` });
      }
      return openPanel({ title: "С годовщиной! 💌", text: `Сегодня нам два года , а такое ощущение что мы всю жизнь вместе . Я очень надеюсь что мы все еще вместе , а то у нас последнее время все не сладко , на момент когда я пишу это письмо мы вообще практически не общаемся хпхп , но я хочу верить что это просто такой период и мы его , может и с трудом , но пройдем , и дальше у нас все будет хорошо , мы будем вместе и ты наконец то прекратишь выдерживать эту тупую дистанцию )
За эти два года произошло много чего , и хорошего и не очень , но одно неизменно , я все так же тебя люблю . Я много раз представляла как бы все было если бы у нас все таки получилось ) как мы живем вместе , вместе работаем , вместе занимаемся собой , я помню как ты хотел вместе тренироваться , говорил научишь меня подтягиватся ) как мы вместе украшаем дом к праздникам , вместе наряжаем елочку , может и двор тоже ) вешаем гирлянды и еще много других моментов ...
Я бы очень хотела что бы это была наша не последняя годовщина , что бы их было еще очень очень много , что бы мы до старости были вместе 😂 я представляю какой ты будешь суровый дед хпхп 
Представь , мы с тобой на старости лет переехали жить куда то в лес , у нас там домик , большой зал с камином , уютный большой диванчик , на улице большой гараж , где у тебя все необходимое и ты до сих пор ебешься там со своей бэхой пххпхп И вот приезжают к нам в гости внуки , ты с мальчиком пойдешь на охоту в лес , а я с девочкой буду пирожки жарить . Не знаю где я пропустила момент где у нас появились дети , но не суть , ты понял 😂 
Ладненько , я тебя прадва сильно люблю , надеюсь у нас с тобой все наладилось , все хорошо , и мы еще много много раз будем прздновать наши годовщины , а потом в старости вспоминать как я в 20 лет тебе сайты делала пхпхпхп ❤️` });
    }
    openPanel(SECTIONS[b.dataset.id]);
  };
});

// Пасхалка: 5 нажатий на луну
let moonClicks = 0;
$("moon").onclick = () => {
  if (++moonClicks === 5) { moonClicks = 0; openPanel(SECRET); }
};

/* ============ ПАДАЮЩИЕ СЕРДЕЧКИ И ЛЕПЕСТКИ ============ */
const cv = $("petals"), ctx = cv.getContext("2d");
let W, H, burst = false;
const resize = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
resize();
addEventListener("resize", resize);

const COLORS = ["#ff8fab", "#ff5d8f", "#ffc2d1", "#ffb86b", "#e0aaff"];
const rand = (a, b) => a + Math.random() * (b - a);
const make = (y) => ({
  x: rand(0, W), y: y ?? rand(-H, 0), s: rand(8, 20), vy: rand(.6, 1.8), sway: rand(0, 6.28),
  rot: rand(0, 6.28), vr: rand(-.03, .03), heart: Math.random() < .35, c: COLORS[Math.floor(rand(0, COLORS.length))],
});
const count = innerWidth < 640 ? 35 : 70;
const items = Array.from({ length: count }, () => make());
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

function draw() {
  ctx.clearRect(0, 0, W, H);
  for (const p of items) {
    p.y += p.vy * (burst ? 5 : 1);
    p.sway += .02;
    p.x += Math.sin(p.sway) * .8 + (burst ? Math.sin(p.rot) * 4 : 0);
    p.rot += p.vr;
    if (p.y > H + 30) Object.assign(p, make(-20));
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.c;
    ctx.globalAlpha = .85;
    if (p.heart) {
      ctx.font = `${p.s * 1.4}px sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("♥", 0, 0);
    } else {
      ctx.beginPath();
      ctx.ellipse(0, 0, p.s * .5, p.s * .9, 0, 0, 6.28);
      ctx.fill();
    }
    ctx.restore();
  }
  if (!calm) requestAnimationFrame(draw);
}
draw();
