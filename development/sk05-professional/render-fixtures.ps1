$ErrorActionPreference='Stop'
$word=New-Object -ComObject Word.Application
try {
    $word.Visible=$false
    $oldLinks=$word.Options.UpdateLinksAtOpen
    $oldFields=$word.Options.UpdateFieldsAtPrint
    $word.Options.UpdateLinksAtOpen=$false
    $word.Options.UpdateFieldsAtPrint=$false
    $word.DisplayAlerts=0
    $word.AutomationSecurity=3
    foreach($id in 'A1','A2','A3','B','after','B2'){
        $stem=Join-Path $PSScriptRoot "fixtures/$id"
        $doc=$word.Documents.Open("$stem.docx",$false,$true,$false)
        try {
            $doc.Repaginate()
            Write-Output "$id Word $($word.Version) pages=$($doc.ComputeStatistics(2))"
            $doc.ExportAsFixedFormat("$stem.pdf",17,$false,0,0,1,1,0,$false)
        } finally { $doc.Close(0) }
    }
} finally { $word.Options.UpdateLinksAtOpen=$oldLinks
    $word.Options.UpdateFieldsAtPrint=$oldFields
    $word.Quit() }
