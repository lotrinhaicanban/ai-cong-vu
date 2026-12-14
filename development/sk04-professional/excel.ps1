$ErrorActionPreference='Stop'
$excel=New-Object -ComObject Excel.Application
try{
    $excel.Visible=$false
    $excel.DisplayAlerts=$false
    $excel.AutomationSecurity=3
    foreach($id in 'A','B','C'){
    $book=$excel.Workbooks.Open((Join-Path $PSScriptRoot "samples/$id.xlsx"),0,$false)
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
        $book.Sheets.Item(1).Activate()
        # Restore significant edge spaces in validated Text cells before first save.
        $data=Get-Content -Encoding UTF8 -Raw "$PSScriptRoot/samples/$id.json"|ConvertFrom-Json
        $row=6
        $trace=6
        foreach($entry in $data.rows){
            if(!$entry.eligible){continue}
            $col=3
            foreach($cell in $entry.cells){
                foreach($pair in @(@('DU_LIEU_GOC','raw',4),@('DU_LIEU_CHUAN_HOA','norm',5))){
                    $value=[string]$cell.($pair[1])
                    if($value.Trim() -cne $value){
                        if($value.Trim() -match '^[=+@-]'){throw 'unsafe'}
                        $book.Sheets.Item($pair[0]).Cells.Item($row,$col).Value2=$value
                        $book.Sheets.Item('TRUY_VET').Cells.Item($trace,$pair[2]).Value2=$value
                    }
                }
                $col++
                $trace++
            }
            $row++
        }
        $book.Save()
        $book.ExportAsFixedFormat(0,"$env:TEMP/013e-$id.pdf")
        Write-Output "Excel $($excel.Version) $id"
    }finally{$book.Close($false)}
    }
}finally{$excel.Quit()}
