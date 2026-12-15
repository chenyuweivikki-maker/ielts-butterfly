#!/usr/bin/env python3
"""Tiny Anthropic/OpenAI-compatible mock for local integration tests."""
import json, re
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_POST(self):
        length = int(self.headers.get('Content-Length','0'))
        data = json.loads(self.rfile.read(length) or b'{}')
        system = data.get('system','')
        if self.headers.get('Authorization'):
            msgs = data.get('messages', [])
            system = '\n'.join(m.get('content','') for m in msgs if m.get('role')=='system')
            user = '\n'.join(m.get('content','') for m in msgs if m.get('role')=='user')
        else:
            user = '\n'.join(m.get('content','') for m in data.get('messages',[]))
        text = 'OK'
        if '雅思写作考官' in system or 'writing band descriptors' in system:
            payload = {"overall":7.0,"headline":"结构清楚，论证还可以更具体","criteria":{"tr":6.5,"cc":7.0,"lr":7.0,"gra":7.5},"summary":"AI mock：立场明确，段落有推进。","strengths":["开头立场清楚","段落之间有连接"],"improvements":[{"issue":"例子不够具体","example":"For example, a student...","fix":"把例子写成谁、做了什么、结果如何"}],"rewrite":"For example, a student who is struggling with grammar can receive a targeted explanation at home rather than waiting for the next lesson.","next":["下一次只练习把每个主体段的例子写具体"]}
        elif '雅思口语考官' in system:
            payload = {"overall":6.5,"headline":"观点清楚，展开还可以更充分","criteria":{"fc":6.5,"lr":6.5,"gra":6.5,"pron":6.5},"summary":"AI mock：转写显示观点清楚。发音项为转写推断。","strengths":["先给观点再解释","有连接词"],"improvements":[{"issue":"回答可以再具体一点","example":"","fix":"补充一个人名、数字或场景"}],"rewrite":"For example, online courses let me pause and replay a difficult lecture, which is something a live class cannot always offer.","next":["用 1 分钟重说一次，加一个具体例子"]}
        elif '每天帮学生复盘' in system:
            payload = {"headline":"今天有推进，听力和口语都值得继续","today":"AI mock 复盘：完成了部分任务，先保持节奏。","wins":["完成了计划内任务"],"gaps":["口语展开还不够"],"tomorrow":["先听 Part 1 再做口语"],"encouragement":"你把今天的动作做出来了，明天把它接上。"}
        elif 'connectivity test' in system:
            text = 'OK'
        else:
            text = 'AI mock 回复：我看到了你的问题。先完成今天最小的一项任务，再把具体文本发给我。'
        if 'payload' in locals():
            text = json.dumps(payload, ensure_ascii=False)
        if self.headers.get('Authorization'):
            body = {"id":"mock","model":data.get('model','mock'),"choices":[{"message":{"role":"assistant","content":text if text!='OK' else 'OK'}}],"usage":{"input_tokens":10,"output_tokens":10}}
        else:
            body = {"id":"mock","model":data.get('model','mock'),"content":[{"type":"text","text":text}],"usage":{"input_tokens":10,"output_tokens":10}}
        out = json.dumps(body, ensure_ascii=False).encode('utf-8')
        self.send_response(200); self.send_header('Content-Type','application/json'); self.send_header('Content-Length',str(len(out))); self.end_headers(); self.wfile.write(out)

if __name__ == '__main__':
    ThreadingHTTPServer(('127.0.0.1', 4180), H).serve_forever()
