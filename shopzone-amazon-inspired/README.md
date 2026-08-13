# ShopZone – Amazon Inspired E-Commerce Frontend

ShopZone is a responsive Amazon-inspired e-commerce frontend created as an **MCA student academic and portfolio project**.

> **Important:** This is not the real Amazon website. It is an original educational project inspired by common e-commerce layouts and functionality. It does not use Amazon source code, private APIs, or copyrighted Amazon assets.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Browser LocalStorage
- Git
- GitHub
- GitHub Pages

## Features

- Responsive multi-page e-commerce UI
- Home page with hero section and categories
- Dynamic product dataset with 20 products
- Product listing page
- Product search
- Category filtering
- Maximum price filtering
- Product sorting
- Dynamic product cards
- Product details using URL parameters
- Related products
- Add to Cart
- Quantity increase/decrease
- Remove from Cart
- Automatic cart count
- Subtotal, discount, delivery and grand total
- Cart persistence with LocalStorage
- Frontend-only demo checkout
- Responsive desktop, tablet and mobile layouts
- Shared header and footer
- No backend or database

## Folder Structure

```text
shopzone/
│
├── index.html
├── products.html
├── product.html
├── cart.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── products.js
│   ├── app.js
│   ├── products-page.js
│   ├── product-details.js
│   └── cart.js
│
├── images/
│   ├── products/
│   │   ├── product-1.svg
│   │   └── ...
│   └── banners/
│
└── README.md
```

## How the Pages Work

### 1. Home – `index.html`

The homepage contains:

- ShopZone header
- Search
- Navigation
- Hero section
- Category shortcuts
- Today's Deals
- Featured products
- Footer

The product cards are generated from the `PRODUCTS` array in `js/products.js`.

### 2. Products – `products.html`

The shop page reads the same product dataset and dynamically filters it.

Examples:

```text
products.html?search=laptop
products.html?category=Electronics
products.html?sort=discount
```

Search, category filtering, price filtering and sorting happen in the browser without refreshing the page.

### 3. Product Details – `product.html`

A product ID is passed through the URL:

```text
product.html?id=1
```

`product-details.js` reads the ID using `URLSearchParams`, finds the matching object from `PRODUCTS`, and renders the details.

### 4. Cart – `cart.html`

The cart stores only product IDs and quantities in LocalStorage.

Example stored structure:

```json
[
  {
    "id": 1,
    "quantity": 2
  },
  {
    "id": 5,
    "quantity": 1
  }
]
```

The complete product information is still maintained in `products.js`. This keeps the cart data small and easy to understand.

## How LocalStorage Works

The project uses:

```javascript
localStorage.setItem("shopzoneCart", JSON.stringify(cart));
```

to save the cart.

To read it:

```javascript
const cart = JSON.parse(localStorage.getItem("shopzoneCart"));
```

This means the cart can remain available after a page refresh.

## How to Run in VS Code

### Method 1 – Live Server

1. Open the `shopzone` folder in VS Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html`.
4. Select **Open with Live Server**.
5. The website will open in your browser.

### Method 2 – Direct Browser

You can also double-click `index.html`.

For the smoothest development experience, Live Server is recommended.

## How JavaScript Connects the Pages

The pages share the same JavaScript files:

- `products.js` → product data
- `app.js` → common header, footer, product cards and cart utilities
- `products-page.js` → search/filter/sort
- `product-details.js` → selected product page
- `cart.js` → shopping cart and checkout

All pages use the same LocalStorage key:

```text
shopzoneCart
```

Therefore, adding a product on the homepage or products page makes it available on the cart page.

## Demo Checkout

Checkout is frontend-only.

It collects:

- Name
- Phone
- Address
- PIN code
- Demo payment method

The project does **not** process real payments.

After the form is submitted, the cart is cleared and:

> Order placed successfully!

is displayed.

## GitHub Upload

Open the project folder in a terminal:

```bash
git init
git add .
git commit -m "Initial ShopZone e-commerce project"
```

Create a new empty repository on GitHub, then connect it:

```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/shopzone.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## GitHub Pages Deployment

1. Open your GitHub repository.
2. Go to **Settings**.
3. Open **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/root` folder.
6. Save.
7. GitHub will generate a public website URL.

Because this project is pure HTML/CSS/JavaScript, GitHub Pages can host it without a backend server.

## Future Improvements

Possible next versions could add:

- Backend integration
- Database
- User authentication
- Real payment gateway
- Order history
- Admin dashboard
- REST API integration
- Wishlist
- Product reviews
- Real product image management
- Pagination
- Better accessibility
- Dark mode

## Interview Explanation

A simple way to explain this project in an internship interview:

> "ShopZone is a responsive e-commerce frontend that I built using HTML5, CSS3 and Vanilla JavaScript. I created a reusable product dataset and dynamically rendered product cards instead of duplicating HTML. I implemented search, category filtering, sorting, product details through URL parameters, and a shopping cart using LocalStorage. The project has four interconnected pages and is designed to work on desktop, tablet and mobile devices."

## Project Disclaimer

ShopZone is an educational Amazon-inspired frontend project. It is not affiliated with or endorsed by Amazon.
