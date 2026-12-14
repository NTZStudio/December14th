/* =====================================================================
   config.js  -  mọi nội dung hay thay đổi nằm ở đây.
   index.html chỉ chứa khung trang và logic; style.css chứa giao diện.
   Lưu ý: hai thử thách ở màn "Tín hiệu lạ" (đạo hàm và logarit) đang gắn với
   ngày 14/12; nếu đổi ngày sinh thì cần sửa thử thách 1 trong index.html.
   ===================================================================== */
(function(){
  var LIT_BDAY='Từ ngày 14 tháng 12 năm 2009, thế giới có thêm một người *rất_đặc_biệt*. Em cảm ơn anh vì đã là *chính_anh*, vì những nụ cười và cả những lúc anh mạnh mẽ vượt qua. Chúc anh tuổi mới thật nhiều sức khỏe, *bình_yên* và đủ *dũng_cảm* để theo đuổi mọi điều anh muốn. Em ở đây, ngay bên cạnh anh nè :3';

  /* ====== BẢNG NỘI DUNG THEO GIAI ĐOẠN (sửa chữ ở đây) ======
     id: bday | b1..b6 (trước 1-6 ngày) | bw (7-13) | bm (14-30) | b3 (31-90) | b6 (91+)
         a1..a6 (sau 1-6 ngày) | aw (7-13) | am (14-30) | a3 (31-90) | a6 (91+)
     Dấu *từ_nối_bằng_gạch_dưới* trong lit = từ được tô vàng. */
  function copyOf(c,H){
    var T=c.turning,A=c.age,D=c.D,S=c.S,id=c.pid,dur=H.dur(S),durU=dur.replace(/ /g,'_'),r;
    var BD={
      1:{tag:'Mai là sinh nhật anh rồi nè :> Tối nay anh ngủ sớm nha, mai em có quà cho anh.',lit:'Còn *một_đêm* nữa thôi anh ơi. Mai trang này sẽ thành một *bữa_tiệc* của riêng anh, có bánh kem, có nến, và có em ở đây chúc anh nữa :3',mq:['Mai là sinh nhật anh','Chỉ còn một đêm','14/12','Em chờ nè'],f1:'Ngày mai',f2:'sinh nhật anh'},
      2:{tag:'Còn 2 ngày nữa thôi à :3 Em hồi hộp hơn anh luôn á.',lit:'Còn *hai_ngày* nữa là tới sinh nhật anh rồi. Em đang chuẩn bị mọi thứ, anh cứ giữ cho mình thật *vui* rồi chờ *bất_ngờ* của em nha :>',mq:['Còn 2 ngày','Em hồi hộp quá','14/12','Sắp tới rồi'],f1:'Còn hai ngày',f2:'nữa thôi'},
      3:{tag:'Còn 3 ngày. Em bắt đầu đếm ngược từng ngày luôn rồi =W=',lit:'*Ba_ngày* nữa là sinh nhật anh. Từ giờ tới đó anh nhớ ăn uống đàng hoàng, *mỉm_cười* nhiều vào nha, em thích nhìn anh cười lắm :>',mq:['Còn 3 ngày','Đếm ngược','14/12','Gần lắm rồi'],f1:'Còn ba ngày',f2:'nữa thôi'},
      4:{tag:'Còn 4 ngày. Gần tới rồi anh ơi :3',lit:'*Bốn_ngày* nữa thôi. Anh đã *cố_gắng* rất nhiều trong một năm qua, em biết hết đó. Sắp tới lúc anh được vui hết mình rồi nè :>',mq:['Còn 4 ngày','Gần lắm rồi','14/12','Anh cố lên'],f1:'Còn bốn ngày',f2:'nữa thôi'},
      5:{tag:'Còn 5 ngày. Anh có háo hức giống em không nè :>',lit:'*Năm_ngày* nữa là tới ngày *quan_trọng* của anh. Em háo hức lắm luôn, chắc em còn háo hức hơn anh nữa =W=',mq:['Còn 5 ngày','Háo hức quá','14/12','Sắp rồi'],f1:'Còn năm ngày',f2:'nữa thôi'},
      6:{tag:'Còn 6 ngày. Chưa tới một tuần nữa thôi á :3',lit:'*Sáu_ngày* nữa. Qua thêm một tuần ngắn xíu này là sinh nhật *tuổi_'+T+'* của anh tới rồi, em chờ ngày đó lâu lắm rồi :>',mq:['Còn 6 ngày','Chưa tới một tuần','14/12','Sắp tới rồi'],f1:'Còn sáu ngày',f2:'nữa thôi'}
    };
    var AD={
      1:{tag:'Hôm qua là sinh nhật anh. Bánh kem vẫn còn đây, nến thì anh thổi rồi nè :>',lit:'Sinh nhật anh *vừa_mới* qua một ngày. Em mong anh đã có một ngày thật *vui*. Dư âm của bữa tiệc vẫn còn ở đây, cùng lời chúc em dành cho *tuổi_'+A+'* của anh :3',mq:['Hôm qua','Dư âm bữa tiệc','14/12','Tuổi '+A],f1:'Hôm qua',f2:'sinh nhật anh'},
      2:{tag:'Sinh nhật anh qua 2 ngày rồi. Bánh vẫn còn, nến thì tắt rồi nè :>',lit:'Hai ngày rồi mà *dư_vị* của bữa tiệc vẫn chưa tan. Nến anh thổi rồi, điều ước anh gửi đi rồi, giờ anh chỉ cần *tin* là nó sẽ thành thật thôi, còn lại có em lo =W=',mq:['Qua 2 ngày','Nến đã tắt','14/12','Điều ước đã gửi'],f1:'Đã qua',f2:'hai ngày'},
      3:{tag:'Đã 3 ngày kể từ sinh nhật anh. Bánh kem vẫn đợi anh ở cuối trang nè :3',lit:'*Ba_ngày* trôi qua rồi. Cuộc sống quay lại nhịp quen thuộc, nhưng anh vẫn đang mang theo một *tuổi_mới* thật đẹp, em vui lắm :>',mq:['Qua 3 ngày','Bánh vẫn còn','14/12','Tuổi '+A],f1:'Đã qua',f2:'ba ngày'},
      4:{tag:'Sinh nhật anh qua 4 ngày rồi. Lời chúc của em vẫn ở đây với anh nha :>',lit:'*Bốn_ngày* rồi. Bữa tiệc khép lại, nhưng *lời_chúc* của em vẫn ở lại đây, không đi đâu hết á :3',mq:['Qua 4 ngày','Lời chúc còn đây','14/12','Tuổi '+A],f1:'Đã qua',f2:'bốn ngày'},
      5:{tag:'Đã 5 ngày kể từ sinh nhật anh. Bánh kem sắp phải tạm biệt rồi :<',lit:'*Năm_ngày* rồi. Bánh kem ở cuối trang sắp tới lúc phải *tạm_biệt*, nhưng kỷ niệm về bữa tiệc thì ở lại với anh :>',mq:['Qua 5 ngày','Sắp tạm biệt bánh','14/12','Tuổi '+A],f1:'Đã qua',f2:'năm ngày'},
      6:{tag:'Sinh nhật anh qua 6 ngày rồi. Bánh kem ở lại thêm một ngày nữa thôi nha :<',lit:'*Sáu_ngày* rồi. Còn đúng một ngày nữa là bánh kem rời đi, nhưng *lời_chúc* em dành cho anh thì vẫn luôn ở đây :3',mq:['Qua 6 ngày','Ngày cuối của bánh','14/12','Tuổi '+A],f1:'Đã qua',f2:'sáu ngày'}
    };
    if(id==='bday')r={tag:'Hôm nay là ngày của anh nè. Chúc mừng sinh nhật anh nha :>',lit:LIT_BDAY,mq:['Chúc mừng sinh nhật','Happy birthday','14/12','Em thương anh'],f1:'Chúc mừng',f2:'sinh nhật',f3:H.d3,h4:'Nhắm mắt lại và ước một điều nha anh'};
    else if(c.mode==='before'&&D<=6)r=BD[D];
    else if(c.mode==='after'&&S<=6)r=AD[S];
    else if(id==='bw')r={tag:'Còn chừng một tuần nữa là sinh nhật lần thứ '+T+' của anh :>',lit:'Sinh nhật anh đã ở ngay *góc_phố* rồi. Khoảng một tuần nữa thôi là anh *tròn_'+T+'_tuổi*. Mấy ngày cuối của tuổi '+A+', anh cứ tận hưởng nha, em ở đây với anh :3',mq:['Một tuần nữa','Gần lắm rồi','14/12','Tuổi '+T],f1:'Còn chừng',f2:'một tuần'};
    else if(id==='bm')r={tag:'Chưa tới một tháng nữa là sinh nhật anh rồi đó :>',lit:'Chưa tới *một_tháng* nữa là anh *tròn_'+T+'_tuổi*. Thời gian trôi nhanh lắm nên anh nhớ sống *trọn_vẹn* từng ngày nha, em muốn anh vui :3',mq:['Chưa tới một tháng','Đang đến gần','14/12','Tuổi '+T],f1:'Chưa tới',f2:'một tháng'};
    else if(id==='b3')r={tag:'Còn hơn một tháng nữa. Chưa vội đâu, nhưng em đếm trước được rồi :3',lit:'Sinh nhật anh còn cách khoảng *'+D+'_ngày* nữa. Chưa gần lắm, nhưng em đã bắt đầu *mong_chờ* rồi đó. Trong lúc đó anh nhớ *chăm_sóc_bản_thân* nha, đừng thức khuya quá nè :<',mq:['Còn hơn một tháng','Em bắt đầu đếm','14/12','Tuổi '+T],f1:'Còn hơn',f2:'một tháng'};
    else if(id==='b6')r={tag:'Sinh nhật anh còn khá xa. Cứ thong thả thôi, em vẫn ở đây chờ cùng anh :>',lit:'Sinh nhật anh vẫn còn ở *phía_xa*, nhưng mỗi ngày trôi qua là thêm một bước lại gần. Trong lúc chờ, anh cứ sống thật *vui* và làm thật nhiều điều anh *thích* nha, em ủng hộ anh hết :3',mq:['Còn một chặng dài','Thong thả thôi','14/12','Em chờ anh'],f1:'Hẹn gặp lại',f2:'ngày '+H.ds};
    else if(id==='aw')r={tag:S===H.cakeDays?'Tròn một tuần kể từ sinh nhật anh. Hôm nay là ngày cuối của bánh kem rồi :<':'Sinh nhật anh qua hơn một tuần rồi. Bữa tiệc khép lại nhưng kỷ niệm thì còn mãi nha :>',lit:'Một tuần đã trôi qua kể từ sinh nhật anh. Bánh kem đi rồi, nhưng *kỷ_niệm* thì ở lại. *Tuổi_'+A+'* mới chỉ bắt đầu thôi, còn nhiều điều tuyệt vời ở phía trước, em đi cùng anh nha :3',mq:['Qua một tuần','Kỷ niệm còn mãi','14/12','Tuổi '+A],f1:'Đã qua',f2:'một tuần'};
    else if(id==='am')r={tag:'Cách đây '+dur+', ở đây đã có một bữa tiệc sinh nhật của anh nè :>',lit:'Cách đây '+dur+', nơi này từng có một *bữa_tiệc* với bánh kem, nến và *tiếng_cười* của anh. Bữa tiệc khép lại rồi nhưng ký ức thì ở lại rất lâu. *Tuổi_'+A+'* đang bắt đầu, anh cứ bước tiếp thật vui nha, em ở đây :3',mq:['Từng có một bữa tiệc','Ký ức còn đây','14/12','Tuổi '+A],f1:'Từng có',f2:'một bữa tiệc'};
    else if(id==='a3')r={tag:'Cách đây '+dur+', ở đây đã có một bữa tiệc của anh nè :3',lit:'Từ lúc bữa tiệc kết thúc tới giờ đã *'+durU+'* trôi qua. Thời gian đi nhanh thiệt. Nhưng nếu anh muốn nhớ lại thì nơi này vẫn giữ nguyên *ký_ức* về ngày hôm đó nè :>',mq:['Từng có một bữa tiệc','Ký ức còn đây','14/12','Tuổi '+A],f1:'Từng có',f2:'một bữa tiệc'};
    else r={tag:'Bữa tiệc ở đây đã là chuyện của '+dur+' trước rồi :>',lit:'Đã *'+durU+'* kể từ bữa tiệc ấy. Trang này vẫn giữ lại *ký_ức* đó và đang chờ tới sinh nhật tiếp theo của anh, em cũng vậy nè :3',mq:['Bữa tiệc đã xa','Vẫn còn nhớ','14/12','Tuổi '+A],f1:'Từng có',f2:'một bữa tiệc'};
    if(!r.f3)r.f3=c.mode==='before'?'Còn '+D+' ngày':'Đã qua '+S+' ngày';
    if(!r.h4)r.h4='Nến đã tắt, lời chúc còn đây';
    return r;
  }

  window.CFG={
    /* ngày sinh (tháng tính từ 1 đến 12) */
    /* NHẠC NỀN: chính là ô nhạc bên ngoài (cùng src) ở mục 03; vào trang là phát lặp; âm thanh khác phát thì tự nhỏ xuống (duck); bấm nút phát của ô đó để tắt/bật. vol/duck: 0..1 */
    bgm:{src:'assets/musics/tonghop.mp3',vol:.5,duck:.08},
    birth:{year:2009,month:12,day:14},

    /* ngày hai đứa gặp nhau (tháng 1-12), dùng cho 2 ô "Tổng số ngày ta ở bên nhau" và "Ngày anh gặp được em". CHƯA CÓ NGÀY: điền vào đây, vd {year:2025,month:3,day:20} */
    meet:{year:2025,month:10,day:30},

    /* 3 ảnh đẹp nhất cạnh hình thoi "Ngày anh gặp được em" (mục 02). year = số hiện trên ảnh. Đang là 3 ảnh của 2026; thêm/bớt/đổi tùy ý */
    meetPhotos:[{src:'assets/final-day.png',year:2026},{src:'assets/final-before.png',year:2026},{src:'assets/nen.jpg',year:2026}],

    /* mục 03: KHO HỒI ỨC. Phần I lấy ảnh từ photos ở trên. Phần II (âm thanh) và III (bài hát): thêm file vào assets/voices và assets/musics rồi khai báo ở đây (src = đường dẫn đủ cả đuôi).
       File chưa có thì ô hiện "chưa có file". Bài hát bên dưới là chỗ giữ tạm, sửa tên / người hát / lời nhắn tùy ý */
    memory:{
      /* ảnh thêm vào phần I (nối sau photos), đường dẫn không cần đuôi */
      extra:[{src:'assets/nen'},{src:'assets/final-before'},{src:'assets/final-day'}],
      voices:[
        {src:'assets/voices/meow.mp3',title:'MAOW',note:'Nghe ở nhật kí sinh nhật nè :3'},
        {src:'assets/voices/dotoi.mp3',title:'ĐỒ TỒI',note:''},
        {src:'assets/voices/doi.mp3',title:'DỖI',note:''},
        {src:'assets/voices/gianluon.mp3',title:'GIẬN LUÔN',note:''}
      ],
      songs:[
        {src:'assets/voices/happybirthday.mp3',group:'Người hát',title:'HAPPY BIRTHDAY TO YOU',artist:'Extrac :3',note:''},
        {src:'assets/voices/emdungkhoc.mp3',group:'Người hát',title:'EM ĐỪNG KHÓC',artist:'Extrac :3',note:''},
        {src:'assets/voices/phepmau.mp3',group:'Người hát',title:'PHÉP MÀU',artist:'Extrac :3',note:''},
        {src:'assets/musics/tonghop.mp3',group:'Nhạc bên ngoài',title:'MASHUP 5IN1',artist:'Tổng hợp',note:''}
      ]
    },

    /* NHẬT KÍ SINH NHẬT (mục 02): bảng các ô theo năm. from = năm ô đầu, count = số ô tối đa chuẩn bị sẵn (trang chỉ HIỆN từ from tới năm nay + 1 năm sau).
       done = CHỈ những năm này mới có thể "hoàn thành" (tới đúng ngày là đánh dấu ✓). Các năm còn lại: tới ngày vẫn là "?", qua ngày thì thành "bỏ lỡ".
       ask / miss: lời cho các ô (ô thứ 1 của nhóm dùng câu đầu, ô sau xoay vòng) */
    diary:{
      title:'NHẬT KÍ SINH NHẬT',sound:'assets/voices/meow.mp3',from:2025,count:12,done:[2025,2026],
      doneNote:{2025:'Em đã đón sinh nhật cùng anh',2026:'Em được đón sinh nhật cùng anh rồi nè :3'},
      waitNote:'Sắp tới rồi, đợi em nhé :3',
      ask:['Năm sau em còn được đón sinh nhật cùng anh nữa không nhỉ :<','Em cũng chưa biết nữa..','Mong là vẫn còn được ở bên anh','Em mong năm nào cũng được ở cạnh anh :<'],
      miss:['Có lẽ em đã không thể đón sinh nhật anh :<','Em đã bỏ lỡ sinh nhật anh mất rồi :<']
    },

    /* các ô thông tin ở mục "Những con số về anh" */
    profile:{zodiac:'Nhân Mã',chinese:'Sửu (Kỷ Sửu)'},

    /* chữ cố định; {day} {month} {year} {ds} (vd 14/12) sẽ tự thay bằng ngày sinh */
    text:{
      chip:'Sinh ngày {day} tháng {month} năm {year}',
      timelineA:'BAO LÂU?',
      timelineB:'ĐỂ Ở',
      timelineC:'BÊN ANH',
      timelineBg:'YÊU ANH',
      /* đúng ngày sinh nhật, tiêu đề mục 01 đổi thành: ĐỂ ĐƯỢC + THƯƠNG ANH */
      timelineBdayB:'ĐỂ ĐƯỢC',
      timelineBdayC:'THƯƠNG ANH',
      pageTitle:'Sinh nhật {ds}',
      /* khung năm đầu tiên nằm sau trái tim ở mục 01 */
      firstA:'NGÀY MÀ ANH RA ĐỜI :3',
      firstB:'MỘT NGÀY NẮNG CHẲNG MƯA!!'
    },

    /* năm quan trọng (theo tuổi): nét đứt nối về trái tim, card quan trọng hiện lại với lời nhắn a/b. Tuổi 10 là lời tạm, sửa tùy ý */
    keyYears:{
      10:{a:'TRÒN 10 TUỔI RỒI NÈ,',b:'MỘT CỘT MỐC NHỎ CỦA ANH :3'},
      14:{a:'NGÀY ANH BẮT ĐẦU NHẬP HỌC,',b:'CHUẨN BỊ CHO MỐI TÌNH DUYÊN CỦA ĐÔI MÌNH :3'},
      16:{a:'CUỐI CÙNG TA CŨNG GẶP NHAU',b:'GIỮA VẠN NGƯỜI =W='}
    },

    /* tiêu đề dưới mỗi ảnh HÀNH TRÌNH: "01 BÊN ANH", "02 BÊN ANH"... (có thể thêm label riêng trong từng ảnh của photos) */
    /* ảnh đích cuối hành trình (phủ cả trang): before = chưa tới ngày sinh nhật, day = đúng ngày (chưa có ảnh thì tạm dùng before) */
    finalImg:{before:'assets/final-before.png',day:'assets/final-day.png'},
    /* CẢNH CUỐI ảnh zoom (ngày không phải sinh nhật): chỉnh trong editor-canh-cuoi.html rồi dán đè khối này.
       date = mốc cho dòng "Còn {n} ngày nữa để bắt đầu / Đã qua {n} ngày" (null = tự đếm theo SINH NHẬT CFG.birth: gần sinh nhật sắp tới thì "Còn", vừa qua sinh nhật thì "Đã qua").
       x,y = % khung hình; size theo bề rộng khung (cqw); rx/ry/rz = nghiêng 3D (độ); fx = grad|shine|outline|glow|ext|neon|float */
    zscene:{
      "date": null,
      "back": {
        "show": 1,
        "label": "Về trang đầu",
        "x": 50,
        "y": 93,
        "size": 0.95,
        "color": "#ffffff",
        "bg": "#080a14"
      },
      "items": [
        {
          "text": "TÌNH",
          "x": 93.3,
          "y": 17.3,
          "size": 18.1,
          "ax": "r",
          "color2": "#ffffff",
          "gc": "#000000",
          "gb": 0.3,
          "ls": -0.04,
          "rx": 6,
          "ry": -16,
          "rz": -3,
          "p": 800,
          "fx": [
            "grad"
          ]
        },
        {
          "text": "TA",
          "x": 92.7,
          "y": 43.5,
          "size": 14.6,
          "ax": "r",
          "gc": "#000000",
          "gb": 0.2,
          "ls": 0.07,
          "rx": 6,
          "ry": 20,
          "p": 800,
          "fx": [
            "glow"
          ],
          "sw": 0.5
        },
        {
          "text": "NGÂN LÊN",
          "x": 38.7,
          "y": 53.3,
          "size": 7,
          "gb": 0.3,
          "ls": -0.02,
          "rx": 11,
          "ry": 33.5,
          "rz": 22.5,
          "p": 300
        },
        {
          "text": "LẦN CUỐI",
          "x": 21.8,
          "y": 64.1,
          "size": 7,
          "gb": 0.3,
          "ls": -0.02,
          "ry": 9.5,
          "p": 300
        },
        {
          "text": "CÒN { n } NGÀY NỮA ĐỂ BẮT ĐẦU",
          "textPast": "ĐÃ QUA {n} NGÀY",
          "textNow": "Hôm nay là ngày bắt đầu",
          "dyn": 1,
          "x": 40.7,
          "y": 86.8,
          "size": 1.9,
          "ax": "l",
          "color": "#e6ebf7",
          "weight": 700,
          "ls": 0.06
        },
        {
          "text": "TRONG PHIM",
          "x": 10.8,
          "y": 73.7,
          "size": 9.7,
          "ax": "l",
          "gb": 0.3,
          "ls": -0.05,
          "rx": 12.5,
          "ry": 20,
          "p": 450
        }
      ]
    },

    /* LỜI CHÚC của từng năm: dùng trong chữ slide bằng {LoiChuc} (key = năm dương lịch của sinh nhật, ví dụ 2026). Giá trị là mảng các dòng: {LoiChuc.1} = dòng 1, {LoiChuc.2} = dòng 2, ... {LoiChuc.n}; {LoiChuc} = tất cả các dòng nối bằng xuống dòng (chuỗi thường cũng được, tự tách dòng ở \n). Chưa có năm đó thì lấy năm gần nhất trước nó. */
    loiChuc:{
      2026:['CHÚC ANH TUỔI MỚI THẬT HẠNH PHÚC','HỌC TẬP ĐƯỢC THẬT NHIỀU THỨ MỚI NÈ','CƯỜI MỖI NGÀY:3','CÀNG NGÀY CÀNG ĐẸP HƠN NÀ','VÀ ĐẶC BIỆT','EM MONG EM SẼ MÃI Ở BÊN ANH:>']
    },

    /* SLIDE TỪ EDITOR (editor-canh-cuoi.html): sau khi chỉnh, dán khối `scenes:{normal,day,zoom}` và `zscene:{}` do editor xuất vào đây (đè `zscene` cũ).
       Từng slide: có "old":1 thì trang vẫn dùng slide CŨ ở vị trí đó (chưa thiết kế xong); bỏ old khi xong. Không có scenes.day thì sinh nhật dùng slide cũ (scenes.day nay đã có: 4 slide sinh nhật thiết kế xong). */
    scenes:{
      "normal": {
        "parts": [
          "Mở đầu",
          "Lời nhắn",
          "Đếm ngược",
          "Ngày sinh nhật"
        ],
        "todo": [],
        "note": "",
        "slides": [
          {
            "name": "Thu đi",
            "part": "Mở đầu",
            "dur": 5.2,
            "dim": 0.5,
            "note": "",
            "items": [
              {
                "text": "THU ĐI",
                "x": 7,
                "y": 36,
                "size": 7,
                "ax": "l",
                "fx": [
                  "grad"
                ],
                "an": "up"
              },
              {
                "text": "ĐỂ LẠI",
                "x": 7,
                "y": 52,
                "size": 7,
                "ax": "l",
                "fx": [
                  "outline"
                ],
                "sw": 1.5,
                "an": "up",
                "dl": 0.25
              },
              {
                "text": "LÁ VÀNG",
                "x": 7,
                "y": 70,
                "size": 10,
                "ax": "l",
                "fx": [
                  "grad",
                  "glow"
                ],
                "color": "#ffe2a8",
                "color2": "#ffb347",
                "gc": "#ffb347",
                "an": "up",
                "dl": 0.5
              }
            ],
            "old": 1
          },
          {
            "name": "Đông đi",
            "part": "Lời nhắn",
            "dur": 5.2,
            "dim": 0.5,
            "note": "",
            "items": [
              {
                "text": "ĐÔNG ĐI",
                "x": 53.2,
                "y": 16.9,
                "size": 9.8,
                "ax": "l",
                "fx": [
                  "grad"
                ],
                "an": "up",
                "ls": -0.05,
                "ry": -11.5,
                "p": 1050
              },
              {
                "text": "ĐỂ LẠI",
                "x": 9.9,
                "y": 42.9,
                "size": 10.6,
                "ax": "l",
                "fx": [
                  "outline"
                ],
                "sw": 1.5,
                "an": "up",
                "dl": 0.25,
                "ls": -0.05,
                "rx": 12.5,
                "ry": 24,
                "p": 350
              },
              {
                "text": "MỘT NGƯỜI",
                "x": 4.7,
                "y": 59.4,
                "size": 6,
                "ax": "l",
                "fx": [
                  "grad",
                  "glow"
                ],
                "color": "#ffe2a8",
                "color2": "#ffb347",
                "gc": "#ffb347",
                "an": "up",
                "dl": 0.5,
                "ls": -0.04
              },
              {
                "text": "YÊU ANH",
                "x": 48.9,
                "y": 82.6,
                "size": 16.3,
                "an": "up",
                "ls": 0.01,
                "rx": 14.5,
                "p": 200
              }
            ]
          },
          {
            "name": "Đếm ngược",
            "part": "Đếm ngược",
            "dur": 4.8,
            "dim": 0.5,
            "note": "",
            "items": [
              {
                "text": "ĐẾM NGƯỢC",
                "x": 50,
                "y": 32,
                "size": 1.6,
                "ls": 0.5,
                "weight": 700,
                "an": "down"
              },
              {
                "text": "{n}",
                "x": 50,
                "y": 54,
                "size": 26,
                "fx": [
                  "grad"
                ],
                "dyn": 1,
                "textNow": "0",
                "textPast": "{n}",
                "an": "zoom",
                "dl": 0.2
              },
              {
                "text": "NGÀY NỮA LÀ SINH NHẬT",
                "x": 50,
                "y": 78,
                "size": 2.4,
                "dyn": 1,
                "textPast": "NGÀY ĐÃ QUA KỂ TỪ SINH NHẬT",
                "textNow": "HÔM NAY LÀ SINH NHẬT :3",
                "ls": 0.2,
                "weight": 700,
                "an": "up",
                "dl": 0.45
              }
            ],
            "old": 1
          },
          {
            "name": "Ngày sinh nhật",
            "part": "Ngày sinh nhật",
            "dur": 6.2,
            "dim": 0.5,
            "note": "",
            "items": [
              {
                "text": "{dd}/{mm}",
                "x": 50,
                "y": 46,
                "size": 22,
                "fx": [
                  "grad"
                ],
                "an": "pop"
              },
              {
                "text": "{ord} BIRTHDAY",
                "x": 50,
                "y": 71,
                "size": 3,
                "ls": 0.4,
                "weight": 700,
                "an": "up",
                "dl": 0.3
              },
              {
                "text": "CUỘN XUỐNG",
                "x": 50,
                "y": 90,
                "size": 1.4,
                "ls": 0.5,
                "weight": 700,
                "fx": [
                  "float"
                ],
                "o": 0.8,
                "dl": 0.7
              }
            ],
            "old": 1
          }
        ]
      },
      "day": {
        "parts": [
          "Mở đầu",
          "Lời nhắn",
          "Lời chúc",
          "Cao trào 14/12"
        ],
        "todo": [],
        "note": "",
        "slides": [
          {
            "name": "Slide 1",
            "part": "Mở đầu",
            "dur": 5.8,
            "dim": 0.3,
            "note": "",
            "items": [
              {
                "text": "LOVE ME",
                "x": 9.7,
                "y": 37,
                "size": 24.6,
                "ax": "l",
                "an": "up",
                "fx": [
                  "grad"
                ],
                "sw": 1.5,
                "color2": "#000000",
                "ry": 25,
                "p": 350
              },
              {
                "text": "Em Ngân Nga 1 Bài Ca...",
                "x": 87.1,
                "y": 66.7,
                "size": 1.5,
                "ax": "r",
                "an": "up",
                "weight": 600,
                "ls": 0.06
              },
              {
                "text": "ĐÔNG TỚI",
                "x": 97.5,
                "y": 73.2,
                "size": 8.5,
                "ax": "r",
                "an": "up",
                "dl": 0.22,
                "fx": [
                  "grad"
                ],
                "ry": -6.5,
                "p": 800
              },
              {
                "text": "XUÂN TÀN",
                "x": 95.9,
                "y": 81.9,
                "size": 2.1,
                "ax": "r",
                "an": "up",
                "dl": 0.44,
                "weight": 600,
                "ls": 0.06
              }
            ]
          },
          {
            "name": "Slide 2",
            "part": "Lời nhắn",
            "dur": 5.8,
            "dim": 0.3,
            "note": "",
            "items": [
              {
                "text": "THU QUA",
                "x": 4.9,
                "y": 19.3,
                "size": 13.7,
                "ax": "l",
                "an": "up",
                "ls": -0.12,
                "rx": -13,
                "ry": 15.5,
                "p": 350
              },
              {
                "text": "LÁ RỤNG",
                "x": 25.6,
                "y": 33,
                "size": 10.6,
                "an": "up",
                "fx": [
                  "grad",
                  "glow"
                ],
                "color": "#fed02a",
                "color2": "#ffdf99",
                "sc": "#8cff00",
                "gc": "#000000",
                "ry": -8,
                "p": 300
              },
              {
                "text": "VẪN HOÀI “YÊU ANH”",
                "x": 94.7,
                "y": 78.1,
                "size": 2.5,
                "ax": "r",
                "an": "up",
                "weight": 700
              }
            ]
          },
          {
            "name": "Slide 3",
            "part": "Lời chúc",
            "dur": 5.8,
            "dim": 0.3,
            "note": "",
            "items": [
              {
                "text": "Ngày đôi ta cùng chọn ở bên! Anh\nbiết? Em đã hạnh phúc đến nhường nào :3",
                "x": 72.6,
                "y": 67.2,
                "size": 2.5,
                "an": "up",
                "weight": 700
              }
            ]
          },
          {
            "name": "Slide 4",
            "part": "Cao trào 14/12",
            "dur": 5.8,
            "dim": 0.3,
            "note": "",
            "items": [
              {
                "text": "14/12",
                "x": 9.3,
                "y": 38.5,
                "size": 21.6,
                "ax": "l",
                "an": "up",
                "ls": -0.06,
                "rx": -8.5,
                "ry": 5,
                "p": 200
              },
              {
                "text": "Năm Nay Em Vẫn Được Đón Sinh Nhật\nCủa Người Em Yêu:> Thật Hạnh PhúcQuá!!!",
                "x": 97.7,
                "y": 66.3,
                "size": 2.5,
                "ax": "r",
                "an": "up",
                "weight": 700
              }
            ]
          }
        ]
      },
      "zoomday": {
        "parts": [
          "Mở đầu",
          "Lời chúc",
          "Cảm ơn",
          "Kết"
        ],
        "todo": [],
        "note": "",
        "slides": [
          {
            "name": "Hôm nay",
            "part": "Mở đầu",
            "dur": 5,
            "dim": 0.25,
            "note": "",
            "items": [
              {
                "text": "EM",
                "x": 80.8,
                "y": 14.5,
                "size": 15.6,
                "fx": [
                  "grad"
                ],
                "an": "up",
                "color2": "#fed7be",
                "rx": -18,
                "ry": -10,
                "p": 200
              },
              {
                "text": "ĐỪNG KHÓC",
                "x": 76.6,
                "y": 24.5,
                "size": 6,
                "fx": [
                  "grad",
                  "glow"
                ],
                "an": "up",
                "color": "#fe6767",
                "color2": "#ff6600",
                "gc": "#000000",
                "ls": -0.07,
                "rx": 7.5,
                "ry": 8.5,
                "p": 200
              },
              {
                "text": "\"NẾU\"",
                "x": 31.1,
                "y": 50.4,
                "size": 11.6,
                "fx": [
                  "grad"
                ],
                "an": "up",
                "color": "#000000",
                "color2": "#ffffff",
                "ls": 0.03,
                "rx": 45.5,
                "ry": 49.5,
                "p": 350
              },
              {
                "text": "TÌNH MÌNH",
                "x": 25.3,
                "y": 66.2,
                "size": 6,
                "fx": [
                  "glow"
                ],
                "an": "up",
                "gc": "#000000",
                "ls": -0.07
              },
              {
                "text": "CHƯA THÀNH HÌNH HÀI",
                "x": 42.4,
                "y": 72.9,
                "size": 6.6,
                "fx": [
                  "glow"
                ],
                "an": "up",
                "gc": "#000000",
                "ls": -0.1
              }
            ]
          },
          {
            "name": "Tuổi mới",
            "part": "Lời chúc",
            "dur": 5,
            "dim": 0.25,
            "note": "",
            "items": [
              {
                "text": "{ord}",
                "x": 68.9,
                "y": 28.7,
                "size": 16.4,
                "fx": [
                  "grad"
                ],
                "an": "zoom",
                "color": "#575757",
                "color2": "#000000",
                "ry": -13.5,
                "p": 250
              },
              {
                "text": "CHÚNG MÌNH",
                "x": 27.3,
                "y": 54,
                "size": 6.6,
                "fx": [
                  "glow"
                ],
                "an": "up",
                "gc": "#000000",
                "ls": -0.07
              },
              {
                "text": "CÙNG",
                "x": 49.2,
                "y": 60.2,
                "size": 6,
                "fx": [
                  "glow"
                ],
                "an": "up",
                "gc": "#000000",
                "ls": -0.08
              },
              {
                "text": "CHÚC MỪNG",
                "x": 24.7,
                "y": 69,
                "size": 7.4,
                "fx": [
                  "glow"
                ],
                "an": "up",
                "gc": "#000000",
                "ls": -0.08,
                "rx": 22,
                "p": 200
              },
              {
                "text": "SINH NHẬT",
                "x": 64.5,
                "y": 67,
                "size": 10,
                "fx": [
                  "glow",
                  "grad"
                ],
                "an": "up",
                "color": "#fecc86",
                "color2": "#ffd747",
                "gc": "#000000",
                "ls": -0.08,
                "rx": -6.5,
                "ry": -16,
                "p": 500
              }
            ],
            "btns": [
              {
                "label": "Meow:>",
                "go": "next",
                "an": "pop",
                "pulse": 1,
                "x": 25.2,
                "y": 82.2,
                "size": 1.8,
                "color": "#ffffff",
                "bg": "#080a14",
                "dl": 1.2
              }
            ],
            "wait": 1
          },
          {
            "name": "Cảm ơn",
            "part": "Cảm ơn",
            "dur": 5.5,
            "dim": 0.3,
            "note": "",
            "items": [
              {
                "text": "CẢM ƠN",
                "x": 74.9,
                "y": 20.6,
                "size": 11.2,
                "an": "up",
                "ls": -0.08
              },
              {
                "text": "ANH",
                "x": 79.1,
                "y": 32.4,
                "size": 13.2,
                "fx": [
                  "glow",
                  "grad"
                ],
                "an": "up",
                "color": "#fece8b",
                "color2": "#ff8f33",
                "gc": "#000000",
                "ls": -0.08,
                "rx": 8,
                "ry": -17,
                "p": 250
              },
              {
                "text": "VÌ ĐÃ ĐẾN BÊN EM:3",
                "x": 82.7,
                "y": 45.2,
                "size": 2.7,
                "an": "up",
                "color2": "#ff8f33",
                "gc": "#000000",
                "weight": 500,
                "ls": -0.08,
                "rx": 4.5,
                "ry": -4,
                "rz": 2,
                "p": 250
              },
              {
                "text": "VÌ ĐÃ CHO",
                "x": 25.6,
                "y": 54.6,
                "size": 7.8,
                "an": "up",
                "ls": -0.08
              },
              {
                "text": "EM THÊM",
                "x": 37.3,
                "y": 60.9,
                "size": 6.2,
                "fx": [
                  "glow"
                ],
                "an": "up",
                "gc": "#000000",
                "ls": -0.08
              },
              {
                "text": "NHỮNG NGÀY",
                "x": 10.3,
                "y": 62.1,
                "size": 2.6,
                "fx": [
                  "glow"
                ],
                "an": "up",
                "gc": "#000000",
                "ls": -0.08
              },
              {
                "text": "HẠNH PHÚC",
                "x": 29.1,
                "y": 69.2,
                "size": 9,
                "fx": [
                  "glow",
                  "grad"
                ],
                "an": "up",
                "color2": "#feb958",
                "gc": "#000000",
                "ls": -0.08
              }
            ]
          },
          {
            "name": "Kết",
            "part": "Kết",
            "dur": 6,
            "dim": 0.25,
            "note": "Đây là lời chúc cho 2026",
            "items": [
              {
                "text": "CHÚC",
                "x": 74.1,
                "y": 18.4,
                "size": 13,
                "fx": [
                  "glow"
                ],
                "an": "up",
                "gc": "#000000",
                "ls": -0.09,
                "ry": -7.5,
                "p": 200
              },
              {
                "text": "ANH",
                "x": 83.1,
                "y": 30.6,
                "size": 13,
                "fx": [
                  "glow",
                  "grad"
                ],
                "an": "up",
                "color": "#fffdcc",
                "color2": "#ffce47",
                "gc": "#000000",
                "ls": -0.09,
                "rx": -10,
                "ry": 7.5,
                "p": 200
              },
              {
                "text": "{LoiChuc.1}",
                "x": 29.8,
                "y": 54,
                "size": 2.8,
                "an": "up"
              },
              {
                "text": "{LoiChuc.2}",
                "x": 33.8,
                "y": 58.6,
                "size": 2.8,
                "an": "up"
              },
              {
                "text": "{LoiChuc.3}",
                "x": 50.6,
                "y": 63.8,
                "size": 2.8,
                "fx": [
                  "glow"
                ],
                "an": "up",
                "gc": "#000000",
                "rx": -1.5,
                "ry": 11,
                "p": 200
              },
              {
                "text": "{LoiChuc.4}",
                "x": 30.9,
                "y": 69.4,
                "size": 3.2,
                "an": "up",
                "gc": "#000000",
                "p": 800
              },
              {
                "text": "{LoiChuc.5}",
                "x": 15.1,
                "y": 76.5,
                "size": 4,
                "an": "up",
                "gc": "#000000",
                "p": 800
              },
              {
                "text": "{LoiChuc.6}",
                "x": 38.2,
                "y": 81.8,
                "size": 4,
                "fx": [
                  "glow"
                ],
                "an": "up",
                "gc": "#000000",
                "ry": -4.5,
                "p": 300
              }
            ]
          }
        ],
        "back": {
          "show": 0,
          "label": "Về trang đầu",
          "x": 50,
          "y": 93,
          "size": 0.95,
          "color": "#ffffff",
          "bg": "#080a14"
        }
      }
    },
    /* lời nhắn chạy trên nền ảnh đích khi cuộn tiếp (mỗi dòng một câu; dòng tạm, sửa tùy ý) */
    finalLines:['EM ĐÃ ĐI MỘT CHẶNG ĐƯỜNG DÀI','ĐỂ ĐỨNG Ở ĐÂY CẠNH ANH','VÀ NGÀY ẤY SẮP TỚI RỒI :3'],
    /* đúng ngày sinh nhật: 4 slide chữ tự chạy trên ảnh (slide cuối xong thì nền thu lại rồi tự sang mục kế) (p = vị trí tl/tr/c/bl/br/bc; k = big | huge | bigo (chữ viền mỏng) | big2 | md | sm; cùng p thì xếp chồng theo thứ tự) */
    finalSlides:[
      [{p:'tl',k:'bigo',t:'LOVE ME'},{p:'br',k:'sm',t:'Em Ngân Nga 1 Bài Ca...'},{p:'br',k:'big2',t:'ĐÔNG TỚI'},{p:'br',k:'sm',t:'XUÂN TÀN'}],
      [{p:'tl',k:'big2',t:'THU QUA'},{p:'c',k:'big',t:'LÁ RỤNG'},{p:'br',k:'md',t:'VẪN HOÀI “YÊU ANH”'}],
      [{p:'c',k:'md',t:'Ngày đôi ta cùng chọn ở bên! Anh biết? Em đã hạnh phúc đến nhường nào :3'}],
      [{p:'tl',k:'huge',t:'14/12'},{p:'br',k:'md',t:'Năm Nay Em Vẫn Được Đón Sinh Nhật Của Người Em Yêu:> Thật Hạnh Phúc Quá!!!'}]
    ],
    finalText:{before:{l1:'THU ĐI',l2:'ĐỂ LẠI',l3:'LÁ VÀNG'},
      before2:{l1:'ĐÔNG ĐI',l2:'ĐỂ LẠI',l3:'MỘT NGƯỜI YÊU ANH :3'},day:{a:'HÔM NAY',b:'HAPPY BIRTHDAY ANH :3'}},

    photoLabel:'BÊN ANH',

    /* dòng chúc ở đáy thẻ các năm thường (xoay vòng) */
    cardWishes:['HAPPY BIRTHDAY','CHÚC MỪNG SINH NHẬT','MỪNG ANH THÊM 1 TUỔI','HAPPY BIRTHDAY :3'],

    /* lời chúc riêng dưới dòng "SINH NHẬT LẦN THỨ xx" ở hai bên thẻ năm thường (key = số tuổi). Đang là lời tạm, sửa tùy ý. Năm quan trọng và năm sắp tới không dùng */
    yearWishes:{
      1:'Một tuổi, biết cười, biết làm cả nhà tan chảy :3',
      2:'Bập bẹ những câu đầu tiên, đáng yêu hết sức',
      3:'Nhóc con bắt đầu tò mò với mọi thứ xung quanh',
      4:'Chạy khắp nhà, nghịch ngợm không ai cản nổi',
      5:'Sắp thành cậu bé lớp một rồi nha',
      6:'Ngày đầu cắp sách đến trường, hồi hộp lắm đó',
      7:'Có thêm bạn mới, thêm những buổi chiều đi chơi',
      8:'Lớn lên từng chút, hiểu chuyện hơn mỗi ngày',
      9:'Một năm nữa trôi qua, anh vẫn rất đáng yêu',
      11:'Bước vào tuổi mới, bắt đầu mơ những giấc mơ to hơn',
      12:'Cuối cấp rồi, mọi thứ đang dần khác đi',
      13:'Tuổi lớn dần lên, nhiều điều mới đang chờ',
      15:'Sắp tới ngày hai đứa gặp nhau, chờ chút nữa thôi =W='
    },

    /* ảnh ở đoạn chữ HÀNH TRÌNH (mục 01), xuất từ editor-anh.html. src = đường dẫn không đuôi (tự thử jpg, jpeg, png, webp, gif),
       x/w/h tính theo vw, y theo vh (màn hình mẫu 1920x1080), r = độ nghiêng, zoom/fx/fy = phần ảnh hiển thị. Thứ tự dòng = thứ tự xếp lớp (dòng cuối nằm trên) */
    photos:[
      {src:'assets/hanhtrinhs/1',x:1.69,y:60.46,w:17.48,h:14.63,r:-3,zoom:2.3,fx:38.99,fy:65.59},
      {src:'assets/hanhtrinhs/2',x:21.2,y:59.78,w:24,h:16,r:2,zoom:1.25,fx:59.26,fy:100},
      {src:'assets/hanhtrinhs/3',x:47.4,y:60.67,w:15,h:15,r:-2,zoom:1.55,fx:51.24,fy:82.6},
      {src:'assets/hanhtrinhs/4',x:64.6,y:59.78,w:24,h:16,r:3,zoom:1.2,fx:69.25,fy:46.62},
      {src:'assets/hanhtrinhs/5',x:90.8,y:60.67,w:15,h:15,r:-3,zoom:1.45,fx:58.09,fy:54.8},
      {src:'assets/hanhtrinhs/6',x:108,y:60.67,w:15,h:15,r:2,zoom:1.42,fx:39.73,fy:51.55}
    ],

    /* màn "Tín hiệu lạ" lúc mới vào trang */
    intro:{
      title:'Tín hiệu lạ',
      line:'Phát hiện một tín hiệu lạ',
      source:'Nguồn: không xác định (chắc là của em :>)   /   Tần số: 1420 MHz'
    },

    /* lời chúc xoay vòng khi thổi nến vào đúng ngày sinh nhật */
    wishes:["Chúc anh tuổi mới thật nhiều niềm vui, sức khỏe và những điều bất ngờ dễ thương nè :>","Mong mọi dự định của anh năm nay đều thành hiện thực. Em tin anh làm được mà =W=","Chúc anh luôn bình yên, luôn cười thật tươi, và nếu mệt thì cứ tựa vào em nha :3","Tuổi mới anh cứ làm điều anh thích, có em cổ vũ anh hết. Chúc anh thành công rực rỡ!","Chúc anh ngày nào cũng vui như hôm nay. Ăn bánh thật no nha, em để dành phần to nhất cho anh :>"],
    /* lời chúc cố định khi nến đã thổi (1-7 ngày sau sinh nhật): vị trí trong wishes, bắt đầu từ 0 */
    fixedWish:0,

    /* bánh kem còn tồn tại thêm bao nhiêu ngày sau sinh nhật */
    cakeDaysAfter:7,

    /* debug chỉ hoạt động khi mở từ file:/// hoặc các host dưới đây */
    debugHosts:['localhost','127.0.0.1','[::1]'],

    /* nội dung theo giai đoạn (xem bảng ở trên) */
    copy:copyOf
  };
})();
