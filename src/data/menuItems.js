// Names, descriptions, prices and photos are retained from the supplied TastyBites ZIP.
// Integer cents keep quantity calculations exact.
export const menuItems = [
  { id: 1, name: 'Classic Burger', description: 'Juicy beef patty with melted cheese and fresh vegetables.', priceCents: 899, category: 'Mains', image: 'images/burger.jpg' },
  { id: 2, name: 'Margherita Pizza', description: 'Thin crust pizza topped with tomato sauce, mozzarella & basil.', priceCents: 1050, category: 'Mains', image: 'images/pizza.jpg' },
  { id: 3, name: 'Caesar Salad', description: 'Crisp romaine lettuce, parmesan cheese & creamy Caesar dressing.', priceCents: 675, category: 'Mains', image: 'images/salad.jpg' },
  { id: 4, name: 'French Fries', description: 'Golden crispy fries with a touch of sea salt.', priceCents: 350, category: 'Sides', image: 'images/fries.jpg' },
  { id: 5, name: 'Chocolate Cake', description: 'Moist chocolate layers topped with rich ganache.', priceCents: 525, category: 'Desserts', image: 'images/cake.jpg' },
  { id: 6, name: 'Fresh Lemonade', description: 'Refreshing lemonade made with freshly squeezed lemons.', priceCents: 299, category: 'Drinks', image: 'images/lemonade.jpg' },
];

export const categories = ['All', 'Mains', 'Sides', 'Desserts', 'Drinks'];
