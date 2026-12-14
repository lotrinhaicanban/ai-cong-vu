$ErrorActionPreference='Stop'
$excel=New-Object -ComObject Excel.Application
try{
    $excel.Visible=$false
    $excel.DisplayAlerts=$false
    $excel.AutomationSecurity=3
    $book=$excel.Workbooks.Open((Join-Path $PSScriptRoot 'samples/quality.xlsx'),0,$false)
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
        $k=$book.Sheets.Item('KIEM_TRA')
        $book.Sheets.Item(1).Activate()
        $excel.CalculateFullRebuild()
        $book.Save()
        $r=$book.Sheets.Item('TEST_RUNS')
        $r.Range('B6').Value2='MOCK'
        $r.Range('B7').Value2='MOCK'
        $r.Range('D6').Value2='wrong'
        $excel.CalculateFullRebuild()
        Write-Output "Excel $($excel.Version) $($k.Range('C6').Text) $($k.Range('D6').Text) $($k.Range('E6').Text)"
    }finally{$book.Close($false)}
}finally{$excel.Quit()}
