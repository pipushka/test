const FLAG_PLACEHOLDER = "assets/флажок1.png";


/* ============================================================
   ДАННЫЕ ФЛАЖКОВ
   ============================================================ */

const FLAG_DATA = [
  {
    id: "flag-1",
    name: "Погибший, но вознёсшийся вопреки ",
    src: FLAG_PLACEHOLDER,
    description: "Инь замечает облако странно знакомой формы и Ян поднимает взор след за ней. Несмотря на хрупкость надежды, она пленяет: это он, у него получилось! Несмотря на усталость, даже ночью упорные лапы продолжали прокладывать путь к общей цели. В тот час ожил закон: настоящая удача — иметь рядом столь крепкую опору.",
    obtain: [
      ["Сомята", "Вера", "Безопасность", "Активность"],
      ["Сомята", "Вера", "Активность", "Творчество"],
      ["Лягушата", "Вера", "Активность", "Безопасность"],
      ["Лягушата", "Вера", "Ресурсы", "Активность"],
      ["Выдрята", "Хитрость", "Творчество", "Активность"],
      ["Выдрята", "Вера", "Безопасность", "Активность"]
    ]
  },

  {
    id: "flag-2",
    name: "Скрывающий искренность в пучинах глубин",
    src: FLAG_PLACEHOLDER,
    description: "аписанька",
    obtain: [
      ["Сомята", "Хитрость", "Безопасность", "Ресурсы"],
      ["Сомята", "Хитрость", "Безопасность", "Творчество"],
      ["Выдрята", "Вера", "Безопасность", "Детство"],
      ["Лягушата", "Хитрость", "Безопасность", "Детство"],
      ["Лягушата", "Хитрость", "Активность", "Творчество"],
      ["Лягушата", "Сила", "Безопасность", "Детство"]
    ]
  },

  {
    id: "flag-3",
    name: "Одаряющий надеждой, что поглощает души",
    src: FLAG_PLACEHOLDER,
    description: "аписанька",
    obtain: [
      ["Сомята", "Вера", "Ресурсы", "Активность"],
      ["Лягушата", "Хитрость", "Детство", "Творчество"],
      ["Лягушата", "Вера", "Ресурсы", "Творчество"],
      ["Лягушата", "Вера", "Активность", "Творчество"],
      ["Выдрята", "Хитрость", "Ресурсы", "Детство"],
      ["Выдрята", "Сила", "Активность", "Детство"]
    ]
  },

  {
    id: "flag-4",
    name: "Танцующий на острие незыблемых чувств",
    src: FLAG_PLACEHOLDER,
    description: "аписанька",
    obtain: [
      ["Сомята", "Хитрость", "Безопасность", "Активность"],
      ["Сомята", "Сила", "Ресурсы", "Активность"],
      ["Лягушата", "Хитрость", "Безопасность", "Творчество"],
      ["Выдрята", "Хитрость", "Детство", "Творчество"],
      ["Выдрята", "Сила", "Безопасность", "Детство"],
      ["Выдрята", "Вера", "Ресурсы", "Активность"]
    ]
  },

  {
    id: "flag-5",
    name: "Знающий истинную тяжесть ответственности",
    src: FLAG_PLACEHOLDER,
    description: "аписанька",
    obtain: [
      ["Сомята", "Сила", "Безопасность", "Ресурсы"],
      ["Сомята", "Сила", "Безопасность", "Творчество"],
      ["Лягушата", "Вера", "Детство", "Творчество"],
      ["Выдрята", "Хитрость", "Безопасность", "Ресурсы"],
      ["Выдрята", "Сила", "Безопасность", "Активность"],
      ["Выдрята", "Вера", "Ресурсы", "Детство"]
    ]
  },

  {
    id: "flag-6",
    name: "Откинувший путы, да чтящий истоки",
    src: FLAG_PLACEHOLDER,
    description: "аписанька",
    obtain: [
      ["Сомята", "Хитрость", "Ресурсы", "Творчество"],
      ["Сомята", "Сила", "Ресурсы", "Детство"],
      ["Сомята", "Вера", "Безопасность", "Ресурсы"],
      ["Сомята", "Вера", "Активность", "Детство"],
      ["Лягушата", "Хитрость", "Безопасность", "Ресурсы"],
      ["Выдрята", "Сила", "Детство", "Творчество"]
    ]
  },

  {
    id: "flag-7",
    name: "Жаждущий перекроить судьбы наперекор опасности",
    src: FLAG_PLACEHOLDER,
    description: "АПИСАНЬКА",
    obtain: [
      ["Сомята", "Сила", "Безопасность", "Активность"],
      ["Лягушата", "Хитрость", "Безопасность", "Активность"],
      ["Лягушата", "Хитрость", "Активность", "Детство"],
      ["Выдрята", "Хитрость", "Ресурсы", "Творчество"],
      ["Выдрята", "Сила", "Безопасность", "Творчество"],
      ["Сомята", "Вера", "Безопасность", "Детство"]
    ]
  },

  {
    id: "flag-8",
    name: "Смотрящий на сердцевину сквозь обманчивую красоту",
    src: FLAG_PLACEHOLDER,
    description: "аписанька",
    obtain: [
      ["Сомята", "Хитрость", "Ресурсы", "Активность"],
      ["Сомята", "Сила", "Безопасность", "Детство"],
      ["Лягушата", "Хитрость", "Ресурсы", "Активность"],
      ["Лягушата", "Вера", "Безопасность", "Детство"],
      ["Лягушата", "Вера", "Активность", "Детство"],
      ["Выдрята", "Хитрость", "Безопасность", "Творчество"]
    ]
  },

  {
    id: "flag-9",
    name: "Несущий свет тем, кто сбился с пути",
    src: FLAG_PLACEHOLDER,
    description: "аписанька",
    obtain: [
      ["Сомята", "Сила", "Активность", "Детство"],
      ["Сомята", "Вера", "Безопасность", "Творчество"],
      ["Лягушата", "Хитрость", "Ресурсы", "Детство"],
      ["Лягушата", "Сила", "Безопасность", "Активность"],
      ["Выдрята", "Сила", "Ресурсы", "Творчество"],
      ["Выдрята", "Вера", "Активность", "Творчество"]
    ]
  },

  {
    id: "flag-10",
    name: "Хранящий покой мимолётного счастья",
    src: FLAG_PLACEHOLDER,
    description: "аписанька",
    obtain: [
      ["Сомята", "Хитрость", "Активность", "Детство"],
      ["Сомята", "Сила", "Детство", "Творчество"],
      ["Сомята", "Вера", "Ресурсы", "Творчество"],
      ["Сомята", "Вера", "Детство", "Творчество"],
      ["Лягушата", "Сила", "Ресурсы", "Активность"],
      ["Лягушата", "Вера", "Ресурсы", "Детство"]
    ]
  },

  {
    id: "flag-11",
    name: "Играющийся с блеском в каплях росы ",
    src: FLAG_PLACEHOLDER,
    description: "аписанька",
    obtain: [
      ["Сомята", "Хитрость", "Активность", "Творчество"],
      ["Лягушата", "Сила", "Ресурсы", "Творчество"],
      ["Лягушата", "Сила", "Активность", "Детство"],
      ["Выдрята", "Сила", "Безопасность", "Ресурсы"],
      ["Выдрята", "Вера", "Безопасность", "Творчество"]
    ]
  },

  {
    id: "flag-12",
    name: "Видящий больше, чем позволяют глаза",
    src: FLAG_PLACEHOLDER,
    description: "аписанька",
    obtain: [
      ["Сомята", "Хитрость", "Детство", "Творчество"],
      ["Лягушата", "Сила", "Безопасность", "Ресурсы"],
      ["Выдрята", "Хитрость", "Ресурсы", "Активность"],
      ["Выдрята", "Хитрость", "Активность", "Детство"],
      ["Выдрята", "Вера", "Детство", "Творчество"]
    ]
  },

  {
    id: "flag-13",
    name: "Согревающий лаской ледяные сердца",
    src: FLAG_PLACEHOLDER,
    description: "аписанька",
    obtain: [
      ["Сомята", "Сила", "Активность", "Творчество"],
      ["Лягушата", "Хитрость", "Ресурсы", "Творчество"],
      ["Лягушата", "Сила", "Ресурсы", "Детство"],
      ["Выдрята", "Вера", "Безопасность", "Ресурсы"],
      ["Выдрята", "Вера", "Активность", "Детство"]
    ]
  },

  {
    id: "flag-14",
    name: "Чующий приближение перемен в оттенках небес",
    src: FLAG_PLACEHOLDER,
    description: "аписанька",
    obtain: [
      ["Сомята", "Хитрость", "Ресурсы", "Детство"],
      ["Лягушата", "Сила", "Безопасность", "Творчество"],
      ["Выдрята", "Хитрость", "Безопасность", "Детство"],
      ["Выдрята", "Сила", "Ресурсы", "Детство"],
      ["Выдрята", "Вера", "Ресурсы", "Творчество"]
    ]
  },

  {
    id: "flag-15",
    name: "Пожирающий свет хищным взглядом",
    src: FLAG_PLACEHOLDER,
    description: "аписанька",
    obtain: [
      ["Сомята", "Хитрость", "Безопасность", "Детство"],
      ["Сомята", "Сила", "Ресурсы", "Творчество"],
      ["Сомята", "Вера", "Безопасность", "Детство"],
      ["Лягушата", "Сила", "Активность", "Творчество"],
      ["Выдрята", "Сила", "Ресурсы", "Активность"]
    ]
  },

  {
    id: "flag-16",
    name: "Застывший в воспоминаниях далёкого прошлого",
    src: FLAG_PLACEHOLDER,
    description: "аписанька",
    obtain: [
      ["Лягушата", "Сила", "Детство", "Творчество"],
      ["Лягушата", "Вера", "Безопасность", "Ресурсы"],
      ["Лягушата", "Вера", "Безопасность", "Детство"],
      ["Выдрята", "Хитрость", "Безопасность", "Активность"],
      ["Выдрята", "Сила", "Активность", "Творчество"]
    ]
  }
];


