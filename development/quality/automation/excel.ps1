$ErrorActionPreference='Stop'
$excel=New-Object -ComObject Excel.Application
try{
    $excel.Visible=$false
    $excel.DisplayAlerts=$false
    $excel.AutomationSecurity=3
    $book=$excel.Workbooks.Open((Join-Path $PSScriptRoot 'samples/automation.xlsx'),0,$false)
    try{
        $book.RemovePersonalInformation=$true
        foreach($s in $book.Worksheets){
            $s.Activate()
            $s.UsedRange.Font.Name='Arial'
            $s.Rows.Item(2).RowHeight=32
            $s.Rows.Item(5).RowHeight=27
            $s.Range('B5').CurrentRegion.AutoFilter()|Out-Null
            $excel.ActiveWindow.SplitRow=5
            $excel.ActiveWindow.SplitColumn=2
            $excel.ActiveWindow.FreezePanes=$true
            $s.PageSetup.Orientation=2
            $s.PageSetup.Zoom=$false
            $s.PageSetup.FitToPagesWide=1
            $s.PageSetup.FitToPagesTall=$false
            $s.PageSetup.PrintTitleRows='$1:$5'
        }

        $book.Sheets.Item(1).Activate()
        $excel.CalculateFullRebuild()
        $book.Save()
        Write-Output "Excel $($excel.Version)"
    }finally{$book.Close($false)}
}finally{$excel.Quit()}
