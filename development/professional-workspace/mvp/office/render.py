"""Local Office renderer; snapshot only, no formulas/links; no model/network calls."""
from pathlib import Path
import datetime as dt
import importlib.util,os,re,shutil,subprocess,sys,math,textwrap
import runner as r
from model import DRAFT,disp

FONT="Times New Roman"
NAVY="174760"; PALE="EEF5F6"
OLD_OFFICE_SHA="f505c789717d9b7b98717d554d69dfbe6bb6e0f7f0ea3332416b2133eacc024f"
def dependencies():
    for name in ("docx","openpyxl","fitz"):
        r.need(importlib.util.find_spec(name) is not None,"MISSING_OFFICE_DEPENDENCIES")
def base_doc(root):
    # Reuse exact pinned existing AICV A4/TNR draft template; no legacy SK imports.
    raw=r.pinned(root,"development/office.py",OLD_OFFICE_SHA)
    namespace={"__name__":"aicv_pinned_office"}
    exec(compile(raw,"pinned-office.py","exec"),namespace)
    return namespace["document"]()
def metadata(m):
    return [["Tác vụ",m["task_id"]],["Phiên bản Skill",m["version"]],["Trạng thái dự thảo",m["state"]],
      ["Run ID",m["run_id"]],["SHA-256 input",m["input_sha256"]],["SHA-256 kết quả",m["result_sha256"]],
      ["Phương thức",m["method"]],["Được phép phát hành",False],["Cần người rà soát",True]]
def primary(m):
    """Single cross-format layout model. Every main row has an exact source pointer in report.json."""
    blocks=[("Thông tin phiên xử lý",["Trường","Giá trị"],metadata(m)),
      ("Dữ kiện và trạng thái khai báo",["Trường","Giá trị"],[[x["label"],x["value"]] for x in m["summary"]])]
    if m["message"]:
        blocks.append(("Nội dung trao đổi nội bộ",["Dự thảo chưa gửi"],[[m["message"]["value"]]]))
    for t in m["tables"]:blocks.append((t["title"],t["headers"],[[c["value"] for c in row] for row in t["rows"]]))
    blocks.extend([("Giới hạn và điều kiện",["Nội dung"],[[x["value"]] for x in m["limitations"]]),
        ("Phiếu rà soát chưa hoàn thành",["Nội dung cần kiểm"],[[x["value"]] for x in m["checklist"]])])
    return blocks
def table_doc(doc,headers,rows):
    from docx.shared import Mm,Pt,RGBColor
    from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
    from docx.oxml import OxmlElement
    from docx.oxml.ns import qn
    n=len(headers)
    # Size columns from actual content (prose gets more space). Total exactly 161 mm.
    weights=[]
    for i,h in enumerate(headers):
        values=[disp(row[i]) for row in rows]
        mx=max([len(h),*map(len,values)])
        weights.append(min(5.5,max(1.0,math.sqrt(mx/9))))
    widths=[161*w/sum(weights) for w in weights]
    table=doc.add_table(rows=0,cols=n);table.autofit=False;table.style="Table Grid"
    for c,w in zip(table.columns,widths):c.width=Mm(w)
    if not rows:rows=[] # empty table header only, explicitly annotated outside by caller
    for i,items in enumerate([headers]+rows):
        row=table.add_row();prop=row._tr.get_or_add_trPr();prop.append(OxmlElement("w:cantSplit"))
        if i==0:prop.append(OxmlElement("w:tblHeader"))
        for j,(c,w,value) in enumerate(zip(row.cells,widths,items)):
            c.width=Mm(w);c.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.TOP
            sh=OxmlElement("w:shd");sh.set(qn("w:fill"),NAVY if i==0 else PALE if i%2==0 else "FFFFFF");c._tc.get_or_add_tcPr().append(sh)
            para=c.paragraphs[0];para.paragraph_format.space_before=Pt(3);para.paragraph_format.space_after=Pt(3);para.paragraph_format.line_spacing=1.05
            run=para.add_run(disp(value));run.font.name=FONT;run.font.size=Pt(11)
            if i==0:run.bold=True;run.font.color.rgb=RGBColor.from_string("FFFFFF");para.paragraph_format.keep_with_next=True
            elif type(value) is int:
                from docx.enum.text import WD_ALIGN_PARAGRAPH
                para.alignment=WD_ALIGN_PARAGRAPH.RIGHT
    return table
