from planner import *
import os,datetime,math
from typing import Protocol

REFERENCE='https://developers.openai.com/api/docs/models/gpt-5.4-mini'
MODELS=['gpt-5.4-mini','gpt-5.4-mini-2026-03-17']
class Provider(Protocol):
    def send(self,body:dict)->dict: ...

class OpenAIProvider:
    def __init__(self):
        check(bool(os.getenv('OPENAI_API_KEY')),'missing OPENAI_API_KEY')
        from openai import OpenAI
        self.sdk=OpenAI(base_url='https://api.openai.com/v1',max_retries=0,timeout=90)
    def send(self,body):
        response=self.sdk.responses.create(**body)
        return dict(response.model_dump(mode='json'),request_id=response._request_id)

class Mock:
    def send(self,body):
        return dict(status='completed',model='MOCK',output=[dict(content=[dict(type='output_text',text='MOCK ONLY')])],usage={})

def estimate(cfg,ids,mode,turns):
    import tiktoken
    # Dry plans must never fetch a tokenizer over the network.
    from unittest.mock import patch
    with patch('tiktoken.load.read_file',side_effect=ValueError('Install tokenizer cache offline first')):
        enc=tiktoken.get_encoding('o200k_base')
    check(cfg['model'] in MODELS and cfg['price_verified_on']=='2026-12-14','unverified pricing')
    limit=cfg['max_output_tokens']
    check(type(limit)==int and 16<=limit<=16384,'token cap')
    lengths=[]
    for key in ids:
        check(not key.startswith('SK04') and turns[key],'blocked')
        lengths.append(len(enc.encode(turns[key][0]))+128)
        if len(turns[key])>1:
            check(mode=='turns','multi-turn')
            lengths.append(lengths[-1]+limit+len(enc.encode(turns[key][1]))+128)
    factor=.5 if mode=='batch' else 1
    def cost(n):
        return math.ceil((sum(lengths)*.75+len(lengths)*n*4.5)*factor)/1e6
    return dict(mode=mode,model=cfg['model'],cases=len(ids),requests=len(lengths),input_tokens=sum(lengths),
                output_limit=limit,estimate_usd=cost(min(limit,800)),reserve_usd=cost(limit),retry_usd=0,
                evaluator_usd=0,tools_usd=0,reference=REFERENCE,date=cfg['price_verified_on'])

def authorize(cfg,quote,spent,count,approval,digest):
    check(cfg['price_verified_on']==datetime.date.today().isoformat(),'reverify price before live use')
    check(approval==digest and approval,'scope not approved')
    check(cfg['max_concurrency']>=1 and 0<spent+quote['reserve_usd']<=cfg['max_budget_usd'],'budget')
    check(count+quote['requests']<=cfg['max_requests'],'request limit')

def request(cfg,conversation):
    return dict(model=cfg['model'],input=conversation,store=False,max_output_tokens=cfg['max_output_tokens'])
