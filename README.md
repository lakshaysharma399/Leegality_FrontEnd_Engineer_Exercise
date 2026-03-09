# 🛒 Leegality Store - Assessment

A premium e-commerce Product Listing & Detail application built for the Frontend Engineer Assessment.

## 🚀 Setup Instructions

1. **Clone the repository** (if applicable) or navigate to the project directory.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
4. **Build for production**:
   ```bash
   npm run build
   ```

## 🧠 Architectural Decisions

- **State Management**: Used a combination of React's `useState` and `useSearchParams` (from `react-router-dom`). URL search parameters serve as the single source of truth for filters, search queries, and pagination. This ensures that the application state is bookmarkable and persists across navigation (e.g., clicking "Back" from a detail page).
- **Filtering Logic**: Implemented a "Combined Filtering" strategy. 
  - **Category** filtering is handled via the specific API endpoint `/products/category/{category}`.
  - **Brand & Price** filtering is performed on the client-side after fetching a larger set of results (100 products) for the selected category/search. This was chosen because the DummyJSON API does not support combined server-side filtering for brand and price range in a single call.
- **UI/UX Design**: 
  - **Glassmorphism**: Applied a modern glassmorphism aesthetic to the Header, Sidebar, and Review sections for a premium, high-end feel.
  - **Inter Font**: Integrated the 'Inter' typeface for superior legibility and a contemporary look.
  - **Skeleton Loaders**: Implemented skeleton screens to improve perceived performance during data fetching.
  - **Responsive Layout**: Used CSS Grid and Flexbox with media queries to ensure the application works seamlessly on mobile, tablet, and desktop.
- **Routing**: Utilized `react-router-dom` for clean nesting and dynamic route matching (`/product/:id`).

## 💡 Assumptions Made

- **Product Dataset Volume**: Assumed that since the public API has a limited set of products (~100), fetching a larger skip/limit for better client-side filtering is a performant approach for this specific assessment.
- **Brand Extraction**: Brands are extracted dynamically from the fetched products to ensure the filters always match the available inventory.
- **Filter Reset**: Pagination is intentionally reset to page 1 whenever a filter (category, brand, price) or search query changes.

## 📈 Improvements if Given More Time

- **Mock Service Worker (MSW)**: Implement MSW for more robust unit and integration tests.
- **Advanced State Management**: Use Redux Toolkit or TanStack Query (React Query) for better caching and server-state synchronization.
- **Add to Cart Logic**: Implement a full persistent shopping cart with local storage.
- **Image Zoom**: Add a magnify effect on the product detail main image.
- **SEO Optimization**: Add more meta tags and structured data (JSON-LD) for products.
- **Tailwind CSS**: While Vanilla CSS was used for this assessment to show core styling skills, Tailwind could speed up further customization.
