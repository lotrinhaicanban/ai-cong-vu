"""Explicit local-only Office export; optional after the existing launcher saves JSON."""
from pathlib import Path
import sys
import runner

def export_dialog(root,src):
    from tkinter import messagebox
    try:
        import office_export
        dest=office_export.export(Path(src),True,None)['output_dir']
        messagebox.showinfo('Đã xuất Office','Word, Excel, PDF và hồ sơ đối chiếu đã lưu tại:\n'+str(dest)+'\nDự thảo chưa duyệt.',parent=root)
        return True
    except runner.Block as e:
        messagebox.showerror('Dừng xuất Office',str(e)+'\nKết quả JSON vẫn được giữ nguyên. Xem START-HERE.md.',parent=root)
    except Exception:
        messagebox.showerror('Dừng xuất Office','Lỗi thư viện hoặc tệp. Kết quả JSON vẫn được giữ nguyên. Xem START-HERE.md.',parent=root)
    return False

def main():
    try:
        import tkinter as tk
        from tkinter import messagebox,filedialog
        root=tk.Tk();root.withdraw()
    except Exception:
        print('GUI_NOT_AVAILABLE. Use office_export.py --help');return 2
    try:
        if not messagebox.askyesno('Quyền xử lý','Chỉ xuất kết quả Workspace giả lập được phép, không nghi nhạy cảm. Xác nhận trước khi chọn tệp?',parent=root,default='no'):return 2
        src=filedialog.askopenfilename(title='Chọn aicv-result-…json',filetypes=[('JSON','*.json')],parent=root)
        if not src:return 0
        return 0 if export_dialog(root,src) else 2
    finally:root.destroy()
if __name__=='__main__':sys.exit(main())
