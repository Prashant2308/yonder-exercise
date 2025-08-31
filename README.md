# Yonder - Country Explorer

Yonder is a modern web application that allows users to explore countries around the world, view detailed information about each country, and search for countries based on various criteria.

## Features

- **Country Search**: Search for countries by name with real-time suggestions
- **Filtering**: Filter countries by continent
- **Detailed Country Pages**: View comprehensive information about each country including:
  - Basic details (capital, population, languages)
  - Geographic information
  - Flag and coat of arms
  - Border countries
  - Regional information
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **UI Components**: Shadcn UI (built on Radix UI)
- **Styling**: Tailwind CSS
- **State Management**: React Query for server state, caching, and perfetching
- **Database**: MongoDB for country data storage
- **API**: RESTful API endpoints for country data
- Used `useDeferredValue` to debounce search input
- Used `useTransition` with card skeletons to handle search input transition and smooth ui experience
- Used `useQuery` with `staleTime` to cache and refetch data, and `refetchOnWindowFocus` to refetch data when window is focused
- Used `Mongo db with docker instance` as per requirement

## Getting Started

### Prerequisites

- Node.js 18.17.0 or later
- MongoDB instance (local or Atlas)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Set up environment variables in a `.env.local` file:

```
MONGODB_URI=your_mongodb_connection_string
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the application

## Project Structure

- `/app`: Next.js App Router pages and API routes
- `/components`: Reusable React components
- `/lib`: Utility functions and database connection
- `/public`: Static assets
- `sync-countries.js`: Script to sync country data from REST API(external api) to MongoDB, to be used only once
## API Endpoints

- `GET /api/countries/search`: Search countries with pagination and filtering
- `GET /api/countries/suggestions`: Get country suggestions for autocomplete
- `GET /api/countries/[code]`: Get detailed information about a specific country

## Design Tradeoffs

### Server Components vs. Client Components

- **Tradeoff**: We use React Server Components for initial page rendering and Client Components for interactive elements
- **Benefit**: Improved initial page load performance and SEO
- **Cost**: More complex component architecture and data flow

### MongoDB vs. REST API

- **Tradeoff**: We store country data in MongoDB instead of using a third-party API
- **Benefit**: Better control over data structure and query performance
- **Cost**: Need to maintain and update the database

### Shadcn UI vs. Custom Components

- **Tradeoff**: We use Shadcn UI components instead of building everything from scratch
- **Benefit**: Faster development and consistent design
- **Cost**: Less flexibility for highly custom designs

### React Query vs. SWR

- **Tradeoff**: We use React Query for data fetching instead of SWR
- **Benefit**: More powerful features like query invalidation and prefetching
- **Cost**: Slightly larger bundle size

