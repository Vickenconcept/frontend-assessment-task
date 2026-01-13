# SafeDep Insights

A Next.js 16 application that displays detailed insights about open source packages using the SafeDep API.

## Features

- View package insights including vulnerabilities, dependencies, licenses, and security scores
- Dynamic routing: `/p/{ecosystem}/{name}/{version}`
- Built with Next.js 16, TypeScript, Tailwind CSS, and Shadcn UI
- Server Actions for secure API integration

## Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- SafeDep API credentials (Tenant ID and API Key)

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd frontend-assessment
```

### 2. Configure Buf Registry (Required First!)

**Important:** The SafeDep API TypeScript client packages are published on Buf Schema Registry, not regular npm. You must configure this BEFORE installing dependencies.

Configure npm to use Buf Registry (one-time setup):
```bash
npm config set "@buf:registry" "https://buf.build/gen/npm/v1/"
```

### 3. Install dependencies

Install all dependencies including SafeDep API packages:
```bash
npm install @buf/safedep_api.connectrpc_es @bufbuild/protobuf@^1.10.0 @connectrpc/connect@^1.7.0 @connectrpc/connect-node@^1.7.0 --legacy-peer-deps
```

**Note:** 
- The `--legacy-peer-deps` flag is required due to version conflicts between ConnectRPC and SafeDep packages
- The `@buf/safedep_api.connectrpc_es` package includes its own nested `@buf/safedep_api.bufbuild_es` dependency, so you don't need to install `bufbuild_es` separately
- If you encounter issues, make sure the Buf Registry is configured first (Step 2)

### 4. Set up environment variables

Create a `.env.local` file in the root directory:

```env
SAFEDEP_TENANT_ID=your-tenant-id
SAFEDEP_API_KEY=your-api-key
```

To obtain your credentials:

1. Sign up for a free account at [app.safedep.io](https://app.safedep.io)
2. Navigate to Settings > API Keys
3. Copy your Tenant ID (format: `<team>-<org>.safedep.io`)
4. Copy your API Key

Alternatively, use the SafeDep CLI:

```bash
npm install -g @safedep/vet
vet cloud quickstart
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. View package insights

Navigate to a package URL:

- `http://localhost:3000/p/npm/next/15.5.4`
- `http://localhost:3000/p/npm/lodash/4.17.21`
- `http://localhost:3000/p/pypi/requests/2.31.0`

## Project Structure

```
frontend-assessment/
├── app/
│   ├── actions.ts              # Server Actions for API calls
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                 # Home page
│   └── p/
│       └── [ecosystem]/
│           └── [name]/
│               └── [version]/
│                   └── page.tsx # Package insights page
├── components/
│   └── ui/                      # Shadcn UI components
├── lib/
│   └── utils.ts                 # Utility functions
└── README.md
```

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Shadcn UI** - UI component library
- **ConnectRPC** - SafeDep API client

## Error Handling

The application gracefully handles cases where:
- Package data is not available
- API credentials are missing
- Network errors occur
- Invalid package versions are requested

## Building for Production

```bash
npm run build
npm start
```

## License

This project is part of the SafeDep Frontend Intern assessment.