def make_docx(m,path,root):
    from docx.shared import Pt,RGBColor
    from docx.oxml.ns import qn
    doc=base_doc(root)
    for style in ["Title","Heading 1","Heading 2","Normal","Header","Footer"]:
        st=doc.styles[style];st.font.name=FONT;st.font.color.rgb=RGBColor.from_string("000000")
        st.font.size=Pt(18 if style=="Title" else 15 if style.startswith("Heading") else 12 if style=="Normal" else 10)
        for k in ("asciiTheme","hAnsiTheme","eastAsiaTheme","cstheme"):
            fonts=st.element.xpath("./w:rPr/w:rFonts")
            if fonts:fonts[0].attrib.pop(qn("w:"+k),None)
    doc.core_properties.title=m["title"];doc.core_properties.author="AI Công Vụ";doc.core_properties.subject=DRAFT
    doc.add_heading(m["title"],0)
    doc.add_paragraph("Dự thảo phục vụ đào tạo; dữ liệu mô phỏng. Chưa ký, chưa gửi và không cấp số văn bản.")
    for title,headers,rows in primary(m):
        heading=doc.add_heading(title,1);heading.paragraph_format.keep_with_next=True
        if rows:table_doc(doc,headers,rows)
        else:doc.add_paragraph("Không có mục trong phạm vi dữ liệu này.")
    doc.add_heading("Truy vết",1)
    doc.add_paragraph("Đoạn nguồn: "+(", ".join(x["ref"] for x in m["source_refs"]) or "(rỗng)"))
    doc.add_paragraph("SHA và nguyên văn theo từng đường dẫn dữ liệu được lưu trong report.json và sổ Excel. Bản Word chỉ trình bày các trường chính; không xác nhận tính pháp lý hoặc thẩm quyền.")
    doc.save(path)
def verify_docx(m,path):
    from docx import Document
    doc=Document(path)
    expected=[[[disp(v) for v in row] for row in [headers]+rows] for _,headers,rows in primary(m) if rows]
    actual=[[[c.text for c in row.cells] for row in table.rows] for table in doc.tables]
    r.need(actual==expected,"DOCX_VALUES")
    r.need(doc.sections[0].header.paragraphs[0].text==DRAFT,"DOCX_DRAFT")
    r.need(doc.paragraphs[0].text==m["title"],"DOCX_TITLE")
    return sum(len(row) for tbl in expected for row in tbl)

def excel_value(v):
    if type(v) is str and re.fullmatch(r"\d{4}-\d{2}-\d{2}",v):
        try:
            date=dt.date.fromisoformat(v)
            if date>=dt.date(1900,3,1):return date
        except ValueError:pass
    # Calc may save native booleans as TRUE()/FALSE() formulas. Keep literal text
    # in the snapshot and retain the exact boolean type in the JSON ledger.
    if type(v) is bool:return disp(v)
    if type(v) is int or v is None:return v
    if isinstance(v,list):return disp(v)
    if type(v) is str:return v if v!="" else "(chuỗi rỗng)"
    raise r.Block("XLSX_TYPE")
def workbook_tables(m):
    # Primary, scrollable tables are snapshots; ledger separately retains JSON type/value.
    base=primary(m)
    rows=[]
    for _,headers,items in base[:2]:
        rows+=items
    tables=[("Tong-quan",m["title"],["Trường","Giá trị"],rows)]
    for i,(title,headers,items) in enumerate(base[2:],1):
        tables.append((f"KQ{i:02}",title,headers,items))
    tables.append(("Nguon","Truy vết đoạn và SHA-256",["Đoạn nguồn","SHA-256"],[[x["ref"],x["source_sha256"]] for x in m["source_refs"]]))
    tables.append(("Du-lieu","Dữ liệu gốc của view theo đường dẫn JSON",["Đường dẫn","Kiểu JSON","Giá trị JSON nguyên bản"],
        [[x["path"],x["kind"],r.canon(x["value"]).decode()] for x in m["ledger"]]))
    return tables
def literal(cell,value,convert=True):
    from openpyxl.styles import Alignment
    v=excel_value(value) if convert else value
    # All strings written explicitly as text, even formula-looking ones or Excel error names.
    if isinstance(v,str):
        r.need(len(v)<=32767,"XLSX_STRING_LIMIT");cell.value=v;cell.data_type="s";cell.number_format="@"
    else:
        if type(v) is int:r.need(abs(v)<10**15,"XLSX_NUMERIC_PRECISION")
        cell.value=v
        if isinstance(v,dt.date):cell.number_format="yyyy-mm-dd"
        elif type(v) is int:cell.number_format="0"
    cell.alignment=Alignment(horizontal="right" if type(v) is int else "left",vertical="center",wrap_text=True)
