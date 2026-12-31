"use strict";
// @ 背景 立ち絵(左,右) 音楽 効果。+ は直前を継続。条件 [章と選択番号] は選択の余韻。　読みは ｜親文字《よみ》 で指定。
const chapters = [
    ['第一章', '栗と自由', '大正十一年　十月', '日本橋'],
    ['第二章', '帝都に吹く欧州の風', '大正十一年　十月', '日本橋川'],
    ['第三章', '自由なる栗たち', '大正十一年　十一月', '栗乃屋'],
    ['第四章', '散りゆく恋、残る甘露', '大正十一年　十一月', '九条邸'],
    ['第五章', '黄金の夜明け', '大正十一年　十一月', '栗乃屋'],
    ['終章', '春を待つ栗', '大正十二年　四月', '日本橋']
];
const manuscript = [
    `
@city - title maple
大正十一年、十月半ば。｜日本橋《にほんばし》の上で市電の鈴がひと声、秋の終わりを告げるように鳴った。
橋を渡る人波の中で、ひとりの青年が足を止めた。薄い唇が何かを言いかけて、ためらうように閉じた。
@+ sei + +
誠一郎|……栗は、何も答えてはくれない。
背広の男が振り返った。青年は｜掌《てのひら》の栗を一粒、｜懐《ふところ》にしまい、川下に目をやった。
｜栗原《くりはら》｜誠一郎《せいいちろう》、二十四歳。日本橋の｜菓子舗《かしほ》「｜栗乃屋《くりのや》」の跡取りだ。店の者が三代目と呼び始めて、もう六年になる。
@shopfront - + +
「｜源蔵《げんぞう》」は、初代の祖父から二代目の父へと受け継がれた名だ。誠一郎も店を継ぐ日に、三代目「源蔵」を｜襲名《しゅうめい》する。
店先で、誠一郎は今朝の手紙を取り出した。封筒にはほのかな香水の匂い。｜宛名《あてな》の「誠一郎」の三文字を、指でそっとなぞった。
@+ ko shop +
小春|お帰りなさい。｜九条《くじょう》家のお使いが、またいらしたのよ。どうしても、誠一郎さんのお返事が欲しいんですって。
誠一郎|父の返事ではいけないのかい。
小春|ええ。今朝、お手紙をお預かりしたときも、『｜若旦那《わかだんな》にじかにお渡しを』って、三度も念を押されましたもの。
そう言って、｜幼馴染《おさななじみ》の｜小春《こはる》は誠一郎の肩から｜紅葉《もみじ》を一枚つまみ取った。その指には細く裂いた｜晒《さらし》が巻かれていた。
誠一郎|また小刀で指を切ったのか。
小春|紙で切ったの。今朝、あのお手紙を受け取ったときに、封筒の端で。
@salon - + dust
九条邸の｜硝子《ガラス》窓の外には、早くも｜椿《つばき》が咲いていた。｜女中《じょちゅう》が部屋を出ると、懐かしい声が誠一郎の名を呼んだ。
@+ aya + +
綾子|誠一郎さま。あの塀、今年の夏に取り払ってしまいましたの。
誠一郎|あの塀を越えて、よく｜毬《まり》が飛んできましたね。拾ってお返しすると、すぐまた、こちらへ。
綾子|塀の外のお話を聞かせてくださるのは、あなただけでしたもの。
｜公家《くげ》の流れをくむ九条家の｜令嬢《れいじょう》、｜綾子《あやこ》。七年ぶりに再会した彼女は、｜仏蘭西《フランス》語の本に薄い菓子の包み紙を挟んでいた。
綾子|来月の夜会に、わたくしの分も入れてマロングラッセを八十粒。｜丹波《たんば》の栗で、｜巴里《パリ》のどの店にもないものを。
誠一郎|栗乃屋は代々、｜羊羹《ようかん》と｜甘露煮《かんろに》を｜商《あきな》う店でございます。なぜ、私に。
綾子|昔、塀の下からくださった、あの｜潰《つぶ》れた栗のおいしかったこと。あの香りを、もう一度味わいたいのです。
@+ sei,aya + +
綾子|献立も、わたくしの隣に座る縁談のお相手も、父と、屋敷を取り仕切る｜家令《かれい》が決めました。一皿くらい、自分で選びたいのです。
誠一郎|では、父の返事を待たずに、私の名でお引き受けいたします。
綾子|うれしい。あなたのお返事だけは、父にも決められませんものね。
@kitchen - shop dust
その晩、誠一郎は煮上がった栗を蜜から引き上げ、網に並べた。朝には一粒一粒が、金色の砂糖の衣をまとっているはずだった。
翌朝、金色に輝いていたのは、網の下にたまった蜜だった。栗の頭は、風邪をひいた子供の唇のように乾いていた。
@+ gen + +
源蔵|栗から水が出て、｜上っ面《うわっつら》の砂糖を流しちまったな。何日かけて蜜を含ませた。
誠一郎|……日暮れから、三時間ほど。初めから濃い蜜に入れて、一気に。
源蔵|三日煮る。先代もそうした。わしもそうした。
誠一郎|父上、なぜ三日なのです。二日でも四日でもいけないと、どなたが決めたのですか。
源蔵|お前が生まれた晩も、三日目の仕上げだった。｜産婆《さんば》が呼びに来ても、わしは火を止めるまでここを動かなかった。
誠一郎|……母上は、そのことを、亡くなるまで覚えておいででしたよ。
@father - debate ember
父の片眉が跳ねた。炎が｜銅鍋《どうなべ》の｜縁《ふち》を｜舐《な》め、二つの影が｜梁《はり》の上で組み合った。
誠一郎|この家に生まれたというだけで、私には栗を三日煮る義務があるのですか！
源蔵|それが栗原家の伝統だ！
父の背に、誠一郎は顔も知らぬ祖父の影を見た。ふと、いつか生まれる自分の息子も、こんな目で父親を｜睨《にら》むのかと思った。
誠一郎|私は、何のために生まれてきたのだろう。栗原家の跡取りとしてか。それとも、一個の人間としてか。
源蔵|……いっぺん、外へ出て頭を冷やしてこい。
誠一郎|だが、火を止めるわけにはいかない。
@kitchen sei + ember
誠一郎のつぶやきは、父の耳には届かなかった。火にかけたばかりの鍋で、蜜がふつふつと泡を立て始めた。
?何を守るべきなのだろう|伝統と家名|自由と個人の尊厳|愛する者との未来
[10]誠一郎|祖父の煮方を、｜口伝《くでん》だけで子や孫に伝えられるでしょうか。私が三日かけて、炭の重さまで書き留めます。
[10]源蔵|｜桐箪笥《きりだんす》の下の引き出しに、わしの帳面がある。……お前の代の煮方も、続きに書いておけ。
[11]誠一郎|せめて何日煮るかは、私の舌に決めさせてください。鍋を三つ、お借りします。
[11]源蔵|舌にも思い込みはある。何日煮た栗か、わからんようにしてから味をみろ。
[12]誠一郎|私なら、子が生まれる晩には、妻のそばにいたいのです。誰にでも火の番を頼めるよう、火加減を書き残します。
[12]源蔵|……書けたら、もう一枚写して、母さんの仏壇に供えてやれ。
@night ko rain dust
その夜、源蔵が寝床に入ったあと、小春が｜粥《かゆ》を運んできた。盆の上に｜椀《わん》が二つ。白い｜蓮華《れんげ》は一本だけだった。
小春|どうぞ、お先に。私、こうして｜膝《ひざ》を抱えて待つのは、慣れっこですもの。
誠一郎が雑誌を伏せようとすると、小春の指が｜頁《ページ》を押さえた。細い爪が、余白に書かれた「自我」の二文字をなぞった。
誠一郎|雑誌をひらけば、どこもかしこもデモクラシーだ。だが、うちの｜敷居《しきい》の内では、今日の今日まで父のひと言がすべてだった。
誠一郎|ところが、いざ自分で試すとなると、怖いんだ。父と同じ答えを出したら、私の『自我』はどこにあるのだろう。
小春|小さい頃、夕方までかくれんぼをしたでしょう。お店の人がみんな、『｜若旦那《わかだんな》、若旦那』って捜して。
小春|でも、私が『誠一郎さん』ってひと声呼ぶと、すぐに出ていらしたわね。
誠一郎|……ああ。物置の、｜砂糖樽《さとうだる》のかげからだ。
小春|私、何度だって、ああしてお呼びするわ。だから、そんなにおひとりで悩まないで。
誠一郎の胸のつかえが、すうっと解けた。小春にだけは、胸の内を残らず打ち明ける気になれた。
誠一郎|小春。二日半というのは、どうだろう。
小春|……お昼から煮たら、仕上がるのは真夜中ね。お夜食はまた、二人分でいいかしら。
翌日の正午、薄い蜜の鍋が三つ並んだ。二日、二日半、三日。火を止める｜刻限《こくげん》を書いた札を、小春が一枚ずつ鍋の前に置いた。
@kitchen - shop dust
三日後の昼。小春は目隠しをした誠一郎の口に、三つの鍋から一粒ずつ栗を運んだ。二粒目に、秋雨のあとの山の匂いがした。
誠一郎|二つ目だ。甘さのあとから栗の｜香《か》が立つ。小春、あの栗は何日煮たんだ。
小春|……三日です。ゆうべの真夜中に二人で火を止めたほうは、最初に召し上がった栗ですよ。
@+ gen + +
源蔵は｜煙管《きせる》をくわえたまま、誠一郎の前に帳面をひらいた。「三日」と書いた脇に、判ひとつぶんの空きがあった。
源蔵|お前の名で、判を｜捺《お》せ。
栗乃屋の帳面に、初めて誠一郎の名が残った。だが、昼過ぎにはもう、栗の表にじわりと蜜が浮き、砂糖の衣が溶け始めた。
`,
    `
@city - title maple
十月三十一日。試作の栗を九条邸へ届ける途中、誠一郎は｜日本橋《にほんばし》の｜袂《たもと》で足を止めた。荷車の木箱に、見覚えのある筆跡があった。
@+ kao + +
薫|それは僕の｜棺《ひつぎ》だよ。｜仏蘭西《フランス》で過ごした六年、僕の青春がそっくり入っている。
白い手袋。胸に｜紅《あか》い｜薔薇《ばら》。六年前、誠一郎が横浜の｜波止場《はとば》で見送った友、｜西園寺《さいおんじ》｜薫《かおる》だった。
誠一郎|薫……帰ってきたのか。
薫|君の包みには『｜丹波《たんば》』か。君はまだ、この小さな島国の栗に｜囚《とら》われているのか。
木箱の｜宛先《あてさき》も九条邸だった。連れ立って屋敷へ行き、箱を開けると、｜錫《すず》の｜罐《かん》が十二。どれも｜南仏《なんふつ》の栗の｜蜜漬け《みつづけ》だった。
@salon aya shop dust
綾子|まあ、お二人はお知り合いでしたのね。西園寺さまには、父が夜会の焼菓子をお願いしておりますの。
薫|ええ。六年前、僕と誠一郎は一緒に｜仏蘭西《フランス》へ渡るはずでした。船の切符を買う前の晩に、彼が行けぬと言い出しましてね。
誠一郎|薫、あのときは父が床に伏せていた。私が発てば、店を開ける者がいなかったんだ。
薫|僕は半年、君を待ったよ。狭い下宿に寝台を二つ借りて、毎晩、隣の空いた寝台を眺めながらね。
寝台のことを、誠一郎はその日初めて知った。綾子は黙って、二人の前に紅茶を置いた。
@+ kao + +
薫|君にも会わせたかったよ、僕の親方に。朝は米だと言ったら、翌朝には鍋で炊いてくれた。ひどく焦げていたがね。
薫|その人が僕の菓子をひと口食べて、『この技はどこで覚えた』と｜訊《き》くんだ。嬉しかったよ。職人として認めてもらえたと思った。
薫|だが、どんな菓子を焼いても、店先に出るときは、僕の菓子にだけ『東洋風』と札がついた。
綾子|では、西園寺さまのお名前は、どこにも？
薫|ええ。それで最後の一年は、｜仏蘭西《フランス》人より｜仏蘭西《フランス》らしい菓子を焼きました。僕の菓子が真っ先に売り切れましたよ。
薫が｜罐《かん》の｜蓋《ふた》を開けた。大きく、形のよい栗が並び、砂糖の衣が｜初霜《はつしも》のように白く光っていた。
@+ sei,kao + +
誠一郎|形を崩さずに、どうやってこれほど中まで蜜を通したんだ。
薫|一粒ずつ｜薄布《うすぬの》にくるんで、布ごと持ち上げる。蜜を替えるたびに実をつまめば、柔らかいものから崩れてしまうだろう。
誠一郎|その布の使い方だけ、教えてくれないか。和栗の味はうちのままでいい。あとは衣さえ溶けなければ。
薫|……僕の六年から、布切れだけを持って帰る気かい。
@city - debate maple
一足先に九条邸を出た薫に、誠一郎は橋の真ん中で追いついた。西の空は、大陸の果てまで燃えているようだった。
@duel - + maple
薫|昔のままのものを伝統と呼んで安心する。港も、学校も、陸軍も、西洋に学んだこの国で、君の鍋だけが聖域か。
誠一郎|｜脱亜入欧《だつあにゅうおう》か。｜箸《はし》を捨てて銀の｜匙《さじ》に持ち替えたら、箸で育ったこの舌まで取り替えろというのか。
薫|あの下宿で、僕がどれほど君と日本語で話したかったか。……君にわかるか。
市電が二人の背後を通り過ぎた。窓という窓に、向かい合う二つの横顔が映っては消えた。
薫|世界を見たまえ。マロンに国境などない。
誠一郎|ならば丹波の栗にも、海を渡らせてやれ。
薫|さっき君は、僕の栗に口もつけなかった。荷札に『丹波』と書いてあれば、真っ先に味をみたろうさ。
薫|君は栗を愛しているのではない。和栗という幻想を愛しているのだ。
誠一郎|ならば、君は何を愛しているというのだ！
薫|……
薫|……フランス産の栗だ。
薫は誠一郎の手首をとり、｜掌《てのひら》に南仏の栗を半分、そっと置いた。誠一郎はその一片を口に含んだ。
薫|……布切れのほかにも、僕の六年から、君の店へ持って帰りたいものはあるかい。
?海の向こうから来た友に、何を返そう|故郷の土の香り|六年の修業への敬意|果たせなかった約束
[20]誠一郎|ある。君の腕を借りたい。丹波の栗を｜噛《か》むと、秋雨のあとの山の匂いがする。あの｜香《か》を残して、こんな菓子にしたいんだ。
[20]薫|なら、洋酒はほんの数滴にしよう。今夜、君の栗をひとつもらおうか。春には僕も、丹波の山を歩いてみたい。
[21]誠一郎|舌が触れただけで、衣が｜薄氷《うすごおり》のように砕けた。薫、この衣のかけ方を、今夜、うちの｜窯《かま》で教えてくれないか。
[21]薫|ああ。蜜をひと塗りして、熱い｜窯《かま》へ。ほんのひと息だ。……そのひと息を覚えるのに、六年かかったよ。
[22]誠一郎|……君だよ、薫。六年遅れたが、今夜から一緒に菓子を作ろう。窓際に、仕事台を二つ並べる。
[22]薫|……今度は、君が待ちたまえ。布を買ってくる。織り目の粗いのと、細かいのを｜一反《いったん》ずつ。
@kitchen kao shop dust
その夜、白い｜上衣《うわぎ》の薫が｜藍《あい》の｜暖簾《のれん》をくぐった。源蔵は薫に前掛けを一枚渡し、味見に丹波の栗をひとつ出した。
薫|……この香りは惜しいね。だが、｜和栗《わぐり》は｜渋皮《しぶかわ》が奥まで食い込んでいる。この｜溝《みぞ》に刃を入れたら、布で包んでも割れてしまうよ。
誠一郎|そこで、小春の竹べらだ。小刀の入らぬ細い｜溝《みぞ》も、あれなら実を傷つけずに｜剥《む》ける。
@+ ko + +
小春|ええ。先を紙のように薄く削ってあるんです。どうぞ、栗はそこへ。朝までには｜剥《む》いておきます。
薫|……小春さん、この｜笊《ざる》いっぱいの栗を、たったひとりで？
小春|いつものことですもの。ねえ、誠一郎さん。明日の朝は、少しゆっくり休んでもいいかしら。
誠一郎|朝六時の選別だけは頼めないか。試しに八十粒を｜選《よ》り抜きたいんだ。済んだら、昼まで休んでくれ。
小春はしばらく誠一郎の顔を見つめた。やがて、七人の名が並んだ紙を｜懐《ふところ》から出し、筆を取った。
@kitchen - title dust
翌朝、台の上には傷ひとつない栗が並んでいた。その｜傍《かたわ》らの紙に、八つの赤い｜拇印《ぼいん》が桜のように咲いていた。最後の名は、小春。
`,
    `
@kitchen - debate dust
十一月一日、朝六時。｜竈《かまど》に火が入らない。菓子作りを学ぶ｜徒弟《とてい》たちは板の間に座り、｜膝《ひざ》によく研いだ｜剥き庖丁《むきぼうちょう》を横たえていた。
@+ gun + +
軍平|全栗、整列！
常吉|……その前に、｜番頭《ばんとう》さん。栗の脇の｜書付《かきつけ》を、ひとつ声に出して読んでください。八人そろってのお願いです。
栗乃屋の番頭、｜鬼頭《きとう》｜軍平《ぐんぺい》。陸軍では｜輜重兵《しちょうへい》として前線に食糧や弾を運び、今は店の金の出入りと、蔵の栗を一手に預かる。
軍平|一つ、選別台に腰掛けを置くこと。一つ、｜渋皮《しぶかわ》｜剥《む》きは交代とすること。一つ、｜夜業《やぎょう》の分の賃金は、昼とは別に支払うこと。
常吉|｜本所《ほんじょ》の工場で働く兄貴が、組合で教わったんです。ひとりで頼めば泣き言だが、みんなで名を書きゃ、要求になるって。
常吉|一番下も、読んでください。
軍平|……一つ。選別の折、割れた栗を『戦死』と呼ばぬこと。
@+ gun,ko + +
小春|帳面に『戦死、十二』と書かれますとね、私たち、自分の手で割ってしまった十二粒を夢に見るんです。
軍平|前線に弾も食糧も届かぬ晩がどういうものか、諸君は知らん。数をひとつ間違えれば、一番弱い者から飯を食えなくなる。
常吉|だから俺たちも、働いた時間を数えてみたんです。先月、うちで一番長く働いた人の名が、給金の帳面にないんですよ。
｜常吉《つねきち》の爪は紫色に染まっていた。その指が示したのは、誠一郎の｜傍《かたわ》らに立つ小春だった。
誠一郎|小春。お前の｜給金《きゅうきん》なら、毎月お母さんにお渡ししているが……
小春|ええ。母の名で、母が受け取っています。おかげで暮らしていけるんですもの。……でも、ひとつお願いがあるんです。
@+ ko title dust
小春|一度でいいから、私のお給金を、この手に載せてくださいな。母には、私が渡します。
小春|｜幾《いく》ら包むか、家に着くまでの道々、私が考えてみたいんです。
誠一郎は答えに詰まった。父に促され、初めて帳面に自分の名で判を｜捺《お》したときの、胸の高鳴りがよみがえった。
小春|この春、｜治安警察法《ちあんけいさつほう》が改まって、女も政治の話を聴きに行けるようになったでしょう。私、先週、初めて｜演説会《えんぜつかい》へ参りました。
小春|｜演壇《えんだん》の女の先生が、ご自分で椅子を引かれてね。女の人が、誰に勧められもせず、大勢の前で腰を下ろすのを、初めて見ました。
@+ sei,gun debate dust
軍平|……なるほど、こうして工場の門に赤旗が立つのですな。若旦那、この店の指揮権は誰にあるのでありますか。
常吉|軍国主義を台所にまで持ち込まれちゃ、俺たちはいつまでたっても、いちばん下の｜二等卒《にとうそつ》です。
軍平|……常吉。貴様が｜二等卒《にとうそつ》なら、その手にまめひとつ作らせたのも、上官たる私の落ち度だ。
軍平は、常吉の紫色の指を見た。小春の指にも目をやった。どの指にも、細く裂いた｜晒《さらし》が巻かれていた。
誠一郎|昨夜も、私が小春に無理を言った。……番頭さん、八人分の腰掛けを頼みます。それから、給金の帳面に小春の名を。
軍平|九人分であります。私も去年から、｜膝《ひざ》を傷めております。
@kitchen - shop dust
交代の順と｜夜業《やぎょう》の手当が決まり、小春はひと眠りした。昼に工房へ戻ると、一同はまだ、八十粒の選び方をめぐって争っていた。
常吉|大きけりゃ偉いってのは、どこの理屈です。俺の村じゃ、小粒なほど値打ちがあるんですよ。
軍平|若旦那、九条家の等級表では、栗にも｜爵位《しゃくい》が。大きい順に｜公爵《こうしゃく》、｜侯爵《こうしゃく》、｜伯爵《はくしゃく》、｜子爵《ししゃく》、｜男爵《だんしゃく》の五階級であります。
誠一郎|｜華族令《かぞくれい》で栗の位まで決まるものか。粒を｜揃《そろ》えろという店の決まりも、今日は脇へ置こう。選ぶ者が決めるんだ。
@+ sei + +
@assembly - + dust
普通選挙を求める声が、日本橋の通りから工房にまで響いてきた。誠一郎は菓子箱の｜蓋《ふた》に細長い穴をあけ、投票箱をこしらえた。
?この一票に、何を託すか|数の力を信じる|少数の声を聴く|すべての者に学ぶ機会を
[30]誠一郎|一人一票、多数決だ。手を挙げるのはよそう。親方の顔色をうかがわずに、｜己《おのれ》の思うところを書いてくれ。
[30]常吉|若旦那、字を見りゃばれちまいますよ。……白と黒の｜小豆《あずき》を使っちゃどうです。賛成なら白をひと粒、反対なら黒をひと粒。
[31]誠一郎|たとえ一票しか集まらない案でも、｜明朝《みょうちょう》、必ず一度は試そう。一人の舌にしかわからぬ味もある。
[31]軍平|承知いたしました。小粒ばかり煮たい者が一人でもあれば、｜予備役《よびえき》に回した小鍋を一つ、現役に復帰させます。
[32]誠一郎|まず、店に残しておいた昨日の試作を食べよう。｜徒弟《とてい》も親方も同じ皿からだ。味を知らずに、良い栗は選べまい。
[32]小春|……常さん、この小さいの、食べてみて。こんなに栗の味が濃いなんて、私、毎日｜剥《む》いていて、ちっとも知らなかったわ。
@kitchen ko + +
軍平|｜民本主義《みんぽんしゅぎ》というなら、民の幸福が第一だろう。諸君の幸せを考えて、私が一番よい粒を選ぶのでも、よいではないか。
小春|番頭さん、私たちがいま幸せなのは、栗を選ぶこの指で、番頭さんの案にだって反対の一票を入れられるからです。
小春|……さあ、誠一郎さんも、一票どうぞ。
誠一郎|私はまだ二十四だ。衆議院の選挙で一票を投じるには、来年まで待たねばならない。
小春|でしたら、女の私は、｜幾《いく》つまで待ちましょう。
誠一郎は深く頭を下げ、自分の一票を箱に落とした。彼が席を譲ると、小春は背筋を伸ばして｜上座《かみざ》に座った。
@kitchen - + dust
可決された第一条は、簡潔だった。各人が大きさにかかわらず、うまいと信じる栗を選び、ひとつ鍋で一緒に煮ること。
選んだ八十粒を一度に湯に入れた。大きな実の｜芯《しん》がまだ固いうちに、小さな実は雪のように崩れ始めた。
@+ gun debate ember
軍平|割れ栗は戦線離脱！
軍平は自分で帳面の「戦死」に二本線を引き、「｜茶巾絞り《ちゃきんしぼり》用へ転属」と書き直した。
常吉|……俺たちが選んだのに。どうしてこんなに、まずいんだろう。
@+ kao + +
薫|大きな栗に火が通るのを、小さな栗はどこで待てばいい？
常吉は届いたばかりの腰掛けに、大きさの違う丸い穴を三つあけた。残りの生栗を、どの穴を通るかでより分け始めた。
小春|大きな実から鍋に入れましょう。小さな実は、火が早く通るぶん、あとから。……鍋から上げるのは、一緒です。
@+ sei,ko shop dust
夕刻、皆はふたたび票を投じた。大きさごとに｜揃《そろ》えること。傷を見落とさぬこと。もとの決まりに、今度は皆の判が並んだ。
誠一郎|自由とは……自ら、最良の栗を選び取ることなのか。
小春|ねえ、常さん。その穴のあいた腰掛け、明日から誰が使うの？
常吉|俺が座りますよ、小春さん。……この穴を見りゃ、いつでも今日の鍋を思い出せますからね。
@shopfront - title maple
十一月五日、｜給金日《きゅうきんび》。初めて自分の手で受け取った給金袋を日の光にかざし、小春はなかなか帰ろうとしなかった。
@+ ko + +
小春|私の名って、こんな字なのね。誠一郎さんが書くと、『春』の下の『日』が、ほんの少し右へ寄るの。
誠一郎|気に入らなければ、書き直そう。
小春|いいえ。来月もこうして、私の名を書いてくださいね。中身を出したあとでも、袋はとっておけますもの。
夕刻、綾子から便りが届いた。「明日の夕暮れ、試作の菓子をひと箱、お持ちくださいませ」。その下に小さく「おひとりで」。
`,
    `
@shopfront ko title maple
小春|行ってらっしゃいませ。
翌日の夕暮れ。誠一郎の紺の｜羽織《はおり》が｜暖簾《のれん》の向こうに消えると、小春は鏡を｜拭《ふ》いた。唇の｜紅《べに》は、昨日買ったばかりだった。
母に渡す分と、夜学のために｜貯《た》める分とを取り分けると、残ったお金で小指の先ほどの｜紅《べに》がひとつ買えた。
鏡の中では、たしかに女がひとり、自分の稼ぎで｜綺麗《きれい》になっていた。
小春|……誠一郎さんったら、ひと言くらい、何か言ってくださってもいいのに。
@kitchen gen shop dust
源蔵|あいつめ、九条のお屋敷に届ける菓子を、そっくり置いていっちまった。小春、すまんが、ひとっ走り頼む。
小春|はい。……｜旦那《だんな》さま。私、このままの顔で、お屋敷へ出てもよろしいでしょうか。
源蔵|おう。お前のおっ母さんも、若い頃はその色がよく似合ったもんだ。
息子がひと言も触れなかった｜薄紅《うすべに》に、父の源蔵は一目で気づいた。
@garden - title maple
九条邸の｜裏木戸《うらきど》で名を告げ、箱を差し出すと、｜女中《じょちゅう》は小春を温室に案内した。誠一郎は、まだ客間で待っているという。
@+ aya + +
綾子|小春さん。誠一郎さまから、かねがねお話は伺っておりましたの。一度、二人きりでお話ししたかったわ。
綾子は絹の手袋を脱ぎ、小春の右手をとった。自分の手をそっと重ね、爪の｜際《きわ》に残った栗の渋の色を見つめていた。
綾子|このお指ですのね。誠一郎さまが、あれほど頼りにしていらっしゃるのは。
小春|私には、これくらいしか出来ません。女学校にも通えませんでしたし。
綾子|わたくし、先日、｜仏蘭西《フランス》語で出版社に手紙を書きましたの。日本と西洋のお菓子を、女の手で一冊の本にまとめたいと。
綾子|お返事は父の秘書｜宛《あて》でした。『お嬢様のご趣味には感服いたしました。つきましては、出版の費用をお出し願いたい』と。
小春|……私も昨日、ようやく自分の名の入った給金袋を、この手で受け取ったんです。
@+ ko,aya + +
綾子|まあ。どんなお気持ちでした？
小春|帰りに｜紅《べに》を買いに出て、市電でわざとひとつ先まで行ってみました。戻りの切符も、自分のお金で買えると思いまして。
二人は顔を見合わせて笑った。笑い声の重なるほんの短い間に、小春は手を伸ばし、綾子の髪の花を直した。
綾子|わたくしも、ひとつ決めましたわ。今夜、誠一郎さまにお願いしてみます。家の者に何と言われても、あの方となら、きっと。
小春|……そうですか。では、私、これで失礼いたします。
@garden - rain maple
「あとで、お二人で」。綾子は箱の栗を一粒、花模様の紙に包んで渡した。小春はもう一人が誰なのか、尋ねそびれた。
小春が池を半周したとき、対岸の｜東屋《あずまや》に綾子と誠一郎が二人きりで並ぶのが見えた。風に乗って、綾子の声が届いた。
@+ sei,aya + +
綾子|あなたは、わたくしの願いを｜叶《かな》えてくださる？
誠一郎|全力を尽くします。
綾子|……たとえ、あなたのすべてを｜捧《ささ》げることになっても？
誠一郎|ええ。この栗乃屋の名に｜懸《か》けて。
@+ - + +
｜生垣《いけがき》の陰で｜枯れ枝《かれえだ》が折れた。小春はもう、その先を聞けなかった。誠一郎が振り返ったとき、｜裏木戸《うらきど》は閉じていた。
綾子|では、八十粒を百六十粒に。お席の八十人のほかに、裏で働く八十人にも、ひとり一粒ずつ持ち帰らせたいのです。
誠一郎|それでは、裏で働く方々のお名前も伺えますか。おひとりずつ、包みにお名前をお書きいたします。
綾子|まあ、お名前まで？　わたくし、そこまでは思いつきませんでしたわ。
誠一郎|人は、自分宛のものを｜貰《もら》うと、ひどく嬉しそうな顔をするものですから。
@rainy - rain rain
雨の停留場で、小春は市電を三台見送った。四台目の｜車掌《しゃしょう》は小春の顔を覚えていて、しばらく扉を開けて待ってくれた。
小春|……ごめんなさい。今日は、歩きたいんです。
白い前掛けを伝う｜紅《あか》い｜雫《しずく》を、小春は唇から落ちた｜紅《べに》かと思った。胸に抱いた包みの、赤い花模様が雨ににじんでいた。
母が｜縫い賃《ぬいちん》を受け取りに出る晩、幼い小春は栗乃屋で母の帰りを待った。誠一郎は決まって、紙に町を描いてくれた。
長い道。小さな橋。豆腐屋の角。その先に、二つの四角。
小春|『ここが栗乃屋。こっちが小春のうち』……一度くらい、二人の家をひとつに描いてくださってもよかったのに。
雨を吸った包みの角が、｜掌《てのひら》に食い込んだ。綾子の髪の花を直したときの気持ちに、嘘はなかった。それが小春にはつらかった。
小春|私、綾子さまのこと、好きだわ。あんなに｜綺麗《きれい》で、あんなに寂しい方。……私、どうしたらいいの。
@shopfront sei rain rain
店の前では、市電で先に戻った誠一郎が傘を手に待っていた。小春が傘の下に入らずにいると、彼も傘を閉じた。
?雨に冷えた小春に、今、何を差し出せる|何も｜訊《き》かず、肩に｜羽織《はおり》を|二人の幼い日の記憶|胸の底にある本当の言葉
[40]誠一郎は羽織を脱いで小春の肩に掛け、両手で｜襟《えり》を合わせた。その細い肩の震えがやむまで、手を離さなかった。
[40]小春|……ずるいわ。おやさしくしてくださる時に限って、何も、｜仰《おっしゃ》らないのね。
[41]誠一郎|雨の晩は思い出すよ。昔、私が描いた町の地図を、二人で｜蝋燭《ろうそく》の明かりに透かして遊んだろう。
[41]小春|覚えているわ。お家の窓だけ、針で穴をあけて。……ほんとうに｜灯《ひ》がともったみたいだったわね。
[42]誠一郎|小春。お前の姿が見えないと、私は落ち着かない。帰り道で、話したいことが｜幾《いく》つも浮かぶんだ。
[42]小春|……今夜、ひとつだけ聞かせてくださる？　その前に、私のほうから、聞きたいことがあるの。
@hearth - rain ember
｜竈《かまど》の前で、小春は雨に｜濡《ぬ》れた髪をほどいた。誠一郎に背を向けたまま、｜薪《まき》のはぜる音がやむのを待って、口をひらいた。
小春|誠一郎さんは……私のことを、どう思っていらっしゃるの？
誠一郎|大切に思っている。
小春|……本当に？
誠一郎|ああ。お前がいなければ、この店はやっていけない。
小春|それは……そういう意味では……
誠一郎|特に｜渋皮《しぶかわ》むきの腕前は、誰にも負けない。
小春|…………
小春は綾子から｜貰《もら》った包みをほどいた。雨に｜濡《ぬ》れたのは花模様の紙だけで、中の栗は無事だった。小刀で、きっちり半分に分けた。
小春|半分、召し上がって。ほんとはね、私、ひとりで食べてしまいたかったの。
誠一郎|……少し、甘すぎるな。
小春|……もう半分も欲しいって、言ってくださるかと思ったわ。
@night - + ember
[40]誠一郎は、小春の肩で重なった｜羽織《はおり》の｜襟《えり》を思い出した。栗の底でも蜜が折り重なり、そこだけ衣が厚くなっていた。
[41]針であけた小さな窓を思い出し、誠一郎は皿の半粒を｜蝋燭《ろうそく》にかざした。栗の細い筋まで透けて見える衣を思い描いた。
[42]約束どおり、誠一郎は帰り道に考えたことを一つ、小春に打ち明けた。どうすれば、栗にかける蜜をもっと薄く塗れるか。
夜が明けても、皿には小春の半粒が残っていた。その日から二人は、もう半分食べたくなるまで、蜜の衣を少しずつ薄くした。
`,
    `
@kitchen - debate ember
十一月二十日、午後四時。夜会は明晩。三日間、蜜を含ませた丹波の栗は百六十一粒。予備は、ただの一粒だった。
通りを、新聞の｜号外《ごうがい》を手にした男が鈴を鳴らして駆けていった。帝都に何が起きたのか、工房では誰も知らずにいた。
@+ gun + +
軍平|東の｜竈《かまど》、異状なし。西の｜竈《かまど》、炭の残り｜二俵《にひょう》。……若旦那、南からの報告が途絶えました。
南の窓辺で常吉が立ち尽くしていた。一粒目の布を少しめくったところに、ひびのような白い筋が走っている。
常吉|俺の指が、震えたんです。申し訳……ありません。
@+ kao + +
薫|常吉君、手を止めたまえ。……そのまま、少しも動かさずに。
薫は白い｜上衣《うわぎ》の袖をまくり、窓を閉めた。それから誠一郎に目で合図を送った。小刀の｜切っ先《きっさき》で、白い筋をそっとなぞれ、と。
誠一郎|……砂糖だ。割れたんじゃない。窓からの風で、布の縫い目に沿って蜜が乾いたんだ。
薫|まず、その一粒からだ。布の上から温かい蜜を｜一匙《ひとさじ》。布をほどく手と、蜜を注ぐ手。百六十一回、息を合わせられるかい。
@+ ko + +
小春|私と常さんでやります。……常さん、蜜は私がかけるわ。私が息を吸ったら布を引いて。吐いたら、待って。
[30]卓の隅の白い｜小豆《あずき》を一粒、常吉は小春の前へそっと押しやった。賛成の一票だった。
[31]軍平|あの投票の翌朝、一票のために小粒だけを煮た小鍋がある。あれで蜜を｜湯煎《ゆせん》にしておこう。最後の｜一匙《ひとさじ》まで冷めんように。
[32]常吉|あの日、小春さんがくれたのも、こんな小粒でしたね。……俺、あの味を知ってから、小さいのほど大事に｜剥《む》いてるんですよ。
白い筋が溶け、一粒目が無傷で布から離れた。一枚、また一枚。隣で誠一郎が、八十枚の包み紙に名を書き入れていく。
@night gen title ember
窓の夕焼けが消え、｜暮れ六つ《くれむつ》の鐘が鳴る頃、源蔵がやって来た。｜懐《ふところ》から出したのは、誠一郎の亡き母の｜懐中時計《かいちゅうどけい》だった。
源蔵|お前が生まれた晩、母さんはこいつを｜産婆《さんば》に渡してな。呼びにやってから、わしが来るまで何分かかるか、測らせたんだ。
源蔵|行ってみりゃ、もう寝ちまってた。翌朝、ひと言、『三十八分』とだけな。……二十四年たっても、まだ耳に残る｜小言《こごと》だ。
誠一郎|父上。その時計を、私に譲っていただけませんか。栗を｜窯《かま》に入れてから出すまで、ほんのひと息を測りたいのです。
源蔵|……持って行け。母さんの時計だ。お前は、大事な時に遅れるんじゃないぞ。
@night sei debate ember
誠一郎は時計を手に、ひと皿ずつ栗を｜窯《かま》へ。出すのが早ければ蜜が流れ、遅ければ曇る。夜を徹して、最後のひと皿。
?｜窯《かま》から出す合図を誰に｜委《ゆだ》ねるか|父の手のぬくもり|海を越えた友の｜眼《め》|小春と重ねてきた時間
[50]最後の皿を｜窯《かま》に入れ、誠一郎が｜柄《え》を握ると、父の手が重なった。初めて｜餡《あん》を｜練《ね》った幼い日と同じ、節くれだった指。
[50]源蔵|銅の｜柄《え》を伝わって、指先がちりちりするだろう。……それ、今だ。出せ、誠一郎！
[51]薫|皿を入れたまえ。僕が｜覗《のぞ》き窓から見ている。蜜に映る炎が二つに分かれたら、目で合図を送るよ。
[51]誠一郎|……今だな、薫！　一緒に引くぞ！
[52]小春|あの雨の晩から、二人でずっと試してきたでしょう。もう半分ほしくなる甘さを。……さあ、お皿を入れてくださいな。
[52]小春|時計を見なくても、もうわかるわ。最後の｜雫《しずく》が止まる……今よ、誠一郎さん。出して！
@night - - night
最後の皿が出た。割れた栗も、白く曇った栗もない。軍平が帳面に「百六十一」と大きく書き、火を消すよう命じた。
遠くで、始発の市電が鳴った。｜窯《かま》の火が消えると、窓の外はもう白んでいた。
@marron - dawn gold
ひと筋の朝日が、栗を一粒だけ照らした。
磨き上げた｜琥珀《こはく》の奥に、まだ｜仄暗《ほのぐ》い秋の山が眠っていた。ひびひとつない肌を、｜薄氷《うすごおり》のような砂糖の膜が包んでいる。
夜会の席に八十粒、名前入りの包みに八十粒。誠一郎は残る一粒を半分に切り、薫とひと切れずつ口に運んだ。
[20]洋酒を数滴にとどめたぶん、鼻に抜けるのは、あの秋雨のあとの丹波の山の｜香《か》だった。
[21]誠一郎の舌先で、砂糖の衣が｜薄氷《うすごおり》のように砕けた。薫が六年かけて覚えた、あのひと息の長さだった。
[22]薫が買ってきた、織り目の違う二枚の布。重ねて包んだ栗には、隅々まで蜜が通り、白い筋ひとつ残っていなかった。
常吉が、声をたてて泣きだした。ほかの者も、泣いていた。源蔵は一度、深くうなずいた。
@kitchen kao + gold
薫|……僕の負けだ、誠一郎。舌の上ではもう溶けてしまったのに、栗の香りが、今もこんなに鮮やかだ。
誠一郎|あの下宿の寝台だが、私の分は、結局どうしたんだ。
薫|砂糖を積んだよ。……君とちょうど同じくらいの重さまでね。
@ball - debate dust
その夜、九条邸。薫の焼菓子が広間に運ばれる頃、裏で働く八十人の手にも、それぞれの名を記した栗の包みが渡った。
貴族院議員|政党が衆議院で議席の数を頼みに勝手を始めたら、誰が｜諫《いさ》めるのです。何のために我々の貴族院があるとお思いか。
新聞記者|その衆議院の選挙に、票を投じられぬ者が多すぎる。納めた直接国税が三円に足りぬと、その人の声まで軽くなるのですか。
貴族院議員|大層な自由主義者でいらっしゃる。では、貴社で活字を組む｜植字工《しょくじこう》にも、社説に反対する自由をお認めになるか。
新聞記者|むろんです。昨日もそれで、夕刊が遅れました。
陸軍少佐|海の向こうで軍備を制限しようが、腹を空かせた兵は一歩も進めん。国防の｜要《かなめ》は｜兵站《へいたん》だ。いかにして前線に米を届けるかだ。
実業家|その米を買うにも、工場が動かねば。賃上げ、労働時間の短縮、また｜争議《そうぎ》。このままでは工場の火が消えますぞ。
婦人運動家|火が消えてはお困りでしたら、あなたも一度、その火の前にお立ちになってはいかが。まずは、八時間ばかり。
｜扇《おうぎ》がぱちりと閉じ、椅子が鳴った。九条家の当主が立ち上がろうとした｜刹那《せつな》、扉が音もなく左右に開いた。
@+ aya + dust
綾子|皆さま。ここで｜給仕《きゅうじ》の者にも、ひと息つかせてやってくださいませ。｜今宵《こよい》の最後の一皿は、わたくしがお配りいたします。
綾子がまず皿を運んだのは、入口に近い｜末席《まっせき》だった。やがて陸軍少佐が無言で盆を支え、婦人運動家が小皿を取って隣へ送った。
@marron - - gold
一口。
沈黙。
貴族院議員|……うまい。
新聞記者|うむ。うまい。
陸軍少佐|こんな栗が、この国にあったとは。
婦人運動家|……まあ、困りましたわ。私の申し上げたかったことを、そっくり少佐どのに言われてしまいました。
@ball sei dawn gold
皿にこぼれた｜欠片《かけら》を、誰もが人差し指の先で拾っている。部屋の隅々まで、ひとつの秋が行き渡っていた。
誠一郎|これが……大正マロンだ。
一分後、議論は、さっき途切れたのと寸分たがわぬところから再び始まった。
@garden aya rain petal
誠一郎が庭に出ると、綾子が｜薔薇《ばら》の陰で靴を脱いでいた。広間を何度も往復したその｜踵《かかと》に、うっすらと血が｜滲《にじ》んでいた。
綾子|縁談は、お断りいたしました。明日から、わが家では長い長い家族会議が始まりますわ。
誠一郎|お席の栗をお持ちいたしました。手をおつけにならなかったのは、綾子さまおひとりですから。
綾子|今だけは、昔のように話してくださらない？　塀の向こうでは、わたくしのことを『君』と呼んでくださったでしょう。
@gift - + petal
誠一郎|この栗を……君に。
二人の指のあいだを、｜薔薇《ばら》の花びらが一枚、くぐり抜けた。綾子の頬が、夕映えのように染まった。
綾子|誠一郎さま……
誠一郎|糖度は、六十八度だ。
綾子|……もう一度、おっしゃって。書き留めたいの。
@salon aya title dust
翌朝、綾子は菓子の本の第一｜頁《ページ》に「和栗。蜜の糖度、六十八度」と記した。その下に、小春と誠一郎の名を同じ大きさで。
その冬、綾子から第一｜頁《ページ》の｜校正刷《こうせいずり》が届いた。字の誤りを直す鉛筆で、小春は綾子の名の脇にだけ、小さな花を描いた。
`,
    `
@springtime - spring sakura
大正十二年、四月。｜日本橋《にほんばし》の｜川面《かわも》に桜の花びらが寄り集まり、｜花筏《はないかだ》となって流れていく。栗乃屋の裏庭にも、ひと晩で春が来た。
夜会が済むと、小春は給金から取り分けたお金で夜学に通い始めた。いまでは誠一郎より、ずっときれいな字で帳面をつける。
[10]｜桐箪笥《きりだんす》から出した父の帳面には、炭の重さまで書き込まれた。源蔵が新しく設けた判の欄には、誠一郎と小春の名が並ぶ。
[11]春の新菓子を前に、今度は源蔵が目隠しをした。「舌にも思い込みはある」。一番に選んだのは、小春の｜茶巾絞り《ちゃきんしぼり》だった。
[12]誠一郎が書いた火加減の表は、｜竈《かまど》の上と仏壇に一枚ずつ。妻の｜月命日《つきめいにち》には、源蔵は息子に火の番を任せ、墓参りに出る。
[20]丹波の山から薫の｜絵葉書《えはがき》が届いた。雨に｜滲《にじ》んだ文字でひと言、「いま、あの栗の｜香《か》がする」。
[21]薫から｜硝子《ガラス》の｜小瓶《こびん》が届いた。蜜の調合を記した紙に、「小春さん、今度はあの薄い衣の｜秘訣《ひけつ》を教えてくれませんか」とあった。
[22]窓際には、いまも仕事台が二つ並んでいる。水曜日には薫がやって来て、誠一郎の分まで紅茶を｜淹《い》れた。
@+ ko + +
小春|ねえ、今日だけは、｜帳場《ちょうば》を早く閉めてくださいな。あの雨の晩から、決めていたんです。桜が咲いたら、今度こそって。
小春が古びた紙をひらいた。｜擦《す》り切れた折り目。橋と、豆腐屋と、二つの家。幼い誠一郎が描いた町だった。
[30]小春|これをしまった箱にね、白い｜小豆《あずき》を一粒入れておいたの。勇気が要るとき、せめて私だけは、私に賛成してあげようと思って。
[31]小春|あのとき、小粒の栗だけを煮てみたいと言ったの、私なの。たった一票でも、約束どおり、翌朝に試してくださいましたね。
[32]小春|あの日の味見で、私、自分の舌を信じていいってわかったの。……今日はね、自分の心を信じてみようと思って。
小春|この紙に、道を一本、書き足してよろしい？
誠一郎|鉛筆なら、ここに。
小春|いいえ。消せないように、墨で。
彼女は二つの家の間に、真っ直ぐ、黒い線を引いた。
[40]小春|お借りした｜羽織《はおり》をお返しする前の晩、この二つの家の間を、指で何度も行き来したの。まだ道もなかったのにね。
[41]小春がそっと紙を持ち上げた。幼い日に針であけた二つの窓に、いまは同じ春の光が差し込んでいた。
[42]小春|あの晩のひとつめは、蜜の衣のお話でしたね。私も帰り道に、｜幾《いく》つもお話が浮かぶの。……ひとつめは、いつも同じ。
小春|誠一郎さん。私、ずっとあなたのことを……
@vow - + sakura
小春がその先を言う前に、誠一郎は彼女の手を取った。墨のついた小指が、彼の｜掌《てのひら》で小さく震えた。
誠一郎|小春。お前には、ずっと言いたかったことがある。
小春|……はい。
[50]父から譲られた｜懐中時計《かいちゅうどけい》が時を刻む。「大事な時に遅れるんじゃないぞ」。父のぬくもりを思い出し、誠一郎は小春の手を握り返した。
[51]あの朝、薫と目だけで語り合ったように、誠一郎はまっすぐ小春の目を見た。小春が、ほんの少しうなずいた。
[52]誠一郎は、雨の晩、皿に残った半粒を思い出した。あの晩は、半分で十分だった。今は、もう半分も欲しかった。
誠一郎|これからも、私と一緒に……
小春|…………
誠一郎|栗を煮てくれないか。
花がひとひら、重ねた手に落ちた。
それが風にさらわれて、庭石に触れ、また舞い上がって、塀の向こうへ消えるまで、二人とも黙っていた。
やがて小春が、誠一郎の小指にそっと小指をからめた。唇がゆっくりとほころんだ。あの秋、彼が見落とした｜薄紅《うすべに》の色だった。
小春|……ええ。一生、煮て差し上げます。
@springtime - + sakura
墨が乾くまで、二人は｜縁側《えんがわ》に並んでいた。小春の肩が誠一郎の肩に触れた。今度は、どちらも動かなかった。
小春|あのね、誠一郎さん。今のこと、ちゃんと紙に書いて、私にくださいね。
誠一郎|ああ。宛名は、いつもの字でいいかい。
小春|ええ。春の字の、お日さまが、ちょっと右に寄った、あの字で。
@letter - + sakura
誠一郎は筆を取り、二つの家を結ぶ線の上に「小春殿」と書いた。
その下に、二人の約束を墨も鮮やかに書き添えた。――初日には、薄い蜜を用いること。
`
];
function escapeText(value) {
    return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function stripRuby(value) {
    return value.replace(/｜([^｜《》]+)《([^｜《》]+)》/gu, '$1');
}
function rubyHTML(value) {
    return escapeText(value).replace(/｜([^｜《》]+)《([^｜《》]+)》/gu, '<ruby>$1<rt>$2</rt></ruby>');
}
function groupText(value) {
    return Array.from(value.matchAll(/｜([^｜《》]+)《([^｜《》]+)》|./gu), ([raw, base]) => ({
        base: base || raw, html: base ? rubyHTML(raw) : escapeText(raw)
    }));
}
const nameReadings = {
    sei: '｜栗原《くりはら》 ｜誠一郎《せいいちろう》', ko: '｜小春《こはる》', aya: '｜九条《くじょう》 ｜綾子《あやこ》',
    kao: '｜西園寺《さいおんじ》 ｜薫《かおる》', gen: '｜栗原《くりはら》 ｜源蔵《げんぞう》', gun: '｜鬼頭《きとう》 ｜軍平《ぐんぺい》'
};
const $ = (selector) => document.querySelector(selector);
const el = (s) => document.createElement(s);
const game = $('#game'), modal = $('#modal'), scene = $('#scenes'), cast = $('#cast');
function asset(path) { return typeof embedded === 'undefined' ? path : embedded[path]; }
const art = (key) => asset('assets/art/' + key + '.webp');
const scores = { title: ['｜黄昏《たそがれ》の日本橋', '主題曲'], shop: ['朝の｜暖簾《のれん》', '日常'], debate: ['海を隔てて', '対峙'], rain: ['紅のしずく', '恋慕'], dawn: ['黄金の夜明け', '完成'], spring: ['｜花筏《はないかだ》のゆくえ', '終章'] };
const stills = { cover: '大正マロン', city: '帝都の夕暮れ', father: '三日の掟', duel: '橋上の｜邂逅《かいこう》', assembly: '小さな議場', rainy: '雨の停留場', hearth: '答えのありか', marron: '黄金の甘露', ball: '九条家の夜会', gift: '君に捧ぐ', vow: '春を待つ栗', letter: '二つの家' };
const people = {
    sei: ['栗原 誠一郎', '二十四歳', '栗乃屋の跡取り。店を継ぐ日に三代目「｜源蔵《げんぞう》」を名乗る。家名と個人の自由の間で思い悩む。帳面に書く「春」の字には癖がある。'],
    ko: ['小春', '二十二歳', '栗乃屋の近所で育った誠一郎の｜幼馴染《おさななじみ》。竹べらで栗の｜渋皮《しぶかわ》を｜剥《む》く。自分の給金で夜学に通うのが夢。'],
    aya: ['九条 綾子', '二十三歳', '旧｜公家《くげ》華族の令嬢。｜寄宿舎《きしゅくしゃ》で｜仏蘭西《フランス》語を学び、洋書の｜頁《ページ》に旅先の菓子の包み紙を挟んでいる。'],
    kao: ['西園寺 薫', '二十六歳', '｜仏蘭西《フランス》から帰朝した洋菓子職人。｜薔薇《ばら》を一輪、いつも｜襟《えり》に。かつて誠一郎と海を渡る約束を交わした。'],
    gen: ['栗原 源蔵', '五十八歳', '栗乃屋の二代目。店の火と先代の教えを守り抜く。亡き妻の｜懐中時計《かいちゅうどけい》を大事にしている。'],
    gun: ['鬼頭 軍平', '四十五歳', '陸軍を退いた栗乃屋の番頭。物資の補給と管理に通じる。｜算盤《そろばん》を片時も離さない。']
};
const icons = {
    quill: 'M3 21L16 8M6 18C5 13 10 3 21 3Q21 8 18 12H14L16 14Q12 18 6 18Z M3 21H10',
    book: 'M12 6Q8 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q16 3 12 6V21M16 5V13L18 11L20 12V5',
    settings: 'M10 2H14L15 5L17 6L20 5L22 9L20 11V13L22 15L20 19L17 18L15 19L14 22H10L9 19L7 18L4 19L2 15L4 13V11L2 9L4 5L7 6L9 5Z M16 12A4 4 0 1 0 8 12A4 4 0 1 0 16 12Z',
    play: 'M6 4L20 12L6 20Z', skip: 'M3 5L12 12L3 19ZM12 5L21 12L12 19Z',
    save: 'M4 3H16L21 8V21H3V3ZM7 3V10H16V3M7 21V14H17V21',
    close: 'M5 5L19 19M19 5L5 19', menu: 'M3 6H21M3 12H21M3 18H21',
    full: 'M3 9V3H9M15 3H21V9M3 15V21H9M15 21H21V15',
    shrink: 'M3 9H9V3M15 3V9H21M3 15H9V21M15 21V15H21',
    sound: 'M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',
    mute: 'M3 9H7L12 4V20L7 15H3ZM16 9L22 15M22 9L16 15',
    music: 'M8 18V6L21 3V16M8 10L21 7M8 18a3.5 2.7 0 1 1-7 0a3.5 2.7 0 1 1 7 0M21 16a3.5 2.7 0 1 1-7 0a3.5 2.7 0 1 1 7 0',
    eye: 'M2 12Q12 -4 22 12Q12 28 2 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12Z',
    log: 'M3 8H8V3M3 8A10 10 0 1 1 3 16M12 7V13L16 15',
    home: 'M2 11L12 3L22 11M5 9V21H19V9M10 21V14H14V21',
    lock: 'M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10M12 15V17'
};
function icon(key) {
    return '<svg viewBox="0 0 24 24" class="ico" aria-hidden="true">' + (key === 'flower' ? '<use href="#petals" transform="translate(12 12) scale(.55)" stroke-width="2.2"/>' : '<path d="' + icons[key] + '"/>') + '</svg>';
}
document.querySelectorAll('[data-icon]').forEach(b => b.insertAdjacentHTML('afterbegin', icon(b.dataset.icon)));
const button = (a) => $('[data-a="' + a + '"]');
const keyRoot = 'taisho.marron.1.';
let memoryOnly = false;
const transient = {};
function retrieve(key, fallback) {
    try {
        let raw = transient[key] || localStorage.getItem(keyRoot + key);
        if (raw)
            return JSON.parse(raw) ?? fallback;
    }
    catch { }
    return fallback;
}
function keep(key, value) {
    transient[key] = JSON.stringify(value);
    try {
        localStorage.setItem(keyRoot + key, transient[key]);
    }
    catch {
        if (!memoryOnly) {
            memoryOnly = true;
            toast('この環境では、保存はこの画面を閉じるまで有効です。');
        }
    }
}
let toastTimer = 0;
function toast(text) {
    const n = $('#notice');
    n.textContent = text;
    n.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => n.classList.remove('show'), 2400);
}
const prefs = Object.assign({ volume: 52, speed: 68, delay: 30, mute: false, ruby: true }, retrieve('prefs', {}));
function applyReadings() { game.classList.toggle('no-ruby', !prefs.ruby); }
applyReadings();
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const volumeProbe = new Audio();
volumeProbe.volume = .5;
const systemVolume = volumeProbe.volume !== .5;
let singlePlayer;
const voices = new Map();
let music = 'title', unlocked = false, mixTimer = 0;
function soundUI() {
    const off = prefs.mute || !prefs.volume;
    button('sound').innerHTML = icon(off ? 'mute' : unlocked ? 'sound' : 'music');
    button('sound').ariaLabel = button('sound').title = off || !unlocked ? '音楽を再生' : '消音';
}
function mix(name = music) {
    music = name;
    soundUI();
    if (!unlocked)
        return;
    const target = prefs.mute || !prefs.volume || document.hidden ? '-' : name;
    // Some mobile browsers reserve the volume controls for their hardware.
    if (systemVolume) {
        if (target === '-') {
            singlePlayer?.pause();
            return;
        }
        if (!singlePlayer) {
            singlePlayer = new Audio();
            singlePlayer.loop = true;
        }
        if (singlePlayer.dataset.key !== target) {
            singlePlayer.src = asset('assets/audio/' + target + '.mp3');
            singlePlayer.dataset.key = target;
        }
        singlePlayer.play().catch(e => { if (e.name !== 'AbortError') {
            unlocked = false;
            soundUI();
        } });
        return;
    }
    if (target !== '-') {
        let track = voices.get(target);
        if (!track) {
            track = new Audio(asset('assets/audio/' + target + '.mp3'));
            track.loop = true;
            track.volume = 0;
            voices.set(target, track);
        }
        if (track.paused)
            track.play().catch(e => { if (e.name !== 'AbortError' && target === music) {
                unlocked = false;
                soundUI();
            } });
    }
    clearInterval(mixTimer);
    mixTimer = window.setInterval(() => {
        let moving = false;
        voices.forEach((a, id) => {
            const to = id === target ? prefs.volume / 100 : 0, delta = to - a.volume;
            if (Math.abs(delta) < .028) {
                a.volume = to;
                if (!to) {
                    a.pause();
                    if (music !== id && a.readyState > 0)
                        a.currentTime = 0;
                }
            }
            else {
                a.volume += Math.sign(delta) * .026;
                moving = true;
            }
        });
        if (!moving)
            clearInterval(mixTimer);
    }, 28);
}
function unlock() { if (!unlocked) {
    unlocked = true;
    mix();
} }
soundUI();
function speakerToggle() {
    if (!unlocked || prefs.mute || prefs.volume === 0) {
        prefs.mute = false;
        if (!prefs.volume)
            prefs.volume = 52;
        unlocked = true;
    }
    else
        prefs.mute = true;
    keep('prefs', prefs);
    mix();
}
button('full').hidden = !document.fullscreenEnabled;
document.addEventListener('fullscreenchange', () => { button('full').innerHTML = icon(document.fullscreenElement ? 'shrink' : 'full'); });
let sceneKey = '', castKey = '', weather = 'maple';
function scenery(key, members, speaker, fx) {
    if (sceneKey !== key) {
        const cards = ['duel', 'gift', 'father', 'vow', 'marron', 'rainy', 'assembly', 'letter', 'hearth'].includes(key);
        const img = new Image();
        img.alt = '';
        img.src = art(key);
        img.dataset.key = key;
        if (cards)
            img.className = 'wide';
        const back = img.cloneNode();
        back.className = 'backdrop';
        let old = Array.from(scene.children);
        sceneKey = key;
        const incoming = [back, img];
        // Portrait screens carry a defocused duplicate under the central illustration.
        scene.append(...incoming);
        const reveal = () => {
            if (!scene.contains(img) || sceneKey !== key)
                return;
            old.forEach(x => { x.classList.remove('shown'); window.setTimeout(() => x.remove(), 740); });
            incoming.forEach(x => x.classList.add('shown'));
        };
        if (img.complete)
            requestAnimationFrame(reveal);
        else
            img.onload = reveal;
    }
    if (castKey !== members) {
        castKey = members;
        for (const n of Array.from(cast.children)) {
            n.classList.remove('shown');
            window.setTimeout(() => n.remove(), 530);
        }
        const names = members === '-' ? [] : members.split(',');
        names.forEach((id, i) => {
            const img = new Image();
            img.draggable = false;
            img.src = art(id);
            img.alt = '';
            img.dataset.id = id;
            img.className = names.length === 1 ? '' : i === 0 ? (id === 'gun' ? 'left flip' : 'left') : (id === 'gun' ? 'right flip' : 'right');
            cast.append(img);
            requestAnimationFrame(() => img.classList.add('shown'));
        });
    }
    const talking = members.split(',').find(k => people[k]?.[0].endsWith(speaker) && !!speaker);
    cast.querySelectorAll('img').forEach(n => { n.classList.toggle('talking', n.dataset.id === talking); n.classList.toggle('dim', !!talking && n.dataset.id !== talking); });
    weather = game.dataset.fx = fx;
}
const canvas = $('#air'), ctx = canvas.getContext('2d');
let w = 0, h = 0;
function resize() { w = innerWidth; h = innerHeight; const ratio = Math.min(devicePixelRatio, 1.6); canvas.width = w * ratio; canvas.height = h * ratio; ctx.setTransform(ratio, 0, 0, ratio, 0, 0); }
resize();
window.addEventListener('resize', resize);
const leaf = new Path2D('M0 6 L-5 8 L-4 5 L-11 2 L-8 1 L-10 -4 L-4 -2 L-5 -7 L-2 -5 L0 -13 L2 -5 L4 -7 L4 -2 L10 -5 L8 1 L11 2 L4 5 L5 8 L.4 6 L.3 12 L-.5 12Z');
const petal = new Path2D('M0 7C-5 4 -9 -3 -3 -8L0 -5L2 -8C6 -6 7 2 0 7Z');
const flakes = Array.from({ length: 165 }, () => [Math.random(), Math.random(), Math.random(), Math.random() * 6.28]);
let last = 0;
function animate(now) {
    requestAnimationFrame(animate);
    if (now - last < 32)
        return;
    last = now;
    ctx.clearRect(0, 0, w, h);
    if (reduced.matches || document.hidden)
        return;
    const t = now * .001, rain = weather === 'rain', red = weather === 'maple', blossom = weather === 'petal' || weather === 'sakura', gold = weather === 'gold';
    const count = rain ? 160 : red ? 14 : blossom ? 47 : gold ? 100 : 42;
    for (let i = 0; i < count; i++) {
        const [a, b, c, p] = flakes[i], speed = .45 + c * .83;
        let x = a * w, y = b * h;
        ctx.save();
        if (rain) {
            x = ((x - t * 175 * speed) % w + w) % w;
            y = ((y + t * 970 * speed) % (h + 45)) - 30;
            ctx.lineWidth = .65 + c * .9;
            ctx.strokeStyle = 'rgba(210,227,255,' + (.12 + .26 * c) + ')';
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x - 6 * speed, y + 32 * speed);
            ctx.stroke();
        }
        else if (red || blossom) {
            x = ((x + t * 24 * speed + Math.sin(t * .84 + p) * 52 + w) % (w + 75)) - 36;
            y = (y + t * 38 * speed) % (h + 50) - 26;
            const size = (.25 + c * .73) * Math.min(1.35, .6 + w / 2700);
            ctx.translate(x, y);
            ctx.rotate(t * speed + p);
            ctx.scale(size * (.76 + .54 * Math.cos(2 * t + p)), size);
            ctx.fillStyle = red ? (a < .5 ? '#bd3618' : '#d97a27') : weather === 'petal' ? '#ff808e' : (a < .55 ? '#ffebed' : '#ffc4d3');
            ctx.globalAlpha = .34 + c * .6;
            if (game.dataset.view === 'title' && x < w * .48)
                ctx.globalAlpha *= .45;
            ctx.fill(red ? leaf : petal);
        }
        else {
            y = h - (y + t * (gold ? 23 : 10) * speed) % h;
            x += 18 * Math.cos(t * .54 + p);
            ctx.globalAlpha = (gold ? .75 : .41) * (.5 + .5 * Math.sin(t * speed * 2 + p));
            ctx.fillStyle = weather === 'ember' ? '#ffab53' : '#ffedac';
            ctx.shadowBlur = gold ? 9 : 4;
            ctx.shadowColor = '#ffad35';
            ctx.beginPath();
            ctx.arc(x, y, .65 + 1.75 * c, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }
}
requestAnimationFrame(animate);
function parseChapters() {
    const pages = [];
    manuscript.forEach((part, chapter) => {
        let cues = [];
        for (let row of part.trim().split(/\r?\n/)) {
            row = row.trim();
            if (!row)
                continue;
            if (row.startsWith('@')) {
                cues = row.substring(1).split(' ').map((a, i) => a === '+' ? cues[i] : a);
                continue;
            }
            let when = '';
            if (row.startsWith('[')) {
                when = row.slice(1, 3);
                row = row.slice(4);
            }
            let who = '', text = row, choices = [];
            if (row.startsWith('?'))
                [text, ...choices] = row.slice(1).split('|');
            else if (row.includes('|'))
                [who, text] = row.split('|');
            const [scene, members, track, fx] = cues;
            pages.push({ chapter, scene, members, track, fx, who, text: stripRuby(text), marked: text, when, choices });
        }
    });
    return pages;
}
const pages = parseChapters();
const readSet = new Set(retrieve('read', [])), gallery = new Set(['cover', ...retrieve('gallery', [])]);
let pos = 0, answers = [], auto = false, skip = false, waitTimer = 0, letterTimer = 0, sceneTimer = 0;
let writing = false, fromRead = false, shown = 0, fullText = '', opening = false, hiddenUI = false;
const gameOn = () => game.dataset.view === 'play';
const choiceOn = () => gameOn() && pages[pos].choices.length > 0;
const visible = (p) => !p.when || answers[Number(p.when[0]) - 1] === Number(p.when[1]);
const words = $('#words'), cursor = $('#cursor'), choice = $('#choice'), card = $('#interlude');
const showText = (p) => p.who ? '「' + p.text + '」' : p.text;
const markedText = (p) => p.who ? '「' + p.marked + '」' : p.marked;
let lineGroups = [], nextGroup = 0;
function displayedLine() {
    return lineGroups.slice(0, nextGroup).map(g => g.html).join('');
}
const snapshot = () => ({ pos, answers: [...answers], date: Date.now() });
function hideText(on) { hiddenUI = on; game.classList.toggle('hidden-ui', on); if (on)
    mode('stop'); }
function mode(m) {
    clearTimeout(waitTimer);
    auto = m === 'auto';
    skip = m === 'skip';
    for (const k of ['auto', 'skip']) {
        button(k).classList.toggle('active', k === m);
        button(k).setAttribute('aria-pressed', String(k === m));
    }
}
function remember() {
    if (!readSet.has(pos)) {
        readSet.add(pos);
        keep('read', Array.from(readSet));
    }
}
function schedule() {
    clearTimeout(waitTimer);
    if (!gameOn() || opening || document.hidden || modal.open || choiceOn() || hiddenUI)
        return;
    if (skip) {
        waitTimer = window.setTimeout(next, 100);
        return;
    }
    if (writing)
        return;
    if (auto) {
        let delay = prefs.delay * 100 + fullText.length * 43;
        if (fullText.includes('……') && fullText.length < 12)
            delay += 1400;
        if (pages[pos].text.startsWith('それが風に'))
            delay += 1600;
        waitTimer = window.setTimeout(next, delay);
    }
}
function finish() {
    clearTimeout(letterTimer);
    writing = false;
    shown = fullText.length;
    nextGroup = lineGroups.length;
    words.innerHTML = displayedLine();
    cursor.hidden = false;
    remember();
    schedule();
}
function type() {
    if (!writing || opening)
        return;
    if (modal.open || document.hidden || hiddenUI) {
        letterTimer = window.setTimeout(type, 120);
        return;
    }
    if (prefs.speed >= 100 || shown >= fullText.length || skip) {
        finish();
        return;
    }
    const unit = lineGroups[nextGroup++];
    shown += unit.base.length;
    // The hidden suffix reserves the final line breaks and the space for furigana.
    const rest = lineGroups.slice(nextGroup).map(g => g.html).join('');
    words.innerHTML = displayedLine() + '<span aria-hidden="true">' + rest + '</span>';
    const gap = 9 + (100 - prefs.speed) * .82;
    letterTimer = window.setTimeout(type, gap * ('、。？！…'.includes(unit.base) ? 3.9 : unit.base.length));
}
function endCard() { clearTimeout(sceneTimer); opening = false; card.hidden = true; type(); }
function render(changing = false) {
    clearTimeout(waitTimer);
    clearTimeout(letterTimer);
    clearTimeout(sceneTimer);
    const p = pages[pos];
    card.hidden = true;
    opening = false;
    fromRead = readSet.has(pos);
    if (skip && !fromRead)
        mode('stop');
    if (p.choices.length)
        mode('stop');
    const [num, name, date, place] = chapters[p.chapter];
    $('#chapter small').textContent = num;
    $('#chapter span').textContent = name;
    scenery(p.scene, p.members, p.who, p.fx);
    if (music !== p.track)
        mix(p.track);
    if (stills[p.scene] && !gallery.has(p.scene)) {
        gallery.add(p.scene);
        keep('gallery', Array.from(gallery));
    }
    for (let i = pos + 1; i < Math.min(pos + 5, pages.length); i++) {
        const q = pages[i];
        if (q.scene !== p.scene || q.members !== p.members) {
            for (const k of [q.scene, ...q.members.split(',')])
                if (k !== '-') {
                    let im = new Image();
                    im.src = art(k);
                }
            break;
        }
    }
    keep('auto', snapshot());
    game.classList.toggle('choosing', choiceOn());
    choice.hidden = !choiceOn();
    writing = false;
    if (choiceOn()) {
        choice.innerHTML = '<h2>' + rubyHTML(p.marked) + '</h2>' + p.choices.map((c, i) => '<button class="pick" data-a="pick" data-id="' + i + '">' + rubyHTML(c) + '</button>').join('');
        return;
    }
    $('#who').textContent = p.who;
    words.textContent = '';
    words.scrollTop = 0;
    cursor.hidden = true;
    fullText = showText(p);
    lineGroups = groupText(markedText(p));
    nextGroup = 0;
    writing = true;
    shown = 0;
    if (changing && !skip && !reduced.matches) {
        opening = true;
        card.innerHTML = '<span>' + num + '</span><b>' + name + '</b><small>' + date + '　・　' + place + '</small>';
        void card.offsetWidth;
        card.hidden = false;
        sceneTimer = window.setTimeout(endCard, 2400);
    }
    else
        type();
}
function next() {
    if (!gameOn() || modal.open || document.hidden || hiddenUI || choiceOn())
        return;
    let i = pos + 1;
    while (i < pages.length && !visible(pages[i]))
        i++;
    if (i === pages.length) {
        endNovel();
        return;
    }
    let transition = pages[i].chapter !== pages[pos].chapter;
    pos = i;
    render(transition);
}
function advance() {
    if (!gameOn() || modal.open || choiceOn())
        return;
    if (hiddenUI) {
        hideText(false);
        return;
    }
    if (auto || skip) {
        mode('stop');
        return;
    }
    if (opening) {
        endCard();
        return;
    }
    if (writing)
        finish();
    else
        next();
}
function decide(i) {
    if (!choiceOn() || !pages[pos].choices[i])
        return;
    answers[pages[pos].chapter] = i;
    remember();
    choice.hidden = true;
    let j = pos + 1;
    while (j < pages.length && !visible(pages[j]))
        j++;
    pos = j;
    render();
}
function view(v) {
    game.dataset.view = v;
    for (const id of ['novel', 'title', 'fin'])
        $('#' + id).hidden = (id === 'novel' ? 'play' : id) !== v;
    button('menu').hidden = button('hide').hidden = v !== 'play';
    button('full').hidden = !document.fullscreenEnabled || v !== 'title';
    hideText(false);
    game.classList.remove('choosing');
    mode('stop');
    clearTimeout(waitTimer);
    clearTimeout(letterTimer);
    clearTimeout(sceneTimer);
    opening = false;
    writing = false;
}
function play(s) {
    if (modal.open)
        modal.close();
    pos = s ? s.pos : 0;
    answers = s ? [...s.answers] : [];
    view('play');
    render(!s);
}
function titleScreen() {
    if (modal.open)
        modal.close();
    view('title');
    weather = game.dataset.fx = 'maple';
    mix('title');
}
function endNovel() {
    keep('complete', true);
    view('fin');
    scenery('vow', '-', '', 'sakura');
    mix('spring');
}
function toggleReading(which) {
    if (!gameOn() || modal.open || choiceOn())
        return;
    if ((which === 'auto' && auto) || (which === 'skip' && skip)) {
        mode('stop');
        return;
    }
    if (which === 'skip' && !(fromRead || readSet.has(pos))) {
        toast('未読の文章で停止しました');
        return;
    }
    mode(which);
    if (skip) {
        if (opening)
            endCard();
        if (writing)
            finish();
    }
    schedule();
}
$('#readarea').onclick = advance;
$('#writing').onclick = advance;
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        clearTimeout(waitTimer);
        singlePlayer?.pause();
        voices.forEach(a => a.pause());
    }
    else {
        mix();
        schedule();
    }
});
const content = $('#content');
let panel = '', saveTo = '', ask = '', restoreMusic = '', restoreMute = false, restoreVolume = 52;
function openSheet(id, name, html) {
    mode('stop');
    panel = modal.dataset.mode = id;
    $('#panelTitle').textContent = name;
    content.innerHTML = html;
    if (!modal.open)
        modal.showModal();
    content.scrollTop = 0;
}
function closeSheet() {
    if (panel === 'picture') {
        album('stills');
        return;
    }
    if (panel === 'confirm' && ask === 'save') {
        slots(true);
        return;
    }
    if (panel === 'confirm' && ask === 'load') {
        slots(false);
        return;
    }
    modal.close();
    panel = '';
}
modal.onclose = () => { if (restoreMusic) {
    prefs.mute = restoreMute;
    prefs.volume = restoreVolume;
    mix(restoreMusic);
    restoreMusic = '';
} };
modal.addEventListener('cancel', e => { e.preventDefault(); closeSheet(); });
modal.onclick = e => { if (e.target === modal)
    closeSheet(); };
