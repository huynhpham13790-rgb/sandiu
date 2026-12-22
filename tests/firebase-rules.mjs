// REQ-18, ADR-009 — Thử luật bảo vệ và phần đăng/xóa bài với bộ giả lập Firebase trên máy (KHÔNG chạm dữ liệu thật).
// Cách chạy: xem docs/testing.md. Cần Java; bộ giả lập phải đang chạy ở 127.0.0.1 (cổng trong firebase/firebase.json).
import fs from "node:fs"; import vm from "node:vm"; import crypto from "node:crypto";
const P="demo-soongco", A="http://127.0.0.1:9198/identitytoolkit.googleapis.com/v1", F="http://127.0.0.1:8188/v1", ROOT=`projects/${P}/databases/(default)/documents`;
const cfg={apiKey:"x",projectId:P,base:{auth:A,token:"http://127.0.0.1:9198/securetoken.googleapis.com/v1",db:F}};
const mk=()=>{const c={fetch,crypto:crypto.webcrypto,Date,JSON,Math,encodeURIComponent,setTimeout,sessionStorage:{getItem(){return null},setItem(){},removeItem(){}},SD:{config:{firebase:cfg}}};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(new URL("../assets/js/cloud.js", import.meta.url),"utf8"),c);return c.SD.cloud};
const J=(u,m,b,t)=>fetch(u,{method:m,headers:{"Content-Type":"application/json",...(t?{Authorization:"Bearer "+t}:{})},body:b&&JSON.stringify(b)}).then(async r=>({s:r.status,j:await r.json()}));
let bad=0;const T=(n,v)=>{if(!v)bad++;console.log(v?"ok  ":"FAIL",n)};
const pw="thu-"+crypto.randomBytes(6).toString("hex");
const run=Date.now(), ADM=`admin${run}@thu.test`, LA=`nguoila${run}@thu.test`; // email mới mỗi lần để chạy lại được
const up=async e=>{let r=await J(A+"/accounts:signUp?key=x","POST",{email:e,password:pw,returnSecureToken:true});return r.j};
const adm=await up(ADM), out=await up(LA);
await J(`${F}/${ROOT}/quan_tri/${adm.localId}`,"PATCH",{fields:{}},"owner");
const C=mk();
await C.login(LA,pw).then(()=>T("người lạ đăng nhập bị từ chối",0),e=>T("người lạ bị từ chối: "+C.message(e),e.message==="KHONG_QUYEN"));
await C.login(ADM,"sai").then(()=>T("sai mk",0),e=>T("sai mật khẩu: "+C.message(e),/Sai tên đăng nhập/.test(C.message(e))));
await C.login(ADM,pw); T("admin đăng nhập",!!C.user());
const img="data:image/jpeg;base64,"+"A".repeat(550000);
const p={tieuDe:"Thử <b>",noiDung:"a\n\nb",tacGia:"",youtube:"U30dji4nHjM",thumb:"data:image/jpeg;base64,AAAA"};
const id=await C.create(p,Array(6).fill(img)); const id2=await C.create({...p,tieuDe:"Bài 2"},[]);
const G=mk(); let l=await G.list(12); T("khách xem danh sách, mới nhất trước",l[0].id===id2&&l[1].id===id);
T("phân trang",(await G.list(1,l[0].tao))[0].id===id);
const g=await G.get(id); T("đọc bài + 6 ảnh",g.soAnh===6&&(await G.images(g)).length===6);
const w=(f,t,x={})=>J(`${F}/${ROOT}:commit`,"POST",{writes:[{update:{name:ROOT+"/bai/z"+Math.random().toString(36).slice(2),fields:C.encode(f)},updateTransforms:[{fieldPath:"tao",setToServerValue:"REQUEST_TIME"}],...x}]},t).then(r=>r.s);
const base={...p,soAnh:0}, tk=C.user().id;
T("khách không đăng được",await w(base)===403); T("người lạ không đăng được",await w(base,out.idToken)===403);
T("đối chứng: admin đăng hợp lệ được",await w(base,tk)===200);
T("tiêu đề quá dài bị chặn",await w({...base,tieuDe:"x".repeat(151)},tk)===403); T("youtube bậy bị chặn",await w({...base,youtube:"javascript"+"::"},tk)===403); T("trường lạ bị chặn",await w({...base,la:"1"},tk)===403);
const del=(n,t)=>J(`${F}/${ROOT}/${n}`,"DELETE",null,t).then(r=>r.s);
T("khách/người lạ không xóa được",await del("bai/"+id)===403&&await del("bai/"+id,out.idToken)===403);
T("người lạ không tự thêm mình làm admin",await J(`${F}/${ROOT}/quan_tri/${out.localId}`,"PATCH",{fields:{}},out.idToken).then(r=>r.s)===403);
T("admin cũng không sửa được danh sách admin",await J(`${F}/${ROOT}/quan_tri/${out.localId}`,"PATCH",{fields:{}},tk).then(r=>r.s)===403);
T("không liệt kê được danh sách admin",(await J(`${F}/${ROOT}/quan_tri`,"GET",null,tk)).s===403);
T("không sửa đè bài cũ",await J(`${F}/${ROOT}/bai/${id}`,"PATCH",{fields:C.encode(base)},tk).then(r=>r.s)===403);
C.user().exp=0; await C.remove(g); T("phiên cũ tự gia hạn rồi xóa bài",await G.get(id).then(()=>0,e=>e.status===404));
T("ảnh cũng bị xóa",(await J(`${F}/${ROOT}/anh/${id}-5`,"GET")).s===404);
console.log(bad?"CÓ LỖI "+bad:"TẤT CẢ ĐẠT");process.exit(bad?1:0);
