$ErrorActionPreference='Stop'
$excel=New-Object -ComObject Excel.Application
try{
    $excel.Visible=$false
    $excel.DisplayAlerts=$false
    $excel.AutomationSecurity=3
    $book=$excel.Workbooks.Open((Join-Path $PSScriptRoot 'samples/kiem-tra.xlsx'),0,$false)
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
        $alert=$k.Range('F6:F29').FormatConditions.Add(2,1,'=F6="Lỗi chưa xử lý"')
        $alert.Interior.Color=13431551
        $book.Sheets.Item(1).Activate()
        $excel.CalculateFullRebuild()
        $book.Save()
        $book.ExportAsFixedFormat(0,"$env:TEMP/013f-x.pdf")
        $f=$book.Sheets.Item('PHAT_HIEN')
        $f.Range('C6').Value2='invalid'
        $f.Range('H6').ClearContents()|Out-Null
        $book.Sheets.Item('BANG_CHUNG').Range('D6').ClearContents()|Out-Null
        $excel.CalculateFullRebuild()
        Write-Output "Excel $($excel.Version) $($k.Range('C6').Text) $($k.Range('D6').Text) $($k.Range('E6').Text)"
    }finally{$book.Close($false)}
}finally{$excel.Quit()}
