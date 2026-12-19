"""Local-only static export server, including Next's genuine HTTP 404 document."""
import argparse
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

class ExportHandler(SimpleHTTPRequestHandler):
    def send_error(self, code, message=None, explain=None):
        # Match static hosting behavior for a missing route, without redirecting
        # or changing 404 status. Ordinary Python http.server emits its own page.
        if code == 404:
            page=Path(self.directory)/"404.html"
            if page.is_file():
                data=page.read_bytes()
                self.send_response(404)
                self.send_header("Content-Type","text/html; charset=utf-8")
                self.send_header("Content-Length",str(len(data)))
                self.end_headers()
                if self.command!="HEAD":self.wfile.write(data)
                return
        super().send_error(code,message,explain)

def make_server(directory, port=0):
    path=Path(directory).resolve()
    if not (path/"404.html").is_file() or not (path/"index.html").is_file():
        raise ValueError("Expected a real static Next export")
    return ThreadingHTTPServer(("127.0.0.1",port),functools.partial(ExportHandler,directory=str(path)))

if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("directory",type=Path)
    p.add_argument("--port",type=int,default=4173)
    a=p.parse_args()
    with make_server(a.directory,a.port) as server:
        server.serve_forever()
