<#
.SYNOPSIS
PowerShell runner for standalone skill repository mkt-packaging-unboxing-experience.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/mkt-packaging-unboxing-experience'
)

$ErrorActionPreference = 'Stop'
$SkillId = '173'
$SkillSlug = 'mkt-packaging-unboxing-experience'
$RepoUrl = 'https://github.com/vbc-official/mkt-packaging-unboxing-experience.git'

$RequiredInputs = @(
    @{ Field = 'Loại sản phẩm & Giá trị đơn'; Detail = 'Sản phẩm dễ vỡ hay bền, kích thước đóng gói, mức giá (phổ thông hay cao cấp/quà tặng).' },
    @{ Field = 'Mục tiêu điểm chạm mở hộp'; Detail = 'Xin đánh giá 5 sao, hướng dẫn sử dụng đúng cách để giảm khiếu nại, mời vào cộng đồng hay tặng mã mua lần sau.' },
    @{ Field = 'Ngân sách bao bì/in ấn thêm'; Detail = 'Chi phí tối đa cho phép trên mỗi đơn hàng (ví dụ: 2.000đ - 15.000đ/đơn).' },
    @{ Field = 'Kênh bán hàng chủ lực'; Detail = 'Website/Social tự giao hay qua sàn TMĐT (Shopee, TikTok Shop, Lazada) để tuân thủ quy định chèn thông tin.' }
)
$Checklist = @(
    'Sơ đồ các lớp trải nghiệm mở hộp (Ngoài hộp - Nắp trong - Lớp lót - Thiệp/Tem).',
    'Nội dung hoàn chỉnh cho Thiệp cảm ơn 2 mặt (Lời chào, Hướng dẫn nhanh, Hỗ trợ, CTA mã QR).',
    'Gợi ý phương án tối ưu chi phí in ấn theo 2 mức ngân sách (Tiết kiệm vs. Cao cấp).',
    'Checklist kiểm tra nhãn hàng hóa NĐ 43/2017 và quy định sàn TMĐT.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Tối ưu bao bì, thiệp cảm ơn và trải nghiệm mở hộp (Unboxing)'
            Category = 'SEO, Nội dung, Social & Thương hiệu'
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
