# توقيع APK v2 من غير أدوات أندرويد
import zipfile,struct,hashlib,sys,subprocess,io
from cryptography.hazmat.primitives.serialization import pkcs12,Encoding,PublicFormat
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import padding
MAG=b'APK Sig Block 42'
def parts(d):
    e=d.rfind(b'PK\x05\x06');cdsz,cd=struct.unpack('<II',d[e+12:e+20]);sb=None;st=cd
    if d[cd-16:cd]==MAG:n=struct.unpack('<Q',d[cd-24:cd-16])[0];st=cd-n-8;sb=d[st:cd]
    return d[:st],sb,d[cd:cd+cdsz],d[e:]
def digest(a,cd,eo):
    eo=eo[:16]+struct.pack('<I',len(a))+eo[20:];h=[]
    for s in(a,cd,eo):
        for i in range(0,len(s),1<<20):c=s[i:i+(1<<20)];h.append(hashlib.sha256(b'\xa5'+struct.pack('<I',len(c))+c).digest())
    return hashlib.sha256(b'\x5a'+struct.pack('<I',len(h))+b''.join(h)).digest()
lp=lambda b:struct.pack('<I',len(b))+b
def rd(b,i=0):n=struct.unpack('<I',b[i:i+4])[0];return b[i+4:i+4+n],i+4+n
def v2(sb):
    i=8
    while i<len(sb)-24:
        n=struct.unpack('<Q',sb[i:i+8])[0];k=struct.unpack('<I',sb[i+8:i+12])[0]
        if k==0x7109871a:return sb[i+12:i+8+n]
        i+=8+n
def info(d):
    a,sb,cd,eo=parts(d);v=v2(sb);ss,_=rd(v);sg,_=rd(ss);sd,i=rd(sg);dg,j=rd(sd);one,_=rd(dg);alg=struct.unpack('<I',one[:4])[0];h,_=rd(one,4);ce,_=rd(sd,j);c,_=rd(ce);return alg,h,c,digest(a,cd,eo)
def sign(d,key,cert):
    a,_,cd,eo=parts(d);a+=b'\0'*((-len(a))%4096);h=digest(a,cd,eo);A=0x0103;c=cert.public_bytes(Encoding.DER)
    sd=lp(lp(struct.pack('<I',A)+lp(h)))+lp(lp(c))+lp(b'');sig=key.sign(sd,padding.PKCS1v15(),hashes.SHA256());pk=cert.public_key().public_bytes(Encoding.DER,PublicFormat.SubjectPublicKeyInfo)
    v=lp(lp(lp(sd)+lp(lp(struct.pack('<I',A)+lp(sig)))+lp(pk)));pr=struct.pack('<QI',len(v)+4,0x7109871a)+v;n=len(pr)+24;blk=struct.pack('<Q',n)+pr+struct.pack('<Q',n)+MAG;return a+blk+cd+eo[:16]+struct.pack('<I',len(a)+len(blk))+eo[20:]
def load():
    subprocess.run(['keytool','-importkeystore','-srckeystore','tool/test-signing.keystore','-srcstorepass','android','-destkeystore','k.p12','-deststoretype','PKCS12','-deststorepass','android','-noprompt'],capture_output=True);k,c,_=pkcs12.load_key_and_certificates(open('k.p12','rb').read(),b'android');return k,c
def repack(src,extra):
    zi=zipfile.ZipFile(src);o=io.BytesIO();zo=zipfile.ZipFile(o,'w')
    def put(name,data,comp,al):
        z=zipfile.ZipInfo(name,(1981,1,1,1,1,2));z.compress_type=comp;z.external_attr=0
        if comp==0:
            off=o.tell()+30+len(name.encode());pad=(-off)%al
            if pad and pad<4:pad+=al
            if pad:z.extra=struct.pack('<HH',0xD935,pad-4)+b'\0'*(pad-4)
        zo.writestr(z,data)
    for i in zi.infolist():
        if i.filename.startswith('META-INF/') and i.filename.rsplit('.',1)[-1] in('SF','RSA','MF'):continue
        put(i.filename,zi.read(i),i.compress_type,16384 if i.filename.endswith('.so') else 4)
    for n,d in extra.items():put(n,d,8,4)
    zo.close();return o.getvalue()
if __name__=='__main__':
    import base64,json
    a=open('assets/game/a/s_win.mp3','rb').read();b=open('assets/game/a/theme.mp3','rb').read();j=json.dumps([dict(k='theme',name='t',len=len(b)),dict(k='zaffa',name='z',len=len(a))]).encode();kit=b'KHWYKIT1'+struct.pack('>I',len(j))+j+b+a
    k,c=load();open('own.apk','wb').write(sign(repack('probe.apk',{'assets/flutter_assets/assets/game/mykit.js':("window.MYKIT='"+base64.b64encode(kit).decode()+"';").encode()}),k,c))
