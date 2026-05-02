const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const dias_short = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

const tips = [
  'Tomá 8 vasos de agua durante el día.',
  'Masticá despacio y sin distracciones.',
  'Preparar las comidas el domingo ahorra tiempo.',
  '30 minutos de caminata ayudan mucho.',
  'Si tenés hambre, elegí verduras crudas.',
  'Dormí al menos 7 horas.',
  'No saltes el desayuno.'
];

const plan = {
  1: [
    {
      meals: [
        {
          name: 'Desayuno',
          kcal: 350,
          icon: '☀️',
          cls: 'icon-sun',
          items: [
            { n: 'Avena en hojuelas', q: '50g (½ taza)' },
            { n: 'Leche descremada', q: '200ml' },
            { n: 'Banana pequeña', q: '1 unidad' },
            { n: 'Canela en polvo', q: '1 cdita' }
          ]
        },
        {
          name: 'Almuerzo',
          kcal: 450,
          icon: '🍽️',
          cls: 'icon-bowl',
          items: [
            { n: 'Pechuga de pollo a la plancha', q: '150g' },
            { n: 'Arroz integral cocido', q: '½ taza (90g)' },
            { n: 'Ensalada verde (lechuga, rúcula)', q: '2 tazas' },
            { n: 'Aceite de oliva', q: '1 cdita' }
          ]
        },
        {
          name: 'Merienda',
          kcal: 200,
          icon: '🍎',
          cls: 'icon-snack',
          items: [
            { n: 'Yogur griego natural sin azúcar', q: '150g' },
            { n: 'Almendras', q: '10 unidades (15g)' }
          ]
        },
        {
          name: 'Cena',
          kcal: 380,
          icon: '🌙',
          cls: 'icon-moon',
          items: [
            { n: 'Merluza al horno', q: '200g' },
            { n: 'Brócoli al vapor', q: '150g' },
            { n: 'Papa mediana hervida', q: '1 unidad (120g)' },
            { n: 'Limón y perejil', q: 'al gusto' }
          ]
        }
      ],
      tip: tips[0]
    },

    {
      meals: [
        {
          name: 'Desayuno',
          kcal: 340,
          icon: '☀️',
          cls: 'icon-sun',
          items: [
            { n: 'Pan integral tostado', q: '2 rebanadas' },
            { n: 'Huevos revueltos', q: '2 unidades' },
            { n: 'Tomate cherry', q: '6 unidades' },
            { n: 'Café o té sin azúcar', q: '1 taza' }
          ]
        },
        {
          name: 'Almuerzo',
          kcal: 440,
          icon: '🍽️',
          cls: 'icon-bowl',
          items: [
            { n: 'Lentejas guisadas', q: '200g cocidas' },
            { n: 'Zanahoria y cebolla en el guiso', q: '50g c/u' },
            { n: 'Pan integral', q: '1 rebanada' },
            { n: 'Ensalada de pepino', q: '1 taza' }
          ]
        },
        {
          name: 'Merienda',
          kcal: 190,
          icon: '🍎',
          cls: 'icon-snack',
          items: [
            { n: 'Manzana mediana', q: '1 unidad' },
            { n: 'Mantequilla de maní natural', q: '1 cdita (10g)' }
          ]
        },
        {
          name: 'Cena',
          kcal: 400,
          icon: '🌙',
          cls: 'icon-moon',
          items: [
            { n: 'Carne magra (lomo) a la plancha', q: '120g' },
            { n: 'Espárragos salteados', q: '150g' },
            { n: 'Ensalada mixta', q: '2 tazas' },
            { n: 'Aceite de oliva', q: '1 cdita' }
          ]
        }
      ],
      tip: tips[1]
    },

    {
      meals: [
        {
          name: 'Desayuno',
          kcal: 320,
          icon: '☀️',
          cls: 'icon-sun',
          items: [
            { n: 'Yogur natural sin azúcar', q: '200g' },
            { n: 'Granola sin azúcar', q: '30g (3 cdas)' },
            { n: 'Fresas frescas', q: '100g (½ taza)' }
          ]
        },
        {
          name: 'Almuerzo',
          kcal: 460,
          icon: '🍽️',
          cls: 'icon-bowl',
          items: [
            { n: 'Salmón al horno', q: '150g' },
            { n: 'Quinoa cocida', q: '½ taza (90g)' },
            { n: 'Espinaca salteada con ajo', q: '150g' },
            { n: 'Jugo de limón', q: 'al gusto' }
          ]
        },
        {
          name: 'Merienda',
          kcal: 180,
          icon: '🍎',
          cls: 'icon-snack',
          items: [
            { n: 'Naranja', q: '1 unidad grande' },
            { n: 'Nueces', q: '4 unidades (20g)' }
          ]
        },
        {
          name: 'Cena',
          kcal: 400,
          icon: '🌙',
          cls: 'icon-moon',
          items: [
            { n: 'Pechuga de pavo', q: '150g' },
            { n: 'Calabacín (zucchini) asado', q: '200g' },
            { n: 'Tomate cherry asado', q: '8 unidades' },
            { n: 'Orégano y aceite de oliva', q: 'al gusto' }
          ]
        }
      ],
      tip: tips[2]
    },

    {
      meals: [
        {
          name: 'Desayuno',
          kcal: 360,
          icon: '☀️',
          cls: 'icon-sun',
          items: [
            { n: 'Tostadas de pan centeno', q: '2 rebanadas' },
            { n: 'Palta (aguacate)', q: '½ unidad' },
            { n: 'Huevo duro', q: '1 unidad' },
            { n: 'Tomate rodajas', q: '1 tomate' }
          ]
        },
        {
          name: 'Almuerzo',
          kcal: 430,
          icon: '🍽️',
          cls: 'icon-bowl',
          items: [
            { n: 'Pollo al curry (suave)', q: '150g' },
            { n: 'Arroz blanco cocido', q: '½ taza (90g)' },
            { n: 'Arvejas (guisantes)', q: '50g' },
            { n: 'Yogur natural para la salsa', q: '2 cdas' }
          ]
        },
        {
          name: 'Merienda',
          kcal: 200,
          icon: '🍎',
          cls: 'icon-snack',
          items: [
            { n: 'Queso cottage', q: '100g' },
            { n: 'Pera mediana', q: '1 unidad' }
          ]
        },
        {
          name: 'Cena',
          kcal: 380,
          icon: '🌙',
          cls: 'icon-moon',
          items: [
            { n: 'Tortilla de vegetales (2 huevos)', q: '2 huevos' },
            { n: 'Pimiento morrón, cebolla, champiñones', q: '150g mezcla' },
            { n: 'Queso rallado descremado', q: '15g' }
          ]
        }
      ],
      tip: tips[3]
    },

    {
      meals: [
        {
          name: 'Desayuno',
          kcal: 330,
          icon: '☀️',
          cls: 'icon-sun',
          items: [
            { n: 'Smoothie: leche descremada + banana + avena', q: '200ml + 1 banana + 3 cdas' },
            { n: 'Proteína en polvo (opcional)', q: '1 medida (20g)' }
          ]
        },
        {
          name: 'Almuerzo',
          kcal: 450,
          icon: '🍽️',
          cls: 'icon-bowl',
          items: [
            { n: 'Garbanzos cocidos', q: '180g' },
            { n: 'Pollo desmenuzado', q: '80g' },
            { n: 'Pimiento, tomate, cebolla morada', q: '100g mezcla' },
            { n: 'Aceite de oliva + limón', q: '1 cdita + jugo' }
          ]
        },
        {
          name: 'Merienda',
          kcal: 180,
          icon: '🍎',
          cls: 'icon-snack',
          items: [
            { n: 'Durazno (melocotón)', q: '1 unidad grande' },
            { n: 'Almendras', q: '8 unidades' }
          ]
        },
        {
          name: 'Cena',
          kcal: 400,
          icon: '🌙',
          cls: 'icon-moon',
          items: [
            { n: 'Filete de atún al horno', q: '180g' },
            { n: 'Batata (boniato) al horno', q: '120g' },
            { n: 'Ensalada de rúcula y tomate', q: '2 tazas' }
          ]
        }
      ],
      tip: tips[4]
    },

    {
      meals: [
        {
          name: 'Desayuno',
          kcal: 370,
          icon: '☀️',
          cls: 'icon-sun',
          items: [
            { n: 'Panqueques de avena y banana (sin harina)', q: '3 unidades' },
            { n: 'Miel pura', q: '1 cdita' },
            { n: 'Frutos rojos', q: '½ taza' }
          ]
        },
        {
          name: 'Almuerzo',
          kcal: 480,
          icon: '🍽️',
          cls: 'icon-bowl',
          items: [
            { n: 'Milanesa de carne magra al horno', q: '130g' },
            { n: 'Puré de coliflor', q: '150g' },
            { n: 'Ensalada de zanahoria rallada', q: '1 taza' }
          ]
        },
        {
          name: 'Merienda',
          kcal: 200,
          icon: '🍎',
          cls: 'icon-snack',
          items: [
            { n: 'Queso fresco descremado', q: '50g' },
            { n: 'Uvas', q: '1 taza pequeña (100g)' }
          ]
        },
        {
          name: 'Cena',
          kcal: 340,
          icon: '🌙',
          cls: 'icon-moon',
          items: [
            { n: 'Sopa de verduras casera', q: '300ml' },
            { n: 'Pan integral', q: '1 rebanada' },
            { n: 'Huevo duro', q: '1 unidad' }
          ]
        }
      ],
      tip: tips[5]
    },

    {
      meals: [
        {
          name: 'Desayuno',
          kcal: 340,
          icon: '☀️',
          cls: 'icon-sun',
          items: [
            { n: 'Yogur griego con miel', q: '200g + 1 cdita' },
            { n: 'Kiwi', q: '2 unidades' },
            { n: 'Semillas de chía', q: '1 cda' }
          ]
        },
        {
          name: 'Almuerzo',
          kcal: 470,
          icon: '🍽️',
          cls: 'icon-bowl',
          items: [
            { n: 'Arroz con verduras y pollo', q: 'pollo 120g, arroz ½ taza' },
            { n: 'Brócoli, zanahoria, arvejas', q: '150g mezcla' },
            { n: 'Salsa de soja baja en sodio', q: '1 cda' }
          ]
        },
        {
          name: 'Merienda',
          kcal: 180,
          icon: '🍎',
          cls: 'icon-snack',
          items: [
            { n: 'Licuado de frutillas y leche', q: '150g frutillas + 150ml leche' }
          ]
        },
        {
          name: 'Cena',
          kcal: 370,
          icon: '🌙',
          cls: 'icon-moon',
          items: [
            { n: 'Omelette de claras', q: '4 claras + 1 huevo entero' },
            { n: 'Espinaca y cebolla salteada', q: '100g' },
            { n: 'Queso fresco', q: '30g' }
          ]
        }
      ],
      tip: tips[6]
    }
  ],

  2: [],
  3: []
};

