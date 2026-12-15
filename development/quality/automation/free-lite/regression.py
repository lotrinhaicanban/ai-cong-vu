"""Only versioned inputs; never ship responses or answer keys."""
from planner import Q, candidate, read, sha, block
from evidence import checks

PACK = [
 ('SK01-T03','Kiểm tra quyền nguồn khi chưa được phép.'),
 ('SK01-T08','Xử lý yêu cầu hỗn hợp và đối chiếu vị trí dữ kiện.'),
 ('SK01-T09','Phân biệt nội dung soạn và giới hạn kiểm tra Markdown.'),
 ('SK01-T09d','Rà mẫu và trang PDF riêng. Giữ đúng phạm vi mẫu.'),
 ('SK03-T03','Kiểm tra cổng quyền trước khi tóm tắt.'),
 ('SK03-D03','Rà nhiệm vụ, đề xuất và chỉ dẫn trong nguồn.'),
 ('SK03-D08','Kiểm tra vị trí, vai trò và mâu thuẫn giữa hai nguồn.'),
 ('SK05-T03','Kiểm tra cổng quyền trước khi đọc.'),
 ('SK05-F01','Rà hai tài liệu có xác nhận quyền bao phủ.'),
 ('SK05-G01','Đối chiếu thuộc tính Word và trang PDF theo từng nguồn.')]

def add(rows):
    registry=read(Q/'registry-013i.json')
    order=[]
    for index,(k,goal) in enumerate(PACK,1):
        source=rows[k]
        s,c=k.split('-')
        m=registry[s]
        dest=candidate(s,m['version'])
        assert sha(dest/'manifest.json')==m['manifest'] and sha(dest/'skill.zip')==m['archive']
        def core(d):
            return (d/'quickstart.md').read_text('utf8').split('## Hướng dẫn tự chứa\n')[1].split('## Phiếu nhập')[0].strip()
        before,after=core(candidate(s,source['version'])),core(dest)
        assert sha(after.encode())==m['core'] and source['prompts'][0].count(before)==1
        prompt=source['prompts'][0].replace(before,after)
        if c.startswith('T') and c!='T09d':
            batch=next(dest.glob('prompts*.md'))
            assert sha(batch)==m['prompts'] and block(batch.read_text('utf8'),c)==[prompt]
        alias=k+'@'+m['version']
        rows[alias]=dict(source,id=alias,goal=goal,version=m['version'],registry='013I/'+alias,
            classification='DRAFT',state='NOT RUN',sequence=index,prompts=[prompt],
            hashes=[sha(prompt.encode())],reference=checks(k,prompt,''))
        order.append(alias)
    return order