def make_xlsx(m,path):
    from openpyxl import Workbook
    from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
    from openpyxl.utils import get_column_letter
    from openpyxl.workbook.properties import CalcProperties
    from openpyxl.worksheet.dimensions import ColumnDimension
    wb=Workbook();wb.remove(wb.active);wb._named_styles[0].font=Font(name="Arial",size=10,color="142F45")
    wb.calculation=CalcProperties(calcMode="auto")
    wb.properties.creator="AI Công Vụ";wb.properties.title=m["title"];wb.properties.subject=DRAFT
    for name,title,heads,rows in workbook_tables(m):
        ws=wb.create_sheet(name);ws.sheet_view.showGridLines=False;ws.sheet_view.zoomScale=90
        ws.column_dimensions["A"].width=2
        widths=[]
        for i,h in enumerate(heads):
            v=[disp(x[i]) for x in rows]
            if name=="Du-lieu":w=[56,14,80][i]
            elif name=="Tong-quan":w=[36,78][i]
            elif name=="Nguon":w=[22,73][i]
            elif len(heads)==1:w=105
            else:w=min(65,max(15,len(h)+3,min(max([0]+[len(s) for s in v])+2,60)))
            widths.append(w);ws.column_dimensions[get_column_letter(i+2)].width=w
        # Merge only decorative title/status rows; never merge data cells.
        for coord,v in [("B2",title),("B3",name),("B4",DRAFT)]:
            literal(ws[coord],v,False);ws[coord].font=Font(name="Arial",size=14 if coord=="B2" else 10,bold=coord!="B3",color=NAVY)
        if len(heads)>1:
            for rw in (2,4):ws.merge_cells(start_row=rw,start_column=2,end_row=rw,end_column=len(heads)+1)
        ws.row_dimensions[2].height=max(27,19*math.ceil(len(title)/max(8,sum(widths)*.7))+5)
        ws.row_dimensions[3].height=18
        ws.row_dimensions[4].height=max(22,14*math.ceil(len(DRAFT)/max(8,sum(widths)*.82))+5)
        for c in range(2,len(heads)+2):ws.cell(2,c).border=Border(bottom=Side(style="thin",color=NAVY))
        for j,h in enumerate(heads,2):
            c=ws.cell(6,j);literal(c,h,False);c.font=Font(name="Arial",size=10,bold=True,color="FFFFFF")
            c.fill=PatternFill("solid",fgColor=NAVY);c.alignment=Alignment(horizontal="center",vertical="center",wrap_text=True)
        ws.row_dimensions[6].height=28
        for i,row in enumerate(rows,7):
            scale=1
            for j,value in enumerate(row,2):
                c=ws.cell(i,j);literal(c,value,convert=name!="Du-lieu")
                c.font=Font(name="Arial",size=10,color="142F45")
                if i%2==0:c.fill=PatternFill("solid",fgColor=PALE)
                s=disp(value);w=widths[j-2]
                scale=max(scale,sum(max(1,math.ceil(len(line)/max(8,w*.82))) for line in s.splitlines()) or 1)
            ws.row_dimensions[i].height=min(400,14*scale+5)
        last=max(6,6+len(rows))
        end=get_column_letter(len(heads)+1)
        ws.auto_filter.ref=f"B6:{end}{last}";ws.freeze_panes="C7" if len(heads)>1 else "B7"
        ws.sheet_properties.pageSetUpPr.fitToPage=True;ws.page_setup.orientation="landscape";ws.page_setup.paperSize=ws.PAPERSIZE_A4
        ws.page_setup.fitToWidth=1;ws.page_setup.fitToHeight=0
        for attr in ("left","right","top","bottom"):setattr(ws.page_margins,attr,.25)
        # Ledger/source are electronic audit sheets, not part of the printed report.
        ws.print_area=f"A1:{end}{last}" if name not in ("Du-lieu","Nguon") else "A1"
        ws.print_title_rows="1:6"
    wb.active=0;wb.save(path)