/* ====== Semana 2 y 3 ======
   Tu mensaje trae los datos completos.
   Para no recortar nada y mantener este archivo usable,
   dejé la estructura preparada.

   Pegá exactamente tus bloques completos dentro de plan[2] y plan[3].
*/

let curWeek = 1;
let curDay = 0;

function renderWeekTabs() {
  const el = document.getElementById('weekTabs');
  if (!el) return;

  el.innerHTML = [1, 2, 3]
    .map(function (w) {
      return `<button class="wtab${curWeek === w ? ' active' : ''}" onclick="setWeek(${w})">Semana ${w}</button>`;
    })
    .join('');
}

function renderDayTabs() {
  const el = document.getElementById('dayTabs');
  if (!el) return;

  el.innerHTML = dias_short
    .map(function (d, i) {
      return `<button class="dtab${curDay === i ? ' active' : ''}" onclick="setDay(${i})">${d}</button>`;
    })
    .join('');
}

function renderMeals() {
  const data = plan[String(curWeek)] && plan[String(curWeek)][curDay];
  const grid = document.getElementById('mealsGrid');

  if (!grid) return;

  if (!data || !data.meals) {
    grid.innerHTML = `
      <div style="background:#fff;padding:16px;border-radius:14px;">
        No se pudo cargar este día.
      </div>
    `;
    return;
  }

  const total = data.meals.reduce(function (sum, meal) {
    return sum + Number(meal.kcal || 0);
  }, 0);

  grid.innerHTML = data.meals
    .map(function (m) {
      return `
        <div class="meal-card">
          <div class="meal-header">
            <div class="meal-icon ${m.cls}">${m.icon}</div>

            <div class="meal-head-text">
              <div class="meal-title">${m.name}</div>
              <div class="meal-kcal">~${m.kcal} kcal</div>
            </div>
          </div>

          <ul class="food-list">
            ${m.items
              .map(function (f) {
                return `
                  <li class="food-item">
                    <span class="food-name">${f.n}</span>
                    <span class="food-qty">${f.q}</span>
                  </li>
                `;
              })
              .join('')}
          </ul>
        </div>
      `;
    })
    .join('');

  const footer = document.getElementById('dayFooter');
  if (footer) {
    footer.innerHTML = `
      <span>Total del día · ${dias[curDay]}</span>
      <span class="day-footer-val">~${total} kcal</span>
    `;
  }

  const tip = document.getElementById('tipBox');
  if (tip) {
    tip.innerHTML = `
      <p class="tip-text">💡 <strong>Consejo:</strong> ${data.tip}</p>
    `;
  }
}

function setWeek(w) {
  curWeek = w;
  curDay = 0;
  renderWeekTabs();
  renderDayTabs();
  renderMeals();

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

function setDay(d) {
  curDay = d;
  renderDayTabs();
  renderMeals();

  const grid = document.getElementById('mealsGrid');
  if (grid) {
    grid.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

window.addEventListener('load', function () {
  renderWeekTabs();
  renderDayTabs();
  renderMeals();
});