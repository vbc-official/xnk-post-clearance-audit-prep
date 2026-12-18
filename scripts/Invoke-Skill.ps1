<#
.SYNOPSIS
PowerShell runner for standalone skill repository xnk-post-clearance-audit-prep.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/xnk-post-clearance-audit-prep'
)

$ErrorActionPreference = 'Stop'
$SkillId = '268'
$SkillSlug = 'xnk-post-clearance-audit-prep'
$RepoUrl = 'https://github.com/vbc-official/xnk-post-clearance-audit-prep.git'

$RequiredInputs = @(
    @{ Field = 'Quyết định KTSTQ (nếu đã có)'; Detail = 'Phạm vi kiểm tra (theo chuyên đề mã HS, trị giá, C/O, hay toàn bộ hoạt động gia công/SXXK) và thời kỳ kiểm tra.' },
    @{ Field = 'Danh sách tờ khai trong kỳ kiểm tra'; Detail = 'Dữ liệu export từ phần mềm VNACCS và sổ sách kế toán tương ứng.' },
    @{ Field = 'Hồ sơ chứng từ lưu trữ'; Detail = 'Hợp đồng, Invoice, P/L, B/L, C/O, chứng từ thanh toán ngân hàng, báo cáo quyết toán, định mức.' },
    @{ Field = 'Báo cáo tài chính & Sổ kho kế toán'; Detail = 'Số liệu tài khoản 152, 154, 155, 131, 331 để đối chiếu chéo với số liệu khai báo hải quan.' }
)
$Checklist = @(
    'Checklist tự kiểm toán hải quan nội bộ theo 4 nhóm rủi ro (HS, C/O, Trị giá, Quyết toán).',
    'Danh mục sắp xếp hồ sơ 5 năm chuẩn bị đón đoàn KTSTQ.',
    'Mẫu văn bản giải trình chênh lệch số liệu hoặc bảo vệ quan điểm phân loại mã HS.',
    'Quy trình phối hợp liên phòng ban (XNK - Kế toán - Kho) trong kỳ kiểm tra.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Chuẩn bị hồ sơ và giải trình khi kiểm tra sau thông quan hải quan'
            Category = 'Xuất Nhập Khẩu, Hải quan & Logistics'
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
