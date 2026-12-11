# Student Management CRUD

A beginner-friendly Next.js CRUD homework project using TypeScript, shadcn/ui, Zod, React Hook Form and LocalStorage.

## 1. Create the Next.js project

```bash
npx create-next-app@latest student-management
cd student-management
```

Choose:
- TypeScript: Yes
- ESLint: Yes
- Tailwind CSS: Yes
- App Router: Yes
- `src/` directory: No (this project uses `app/` at the root)
- Import alias: `@/*`

## 2. Install dependencies

```bash
npm install react-hook-form zod @hookform/resolvers lucide-react
```

## 3. Initialize shadcn/ui

```bash
npx shadcn@latest init
```

Then add the components used by this project:

```bash
npx shadcn@latest add button input label select table badge dialog alert-dialog card
```

## 4. Copy the project files

Copy the `app`, `components`, `lib`, and `types` folders from this package into the root of your Next.js project. If your project uses `src/`, place these folders inside `src/` instead.

## 5. Run

```bash
npm run dev
```

Open http://localhost:3000

## Features

- Create, view, edit and delete student records
- Search by student name, ID or email
- Filter by course and status
- Zod validation with React Hook Form
- LocalStorage persistence
- Responsive layout

Note: This is a frontend homework project. It does not include a backend or database.
