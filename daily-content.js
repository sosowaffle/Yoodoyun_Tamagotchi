/* 도연만의 일일 콘텐츠 — 한국 시간 날짜를 기준으로 순환 */
const DOYEON_DAILY = {
  history:[
    {q:'로제타석에 새겨진 세 가지 문자 중 하나는 무엇일까?',a:['그리스 문자','라틴 문자','한자'],correct:0,note:'기원전 196년에 만들어진 로제타석에는 이집트 상형문자, 민중문자, 그리스 문자가 새겨져 있어. 이 비교가 상형문자의 해독을 도왔어.',source:'대영박물관',url:'https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum.pdf#page=22'},
    {q:'1215년 영국에서 왕권을 법으로 제한하려는 원칙을 담은 문서는?',a:['마그나 카르타','웨스트팔렌 조약','권리장전(1689)'],correct:0,note:'마그나 카르타는 1215년 러니미드에서 발행되었어. 왕과 정부 역시 법 위에 있지 않다는 원칙의 중요한 역사적 이정표야.',source:'영국 의회',url:'https://www.parliament.uk/about/living-heritage/evolutionofparliament/originsofparliament/birthofparliament/overview/magnacarta/'},
    {q:'고려의 직지가 금속활자로 인쇄된 해는?',a:['1377년','1446년','1455년'],correct:0,note:'직지는 1377년 청주 흥덕사에서 금속활자로 인쇄되었고, 현재 남아 있는 금속활자 인쇄물 가운데 가장 오래된 사례로 인정받아.',source:'UNESCO 세계기록유산',url:'https://www.unesco.org/en/memory-world/baegun-hwasang-chorok-buljo-jikji-simche-yojeol-volii-second-volume-anthology-great-buddhist-priests'},
    {q:'메소포타미아에서 점토판에 쐐기 모양으로 기록한 문자 체계는?',a:['쐐기문자','키릴문자','룬문자'],correct:0,note:'쐐기문자는 수메르 도시들에서 발전했어. 젖은 점토에 뾰족한 도구를 눌러 기록하는 방식이 특징이야.',source:'대영박물관',url:'https://www.britishmuseum.org/sites/default/files/2019-09/Visit_Mesopotamia_KS2b.pdf#page=5'},
    {q:'실크로드의 성격을 가장 잘 설명한 것은?',a:['여러 육상·해상 교역로의 네트워크','중국 안의 단일 직선 도로','오직 비단만 운반했던 전용길'],correct:0,note:'실크로드는 하나의 길이 아니라 여러 교역로였어. 물자뿐 아니라 기술, 사상, 종교, 문화도 오갔지.',source:'UN 프로젝트 보고서',url:'https://www.un.org/sites/un2.un.org/files/2022/06/pdf-sdg-2016-02_project_report_bri-sdgs.pdf#page=14'},
    {q:'현존하는 훈민정음 해례본의 시대는?',a:['1446년 세종 28년','1392년 태조 원년','1592년 선조 25년'],correct:0,note:'국가유산청은 훈민정음 해례본을 조선 세종 28년(1446)의 목판본으로 분류하고 있어.',source:'국가유산청',url:'https://heritage.go.kr/heri/cul/culSelectDetail.do?ccbaAsno=00700000&ccbaCtcd=11&ccbaKdcd=11&pageNo=1_1_1_0'},
    {q:'병마용이 있는 거대한 무덤의 주인은?',a:['진시황','한 무제','당 태종'],correct:0,note:'중국을 통일한 진의 첫 황제 진시황의 무덤 주변에는 실물 크기의 도용 군대가 조성되었어.',source:'메트로폴리탄 미술관',url:'https://www.metmuseum.org/es/toah/ht/04/eac'},
    {q:'1969년 최초의 유인 달 착륙 임무는 무엇이었을까?',a:['아폴로 11호','아폴로 13호','보스토크 1호'],correct:0,note:'아폴로 11호에서 닐 암스트롱과 버즈 올드린이 달 표면에 착륙했고, 마이클 콜린스는 달 궤도에 남았어.',source:'스미스소니언',url:'https://www.si.edu/spotlight/apollo11'},
    {q:'고대 올림픽이 열렸던 장소는?',a:['올림피아','아테네','스파르타'],correct:0,note:'고대 올림픽은 펠로폰네소스반도 서부의 올림피아에서 제우스를 기리는 행사로 개최되었어.',source:'세계사 백과사전',url:'https://www.worldhistory.org/Olympic_Games/'},
    {q:'15세기 이탈리아 르네상스의 대표적 중심 도시는?',a:['피렌체','오슬로','더블린'],correct:0,note:'피렌체는 15세기 인문주의와 예술, 기술의 중요한 중심지였어. 고전 연구와 새로운 예술 실험이 함께 발전했지.',source:'메트로폴리탄 미술관',url:'https://82nd-and-fifth.metmuseum.org/toah/ht/08/eustc.html'},
    {q:'유스티니아누스 1세가 재건한 하기아 소피아가 봉헌된 해는?',a:['537년','325년','1054년'],correct:0,note:'콘스탄티노폴리스의 하기아 소피아는 532년 이후 재건되어 537년에 새 건물이 봉헌되었어.',source:'메트로폴리탄 미술관',url:'https://www.metmuseum.org/essays/hagia-sophia-532-37'},
    {q:'고려청자의 대표적인 장식 기법 중 하나는?',a:['상감 기법','스테인드글라스','프레스코'],correct:0,note:'고려청자의 상감은 표면에 무늬를 새기고 다른 색의 흙을 채워 넣어 장식하는 기법이야.',source:'국립중앙박물관',url:'https://www.museum.go.kr/ENG/contents/E0201020000.do?relicId=1227&schM=search'},
    {q:'팔만대장경 목판이 만들어진 왕조는?',a:['고려','조선','통일신라'],correct:0,note:'13세기 고려 왕조의 주도로 조성된 대장경 목판은 오늘날 해인사에 보관되어 있어.',source:'UNESCO 세계기록유산',url:'https://www.unesco.org/en/memory-world/printing-woodblocks-tripitaka-koreana-and-miscellaneous-buddhist-scriptures'},
    {q:'수원 화성의 축조를 주도한 조선 왕은?',a:['정조','태종','광해군'],correct:0,note:'정조는 18세기 말 수원에 화성을 축조했어. 동서양의 관련 기술과 군사 건축 지식이 함께 반영된 유산이야.',source:'UNESCO 세계유산',url:'https://whc.unesco.org/en/list/817'},
    {q:'3·1운동이 시작된 해는?',a:['1919년','1894년','1945년'],correct:0,note:'1919년 3월 1일에 시작된 독립운동은 서울을 비롯한 여러 지역으로 확산되었어.',source:'국가기록원',url:'https://www.archives.go.kr/next/common/downloadBoardFile.do?board_file_seq=1&board_seq=97937#page=27'},
    {q:'유럽에서 금속활자로 인쇄된 초기의 대표적인 대형 인쇄물은?',a:['구텐베르크 성경','로제타석','마그나 카르타'],correct:0,note:'구텐베르크 성경은 유럽에서 금속활자로 인쇄한 첫 주요 저작으로 여겨져. 그 본문은 라틴어 불가타 성경이야.',source:'하버드 도서관',url:'https://library.harvard.edu/collections/gutenberg-bible'},
    {q:'미국 독립선언서의 채택 날짜는?',a:['1776년 7월 4일','1789년 7월 14일','1815년 6월 18일'],correct:0,note:'독립선언서는 1776년 7월 4일 대륙회의에서 채택되었어. 서명·인쇄 과정은 이후에도 이어졌어.',source:'미국 의회도서관',url:'https://tile.loc.gov/storage-services/service/ll/llsl/llsl-c1/llsl-c1.pdf#page=120'}
  ],
  theology:[
    {q:'신학에서 그리스도론(Christology)이 다루는 주제는?',a:['예수 그리스도의 인격과 사역','교회 건축 양식','성서 사본의 종이 재질'],correct:0,note:'그리스도론은 예수 그리스도의 정체성과 사역을 다루는 분야야. 기독교 전통에 따라 세부 관점과 강조점이 달라질 수 있어.',source:'BYU 종교학 연구센터',url:'https://rsc.byu.edu/greater-love-hath-no-man/appendix-gospel-portraits'},
    {q:'교회론(Ecclesiology)의 연구 대상은?',a:['교회의 본질과 사명','천체의 운동','고대 문자 해독'],correct:0,note:'교회론은 교회가 무엇이며 어떤 구조와 사명을 갖는지 다루는 조직신학 분야야.',source:'Southern Baptist Journal of Theology',url:'https://cf.sbts.edu/equip/uploads/2020/02/SBJT-23.2-Prospects-for-a-Mere-Ecclesiology-Allison-1.pdf#page=1'},
    {q:'성령론(Pneumatology)은 무엇을 연구하는 분야일까?',a:['성령','의례복의 역사','고대 로마법'],correct:0,note:'성령론은 기독교 조직신학에서 성령과 관련된 교리를 다루는 분야야.',source:'Duquesne University 도서관',url:'https://guides.library.duq.edu/c.php?g=232733&p=1546349'},
    {q:'종말론(Eschatology)이 다루는 주제로 가장 가까운 것은?',a:['인간과 세계의 궁극적 운명','예배당의 음향','교부들의 필기 도구'],correct:0,note:'종말론은 개인과 세계의 궁극적인 운명, 마지막 일들과 관련된 신학적 질문을 다뤄.',source:'Claremont 콥트 백과사전',url:'https://ccdl.claremont.edu/digital/collection/cce/id/798/'},
    {q:'구원론(Soteriology)이 연구하는 핵심 주제는?',a:['구원','교회 음계','성당의 평면도'],correct:0,note:'구원론은 기독교 신학에서 구원의 의미와 방식에 관한 질문을 다루는 분야야. 교단마다 강조하는 설명에는 차이가 있어.',source:'Andrews University',url:'https://digitalcommons.andrews.edu/booklists-books/7/'},
    {q:'325년 콘스탄티누스가 소집한 초기 교회 공의회는?',a:['제1차 니케아 공의회','칼케돈 공의회','트리엔트 공의회'],correct:0,note:'제1차 니케아 공의회는 325년에 개최되었으며, 성자와 성부의 관계에 관한 논쟁이 주요 의제였어.',source:'Dallas International University',url:'https://www.diu.edu/diu-today/program-spotlights/why-celebrate-the-council-of-nicaea-1700-years-later/'},
    {q:'1517년 95개 논제를 발표한 종교개혁 인물은?',a:['마르틴 루터','토마스 아퀴나스','아우구스티누스'],correct:0,note:'마르틴 루터는 1517년 면죄·대사 관련 논쟁을 제기한 95개 논제를 발표했어. 종교개혁의 중요한 계기로 알려져 있어.',source:'Internet Encyclopedia of Philosophy',url:'https://iep.utm.edu/luther/'},
    {q:'『신학대전』(Summa theologiae)의 저자는?',a:['토마스 아퀴나스','장 칼뱅','오리게네스'],correct:0,note:'13세기의 도미니코회 신학자 토마스 아퀴나스는 신학을 체계적으로 다룬 『신학대전』으로 널리 알려져 있어.',source:'Oxford Bibliographies',url:'https://academic.oup.com/reference/62384/reference-article-abstract/555065204'},
    {q:'『고백록』(Confessiones)을 쓴 고대 기독교 사상가는?',a:['히포의 아우구스티누스','에라스뮈스','토마스 아퀴나스'],correct:0,note:'아우구스티누스는 자신의 삶과 신앙을 성찰한 『고백록』을 남겼어. 서양 사상과 자서전적 글쓰기에도 큰 영향을 주었지.',source:'Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/augustine/'},
    {q:'칠십인역(Septuagint)은 어떤 언어로 된 고대 유대 경전 번역 모음일까?',a:['그리스어','라틴어','독일어'],correct:0,note:'칠십인역은 기원전 3~2세기 무렵부터 형성된 고대 유대 경전의 그리스어 번역 전통을 가리켜.',source:'Virginia Theological Seminary 도서관',url:'https://guides.library.vts.edu/bible/septuagint'},
    {q:'불가타(Vulgate) 성경과 깊이 연결된 인물은?',a:['히에로니무스(제롬)','콘스탄티누스','프란치스코'],correct:0,note:'불가타 라틴어 성경의 형성에는 히에로니무스의 번역 및 개정 작업이 핵심적인 역할을 했어.',source:'하버드 도서관',url:'https://library.harvard.edu/collections/gutenberg-bible'},
    {q:'공관복음서에 해당하는 세 복음서는?',a:['마태·마가·누가','마태·누가·요한','마가·요한·사도행전'],correct:0,note:'마태, 마가, 누가 복음서는 많은 내용과 구성상 유사점을 지녀 공관복음서라고 불려.',source:'Loyola School of Theology',url:'https://lst.edu/course_desc/synoptics/'},
    {q:'사해 두루마리가 발견된 대표적인 장소는?',a:['쿰란 주변 동굴','피렌체의 성당','러니미드 평원'],correct:0,note:'사해 두루마리에는 쿰란 일대에서 발견된 고대 유대 문서들이 포함돼. 성서 본문 및 제2성전기 유대교 연구에 중요한 자료야.',source:'Cambridge University Press',url:'https://www.cambridge.org/core/books/abs/cambridge-history-of-judaism/qumran-sectarian-writings/42D2285EB748330FB73509CC9E87DEF1'},
    {q:'성서해석학(hermeneutics)에 가까운 질문은?',a:['본문을 어떻게 이해하고 해석하는가?','고대 도서관의 좌석이 몇 개인가?','교회 건물에 필요한 벽돌 수는?'],correct:0,note:'해석학은 텍스트와 이해의 과정 및 그 전제를 성찰해. 성서 연구에서도 읽는 방법과 맥락을 다루는 데 중요해.',source:'Cambridge University Press',url:'https://www.cambridge.org/core/books/abs/cambridge-companion-to-biblical-interpretation/biblical-studies-and-theoretical-hermeneutics/323C9C236F487953209612CC71DFB565'},
    {q:'교부학(Patristics)은 주로 무엇을 연구할까?',a:['초기 기독교 교부와 그 저작','현대 도시계획','중세 성곽의 방어 기술'],correct:0,note:'교부학은 초기 교부들의 글과 신학적·역사적 전통을 연구하는 분야야.',source:'University of St. Thomas 도서관',url:'https://libguides.stthomas.edu/c.php?g=88745&p=573547'},
    {q:'제1차 콘스탄티노폴리스 공의회가 개최된 해는?',a:['381년','451년','1517년'],correct:0,note:'381년 테오도시우스 1세가 소집한 이 공의회는 역사적으로 제2차 세계 공의회로 알려져 있어.',source:'Claremont 콥트 백과사전',url:'https://ccdl.claremont.edu/digital/collection/cce/id/508/'},
    {q:'451년 개최되어 그리스도의 본성에 관해 논의한 공의회는?',a:['칼케돈 공의회','니케아 공의회','제1차 콘스탄티노폴리스 공의회'],correct:0,note:'칼케돈 공의회는 451년에 그리스도의 인성과 신성을 둘러싼 논의를 진행했어. 그 결정에 대한 수용과 해석은 교회 전통마다 달랐지.',source:'Yale University Press',url:'https://drupal.yalebooks.yale.edu/sites/default/files/files/Media/Eastern%20Orthodox%20Christianity/9780300196788_Supplemental%20Texts.pdf#page=81'},
    {q:'고대 신약 본문 연구에서 중심적으로 쓰이는 언어는?',a:['코이네 그리스어','현대 영어','중세 프랑스어'],correct:0,note:'신약성서의 현존 초기 문헌은 대체로 당시 널리 쓰이던 코이네 그리스어 전통에 속해.',source:'St. Mary’s University 도서관',url:'https://lib.stmarytx.edu/koine_greek/bibles'},
    {q:'하기아 소피아라는 이름의 뜻은?',a:['거룩한 지혜','빛의 도시','작은 성전'],correct:0,note:'하기아 소피아는 그리스어로 거룩한 지혜라는 뜻이야. 콘스탄티노폴리스 역사와 기독교 건축사에서 중요한 유산이지.',source:'메트로폴리탄 미술관',url:'https://www.metmuseum.org/essays/hagia-sophia-532-37'}
  ],
  themes:[
    {name:'별빛 가득한 방',icon:'✦',tint:'#e9dcff',effect:'stars'},
    {name:'따뜻한 햇살',icon:'☀',tint:'#fff1cd',effect:'sun'},
    {name:'벚꽃빛 하루',icon:'✿',tint:'#ffe0ec',effect:'petals'},
    {name:'조용한 서재',icon:'📚',tint:'#e2ddf9',effect:'books'},
    {name:'부드러운 비 오는 날',icon:'☂',tint:'#d6e8fc',effect:'rain'},
    {name:'몽글몽글 구름',icon:'☁',tint:'#e6f1fd',effect:'cloud'},
    {name:'반짝이는 새벽',icon:'☾',tint:'#dcd9fb',effect:'stars'}
  ],
  rotating:[
    {id:'meal',name:'도연이 식사 챙기기',goal:1,emoji:'🍙',reward:3,action:'feed'},
    {id:'game',name:'도연이와 별 찾기',goal:1,emoji:'🧸',reward:3,action:'play'},
    {id:'wash',name:'도연이 청결 돌보기',goal:1,emoji:'🫧',reward:3,action:'bath'},
    {id:'gift',name:'마니또 선물 확인하기',goal:1,emoji:'🎁',reward:3,action:'gift'},
    {id:'rest',name:'도연이 잠시 쉬게 하기',goal:1,emoji:'🌙',reward:3,action:'sleep'}
  ],
  shop:[
    {id:'book',name:'신학 서적',emoji:'📚',price:12,desc:'도연이의 작은 서재에 책 더미를 두어요.'},
    {id:'scroll',name:'고대의 두루마리',emoji:'📜',price:18,desc:'역사 탐구의 기록을 방에 전시해요.'},
    {id:'globe',name:'역사 여행 지구본',emoji:'🌍',price:24,desc:'세계 곳곳의 역사 여행을 떠올려요.'},
    {id:'vase',name:'고려청자 장식',emoji:'🏺',price:28,desc:'고려청자를 모티프로 한 장식.'},
    {id:'star',name:'별빛 램프',emoji:'🌟',price:32,desc:'도연이의 방에 따뜻한 별빛을 더해요.'},
    {id:'waffle',name:'소소와플의 와플',emoji:'🧇',price:40,desc:'너의 마니또를 기억할 수 있는 방 장식.'},
    {id:'growth-bookmark',name:'탐구의 책갈피',emoji:'🔖',price:0,desc:'Lv. 3에 도달한 도연이의 탐구 기념품.',exclusive:true,unlockLabel:'Lv. 3 성장 보상'},
    {id:'growth-trophy',name:'별빛 트로피',emoji:'🏆',price:0,desc:'Lv. 6에 도달한 도연이의 별빛 기념품.',exclusive:true,unlockLabel:'Lv. 6 성장 보상'},
    {id:'growth-medal',name:'성장 기념 메달',emoji:'🏅',price:0,desc:'Lv. 10에 도달한 도연이의 특별 기념품.',exclusive:true,unlockLabel:'Lv. 10 성장 보상'},
    {id:'christmas-present',name:'크리스마스 선물상자',emoji:'🎁',price:0,desc:'12월 25일 출석으로 얻는 한정 방 장식.',exclusive:true,unlockLabel:'12.25 출석 보상'},
    {id:'birthday-firework',name:'생일 폭죽',emoji:'🎉',price:0,desc:'3월 20일 출석으로 얻는 한정 방 장식.',exclusive:true,unlockLabel:'3.20 출석 보상'},
    {id:'cake',name:'3월 20일 생일 케이크',emoji:'🎂',price:0,desc:'소소와플과 도연이의 공동 생일 특별 선물.',exclusive:true}
  ]
};
