$ErrorActionPreference='Stop'
$word=New-Object -ComObject Word.Application
try {
    $word.Visible=$false
    $word.DisplayAlerts=0
    $word.AutomationSecurity=3
    foreach($id in 'de-nghi','phoi-hop','cung-cap'){
        $stem=Join-Path $PSScriptRoot "samples/$id"
        $doc=$word.Documents.Open("$stem.docx",$false,$true,$false)
        try {
            $doc.Repaginate()
            Write-Output "$id Word $($word.Version) pages=$($doc.ComputeStatistics(2))"
            $doc.ExportAsFixedFormat("$stem.pdf",17,$false,0,0,1,1,0,$false)
        } finally { $doc.Close(0) }
    }
} finally { $word.Quit() }
