"""Explicit local file picker; no HTTP listener and no directory monitoring."""
import os,sys
from pathlib import Path
import runner

def main():
    try:
        import tkinter as tk
        from tkinter import filedialog,messagebox
        root=tk.Tk();root.withdraw()
    except Exception:
        print("GUI_NOT_AVAILABLE. Use runner.py --confirm-synthetic --request FILE --out NEW_FILE")
        return 2
    try:
        allowed=messagebox.askyesno("AI Công Vụ — quyền xử lý",
            "Chỉ chọn JSON yêu cầu do Workspace tạo, chứa dữ liệu giả lập được phép, không nghi nhạy cảm.\nBạn xác nhận phạm vi này trước khi mở tệp?",parent=root,default="no")
        if not allowed:return 2
        src=filedialog.askopenfilename(title="Chọn aicv-request-…json (tệp local)",filetypes=[("JSON","*.json")],parent=root)
        if not src:return 0
        result=runner.process(Path(src),True)
        name="aicv-result-"+result["request"]["run_id"]+".json"
        dest=filedialog.asksaveasfilename(title="Lưu kết quả vào tệp mới",initialdir=str(Path(src).parent),initialfile=name,
            defaultextension=".json",filetypes=[("JSON","*.json")],parent=root)
        if not dest:return 0
        runner.save_new(result,Path(dest))
        if messagebox.askyesno("Xuất Office", "Tạo cùng lúc Word, Excel và PDF từ kết quả vừa lưu? (Dự thảo, không phí API.)",parent=root,default="yes"):
            from office_launcher import export_dialog
            export_dialog(root,dest)
        messagebox.showinfo("Đã chạy ngoại tuyến","Đã tạo JSON dự thảo chưa duyệt. Trở lại Workspace và chọn Nhập kết quả JSON.",parent=root)
        return 0
    except runner.Block as e:
        messagebox.showerror("Dừng xử lý","Không tạo kết quả: "+str(e),parent=root);return 2
    except (OSError,ValueError,TypeError,KeyError,UnicodeError,RecursionError):
        messagebox.showerror("Dừng xử lý","Lỗi input/output. Không tạo kết quả.",parent=root);return 2
    finally:root.destroy()
if __name__=="__main__":sys.exit(main())
