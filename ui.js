// Функции интерфейса: создание карточек и отрисовка списка

// Экранирование не требуется — используем textContent
function formatPrice(value) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(value);
}

// Создание карточки одного товара
export function createCard(product) {
  const card = document.createElement('article');
  card.className = 'card';

  const title = document.createElement('h2');
  title.className = 'card-title';
  title.textContent = product.title;

  const category = document.createElement('span');
  category.className = 'card-category';
  category.textContent = product.category;

  const price = document.createElement('p');
  price.className = 'card-price';
  price.textContent = formatPrice(product.price);

  card.append(title, category, price);
  return card;
}

// Отрисовка всего каталога и пустого состояния
export function renderCatalog(container, emptyEl, products) {
  container.textContent = '';

  products.forEach((product) => {
    container.appendChild(createCard(product));
  });

  emptyEl.classList.toggle('hidden', products.length > 0);
}

// Заполнение селекта категорий
export function renderCategories(selectEl, categories) {
  const first = selectEl.querySelector('option[value="all"]');
  selectEl.textContent = '';
  if (first) selectEl.appendChild(first);

  categories.forEach((cat) => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    selectEl.appendChild(option);
  });
}