"""Read each actual browser download with independent Office libraries."""
from pathlib import Path
import sys
from docx import Document
from openpyxl import load_workbook

def main(root):
    files=list(root.glob('*.docx'))+list(root.glob('*.xlsx'))
    assert len(files)==18,len(files)
    for f in files:
        if f.suffix=='.docx':
            rows=[p.text for p in Document(f).paragraphs]
            flat='\n'.join(rows)
            assert rows[0]=='DỰ THẢO ĐÀO TẠO | Chưa duyệt, không phát hành.'
        else:
            rows=list(load_workbook(f,read_only=True).active.values)
            flat='\n'.join(str(c) for r in rows for c in r)
            assert rows[0][:2]==('DỰ THẢO ĐÀO TẠO','Chưa duyệt, không phát hành.')
            assert isinstance(rows[2][1],int)
        if '-meeting-' in f.name:assert 'Chủ trì của NV-C' in flat and 'NV-H' in flat
        if '-dossier-' in f.name and '-source-dossier-' not in f.name:
            assert 'Số lượng nhận khai báo: 7' in flat and 'Ngày nhận khai báo:' not in flat
        if '-source-dossier-' in f.name:assert 'Quy tắc mô phỏng A' in flat and 'S03' in flat
    print('Chromium download round-trip:',len(files),'DOCX/XLSX files')
if __name__=='__main__':main(Path(sys.argv[1]))
