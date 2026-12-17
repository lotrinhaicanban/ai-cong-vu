"""Guided desktop pilot. No browser bridge, account, network or auto-review."""
import sys
import pilot as p
import runner as r

def main():
    try:
        import tkinter as tk
        from tkinter import ttk,filedialog,messagebox
        root=tk.Tk()
    except Exception:
        print('GUI_NOT_AVAILABLE: use PILOT-CLI.cmd or python -B pilot_cli.py');return 3
    pilot=p.Pilot();root.title('AI Công Vụ | Professional Workspace Pilot');root.geometry('1120x800');root.minsize(760,640)
    style=ttk.Style(root);style.configure('TButton',padding=6);style.configure('TLabel',font=('Segoe UI',10))
    header=tk.Frame(root,bg='#123649',padx=18,pady=10);header.pack(fill='x')
    tk.Label(header,text='Professional Workspace',font=('Segoe UI',20,'bold'),fg='white',bg='#123649').pack(anchor='w')
    tk.Label(header,text='PILOT 0.4 DRAFT  ·  Mẫu đào tạo  ·  Offline  ·  SK04 khóa',fg='#c7f0e6',bg='#123649').pack(anchor='w')
    top=ttk.Frame(root,padding=(12,8));top.pack(fill='x')
    allowed=tk.BooleanVar();folder=tk.StringVar(value='Chưa chọn thư mục local')
    perm=ttk.Checkbutton(top,text='Tôi chỉ sử dụng mẫu giả lập được phép, không có nghi ngờ nhạy cảm.',variable=allowed);perm.pack(anchor='w')
    frow=ttk.Frame(top);frow.pack(fill='x',pady=(6,0));choose=ttk.Button(frow,text='Chọn thư mục');choose.pack(side='left')
    ttk.Label(frow,textvariable=folder,wraplength=660).pack(side='left',fill='x',expand=True,padx=8)
    body=ttk.Panedwindow(root,orient='horizontal');body.pack(fill='both',expand=True,padx=12)
    side=ttk.Frame(body,padding=(8,5));mainframe=ttk.Frame(body,padding=(8,5));body.add(side,weight=1);body.add(mainframe,weight=4)
    ttk.Label(side,text='Quy trình thực hành',font=('Segoe UI',12,'bold')).pack(anchor='w')
    keys=tuple(p.CASES);recipe=tk.StringVar(value=keys[0])
    radios=[]
    for key in keys:
        b=ttk.Radiobutton(side,text=p.CASES[key]['title'],value=key,variable=recipe);b.pack(anchor='w',pady=5);radios.append(b)
    desc=tk.StringVar();ttk.Label(side,textvariable=desc,justify='left',wraplength=230).pack(anchor='w',pady=6)
    start=ttk.Button(side,text='Bắt đầu');start.pack(fill='x',pady=3)
    resume=ttk.Button(side,text='Tiếp tục phiên đã lưu');resume.pack(fill='x',pady=3)
    new=ttk.Button(side,text='Đổi quy trình');new.pack(fill='x',pady=3)
    ttk.Separator(side).pack(fill='x',pady=9)
    ttk.Label(side,text='Office · Word / Excel / PDF').pack(anchor='w')
    renderer=ttk.Combobox(side,values=('auto','libreoffice','word'),state='readonly',width=16);renderer.set('auto');renderer.pack(fill='x')
    export=ttk.Button(side,text='Xuất bộ tài liệu');export.pack(fill='x',pady=3)
    opened=tk.StringVar(value='Chưa xuất bộ tài liệu');ttk.Label(side,textvariable=opened,wraplength=230,justify='left').pack(anchor='w',pady=4)
    copy=ttk.Button(side,text='Sao chép đường dẫn');copy.pack(fill='x',pady=3)
    observe=ttk.Button(side,text='Ghi nhận trải nghiệm');observe.pack(fill='x',pady=3)
    progress=tk.StringVar(value='Chọn quy trình để bắt đầu');ttk.Label(mainframe,textvariable=progress,font=('Segoe UI',13,'bold'),wraplength=670).pack(anchor='w')
    bar=ttk.Progressbar(mainframe,maximum=1,value=0);bar.pack(fill='x',pady=5)
    tabs=ttk.Notebook(mainframe);tabs.pack(fill='both',expand=True)
    widgets={}
    for name,title in [('draft','Dự thảo'),('mapping','Chuyển giao'),('queue','Cần rà soát'),('sources','Nguồn')]:
        frame=ttk.Frame(tabs);tabs.add(frame,text=title);txt=tk.Text(frame,wrap='word',font=('Segoe UI',10),padx=10,pady=8,relief='flat',height=10)
        scr=ttk.Scrollbar(frame,command=txt.yview);txt.configure(yscrollcommand=scr.set);scr.pack(side='right',fill='y');txt.pack(fill='both',expand=True);txt.configure(state='disabled');widgets[name]=txt
    gate=ttk.LabelFrame(mainframe,text='Xác nhận tại điểm chuyển (không phải phê duyệt)',padding=7);gate.pack(fill='x',pady=(6,0))
    role=tk.StringVar();roles=ttk.Combobox(gate,values=p.ROLES,textvariable=role,state='readonly',width=18)
    ttk.Label(gate,text='Vai trò khai báo: operator (vận hành), reviewer (rà soát), trainer (đào tạo)').pack(anchor='w');roles.pack(anchor='w')
    checks={k:tk.BooleanVar() for k in p.REVIEW_LABELS};boxes=[]
    for k,v in checks.items():
        b=ttk.Checkbutton(gate,text=p.REVIEW_LABELS[k],variable=v);b.pack(anchor='w');boxes.append(b)
    next_btn=ttk.Button(gate,text='Xác nhận & sang bước tiếp');next_btn.pack(anchor='e',pady=(3,0))
    status=tk.StringVar(value='Xác nhận phạm vi và chọn một thư mục đã tồn tại.')
    ttk.Label(root,textvariable=status,padding=(12,8),wraplength=1000).pack(fill='x')
    shown=None;view=None
    def configure(widget,enabled,active='normal'):widget.configure(state=active if enabled else 'disabled')
    def plan():
        case=p.CASES[recipe.get()];desc.set(case['goal']+'\n\n'+case['focus'])
    def buttons(*_):
        a=pilot.session.allowed;active=pilot.session.job is not None;ready=a and pilot.workspace is not None
        configure(choose,a and not active)
        for b in radios:configure(b,not active)
        configure(start,ready and not active);configure(resume,ready and not active);configure(new,a and active)
        review=bool(a and view and view['can_review'])
        configure(roles,review,'readonly')
        for b in boxes:configure(b,review)
        configure(next_btn,review and role.get() in p.ROLES and all(v.get() for v in checks.values()))
        done=bool(a and view and view['can_export'])
        configure(renderer,done,'readonly');configure(export,done);configure(copy,a and pilot.bundle is not None);configure(observe,a and pilot.bundle is not None)
    def put(txt,s):
        txt.configure(state='normal');txt.delete('1.0','end');txt.insert('1.0',s);txt.configure(state='disabled')
    def refresh(reset=True):
        nonlocal shown,view
        view=None;shown=None
        if reset:
            for v in checks.values():v.set(False)
        if not pilot.session.job:
            for txt in widgets.values():put(txt,'')
            progress.set('Chọn quy trình để bắt đầu');bar.configure(maximum=1,value=0);opened.set('Chưa xuất bộ tài liệu');export.configure(text='Xuất bộ tài liệu')
        else:
            view=pilot.present();shown=view['proposal_sha256'];recipe.set(view['recipe']);plan()
            for k,txt in widgets.items():put(txt,view[k])
            progress.set(f"Bước {view['index']}/{view['total']} · "+view['steps'][view['index']-1]+(' · Hoàn tất kỹ thuật' if view['can_export'] else ''))
            bar.configure(maximum=view['total'],value=view['index']);status.set('Đã lưu '+view['snapshot']+' · Dự thảo chưa duyệt.')
            tabs.select(0)
        buttons()
    def safe(fn):
        root.configure(cursor='watch');root.update_idletasks()
        try:fn()
        except r.Block as exc:messagebox.showerror('Dừng xử lý',str(exc),parent=root)
        except Exception:messagebox.showerror('Dừng xử lý','Lỗi môi trường hoặc dữ liệu local; không tự tiếp tục.',parent=root)
        finally:root.configure(cursor='');buttons()
    def permission():
        pilot.confirm(allowed.get())
        if not allowed.get():folder.set('Chưa chọn thư mục local');role.set('');status.set('Đã xóa phiên RAM; tệp local đã lưu vẫn giữ.')
        refresh()
    def choose_dir():
        d=filedialog.askdirectory(parent=root,title='Chọn một thư mục local đã tồn tại')
        if d:pilot.choose_workspace(d);folder.set(str(pilot.workspace));status.set('Sẵn sàng. Mỗi phiên sẽ lưu vào một thư mục riêng.')
    def start_job():pilot.start(recipe.get());role.set('');refresh()
    def resume_job():
        path=filedialog.askopenfilename(parent=root,initialdir=str(pilot.workspace),title='Chọn snapshot mới nhất trong thư mục pilot',filetypes=[('Job JSON','aicv-job-*.json')])
        if path:pilot.resume(path);role.set('');refresh()
    def new_job():
        if messagebox.askyesno('Đổi quy trình','Giữ các tệp đã lưu và đóng phiên hiện tại?',parent=root):
            pilot.new_case();role.set('');refresh();status.set('Chọn quy trình khác. Không cần chọn lại thư mục.')
    def advance():pilot.advance(shown,role.get(),{k:v.get() for k,v in checks.items()});refresh()
    def do_export():
        path,man=pilot.export(renderer.get());opened.set(f"{len(man['packs'])} bộ (tổng hợp + từng bước)\n{path.name}")
        export.configure(text='Kiểm lại bộ tài liệu');status.set('Đã kiểm bộ Office local: '+str(path))
    def copy_path():
        if pilot.bundle is not None:root.clipboard_clear();root.clipboard_append(str(pilot.bundle));status.set('Đã sao chép đường dẫn local.')
    def observation():
        win=tk.Toplevel(root);win.title('Ghi nhận trải nghiệm · chưa duyệt');win.transient(root);win.grab_set()
        area=ttk.Frame(win,padding=14);area.pack(fill='both',expand=True)
        ttk.Label(area,text='Khai báo cá nhân, không phải nghiệm thu. Có thể bỏ qua.',wraplength=390).pack(anchor='w')
        rating=tk.StringVar(value='');ttk.Label(area,text='Điểm dễ sử dụng (tùy chọn, 1–5)').pack(anchor='w',pady=(8,0))
        ttk.Combobox(area,values=('', '1','2','3','4','5'),textvariable=rating,state='readonly').pack(fill='x')
        vals={}
        for key,title in [('word','Word'),('excel','Excel'),('pdf','PDF')]:
            ttk.Label(area,text=title+' — trạng thái do bạn khai báo').pack(anchor='w',pady=(6,0));v=tk.StringVar(value='NOT_CHECKED');vals[key]=v
            ttk.Combobox(area,values=p.OFFICE_STATES,textvariable=v,state='readonly').pack(fill='x')
        issue=tk.StringVar(value='NOT_ASSESSED');ttk.Label(area,text='Vướng mắc').pack(anchor='w',pady=(6,0))
        ttk.Combobox(area,values=p.ISSUES,textvariable=issue,state='readonly').pack(fill='x')
        ttk.Label(area,text='OPENED_DECLARED: tự khai đã mở; ERROR_DECLARED: lỗi; NOT_CHECKED: chưa kiểm.',wraplength=390).pack(anchor='w',pady=6)
        def save():
            try:
                path,_=pilot.record(int(rating.get()) if rating.get() else None,{k:v.get() for k,v in vals.items()},issue.get());status.set('Đã lưu phiếu NEED REVIEW: '+path.name);win.destroy()
            except r.Block as exc:messagebox.showerror('Dừng',str(exc),parent=win)
            except Exception:messagebox.showerror('Dừng','Không ghi được phiếu local.',parent=win)
        ttk.Button(area,text='Lưu phiếu chờ rà soát',command=save).pack(anchor='e')
    perm.configure(command=permission);recipe.trace_add('write',lambda *_:plan());role.trace_add('write',buttons)
    for v in checks.values():v.trace_add('write',buttons)
    for b,fn in [(choose,choose_dir),(start,start_job),(resume,resume_job),(new,new_job),(next_btn,advance),(export,do_export),(copy,copy_path),(observe,observation)]:b.configure(command=lambda f=fn:safe(f))
    plan();buttons();root.mainloop();return 0
if __name__=='__main__':sys.exit(main())
