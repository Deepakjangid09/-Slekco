# Slekco — Modern E-Commerce Platform

A modern, responsive e-commerce experience built for the **Slekco Job Assessment**.

Slekco is designed as a multipurpose e-commerce platform where users can explore products across different brands and categories, view product details, and manage products in their shopping cart.

## 🚀 Live Demo

**Live Website:** https://slekco-ny2e.vercel.app/

## 📌 Project Overview

The objective of this project is to demonstrate practical skills in:

* Modern UI/UX design
* React / Next.js development
* E-commerce functionality
* API integration
* Database design
* Responsive web development
* Deployment
* AI-assisted development

The application focuses on providing a clean, modern, and responsive shopping experience while maintaining a reusable and scalable code structure.

---

# ✨ Features

## 🛍️ E-Commerce

* Modern Slekco homepage
* Product listing
* Product cards
* Product details
* Shopping cart
* Multiple product categories
* Brand-oriented product presentation
* Responsive navigation

## 🔎 Product Discovery

* Product search
* Category-based filtering
* Product browsing
* Product detail navigation

## 🛒 Shopping Cart

* Add products to cart
* Remove products from cart
* Increase product quantity
* Decrease product quantity
* Automatic cart total calculation
* Empty cart handling

## 📱 Responsive Design

The interface is designed to work across:

* Desktop
* Laptop
* Tablet
* Mobile devices

Special attention was given to responsive navigation, product grids, spacing, typography, and touch-friendly interactions.

---

# 🎨 UI/UX Design

The Slekco interface was designed specifically for this assessment rather than directly copying an existing website or template.

The design focuses on:

* Clean visual hierarchy
* Consistent spacing
* Modern typography
* Product-focused layouts
* Clear call-to-action buttons
* Consistent component styling
* Responsive layouts
* Simple and intuitive navigation

---

# 🧑‍💻 Technology Stack

### Frontend

* Next.js
* React
* JavaScript / TypeScript
* HTML5
* CSS
* Responsive UI

### Backend

* Next.js API Routes
* Node.js runtime

### Database

* Prisma ORM
* PostgreSQL / configured database

### Development Tools

* Git
* GitHub
* Cursor AI
* ChatGPT

### Deployment

* Vercel

---

# 🏗️ Architecture

The application follows a modern Next.js-based architecture.

```text
                    Slekco
                      │
                      ▼
              Next.js Application
                      │
          ┌───────────┴───────────┐
          │                       │
          ▼                       ▼
      Frontend                 API Routes
          │                       │
          │                       ▼
          │                    Prisma
          │                       │
          │                       ▼
          │                    Database
          │
          ▼
    Product / Cart UI
```

The frontend is responsible for the user interface and user interactions, while API routes handle backend communication and database operations where applicable.

---

# 📁 Project Structure

A simplified project structure:

```text
slekco/
│
├── app/
│   ├── api/
│   ├── products/
│   ├── cart/
│   └── ...
│
├── components/
│   ├── navbar/
│   ├── product/
│   ├── cart/
│   └── ...
│
├── prisma/
│   └── schema.prisma
│
├── public/
│   └── ...
│
├── lib/
│   └── ...
│
├── .env.example
├── package.json
├── next.config.*
└── README.md
```

> The exact folder structure may vary depending on the current implementation.

---

# 🗄️ Database Structure

The application is designed around the following core e-commerce entities:

```text
User
 │
 └── Orders
       │
       └── OrderItems
              │
              └── Products
                     │
                     └── Category
```

## Main Entities

### User

Stores customer/user information.

Example fields:

```text
id
name
email
createdAt
updatedAt
```

### Product

Stores product information.

Example fields:

```text
id
name
description
price
image
categoryId
createdAt
updatedAt
```

### Category

Stores product categories.

Example fields:

```text
id
name
createdAt
updatedAt
```

### Order

Stores order information.

Example fields:

```text
id
userId
total
status
createdAt
updatedAt
```

### OrderItem

Stores products associated with an order.

Example fields:

```text
id
orderId
productId
quantity
price
```

A complete checkout/payment system was intentionally not implemented because it was not required by the assessment.

---

# 🔌 API Structure

The project uses Next.js API routes for backend integration.

Typical API structure:

```text
/api/products
/api/products/[id]
```

The frontend can consume product information through the API rather than depending entirely on data embedded directly inside UI components.

### Example

```text
GET /api/products

GET /api/products/:id
```

API responsibilities include:

* Fetching products
* Fetching individual product information
* Returning structured JSON responses
* Handling API errors

---

# ⚙️ Installation

## 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

## 2. Enter the project directory

```bash
cd slekco
```

## 3. Install dependencies

```bash
npm install
```

## 4. Configure environment variables

Create a `.env` file:

```env
DATABASE_URL="your_database_connection_string"
```

Add any other environment variables required by the current application.

**Never commit real secrets to GitHub.**

---

# ▶️ Run Locally