/* ============================================================
   ФЛАЖКИ ЭТАПОВ ЖИЗНИ
   ============================================================ */

const LIFE_FLAG_DATA = {
  child: [
    {
      id: "child-1",
      name: "Лягушата",
      src: "assets/ф1.png",
      description: "Детский флажок. Отражает принадлежность к команде Лягушата."
    },
    {
      id: "child-2",
      name: "Сомята",
      src: "assets/ф2.png",
      description: "Детский флажок. Отражает принадлежность к команде Сомята."
    },
    {
      id: "child-3",
      name: "Выдрята",
      src: "assets/ф3.png",
      description: "Детский флажок. Отражает принадлежность к команде Выдрята."
    }
  ],

  adult: [
    {
      id: "adult-1",
      name: "Находчивость",
      src: "assets/ф4.png",
      description: "Взрослый флажок, отражающий выбранный жизненный путь — Находчивость."
    },
    {
      id: "adult-2",
      name: "Решимость",
      src: "assets/ф5.png",
      description: "Взрослый флажок, отражающий выбранный жизненный путь — Решимость."
    },
    {
      id: "adult-3",
      name: "Вера",
      src: "assets/ф6.png",
      description: "Взрослый флажок, отражающий выбранный жизненный путь — Вера."
    }
  ]
};


