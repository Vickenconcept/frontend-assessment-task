# Quick Setup Guide

## 1. Create `.env.local` file

Create `.env.local` in the root directory with your SafeDep credentials:

```env
SAFEDEP_TENANT_ID=your-actual-tenant-id
SAFEDEP_API_KEY=your-actual-api-key
```

## 2. Configure Buf Registry and Install SafeDep API Packages

**Step 1:** Configure npm to use Buf Registry (one-time setup):
```bash
npm config set "@buf:registry" "https://buf.build/gen/npm/v1/"
```

**Step 2:** Install the SafeDep API packages and dependencies:
```bash
npm install @buf/safedep_api.connectrpc_es @bufbuild/protobuf@^1.10.0 @connectrpc/connect@^1.7.0 @connectrpc/connect-node@^1.7.0 --legacy-peer-deps
```

**Note:** 
- The `--legacy-peer-deps` flag is required due to version conflicts
- The `@buf/safedep_api.connectrpc_es` package includes its own nested `@buf/safedep_api.bufbuild_es` dependency, so you don't need to install `bufbuild_es` separately

## 3. Run the Application

```bash
npm run dev
```

Visit `http://localhost:3000` and try:
- `http://localhost:3000/p/npm/next/15.5.4`

## Troubleshooting

- **"API credentials not configured"**: Make sure `.env.local` exists with correct values
- **"SafeDep API client not installed"**: Install the `@buf/safedep_api.connectrpc_es` package
- **Package not found**: The package/version might not exist in SafeDep's database