Start the development server:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:3000
```

---

# 🏗️ Production Build

Generate Prisma client and build the Next.js application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

---

# 🗃️ Prisma

The project uses Prisma for database interaction.

Generate the Prisma client:

```bash
npx prisma generate
```

If database migrations are configured:

```bash
npx prisma migrate dev
```

For production deployment, configure the production database and environment variables before running the build.

---

# 🚀 Deployment

The project is deployed using **Vercel**.

Production deployment flow:

```text
GitHub
   │
   ▼
Vercel
   │
   ▼
Next.js Build
   │
   ▼
Production Application
```

## Deployment Steps

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Select **Next.js** as the framework.
4. Configure required environment variables.
5. Deploy the project.
6. Verify the production build.
7. Test frontend routes and API endpoints.

### Important

This is a **Next.js application**, so a Vite-style `dist` output directory is not required.

---

# 🤖 AI-Assisted Development

AI-assisted development was used as part of the development workflow.

## AI Tools Used

* **Cursor AI**
* **ChatGPT**

## Where AI Helped

AI tools were used for:

* Initial project planning
* Component development
* UI implementation ideas
* Debugging
* Code suggestions
* Responsive design improvements
* API implementation assistance
* Refactoring
* Documentation assistance

AI-generated code was reviewed and adapted to fit the project's existing architecture and requirements.

## Example of AI-Generated Code That Was Modified

An initial UI/component implementation was generated with AI assistance and then manually reviewed and modified.

The modifications included:

* Adjusting the component structure
* Matching the Slekco design system
* Improving responsive behavior
* Reusing existing project components
* Adjusting functionality to match the assessment requirements
* Fixing implementation issues found during testing

The purpose of using AI was to improve development speed while maintaining understanding and control over the final implementation.

---

# 🔐 Security Considerations

The project follows basic security practices such as:

* Environment variables for sensitive configuration
* No hardcoded database credentials
* Server-side database operations
* Input validation where required
* API error handling
* Avoiding exposure of sensitive server configuration to the client

Authentication and advanced authorization can be extended as the application grows.

---

# ⚡ Performance Considerations

The project uses Next.js capabilities to support a performant web experience.

Considerations include:

* Reusable components
* Optimized page structure
* Responsive images
* Avoiding unnecessary client-side logic
* Reusing API data
* Keeping components focused
* Minimizing unnecessary dependencies

---

# 🔍 SEO

Basic SEO considerations include:

* Meaningful page titles
* Page metadata
* Semantic HTML
* Descriptive product information
* Responsive mobile-friendly layouts

Product-specific metadata can be further extended as the product catalog grows.

---

# 🧪 Testing Checklist

Before submission, verify:

* [ ] Homepage loads correctly
* [ ] Products are displayed
* [ ] Product search works
* [ ] Category filtering works
* [ ] Product details open correctly
* [ ] Product can be added to cart
* [ ] Product can be removed from cart
* [ ] Quantity can be increased
* [ ] Quantity can be decreased
* [ ] Cart total updates correctly
* [ ] Navigation works on mobile
* [ ] Forms validate correctly
* [ ] API responds correctly
* [ ] Database connection works
* [ ] Production build succeeds
* [ ] No broken routes
* [ ] No unnecessary console errors
* [ ] Responsive layout works on mobile/tablet/desktop

---

# 📋 Assessment Requirements

| Requirement             | Status |
| ----------------------- | ------ |
| Modern E-commerce UI    | ✅      |
| Homepage                | ✅      |
| Product Listing         | ✅      |
| Product Cards           | ✅      |
| Product Details         | ✅      |
| Shopping Cart           | ✅      |
| Product Search          | ✅      |
| Category / Filter       | ✅      |
| Add to Cart             | ✅      |
| Remove from Cart        | ✅      |
| Quantity Management     | ✅      |
| Cart Total              | ✅      |
| Responsive Navigation   | ✅      |
| Responsive Design       | ✅      |
| Backend API             | ✅      |
| Database Structure      | ✅      |
| Live Deployment         | ✅      |
| GitHub Repository       | ✅      |
| README Documentation    | ✅      |
| AI-Assisted Development | ✅      |

---

# 📌 Future Improvements

Possible future enhancements include:

* User authentication
* Wishlist
* Order history
* Admin dashboard
* Advanced product filtering
* Product reviews and ratings
* Inventory management
* Checkout workflow
* Payment gateway integration
* Advanced analytics

These features were kept outside the core scope because they were not required for the assessment.

---

# 👨‍💻 Developer

**Slekco — E-Commerce Assessment Project**

Built as a full-stack e-commerce assessment demonstrating:

**Design Thinking + Frontend Development + Backend/API + Database + Deployment + AI-Assisted Development**

---

## 🔗 Links

**Live Website:**
https://slekco-ny2e.vercel.app/

**GitHub Repository:**
`https://github.com/Deepakjangid09/-Slekco`

---