/* ============================================================
   ФЛАЖКИ СФЕР ДЕЯТЕЛЬНОСТИ
   ============================================================ */

const SPHERE_FLAG_DATA = [
  {
    id: "sphere-1",
    name: "Безопасность",
    src: "assets/ф7.png",
    description: "Флажок сферы деятельности «Безопасность». Отражает достижения игрока в направлении безопасности племенной жизни."
  },
  {
    id: "sphere-2",
    name: "Творчество",
    src: "assets/ф8.png",
    description: "Флажок сферы деятельности «Творчество». Отражает достижения игрока в творческом направлении племенной жизни."
  },
  {
    id: "sphere-3",
    name: "Ресурсы",
    src: "assets/ф9.png",
    description: "Флажок сферы деятельности «Ресурсы». Отражает достижения игрока в направлении ресурсов."
  },
  {
    id: "sphere-4",
    name: "Активность",
    src: "assets/ф10.png",
    description: "Флажок сферы деятельности «Активность». Отражает достижения игрока в направлении активности."
  },
  {
    id: "sphere-5",
    name: "Детство",
    src: "assets/ф11.png",
    description: "Флажок сферы деятельности «Детство». Отражает достижения игрока в направлении детства."
  }
];


/* ============================================================
   ОТРИСОВКА ДОПОЛНИТЕЛЬНЫХ ФЛАЖКОВ
   ============================================================ */

