"""Local desktop UI, no HTTP, no network, no arbitrary data entry."""
import json,sys
import runner as r,workflow as w
from workflow_session import Session

def main():
    try:
        import tkinter as tk
        from tkinter import ttk,filedialog,messagebox
        root=tk.Tk()
    except Exception:
        print('GUI_NOT_AVAILABLE: use workflow.py --help');return 2
    session=Session();root.title('AI Công Vụ · Quy trình Hybrid 0.3 DRAFT');root.geometry('1120x760');root.minsize(760,560)
    root.configure(bg='#edf3f5')
    style=ttk.Style(root);style.configure('TButton',padding=7);style.configure('TLabel',font=('Segoe UI',10))
    nav=tk.Frame(root,bg='#143549',padx=18,pady=12);nav.pack(fill='x')
    tk.Label(nav,text='AI Công Vụ   /   Quy trình liên Skill',fg='white',bg='#143549',font=('Segoe UI',19,'bold')).pack(anchor='w')
    tk.Label(nav,text='Đào tạo · Offline · Chưa duyệt · SK04 khóa · 0 phí AI API',fg='#c4e9df',bg='#143549',font=('Segoe UI',10)).pack(anchor='w')
    top=ttk.Frame(root,padding=12);top.pack(fill='x')
    permitted=tk.BooleanVar(value=False)
    status=tk.StringVar(value='Xác nhận phạm vi trước khi chọn công việc.')
    flags=ttk.Checkbutton(top,text='Tôi chỉ dùng mẫu giả lập được phép, không có nghi ngờ nhạy cảm.',variable=permitted);flags.pack(anchor='w',pady=(0,5))
    body=ttk.Panedwindow(root,orient='horizontal');body.pack(fill='both',expand=True,padx=12,pady=(0,8))
    left=ttk.Frame(body,padding=10);right=ttk.Frame(body,padding=8);body.add(left,weight=1);body.add(right,weight=4)
    ttk.Label(left,text='Chọn quy trình',font=('Segoe UI',12,'bold')).pack(anchor='w')
    recipes=list(w.RECIPES);lst=tk.Listbox(left,exportselection=False,height=8,width=38,font=('Segoe UI',11),activestyle='dotbox')
    for key in recipes:lst.insert('end',w.RECIPES[key][0]+(' · KHÓA' if key=='report' else ' · một phần' if key=='source' else ''))
    lst.pack(fill='x',pady=8);lst.selection_set(0)
    steps=tk.StringVar(value='');ttk.Label(left,textvariable=steps,wraplength=260,justify='left').pack(anchor='w',pady=8)
    controls=ttk.Frame(left);controls.pack(fill='x')
    start_btn=ttk.Button(controls,text='Bắt đầu từ mẫu ghim');start_btn.pack(fill='x',pady=3)
    open_btn=ttk.Button(controls,text='Mở phiên đã lưu');open_btn.pack(fill='x',pady=3)
    next_btn=ttk.Button(controls,text='Rà soát & sang bước tiếp');next_btn.pack(fill='x',pady=3)
    ttk.Separator(left).pack(fill='x',pady=12)
    ttk.Label(left,text='Kết xuất PDF local').pack(anchor='w')
    renderer=ttk.Combobox(left,values=['auto','libreoffice','word'],state='readonly');renderer.set('auto');renderer.pack(fill='x')
    export_btn=ttk.Button(left,text='Xuất bộ Office cả quy trình');export_btn.pack(fill='x',pady=5)
    ttk.Label(left,text='Mỗi bước lưu một JSON mới. Không ghi đè. Chưa gửi hoặc ký văn bản.',wraplength=245).pack(anchor='w',pady=7)
    tabs=ttk.Notebook(right);tabs.pack(fill='both',expand=True)
    def tab(name):
        frame=ttk.Frame(tabs);tabs.add(frame,text=name);txt=tk.Text(frame,wrap='word',font=('Segoe UI',11),padx=12,pady=10,bg='white',relief='flat')
        sb=ttk.Scrollbar(frame,command=txt.yview);txt.configure(yscrollcommand=sb.set);sb.pack(side='right',fill='y');txt.pack(fill='both',expand=True)
        txt.configure(state='disabled');return txt
    draft=tab('Dự thảo bước hiện tại');mapping=tab('Chuyển giao');queue=tab('Việc cần rà soát');sources=tab('Nguồn & dữ kiện')
    ttk.Label(root,textvariable=status,wraplength=1030,padding=(12,5)).pack(fill='x')
    def put(widget,text):
        widget.configure(state='normal');widget.delete('1.0','end');widget.insert('1.0',text);widget.configure(state='disabled')
    def selected():return recipes[lst.curselection()[0]] if lst.curselection() else recipes[0]
    def show_plan(*_):
        key=selected();_,items=w.recipe(key);steps.set('\n'.join(f'{i+1}. {t}' for i,t in enumerate(items))+'\n'+('Chưa có adapter động; không chạy.' if key=='report' else 'Dừng trước SK03 chưa duyệt.' if key=='source' else 'Mỗi chuyển giao cần người vận hành xác nhận.'))
        refresh_buttons()
    def refresh_buttons():
        yes=session.allowed
        for b in (start_btn,open_btn):b.configure(state='normal' if yes else 'disabled')
        start_btn.configure(state='normal' if yes and selected()!='report' else 'disabled')
        next_btn.configure(state='normal' if yes and session.job and session.job['state']=='WAIT_REVIEW' and session.job['review_mode']=='OPERATOR_DECLARATION' and session.proposed else 'disabled')
        export_btn.configure(state='normal' if yes and session.job else 'disabled')
    def refresh():
        j=session.job
        if not j:
            for t in (draft,mapping,queue,sources):put(t,'')
            status.set('Chọn mẫu giả lập hoặc mở JSON của phiên đã lưu.');refresh_buttons();return
        step=j['steps'][-1];put(draft,next(a['text'] for a in step['artifacts'] if a['name']=='draft.md'))
        put(sources,json.dumps(dict(source_refs=step['source_refs'],input=r.parse(step['input_json'].encode())),ensure_ascii=False,indent=2))
        put(queue,'\n'.join(f"{q['task']} | {q['item']} | {q['reason']} | {q['state']}" for q in j['queue']))
        if j['state']=='WAIT_REVIEW':
            try:
                p=session.proposal();put(mapping,json.dumps({k:v for k,v in p.items() if k not in ('target_document','source_refs')},ensure_ascii=False,indent=2)+'\n\nChỉ các trường hiện trên được chuyển. Phần còn thiếu giữ lại.')
            except r.Block as e:put(mapping,'Chặn chuyển giao: '+str(e))
        else:put(mapping,'Không có bước chuyển được phép. '+j['state'])
        status.set(f"{w.RECIPES[j['recipe_id']][0]} · {j['state']} · {j['review_mode']} · {len(j['steps'])}/{len(w.RECIPES[j['recipe_id']][1])} · Đã lưu {session.path.name} · Dự thảo chưa duyệt")
        refresh_buttons()
    def safe(fn):
        try:fn()
        except r.Block as e:messagebox.showerror('Dừng xử lý',str(e),parent=root)
        except Exception:messagebox.showerror('Dừng xử lý','Lỗi input/output hoặc thiếu môi trường local.',parent=root)
    def permit_changed():
        session.confirm(permitted.get());refresh()
    def new():
        if not session.allowed:return
        name=selected()
        if name=='report':return
        if session.job and not messagebox.askyesno('Phiên mới','Phiên hiện tại đã lưu. Bắt đầu phiên mới?',parent=root):return
        folder=filedialog.askdirectory(title='Chọn thư mục local lưu công việc',parent=root)
        if folder:session.start(name,folder);refresh()
    def open_job():
        if not session.allowed:return
        p=filedialog.askopenfilename(title='Chọn job JSON do Workflow tạo',filetypes=[('JSON','*.json')],parent=root)
        if p:session.open(p);lst.selection_clear(0,'end');lst.selection_set(recipes.index(session.job['recipe_id']));show_plan();refresh()
    def review_next():
        if not session.proposed or not session.allowed:return
        p=session.proposed;tabs.select(1)
        dialog=tk.Toplevel(root);dialog.title('Xác nhận chuyển giao dự thảo');dialog.geometry('750x570');dialog.transient(root);dialog.grab_set()
        ttk.Label(dialog,text=f"{p['source_task']} → {p['target_task']}",font=('Segoe UI',12,'bold'),padding=10).pack(anchor='w')
        frame=ttk.Frame(dialog,padding=8);frame.pack(fill='both',expand=True)
        txt=tk.Text(frame,wrap='word',height=12);scr=ttk.Scrollbar(frame,command=txt.yview);txt.configure(yscrollcommand=scr.set);scr.pack(side='right',fill='y');txt.pack(fill='both',expand=True)
        put(txt,json.dumps(dict(mapped_fields=p['mapped_fields'],held_ids=p['held_ids']),ensure_ascii=False,indent=2))
        checkvars={k:tk.BooleanVar(value=False) for k in w.CHECKS}
        for k,label in zip(w.CHECKS,['Đã đối chiếu nguồn và đoạn gốc.','Đã kiểm các trường chuyển, đơn vị/đối tượng giả lập và giá trị.','Xác nhận đúng phạm vi, các mục giữ lại không được chuyển.','Đồng ý chuyển bước dưới dạng dự thảo, không phải phê duyệt.']):
            ttk.Checkbutton(dialog,text=label,variable=checkvars[k]).pack(anchor='w',padx=12,pady=2)
        role=ttk.Combobox(dialog,values=['operator','reviewer','trainer'],state='readonly');role.set('operator');role.pack(anchor='w',padx=12,pady=6)
        def accept():
            if not all(v.get() for v in checkvars.values()):
                messagebox.showwarning('Chưa đủ xác nhận','Cần xác nhận cả bốn nội dung.',parent=dialog);return
            try:session.next(p['proposal_sha256'],role.get(),{k:v.get() for k,v in checkvars.items()})
            except r.Block as e:messagebox.showerror('Dừng',str(e),parent=dialog);return
            except Exception:messagebox.showerror('Dừng','Lỗi input/output.',parent=dialog);return
            dialog.destroy();refresh();tabs.select(0)
        ttk.Button(dialog,text='Xác nhận và chạy bước tiếp',command=accept).pack(pady=8)
    def export_job():
        if not messagebox.askyesno('Xuất bản dự thảo','Tạo Word, Excel và PDF tổng hợp cùng từng bước đã chạy? Không phát hành.',parent=root):return
        root.configure(cursor='watch');root.update_idletasks()
        try:out,_=session.export(renderer.get());messagebox.showinfo('Đã xuất',str(out)+'\nDự thảo chưa duyệt.',parent=root)
        finally:root.configure(cursor='')
    flags.configure(command=permit_changed);lst.bind('<<ListboxSelect>>',show_plan)
    start_btn.configure(command=lambda:safe(new));open_btn.configure(command=lambda:safe(open_job));next_btn.configure(command=lambda:safe(review_next));export_btn.configure(command=lambda:safe(export_job))
    show_plan();refresh();root.mainloop();return 0
if __name__=='__main__':sys.exit(main())
