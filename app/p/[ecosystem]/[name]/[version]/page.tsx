import { getPackageInsight } from "@/app/actions"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { AlertCircle, Shield, Package, FileText, AlertTriangle } from "lucide-react"
import { Suspense } from "react"

interface PageProps {
  params: Promise<{
    ecosystem: string
    name: string
    version: string
  }>
}

function getSeverityColor(severity: string) {
  switch (severity?.toLowerCase()) {
    case "critical":
      return "destructive"
    case "high":
      return "destructive"
    case "medium":
      return "warning"
    case "low":
      return "secondary"
    default:
      return "default"
  }
}

function extractValue(value: any): string {
  if (value === null || value === undefined) {
    return "N/A"
  }
  if (typeof value === "string" || typeof value === "number") {
    return String(value)
  }
  if (typeof value === "object") {
    if (value.value !== undefined) {
      return String(value.value)
    }
    if (value.type !== undefined && value.value !== undefined) {
      return String(value.value)
    }
    if (typeof value === "object" && Object.keys(value).length > 0) {
      return JSON.stringify(value)
    }
  }
  return String(value)
}

async function PackageInsights({
  ecosystem,
  name,
  version,
}: {
  ecosystem: string
  name: string
  version: string
}) {
  const result = await getPackageInsight(ecosystem, name, version)

  if (result.error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{result.error}</AlertDescription>
      </Alert>
    )
  }

  const data = result.data as any

  if (!data) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>No Data Available</AlertTitle>
        <AlertDescription>
          No insights available for {ecosystem}/{name}@{version}
        </AlertDescription>
      </Alert>
    )
  }

  const insights = data.insight || data
  const vulnerabilities = insights?.vulnerabilities || []
  const dependencies = insights?.dependencies || []
  const licenses = insights?.licenses || []
  const securityScore = insights?.securityScore
  const malwareIndicators = insights?.malwareIndicators || []

  const hasAnyData =
    securityScore !== undefined ||
    vulnerabilities.length > 0 ||
    dependencies.length > 0 ||
    licenses.length > 0 ||
    malwareIndicators.length > 0

  return (
    <div className="container mx-auto py-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold">
          {name}
          <span className="text-muted-foreground ml-2">@{version}</span>
        </h1>
        <div className="text-muted-foreground">
          Ecosystem: <Badge variant="outline">{ecosystem.toUpperCase()}</Badge>
        </div>
      </div>

      {securityScore !== undefined && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Security Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {securityScore}
              <span className="text-muted-foreground text-lg ml-2">/ 100</span>
            </div>
          </CardContent>
        </Card>
      )}

      {vulnerabilities.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Vulnerabilities ({vulnerabilities.length})
            </CardTitle>
            <CardDescription>
              Known security vulnerabilities in this package version
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vulnerabilities.map((vuln: any, idx: number) => (
                  <TableRow key={idx}>
                    <TableCell className="font-mono text-sm">
                      {extractValue(vuln.id)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getSeverityColor(extractValue(vuln.severity)) as any}>
                        {extractValue(vuln.severity)}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">
                      {extractValue(vuln.title)}
                    </TableCell>
                    <TableCell className="max-w-md truncate">
                      {extractValue(vuln.description) || "No description available"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {malwareIndicators.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              Malware Indicators ({malwareIndicators.length})
            </CardTitle>
            <CardDescription>
              Potential malware indicators detected
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {malwareIndicators.map((indicator: any, idx: number) => (
                <Alert key={idx} variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>{extractValue(indicator.type) || "Unknown"}</AlertTitle>
                  <AlertDescription>
                    {extractValue(indicator.description) || JSON.stringify(indicator)}
                  </AlertDescription>
                </Alert>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {dependencies.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Dependencies ({dependencies.length})
            </CardTitle>
            <CardDescription>
              Direct dependencies of this package
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Package</TableHead>
                  <TableHead>Version</TableHead>
                  <TableHead>Ecosystem</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dependencies.map((dep: any, idx: number) => (
                  <TableRow key={idx}>
                    <TableCell className="font-medium">
                      {extractValue(dep.package?.name)}
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {extractValue(dep.version)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {extractValue(dep.package?.ecosystem)}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {licenses.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Licenses ({licenses.length})
            </CardTitle>
            <CardDescription>
              License information for this package
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {licenses.map((license: any, idx: number) => (
                <Badge key={idx} variant="secondary">
                  {extractValue(license.name) || extractValue(license.spdxId) || JSON.stringify(license)}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {!hasAnyData && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Limited Data</AlertTitle>
          <AlertDescription>
            No detailed insights available for this package version. The
            package may be new or data collection is still in progress.
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}

function LoadingSkeleton() {
  return (
    <div className="container mx-auto py-8 space-y-6">
      <Skeleton className="h-12 w-64" />
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-64 w-full" />
      <Skeleton className="h-64 w-full" />
    </div>
  )
}

export default async function Page(props: PageProps) {
  const params = await props.params
  const { ecosystem, name, version } = params

  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <PackageInsights ecosystem={ecosystem} name={name} version={version} />
    </Suspense>
  )
}