function renderExtraFlagGroup(containerId, flags, detailsId, type) {
  const container = document.getElementById(containerId);
  const details = document.getElementById(detailsId);

  if (!container || !details) return;

  container.innerHTML = "";

  flags.forEach(flag => {
    const card = document.createElement("article");
    card.className = "extra-flag-card";
    card.dataset.flagId = flag.id;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "extra-flag-button";
    button.setAttribute("aria-label", `Открыть ${flag.name}`);
    button.setAttribute("aria-expanded", "false");

    const image = document.createElement("img");
    image.src = flag.src;
    image.alt = flag.name;
    image.loading = "lazy";

    const name = document.createElement("span");
    name.className = "extra-flag-name";
    name.textContent = flag.name;

    button.appendChild(image);
    button.appendChild(name);

    card.appendChild(button);
    container.appendChild(card);

    button.addEventListener("click", () => {
      const wasSelected = card.classList.contains("is-selected");

  const groups = type === "life"
  ? ["childFlags", "adultFlags"]
  : [containerId];

groups.forEach(groupId => {
  const group = document.getElementById(groupId);

  if (!group) return;

  group.querySelectorAll(".extra-flag-card").forEach(item => {
    item.classList.remove("is-selected");
    item.querySelector("button").setAttribute("aria-expanded", "false");
  });
});

      if (wasSelected) {
        details.classList.remove("is-open");
        return;
      }

      card.classList.add("is-selected");
      button.setAttribute("aria-expanded", "true");

      const nameElement = document.getElementById(
        type === "life" ? "lifeDetailsName" : "sphereDetailsName"
      );

      const imageElement = document.getElementById(
        type === "life" ? "lifeDetailsImage" : "sphereDetailsImage"
      );

      const descriptionElement = document.getElementById(
        type === "life" ? "lifeDetailsDescription" : "sphereDetailsDescription"
      );

      nameElement.textContent = flag.name;
      imageElement.src = flag.src;
      imageElement.alt = flag.name;
      descriptionElement.textContent = flag.description;

      details.classList.add("is-open");
    });
  });
}


/* ============================================================
   ЗАПУСК НОВЫХ БЛОКОВ
   ============================================================ */

function renderLifeFlags() {
  renderExtraFlagGroup(
    "childFlags",
    LIFE_FLAG_DATA.child,
    "lifeFlagDetails",
    "life"
  );

  renderExtraFlagGroup(
    "adultFlags",
    LIFE_FLAG_DATA.adult,
    "lifeFlagDetails",
    "life"
  );
}

function renderSphereFlags() {
  renderExtraFlagGroup(
    "sphereFlags",
    SPHERE_FLAG_DATA,
    "sphereFlagDetails",
    "sphere"
  );
}

/* ============================================================
   НОРМАЛИЗАЦИЯ
   ============================================================ */

const TYPOLOGY_ALIASES = {
  "Детстсво": "Детство"
};


function normalizeWord(value) {

  if (typeof value !== "string") {
    return value;
  }

  const trimmed = value.trim();

  return TYPOLOGY_ALIASES[trimmed] || trimmed;
}


function normalizeFlagData() {

  FLAG_DATA.forEach(flag => {

    flag.obtain = flag.obtain.map(combination => {

      return combination.map(word => {
        return normalizeWord(word);
      });

    });

  });

}


/* ============================================================
   ЭЛЕМЕНТЫ СТРАНИЦЫ
   ============================================================ */

const flagGrid = document.getElementById("flagGrid");
const flagDetails = document.getElementById("flagDetails");

const detailsName = document.getElementById("detailsName");
const detailsImage = document.getElementById("detailsImage");
const detailsDescription = document.getElementById("detailsDescription");
const detailsTableBody = document.getElementById("detailsTableBody");

const wordSelectors = document.getElementById("wordSelectors");
const wordResultButton = document.getElementById("wordResultButton");

const wordResult = document.getElementById("wordResult");
const wordResultName = document.getElementById("wordResultName");
const wordResultImage = document.getElementById("wordResultImage");
const wordResultDescription = document.getElementById("wordResultDescription");


