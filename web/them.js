/* Phần bổ sung cho vinhomeskinhbac.vn (LadiPage nạp file này): chính sách bán hàng + mẫu nhà mới.
   Sửa số liệu ở đây rồi push là web tự đổi, không cần vào LadiPage. */
(function(){
var G='https://mrthanh86.github.io/vhkp-ban-do-lo/', MN=G+'mau-nha/', A=MN+'anh/';
if(/^(localhost|127)/.test(location.hostname)){G=location.origin+'/';MN=G+'mau-nha/';A=MN+'anh/'}
var S1=document.getElementById('SECTION1'); if(!S1||document.getElementById('csbh')) return;
var css=`
#csbh,#mn6,#uudai{--cam:#F7B29E;--camd:#C8573B;--xanh:#1C2E22;--kem:#FAF7F2;font-family:Montserrat,sans-serif;box-sizing:border-box;line-height:1.5}
#csbh *,#mn6 *,#uudai *{box-sizing:border-box;margin:0;padding:0}
#csbh button,#mn6 button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
#csbh a,#mn6 a,#uudai{text-decoration:none;color:inherit}
#csbh :focus-visible,#mn6 :focus-visible,#uudai:focus-visible{outline:2px solid #E98166;outline-offset:3px}
#csbh{position:relative;z-index:1;background:var(--xanh);color:#fff;padding:88px 0 96px;scroll-margin-top:0}
#csbh .w,#mn6 .w{width:1124px;max-width:calc(100% - 40px);margin:0 auto}
#csbh h2,#mn6 h2{font-weight:300;font-size:46px;line-height:1.14;text-transform:uppercase}
#csbh h2 em,#mn6 h2 em{display:block;text-transform:none;font-weight:400;font-style:italic}
#csbh h2 em{color:var(--cam)}#mn6 h2 em{color:#E98166}
#csbh .dk{color:#C9D3CC;font-size:15px;margin-top:14px;max-width:52ch}
#csbh .ud{display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:0 44px;margin:46px 0 54px}
#csbh .ud>div{border-top:1px solid #4A6553;padding-top:22px}
#csbh .ud b{display:block;font-weight:300;font-size:84px;line-height:1;color:var(--cam);letter-spacing:-.02em;white-space:nowrap;font-variant-numeric:lining-nums}
#csbh .ud b small{font-size:34px;letter-spacing:0;margin-left:8px}
#csbh .ud strong{display:block;font-weight:600;font-size:18px;margin-top:16px}
#csbh .ud p{color:#C9D3CC;font-size:15px;margin-top:6px}
#csbh .bang{background:var(--kem);color:#22261F;border-radius:8px;padding:30px 34px 34px}
#csbh .hang{display:flex;justify-content:space-between;align-items:center;gap:18px;flex-wrap:wrap}
#csbh .chon{display:flex;gap:6px;background:#EAE3D7;border-radius:40px;padding:5px}
#csbh .chon button{border-radius:40px;min-height:44px;padding:8px 20px;font-weight:600;font-size:14.5px;white-space:nowrap}
#csbh .chon button[aria-pressed=true]{background:var(--xanh);color:#fff}
#csbh .cach{display:flex;gap:26px}
#csbh .cach button{min-height:44px;font-weight:600;font-size:15px;color:#6B6F66;border-bottom:2px solid transparent;white-space:nowrap}
#csbh .cach button[aria-pressed=true]{color:var(--camd);border-color:var(--camd)}
#csbh .chung{color:#fff;font-size:15.5px;margin:-22px 0 34px;max-width:none}#csbh .tom{font-size:17px;line-height:1.55;margin:24px 0 26px;min-height:53px}
#csbh .nhom+.nhom{margin-top:26px}
#csbh .nhom h3{font-size:15px;font-weight:600;color:#41784E;margin-bottom:10px}
#csbh ol{list-style:none;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:0 14px}
#csbh li{border-top:2px solid #D9A08E;padding-top:14px;position:relative}
#csbh li:before{content:"";position:absolute;left:0;top:-6px;width:10px;height:10px;border-radius:50%;background:var(--camd)}
#csbh .xay li{border-color:#A9C2AF}#csbh .xay li:before{background:#41784E}
#csbh li b{display:block;font-weight:500;font-size:28px;line-height:1.1;font-variant-numeric:tabular-nums;white-space:nowrap}
#csbh li b.nho{font-size:20px;line-height:31px}
#csbh li span{display:block;font-size:14px;margin-top:6px}
#csbh li time{display:block;font-size:13.5px;color:#6B6F66;margin-top:2px}
#csbh .ghi{font-size:13.5px;color:#6B6F66;margin-top:26px;border-top:1px solid #E1D9CC;padding-top:16px;max-width:none}
#csbh .cta{display:flex;align-items:center;gap:26px;margin-top:34px;flex-wrap:wrap}
#csbh .nut,#mn6 .nut{display:inline-flex;align-items:center;justify-content:center;background:#E98166;color:#1C2E22;font-weight:700;font-size:15px;border-radius:40px;min-height:54px;padding:12px 34px;transition:background .2s}
#csbh .nut:hover,#mn6 .nut:hover{background:#F7B29E}
#csbh .cta p{font-size:15px;color:#C9D3CC}
#uudai{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);z-index:5;display:flex;align-items:center;gap:12px;color:#fff;font-size:14.5px;font-weight:500;white-space:nowrap;padding:8px 14px;min-height:40px;text-shadow:0 1px 6px rgba(0,0,0,.6)}
#uudai b{color:#F7B29E;font-weight:700}#uudai:hover b{color:#fff}
#uudai u{text-decoration:underline;text-underline-offset:4px}
@media (min-width:768px){#MENU2{width:auto!important;margin-left:-70px}#MENU2 ul{white-space:nowrap}#MENU2 a{white-space:nowrap}}
#SECTION6.moi>.ladi-section-background{background-color:#FAF7F2!important}
#SECTION3>.ladi-section-background{background-color:#fff!important}
#SECTION7>.ladi-section-background{background-color:#fff!important}#BOX213>.ladi-box{background-color:#FAF7F2!important}
#POPUP_STICKY284,#POPUP_STICKY286,#POPUP_STICKY284 *,#POPUP_STICKY286 *{visibility:hidden!important;pointer-events:none!important}
#GROUP386,#PARAGRAPH254,#IMAGE26{display:none!important}
#toan{position:relative;z-index:1;background:#fff}#toan img{display:block;width:100%;height:auto}
#vanh{position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(180deg,rgba(14,24,18,.35) 0,rgba(14,24,18,0) 24%,rgba(14,24,18,.28) 48%,rgba(14,24,18,.86) 100%)}
#HEADLINE6 h1{text-wrap:balance}
@media (min-width:768px){#GROUP291{top:-30px!important}#HEADLINE6{top:-28px!important}}
@media (max-width:767px){#MENU2{left:328px!important;top:4px!important}#BUTTON5{top:346px!important}}
#lh{position:fixed;z-index:90000060;display:flex;font-family:Montserrat,sans-serif;font-weight:700}
#lh *{box-sizing:border-box}#lh a{display:flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;white-space:nowrap}
#lh svg{width:19px;height:19px;flex:none}
@media (min-width:768px){#lh{right:22px;bottom:22px;gap:10px}#lh a{min-height:50px;padding:0 22px;border-radius:40px;font-size:14.5px;background:#E98166;color:#1C2E22;box-shadow:0 6px 20px rgba(0,0,0,.22)}#lh a.zl{background:#1C2E22;color:#fff}#lh a.gia{display:none}#lh a:hover{filter:brightness(1.08)}}
@media (max-width:767px){#lh{left:0;right:0;bottom:0;background:#1C2E22;padding:8px 10px calc(8px + env(safe-area-inset-bottom));gap:8px}#lh a{flex:1;min-height:48px;border-radius:10px;font-size:14px;color:#fff;background:#33473A}#lh a.gia{background:#E98166;color:#1C2E22}#lh a.gia svg{display:none}.ladi-wraper{padding-bottom:64px}}
#xemtrong{position:fixed;inset:0;z-index:90000090;background:#FAF7F2;display:none;flex-direction:column;font-family:Montserrat,sans-serif}
#xemtrong.on{display:flex}#xemtrong .tb{display:flex;align-items:center;justify-content:space-between;gap:12px;background:#1C2E22;color:#fff;padding:0 8px 0 20px;height:56px;flex:none}
#xemtrong .tb b{font-weight:600;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#xemtrong .tb button{font:600 15px Montserrat,sans-serif;color:#fff;background:#33473A;border:0;border-radius:30px;min-height:44px;padding:0 20px;cursor:pointer}#xemtrong .tb button:hover{background:#C8573B}
#xemtrong iframe{flex:1;width:100%;border:0;display:block;background:#FAF7F2}
#ti-them{display:none}
#GROUP322{display:none!important}#GROUP319,#GROUP321{height:auto!important}#GROUP319>.ladi-group,#GROUP321>.ladi-group{height:auto!important}#GROUP323{z-index:3}#GROUP321>.ladi-group>*:not(#pk){display:none!important}
#pk{font-family:Montserrat,sans-serif;color:#22261F;line-height:1.5;width:100%}@media (max-width:767px){#pk{width:380px}}#pk *{box-sizing:border-box;margin:0;padding:0}
#pk .mo{border-top:1px solid #E1D9CC;padding:20px 0 22px;display:grid;grid-template-columns:1fr auto;column-gap:16px;align-items:baseline}
#pk .mo h3{font-weight:500;font-size:22px;line-height:1.25}#pk .mo b{font-weight:300;font-size:32px;line-height:1.1;color:#C8573B;white-space:nowrap}
#pk .mo p{grid-column:1/-1;font-size:15px;color:#5C6057;margin-top:6px}
#pk .dang{font-size:15px;font-weight:600;color:#41784E;margin-bottom:14px}
#pk .khac{border-top:1px solid #E1D9CC;padding-top:18px;font-size:15px;color:#5C6057}#pk .khac strong{font-weight:600;color:#22261F}
@media (min-width:768px){#GROUP323{left:0!important}#GROUP323,#BOX97,#IMAGE98,#IMAGE98>.ladi-image,#IMAGE98>.ladi-image>.ladi-image-background{width:1124px!important;height:480px!important}
#IMAGE98>.ladi-image>.ladi-image-background{top:0!important;left:0!important;background-size:cover!important;background-image:url("https://mrthanh86.github.io/vhkp-ban-do-lo/web/gia-rong.webp")!important}
#BUTTON99{left:411px!important;top:212px!important}#PARAGRAPH102{left:248px!important;top:430px!important}}
@media (max-width:767px){#SECTION5.gon{overflow:hidden}#SECTION5.gon #ti-them{display:flex;position:absolute;left:0;right:0;bottom:0;height:150px;z-index:5;align-items:flex-end;justify-content:center;padding-bottom:34px;background:linear-gradient(180deg,rgba(250,247,242,0),#FAF7F2 58%)}#ti-them button{font:600 15px Montserrat,sans-serif;color:#1C2E22;background:#fff;border:1px solid #1C2E22;border-radius:40px;min-height:50px;padding:0 28px}}
#SECTION6.moi{height:auto!important}#SECTION6.moi>.ladi-container{display:none!important}
#mn6{position:relative;z-index:1;padding:84px 0 92px;color:#22261F}
#mn6 a.nut{grid-column:auto}#mn6 .mt{color:#6B6F66;font-size:16px;margin-top:12px}
#mn6 .lu{display:grid;grid-template-columns:repeat(6,1fr);gap:34px 24px;margin:36px 0 40px}
#mn6 .lu a{grid-column:span 2;display:block}
#mn6 .an{display:block;overflow:hidden;border-radius:6px;aspect-ratio:.985;background:#EDE7DC}
#mn6 img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s}
#mn6 a:hover img{transform:scale(1.04)}
#mn6 strong{display:block;font-weight:600;font-size:19px;margin-top:14px}
#mn6 .lu p{color:#5C6057;font-size:15px;margin-top:3px}
#mn6 .lu i{display:inline-block;font-style:normal;font-weight:600;font-size:14.5px;color:#C8573B;margin-top:8px;text-decoration:underline;text-underline-offset:4px}
#mn6 .giua{text-align:center}
@media (max-width:767px){
#csbh{padding:60px 0 64px}#csbh h2,#mn6 h2{font-size:34px}
#csbh .ud{grid-template-columns:1fr;gap:0;margin:30px 0 34px}
#csbh .ud>div{display:grid;grid-template-columns:138px 1fr;column-gap:16px;padding:18px 0;align-items:start}
#csbh .chung{margin:-8px 0 26px}#csbh .ud b{font-size:54px;grid-row:span 2}#csbh .ud b small{display:block;font-size:19px;margin:4px 0 0 2px;font-weight:500}
#csbh .ud strong{margin-top:4px;font-size:17px}#csbh .ud p{font-size:14.5px;margin-top:4px}
#csbh .bang{padding:18px 16px 22px;margin:0 -8px}
#csbh .hang{gap:10px}#csbh .chon{width:100%}#csbh .chon button{flex:1;padding:8px 6px;font-size:14.5px}
#csbh .cach{width:100%;gap:0;display:grid;grid-template-columns:repeat(3,1fr)}#csbh .cach button{font-size:14px;line-height:1.3;white-space:normal;padding:4px 4px 8px;border-bottom-color:#DDD4C6}
#csbh .tom{font-size:16px;margin:18px 0 20px;min-height:0}
#csbh ol{grid-auto-flow:row;gap:0}
#csbh li{border-top:0;border-left:2px solid #D9A08E;padding:0 0 18px 20px;display:grid;grid-template-columns:92px 1fr;column-gap:12px;margin-left:5px}
#csbh li:last-child{padding-bottom:2px}
#csbh li:before{left:-6px;top:8px}
#csbh li b{font-size:25px;grid-row:span 2}#csbh li b.nho{font-size:18px;line-height:28px}
#csbh li span{margin-top:3px;font-size:15px}
#csbh .cta{gap:16px}#csbh .nut,#mn6 .nut{width:100%}
#uudai{font-size:13.5px;gap:8px;bottom:8px;padding:8px 4px}
#mn6{padding:56px 0 60px}#mn6 .lu{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:14px;margin:24px -20px 28px;padding:0 20px;scroll-padding:0 20px;scrollbar-width:none}#mn6 .lu::-webkit-scrollbar{display:none}
#mn6 .lu a{flex:0 0 78%;scroll-snap-align:start}
#mn6 strong{font-size:19px;margin-top:14px}#mn6 .lu p{font-size:15px}
}
@media (prefers-reduced-motion:reduce){#mn6 img{transition:none}}`;
var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

/* ---------- 1. Chính sách bán hàng (CSBH 21/12/2026) ---------- */
var K=['10%','Ký thoả thuận ký quỹ, đã gồm tiền cọc','01/2027'], H=['10% + 5%*','Ký hợp đồng mua bán','03/2027'], C=['100 triệu','Đặt cọc','Biệt thự 200 triệu'];
var X=[['10% + 5%*','Bắt đầu trả tiền xây','07/2028'],['15%','Đợt 2','10/2028'],['15%','Đợt 3','01/2029'],['15%','Đợt 4','03/2029'],['15%','Đợt 5','05/2029']];
var D={
tho:{ten:'Nhà xây thô',
 chuan:['Chia đều theo tiến độ, nhận nhà dự kiến 12/2027.',[['',[C,K,H,['15%','Đợt 3','05/2027'],['15%','Đợt 4','07/2027'],['15%','Đợt 5','09/2027'],['30%','Nhận nhà**','12/2027']]]]],
 som:['Trả 70% trong 30 ngày sau khi ký hợp đồng mua bán, giảm ngay 8% trên giá trước VAT.',[['',[C,K,H,['70%','Trả sớm','04/2027'],['5%','Nhận nhà**','12/2027']]]]],
 vay:['Ngân hàng giải ngân 70%, lãi suất 0% trong 18, 24 hoặc 36 tháng. Giá bán cộng thêm tương ứng 3,5%, 8% hoặc 19,5%.',[['',[C,K,H,['70%','Ngân hàng giải ngân','04/2027'],['5%','Nhận nhà**','12/2027']]]]]},
gian:{ten:'Nhà giãn xây 18 tháng',
 chuan:['Trả tiền đất trước. Sau 18 tháng kể từ khi ký quỹ mới bắt đầu trả tiền xây, nhận nhà dự kiến quý III/2029.',[['Tiền đất',[C,K,H,['15%','Đợt 3','05/2027'],['15%','Đợt 4','07/2027'],['15%','Đợt 5','09/2027'],['30%','Đợt 6','12/2027']]],['Tiền xây',X.concat([['25%','Nhận nhà**','Quý III/2029']])]]],
 som:['Trả 70% tiền đất trong 30 ngày sau khi ký hợp đồng mua bán, giảm 8% trên tiền đất trước VAT.',[['Tiền đất',[C,K,H,['70%','Trả sớm','04/2027'],['5%','Khi nhận nhà','Quý III/2029']]],['Tiền xây',X.concat([['25%','Nhận nhà**','Quý III/2029']])]]],
 vay:['Ngân hàng giải ngân 70% tiền đất, lãi suất 0% trong 18, 24 hoặc 36 tháng. Tiền đất cộng thêm tương ứng 3,5%, 8% hoặc 19,5%.',[['Tiền đất',[C,K,H,['70%','Ngân hàng giải ngân','04/2027'],['5%','Khi nhận nhà','Quý III/2029']]],['Tiền xây',X.concat([['25%','Nhận nhà**','Quý III/2029']])]]]}
};
var CA=[['chuan','Thanh toán chuẩn'],['som','Trả sớm, giảm 8%'],['vay','Vay ngân hàng, lãi 0%']];
var s=document.createElement('section'); s.id='csbh'; s.setAttribute('aria-labelledby','csbh-h');
s.innerHTML='<div class="w"><h2 id="csbh-h">Chính sách <em>bán hàng</em></h2><p class="dk">Chính sách dự kiến của chủ đầu tư, cập nhật 21/12/2026.</p>'
+'<div class="ud"><div><b>100<small>triệu</small></b><strong>Quà Early Bird</strong><p>Trừ thẳng vào giá bán trước VAT.</p></div><div><b>8%</b><strong>Chiết khấu trả sớm</strong><p>Khi trả 70% trong 30 ngày sau khi ký hợp đồng mua bán.</p></div><div><b>0%</b><strong>Lãi suất vay</strong><p>Vay tới 70%, trong 18, 24 hoặc 36 tháng. Có cộng thêm vào giá bán.</p></div></div><p class="chung">Quà 100 triệu dùng được với cả 3 cách thanh toán. Giảm 8% và lãi suất 0% thì chọn một.</p>'
+'<div class="bang"><div class="hang"><div class="chon" role="group" aria-label="Loại nhà"><button data-q="tho">Nhà xây thô</button><button data-q="gian">Giãn xây 18 tháng</button></div><div class="cach" role="group" aria-label="Cách thanh toán">'+CA.map(function(c){return '<button data-c="'+c[0]+'">'+c[1]+'</button>'}).join('')+'</div></div><p class="tom"></p><div class="tl"></div><p class="ghi">* 5% chưa gồm VAT, để bảo đảm thực hiện hợp đồng. ** Cộng VAT của 5% và kinh phí bảo trì. Các mốc thời gian là dự kiến, chính thức theo công bố của chủ đầu tư.</p></div>'
+'<div class="cta"><a class="nut" href="https://zalo.me/0941341399" target="_blank" rel="noopener">Nhận phiếu tính giá</a><p>Gửi mã căn, nhận bảng tính đủ 3 cách thanh toán.</p></div></div>';
S1.after(s);
var q='tho',c='chuan';
function ve(){var d=D[q][c];s.querySelector('.tom').textContent=d[0];
 s.querySelector('.tl').innerHTML=d[1].map(function(n,i){return '<div class="nhom'+(i?' xay':'')+'">'+(n[0]?'<h3>'+n[0]+'</h3>':'')+'<ol>'+n[1].map(function(b){return '<li><b'+(b[0].length>4?' class="nho"':'')+'>'+b[0]+'</b><span>'+b[1]+'</span><time>'+b[2]+'</time></li>'}).join('')+'</ol></div>'}).join('');
 s.querySelectorAll('[data-q]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.q===q)});s.querySelectorAll('[data-c]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.c===c)})}
