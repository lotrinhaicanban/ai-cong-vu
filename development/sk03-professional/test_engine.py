import unittest
from engine import REG, GOLD, run, verify, index, ROOT
from tempfile import TemporaryDirectory
from pathlib import Path


class TestTrace(unittest.TestCase):
    def test_scope(self):
        data = run()
        self.assertEqual(data['catalog']['S05']['missing'],['S05-D002'])
        self.assertEqual(len(data['catalog']['S06']['scope']),20)
        for i in range(1,21):
            s=data['segments'][f'S06-P{i:03}'].replace(chr(160),' ')
            for term in (f'Trang {i} / 20',f'{10+i} tập tại kho {i:02}', 'Không bàn giao','Đã đối chiếu'):
                self.assertIn(term,s)
        self.assertEqual([t[0] for t in data['tasks']],['V01','V02','V03'])

    def test_sources(self):
        with self.assertRaises(PermissionError):
            index([dict(REG[0],permitted=False)])
        with self.assertRaisesRegex(ValueError,'hash'):
            index([dict(REG[0],sha256='0'*64)])
        with self.assertRaises(FileNotFoundError):
            index([dict(REG[0],id='S99')])
        with TemporaryDirectory() as tmp:
            for sid in ('S01','S02'):
                (Path(tmp)/(sid+'.txt')).write_bytes((ROOT/'sources/S01.txt').read_bytes())
            with self.assertRaisesRegex(ValueError,'duplicate source'):
                index([REG[0],dict(REG[0],id='S02')],Path(tmp))
        self.assertEqual(index([dict(REG[-1],count=21)])[0]['S06']['missing'],['S06-P021'])

    def test_refs(self):
        c,s,_=index(REG)
        for field,value,error in [(2,'S99-D001','source'),(2,'S01-P001','location'),(2,'S01-D002','quote'),
                                  (3,'','evidence'),(3,'Không tồn tại','quote'),(1,'Đợt A có 15 tập','facts')]:
            row=GOLD['claims'][0].copy()
            row[field]=value
            with self.assertRaisesRegex(ValueError,error):
                verify(c,s,[row])
        for a,b in [('Tổ A','Tổ C'),('20/12','21/12')]:
            row=GOLD['claims'][1].copy()
            row[1]=row[1].replace(a,b)
            with self.assertRaisesRegex(ValueError,'facts'):
                verify(c,s,[row])
        for graph in [{'K1':['K2'],'K2':['K1']},{'K1':['K9']},{'K1':['K2','K2']}]:
            with self.assertRaises(ValueError):
                verify(c,s,GOLD['claims'],graph)
        with self.assertRaisesRegex(ValueError,'duplicate'):
            verify(c,s,GOLD['claims']*2)


if __name__=='__main__':
    unittest.main()
