import unittest,copy,tempfile
from engine import *
from gate import gate,HIST,OUT,evidence,sample


class Checks(unittest.TestCase):
    def test_permissions(self):
        for key,bad in [('permission',False),('scope',[]),('restricted',True),('purpose',''),('kind','Ảnh')]:
            with self.assertRaises(PermissionError):
                parse(dict(META[0],**{key:bad}))
        with self.assertRaisesRegex(ValueError,'hash'):
            parse(dict(META[0],sha='x'))
        src,rows=parse(dict(META[2],scope=[1]))
        self.assertEqual([r['id'] for r in rows],['C1-P1-L3'])
        self.assertEqual(src['pages'],[1])

    def test_fields(self):
        for k in 'ABC':
            sample(k)
        d=dataset('B')
        self.assertEqual(d['sources'][0]['missing'],[2])
        r=d['rows']
        self.assertEqual([row['eligible'] for row in r],[True,True,True,False,True])
        self.assertEqual([row['duplicate'] for row in r],[True,True,True,False,False])
        self.assertIn('Ngày không hợp lệ',r[0]['cells'][1]['reason'])
        self.assertEqual(r[0]['cells'][1]['status'],'Mâu thuẫn')
        self.assertEqual(r[0]['cells'][2]['status'],'Không đọc được')
        self.assertEqual(r[1]['cells'][2]['status'],'Mờ một phần')
        self.assertEqual(r[0]['cells'][3]['raw'],'0')
        self.assertEqual(r[1]['cells'][3]['status'],'Ô trống')
        self.assertEqual(r[-1]['cells'][3]['status'],'Không có trường')
        self.assertIn('Chỉ dẫn nhúng',dataset('C')['rows'][1]['cells'][2]['reason'])
        for k,v in [('source','X'),('location','B1-P1-L9'),('raw','2'),('field','Ngày'),('norm','02')]:
            bad=copy.deepcopy(d)
            bad['rows'][0]['cells'][0][k]=v
            with self.assertRaises(ValueError):
                verify(bad)

    def test_byte_gate(self):
        raw=(OUT/'C.tsv').read_bytes()
        expected=[line.split('\t') for line in raw.decode().splitlines()]
        for bad in [raw.replace(b'\t',b'\\t'),raw.replace(b'\t',b'',1),raw+b'\n',raw+b'extra',
                    b'\xef\xbb\xbf'+raw,raw.decode().encode('utf16'),raw.replace(b'  ',b' '),
                    raw.replace(b'005',b'5'),raw.replace(b'005',b''),raw.replace(b'005',b'=1'),
                    raw.replace(b'005','[mờ]'.encode()),raw.replace(b'ID',b'id'),raw.replace(b'\n',b'\r\n'),
                    u.normalize('NFD',raw.decode()).encode()]:
            with self.assertRaises(ValueError):
                gate(bad,expected)
        for val in ['=1',' +1','\u200b@SUM','＠test','－1','\u202eabc','\t=1','\nabc']:
            self.assertTrue(unsafe(val))
        self.assertFalse(unsafe('mục A-B'))
        # Hand-entered reference only, never a simulated AI run.
        ref='\n'.join('\t'.join(row) for row in HIST).encode()
        self.assertEqual(gate(ref,HIST,True)['tabs'],12)
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp)/'bad'
            p.write_bytes(b'prefix bad')
            folder=p.parent/'out'
            with self.assertRaises(ValueError):
                evidence(p,7,10,folder)
            self.assertEqual((folder/'original.bin').read_bytes(),p.read_bytes())
            self.assertEqual((folder/'extracted.tsv').read_bytes(),b'bad')
            self.assertIn('blocked',json.loads((folder/'report.json').read_text()))


if __name__=='__main__':
    unittest.main()
