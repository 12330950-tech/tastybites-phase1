# TastyBites

## Restaurant Ordering Website - Project Phase 1

**Course:** CSCI426 - Advanced Web Programming
**Group members:** Hadi and Darwish

## 1. Abstract

TastyBites is a restaurant ordering website built with React. It lets users browse six dishes, add items to a cart, change quantities, and see the total price. Users can place a demo order and follow its progress through four stages. The website has five pages and works on desktop and mobile screens. The cart and latest order are saved in the same browser when storage is available. This project focuses on the frontend: orders are simulated, no payment is collected, and the contact form shows a message preview without sending it.

![TastyBites Home page](screenshots/home-desktop.png)

**Main features:** Browse dishes, manage a cart, view the total, and track a demo order.

## 2. System design

The application runs in the browser. React Router selects the page, while the navigation bar and footer are reused across the website. Menu data is stored in a JavaScript file. Shared React state keeps the cart and order information consistent across the interface.

### Website pages

| Page | Purpose |
| --- | --- |
| Home | Introduces the website and shows featured dishes. |
| About | Explains the restaurant idea and the user experience. |
| Features | Explains how to browse, order, and track a demo order. |
| Contact | Checks form inputs and displays a local message preview. |
| Menu | Shows dishes, search, categories, cart, and order tracking. |

### How the data moves

When a user adds or removes a dish, the shared state changes and the total updates. Placing an order saves its items and clears the cart. Browser storage keeps the cart and latest order after refresh. No backend or database is needed for this demonstration.

## 3. Technologies used

| Technology | Use |
| --- | --- |
| React 19.3.1 | Builds the pages and interactive components. |
| React Router 7.18.7 | Moves between the five pages. |
| JavaScript / JSX | Handles menu display, cart actions, and order logic. |
| CSS | Styles the website and adjusts the layout for screen sizes. |
| Vite 8.4.2 | Runs the project locally and builds the final website. |
| localStorage | Keeps the cart and latest demo order in the browser. |

## 4. Key code and explanations

The following code is used in `src/lib/shop.js`.

### Calculate the cart total

```javascript
export function getTotalCents(cart) {
  return getCartLines(cart).reduce((sum, item) => sum + item.priceCents * item.qty, 0);
}
```

The function multiplies each item's price by its quantity, then adds the results. Prices are stored in cents. For example, two burgers and one lemonade cost 2 x 899 + 299 = 2,097 cents, or $20.97.

### Create a demo order

```javascript
export function createOrder(cart, id, createdAt) {
  const items = getCartLines(cart);
  if (items.length === 0) return null;
  return {
    id, createdAt, status: 0, items,
    totalCents: items.reduce((sum, item) => sum + item.priceCents * item.qty, 0),
  };
}
```

An empty cart returns no order. Otherwise, the function stores the order ID, creation time, items, and total. The starting status is 0, which means Confirmed.

![TastyBites Menu and cart](screenshots/menu-desktop.png)

## 5. Demonstration behavior

Order tracking is a demonstration. The user advances it through Confirmed, Preparing, On the way, and Delivered. Only the latest order is kept. The Contact form does not send messages.
