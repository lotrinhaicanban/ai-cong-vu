"""Interactive CLI fallback; confirmations are always user-entered."""
import argparse,sys
import pilot as p
import runner as r

def main(argv=None,ask=input,show=print):
    parser=argparse.ArgumentParser(description='Professional Workspace Pilot · chỉ mẫu giả lập, không AI API')
    parser.add_argument('--workspace');group=parser.add_mutually_exclusive_group();group.add_argument('--case',choices=tuple(p.CASES));group.add_argument('--resume')
    parser.add_argument('--renderer',choices=('auto','libreoffice','word'),default='auto');a=parser.parse_args(argv)
    pilot=p.Pilot()
    try:
        show('DỰ THẢO ĐÀO TẠO · SK04 khóa · không ký, không gửi, không phát hành.')
        if ask('Nếu chỉ dùng dữ liệu giả lập được phép, không nghi nhạy cảm, nhập GIA LAP: ').strip()!='GIA LAP':
            show('Dừng trước khi đọc/ghi phiên.');return 2
        pilot.confirm(True);pilot.choose_workspace(a.workspace or ask('Thư mục local đã tồn tại: ').strip())
        if a.resume:pilot.resume(a.resume)
        else:
            key=a.case
            if not key:
                for i,(k,v) in enumerate(p.CASES.items(),1):show(f"{i}. {v['title']} — {v['goal']}")
                choice=ask('Chọn 1/2/3: ').strip();r.need(choice in ('1','2','3'),'PILOT_RECIPE');key=tuple(p.CASES)[int(choice)-1]
            pilot.start(key)
        role=None
        while True:
            v=pilot.present()
            show(f"\nBước {v['index']}/{v['total']} · {v['steps'][v['index']-1]} · {v['snapshot']}")
            for k,title in [('draft','DỰ THẢO'),('mapping','CHUYỂN GIAO'),('queue','CẦN RÀ SOÁT'),('sources','NGUỒN')]:show(f'\n{title}\n'+v[k])
            if not v['can_review']:break
            if role is None:
                role=ask('Vai trò khai báo (operator/reviewer/trainer; khác để dừng): ').strip()
                if role not in p.ROLES:show('Đã lưu; dừng.');return 0
            for i,label in enumerate(p.REVIEW_LABELS.values(),1):show(f'{i}. {label}')
            if ask('Chỉ nếu cả bốn mục đã kiểm, nhập C C C C (khác để dừng): ').split()!=['C']*4:
                show('Đã lưu; chưa chuyển bước.');return 0
            pilot.advance(v['proposal_sha256'],role,{k:True for k in p.REVIEW_LABELS})
        show('Hoàn tất KỸ THUẬT. Không phải phê duyệt.')
        if ask('Xuất/kiểm lại bộ Word, Excel, PDF? (C/K): ').strip()!='C':return 0
        path,man=pilot.export(a.renderer);show(f"{len(man['packs'])} bộ tài liệu: {path}")
        if ask('Ghi phiếu trải nghiệm cá nhân chờ rà soát? (C/K): ').strip()=='C':
            rating=ask('Điểm dễ sử dụng 1–5 (Enter bỏ qua): ').strip();r.need(rating in ('','1','2','3','4','5'),'PILOT_RATING')
            office={}
            show('0: chưa kiểm; 1: tự khai đã mở; 2: tự khai lỗi.')
            for key in ('word','excel','pdf'):
                v=ask(key+' (0/1/2): ').strip();r.need(v in ('0','1','2'),'PILOT_OFFICE_DECLARATION');office[key]=p.OFFICE_STATES[int(v)]
            show('0: chưa đánh giá; 1: tự khai không có; 2: cần rà soát; 3: dừng.')
            issue=ask('Vướng mắc (0/1/2/3): ').strip();r.need(issue in ('0','1','2','3'),'PILOT_ISSUE')
            f,_=pilot.record(int(rating) if rating else None,office,p.ISSUES[int(issue)]);show('NEED REVIEW: '+str(f))
        return 0
    except r.Block as exc:show('STOP: '+str(exc));return 2
    except (EOFError,KeyboardInterrupt,OSError,ValueError,KeyError,TypeError):show('STOP: kết thúc nhập hoặc lỗi local; giữ tệp đã lưu.');return 2
if __name__=='__main__':sys.exit(main())
