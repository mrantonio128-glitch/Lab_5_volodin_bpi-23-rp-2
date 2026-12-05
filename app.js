// Главный модуль: состояние, фильтрация, сортировка, обработчики

import { products, getCategories } from './data.js';
import { renderCatalog, renderCategories } from './ui.js';

// DOM
const searchInput   = document.getElementById('search-input');
const categorySelect = document.getElementById('category-select');
const sortSelect    = document.getElementById('sort-select');
const catalogEl     = document.getElementById('catalog');
const emptyEl       = document.getElementById('empty-state');

// Состояние интерфейса
const state = {
  search: '',
  category: 'all',
  sort: 'none',
};

// Применение поиска + фильтра + сортировки к массиву
function getVisibleProducts() {
  let result = products;

  // 1. Поиск по названию без учёта регистра
  const query = state.search.trim().toLowerCase();
  if (query) {
    result = result.filter((p) => p.title.toLowerCase().includes(query));
  }

  // 2. Фильтр по категории
  if (state.category !== 'all') {
    result = result.filter((p) => p.category === state.category);
  }

  // 3. Сортировка по цене (копия массива, чтобы не мутировать исходный)
  if (state.sort === 'asc') {
    result = [...result].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'desc') {
    result = [...result].sort((a, b) => b.price - a.price);
  }

  return result;
}

// Перерисовка
function update() {
  renderCatalog(catalogEl, emptyEl, getVisibleProducts());
}

// Обработчики
searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  update();
});

categorySelect.addEventListener('change', (e) => {
  state.category = e.target.value;
  update();
});

sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  update();
});

// Инициализация
renderCategories(categorySelect, getCategories(products));
update();