def verify_xlsx(m,path,roundtrip=False):
    from openpyxl import load_workbook
    wb=load_workbook(path,data_only=False);expected=workbook_tables(m)
    r.need(wb.sheetnames==[x[0] for x in expected],"XLSX_SHEETS")
    count=0
    for name,title,heads,rows in expected:
        s=wb[name];r.need(s["B2"].value==title and s["B4"].value==DRAFT,"XLSX_DRAFT")
        r.need([s.cell(6,j).value for j in range(2,len(heads)+2)]==heads,"XLSX_HEADERS")
        for i,row in enumerate(rows,7):
            for j,v in enumerate(row,2):
                e=excel_value(v) if name!="Du-lieu" else v;a=s.cell(i,j)
                av=a.value
                if isinstance(e,dt.date) and isinstance(av,dt.datetime):av=av.date()
                r.need(type(av) is type(e) and av==e,"XLSX_VALUES")
                r.need(a.data_type not in ("f","e") and a.hyperlink is None,"XLSX_FORMULA_OR_LINK")
                if isinstance(e,str):r.need(a.data_type=="s","XLSX_TEXT_TYPE")
                count+=1
        r.need(all(c.data_type not in ("f","e") and c.hyperlink is None for row in s for c in row),"XLSX_FORMULA_OR_LINK")
        if not roundtrip:r.need(s.freeze_panes is not None and s.auto_filter.ref is not None,"XLSX_NAV")
    wb.close();return count

def resolve_renderer(choice):
    r.need(choice in ("auto","libreoffice","word"),"RENDERER_CHOICE")
    if choice in ("auto","word") and os.name=="nt":
        ps=Path(os.environ.get("SystemRoot",r"C:\Windows"))/"System32/WindowsPowerShell/v1.0/powershell.exe"
        if ps.is_file():return "word",str(ps)
    if choice in ("auto","libreoffice"):
        lo=shutil.which("soffice") or shutil.which("libreoffice")
        if not lo and os.name=="nt":
            for name in ("ProgramFiles","ProgramFiles(x86)"):
                cand=Path(os.environ.get(name,"C:/Program Files"))/"LibreOffice/program/soffice.exe"
                if cand.is_file():lo=str(cand);break
        if lo:return "libreoffice",lo
    raise r.Block("PDF_RENDERER_UNAVAILABLE")
def render_pdf(docx,pdf,choice="auto"):
    kind,exe=resolve_renderer(choice)
    docx=docx.resolve();pdf=pdf.resolve()
    if kind=="word":
        script=Path(__file__).with_name("render-word.ps1").resolve()
        argv=[exe,"-NoProfile","-NonInteractive","-File",str(script),str(docx),str(pdf)]
    else:
        profile=(pdf.parent/"lo-profile").resolve()
        argv=[exe,"--headless","-env:UserInstallation="+profile.as_uri(),"--convert-to","pdf:writer_pdf_Export","--outdir",str(pdf.parent),str(docx)]
    try:p=subprocess.run(argv,stdout=subprocess.PIPE,stderr=subprocess.PIPE,timeout=90,shell=False,check=False)
    except subprocess.TimeoutExpired:raise r.Block("PDF_TIMEOUT") from None
    r.need(p.returncode==0 and pdf.is_file() and pdf.stat().st_size>0,"PDF_RENDER_FAILED")
    if kind=="libreoffice" and profile.exists():shutil.rmtree(profile)
    return kind

def compact(t):
    # Text extraction may wrap at layout boundaries; exact originals are separately checked in DOCX/XLSX.
    return re.sub(r"\s+","",t).replace("\u00ad","")
def verify_pdf(m,path):
    import fitz
    alltext=[];fonts=set()
    with fitz.open(path) as pdf:
        r.need(1<=len(pdf)<=30,"PDF_PAGE_COUNT")
        for pg in pdf:
            text=pg.get_text()
            r.need(compact(DRAFT) in compact(text),"PDF_DRAFT_HEADER")
            r.need(len(compact(text.replace(DRAFT,"")))>45 and "�" not in text,"PDF_BLANK_OR_GLYPH")
            for block in pg.get_text("blocks"):
                x0,y0,x1,y1,*_=block
                r.need(x0>=-1 and y0>=-1 and x1<=pg.rect.width+1 and y1<=pg.rect.height+1,"PDF_OUTSIDE_PAGE")
            pix=pg.get_pixmap(matrix=fitz.Matrix(.8,.8),alpha=False)
            r.need(pix.width>0 and pix.height>0,"PDF_RENDER_EMPTY")
            fonts.update(x[3] for x in pg.get_fonts())
            alltext.append(text)
        pages=len(pdf)
    text=compact("\n".join(alltext))
    values=[m["title"]]+[disp(v) for _,heads,rows in primary(m) for row in rows for v in row]
    for val in values:
        r.need(compact(val) in text,"PDF_TEXT_MISMATCH")
    return dict(pages=pages,visible_values_checked=len(values),fonts=sorted(fonts))