let selectedFlag = null;


/* ============================================================
   РЕЗУЛЬТАТ ИЗНАЧАЛЬНО СКРЫТ
   ============================================================ */

if (wordResultImage) {
  wordResultImage.style.display = "none";
}


/* ============================================================
   СЕТКА ФЛАЖКОВ
   ============================================================ */

function renderFlagGrid() {

  flagGrid.innerHTML = "";


  FLAG_DATA.forEach(flag => {

    const card = document.createElement("article");

    card.className = "flag-card";
    card.dataset.flagId = flag.id;


    const button = document.createElement("button");

    button.type = "button";
    button.className = "flag-button";

    button.setAttribute(
      "aria-label",
      `Открыть ${flag.name}`
    );


    const image = document.createElement("img");

    image.src = flag.src;
    image.alt = flag.name;
    image.loading = "lazy";


    button.appendChild(image);
    card.appendChild(button);

    flagGrid.appendChild(card);


    button.addEventListener("click", () => {

      if (
        selectedFlag &&
        selectedFlag.id === flag.id
      ) {

        selectedFlag = null;

        hideFlagDetails();

        return;
      }


      selectedFlag = flag;

      showFlagDetails(flag);

    });

  });

}


/* ============================================================
   ПОДРОБНОСТИ ФЛАЖКА
   ============================================================ */

function showFlagDetails(flag) {

  detailsName.textContent = flag.name;

  detailsImage.src = flag.src;
  detailsImage.alt = flag.name;

  detailsDescription.textContent =
    flag.description;


  detailsTableBody.innerHTML = "";


  flag.obtain.forEach(row => {

    const tr = document.createElement("tr");


    row.forEach(value => {

      const td = document.createElement("td");

      td.textContent = normalizeWord(value);

      tr.appendChild(td);

    });


    detailsTableBody.appendChild(tr);

  });


  flagDetails.classList.add("is-open");


  document
    .querySelectorAll(".flag-card")
    .forEach(card => {

      card.classList.toggle(
        "is-selected",
        card.dataset.flagId === flag.id
      );

    });

}


function hideFlagDetails() {

  flagDetails.classList.remove("is-open");


  document
    .querySelectorAll(".flag-card")
    .forEach(card => {

      card.classList.remove("is-selected");

    });

}


/* ============================================================
   СОЗДАНИЕ НИЖНИХ СПИСКОВ
   ============================================================ */

function buildWordListsFromFlags() {

  const firstValues = new Set();
  const secondValues = new Set();

  const lastTwoValues = new Set();


  FLAG_DATA.forEach(flag => {

    flag.obtain.forEach(combination => {

      if (
        !Array.isArray(combination) ||
        combination.length < 4
      ) {
        return;
      }


      firstValues.add(
        normalizeWord(combination[0])
      );

      secondValues.add(
        normalizeWord(combination[1])
      );


      lastTwoValues.add(
        normalizeWord(combination[2])
      );

      lastTwoValues.add(
        normalizeWord(combination[3])
      );

    });

  });


  return [

    {
      title: "Детский",
      values: [...firstValues]
    },

    {
      title: "Взрослый",
      values: [...secondValues]
    },

    {
      title: "Сфера 1",
      values: [...lastTwoValues]
    },

    {
      title: "Сфера 2",
      values: [...lastTwoValues]
    }

  ];

}


/* ============================================================
   НИЖНИЕ СПИСКИ
   ============================================================ */

function renderWordSelectors() {

  wordSelectors.innerHTML = "";


  const wordLists =
    buildWordListsFromFlags();


  wordLists.forEach((list, index) => {

    const wrapper =
      document.createElement("label");

    wrapper.className = "word-select";


    const title =
      document.createElement("span");

    title.textContent =
      list.title;


    const select =
      document.createElement("select");

    select.dataset.index =
      index;


    list.values.forEach(value => {

      const option =
        document.createElement("option");

      option.value =
        value;

      option.textContent =
        value;


      select.appendChild(option);

    });


    wrapper.appendChild(title);
    wrapper.appendChild(select);

    wordSelectors.appendChild(wrapper);

  });

}