const menuButton = (a, s, ic = '') => '<button class="paper" data-a="' + a + '">' + (ic ? icon(ic) : '') + s + '</button>';
function openMenu() {
    openSheet('menu', 'メニュー', '<div class="stack">' + menuButton('save', 'セーブ', 'save') + menuButton('load', 'ロード', 'book') + menuButton('log', '履歴', 'log') + menuButton('options', '設定', 'settings') + menuButton('title', 'タイトル', 'home') + menuButton('close', '戻る') + '</div>');
}
function backlog() {
    let lines = '', chapter = -1;
    for (let i = 0; i <= pos; i++) {
        let line = pages[i];
        if (!visible(line))
            continue;
        if (line.chapter !== chapter) {
            chapter = line.chapter;
            lines += '<div class="logrow mark">' + chapters[chapter].slice(0, 2).join('　') + '</div>';
        }
        let t = rubyHTML(markedText(line));
        if (line.choices.length) {
            let sel = answers[chapter];
            t += '　' + (sel === undefined ? '' : (' ◆ ' + rubyHTML(line.choices[sel])));
        }
        if (i === pos && writing)
            t = displayedLine();
        if (t)
            lines += '<div class="logrow">' + (line.who ? '<b>' + line.who + '</b>' : '') + t + '</div>';
    }
    openSheet('log', '履歴', lines);
    content.scrollTop = content.scrollHeight;
}
function options() {
    const row = (key, title, min, max) => '<label class="setting">' + title + '<input type="range" data-setting="' + key + '" min="' + min + '" max="' + max + '" value="' + (key === 'volume' && prefs.mute ? 0 : prefs[key]) + '"><output></output></label>';
    openSheet('options', '環境設定', row('speed', '文字表示速度', 1, 100) + row('delay', 'オート待ち時間', 6, 80) + (systemVolume ? '<p>音量は端末の音量ボタンで調整できます。</p>' : row('volume', '音楽音量', 0, 100)) +
        '<label class="ruby-setting">ふりがな<input id="rubyToggle" type="checkbox" ' + (prefs.ruby ? 'checked' : '') + '>難しい漢字に表示</label>' +
        '<div class="twoway">' + menuButton('reset', '初期値に戻す') + menuButton('close', '決定') + '</div><p class="help">画面を押すと文章が進み、表示中に押すと全文が現れます。オートと既読スキップは画面を押すか選択肢で停止します。右上の目の印で絵だけを表示できます。<br>Enter・空白　次へ　／　H　文章を隠す　／　L　履歴<br>A　オート　／　S　既読スキップ　／　Esc　メニュー・戻る</p>');
    const rubySwitch = $('#rubyToggle');
    rubySwitch.onchange = () => { prefs.ruby = rubySwitch.checked; applyReadings(); keep('prefs', prefs); };
    content.querySelectorAll('input[data-setting]').forEach(input => {
        const k = input.dataset.setting;
        const update = () => input.nextElementSibling.textContent = k === 'delay' ? (+input.value / 10).toFixed(1) + '秒' : k === 'speed' && input.value === '100' ? '一括' : input.value + '%';
        input.oninput = () => { prefs[k] = Number(input.value); update(); if (k === 'volume') {
            prefs.mute = !prefs.volume;
            unlocked = true;
            mix();
        } keep('prefs', prefs); };
        update();
    });
}
const readSlot = (id) => {
    let s = retrieve(id, null);
    return s && Number.isInteger(s.pos) && pages[s.pos] && Array.isArray(s.answers) && s.answers.every(x => Number.isInteger(x) && x >= 0 && x <= 2) && Number.isFinite(s.date) ? s : null;
};
function slots(saving) {
    let html = '';
    for (const key of (saving ? [] : ['auto']).concat(['1', '2', '3', '4', '5'])) {
        const s = readSlot(key), p = s ? pages[s.pos] : null;
        let date = s ? new Date(s.date).toLocaleString('ja-JP', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
        html += '<button class="slot" data-a="slot" data-id="' + key + '" ' + (!saving && !s ? 'disabled' : '') + '>' + (p ? '<img alt="" src="' + art(p.scene) + '">' : '<i></i>') + '<div><small>' + (key === 'auto' ? '自動保存' : '記録　' + ['', '一', '二', '三', '四', '五'][+key]) + '<time>' + date + '</time></small>' + (p ? chapters[p.chapter].slice(0, 2).join('　') + '<span>' + rubyHTML(markedText(p)) + '</span>' : '空き') + '</div></button>';
    }
    if (!saving && !['auto', '1', '2', '3', '4', '5'].some(readSlot))
        html = '<p style="text-align:center">まだ記録がありません。</p><div class="twoway">' + menuButton('new', 'はじめから') + '</div>';
    openSheet(saving ? 'save' : 'load', saving ? 'セーブ' : 'ロード', html);
}
function confirmAction(action, msg) {
    ask = action;
    openSheet('confirm', 'ご確認', '<p style="text-align:center">' + msg + '</p><div class="twoway">' + menuButton('close', 'いいえ') + '<button class="paper primary" data-a="ok">はい</button></div>');
}
function storeSlot() { keep(saveTo, snapshot()); modal.close(); toast(memoryOnly ? '画面を閉じるまで保存しました' : '物語を保存しました'); }
function manageSlot(key) {
    saveTo = key;
    if (panel === 'save') {
        if (readSlot(key))
            confirmAction('save', 'この記録に上書きしますか？');
        else
            storeSlot();
    }
    else if (panel === 'load') {
        if (gameOn())
            confirmAction('load', '現在の進行を離れ、この記録から再開しますか？');
        else
            play(readSlot(key));
    }
}
function album(tab) {
    let html = '<div class="tabs">' + [['stills', '画廊'], ['cast', '人物帖'], ['music', '音楽室']].map(([k, v]) => '<button class="' + (k === tab ? 'selected' : '') + '" data-a="tab" data-id="' + k + '">' + v + '</button>').join('') + '</div>';
    if (tab === 'stills') {
        html += '<div class="shelf">' + Object.entries(stills).map(([k, v]) => '<button class="tile" data-a="pic" data-id="' + k + '" ' + (gallery.has(k) ? '><img src="' + art(k) + '" alt=""><span>' + rubyHTML(v) + '</span>' : 'disabled><div>' + icon('lock') + '</div>未見') + '</button>').join('') + '</div>';
    }
    else if (tab === 'cast') {
        html += Object.entries(people).map(([k, [name, age, desc]]) => '<div class="bio"><img src="' + art(k) + '" alt=""><div><b>' + rubyHTML(nameReadings[k] || name) + '　<small>' + age + '</small></b>' + rubyHTML(desc) + '</div></div>').join('');
    }
    else {
        if (!restoreMusic) {
            restoreMusic = music;
            restoreMute = prefs.mute;
            restoreVolume = prefs.volume;
        }
        html += Object.entries(scores).map(([k, [title, info]]) => '<button class="track ' + (music === k && !prefs.mute ? 'now' : '') + '" data-a="track" data-id="' + k + '">' + icon(music === k && !prefs.mute ? 'sound' : 'play') + '<span>' + rubyHTML(title) + '</span><b>' + info + '</b></button>').join('');
    }
    openSheet('album', '鑑賞室', html);
}
function act(action, id) {
    switch (action) {
        case 'new':
            if (readSlot('auto'))
                confirmAction('new', '新しい物語を始めますか？<br>自動保存は新しい記録に置き換わります。');
            else
                play();
            break;
        case 'sound':
            speakerToggle();
            break;
        case 'full':
            (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => toast('全画面表示を利用できません'));
            break;
        case 'hide':
            hideText(true);
            break;
        case 'menu':
            openMenu();
            break;
        case 'title':
            if (gameOn())
                confirmAction('title', 'タイトルへ戻りますか？<br>今の位置は自動保存されています。');
            else
                titleScreen();
            break;
        case 'close':
            closeSheet();
            break;
        case 'ok':
            if (ask === 'title')
                titleScreen();
            else if (ask === 'new')
                play();
            else if (ask === 'save')
                storeSlot();
            else if (ask === 'load')
                play(readSlot(saveTo));
            break;
        case 'load':
        case 'save':
            slots(action === 'save');
            break;
        case 'slot':
            manageSlot(id);
            break;
        case 'options':
            options();
            break;
        case 'reset':
            Object.assign(prefs, { speed: 68, volume: 52, delay: 30, mute: false, ruby: true });
            applyReadings();
            keep('prefs', prefs);
            mix();
            options();
            break;
        case 'auto':
        case 'skip':
            toggleReading(action);
            break;
        case 'log':
            backlog();
            break;
        case 'pick':
            decide(Number(id));
            break;
        case 'album':
            album('stills');
            break;
        case 'tab':
            album(id);
            break;
        case 'track':
            if (id === music && !prefs.mute && prefs.volume)
                prefs.mute = true;
            else {
                prefs.mute = false;
                if (!prefs.volume)
                    prefs.volume = 52;
            }
            mix(id);
            album('music');
            break;
        case 'pic':
            if (gallery.has(id))
                openSheet('picture', stripRuby(stills[id]), '<img src="' + art(id) + '" alt="' + stripRuby(stills[id]) + '" id="bigPic" data-a="close">');
            break;
    }
}
document.addEventListener('click', e => {
    const target = e.target.closest('[data-a]');
    if (target?.dataset.a !== 'sound')
        unlock();
    if (target) {
        if (e.detail > 0)
            target.blur();
        act(target.dataset.a, target.dataset.id || '');
    }
});
document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.repeat)
        return;
    if (e.key === 'Escape' && modal.open) {
        e.preventDefault();
        closeSheet();
        return;
    }
    if (modal.open)
        return;
    unlock();
    if (!gameOn())
        return;
    const k = e.key.toLowerCase();
    if ((k === ' ' || k === 'enter') && document.activeElement instanceof HTMLButtonElement)
        return;
    if (hiddenUI) {
        e.preventDefault();
        hideText(false);
        return;
    }
    if (k === 'escape') {
        e.preventDefault();
        openMenu();
        return;
    }
    if (k === 'l') {
        backlog();
        return;
    }
    if (choiceOn()) {
        if (['1', '2', '3'].includes(k))
            decide(Number(k) - 1);
        return;
    }
    if (['enter', ' ', 'arrowright'].includes(k)) {
        e.preventDefault();
        advance();
    }
    if (k === 'a')
        toggleReading('auto');
    if (k === 's')
        toggleReading('skip');
    if (k === 'h')
        hideText(true);
});
game.addEventListener('contextmenu', e => { if (gameOn() && !modal.open) {
    e.preventDefault();
    if (!choiceOn())
        hideText(!hiddenUI);
} });
game.addEventListener('wheel', e => { if (gameOn() && !modal.open && !hiddenUI && e.deltaY < -25)
    backlog(); }, { passive: true });
