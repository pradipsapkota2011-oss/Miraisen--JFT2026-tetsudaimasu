// questions.js
const questions = [
{
  id: 1,
  section: "Vocabulary",
  instruction: "Look at the illustration and choose the correct word.",
  image: "Q1.png",
  options: ["てつだいます", "わらいます", "よびます"],
  answer: 0,
  marks: 4
},
{
  id: 2,
  section: "Vocabulary",
  instruction: "Look at the illustration and choose the correct word.",
  image: "Q2.png",
  options: ["りょうりをおしえます", "りょうりをつくります", "りょうりをつかれます"],
  answer: 1,
  marks: 4
},
{
  id: 3,
  section: "Vocabulary",
  instruction: "Look at the illustration and choose the correct word.",
  image: "Q3.png",
  options: ["スピーチをします", "おどります", "うたいます"],
  answer: 2,
  marks: 4
},
{
  id: 4,
  section: "Vocabulary",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "このとおりは夜(_______) あぶないです。",
  options: ["あかるくて", "くろくて", "くらくて"],
  answer: 2,
  marks: 4
},
{
  id: 5,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "会社を( _______)から、アジアを旅行します。",
  options: ["やめて", "やめる", "やめない"],
  answer: 0,
  marks: 4
},
{
  id: 6,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "もう9時ですね。(_______)しつれいします。",
  options: ["そろそろ", "ゆっくり", "すぐ"],
  answer: 0,
  marks: 4
},
{
  id: 7,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "あのショップに(______) ませんか。",
  options: ["入り", "入る", "入って"],
  answer: 0,
  marks: 4
},
{
  id: 8,
  section: "Grammar",
  instruction: "How do you write the underlined kanji word in hiragana?",
  subtitle: "Choose the correct one.",
  question: "この<span style='text-decoration:underline;'>工場</span>、は特別なきかいを作っています。",
  options: ["こじょう", "こうじょう", "こうじょ"],
  answer: 1,
  marks: 4
},
{
  id: 9,
  section: "Grammar",
  instruction: "How do you write the underlined kanji word in hiragana?",
  subtitle: "Choose the correct one.",
  question: "世界のれきしをあまり<span style='text-decoration:underline;'>知らない</span>のでもっと勉強したい。",
  options: ["わからない", "ちらない", "しらない"],
  answer: 2,
  marks: 4
},
{
  id: 10,
  section: "Grammar",
  instruction: "How do you write the underlined kanji word in hiragana?",
  subtitle: "Choose the correct one.",
  question: "この町は<span style='text-decoration:underline;'>自然</span>がきれいな町です。",
  options: ["じせん", "しせん", "しぜん"],
  answer: 2,
  marks: 4
},
{
  id: 11,
  section: "Grammar",
  instruction: "How do you write the underlined kanji word in hiragana?",
  subtitle: "Choose the correct one.",
  question: "このしまには電気も<span style='text-decoration:underline;'>水道</span>もなくて、生活はとても便利です。",
  options: ["みずみち", "すいどう", "すいみち"],
  answer: 1,
  marks: 4
},
{
  id: 12,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "田中さんは今日とても(________) そうですね。 何かいいことがあったんです。",
  options: ["たのしく", "たのしがる", "たのし"],
  answer: 2,
  marks: 5
},
{
  id: 13,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
みちこ :   リンさんはどこへ行きたいです。<br>リン :   京都へ(___________)<br>みちこ :   あ、京都ですか。きれいな町ですね。<br>リン :   ええ、古いお寺やじんじゃを見たいです。
`,
  options: [
    "行きます。",
    "行けなければなりません。",
    "行きたいんです。"
  ],
  answer: 2,
  marks: 5
},
{
  id: 14,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A :くつうりばは(________)ですか。<br>B：B:にかいです。<br>
`,
  options: [
    "なんかい",
    "なにがい",
    "なんがい"
  ],
  answer: 0,
  marks: 5
},
{
  id: 15,
  section: "Expression",
  instruction: "Two friends are talking in a restaurant. Read the dialog and choose the expression that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A：(________)。具合が悪いそうですね。<br>B: ええ、ちょっとあたまがいたくて。<br>A:   大丈夫ですか。<br>B:   すみませんが、休んでもいいですか。
`,
  options: [
    "どうもうありがとう",
    "はじめまして",
    "どうしたんですか"
  ],
  answer: 2,
  marks: 5
},
{
  id: 16,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A:   この時計すてきですね。<br>B：ありがとうございます。<br>A: どこで買ったんですか。<br>B：父が誕生日に…………………………。
`,
  options: [
    "あげました",
    "くれました",
    "もらいました"
  ],
  answer: 1,
  marks: 5
},
{
  id: 17,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: 昨日シャツを買いました。<br>B: 何まい買いましたか。<br>A：2まい買いました。<br>B：(____________)<br>A：2まいで5000円でした。
`,
  options: [
    "いつでしたか",
    "いくらになりましたか",
    "なんまいでしたか"
  ],
  answer: 1,
  marks: 5
},
{
  id: 18,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: 毎日朝ごはんを食べますか。<br>B: ええ、どんなに(_________), きちんと食べます。
`,
  options: [
    "いそがくても",
    "いそがしいのに",
    "いそがしいと"
  ],
  answer: 0,
  marks: 5
},
{
  id: 19,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: あたらしいかばんね。たかったでしょう。<br>B: いいえ、(_______)よ。<br>A：そうですか。私も買いたいんです…<br>B: さいきん新しくできたスーパーで安く買えますよ。
`,
  options: [
    "とてもたかかったです",
    "たいへんたかいです",
    "あまりたかくありませんでした"
  ],
  answer: 2,
  marks: 5
},
{
  id: 20,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A：山田さん、 よかったら、 サラダどうぞ。<br>B：はい、いただきます。 このサラダちょっと辛くておいしいです。<br>A: そうですか。 もう少しどうですか。<br>B: ありがとうございます。(_________)
`,
  options: [
    "まだおなかがいたいです",
    "まだおなかがいっぱいです",
    "もうおなかがいっぱいです"
  ],
  answer: 2,
  marks: 5
},
{
  id: 21,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
学生: 先生、 ちょっといいですか<br>先生:   はい 何でしょうか。<br>学生:   今朝からねつがあってので早く(__________)<br>先生:   いいですよ。 おだいじに。
`,
  options: [
    "かえらせていただけませんか",
    "かえりますか",
    "かえらなければなりませんか"
  ],
  answer: 0,
  marks: 5
},
{
  id: 22,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: 富士山に登ったことがありますか。<br>B: いいえ、ありません。 ぜひ(______)みたいです。
`,
  options: [
    "登ります",
    "登った",
    "登って"
  ],
  answer: 2,
  marks: 5
},
{
  id: 23,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A：じゅうどうはどうですか。<br>B：じゅうどうは難しいです。まだ………………。<br>A：そうなんですか。<br>B：でも、いつも練習しています。上手になりたいです。
`,
  options: [
    "食べたばかりです",
    "買ったばかりです",
    "始めたばかりです"
  ],
  answer: 2,
  marks: 5
},
{
  id: 24,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A：新しい仕事はどうですか。<br>B：大変ですよ。………………毎日頑張っています。
`,
  options: [
    "が",
    "けど",
    "でも"
  ],
  answer: 2,
  marks: 5
},
{
  id: 25,
  section: "Listening",
  question: "二人は話しているのはどの絵ですか？",
  audio: "AL1.mp3",
  options: [
    { image: "L11.png" },
    { image: "L12.png" },
    { image: "L13.png" }
  ],
  answer: 0,
  marks: 5
},
{
  id: 26,
  section: "Listening",
  question: "ここでしてはいけないのはなんですか？",
  audio: "AL2.mp3",
  options: [
    { image: "L21.png" },
    { image: "L22.png" },
    { image: "L23.png" }
  ],
  answer: 0,
  marks: 5
},
{
  id: 27,
  section: "Listening",
  question: "今の掃除機はどうしましたか",
  audio: "AL3.mp3",
  options: [
    { image: "L31.png" },
    { image: "L32.png" },
    { image: "L33.png" }
  ],
  answer: 2,
  marks: 5
},
{
  id: 28,
  section: "Listening",
  question: "男の人はお正月のとき何をしますか？",
  audio: "AL4.mp3",
  options: [
    { image: "L41.png" },
    { image: "L42.png" },
    { image: "L43.png" }
  ],
  answer: 0,
  marks: 5
},
{
  id: 29,
  section: "Listening",
  question: "女性はこどもがはけなくなったくつはどうしますか？",
  audio: "AL5.mp3",
  options: [
     "フリマサイトでうる",
     "ゴミにすてる",
     "ともだちにあげる"
  ],
  answer: 2,
  marks: 5
},
{
  id: 30,
  section: "Listening",
  question: "女の人は何をしていますか?",
  audio: "AL6.mp3",
  options: [
     "スーパーで買ったものはじぶんのかばんに入れます",
     "スーパーで買ったものスーパーのかばんに入れます",
     "買い物に友たちといっしょに行きます"
  ],
  answer: 0,
  marks: 5
},
{
  type: "double",
  section: "Listening",
  question: "Listen the audio and answer the following questions?",
  audio: "AL7.mp3",
  parts: [
    {
      title: "(a) 女の人は京都は何回目ですか?",
      options: [
                "1回",
                "２回",
                "３回"
      ],
      answer: 1,
      marks: 6
    },
    {
      title: "(b) 今の季節はどれですか。",
      options:[
        "秋",
        "春",
        "冬"
      ],
      answer: 0,
      marks:5
    }
  ]
},
{
  type: "double",
  id: "32-33",
  section: "Listening",
  question: "次の会話を聞いて、質問に答えてください。",
  audio: "AL8.mp3",
  parts: [
    {
      title: "(a) にほんで、どうやってご飯をたべますか。？",
      options: [
        "しずかにたべます" ,
        "音を立てて食べます" ,
        "手で食べます" 
      ],
      answer: 1,
      marks: 6
    },
    {
      title: "(b)フランスの食事のマナーと違うのはどれですか。",
      options: [
         { image: "L81.png" },
         { image: "L82.png" },
         { image: "L83.png" }
      ],
      answer: 0,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "34-35",
  section: "Listening",
  question: "次の会話を聞いて、質問に答えてください。",
  audio: "AL9.mp3",
  parts: [
    {
      title: "(a) 二人はだれについて話していますか？",
      options: [
　　　　 { image: "L91.png" },
        { image: "L92.png" },
        { image: "L93.png" }
             ],
      answer: 0,
      marks: 6
    },
    {
      title: "(b)山下さんはいま何をしています",
      options: [
        "日本の会社で働いています",
        "外国の会社で働いています",
        "外国でコーチの仕事しています"
      ],
      answer: 2,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "36-37",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  passage: "ある日、東京の　下町を　歩いて　いたとき、おもしろい　名前の　ラーメン屋を　見つけました。店の　名前は　「ねこラーメン」でした。ねこは　ラーメンを　食べないと　思いますが、かわいい　ねこの　イラストが　店の　かんばんに　あり、とても　めだって　いました。店の　前には　「にゃーんとおいしい！」という　ことばも　書いて　ありました。お店の　中にも、ねこの　絵や　小さな　人形が　たくさん　かざって　ありました。ラーメンは　とても　おいしくて、店の　人も　やさしかったです。名前や　かんばんが　ユニークだったので、写真を　とって、SNSにも　アップしました。日本では、店の　名前や　かんばんの　デザインが　とても　ユニークで、おもしろい　ものが　多いです。歩いて　いるだけで　楽しく　なります。これからも　いろいろな　お店を　見つけたいです。",
  parts: [
    {
      title: "(a) この　店では　何を　売って　いますか。",
      options: ["猫", "ラーメン", "人形"],
      answer: 1,
      marks: 6
    },
    {
      title: "(b) この　人は　どうして　歩いて　いるのが　楽しいと　思いますか。",
      options: ["日本でおもしろいものを見つけたいから", "おいしい店を見つけたいから", "かわいいねこを見つけたいから"],
      answer: 0,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "38-39",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  passage: "この間、友だちと「さくら食堂」に　行きました。駅の　近くに　ある　小さな　店です。私たちは　しょうが焼き定食を　食べました。お肉が　やわらかくて、とても　おいしかったです。ごはんと　みそしるは、おかわりが　できます。お店の　人も　やさしくて、しんせつでした。昼の　時間は　こんで　いるので、早めに　行くのが　おすすめです。値段は　700円　ぐらいで、とても　リーズナブルです。また　行きたいと　思います。",
  parts: [
    {
      title: "(a) 「さくら食堂」は　どんな　店ですか。",
      options: ["大きくて、有名な店です", "小さいですが、いい店です", "ちいさくて、良くない店です"],
      answer: 1,
      marks: 7
    },
    {
      title: "(b) この　人は　何を　おすすめですか。",
      options: ["しょうが焼き定食を　食べること", "お店の　人と　おしゃべりすること", "昼なら、はやめに　行くこと"],
      answer: 2,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "40-41",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  passage: "日曜日、こうえんで「ふゆのこくさいまつり」が　ありました。私も、アルバイトの　友だちと　行きました。雪が　ふって　いましたが、人が　たくさん　いて、とても　にぎやかでした。ステージでは、いろいろな　国の　ダンスや　うたの　パフォーマンスが　ありました。私たちは、韓国の　学生の　ダンスを　見ました。とても　元気で、見て　いて　楽しかったです。食べ物の　屋台も　たくさん　出て　いて、私は　タイの　ラーメンと、トルコの　あまい　おかしを　食べました。どちらも　とても　おいしかったです。来年も　ぜったい　行きたいです！",
  parts: [
    {
      title: "(a) おまつりの　日には　天気は　どうでしたか。",
      options: ["暑かったです", "寒かったです", "すずしかったです"],
      answer: 1,
      marks: 7
    },
    {
      title: "(b) この　人は　まつりで　何を　しましたか。",
      options: ["韓国の　ダンスを　しました", "日本の　うたを　うたいました", "タイの料理を食べました"],
      answer: 2,
      marks: 7
    }
  ]
},
{
  type: "double",
  id: "42-43",
  section: "Reading",
  question: "Look at the information and answer the following questions",
  image: "R4.png",
  parts: [
    {
      title: "(a) 今は　13時半です。事務所に　いない人は　だれですか。",
      options: ["マリア", "田中", "アンナ"],
      answer: 0,
      marks: 7
    },
    {
      title: "(b) 今日　だれが　はやく　帰りますか。",
      options: ["マリア", "田中", "アンナ"],
      answer: 2	,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "44-45",
  section: "Reading",
  question: "Look at the information and answer the following questions",
  image: "R5.png",
  parts: [
    {
      title: "(a) マリノ・ライカさんは　今　何が　ほしいですか。",
      options: ["友だちが　ほしいです", "外国の　ものが　ほしいです", "アクセサリーが　ほしいです"],
      answer: 0,
      marks: 6
    },
    {
      title: "(b) マリノ・ライカさんが　好きな　ことは　何ですか。",
      options: ["ワインを　飲むこと", "料理を　作ること", "買い物を　すること"],
      answer: 2,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "46-47",
  section: "Reading",
  question: "Look at the information and answer the following questions",
  image: "R6.png",
  parts: [
    {
      title: "(a) マリアさんと　友だちは、それぞれ　赤美豚ラーメンを　1つずつ　食べました。合計で　いくら　払えば　いいですか。",
      options: ["750円", "1000円", "1500円"],
      answer: 2,
      marks: 6
    },
    {
      title: "(b) 田中さんは　コク旨塩ラーメンと　豚骨ラーメンを　注文しました。合計で　いくら　払えば　いいですか。",
      options: ["2300円", "3100円", "3800円"],
      answer: 0,
      marks: 6
    }
  ]
}
]
