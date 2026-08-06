# Advanced CRM Dashboard

A modern, responsive CRM Dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**. The application focuses on customer management and demonstrates scalable frontend architecture, reusable components, clean code practices, and a feature-based project structure.

---

## 🚀 Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- TanStack Query
- React Hook Form
- Zod
- dnd-kit
- Lucide React

---

## ✨ Features

### Customer Management

- Customer listing
- Customer Details Dialog
- Add Customer
- Edit Customer
- Delete Customer
- Form validation using React Hook Form & Zod

### Search

- Debounced search
- Search by:
  - Name
  - Email
  - Company

### Sorting

Sortable columns:

- Name
- Company
- Status
- Last Contact

### Pagination

- Client-side pagination
- Configurable page size
- Navigation controls

### Advanced Filters

- Status filter
- Company filter
- Date range filter
- Phone filter
- Email filter
- Active filter count
- Apply/Clear filters

### Saved Filters

- Save custom filter presets
- Load saved filters
- Delete saved filters
- LocalStorage persistence

### Drag & Drop

- Reorder customer rows
- Built with dnd-kit

### Loading States

- Loading skeleton
- Empty state
- Error state
- Retry support

### Responsive Design

- Mobile-friendly layout
- Responsive table
- Responsive sidebar

---

## 📂 Folder Structure

```
app/
components/
config/
constants/
features/
    customers/
hooks/
lib/
types/
```

The project follows a **feature-based architecture**, keeping business logic, components, hooks, schemas, and types organized by domain.

---

## ⚙️ Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

## 📦 Available Scripts

Start development server

```bash
npm run dev
```

Build production

```bash
npm run build
```

Start production server

```bash
npm start
```

Run lint

```bash
npm run lint
```

---

## 🏗️ Architecture

The application follows:

- Feature-based architecture
- Reusable UI components
- Custom hooks
- Separation of business logic and presentation
- Scalable folder organization
- Clean and maintainable code

---

## 🎯 Key Libraries

| Library | Purpose |
|----------|----------|
| Next.js | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui | UI Components |
| TanStack Query | Server State |
| React Hook Form | Forms |
| Zod | Validation |
| dnd-kit | Drag & Drop |

---

## 📸 Screenshots

You can add screenshots here.

Example:

```
screenshots/
    dashboard.png
    filters.png
    customer-details.png
```

---

## 🔮 Future Improvements

- Backend API integration
- Authentication
- Role-based access
- Real database integration
- Export to CSV/PDF
- Dark mode
- Unit & Integration tests

---

## 👨‍💻 Author

**Abhilash**

GitHub:
https://github.com/abhilashvalappil

LinkedIn:
https://www.linkedin.com/in/abhilashv/
