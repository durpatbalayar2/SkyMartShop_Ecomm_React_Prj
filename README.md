# SkyMart – React E-Commerce Application

A React-based e-commerce application built to practice modern frontend development concepts, including routing, API integration, global state management, authentication flow, product filtering, and cart persistence.

> **Project type:** Frontend e-commerce application  
> **Product API:** [DummyJSON](https://dummyjson.com/)  
> **Currency display:** USD ($), using the prices returned by DummyJSON

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Features](#2-features)
3. [Tech Stack](#3-tech-stack)
4. [Project Structure](#4-project-structure)
5. [Getting Started](#5-getting-started)
6. [Application Architecture](#6-application-architecture)
7. [API Integration](#7-api-integration)
8. [React Query](#8-react-query)
9. [Routing and Layouts](#9-routing-and-layouts)
10. [Authentication and Protected Routes](#10-authentication-and-protected-routes)
11. [Redux Toolkit and Cart Management](#11-redux-toolkit-and-cart-management)
12. [localStorage Persistence](#12-localstorage-persistence)
13. [Product Search and Filtering](#13-product-search-and-filtering)
14. [Price Display and Cart Calculations](#14-price-display-and-cart-calculations)
15. [Key React Concepts Practiced](#15-key-react-concepts-practiced)
16. [Application Flow](#16-application-flow)
17. [Possible Improvements](#17-possible-improvements)

---

## Screenshots

### Home Page
![SkyMart Home Page](./screenshoot/home.png)

### Shop Page
![SkyMart Shop Page](./screenshoot/footer.png)


### Shopping Cart
![Shopping Cart](./screenshoot/cart.png)

### Login Page
![Login Page](./screenshoot/login.png)

### Register Page
![Register Page](./screenshoot/register.png)

## 1. Project Overview

SkyMart is an e-commerce frontend application where users can browse products, search and filter the product list, view individual product details, add products to a shopping cart, and manage cart quantities.

The application uses DummyJSON to retrieve product information. React Query manages API data, Redux Toolkit manages shared application state, and localStorage preserves selected data across browser refreshes.

The project is designed to practice how common React technologies work together in a practical application.

---

## 2. Features

- Login and registration screens.
- Authentication state managed with Redux Toolkit.
- Protected routes for authenticated and unauthenticated users.
- Product listing fetched from DummyJSON.
- Individual product detail pages.
- Search products by title.
- Filter by price, category, brand, rating, stock, and discount.
- Sort products by price.
- Add products to the cart.
- Increase and decrease cart quantities.
- Remove individual products or clear the cart.
- Display total cart quantity in the Navbar.
- Persist cart items and demo login information using localStorage.
- Display product prices directly in USD ($), matching the DummyJSON API values.
- Responsive UI styled with Tailwind CSS.
- Icons from Lucide React and notifications from React Toastify.

---

## 3. Tech Stack

| Technology | Usage |
|---|---|
| React | Component-based user interface |
| JavaScript (ES6+) | Application logic |
| Vite | Development server and build tooling |
| Tailwind CSS | Styling |
| React Router | Client-side navigation and nested routes |
| Redux Toolkit | Global state management |
| React Redux | Accessing Redux state from React |
| TanStack React Query | API data fetching and caching |
| Axios | HTTP requests |
| DummyJSON | Product data API |
| Lucide React | Icons |
| React Toastify | Toast notifications |
| localStorage | Browser-side persistence |

---

## 4. Project Structure

The following is a suggested structure based on the features in this project. Keep the actual filenames and import paths in sync with your codebase.

```text
src/
├── api/
│   └── productApi.jsx
├── components/
│   ├── NavBar.jsx
│   ├── Cart.jsx
│   ├── ProductCard.jsx
│   └── Filters.jsx
├── config/
│   └── axiosInstance.jsx
├── features/
│   ├── authSlice.jsx
│   └── cartSlice.jsx
├── hooks/
│   ├── useProductHook.jsx
│   ├── useProductDetailHook.jsx
│   └── productFilter.jsx
├── layout/
│   ├── AuthLayout.jsx
│   └── MainLayout.jsx
├── pages/
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── HomePage.jsx
│   ├── AboutPage.jsx
│   ├── ShopPage.jsx
│   └── ProductDetailPage.jsx
├── routes/
│   ├── AppRoutes.jsx
│   └── protected/
│       ├── MainProtected.jsx
│       └── PublicProtected.jsx
├── store/
│   └── store.jsx
├── App.jsx
└── main.jsx
```

---

## 5. Getting Started

### Prerequisites

- Node.js and npm installed.
- A code editor such as Visual Studio Code.
- Internet access to retrieve products from DummyJSON.

### Install dependencies

If you are creating the Vite project from scratch:

```bash
npm create vite@latest skymart
cd skymart
npm install
```

Install the libraries used by the application:

```bash
npm install react-router
npm install @reduxjs/toolkit react-redux
npm install @tanstack/react-query
npm install axios
npm install lucide-react
npm install react-toastify
```

Install and configure Tailwind CSS according to the instructions for your installed Tailwind version.

### Run the application

```bash
npm run dev
```

Vite will display the local development URL in the terminal.

---

## 6. Application Architecture

SkyMart separates responsibilities between UI components, API functions, custom hooks, Redux slices, and utility functions.

- **Pages and components** render the user interface.
- **API functions** communicate with DummyJSON.
- **React Query hooks** manage remote product data.
- **Redux slices** manage shared client-side state.
- **localStorage** persists selected information in the browser.
- **React Router** controls navigation and route access.
- **Shared helper logic** keeps repeated application behaviour organized.

### Why separate these responsibilities?

Keeping API logic, state logic, and UI code separate makes the application easier to understand, test, debug, and maintain.

---

## 7. API Integration

SkyMart uses the DummyJSON products endpoint:

```text
https://dummyjson.com/products
```

### Axios instance

A reusable Axios instance avoids repeating the API base URL.

```jsx
// config/axiosInstance.jsx
import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://dummyjson.com",
});
```

### Product API functions

```jsx
// api/productApi.jsx
import { axiosInstance } from "../config/axiosInstance";

export const getProductDataAPI = async () => {
  const response = await axiosInstance.get("/products");
  return response.data.products;
};

export const getProductByIdAPI = async (id) => {
  const response = await axiosInstance.get(`/products/${id}`);
  return response.data;
};
```

The first function retrieves the product list. The second retrieves one product by its ID.

### Why Axios?

- Provides convenient HTTP methods such as `get()` and `post()`.
- Parses JSON responses automatically.
- Supports reusable instances and shared configuration.
- Supports interceptors for future request and response handling.

---

## 8. React Query

TanStack React Query manages server-state data such as products retrieved from an API.

### Product query hook

```jsx
import { useQuery } from "@tanstack/react-query";
import { getProductDataAPI } from "../api/productApi";

export const useProductHook = () => {
  const { isPending, data, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProductDataAPI,
    staleTime: 5000,
  });

  return { isPending, data, error };
};
```

### Important options and values

| Name | Meaning |
|---|---|
| `queryKey` | Unique key used to identify and cache a query |
| `queryFn` | Function that retrieves the data |
| `isPending` | Indicates that the query has not yet produced data |
| `data` | Successfully returned data |
| `error` | Error information when the request fails |
| `staleTime` | Duration for which fetched data is considered fresh |

The `["products"]` query key identifies the product-list query.

A `staleTime` of `5000` means the data is considered fresh for five seconds. It does not mean that the data is automatically deleted after five seconds.

### Product detail query

```jsx
import { useQuery } from "@tanstack/react-query";
import { getProductByIdAPI } from "../api/productApi";

export const useProductDetailHook = (id) => {
  const { isPending, data, error } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductByIdAPI(id),
    enabled: !!id,
  });

  return {
    isPending,
    product: data,
    error,
  };
};
```

The ID is included in the query key so each product has its own cache entry. `enabled: !!id` prevents the query from running until an ID is available.

---

## 9. Routing and Layouts

React Router handles navigation without requiring a full browser page reload for every route change.

### Main routes

| Path | Page |
|---|---|
| `/` | Login |
| `/register` | Registration |
| `/main` | Home |
| `/main/shop` | Shop |
| `/main/shop/:id` | Product details |
| `/main/cart` | Cart |
| `/main/about` | About |

### Nested routes and Outlet

Nested routes allow multiple pages to share a common layout.

- `AuthLayout` is used for authentication pages.
- `MainLayout` is used for the main application pages.
- `Outlet` renders the matched child route inside its parent layout.

Example:

```jsx
import { Outlet } from "react-router";
import NavBar from "../components/NavBar";

function MainLayout() {
  return (
    <>
      <NavBar />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default MainLayout;
```

### Dynamic product route

The route `/main/shop/:id` contains a dynamic parameter.

```jsx
import { useParams } from "react-router";

const { id } = useParams();
```

For example, `/main/shop/1` provides an ID of `"1"`. The ID can then be passed to the product detail query hook.

---

## 10. Authentication and Protected Routes

Redux Toolkit manages the authentication state used by the Navbar and protected routes.

### Auth slice

```jsx
import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isAuthenticate: false,
  },
  reducers: {
    addUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticate = true;
    },
    removeUser: (state) => {
      state.user = null;
      state.isAuthenticate = false;
    },
  },
});

export const { addUser, removeUser } = authSlice.actions;
export default authSlice.reducer;
```

### Auth actions

- `addUser`: stores the user information in Redux and marks the user as authenticated.
- `removeUser`: clears the user information and marks the user as unauthenticated.

### MainProtected

The main application routes should only be available when a user is logged in.

```jsx
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

function MainProtected() {
  const { user } = useSelector((store) => store.auth);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default MainProtected;
```

### PublicProtected

Logged-in users should be redirected away from the login and registration pages.

```jsx
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

function PublicProtected() {
  const { user } = useSelector((store) => store.auth);

  if (user) {
    return <Navigate to="/main" replace />;
  }

  return <Outlet />;
}

export default PublicProtected;
```

### Authentication hydration

Redux state is held in memory, so it returns to its initial state after a full page refresh. To restore the demo user's state, the application reads the saved user from localStorage and dispatches `addUser()`.

```jsx
const hydrateUser = () => {
  const savedUser = localStorage.getItem("loggedInUser");

  if (!savedUser) return;

  try {
    dispatch(addUser(JSON.parse(savedUser)));
  } catch {
    localStorage.removeItem("loggedInUser");
  }
};

useEffect(() => {
  hydrateUser();
}, []);
```

**Important:** This is a frontend demonstration flow, not secure production authentication. A real application must validate the user's session or token with a backend. Client-side route protection alone does not secure backend data or APIs.

---

## 11. Redux Toolkit and Cart Management

The cart is shared by several parts of the application:

- Product cards.
- Product detail page.
- Navbar.
- Cart page.

Redux Toolkit provides one shared cart state so these components stay synchronized.

### Store configuration

```jsx
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice";
import cartReducer from "../features/cartSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
  },
});

export default store;
```

### Cart state

The cart stores products in an array. Each cart item contains the product information and a `quantity` property.

Example:

```js
[
  {
    id: 1,
    title: "Product name",
    price: 100,
    stock: 10,
    quantity: 2
  }
]
```

### Cart actions

| Action | Responsibility |
|---|---|
| `addToCart` | Adds a product or increases its existing quantity |
| `increaseQuantity` | Increases quantity when stock allows |
| `decreaseQuantity` | Decreases quantity and removes it at zero |
| `removeFromCart` | Removes a product by ID |
| `clearCart` | Empties the cart |

### Example: adding a product

```jsx
dispatch(
  addToCart({
    product,
    quantity: 1,
  })
);
```

The reducer checks whether the product already exists. If it exists, it updates the quantity; otherwise, it adds the product to the cart.

### Reading cart state

```jsx
const cartItems = useSelector((state) => state.cart.items);
```

### Updating cart state

```jsx
const dispatch = useDispatch();

dispatch(increaseQuantity(productId));
dispatch(decreaseQuantity(productId));
dispatch(removeFromCart(productId));
dispatch(clearCart());
```

Redux Toolkit uses Immer internally, which allows reducer logic to use simple assignment-style updates while preserving immutable state updates.

---

## 12. localStorage Persistence

Redux state is normally held in memory. A browser refresh recreates the Redux store, so data must be restored if it should survive refreshes.

SkyMart uses localStorage for the demo login information and cart items.

### Persisting the cart

The cart slice can read its initial state from localStorage:

```jsx
const getInitialCart = () => {
  try {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
};

const initialState = {
  items: getInitialCart(),
};
```

The Redux store can subscribe to updates and save the latest cart:

```jsx
store.subscribe(() => {
  const cartItems = store.getState().cart.items;

  localStorage.setItem(
    "cartItems",
    JSON.stringify(cartItems)
  );
});
```

### How cart persistence works

1. A user adds, removes, or updates a product.
2. A Redux action updates the cart state.
3. The store subscription runs after the store update.
4. The latest cart is serialized and saved in localStorage.
5. On a full page refresh, the cart slice reads the saved items.
6. The cart is restored with its previous products and quantities.

### localStorage methods

| Method | Purpose |
|---|---|
| `setItem()` | Saves a value |
| `getItem()` | Reads a saved value |
| `removeItem()` | Removes one saved key |
| `clear()` | Removes all keys for the current origin |

`JSON.stringify()` converts JavaScript data into a string. `JSON.parse()` converts the stored JSON string back into JavaScript data.

---

## 13. Product Search and Filtering

Product filtering is separated into a custom hook so the Shop page can focus on displaying the interface.

The filters used in the project include:

- Search by product title.
- Maximum price.
- Category.
- Brand.
- Minimum rating.
- In-stock products.
- Discounted products.

### JavaScript array methods

| Method | Usage in SkyMart |
|---|---|
| `filter()` | Keeps products matching the selected filters |
| `includes()` | Checks whether a selected category or brand matches |
| `map()` | Extracts product prices or renders product cards |
| `find()` | Finds a product in the cart |
| `reduce()` | Calculates cart count and subtotal |
| `sort()` | Orders products by price |

### Search example

```jsx
product.title
  .toLowerCase()
  .includes(searchData.toLowerCase());
```

Converting both strings to lowercase makes the search case-insensitive.

### Category example

```jsx
filters.categories.length === 0 ||
filters.categories.includes(product.category);
```

When no category is selected, products from all categories remain eligible. Otherwise, only selected categories match.

### Dynamic maximum price

A fixed slider maximum can hide products whose prices exceed that value. SkyMart calculates the maximum from the original API product list:

```jsx
const maxPrice = products.length
  ? Math.ceil(
      Math.max(...products.map((product) => product.price)) / 100
    ) * 100
  : 100;
```

The calculation:

1. Uses `map()` to create an array of product prices.
2. Uses `Math.max()` to find the highest price.
3. Rounds the value up to the next hundred.

The original product list should be passed to the filtering hook so the slider maximum does not change as filters are applied.

### Sort by price

Lowest to highest:

```jsx
.sort((a, b) => a.price - b.price);
```

Highest to lowest:

```jsx
.sort((a, b) => b.price - a.price);
```

---

## 14. Price Display and Cart Calculations

DummyJSON provides product prices in USD. SkyMart displays those prices directly in US Dollars ($), without converting them into another currency.

For example:

```jsx
<p>${product.price}</p>
```

The same USD currency is used throughout the cart:

- Product unit price.
- Item total (unit price × quantity).
- Cart subtotal.
- Shipping charge.
- Order total.

### Cart calculation example

```jsx
const subtotal = cartItems.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);

const shipping =
  subtotal === 0 || subtotal >= 100 ? 0 : 10;

const total = subtotal + shipping;
```

In this demo, shipping is free when the subtotal is $100 or more. Otherwise, a $10 shipping charge is applied. These values are demonstration rules and can be changed according to the application's requirements.

**Important:** Product prices and cart calculations remain in USD. No currency conversion or exchange-rate utility is used.

---

## 15. Key React Concepts Practiced

| Concept | Where it is used |
|---|---|
| Components | Navbar, product cards, filters, layouts |
| Props | Passing product data to reusable components |
| `useState` | Local UI state such as input values |
| `useEffect` | Restoring authentication on application startup |
| `useSelector` | Reading Redux state |
| `useDispatch` | Dispatching Redux actions |
| `useNavigate` | Programmatic navigation |
| `useParams` | Reading the product ID from the URL |
| `useQuery` | Fetching and caching API data |
| Custom hooks | Reusing product fetching and filtering logic |
| Conditional rendering | Loading, error, authentication, and cart states |
| `map()` | Rendering product lists |
| `filter()` | Filtering products |
| `find()` | Finding an existing cart item |
| `reduce()` | Calculating cart count and subtotal |
| `sort()` | Sorting products by price |
| localStorage | Persisting demo user and cart data |

---

## 16. Application Flow

```text
Application starts
       |
       v
Redux Provider and QueryClientProvider
       |
       v
App Routes
       |
       v
Restore saved demo user from localStorage
       |
       v
Check authentication
       |
       +--------------------------+
       |                          |
       v                          v
 User is logged in          User is not logged in
       |                          |
       v                          v
   Main pages                Login/Register
       |
       v
   Shop page
       |
       v
Fetch products using React Query
       |
       v
Display and filter products
       |
       v
Open product details
       |
       v
Add product to Redux cart
       |
       v
Save updated cart to localStorage
       |
       v
View and manage cart
       |
       v
Logout
       |
       v
Remove saved demo user and clear Redux auth
       |
       v
Navigate to login page
```

---

## 17. Possible Improvements

The following features can be added in future versions:

- Connect a real backend for user registration and login.
- Use secure session or token-based authentication.
- Add server-side cart persistence.
- Add a real checkout and payment gateway.
- Add order history.
- Add a wishlist.
- Add pagination or infinite scrolling.
- Add more product sorting options.
- Improve mobile navigation and accessibility.
- Use a live currency exchange rate if required.
- Add unit and integration tests.

---

## Learning Summary

SkyMart gave me practical experience in combining React concepts and frontend libraries in one application.

- **React** builds reusable UI components.
- **React Router** manages navigation and nested routes.
- **Axios** makes HTTP requests.
- **React Query** manages API data and caching.
- **Redux Toolkit** manages shared authentication and cart state.
- **localStorage** preserves selected data across refreshes.
- **Tailwind CSS** styles the application.
- **JavaScript array methods** implement search, filtering, sorting, and calculations.

My main goal is to understand the complete data flow and be able to explain and implement each feature independently, rather than only memorizing the code.