/* ============================================================
   ПРОВЕРКА ДВУХ ПОСЛЕДНИХ ЗНАЧЕНИЙ
   ============================================================ */

function lastTwoMatch(
  selectedThird,
  selectedFourth,
  flagThird,
  flagFourth
) {

  const selectedPair = [
    normalizeWord(selectedThird),
    normalizeWord(selectedFourth)
  ].sort();


  const flagPair = [
    normalizeWord(flagThird),
    normalizeWord(flagFourth)
  ].sort();


  return (
    selectedPair[0] === flagPair[0] &&
    selectedPair[1] === flagPair[1]
  );

}


/* ============================================================
   ПОИСК ФЛАЖКА ПО ТИПИРОВАНИЮ
   ============================================================ */

function findFlagByCombination(values) {

  if (
    !Array.isArray(values) ||
    values.length !== 4
  ) {
    return null;
  }


  const firstValue =
    normalizeWord(values[0]);

  const secondValue =
    normalizeWord(values[1]);

  const thirdValue =
    normalizeWord(values[2]);

  const fourthValue =
    normalizeWord(values[3]);


  for (const flag of FLAG_DATA) {

    for (const combination of flag.obtain) {

      if (
        !Array.isArray(combination) ||
        combination.length !== 4
      ) {
        continue;
      }


      const firstMatches =
        normalizeWord(combination[0]) ===
        firstValue;


      const secondMatches =
        normalizeWord(combination[1]) ===
        secondValue;


      if (
        !firstMatches ||
        !secondMatches
      ) {
        continue;
      }


      const lastTwoMatches =
        lastTwoMatch(
          thirdValue,
          fourthValue,
          combination[2],
          combination[3]
        );


      if (lastTwoMatches) {
        return flag;
      }

    }

  }


  return null;

}


/* ============================================================
   ПОКАЗ РЕЗУЛЬТАТА
   ============================================================ */

function showWordResult() {

  const selects =
    [...wordSelectors.querySelectorAll("select")];


  const values =
    selects.map(select => select.value);

  if (values.length !== 4) {
    return;
  }


  const resultFlag =
    findFlagByCombination(values);


  /* ==========================================================
     ФЛАЖОК НЕ НАЙДЕН
     ========================================================== */

  if (!resultFlag) {

    wordResultName.textContent =
      "Флажок не найден";


    wordResultDescription.textContent =
      "Для выбранной комбинации нет флажка.";


    wordResultImage.removeAttribute("src");
    wordResultImage.removeAttribute("alt");

    wordResultImage.style.display =
      "none";


    wordResult.style.textAlign =
      "center";

    wordResultName.style.textAlign =
      "center";

    wordResultDescription.style.textAlign =
      "center";


    wordResult.classList.add("is-open");


    return;
  }


  /* ==========================================================
     ФЛАЖОК НАЙДЕН
     ========================================================== */

  wordResultName.textContent =
    resultFlag.name;


  wordResultImage.src =
    resultFlag.src;


  wordResultImage.alt =
    resultFlag.name;


  wordResultImage.style.display =
    "";


  wordResultDescription.textContent =
    resultFlag.description;

  wordResult.style.textAlign =
    "";

  wordResultName.style.textAlign =
    "";

  wordResultDescription.style.textAlign =
    "";


  wordResult.classList.add("is-open");


}


/* ============================================================
   ИНИЦИАЛИЗАЦИЯ
   ============================================================ */

normalizeFlagData();

renderLifeFlags();
renderSphereFlags();

renderFlagGrid();
renderWordSelectors();

wordResultButton.addEventListener(
  "click",
  showWordResult
);

requestAnimationFrame(() => {
  document.body.classList.add("page-ready");
});
/* ============================================================
   ДОПОЛНИТЕЛЬНЫЕ ФЛАЖКИ: ЭТАПЫ ЖИЗНИ И СФЕРЫ
   ============================================================ */

.extra-flags-section {
  padding: 34px 20px 38px;
  border-bottom: 1px solid var(--line);
}

.extra-section-heading {
  text-align: center;
  margin-bottom: 28px;
}

.extra-section-heading h2 {
  margin: 0 0 9px;
  color: var(--text);
  font-size: clamp(22px, 2.5vw, 29px);
  font-weight: 400;
}

