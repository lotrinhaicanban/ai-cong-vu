$ErrorActionPreference='Stop'
$excel=New-Object -ComObject Excel.Application
try {
    $excel.Visible=$false
    $excel.DisplayAlerts=$false
    $excel.AutomationSecurity=3
    $gold=Get-Content -Raw -Encoding UTF8 "$PSScriptRoot/expected.json"|ConvertFrom-Json
    foreach($id in 'tuan','thang','tien-do'){
        $file=Join-Path $PSScriptRoot "samples/$id.xlsx"
        $book=$excel.Workbooks.Open($file,0,$false)
        try {
            $book.Styles.Item('Normal').Font.Name='Arial'
            $book.Styles.Item('Normal').Font.Size=10
            $excel.Calculation=2
            $excel.Iteration=$true
            $excel.MaxIterations=100
            $excel.MaxChange=0.001
            $excel.CalculateFullRebuild()
            $out=$book.Sheets.Item('BAO_CAO')
            $src=$book.Sheets.Item('DU_LIEU_NGUON')
            $last=$src.Cells.Item(500,3).End(-4162).Row
            foreach($sheet in $book.Worksheets){
                $sheet.Activate()
                $sheet.Columns.Item(1).ColumnWidth=2
                $sheet.Rows.Item(2).RowHeight=26
                $sheet.Rows.Item(5).RowHeight=14
                $sheet.PageSetup.Orientation=2
                $sheet.PageSetup.Zoom=$false
                $sheet.PageSetup.FitToPagesWide=1
                $sheet.PageSetup.FitToPagesTall=1
                $sheet.PageSetup.PrintTitleRows='$1:$5'
                $sheet.PageSetup.PrintArea=$sheet.UsedRange.Address()
                $sheet.UsedRange.Font.Name='Arial'
                $sheet.Columns.Item(2).ColumnWidth=[math]::Max([double]$sheet.Columns.Item(2).ColumnWidth,26.0)
                if($sheet.Name -eq 'TONG_HOP'){$sheet.PageSetup.PrintArea='$A$1:$D$18'}
                if($sheet.Name -eq 'HUONG_DAN'){$sheet.PageSetup.PrintArea='$A$1:$C$11'}
                if($sheet.Name -eq 'KIEM_TRA'){$sheet.PageSetup.PrintArea='$A$1:$C$8'}
                if($sheet.Name -eq 'TRUY_VET'){$sheet.PageSetup.PrintArea='$A$1:$D$18'}
                $sheet.UsedRange.VerticalAlignment=-4108
                if($sheet.Name -eq 'BAO_CAO'){
                    $sheet.PageSetup.PrintArea='$A$1:$N$22'
                    $sheet.Columns.Item(3).ColumnWidth=29
                    $chart=$sheet.ChartObjects(1)
                    $chart.Left=$sheet.Range('F5').Left
                    $chart.Width=350
                    $chart.Height=192
                    $chart.Chart.Axes(2).MinimumScale=0
                }
                if($sheet.Name -eq 'DU_LIEU_NGUON'){
                    if(!$sheet.AutoFilterMode){$sheet.Range("B5:K$last").AutoFilter()|Out-Null}
                    $excel.ActiveWindow.FreezePanes=$false
                    $excel.ActiveWindow.SplitColumn=3
                    $excel.ActiveWindow.SplitRow=5
                    $excel.ActiveWindow.FreezePanes=$true
                }
            }
            $out.Activate()
            $excel.CalculateFullRebuild()
            for($i=0;$i -lt 13;$i++){
                $got=$out.Cells.Item((6+$i),3).Value2
                if($i -in 3,6,7,11,12){$got=100*$got}
                if([math]::Abs($got-$gold.$id[$i]) -gt 0.000001){throw "$id $i $got"}
            }
            $book.RemovePersonalInformation=$true
            $book.Save()
            $book.ExportAsFixedFormat(0,"$env:TEMP/013c-$id.pdf")
            $src.Range('G6').ClearContents()|Out-Null
            $excel.CalculateFull()
            if($out.Range('C7').Value2 -is [double]){throw 'blank'}
            if($out.Range('C6').Value2 -ne $gold.$id[0]){throw 'unaffected plan'}
            $src.Range('G6:H6').Value2=0.0
            $excel.CalculateFull()
            if($out.Range('C7').Value2 -ne $excel.WorksheetFunction.Sum($src.Range("G7:G$last"))){throw 'zero'}
            $src.Range('F6').Value2=0.0
            $excel.CalculateFull()
            if($src.Range('J6').Value2 -is [double]){throw 'zero denominator'}
            Write-Output "$id Excel $($excel.Version) 13 values, blank and zero OK"
        } finally {$book.Close($false)}
    }
} finally {$excel.Quit()}
