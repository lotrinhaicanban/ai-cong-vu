$ErrorActionPreference='Stop'
$excel=New-Object -ComObject Excel.Application
try{
    $excel.Visible=$false
    $excel.DisplayAlerts=$false
    $excel.AutomationSecurity=3
    $book=$excel.Workbooks.Open((Join-Path $PSScriptRoot 'samples/tasks.xlsx'),0,$false)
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
            $s.PageSetup.FitToPagesTall=1
        }
        $k=$book.Sheets.Item('KIEM_TRA')
        $alert=$k.Range('C6:D8').FormatConditions.Add(2,1,'=C6<>"CÓ GHI"')
        $alert.Interior.Color=13431551
        $ref=$k.Range('E6:E8').FormatConditions.Add(2,1,'=E6="Kiểm nguồn"')
        $ref.Interior.Color=13431551
        $book.Sheets.Item(1).Activate()
        $excel.CalculateFullRebuild()
        $book.Save()
        $book.ExportAsFixedFormat(0,"$env:TEMP/013d-x.pdf")
        $v=$k.Range('E6').Text
        $book.Sheets.Item('NHIEM_VU').Range('M6').Value2='S99'
        $excel.CalculateFullRebuild()
        Write-Output "Excel $($excel.Version) $v -> $($k.Range('E6').Text)"
        if($k.Range('E6').Text -eq $v){throw 'reference'}
    }finally{$book.Close($false)}
}finally{$excel.Quit()}
