"use server"

import { createPromiseClient } from "@connectrpc/connect"
import { createConnectTransport } from "@connectrpc/connect-node"
import { InsightService } from "@buf/safedep_api.connectrpc_es/safedep/services/insights/v2/insights_connect.js"
import { Ecosystem } from "@buf/safedep_api.connectrpc_es/node_modules/@buf/safedep_api.bufbuild_es/safedep/messages/package/v1/ecosystem_pb.js"

const TENANT_ID = process.env.SAFEDEP_TENANT_ID
const API_KEY = process.env.SAFEDEP_API_KEY

function authInterceptor(token: string, tenantId: string) {
  return (next: any) => async (req: any) => {
    req.header.set("Authorization", `Bearer ${token}`)
    req.header.set("X-Tenant-ID", tenantId)
    return await next(req)
  }
}

export async function getPackageInsight(
  ecosystem: string,
  name: string,
  version: string
) {
  if (!API_KEY || !TENANT_ID) {
    return {
      error: "Missing SafeDep credentials. Please set SAFEDEP_TENANT_ID and SAFEDEP_API_KEY in .env.local",
    }
  }

  const transport = createConnectTransport({
    baseUrl: "https://api.safedep.io",
    httpVersion: "1.1",
    interceptors: [authInterceptor(API_KEY, TENANT_ID)],
  })

  const client = createPromiseClient(InsightService, transport)

  try {
    const ecosystemEnum =
      Ecosystem[ecosystem.toUpperCase() as keyof typeof Ecosystem]

    if (!ecosystemEnum) {
      return {
        error: `Invalid ecosystem: ${ecosystem}. Supported ecosystems: NPM, PYPI, MAVEN, etc.`,
      }
    }

    const response = await client.getPackageVersionInsight({
      packageVersion: {
        package: {
          ecosystem: ecosystemEnum,
          name,
        },
        version,
      },
    })

    return { data: response.toJson() }
  } catch (error: any) {
    console.error("SafeDep API error:", error)
    return {
      error:
        error.message ||
        "Failed to fetch package insights. Package may not exist or data may not be available.",
    }
  }
}
