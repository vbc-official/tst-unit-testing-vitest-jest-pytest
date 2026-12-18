<#
.SYNOPSIS
PowerShell runner for standalone skill repository tst-unit-testing-vitest-jest-pytest.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/tst-unit-testing-vitest-jest-pytest'
)

$ErrorActionPreference = 'Stop'
$SkillId = '102'
$SkillSlug = 'tst-unit-testing-vitest-jest-pytest'
$RepoUrl = 'https://github.com/vbc-official/tst-unit-testing-vitest-jest-pytest.git'

$RequiredInputs = @(
    @{ Field = 'Target Unit'; Detail = 'Function, class, or module path and its public API or contract.' },
    @{ Field = 'Test Framework'; Detail = 'Vitest, Jest, or Pytest configuration and existing test conventions in the repo.' },
    @{ Field = 'Edge Cases'; Detail = 'Known boundary values, empty/null inputs, error conditions, and domain invariants.' },
    @{ Field = 'External Dependencies'; Detail = 'Clocks, randomness, environment variables, or I/O ports that must be injected or stubbed.' }
)
$Checklist = @(
    'Isolated unit test suite covering happy path, boundary values, and error paths.',
    'Zero real network, disk, or wall-clock sleep calls in unit tests.',
    'Clean fixture/factory helpers with per-test state reset.',
    'All unit tests passing in randomized execution order.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Fast, Isolated Unit Testing with Vitest, Jest, or Pytest'
            Category = 'Testing, Debugging & Quality'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
