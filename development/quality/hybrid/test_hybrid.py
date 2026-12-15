"""Offline only. Use a disposable directory and synthetic sources."""
import io, json, runpy, tempfile, unittest, zipfile, subprocess, shutil
from unittest.mock import patch
from pathlib import Path
from xml.etree import ElementTree as ET
import inspector as i
import indexer

class Hybrid(unittest.TestCase):
    def test_gate(self):
        with patch.object(Path,'open',side_effect=AssertionError):
            for value in (None,False,1,{'A2.docx':True}):
                for f in (indexer.sources,indexer.numbers,lambda x:i.inspect_group('G01',x)):
                    with self.assertRaises(PermissionError):f(value)
            with self.assertRaises(ValueError):i.inspect_group('unapproved.docx',True)
            with self.assertRaises(ValueError):i.authorized(Path(__file__),True)

    def test_archive(self):
        with self.assertRaises(zipfile.BadZipFile):i.zip_guard(b'broken')
        for name,body in [('../x',b''),('word/vbaProject.bin',b'x'),('a.xml',b'<!DOCTYPE test>'),
                          ('x.rels',b'TargetMode="External"'),('a',b'x'*100000)]:
            buf=io.BytesIO()
            with zipfile.ZipFile(buf,'w',zipfile.ZIP_DEFLATED) as z:z.writestr(name,body)
            with self.assertRaises(ValueError):i.zip_guard(buf.getvalue())
        with patch.object(Path,'open',return_value=io.BytesIO(b'altered')):
            with self.assertRaises(ValueError):i.authorized(i.F/'C.pdf',True)

    def test_packet(self):
        with tempfile.TemporaryDirectory() as tmp:
            for group in i.OPTIONS:
                out=i.export(group,True,Path(tmp))
                p=json.loads((out/'evidence.json').read_bytes())
                self.assertEqual(p['scope'],group)
                self.assertEqual(len({e['id'] for e in p['evidence']}),len(p['evidence']))
                if group=='G01':
                    self.assertEqual(p,json.loads(Path(__file__).with_name('packet.json').read_bytes()))
                    self.assertEqual(len(list(out.glob('*.png'))),3)
                    self.assertTrue(all(p['comparison'][k] for k in ('only_first','only_second')))
                if group=='Before':self.assertEqual(p['sources'][0]['filename'],'B.docx')

    def test_word(self):
        ns='{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
        for name in i.OPTIONS['F01']:
            with zipfile.ZipFile(i.F/name) as z:
                self.assertIn(b'PAGE',z.read('word/header1.xml'))
                self.assertNotIn(b'PAGE',z.read('word/footer1.xml'))
                doc=ET.fromstring(z.read('word/document.xml'))
                self.assertEqual(doc.find('.//{*}pgMar').get(ns+'left'),'1814')
                style=ET.fromstring(z.read('word/styles.xml')).find(f".//{{*}}style[@{ns}styleId='Normal']")
                self.assertEqual(style.find('.//{*}rFonts').get(ns+'hAnsi'),'Times New Roman')
                self.assertEqual(style.find('.//{*}sz').get(ns+'val'),'26')
                if name=='A2.docx':
                    para=doc.find('{*}body')[6]
                    self.assertIsNone(para.find('.//{*}rFonts'))
                    self.assertEqual(para.find('.//{*}ind').get(ns+'firstLine'),'567')

    def test_pdf(self):
        for name,n in [('C.pdf',3),('de-nghi.pdf',1)]:
            path=i.location(name)
            if shutil.which('pdfinfo'):
                info=subprocess.check_output(['pdfinfo',str(path)]).decode(errors='replace')
                self.assertRegex(info,rf'Pages:\s+{n}\b')
                self.assertIn('595.32 x 841.92',info)
            with i.pymupdf.open(path) as doc:
                self.assertEqual(len(doc),n)
                if n==3:
                    self.assertIn('KET QUA KIEM KE',doc[0].get_text())
                    self.assertFalse(doc[1].get_text().strip())
                    self.assertIn('[Chua ky]',doc[2].get_text())
                else:
                    self.assertTrue(all(doc.extract_font(f[0])[-1] for f in doc[0].get_fonts()))

    def test_reuse(self):
        x=indexer.sources(True)
        self.assertIn('S04-D002',x['untrusted'])
        self.assertNotIn('S05-D002',x['segments'])
        self.assertEqual(len(indexer.numbers(True)),3)
        lib=runpy.run_path(str(i.ROOT/'sk01-professional/letters.py'))
        with tempfile.TemporaryDirectory() as tmp:
            lib['letter'](lib['SAMPLES'][0],Path(tmp))
            self.assertTrue(zipfile.is_zipfile(next(Path(tmp).glob('*.docx'))))

if __name__=='__main__':unittest.main()