.extra-section-heading p {
  margin: 0;
  color: var(--text-soft);
  font-size: 14px;
  line-height: 1.6;
}

.life-flags-layout {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 34px;
}

.life-flag-group {
  min-width: 0;
  text-align: center;
}

.life-flag-group h3 {
  margin: 0 0 6px;
  color: var(--text);
  font-size: 19px;
  font-weight: 400;
}

.extra-group-caption {
  margin: 0 0 22px;
  color: var(--text-dim);
  font-size: 12px;
}

.extra-flags-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: start;
  gap: 20px;
}

.extra-flag-card {
  min-width: 0;
  position: relative;
  text-align: center;
}

.extra-flag-button {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.extra-flag-button::after {
  content: "";
  position: absolute;
  top: 20%;
  right: 20%;
  bottom: 30%;
  left: 20%;
  background: var(--accent-bright);
  filter: blur(35px);
  opacity: 0;
  z-index: 0;
  transition: opacity 0.25s ease;
}

.extra-flag-button img {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: 145px;
  object-fit: contain;
  transform: scale(1);
  transition: transform 0.2s ease;
}

.extra-flag-name {
  position: relative;
  z-index: 1;
  display: block;
  margin-top: 9px;
  color: var(--text-soft);
  font-size: 13px;
  line-height: 1.4;
  overflow-wrap: anywhere;
  transition: color 0.2s ease;
}

.extra-flag-card:hover .extra-flag-button img,
.extra-flag-card.is-selected .extra-flag-button img {
  transform: scale(1.07);
}

.extra-flag-card:hover .extra-flag-button::after,
.extra-flag-card.is-selected .extra-flag-button::after {
  opacity: 0.8;
}

.extra-flag-card.is-selected .extra-flag-name,
.extra-flag-card:hover .extra-flag-name {
  color: var(--accent-bright);
}

/* СФЕРЫ */

.sphere-section {
  padding-top: 34px;
}

.sphere-flags-grid {
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 24px;
}

/* ОПИСАНИЯ */

.extra-flag-details {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  overflow: hidden;
  transition:
    grid-template-rows 0.4s ease,
    opacity 0.3s ease;
}

.extra-flag-details.is-open {
  grid-template-rows: 1fr;
  opacity: 1;
}

.extra-details-inner {
  min-height: 0;
  overflow: hidden;
  padding: 0 12px;
  text-align: center;
}

.extra-flag-details.is-open .extra-details-inner {
  padding-top: 28px;
}

.extra-details-inner > h3 {
  margin: 0 0 18px;
  color: var(--text);
  font-size: 24px;
  font-weight: 400;
}

.extra-details-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding-bottom: 8px;
}

.extra-details-content img {
  display: block;
  width: 100%;
  max-width: 280px;
  height: 180px;
  object-fit: contain;
}

.extra-details-content p {
  max-width: 760px;
  margin: 0;
  color: var(--text-soft);
  font-size: 15px;
  line-height: 1.7;
  white-space: pre-line;
}

/* АДАПТАЦИЯ */

@media (max-width: 700px) {
  .extra-flags-section {
    padding: 28px 4px 30px;
  }

  .life-flags-layout {
    gap: 12px;
  }

  .life-flag-group h3 {
    font-size: 16px;
  }

  .extra-group-caption {
    min-height: 32px;
    font-size: 10px;
  }

  .extra-flags-grid {
    gap: 8px;
  }

  .extra-flag-button img {
    height: 85px;
  }

  .extra-flag-name {
    font-size: 11px;
    line-height: 1.3;
  }

  .sphere-flags-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    row-gap: 22px;
  }

  .extra-details-inner {
    padding-inline: 4px;
  }

  .extra-flag-details.is-open .extra-details-inner {
    padding-top: 22px;
  }

  .extra-details-inner > h3 {
    font-size: 21px;
  }

  .extra-details-content img {
    height: 140px;
  }

  .extra-details-content p {
    font-size: 14px;
    overflow-wrap: anywhere;
  }
}

@media (max-width: 380px) {
  .life-flags-layout {
    gap: 7px;
  }

  .extra-flag-button img {
    height: 72px;
  }

  .extra-flag-name {
    font-size: 10px;
  }

  .sphere-flags-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
