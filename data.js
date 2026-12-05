// Данные каталога: массив товаров
export const products = [
  { id: 1,  title: 'Смартфон Galaxy S23',      category: 'Электроника', price: 79990 },
  { id: 2,  title: 'Ноутбук MacBook Air M2',   category: 'Электроника', price: 129990 },
  { id: 3,  title: 'Наушники AirPods Pro',     category: 'Электроника', price: 24990 },
  { id: 4,  title: 'Кофеварка DeLonghi',       category: 'Бытовая техника', price: 15990 },
  { id: 5,  title: 'Пылесос Dyson V15',        category: 'Бытовая техника', price: 59990 },
  { id: 6,  title: 'Кресло офисное Ergo',      category: 'Мебель', price: 18990 },
  { id: 7,  title: 'Стол письменный дубовый',  category: 'Мебель', price: 24990 },
  { id: 8,  title: 'Книга «Чистый код»',       category: 'Книги', price: 1990 },
  { id: 9,  title: 'Книга «JavaScript: The Good Parts»', category: 'Книги', price: 2490 },
  { id: 10, title: 'Рюкзак городской',         category: 'Аксессуары', price: 4990 },
];

// Уникальные категории для селекта (без «Все» — оно в HTML)
export function getCategories(items) {
  return [...new Set(items.map((p) => p.category))].sort();
}