s.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.q)q=b.dataset.q;if(b.dataset.c)c=b.dataset.c;ve()});ve();
function toi(e){e.preventDefault();s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
var u=document.createElement('a');u.id='uudai';u.href='#csbh';u.innerHTML='<span>Quà <b>100 triệu</b></span><span>Giảm <b>8%</b></span><span>Vay <b>0%</b> lãi</span><u>Xem chính sách</u>';u.onclick=toi;S1.appendChild(u);
document.querySelectorAll('#MENU2 ul,#MENU3 ul').forEach(function(ul){var l=ul.querySelector('li');if(!l)return;var n=l.cloneNode(true),a=n.querySelector('a');a.removeAttribute('data-item');a.textContent='Chính sách';n.addEventListener('click',toi);ul.insertBefore(n,l)});

/* ---------- 2. Mẫu nhà mới ---------- */
var S6=document.getElementById('SECTION6');
if(S6){var N=[['td-lk','o-td-lk','Liền kề Thời Đại','60 – 120 m², 5 tầng, kiến trúc hiện đại'],['td-sh','o-td-sh','Shophouse Thời Đại','58,5 – 149 m², 5 tầng, có căn 2 mặt tiền'],['ht-lk','o-ht-lk','Liền kề Hưng Thịnh','60 – 162 m², 5 tầng, tân cổ điển'],['ht-sh','o-ht-sh','Shophouse Hưng Thịnh','72 – 200 m², 5 tầng, mặt phố lớn'],['ht-bt','o-bt','Biệt thự Hưng Thịnh','Song lập, đơn lập, 184,9 – 345,5 m²']];
var m=document.createElement('div');m.id='mn6';
m.innerHTML='<div class="w"><h2>Kiến trúc <em>mẫu nhà</em></h2><p class="mt">Bấm vào từng loại để xem mặt bằng từng tầng.</p><div class="lu">'+N.map(function(n){return '<a href="'+MN+'#'+n[0]+'"><span class="an"><img loading="lazy" src="'+A+n[1]+'.webp" alt="'+n[2]+'"></span><strong>'+n[2]+'</strong><p>'+n[3]+'</p><i>Xem từng tầng</i></a>'}).join('')+'<a href="#" data-ch="1"><span class="an"><img loading="lazy" src="'+A+'o-can-ho.webp" alt="Căn hộ cao tầng"></span><strong>Căn hộ cao tầng</strong><p>31 tầng, Studio đến 3 phòng ngủ, Penthouse</p><i>Nhận thông tin</i></a></div><div class="giua"><a class="nut" href="'+MN+'">Xem mặt bằng 13 mẫu nhà</a></div></div>';
m.addEventListener('click',function(e){if(e.target.closest('[data-ch]')){e.preventDefault();document.getElementById('SECTION8').scrollIntoView({behavior:'smooth'})}});S6.appendChild(m);S6.classList.add('moi')}

/* ---------- 3. Sắp lại thứ tự: chính sách > tổng quan > mặt bằng + giá > mẫu nhà > vị trí > tiện ích > thông tin ---------- */
var E=function(i){return document.getElementById(i)},S2=E('SECTION2'),S3=E('SECTION3'),S4=E('SECTION4'),S5=E('SECTION5'),S7=E('SECTION7');
if(S3&&S4&&S6){S3.before(S4);S3.before(S6)}
document.querySelectorAll('#MENU2 ul,#MENU3 ul').forEach(function(ul){var g=function(t){return [].find.call(ul.children,function(l){return l.textContent.trim()===t})},vt=g('Vị trí'),mb=g('Mặt bằng'),sp=g('Sản phẩm');if(vt&&mb)vt.before(mb);if(vt&&sp){vt.before(sp);sp.querySelector('a').textContent='Mẫu nhà'}});
var va=document.createElement('div');va.id='vanh';var ct=S1.querySelector('.ladi-container');ct?ct.before(va):S1.appendChild(va);
if(S2){var tc=document.createElement('div');tc.id='toan';tc.innerHTML='<picture><source media="(max-width:767px)" srcset="'+A+'td-lka10g-v.webp"><img src="'+A+'toan-canh.webp" width="2200" height="836" alt="Dãy shophouse phân khu Thời Đại"></picture>';S2.after(tc)}
/* chiều cao các khối LadiPage là số cứng, nên bỏ bớt phần nào thì co lại theo phần còn lại */
function co(sec,cuoi,dem){var a=E(cuoi);if(!sec||!a)return;var t=sec.getBoundingClientRect().top,b=a.getBoundingClientRect().bottom;if(b>t)sec.style.setProperty('height',Math.round(b-t+dem)+'px','important')}
var P=E('GROUP321'),pk=null;
if(P&&P.firstElementChild){pk=document.createElement('div');pk.id='pk';pk.innerHTML='<p class="dang">Đang mở bán 2 phân khu</p><div class="mo"><h3>Thời Đại</h3><b>535 căn</b><p>334 liền kề, 201 shophouse. Kiến trúc hiện đại.</p></div><div class="mo"><h3>Hưng Thịnh</h3><b>675 căn</b><p>523 liền kề, 139 shophouse, 13 biệt thự. Tân cổ điển.</p></div><p class="khac"><strong>5 phân khu còn lại:</strong> Vinh Hoa, Phú Quý, Lam Viên, Văn Hiến, Cát Tường.</p>';P.firstElementChild.appendChild(pk)}
/* đẩy bản đồ giá lên sát phần trên, vì danh sách 8 mạch nguồn và 4 đại lộ đã bỏ */
function matBang(d){var g=E('GROUP323');if(!g||!pk||!S4)return;g.style.removeProperty('top');var duoi=Math.max(pk.getBoundingClientRect().bottom,E('IMAGE51').getBoundingClientRect().bottom),ht=g.getBoundingClientRect().top;
 g.style.setProperty('top',Math.round(parseFloat(getComputedStyle(g).top)+duoi+(d?32:44)-ht)+'px','important');co(S4,'IMAGE98',d?56:96)}
var mo5=false;
function coLai(){var d=innerWidth<768;matBang(d);co(S2,'GROUP299',d?44:56);co(S7,'GROUP385',d?60:96);
 if(S5){if(d&&!mo5){var g=[].map.call(S5.querySelectorAll('[id^=IMAGE]'),function(x){return x.getBoundingClientRect()}).filter(function(x){return x.width>120&&x.width<230}),t=S5.getBoundingClientRect().top;
  if(g.length>6){var y=g.map(function(x){return x.top-t}).sort(function(a,b){return a-b});S5.classList.add('gon');S5.style.setProperty('height',Math.round(y[4]+40)+'px','important')}}
  else{S5.classList.remove('gon');S5.style.removeProperty('height')}}}
if(S5){var tt=document.createElement('div');tt.id='ti-them';tt.innerHTML='<button>Xem đủ 12 ảnh tiện ích</button>';tt.firstChild.onclick=function(){mo5=true;coLai()};S5.appendChild(tt)}
coLai();addEventListener('load',coLai);setTimeout(coLai,1200);var rw=innerWidth;addEventListener('resize',function(){if(innerWidth!==rw){rw=innerWidth;setTimeout(coLai,200)}});

/* ---------- 4. Thanh liên hệ (thay 2 nút nổi cũ đang đè lên nhau) ---------- */
var lh=document.createElement('nav');lh.id='lh';lh.setAttribute('aria-label','Liên hệ');
var iz='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H11l-5 4v-4H4z"/></svg>',ig='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>';
lh.innerHTML='<a class="gia" href="'+G+'#gia-tung-can">Giá từng căn</a><a class="zl" href="https://zalo.me/0941341399" target="_blank" rel="noopener">'+iz+'Chat Zalo</a><a href="tel:0941341399">'+ig+'Gọi ngay</a>';document.body.appendChild(lh);

/* ---------- 5. Mở bản đồ giá, mẫu nhà ngay trong trang, khách không bị đưa sang địa chỉ khác ---------- */
var xt=document.createElement('div');xt.id='xemtrong';xt.setAttribute('role','dialog');xt.setAttribute('aria-modal','true');xt.innerHTML='<div class="tb"><b></b><button type="button">Đóng</button></div>';document.body.appendChild(xt);
var kh=null,sauLop=0,cu=null;
function moLop(u,t){if(kh)return;cu=document.activeElement;kh=document.createElement('iframe');kh.allow='clipboard-write; fullscreen';kh.title=t;kh.src=u;xt.querySelector('b').textContent=t;xt.setAttribute('aria-label',t);xt.appendChild(kh);xt.classList.add('on');document.documentElement.style.overflow='hidden';sauLop=0;history.pushState({xemtrong:1},'');xt.querySelector('button').focus()}
function dongLop(){if(!kh)return;kh.remove();kh=null;xt.classList.remove('on');document.documentElement.style.overflow='';if(cu&&cu.focus)cu.focus({preventScroll:true})}
xt.querySelector('button').onclick=function(){var n=sauLop+1;dongLop();history.go(-n)};
addEventListener('keydown',function(e){if(e.key==='Escape'&&kh)xt.querySelector('button').click()});
addEventListener('popstate',function(e){if(kh&&!(e.state&&e.state.xemtrong))dongLop()});
addEventListener('message',function(e){if(kh&&e.source===kh.contentWindow&&e.data&&e.data.mauNha)sauLop=e.data.sau});
document.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
 var t=e.target,b=t.closest&&t.closest('#BUTTON99,#BUTTON52,#IMAGE98,#IMAGE51'),a=t.closest&&t.closest('#mn6 a[href],#lh a.gia'),u,n;
 if(b){var g=/99|98/.test(b.id);u=G+'?xem=1#'+(g?'gia-tung-can':'tong-mat-bang');n=g?'Giá từng căn':'Tổng mặt bằng'}
 else if(a&&!a.dataset.ch){if(a.classList.contains('gia')){u=G+'?xem=1#gia-tung-can';n='Giá từng căn'}else{u=a.href;n='Mặt bằng mẫu nhà'}}
 if(u){e.preventDefault();e.stopImmediatePropagation();moLop(u,n)}},true);
})();
