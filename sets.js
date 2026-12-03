/*
  マルチプルパッセージ問題データ（すべてオリジナル問題）
  ─────────────────────────────────────────
  問題を追加するときは、この配列の末尾に同じ形のオブジェクトを足してください。
  形式の詳しい説明は README.md を参照。
  qtype: purpose(目的) / detail(詳細) / inference(推測) / not(NOT問題) / vocab(同義語)
  cross: true = 複数の文書を組み合わせないと解けない「クロスリファレンス問題」
  answer: 0=A, 1=B, 2=C, 3=D
  evidence: 根拠のある文書の番号（0始まり）
*/
window.QUESTION_SETS = [
{
  id: "D001", kind: "double", title: "社内研修のランチ注文", level: 1, targetSec: 300,
  passages: [
    { label: "E-mail", head: [["To","orders@greenleafcatering.com"],["From","Mariko Hayes <mhayes@quantrixsolutions.com>"],["Date","April 3"],["Subject","Lunch order for April 17"]],
      paras: [
        "Hello,",
        "I would like to place a lunch order for a training session that Quantrix Solutions is holding on Thursday, April 17. We expect 24 participants. Based on your online menu, we would like the Garden Box for 18 people and the Classic Sandwich Box for the remaining 6.",
        "Several of our attendees have mentioned that they cannot eat nuts, so please make sure none of the items contain them. Also, the session will be held in our Fairview Avenue office rather than our main building downtown, so please deliver the food there by 11:45 A.M.",
        "Finally, could you confirm whether your delivery fee applies to orders of this size? Your Web site mentions free delivery for large orders, but I was not sure of the exact conditions.",
        "Best regards,\nMariko Hayes, Office Coordinator"
      ] },
    { label: "E-mail", head: [["To","Mariko Hayes <mhayes@quantrixsolutions.com>"],["From","Daniel Ortiz <dortiz@greenleafcatering.com>"],["Date","April 4"],["Subject","RE: Lunch order for April 17"]],
      paras: [
        "Dear Ms. Hayes,",
        "Thank you for your order. I am happy to confirm everything you requested. Our Garden Box usually comes with a small bag of roasted almonds, but in light of your request we will replace it with a fresh fruit cup at no additional cost.",
        "Regarding delivery, there is no charge for orders of 20 or more boxes within the city limits. Your order qualifies. Please note that because our kitchen is closed for equipment maintenance on the morning of April 17, your food will be prepared at our Riverside location instead. This will not affect the delivery time.",
        "Payment can be made by credit card upon delivery or by invoice. If you would prefer an invoice, please let me know by April 10.",
        "Sincerely,\nDaniel Ortiz, Customer Service Manager"
      ] }
  ],
  questions: [
    { q: "Why did Ms. Hayes write the first e-mail?", choices: ["To place an order for an event","To complain about a late delivery","To request a printed menu","To reschedule a training session"], answer: 0, qtype: "purpose", cross: false, evidence: [0],
      s1: "1通目のメールを書いた目的を問う問題。", s2: "第1段落冒頭 I would like to place a lunch order for a training session で、研修用のランチを注文したいと述べている。", s3: "training session を an event と言い換えた (A) が正解。", point: "目的を問う設問の根拠は、ほぼ必ず冒頭の1〜2文にある。I would like to / I am writing to を見つけたら即チェック。" },
    { q: "Where will the food be delivered?", choices: ["To Greenleaf Catering's Riverside location","To Quantrix Solutions' downtown building","To Quantrix Solutions' Fairview Avenue office","To a hotel near the city limits"], answer: 2, qtype: "detail", cross: false, evidence: [0],
      s1: "配達先を問う問題。", s2: "1通目第2段落に the session will be held in our Fairview Avenue office rather than our main building downtown, so please deliver the food there とある。", s3: "(C) が正解。(A) Riverside は調理場所、(B) downtown はいつもの本社で配達先ではない。", point: "rather than（〜ではなく）の前後はひっかけ選択肢の材料になりやすい。どちらが「正」かを必ず確認。" },
    { q: "What is suggested about the Garden Box?", choices: ["It is the most popular item on the menu.","It normally contains an ingredient some attendees cannot eat.","It costs more than the Classic Sandwich Box.","It is available only for large orders."], answer: 1, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Garden Box について推測できることを問う問題。", s2: "2通目で Garden Box usually comes with a small bag of roasted almonds とあり、1通目では several of our attendees ... cannot eat nuts と述べている。", s3: "アーモンド＝ナッツ。2文書を合わせると「通常は一部の参加者が食べられない食材が入っている」とわかるので (B) が正解。", point: "almonds → nuts のように、具体例と上位語の言い換えで2文書がつながるのは典型パターン。" },
    { q: "Why will Ms. Hayes not have to pay a delivery fee?", choices: ["Her company has an account with Greenleaf.","She ordered more than a week in advance.","She will pay by credit card.","Her order meets a minimum quantity."], answer: 3, qtype: "inference", cross: true, evidence: [0,1],
      s1: "配達料が不要な理由を問う問題。", s2: "2通目に there is no charge for orders of 20 or more boxes、1通目で Garden Box 18個＋Classic Sandwich Box 6個＝計24個を注文している。", s3: "24個は20個以上の条件を満たすので (D) が正解。Your order qualifies. だけを見て理由を推測で選ばないこと。", point: "条件（20個以上）と数字（18＋6）が別々の文書にあるときは計算が必要。数字は必ずメモする。" },
    { q: "According to Mr. Ortiz, what will happen on the morning of April 17?", choices: ["Some kitchen equipment will be serviced.","A new menu item will be introduced.","An invoice will be sent to Ms. Hayes.","A delivery will be delayed."], answer: 0, qtype: "detail", cross: false, evidence: [1],
      s1: "4月17日の朝に起こることを問う問題。", s2: "2通目第3段落 our kitchen is closed for equipment maintenance on the morning of April 17 とある。", s3: "equipment maintenance を equipment will be serviced と言い換えた (A) が正解。This will not affect the delivery time. とあるので (D) は誤り。", point: "maintenance ⇔ service / repair / inspection はTOEIC頻出の言い換えセット。" }
  ],
  vocab: [["in light of ~","〜を考慮して"],["qualify","条件を満たす"],["upon delivery","配達時に"],["participant","参加者"],["confirm","確認する"]]
},
{
  id: "D002", kind: "double", title: "水族館ガイドの求人と応募", level: 1, targetSec: 300,
  passages: [
    { label: "Advertisement", title: "Harborview Aquarium — Now Hiring: Weekend Education Guide",
      paras: [
        "Harborview Aquarium is seeking an energetic individual to lead guided tours for school groups and families on Saturdays and Sundays. Responsibilities include explaining exhibits, answering visitor questions, and assisting with special events.",
        "Requirements:\n• At least one year of experience working with children\n• Excellent communication skills\n• Ability to stand for long periods\n• Knowledge of marine biology is a plus but not required",
        "Guides who are able to conduct tours in a second language will receive an additional $2 per hour.",
        "To apply, send a résumé and a short cover letter to Kenneth Moore at jobs@harborviewaquarium.org by May 20. Interviews will be held during the last week of May."
      ] },
    { label: "E-mail", head: [["To","Kenneth Moore <jobs@harborviewaquarium.org>"],["From","Ana Lucía Ferreira"],["Date","May 14"],["Subject","Weekend Education Guide position"]],
      paras: [
        "Dear Mr. Moore,",
        "I am writing to apply for the Weekend Education Guide position advertised on your Web site. For the past two years, I have worked as a part-time assistant at Pinecrest Summer Camp, where I organized outdoor activities for children aged 8 to 12. I am currently in my final year of studying environmental science at Coastal State University, and I have taken several courses on ocean ecosystems.",
        "I grew up in a bilingual home and speak both English and Portuguese fluently, so I would be comfortable leading tours in either language.",
        "I am available every weekend except the first weekend in June, when I will be attending my graduation ceremony. My résumé is attached. Thank you for your consideration.",
        "Sincerely,\nAna Lucía Ferreira"
      ] }
  ],
  questions: [
    { q: "What is NOT listed as a requirement for the position?", choices: ["Experience with children","Good communication skills","A degree in marine biology","Physical endurance"], answer: 2, qtype: "not", cross: false, evidence: [0],
      s1: "求人の条件として挙げられていないものを選ぶNOT問題。", s2: "Requirements の箇条書きを選択肢と照合する。(A) one year of experience working with children、(B) Excellent communication skills、(D) Ability to stand for long periods がある。", s3: "海洋生物学の知識は is a plus but not required（あれば有利だが必須ではない）なので (C) が正解。", point: "NOT問題は「選択肢を1つずつ本文と照合して消す」。stand for long periods → physical endurance の言い換えに注意。" },
    { q: "In the advertisement, the word \"plus\" in paragraph 2 is closest in meaning to", choices: ["total","advantage","addition","surplus"], answer: 1, qtype: "vocab", cross: false, evidence: [0],
      s1: "同義語問題。is a plus の plus の意味を問う。", s2: "Knowledge of marine biology is a plus but not required は「必須ではないが、あると良い」という文脈。", s3: "「有利な点、強み」の意味なので (B) advantage が正解。(C) addition は「足し算・追加」で文脈に合わない。", point: "同義語問題は単語の一般的な意味ではなく、文中での意味を問う。元の文に選択肢を当てはめて読んで確認する。" },
    { q: "What is suggested about Ms. Ferreira?", choices: ["She has worked at an aquarium before.","She has already completed her degree.","She applied after the deadline.","She may be eligible for higher pay."], answer: 3, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Ferreira さんについて推測できることを問う問題。", s2: "メールで speak both English and Portuguese fluently ... leading tours in either language とあり、広告には tours in a second language ... an additional $2 per hour とある。", s3: "2言語で案内できる彼女は時給加算の対象になりうるので (D) が正解。(B) は final year（在学中）、(C) は5月14日に応募で締切5月20日前なので誤り。", point: "応募者の経歴（文書2）× 求人の条件・特典（文書1）は、ダブルパッセージの鉄板のクロス問題。" },
    { q: "What does Ms. Ferreira mention about her studies?", choices: ["They included classes related to marine life.","They were completed at a summer camp.","They focused on teaching languages.","They will continue for two more years."], answer: 0, qtype: "detail", cross: false, evidence: [1],
      s1: "Ferreira さんが学業について述べていることを問う問題。", s2: "第2段落 I have taken several courses on ocean ecosystems とある。", s3: "ocean ecosystems を marine life、courses を classes と言い換えた (A) が正解。", point: "ocean ⇔ marine、course ⇔ class の言い換えは定番。" },
    { q: "What can be inferred about the interviews?", choices: ["They will conflict with Ms. Ferreira's graduation.","They will take place before Ms. Ferreira's graduation ceremony.","They will be held on weekends only.","They will be conducted by telephone."], answer: 1, qtype: "inference", cross: true, evidence: [0,1],
      s1: "面接について推測できることを問う問題。", s2: "広告に Interviews will be held during the last week of May、メールに卒業式は the first weekend in June とある。", s3: "5月最終週は6月第1週末より前なので (B) が正解。", point: "日付・曜日が2つの文書に分かれて登場したら、時系列を並べてみる習慣をつける。" }
  ],
  vocab: [["seek","探し求める"],["responsibility","職務"],["a plus","有利な点"],["eligible for ~","〜の資格がある"],["bilingual","2か国語を話す"]]
},
{
  id: "D003", kind: "double", title: "図書館の改装のお知らせ", level: 2, targetSec: 300,
  passages: [
    { label: "Notice", title: "Westbrook Public Library — Renovation Notice",
      paras: [
        "Beginning on Monday, September 8, the second floor of the Westbrook Public Library will be closed for approximately six weeks while new lighting and heating systems are installed. During this period, the following changes will be in effect:",
        "• The children's section, normally on the second floor, will be temporarily moved to Meeting Room B on the first floor.\n• The study rooms on the second floor will be unavailable. Patrons may reserve study rooms at our Eastside Branch instead.\n• Saturday story time will continue as usual but will be held in the community garden behind the building. In case of rain, it will be canceled.\n• Library hours will not change.",
        "We apologize for any inconvenience. Questions may be directed to Head Librarian Grace Whitfield at gwhitfield@westbrooklib.org."
      ] },
    { label: "E-mail", head: [["To","Grace Whitfield"],["From","Tomás Lindqvist"],["Date","Monday, September 15"],["Subject","Study room"]],
      paras: [
        "Dear Ms. Whitfield,",
        "I am a graduate student preparing for an important exam in October, and I have been using one of your second-floor study rooms almost every day this year. I understand that the renovation is necessary, but the Eastside Branch is more than an hour away from my home by bus, so it is not a practical option for me.",
        "I was wondering whether Meeting Room A on the first floor could be made available for quiet study on weekdays. I noticed that it was empty when I visited the library on Tuesday afternoon.",
        "Also, my daughter attended story time last Saturday and enjoyed it very much. She was especially excited to be outdoors. Thank you for continuing the program during the renovation.",
        "Best regards,\nTomás Lindqvist"
      ] }
  ],
  questions: [
    { q: "What is the purpose of the notice?", choices: ["To announce temporary changes to library services","To invite patrons to a grand reopening","To request donations for new equipment","To introduce a new head librarian"], answer: 0, qtype: "purpose", cross: false, evidence: [0],
      s1: "お知らせの目的を問う問題。", s2: "冒頭で2階が約6週間閉鎖されると述べ、the following changes will be in effect と変更点を列挙している。", s3: "for approximately six weeks を temporary と言い換えた (A) が正解。", point: "Notice は「何が・いつから・どう変わるか」を最初に押さえると全体が読みやすい。" },
    { q: "According to the notice, what will be located in Meeting Room B?", choices: ["Study rooms","New heating equipment","Children's materials","The story time program"], answer: 2, qtype: "detail", cross: false, evidence: [0],
      s1: "Meeting Room B に何が置かれるかを問う問題。", s2: "The children's section ... will be temporarily moved to Meeting Room B とある。", s3: "children's section を Children's materials と言い換えた (C) が正解。(D) story time は community garden で行われる。", point: "Room A / Room B のように似た名前が複数出るときは、どちらがどの話かを区別して読む。" },
    { q: "Why does Mr. Lindqvist not want to use the Eastside Branch?", choices: ["It does not have quiet study areas.","It closes earlier than the main library.","It requires a membership fee.","It is far from where he lives."], answer: 3, qtype: "detail", cross: false, evidence: [1],
      s1: "Eastside Branch を使いたくない理由を問う問題。", s2: "メール第2段落 the Eastside Branch is more than an hour away from my home by bus とある。", s3: "(D) が正解。", point: "理由を問う設問は but / so / because の周辺に根拠があることが多い。" },
    { q: "What is suggested about Saturday, September 13?", choices: ["The library was closed all day.","It did not rain in the morning of story time.","Mr. Lindqvist visited the Eastside Branch.","The second floor reopened."], answer: 1, qtype: "inference", cross: true, evidence: [0,1],
      s1: "9月13日（土）について推測できることを問う問題。", s2: "メールは9月15日（月）付で、娘が last Saturday（＝9月13日）のストーリータイムに参加し、屋外を楽しんだとある。お知らせには In case of rain, it will be canceled とある。", s3: "雨なら中止のはずが実施されたので、雨は降らなかったと推測できる。(B) が正解。", point: "「last Saturday は何日か」を日付から割り出すのはトリプル・ダブル共通の頻出パターン。曜日の計算を面倒がらないこと。" },
    { q: "What does Mr. Lindqvist request?", choices: ["That the renovation be completed sooner","That he be allowed to borrow more books","That a room be used for a different purpose","That story time be moved indoors"], answer: 2, qtype: "detail", cross: false, evidence: [1],
      s1: "Lindqvist さんの依頼内容を問う問題。", s2: "I was wondering whether Meeting Room A ... could be made available for quiet study on weekdays とある。", s3: "会議室を自習用に使わせてほしいという依頼なので (C) が正解。", point: "I was wondering whether ~ / Would it be possible to ~ は丁寧な依頼表現。request を問う設問の根拠になる。" }
  ],
  vocab: [["renovation","改装"],["patron","（図書館の）利用者"],["in effect","有効で、実施されて"],["temporarily","一時的に"],["practical","現実的な"]]
},
{
  id: "D004", kind: "double", title: "クラウドストレージの料金プランとレビュー", level: 2, targetSec: 300,
  passages: [
    { label: "Web page", title: "CloudNest — Storage Plans",
      table: { head: ["Plan","Storage","Monthly price","Features"], rows: [
        ["Basic","50 GB","$3","File sharing with up to 5 users"],
        ["Standard","200 GB","$8","File sharing with up to 20 users, automatic backup"],
        ["Pro","1 TB","$15","Unlimited sharing, automatic backup, e-mail support"],
        ["Team","5 TB","$40","All Pro features plus 24-hour phone support and an admin dashboard"]
      ] },
      paras: ["All plans include a 30-day free trial. Customers who pay annually receive two months free."] },
    { label: "Customer review", title: "Reviewer: Priya Raman, owner of Raman Design Studio ★★★★☆",
      paras: [
        "I switched my small design firm to CloudNest in March after our old provider raised its prices. We have eight employees, and we store a lot of large image files, so we needed more than 200 GB. Uploading is fast, and the automatic backup gave me peace of mind when one of our laptops broke down last month. We didn't lose a single file.",
        "My only complaint is customer support. When I had a billing question, I had to wait for a reply by e-mail, which took two days. I later discovered that around-the-clock phone support is available only on the plan above mine. Still, I would recommend CloudNest to any small business."
      ] }
  ],
  questions: [
    { q: "What is indicated about all CloudNest plans?", choices: ["They include automatic backup.","They can be tried at no cost.","They allow unlimited sharing.","They must be paid for annually."], answer: 1, qtype: "detail", cross: false, evidence: [0],
      s1: "すべてのプランに共通することを問う問題。", s2: "表の下に All plans include a 30-day free trial. とある。", s3: "free trial を can be tried at no cost と言い換えた (B) が正解。(A) automatic backup は Basic にない。", point: "表問題では All / every と書かれた注記が設問の根拠になりやすい。表の下の小さな文字まで読む。" },
    { q: "Which plan does Ms. Raman most likely use?", choices: ["Basic","Standard","Pro","Team"], answer: 2, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Raman さんが使っているプランを推測する問題。", s2: "レビューに we needed more than 200 GB とあるので Basic と Standard は除外。さらに phone support is available only on the plan above mine とあり、24時間電話サポートは Team のみ。", s3: "200GB超で、Team の1つ下のプラン＝ Pro。(C) が正解。", point: "条件を1つずつ使って選択肢を絞る「消去法のクロス問題」。条件が2つあることに気づけるかがカギ。" },
    { q: "Why did Ms. Raman change storage providers?", choices: ["Her previous provider increased its fees.","Her previous provider lost some files.","She needed more user accounts.","She wanted phone support."], answer: 0, qtype: "detail", cross: false, evidence: [1],
      s1: "プロバイダーを変えた理由を問う問題。", s2: "after our old provider raised its prices とある。", s3: "raised its prices を increased its fees と言い換えた (A) が正解。", point: "raise ⇔ increase、price ⇔ fee / rate / cost は必修の言い換え。" },
    { q: "According to the review, what happened last month?", choices: ["Ms. Raman hired new employees.","A billing error occurred.","CloudNest raised its prices.","A device at her company stopped working."], answer: 3, qtype: "detail", cross: false, evidence: [1],
      s1: "先月起きたことを問う問題。", s2: "one of our laptops broke down last month とある。", s3: "laptop を device、broke down を stopped working と言い換えた (D) が正解。", point: "具体的な物（laptop）は選択肢で抽象的な語（device / equipment）に言い換えられる。" },
    { q: "In the review, the phrase \"around-the-clock\" in paragraph 2 is closest in meaning to", choices: ["seasonal","available at all hours","scheduled","immediate"], answer: 1, qtype: "vocab", cross: false, evidence: [1],
      s1: "同義語問題。around-the-clock の意味を問う。", s2: "表の Team プランに 24-hour phone support とあり、それを指している。", s3: "「24時間体制の」なので (B) が正解。", point: "同義語問題でも、もう一方の文書に答えのヒントがあることがある。" }
  ],
  vocab: [["annually","年に1回、年払いで"],["provider","提供業者"],["peace of mind","安心"],["break down","故障する"],["around-the-clock","24時間体制の"]]
},
{
  id: "D005", kind: "double", title: "ベーカリーの2号店オープン", level: 2, targetSec: 300,
  passages: [
    { label: "Article", title: "Lakeside Business Journal — June 2\nLocal Bakery Expands to Second Location",
      paras: [
        "Bramble & Rye, the popular bakery on Market Street, will open a second shop in the Northgate Shopping Center on July 1. Owner Hiroshi Tanaka, who opened the original bakery eight years ago, said the decision was driven by demand from customers in the northern part of the city. \"Many of our regulars were driving twenty minutes or more just to buy our bread,\" Mr. Tanaka said.",
        "The new shop will be larger than the original and will include a café area with seating for up to 30 customers, as well as a small classroom where Mr. Tanaka plans to offer weekend bread-making workshops. The Market Street location will continue to operate as usual.",
        "Bramble & Rye is currently hiring bakers and counter staff for the new location. Applicants are encouraged to visit the Market Street shop in person."
      ] },
    { label: "Letter", head: [["Date","August 20"]],
      paras: [
        "Dear Mr. Tanaka,",
        "I am writing to thank you for the wonderful bread-making workshop I attended at your new shop last Saturday. Although I have been a customer since you first opened on Market Street, this was my first time taking a class, and I learned a great deal. Your instructions on shaping sourdough were especially clear.",
        "I do have one suggestion. Several participants, including me, had trouble hearing you over the noise from the café area. Perhaps a door or partition could be added to the classroom.",
        "I have already signed up for next month's workshop on pastries, and I am looking forward to it.",
        "Warm regards,\nHelen Park"
      ] }
  ],
  questions: [
    { q: "Why did Mr. Tanaka decide to open a new location?", choices: ["To offer a wider variety of bread","To replace the Market Street shop","To serve customers who lived far from the original shop","To provide space for a larger kitchen"], answer: 2, qtype: "detail", cross: false, evidence: [0],
      s1: "新店舗を出す理由を問う問題。", s2: "the decision was driven by demand from customers in the northern part of the city と、常連客が20分以上かけて来ていたという発言がある。", s3: "(C) が正解。(B) Market Street の店は continue to operate as usual なので誤り。", point: "driven by ~（〜によって促された）は理由を示す表現。" },
    { q: "According to the article, how should job seekers apply?", choices: ["By visiting a store","By sending an e-mail","By calling Mr. Tanaka","By attending a workshop"], answer: 0, qtype: "detail", cross: false, evidence: [0],
      s1: "応募方法を問う問題。", s2: "Applicants are encouraged to visit the Market Street shop in person. とある。", s3: "(A) が正解。", point: "記事の最終段落は「求人・問い合わせ・今後の予定」が書かれやすく、設問の根拠になりやすい。" },
    { q: "What is indicated about Ms. Park?", choices: ["She works at Bramble & Rye.","She has attended several workshops.","She lives near the Northgate Shopping Center.","She has been a customer for about eight years."], answer: 3, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Park さんについて言えることを問う問題。", s2: "手紙に I have been a customer since you first opened on Market Street、記事に who opened the original bakery eight years ago とある。", s3: "2文書を合わせると約8年来の客だとわかる。(D) が正解。(B) は this was my first time taking a class なので誤り。", point: "since you first opened（文書2）と eight years ago（文書1）のように、「時点」と「年数」が別文書にあるパターン。" },
    { q: "Where most likely did Ms. Park attend the workshop?", choices: ["At a cooking school","In the Northgate Shopping Center","On Market Street","At her home"], answer: 1, qtype: "inference", cross: true, evidence: [0,1],
      s1: "ワークショップの場所を推測する問題。", s2: "手紙に the workshop I attended at your new shop、記事に新店舗は the Northgate Shopping Center にあり classroom でワークショップを行うとある。", s3: "(B) が正解。Market Street は元の店で、ひっかけ。", point: "「new shop」のような指示語的表現を、もう一方の文書の固有名詞に置き換えるのがクロス問題のコツ。" },
    { q: "What problem does Ms. Park mention?", choices: ["The class started late.","The workshop was too expensive.","Noise made it hard to hear the instructor.","There were not enough seats."], answer: 2, qtype: "detail", cross: false, evidence: [1],
      s1: "Park さんが指摘した問題点を問う問題。", s2: "had trouble hearing you over the noise from the café area とある。", s3: "(C) が正解。", point: "I do have one suggestion. / My only complaint is ~ の後に問題点が来る。" }
  ],
  vocab: [["expand","拡大する"],["regular","常連客"],["operate","営業する"],["in person","直接、本人が"],["partition","仕切り"]]
},
{
  id: "T001", kind: "triple", title: "物流フォーラムの申込み", level: 2, targetSec: 360,
  passages: [
    { label: "Web page", title: "Pacific Logistics Forum — March 10–11, Vancouver Convention Hall\nDay 1 Schedule (March 10)",
      table: { head: ["Time","Session","Room"], rows: [
        ["9:00","Opening remarks — Linda Cho, Forum Chair","Hall A"],
        ["9:30","Keynote: The Future of Cold-Chain Shipping — Dr. Samuel Okafor","Hall A"],
        ["11:00","Workshop: Reducing Warehouse Energy Costs — Marta Kowalski","Room 3"],
        ["13:30","Panel: Port Automation in the Asia-Pacific Region","Hall A"],
        ["15:00","Workshop: Customs Paperwork Made Simple — Raj Mehta","Room 5"]
      ] },
      paras: ["Registration: Early registration (by January 31): $350 per person. Regular registration: $420 per person. Organizations registering five or more people receive 10% off the total fee. All registrations include lunch on both days."] },
    { label: "E-mail", head: [["To","registration@plforum.org"],["From","Olivia Brandt, Northshore Freight"],["Date","February 14"],["Subject","Registration"]],
      paras: [
        "Hello,",
        "I would like to register four employees from Northshore Freight for both days of the forum: myself, Ben Ashworth, Keiko Sato, and Diego Ramírez. We are particularly interested in the workshop on warehouse energy costs, as we are planning to renovate our main distribution center this year.",
        "Could you also tell me whether vegetarian meals can be provided? Two members of our group do not eat meat.",
        "Olivia Brandt"
      ] },
    { label: "E-mail", head: [["To","Olivia Brandt"],["From","Victor Lam, Registration Coordinator"],["Date","February 15"],["Subject","RE: Registration"]],
      paras: [
        "Dear Ms. Brandt,",
        "Thank you for registering. Your total of $1,680 can be paid by bank transfer or credit card before March 1. Vegetarian lunches will be available, and I have noted your request.",
        "Please be aware that one change has been made to the Day 1 schedule. The workshop you mentioned has been moved to 16:00 because the speaker's flight arrives later than originally planned. It will now take place in Room 5, immediately after the session already scheduled there.",
        "Badges can be picked up at the main entrance from 8:00 A.M. on March 10.",
        "Best regards,\nVictor Lam"
      ] }
  ],
  questions: [
    { q: "What is indicated about the forum?", choices: ["It is held every year in Vancouver.","Meals are included in the registration fee.","It lasts for three days.","Participants must register as a group."], answer: 1, qtype: "detail", cross: false, evidence: [0],
      s1: "フォーラムについて言えることを問う問題。", s2: "ウェブページ下部に All registrations include lunch on both days. とある。", s3: "lunch を Meals と言い換えた (B) が正解。(A) 毎年開催とは書かれていない。", point: "indicated 系の設問は選択肢を先に読み、本文と1つずつ照合する。書かれていない「毎年」などに注意。" },
    { q: "What is suggested about Northshore Freight's registration?", choices: ["It was completed by the early deadline.","It did not qualify for any discount.","It included only one day of the forum.","It must be paid by credit card."], answer: 1, qtype: "inference", cross: true, evidence: [0,1,2],
      s1: "Northshore Freight の申込みについて推測できることを問う問題。", s2: "申込日は2月14日で早割（1月31日まで）の期限後。人数は4人で団体割引（5人以上）の対象外。返信の合計 $1,680 ＝ $420 × 4 と一致する。", s3: "どの割引も適用されていないので (B) が正解。", point: "トリプルパッセージでは「条件（文書1）× 日付・人数（文書2）× 金額（文書3）」のように3つを使う問題が出る。金額は検算すると確信が持てる。" },
    { q: "Why is Northshore Freight interested in a particular workshop?", choices: ["It will be updating one of its facilities.","It wants to reduce shipping times.","Its employees will be presenting there.","It recently opened a new port office."], answer: 0, qtype: "detail", cross: false, evidence: [1],
      s1: "特定のワークショップに関心がある理由を問う問題。", s2: "as we are planning to renovate our main distribution center this year とある。", s3: "renovate を update、distribution center を facility と言い換えた (A) が正解。", point: "as / since が「理由」を示す接続詞として使われるときは要注意。" },
    { q: "Who will most likely speak at 16:00 on March 10?", choices: ["Raj Mehta","Marta Kowalski","Samuel Okafor","Linda Cho"], answer: 1, qtype: "inference", cross: true, evidence: [0,1,2],
      s1: "3月10日16時の講演者を問う問題。", s2: "返信メールで The workshop you mentioned has been moved to 16:00 とある。the workshop you mentioned は1通目の warehouse energy costs のワークショップで、スケジュール表ではその講師は Marta Kowalski。", s3: "(B) が正解。", point: "the workshop you mentioned → 文書2 → 文書1 と、指示語をたどって3文書を横断する典型問題。" },
    { q: "What will take place in Room 5 immediately before Ms. Kowalski's workshop?", choices: ["A panel on port automation","Badge distribution","A keynote speech","A session on customs documents"], answer: 3, qtype: "inference", cross: true, evidence: [0,2],
      s1: "Kowalski さんのワークショップの直前に Room 5 で行われることを問う問題。", s2: "返信メールに It will now take place in Room 5, immediately after the session already scheduled there とあり、表では Room 5 は 15:00 の Customs Paperwork Made Simple。", s3: "Customs Paperwork を customs documents と言い換えた (D) が正解。", point: "スケジュール変更の問題は「変更前（表）」と「変更後（メール）」を必ず両方確認する。" }
  ],
  vocab: [["keynote","基調講演"],["renovate","改装する"],["distribution center","物流センター"],["note","書き留める"],["be aware that ~","〜にご留意ください"]]
},
{
  id: "T002", kind: "triple", title: "山のツアー予約", level: 2, targetSec: 360,
  passages: [
    { label: "Web page", title: "Silver Peak Adventures — Guided Day Tours",
      table: { head: ["Tour","Length","Price per adult","Departs"], rows: [
        ["Lakeside Walk","3 hours","$45","Daily, 9:00 A.M."],
        ["Waterfall Hike","5 hours","$70","Tue, Thu, Sat, 8:00 A.M."],
        ["Summit Climb","8 hours","$120","Saturday only, 6:30 A.M."],
        ["Wildlife Photography","4 hours","$85","Wed and Sun, 7:00 A.M."]
      ] },
      paras: ["Children under 12 receive 50% off. All tours depart from the Silver Peak Visitor Center, and transportation to the trail is included. Lunch is provided on tours of five hours or longer."] },
    { label: "E-mail", head: [["To","info@silverpeakadventures.com"],["From","Martin Delgado"],["Date","July 2"],["Subject","Tour inquiry"]],
      paras: [
        "Hello,",
        "My family and I will be visiting the area from Friday, July 18, to Monday, July 21. There will be two adults and our son, who is 10. We would like to join one tour while we are there.",
        "My son loves animals, and my wife is a keen photographer, so a tour that combines both would be ideal. However, we will be staying in a town about an hour from the visitor center, so an early start could be difficult for us. Could you suggest a suitable option?",
        "Thank you,\nMartin Delgado"
      ] },
    { label: "Booking confirmation", title: "Silver Peak Adventures — Booking Confirmation",
      paras: [
        "Customer: Martin Delgado\nTour: Wildlife Photography\nDate: Sunday, July 20\nParticipants: 2 adults, 1 child\nTotal: $212.50",
        "Note: As requested, a pick-up has been arranged at the Fernwood Inn at 6:15 A.M. The usual charge for this service has been waived."
      ] }
  ],
  questions: [
    { q: "What is true about all the tours?", choices: ["They start from the same location.","They include lunch.","They are offered every day.","They are led by photographers."], answer: 0, qtype: "detail", cross: false, evidence: [0],
      s1: "すべてのツアーに当てはまることを問う問題。", s2: "All tours depart from the Silver Peak Visitor Center とある。", s3: "(A) が正解。(B) 昼食は5時間以上のツアーのみ。", point: "All ~ の文は「全部に共通」問題の根拠。条件付き（five hours or longer）の文と混同しない。" },
    { q: "What is indicated about the Waterfall Hike?", choices: ["It is the most popular tour.","It is available only on weekends.","It includes a meal.","It is not suitable for children."], answer: 2, qtype: "inference", cross: false, evidence: [0],
      s1: "Waterfall Hike について言えることを問う問題。", s2: "表で Waterfall Hike は5時間。注記に Lunch is provided on tours of five hours or longer とある。", s3: "5時間なので昼食付き。(C) が正解。(B) は Tue, Thu, Sat なので誤り。", point: "1つの文書の中でも「表の数字 × 注記の条件」を組み合わせる問題がある。" },
    { q: "Why was the Wildlife Photography tour most likely chosen for the Delgados?", choices: ["It was the least expensive option.","It matched family members' interests.","It was the shortest tour.","It was the only tour available that weekend."], answer: 1, qtype: "inference", cross: true, evidence: [1,2],
      s1: "Wildlife Photography ツアーが選ばれた理由を推測する問題。", s2: "メールで息子は動物好き、妻は写真好きで a tour that combines both would be ideal と述べ、予約確認書のツアーは Wildlife Photography（野生動物＋写真）。", s3: "(B) が正解。(D) 週末は Lakeside Walk なども可能なので誤り。", point: "ツアー名・商品名そのものがヒントになることがある。Wildlife ＝ animals の言い換えにも注目。" },
    { q: "What is suggested about the total Mr. Delgado will pay?", choices: ["It includes a transportation fee.","It was paid in advance.","It reflects a discount for one participant.","It includes lunch for three people."], answer: 2, qtype: "inference", cross: true, evidence: [0,1,2],
      s1: "支払総額について推測できることを問う問題。", s2: "大人料金 $85 × 2 = $170。息子は10歳で Children under 12 receive 50% off の対象なので $42.50。合計 $212.50 は確認書の金額と一致する。", s3: "子ども1人分の割引が反映されているので (C) が正解。送迎料金は waived（免除）なので (A) は誤り。", point: "年齢（文書2）× 割引条件（文書1）× 金額（文書3）。トリプルでよく出る「計算して確かめる」問題。" },
    { q: "How did Silver Peak Adventures address Mr. Delgado's concern?", choices: ["By changing the tour date","By offering a later departure time","By arranging transportation from his accommodation","By recommending a hotel near the visitor center"], answer: 2, qtype: "inference", cross: true, evidence: [1,2],
      s1: "Delgado さんの懸念にどう対応したかを問う問題。", s2: "メールでは宿泊先がビジターセンターから1時間離れていて早朝出発が難しいと懸念している。確認書では a pick-up has been arranged at the Fernwood Inn at 6:15 A.M. とある。", s3: "宿泊先（inn → accommodation）からの送迎を手配したので (C) が正解。出発時刻自体は変わっていないので (B) は誤り。", point: "concern（懸念）を問う設問は、「懸念の内容」と「対応」が別の文書にあることが多い。" }
  ],
  vocab: [["keen","熱心な"],["suitable","適した"],["arrange","手配する"],["waive","（料金などを）免除する"],["accommodation","宿泊施設"]]
},
{
  id: "T003", kind: "triple", title: "オフィス移転のお知らせ", level: 3, targetSec: 360,
  passages: [
    { label: "Memo", head: [["To","All staff"],["From","Owen Price, Facilities Manager"],["Date","October 6"],["Re","Office relocation"]],
      paras: [
        "As announced last month, Brightway Marketing will move to its new office in the Halston Building on Friday, November 7. Movers will arrive at 3:00 P.M. that day, so all employees are asked to pack their personal items and documents into the boxes provided by 2:00 P.M. Boxes will be distributed on Monday, November 3.",
        "The new office will be closed to staff and visitors on Monday, November 10, so that the IT team can set up computers and phone lines. Employees should work from home on that day.",
        "Department locations in the new building are listed in the attached directory. Please direct any questions to me at extension 214."
      ] },
    { label: "Directory", title: "Halston Building — Brightway Marketing",
      table: { head: ["Floor","Departments"], rows: [
        ["5","Reception, Conference Rooms A–C"],
        ["6","Creative Department, Social Media Team"],
        ["7","Accounting, Human Resources"],
        ["8","Executive Offices, Client Services"]
      ] },
      paras: ["The cafeteria on the 2nd floor is shared by all tenants of the building."] },
    { label: "E-mail", head: [["To","Owen Price"],["From","Nadia Rossi, Client Services"],["Date","October 8"],["Subject","Question about the move"]],
      paras: [
        "Hi Owen,",
        "I have a client presentation scheduled for the morning of November 10, and the client has already made travel arrangements to attend. Would it be possible to use one of the conference rooms in the new building that day, even if my computer isn't set up yet? I can bring my own laptop.",
        "Also, my team works closely with the Creative Department, so it's a shame we'll be on different floors. Is there any chance of rearranging the floor plan?",
        "Thanks,\nNadia"
      ] }
  ],
  questions: [
    { q: "What are employees asked to do by 2:00 P.M. on November 7?", choices: ["Return their office keys","Finish packing their belongings","Set up their computers","Meet the movers at the entrance"], answer: 1, qtype: "detail", cross: false, evidence: [0],
      s1: "11月7日午後2時までにすべきことを問う問題。", s2: "all employees are asked to pack their personal items and documents into the boxes provided by 2:00 P.M. とある。", s3: "personal items and documents を belongings と言い換えた (B) が正解。", point: "時刻が複数出てくるときは（3時＝引っ越し業者、2時＝梱包期限）何の時刻かを区別する。" },
    { q: "According to the memo, what will happen on November 3?", choices: ["Packing materials will be handed out.","The IT team will begin work.","Employees will work from home.","The movers will arrive."], answer: 0, qtype: "detail", cross: false, evidence: [0],
      s1: "11月3日に起こることを問う問題。", s2: "Boxes will be distributed on Monday, November 3. とある。", s3: "boxes を packing materials、distributed を handed out と言い換えた (A) が正解。", point: "distribute ⇔ hand out / give out は頻出の言い換え。" },
    { q: "On which floor will Ms. Rossi most likely work?", choices: ["The 5th floor","The 6th floor","The 7th floor","The 8th floor"], answer: 3, qtype: "inference", cross: true, evidence: [1,2],
      s1: "Rossi さんの勤務フロアを推測する問題。", s2: "メールの差出人欄に Nadia Rossi, Client Services とあり、案内表で Client Services は8階。", s3: "(D) が正解。", point: "差出人の署名・肩書きは見落としやすいが、クロス問題の起点になることが多い。ヘッダーも本文の一部として読む。" },
    { q: "Where would Ms. Rossi's presentation most likely be held if her request were approved?", choices: ["In the cafeteria","At the client's office","On the 5th floor","At the current office"], answer: 2, qtype: "inference", cross: true, evidence: [1,2],
      s1: "依頼が通った場合のプレゼン会場を推測する問題。", s2: "メールで use one of the conference rooms in the new building と頼んでおり、案内表で Conference Rooms A–C は5階。", s3: "(C) が正解。", point: "「新しいビルの会議室」→ 案内表で階を特定、と具体化していく。" },
    { q: "Why might Ms. Rossi's request be difficult to approve?", choices: ["The conference rooms are reserved by executives.","The new office will be closed that day.","Her laptop is not compatible with the system.","The client has canceled the trip."], answer: 1, qtype: "inference", cross: true, evidence: [0,2],
      s1: "依頼が承認されにくい理由を推測する問題。", s2: "メールではプレゼンは11月10日の午前。メモには The new office will be closed to staff and visitors on Monday, November 10 とある。", s3: "その日は新オフィスが閉鎖されるので (B) が正解。", point: "依頼（文書3）と規則・予定（文書1）を突き合わせると「矛盾」が見つかるのは典型パターン。" }
  ],
  vocab: [["relocation","移転"],["distribute","配布する"],["extension","内線"],["tenant","テナント、入居者"],["rearrange","配置し直す"]]
},
{
  id: "T004", kind: "triple", title: "事務用品の注文と返品", level: 3, targetSec: 360,
  passages: [
    { label: "Order confirmation", title: "Fennwick Office Supply — Order #FW-58213",
      table: { head: ["Item","Qty","Price"], rows: [
        ["Ergonomic desk chair (black)","2","$398.00"],
        ["Printer paper, A4 (10 reams)","1","$45.00"],
        ["LED desk lamp (silver)","1","$36.00"],
        ["Subtotal","","$479.00"]
      ] },
      paras: ["Customer: Laura Kim, Kim & Ellis Accounting\nOrder date: May 5\nShipping method: Standard\nEstimated delivery: May 12"] },
    { label: "Web page", title: "Fennwick Office Supply — Shipping and Returns",
      paras: [
        "Standard shipping (5–7 business days) is free on orders over $300. Express shipping (2 business days) costs $25.",
        "Large items, such as furniture, are shipped separately from our regional warehouse and may arrive on a different day from the rest of the order.",
        "Items may be returned within 30 days of delivery. Customers returning items because of damage or an error on our part will not be charged for return shipping. In all other cases, a $15 return fee applies."
      ] },
    { label: "E-mail", head: [["To","support@fennwick.com"],["From","Laura Kim"],["Date","May 13"],["Subject","Order #FW-58213"]],
      paras: [
        "Dear Customer Service,",
        "Yesterday I received the paper and the desk lamp from my recent order, but the chairs have not arrived yet. Could you tell me when I can expect them?",
        "In addition, the lamp I received is white, not the color I ordered. I would like to exchange it for the correct one. Please let me know how to send it back.",
        "Thank you,\nLaura Kim"
      ] }
  ],
  questions: [
    { q: "What is suggested about Ms. Kim's order?", choices: ["She did not pay for shipping.","She chose express shipping.","It was placed by telephone.","It included an item that was out of stock."], answer: 0, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Kim さんの注文について推測できることを問う問題。", s2: "注文確認書では小計 $479、配送方法は Standard。ウェブページに Standard shipping ... is free on orders over $300 とある。", s3: "送料は無料だったと推測できるので (A) が正解。", point: "金額（文書1）× 送料無料の条件（文書2）。「〜ドル以上で無料」は頻出の条件。" },
    { q: "Why have the chairs most likely not arrived?", choices: ["They were sent to the wrong address.","They are out of stock.","They are being shipped from a different location.","Ms. Kim canceled them."], answer: 2, qtype: "inference", cross: true, evidence: [1,2],
      s1: "椅子がまだ届かない理由を推測する問題。", s2: "メールで紙とランプは届いたが椅子は未着とある。ウェブページに Large items, such as furniture, are shipped separately from our regional warehouse とある。", s3: "椅子＝家具（furniture）なので別の倉庫から発送されていると考えられる。(C) が正解。", point: "chair → furniture のように、具体物を上位語で言い換えてルールに当てはめる。" },
    { q: "What problem does Ms. Kim report?", choices: ["A package was damaged.","She was charged twice.","An item was delivered in the wrong color.","The paper was the wrong size."], answer: 2, qtype: "detail", cross: false, evidence: [2],
      s1: "Kim さんが報告している問題を問う問題。", s2: "the lamp I received is white, not the color I ordered とある。", s3: "(C) が正解。", point: "注文書には silver とあり、文書1と照らせばより確実に判断できる。" },
    { q: "What will most likely be true about Ms. Kim's return?", choices: ["It must be made within one week.","She will not have to pay a return fee.","She will receive a store credit.","She must visit a store in person."], answer: 1, qtype: "inference", cross: true, evidence: [0,1,2],
      s1: "Kim さんの返品について推測できることを問う問題。", s2: "注文したのは silver（文書1）で届いたのは white（文書3）＝店側のミス。ウェブページでは an error on our part の場合は返送料がかからないとある。", s3: "返品手数料はかからないと考えられるので (B) が正解。", point: "「どちらのケースに当たるか」を判断させる条件分岐の問題。In all other cases の前後を正確に読む。" },
    { q: "On the Web page, the word \"applies\" in paragraph 3 is closest in meaning to", choices: ["requests","submits","is charged","fits"], answer: 2, qtype: "vocab", cross: false, evidence: [1],
      s1: "同義語問題。a $15 return fee applies の applies の意味を問う。", s2: "「その他の場合は15ドルの返品手数料が〜」という文脈。", s3: "「（料金が）適用される＝請求される」なので (C) is charged が正解。", point: "apply は「申し込む」「当てはまる」「適用される」など多義語。文脈で判断する。" }
  ],
  vocab: [["ream","（紙の）連 ※500枚"],["estimated","推定の"],["separately","別々に"],["on our part","当方の"],["exchange","交換する"]]
},
{
  id: "T005", kind: "triple", title: "シェアサイクルの1周年", level: 3, targetSec: 360,
  passages: [
    { label: "Article", title: "Danford Daily — April 28\nCity Bike Share Program Marks First Year",
      paras: [
        "The Danford City bike-sharing program, launched last April, has exceeded expectations. According to a survey of 2,000 users conducted by the city's transportation office, 64 percent use the bikes to commute to work, 22 percent for shopping, and 14 percent for leisure.",
        "The most common complaint was a shortage of bikes at stations near Central Station during the morning rush hour. In response, the city plans to add 150 bikes and three new stations by September. In addition, the program's mobile app will be updated in June to allow users to reserve a bike up to 15 minutes in advance."
      ] },
    { label: "Online review", title: "Felix Grant — posted July 2 ★★★★★",
      paras: [
        "I've been using Danford Bike Share every weekday since it started. The bikes are well maintained, and it's much cheaper than taking a taxi. Like many others, I used to struggle to find a bike at the station near my apartment when I left for work, but the new reservation feature has completely solved that problem.",
        "My only wish is that the stations stayed open later. The docks close at 11 P.M., which is inconvenient when I work late."
      ] },
    { label: "E-mail", head: [["To","Bike Share Members"],["From","Danford City Transportation Office"],["Date","September 5"],["Subject","Program updates"]],
      paras: [
        "Dear Member,",
        "We are pleased to announce that three new stations opened this week, including one at Danford Public Library. In response to feedback from members, beginning October 1, all stations will remain open until 1 A.M.",
        "Annual memberships purchased before October 31 will be discounted by 20%. Thank you for riding with us."
      ] }
  ],
  questions: [
    { q: "According to the article, what do most survey respondents use the bikes for?", choices: ["Shopping","Traveling to their workplace","Exercise","Sightseeing"], answer: 1, qtype: "detail", cross: false, evidence: [0],
      s1: "回答者の多くが自転車を使う目的を問う問題。", s2: "64 percent use the bikes to commute to work とある。", s3: "commute to work を Traveling to their workplace と言い換えた (B) が正解。", point: "数字が並ぶ文では、設問の「most」に当たる最大値を確実に拾う。" },
    { q: "What is suggested about Mr. Grant?", choices: ["He mainly rides on weekends.","He works near Central Station.","He has used a feature that was added in June.","He joined the program recently."], answer: 2, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Grant さんについて推測できることを問う問題。", s2: "レビュー（7月2日）で the new reservation feature has completely solved that problem と述べている。記事ではアプリが6月に更新され予約ができるようになるとある。", s3: "6月に追加された予約機能を使っていると考えられるので (C) が正解。(A) every weekday、(D) since it started なので誤り。", point: "記事の「予定（will be updated in June）」とレビューの「実際の体験」をつなぐパターン。日付の前後関係も確認。" },
    { q: "What does Mr. Grant say he would like?", choices: ["More bikes at his station","Cheaper membership fees","Better-maintained bikes","Longer operating hours"], answer: 3, qtype: "detail", cross: false, evidence: [1],
      s1: "Grant さんの要望を問う問題。", s2: "My only wish is that the stations stayed open later. とある。", s3: "(D) が正解。(A) は予約機能で解決済み。", point: "My only wish / My only complaint の後は、要望・不満の設問の根拠。" },
    { q: "What will most likely happen on October 1?", choices: ["A change Mr. Grant wanted will take effect.","Membership fees will increase.","New stations will open.","The mobile app will be updated again."], answer: 0, qtype: "inference", cross: true, evidence: [1,2],
      s1: "10月1日に起こることを推測する問題。", s2: "メールに beginning October 1, all stations will remain open until 1 A.M. とあり、Grant さんはレビューで営業時間の延長を望んでいた。", s3: "(A) が正解。(C) 新ステーションは9月の第1週に開設済み。", point: "選択肢に人名が入っている場合、その人の発言（別文書）と照合する必要がある。" },
    { q: "What is indicated in the e-mail?", choices: ["New stations opened as the city had planned.","The library will lend bikes to members.","Membership fees will rise in November.","150 bikes were added in October."], answer: 0, qtype: "inference", cross: true, evidence: [0,2],
      s1: "メールで示されていることを問う問題。", s2: "メールに three new stations opened this week（9月5日の週）とある。記事では three new stations by September と計画されていた。", s3: "計画通りに開設されたので (A) が正解。(D) 自転車の追加はメールに書かれていない。", point: "「計画（記事）」と「実績（メール）」の一致・不一致を問う問題は多い。数字（three）も一致しているか確認。" }
  ],
  vocab: [["exceed","上回る"],["commute","通勤する"],["shortage","不足"],["in advance","前もって"],["dock","（自転車の）駐輪ドック"]]
},
{
  id: "D006", kind: "double", title: "フィットネスクラブの料金改定", level: 2, targetSec: 300,
  passages: [
    { label: "Notice", title: "FitLine Health Club — Changes to Membership",
      paras: [
        "Dear Members,",
        "Beginning March 1, the monthly fee for Standard membership will increase from $45 to $50. The fee for Premium membership, which includes unlimited group classes and towel service, will remain $70.",
        "Members who switch to an annual payment plan by February 28 will continue to pay their current monthly rate for the next 12 months. Annual plans can be arranged at the front desk.",
        "In addition, starting in March, the swimming pool will be closed every Monday for cleaning. All other facilities will keep their usual hours.",
        "If you have any questions, please contact Front Desk Manager Lisa Grant."
      ] },
    { label: "E-mail", head: [["To","Lisa Grant"],["From","Kevin Moore"],["Date","February 20"],["Subject","Pool schedule"]],
      paras: [
        "Dear Ms. Grant,",
        "I have been a Standard member of FitLine for three years. I swim at your club every Monday morning before work, so I was disappointed to read the recent notice.",
        "Would it be possible for me to use the pool at your Riverside branch on Mondays instead? It is a little farther from my office, but I would be happy to make the trip.",
        "Also, I would like to sign up for the annual plan. I will stop by the front desk on Saturday, February 25, to complete the paperwork.",
        "Best regards,\nKevin Moore"
      ] }
  ],
  questions: [
    { q: "What is the purpose of the notice?", choices: ["To advertise a new branch","To introduce a new instructor","To request feedback from members","To inform members of upcoming changes"], answer: 3, qtype: "purpose", cross: false, evidence: [0],
      s1: "お知らせの目的を問う問題。", s2: "3月1日からの料金変更とプールの定休日について知らせている。", s3: "(D) が正解。", point: "Beginning ~ / Starting ~ で始まるお知らせは「変更の告知」が目的であることが多い。" },
    { q: "What is indicated about Premium membership?", choices: ["It will be discontinued.","Its price will not change.","It includes free parking.","It is available only annually."], answer: 1, qtype: "detail", cross: false, evidence: [0],
      s1: "Premium 会員について言えることを問う問題。", s2: "The fee for Premium membership ... will remain $70. とある。", s3: "remain（変わらない）を will not change と言い換えた (B) が正解。", point: "remain / stay the same / unchanged は「変わらない」の言い換えセット。" },
    { q: "Why is Mr. Moore disappointed?", choices: ["His membership fee was charged twice.","A class he enjoys was canceled.","His usual swimming day will no longer be available.","The Riverside branch is closing."], answer: 2, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Moore さんががっかりしている理由を問う問題。", s2: "メールで毎週月曜の朝に泳いでいると述べている。お知らせには the swimming pool will be closed every Monday とある。", s3: "いつも泳ぐ月曜日にプールが使えなくなるので (C) が正解。", point: "メールに理由がはっきり書かれていない場合、もう一方の文書の「変更点」と照らし合わせる。" },
    { q: "What will most likely happen if Mr. Moore visits the club on February 25?", choices: ["He will receive a free towel.","He will be moved to Premium membership.","He will meet the manager of the Riverside branch.","He will be able to keep paying $45 a month."], answer: 3, qtype: "inference", cross: true, evidence: [0,1],
      s1: "2月25日に来店した場合に起こることを推測する問題。", s2: "メールで2月25日に年間プランの手続きに行くと述べている。お知らせでは2月28日までに年間払いに切り替えると current monthly rate（Standard は $45）のまま12か月利用できる。", s3: "期限内なので $45 のまま払い続けられる。(D) が正解。", point: "日付（2/25）と期限（2/28まで）、現在の料金（$45）を組み合わせるクロス問題。" },
    { q: "What does Mr. Moore ask about?", choices: ["Using a facility at another location","Changing his payment method online","Joining a group exercise class","Getting a discount for a family member"], answer: 0, qtype: "detail", cross: false, evidence: [1],
      s1: "Moore さんの問い合わせ内容を問う問題。", s2: "Would it be possible for me to use the pool at your Riverside branch on Mondays instead? とある。", s3: "Riverside branch を another location と言い換えた (A) が正解。", point: "branch ⇔ location / office は頻出の言い換え。" }
  ],
  vocab: [["remain","〜のままである"],["switch to ~","〜に切り替える"],["arrange","手配する"],["paperwork","書類手続き"],["stop by","立ち寄る"]]
},
{
  id: "D007", kind: "double", title: "ワイヤレスイヤホンの予約注文", level: 2, targetSec: 300,
  passages: [
    { label: "Press release", title: "Brightwave Electronics Announces AirLite 3",
      paras: [
        "October 2 — Brightwave Electronics today announced the AirLite 3, the latest model in its popular line of wireless earphones. The AirLite 3 offers up to 10 hours of battery life on a single charge, compared with 6 hours for the AirLite 2.",
        "The earphones will be sold for $129 and will come in black, white, and navy. The navy model will be available exclusively through the Brightwave online store.",
        "Preorders begin on October 10, and products will start shipping on October 24. Customers who preorder will receive a free cover for the charging case."
      ] },
    { label: "E-mail", head: [["To","support@brightwave.com"],["From","Sofia Reyes"],["Date","October 15"],["Subject","Preorder #BW-20931"]],
      paras: [
        "Hello,",
        "On October 12, I preordered a navy AirLite 3. I use my AirLite 2 earphones on business trips, but the battery runs out partway through the eight-hour flights I often take.",
        "I am flying to Lisbon on October 22. Is there any way my order could arrive before then?",
        "Also, I have not yet received any information about the gift that comes with preorders. Could you confirm that it is included?",
        "Thank you,\nSofia Reyes"
      ] }
  ],
  questions: [
    { q: "What is NOT mentioned about the AirLite 3?", choices: ["Its battery life","Its price","Its available colors","Its water resistance"], answer: 3, qtype: "not", cross: false, evidence: [0],
      s1: "AirLite 3 について述べられていないものを選ぶNOT問題。", s2: "(A) 10 hours of battery life、(B) $129、(C) black, white, and navy はプレスリリースにある。", s3: "防水性能についての記述はないので (D) が正解。", point: "NOT問題は本文で確認できたものを1つずつ消す。記憶に頼らず必ず本文で確認。" },
    { q: "How did Ms. Reyes most likely place her order?", choices: ["Through the Brightwave online store","At an electronics shop","By telephone","At an airport store"], answer: 0, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Reyes さんの注文方法を推測する問題。", s2: "メールで navy の AirLite 3 を予約したとある。プレスリリースでは The navy model will be available exclusively through the Brightwave online store とある。", s3: "ネイビーはオンラインストア限定なので (A) が正解。", point: "exclusively（〜限定で）は条件を示すキーワード。クロス問題の根拠になりやすい。" },
    { q: "What is suggested about the AirLite 3?", choices: ["It will be sold at a discount.","It is lighter than the AirLite 2.","It should last for Ms. Reyes's usual flights.","It is designed for business travelers."], answer: 2, qtype: "inference", cross: true, evidence: [0,1],
      s1: "AirLite 3 について推測できることを問う問題。", s2: "Reyes さんはよく8時間のフライトに乗り、AirLite 2（6時間）では電池が途中で切れると述べている。AirLite 3 は最大10時間もつ。", s3: "8時間のフライトでも電池が持つと考えられるので (C) が正解。", point: "数字（6時間・8時間・10時間）を比べて結論を出すタイプ。数字は必ずメモ。" },
    { q: "What problem will Ms. Reyes most likely have?", choices: ["She will be charged twice.","Her order will not arrive before her trip.","The navy model will be sold out.","Her flight will be delayed."], answer: 1, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Reyes さんに起こりそうな問題を推測する問題。", s2: "メールで10月22日に出発すると述べている。プレスリリースでは products will start shipping on October 24 とある。", s3: "発送開始が出発後なので、旅行前には届かないと考えられる。(B) が正解。", point: "「希望の日付」と「実際のスケジュール」を比べると問題点が見えてくる。" },
    { q: "What gift should Ms. Reyes receive?", choices: ["A discount coupon","Extra ear tips","Free express shipping","A charging case cover"], answer: 3, qtype: "detail", cross: true, evidence: [0,1],
      s1: "Reyes さんが受け取れる特典を問う問題。", s2: "メールで予約特典について問い合わせている。プレスリリースに Customers who preorder will receive a free cover for the charging case とある。", s3: "(D) が正解。", point: "the gift that comes with preorders → 文書1で具体的に何かを確認する。" }
  ],
  vocab: [["exclusively","独占的に、〜限定で"],["preorder","予約注文（する）"],["run out","尽きる"],["partway through","途中で"],["confirm","確認する"]]
},
{
  id: "D008", kind: "double", title: "料理教室の申込み", level: 2, targetSec: 300,
  passages: [
    { label: "Web page", title: "Harbor Kitchen Cooking Studio — November Classes",
      table: { head: ["Class","Date","Instructor","Fee"], rows: [
        ["Knife Skills Basics","Saturday, November 4","Paulo Silva","$40"],
        ["Thai Curries","Saturday, November 11","Nina Park","$55"],
        ["Fresh Pasta","Saturday, November 18","Paulo Silva","$50"],
        ["Holiday Desserts","Saturday, November 25","Emma Clarke","$60"]
      ] },
      paras: ["All classes run from 10:00 A.M. to 1:00 P.M., and the cost of ingredients is included. Studio members receive 15% off all class fees. Cancellations made at least 72 hours before a class are eligible for a full refund."] },
    { label: "E-mail", head: [["To","info@harborkitchen.com"],["From","Jordan Lee"],["Date","November 9"],["Subject","Class registration"]],
      paras: [
        "Hello,",
        "I took Mr. Silva's class last Saturday and enjoyed it very much. I learned techniques I can use every day.",
        "I would like to sign up for his other class this month for myself and my sister. She cannot eat eggs, however. Would it be possible to adjust the recipe so that she can join us?",
        "I am a studio member, so please apply the member discount to my fee.",
        "Thanks,\nJordan Lee"
      ] }
  ],
  questions: [
    { q: "What is true about all of the classes?", choices: ["They are taught by the same instructor.","They include the cost of ingredients.","They are held in the evening.","They require advance payment."], answer: 1, qtype: "detail", cross: false, evidence: [0],
      s1: "すべてのクラスに共通することを問う問題。", s2: "All classes ... the cost of ingredients is included とある。", s3: "(B) が正解。(A) 講師は3人、(C) 午前10時から。", point: "All ~ の注記は「全部に共通」問題の根拠。" },
    { q: "Which class did Mr. Lee most likely take?", choices: ["Thai Curries","Fresh Pasta","Knife Skills Basics","Holiday Desserts"], answer: 2, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Lee さんが受けたクラスを推測する問題。", s2: "メール（11月9日）で I took Mr. Silva's class last Saturday とある。last Saturday は11月4日で、表では11月4日は Paulo Silva の Knife Skills Basics。", s3: "(C) が正解。", point: "「先週の土曜日」と講師名の2つの条件で表を絞り込む。" },
    { q: "Which class does Mr. Lee want to attend next?", choices: ["Thai Curries","Fresh Pasta","Knife Skills Basics","Holiday Desserts"], answer: 1, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Lee さんが次に受けたいクラスを推測する問題。", s2: "his other class this month（Silva さんの今月のもう1つのクラス）とある。表で Silva さんのもう1つのクラスは11月18日の Fresh Pasta。", s3: "(B) が正解。", point: "his other class のような表現は、表の中で同じ人物の別の行を探すサイン。" },
    { q: "What does Mr. Lee ask the studio to do?", choices: ["Change a recipe for a dietary need","Move a class to a later time","Refund a class fee","Send him a list of ingredients"], answer: 0, qtype: "detail", cross: false, evidence: [1],
      s1: "Lee さんの依頼内容を問う問題。", s2: "She cannot eat eggs ... Would it be possible to adjust the recipe so that she can join us? とある。", s3: "卵が食べられないという食事上の制限に合わせてレシピの変更を頼んでいるので (A) が正解。", point: "cannot eat ~ → dietary need / restriction は言い換えの定番。" },
    { q: "How much will Mr. Lee most likely pay for his own place in the class?", choices: ["$40.00","$34.00","$50.00","$42.50"], answer: 3, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Lee さん自身の受講料を推測する問題。", s2: "希望のクラスは Fresh Pasta（$50）。Lee さんは会員で、ウェブページに Studio members receive 15% off とある。", s3: "$50 × 0.85 = $42.50。(D) が正解。", point: "「どのクラスか（クロス）」→「割引の条件（クロス）」→ 計算、と段階を踏む問題。前の設問の答えを利用できる。" }
  ],
  vocab: [["eligible for ~","〜の対象となる"],["sign up for ~","〜に申し込む"],["adjust","調整する"],["dietary","食事の"],["apply","適用する"]]
},
{
  id: "D009", kind: "double", title: "新しい通勤鉄道の開業", level: 2, targetSec: 300,
  passages: [
    { label: "Article", title: "Coastal Times — May 5\nGreenway Line to Open Next Month",
      paras: [
        "The Greenway Line, a new commuter rail line connecting Westport with Central Terminal downtown, will open on June 15. Trains will run every 12 minutes during rush hours and every 20 minutes at other times. The trip will take 25 minutes, compared with about 50 minutes by bus.",
        "To encourage residents to try the service, rides will be free on weekends during the first month of operation.",
        "However, the Harbor Street station, one of the line's six stations, will not open until September because of construction delays. Trains will pass through the station without stopping until then."
      ] },
    { label: "Letter to the editor", head: [["Date","June 30"]],
      paras: [
        "To the Editor:",
        "I live near Harbor Street and had been looking forward to the opening of the Greenway Line. Unfortunately, because my station is not yet in service, I still have to take the bus downtown, which takes nearly an hour each way.",
        "I appreciate the city's effort to attract riders with free weekend rides. However, residents like me have not been able to benefit from the offer. I hope the city will consider offering the same promotion to our neighborhood once our station opens.",
        "Mei Lin"
      ] }
  ],
  questions: [
    { q: "What is the article mainly about?", choices: ["A bus route that is being discontinued","Changes to downtown parking rules","The opening of a new transportation service","A plan to build a new bus terminal"], answer: 2, qtype: "purpose", cross: false, evidence: [0],
      s1: "記事の主題を問う問題。", s2: "見出しと第1文で新しい通勤鉄道 Greenway Line が6月15日に開業すると伝えている。", s3: "commuter rail line を transportation service と言い換えた (C) が正解。", point: "記事の主題は見出しと第1段落でほぼ決まる。" },
    { q: "According to the article, how long will a trip on the Greenway Line take?", choices: ["25 minutes","12 minutes","20 minutes","50 minutes"], answer: 0, qtype: "detail", cross: false, evidence: [0],
      s1: "Greenway Line の所要時間を問う問題。", s2: "The trip will take 25 minutes とある。", s3: "(A) が正解。12分・20分は運行間隔、50分はバスの所要時間。", point: "数字が多い文では、何の数字かをセットで読む（間隔・所要時間・比較対象）。" },
    { q: "Why does Ms. Lin still take the bus?", choices: ["She works on weekends.","The trains are too crowded.","Train tickets are too expensive.","Work on her local station has been delayed."], answer: 3, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Lin さんがまだバスを使っている理由を問う問題。", s2: "手紙で Harbor Street の近くに住み my station is not yet in service と述べている。記事では Harbor Street station は construction delays のため9月まで開業しないとある。", s3: "(D) が正解。", point: "手紙の my station を、記事の Harbor Street station と結びつけるのがポイント。" },
    { q: "When will Ms. Lin most likely begin using the Greenway Line?", choices: ["In June","In September","In July","In December"], answer: 1, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Lin さんが Greenway Line を使い始める時期を推測する問題。", s2: "Lin さんの最寄りは Harbor Street 駅で、記事によると同駅は9月に開業する。", s3: "(B) が正解。", point: "前の設問で特定した情報（最寄り駅）を次の設問でも使う。" },
    { q: "What does Ms. Lin request?", choices: ["That bus fares be reduced","That more trains run on weekends","That a new station be built","That a promotional offer be repeated for her area"], answer: 3, qtype: "detail", cross: false, evidence: [1],
      s1: "Lin さんの要望を問う問題。", s2: "I hope the city will consider offering the same promotion to our neighborhood once our station opens とある。", s3: "無料乗車キャンペーンを自分の地域にも実施してほしいという要望なので (D) が正解。", point: "I hope ~ / I would like ~ の後に要望が来る。" }
  ],
  vocab: [["commuter","通勤者（用の）"],["encourage","促す"],["in service","運行中で、使用中で"],["benefit from ~","〜の恩恵を受ける"],["promotion","販売促進（キャンペーン）"]]
},
{
  id: "D010", kind: "double", title: "印刷会社の請求書", level: 3, targetSec: 300,
  passages: [
    { label: "Invoice", title: "Rapid Print Co. — Invoice #4471\nDate: August 3　Customer: Greenfield Dental Clinic",
      table: { head: ["Item","Qty","Unit price","Amount"], rows: [
        ["Business cards (premium paper)","500","$0.10","$50.00"],
        ["Appointment reminder cards","1,000","$0.08","$80.00"],
        ["Clinic brochure (color, folded)","300","$0.60","$180.00"],
        ["Brochure design fee","1","$75.00","$75.00"],
        ["Total","","","$385.00"]
      ] },
      paras: ["Payment is due by September 2. Customers who pay within 10 days of the invoice date will receive a 5% discount. Questions: billing@rapidprint.com"] },
    { label: "E-mail", head: [["To","billing@rapidprint.com"],["From","Dr. Ana Torres"],["Date","August 6"],["Subject","Invoice #4471"]],
      paras: [
        "Hello,",
        "Thank you for the quick delivery of our printed materials. However, I found two problems with the invoice.",
        "First, we ordered 200 brochures, not 300, and only 200 were in the boxes we received. Second, our receptionist designed the brochure herself and sent you the finished file, so there should be no design charge.",
        "Please send us a corrected invoice. We would like to pay by the end of this week.",
        "Ana Torres"
      ] }
  ],
  questions: [
    { q: "Which item did Greenfield Dental Clinic order in the largest quantity?", choices: ["Business cards","Appointment reminder cards","Brochures","Envelopes"], answer: 1, qtype: "detail", cross: false, evidence: [0],
      s1: "最も多く注文した品目を問う問題。", s2: "請求書の Qty 欄で Appointment reminder cards が1,000枚と最多。", s3: "(B) が正解。", point: "表問題は「どの列を見るか」を設問から決めてから表を見る。" },
    { q: "What is suggested about the invoice?", choices: ["It lists more brochures than were delivered.","It was sent to the wrong clinic.","It has already been paid.","It does not include a due date."], answer: 0, qtype: "inference", cross: true, evidence: [0,1],
      s1: "請求書について推測できることを問う問題。", s2: "請求書ではパンフレット300部。メールでは we ordered 200 brochures ... only 200 were in the boxes とある。", s3: "実際より多い部数が記載されているので (A) が正解。", point: "請求書・注文書とメールの数字の食い違いを探すのは定番のクロス問題。" },
    { q: "Why does Dr. Torres object to one of the charges?", choices: ["The price was higher than quoted.","The items arrived late.","Her clinic prepared the design itself.","The paper quality was poor."], answer: 2, qtype: "detail", cross: false, evidence: [1],
      s1: "Torres さんが料金の1つに異議を唱える理由を問う問題。", s2: "our receptionist designed the brochure herself ... so there should be no design charge とある。", s3: "(C) が正解。", point: "so there should be ~ の前に理由が書かれている。" },
    { q: "What should the corrected total be before any discount?", choices: ["$310.00","$325.00","$265.00","$250.00"], answer: 3, qtype: "inference", cross: true, evidence: [0,1],
      s1: "訂正後の合計金額（割引前）を問う問題。", s2: "パンフレットは300部→200部で $0.60 × 100 = $60 減る。デザイン料 $75 も不要。", s3: "$385 − $60 − $75 = $250。(D) が正解。", point: "Part 7 でも簡単な計算問題が出る。単価×数量を確認して落ち着いて計算する。" },
    { q: "What will the clinic most likely receive if it pays this week?", choices: ["Free delivery","A 5% discount","Extra business cards","A refund of the design fee only"], answer: 1, qtype: "inference", cross: true, evidence: [0,1],
      s1: "今週中に支払った場合に受けられるものを推測する問題。", s2: "請求書は8月3日付で、10日以内の支払いで5%割引。メール（8月6日）で今週末までに支払いたいと述べている。", s3: "10日以内に支払うことになるので (B) が正解。", point: "「いつ払うか（文書2）」と「割引の条件（文書1）」を組み合わせる。" }
  ],
  vocab: [["invoice","請求書"],["due","支払期限で"],["brochure","パンフレット"],["object to ~","〜に異議を唱える"],["corrected","訂正された"]]
},
{
  id: "T006", kind: "triple", title: "ホテルのイベント担当者採用", level: 3, targetSec: 360,
  passages: [
    { label: "Job posting", title: "Lindale Hotel — Event Coordinator",
      paras: [
        "The Lindale Hotel is looking for an Event Coordinator to plan and manage conferences, weddings, and banquets held at the hotel.",
        "Requirements:\n• At least three years of experience in event planning\n• Strong organizational skills\n• Availability to work some evenings and weekends\n• Fluency in Spanish is preferred",
        "The position begins on September 1. Applications must be submitted through our careers page by July 15."
      ] },
    { label: "E-mail", head: [["To","Omar Haddad"],["From","Rachel Kim, Human Resources"],["Date","July 20"],["Subject","Interview invitation"]],
      paras: [
        "Dear Mr. Haddad,",
        "Thank you for applying for the Event Coordinator position. We would like to invite you for an interview. Interviews will be held at the hotel on July 27 and 28.",
        "You will first meet with our Events Manager, Tom Ruiz, and then take a short tour of our banquet facilities. Please bring a portfolio of events you have organized.",
        "Kindly let me know which day you prefer.",
        "Rachel Kim"
      ] },
    { label: "E-mail", head: [["To","Rachel Kim"],["From","Omar Haddad"],["Date","July 21"],["Subject","RE: Interview invitation"]],
      paras: [
        "Dear Ms. Kim,",
        "Thank you for the invitation. I would prefer July 28, as I will be managing a wedding reception for my current employer, the Bayview Conference Center, on July 27. I have worked there for four years.",
        "I will bring photos and plans from several events, including a trade show for 2,000 guests. As I grew up in Mexico City, I would also be glad to assist your Spanish-speaking guests.",
        "One more thing: my current contract requires me to give four weeks' notice. Would it be possible to start on September 15 instead?",
        "Best regards,\nOmar Haddad"
      ] }
  ],
  questions: [
    { q: "What is indicated about the position?", choices: ["It is a part-time job.","It is based at a conference center.","It may involve weekend work.","It requires a university degree."], answer: 2, qtype: "detail", cross: false, evidence: [0],
      s1: "職について言えることを問う問題。", s2: "Requirements に Availability to work some evenings and weekends とある。", s3: "(C) が正解。", point: "Requirements の箇条書きは detail / NOT 問題の宝庫。" },
    { q: "What will Mr. Haddad do first on the day of his interview?", choices: ["Meet with Mr. Ruiz","Tour the banquet facilities","Submit an application form","Speak with Ms. Kim"], answer: 0, qtype: "detail", cross: false, evidence: [1],
      s1: "面接当日に最初にすることを問う問題。", s2: "You will first meet with our Events Manager, Tom Ruiz, and then take a short tour とある。", s3: "(A) が正解。", point: "first / then / after that など順序を示す語に注目。" },
    { q: "What is suggested about Mr. Haddad?", choices: ["He applied after the deadline.","He has worked at the Lindale Hotel before.","He plans to move to Mexico City.","He meets the experience requirement."], answer: 3, qtype: "inference", cross: true, evidence: [0,2],
      s1: "Haddad さんについて推測できることを問う問題。", s2: "求人の条件は At least three years of experience。Haddad さんは現在の職場で4年間働いており、イベントを運営している。", s3: "経験年数の条件を満たしているので (D) が正解。", point: "応募者の経歴（文書3）× 応募条件（文書1）は採用系の定番クロス問題。" },
    { q: "What is NOT mentioned in Mr. Haddad's e-mail?", choices: ["The reason he cannot come on July 27","Materials he will bring","His salary expectations","A request about his start date"], answer: 2, qtype: "not", cross: false, evidence: [2],
      s1: "Haddad さんのメールに書かれていないものを選ぶNOT問題。", s2: "(A) 27日は結婚披露宴の担当、(B) 写真や企画書、(D) 9月15日開始の希望はメールにある。", s3: "給与の希望は書かれていないので (C) が正解。", point: "トリプルのNOT問題も、対象の文書（ここでは文書3）だけを丁寧に照合すればよい。" },
    { q: "How does Mr. Haddad's request differ from the job posting?", choices: ["He wants to work only on weekdays.","He would like to begin two weeks later than planned.","He prefers to interview by phone.","He wants a different job title."], answer: 1, qtype: "inference", cross: true, evidence: [0,2],
      s1: "Haddad さんの希望が求人とどう違うかを問う問題。", s2: "求人では The position begins on September 1。Haddad さんは start on September 15 を希望している。", s3: "2週間遅い開始を希望しているので (B) が正解。", point: "日付の差を計算して「2週間後」などに言い換えた選択肢を選ぶ。" }
  ],
  vocab: [["banquet","宴会"],["organizational","組織力の"],["fluency","流暢さ"],["portfolio","作品集、実績集"],["give notice","退職の通知をする"]]
},
{
  id: "T007", kind: "triple", title: "家具店のセールと返品", level: 2, targetSec: 360,
  passages: [
    { label: "Advertisement", title: "Oakridge Home Furnishings — Summer Sale, July 1–14",
      paras: [
        "• 20% off all sofas and dining tables\n• 30% off all outdoor furniture\n• Free delivery on purchases over $500 within 30 km of the store",
        "Please note: Sale items cannot be returned for a refund, but they may be exchanged within 14 days of delivery."
      ] },
    { label: "Receipt", title: "Oakridge Home Furnishings — Receipt\nDate: July 9　Customer: Ben Walsh",
      table: { head: ["Item","Price","Discount","Amount"], rows: [
        ["Patio set (table + 4 chairs)","$900.00","−$270.00","$630.00"],
        ["Floor lamp","$80.00","—","$80.00"],
        ["Delivery","","","$0.00"],
        ["Total","","","$710.00"]
      ] },
      paras: ["Scheduled delivery: July 12"] },
    { label: "Customer review", title: "Ben Walsh — posted July 20 ★★★☆☆",
      paras: [
        "My order was delivered on the scheduled day, and the delivery crew was very polite. Unfortunately, one of the chairs had a crack in its leg.",
        "When I called the store, they offered to exchange the chair, but the replacement will not arrive until mid-August. I asked for my money back instead, but I was told that this was not possible.",
        "On a positive note, the floor lamp looks wonderful in our living room."
      ] }
  ],
  questions: [
    { q: "What is indicated about the sale?", choices: ["Discounts vary depending on the type of item.","It lasts for one month.","All items can be returned for a refund.","Delivery is free for all customers."], answer: 0, qtype: "detail", cross: false, evidence: [0],
      s1: "セールについて言えることを問う問題。", s2: "ソファとダイニングテーブルは20%引き、アウトドア家具は30%引きとある。", s3: "商品の種類によって割引率が異なるので (A) が正解。", point: "広告の箇条書きを比べて「違い」に気づけるかを問う問題。" },
    { q: "What is suggested about the patio set?", choices: ["It was sold at full price.","It was delivered separately.","It is classified as outdoor furniture.","It was a display model."], answer: 2, qtype: "inference", cross: true, evidence: [0,1],
      s1: "パティオセットについて推測できることを問う問題。", s2: "レシートで $900 から $270 引き＝30%引き。広告で30%引きなのは outdoor furniture。", s3: "(C) が正解。", point: "割引額 ÷ 定価で割引率を出し、広告の条件と照合する。" },
    { q: "Why was Mr. Walsh not charged for delivery?", choices: ["He used a coupon.","He is a store member.","He picked up the items himself.","His purchase exceeded a certain amount."], answer: 3, qtype: "inference", cross: true, evidence: [0,1],
      s1: "配送料がかからなかった理由を推測する問題。", s2: "広告に Free delivery on purchases over $500、レシートの合計は $710。", s3: "購入額が$500を超えていたので (D) が正解。", point: "「〜ドル以上で送料無料」はTOEIC頻出の条件。レシートの金額と照合。" },
    { q: "Why was Mr. Walsh's request for a refund refused?", choices: ["He reported the problem too late.","He bought the item during a sale.","He lost his receipt.","The chair was not damaged."], answer: 1, qtype: "inference", cross: true, evidence: [0,1,2],
      s1: "返金を断られた理由を推測する問題。", s2: "レビューで返金を求めたが断られたとある。レシートの日付7月9日はセール期間（7月1〜14日）中で、広告に Sale items cannot be returned for a refund とある。", s3: "セール品だったため返金できないので (B) が正解。", point: "トリプルでは「購入日（文書2）→ セール期間（文書1）→ 規則（文書1）→ 出来事（文書3）」と3文書をたどる。" },
    { q: "What does Mr. Walsh say about the floor lamp?", choices: ["It arrived late.","It was the wrong color.","It was more expensive than expected.","He is pleased with it."], answer: 3, qtype: "detail", cross: false, evidence: [2],
      s1: "フロアランプについての Walsh さんの意見を問う問題。", s2: "On a positive note, the floor lamp looks wonderful とある。", s3: "(D) が正解。", point: "On a positive note（良い点としては）は肯定的な内容が続く合図。" }
  ],
  vocab: [["outdoor furniture","屋外用家具"],["exchange","交換する"],["crew","作業班"],["replacement","交換品"],["on a positive note","良い点としては"]]
},
{
  id: "T008", kind: "triple", title: "アパートの部屋探し", level: 3, targetSec: 360,
  passages: [
    { label: "Web page", title: "Maple Court Apartments — Available Units",
      table: { head: ["Unit","Bedrooms","Monthly rent","Available from"], rows: [
        ["2A","1","$1,150","Now"],
        ["3C","2","$1,480","October 1"],
        ["4B","2","$1,620 (with balcony)","November 1"],
        ["5D","3","$1,950","October 15"]
      ] },
      paras: ["Pets are permitted only in units on the second and third floors. A parking space can be rented for $75 per month. Please contact the leasing office to arrange a viewing."] },
    { label: "E-mail", head: [["To","Maple Court Leasing Office"],["From","Hana Sato"],["Date","September 3"],["Subject","Apartment inquiry"]],
      paras: [
        "Hello,",
        "I am relocating to the area for a new job that starts on October 6, and I am looking for a two-bedroom apartment. My budget is $1,500 per month at most, including parking. I also have a small dog.",
        "I saw one unit on your Web site that seems to meet my needs. Would it be possible to see it this week?",
        "Hana Sato"
      ] },
    { label: "E-mail", head: [["To","Hana Sato"],["From","Carl Diaz, Leasing Agent"],["Date","September 4"],["Subject","RE: Apartment inquiry"]],
      paras: [
        "Dear Ms. Sato,",
        "I have scheduled a viewing of the unit for Thursday, September 6, at 5:30 P.M. Please note that the unit will be repainted before the new tenant moves in.",
        "Regarding parking, all of our spaces are currently rented. One may become available in November. Until then, free street parking is available on Elm Road.",
        "Carl Diaz"
      ] }
  ],
  questions: [
    { q: "What is true about Maple Court Apartments?", choices: ["All units have a balcony.","Pets are allowed on every floor.","Parking costs an additional fee.","Rent includes electricity."], answer: 2, qtype: "detail", cross: false, evidence: [0],
      s1: "Maple Court について正しいことを問う問題。", s2: "A parking space can be rented for $75 per month とある。", s3: "(C) が正解。(B) ペットは2・3階のみ。", point: "only がついた条件（2・3階のみ）は、選択肢で every / all にすり替えられやすい。" },
    { q: "Which unit is Ms. Sato most likely interested in?", choices: ["2A","3C","4B","5D"], answer: 1, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Sato さんが関心を持っている部屋を推測する問題。", s2: "条件は「2寝室」「月$1,500以下」「犬可（2・3階）」「10月6日の仕事開始に間に合う」。3C は3階・2寝室・$1,480・10月1日入居可。", s3: "すべての条件を満たすのは3Cなので (B) が正解。", point: "条件を表にチェックしていく問題。条件は文書2から、データは文書1から集める。" },
    { q: "Why would Unit 5D NOT be suitable for Ms. Sato?", choices: ["It has only one bedroom.","It is not available until December.","It is too small for her family.","Its rent is above her budget."], answer: 3, qtype: "inference", cross: true, evidence: [0,1],
      s1: "5D が Sato さんに合わない理由を推測する問題。", s2: "5D の家賃は $1,950、Sato さんの予算は最大 $1,500。", s3: "(D) が正解。なお5Dは5階なのでペットも不可で、二重に条件に合わない。", point: "NOT suitable の理由を問う問題は、相手の条件（予算・広さ・時期・ペット）を1つずつ表に当てはめて確認する。" },
    { q: "What does Mr. Diaz say about parking?", choices: ["No spaces are available at the moment.","Parking is free for new tenants.","A space has been reserved for Ms. Sato.","Street parking is not allowed."], answer: 0, qtype: "detail", cross: false, evidence: [2],
      s1: "Diaz さんが駐車場について述べていることを問う問題。", s2: "all of our spaces are currently rented とある。", s3: "(A) が正解。", point: "currently rented ＝ no spaces available の言い換え。" },
    { q: "What will Ms. Sato's monthly housing cost most likely be when she first moves in?", choices: ["$1,555","$1,500","$1,480","$1,620"], answer: 2, qtype: "inference", cross: true, evidence: [0,1,2],
      s1: "入居当初の毎月の住居費を推測する問題。", s2: "3C の家賃は $1,480。駐車場（$75）は空きがなく、11月までは無料の路上駐車を使うことになる。", s3: "当初は家賃のみの $1,480 となるので (C) が正解。", point: "3文書すべてを使う最難関タイプ。「部屋の特定」→「家賃」→「駐車場の状況」と順に確定させる。" }
  ],
  vocab: [["relocate","引っ越す、転居する"],["at most","多くても"],["viewing","内見"],["tenant","入居者"],["leasing office","賃貸管理事務所"]]
},
{
  id: "T009", kind: "triple", title: "資源ごみ回収の新スケジュール", level: 3, targetSec: 360,
  passages: [
    { label: "Notice", title: "City of Elmwood — New Recycling Schedule",
      paras: [
        "Starting April 1, Elmwood will introduce a new recycling schedule. Glass will now be collected separately from paper and plastic, once a month.",
        "Residents should place their recycling bins at the curb by 7:00 A.M. on their collection day. Bins placed outside after 7:00 A.M. will not be emptied until the next scheduled collection.",
        "Collection days for each zone are shown in the table below. Printed copies of the schedule are available at City Hall."
      ] },
    { label: "Schedule", title: "Recycling Collection by Zone",
      table: { head: ["Zone","Paper & Plastic","Glass"], rows: [
        ["North","Every Monday","1st Wednesday of the month"],
        ["South","Every Tuesday","2nd Wednesday of the month"],
        ["East","Every Thursday","3rd Wednesday of the month"],
        ["West","Every Friday","4th Wednesday of the month"]
      ] } },
    { label: "E-mail", head: [["To","Elmwood Public Works"],["From","Grant Fischer"],["Date","Thursday, April 10"],["Subject","Glass collection"]],
      paras: [
        "To whom it may concern:",
        "Yesterday, Wednesday, April 9, I put my glass recycling out at 6:30 A.M., but it was not collected. My paper and plastic were picked up this morning as usual, so I don't understand what went wrong.",
        "I don't use the Internet very often. Could you mail me a paper copy of the new schedule? My address is 52 Elm Street.",
        "Grant Fischer"
      ] }
  ],
  questions: [
    { q: "What is the purpose of the notice?", choices: ["To announce a new recycling center","To request volunteers","To report the results of a survey","To explain changes to a collection service"], answer: 3, qtype: "purpose", cross: false, evidence: [0],
      s1: "お知らせの目的を問う問題。", s2: "4月1日から新しいリサイクル回収スケジュールを導入し、ガラスを別回収にすると伝えている。", s3: "(D) が正解。", point: "Starting ~, ... will introduce a new ~ は「変更の説明」が目的。" },
    { q: "What are residents instructed to do?", choices: ["Put out their bins by a certain time","Wash all glass bottles","Register online","Buy new recycling bins"], answer: 0, qtype: "detail", cross: false, evidence: [0],
      s1: "住民への指示を問う問題。", s2: "Residents should place their recycling bins at the curb by 7:00 A.M. とある。", s3: "(A) が正解。", point: "should / must / are asked to の後は指示内容。" },
    { q: "In which zone does Mr. Fischer most likely live?", choices: ["North","South","East","West"], answer: 2, qtype: "inference", cross: true, evidence: [1,2],
      s1: "Fischer さんの住むゾーンを推測する問題。", s2: "メールは4月10日（木）付で、紙とプラスチックは this morning（木曜）に回収されたとある。表で紙とプラスチックが木曜なのは East。", s3: "(C) が正解。", point: "this morning ＝ メールの日付の曜日。日付と曜日を表に当てはめる。" },
    { q: "Why was Mr. Fischer's glass not collected?", choices: ["He put it out after 7:00 A.M.","He put it out on another zone's collection day.","He used the wrong type of bin.","The collection truck broke down."], answer: 1, qtype: "inference", cross: true, evidence: [0,1,2],
      s1: "ガラスが回収されなかった理由を推測する問題。", s2: "4月の水曜日は2日・9日・16日…なので、4月9日は第2水曜日＝South のガラス回収日。East の回収日は第3水曜日。出したのは6時30分なので時刻は問題ない。", s3: "別のゾーンの回収日に出してしまったので (B) が正解。", point: "「第○水曜日」を日付に変換するのはトリプル頻出の計算。(A) の時刻のひっかけにも注意。" },
    { q: "When will Mr. Fischer's glass most likely be collected?", choices: ["April 11","April 14","April 16","April 23"], answer: 2, qtype: "inference", cross: true, evidence: [1,2],
      s1: "ガラスが次に回収される日を推測する問題。", s2: "East のガラス回収は第3水曜日。4月9日が第2水曜日なので、第3水曜日は4月16日。", s3: "(C) が正解。", point: "前の設問の答え（East・日付計算）を使って次の設問を解く。" }
  ],
  vocab: [["curb","（歩道の）縁石"],["empty","空にする"],["collection","回収"],["zone","地区"],["to whom it may concern","ご担当者様"]]
},
{
  id: "T010", kind: "triple", title: "プレゼン研修の申込み", level: 2, targetSec: 360,
  passages: [
    { label: "Flyer", title: "Clearpoint Business Academy — Presentation Skills Workshop",
      paras: [
        "Session 1 (Basic): Saturday, October 5\nSession 2 (Advanced): Saturday, October 12\nBoth sessions: 9:00 A.M.–4:00 P.M., Room 401, Clearpoint Downtown Center",
        "Fee: $180 per session, or $320 for both sessions.",
        "Participants in the Advanced session must have completed the Basic session or have equivalent experience. Participants in the Advanced session must bring a laptop computer."
      ] },
    { label: "Registration form", title: "Registration Form",
      paras: [
        "Name: Victoria Chen\nCompany: Delta Analytics\nSession(s): Advanced only\nPayment method: Invoice to company",
        "Comments: I completed a similar course at my previous company last year. Unfortunately, I will not be able to bring a laptop."
      ] },
    { label: "E-mail", head: [["To","Victoria Chen"],["From","Leo Grant, Program Coordinator"],["Date","September 28"],["Subject","Your registration"]],
      paras: [
        "Dear Ms. Chen,",
        "Thank you for registering. We have reviewed your comments, and your previous course will be accepted as equivalent experience.",
        "We can lend you a laptop for the day for a fee of $15. Please let me know if you would like to use this service.",
        "Also, please note that because of elevator maintenance on the upper floors, your session will be held in Room 210 instead.",
        "Leo Grant"
      ] }
  ],
  questions: [
    { q: "What is indicated about the workshop?", choices: ["It is held online.","Participants pay less if they take both sessions.","It is offered only to Clearpoint employees.","Lunch is provided."], answer: 1, qtype: "detail", cross: false, evidence: [0],
      s1: "ワークショップについて言えることを問う問題。", s2: "Fee: $180 per session, or $320 for both sessions とある。", s3: "2回分なら $360 のところ $320 になるので (B) が正解。", point: "料金表記から「セット割引」を読み取る問題。" },
    { q: "Why was Ms. Chen allowed to skip the Basic session?", choices: ["She had taken a comparable course.","She is an instructor at the academy.","The Basic session was full.","Her company paid an extra fee."], answer: 0, qtype: "inference", cross: true, evidence: [0,1,2],
      s1: "Chen さんが基礎編を受けずに済んだ理由を問う問題。", s2: "チラシに Advanced は Basic 修了 or equivalent experience が条件とある。申込書に以前の会社で同様の講座を受けたとあり、メールで accepted as equivalent experience と認められている。", s3: "(A) が正解。similar → comparable の言い換え。", point: "条件（文書1）→ 本人の申告（文書2）→ 承認（文書3）の3段階。" },
    { q: "What problem does Ms. Chen mention?", choices: ["She cannot attend on October 12.","Her company will not pay the fee.","She does not know the location.","She cannot meet one of the session's requirements."], answer: 3, qtype: "inference", cross: true, evidence: [0,1],
      s1: "Chen さんが述べている問題を問う問題。", s2: "申込書に I will not be able to bring a laptop とあり、チラシでは Advanced の参加者は must bring a laptop computer。", s3: "条件の1つを満たせないので (D) が正解。", point: "本人は「問題」と書いていなくても、規則と照らすと問題になることを見抜く。" },
    { q: "What does Mr. Grant offer to do?", choices: ["Reduce the session fee","Move Ms. Chen to a later session","Provide a device for a charge","Send the course materials in advance"], answer: 2, qtype: "detail", cross: false, evidence: [2],
      s1: "Grant さんが申し出ていることを問う問題。", s2: "We can lend you a laptop for the day for a fee of $15. とある。", s3: "laptop を device、fee を charge と言い換えた (C) が正解。", point: "laptop → device、fee → charge。具体→抽象の言い換えはTOEICの基本。" },
    { q: "Where will Ms. Chen's session most likely take place?", choices: ["In Room 401","In Room 210","At Delta Analytics","At a hotel"], answer: 1, qtype: "inference", cross: true, evidence: [0,2],
      s1: "Chen さんのセッションの会場を問う問題。", s2: "チラシでは Room 401 だが、メールで your session will be held in Room 210 instead と変更が伝えられている。", s3: "(B) が正解。(A) は変更前の部屋でひっかけ。", point: "トリプルの文書3は「変更のお知らせ」になりやすい。文書1の情報が上書きされていないか必ず確認。" }
  ],
  vocab: [["equivalent","同等の"],["comparable","同程度の"],["lend","貸す"],["maintenance","保守点検"],["instead","代わりに"]]
}
];
