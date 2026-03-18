param(
  [Parameter(Mandatory = $true)]
  [ValidateSet("feature", "fix", "hotfix", "chore", "docs")]
  [string]$Type,

  [Parameter(Mandatory = $true)]
  [string]$Name
)

$slug = $Name.ToLowerInvariant() -replace "[^a-z0-9]+", "-" -replace "^-|-$", ""

if ([string]::IsNullOrWhiteSpace($slug)) {
  throw "Branch name slug cannot be empty after normalization."
}

$branch = "$Type/$slug"

git checkout -b $branch
Write-Host "Created branch $branch"
