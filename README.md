# 🏋️‍♂️ Precision Fitness Studio (PFS_GYM)

Welcome to the **Precision Fitness Studio (PFS_GYM)** web application—a high-performance biomechanics and elite fitness recovery platform built with Next.js, React 19, Tailwind CSS v4, Prisma, and Framer Motion. 

PFS_GYM is not just a gym website; it is an interactive digital experience engineered to help elite athletes and fitness enthusiasts optimize their training, recovery, and nutrition with science-backed metrics and AI diagnostics.

---

## 🚀 Key Features

*   **🎬 Cinematic Landing Experience:** Visually stunning hero sections, smooth typography, custom grid highlights, and micro-interactions powered by Framer Motion.
*   **📊 AI & Diagnostics Hub (`/tools`):**
    *   **AI Fitness Coach:** Chat in real-time with an intelligent training assistant regarding routines, diet, and recovery.
    *   **BMI & Composition Calculator:** High-fidelity interactive tool to determine body mass categories and biological variables.
    *   **Macros & Calorie Tracker:** Dynamically analyze calorie requirements and target macronutrient breakdowns.
    *   **5-Day Workout Generator:** Walk through a interactive wizard to generate custom programs matching specific targets.
*   **🔄 Interactive Transformations (`/transformations`):** Real-world before & after comparison sliders visualizing body composition changes.
*   **📅 Programs & Scheduling (`/programs`):** Interactive catalogs detailing training focuses, schedules, and caloric outputs.
*   **💳 Tiered Memberships (`/membership`):** Transparent tier packages, features, and custom booking request modals.
*   **🛡️ SQLite Database integration:** Configured out-of-the-box with Prisma client tracking users, posts, and session records.
*   **🗺️ Next-Intl & Next-Auth Prepared:** Base configuration for authentication and translation pre-installed.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/) (v16.1.1 App Router) |
| **Library** | [React](https://react.dev/) (v19.0.0) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) (v4.0) & Vanilla CSS |
| **Database** | [Prisma ORM](https://www.prisma.io/) with SQLite |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **State Management** | [Zustand](https://github.com/pmndrs/zustand) |
| **Validation** | [Zod](https://zod.dev/) & React Hook Form |
| **Package Manager** | Bun / npm |

---

## 📂 Project Structure

```text
gym/
├── prisma/
│   └── schema.prisma        # Database models (User, Post) & SQLite configuration
├── src/
│   ├── app/
│   │   ├── about/           # About page
│   │   ├── api/             # API routes
│   │   ├── contact/         # Contact page
│   │   ├── membership/      # Membership pricing & booking page
│   │   ├── programs/        # Catalog of athletic programs
│   │   ├── tools/           # AI Coach, BMI, Macros, & Workout Generator
│   │   ├── transformations/ # Interactive Before & After sliders
│   │   ├── globals.css      # Core styles & Tailwind directives
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Interactive Homepage
│   ├── components/
│   │   ├── fitness/         # Dedicated UI sections (Hero, Navigation, Footer, etc.)
│   │   └── ui/              # Base primitive Shadcn elements (Dialog, Tooltip, Toast, etc.)
│   ├── hooks/               # Custom React hooks
│   └── lib/
│       ├── db.ts            # Global Prisma Client instance
│       └── utils.ts         # Styling helper functions
├── package.json             # Scripts & dependencies
└── tsconfig.json            # TypeScript configuration
```

---

## ⚙️ Getting Started

### Prerequisites

You can use either **Bun** (recommended) or **npm** to run this project.

*   Ensure Node.js (v18.x or higher) is installed.
*   If using Bun, make sure it is installed on your system.

### Installation

1.  **Clone or navigate to the repository:**
    ```bash
    cd gym
    ```

2.  **Install dependencies:**
    *   **Using Bun:**
        ```bash
        bun install
        ```
    *   **Using npm:**
        ```bash
        npm install
        ```

3.  **Configure environment variables:**
    Create a `.env` file in the root directory and add the following variables:
    ```env
    DATABASE_URL="file:./dev.db"
    NEXTAUTH_SECRET="your-next-auth-secret-here"
    ```

4.  **Synchronize the Database:**
    Generate the Prisma client and push the schema to SQLite:
    *   **Using Bun:**
        ```bash
        bunx prisma db push
        ```
    *   **Using npm:**
        ```bash
        npx prisma db push
        ```

### Development Server

Run the local development server:

*   **Using Bun:**
    ```bash
    bun dev
    ```
*   **Using npm:**
    ```bash
    npm run dev
    ```

The application will be live at [http://localhost:3000](http://localhost:3000).

---

## 📜 Available Scripts

Here are the scripts defined in `package.json`:

*   `npm run dev` / `bun dev`: Runs the Next.js development server at port 3000.
*   `npm run build` / `bun run build`: Builds the production-ready standalone bundle.
*   `npm run start` / `bun start`: Starts the built production server.
*   `npm run lint` / `bun run lint`: Runs ESLint configuration to check code formatting.
*   `npm run db:push` / `bun run db:push`: Pushes changes from `schema.prisma` directly to the database.
*   `npm run db:generate` / `bun run db:generate`: Regenerates the local `@prisma/client` types.
*   `npm run db:migrate` / `bun run db:migrate`: Creates and applies a database migration.
*   
