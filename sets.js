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
  "id": "D001",
  "kind": "double",
  "title": "社内研修のランチ注文",
  "level": 1,
  "targetSec": 300,
  "passages": [
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "orders@greenleafcatering.com"
     ],
     [
      "From",
      "Mariko Hayes <mhayes@quantrixsolutions.com>"
     ],
     [
      "Date",
      "April 3"
     ],
     [
      "Subject",
      "Lunch order for April 17"
     ]
    ],
    "paras": [
     "Hello,",
     "I would like to place a lunch order for a training session that Quantrix Solutions is holding on Thursday, April 17. We expect 24 participants. Based on your online menu, we would like the Garden Box for 18 people and the Classic Sandwich Box for the remaining 6.",
     "Several of our attendees have mentioned that they cannot eat nuts, so please make sure none of the items contain them. Also, the session will be held in our Fairview Avenue office rather than our main building downtown, so please deliver the food there by 11:45 A.M.",
     "Finally, could you confirm whether your delivery fee applies to orders of this size? Your Web site mentions free delivery for large orders, but I was not sure of the exact conditions.",
     "Best regards,\nMariko Hayes, Office Coordinator"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Mariko Hayes <mhayes@quantrixsolutions.com>"
     ],
     [
      "From",
      "Daniel Ortiz <dortiz@greenleafcatering.com>"
     ],
     [
      "Date",
      "April 4"
     ],
     [
      "Subject",
      "RE: Lunch order for April 17"
     ]
    ],
    "paras": [
     "Dear Ms. Hayes,",
     "Thank you for your order. I am happy to confirm everything you requested. Our Garden Box usually comes with a small bag of roasted almonds, but in light of your request we will replace it with a fresh fruit cup at no additional cost.",
     "Regarding delivery, there is no charge for orders of 20 or more boxes within the city limits. Your order qualifies. Please note that because our kitchen is closed for equipment maintenance on the morning of April 17, your food will be prepared at our Riverside location instead. This will not affect the delivery time.",
     "Payment can be made by credit card upon delivery or by invoice. If you would prefer an invoice, please let me know by April 10.",
     "Sincerely,\nDaniel Ortiz, Customer Service Manager"
    ]
   }
  ],
  "questions": [
   {
    "q": "Why did Ms. Hayes write the first e-mail?",
    "choices": [
     "To place an order for an event",
     "To complain about a late delivery",
     "To request a printed menu",
     "To reschedule a training session"
    ],
    "answer": 0,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "1通目のメールを書いた目的を問う問題。",
    "s2": "第1段落冒頭 I would like to place a lunch order for a training session で、研修用のランチを注文したいと述べている。",
    "s3": "training session を an event と言い換えた (A) が正解。",
    "point": "目的を問う設問の根拠は、ほぼ必ず冒頭の1〜2文にある。I would like to / I am writing to を見つけたら即チェック。"
   },
   {
    "q": "Where will the food be delivered?",
    "choices": [
     "To Greenleaf Catering's Riverside location",
     "To Quantrix Solutions' downtown building",
     "To Quantrix Solutions' Fairview Avenue office",
     "To a hotel near the city limits"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "配達先を問う問題。",
    "s2": "1通目第2段落に the session will be held in our Fairview Avenue office rather than our main building downtown, so please deliver the food there とある。",
    "s3": "(C) が正解。(A) Riverside は調理場所、(B) downtown はいつもの本社で配達先ではない。",
    "point": "rather than（〜ではなく）の前後はひっかけ選択肢の材料になりやすい。どちらが「正」かを必ず確認。"
   },
   {
    "q": "What is suggested about the Garden Box?",
    "choices": [
     "It is the most popular item on the menu.",
     "It normally contains an ingredient some attendees cannot eat.",
     "It costs more than the Classic Sandwich Box.",
     "It is available only for large orders."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Garden Box について推測できることを問う問題。",
    "s2": "2通目で Garden Box usually comes with a small bag of roasted almonds とあり、1通目では several of our attendees ... cannot eat nuts と述べている。",
    "s3": "アーモンド＝ナッツ。2文書を合わせると「通常は一部の参加者が食べられない食材が入っている」とわかるので (B) が正解。",
    "point": "almonds → nuts のように、具体例と上位語の言い換えで2文書がつながるのは典型パターン。"
   },
   {
    "q": "Why will Ms. Hayes not have to pay a delivery fee?",
    "choices": [
     "Her company has an account with Greenleaf.",
     "She ordered more than a week in advance.",
     "She will pay by credit card.",
     "Her order meets a minimum quantity."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "配達料が不要な理由を問う問題。",
    "s2": "2通目に there is no charge for orders of 20 or more boxes、1通目で Garden Box 18個＋Classic Sandwich Box 6個＝計24個を注文している。",
    "s3": "24個は20個以上の条件を満たすので (D) が正解。Your order qualifies. だけを見て理由を推測で選ばないこと。",
    "point": "条件（20個以上）と数字（18＋6）が別々の文書にあるときは計算が必要。数字は必ずメモする。"
   },
   {
    "q": "According to Mr. Ortiz, what will happen on the morning of April 17?",
    "choices": [
     "Some kitchen equipment will be serviced.",
     "A new menu item will be introduced.",
     "An invoice will be sent to Ms. Hayes.",
     "A delivery will be delayed."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "4月17日の朝に起こることを問う問題。",
    "s2": "2通目第3段落 our kitchen is closed for equipment maintenance on the morning of April 17 とある。",
    "s3": "equipment maintenance を equipment will be serviced と言い換えた (A) が正解。This will not affect the delivery time. とあるので (D) は誤り。",
    "point": "maintenance ⇔ service / repair / inspection はTOEIC頻出の言い換えセット。"
   }
  ],
  "vocab": [
   [
    "in light of ~",
    "〜を考慮して"
   ],
   [
    "qualify",
    "条件を満たす"
   ],
   [
    "upon delivery",
    "配達時に"
   ],
   [
    "participant",
    "参加者"
   ],
   [
    "confirm",
    "確認する"
   ]
  ]
 },
 {
  "id": "D002",
  "kind": "double",
  "title": "水族館ガイドの求人と応募",
  "level": 1,
  "targetSec": 300,
  "passages": [
   {
    "label": "Advertisement",
    "title": "Harborview Aquarium — Now Hiring: Weekend Education Guide",
    "paras": [
     "Harborview Aquarium is seeking an energetic individual to lead guided tours for school groups and families on Saturdays and Sundays. Responsibilities include explaining exhibits, answering visitor questions, and assisting with special events.",
     "Requirements:\n• At least one year of experience working with children\n• Excellent communication skills\n• Ability to stand for long periods\n• Knowledge of marine biology is a plus but not required",
     "Guides who are able to conduct tours in a second language will receive an additional $2 per hour.",
     "To apply, send a résumé and a short cover letter to Kenneth Moore at jobs@harborviewaquarium.org by May 20. Interviews will be held during the last week of May."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Kenneth Moore <jobs@harborviewaquarium.org>"
     ],
     [
      "From",
      "Ana Lucía Ferreira"
     ],
     [
      "Date",
      "May 14"
     ],
     [
      "Subject",
      "Weekend Education Guide position"
     ]
    ],
    "paras": [
     "Dear Mr. Moore,",
     "I am writing to apply for the Weekend Education Guide position advertised on your Web site. For the past two years, I have worked as a part-time assistant at Pinecrest Summer Camp, where I organized outdoor activities for children aged 8 to 12. I am currently in my final year of studying environmental science at Coastal State University, and I have taken several courses on ocean ecosystems.",
     "I grew up in a bilingual home and speak both English and Portuguese fluently, so I would be comfortable leading tours in either language.",
     "I am available every weekend except the first weekend in June, when I will be attending my graduation ceremony. My résumé is attached. Thank you for your consideration.",
     "Sincerely,\nAna Lucía Ferreira"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is NOT listed as a requirement for the position?",
    "choices": [
     "Experience with children",
     "Good communication skills",
     "A degree in marine biology",
     "Physical endurance"
    ],
    "answer": 2,
    "qtype": "not",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "求人の条件として挙げられていないものを選ぶNOT問題。",
    "s2": "Requirements の箇条書きを選択肢と照合する。(A) one year of experience working with children、(B) Excellent communication skills、(D) Ability to stand for long periods がある。",
    "s3": "海洋生物学の知識は is a plus but not required（あれば有利だが必須ではない）なので (C) が正解。",
    "point": "NOT問題は「選択肢を1つずつ本文と照合して消す」。stand for long periods → physical endurance の言い換えに注意。"
   },
   {
    "q": "In the advertisement, the word \"plus\" in paragraph 2 is closest in meaning to",
    "choices": [
     "total",
     "advantage",
     "addition",
     "surplus"
    ],
    "answer": 1,
    "qtype": "vocab",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "同義語問題。is a plus の plus の意味を問う。",
    "s2": "Knowledge of marine biology is a plus but not required は「必須ではないが、あると良い」という文脈。",
    "s3": "「有利な点、強み」の意味なので (B) advantage が正解。(C) addition は「足し算・追加」で文脈に合わない。",
    "point": "同義語問題は単語の一般的な意味ではなく、文中での意味を問う。元の文に選択肢を当てはめて読んで確認する。"
   },
   {
    "q": "What is suggested about Ms. Ferreira?",
    "choices": [
     "She has worked at an aquarium before.",
     "She has already completed her degree.",
     "She applied after the deadline.",
     "She may be eligible for higher pay."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Ferreira さんについて推測できることを問う問題。",
    "s2": "メールで speak both English and Portuguese fluently ... leading tours in either language とあり、広告には tours in a second language ... an additional $2 per hour とある。",
    "s3": "2言語で案内できる彼女は時給加算の対象になりうるので (D) が正解。(B) は final year（在学中）、(C) は5月14日に応募で締切5月20日前なので誤り。",
    "point": "応募者の経歴（文書2）× 求人の条件・特典（文書1）は、ダブルパッセージの鉄板のクロス問題。"
   },
   {
    "q": "What does Ms. Ferreira mention about her studies?",
    "choices": [
     "They included classes related to marine life.",
     "They were completed at a summer camp.",
     "They focused on teaching languages.",
     "They will continue for two more years."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Ferreira さんが学業について述べていることを問う問題。",
    "s2": "第2段落 I have taken several courses on ocean ecosystems とある。",
    "s3": "ocean ecosystems を marine life、courses を classes と言い換えた (A) が正解。",
    "point": "ocean ⇔ marine、course ⇔ class の言い換えは定番。"
   },
   {
    "q": "What can be inferred about the interviews?",
    "choices": [
     "They will conflict with Ms. Ferreira's graduation.",
     "They will take place before Ms. Ferreira's graduation ceremony.",
     "They will be held on weekends only.",
     "They will be conducted by telephone."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "面接について推測できることを問う問題。",
    "s2": "広告に Interviews will be held during the last week of May、メールに卒業式は the first weekend in June とある。",
    "s3": "5月最終週は6月第1週末より前なので (B) が正解。",
    "point": "日付・曜日が2つの文書に分かれて登場したら、時系列を並べてみる習慣をつける。"
   }
  ],
  "vocab": [
   [
    "seek",
    "探し求める"
   ],
   [
    "responsibility",
    "職務"
   ],
   [
    "a plus",
    "有利な点"
   ],
   [
    "eligible for ~",
    "〜の資格がある"
   ],
   [
    "bilingual",
    "2か国語を話す"
   ]
  ]
 },
 {
  "id": "D003",
  "kind": "double",
  "title": "図書館の改装のお知らせ",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Notice",
    "title": "Westbrook Public Library — Renovation Notice",
    "paras": [
     "Beginning on Monday, September 8, the second floor of the Westbrook Public Library will be closed for approximately six weeks while new lighting and heating systems are installed. During this period, the following changes will be in effect:",
     "• The children's section, normally on the second floor, will be temporarily moved to Meeting Room B on the first floor.\n• The study rooms on the second floor will be unavailable. Patrons may reserve study rooms at our Eastside Branch instead.\n• Saturday story time will continue as usual but will be held in the community garden behind the building. In case of rain, it will be canceled.\n• Library hours will not change.",
     "We apologize for any inconvenience. Questions may be directed to Head Librarian Grace Whitfield at gwhitfield@westbrooklib.org."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Grace Whitfield"
     ],
     [
      "From",
      "Tomás Lindqvist"
     ],
     [
      "Date",
      "Monday, September 15"
     ],
     [
      "Subject",
      "Study room"
     ]
    ],
    "paras": [
     "Dear Ms. Whitfield,",
     "I am a graduate student preparing for an important exam in October, and I have been using one of your second-floor study rooms almost every day this year. I understand that the renovation is necessary, but the Eastside Branch is more than an hour away from my home by bus, so it is not a practical option for me.",
     "I was wondering whether Meeting Room A on the first floor could be made available for quiet study on weekdays. I noticed that it was empty when I visited the library on Tuesday afternoon.",
     "Also, my daughter attended story time last Saturday and enjoyed it very much. She was especially excited to be outdoors. Thank you for continuing the program during the renovation.",
     "Best regards,\nTomás Lindqvist"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the purpose of the notice?",
    "choices": [
     "To announce temporary changes to library services",
     "To invite patrons to a grand reopening",
     "To request donations for new equipment",
     "To introduce a new head librarian"
    ],
    "answer": 0,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "お知らせの目的を問う問題。",
    "s2": "冒頭で2階が約6週間閉鎖されると述べ、the following changes will be in effect と変更点を列挙している。",
    "s3": "for approximately six weeks を temporary と言い換えた (A) が正解。",
    "point": "Notice は「何が・いつから・どう変わるか」を最初に押さえると全体が読みやすい。"
   },
   {
    "q": "According to the notice, what will be located in Meeting Room B?",
    "choices": [
     "Study rooms",
     "New heating equipment",
     "Children's materials",
     "The story time program"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "Meeting Room B に何が置かれるかを問う問題。",
    "s2": "The children's section ... will be temporarily moved to Meeting Room B とある。",
    "s3": "children's section を Children's materials と言い換えた (C) が正解。(D) story time は community garden で行われる。",
    "point": "Room A / Room B のように似た名前が複数出るときは、どちらがどの話かを区別して読む。"
   },
   {
    "q": "Why does Mr. Lindqvist not want to use the Eastside Branch?",
    "choices": [
     "It does not have quiet study areas.",
     "It closes earlier than the main library.",
     "It requires a membership fee.",
     "It is far from where he lives."
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Eastside Branch を使いたくない理由を問う問題。",
    "s2": "メール第2段落 the Eastside Branch is more than an hour away from my home by bus とある。",
    "s3": "(D) が正解。",
    "point": "理由を問う設問は but / so / because の周辺に根拠があることが多い。"
   },
   {
    "q": "What is suggested about Saturday, September 13?",
    "choices": [
     "The library was closed all day.",
     "It did not rain in the morning of story time.",
     "Mr. Lindqvist visited the Eastside Branch.",
     "The second floor reopened."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "9月13日（土）について推測できることを問う問題。",
    "s2": "メールは9月15日（月）付で、娘が last Saturday（＝9月13日）のストーリータイムに参加し、屋外を楽しんだとある。お知らせには In case of rain, it will be canceled とある。",
    "s3": "雨なら中止のはずが実施されたので、雨は降らなかったと推測できる。(B) が正解。",
    "point": "「last Saturday は何日か」を日付から割り出すのはトリプル・ダブル共通の頻出パターン。曜日の計算を面倒がらないこと。"
   },
   {
    "q": "What does Mr. Lindqvist request?",
    "choices": [
     "That the renovation be completed sooner",
     "That he be allowed to borrow more books",
     "That a room be used for a different purpose",
     "That story time be moved indoors"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Lindqvist さんの依頼内容を問う問題。",
    "s2": "I was wondering whether Meeting Room A ... could be made available for quiet study on weekdays とある。",
    "s3": "会議室を自習用に使わせてほしいという依頼なので (C) が正解。",
    "point": "I was wondering whether ~ / Would it be possible to ~ は丁寧な依頼表現。request を問う設問の根拠になる。"
   }
  ],
  "vocab": [
   [
    "renovation",
    "改装"
   ],
   [
    "patron",
    "（図書館の）利用者"
   ],
   [
    "in effect",
    "有効で、実施されて"
   ],
   [
    "temporarily",
    "一時的に"
   ],
   [
    "practical",
    "現実的な"
   ]
  ]
 },
 {
  "id": "D004",
  "kind": "double",
  "title": "クラウドストレージの料金プランとレビュー",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Web page",
    "title": "CloudNest — Storage Plans",
    "table": {
     "head": [
      "Plan",
      "Storage",
      "Monthly price",
      "Features"
     ],
     "rows": [
      [
       "Basic",
       "50 GB",
       "$3",
       "File sharing with up to 5 users"
      ],
      [
       "Standard",
       "200 GB",
       "$8",
       "File sharing with up to 20 users, automatic backup"
      ],
      [
       "Pro",
       "1 TB",
       "$15",
       "Unlimited sharing, automatic backup, e-mail support"
      ],
      [
       "Team",
       "5 TB",
       "$40",
       "All Pro features plus 24-hour phone support and an admin dashboard"
      ]
     ]
    },
    "paras": [
     "All plans include a 30-day free trial. Customers who pay annually receive two months free."
    ]
   },
   {
    "label": "Customer review",
    "title": "Reviewer: Priya Raman, owner of Raman Design Studio ★★★★☆",
    "paras": [
     "I switched my small design firm to CloudNest in March after our old provider raised its prices. We have eight employees, and we store a lot of large image files, so we needed more than 200 GB. Uploading is fast, and the automatic backup gave me peace of mind when one of our laptops broke down last month. We didn't lose a single file.",
     "My only complaint is customer support. When I had a billing question, I had to wait for a reply by e-mail, which took two days. I later discovered that around-the-clock phone support is available only on the plan above mine. Still, I would recommend CloudNest to any small business."
    ]
   }
  ],
  "questions": [
   {
    "q": "What is indicated about all CloudNest plans?",
    "choices": [
     "They include automatic backup.",
     "They can be tried at no cost.",
     "They allow unlimited sharing.",
     "They must be paid for annually."
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "すべてのプランに共通することを問う問題。",
    "s2": "表の下に All plans include a 30-day free trial. とある。",
    "s3": "free trial を can be tried at no cost と言い換えた (B) が正解。(A) automatic backup は Basic にない。",
    "point": "表問題では All / every と書かれた注記が設問の根拠になりやすい。表の下の小さな文字まで読む。"
   },
   {
    "q": "Which plan does Ms. Raman most likely use?",
    "choices": [
     "Basic",
     "Standard",
     "Pro",
     "Team"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Raman さんが使っているプランを推測する問題。",
    "s2": "レビューに we needed more than 200 GB とあるので Basic と Standard は除外。さらに phone support is available only on the plan above mine とあり、24時間電話サポートは Team のみ。",
    "s3": "200GB超で、Team の1つ下のプラン＝ Pro。(C) が正解。",
    "point": "条件を1つずつ使って選択肢を絞る「消去法のクロス問題」。条件が2つあることに気づけるかがカギ。"
   },
   {
    "q": "Why did Ms. Raman change storage providers?",
    "choices": [
     "Her previous provider increased its fees.",
     "Her previous provider lost some files.",
     "She needed more user accounts.",
     "She wanted phone support."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "プロバイダーを変えた理由を問う問題。",
    "s2": "after our old provider raised its prices とある。",
    "s3": "raised its prices を increased its fees と言い換えた (A) が正解。",
    "point": "raise ⇔ increase、price ⇔ fee / rate / cost は必修の言い換え。"
   },
   {
    "q": "According to the review, what happened last month?",
    "choices": [
     "Ms. Raman hired new employees.",
     "A billing error occurred.",
     "CloudNest raised its prices.",
     "A device at her company stopped working."
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "先月起きたことを問う問題。",
    "s2": "one of our laptops broke down last month とある。",
    "s3": "laptop を device、broke down を stopped working と言い換えた (D) が正解。",
    "point": "具体的な物（laptop）は選択肢で抽象的な語（device / equipment）に言い換えられる。"
   },
   {
    "q": "In the review, the phrase \"around-the-clock\" in paragraph 2 is closest in meaning to",
    "choices": [
     "seasonal",
     "available at all hours",
     "scheduled",
     "immediate"
    ],
    "answer": 1,
    "qtype": "vocab",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "同義語問題。around-the-clock の意味を問う。",
    "s2": "表の Team プランに 24-hour phone support とあり、それを指している。",
    "s3": "「24時間体制の」なので (B) が正解。",
    "point": "同義語問題でも、もう一方の文書に答えのヒントがあることがある。"
   }
  ],
  "vocab": [
   [
    "annually",
    "年に1回、年払いで"
   ],
   [
    "provider",
    "提供業者"
   ],
   [
    "peace of mind",
    "安心"
   ],
   [
    "break down",
    "故障する"
   ],
   [
    "around-the-clock",
    "24時間体制の"
   ]
  ]
 },
 {
  "id": "D005",
  "kind": "double",
  "title": "ベーカリーの2号店オープン",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Article",
    "title": "Lakeside Business Journal — June 2\nLocal Bakery Expands to Second Location",
    "paras": [
     "Bramble & Rye, the popular bakery on Market Street, will open a second shop in the Northgate Shopping Center on July 1. Owner Hiroshi Tanaka, who opened the original bakery eight years ago, said the decision was driven by demand from customers in the northern part of the city. \"Many of our regulars were driving twenty minutes or more just to buy our bread,\" Mr. Tanaka said.",
     "The new shop will be larger than the original and will include a café area with seating for up to 30 customers, as well as a small classroom where Mr. Tanaka plans to offer weekend bread-making workshops. The Market Street location will continue to operate as usual.",
     "Bramble & Rye is currently hiring bakers and counter staff for the new location. Applicants are encouraged to visit the Market Street shop in person."
    ]
   },
   {
    "label": "Letter",
    "head": [
     [
      "Date",
      "August 20"
     ]
    ],
    "paras": [
     "Dear Mr. Tanaka,",
     "I am writing to thank you for the wonderful bread-making workshop I attended at your new shop last Saturday. Although I have been a customer since you first opened on Market Street, this was my first time taking a class, and I learned a great deal. Your instructions on shaping sourdough were especially clear.",
     "I do have one suggestion. Several participants, including me, had trouble hearing you over the noise from the café area. Perhaps a door or partition could be added to the classroom.",
     "I have already signed up for next month's workshop on pastries, and I am looking forward to it.",
     "Warm regards,\nHelen Park"
    ]
   }
  ],
  "questions": [
   {
    "q": "Why did Mr. Tanaka decide to open a new location?",
    "choices": [
     "To offer a wider variety of bread",
     "To replace the Market Street shop",
     "To serve customers who lived far from the original shop",
     "To provide space for a larger kitchen"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "新店舗を出す理由を問う問題。",
    "s2": "the decision was driven by demand from customers in the northern part of the city と、常連客が20分以上かけて来ていたという発言がある。",
    "s3": "(C) が正解。(B) Market Street の店は continue to operate as usual なので誤り。",
    "point": "driven by ~（〜によって促された）は理由を示す表現。"
   },
   {
    "q": "According to the article, how should job seekers apply?",
    "choices": [
     "By visiting a store",
     "By sending an e-mail",
     "By calling Mr. Tanaka",
     "By attending a workshop"
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "応募方法を問う問題。",
    "s2": "Applicants are encouraged to visit the Market Street shop in person. とある。",
    "s3": "(A) が正解。",
    "point": "記事の最終段落は「求人・問い合わせ・今後の予定」が書かれやすく、設問の根拠になりやすい。"
   },
   {
    "q": "What is indicated about Ms. Park?",
    "choices": [
     "She works at Bramble & Rye.",
     "She has attended several workshops.",
     "She lives near the Northgate Shopping Center.",
     "She has been a customer for about eight years."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Park さんについて言えることを問う問題。",
    "s2": "手紙に I have been a customer since you first opened on Market Street、記事に who opened the original bakery eight years ago とある。",
    "s3": "2文書を合わせると約8年来の客だとわかる。(D) が正解。(B) は this was my first time taking a class なので誤り。",
    "point": "since you first opened（文書2）と eight years ago（文書1）のように、「時点」と「年数」が別文書にあるパターン。"
   },
   {
    "q": "Where most likely did Ms. Park attend the workshop?",
    "choices": [
     "At a cooking school",
     "In the Northgate Shopping Center",
     "On Market Street",
     "At her home"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "ワークショップの場所を推測する問題。",
    "s2": "手紙に the workshop I attended at your new shop、記事に新店舗は the Northgate Shopping Center にあり classroom でワークショップを行うとある。",
    "s3": "(B) が正解。Market Street は元の店で、ひっかけ。",
    "point": "「new shop」のような指示語的表現を、もう一方の文書の固有名詞に置き換えるのがクロス問題のコツ。"
   },
   {
    "q": "What problem does Ms. Park mention?",
    "choices": [
     "The class started late.",
     "The workshop was too expensive.",
     "Noise made it hard to hear the instructor.",
     "There were not enough seats."
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Park さんが指摘した問題点を問う問題。",
    "s2": "had trouble hearing you over the noise from the café area とある。",
    "s3": "(C) が正解。",
    "point": "I do have one suggestion. / My only complaint is ~ の後に問題点が来る。"
   }
  ],
  "vocab": [
   [
    "expand",
    "拡大する"
   ],
   [
    "regular",
    "常連客"
   ],
   [
    "operate",
    "営業する"
   ],
   [
    "in person",
    "直接、本人が"
   ],
   [
    "partition",
    "仕切り"
   ]
  ]
 },
 {
  "id": "T001",
  "kind": "triple",
  "title": "物流フォーラムの申込み",
  "level": 2,
  "targetSec": 360,
  "passages": [
   {
    "label": "Web page",
    "title": "Pacific Logistics Forum — March 10–11, Vancouver Convention Hall\nDay 1 Schedule (March 10)",
    "table": {
     "head": [
      "Time",
      "Session",
      "Room"
     ],
     "rows": [
      [
       "9:00",
       "Opening remarks — Linda Cho, Forum Chair",
       "Hall A"
      ],
      [
       "9:30",
       "Keynote: The Future of Cold-Chain Shipping — Dr. Samuel Okafor",
       "Hall A"
      ],
      [
       "11:00",
       "Workshop: Reducing Warehouse Energy Costs — Marta Kowalski",
       "Room 3"
      ],
      [
       "13:30",
       "Panel: Port Automation in the Asia-Pacific Region",
       "Hall A"
      ],
      [
       "15:00",
       "Workshop: Customs Paperwork Made Simple — Raj Mehta",
       "Room 5"
      ]
     ]
    },
    "paras": [
     "Registration: Early registration (by January 31): $350 per person. Regular registration: $420 per person. Organizations registering five or more people receive 10% off the total fee. All registrations include lunch on both days."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "registration@plforum.org"
     ],
     [
      "From",
      "Olivia Brandt, Northshore Freight"
     ],
     [
      "Date",
      "February 14"
     ],
     [
      "Subject",
      "Registration"
     ]
    ],
    "paras": [
     "Hello,",
     "I would like to register four employees from Northshore Freight for both days of the forum: myself, Ben Ashworth, Keiko Sato, and Diego Ramírez. We are particularly interested in the workshop on warehouse energy costs, as we are planning to renovate our main distribution center this year.",
     "Could you also tell me whether vegetarian meals can be provided? Two members of our group do not eat meat.",
     "Olivia Brandt"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Olivia Brandt"
     ],
     [
      "From",
      "Victor Lam, Registration Coordinator"
     ],
     [
      "Date",
      "February 15"
     ],
     [
      "Subject",
      "RE: Registration"
     ]
    ],
    "paras": [
     "Dear Ms. Brandt,",
     "Thank you for registering. Your total of $1,680 can be paid by bank transfer or credit card before March 1. Vegetarian lunches will be available, and I have noted your request.",
     "Please be aware that one change has been made to the Day 1 schedule. The workshop you mentioned has been moved to 16:00 because the speaker's flight arrives later than originally planned. It will now take place in Room 5, immediately after the session already scheduled there.",
     "Badges can be picked up at the main entrance from 8:00 A.M. on March 10.",
     "Best regards,\nVictor Lam"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is indicated about the forum?",
    "choices": [
     "It is held every year in Vancouver.",
     "Meals are included in the registration fee.",
     "It lasts for three days.",
     "Participants must register as a group."
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "フォーラムについて言えることを問う問題。",
    "s2": "ウェブページ下部に All registrations include lunch on both days. とある。",
    "s3": "lunch を Meals と言い換えた (B) が正解。(A) 毎年開催とは書かれていない。",
    "point": "indicated 系の設問は選択肢を先に読み、本文と1つずつ照合する。書かれていない「毎年」などに注意。"
   },
   {
    "q": "What is suggested about Northshore Freight's registration?",
    "choices": [
     "It was completed by the early deadline.",
     "It did not qualify for any discount.",
     "It included only one day of the forum.",
     "It must be paid by credit card."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "Northshore Freight の申込みについて推測できることを問う問題。",
    "s2": "申込日は2月14日で早割（1月31日まで）の期限後。人数は4人で団体割引（5人以上）の対象外。返信の合計 $1,680 ＝ $420 × 4 と一致する。",
    "s3": "どの割引も適用されていないので (B) が正解。",
    "point": "トリプルパッセージでは「条件（文書1）× 日付・人数（文書2）× 金額（文書3）」のように3つを使う問題が出る。金額は検算すると確信が持てる。"
   },
   {
    "q": "Why is Northshore Freight interested in a particular workshop?",
    "choices": [
     "It will be updating one of its facilities.",
     "It wants to reduce shipping times.",
     "Its employees will be presenting there.",
     "It recently opened a new port office."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "特定のワークショップに関心がある理由を問う問題。",
    "s2": "as we are planning to renovate our main distribution center this year とある。",
    "s3": "renovate を update、distribution center を facility と言い換えた (A) が正解。",
    "point": "as / since が「理由」を示す接続詞として使われるときは要注意。"
   },
   {
    "q": "Who will most likely speak at 16:00 on March 10?",
    "choices": [
     "Raj Mehta",
     "Marta Kowalski",
     "Samuel Okafor",
     "Linda Cho"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "3月10日16時の講演者を問う問題。",
    "s2": "返信メールで The workshop you mentioned has been moved to 16:00 とある。the workshop you mentioned は1通目の warehouse energy costs のワークショップで、スケジュール表ではその講師は Marta Kowalski。",
    "s3": "(B) が正解。",
    "point": "the workshop you mentioned → 文書2 → 文書1 と、指示語をたどって3文書を横断する典型問題。"
   },
   {
    "q": "What will take place in Room 5 immediately before Ms. Kowalski's workshop?",
    "choices": [
     "A panel on port automation",
     "Badge distribution",
     "A keynote speech",
     "A session on customs documents"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "Kowalski さんのワークショップの直前に Room 5 で行われることを問う問題。",
    "s2": "返信メールに It will now take place in Room 5, immediately after the session already scheduled there とあり、表では Room 5 は 15:00 の Customs Paperwork Made Simple。",
    "s3": "Customs Paperwork を customs documents と言い換えた (D) が正解。",
    "point": "スケジュール変更の問題は「変更前（表）」と「変更後（メール）」を必ず両方確認する。"
   }
  ],
  "vocab": [
   [
    "keynote",
    "基調講演"
   ],
   [
    "renovate",
    "改装する"
   ],
   [
    "distribution center",
    "物流センター"
   ],
   [
    "note",
    "書き留める"
   ],
   [
    "be aware that ~",
    "〜にご留意ください"
   ]
  ]
 },
 {
  "id": "T002",
  "kind": "triple",
  "title": "山のツアー予約",
  "level": 2,
  "targetSec": 360,
  "passages": [
   {
    "label": "Web page",
    "title": "Silver Peak Adventures — Guided Day Tours",
    "table": {
     "head": [
      "Tour",
      "Length",
      "Price per adult",
      "Departs"
     ],
     "rows": [
      [
       "Lakeside Walk",
       "3 hours",
       "$45",
       "Daily, 9:00 A.M."
      ],
      [
       "Waterfall Hike",
       "5 hours",
       "$70",
       "Tue, Thu, Sat, 8:00 A.M."
      ],
      [
       "Summit Climb",
       "8 hours",
       "$120",
       "Saturday only, 6:30 A.M."
      ],
      [
       "Wildlife Photography",
       "4 hours",
       "$85",
       "Wed and Sun, 7:00 A.M."
      ]
     ]
    },
    "paras": [
     "Children under 12 receive 50% off. All tours depart from the Silver Peak Visitor Center, and transportation to the trail is included. Lunch is provided on tours of five hours or longer."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "info@silverpeakadventures.com"
     ],
     [
      "From",
      "Martin Delgado"
     ],
     [
      "Date",
      "July 2"
     ],
     [
      "Subject",
      "Tour inquiry"
     ]
    ],
    "paras": [
     "Hello,",
     "My family and I will be visiting the area from Friday, July 18, to Monday, July 21. There will be two adults and our son, who is 10. We would like to join one tour while we are there.",
     "My son loves animals, and my wife is a keen photographer, so a tour that combines both would be ideal. However, we will be staying in a town about an hour from the visitor center, so an early start could be difficult for us. Could you suggest a suitable option?",
     "Thank you,\nMartin Delgado"
    ]
   },
   {
    "label": "Booking confirmation",
    "title": "Silver Peak Adventures — Booking Confirmation",
    "paras": [
     "Customer: Martin Delgado\nTour: Wildlife Photography\nDate: Sunday, July 20\nParticipants: 2 adults, 1 child\nTotal: $212.50",
     "Note: As requested, a pick-up has been arranged at the Fernwood Inn at 6:15 A.M. The usual charge for this service has been waived."
    ]
   }
  ],
  "questions": [
   {
    "q": "What is true about all the tours?",
    "choices": [
     "They start from the same location.",
     "They include lunch.",
     "They are offered every day.",
     "They are led by photographers."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "すべてのツアーに当てはまることを問う問題。",
    "s2": "All tours depart from the Silver Peak Visitor Center とある。",
    "s3": "(A) が正解。(B) 昼食は5時間以上のツアーのみ。",
    "point": "All ~ の文は「全部に共通」問題の根拠。条件付き（five hours or longer）の文と混同しない。"
   },
   {
    "q": "What is indicated about the Waterfall Hike?",
    "choices": [
     "It is the most popular tour.",
     "It is available only on weekends.",
     "It includes a meal.",
     "It is not suitable for children."
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "Waterfall Hike について言えることを問う問題。",
    "s2": "表で Waterfall Hike は5時間。注記に Lunch is provided on tours of five hours or longer とある。",
    "s3": "5時間なので昼食付き。(C) が正解。(B) は Tue, Thu, Sat なので誤り。",
    "point": "1つの文書の中でも「表の数字 × 注記の条件」を組み合わせる問題がある。"
   },
   {
    "q": "Why was the Wildlife Photography tour most likely chosen for the Delgados?",
    "choices": [
     "It was the least expensive option.",
     "It matched family members' interests.",
     "It was the shortest tour.",
     "It was the only tour available that weekend."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "Wildlife Photography ツアーが選ばれた理由を推測する問題。",
    "s2": "メールで息子は動物好き、妻は写真好きで a tour that combines both would be ideal と述べ、予約確認書のツアーは Wildlife Photography（野生動物＋写真）。",
    "s3": "(B) が正解。(D) 週末は Lakeside Walk なども可能なので誤り。",
    "point": "ツアー名・商品名そのものがヒントになることがある。Wildlife ＝ animals の言い換えにも注目。"
   },
   {
    "q": "What is suggested about the total Mr. Delgado will pay?",
    "choices": [
     "It includes a transportation fee.",
     "It was paid in advance.",
     "It reflects a discount for one participant.",
     "It includes lunch for three people."
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "支払総額について推測できることを問う問題。",
    "s2": "大人料金 $85 × 2 = $170。息子は10歳で Children under 12 receive 50% off の対象なので $42.50。合計 $212.50 は確認書の金額と一致する。",
    "s3": "子ども1人分の割引が反映されているので (C) が正解。送迎料金は waived（免除）なので (A) は誤り。",
    "point": "年齢（文書2）× 割引条件（文書1）× 金額（文書3）。トリプルでよく出る「計算して確かめる」問題。"
   },
   {
    "q": "How did Silver Peak Adventures address Mr. Delgado's concern?",
    "choices": [
     "By changing the tour date",
     "By offering a later departure time",
     "By arranging transportation from his accommodation",
     "By recommending a hotel near the visitor center"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "Delgado さんの懸念にどう対応したかを問う問題。",
    "s2": "メールでは宿泊先がビジターセンターから1時間離れていて早朝出発が難しいと懸念している。確認書では a pick-up has been arranged at the Fernwood Inn at 6:15 A.M. とある。",
    "s3": "宿泊先（inn → accommodation）からの送迎を手配したので (C) が正解。出発時刻自体は変わっていないので (B) は誤り。",
    "point": "concern（懸念）を問う設問は、「懸念の内容」と「対応」が別の文書にあることが多い。"
   }
  ],
  "vocab": [
   [
    "keen",
    "熱心な"
   ],
   [
    "suitable",
    "適した"
   ],
   [
    "arrange",
    "手配する"
   ],
   [
    "waive",
    "（料金などを）免除する"
   ],
   [
    "accommodation",
    "宿泊施設"
   ]
  ]
 },
 {
  "id": "T003",
  "kind": "triple",
  "title": "オフィス移転のお知らせ",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "Memo",
    "head": [
     [
      "To",
      "All staff"
     ],
     [
      "From",
      "Owen Price, Facilities Manager"
     ],
     [
      "Date",
      "October 6"
     ],
     [
      "Re",
      "Office relocation"
     ]
    ],
    "paras": [
     "As announced last month, Brightway Marketing will move to its new office in the Halston Building on Friday, November 7. Movers will arrive at 3:00 P.M. that day, so all employees are asked to pack their personal items and documents into the boxes provided by 2:00 P.M. Boxes will be distributed on Monday, November 3.",
     "The new office will be closed to staff and visitors on Monday, November 10, so that the IT team can set up computers and phone lines. Employees should work from home on that day.",
     "Department locations in the new building are listed in the attached directory. Please direct any questions to me at extension 214."
    ]
   },
   {
    "label": "Directory",
    "title": "Halston Building — Brightway Marketing",
    "table": {
     "head": [
      "Floor",
      "Departments"
     ],
     "rows": [
      [
       "5",
       "Reception, Conference Rooms A–C"
      ],
      [
       "6",
       "Creative Department, Social Media Team"
      ],
      [
       "7",
       "Accounting, Human Resources"
      ],
      [
       "8",
       "Executive Offices, Client Services"
      ]
     ]
    },
    "paras": [
     "The cafeteria on the 2nd floor is shared by all tenants of the building."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Owen Price"
     ],
     [
      "From",
      "Nadia Rossi, Client Services"
     ],
     [
      "Date",
      "October 8"
     ],
     [
      "Subject",
      "Question about the move"
     ]
    ],
    "paras": [
     "Hi Owen,",
     "I have a client presentation scheduled for the morning of November 10, and the client has already made travel arrangements to attend. Would it be possible to use one of the conference rooms in the new building that day, even if my computer isn't set up yet? I can bring my own laptop.",
     "Also, my team works closely with the Creative Department, so it's a shame we'll be on different floors. Is there any chance of rearranging the floor plan?",
     "Thanks,\nNadia"
    ]
   }
  ],
  "questions": [
   {
    "q": "What are employees asked to do by 2:00 P.M. on November 7?",
    "choices": [
     "Return their office keys",
     "Finish packing their belongings",
     "Set up their computers",
     "Meet the movers at the entrance"
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "11月7日午後2時までにすべきことを問う問題。",
    "s2": "all employees are asked to pack their personal items and documents into the boxes provided by 2:00 P.M. とある。",
    "s3": "personal items and documents を belongings と言い換えた (B) が正解。",
    "point": "時刻が複数出てくるときは（3時＝引っ越し業者、2時＝梱包期限）何の時刻かを区別する。"
   },
   {
    "q": "According to the memo, what will happen on November 3?",
    "choices": [
     "Packing materials will be handed out.",
     "The IT team will begin work.",
     "Employees will work from home.",
     "The movers will arrive."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "11月3日に起こることを問う問題。",
    "s2": "Boxes will be distributed on Monday, November 3. とある。",
    "s3": "boxes を packing materials、distributed を handed out と言い換えた (A) が正解。",
    "point": "distribute ⇔ hand out / give out は頻出の言い換え。"
   },
   {
    "q": "On which floor will Ms. Rossi most likely work?",
    "choices": [
     "The 5th floor",
     "The 6th floor",
     "The 7th floor",
     "The 8th floor"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "Rossi さんの勤務フロアを推測する問題。",
    "s2": "メールの差出人欄に Nadia Rossi, Client Services とあり、案内表で Client Services は8階。",
    "s3": "(D) が正解。",
    "point": "差出人の署名・肩書きは見落としやすいが、クロス問題の起点になることが多い。ヘッダーも本文の一部として読む。"
   },
   {
    "q": "Where would Ms. Rossi's presentation most likely be held if her request were approved?",
    "choices": [
     "In the cafeteria",
     "At the client's office",
     "On the 5th floor",
     "At the current office"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "依頼が通った場合のプレゼン会場を推測する問題。",
    "s2": "メールで use one of the conference rooms in the new building と頼んでおり、案内表で Conference Rooms A–C は5階。",
    "s3": "(C) が正解。",
    "point": "「新しいビルの会議室」→ 案内表で階を特定、と具体化していく。"
   },
   {
    "q": "Why might Ms. Rossi's request be difficult to approve?",
    "choices": [
     "The conference rooms are reserved by executives.",
     "The new office will be closed that day.",
     "Her laptop is not compatible with the system.",
     "The client has canceled the trip."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "依頼が承認されにくい理由を推測する問題。",
    "s2": "メールではプレゼンは11月10日の午前。メモには The new office will be closed to staff and visitors on Monday, November 10 とある。",
    "s3": "その日は新オフィスが閉鎖されるので (B) が正解。",
    "point": "依頼（文書3）と規則・予定（文書1）を突き合わせると「矛盾」が見つかるのは典型パターン。"
   }
  ],
  "vocab": [
   [
    "relocation",
    "移転"
   ],
   [
    "distribute",
    "配布する"
   ],
   [
    "extension",
    "内線"
   ],
   [
    "tenant",
    "テナント、入居者"
   ],
   [
    "rearrange",
    "配置し直す"
   ]
  ]
 },
 {
  "id": "T004",
  "kind": "triple",
  "title": "事務用品の注文と返品",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "Order confirmation",
    "title": "Fennwick Office Supply — Order #FW-58213",
    "table": {
     "head": [
      "Item",
      "Qty",
      "Price"
     ],
     "rows": [
      [
       "Ergonomic desk chair (black)",
       "2",
       "$398.00"
      ],
      [
       "Printer paper, A4 (10 reams)",
       "1",
       "$45.00"
      ],
      [
       "LED desk lamp (silver)",
       "1",
       "$36.00"
      ],
      [
       "Subtotal",
       "",
       "$479.00"
      ]
     ]
    },
    "paras": [
     "Customer: Laura Kim, Kim & Ellis Accounting\nOrder date: May 5\nShipping method: Standard\nEstimated delivery: May 12"
    ]
   },
   {
    "label": "Web page",
    "title": "Fennwick Office Supply — Shipping and Returns",
    "paras": [
     "Standard shipping (5–7 business days) is free on orders over $300. Express shipping (2 business days) costs $25.",
     "Large items, such as furniture, are shipped separately from our regional warehouse and may arrive on a different day from the rest of the order.",
     "Items may be returned within 30 days of delivery. Customers returning items because of damage or an error on our part will not be charged for return shipping. In all other cases, a $15 return fee applies."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "support@fennwick.com"
     ],
     [
      "From",
      "Laura Kim"
     ],
     [
      "Date",
      "May 13"
     ],
     [
      "Subject",
      "Order #FW-58213"
     ]
    ],
    "paras": [
     "Dear Customer Service,",
     "Yesterday I received the paper and the desk lamp from my recent order, but the chairs have not arrived yet. Could you tell me when I can expect them?",
     "In addition, the lamp I received is white, not the color I ordered. I would like to exchange it for the correct one. Please let me know how to send it back.",
     "Thank you,\nLaura Kim"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is suggested about Ms. Kim's order?",
    "choices": [
     "She did not pay for shipping.",
     "She chose express shipping.",
     "It was placed by telephone.",
     "It included an item that was out of stock."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Kim さんの注文について推測できることを問う問題。",
    "s2": "注文確認書では小計 $479、配送方法は Standard。ウェブページに Standard shipping ... is free on orders over $300 とある。",
    "s3": "送料は無料だったと推測できるので (A) が正解。",
    "point": "金額（文書1）× 送料無料の条件（文書2）。「〜ドル以上で無料」は頻出の条件。"
   },
   {
    "q": "Why have the chairs most likely not arrived?",
    "choices": [
     "They were sent to the wrong address.",
     "They are out of stock.",
     "They are being shipped from a different location.",
     "Ms. Kim canceled them."
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "椅子がまだ届かない理由を推測する問題。",
    "s2": "メールで紙とランプは届いたが椅子は未着とある。ウェブページに Large items, such as furniture, are shipped separately from our regional warehouse とある。",
    "s3": "椅子＝家具（furniture）なので別の倉庫から発送されていると考えられる。(C) が正解。",
    "point": "chair → furniture のように、具体物を上位語で言い換えてルールに当てはめる。"
   },
   {
    "q": "What problem does Ms. Kim report?",
    "choices": [
     "A package was damaged.",
     "She was charged twice.",
     "An item was delivered in the wrong color.",
     "The paper was the wrong size."
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "Kim さんが報告している問題を問う問題。",
    "s2": "the lamp I received is white, not the color I ordered とある。",
    "s3": "(C) が正解。",
    "point": "注文書には silver とあり、文書1と照らせばより確実に判断できる。"
   },
   {
    "q": "What will most likely be true about Ms. Kim's return?",
    "choices": [
     "It must be made within one week.",
     "She will not have to pay a return fee.",
     "She will receive a store credit.",
     "She must visit a store in person."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "Kim さんの返品について推測できることを問う問題。",
    "s2": "注文したのは silver（文書1）で届いたのは white（文書3）＝店側のミス。ウェブページでは an error on our part の場合は返送料がかからないとある。",
    "s3": "返品手数料はかからないと考えられるので (B) が正解。",
    "point": "「どちらのケースに当たるか」を判断させる条件分岐の問題。In all other cases の前後を正確に読む。"
   },
   {
    "q": "On the Web page, the word \"applies\" in paragraph 3 is closest in meaning to",
    "choices": [
     "requests",
     "submits",
     "is charged",
     "fits"
    ],
    "answer": 2,
    "qtype": "vocab",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "同義語問題。a $15 return fee applies の applies の意味を問う。",
    "s2": "「その他の場合は15ドルの返品手数料が〜」という文脈。",
    "s3": "「（料金が）適用される＝請求される」なので (C) is charged が正解。",
    "point": "apply は「申し込む」「当てはまる」「適用される」など多義語。文脈で判断する。"
   }
  ],
  "vocab": [
   [
    "ream",
    "（紙の）連 ※500枚"
   ],
   [
    "estimated",
    "推定の"
   ],
   [
    "separately",
    "別々に"
   ],
   [
    "on our part",
    "当方の"
   ],
   [
    "exchange",
    "交換する"
   ]
  ]
 },
 {
  "id": "T005",
  "kind": "triple",
  "title": "シェアサイクルの1周年",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "Article",
    "title": "Danford Daily — April 28\nCity Bike Share Program Marks First Year",
    "paras": [
     "The Danford City bike-sharing program, launched last April, has exceeded expectations. According to a survey of 2,000 users conducted by the city's transportation office, 64 percent use the bikes to commute to work, 22 percent for shopping, and 14 percent for leisure.",
     "The most common complaint was a shortage of bikes at stations near Central Station during the morning rush hour. In response, the city plans to add 150 bikes and three new stations by September. In addition, the program's mobile app will be updated in June to allow users to reserve a bike up to 15 minutes in advance."
    ]
   },
   {
    "label": "Online review",
    "title": "Felix Grant — posted July 2 ★★★★★",
    "paras": [
     "I've been using Danford Bike Share every weekday since it started. The bikes are well maintained, and it's much cheaper than taking a taxi. Like many others, I used to struggle to find a bike at the station near my apartment when I left for work, but the new reservation feature has completely solved that problem.",
     "My only wish is that the stations stayed open later. The docks close at 11 P.M., which is inconvenient when I work late."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Bike Share Members"
     ],
     [
      "From",
      "Danford City Transportation Office"
     ],
     [
      "Date",
      "September 5"
     ],
     [
      "Subject",
      "Program updates"
     ]
    ],
    "paras": [
     "Dear Member,",
     "We are pleased to announce that three new stations opened this week, including one at Danford Public Library. In response to feedback from members, beginning October 1, all stations will remain open until 1 A.M.",
     "Annual memberships purchased before October 31 will be discounted by 20%. Thank you for riding with us."
    ]
   }
  ],
  "questions": [
   {
    "q": "According to the article, what do most survey respondents use the bikes for?",
    "choices": [
     "Shopping",
     "Traveling to their workplace",
     "Exercise",
     "Sightseeing"
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "回答者の多くが自転車を使う目的を問う問題。",
    "s2": "64 percent use the bikes to commute to work とある。",
    "s3": "commute to work を Traveling to their workplace と言い換えた (B) が正解。",
    "point": "数字が並ぶ文では、設問の「most」に当たる最大値を確実に拾う。"
   },
   {
    "q": "What is suggested about Mr. Grant?",
    "choices": [
     "He mainly rides on weekends.",
     "He works near Central Station.",
     "He has used a feature that was added in June.",
     "He joined the program recently."
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Grant さんについて推測できることを問う問題。",
    "s2": "レビュー（7月2日）で the new reservation feature has completely solved that problem と述べている。記事ではアプリが6月に更新され予約ができるようになるとある。",
    "s3": "6月に追加された予約機能を使っていると考えられるので (C) が正解。(A) every weekday、(D) since it started なので誤り。",
    "point": "記事の「予定（will be updated in June）」とレビューの「実際の体験」をつなぐパターン。日付の前後関係も確認。"
   },
   {
    "q": "What does Mr. Grant say he would like?",
    "choices": [
     "More bikes at his station",
     "Cheaper membership fees",
     "Better-maintained bikes",
     "Longer operating hours"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Grant さんの要望を問う問題。",
    "s2": "My only wish is that the stations stayed open later. とある。",
    "s3": "(D) が正解。(A) は予約機能で解決済み。",
    "point": "My only wish / My only complaint の後は、要望・不満の設問の根拠。"
   },
   {
    "q": "What will most likely happen on October 1?",
    "choices": [
     "A change Mr. Grant wanted will take effect.",
     "Membership fees will increase.",
     "New stations will open.",
     "The mobile app will be updated again."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "10月1日に起こることを推測する問題。",
    "s2": "メールに beginning October 1, all stations will remain open until 1 A.M. とあり、Grant さんはレビューで営業時間の延長を望んでいた。",
    "s3": "(A) が正解。(C) 新ステーションは9月の第1週に開設済み。",
    "point": "選択肢に人名が入っている場合、その人の発言（別文書）と照合する必要がある。"
   },
   {
    "q": "What is indicated in the e-mail?",
    "choices": [
     "New stations opened as the city had planned.",
     "The library will lend bikes to members.",
     "Membership fees will rise in November.",
     "150 bikes were added in October."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "メールで示されていることを問う問題。",
    "s2": "メールに three new stations opened this week（9月5日の週）とある。記事では three new stations by September と計画されていた。",
    "s3": "計画通りに開設されたので (A) が正解。(D) 自転車の追加はメールに書かれていない。",
    "point": "「計画（記事）」と「実績（メール）」の一致・不一致を問う問題は多い。数字（three）も一致しているか確認。"
   }
  ],
  "vocab": [
   [
    "exceed",
    "上回る"
   ],
   [
    "commute",
    "通勤する"
   ],
   [
    "shortage",
    "不足"
   ],
   [
    "in advance",
    "前もって"
   ],
   [
    "dock",
    "（自転車の）駐輪ドック"
   ]
  ]
 },
 {
  "id": "D006",
  "kind": "double",
  "title": "フィットネスクラブの料金改定",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Notice",
    "title": "FitLine Health Club — Changes to Membership",
    "paras": [
     "Dear Members,",
     "Beginning March 1, the monthly fee for Standard membership will increase from $45 to $50. The fee for Premium membership, which includes unlimited group classes and towel service, will remain $70.",
     "Members who switch to an annual payment plan by February 28 will continue to pay their current monthly rate for the next 12 months. Annual plans can be arranged at the front desk.",
     "In addition, starting in March, the swimming pool will be closed every Monday for cleaning. All other facilities will keep their usual hours.",
     "If you have any questions, please contact Front Desk Manager Lisa Grant."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Lisa Grant"
     ],
     [
      "From",
      "Kevin Moore"
     ],
     [
      "Date",
      "February 20"
     ],
     [
      "Subject",
      "Pool schedule"
     ]
    ],
    "paras": [
     "Dear Ms. Grant,",
     "I have been a Standard member of FitLine for three years. I swim at your club every Monday morning before work, so I was disappointed to read the recent notice.",
     "Would it be possible for me to use the pool at your Riverside branch on Mondays instead? It is a little farther from my office, but I would be happy to make the trip.",
     "Also, I would like to sign up for the annual plan. I will stop by the front desk on Saturday, February 25, to complete the paperwork.",
     "Best regards,\nKevin Moore"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the purpose of the notice?",
    "choices": [
     "To advertise a new branch",
     "To introduce a new instructor",
     "To request feedback from members",
     "To inform members of upcoming changes"
    ],
    "answer": 3,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "お知らせの目的を問う問題。",
    "s2": "3月1日からの料金変更とプールの定休日について知らせている。",
    "s3": "(D) が正解。",
    "point": "Beginning ~ / Starting ~ で始まるお知らせは「変更の告知」が目的であることが多い。"
   },
   {
    "q": "What is indicated about Premium membership?",
    "choices": [
     "It will be discontinued.",
     "Its price will not change.",
     "It includes free parking.",
     "It is available only annually."
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "Premium 会員について言えることを問う問題。",
    "s2": "The fee for Premium membership ... will remain $70. とある。",
    "s3": "remain（変わらない）を will not change と言い換えた (B) が正解。",
    "point": "remain / stay the same / unchanged は「変わらない」の言い換えセット。"
   },
   {
    "q": "Why is Mr. Moore disappointed?",
    "choices": [
     "His membership fee was charged twice.",
     "A class he enjoys was canceled.",
     "His usual swimming day will no longer be available.",
     "The Riverside branch is closing."
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Moore さんががっかりしている理由を問う問題。",
    "s2": "メールで毎週月曜の朝に泳いでいると述べている。お知らせには the swimming pool will be closed every Monday とある。",
    "s3": "いつも泳ぐ月曜日にプールが使えなくなるので (C) が正解。",
    "point": "メールに理由がはっきり書かれていない場合、もう一方の文書の「変更点」と照らし合わせる。"
   },
   {
    "q": "What will most likely happen if Mr. Moore visits the club on February 25?",
    "choices": [
     "He will receive a free towel.",
     "He will be moved to Premium membership.",
     "He will meet the manager of the Riverside branch.",
     "He will be able to keep paying $45 a month."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "2月25日に来店した場合に起こることを推測する問題。",
    "s2": "メールで2月25日に年間プランの手続きに行くと述べている。お知らせでは2月28日までに年間払いに切り替えると current monthly rate（Standard は $45）のまま12か月利用できる。",
    "s3": "期限内なので $45 のまま払い続けられる。(D) が正解。",
    "point": "日付（2/25）と期限（2/28まで）、現在の料金（$45）を組み合わせるクロス問題。"
   },
   {
    "q": "What does Mr. Moore ask about?",
    "choices": [
     "Using a facility at another location",
     "Changing his payment method online",
     "Joining a group exercise class",
     "Getting a discount for a family member"
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Moore さんの問い合わせ内容を問う問題。",
    "s2": "Would it be possible for me to use the pool at your Riverside branch on Mondays instead? とある。",
    "s3": "Riverside branch を another location と言い換えた (A) が正解。",
    "point": "branch ⇔ location / office は頻出の言い換え。"
   }
  ],
  "vocab": [
   [
    "remain",
    "〜のままである"
   ],
   [
    "switch to ~",
    "〜に切り替える"
   ],
   [
    "arrange",
    "手配する"
   ],
   [
    "paperwork",
    "書類手続き"
   ],
   [
    "stop by",
    "立ち寄る"
   ]
  ]
 },
 {
  "id": "D007",
  "kind": "double",
  "title": "ワイヤレスイヤホンの予約注文",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Press release",
    "title": "Brightwave Electronics Announces AirLite 3",
    "paras": [
     "October 2 — Brightwave Electronics today announced the AirLite 3, the latest model in its popular line of wireless earphones. The AirLite 3 offers up to 10 hours of battery life on a single charge, compared with 6 hours for the AirLite 2.",
     "The earphones will be sold for $129 and will come in black, white, and navy. The navy model will be available exclusively through the Brightwave online store.",
     "Preorders begin on October 10, and products will start shipping on October 24. Customers who preorder will receive a free cover for the charging case."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "support@brightwave.com"
     ],
     [
      "From",
      "Sofia Reyes"
     ],
     [
      "Date",
      "October 15"
     ],
     [
      "Subject",
      "Preorder #BW-20931"
     ]
    ],
    "paras": [
     "Hello,",
     "On October 12, I preordered a navy AirLite 3. I use my AirLite 2 earphones on business trips, but the battery runs out partway through the eight-hour flights I often take.",
     "I am flying to Lisbon on October 22. Is there any way my order could arrive before then?",
     "Also, I have not yet received any information about the gift that comes with preorders. Could you confirm that it is included?",
     "Thank you,\nSofia Reyes"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is NOT mentioned about the AirLite 3?",
    "choices": [
     "Its battery life",
     "Its price",
     "Its available colors",
     "Its water resistance"
    ],
    "answer": 3,
    "qtype": "not",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "AirLite 3 について述べられていないものを選ぶNOT問題。",
    "s2": "(A) 10 hours of battery life、(B) $129、(C) black, white, and navy はプレスリリースにある。",
    "s3": "防水性能についての記述はないので (D) が正解。",
    "point": "NOT問題は本文で確認できたものを1つずつ消す。記憶に頼らず必ず本文で確認。"
   },
   {
    "q": "How did Ms. Reyes most likely place her order?",
    "choices": [
     "Through the Brightwave online store",
     "At an electronics shop",
     "By telephone",
     "At an airport store"
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Reyes さんの注文方法を推測する問題。",
    "s2": "メールで navy の AirLite 3 を予約したとある。プレスリリースでは The navy model will be available exclusively through the Brightwave online store とある。",
    "s3": "ネイビーはオンラインストア限定なので (A) が正解。",
    "point": "exclusively（〜限定で）は条件を示すキーワード。クロス問題の根拠になりやすい。"
   },
   {
    "q": "What is suggested about the AirLite 3?",
    "choices": [
     "It will be sold at a discount.",
     "It is lighter than the AirLite 2.",
     "It should last for Ms. Reyes's usual flights.",
     "It is designed for business travelers."
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "AirLite 3 について推測できることを問う問題。",
    "s2": "Reyes さんはよく8時間のフライトに乗り、AirLite 2（6時間）では電池が途中で切れると述べている。AirLite 3 は最大10時間もつ。",
    "s3": "8時間のフライトでも電池が持つと考えられるので (C) が正解。",
    "point": "数字（6時間・8時間・10時間）を比べて結論を出すタイプ。数字は必ずメモ。"
   },
   {
    "q": "What problem will Ms. Reyes most likely have?",
    "choices": [
     "She will be charged twice.",
     "Her order will not arrive before her trip.",
     "The navy model will be sold out.",
     "Her flight will be delayed."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Reyes さんに起こりそうな問題を推測する問題。",
    "s2": "メールで10月22日に出発すると述べている。プレスリリースでは products will start shipping on October 24 とある。",
    "s3": "発送開始が出発後なので、旅行前には届かないと考えられる。(B) が正解。",
    "point": "「希望の日付」と「実際のスケジュール」を比べると問題点が見えてくる。"
   },
   {
    "q": "What gift should Ms. Reyes receive?",
    "choices": [
     "A discount coupon",
     "Extra ear tips",
     "Free express shipping",
     "A charging case cover"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Reyes さんが受け取れる特典を問う問題。",
    "s2": "メールで予約特典について問い合わせている。プレスリリースに Customers who preorder will receive a free cover for the charging case とある。",
    "s3": "(D) が正解。",
    "point": "the gift that comes with preorders → 文書1で具体的に何かを確認する。"
   }
  ],
  "vocab": [
   [
    "exclusively",
    "独占的に、〜限定で"
   ],
   [
    "preorder",
    "予約注文（する）"
   ],
   [
    "run out",
    "尽きる"
   ],
   [
    "partway through",
    "途中で"
   ],
   [
    "confirm",
    "確認する"
   ]
  ]
 },
 {
  "id": "D008",
  "kind": "double",
  "title": "料理教室の申込み",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Web page",
    "title": "Harbor Kitchen Cooking Studio — November Classes",
    "table": {
     "head": [
      "Class",
      "Date",
      "Instructor",
      "Fee"
     ],
     "rows": [
      [
       "Knife Skills Basics",
       "Saturday, November 4",
       "Paulo Silva",
       "$40"
      ],
      [
       "Thai Curries",
       "Saturday, November 11",
       "Nina Park",
       "$55"
      ],
      [
       "Fresh Pasta",
       "Saturday, November 18",
       "Paulo Silva",
       "$50"
      ],
      [
       "Holiday Desserts",
       "Saturday, November 25",
       "Emma Clarke",
       "$60"
      ]
     ]
    },
    "paras": [
     "All classes run from 10:00 A.M. to 1:00 P.M., and the cost of ingredients is included. Studio members receive 15% off all class fees. Cancellations made at least 72 hours before a class are eligible for a full refund."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "info@harborkitchen.com"
     ],
     [
      "From",
      "Jordan Lee"
     ],
     [
      "Date",
      "November 9"
     ],
     [
      "Subject",
      "Class registration"
     ]
    ],
    "paras": [
     "Hello,",
     "I took Mr. Silva's class last Saturday and enjoyed it very much. I learned techniques I can use every day.",
     "I would like to sign up for his other class this month for myself and my sister. She cannot eat eggs, however. Would it be possible to adjust the recipe so that she can join us?",
     "I am a studio member, so please apply the member discount to my fee.",
     "Thanks,\nJordan Lee"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is true about all of the classes?",
    "choices": [
     "They are taught by the same instructor.",
     "They include the cost of ingredients.",
     "They are held in the evening.",
     "They require advance payment."
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "すべてのクラスに共通することを問う問題。",
    "s2": "All classes ... the cost of ingredients is included とある。",
    "s3": "(B) が正解。(A) 講師は3人、(C) 午前10時から。",
    "point": "All ~ の注記は「全部に共通」問題の根拠。"
   },
   {
    "q": "Which class did Mr. Lee most likely take?",
    "choices": [
     "Thai Curries",
     "Fresh Pasta",
     "Knife Skills Basics",
     "Holiday Desserts"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Lee さんが受けたクラスを推測する問題。",
    "s2": "メール（11月9日）で I took Mr. Silva's class last Saturday とある。last Saturday は11月4日で、表では11月4日は Paulo Silva の Knife Skills Basics。",
    "s3": "(C) が正解。",
    "point": "「先週の土曜日」と講師名の2つの条件で表を絞り込む。"
   },
   {
    "q": "Which class does Mr. Lee want to attend next?",
    "choices": [
     "Thai Curries",
     "Fresh Pasta",
     "Knife Skills Basics",
     "Holiday Desserts"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Lee さんが次に受けたいクラスを推測する問題。",
    "s2": "his other class this month（Silva さんの今月のもう1つのクラス）とある。表で Silva さんのもう1つのクラスは11月18日の Fresh Pasta。",
    "s3": "(B) が正解。",
    "point": "his other class のような表現は、表の中で同じ人物の別の行を探すサイン。"
   },
   {
    "q": "What does Mr. Lee ask the studio to do?",
    "choices": [
     "Change a recipe for a dietary need",
     "Move a class to a later time",
     "Refund a class fee",
     "Send him a list of ingredients"
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Lee さんの依頼内容を問う問題。",
    "s2": "She cannot eat eggs ... Would it be possible to adjust the recipe so that she can join us? とある。",
    "s3": "卵が食べられないという食事上の制限に合わせてレシピの変更を頼んでいるので (A) が正解。",
    "point": "cannot eat ~ → dietary need / restriction は言い換えの定番。"
   },
   {
    "q": "How much will Mr. Lee most likely pay for his own place in the class?",
    "choices": [
     "$40.00",
     "$34.00",
     "$50.00",
     "$42.50"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Lee さん自身の受講料を推測する問題。",
    "s2": "希望のクラスは Fresh Pasta（$50）。Lee さんは会員で、ウェブページに Studio members receive 15% off とある。",
    "s3": "$50 × 0.85 = $42.50。(D) が正解。",
    "point": "「どのクラスか（クロス）」→「割引の条件（クロス）」→ 計算、と段階を踏む問題。前の設問の答えを利用できる。"
   }
  ],
  "vocab": [
   [
    "eligible for ~",
    "〜の対象となる"
   ],
   [
    "sign up for ~",
    "〜に申し込む"
   ],
   [
    "adjust",
    "調整する"
   ],
   [
    "dietary",
    "食事の"
   ],
   [
    "apply",
    "適用する"
   ]
  ]
 },
 {
  "id": "D009",
  "kind": "double",
  "title": "新しい通勤鉄道の開業",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Article",
    "title": "Coastal Times — May 5\nGreenway Line to Open Next Month",
    "paras": [
     "The Greenway Line, a new commuter rail line connecting Westport with Central Terminal downtown, will open on June 15. Trains will run every 12 minutes during rush hours and every 20 minutes at other times. The trip will take 25 minutes, compared with about 50 minutes by bus.",
     "To encourage residents to try the service, rides will be free on weekends during the first month of operation.",
     "However, the Harbor Street station, one of the line's six stations, will not open until September because of construction delays. Trains will pass through the station without stopping until then."
    ]
   },
   {
    "label": "Letter to the editor",
    "head": [
     [
      "Date",
      "June 30"
     ]
    ],
    "paras": [
     "To the Editor:",
     "I live near Harbor Street and had been looking forward to the opening of the Greenway Line. Unfortunately, because my station is not yet in service, I still have to take the bus downtown, which takes nearly an hour each way.",
     "I appreciate the city's effort to attract riders with free weekend rides. However, residents like me have not been able to benefit from the offer. I hope the city will consider offering the same promotion to our neighborhood once our station opens.",
     "Mei Lin"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the article mainly about?",
    "choices": [
     "A bus route that is being discontinued",
     "Changes to downtown parking rules",
     "The opening of a new transportation service",
     "A plan to build a new bus terminal"
    ],
    "answer": 2,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "記事の主題を問う問題。",
    "s2": "見出しと第1文で新しい通勤鉄道 Greenway Line が6月15日に開業すると伝えている。",
    "s3": "commuter rail line を transportation service と言い換えた (C) が正解。",
    "point": "記事の主題は見出しと第1段落でほぼ決まる。"
   },
   {
    "q": "According to the article, how long will a trip on the Greenway Line take?",
    "choices": [
     "25 minutes",
     "12 minutes",
     "20 minutes",
     "50 minutes"
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "Greenway Line の所要時間を問う問題。",
    "s2": "The trip will take 25 minutes とある。",
    "s3": "(A) が正解。12分・20分は運行間隔、50分はバスの所要時間。",
    "point": "数字が多い文では、何の数字かをセットで読む（間隔・所要時間・比較対象）。"
   },
   {
    "q": "Why does Ms. Lin still take the bus?",
    "choices": [
     "She works on weekends.",
     "The trains are too crowded.",
     "Train tickets are too expensive.",
     "Work on her local station has been delayed."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Lin さんがまだバスを使っている理由を問う問題。",
    "s2": "手紙で Harbor Street の近くに住み my station is not yet in service と述べている。記事では Harbor Street station は construction delays のため9月まで開業しないとある。",
    "s3": "(D) が正解。",
    "point": "手紙の my station を、記事の Harbor Street station と結びつけるのがポイント。"
   },
   {
    "q": "When will Ms. Lin most likely begin using the Greenway Line?",
    "choices": [
     "In June",
     "In September",
     "In July",
     "In December"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Lin さんが Greenway Line を使い始める時期を推測する問題。",
    "s2": "Lin さんの最寄りは Harbor Street 駅で、記事によると同駅は9月に開業する。",
    "s3": "(B) が正解。",
    "point": "前の設問で特定した情報（最寄り駅）を次の設問でも使う。"
   },
   {
    "q": "What does Ms. Lin request?",
    "choices": [
     "That bus fares be reduced",
     "That more trains run on weekends",
     "That a new station be built",
     "That a promotional offer be repeated for her area"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Lin さんの要望を問う問題。",
    "s2": "I hope the city will consider offering the same promotion to our neighborhood once our station opens とある。",
    "s3": "無料乗車キャンペーンを自分の地域にも実施してほしいという要望なので (D) が正解。",
    "point": "I hope ~ / I would like ~ の後に要望が来る。"
   }
  ],
  "vocab": [
   [
    "commuter",
    "通勤者（用の）"
   ],
   [
    "encourage",
    "促す"
   ],
   [
    "in service",
    "運行中で、使用中で"
   ],
   [
    "benefit from ~",
    "〜の恩恵を受ける"
   ],
   [
    "promotion",
    "販売促進（キャンペーン）"
   ]
  ]
 },
 {
  "id": "D010",
  "kind": "double",
  "title": "印刷会社の請求書",
  "level": 3,
  "targetSec": 300,
  "passages": [
   {
    "label": "Invoice",
    "title": "Rapid Print Co. — Invoice #4471\nDate: August 3　Customer: Greenfield Dental Clinic",
    "table": {
     "head": [
      "Item",
      "Qty",
      "Unit price",
      "Amount"
     ],
     "rows": [
      [
       "Business cards (premium paper)",
       "500",
       "$0.10",
       "$50.00"
      ],
      [
       "Appointment reminder cards",
       "1,000",
       "$0.08",
       "$80.00"
      ],
      [
       "Clinic brochure (color, folded)",
       "300",
       "$0.60",
       "$180.00"
      ],
      [
       "Brochure design fee",
       "1",
       "$75.00",
       "$75.00"
      ],
      [
       "Total",
       "",
       "",
       "$385.00"
      ]
     ]
    },
    "paras": [
     "Payment is due by September 2. Customers who pay within 10 days of the invoice date will receive a 5% discount. Questions: billing@rapidprint.com"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "billing@rapidprint.com"
     ],
     [
      "From",
      "Dr. Ana Torres"
     ],
     [
      "Date",
      "August 6"
     ],
     [
      "Subject",
      "Invoice #4471"
     ]
    ],
    "paras": [
     "Hello,",
     "Thank you for the quick delivery of our printed materials. However, I found two problems with the invoice.",
     "First, we ordered 200 brochures, not 300, and only 200 were in the boxes we received. Second, our receptionist designed the brochure herself and sent you the finished file, so there should be no design charge.",
     "Please send us a corrected invoice. We would like to pay by the end of this week.",
     "Ana Torres"
    ]
   }
  ],
  "questions": [
   {
    "q": "Which item did Greenfield Dental Clinic order in the largest quantity?",
    "choices": [
     "Business cards",
     "Appointment reminder cards",
     "Brochures",
     "Envelopes"
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "最も多く注文した品目を問う問題。",
    "s2": "請求書の Qty 欄で Appointment reminder cards が1,000枚と最多。",
    "s3": "(B) が正解。",
    "point": "表問題は「どの列を見るか」を設問から決めてから表を見る。"
   },
   {
    "q": "What is suggested about the invoice?",
    "choices": [
     "It lists more brochures than were delivered.",
     "It was sent to the wrong clinic.",
     "It has already been paid.",
     "It does not include a due date."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "請求書について推測できることを問う問題。",
    "s2": "請求書ではパンフレット300部。メールでは we ordered 200 brochures ... only 200 were in the boxes とある。",
    "s3": "実際より多い部数が記載されているので (A) が正解。",
    "point": "請求書・注文書とメールの数字の食い違いを探すのは定番のクロス問題。"
   },
   {
    "q": "Why does Dr. Torres object to one of the charges?",
    "choices": [
     "The price was higher than quoted.",
     "The items arrived late.",
     "Her clinic prepared the design itself.",
     "The paper quality was poor."
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Torres さんが料金の1つに異議を唱える理由を問う問題。",
    "s2": "our receptionist designed the brochure herself ... so there should be no design charge とある。",
    "s3": "(C) が正解。",
    "point": "so there should be ~ の前に理由が書かれている。"
   },
   {
    "q": "What should the corrected total be before any discount?",
    "choices": [
     "$310.00",
     "$325.00",
     "$265.00",
     "$250.00"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "訂正後の合計金額（割引前）を問う問題。",
    "s2": "パンフレットは300部→200部で $0.60 × 100 = $60 減る。デザイン料 $75 も不要。",
    "s3": "$385 − $60 − $75 = $250。(D) が正解。",
    "point": "Part 7 でも簡単な計算問題が出る。単価×数量を確認して落ち着いて計算する。"
   },
   {
    "q": "What will the clinic most likely receive if it pays this week?",
    "choices": [
     "Free delivery",
     "A 5% discount",
     "Extra business cards",
     "A refund of the design fee only"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "今週中に支払った場合に受けられるものを推測する問題。",
    "s2": "請求書は8月3日付で、10日以内の支払いで5%割引。メール（8月6日）で今週末までに支払いたいと述べている。",
    "s3": "10日以内に支払うことになるので (B) が正解。",
    "point": "「いつ払うか（文書2）」と「割引の条件（文書1）」を組み合わせる。"
   }
  ],
  "vocab": [
   [
    "invoice",
    "請求書"
   ],
   [
    "due",
    "支払期限で"
   ],
   [
    "brochure",
    "パンフレット"
   ],
   [
    "object to ~",
    "〜に異議を唱える"
   ],
   [
    "corrected",
    "訂正された"
   ]
  ]
 },
 {
  "id": "T006",
  "kind": "triple",
  "title": "ホテルのイベント担当者採用",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "Job posting",
    "title": "Lindale Hotel — Event Coordinator",
    "paras": [
     "The Lindale Hotel is looking for an Event Coordinator to plan and manage conferences, weddings, and banquets held at the hotel.",
     "Requirements:\n• At least three years of experience in event planning\n• Strong organizational skills\n• Availability to work some evenings and weekends\n• Fluency in Spanish is preferred",
     "The position begins on September 1. Applications must be submitted through our careers page by July 15."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Omar Haddad"
     ],
     [
      "From",
      "Rachel Kim, Human Resources"
     ],
     [
      "Date",
      "July 20"
     ],
     [
      "Subject",
      "Interview invitation"
     ]
    ],
    "paras": [
     "Dear Mr. Haddad,",
     "Thank you for applying for the Event Coordinator position. We would like to invite you for an interview. Interviews will be held at the hotel on July 27 and 28.",
     "You will first meet with our Events Manager, Tom Ruiz, and then take a short tour of our banquet facilities. Please bring a portfolio of events you have organized.",
     "Kindly let me know which day you prefer.",
     "Rachel Kim"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Rachel Kim"
     ],
     [
      "From",
      "Omar Haddad"
     ],
     [
      "Date",
      "July 21"
     ],
     [
      "Subject",
      "RE: Interview invitation"
     ]
    ],
    "paras": [
     "Dear Ms. Kim,",
     "Thank you for the invitation. I would prefer July 28, as I will be managing a wedding reception for my current employer, the Bayview Conference Center, on July 27. I have worked there for four years.",
     "I will bring photos and plans from several events, including a trade show for 2,000 guests. As I grew up in Mexico City, I would also be glad to assist your Spanish-speaking guests.",
     "One more thing: my current contract requires me to give four weeks' notice. Would it be possible to start on September 15 instead?",
     "Best regards,\nOmar Haddad"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is indicated about the position?",
    "choices": [
     "It is a part-time job.",
     "It is based at a conference center.",
     "It may involve weekend work.",
     "It requires a university degree."
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "職について言えることを問う問題。",
    "s2": "Requirements に Availability to work some evenings and weekends とある。",
    "s3": "(C) が正解。",
    "point": "Requirements の箇条書きは detail / NOT 問題の宝庫。"
   },
   {
    "q": "What will Mr. Haddad do first on the day of his interview?",
    "choices": [
     "Meet with Mr. Ruiz",
     "Tour the banquet facilities",
     "Submit an application form",
     "Speak with Ms. Kim"
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "面接当日に最初にすることを問う問題。",
    "s2": "You will first meet with our Events Manager, Tom Ruiz, and then take a short tour とある。",
    "s3": "(A) が正解。",
    "point": "first / then / after that など順序を示す語に注目。"
   },
   {
    "q": "What is suggested about Mr. Haddad?",
    "choices": [
     "He applied after the deadline.",
     "He has worked at the Lindale Hotel before.",
     "He plans to move to Mexico City.",
     "He meets the experience requirement."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "Haddad さんについて推測できることを問う問題。",
    "s2": "求人の条件は At least three years of experience。Haddad さんは現在の職場で4年間働いており、イベントを運営している。",
    "s3": "経験年数の条件を満たしているので (D) が正解。",
    "point": "応募者の経歴（文書3）× 応募条件（文書1）は採用系の定番クロス問題。"
   },
   {
    "q": "What is NOT mentioned in Mr. Haddad's e-mail?",
    "choices": [
     "The reason he cannot come on July 27",
     "Materials he will bring",
     "His salary expectations",
     "A request about his start date"
    ],
    "answer": 2,
    "qtype": "not",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "Haddad さんのメールに書かれていないものを選ぶNOT問題。",
    "s2": "(A) 27日は結婚披露宴の担当、(B) 写真や企画書、(D) 9月15日開始の希望はメールにある。",
    "s3": "給与の希望は書かれていないので (C) が正解。",
    "point": "トリプルのNOT問題も、対象の文書（ここでは文書3）だけを丁寧に照合すればよい。"
   },
   {
    "q": "How does Mr. Haddad's request differ from the job posting?",
    "choices": [
     "He wants to work only on weekdays.",
     "He would like to begin two weeks later than planned.",
     "He prefers to interview by phone.",
     "He wants a different job title."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "Haddad さんの希望が求人とどう違うかを問う問題。",
    "s2": "求人では The position begins on September 1。Haddad さんは start on September 15 を希望している。",
    "s3": "2週間遅い開始を希望しているので (B) が正解。",
    "point": "日付の差を計算して「2週間後」などに言い換えた選択肢を選ぶ。"
   }
  ],
  "vocab": [
   [
    "banquet",
    "宴会"
   ],
   [
    "organizational",
    "組織力の"
   ],
   [
    "fluency",
    "流暢さ"
   ],
   [
    "portfolio",
    "作品集、実績集"
   ],
   [
    "give notice",
    "退職の通知をする"
   ]
  ]
 },
 {
  "id": "T007",
  "kind": "triple",
  "title": "家具店のセールと返品",
  "level": 2,
  "targetSec": 360,
  "passages": [
   {
    "label": "Advertisement",
    "title": "Oakridge Home Furnishings — Summer Sale, July 1–14",
    "paras": [
     "• 20% off all sofas and dining tables\n• 30% off all outdoor furniture\n• Free delivery on purchases over $500 within 30 km of the store",
     "Please note: Sale items cannot be returned for a refund, but they may be exchanged within 14 days of delivery."
    ]
   },
   {
    "label": "Receipt",
    "title": "Oakridge Home Furnishings — Receipt\nDate: July 9　Customer: Ben Walsh",
    "table": {
     "head": [
      "Item",
      "Price",
      "Discount",
      "Amount"
     ],
     "rows": [
      [
       "Patio set (table + 4 chairs)",
       "$900.00",
       "−$270.00",
       "$630.00"
      ],
      [
       "Floor lamp",
       "$80.00",
       "—",
       "$80.00"
      ],
      [
       "Delivery",
       "",
       "",
       "$0.00"
      ],
      [
       "Total",
       "",
       "",
       "$710.00"
      ]
     ]
    },
    "paras": [
     "Scheduled delivery: July 12"
    ]
   },
   {
    "label": "Customer review",
    "title": "Ben Walsh — posted July 20 ★★★☆☆",
    "paras": [
     "My order was delivered on the scheduled day, and the delivery crew was very polite. Unfortunately, one of the chairs had a crack in its leg.",
     "When I called the store, they offered to exchange the chair, but the replacement will not arrive until mid-August. I asked for my money back instead, but I was told that this was not possible.",
     "On a positive note, the floor lamp looks wonderful in our living room."
    ]
   }
  ],
  "questions": [
   {
    "q": "What is indicated about the sale?",
    "choices": [
     "Discounts vary depending on the type of item.",
     "It lasts for one month.",
     "All items can be returned for a refund.",
     "Delivery is free for all customers."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "セールについて言えることを問う問題。",
    "s2": "ソファとダイニングテーブルは20%引き、アウトドア家具は30%引きとある。",
    "s3": "商品の種類によって割引率が異なるので (A) が正解。",
    "point": "広告の箇条書きを比べて「違い」に気づけるかを問う問題。"
   },
   {
    "q": "What is suggested about the patio set?",
    "choices": [
     "It was sold at full price.",
     "It was delivered separately.",
     "It is classified as outdoor furniture.",
     "It was a display model."
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "パティオセットについて推測できることを問う問題。",
    "s2": "レシートで $900 から $270 引き＝30%引き。広告で30%引きなのは outdoor furniture。",
    "s3": "(C) が正解。",
    "point": "割引額 ÷ 定価で割引率を出し、広告の条件と照合する。"
   },
   {
    "q": "Why was Mr. Walsh not charged for delivery?",
    "choices": [
     "He used a coupon.",
     "He is a store member.",
     "He picked up the items himself.",
     "His purchase exceeded a certain amount."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "配送料がかからなかった理由を推測する問題。",
    "s2": "広告に Free delivery on purchases over $500、レシートの合計は $710。",
    "s3": "購入額が$500を超えていたので (D) が正解。",
    "point": "「〜ドル以上で送料無料」はTOEIC頻出の条件。レシートの金額と照合。"
   },
   {
    "q": "Why was Mr. Walsh's request for a refund refused?",
    "choices": [
     "He reported the problem too late.",
     "He bought the item during a sale.",
     "He lost his receipt.",
     "The chair was not damaged."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "返金を断られた理由を推測する問題。",
    "s2": "レビューで返金を求めたが断られたとある。レシートの日付7月9日はセール期間（7月1〜14日）中で、広告に Sale items cannot be returned for a refund とある。",
    "s3": "セール品だったため返金できないので (B) が正解。",
    "point": "トリプルでは「購入日（文書2）→ セール期間（文書1）→ 規則（文書1）→ 出来事（文書3）」と3文書をたどる。"
   },
   {
    "q": "What does Mr. Walsh say about the floor lamp?",
    "choices": [
     "It arrived late.",
     "It was the wrong color.",
     "It was more expensive than expected.",
     "He is pleased with it."
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "フロアランプについての Walsh さんの意見を問う問題。",
    "s2": "On a positive note, the floor lamp looks wonderful とある。",
    "s3": "(D) が正解。",
    "point": "On a positive note（良い点としては）は肯定的な内容が続く合図。"
   }
  ],
  "vocab": [
   [
    "outdoor furniture",
    "屋外用家具"
   ],
   [
    "exchange",
    "交換する"
   ],
   [
    "crew",
    "作業班"
   ],
   [
    "replacement",
    "交換品"
   ],
   [
    "on a positive note",
    "良い点としては"
   ]
  ]
 },
 {
  "id": "T008",
  "kind": "triple",
  "title": "アパートの部屋探し",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "Web page",
    "title": "Maple Court Apartments — Available Units",
    "table": {
     "head": [
      "Unit",
      "Bedrooms",
      "Monthly rent",
      "Available from"
     ],
     "rows": [
      [
       "2A",
       "1",
       "$1,150",
       "Now"
      ],
      [
       "3C",
       "2",
       "$1,480",
       "October 1"
      ],
      [
       "4B",
       "2",
       "$1,620 (with balcony)",
       "November 1"
      ],
      [
       "5D",
       "3",
       "$1,950",
       "October 15"
      ]
     ]
    },
    "paras": [
     "Pets are permitted only in units on the second and third floors. A parking space can be rented for $75 per month. Please contact the leasing office to arrange a viewing."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Maple Court Leasing Office"
     ],
     [
      "From",
      "Hana Sato"
     ],
     [
      "Date",
      "September 3"
     ],
     [
      "Subject",
      "Apartment inquiry"
     ]
    ],
    "paras": [
     "Hello,",
     "I am relocating to the area for a new job that starts on October 6, and I am looking for a two-bedroom apartment. My budget is $1,500 per month at most, including parking. I also have a small dog.",
     "I saw one unit on your Web site that seems to meet my needs. Would it be possible to see it this week?",
     "Hana Sato"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Hana Sato"
     ],
     [
      "From",
      "Carl Diaz, Leasing Agent"
     ],
     [
      "Date",
      "September 4"
     ],
     [
      "Subject",
      "RE: Apartment inquiry"
     ]
    ],
    "paras": [
     "Dear Ms. Sato,",
     "I have scheduled a viewing of the unit for Thursday, September 6, at 5:30 P.M. Please note that the unit will be repainted before the new tenant moves in.",
     "Regarding parking, all of our spaces are currently rented. One may become available in November. Until then, free street parking is available on Elm Road.",
     "Carl Diaz"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is true about Maple Court Apartments?",
    "choices": [
     "All units have a balcony.",
     "Pets are allowed on every floor.",
     "Parking costs an additional fee.",
     "Rent includes electricity."
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "Maple Court について正しいことを問う問題。",
    "s2": "A parking space can be rented for $75 per month とある。",
    "s3": "(C) が正解。(B) ペットは2・3階のみ。",
    "point": "only がついた条件（2・3階のみ）は、選択肢で every / all にすり替えられやすい。"
   },
   {
    "q": "Which unit is Ms. Sato most likely interested in?",
    "choices": [
     "2A",
     "3C",
     "4B",
     "5D"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Sato さんが関心を持っている部屋を推測する問題。",
    "s2": "条件は「2寝室」「月$1,500以下」「犬可（2・3階）」「10月6日の仕事開始に間に合う」。3C は3階・2寝室・$1,480・10月1日入居可。",
    "s3": "すべての条件を満たすのは3Cなので (B) が正解。",
    "point": "条件を表にチェックしていく問題。条件は文書2から、データは文書1から集める。"
   },
   {
    "q": "Why would Unit 5D NOT be suitable for Ms. Sato?",
    "choices": [
     "It has only one bedroom.",
     "It is not available until December.",
     "It is too small for her family.",
     "Its rent is above her budget."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "5D が Sato さんに合わない理由を推測する問題。",
    "s2": "5D の家賃は $1,950、Sato さんの予算は最大 $1,500。",
    "s3": "(D) が正解。なお5Dは5階なのでペットも不可で、二重に条件に合わない。",
    "point": "NOT suitable の理由を問う問題は、相手の条件（予算・広さ・時期・ペット）を1つずつ表に当てはめて確認する。"
   },
   {
    "q": "What does Mr. Diaz say about parking?",
    "choices": [
     "No spaces are available at the moment.",
     "Parking is free for new tenants.",
     "A space has been reserved for Ms. Sato.",
     "Street parking is not allowed."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "Diaz さんが駐車場について述べていることを問う問題。",
    "s2": "all of our spaces are currently rented とある。",
    "s3": "(A) が正解。",
    "point": "currently rented ＝ no spaces available の言い換え。"
   },
   {
    "q": "What will Ms. Sato's monthly housing cost most likely be when she first moves in?",
    "choices": [
     "$1,555",
     "$1,500",
     "$1,480",
     "$1,620"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "入居当初の毎月の住居費を推測する問題。",
    "s2": "3C の家賃は $1,480。駐車場（$75）は空きがなく、11月までは無料の路上駐車を使うことになる。",
    "s3": "当初は家賃のみの $1,480 となるので (C) が正解。",
    "point": "3文書すべてを使う最難関タイプ。「部屋の特定」→「家賃」→「駐車場の状況」と順に確定させる。"
   }
  ],
  "vocab": [
   [
    "relocate",
    "引っ越す、転居する"
   ],
   [
    "at most",
    "多くても"
   ],
   [
    "viewing",
    "内見"
   ],
   [
    "tenant",
    "入居者"
   ],
   [
    "leasing office",
    "賃貸管理事務所"
   ]
  ]
 },
 {
  "id": "T009",
  "kind": "triple",
  "title": "資源ごみ回収の新スケジュール",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "Notice",
    "title": "City of Elmwood — New Recycling Schedule",
    "paras": [
     "Starting April 1, Elmwood will introduce a new recycling schedule. Glass will now be collected separately from paper and plastic, once a month.",
     "Residents should place their recycling bins at the curb by 7:00 A.M. on their collection day. Bins placed outside after 7:00 A.M. will not be emptied until the next scheduled collection.",
     "Collection days for each zone are shown in the table below. Printed copies of the schedule are available at City Hall."
    ]
   },
   {
    "label": "Schedule",
    "title": "Recycling Collection by Zone",
    "table": {
     "head": [
      "Zone",
      "Paper & Plastic",
      "Glass"
     ],
     "rows": [
      [
       "North",
       "Every Monday",
       "1st Wednesday of the month"
      ],
      [
       "South",
       "Every Tuesday",
       "2nd Wednesday of the month"
      ],
      [
       "East",
       "Every Thursday",
       "3rd Wednesday of the month"
      ],
      [
       "West",
       "Every Friday",
       "4th Wednesday of the month"
      ]
     ]
    }
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Elmwood Public Works"
     ],
     [
      "From",
      "Grant Fischer"
     ],
     [
      "Date",
      "Thursday, April 10"
     ],
     [
      "Subject",
      "Glass collection"
     ]
    ],
    "paras": [
     "To whom it may concern:",
     "Yesterday, Wednesday, April 9, I put my glass recycling out at 6:30 A.M., but it was not collected. My paper and plastic were picked up this morning as usual, so I don't understand what went wrong.",
     "I don't use the Internet very often. Could you mail me a paper copy of the new schedule? My address is 52 Elm Street.",
     "Grant Fischer"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the purpose of the notice?",
    "choices": [
     "To announce a new recycling center",
     "To request volunteers",
     "To report the results of a survey",
     "To explain changes to a collection service"
    ],
    "answer": 3,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "お知らせの目的を問う問題。",
    "s2": "4月1日から新しいリサイクル回収スケジュールを導入し、ガラスを別回収にすると伝えている。",
    "s3": "(D) が正解。",
    "point": "Starting ~, ... will introduce a new ~ は「変更の説明」が目的。"
   },
   {
    "q": "What are residents instructed to do?",
    "choices": [
     "Put out their bins by a certain time",
     "Wash all glass bottles",
     "Register online",
     "Buy new recycling bins"
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "住民への指示を問う問題。",
    "s2": "Residents should place their recycling bins at the curb by 7:00 A.M. とある。",
    "s3": "(A) が正解。",
    "point": "should / must / are asked to の後は指示内容。"
   },
   {
    "q": "In which zone does Mr. Fischer most likely live?",
    "choices": [
     "North",
     "South",
     "East",
     "West"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "Fischer さんの住むゾーンを推測する問題。",
    "s2": "メールは4月10日（木）付で、紙とプラスチックは this morning（木曜）に回収されたとある。表で紙とプラスチックが木曜なのは East。",
    "s3": "(C) が正解。",
    "point": "this morning ＝ メールの日付の曜日。日付と曜日を表に当てはめる。"
   },
   {
    "q": "Why was Mr. Fischer's glass not collected?",
    "choices": [
     "He put it out after 7:00 A.M.",
     "He put it out on another zone's collection day.",
     "He used the wrong type of bin.",
     "The collection truck broke down."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "ガラスが回収されなかった理由を推測する問題。",
    "s2": "4月の水曜日は2日・9日・16日…なので、4月9日は第2水曜日＝South のガラス回収日。East の回収日は第3水曜日。出したのは6時30分なので時刻は問題ない。",
    "s3": "別のゾーンの回収日に出してしまったので (B) が正解。",
    "point": "「第○水曜日」を日付に変換するのはトリプル頻出の計算。(A) の時刻のひっかけにも注意。"
   },
   {
    "q": "When will Mr. Fischer's glass most likely be collected?",
    "choices": [
     "April 11",
     "April 14",
     "April 16",
     "April 23"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "ガラスが次に回収される日を推測する問題。",
    "s2": "East のガラス回収は第3水曜日。4月9日が第2水曜日なので、第3水曜日は4月16日。",
    "s3": "(C) が正解。",
    "point": "前の設問の答え（East・日付計算）を使って次の設問を解く。"
   }
  ],
  "vocab": [
   [
    "curb",
    "（歩道の）縁石"
   ],
   [
    "empty",
    "空にする"
   ],
   [
    "collection",
    "回収"
   ],
   [
    "zone",
    "地区"
   ],
   [
    "to whom it may concern",
    "ご担当者様"
   ]
  ]
 },
 {
  "id": "T010",
  "kind": "triple",
  "title": "プレゼン研修の申込み",
  "level": 2,
  "targetSec": 360,
  "passages": [
   {
    "label": "Flyer",
    "title": "Clearpoint Business Academy — Presentation Skills Workshop",
    "paras": [
     "Session 1 (Basic): Saturday, October 5\nSession 2 (Advanced): Saturday, October 12\nBoth sessions: 9:00 A.M.–4:00 P.M., Room 401, Clearpoint Downtown Center",
     "Fee: $180 per session, or $320 for both sessions.",
     "Participants in the Advanced session must have completed the Basic session or have equivalent experience. Participants in the Advanced session must bring a laptop computer."
    ]
   },
   {
    "label": "Registration form",
    "title": "Registration Form",
    "paras": [
     "Name: Victoria Chen\nCompany: Delta Analytics\nSession(s): Advanced only\nPayment method: Invoice to company",
     "Comments: I completed a similar course at my previous company last year. Unfortunately, I will not be able to bring a laptop."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Victoria Chen"
     ],
     [
      "From",
      "Leo Grant, Program Coordinator"
     ],
     [
      "Date",
      "September 28"
     ],
     [
      "Subject",
      "Your registration"
     ]
    ],
    "paras": [
     "Dear Ms. Chen,",
     "Thank you for registering. We have reviewed your comments, and your previous course will be accepted as equivalent experience.",
     "We can lend you a laptop for the day for a fee of $15. Please let me know if you would like to use this service.",
     "Also, please note that because of elevator maintenance on the upper floors, your session will be held in Room 210 instead.",
     "Leo Grant"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is indicated about the workshop?",
    "choices": [
     "It is held online.",
     "Participants pay less if they take both sessions.",
     "It is offered only to Clearpoint employees.",
     "Lunch is provided."
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "ワークショップについて言えることを問う問題。",
    "s2": "Fee: $180 per session, or $320 for both sessions とある。",
    "s3": "2回分なら $360 のところ $320 になるので (B) が正解。",
    "point": "料金表記から「セット割引」を読み取る問題。"
   },
   {
    "q": "Why was Ms. Chen allowed to skip the Basic session?",
    "choices": [
     "She had taken a comparable course.",
     "She is an instructor at the academy.",
     "The Basic session was full.",
     "Her company paid an extra fee."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "Chen さんが基礎編を受けずに済んだ理由を問う問題。",
    "s2": "チラシに Advanced は Basic 修了 or equivalent experience が条件とある。申込書に以前の会社で同様の講座を受けたとあり、メールで accepted as equivalent experience と認められている。",
    "s3": "(A) が正解。similar → comparable の言い換え。",
    "point": "条件（文書1）→ 本人の申告（文書2）→ 承認（文書3）の3段階。"
   },
   {
    "q": "What problem does Ms. Chen mention?",
    "choices": [
     "She cannot attend on October 12.",
     "Her company will not pay the fee.",
     "She does not know the location.",
     "She cannot meet one of the session's requirements."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Chen さんが述べている問題を問う問題。",
    "s2": "申込書に I will not be able to bring a laptop とあり、チラシでは Advanced の参加者は must bring a laptop computer。",
    "s3": "条件の1つを満たせないので (D) が正解。",
    "point": "本人は「問題」と書いていなくても、規則と照らすと問題になることを見抜く。"
   },
   {
    "q": "What does Mr. Grant offer to do?",
    "choices": [
     "Reduce the session fee",
     "Move Ms. Chen to a later session",
     "Provide a device for a charge",
     "Send the course materials in advance"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "Grant さんが申し出ていることを問う問題。",
    "s2": "We can lend you a laptop for the day for a fee of $15. とある。",
    "s3": "laptop を device、fee を charge と言い換えた (C) が正解。",
    "point": "laptop → device、fee → charge。具体→抽象の言い換えはTOEICの基本。"
   },
   {
    "q": "Where will Ms. Chen's session most likely take place?",
    "choices": [
     "In Room 401",
     "In Room 210",
     "At Delta Analytics",
     "At a hotel"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "Chen さんのセッションの会場を問う問題。",
    "s2": "チラシでは Room 401 だが、メールで your session will be held in Room 210 instead と変更が伝えられている。",
    "s3": "(B) が正解。(A) は変更前の部屋でひっかけ。",
    "point": "トリプルの文書3は「変更のお知らせ」になりやすい。文書1の情報が上書きされていないか必ず確認。"
   }
  ],
  "vocab": [
   [
    "equivalent",
    "同等の"
   ],
   [
    "comparable",
    "同程度の"
   ],
   [
    "lend",
    "貸す"
   ],
   [
    "maintenance",
    "保守点検"
   ],
   [
    "instead",
    "代わりに"
   ]
  ]
 },
 {
  "id": "D011",
  "kind": "double",
  "title": "レストランの予約変更",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Web page",
    "title": "Olivetto Trattoria — Private Dining",
    "paras": [
     "Olivetto Trattoria's private dining room seats up to 16 guests and is ideal for business dinners, birthdays, and family celebrations.",
     "Reservations for the private room must be made at least five days in advance. A deposit of $100 is required at the time of booking and will be deducted from the final bill.",
     "Groups of 12 or more are asked to choose from our set menus: the Classic Menu ($38 per person) or the Chef's Tasting Menu ($55 per person). Smaller groups may order from the regular menu.",
     "Changes to the number of guests can be made up to 48 hours before the reservation."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "events@olivettotrattoria.com"
     ],
     [
      "From",
      "Rebecca Liu"
     ],
     [
      "Date",
      "March 18"
     ],
     [
      "Subject",
      "Reservation for March 22"
     ]
    ],
    "paras": [
     "Hello,",
     "I reserved your private dining room for a retirement dinner on Saturday, March 22, for 14 people, and we chose the Classic Menu. I have just learned that four of the guests will not be able to come because of a schedule conflict.",
     "Since the number of guests has dropped, we would prefer to order individually from the regular menu rather than from a set menu. Could you please update our reservation?",
     "Also, the guest of honor has a nut allergy. Please let the kitchen know.",
     "Thank you,\nRebecca Liu"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is indicated about the private dining room?",
    "choices": [
     "It is available only on weekends.",
     "It must be reserved one month ahead.",
     "It can hold more than 20 people.",
     "It requires a payment when it is booked."
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "個室について言えることを問う問題。",
    "s2": "A deposit of $100 is required at the time of booking とある。",
    "s3": "予約時に支払いが必要なので (D) が正解。deposit → payment の言い換え。(C) は最大16人、(B) は5日前まで。",
    "point": "deposit（手付金）は「予約時の支払い」と言い換えられることが多い。"
   },
   {
    "q": "What is the purpose of the e-mail?",
    "choices": [
     "To cancel a reservation",
     "To request a different date",
     "To complain about a meal",
     "To change details of a booking"
    ],
    "answer": 3,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "メールの目的を問う問題。",
    "s2": "人数が減ったことを伝え、Could you please update our reservation? と頼んでいる。",
    "s3": "予約内容の変更を求めているので (D) が正解。キャンセルではない。",
    "point": "目的問題は「依頼の文（Could you〜?）」に答えがあることが多い。"
   },
   {
    "q": "How many people will most likely attend the dinner?",
    "choices": [
     "4",
     "10",
     "14",
     "16"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "夕食会の参加人数を問う問題。",
    "s2": "14人で予約したが、four of the guests will not be able to come とある。",
    "s3": "14 − 4 = 10 なので (B) が正解。",
    "point": "数字は計算が必要なことがある。文書の数字をそのまま選ばない。"
   },
   {
    "q": "Why can Ms. Liu's group order from the regular menu?",
    "choices": [
     "The group is now smaller than 12 people.",
     "The Classic Menu is no longer offered.",
     "She paid an additional deposit.",
     "The guest of honor has an allergy."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Liu さんのグループが通常メニューから注文できる理由を問う問題。",
    "s2": "ウェブページに Groups of 12 or more はセットメニュー、Smaller groups may order from the regular menu とある。メールから人数は10人になった。",
    "s3": "12人未満になったので (A) が正解。",
    "point": "規則（文書1）×状況の変化（文書2）を組み合わせるクロス問題。"
   },
   {
    "q": "What is suggested about Ms. Liu's request?",
    "choices": [
     "It will cost an extra $100.",
     "It was sent too late to be accepted.",
     "It must be approved by the chef.",
     "It was made within the allowed time."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Liu さんの依頼について示唆されることを問う問題。",
    "s2": "人数変更は予約の48時間前まで可能。メールは3月18日で、予約は3月22日。",
    "s3": "4日前なので期限内。(D) が正解。",
    "point": "日付の差を計算させるのはクロス問題の定番。"
   }
  ],
  "vocab": [
   [
    "deposit",
    "手付金、保証金"
   ],
   [
    "deduct",
    "差し引く"
   ],
   [
    "in advance",
    "前もって"
   ],
   [
    "schedule conflict",
    "予定の重なり"
   ],
   [
    "guest of honor",
    "主賓"
   ]
  ]
 },
 {
  "id": "D012",
  "kind": "double",
  "title": "ソフトウェア研修のお知らせと質問",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Memo",
    "head": [
     [
      "To",
      "All staff"
     ],
     [
      "From",
      "Martin Hale, IT Department"
     ],
     [
      "Date",
      "June 2"
     ],
     [
      "Subject",
      "New expense-reporting software"
     ]
    ],
    "paras": [
     "Starting July 1, all expense reports must be submitted through ExpensePro, our new online system. Paper forms will no longer be accepted after June 30.",
     "To help everyone get started, the IT Department will hold one-hour training sessions in Conference Room C on June 12, June 19, and June 26, each beginning at 3:00 P.M. Please sign up for one session on the shared calendar.",
     "Employees who are unable to attend any of these sessions can watch a recorded version on the company intranet. However, the recording does not cover the mobile app, which allows you to photograph receipts and attach them directly to a report."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Martin Hale"
     ],
     [
      "From",
      "Priya Nair"
     ],
     [
      "Date",
      "June 5"
     ],
     [
      "Subject",
      "ExpensePro training"
     ]
    ],
    "paras": [
     "Hi Martin,",
     "I'm afraid I'll be visiting clients in Singapore from June 10 to June 28, so I won't be able to attend any of the training sessions. I'll watch the recording while I'm away.",
     "Since I travel a lot, the feature I'm most interested in is the one that lets me take pictures of receipts. Is there any material that explains how to use it? I'd like to start using it on this trip, if possible.",
     "Also, I have a few paper receipts from my May trip that I haven't submitted yet. I'll make sure to send them to Accounting before I leave.",
     "Thanks,\nPriya"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the main purpose of the memo?",
    "choices": [
     "To announce a change in a procedure",
     "To introduce a new IT staff member",
     "To request feedback on a software program",
     "To explain a new travel policy"
    ],
    "answer": 0,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "メモの主な目的を問う問題。",
    "s2": "経費報告を新しいシステム ExpensePro で提出するように変わることを知らせている。",
    "s3": "手続きの変更の告知なので (A) が正解。",
    "point": "冒頭の Starting July 1, ... must ... が変更の告知。"
   },
   {
    "q": "According to the memo, what is true about the recorded session?",
    "choices": [
     "It is available on June 12 only.",
     "It is shorter than the live sessions.",
     "It must be watched in Conference Room C.",
     "It does not explain one of the system's features."
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "録画についての正しい内容を問う問題。",
    "s2": "the recording does not cover the mobile app とある。",
    "s3": "機能の1つ（モバイルアプリ）を説明していないので (D) が正解。",
    "point": "However のあとは重要情報。設問の根拠になりやすい。"
   },
   {
    "q": "Why will Ms. Nair miss the training?",
    "choices": [
     "She has a scheduling conflict with a meeting.",
     "She will be on vacation.",
     "She already knows how to use the software.",
     "She will be on a business trip."
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Nair さんが研修に出られない理由を問う問題。",
    "s2": "I'll be visiting clients in Singapore from June 10 to June 28 とある。",
    "s3": "顧客訪問の出張なので (D) が正解。",
    "point": "visiting clients → business trip の言い換え。"
   },
   {
    "q": "What does Ms. Nair most likely need?",
    "choices": [
     "Instructions for the mobile app",
     "A login password for the intranet",
     "A paper expense form",
     "Approval for her travel"
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Nair さんが必要としていそうなものを問う問題。",
    "s2": "メールで領収書の写真を撮る機能の説明資料を求めている。メモではそれはモバイルアプリの機能で、録画では扱われない。",
    "s3": "モバイルアプリの使い方の説明が必要なので (A) が正解。",
    "point": "文書2の「写真を撮る機能」が文書1の「mobile app」だと結びつける。"
   },
   {
    "q": "What is suggested about Ms. Nair's May receipts?",
    "choices": [
     "They have been lost.",
     "They will be submitted after July 1.",
     "They must be photographed first.",
     "They can still be submitted on paper."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "5月分の領収書について示唆されることを問う問題。",
    "s2": "出発（6月10日）前に提出するとある。メモでは紙の書類は6月30日まで受け付ける。",
    "s3": "まだ紙で提出できるので (D) が正解。",
    "point": "期限（文書1）と本人の予定（文書2）を照らし合わせる。"
   }
  ],
  "vocab": [
   [
    "submit",
    "提出する"
   ],
   [
    "no longer",
    "もはや〜ない"
   ],
   [
    "sign up for",
    "〜に申し込む"
   ],
   [
    "attach",
    "添付する"
   ],
   [
    "receipt",
    "領収書"
   ]
  ]
 },
 {
  "id": "D013",
  "kind": "double",
  "title": "博物館の会員特典",
  "level": 1,
  "targetSec": 300,
  "passages": [
   {
    "label": "Brochure",
    "title": "Become a Member of the Redfield Museum of Science",
    "paras": [
     "Individual Membership — $60 per year\n• Free admission for one adult\n• 10% off at the museum gift shop",
     "Family Membership — $110 per year\n• Free admission for two adults and up to three children\n• 10% off at the gift shop\n• Two free tickets to the planetarium show",
     "Patron Membership — $250 per year\n• All Family benefits\n• Invitations to exhibit previews\n• Free parking in the museum garage",
     "Memberships can be purchased at the ticket counter or online at redfieldscience.org."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "members@redfieldscience.org"
     ],
     [
      "From",
      "Kenji Watanabe"
     ],
     [
      "Date",
      "August 9"
     ],
     [
      "Subject",
      "Membership question"
     ]
    ],
    "paras": [
     "Hello,",
     "My wife and I bought a membership last week so that we could bring our two daughters to the museum more often. We visited yesterday and used our two free planetarium tickets. The girls loved the show.",
     "When we arrived, however, we were asked to pay $12 to park in the museum garage. Was this charge correct? We had assumed that parking was included with our membership.",
     "Also, I heard that there will be a special dinosaur exhibit this fall. Could you tell me when it opens?",
     "Best regards,\nKenji Watanabe"
    ]
   }
  ],
  "questions": [
   {
    "q": "What benefit do all memberships include?",
    "choices": [
     "Free parking",
     "Invitations to previews",
     "Planetarium tickets",
     "A discount at the gift shop"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "すべての会員に共通する特典を問う問題。",
    "s2": "Individual と Family に 10% off at the gift shop があり、Patron は All Family benefits を含む。",
    "s3": "(D) が正解。",
    "point": "「All 〜 benefits」は上位プランが下位の特典を全部含むという意味。"
   },
   {
    "q": "Why did Mr. Watanabe buy a membership?",
    "choices": [
     "To attend exhibit previews",
     "To get a discount on parking",
     "To give it as a gift",
     "To visit the museum frequently with his family"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Watanabe さんが会員になった理由を問う問題。",
    "s2": "so that we could bring our two daughters to the museum more often とある。",
    "s3": "(D) が正解。more often → frequently の言い換え。",
    "point": "so that 〜 は目的を表す。理由を問う設問の根拠になりやすい。"
   },
   {
    "q": "Which membership did Mr. Watanabe most likely buy?",
    "choices": [
     "Individual",
     "Student",
     "Patron",
     "Family"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Watanabe さんが買った会員の種類を推測する問題。",
    "s2": "planetarium の無料券2枚を使ったので Family 以上。駐車料金を請求されたので駐車無料の Patron ではない。",
    "s3": "(D) Family が正解。",
    "point": "2つの手がかりで候補を絞り込む消去法のクロス問題。"
   },
   {
    "q": "What is indicated about the parking charge?",
    "choices": [
     "It was correct.",
     "It will be refunded.",
     "It was too high.",
     "It applies only on weekends."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "駐車料金について言えることを問う問題。",
    "s2": "駐車無料は Patron のみの特典。Watanabe さんは Family 会員。",
    "s3": "料金は正しかったので (A) が正解。",
    "point": "本人の思い込み（had assumed）と規則のずれを見抜く。"
   },
   {
    "q": "What does Mr. Watanabe ask about?",
    "choices": [
     "The price of a membership upgrade",
     "The hours of the gift shop",
     "The schedule of the planetarium",
     "The opening date of an exhibit"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Watanabe さんが尋ねていることを問う問題。",
    "s2": "Could you tell me when it opens? と恐竜展の開始日を尋ねている。",
    "s3": "(D) が正解。",
    "point": "メールの後半の Also, ... に2つ目の質問があることが多い。"
   }
  ],
  "vocab": [
   [
    "admission",
    "入場（料）"
   ],
   [
    "benefit",
    "特典"
   ],
   [
    "patron",
    "後援者、ひいき客"
   ],
   [
    "preview",
    "内覧、試写"
   ],
   [
    "assume",
    "思い込む、想定する"
   ]
  ]
 },
 {
  "id": "D014",
  "kind": "double",
  "title": "在宅勤務の設備補助",
  "level": 3,
  "targetSec": 300,
  "passages": [
   {
    "label": "Policy",
    "title": "Halvorsen Consulting — Home Office Allowance",
    "paras": [
     "Employees who work from home at least three days a week are eligible for a one-time home office allowance of up to $400. The allowance may be used for a desk, a chair, a monitor, or a printer. Laptops and phones are provided by the company and are not covered.",
     "To receive the allowance, submit your receipts to Human Resources within 60 days of purchase. Purchases made before January 1 of this year are not eligible.",
     "Employees who leave the company within one year of receiving the allowance will be asked to return the items or repay the amount."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Human Resources"
     ],
     [
      "From",
      "Tomasz Nowak"
     ],
     [
      "Date",
      "April 20"
     ],
     [
      "Subject",
      "Home office allowance"
     ]
    ],
    "paras": [
     "Dear HR team,",
     "Since February, I have been working from home four days a week. I recently bought an adjustable desk for $280 and a monitor for $190, and I would like to apply for the home office allowance. My receipts, dated March 3 and April 12, are attached.",
     "I also bought a new laptop bag last week, since my old one was damaged. I have attached that receipt as well in case it is covered.",
     "Please let me know if you need any further information.",
     "Best regards,\nTomasz Nowak"
    ]
   }
  ],
  "questions": [
   {
    "q": "Who is eligible for the allowance?",
    "choices": [
     "All new employees",
     "Employees who have worked for one year",
     "Managers who travel frequently",
     "Employees who mostly work remotely"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "補助の対象者を問う問題。",
    "s2": "work from home at least three days a week が条件。",
    "s3": "在宅中心で働く社員なので (D) が正解。remotely の言い換えに注意。",
    "point": "work from home → work remotely の言い換え。"
   },
   {
    "q": "The word \"covered\" in paragraph 1, line 3, of the policy is closest in meaning to",
    "choices": [
     "hidden",
     "reported",
     "protected",
     "included"
    ],
    "answer": 3,
    "qtype": "vocab",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "covered の意味に近い語を問う同義語問題。",
    "s2": "Laptops and phones ... are not covered は「補助の対象に含まれない」という意味。",
    "s3": "(D) included が正解。",
    "point": "cover は「覆う」だけでなく「（費用・保険などの）対象にする」の意味がある。"
   },
   {
    "q": "What is the total amount of Mr. Nowak's desk and monitor?",
    "choices": [
     "$190",
     "$280",
     "$400",
     "$470"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "机とモニターの合計金額を問う問題。",
    "s2": "$280 と $190。",
    "s3": "合計 $470 なので (D) が正解。",
    "point": "計算が必要な数字問題。"
   },
   {
    "q": "How much will Mr. Nowak most likely receive?",
    "choices": [
     "$190",
     "$280",
     "$400",
     "$470"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Nowak さんが受け取る金額を推測する問題。",
    "s2": "規程では上限は up to $400。購入額は $470 で、どちらも対象品目（desk, monitor）。",
    "s3": "上限の $400 になるので (C) が正解。",
    "point": "上限（文書1）と実際の金額（文書2）を比べる。"
   },
   {
    "q": "What is suggested about the laptop bag?",
    "choices": [
     "It is not eligible for the allowance.",
     "It was purchased before January 1.",
     "It was provided by the company.",
     "It will be repaid by the store."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "ノートパソコン用バッグについて示唆されることを問う問題。",
    "s2": "規程の対象は desk, chair, monitor, printer のみ。バッグはどれにも当たらない。",
    "s3": "補助の対象外なので (A) が正解。",
    "point": "対象リストにないものは対象外。本人の in case it is covered は「念のため」。"
   }
  ],
  "vocab": [
   [
    "eligible",
    "資格がある"
   ],
   [
    "allowance",
    "手当、補助金"
   ],
   [
    "adjustable",
    "調節できる"
   ],
   [
    "repay",
    "返済する"
   ],
   [
    "in case",
    "〜の場合に備えて"
   ]
  ]
 },
 {
  "id": "D015",
  "kind": "double",
  "title": "コワーキングスペースの利用",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Web page",
    "title": "Hive Workspace — Membership Options",
    "table": {
     "head": [
      "Plan",
      "Access",
      "Monthly fee"
     ],
     "rows": [
      [
       "Flex",
       "10 days per month, shared desks",
       "$120"
      ],
      [
       "Resident",
       "Unlimited days, shared desks",
       "$220"
      ],
      [
       "Dedicated",
       "Unlimited days, your own desk with a locker",
       "$310"
      ],
      [
       "Studio",
       "Private office for up to 4 people",
       "$850"
      ]
     ]
    },
    "paras": [
     "All plans include high-speed Internet, coffee and tea, and access to our printers. Meeting rooms can be booked for $15 per hour; Dedicated and Studio members receive five free hours each month."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "hello@hiveworkspace.com"
     ],
     [
      "From",
      "Lucas Bernard"
     ],
     [
      "Date",
      "October 6"
     ],
     [
      "Subject",
      "Changing my plan"
     ]
    ],
    "paras": [
     "Hello,",
     "I have been a Flex member since July. Recently, my freelance design business has grown, and I find myself at Hive almost every weekday. Last month I used up my days by the 18th.",
     "I would like to switch to a plan that gives me unlimited access. I also meet clients about twice a week, usually for an hour each time, so having some free meeting-room hours would be very helpful. Finally, I'm tired of carrying my drawing tablet back and forth every day, so a place to store my equipment would be ideal.",
     "Please let me know how to change my plan starting next month.",
     "Lucas Bernard"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is NOT included in all membership plans?",
    "choices": [
     "Internet access",
     "Beverages",
     "Use of printers",
     "Free meeting-room hours"
    ],
    "answer": 3,
    "qtype": "not",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "すべてのプランに含まれないものを問うNOT問題。",
    "s2": "全プランに Internet, coffee and tea, printers がある。無料の会議室時間は Dedicated と Studio だけ。",
    "s3": "(D) が正解。",
    "point": "NOT問題は選択肢を1つずつ本文と照合して消していく。"
   },
   {
    "q": "What is mentioned about Mr. Bernard's business?",
    "choices": [
     "It recently moved to a new city.",
     "It needs a private office.",
     "It hires several designers.",
     "It has become busier."
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Bernard さんの事業について述べられていることを問う問題。",
    "s2": "my freelance design business has grown とある。",
    "s3": "忙しくなったので (D) が正解。",
    "point": "has grown → has become busier の言い換え。"
   },
   {
    "q": "Why does Mr. Bernard want to change his plan?",
    "choices": [
     "He wants to save money.",
     "He is moving to another location.",
     "He plans to hire an assistant.",
     "He has used all his monthly days early."
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "プラン変更の理由を問う問題。",
    "s2": "Last month I used up my days by the 18th. 月10日分を早く使い切っている。",
    "s3": "(D) が正解。",
    "point": "used up → used all の言い換え。"
   },
   {
    "q": "Which plan will Mr. Bernard most likely choose?",
    "choices": [
     "Flex",
     "Resident",
     "Studio",
     "Dedicated"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Bernard さんが選びそうなプランを推測する問題。",
    "s2": "希望は①無制限、②無料の会議室時間、③機材の保管場所。表と注記から3つを満たすのは Dedicated（ロッカー付き・月5時間無料）。",
    "s3": "(D) が正解。Studio は4人用の個室で、1人には大きすぎる。",
    "point": "条件を3つ全部満たすものを表から探す。"
   },
   {
    "q": "How much will Mr. Bernard pay each month under his new plan, excluding extra meeting-room fees?",
    "choices": [
     "$120",
     "$220",
     "$310",
     "$850"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "新しいプランの月額を問う問題。",
    "s2": "前問のとおり Dedicated を選ぶと考えられる。",
    "s3": "Dedicated の月額 $310 なので (C) が正解。",
    "point": "前の設問の答えを使って解く連動型の問題。"
   }
  ],
  "vocab": [
   [
    "dedicated",
    "専用の"
   ],
   [
    "back and forth",
    "行ったり来たり"
   ],
   [
    "store",
    "保管する"
   ],
   [
    "freelance",
    "フリーランスの"
   ],
   [
    "book",
    "予約する"
   ]
  ]
 },
 {
  "id": "D016",
  "kind": "double",
  "title": "ホテルの宿泊レビューと返信",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Online review",
    "title": "Seabreeze Hotel — Review by Clara M. ★★★☆☆",
    "paras": [
     "I stayed at the Seabreeze Hotel for three nights in May while attending a conference nearby. The location is excellent — just a five-minute walk from the convention center — and the staff at the front desk were friendly and helpful.",
     "However, my room was on the second floor directly above the hotel's restaurant, and the noise from the kitchen continued until almost midnight. I also found that the Wi-Fi was too slow to join video calls, which was a problem because I needed to speak with my office every evening.",
     "Breakfast was included in my rate and was very good, especially the fresh pastries."
    ]
   },
   {
    "label": "Response",
    "title": "Response from the Seabreeze Hotel",
    "paras": [
     "Dear Clara,",
     "Thank you for staying with us and for taking the time to share your experience. We are glad you enjoyed our breakfast and found our location convenient.",
     "We sincerely apologize for the noise. Since your stay, we have stopped assigning guests to the rooms above the kitchen except when the hotel is fully booked. We are also pleased to report that a new Internet system was installed last week, and connection speeds have more than tripled.",
     "We hope to welcome you back. Please contact our reservations team and mention this response to receive a 20 percent discount on your next stay.",
     "Sincerely,\nDavid Kwan, General Manager"
    ]
   }
  ],
  "questions": [
   {
    "q": "Why did Clara stay at the Seabreeze Hotel?",
    "choices": [
     "She was on vacation.",
     "She was interviewing for a job.",
     "She was visiting relatives.",
     "She was attending an event."
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "Clara さんの宿泊目的を問う問題。",
    "s2": "while attending a conference nearby とある。",
    "s3": "conference → event の言い換えで (D) が正解。",
    "point": "具体的な語（conference）を抽象的な語（event）で言い換えるパターン。"
   },
   {
    "q": "What did Clara like about the hotel?",
    "choices": [
     "The size of the rooms",
     "The view from her room",
     "The meal served in the morning",
     "The fitness center"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "Clara さんがよかったと思った点を問う問題。",
    "s2": "Breakfast ... was very good とある。",
    "s3": "朝食＝朝に出される食事で (C) が正解。",
    "point": "breakfast → the meal served in the morning。"
   },
   {
    "q": "What problem does Mr. Kwan say has been solved?",
    "choices": [
     "Slow Internet service",
     "Unfriendly staff",
     "A lack of parking",
     "High room prices"
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Kwan さんが解決したと言っている問題を問う。",
    "s2": "レビューで Wi-Fi が遅いと不満。返信で新しいインターネットシステムを導入し速度が3倍以上になったとある。",
    "s3": "(A) が正解。",
    "point": "不満（文書1）と対応（文書2）を対応させるのが返信型の定番。"
   },
   {
    "q": "According to the response, how has the hotel changed its room assignments?",
    "choices": [
     "Conference guests are given upper floors.",
     "The restaurant has been moved to another floor.",
     "All guests can now choose their rooms online.",
     "Rooms above the kitchen are used only when no others are available."
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "部屋割りの変更内容を問う問題。",
    "s2": "we have stopped assigning guests to the rooms above the kitchen except when the hotel is fully booked とある。",
    "s3": "満室のとき以外は使わない＝ほかに空きがないときだけ使う、で (D) が正解。",
    "point": "except when 〜 は「〜のときを除いて」。裏返して言い換えた選択肢が正解になりやすい。"
   },
   {
    "q": "What is Clara invited to do?",
    "choices": [
     "Write another review",
     "Join a loyalty program",
     "Ask for a refund",
     "Contact the hotel to get a discount"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Clara さんが勧められていることを問う問題。",
    "s2": "Please contact our reservations team and mention this response to receive a 20 percent discount とある。",
    "s3": "(D) が正解。",
    "point": "返信の最後は「お詫びの特典」が定番。"
   }
  ],
  "vocab": [
   [
    "nearby",
    "近くで"
   ],
   [
    "assign",
    "割り当てる"
   ],
   [
    "fully booked",
    "満室の"
   ],
   [
    "triple",
    "3倍になる"
   ],
   [
    "sincerely",
    "心から"
   ]
  ]
 },
 {
  "id": "D017",
  "kind": "double",
  "title": "ボランティア清掃イベント",
  "level": 1,
  "targetSec": 300,
  "passages": [
   {
    "label": "Notice",
    "title": "Join the Millbrook River Cleanup!",
    "paras": [
     "Saturday, April 26, 8:00 A.M.–12:00 P.M.\nMeeting point: Millbrook Park main gate",
     "Help keep our river clean! Volunteers will collect litter along a two-kilometer section of the riverbank. Gloves, bags, and tools will be provided. Please wear sturdy shoes and bring your own water bottle.",
     "All volunteers will receive a free T-shirt, and lunch will be served at the park pavilion after the event.",
     "Volunteers under 16 must be accompanied by an adult. Groups of 10 or more should register in advance by e-mailing Sandra Ruiz at cleanup@millbrook.gov by April 20."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Sandra Ruiz"
     ],
     [
      "From",
      "Paul Jensen"
     ],
     [
      "Date",
      "April 15"
     ],
     [
      "Subject",
      "River cleanup"
     ]
    ],
    "paras": [
     "Dear Ms. Ruiz,",
     "I am the manager of Jensen Hardware on Oak Street. Twelve members of my staff would like to take part in the river cleanup on April 26.",
     "Since we sell gardening and outdoor supplies, we would also be happy to lend some extra rakes and wheelbarrows for the day. Please let me know whether this would be useful.",
     "One of our employees will be bringing her 14-year-old son, who is also eager to help.",
     "Best regards,\nPaul Jensen"
    ]
   }
  ],
  "questions": [
   {
    "q": "What are volunteers asked to bring?",
    "choices": [
     "Gloves",
     "Garbage bags",
     "Their own drinking bottles",
     "Lunch"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "ボランティアが持参するよう頼まれているものを問う問題。",
    "s2": "bring your own water bottle とある。手袋や袋は provided。",
    "s3": "(C) が正解。",
    "point": "provided（用意される）と bring（持参する）を区別する。"
   },
   {
    "q": "What will volunteers receive?",
    "choices": [
     "A clothing item",
     "A gift card",
     "A certificate",
     "A free parking pass"
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "ボランティアがもらえるものを問う問題。",
    "s2": "All volunteers will receive a free T-shirt とある。",
    "s3": "T-shirt → clothing item で (A) が正解。",
    "point": "具体物を上位概念で言い換えるパターン。"
   },
   {
    "q": "Why does Mr. Jensen write to Ms. Ruiz?",
    "choices": [
     "To ask about the meeting point",
     "To sell tools to the city",
     "To request a change of date",
     "To register a group and offer equipment"
    ],
    "answer": 3,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "メールの目的を問う問題。",
    "s2": "12人の参加を伝え、熊手や手押し車の貸し出しを申し出ている。",
    "s3": "(D) が正解。(B) は「売る」ではなく「貸す」。",
    "point": "目的が2つある場合は両方を含む選択肢を選ぶ。"
   },
   {
    "q": "What is true about Mr. Jensen's group?",
    "choices": [
     "It is too large to participate.",
     "It registered after the deadline.",
     "It followed the instructions for large groups.",
     "It will arrive after lunch."
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Jensen さんのグループについて正しいことを問う問題。",
    "s2": "10人以上は4月20日までにメールで事前登録とある。12人のグループが4月15日にメールしている。",
    "s3": "指示どおりなので (C) が正解。",
    "point": "人数・期限・方法の3点を照合する。"
   },
   {
    "q": "What is suggested about the employee's son?",
    "choices": [
     "He will need to bring his own tools.",
     "He will work at the hardware store.",
     "He is too young to volunteer.",
     "He can participate with his mother."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "社員の息子について示唆されることを問う問題。",
    "s2": "16歳未満は大人の同伴が必要。息子は14歳で、母親（社員）と一緒に来る。",
    "s3": "母親と一緒なら参加できるので (D) が正解。",
    "point": "年齢制限の条件と同伴者の有無を組み合わせる。"
   }
  ],
  "vocab": [
   [
    "litter",
    "ごみ"
   ],
   [
    "sturdy",
    "丈夫な"
   ],
   [
    "accompany",
    "同伴する"
   ],
   [
    "take part in",
    "〜に参加する"
   ],
   [
    "eager to",
    "〜したがっている"
   ]
  ]
 },
 {
  "id": "D018",
  "kind": "double",
  "title": "配送遅延のお詫び",
  "level": 3,
  "targetSec": 300,
  "passages": [
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Customers of Verdant Home Goods"
     ],
     [
      "From",
      "Verdant Home Goods"
     ],
     [
      "Date",
      "November 12"
     ],
     [
      "Subject",
      "Shipping delays"
     ]
    ],
    "paras": [
     "Dear Valued Customer,",
     "Due to a fire at our main warehouse in Columbus last week, some orders placed between November 3 and November 10 have been delayed. No one was injured, but a portion of our inventory was damaged.",
     "Affected orders will now be shipped from our Denver facility. Most customers can expect their items within 10 business days of the original delivery date. If an item you ordered is no longer in stock, we will contact you to offer a replacement or a full refund.",
     "As an apology, all affected customers will receive a $20 store credit, which will be added to their accounts automatically by November 30.",
     "We appreciate your patience."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Verdant Home Goods Customer Care"
     ],
     [
      "From",
      "Sun-hee Park"
     ],
     [
      "Date",
      "November 14"
     ],
     [
      "Subject",
      "Order #VH-77120"
     ]
    ],
    "paras": [
     "Hello,",
     "On November 6, I ordered a set of linen curtains and a ceramic lamp. Yesterday I received a message saying that the lamp is out of stock. I would like a refund for that item rather than a substitute.",
     "The curtains, however, are a gift for my mother's birthday on November 22. If they are being shipped from your other warehouse, will they still arrive in time? If not, I may need to buy them elsewhere and cancel that part of the order as well.",
     "Thank you,\nSun-hee Park"
    ]
   }
  ],
  "questions": [
   {
    "q": "What caused the delays?",
    "choices": [
     "A computer problem",
     "Bad weather",
     "Damage to a storage facility",
     "A shortage of delivery drivers"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "遅れの原因を問う問題。",
    "s2": "a fire at our main warehouse とある。",
    "s3": "倉庫＝保管施設の被害なので (C) が正解。",
    "point": "warehouse → storage facility の言い換え。"
   },
   {
    "q": "What will affected customers receive?",
    "choices": [
     "A credit for future purchases",
     "Free shipping on their next order",
     "A discount coupon by mail",
     "A free gift"
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "影響を受けた客がもらえるものを問う問題。",
    "s2": "a $20 store credit とある。",
    "s3": "(A) が正解。",
    "point": "store credit は「店で使える残高」。"
   },
   {
    "q": "What is suggested about Ms. Park's order?",
    "choices": [
     "It was placed before the fire.",
     "It has already been delivered.",
     "It will be shipped from Columbus.",
     "It was affected by the warehouse problem."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Park さんの注文について示唆されることを問う問題。",
    "s2": "影響を受けたのは11月3日〜10日の注文。Park さんは11月6日に注文し、在庫切れの連絡も受けている。",
    "s3": "(D) が正解。",
    "point": "日付の範囲に入っているかを確認するクロス問題。"
   },
   {
    "q": "What does Ms. Park request?",
    "choices": [
     "A replacement lamp",
     "Express shipping for the lamp",
     "A refund for one item",
     "A gift-wrapping service"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Park さんの依頼を問う問題。",
    "s2": "I would like a refund for that item rather than a substitute とある。",
    "s3": "ランプ1点の返金なので (C) が正解。",
    "point": "rather than 〜（〜ではなく）の前が本当の希望。"
   },
   {
    "q": "What is Ms. Park concerned about?",
    "choices": [
     "The curtains may not arrive by a certain date.",
     "The store credit may not be added.",
     "The curtains may be the wrong color.",
     "The lamp may be damaged."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Park さんが心配していることを問う問題。",
    "s2": "カーテンは11月22日の誕生日プレゼントで、will they still arrive in time? と尋ねている。",
    "s3": "(A) が正解。",
    "point": "in time（間に合って）は期日の心配を表す。"
   }
  ],
  "vocab": [
   [
    "inventory",
    "在庫"
   ],
   [
    "affected",
    "影響を受けた"
   ],
   [
    "substitute",
    "代わりの品"
   ],
   [
    "store credit",
    "店で使える残高"
   ],
   [
    "in time",
    "間に合って"
   ]
  ]
 },
 {
  "id": "D019",
  "kind": "double",
  "title": "社員食堂のアンケート結果",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Memo",
    "head": [
     [
      "To",
      "All employees"
     ],
     [
      "From",
      "Facilities Department"
     ],
     [
      "Date",
      "September 3"
     ],
     [
      "Subject",
      "Cafeteria survey results"
     ]
    ],
    "paras": [
     "Thank you to the 340 employees who completed last month's cafeteria survey. Here is a summary of the results and the changes we will make.",
     "The most frequent request was for more vegetarian options. Beginning September 15, the cafeteria will offer two vegetarian main dishes every day instead of one.",
     "Many employees also said that the lunchtime lines are too long. To reduce waiting times, a self-service salad bar will open on October 1, and the cafeteria's opening time will move from 11:30 A.M. to 11:00 A.M. starting the same day.",
     "Finally, several people asked for a coffee machine on the fourth floor. Unfortunately, there is not enough space at this time."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Facilities Department"
     ],
     [
      "From",
      "Jonah Whitley"
     ],
     [
      "Date",
      "September 4"
     ],
     [
      "Subject",
      "Cafeteria changes"
     ]
    ],
    "paras": [
     "Hello,",
     "Thank you for sharing the survey results. I work on the fourth floor and was one of the people who asked for a coffee machine, so I understand the space problem. Would it be possible to place a small one in the fourth-floor break room instead? There is an empty counter next to the sink.",
     "I'm also glad about the earlier opening time. My team has a standing meeting at noon every day, so we usually have to eat at our desks. Being able to get lunch before the meeting will make a big difference.",
     "Best,\nJonah Whitley"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the purpose of the memo?",
    "choices": [
     "To report survey findings and planned changes",
     "To ask employees to complete a survey",
     "To announce the closing of the cafeteria",
     "To introduce a new cafeteria manager"
    ],
    "answer": 0,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "メモの目的を問う問題。",
    "s2": "Here is a summary of the results and the changes we will make. とある。",
    "s3": "調査結果と変更点の報告なので (A) が正解。",
    "point": "Here is 〜 の文が目的をまとめていることが多い。"
   },
   {
    "q": "What will happen on September 15?",
    "choices": [
     "The salad bar will open.",
     "The cafeteria will open earlier.",
     "More meatless dishes will be offered.",
     "A coffee machine will be installed."
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "9月15日に起こることを問う問題。",
    "s2": "Beginning September 15, ... two vegetarian main dishes every day とある。",
    "s3": "vegetarian → meatless の言い換えで (C) が正解。(A)(B) は10月1日。",
    "point": "日付ごとに何が起こるか整理する。"
   },
   {
    "q": "What does Mr. Whitley suggest?",
    "choices": [
     "Putting a coffee machine in a different place",
     "Extending the cafeteria's hours in the evening",
     "Moving his team to another floor",
     "Conducting another survey"
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Whitley さんの提案を問う問題。",
    "s2": "place a small one in the fourth-floor break room instead と提案している。",
    "s3": "(A) が正解。",
    "point": "Would it be possible to 〜? は提案・依頼の表現。"
   },
   {
    "q": "When will Mr. Whitley's team most likely start eating lunch before its meeting?",
    "choices": [
     "September 4",
     "September 15",
     "October 1",
     "Never"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Whitley さんのチームが会議前に昼食をとれるようになる時期を問う問題。",
    "s2": "メールでは開店時間が早くなることを喜んでいる。メモでは開店が11時になるのは10月1日から。",
    "s3": "(C) が正解。",
    "point": "文書2の「earlier opening time」が文書1のいつの変更かを探す。"
   },
   {
    "q": "What is indicated about Mr. Whitley?",
    "choices": [
     "He completed the cafeteria survey.",
     "He is a vegetarian.",
     "He manages the Facilities Department.",
     "He usually skips lunch."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Whitley さんについて言えることを問う問題。",
    "s2": "was one of the people who asked for a coffee machine とあり、メモではその要望は調査で出たもの。",
    "s3": "アンケートに答えたと考えられるので (A) が正解。",
    "point": "「要望を出した人」＝「アンケートの回答者」と結びつける。"
   }
  ],
  "vocab": [
   [
    "frequent",
    "頻繁な"
   ],
   [
    "option",
    "選択肢"
   ],
   [
    "reduce",
    "減らす"
   ],
   [
    "standing meeting",
    "定例会議"
   ],
   [
    "make a difference",
    "大きな違いを生む"
   ]
  ]
 },
 {
  "id": "D020",
  "kind": "double",
  "title": "写真コンテストの応募",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Announcement",
    "title": "Greenhaven Tourism Board — Annual Photo Contest",
    "paras": [
     "Show us the beauty of Greenhaven! Our annual photo contest is open to amateur photographers of all ages. This year's theme is \"Greenhaven After Dark.\"",
     "Each person may submit up to three photos, which must have been taken within Greenhaven County during the past 12 months. Photos should be uploaded at greenhaventourism.org/contest by July 31.",
     "The first-place winner will receive $500 and have their photo featured on the cover of next year's visitor guide. Second- and third-place winners will receive $200 and $100, respectively. Winners will be announced on August 20."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "contest@greenhaventourism.org"
     ],
     [
      "From",
      "Isabel Ferreira"
     ],
     [
      "Date",
      "July 28"
     ],
     [
      "Subject",
      "Contest entry"
     ]
    ],
    "paras": [
     "Hello,",
     "I have just uploaded two photos for the contest: one of the Old Mill Bridge lit up at night, which I took last October, and one of fireworks over Lake Carrow from this year's summer festival.",
     "I would also like to submit a third photo of the night sky above Mount Ellis. I took it two years ago, but I think it fits the theme perfectly. Would that be acceptable?",
     "I am a hobbyist and have never entered a contest before, so I am very excited.",
     "Isabel Ferreira"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the theme of the contest?",
    "choices": [
     "Local festivals",
     "Wildlife",
     "Scenes at night",
     "Historic buildings"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "コンテストのテーマを問う問題。",
    "s2": "This year's theme is \"Greenhaven After Dark.\" とある。",
    "s3": "After Dark（日が暮れたあと）→ 夜の情景で (C) が正解。",
    "point": "テーマの英語表現を自然な言い換えにできるか。"
   },
   {
    "q": "What will the first-place winner receive?",
    "choices": [
     "A trip to Greenhaven",
     "$200",
     "A new camera",
     "Money and publication of a photo"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "1位の賞品を問う問題。",
    "s2": "$500 と visitor guide の表紙掲載。",
    "s3": "(D) が正解。",
    "point": "2つの賞品を両方含む選択肢を選ぶ。"
   },
   {
    "q": "Why most likely will Ms. Ferreira's third photo not be accepted?",
    "choices": [
     "It was taken too long ago.",
     "It was taken outside the county.",
     "It does not match the theme.",
     "It was submitted after the deadline."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "3枚目が受け付けられない理由を推測する問題。",
    "s2": "規定では過去12か月以内の写真。3枚目は2年前の撮影。",
    "s3": "(A) が正解。テーマには合っている。",
    "point": "条件の数字（12か月）と本人の情報（2年前）を照合する。"
   },
   {
    "q": "How many photos has Ms. Ferreira submitted so far?",
    "choices": [
     "Two",
     "One",
     "Three",
     "None"
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "これまでに応募した写真の枚数を問う問題。",
    "s2": "I have just uploaded two photos とある。",
    "s3": "(A) が正解。",
    "point": "so far（これまでに）と「これから出したいもの」を区別する。"
   },
   {
    "q": "What is indicated about Ms. Ferreira?",
    "choices": [
     "She is eligible to enter the contest.",
     "She is a professional photographer.",
     "She lives outside Greenhaven County.",
     "She has won a contest before."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Ferreira さんについて言えることを問う問題。",
    "s2": "コンテストはアマチュア向け。本人は I am a hobbyist（趣味で撮っている）と書いている。",
    "s3": "応募資格があるので (A) が正解。",
    "point": "hobbyist ＝ amateur。参加条件を満たすかを確認する。"
   }
  ],
  "vocab": [
   [
    "amateur",
    "アマチュアの"
   ],
   [
    "respectively",
    "それぞれ"
   ],
   [
    "feature",
    "大きく取り上げる"
   ],
   [
    "acceptable",
    "受け入れられる"
   ],
   [
    "hobbyist",
    "趣味でする人"
   ]
  ]
 },
 {
  "id": "D021",
  "kind": "double",
  "title": "機器のリース契約",
  "level": 3,
  "targetSec": 300,
  "passages": [
   {
    "label": "Contract excerpt",
    "title": "Copier Lease Agreement — Bluestone Office Solutions",
    "paras": [
     "1. Term: This lease begins on February 1 and runs for 36 months.",
     "2. Monthly payment: $185, which includes toner, routine maintenance, and up to 5,000 black-and-white copies per month. Additional black-and-white copies are billed at $0.01 each. Color copies are billed at $0.08 each.",
     "3. Repairs: Bluestone will send a technician within one business day of a repair request. If a machine cannot be repaired within three business days, a replacement will be provided at no cost.",
     "4. Early termination: The customer may end the lease before the end of the term by paying a fee equal to three monthly payments."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Bluestone Office Solutions"
     ],
     [
      "From",
      "Grace Okafor, Office Manager, Linwood Legal"
     ],
     [
      "Date",
      "August 14"
     ],
     [
      "Subject",
      "Copier problem"
     ]
    ],
    "paras": [
     "Hello,",
     "Our copier stopped working on Monday morning, August 11. Your technician came the following day and said that a part needed to be ordered. It has now been three business days, and the copier still does not work.",
     "This is causing serious problems for us, as we have several court filings due next week. Please arrange for a replacement machine as soon as possible.",
     "On a separate note, last month's bill showed 7,000 black-and-white copies and 100 color copies. I would like to confirm that we were charged correctly.",
     "Grace Okafor"
    ]
   }
  ],
  "questions": [
   {
    "q": "How long is the lease?",
    "choices": [
     "One year",
     "Two years",
     "Three years",
     "Five years"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "リース期間を問う問題。",
    "s2": "runs for 36 months とある。",
    "s3": "36か月＝3年で (C) が正解。",
    "point": "月数を年数に直す計算。"
   },
   {
    "q": "What is NOT included in the monthly payment?",
    "choices": [
     "Toner",
     "Regular maintenance",
     "Color copies",
     "Some black-and-white copies"
    ],
    "answer": 2,
    "qtype": "not",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "月額に含まれないものを問うNOT問題。",
    "s2": "月額にはトナー、定期点検、白黒5,000枚まで。カラーは1枚 $0.08 で別料金。",
    "s3": "(C) が正解。",
    "point": "includes の後に並ぶものと、別に billed されるものを区別する。"
   },
   {
    "q": "Why is Ms. Okafor's request for a replacement reasonable?",
    "choices": [
     "The technician did not arrive within one business day.",
     "She paid an early termination fee.",
     "The lease has ended.",
     "The machine was not fixed within three business days."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "代替機の要求が妥当な理由を問う問題。",
    "s2": "契約では3営業日以内に修理できなければ無料で代替機。メールでは3営業日たっても直っていない。",
    "s3": "(D) が正解。技術者は翌日に来ているので (A) は誤り。",
    "point": "契約条件と実際の経過を1つずつ照合する。"
   },
   {
    "q": "How much was Linwood Legal most likely charged for copies beyond the monthly payment last month?",
    "choices": [
     "$28",
     "$20",
     "$8",
     "$70"
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "先月の追加コピー料金を計算する問題。",
    "s2": "白黒7,000枚のうち5,000枚は込み。超過2,000枚×$0.01＝$20。カラー100枚×$0.08＝$8。",
    "s3": "合計 $28 で (A) が正解。",
    "point": "超過分とカラー分の2つを足す計算問題。"
   },
   {
    "q": "What does Ms. Okafor mention about her office?",
    "choices": [
     "It plans to end the lease early.",
     "It will move next week.",
     "It has important deadlines soon.",
     "It needs a second copier."
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Okafor さんが事務所について述べていることを問う問題。",
    "s2": "we have several court filings due next week とある。",
    "s3": "近く重要な締め切りがあるので (C) が正解。",
    "point": "due は「期限が来る」。deadline と言い換えられる。"
   }
  ],
  "vocab": [
   [
    "lease",
    "リース（賃貸借）"
   ],
   [
    "term",
    "期間"
   ],
   [
    "routine maintenance",
    "定期点検"
   ],
   [
    "termination",
    "終了、解約"
   ],
   [
    "filing",
    "（書類の）提出"
   ]
  ]
 },
 {
  "id": "D022",
  "kind": "double",
  "title": "語学教室の体験レッスン",
  "level": 1,
  "targetSec": 300,
  "passages": [
   {
    "label": "Advertisement",
    "title": "Lingua Bridge Language Center",
    "paras": [
     "Learn a new language with friendly, experienced teachers! We offer Spanish, French, German, Japanese, and Korean classes for adults.",
     "• Group classes: Up to 8 students, twice a week, $160 per month\n• Private lessons: One-on-one, $45 per hour",
     "New students can take a free 30-minute trial lesson in any language. Trial lessons are available Monday through Friday between 4:00 and 8:00 P.M.",
     "Sign up for a group class before March 31 and receive your first month at half price!"
    ]
   },
   {
    "label": "Text message",
    "title": "Text message from Emily Grant to Lingua Bridge (March 24, 9:12 A.M.)",
    "paras": [
     "Hi, I'm interested in your Japanese group class. I work until 6 P.M. on weekdays, so could I take a trial lesson on Thursday at 7 P.M.? Also, if I decide to join after the trial lesson, which will be on March 27, will I still get the discount? Thanks!"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is indicated about the group classes?",
    "choices": [
     "They meet two times a week.",
     "They are for children.",
     "They cost $45 per hour.",
     "They are held online."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "グループクラスについて言えることを問う問題。",
    "s2": "twice a week とある。",
    "s3": "(A) が正解。$45 は個人レッスン。",
    "point": "twice → two times の言い換え。"
   },
   {
    "q": "What is offered to new students?",
    "choices": [
     "A free short lesson",
     "A free textbook",
     "A private tutor",
     "A free month of classes"
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "新しい生徒に提供されるものを問う問題。",
    "s2": "a free 30-minute trial lesson とある。",
    "s3": "(A) が正解。(D) は1か月無料ではなく半額。",
    "point": "half price と free を混同させるひっかけに注意。"
   },
   {
    "q": "Why did Ms. Grant send the message?",
    "choices": [
     "To cancel a lesson",
     "To ask about a teacher",
     "To arrange a trial lesson",
     "To complain about a fee"
    ],
    "answer": 2,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "メッセージの目的を問う問題。",
    "s2": "could I take a trial lesson on Thursday at 7 P.M.? とある。",
    "s3": "(C) が正解。",
    "point": "依頼の文から目的を読み取る。"
   },
   {
    "q": "What is suggested about Ms. Grant's preferred time?",
    "choices": [
     "It is outside the trial lesson hours.",
     "It conflicts with a group class.",
     "It is only for private lessons.",
     "It is within the trial lesson hours."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Grant さんの希望時間について示唆されることを問う問題。",
    "s2": "体験レッスンは平日午後4時〜8時。希望は木曜午後7時。",
    "s3": "時間内なので (D) が正解。",
    "point": "曜日と時間の両方が範囲内かを確認する。"
   },
   {
    "q": "Will Ms. Grant most likely receive the discount if she joins on March 27?",
    "choices": [
     "No, because she is taking a trial lesson.",
     "No, because the offer ended.",
     "Yes, but only for private lessons.",
     "Yes, because she will sign up before the deadline."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "割引を受けられるかを推測する問題。",
    "s2": "3月31日までにグループクラスに申し込めば初月半額。3月27日に申し込む予定。",
    "s3": "期限前なので (D) が正解。",
    "point": "期限と予定日を比べるだけのシンプルなクロス問題。"
   }
  ],
  "vocab": [
   [
    "experienced",
    "経験豊富な"
   ],
   [
    "one-on-one",
    "1対1の"
   ],
   [
    "trial",
    "試しの"
   ],
   [
    "half price",
    "半額"
   ],
   [
    "sign up",
    "申し込む"
   ]
  ]
 },
 {
  "id": "D023",
  "kind": "double",
  "title": "新製品の試用モニター募集",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Web page",
    "title": "Purely Fresh — Product Tester Program",
    "paras": [
     "Purely Fresh is looking for 200 households to test our new line of plant-based cleaning products before they go on sale in the spring.",
     "Testers will receive three full-size products — a kitchen spray, a floor cleaner, and a laundry detergent — and use them for four weeks. At the end of the trial, testers will complete a 15-minute online questionnaire.",
     "To thank participants, we will send a $25 gift card after the questionnaire has been submitted. Applicants must be 18 or older and live in the United States or Canada.",
     "Applications close on January 15. Selected testers will be notified by e-mail by January 22, and products will be shipped in early February."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "testers@purelyfresh.com"
     ],
     [
      "From",
      "Marcus Bell"
     ],
     [
      "Date",
      "January 30"
     ],
     [
      "Subject",
      "Tester program"
     ]
    ],
    "paras": [
     "Hello,",
     "I was excited to be chosen as a product tester, and I received your e-mail on January 20. However, I just wanted to let you know that I will be moving from Toronto to Vancouver on February 3.",
     "Could you please send the products to my new address? It is 1450 Pacific Drive, Unit 8, Vancouver.",
     "Also, my wife and I both have sensitive skin. Is there any information about the ingredients that I could read before we start using the products?",
     "Thanks,\nMarcus Bell"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the purpose of the program?",
    "choices": [
     "To collect opinions before products are released",
     "To train new sales staff",
     "To recruit factory workers",
     "To promote a store opening"
    ],
    "answer": 0,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "プログラムの目的を問う問題。",
    "s2": "新商品を発売前に家庭で試してもらい、アンケートに答えてもらう。",
    "s3": "発売前に意見を集めるので (A) が正解。",
    "point": "before they go on sale → before products are released。"
   },
   {
    "q": "What must testers do to receive the gift card?",
    "choices": [
     "Buy a product",
     "Visit a store",
     "Recommend the product to a friend",
     "Answer a questionnaire"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "ギフトカードを受け取る条件を問う問題。",
    "s2": "we will send a $25 gift card after the questionnaire has been submitted とある。",
    "s3": "(D) が正解。",
    "point": "after 〜 は受け取りの条件を表す。"
   },
   {
    "q": "What is suggested about Mr. Bell?",
    "choices": [
     "He applied by January 15.",
     "He was notified later than planned.",
     "He lives outside North America.",
     "He has used the products before."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Bell さんについて示唆されることを問う問題。",
    "s2": "応募は1月15日締め切りで、Bell さんは選ばれている。",
    "s3": "締め切りまでに応募したと考えられるので (A) が正解。通知は1月20日で予定どおり。",
    "point": "選ばれた＝期限内に応募した、と推論する。"
   },
   {
    "q": "Why does Mr. Bell write the e-mail?",
    "choices": [
     "To withdraw from the program",
     "To report a damaged product",
     "To update his shipping information",
     "To ask for a larger gift card"
    ],
    "answer": 2,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "メールの目的を問う問題。",
    "s2": "引っ越すので新しい住所に送ってほしいと頼んでいる。",
    "s3": "(C) が正解。",
    "point": "Could you please 〜 が依頼の中心。"
   },
   {
    "q": "What does Mr. Bell want to know about?",
    "choices": [
     "The contents of the products",
     "The shipping cost",
     "The length of the trial",
     "The questionnaire deadline"
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Bell さんが知りたいことを問う問題。",
    "s2": "Is there any information about the ingredients ... ? とある。",
    "s3": "成分＝製品の中身なので (A) が正解。",
    "point": "ingredients → contents の言い換え。"
   }
  ],
  "vocab": [
   [
    "household",
    "世帯"
   ],
   [
    "questionnaire",
    "アンケート"
   ],
   [
    "notify",
    "知らせる"
   ],
   [
    "ingredient",
    "成分、材料"
   ],
   [
    "sensitive",
    "敏感な"
   ]
  ]
 },
 {
  "id": "D024",
  "kind": "double",
  "title": "空港シャトルの時刻表",
  "level": 3,
  "targetSec": 300,
  "passages": [
   {
    "label": "Schedule",
    "title": "Coastline Express — Airport Shuttle (Downtown ↔ Bayport International Airport)",
    "table": {
     "head": [
      "Departs Downtown Station",
      "Arrives Airport",
      "Notes"
     ],
     "rows": [
      [
       "5:30 A.M.",
       "6:15 A.M.",
       "Weekdays only"
      ],
      [
       "6:30 A.M.",
       "7:20 A.M.",
       "Stops at Harbor Hotel"
      ],
      [
       "7:30 A.M.",
       "8:15 A.M.",
       ""
      ],
      [
       "8:30 A.M.",
       "9:20 A.M.",
       "Stops at Harbor Hotel"
      ]
     ]
    },
    "paras": [
     "One-way fare: $18. Round-trip fare: $32. Tickets can be purchased from the driver (cash only) or online at coastlineexpress.com (credit card). Passengers may bring up to two pieces of luggage free of charge; each additional bag costs $5."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Daniel Moreau"
     ],
     [
      "From",
      "Akiko Hayashi"
     ],
     [
      "Date",
      "Friday, May 9"
     ],
     [
      "Subject",
      "Trip to Bayport"
     ]
    ],
    "paras": [
     "Hi Daniel,",
     "Thanks for organizing our trip to the sales meeting. I checked the shuttle schedule. Since our flight leaves at 9:40 A.M. on Saturday and we need to be at the airport at least 90 minutes before departure, I think we should take the first shuttle that will get us there in time.",
     "I'm staying at the Harbor Hotel tonight, so I'll get on there. You can board at Downtown Station. I'll be bringing three bags because of the product samples.",
     "I'll buy both of our tickets online tonight, round trip, since we'll come back on Monday.",
     "Akiko"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is true about the shuttle tickets?",
    "choices": [
     "They are cheaper when bought online.",
     "They can be bought from the driver with a credit card.",
     "A round-trip ticket costs less than two one-way tickets.",
     "They must be reserved a day in advance."
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "チケットについて正しいことを問う問題。",
    "s2": "片道 $18、往復 $32。片道2枚なら $36。",
    "s3": "往復の方が安いので (C) が正解。運転手からは現金のみ。",
    "point": "表示された数字を計算して比べる問題。"
   },
   {
    "q": "Why is Ms. Hayashi writing to Mr. Moreau?",
    "choices": [
     "To discuss travel arrangements",
     "To cancel a business trip",
     "To request product samples",
     "To change a meeting date"
    ],
    "answer": 0,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "メールの目的を問う問題。",
    "s2": "シャトルの時間、乗車場所、チケット購入について話している。",
    "s3": "移動の手配の相談なので (A) が正解。",
    "point": "全体の話題をまとめた選択肢を選ぶ。"
   },
   {
    "q": "Which shuttle will Ms. Hayashi most likely take?",
    "choices": [
     "The 5:30 A.M. shuttle",
     "The 8:30 A.M. shuttle",
     "The 7:30 A.M. shuttle",
     "The 6:30 A.M. shuttle"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Hayashi さんが乗るシャトルを推測する問題。",
    "s2": "9:40発のフライトの90分前＝8:10までに空港へ。5:30便は平日のみで土曜は運行しない。6:30便は7:20着で、Harbor Hotel に停まる。7:30便は8:15着で間に合わない。",
    "s3": "(D) が正解。",
    "point": "到着時刻・曜日・停車場所の3条件を表で確認する。"
   },
   {
    "q": "How much will Ms. Hayashi pay for extra luggage on the way to the airport?",
    "choices": [
     "$0",
     "$10",
     "$15",
     "$5"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Hayashi さんの追加荷物の料金を問う問題。",
    "s2": "2個まで無料、それ以上は1個 $5。荷物は3個。",
    "s3": "1個分 $5 で (D) が正解。",
    "point": "無料の範囲を引いてから計算する。"
   },
   {
    "q": "How much will Ms. Hayashi pay in total for the tickets she plans to buy?",
    "choices": [
     "$36",
     "$64",
     "$72",
     "$32"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "購入予定のチケット代の合計を問う問題。",
    "s2": "2人分の往復をオンラインで買う。往復 $32 × 2。",
    "s3": "$64 で (B) が正解。",
    "point": "人数と片道／往復を確認して計算する。"
   }
  ],
  "vocab": [
   [
    "fare",
    "運賃"
   ],
   [
    "round-trip",
    "往復の"
   ],
   [
    "luggage",
    "手荷物"
   ],
   [
    "board",
    "乗車する"
   ],
   [
    "departure",
    "出発"
   ]
  ]
 },
 {
  "id": "D025",
  "kind": "double",
  "title": "地域の農産物マーケット",
  "level": 1,
  "targetSec": 300,
  "passages": [
   {
    "label": "Article",
    "title": "Fairview Weekly — Farmers Market Moves to New Site",
    "paras": [
     "The Fairview Farmers Market, which has been held in the parking lot of City Hall for the past ten years, will move to Riverside Park beginning Saturday, May 3. Market organizer Gloria Mendez said the new location offers more space, shade from large trees, and nearby restrooms.",
     "The market will continue to operate every Saturday from 7:00 A.M. to 1:00 P.M. from May through October. About 40 vendors are expected to take part, including several new bakeries and a cheese maker from neighboring Ashton County.",
     "Free parking is available on Elm Street, and the number 6 bus stops at the park's main entrance."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Gloria Mendez"
     ],
     [
      "From",
      "Thomas Reyes, Reyes Family Farm"
     ],
     [
      "Date",
      "April 22"
     ],
     [
      "Subject",
      "Market spot"
     ]
    ],
    "paras": [
     "Dear Ms. Mendez,",
     "I read about the new location in the paper. Our farm has sold vegetables at the market for eight years, and we are looking forward to the move.",
     "Since our truck is quite large, I was wondering whether vendors will be able to drive into the park to unload. At City Hall, we could park right next to our table.",
     "Also, this year we will be selling fresh eggs in addition to vegetables. Do I need to fill out a new application form for that?",
     "Thank you,\nThomas Reyes"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the article mainly about?",
    "choices": [
     "A change in the location of a market",
     "The opening of a new bakery",
     "A new bus route",
     "The renovation of City Hall"
    ],
    "answer": 0,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "記事の主な内容を問う問題。",
    "s2": "見出しと第1段落でマーケットの移転を伝えている。",
    "s3": "(A) が正解。",
    "point": "記事の主題は見出しと第1段落でつかむ。"
   },
   {
    "q": "What is NOT mentioned as an advantage of the new site?",
    "choices": [
     "More space",
     "Shade",
     "Restrooms nearby",
     "A larger parking lot"
    ],
    "answer": 3,
    "qtype": "not",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "新しい場所の利点として述べられていないものを問うNOT問題。",
    "s2": "more space, shade from large trees, nearby restrooms の3つ。駐車場は Elm Street の路上。",
    "s3": "(D) が正解。",
    "point": "NOT問題は列挙部分と照合。"
   },
   {
    "q": "How often is the market held?",
    "choices": [
     "Every day",
     "Twice a week",
     "Once a week",
     "Once a month"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "マーケットの開催頻度を問う問題。",
    "s2": "every Saturday とある。",
    "s3": "週1回で (C) が正解。",
    "point": "every Saturday → once a week。"
   },
   {
    "q": "What is suggested about Reyes Family Farm?",
    "choices": [
     "It took part in the market at City Hall.",
     "It is a new vendor this year.",
     "It is located in Ashton County.",
     "It plans to stop selling vegetables."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Reyes Family Farm について示唆されることを問う問題。",
    "s2": "8年間マーケットで販売しており、マーケットは過去10年市役所の駐車場で開かれていた。メールにも At City Hall, we could park とある。",
    "s3": "(A) が正解。",
    "point": "期間の重なりから過去の参加を推論する。"
   },
   {
    "q": "What does Mr. Reyes ask about?",
    "choices": [
     "The cost of a table",
     "Bus service to the park",
     "The closing time of the market",
     "Vehicle access for unloading"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Reyes さんが尋ねていることの1つを問う問題。",
    "s2": "vendors will be able to drive into the park to unload と尋ねている。",
    "s3": "荷降ろしのための車の乗り入れなので (D) が正解。",
    "point": "drive into → vehicle access の言い換え。"
   }
  ],
  "vocab": [
   [
    "vendor",
    "出店者、販売業者"
   ],
   [
    "organizer",
    "主催者"
   ],
   [
    "neighboring",
    "隣接する"
   ],
   [
    "unload",
    "荷を降ろす"
   ],
   [
    "in addition to",
    "〜に加えて"
   ]
  ]
 },
 {
  "id": "D026",
  "kind": "double",
  "title": "社内表彰の推薦",
  "level": 3,
  "targetSec": 300,
  "passages": [
   {
    "label": "Memo",
    "head": [
     [
      "To",
      "All Kestrel Manufacturing staff"
     ],
     [
      "From",
      "Helen Choi, Human Resources Director"
     ],
     [
      "Date",
      "November 1"
     ],
     [
      "Subject",
      "Excellence Awards"
     ]
    ],
    "paras": [
     "It is time once again to recognize colleagues who have made outstanding contributions this year. Nominations for the annual Excellence Awards are now open in three categories: Innovation, Customer Service, and Teamwork.",
     "Any employee may nominate a coworker, but employees may not nominate themselves or a person who reports directly to them. Each nomination should include a short description, no longer than 300 words, of the nominee's achievements.",
     "Please submit nominations to awards@kestrelmfg.com by November 21. Winners will be announced at the company's year-end party on December 15 and will each receive an extra day of paid vacation."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "awards@kestrelmfg.com"
     ],
     [
      "From",
      "Raymond Fox"
     ],
     [
      "Date",
      "November 18"
     ],
     [
      "Subject",
      "Nomination: Linh Tran"
     ]
    ],
    "paras": [
     "I would like to nominate Linh Tran of the Quality Control Department for the Innovation award.",
     "Earlier this year, Linh designed a new inspection process that uses cameras to check parts as they move along the assembly line. Since the process was introduced in June, the number of defective parts reaching customers has fallen by 40 percent. She also trained more than 30 workers on the new system.",
     "Although Linh is not on my team, I worked closely with her on the project as the representative from the Production Department, and I saw firsthand how much effort she put into it.",
     "Raymond Fox, Production Supervisor"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the purpose of the memo?",
    "choices": [
     "To invite employees to recommend coworkers for awards",
     "To announce the winners of awards",
     "To explain a new vacation policy",
     "To plan a year-end party"
    ],
    "answer": 0,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "メモの目的を問う問題。",
    "s2": "Nominations for the annual Excellence Awards are now open とある。",
    "s3": "推薦の募集なので (A) が正解。",
    "point": "nominate → recommend の言い換え。"
   },
   {
    "q": "What will award winners receive?",
    "choices": [
     "A cash bonus",
     "A trophy",
     "An additional day off",
     "A promotion"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "受賞者がもらえるものを問う問題。",
    "s2": "an extra day of paid vacation とある。",
    "s3": "(C) が正解。",
    "point": "extra day of paid vacation → additional day off。"
   },
   {
    "q": "What is indicated about Ms. Tran's achievement?",
    "choices": [
     "It reduced the number of faulty products sent out.",
     "It saved the company $40,000.",
     "It was completed in December.",
     "It required hiring 30 new workers."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Tran さんの功績について言えることを問う問題。",
    "s2": "the number of defective parts reaching customers has fallen by 40 percent とある。",
    "s3": "(A) が正解。defective → faulty の言い換え。30人は「訓練した」人数。",
    "point": "数字の意味（何の数か）を取り違えないこと。"
   },
   {
    "q": "Why is Mr. Fox allowed to nominate Ms. Tran?",
    "choices": [
     "She does not report directly to him.",
     "She is his direct supervisor.",
     "He works in Human Resources.",
     "He won the award last year."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Fox さんが推薦できる理由を問う問題。",
    "s2": "規則では自分の直属の部下は推薦できない。メールに Linh is not on my team とある。",
    "s3": "(A) が正解。",
    "point": "禁止事項（文書1）に当たらないことを文書2で確認する。"
   },
   {
    "q": "What is true about Mr. Fox's nomination?",
    "choices": [
     "It was sent after the deadline.",
     "It nominates someone for the Teamwork award.",
     "It was submitted before the deadline.",
     "It is longer than allowed."
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Fox さんの推薦について正しいことを問う問題。",
    "s2": "締め切りは11月21日。メールは11月18日。",
    "s3": "(C) が正解。部門は Innovation。",
    "point": "日付の比較で期限内かを判断する。"
   }
  ],
  "vocab": [
   [
    "recognize",
    "表彰する、認める"
   ],
   [
    "nomination",
    "推薦"
   ],
   [
    "report to",
    "〜の直属である"
   ],
   [
    "defective",
    "欠陥のある"
   ],
   [
    "firsthand",
    "直接に"
   ]
  ]
 },
 {
  "id": "D027",
  "kind": "double",
  "title": "オフィスの清掃業者の変更",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Notice",
    "title": "Notice to All Tenants — Pinecrest Office Tower",
    "paras": [
     "Please be advised that beginning March 1, Sparkle Commercial Cleaning will replace BrightStar Services as the building's cleaning contractor.",
     "Under the new contract, offices will be cleaned every weekday evening between 6:00 P.M. and 10:00 P.M., rather than in the early morning. Carpets in all common areas will be deep-cleaned once a month instead of once every three months.",
     "Tenants who would like their office windows washed on the inside may request this service for an additional fee. Please contact the building management office in Room 102 to make arrangements.",
     "Tenants who stay late are asked to lock any confidential documents in a drawer before 6:00 P.M."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Building Management Office"
     ],
     [
      "From",
      "Olga Petrova, Alder & Finch Architects (Suite 1410)"
     ],
     [
      "Date",
      "February 20"
     ],
     [
      "Subject",
      "Cleaning schedule"
     ]
    ],
    "paras": [
     "Hello,",
     "Our staff often work until 9:00 P.M. or later before project deadlines, and some of our drawings are confidential. Would it be possible for the cleaners to come to our suite after 9:00 P.M. on weekdays?",
     "Also, we would like to have the inside of our windows washed. Our office has large windows facing the park, and they have not been cleaned for some time. Please let me know the price.",
     "Thank you,\nOlga Petrova"
    ]
   }
  ],
  "questions": [
   {
    "q": "What change is announced in the notice?",
    "choices": [
     "A new company will clean the building.",
     "The building will close earlier.",
     "Tenants must pay higher rent.",
     "A new security system will be installed."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "お知らせで伝えられた変更を問う問題。",
    "s2": "Sparkle Commercial Cleaning will replace BrightStar Services とある。",
    "s3": "(A) が正解。",
    "point": "replace A as B（AをBとして置き換える）の構文に注意。"
   },
   {
    "q": "How often will common-area carpets be deep-cleaned under the new contract?",
    "choices": [
     "Every weekday",
     "Once a week",
     "Once a month",
     "Once every three months"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "共用部分のカーペットの清掃頻度を問う問題。",
    "s2": "once a month instead of once every three months とある。",
    "s3": "(C) が正解。(D) は変更前。",
    "point": "instead of の後ろは「以前のもの」。ひっかけに注意。"
   },
   {
    "q": "Why is Ms. Petrova concerned about the cleaning schedule?",
    "choices": [
     "Her office is closed in the evening.",
     "She wants the office cleaned on weekends.",
     "She thinks the cleaners are too expensive.",
     "Her staff sometimes work during cleaning hours."
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Petrova さんが清掃スケジュールを気にしている理由を問う問題。",
    "s2": "清掃は平日午後6〜10時。社員はよく午後9時以降まで働き、機密の図面もある。",
    "s3": "清掃時間に社員が働いていることがあるので (D) が正解。",
    "point": "時間帯の重なりを2文書で確認する。"
   },
   {
    "q": "What does Ms. Petrova request that will cost extra?",
    "choices": [
     "Carpet cleaning",
     "Weekend cleaning",
     "Interior window washing",
     "Document storage"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Petrova さんの依頼のうち追加料金がかかるものを問う問題。",
    "s2": "窓の内側の清掃は for an additional fee。メールで窓の内側を洗ってほしいと依頼している。",
    "s3": "(C) が正解。",
    "point": "追加料金の対象（文書1）と依頼内容（文書2）を結びつける。"
   },
   {
    "q": "What should Ms. Petrova's staff do before 6:00 P.M. if they work late?",
    "choices": [
     "Lock up private documents",
     "Notify the cleaners",
     "Turn off the lights",
     "Leave the windows open"
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "遅くまで働く場合に午後6時までにすべきことを問う問題。",
    "s2": "遅くまで残る入居者は機密書類を午後6時までに引き出しにしまうよう求められている。",
    "s3": "(A) が正解。confidential → private の言い換え。",
    "point": "お知らせの最後の注意事項が設問になることがある。"
   }
  ],
  "vocab": [
   [
    "tenant",
    "入居者"
   ],
   [
    "contractor",
    "請負業者"
   ],
   [
    "confidential",
    "機密の"
   ],
   [
    "make arrangements",
    "手配する"
   ],
   [
    "suite",
    "（オフィスの）一室"
   ]
  ]
 },
 {
  "id": "D028",
  "kind": "double",
  "title": "自転車店の修理予約",
  "level": 1,
  "targetSec": 300,
  "passages": [
   {
    "label": "Web page",
    "title": "Spokes & Gears Bicycle Shop — Repair Services",
    "table": {
     "head": [
      "Service",
      "Price",
      "Time needed"
     ],
     "rows": [
      [
       "Basic tune-up",
       "$55",
       "1 day"
      ],
      [
       "Full tune-up",
       "$95",
       "2 days"
      ],
      [
       "Flat tire repair",
       "$15",
       "While you wait"
      ],
      [
       "Brake adjustment",
       "$20",
       "While you wait"
      ]
     ]
    },
    "paras": [
     "Repairs can be booked online or by phone. Customers who bring in their bikes on Mondays or Tuesdays receive 10 percent off any tune-up. The shop is closed on Sundays."
    ]
   },
   {
    "label": "Text message",
    "title": "Text message from Spokes & Gears to Ryan Cole (Saturday, June 7, 4:05 P.M.)",
    "paras": [
     "Hi Ryan, this is Spokes & Gears. We have finished the full tune-up on your bike, which you dropped off on Thursday. While working on it, we also noticed that your rear tire was badly worn, so we replaced it as you agreed by phone. The total is $130. Your bike is ready for pickup any time before 6 P.M. today or after 10 A.M. on Monday."
    ]
   }
  ],
  "questions": [
   {
    "q": "Which service can be done while a customer waits?",
    "choices": [
     "Basic tune-up",
     "Full tune-up",
     "Brake adjustment",
     "Tire replacement"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "待っている間にできるサービスを問う問題。",
    "s2": "表で While you wait は Flat tire repair と Brake adjustment。",
    "s3": "(C) が正解。",
    "point": "表の列を正確に読む。"
   },
   {
    "q": "What is suggested about Mr. Cole's tune-up?",
    "choices": [
     "It did not receive the 10 percent discount.",
     "It was completed in one day.",
     "It was free of charge.",
     "It was booked online."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Cole さんの点検について示唆されることを問う問題。",
    "s2": "割引は月曜か火曜に持ち込んだ場合。Cole さんは木曜に預けた。",
    "s3": "割引なしなので (A) が正解。",
    "point": "割引条件の曜日と持ち込んだ曜日を比べる。"
   },
   {
    "q": "How much did the new tire most likely cost?",
    "choices": [
     "$15",
     "$35",
     "$55",
     "$95"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "新しいタイヤの値段を推測する問題。",
    "s2": "合計 $130 で、フル点検は $95（割引なし）。",
    "s3": "130 − 95 = 35 で (B) が正解。",
    "point": "合計から既知の料金を引く計算問題。"
   },
   {
    "q": "What is true about the tire replacement?",
    "choices": [
     "It was done without Mr. Cole's knowledge.",
     "It will be done on Monday.",
     "It was covered by a warranty.",
     "Mr. Cole approved it in advance."
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "タイヤ交換について正しいことを問う問題。",
    "s2": "we replaced it as you agreed by phone とある。",
    "s3": "事前に同意しているので (D) が正解。",
    "point": "as you agreed（同意どおり）は事前承認を示す。"
   },
   {
    "q": "When can Mr. Cole NOT pick up his bike?",
    "choices": [
     "Saturday at 5 P.M.",
     "Monday at 11 A.M.",
     "Saturday at 4:30 P.M.",
     "Sunday at noon"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Cole さんが自転車を受け取れない時間を問う問題。",
    "s2": "受け取りは土曜午後6時まで、または月曜午前10時以降。店は日曜定休。",
    "s3": "(D) が正解。",
    "point": "メッセージの時間と定休日（文書1）を合わせて考える。"
   }
  ],
  "vocab": [
   [
    "tune-up",
    "点検・調整"
   ],
   [
    "drop off",
    "預ける"
   ],
   [
    "worn",
    "すり減った"
   ],
   [
    "pickup",
    "受け取り"
   ],
   [
    "adjustment",
    "調整"
   ]
  ]
 },
 {
  "id": "D029",
  "kind": "double",
  "title": "会議の議事録と追加連絡",
  "level": 3,
  "targetSec": 300,
  "passages": [
   {
    "label": "Meeting minutes",
    "title": "Marketing Team Meeting — Minutes, Tuesday, April 8",
    "paras": [
     "Attendees: Sarah Lin (chair), Mark Duval, Fatima Hassan, Owen Pike\nAbsent: Jae-won Kim",
     "1. Spring campaign: The online video ads have performed better than expected. Mark will prepare a report comparing the results with last year's campaign by April 15.",
     "2. Trade show: The company will have a booth at the Home Living Expo in Chicago, May 20–22. Fatima will order brochures and display materials. Two team members are needed to staff the booth; volunteers should tell Sarah by April 11.",
     "3. New intern: An intern will join the team on April 21. Owen will prepare a desk and arrange the intern's computer access."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Sarah Lin"
     ],
     [
      "From",
      "Jae-won Kim"
     ],
     [
      "Date",
      "April 9"
     ],
     [
      "Subject",
      "Yesterday's meeting"
     ]
    ],
    "paras": [
     "Hi Sarah,",
     "Thanks for sending the minutes. Sorry I had to miss the meeting — my train was delayed.",
     "I'd be happy to work at the booth in Chicago. I grew up there, so I know the area well and could also recommend some good restaurants for the team.",
     "By the way, I have some data from last year's spring campaign that might help with the comparison report. I'll send it to the person working on it this afternoon.",
     "Jae-won"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is indicated about the spring campaign?",
    "choices": [
     "It has been canceled.",
     "It has been successful.",
     "It started on April 15.",
     "It was planned by an intern."
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "春のキャンペーンについて言えることを問う問題。",
    "s2": "performed better than expected とある。",
    "s3": "成功しているので (B) が正解。",
    "point": "better than expected → successful の言い換え。"
   },
   {
    "q": "What is Ms. Hassan responsible for?",
    "choices": [
     "Writing a report",
     "Preparing materials for an event",
     "Training a new intern",
     "Booking hotel rooms"
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "Hassan さんの担当を問う問題。",
    "s2": "Fatima will order brochures and display materials とある。",
    "s3": "展示会用の資料の準備なので (B) が正解。",
    "point": "Fatima Hassan のフルネームと名前を結びつける。"
   },
   {
    "q": "Why did Mr. Kim miss the meeting?",
    "choices": [
     "He was on vacation.",
     "He had a problem with transportation.",
     "He was meeting a client.",
     "He was attending a trade show."
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Kim さんが会議を欠席した理由を問う問題。",
    "s2": "my train was delayed とある。",
    "s3": "(B) が正解。",
    "point": "train was delayed → problem with transportation。"
   },
   {
    "q": "To whom will Mr. Kim most likely send the data?",
    "choices": [
     "Sarah Lin",
     "Mark Duval",
     "Fatima Hassan",
     "Owen Pike"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Kim さんがデータを送る相手を推測する問題。",
    "s2": "比較レポートの担当者に送ると書いている。議事録では Mark が昨年と比較する報告書を準備する。",
    "s3": "(B) が正解。",
    "point": "「担当者」が誰かを議事録の担当割りで特定する。"
   },
   {
    "q": "What does Mr. Kim volunteer to do?",
    "choices": [
     "Order brochures",
     "Prepare a desk",
     "Staff the booth at the expo",
     "Lead the next meeting"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Kim さんが自ら引き受けると申し出たことを問う問題。",
    "s2": "議事録でブースに立つ人を募集。Kim さんは I'd be happy to work at the booth in Chicago と書いている。",
    "s3": "(C) が正解。",
    "point": "volunteer の募集（文書1）への応答（文書2）。"
   }
  ],
  "vocab": [
   [
    "minutes",
    "議事録"
   ],
   [
    "chair",
    "議長"
   ],
   [
    "perform",
    "成果を上げる"
   ],
   [
    "staff",
    "（場所に）人員を配置する"
   ],
   [
    "by the way",
    "ところで"
   ]
  ]
 },
 {
  "id": "D030",
  "kind": "double",
  "title": "図書の寄付の受付",
  "level": 2,
  "targetSec": 300,
  "passages": [
   {
    "label": "Flyer",
    "title": "Book Donation Drive — Oakmont Community Center",
    "paras": [
     "Clear your shelves and help your neighbors! The Oakmont Community Center is collecting gently used books for its annual book sale, which raises money for children's reading programs.",
     "We accept fiction, nonfiction, cookbooks, and children's books in good condition. We cannot accept textbooks, magazines, encyclopedias, or books with water damage.",
     "Donations can be dropped off at the front desk Monday through Saturday, 9:00 A.M.–5:00 P.M., from September 1 to September 20. For donations of more than five boxes, free pickup is available; call 555-0148 to schedule."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Oakmont Community Center"
     ],
     [
      "From",
      "Harold Simmons"
     ],
     [
      "Date",
      "September 3"
     ],
     [
      "Subject",
      "Book donation"
     ]
    ],
    "paras": [
     "Hello,",
     "My late father was a great reader, and I am clearing out his apartment. There are about eight boxes of books, mostly novels and history books, plus a complete set of encyclopedias from the 1990s.",
     "I don't have a car, so I was hoping someone could collect the books. I tried calling the number on your flyer yesterday but no one answered. Could someone contact me to arrange a time? I am available most mornings.",
     "Thank you,\nHarold Simmons"
    ]
   }
  ],
  "questions": [
   {
    "q": "What will the money from the book sale be used for?",
    "choices": [
     "Repairing the community center",
     "Programs that encourage children to read",
     "Buying new library computers",
     "Scholarships for students"
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "本の販売で得たお金の使い道を問う問題。",
    "s2": "raises money for children's reading programs とある。",
    "s3": "(B) が正解。",
    "point": "raise money for 〜 は「〜のための資金を集める」。"
   },
   {
    "q": "Which item will NOT be accepted?",
    "choices": [
     "A cookbook",
     "A novel",
     "A history book",
     "An encyclopedia"
    ],
    "answer": 3,
    "qtype": "not",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "受け付けないものを問う問題。",
    "s2": "We cannot accept textbooks, magazines, encyclopedias ... とある。",
    "s3": "(D) が正解。",
    "point": "受け付ける／受け付けないの2つのリストを区別する。"
   },
   {
    "q": "Why can Mr. Simmons's donation be picked up?",
    "choices": [
     "He lives near the center.",
     "It is more than five boxes.",
     "He is a volunteer.",
     "It includes rare books."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Simmons さんの寄付が回収してもらえる理由を問う問題。",
    "s2": "5箱を超える寄付は無料回収。Simmons さんは約8箱。",
    "s3": "(B) が正解。",
    "point": "条件の数値を本人の数値に当てはめる。"
   },
   {
    "q": "What part of Mr. Simmons's donation will most likely not be accepted?",
    "choices": [
     "The novels",
     "The history books",
     "The encyclopedias",
     "All of the books"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "受け付けられない部分を推測する問題。",
    "s2": "百科事典は受け付けない。Simmons さんの寄付には百科事典のセットが含まれる。",
    "s3": "(C) が正解。",
    "point": "前問と同じ文書1のリストを使うが、対象が違う。"
   },
   {
    "q": "What problem does Mr. Simmons mention?",
    "choices": [
     "He could not reach the center by phone.",
     "He missed the donation deadline.",
     "Some books are damaged.",
     "He lost the flyer."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Simmons さんが述べている問題を問う問題。",
    "s2": "I tried calling the number ... but no one answered とある。",
    "s3": "(A) が正解。",
    "point": "no one answered → could not reach by phone。"
   }
  ],
  "vocab": [
   [
    "gently used",
    "使用感の少ない"
   ],
   [
    "drop off",
    "持ち込む"
   ],
   [
    "late",
    "故〜（亡くなった）"
   ],
   [
    "clear out",
    "片付ける"
   ],
   [
    "collect",
    "回収する"
   ]
  ]
 },
 {
  "id": "T011",
  "kind": "triple",
  "title": "社員旅行の行き先選び",
  "level": 2,
  "targetSec": 360,
  "passages": [
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "All staff, Torvik Design"
     ],
     [
      "From",
      "Megan Doyle"
     ],
     [
      "Date",
      "June 2"
     ],
     [
      "Subject",
      "Company retreat"
     ]
    ],
    "paras": [
     "Hi everyone,",
     "This year's company retreat will take place on Friday, September 12. Please vote for your preferred destination using the online form by June 13. The option with the most votes will be chosen.",
     "Our budget is $150 per person, including transportation and lunch. Please also let me know by the same date if you have any dietary restrictions.",
     "Megan"
    ]
   },
   {
    "label": "Web page",
    "title": "Retreat options from Northbay Tours",
    "table": {
     "head": [
      "Destination",
      "Activities",
      "Travel time",
      "Cost per person"
     ],
     "rows": [
      [
       "Lake Ainsley",
       "Kayaking, picnic lunch",
       "1 hour",
       "$95"
      ],
      [
       "Copper Valley Winery",
       "Vineyard tour, cooking class",
       "2 hours",
       "$140"
      ],
      [
       "Granite Peak",
       "Guided hike, mountain lodge lunch",
       "2.5 hours",
       "$165"
      ],
      [
       "Seaview Village",
       "Beach games, seafood lunch",
       "1.5 hours",
       "$120"
      ]
     ]
    },
    "paras": [
     "All prices include round-trip bus transportation and lunch."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "All staff, Torvik Design"
     ],
     [
      "From",
      "Megan Doyle"
     ],
     [
      "Date",
      "June 16"
     ],
     [
      "Subject",
      "Retreat results"
     ]
    ],
    "paras": [
     "Hi everyone,",
     "Thanks for voting! The most popular option was actually Granite Peak, but unfortunately it is over our budget. Our second choice, the winery, received only two fewer votes, so that is where we will go.",
     "Please note that the cooking class requires closed-toe shoes. I'll send a detailed schedule in August.",
     "Megan"
    ]
   }
  ],
  "questions": [
   {
    "q": "What are employees asked to do by June 13?",
    "choices": [
     "Pay for the retreat",
     "Choose a date for the retreat",
     "Vote and report any food restrictions",
     "Sign up for a cooking class"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "6月13日までに求められていることを問う問題。",
    "s2": "行き先に投票し、同じ日までに食事制限を知らせるよう書かれている。",
    "s3": "(C) が正解。",
    "point": "by the same date は前に出た日付（6月13日）を指す。"
   },
   {
    "q": "Which destination is closest in travel time?",
    "choices": [
     "Lake Ainsley",
     "Copper Valley Winery",
     "Granite Peak",
     "Seaview Village"
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "移動時間が最も短い行き先を問う問題。",
    "s2": "表で Lake Ainsley が1時間で最短。",
    "s3": "(A) が正解。",
    "point": "表の数値を比較するだけの問題。"
   },
   {
    "q": "Why was Granite Peak not chosen?",
    "choices": [
     "It received the fewest votes.",
     "It costs more than the budget allows.",
     "It requires a long hike.",
     "It was fully booked."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "Granite Peak が選ばれなかった理由を問う問題。",
    "s2": "予算は1人 $150。表では Granite Peak は $165。3通目で over our budget とある。",
    "s3": "(B) が正解。",
    "point": "予算（文書1）と料金（文書2）の比較を文書3が裏づける。"
   },
   {
    "q": "What will employees most likely do at the retreat?",
    "choices": [
     "Go kayaking",
     "Play games on the beach",
     "Hike up a mountain",
     "Take a cooking class"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "社員旅行で行うことを推測する問題。",
    "s2": "行き先はワイナリー。表でワイナリーの活動は Vineyard tour, cooking class。",
    "s3": "(D) が正解。",
    "point": "文書3の「the winery」を文書2の表で探す。"
   },
   {
    "q": "What is suggested about the winery option?",
    "choices": [
     "It received the most votes.",
     "It is within the company's budget.",
     "It does not include lunch.",
     "It is the farthest destination."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "ワイナリーについて示唆されることを問う問題。",
    "s2": "ワイナリーは $140 で、予算 $150 以内。昼食も含まれる。",
    "s3": "(B) が正解。最も票が多かったのは Granite Peak。",
    "point": "選ばれた理由を予算の観点から確認する。"
   }
  ],
  "vocab": [
   [
    "retreat",
    "社員旅行、研修旅行"
   ],
   [
    "dietary restriction",
    "食事制限"
   ],
   [
    "destination",
    "行き先"
   ],
   [
    "closed-toe shoes",
    "つま先の覆われた靴"
   ],
   [
    "budget",
    "予算"
   ]
  ]
 },
 {
  "id": "T012",
  "kind": "triple",
  "title": "ジムの新しいクラス",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "Schedule",
    "title": "Summit Fitness — New Evening Classes (starting October 6)",
    "table": {
     "head": [
      "Class",
      "Day",
      "Time",
      "Instructor"
     ],
     "rows": [
      [
       "Power Cycling",
       "Monday & Wednesday",
       "6:00–6:45 P.M.",
       "Leo Brandt"
      ],
      [
       "Gentle Yoga",
       "Tuesday & Thursday",
       "7:00–8:00 P.M.",
       "Nadia Sorensen"
      ],
      [
       "Core Strength",
       "Wednesday",
       "7:00–7:45 P.M.",
       "Leo Brandt"
      ],
      [
       "Dance Fitness",
       "Friday",
       "6:30–7:30 P.M.",
       "Carmen Ortiz"
      ]
     ]
    },
    "paras": [
     "Classes are free for Premium members. Standard members pay $8 per class. Space is limited to 15 participants per class, so please reserve through the Summit Fitness app."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Summit Fitness"
     ],
     [
      "From",
      "Anita Shah"
     ],
     [
      "Date",
      "October 8"
     ],
     [
      "Subject",
      "Class question"
     ]
    ],
    "paras": [
     "Hello,",
     "I am a Standard member and work until 6:30 P.M. on weekdays, so I was happy to see that you now offer evening classes. I tried to reserve a spot in Gentle Yoga for tomorrow, but the app says the class is full.",
     "Is there a waiting list? Also, I'm thinking about upgrading to Premium since I would like to take two or three classes a week. Could you tell me the price difference?",
     "Anita Shah"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Anita Shah"
     ],
     [
      "From",
      "Carl Jensen, Member Services"
     ],
     [
      "Date",
      "October 9"
     ],
     [
      "Subject",
      "RE: Class question"
     ]
    ],
    "paras": [
     "Dear Ms. Shah,",
     "Thank you for your message. Because Gentle Yoga has been so popular, we will add a third session on Saturday mornings at 9:00 A.M. starting October 18. You can reserve a place in the app from October 11.",
     "Premium membership is $25 more per month than Standard. If you plan to attend three classes a week, it would save you money.",
     "Best regards,\nCarl Jensen"
    ]
   }
  ],
  "questions": [
   {
    "q": "Who teaches more than one class?",
    "choices": [
     "Nadia Sorensen",
     "Carmen Ortiz",
     "Carl Jensen",
     "Leo Brandt"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "複数のクラスを教える人を問う問題。",
    "s2": "Leo Brandt が Power Cycling と Core Strength を担当。",
    "s3": "(D) が正解。",
    "point": "表の同じ名前を探す。"
   },
   {
    "q": "Which class could Ms. Shah NOT attend on a weekday because of her work schedule?",
    "choices": [
     "Power Cycling",
     "Gentle Yoga",
     "Core Strength",
     "Dance Fitness"
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "仕事の都合で平日に出られないクラスを問う問題。",
    "s2": "Shah さんは平日午後6時30分まで仕事。Power Cycling は午後6時開始。",
    "s3": "Power Cycling は午後6時開始で、終業時刻より前に始まるので出られない。(A) が正解。",
    "point": "開始時刻と終業時刻を比べる。"
   },
   {
    "q": "What time does the class Ms. Shah tried to reserve begin?",
    "choices": [
     "6:00 P.M.",
     "6:30 P.M.",
     "7:00 P.M.",
     "9:00 A.M."
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Shah さんが予約しようとしたクラスの開始時刻を問う問題。",
    "s2": "メールで予約しようとしたのは Gentle Yoga。表では Gentle Yoga は午後7時開始。",
    "s3": "(C) が正解。(D) は新しく追加される土曜のクラス。",
    "point": "クラス名（文書2）を表（文書1）で引く基本のクロス問題。"
   },
   {
    "q": "What is mentioned about the new Saturday session?",
    "choices": [
     "It will be taught by Carmen Ortiz.",
     "It is only for Premium members.",
     "Reservations will open before it begins.",
     "It will be held in the evening."
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "土曜の新しいクラスについて述べられていることを問う問題。",
    "s2": "10月18日開始、予約は10月11日から可能。",
    "s3": "開始前に予約が始まるので (C) が正解。午前9時なので (D) は誤り。",
    "point": "日付の前後関係を確認する。"
   },
   {
    "q": "Why does Mr. Jensen suggest that a Premium membership would save Ms. Shah money?",
    "choices": [
     "Premium members receive a discount on equipment.",
     "Three classes a week as a Standard member would cost more than $25 a month.",
     "Premium membership includes a free personal trainer.",
     "Standard membership fees will increase."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "Premium が得になる理由を問う問題。",
    "s2": "Standard は1クラス $8。週3回なら月に約12回で $96。Premium は月 $25 高いだけで、クラスは無料。",
    "s3": "(B) が正解。",
    "point": "料金体系（文書1）と差額（文書3）から計算する。"
   }
  ],
  "vocab": [
   [
    "participant",
    "参加者"
   ],
   [
    "reserve",
    "予約する"
   ],
   [
    "waiting list",
    "キャンセル待ち名簿"
   ],
   [
    "upgrade",
    "格上げする"
   ],
   [
    "session",
    "（1回の）授業、集まり"
   ]
  ]
 },
 {
  "id": "T013",
  "kind": "triple",
  "title": "レンタカーの予約と請求",
  "level": 2,
  "targetSec": 360,
  "passages": [
   {
    "label": "Web page",
    "title": "Roadway Car Rental — Rates and Policies",
    "table": {
     "head": [
      "Car type",
      "Daily rate",
      "Example model"
     ],
     "rows": [
      [
       "Compact",
       "$42",
       "Kia Rio"
      ],
      [
       "Midsize",
       "$55",
       "Toyota Camry"
      ],
      [
       "SUV",
       "$78",
       "Ford Explorer"
      ],
      [
       "Minivan",
       "$90",
       "Honda Odyssey"
      ]
     ]
    },
    "paras": [
     "A one-way rental fee of $60 applies if the car is returned to a different location. Cars must be returned with a full tank; otherwise a refueling charge of $35 will be added. A GPS unit can be rented for $8 per day."
    ]
   },
   {
    "label": "Booking confirmation",
    "title": "Roadway Car Rental — Booking Confirmation #RW-44817",
    "paras": [
     "Customer: Thomas Weller\nPickup: Portland Airport, Monday, July 14, 10:00 A.M.\nReturn: Seattle Downtown, Thursday, July 17, 10:00 A.M.\nVehicle: Midsize\nExtras: None"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Roadway Car Rental"
     ],
     [
      "From",
      "Thomas Weller"
     ],
     [
      "Date",
      "July 22"
     ],
     [
      "Subject",
      "Booking #RW-44817"
     ]
    ],
    "paras": [
     "Hello,",
     "I rented a car from you last week and returned it on time in Seattle. However, my credit card statement shows a charge of $260, which is more than I expected.",
     "I understand the one-way fee, but I filled up the tank at a gas station about two kilometers from your Seattle office just before returning the car. I still have the receipt.",
     "Could you please check the charges and refund any amount that was billed by mistake?",
     "Thomas Weller"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is indicated about the GPS units?",
    "choices": [
     "They are free for SUV rentals.",
     "They are charged by the day.",
     "They are available only at airports.",
     "They must be reserved a week ahead."
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "GPS について言えることを問う問題。",
    "s2": "$8 per day とある。",
    "s3": "日ごとの料金なので (B) が正解。",
    "point": "per day → by the day。"
   },
   {
    "q": "Why was Mr. Weller charged a one-way fee?",
    "choices": [
     "He returned the car late.",
     "He changed the type of car.",
     "He dropped the car off at another location.",
     "He rented a GPS unit."
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "片道料金が発生した理由を問う問題。",
    "s2": "ポートランド空港で借りてシアトル中心部に返している。別の場所への返却は $60。",
    "s3": "(C) が正解。",
    "point": "借りた場所と返した場所の違いに注目。"
   },
   {
    "q": "How much should Mr. Weller's rental cost for the car alone, excluding fees?",
    "choices": [
     "$126",
     "$165",
     "$220",
     "$234"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "車自体のレンタル料を計算する問題。",
    "s2": "中型車は1日 $55。月曜10時〜木曜10時で3日間。",
    "s3": "55 × 3 = $165 で (B) が正解。",
    "point": "日数の数え方（10時〜10時で3日）に注意。"
   },
   {
    "q": "What charge does Mr. Weller most likely believe is a mistake?",
    "choices": [
     "The daily rate",
     "The one-way fee",
     "The GPS fee",
     "The refueling charge"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "Weller さんが誤りだと考えている料金を問う問題。",
    "s2": "165 + 60 = 225。請求は $260 で、差額は $35＝給油料金。本人は返却前に満タンにしたと書いている。",
    "s3": "(D) が正解。",
    "point": "3つの文書の数字を合わせて差額を特定する。"
   },
   {
    "q": "What does Mr. Weller say he can provide?",
    "choices": [
     "A photo of the car",
     "Proof that he bought fuel",
     "A copy of his driver's license",
     "His flight information"
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "Weller さんが提供できるものを問う問題。",
    "s2": "I still have the receipt.（ガソリンスタンドの領収書）",
    "s3": "給油の証明なので (B) が正解。",
    "point": "receipt → proof の言い換え。"
   }
  ],
  "vocab": [
   [
    "one-way",
    "片道の、乗り捨ての"
   ],
   [
    "refuel",
    "燃料を補給する"
   ],
   [
    "fill up",
    "満タンにする"
   ],
   [
    "statement",
    "明細書"
   ],
   [
    "bill",
    "請求する"
   ]
  ]
 },
 {
  "id": "T014",
  "kind": "triple",
  "title": "大学の公開講座",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "Announcement",
    "title": "Westfield University — Community Lecture Series, Spring",
    "paras": [
     "Westfield University invites the public to its free spring lecture series, held in Harmon Hall on the first Wednesday of each month at 7:00 P.M. Seating is first-come, first-served, and doors open at 6:30 P.M.",
     "March 5: \"The Future of Urban Farming\" — Dr. Elena Ruiz\nApril 2: \"How Sleep Shapes Memory\" — Dr. Marcus Obi\nMay 7: \"Ancient Trade Routes of the Mediterranean\" — Dr. Helen Kostas",
     "Lectures will be recorded and posted on the university Web site within one week."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "events@westfield.edu"
     ],
     [
      "From",
      "Robert Lane"
     ],
     [
      "Date",
      "March 28"
     ],
     [
      "Subject",
      "Lecture series"
     ]
    ],
    "paras": [
     "Hello,",
     "I attended the first lecture this month and found it fascinating. I would like to bring my book club, a group of 12 people, to the next lecture, since we recently read a novel in which the main character suffers from memory loss.",
     "Since some of our members are elderly and cannot stand for long periods, is it possible to reserve seats for our group?",
     "Robert Lane"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Robert Lane"
     ],
     [
      "From",
      "Jessica Moon, Events Office"
     ],
     [
      "Date",
      "March 29"
     ],
     [
      "Subject",
      "RE: Lecture series"
     ]
    ],
    "paras": [
     "Dear Mr. Lane,",
     "Thank you for your interest. Although we do not normally reserve seats, we can hold the front row of the side section, which has 12 seats, for your group until 6:50 P.M.",
     "Also, please note that the lecture you mentioned will be held in the Clark Auditorium instead of Harmon Hall because we expect a large audience. The auditorium is next to the main library.",
     "Best regards,\nJessica Moon"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is NOT true about the lecture series?",
    "choices": [
     "It is free to attend.",
     "It takes place once a month.",
     "Recordings will be available online.",
     "Tickets must be purchased in advance."
    ],
    "answer": 3,
    "qtype": "not",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "講座について正しくないものを問うNOT問題。",
    "s2": "無料、毎月第1水曜、録画がウェブに掲載。先着順なので事前購入は不要。",
    "s3": "(D) が正解。",
    "point": "first-come, first-served（先着順）は予約・購入不要を意味する。"
   },
   {
    "q": "Which lecture did Mr. Lane most likely attend?",
    "choices": [
     "\"The Future of Urban Farming\"",
     "\"How Sleep Shapes Memory\"",
     "\"Ancient Trade Routes of the Mediterranean\"",
     "None of them"
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Lane さんが参加した講座を推測する問題。",
    "s2": "メールは3月28日で、the first lecture this month に参加したとある。3月の講座は都市農業。",
    "s3": "(A) が正解。",
    "point": "日付と「this month」から特定する。"
   },
   {
    "q": "Why does Mr. Lane want to bring his book club to the next lecture?",
    "choices": [
     "The speaker is a famous novelist.",
     "Its topic relates to a book they read.",
     "The group meets at the university.",
     "The lecture is about urban farming."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "読書会を次の講座に連れて行きたい理由を問う問題。",
    "s2": "次の講座は「睡眠と記憶」。読書会で記憶喪失の主人公の小説を読んだ。",
    "s3": "(B) が正解。",
    "point": "小説の内容と講座のテーマのつながりを見抜く。"
   },
   {
    "q": "What is suggested about the April 2 lecture?",
    "choices": [
     "It has been canceled.",
     "It will be held in a different building.",
     "It will be shorter than usual.",
     "It requires a reservation."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "4月2日の講座について示唆されることを問う問題。",
    "s2": "「the lecture you mentioned」＝次の講座（4月2日）が Harmon Hall ではなく Clark Auditorium で行われる。",
    "s3": "(B) が正解。",
    "point": "文書3の代名詞的表現が指す講座を文書1・2で特定する。"
   },
   {
    "q": "By what time should Mr. Lane's group arrive to use the held seats?",
    "choices": [
     "6:30 P.M.",
     "6:50 P.M.",
     "7:00 P.M.",
     "7:30 P.M."
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "確保された席を使うための到着時刻を問う問題。",
    "s2": "hold the front row ... until 6:50 P.M. とある。",
    "s3": "(B) が正解。",
    "point": "hold A until 時刻 は「〜まで確保する」。"
   }
  ],
  "vocab": [
   [
    "first-come, first-served",
    "先着順"
   ],
   [
    "fascinating",
    "非常に興味深い"
   ],
   [
    "elderly",
    "年配の"
   ],
   [
    "hold",
    "確保しておく"
   ],
   [
    "auditorium",
    "講堂"
   ]
  ]
 },
 {
  "id": "T015",
  "kind": "triple",
  "title": "ケータリング業者の選定",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Daniel Price"
     ],
     [
      "From",
      "Laura Chen"
     ],
     [
      "Date",
      "February 3"
     ],
     [
      "Subject",
      "Catering for the product launch"
     ]
    ],
    "paras": [
     "Hi Daniel,",
     "Could you get quotes from a few caterers for our product launch reception on March 20? We expect about 80 guests. The event will be held in our lobby from 5:00 to 7:00 P.M., so we'll need light food rather than a full dinner.",
     "Please keep the total under $2,500. Also, our CEO would prefer a company that uses locally sourced ingredients.",
     "Thanks,\nLaura"
    ]
   },
   {
    "label": "Comparison chart",
    "title": "Catering quotes prepared by Daniel Price",
    "table": {
     "head": [
      "Caterer",
      "Menu",
      "Price (80 guests)",
      "Notes"
     ],
     "rows": [
      [
       "Harvest Table",
       "Appetizers and desserts",
       "$2,240",
       "Uses local farms; staff included"
      ],
      [
       "Golden Spoon",
       "Three-course dinner",
       "$3,600",
       "Staff included"
      ],
      [
       "Urban Bites",
       "Appetizers and desserts",
       "$1,920",
       "Staff not included ($300 extra)"
      ],
      [
       "Fresh Fork",
       "Appetizers only",
       "$1,600",
       "Uses local farms; not available March 20"
      ]
     ]
    },
    "paras": []
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Laura Chen"
     ],
     [
      "From",
      "Daniel Price"
     ],
     [
      "Date",
      "February 10"
     ],
     [
      "Subject",
      "RE: Catering for the product launch"
     ]
    ],
    "paras": [
     "Hi Laura,",
     "I've attached a chart comparing four caterers. I think one of them is clearly the best fit for us. I've already contacted them, and they can hold the date until February 17 without a deposit.",
     "Also, they offer a 5 percent discount to companies that book a second event within the same year. Since we are planning our annual partners' dinner in October, we could take advantage of this.",
     "Daniel"
    ]
   }
  ],
  "questions": [
   {
    "q": "What does Ms. Chen ask Mr. Price to do?",
    "choices": [
     "Plan a dinner for the CEO",
     "Compare prices from catering companies",
     "Reserve a room for an event",
     "Invite guests to a reception"
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "Chen さんの依頼内容を問う問題。",
    "s2": "Could you get quotes from a few caterers ... ? とある。",
    "s3": "見積もりを集めて比べることなので (B) が正解。",
    "point": "get quotes（見積もりを取る）→ compare prices。"
   },
   {
    "q": "Why is Golden Spoon unsuitable for the event?",
    "choices": [
     "It does not provide staff.",
     "It is not available on March 20.",
     "It offers a full meal and exceeds the budget.",
     "It does not use local ingredients."
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Golden Spoon が適さない理由を問う問題。",
    "s2": "依頼は軽食・予算 $2,500 未満。Golden Spoon は3品のディナーで $3,600。",
    "s3": "(C) が正解。",
    "point": "複数の条件に反する点をまとめた選択肢を選ぶ。"
   },
   {
    "q": "Which caterer did Mr. Price most likely contact?",
    "choices": [
     "Harvest Table",
     "Golden Spoon",
     "Urban Bites",
     "Fresh Fork"
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "Price さんが連絡した業者を推測する問題。",
    "s2": "条件は軽食・$2,500未満・地元食材・3月20日に対応可。Harvest Table はすべて満たす。Urban Bites は地元食材の記載なし、Fresh Fork はその日が不可。",
    "s3": "(A) が正解。",
    "point": "条件を全部書き出して表を1行ずつ消していく。"
   },
   {
    "q": "What is true about the caterer Mr. Price recommends?",
    "choices": [
     "It requires a deposit immediately.",
     "It will offer a discount on a second event booked within the year.",
     "It has catered the company's events before.",
     "It charges extra for staff."
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "推薦された業者について正しいことを問う問題。",
    "s2": "they offer a 5 percent discount to companies that book a second event within the same year とある。",
    "s3": "(B) が正解。デポジットなしで2月17日まで仮押さえできる。",
    "point": "without a deposit は (A) のひっかけ。"
   },
   {
    "q": "What does Mr. Price suggest?",
    "choices": [
     "Changing the date of the reception",
     "Using the same caterer for an event in October",
     "Increasing the number of guests",
     "Holding the reception at a restaurant"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "Price さんの提案を問う問題。",
    "s2": "10月の取引先の夕食会でも予約すれば割引を利用できると書いている。",
    "s3": "(B) が正解。",
    "point": "take advantage of 〜（〜を活用する）が提案のサイン。"
   }
  ],
  "vocab": [
   [
    "quote",
    "見積もり"
   ],
   [
    "reception",
    "歓迎会、レセプション"
   ],
   [
    "locally sourced",
    "地元産の"
   ],
   [
    "hold the date",
    "日程を仮押さえする"
   ],
   [
    "take advantage of",
    "〜を利用する"
   ]
  ]
 },
 {
  "id": "T016",
  "kind": "triple",
  "title": "マンションの騒音と工事",
  "level": 2,
  "targetSec": 360,
  "passages": [
   {
    "label": "Notice",
    "title": "Notice to Residents — Willow Gardens Apartments",
    "paras": [
     "The balconies on the east side of the building will be repaired from Monday, May 5, to Friday, May 23. Work will take place on weekdays from 8:00 A.M. to 5:00 P.M.",
     "During this period, residents of east-side units will not be able to use their balconies. Please remove plants, furniture, and other items from your balcony by Friday, May 2.",
     "Some noise is expected, especially during the first week, when the old railings will be removed. We apologize for the inconvenience. Please contact the management office at 555-0192 with any questions."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Willow Gardens Management Office"
     ],
     [
      "From",
      "Hannah Becker, Unit 304"
     ],
     [
      "Date",
      "April 28"
     ],
     [
      "Subject",
      "Balcony repairs"
     ]
    ],
    "paras": [
     "Hello,",
     "I received the notice about the balcony repairs. I work from home and have important video meetings almost every morning, so I'm worried about the noise.",
     "I also have several large potted plants on my balcony that are too heavy for me to move by myself. Is there anyone who can help?",
     "Hannah Becker"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Hannah Becker"
     ],
     [
      "From",
      "Victor Ramos, Building Manager"
     ],
     [
      "Date",
      "April 29"
     ],
     [
      "Subject",
      "RE: Balcony repairs"
     ]
    ],
    "paras": [
     "Dear Ms. Becker,",
     "Thank you for letting us know. Our maintenance staff will be happy to move your plants on Thursday, May 1, at 2:00 P.M. They can be stored in the community room on the first floor until the work is finished.",
     "Regarding the noise, the community room also has a small meeting area that residents may use free of charge. You are welcome to reserve it for your meetings while the work on your side of the building is under way.",
     "Best regards,\nVictor Ramos"
    ]
   }
  ],
  "questions": [
   {
    "q": "What are east-side residents asked to do by May 2?",
    "choices": [
     "Move out of their units",
     "Clear their balconies",
     "Pay for the repairs",
     "Close their windows"
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "5月2日までに求められていることを問う問題。",
    "s2": "Please remove plants, furniture, and other items from your balcony by Friday, May 2. とある。",
    "s3": "(B) が正解。",
    "point": "remove items → clear の言い換え。"
   },
   {
    "q": "When will the work most likely be the noisiest?",
    "choices": [
     "May 5–9",
     "May 12–16",
     "May 19–23",
     "After May 23"
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "最も騒がしい時期を推測する問題。",
    "s2": "especially during the first week とある。工事は5月5日（月）開始。",
    "s3": "最初の週は5月5日〜9日なので (A) が正解。",
    "point": "「最初の週」を具体的な日付に直す。"
   },
   {
    "q": "What is suggested about Ms. Becker's unit?",
    "choices": [
     "It is on the first floor.",
     "It is on the east side of the building.",
     "It does not have a balcony.",
     "It is being sold."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Becker さんの部屋について示唆されることを問う問題。",
    "s2": "お知らせは東側の住戸向け。Becker さんはバルコニーの植木を移す必要があると書いている。",
    "s3": "東側の住戸と考えられるので (B) が正解。",
    "point": "自分に関係があるお知らせ＝東側、と推論する。"
   },
   {
    "q": "What does Mr. Ramos offer Ms. Becker?",
    "choices": [
     "A discount on her rent",
     "A temporary apartment",
     "A quiet place for her meetings",
     "New potted plants"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "Ramos さんの申し出を問う問題。",
    "s2": "共用室の小さな会議スペースを無料で予約して使えると提案している。",
    "s3": "(C) が正解。",
    "point": "騒音の悩み（文書2）への対応策（文書3）。"
   },
   {
    "q": "When will Ms. Becker's plants most likely be moved?",
    "choices": [
     "Before the deadline in the notice",
     "On the first day of the repairs",
     "After the repairs are completed",
     "On a weekend"
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "植木が移される時期を問う問題。",
    "s2": "移動は5月1日（木）。期限は5月2日。",
    "s3": "期限前なので (A) が正解。",
    "point": "日付を期限と比べる。"
   }
  ],
  "vocab": [
   [
    "railing",
    "手すり"
   ],
   [
    "under way",
    "進行中で"
   ],
   [
    "potted plant",
    "鉢植え"
   ],
   [
    "store",
    "保管する"
   ],
   [
    "inconvenience",
    "不便"
   ]
  ]
 },
 {
  "id": "T017",
  "kind": "triple",
  "title": "雑誌の定期購読",
  "level": 2,
  "targetSec": 360,
  "passages": [
   {
    "label": "Advertisement",
    "title": "Subscribe to Traveler's Compass Magazine",
    "paras": [
     "Discover the world with Traveler's Compass! Each monthly issue features destination guides, travel tips, and stunning photography.",
     "• Print edition: $48 per year\n• Digital edition: $30 per year\n• Print + Digital: $60 per year",
     "New subscribers who sign up by December 31 will receive a free travel-size backpack. Digital subscribers can also access our archive of more than 500 past articles."
    ]
   },
   {
    "label": "Order form",
    "title": "Traveler's Compass — Subscription Order",
    "paras": [
     "Name: Amira Haddad\nAddress: 22 Birch Lane, Halifax\nSubscription: Print + Digital (1 year)\nOrder date: January 4\nPayment: Credit card"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Customer Service, Traveler's Compass"
     ],
     [
      "From",
      "Amira Haddad"
     ],
     [
      "Date",
      "January 25"
     ],
     [
      "Subject",
      "My subscription"
     ]
    ],
    "paras": [
     "Hello,",
     "I subscribed to your magazine earlier this month and received the February issue yesterday. I'm enjoying it very much.",
     "However, I haven't received the backpack that was mentioned in your advertisement. Could you let me know when it will be sent?",
     "Also, I tried to log in to read the archived articles, but I haven't received my password. Could you please send it?",
     "Amira Haddad"
    ]
   }
  ],
  "questions": [
   {
    "q": "How often is Traveler's Compass published?",
    "choices": [
     "Weekly",
     "Every two weeks",
     "Monthly",
     "Four times a year"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "雑誌の発行頻度を問う問題。",
    "s2": "Each monthly issue とある。",
    "s3": "(C) が正解。",
    "point": "monthly issue（月刊号）。"
   },
   {
    "q": "How much did Ms. Haddad pay for her subscription?",
    "choices": [
     "$30",
     "$48",
     "$60",
     "$78"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Haddad さんの購読料を問う問題。",
    "s2": "注文は Print + Digital。広告では $60。",
    "s3": "(C) が正解。",
    "point": "注文内容を広告の料金表に当てはめる。"
   },
   {
    "q": "Why most likely has Ms. Haddad not received a backpack?",
    "choices": [
     "She ordered after the offer ended.",
     "She chose the digital edition only.",
     "The backpack is out of stock.",
     "Her address was incorrect."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "リュックが届かない理由を推測する問題。",
    "s2": "特典は12月31日までの申込者。注文日は1月4日。",
    "s3": "期限後の注文なので (A) が正解。",
    "point": "特典の期限（文書1）と注文日（文書2）を比べると、文書3の問い合わせの答えがわかる。"
   },
   {
    "q": "What is indicated about Ms. Haddad?",
    "choices": [
     "She is a travel writer.",
     "She should be able to read archived articles.",
     "She has subscribed for several years.",
     "She lives outside Canada."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Haddad さんについて言えることを問う問題。",
    "s2": "デジタル版の購読者は過去記事を読める。Haddad さんは Print + Digital を購読。",
    "s3": "(B) が正解。",
    "point": "デジタル版を含むプランかどうかを確認する。"
   },
   {
    "q": "What does Ms. Haddad ask for in her e-mail?",
    "choices": [
     "A refund",
     "A different magazine",
     "Login information",
     "An extra copy of the February issue"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "Haddad さんの依頼の1つを問う問題。",
    "s2": "I haven't received my password. Could you please send it? とある。",
    "s3": "(C) が正解。",
    "point": "password → login information。"
   }
  ],
  "vocab": [
   [
    "issue",
    "（雑誌の）号"
   ],
   [
    "edition",
    "版"
   ],
   [
    "subscriber",
    "購読者"
   ],
   [
    "archive",
    "過去記事の保管庫"
   ],
   [
    "stunning",
    "見事な"
   ]
  ]
 },
 {
  "id": "T018",
  "kind": "triple",
  "title": "研修講師の手配",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Brian Holt"
     ],
     [
      "From",
      "Sophie Laurent, Training Coordinator"
     ],
     [
      "Date",
      "August 4"
     ],
     [
      "Subject",
      "Leadership workshop"
     ]
    ],
    "paras": [
     "Dear Mr. Holt,",
     "I attended your talk on team leadership at the Midwest HR Conference last spring and was very impressed. I am writing to ask whether you would be available to lead a one-day workshop for about 25 of our new managers at Delmont Insurance.",
     "We are considering Tuesday, October 14, or Thursday, October 16. The workshop would take place at our headquarters in Columbus. We would, of course, cover your travel and hotel expenses.",
     "Could you send me your fee and any equipment requirements?",
     "Sophie Laurent"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Sophie Laurent"
     ],
     [
      "From",
      "Brian Holt"
     ],
     [
      "Date",
      "August 6"
     ],
     [
      "Subject",
      "RE: Leadership workshop"
     ]
    ],
    "paras": [
     "Dear Ms. Laurent,",
     "Thank you for your kind invitation. I would be glad to lead the workshop. Unfortunately, I am speaking at a conference in Denver from October 13 to 15, so only your second date would work for me.",
     "My fee for a full-day workshop is $3,000 for up to 20 participants, plus $100 for each additional participant. I will need a projector, a microphone, and four flip charts for group activities.",
     "Brian Holt"
    ]
   },
   {
    "label": "Agenda",
    "title": "Delmont Insurance — New Manager Leadership Workshop",
    "paras": [
     "Date: Thursday, October 16\nLocation: Room 5B, Delmont Insurance Headquarters\nFacilitator: Brian Holt",
     "9:00 Welcome and introductions\n9:30 Communicating with your team\n11:00 Group activity: Handling difficult conversations\n12:30 Lunch (provided)\n1:30 Setting goals and giving feedback\n3:30 Wrap-up and evaluation"
    ]
   }
  ],
  "questions": [
   {
    "q": "How did Ms. Laurent learn about Mr. Holt?",
    "choices": [
     "She read his book.",
     "A colleague recommended him.",
     "She heard him speak at an event.",
     "She found his Web site."
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "Laurent さんが Holt さんを知ったきっかけを問う問題。",
    "s2": "I attended your talk ... at the Midwest HR Conference とある。",
    "s3": "(C) が正解。",
    "point": "talk at a conference → speak at an event。"
   },
   {
    "q": "Why was October 14 not chosen?",
    "choices": [
     "Mr. Holt will be at another event.",
     "The room was not available.",
     "It is a public holiday.",
     "Ms. Laurent will be traveling."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "10月14日が選ばれなかった理由を問う問題。",
    "s2": "Holt さんは10月13日〜15日にデンバーの会議で講演する。",
    "s3": "(A) が正解。",
    "point": "日付の範囲に候補日が入っているかを確認する。"
   },
   {
    "q": "If 25 managers attend, how much will Mr. Holt's fee be?",
    "choices": [
     "$2,500",
     "$3,000",
     "$3,100",
     "$3,500"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "25人参加時の講師料を計算する問題。",
    "s2": "20人まで $3,000、超過1人ごとに $100。25人なら5人超過。",
    "s3": "3,000 + 500 = $3,500 で (D) が正解。",
    "point": "基本料金＋超過分の計算。"
   },
   {
    "q": "What will participants most likely use during the 11:00 session?",
    "choices": [
     "Laptops",
     "Flip charts",
     "Printed manuals",
     "Video cameras"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "11時のセッションで使うものを推測する問題。",
    "s2": "11時はグループ活動。Holt さんはグループ活動用にフリップチャートを4つ求めている。",
    "s3": "(B) が正解。",
    "point": "「group activity」という語が2つの文書をつなぐ。"
   },
   {
    "q": "What is indicated in the agenda?",
    "choices": [
     "The workshop will be held in Denver.",
     "Participants should bring their own lunch.",
     "The workshop will end with an evaluation.",
     "Mr. Holt will speak only in the morning."
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "予定表に書かれていることを問う問題。",
    "s2": "3:30 Wrap-up and evaluation とある。昼食は provided。",
    "s3": "(C) が正解。",
    "point": "予定表の最後の項目を確認する。"
   }
  ],
  "vocab": [
   [
    "impressed",
    "感銘を受けた"
   ],
   [
    "headquarters",
    "本社"
   ],
   [
    "cover expenses",
    "費用を負担する"
   ],
   [
    "facilitator",
    "進行役"
   ],
   [
    "wrap-up",
    "まとめ"
   ]
  ]
 },
 {
  "id": "T019",
  "kind": "triple",
  "title": "展示会のブース申込み",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "Web page",
    "title": "Pacific Food & Beverage Expo — Exhibitor Information",
    "table": {
     "head": [
      "Booth type",
      "Size",
      "Price",
      "Includes"
     ],
     "rows": [
      [
       "Standard",
       "3m × 3m",
       "$1,200",
       "Table, 2 chairs"
      ],
      [
       "Corner",
       "3m × 3m",
       "$1,500",
       "Table, 2 chairs, open on two sides"
      ],
      [
       "Premium",
       "6m × 3m",
       "$2,600",
       "Table, 4 chairs, electricity"
      ],
      [
       "Island",
       "6m × 6m",
       "$5,000",
       "Open on four sides, electricity, storage"
      ]
     ]
    },
    "paras": [
     "Electricity can be added to Standard and Corner booths for $150. Exhibitors who register by April 30 receive 10 percent off the booth price. The expo will be held June 18–20 at the Harborfront Convention Center."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Expo Registration"
     ],
     [
      "From",
      "Kenta Mori, Mori Craft Tea"
     ],
     [
      "Date",
      "April 26"
     ],
     [
      "Subject",
      "Booth registration"
     ]
    ],
    "paras": [
     "Hello,",
     "Our small tea company would like to exhibit at this year's expo. We plan to offer free tea samples, so we will need electricity to heat water. Since our budget is limited, we would like the least expensive booth that will allow us to do this.",
     "Also, as we are a team of three, we will need one more chair than the booth usually comes with. Could that be arranged?",
     "Kenta Mori"
    ]
   },
   {
    "label": "Invoice",
    "title": "Pacific Food & Beverage Expo — Invoice #EX-3391",
    "paras": [
     "Exhibitor: Mori Craft Tea\nDate issued: April 28",
     "Standard booth: $1,200\nElectricity: $150\nAdditional chair: $20\nEarly registration discount (10% of booth price): −$120\nTotal due: $1,250",
     "Payment must be received by May 15 to confirm your booth."
    ]
   }
  ],
  "questions": [
   {
    "q": "Which booth types include electricity in the price?",
    "choices": [
     "Standard and Corner",
     "Corner and Premium",
     "Premium and Island",
     "All booth types"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "電気が料金に含まれるブースを問う問題。",
    "s2": "表で electricity があるのは Premium と Island。",
    "s3": "(C) が正解。Standard と Corner は追加料金。",
    "point": "Includes の列と注記の両方を見る。"
   },
   {
    "q": "Why does Mr. Mori need electricity?",
    "choices": [
     "To show videos",
     "To heat water for samples",
     "To run a refrigerator",
     "To light the booth"
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Mori さんが電気を必要とする理由を問う問題。",
    "s2": "we will need electricity to heat water とある。",
    "s3": "(B) が正解。",
    "point": "to 不定詞の目的を読み取る。"
   },
   {
    "q": "Why did Mr. Mori's company receive a discount?",
    "choices": [
     "It registered before the deadline.",
     "It is a small business.",
     "It ordered extra equipment.",
     "It has exhibited before."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "割引を受けた理由を問う問題。",
    "s2": "4月30日までの登録で10％引き。メールは4月26日、請求書に Early registration discount とある。",
    "s3": "(A) が正解。",
    "point": "割引名（文書3）と条件（文書1）を対応させる。"
   },
   {
    "q": "What is suggested about the chairs?",
    "choices": [
     "They are free for all exhibitors.",
     "Mr. Mori's request for an extra chair was accepted.",
     "Premium booths include only two chairs.",
     "Exhibitors must bring their own chairs."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "椅子について示唆されることを問う問題。",
    "s2": "メールで椅子をもう1脚頼み、請求書に Additional chair: $20 とある。",
    "s3": "依頼が受け入れられたので (B) が正解。",
    "point": "依頼（文書2）が請求書（文書3）に反映されているか確認する。"
   },
   {
    "q": "Why most likely did Mr. Mori's company choose a Standard booth instead of a Premium booth?",
    "choices": [
     "The Premium booths were sold out.",
     "It costs less even with electricity added.",
     "It is located near the entrance.",
     "It comes with storage space."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Standard を選んだ理由を推測する問題。",
    "s2": "電気が必要で最も安いブースが希望。Standard＋電気＝$1,350 で、Premium $2,600 より安い。",
    "s3": "(B) が正解。",
    "point": "追加料金を足しても安いかを計算して比べる。"
   }
  ],
  "vocab": [
   [
    "exhibitor",
    "出展者"
   ],
   [
    "booth",
    "ブース"
   ],
   [
    "issue",
    "発行する"
   ],
   [
    "confirm",
    "確定する"
   ],
   [
    "least expensive",
    "最も安い"
   ]
  ]
 },
 {
  "id": "T020",
  "kind": "triple",
  "title": "引っ越し業者の見積もりとレビュー",
  "level": 2,
  "targetSec": 360,
  "passages": [
   {
    "label": "Advertisement",
    "title": "SwiftMove — Local and Long-Distance Moving",
    "paras": [
     "Moving doesn't have to be stressful! SwiftMove offers careful, on-time service at fair prices.",
     "• Local moves (within 50 km): from $400\n• Long-distance moves: free quote\n• Packing service: add $150\n• Free boxes for customers who book at least two weeks in advance",
     "Call 555-0123 or visit swiftmove.com to book. All of our movers are fully trained and insured."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "SwiftMove"
     ],
     [
      "From",
      "Nathan Cole"
     ],
     [
      "Date",
      "March 3"
     ],
     [
      "Subject",
      "Moving quote"
     ]
    ],
    "paras": [
     "Hello,",
     "I'm moving from my apartment in Riverside to a house in Oak Hills, about 30 km away, on Saturday, March 29. I have a two-bedroom apartment with quite a lot of furniture, including a piano.",
     "I will be very busy at work this month, so I would like your team to pack everything for me. Could you send me a quote? I'd also appreciate it if you could provide some boxes so I can start packing smaller items myself.",
     "Nathan Cole"
    ]
   },
   {
    "label": "Online review",
    "title": "Review of SwiftMove by Nathan Cole ★★★★☆",
    "paras": [
     "The movers arrived on time and were very professional. They packed and moved everything in about seven hours, and nothing was broken — not even my piano. The free boxes I received two weeks before the move were very useful.",
     "My only complaint is that the final bill was $80 higher than the quote because of an extra charge for moving the piano, which I wasn't told about in advance. I'd still recommend SwiftMove, but ask about special items when you book."
    ]
   }
  ],
  "questions": [
   {
    "q": "What does SwiftMove say about its staff?",
    "choices": [
     "They work on weekends only.",
     "They have received proper training.",
     "They are paid by the hour.",
     "They speak several languages."
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "スタッフについての記述を問う問題。",
    "s2": "All of our movers are fully trained and insured. とある。",
    "s3": "(B) が正解。",
    "point": "fully trained → received proper training。"
   },
   {
    "q": "What type of move is Mr. Cole planning?",
    "choices": [
     "A local move",
     "A long-distance move",
     "An international move",
     "An office move"
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Cole さんの引っ越しの種類を問う問題。",
    "s2": "約30km の移動。広告では50km以内は local move。",
    "s3": "(A) が正解。",
    "point": "距離を広告の基準に当てはめる。"
   },
   {
    "q": "What is suggested about Mr. Cole's booking?",
    "choices": [
     "It was made at least two weeks before the move.",
     "It did not include packing.",
     "It was made by phone.",
     "It was for a Sunday."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "Cole さんの予約について示唆されることを問う問題。",
    "s2": "無料の箱は2週間以上前に予約した客が対象。レビューで無料の箱を受け取ったとある。",
    "s3": "(A) が正解。",
    "point": "特典を受けた＝条件を満たした、と逆算する。"
   },
   {
    "q": "What service did Mr. Cole most likely pay extra for besides the piano?",
    "choices": [
     "Storage",
     "Cleaning",
     "Packing",
     "Insurance"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "ピアノ以外に追加料金を払ったサービスを推測する問題。",
    "s2": "メールで梱包を全部頼み、レビューでも They packed and moved everything とある。広告では梱包は +$150。",
    "s3": "(C) が正解。",
    "point": "依頼（文書2）・実施（文書3）・料金（文書1）を結ぶ。"
   },
   {
    "q": "What does Mr. Cole advise other customers to do?",
    "choices": [
     "Pack fragile items themselves",
     "Book on a weekday",
     "Ask about charges for special items",
     "Choose a different company"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "Cole さんがほかの客に勧めていることを問う問題。",
    "s2": "ask about special items when you book とある。",
    "s3": "(C) が正解。",
    "point": "レビューの最後は他の客へのアドバイスになりやすい。"
   }
  ],
  "vocab": [
   [
    "insured",
    "保険に加入している"
   ],
   [
    "quote",
    "見積もり"
   ],
   [
    "in advance",
    "前もって"
   ],
   [
    "fragile",
    "壊れやすい"
   ],
   [
    "recommend",
    "勧める"
   ]
  ]
 },
 {
  "id": "T021",
  "kind": "triple",
  "title": "社内報の記事と訂正",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "Newsletter article",
    "title": "Brightline Weekly — Meet Our New Regional Director",
    "paras": [
     "Brightline Logistics is pleased to welcome Andrea Vasquez as Regional Director for the Southwest region. Ms. Vasquez joins us from Coastal Freight, where she managed operations at three distribution centers for nine years.",
     "She will be based at our Phoenix office and will oversee our warehouses in Phoenix, Tucson, and Albuquerque. One of her first projects will be opening a new warehouse in El Paso next spring.",
     "Ms. Vasquez holds a degree in industrial engineering from Arizona State University. In her free time, she enjoys rock climbing and volunteering at a local animal shelter."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Newsletter Team"
     ],
     [
      "From",
      "Andrea Vasquez"
     ],
     [
      "Date",
      "May 14"
     ],
     [
      "Subject",
      "Thank you and a small correction"
     ]
    ],
    "paras": [
     "Hello,",
     "Thank you for the warm introduction in this week's newsletter. I have already received many kind messages from colleagues.",
     "I noticed one small error, however. I worked at Coastal Freight for seven years, not nine. Before that, I spent two years at a consulting firm. Could you please correct this in the next issue?",
     "Best regards,\nAndrea Vasquez"
    ]
   },
   {
    "label": "Newsletter notice",
    "title": "Brightline Weekly — Corrections (May 21)",
    "paras": [
     "In last week's article introducing our new Regional Director, we incorrectly stated the length of Andrea Vasquez's time at her previous employer. She worked at Coastal Freight for seven years. We regret the error.",
     "Also, the date of the El Paso warehouse opening has been moved up. It is now scheduled to open this December."
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the purpose of the article?",
    "choices": [
     "To announce a new employee",
     "To report a company merger",
     "To advertise a job opening",
     "To describe a new service"
    ],
    "answer": 0,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "記事の目的を問う問題。",
    "s2": "新しい地域統括責任者を紹介している。",
    "s3": "(A) が正解。",
    "point": "welcome A as B は人事の紹介記事の定番表現。"
   },
   {
    "q": "Where will Ms. Vasquez mainly work?",
    "choices": [
     "In El Paso",
     "In Tucson",
     "In Phoenix",
     "In Albuquerque"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "Vasquez さんの主な勤務地を問う問題。",
    "s2": "She will be based at our Phoenix office とある。",
    "s3": "(C) が正解。",
    "point": "be based at（〜を拠点とする）。"
   },
   {
    "q": "How long has Ms. Vasquez worked in total before joining Brightline, according to her e-mail?",
    "choices": [
     "Seven years",
     "Nine years",
     "Eleven years",
     "Two years"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Brightline 入社前の勤務年数の合計を問う問題。",
    "s2": "Coastal Freight で7年、その前にコンサル会社で2年。",
    "s3": "合計9年なので (B) が正解。",
    "point": "記事の「9年」は合計年数と取り違えた誤りだと推測できる。"
   },
   {
    "q": "What change is announced in the corrections notice?",
    "choices": [
     "Ms. Vasquez will work in a different office.",
     "A new warehouse will open earlier than planned.",
     "The newsletter will be published monthly.",
     "Ms. Vasquez's title has changed."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "訂正のお知らせで伝えられた変更を問う問題。",
    "s2": "記事ではエルパソの倉庫は来春開業。訂正では今年12月に前倒し（moved up）。",
    "s3": "(B) が正解。",
    "point": "move up は「（日程を）早める」。"
   },
   {
    "q": "What is NOT mentioned about Ms. Vasquez?",
    "choices": [
     "Her educational background",
     "Her hobbies",
     "Her previous employer",
     "Her family"
    ],
    "answer": 3,
    "qtype": "not",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "Vasquez さんについて述べられていないことを問うNOT問題。",
    "s2": "学位（教育）、ロッククライミング等（趣味）、Coastal Freight（前職）は記事にある。家族の話はない。",
    "s3": "(D) が正解。",
    "point": "NOT問題は本文の段落ごとに照合する。"
   }
  ],
  "vocab": [
   [
    "oversee",
    "監督する"
   ],
   [
    "distribution center",
    "物流センター"
   ],
   [
    "degree",
    "学位"
   ],
   [
    "regret",
    "遺憾に思う"
   ],
   [
    "move up",
    "（予定を）早める"
   ]
  ]
 },
 {
  "id": "T022",
  "kind": "triple",
  "title": "美術館の団体予約",
  "level": 2,
  "targetSec": 360,
  "passages": [
   {
    "label": "Web page",
    "title": "Larkspur Art Museum — Group Visits",
    "paras": [
     "Groups of 10 or more receive a reduced admission price of $12 per person (regular price: $18). School groups are admitted free of charge on weekdays.",
     "Guided tours are available for groups for an additional $60 per tour. Each tour lasts about 75 minutes and can accommodate up to 25 people. Tours are offered in English, Spanish, and French.",
     "Group visits must be booked at least three weeks in advance using the online form."
    ]
   },
   {
    "label": "Online form",
    "title": "Group Visit Request — Larkspur Art Museum",
    "paras": [
     "Group name: Sunnyvale Senior Club\nContact: Margaret Liu\nDate requested: Wednesday, October 22\nNumber of visitors: 32\nGuided tour: Yes (English)\nSubmitted: September 25"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Margaret Liu"
     ],
     [
      "From",
      "Daniel Park, Group Visits Coordinator"
     ],
     [
      "Date",
      "September 26"
     ],
     [
      "Subject",
      "Your group visit"
     ]
    ],
    "paras": [
     "Dear Ms. Liu,",
     "Thank you for your request. We are happy to confirm your visit on October 22. Since your group is larger than a single tour can accommodate, we have arranged two guided tours that will begin 15 minutes apart, at 10:00 and 10:15 A.M.",
     "Please note that the museum's café will be closed that day for a private event. However, there are several restaurants within a short walk of the museum.",
     "Best regards,\nDaniel Park"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the admission price per person for a group of 10 or more adults?",
    "choices": [
     "$0",
     "$12",
     "$18",
     "$60"
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "10人以上の団体の1人あたりの入館料を問う問題。",
    "s2": "$12 per person とある。",
    "s3": "(B) が正解。",
    "point": "regular price（通常料金）と区別する。"
   },
   {
    "q": "What is indicated about Ms. Liu's request?",
    "choices": [
     "It was submitted with enough advance notice.",
     "It was for a school group.",
     "It asked for a tour in Spanish.",
     "It was made by phone."
    ],
    "answer": 0,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Liu さんの申し込みについて言えることを問う問題。",
    "s2": "3週間以上前の予約が必要。9月25日に提出、訪問は10月22日（約4週間後）。",
    "s3": "(A) が正解。",
    "point": "日付の差が条件を満たすか計算する。"
   },
   {
    "q": "Why were two tours arranged?",
    "choices": [
     "The group requested two languages.",
     "The group has more than 25 people.",
     "The first tour was fully booked.",
     "The group will arrive at different times."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "ツアーが2つ手配された理由を問う問題。",
    "s2": "1ツアーは最大25人。グループは32人。メールでも larger than a single tour can accommodate とある。",
    "s3": "(B) が正解。",
    "point": "定員（文書1）と人数（文書2）を比較。"
   },
   {
    "q": "How much will the group most likely pay in total for the guided tours?",
    "choices": [
     "$60",
     "$75",
     "$120",
     "$384"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "ガイドツアー代の合計を推測する問題。",
    "s2": "1ツアー $60。ツアーは2つ。",
    "s3": "$120 で (C) が正解。",
    "point": "入館料と混同しない。"
   },
   {
    "q": "What does Mr. Park suggest about lunch?",
    "choices": [
     "The group should eat at the museum café.",
     "The museum will provide lunch.",
     "The group can eat at nearby restaurants.",
     "The group should bring a packed lunch."
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "昼食について Park さんが示唆していることを問う問題。",
    "s2": "カフェは休みだが、徒歩圏内にレストランがいくつかあるとある。",
    "s3": "(C) が正解。",
    "point": "However のあとが代替案。"
   }
  ],
  "vocab": [
   [
    "reduced",
    "割引された"
   ],
   [
    "accommodate",
    "収容する"
   ],
   [
    "apart",
    "離れて、間隔をあけて"
   ],
   [
    "private event",
    "貸し切りのイベント"
   ],
   [
    "within a short walk",
    "歩いてすぐの所に"
   ]
  ]
 },
 {
  "id": "T023",
  "kind": "triple",
  "title": "ネット回線の契約変更",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "Web page",
    "title": "Nexwave Internet — Home Plans",
    "table": {
     "head": [
      "Plan",
      "Speed",
      "Monthly price",
      "Contract"
     ],
     "rows": [
      [
       "Starter",
       "100 Mbps",
       "$35",
       "None"
      ],
      [
       "Plus",
       "300 Mbps",
       "$50",
       "12 months"
      ],
      [
       "Ultra",
       "1 Gbps",
       "$70",
       "12 months"
      ],
      [
       "Ultra Flex",
       "1 Gbps",
       "$85",
       "None"
      ]
     ]
    },
    "paras": [
     "Customers who end a 12-month contract early must pay a $100 cancellation fee. Customers who switch from one Nexwave plan to another are not charged this fee. Installation is free for all plans."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Nexwave Customer Support"
     ],
     [
      "From",
      "Lisa Moreno"
     ],
     [
      "Date",
      "January 9"
     ],
     [
      "Subject",
      "Changing my plan"
     ]
    ],
    "paras": [
     "Hello,",
     "I signed up for the Plus plan last August. Since then, my two teenage children have started streaming games, and our connection has become too slow in the evenings.",
     "I would like to switch to the fastest speed you offer. However, my company may transfer me to another city sometime this summer, so I don't want to be locked into a long contract.",
     "Could you tell me what my options are and whether I will have to pay a cancellation fee?",
     "Lisa Moreno"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Lisa Moreno"
     ],
     [
      "From",
      "Raj Patel, Nexwave Customer Support"
     ],
     [
      "Date",
      "January 10"
     ],
     [
      "Subject",
      "RE: Changing my plan"
     ]
    ],
    "paras": [
     "Dear Ms. Moreno,",
     "Thank you for contacting us. Based on your needs, I have changed your account to the plan you requested, effective January 15. Because you are switching plans within Nexwave, no cancellation fee will be charged.",
     "If you do move, please let us know at least two weeks in advance. Nexwave service is available in most major cities, so you may be able to keep your plan at your new address.",
     "Best regards,\nRaj Patel"
    ]
   }
  ],
  "questions": [
   {
    "q": "Which plans require no contract?",
    "choices": [
     "Starter and Plus",
     "Plus and Ultra",
     "Ultra and Ultra Flex",
     "Starter and Ultra Flex"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "契約期間の縛りがないプランを問う問題。",
    "s2": "表で Contract が None なのは Starter と Ultra Flex。",
    "s3": "(D) が正解。",
    "point": "表の1列だけを見て答える問題。"
   },
   {
    "q": "Why does Ms. Moreno want to change her plan?",
    "choices": [
     "Her internet is too slow.",
     "Her bill is too high.",
     "She is moving next week.",
     "Her contract has ended."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "プラン変更の理由を問う問題。",
    "s2": "our connection has become too slow in the evenings とある。",
    "s3": "(A) が正解。",
    "point": "理由は第2段落にある。"
   },
   {
    "q": "Which plan was Ms. Moreno's account most likely changed to?",
    "choices": [
     "Starter",
     "Plus",
     "Ultra",
     "Ultra Flex"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "変更後のプランを推測する問題。",
    "s2": "希望は最速（1 Gbps）で長期契約なし。表で両方を満たすのは Ultra Flex。文書3で the plan you requested に変更済み。",
    "s3": "(D) が正解。",
    "point": "条件2つを表で照合する。"
   },
   {
    "q": "How much more per month will Ms. Moreno pay under her new plan?",
    "choices": [
     "$15",
     "$20",
     "$35",
     "$50"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "新プランでの月額の増加分を問う問題。",
    "s2": "現在の Plus は $50、Ultra Flex は $85。",
    "s3": "85 − 50 = $35 で (C) が正解。",
    "point": "前問の答えを使う連動問題。"
   },
   {
    "q": "Why will Ms. Moreno not pay a cancellation fee?",
    "choices": [
     "Her contract has expired.",
     "She is changing to another Nexwave plan.",
     "She is moving to another city.",
     "Installation is free."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "解約料がかからない理由を問う問題。",
    "s2": "規定で他の Nexwave プランへの変更は解約料なし。返信でも同じ理由が述べられている。",
    "s3": "(B) が正解。8月から12か月なので契約はまだ残っている。",
    "point": "(A) は契約開始月から計算すると誤りとわかる。"
   }
  ],
  "vocab": [
   [
    "contract",
    "契約"
   ],
   [
    "cancellation fee",
    "解約料"
   ],
   [
    "be locked into",
    "〜に縛られる"
   ],
   [
    "effective",
    "（〜から）有効な"
   ],
   [
    "transfer",
    "転勤させる"
   ]
  ]
 },
 {
  "id": "T024",
  "kind": "triple",
  "title": "料理コンテストの審査",
  "level": 2,
  "targetSec": 360,
  "passages": [
   {
    "label": "Announcement",
    "title": "Eastside Community Cook-Off",
    "paras": [
     "Calling all home cooks! The Eastside Community Cook-Off will be held at Lincoln Park on Saturday, July 19, from 11:00 A.M. to 3:00 P.M.",
     "Contestants will prepare one dish in one of three categories: Main Dish, Soup, or Dessert. Dishes will be judged on taste (50%), presentation (30%), and originality (20%).",
     "The winner in each category will receive a $250 gift certificate from Fernando's Kitchen Supply. Entry is free, but space is limited to 10 contestants per category. Register at eastsidecookoff.org by July 5."
    ]
   },
   {
    "label": "Score sheet",
    "title": "Cook-Off Results — Dessert Category (top three)",
    "table": {
     "head": [
      "Contestant",
      "Taste",
      "Presentation",
      "Originality",
      "Total"
     ],
     "rows": [
      [
       "Grace Kim",
       "45",
       "25",
       "18",
       "88"
      ],
      [
       "Omar Diaz",
       "48",
       "22",
       "15",
       "85"
      ],
      [
       "Priya Shah",
       "42",
       "28",
       "19",
       "89"
      ]
     ]
    },
    "paras": [
     "Scores are out of 50 (taste), 30 (presentation), and 20 (originality)."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Cook-Off Organizers"
     ],
     [
      "From",
      "Omar Diaz"
     ],
     [
      "Date",
      "July 21"
     ],
     [
      "Subject",
      "Thank you"
     ]
    ],
    "paras": [
     "Hello,",
     "Thank you for organizing such a fun event. This was my first cooking competition, and I learned a lot from talking with the other contestants.",
     "I was pleased that the judges gave my chocolate tart the highest score for taste. Next year, I'll pay more attention to how my dessert looks on the plate.",
     "I'd also like to volunteer to help organize next year's event, if you need any help.",
     "Omar Diaz"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the most important factor in judging?",
    "choices": [
     "Presentation",
     "Originality",
     "Taste",
     "Cooking speed"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "審査で最も重視される点を問う問題。",
    "s2": "taste (50%) が最大。",
    "s3": "(C) が正解。",
    "point": "割合の大きいものを選ぶ。"
   },
   {
    "q": "Who won the Dessert category?",
    "choices": [
     "Grace Kim",
     "Omar Diaz",
     "Priya Shah",
     "Fernando"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "デザート部門の優勝者を問う問題。",
    "s2": "合計点が最も高いのは Priya Shah の89点。",
    "s3": "(C) が正解。",
    "point": "Total の列で比較する。"
   },
   {
    "q": "What will Ms. Shah most likely receive?",
    "choices": [
     "A cash prize",
     "A gift certificate for kitchen supplies",
     "A cooking class",
     "A trophy only"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Shah さんが受け取るものを推測する問題。",
    "s2": "各部門の優勝者は Fernando's Kitchen Supply の $250 ギフト券。Shah さんはデザート部門で優勝。",
    "s3": "(B) が正解。",
    "point": "優勝者（文書2）と賞品（文書1）を結ぶ。"
   },
   {
    "q": "What does Mr. Diaz plan to improve?",
    "choices": [
     "The taste of his dessert",
     "The appearance of his dessert",
     "The originality of his recipe",
     "His cooking speed"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "Diaz さんが改善しようとしている点を問う問題。",
    "s2": "メールで how my dessert looks on the plate に気をつけると書いている。表でも見た目（presentation）の点が3人中最低。",
    "s3": "(B) が正解。",
    "point": "how it looks → appearance / presentation。"
   },
   {
    "q": "What does Mr. Diaz offer to do?",
    "choices": [
     "Judge next year's contest",
     "Teach a cooking class",
     "Help plan a future event",
     "Donate a prize"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "Diaz さんの申し出を問う問題。",
    "s2": "I'd also like to volunteer to help organize next year's event とある。",
    "s3": "(C) が正解。",
    "point": "organize → plan の言い換え。"
   }
  ],
  "vocab": [
   [
    "contestant",
    "出場者"
   ],
   [
    "presentation",
    "盛り付け、見せ方"
   ],
   [
    "originality",
    "独創性"
   ],
   [
    "gift certificate",
    "商品券"
   ],
   [
    "pay attention to",
    "〜に注意を払う"
   ]
  ]
 },
 {
  "id": "T025",
  "kind": "triple",
  "title": "倉庫スタッフの勤務シフト",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "Memo",
    "head": [
     [
      "To",
      "Warehouse staff"
     ],
     [
      "From",
      "Kevin O'Brien, Warehouse Manager"
     ],
     [
      "Date",
      "November 3"
     ],
     [
      "Subject",
      "Holiday season shifts"
     ]
    ],
    "paras": [
     "As in previous years, order volume will increase sharply from mid-November through December. To handle the extra work, we will add a night shift from 10:00 P.M. to 6:00 A.M., starting November 17.",
     "Employees who work the night shift will receive an additional $3 per hour. Anyone interested should submit a request to their supervisor by November 10. Priority will be given to employees who have worked here for more than one year.",
     "We will also hire 15 temporary workers. If you know anyone who might be interested, please refer them to Human Resources."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Kevin O'Brien"
     ],
     [
      "From",
      "Rosa Delgado"
     ],
     [
      "Date",
      "November 7"
     ],
     [
      "Subject",
      "Night shift"
     ]
    ],
    "paras": [
     "Hi Kevin,",
     "I'd like to request a move to the night shift starting November 17. I take classes at the community college on weekday mornings this semester, so working nights would actually suit my schedule better. I've been with the company since March of last year.",
     "Also, my cousin recently moved here and is looking for work. He has two years of experience driving forklifts. I've told him to contact Human Resources.",
     "Thanks,\nRosa"
    ]
   },
   {
    "label": "Schedule",
    "title": "Night Shift — Week of November 17",
    "table": {
     "head": [
      "Name",
      "Mon",
      "Tue",
      "Wed",
      "Thu",
      "Fri"
     ],
     "rows": [
      [
       "Rosa Delgado",
       "✓",
       "✓",
       "✓",
       "✓",
       "—"
      ],
      [
       "Tyler Jones",
       "✓",
       "—",
       "✓",
       "✓",
       "✓"
      ],
      [
       "Mei Chen",
       "✓",
       "✓",
       "—",
       "✓",
       "✓"
      ],
      [
       "Arturo Ruiz (temp)",
       "—",
       "✓",
       "✓",
       "✓",
       "✓"
      ]
     ]
    },
    "paras": [
     "Supervisor: Tyler Jones"
    ]
   }
  ],
  "questions": [
   {
    "q": "Why is a night shift being added?",
    "choices": [
     "Some employees requested it.",
     "The warehouse is moving.",
     "Business is expected to be busier.",
     "A new client has signed a contract."
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "夜勤が追加される理由を問う問題。",
    "s2": "order volume will increase sharply とある。",
    "s3": "(C) が正解。",
    "point": "order volume will increase → business will be busier。"
   },
   {
    "q": "What is mentioned about night-shift workers?",
    "choices": [
     "They will be paid more per hour.",
     "They must have one year of experience.",
     "They will work only on weekends.",
     "They will receive free meals."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "夜勤の人について述べられていることを問う問題。",
    "s2": "an additional $3 per hour とある。",
    "s3": "(A) が正解。1年以上の経験は「優先」で必須ではない。",
    "point": "priority（優先）と requirement（必須）を区別する。"
   },
   {
    "q": "What is suggested about Ms. Delgado's request?",
    "choices": [
     "It was submitted late.",
     "It is likely to be given priority.",
     "It was rejected.",
     "It was sent to Human Resources."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Delgado さんの申請について示唆されることを問う問題。",
    "s2": "1年以上勤務の社員が優先。Delgado さんは昨年3月から勤務（1年半以上）。申請は11月7日で期限内。",
    "s3": "(B) が正解。",
    "point": "勤続年数を計算して条件に当てはめる。"
   },
   {
    "q": "Who might Ms. Delgado's cousin be?",
    "choices": [
     "Tyler Jones",
     "Mei Chen",
     "Kevin O'Brien",
     "Arturo Ruiz"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "Delgado さんのいとこが誰の可能性があるかを問う問題。",
    "s2": "いとこは仕事を探していて人事部に連絡するよう勧められた。会社は臨時社員を15人雇う。表で (temp) とあるのは Arturo Ruiz だけ。",
    "s3": "(D) が正解。",
    "point": "表の (temp) の表示がヒント。"
   },
   {
    "q": "On which day does Ms. Delgado NOT work during the week of November 17?",
    "choices": [
     "Monday",
     "Tuesday",
     "Thursday",
     "Friday"
    ],
    "answer": 3,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "Delgado さんが休みの曜日を問う問題。",
    "s2": "表で Fri が —。",
    "s3": "(D) が正解。",
    "point": "表の記号（✓ と —）を読む。"
   }
  ],
  "vocab": [
   [
    "volume",
    "量"
   ],
   [
    "sharply",
    "急激に"
   ],
   [
    "priority",
    "優先"
   ],
   [
    "refer",
    "紹介する"
   ],
   [
    "temporary",
    "臨時の"
   ]
  ]
 },
 {
  "id": "T026",
  "kind": "triple",
  "title": "観光案内所のツアーと苦情",
  "level": 2,
  "targetSec": 360,
  "passages": [
   {
    "label": "Brochure",
    "title": "Old Town Walking Tours — Kingsbridge Visitor Center",
    "paras": [
     "Explore the history of Kingsbridge with our expert guides!",
     "• Historic Old Town Tour: daily at 10:00 A.M. and 2:00 P.M. (90 minutes, $20)\n• Food Lovers' Tour: Thursday–Saturday at 11:00 A.M. (2.5 hours, $45, includes tastings at five local shops)\n• Evening Ghost Stories Tour: Friday and Saturday at 8:00 P.M. (1 hour, $15)",
     "All tours start in front of the Visitor Center on Market Square. Tickets can be purchased at the center or online. Tours run rain or shine."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Kingsbridge Visitor Center"
     ],
     [
      "From",
      "Linda Wu"
     ],
     [
      "Date",
      "September 15"
     ],
     [
      "Subject",
      "Saturday's tour"
     ]
    ],
    "paras": [
     "Hello,",
     "My husband and I took one of your tours last Saturday morning. Our guide, Peter, was knowledgeable and funny, and the tastings were delicious.",
     "However, two of the shops on the tour were closed when we arrived, so we only visited three. I feel that we did not receive what we paid for. I would appreciate a partial refund.",
     "Linda Wu"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Linda Wu"
     ],
     [
      "From",
      "James Hart, Visitor Center Manager"
     ],
     [
      "Date",
      "September 16"
     ],
     [
      "Subject",
      "RE: Saturday's tour"
     ]
    ],
    "paras": [
     "Dear Ms. Wu,",
     "Thank you for your feedback and for your kind words about Peter. I apologize for the closed shops. One owner was ill, and the other was attending a family wedding. We should have informed you before the tour began.",
     "I have refunded $18 per person, which reflects the two missed stops, to the credit card you used for your online booking. I hope you will visit us again.",
     "Sincerely,\nJames Hart"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is true about all the tours?",
    "choices": [
     "They take place every day.",
     "They begin at the same place.",
     "They include food tastings.",
     "They are canceled in bad weather."
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "全ツアーに共通することを問う問題。",
    "s2": "All tours start in front of the Visitor Center とある。",
    "s3": "(B) が正解。rain or shine なので (D) は誤り。",
    "point": "rain or shine（雨でも晴れでも）は「天候に関係なく実施」。"
   },
   {
    "q": "Which tour did Ms. Wu take?",
    "choices": [
     "Historic Old Town Tour",
     "Food Lovers' Tour",
     "Evening Ghost Stories Tour",
     "A private tour"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Wu さんが参加したツアーを推測する問題。",
    "s2": "土曜の朝のツアーで、試食（tastings）があった。Food Lovers' Tour は木〜土の午前11時で試食付き。",
    "s3": "(B) が正解。",
    "point": "曜日・時間帯・内容の3つの手がかり。"
   },
   {
    "q": "Why does Ms. Wu ask for a refund?",
    "choices": [
     "The guide was late.",
     "The tour was shorter than advertised.",
     "Not all the planned stops were visited.",
     "She was charged twice."
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "返金を求める理由を問う問題。",
    "s2": "5店のうち2店が閉まっていて3店しか回れなかった。",
    "s3": "(C) が正解。",
    "point": "stops（立ち寄り先）という語に慣れる。"
   },
   {
    "q": "How much did Ms. Wu most likely pay per person for the tour?",
    "choices": [
     "$15",
     "$18",
     "$20",
     "$45"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "1人あたりのツアー料金を推測する問題。",
    "s2": "Food Lovers' Tour は $45。",
    "s3": "(D) が正解。$18 は返金額。",
    "point": "返金額と料金を取り違えないこと。"
   },
   {
    "q": "What is indicated about Ms. Wu's booking?",
    "choices": [
     "It was made online.",
     "It was paid in cash.",
     "It was made at the Visitor Center.",
     "It included a discount."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "Wu さんの予約について言えることを問う問題。",
    "s2": "the credit card you used for your online booking とある。",
    "s3": "(A) が正解。",
    "point": "返信の細部から予約方法がわかる。"
   }
  ],
  "vocab": [
   [
    "expert",
    "専門家（の）"
   ],
   [
    "rain or shine",
    "晴雨にかかわらず"
   ],
   [
    "knowledgeable",
    "知識豊富な"
   ],
   [
    "partial refund",
    "一部返金"
   ],
   [
    "reflect",
    "反映する"
   ]
  ]
 },
 {
  "id": "T027",
  "kind": "triple",
  "title": "オンライン講座の受講と修了証",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "Web page",
    "title": "SkillPath Online — Project Management Fundamentals",
    "paras": [
     "This six-week online course covers planning, scheduling, budgeting, and risk management. Lessons are released every Monday, and learners can study at their own pace.",
     "To earn a certificate, learners must complete all six weekly quizzes with a score of 70 percent or higher and submit a final project by the end of week eight. Certificates are issued within five business days of the final project being approved.",
     "Course fee: $240. Learners who complete the course with an average quiz score of 90 percent or higher receive a $40 discount on any future SkillPath course."
    ]
   },
   {
    "label": "Progress report",
    "title": "SkillPath Online — Learner Progress: Daniel Ito",
    "table": {
     "head": [
      "Quiz",
      "Score"
     ],
     "rows": [
      [
       "Week 1",
       "92%"
      ],
      [
       "Week 2",
       "88%"
      ],
      [
       "Week 3",
       "95%"
      ],
      [
       "Week 4",
       "90%"
      ],
      [
       "Week 5",
       "93%"
      ],
      [
       "Week 6",
       "94%"
      ]
     ]
    },
    "paras": [
     "Final project: Submitted (week 7) — Approved on June 12"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "SkillPath Support"
     ],
     [
      "From",
      "Daniel Ito"
     ],
     [
      "Date",
      "June 23"
     ],
     [
      "Subject",
      "Certificate"
     ]
    ],
    "paras": [
     "Hello,",
     "I completed the Project Management Fundamentals course, and my final project was approved earlier this month. However, I have not yet received my certificate. My employer has asked me to submit it by the end of this month as part of my annual review.",
     "I would also like to sign up for the Advanced Scheduling course next. Could you confirm whether I am eligible for the discount?",
     "Daniel Ito"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is required to earn a certificate?",
    "choices": [
     "Attending live online classes",
     "Passing every quiz and submitting a final project",
     "Completing the course within six weeks",
     "Paying an extra fee"
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "修了証の取得条件を問う問題。",
    "s2": "6回の小テストすべてで70％以上、8週目までに最終課題を提出。",
    "s3": "(B) が正解。",
    "point": "条件が2つある場合は両方を含む選択肢を選ぶ。"
   },
   {
    "q": "What is suggested about Mr. Ito's quiz scores?",
    "choices": [
     "One of them was below 70 percent.",
     "They averaged more than 90 percent.",
     "They were all exactly 90 percent.",
     "Some quizzes were not taken."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Ito さんの小テストの得点について示唆されることを問う問題。",
    "s2": "92, 88, 95, 90, 93, 94 の平均は約92％。",
    "s3": "(B) が正解。",
    "point": "平均の計算。全部を正確に足さなくても、90前後の数字の傾向から判断できる。"
   },
   {
    "q": "What is indicated about Mr. Ito's certificate?",
    "choices": [
     "It was sent to his employer.",
     "It should already have been issued.",
     "It requires an additional fee.",
     "It will be issued after week eight."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "Ito さんの修了証について言えることを問う問題。",
    "s2": "修了証は最終課題の承認から5営業日以内に発行。承認は6月12日で、メールは6月23日（11日後）。",
    "s3": "もう発行されているはずなので (B) が正解。",
    "point": "規定の日数（文書1）・承認日（文書2）・問い合わせ日（文書3）を組み合わせる。"
   },
   {
    "q": "Why does Mr. Ito need the certificate soon?",
    "choices": [
     "He is applying for a new job.",
     "He must give it to his employer for a review.",
     "He wants to take a quiz.",
     "His course fee depends on it."
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "修了証が急ぎで必要な理由を問う問題。",
    "s2": "My employer has asked me to submit it by the end of this month as part of my annual review とある。",
    "s3": "(B) が正解。",
    "point": "annual review → review。"
   },
   {
    "q": "Is Mr. Ito eligible for the discount?",
    "choices": [
     "No, because he submitted his project late.",
     "No, because the discount is for new learners only.",
     "Yes, because his average quiz score is high enough.",
     "Yes, because he paid the full fee."
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "割引を受けられるかを問う問題。",
    "s2": "平均90％以上で次の講座が $40 引き。Ito さんの平均は約92％。",
    "s3": "(C) が正解。",
    "point": "条件（文書1）とデータ（文書2）で質問（文書3）に答える。"
   }
  ],
  "vocab": [
   [
    "at one's own pace",
    "自分のペースで"
   ],
   [
    "fundamentals",
    "基礎"
   ],
   [
    "issue",
    "発行する"
   ],
   [
    "eligible",
    "資格がある"
   ],
   [
    "annual review",
    "年次評価"
   ]
  ]
 },
 {
  "id": "T028",
  "kind": "triple",
  "title": "市の自転車レーン計画",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "Article",
    "title": "Riverton Gazette — City Plans New Bike Lanes",
    "paras": [
     "The Riverton City Council approved a plan on Tuesday to build protected bike lanes on three major streets: Maple Avenue, Second Street, and Harbor Road. Construction will begin on Maple Avenue in April and is expected to be completed on all three streets by the end of next year.",
     "To make room for the lanes, street parking will be removed on one side of each street. Council member Diane Brooks said the city will create a new 120-space parking lot on Cedar Street to make up for the lost spaces.",
     "Residents can share their opinions at a public meeting at City Hall on March 6 at 6:00 P.M."
    ]
   },
   {
    "label": "Letter to the editor",
    "title": "",
    "paras": [
     "To the Editor:",
     "I own a small bakery on Second Street, and many of my customers drive in and park in front of my shop for a few minutes. I am worried that removing parking on our side of the street will hurt my business.",
     "The new lot on Cedar Street is a ten-minute walk from my shop. Few people will walk that far just to buy a loaf of bread. I hope the council will consider adding short-term parking spaces near small businesses.",
     "Sincerely,\nMartin Gray"
    ]
   },
   {
    "label": "Article",
    "title": "Riverton Gazette — Changes Made to Bike Lane Plan",
    "paras": [
     "Following last week's public meeting, which more than 200 residents attended, the City Council has made two changes to its bike lane plan.",
     "First, 15-minute parking spaces will be added at the ends of blocks on all three streets where shops are located. Second, construction will now begin on Harbor Road instead of Maple Avenue, because a water pipe replacement project already scheduled for Maple Avenue will not be finished until June.",
     "The overall completion date remains unchanged."
    ]
   }
  ],
  "questions": [
   {
    "q": "What did the City Council approve?",
    "choices": [
     "A new bus route",
     "Bike lanes on several streets",
     "A larger City Hall",
     "Higher parking fees"
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "市議会が承認したことを問う問題。",
    "s2": "protected bike lanes on three major streets とある。",
    "s3": "(B) が正解。",
    "point": "記事の第1文が主題。"
   },
   {
    "q": "Why is Mr. Gray concerned?",
    "choices": [
     "His customers may have trouble parking.",
     "His rent will increase.",
     "The bike lanes will be noisy.",
     "He will have to move his shop."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Gray さんの心配を問う問題。",
    "s2": "店の前に車を停める客が多く、駐車スペースがなくなると商売に響くと心配している。",
    "s3": "(A) が正解。",
    "point": "hurt my business の原因を読み取る。"
   },
   {
    "q": "What is suggested about Mr. Gray's request?",
    "choices": [
     "It was rejected by the council.",
     "It was partly reflected in the revised plan.",
     "It was made after the public meeting.",
     "It concerned the Cedar Street lot's fees."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "Gray さんの要望について示唆されることを問う問題。",
    "s2": "Gray さんは小さな店の近くに短時間駐車スペースを求めた。2つ目の記事で店のある区画に15分駐車スペースを追加とある。",
    "s3": "(B) が正解。",
    "point": "要望（文書2）と変更点（文書3）を照合する。"
   },
   {
    "q": "Where will construction most likely begin?",
    "choices": [
     "Maple Avenue",
     "Second Street",
     "Cedar Street",
     "Harbor Road"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "工事が始まる場所を問う問題。",
    "s2": "最初の記事では Maple Avenue から。変更後は Harbor Road から。",
    "s3": "(D) が正解。",
    "point": "トリプルの3つ目は「変更」。最新情報を優先する。"
   },
   {
    "q": "When is all the construction expected to be completed?",
    "choices": [
     "In April",
     "In June",
     "By the end of this year",
     "By the end of next year"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     2
    ],
    "s1": "工事全体の完了予定時期を問う問題。",
    "s2": "最初の記事では来年末。2つ目の記事で The overall completion date remains unchanged。",
    "s3": "(D) が正解。",
    "point": "「変わらない」と書かれた情報は元の文書で確認する。"
   }
  ],
  "vocab": [
   [
    "protected",
    "保護された、分離された"
   ],
   [
    "make up for",
    "〜を埋め合わせる"
   ],
   [
    "short-term",
    "短期の"
   ],
   [
    "overall",
    "全体の"
   ],
   [
    "remain unchanged",
    "変わらないままである"
   ]
  ]
 },
 {
  "id": "T029",
  "kind": "triple",
  "title": "社内の健康プログラム",
  "level": 2,
  "targetSec": 360,
  "passages": [
   {
    "label": "Memo",
    "head": [
     [
      "To",
      "All employees"
     ],
     [
      "From",
      "Wellness Committee"
     ],
     [
      "Date",
      "January 6"
     ],
     [
      "Subject",
      "Step Challenge"
     ]
    ],
    "paras": [
     "Our annual Step Challenge begins on Monday, February 3, and runs for four weeks. Employees can join in teams of four. The team with the highest average daily step count will win a catered lunch and a $100 gift card for each member.",
     "Every participant who averages at least 8,000 steps a day will receive a free water bottle, whether or not their team wins.",
     "To join, form a team and register on the Wellness page of the intranet by January 24. Step counts can be recorded using any fitness tracker or smartphone app."
    ]
   },
   {
    "label": "Results table",
    "title": "Step Challenge — Final Results (Top 3 Teams)",
    "table": {
     "head": [
      "Team",
      "Members",
      "Average daily steps per member"
     ],
     "rows": [
      [
       "The Trailblazers",
       "Ana, Ben, Chloe, Dev",
       "11,250"
      ],
      [
       "Step Squad",
       "Eli, Fay, Gus, Hana",
       "10,980"
      ],
      [
       "Walk This Way",
       "Ivan, Jo, Kai, Lena",
       "9,870"
      ]
     ]
    },
    "paras": [
     "Individual averages below 8,000: Gus (7,450), Kai (7,900)"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Wellness Committee"
     ],
     [
      "From",
      "Hana Suzuki"
     ],
     [
      "Date",
      "March 5"
     ],
     [
      "Subject",
      "Step Challenge"
     ]
    ],
    "paras": [
     "Hello,",
     "Thank you for organizing the Step Challenge. Our team came very close to winning this year! I think the challenge really motivated everyone in our department to walk more.",
     "One suggestion: several colleagues who work part-time told me they would have liked to join but couldn't find three others to form a team. Next year, perhaps individuals could sign up and be placed on a team by the committee.",
     "Hana Suzuki"
    ]
   }
  ],
  "questions": [
   {
    "q": "What will members of the winning team receive?",
    "choices": [
     "A water bottle only",
     "A day off",
     "A meal and a gift card",
     "A fitness tracker"
    ],
    "answer": 2,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "優勝チームのメンバーがもらえるものを問う問題。",
    "s2": "a catered lunch and a $100 gift card for each member とある。",
    "s3": "(C) が正解。",
    "point": "catered lunch → meal。"
   },
   {
    "q": "Which team won the Step Challenge?",
    "choices": [
     "The Trailblazers",
     "Step Squad",
     "Walk This Way",
     "The Wellness Committee"
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "優勝チームを問う問題。",
    "s2": "平均歩数が最も多いのは The Trailblazers（11,250）。",
    "s3": "(A) が正解。",
    "point": "表の数値の比較。"
   },
   {
    "q": "Which team is Ms. Suzuki most likely on?",
    "choices": [
     "The Trailblazers",
     "Step Squad",
     "Walk This Way",
     "She did not join a team."
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "Suzuki さんのチームを推測する問題。",
    "s2": "表で Hana がいるのは Step Squad。メールで very close to winning とあり、2位で僅差。",
    "s3": "(B) が正解。",
    "point": "名前（Hana）を表で探す。"
   },
   {
    "q": "Who on Ms. Suzuki's team will NOT receive a water bottle?",
    "choices": [
     "Eli",
     "Fay",
     "Hana",
     "Gus"
    ],
    "answer": 3,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Suzuki さんのチームで水筒をもらえない人を問う問題。",
    "s2": "1日平均8,000歩以上で水筒。Step Squad の Gus は7,450。",
    "s3": "(D) が正解。",
    "point": "条件（文書1）と個人の記録（文書2）を照合。"
   },
   {
    "q": "What does Ms. Suzuki suggest?",
    "choices": [
     "Making the challenge longer",
     "Letting individuals register without a team",
     "Increasing the prize money",
     "Holding the challenge twice a year"
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     2
    ],
    "s1": "Suzuki さんの提案を問う問題。",
    "s2": "perhaps individuals could sign up and be placed on a team by the committee とある。",
    "s3": "(B) が正解。",
    "point": "suggestion: のあとが提案内容。"
   }
  ],
  "vocab": [
   [
    "motivate",
    "やる気にさせる"
   ],
   [
    "average",
    "平均する、平均"
   ],
   [
    "catered lunch",
    "仕出しの昼食"
   ],
   [
    "fitness tracker",
    "活動量計"
   ],
   [
    "form a team",
    "チームを作る"
   ]
  ]
 },
 {
  "id": "T030",
  "kind": "triple",
  "title": "新店舗の開店準備",
  "level": 3,
  "targetSec": 360,
  "passages": [
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Store opening team"
     ],
     [
      "From",
      "Gabriel Ross, Regional Manager"
     ],
     [
      "Date",
      "August 1"
     ],
     [
      "Subject",
      "Lakeview store opening"
     ]
    ],
    "paras": [
     "Hi team,",
     "Our new Lakeview store will open on Saturday, September 13. Here are the key deadlines:",
     "• August 22: All shelving installed (contractor: Allied Fixtures)\n• August 29: Inventory delivered and stocked\n• September 5: Staff training completed\n• September 10: Final inspection by the city",
     "Please let me know immediately if anything could delay these dates. Missing the city inspection would mean postponing the opening by at least two weeks.",
     "Gabriel"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Gabriel Ross"
     ],
     [
      "From",
      "Olivia Grant, Allied Fixtures"
     ],
     [
      "Date",
      "August 15"
     ],
     [
      "Subject",
      "Shelving installation"
     ]
    ],
    "paras": [
     "Dear Mr. Ross,",
     "I'm sorry to report that the shipment of shelving units for the Lakeview store has been held up at the port. We now expect the units to arrive on August 25, and installation will take four days.",
     "To make up for the delay, we can send a second crew so that the work can be done in two days instead. There would be no additional charge for this.",
     "Olivia Grant"
    ]
   },
   {
    "label": "Text message",
    "title": "Text message from Gabriel Ross to Nina Patel, Inventory Supervisor (August 15, 4:20 P.M.)",
    "paras": [
     "Hi Nina, the shelving will be late. Allied is sending two crews, so it should be finished by the 27th. Please ask the supplier to move the inventory delivery back by a few days. The other deadlines should stay the same."
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the purpose of Mr. Ross's first e-mail?",
    "choices": [
     "To announce a delay",
     "To share a schedule of tasks",
     "To hire new staff",
     "To request an inspection"
    ],
    "answer": 1,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "最初のメールの目的を問う問題。",
    "s2": "Here are the key deadlines: として期限を並べている。",
    "s3": "作業の予定表を共有しているので (B) が正解。",
    "point": "key deadlines → schedule of tasks。"
   },
   {
    "q": "What would happen if the city inspection were missed?",
    "choices": [
     "The store would open at least two weeks late.",
     "The store would have to close permanently.",
     "The contractor would pay a penalty.",
     "Staff training would be repeated."
    ],
    "answer": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "市の検査を逃した場合に起こることを問う問題。",
    "s2": "postponing the opening by at least two weeks とある。",
    "s3": "(A) が正解。",
    "point": "仮定の設問は本文の would の文を探す。"
   },
   {
    "q": "Why are the shelving units late?",
    "choices": [
     "They were damaged.",
     "They were delayed in shipping.",
     "The wrong units were ordered.",
     "The crew is unavailable."
    ],
    "answer": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "棚が遅れる理由を問う問題。",
    "s2": "the shipment ... has been held up at the port とある。",
    "s3": "(B) が正解。",
    "point": "held up（足止めされた）→ delayed。"
   },
   {
    "q": "What did Mr. Ross most likely decide?",
    "choices": [
     "To cancel the contract with Allied Fixtures",
     "To postpone the store opening",
     "To accept the offer of an extra crew",
     "To install the shelving himself"
    ],
    "answer": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     1,
     2
    ],
    "s1": "Ross さんの判断を推測する問題。",
    "s2": "Allied は2班で2日で終わらせると提案。Ross さんのメッセージに Allied is sending two crews とある。",
    "s3": "(C) が正解。",
    "point": "提案（文書2）が採用されたことを文書3で確認する。"
   },
   {
    "q": "Which deadline in the first e-mail will most likely change?",
    "choices": [
     "August 22 only",
     "August 22 and August 29",
     "September 5 and September 10",
     "None of them"
    ],
    "answer": 1,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1,
     2
    ],
    "s1": "変更される期限を推測する問題。",
    "s2": "棚の設置は8月27日完了に（8月22日の期限は守れない）。在庫の納品も数日後ろへずらす（8月29日）。ほかは変えない。",
    "s3": "(B) が正解。",
    "point": "3文書を通して、ずれる予定とずれない予定を整理する。"
   }
  ],
  "vocab": [
   [
    "shelving",
    "棚"
   ],
   [
    "inspection",
    "検査"
   ],
   [
    "postpone",
    "延期する"
   ],
   [
    "hold up",
    "遅らせる"
   ],
   [
    "move back",
    "（予定を）後ろにずらす"
   ]
  ]
 },
 {
  "id": "P001",
  "kind": "practice",
  "title": "会議室の予約",
  "level": 1,
  "targetSec": 180,
  "passages": [
   {
    "label": "Notice",
    "title": "Meeting Room Booking Rules",
    "paras": [
     "All meeting rooms on the third floor must be booked through the online calendar. Bookings are limited to two hours per team per day.",
     "Room 3A has a video conference system. Room 3B seats up to six people. Room 3C is the largest and seats up to 20 people."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Office Administration"
     ],
     [
      "From",
      "Kyle Brennan"
     ],
     [
      "Date",
      "May 6"
     ],
     [
      "Subject",
      "Room for Thursday"
     ]
    ],
    "paras": [
     "Hello,",
     "My team of 12 needs a room on Thursday from 1:00 to 3:00 P.M. for a planning session. We won't need any video equipment. Could you check whether a suitable room is available?",
     "Kyle Brennan"
    ]
   }
  ],
  "questions": [
   {
    "q": "How should employees book a meeting room?",
    "choices": [
     "By calling the front desk",
     "By using an online calendar",
     "By sending an e-mail to their manager",
     "By filling out a paper form"
    ],
    "answer": 1,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "会議室の予約方法を問う問題。",
    "s2": "must be booked through the online calendar とある。",
    "s3": "(B) が正解。",
    "point": "文書1だけで答えられる問題。must のある文は規則の中心。"
   },
   {
    "q": "What does Mr. Brennan say about his meeting?",
    "choices": [
     "It will last all day.",
     "It requires video equipment.",
     "It will be attended by 12 people.",
     "It will be held on Friday."
    ],
    "answer": 2,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Brennan さんの会議について述べられていることを問う問題。",
    "s2": "My team of 12 とある。ビデオ機器は不要、曜日は木曜。",
    "s3": "(C) が正解。",
    "point": "文書2だけで答えられる問題。数字と曜日をていねいに確認。"
   },
   {
    "q": "Which room is most suitable for Mr. Brennan's team?",
    "choices": [
     "Room 3A",
     "Room 3B",
     "Room 3C",
     "None of the rooms"
    ],
    "answer": 2,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Brennan さんのチームに合う部屋を問うクロス問題。",
    "s2": "12人が入れる部屋が必要。3B は6人まで、3C は20人まで。3A は人数の記載がなく、ビデオ設備は不要。",
    "s3": "(C) が正解。",
    "point": "文書2の条件（12人）を文書1の部屋情報に当てはめる。これがクロス問題の基本形。"
   }
  ],
  "vocab": [
   [
    "book",
    "予約する"
   ],
   [
    "seat",
    "（人数を）収容する"
   ],
   [
    "suitable",
    "適した"
   ]
  ]
 },
 {
  "id": "P002",
  "kind": "practice",
  "title": "カフェのポイントカード",
  "level": 1,
  "targetSec": 180,
  "passages": [
   {
    "label": "Flyer",
    "title": "Bean Corner Café — Loyalty Card",
    "paras": [
     "Get one stamp for every drink you buy. Collect ten stamps and receive a free drink of any size!",
     "Stamps cannot be given for food items. Cards expire one year after the first stamp."
    ]
   },
   {
    "label": "Text message",
    "title": "Text message from Joy to Mark (2:10 P.M.)",
    "paras": [
     "I'm at Bean Corner now. I bought a sandwich and a large latte, and they gave me my tenth stamp! So my next drink is free. Do you want me to get you anything?"
    ]
   }
  ],
  "questions": [
   {
    "q": "What do customers receive after collecting ten stamps?",
    "choices": [
     "A free sandwich",
     "A discount on food",
     "A free drink",
     "A new card"
    ],
    "answer": 2,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "スタンプ10個でもらえるものを問う問題。",
    "s2": "receive a free drink of any size とある。",
    "s3": "(C) が正解。",
    "point": "文書1だけで解ける詳細問題。"
   },
   {
    "q": "Why is Joy writing to Mark?",
    "choices": [
     "To ask for directions",
     "To offer to buy something for him",
     "To cancel a meeting",
     "To complain about a café"
    ],
    "answer": 1,
    "step": 1,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "メッセージの目的を問う問題。",
    "s2": "Do you want me to get you anything? とある。",
    "s3": "何か買ってこようかと申し出ているので (B) が正解。",
    "point": "文書2の最後の質問が目的。"
   },
   {
    "q": "Why did Joy receive only one stamp?",
    "choices": [
     "The café was busy.",
     "Stamps are not given for food.",
     "She paid with cash.",
     "Her card had expired."
    ],
    "answer": 1,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Joy さんがスタンプを1つしかもらえなかった理由を問うクロス問題。",
    "s2": "サンドイッチとラテを買ったが、食べ物にはスタンプがつかない（文書1）。",
    "s3": "(B) が正解。",
    "point": "「2つ買ったのに1つ」という差を、文書1の規則で説明する。"
   }
  ],
  "vocab": [
   [
    "loyalty card",
    "ポイントカード"
   ],
   [
    "expire",
    "期限が切れる"
   ],
   [
    "collect",
    "集める"
   ]
  ]
 },
 {
  "id": "P003",
  "kind": "practice",
  "title": "ジムの休館日",
  "level": 1,
  "targetSec": 180,
  "passages": [
   {
    "label": "Notice",
    "title": "Northside Gym — Holiday Hours",
    "paras": [
     "The gym will be closed on Monday, May 26, for the national holiday.",
     "On Sunday, May 25, the gym will open at 8:00 A.M. and close at 2:00 P.M. Regular hours (6:00 A.M.–10:00 P.M.) will resume on Tuesday, May 27."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Northside Gym"
     ],
     [
      "From",
      "Paula Diaz"
     ],
     [
      "Date",
      "May 20"
     ],
     [
      "Subject",
      "Personal training session"
     ]
    ],
    "paras": [
     "Hello,",
     "I have a personal training session booked with Sam on Sunday, May 25, at 4:00 P.M. Will Sam still be able to meet me at that time? If not, I'd like to move it to Tuesday evening.",
     "Paula Diaz"
    ]
   }
  ],
  "questions": [
   {
    "q": "Why will the gym be closed on May 26?",
    "choices": [
     "For repairs",
     "For a holiday",
     "For a staff meeting",
     "For cleaning"
    ],
    "answer": 1,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "5月26日に休館する理由を問う問題。",
    "s2": "for the national holiday とある。",
    "s3": "(B) が正解。",
    "point": "for 〜 で理由を表している。"
   },
   {
    "q": "What does Ms. Diaz want to know?",
    "choices": [
     "The price of a session",
     "Whether her session can take place as planned",
     "The name of her trainer",
     "How to cancel her membership"
    ],
    "answer": 1,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Diaz さんが知りたいことを問う問題。",
    "s2": "Will Sam still be able to meet me at that time? とある。",
    "s3": "予定どおりできるかなので (B) が正解。",
    "point": "still（それでも、引き続き）は予定に変更がないかを尋ねる語。"
   },
   {
    "q": "What will most likely happen to Ms. Diaz's session?",
    "choices": [
     "It will take place on Sunday at 4:00 P.M.",
     "It will be moved because the gym closes early.",
     "It will be held on Monday.",
     "It will be canceled with no new date."
    ],
    "answer": 1,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Diaz さんのセッションがどうなるかを推測するクロス問題。",
    "s2": "日曜は午後2時閉館（文書1）だが、セッションは午後4時（文書2）。",
    "s3": "その時間はできないので移動する。(B) が正解。",
    "point": "時間が営業時間内かを確認する、典型的なクロス問題。"
   }
  ],
  "vocab": [
   [
    "resume",
    "再開する"
   ],
   [
    "regular hours",
    "通常の営業時間"
   ],
   [
    "move",
    "（予定を）移す"
   ]
  ]
 },
 {
  "id": "P004",
  "kind": "practice",
  "title": "新製品の発売日",
  "level": 1,
  "targetSec": 180,
  "passages": [
   {
    "label": "Advertisement",
    "title": "Introducing the BrewMaster 500 Coffee Maker",
    "paras": [
     "Make café-quality coffee at home! The BrewMaster 500 can brew up to 12 cups at once and keeps coffee hot for four hours.",
     "Available in stores on June 1. Order online before then and receive a free bag of coffee beans."
    ]
   },
   {
    "label": "Order confirmation",
    "title": "Order Confirmation",
    "paras": [
     "Customer: Leo Park\nItem: BrewMaster 500 (black)\nOrder date: May 24 (online)\nPrice: $89.00\nShipping: Free"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is mentioned about the BrewMaster 500?",
    "choices": [
     "It can make 12 cups at a time.",
     "It is sold only online.",
     "It comes in one color.",
     "It keeps coffee hot all day."
    ],
    "answer": 0,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "BrewMaster 500 について述べられていることを問う問題。",
    "s2": "can brew up to 12 cups at once とある。",
    "s3": "(A) が正解。保温は4時間。",
    "point": "at once → at a time の言い換え。"
   },
   {
    "q": "How did Mr. Park place his order?",
    "choices": [
     "In a store",
     "By phone",
     "Online",
     "By mail"
    ],
    "answer": 2,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Park さんの注文方法を問う問題。",
    "s2": "Order date: May 24 (online) とある。",
    "s3": "(C) が正解。",
    "point": "表形式の書類は ( ) の中も読む。"
   },
   {
    "q": "What will Mr. Park most likely receive with his order?",
    "choices": [
     "A discount coupon",
     "Free coffee beans",
     "A second coffee maker",
     "A cleaning kit"
    ],
    "answer": 1,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Park さんが一緒に受け取るものを推測するクロス問題。",
    "s2": "6月1日より前にオンラインで注文するとコーヒー豆が無料（文書1）。Park さんは5月24日にオンラインで注文（文書2）。",
    "s3": "(B) が正解。",
    "point": "特典の条件（日付・方法）を2つとも満たしているか確かめる。"
   }
  ],
  "vocab": [
   [
    "brew",
    "（コーヒーを）いれる"
   ],
   [
    "at once",
    "一度に"
   ],
   [
    "available",
    "入手できる"
   ]
  ]
 },
 {
  "id": "P005",
  "kind": "practice",
  "title": "駐車場の工事",
  "level": 1,
  "targetSec": 180,
  "passages": [
   {
    "label": "Memo",
    "head": [
     [
      "To",
      "All staff"
     ],
     [
      "From",
      "Building Services"
     ],
     [
      "Date",
      "March 3"
     ],
     [
      "Subject",
      "Parking lot repairs"
     ]
    ],
    "paras": [
     "The east parking lot will be closed from March 10 to March 14 for repaving. During this time, staff may park in the west lot or in the public garage on Hill Street.",
     "The company will pay for parking at the Hill Street garage. Please keep your receipt and give it to the front desk."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Building Services"
     ],
     [
      "From",
      "Grace Lee"
     ],
     [
      "Date",
      "March 11"
     ],
     [
      "Subject",
      "Parking"
     ]
    ],
    "paras": [
     "Hi,",
     "The west lot was full when I arrived this morning, so I parked at the Hill Street garage. It cost $12. I have the receipt. Where should I bring it?",
     "Grace"
    ]
   }
  ],
  "questions": [
   {
    "q": "Why will the east parking lot be closed?",
    "choices": [
     "For a company event",
     "For road repairs",
     "For new paving",
     "For security reasons"
    ],
    "answer": 2,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "東駐車場が閉鎖される理由を問う問題。",
    "s2": "for repaving（舗装し直し）とある。",
    "s3": "(C) が正解。",
    "point": "repaving → new paving。"
   },
   {
    "q": "Why did Ms. Lee park at the Hill Street garage?",
    "choices": [
     "It is closer to her office.",
     "The west lot had no spaces.",
     "It is free for everyone.",
     "Her manager told her to."
    ],
    "answer": 1,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Lee さんがヒル通りの駐車場に停めた理由を問う問題。",
    "s2": "The west lot was full とある。",
    "s3": "(B) が正解。",
    "point": "full → had no spaces の言い換え。"
   },
   {
    "q": "Where should Ms. Lee take her receipt?",
    "choices": [
     "To the front desk",
     "To Building Services' office",
     "To the Hill Street garage",
     "To her manager"
    ],
    "answer": 0,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "領収書の持って行き先を問うクロス問題。",
    "s2": "Lee さんの質問（文書2）の答えは文書1にある：give it to the front desk。",
    "s3": "(A) が正解。",
    "point": "文書2の質問への答えを文書1で探すパターン。"
   }
  ],
  "vocab": [
   [
    "repave",
    "舗装し直す"
   ],
   [
    "garage",
    "（立体）駐車場"
   ],
   [
    "receipt",
    "領収書"
   ]
  ]
 },
 {
  "id": "P006",
  "kind": "practice",
  "title": "料理教室の持ち物",
  "level": 1,
  "targetSec": 180,
  "passages": [
   {
    "label": "Web page",
    "title": "Bread Basics Class — Saturday, April 12",
    "paras": [
     "Learn to bake three kinds of bread in this four-hour class. All ingredients and tools are provided.",
     "Please bring an apron and a container to take your bread home. The class fee is $50. Students who sign up with a friend receive $10 off each."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Sun Bakery School"
     ],
     [
      "From",
      "Tom Fischer"
     ],
     [
      "Date",
      "April 2"
     ],
     [
      "Subject",
      "Bread Basics"
     ]
    ],
    "paras": [
     "Hello,",
     "My sister and I would like to take the Bread Basics class together. I have an apron, but my sister doesn't. Could she borrow one at the school?",
     "Tom Fischer"
    ]
   }
  ],
  "questions": [
   {
    "q": "What are students asked to bring?",
    "choices": [
     "Ingredients",
     "Baking tools",
     "A container",
     "Their own recipes"
    ],
    "answer": 2,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "持ち物を問う問題。",
    "s2": "bring an apron and a container とある。材料と道具は用意される。",
    "s3": "(C) が正解。",
    "point": "provided（用意される）と bring（持参）を区別。"
   },
   {
    "q": "What does Mr. Fischer ask about?",
    "choices": [
     "The class schedule",
     "Borrowing an apron",
     "The price of ingredients",
     "Parking"
    ],
    "answer": 1,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "Fischer さんの質問を問う問題。",
    "s2": "Could she borrow one at the school? とある。one＝apron。",
    "s3": "(B) が正解。",
    "point": "one が何を指すかを前の文で確認する。"
   },
   {
    "q": "How much will Mr. Fischer most likely pay for himself?",
    "choices": [
     "$30",
     "$40",
     "$50",
     "$60"
    ],
    "answer": 1,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "Fischer さん本人の料金を推測するクロス問題。",
    "s2": "料金 $50、友人と申し込むと各 $10 引き（文書1）。姉（妹）と一緒に申し込む（文書2）。",
    "s3": "$40 で (B) が正解。",
    "point": "with a friend の条件に「姉妹」が当てはまると考える。"
   }
  ],
  "vocab": [
   [
    "ingredient",
    "材料"
   ],
   [
    "provide",
    "用意する"
   ],
   [
    "container",
    "容器"
   ]
  ]
 },
 {
  "id": "P007",
  "kind": "practice",
  "title": "社員食堂のメニュー変更",
  "level": 1,
  "targetSec": 180,
  "passages": [
   {
    "label": "Notice",
    "title": "Cafeteria Update",
    "paras": [
     "Starting June 1, the employee cafeteria will offer a vegetarian lunch set every day. The price will be $7, the same as the regular lunch set.",
     "The cafeteria will also close at 2:00 P.M. instead of 2:30 P.M. on weekdays."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Cafeteria Staff"
     ],
     [
      "From",
      "Nadia Ferreira"
     ],
     [
      "Date",
      "June 3"
     ],
     [
      "Subject",
      "Lunch hours"
     ]
    ],
    "paras": [
     "Hello,",
     "I usually finish my morning meetings at 2:15 P.M. and come to the cafeteria afterward. Is there any way I can still get lunch?",
     "Nadia Ferreira"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is mentioned about the vegetarian lunch set?",
    "choices": [
     "It is available only on Fridays.",
     "It costs more than the regular set.",
     "It will be offered starting in July.",
     "It costs the same as the regular set."
    ],
    "answer": 3,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "ベジタリアンセットについて述べられていることを問う問題。",
    "s2": "the same as the regular lunch set とある。開始は6月1日、毎日提供。",
    "s3": "(D) が正解。",
    "point": "文書1だけで解ける。the same as は言い換え（costs the same）に注意。"
   },
   {
    "q": "Why did Ms. Ferreira write the e-mail?",
    "choices": [
     "To complain about the price",
     "To order a vegetarian meal",
     "To ask about getting lunch",
     "To reschedule a meeting"
    ],
    "answer": 2,
    "step": 1,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "メールの目的を問う問題。",
    "s2": "Is there any way I can still get lunch? と昼食をとる方法を尋ねている。",
    "s3": "(C) が正解。",
    "point": "文書2だけで解ける。目的は疑問文や依頼文に表れやすい。"
   },
   {
    "q": "Why is Ms. Ferreira likely concerned?",
    "choices": [
     "She does not eat meat.",
     "She will arrive after the cafeteria closes.",
     "The lunch set is too expensive.",
     "Her meetings were canceled."
    ],
    "answer": 1,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "フェレイラさんが困っている理由を問うクロス問題。",
    "s2": "文書2で到着は2時15分以降、文書1で閉店が2時に早まる。",
    "s3": "(B) が正解。",
    "point": "時刻を2つの文書で突き合わせる。変更前後の時間を取り違えないこと。"
   }
  ],
  "vocab": [
   [
    "vegetarian",
    "菜食の"
   ],
   [
    "instead of",
    "〜の代わりに"
   ],
   [
    "afterward",
    "その後"
   ]
  ]
 },
 {
  "id": "P008",
  "kind": "practice",
  "title": "図書館の返却期限",
  "level": 1,
  "targetSec": 180,
  "passages": [
   {
    "label": "Web page",
    "title": "Riverside Public Library: Borrowing Rules",
    "paras": [
     "Books may be borrowed for three weeks. DVDs may be borrowed for one week.",
     "Items can be renewed once online unless another patron has reserved them. A late fee of 25 cents per day is charged for each overdue item."
    ]
   },
   {
    "label": "Text message",
    "paras": [
     "Hi Sam, it's Grace. I borrowed the DVD you recommended from Riverside Library last Monday. I haven't finished it yet, and someone else has already reserved it. I guess I'll watch it tonight!"
    ]
   }
  ],
  "questions": [
   {
    "q": "How long can DVDs be borrowed?",
    "choices": [
     "For three days",
     "For two weeks",
     "For three weeks",
     "For one week"
    ],
    "answer": 3,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "DVDの貸出期間を問う問題。",
    "s2": "DVDs may be borrowed for one week とある。3週間は本の期間。",
    "s3": "(D) が正解。",
    "point": "文書1だけで解ける。本とDVDの数字を混同させるひっかけ。"
   },
   {
    "q": "What does Grace say about the DVD?",
    "choices": [
     "She has already returned it.",
     "She did not like it.",
     "Another person has reserved it.",
     "She bought it at a store."
    ],
    "answer": 2,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "グレースがDVDについて述べていることを問う問題。",
    "s2": "someone else has already reserved it とある。",
    "s3": "(C) が正解。",
    "point": "文書2だけで解ける。someone else → another person の言い換え。"
   },
   {
    "q": "Why will Grace most likely watch the DVD tonight?",
    "choices": [
     "She has to pay a fee tonight.",
     "She cannot renew it.",
     "Sam wants to borrow it tomorrow.",
     "The library is closing early."
    ],
    "answer": 1,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "今夜見る理由を推測するクロス問題。",
    "s2": "文書1で予約がある資料は延長できない。文書2で予約済みで、借りてから1週間がたつ。",
    "s3": "(B) が正解。",
    "point": "文書1の unless 条件を文書2の状況に当てはめる。"
   }
  ],
  "vocab": [
   [
    "renew",
    "（貸出を）延長する"
   ],
   [
    "patron",
    "利用者"
   ],
   [
    "overdue",
    "期限切れの"
   ]
  ]
 },
 {
  "id": "P009",
  "kind": "practice",
  "title": "ホテルの朝食",
  "level": 1,
  "targetSec": 180,
  "passages": [
   {
    "label": "Information card",
    "title": "Welcome to the Harbor Point Hotel",
    "paras": [
     "Breakfast is served in the Ocean Room from 6:30 to 10:00 A.M. It is included for guests staying in suites.",
     "Other guests may enjoy breakfast for $18 per person. Room service breakfast is available for an additional $5 delivery charge."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Front Desk"
     ],
     [
      "From",
      "Leon Watts"
     ],
     [
      "Date",
      "August 12"
     ],
     [
      "Subject",
      "Breakfast"
     ]
    ],
    "paras": [
     "Hello,",
     "I'm staying in Room 512, a standard room, until Friday. I have an early flight on Thursday, so I'd like breakfast delivered to my room at 6:00 A.M. that day. Please let me know if that is possible.",
     "Leon Watts"
    ]
   }
  ],
  "questions": [
   {
    "q": "Who receives breakfast at no extra charge?",
    "choices": [
     "Guests in suites",
     "All hotel guests",
     "Guests staying more than three nights",
     "Guests who order room service"
    ],
    "answer": 0,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "無料で朝食をとれるのは誰かを問う問題。",
    "s2": "It is included for guests staying in suites とある。",
    "s3": "(A) が正解。",
    "point": "文書1だけで解ける。included は「料金込み」の意味。"
   },
   {
    "q": "Why does Mr. Watts want breakfast early on Thursday?",
    "choices": [
     "He has an early flight.",
     "He has a business meeting.",
     "The restaurant is closed.",
     "He is checking out on Wednesday."
    ],
    "answer": 0,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "木曜に朝食を早くとりたい理由を問う問題。",
    "s2": "I have an early flight on Thursday とある。チェックアウトは金曜。",
    "s3": "(A) が正解。",
    "point": "文書2だけで解ける。理由は so の前に書かれている。"
   },
   {
    "q": "How much will Mr. Watts most likely pay for his breakfast on Thursday?",
    "choices": [
     "$5",
     "$23",
     "$18",
     "Nothing"
    ],
    "answer": 1,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "木曜の朝食代を計算するクロス問題。",
    "s2": "文書2で彼はスタンダードルームで、部屋に届けてほしい。文書1で朝食18ドル＋配達料5ドル。",
    "s3": "(B) が正解。",
    "point": "部屋のタイプ（文書2）と料金表（文書1）を組み合わせる計算問題。"
   }
  ],
  "vocab": [
   [
    "suite",
    "スイートルーム"
   ],
   [
    "include",
    "含む"
   ],
   [
    "delivery charge",
    "配達料"
   ]
  ]
 },
 {
  "id": "P010",
  "kind": "practice",
  "title": "セミナーの申し込み",
  "level": 2,
  "targetSec": 180,
  "passages": [
   {
    "label": "Advertisement",
    "title": "Small Business Marketing Seminar",
    "paras": [
     "Learn how to promote your business on social media! The seminar will be held on March 14 at the Dalton Business Center.",
     "Registration is $60. Those who register by March 1 will receive a 20 percent discount. Space is limited to 40 participants."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Dalton Business Center"
     ],
     [
      "From",
      "Rosa Lindqvist"
     ],
     [
      "Date",
      "February 25"
     ],
     [
      "Subject",
      "Seminar registration"
     ]
    ],
    "paras": [
     "Dear Sir or Madam,",
     "I'd like to register for the marketing seminar on March 14. I own a small bakery and want to attract more young customers. I have attached my payment information.",
     "Rosa Lindqvist"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is the seminar about?",
    "choices": [
     "Hiring new employees",
     "Using social media for promotion",
     "Opening a bakery",
     "Managing finances"
    ],
    "answer": 1,
    "step": 0,
    "qtype": "topic",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "セミナーのテーマを問う問題。",
    "s2": "how to promote your business on social media とある。",
    "s3": "(B) が正解。",
    "point": "文書1だけで解ける。冒頭の1文がテーマ。"
   },
   {
    "q": "What is indicated about Ms. Lindqvist?",
    "choices": [
     "She works at the Dalton Business Center.",
     "She has attended the seminar before.",
     "She wants to hire young workers.",
     "She runs a small business."
    ],
    "answer": 3,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "リンドクヴィストさんについてわかることを問う問題。",
    "s2": "I own a small bakery とある。",
    "s3": "(D) が正解。",
    "point": "文書2だけで解ける。own → run の言い換え。young customers を young workers とすり替えたひっかけに注意。"
   },
   {
    "q": "How much will Ms. Lindqvist most likely pay?",
    "choices": [
     "$40",
     "$60",
     "$72",
     "$48"
    ],
    "answer": 3,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "支払額を計算するクロス問題。",
    "s2": "文書2の日付は2月25日で、文書1の締め切り3月1日より前。60ドルの20%引きで48ドル。",
    "s3": "(D) が正解。",
    "point": "日付（文書2）と割引条件（文書1）を突き合わせる。メールの Date 欄は重要な手がかり。"
   }
  ],
  "vocab": [
   [
    "promote",
    "宣伝する"
   ],
   [
    "registration",
    "登録"
   ],
   [
    "participant",
    "参加者"
   ]
  ]
 },
 {
  "id": "P011",
  "kind": "practice",
  "title": "配送の遅れ",
  "level": 2,
  "targetSec": 180,
  "passages": [
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Martin Cole"
     ],
     [
      "From",
      "Brightline Office Supply"
     ],
     [
      "Date",
      "October 8"
     ],
     [
      "Subject",
      "Your order #4471"
     ]
    ],
    "paras": [
     "Dear Mr. Cole,",
     "Thank you for your order of 10 desk chairs. Unfortunately, the chairs are currently out of stock. We expect to ship them on October 20.",
     "If you would prefer a different model, our Model K-2 chair is available now and can be shipped tomorrow at the same price.",
     "Customer Service"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Brightline Office Supply"
     ],
     [
      "From",
      "Martin Cole"
     ],
     [
      "Date",
      "October 8"
     ],
     [
      "Subject",
      "RE: Your order #4471"
     ]
    ],
    "paras": [
     "Hello,",
     "Our new staff members start working on October 15, so we can't wait that long. Please send the alternative model instead.",
     "Martin Cole"
    ]
   }
  ],
  "questions": [
   {
    "q": "What problem does Brightline Office Supply mention?",
    "choices": [
     "An order was sent to the wrong address.",
     "A price has increased.",
     "An item is not currently available.",
     "A payment was not received."
    ],
    "answer": 2,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "会社が伝えている問題を問う問題。",
    "s2": "the chairs are currently out of stock とある。",
    "s3": "(C) が正解。",
    "point": "文書1だけで解ける。out of stock → not available の言い換え。"
   },
   {
    "q": "Why can't Mr. Cole wait?",
    "choices": [
     "His office is moving.",
     "His old chairs were sold.",
     "New employees will start soon.",
     "He is leaving on a trip."
    ],
    "answer": 2,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "コールさんが待てない理由を問う問題。",
    "s2": "Our new staff members start working on October 15 とある。",
    "s3": "(C) が正解。",
    "point": "文書2だけで解ける。staff members → employees の言い換え。"
   },
   {
    "q": "What will Mr. Cole most likely receive?",
    "choices": [
     "The original chairs on October 20",
     "A full refund",
     "Model K-2 chairs shipped on October 9",
     "Model K-2 chairs at a higher price"
    ],
    "answer": 2,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "コールさんが受け取るものを推測するクロス問題。",
    "s2": "文書2で代わりのモデルを依頼。文書1で代わりは K-2、明日（10月9日）発送、同じ価格。",
    "s3": "(C) が正解。",
    "point": "文書2の the alternative model が文書1の何を指すかを確認する。指示語・言い換えを追うのがクロス問題のコツ。"
   }
  ],
  "vocab": [
   [
    "out of stock",
    "在庫切れの"
   ],
   [
    "ship",
    "発送する"
   ],
   [
    "alternative",
    "代わりの"
   ]
  ]
 },
 {
  "id": "P012",
  "kind": "practice",
  "title": "ボランティア募集",
  "level": 2,
  "targetSec": 180,
  "passages": [
   {
    "label": "Notice",
    "title": "Volunteers Needed: Greenway Park Cleanup",
    "paras": [
     "Join us on Saturday, April 22, to clean up Greenway Park. Work begins at 9:00 A.M. at the north entrance.",
     "Gloves and bags will be provided. Volunteers under 16 must come with an adult. Lunch will be served to all volunteers at noon."
    ]
   },
   {
    "label": "Online chat",
    "paras": [
     "Ji-woo Park (10:14 A.M.): Are you going to the park cleanup on Saturday?",
     "Ellen Moss (10:16 A.M.): Yes, and I'm bringing my 14-year-old son. Should we bring our own gloves?",
     "Ji-woo Park (10:17 A.M.): You don't need to. See you there!"
    ]
   }
  ],
  "questions": [
   {
    "q": "Where will the volunteers meet?",
    "choices": [
     "At the north entrance of the park",
     "At the city hall",
     "At the south gate",
     "At a nearby school"
    ],
    "answer": 0,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "集合場所を問う問題。",
    "s2": "at the north entrance とある。",
    "s3": "(A) が正解。",
    "point": "文書1だけで解ける。場所を表す at の後ろに注目。"
   },
   {
    "q": "What does Ms. Moss ask about?",
    "choices": [
     "Whether to bring gloves",
     "When lunch will be served",
     "How to get to the park",
     "Who is organizing the event"
    ],
    "answer": 0,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "モスさんが尋ねていることを問う問題。",
    "s2": "Should we bring our own gloves? とある。",
    "s3": "(A) が正解。",
    "point": "文書2だけで解ける。質問文そのものが答え。"
   },
   {
    "q": "Why is Ji-woo Park's answer correct?",
    "choices": [
     "The cleanup was canceled.",
     "Volunteers under 16 cannot participate.",
     "Ms. Moss already owns gloves.",
     "Gloves will be supplied by the organizers."
    ],
    "answer": 3,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "パクさんの返答の根拠を問うクロス問題。",
    "s2": "文書2で「持参不要」と答えている。文書1に Gloves and bags will be provided とある。",
    "s3": "(D) が正解。",
    "point": "チャットの短い返事の根拠を、もう一方の文書で確かめる。provided → supplied の言い換え。"
   }
  ],
  "vocab": [
   [
    "provide",
    "提供する"
   ],
   [
    "entrance",
    "入口"
   ],
   [
    "volunteer",
    "ボランティア"
   ]
  ]
 },
 {
  "id": "P013",
  "kind": "practice",
  "title": "社内研修の時間割",
  "level": 2,
  "targetSec": 180,
  "passages": [
   {
    "label": "Schedule",
    "title": "New Employee Training: Day 1",
    "paras": [
     "9:00 – Welcome talk (Room 201)",
     "10:30 – Computer system setup (IT Office)",
     "1:00 – Safety training (Room 105)",
     "3:00 – Meeting with department managers (Room 201)"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "New Employees"
     ],
     [
      "From",
      "Haruto Mori, HR"
     ],
     [
      "Date",
      "May 30"
     ],
     [
      "Subject",
      "Change to Day 1"
     ]
    ],
    "paras": [
     "Hello everyone,",
     "Because of a scheduling conflict, the safety training on Day 1 will be moved to 2:00 P.M. The meeting with managers will start one hour later than planned. All rooms remain the same.",
     "Haruto Mori"
    ]
   }
  ],
  "questions": [
   {
    "q": "Where will the computer system setup take place?",
    "choices": [
     "In Room 105",
     "In Room 201",
     "In the IT Office",
     "In the lobby"
    ],
    "answer": 2,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "コンピューター設定の場所を問う問題。",
    "s2": "10:30 – Computer system setup (IT Office) とある。",
    "s3": "(C) が正解。",
    "point": "文書1だけで解ける。表形式は行をまたがないように読む。"
   },
   {
    "q": "Why was the e-mail sent?",
    "choices": [
     "To announce a schedule change",
     "To introduce a new manager",
     "To cancel the training",
     "To ask for feedback"
    ],
    "answer": 0,
    "step": 1,
    "qtype": "purpose",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "メールの目的を問う問題。",
    "s2": "the safety training ... will be moved とある。",
    "s3": "(A) が正解。",
    "point": "文書2だけで解ける。件名 Change to Day 1 もヒント。"
   },
   {
    "q": "When will the meeting with managers start?",
    "choices": [
     "At 2:00 P.M.",
     "At 4:00 P.M.",
     "At 3:00 P.M.",
     "At 1:00 P.M."
    ],
    "answer": 1,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "面談の開始時刻を問うクロス問題。",
    "s2": "文書1で元は3時。文書2で one hour later なので4時。",
    "s3": "(B) が正解。",
    "point": "変更連絡（文書2）は元の予定（文書1）と組み合わせて初めて答えが出る。"
   }
  ],
  "vocab": [
   [
    "scheduling conflict",
    "予定の重なり"
   ],
   [
    "remain",
    "〜のままである"
   ],
   [
    "department",
    "部署"
   ]
  ]
 },
 {
  "id": "P014",
  "kind": "practice",
  "title": "アパートの修理依頼",
  "level": 2,
  "targetSec": 180,
  "passages": [
   {
    "label": "Notice",
    "title": "To All Tenants of Maple Court Apartments",
    "paras": [
     "Repair requests should be submitted through the tenant portal on our Web site. Urgent problems, such as water leaks, should be reported by phone at 555-0148.",
     "Our maintenance staff work Monday to Friday, 8:00 A.M. to 5:00 P.M."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Maple Court Management"
     ],
     [
      "From",
      "Owen Price"
     ],
     [
      "Date",
      "Saturday, July 9"
     ],
     [
      "Subject",
      "Kitchen sink"
     ]
    ],
    "paras": [
     "Hello,",
     "Water has been leaking from under my kitchen sink since this morning. I placed a bucket under it, but it fills up quickly. Can someone come today?",
     "Owen Price, Apartment 4C"
    ]
   }
  ],
  "questions": [
   {
    "q": "How should tenants submit regular repair requests?",
    "choices": [
     "By visiting the office",
     "By mailing a letter",
     "Through a Web site",
     "By talking to a neighbor"
    ],
    "answer": 2,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "通常の修理依頼の方法を問う問題。",
    "s2": "submitted through the tenant portal on our Web site とある。",
    "s3": "(C) が正解。",
    "point": "文書1だけで解ける。通常と緊急で方法が違う点を押さえる。"
   },
   {
    "q": "What problem does Mr. Price report?",
    "choices": [
     "The power is off.",
     "Water is leaking.",
     "A window is broken.",
     "The heater does not work."
    ],
    "answer": 1,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "プライスさんが報告している問題を問う問題。",
    "s2": "Water has been leaking とある。",
    "s3": "(B) が正解。",
    "point": "文書2だけで解ける。"
   },
   {
    "q": "What should Mr. Price have done instead of sending an e-mail?",
    "choices": [
     "Called the management by phone",
     "Waited until Monday",
     "Used the tenant portal",
     "Fixed the sink himself"
    ],
    "answer": 0,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "メールの代わりにすべきだったことを問うクロス問題。",
    "s2": "文書2の問題は水漏れ（緊急）。文書1では緊急時は電話で知らせるとある。",
    "s3": "(A) が正解。",
    "point": "文書2の状況を文書1のルールに当てはめる。such as の例示がカギ。"
   }
  ],
  "vocab": [
   [
    "tenant",
    "入居者"
   ],
   [
    "urgent",
    "緊急の"
   ],
   [
    "leak",
    "漏れる"
   ]
  ]
 },
 {
  "id": "P015",
  "kind": "practice",
  "title": "レストランの予約",
  "level": 2,
  "targetSec": 180,
  "passages": [
   {
    "label": "Web page",
    "title": "Bella Tavola: Reservations",
    "paras": [
     "We accept reservations for groups of up to eight people online. For larger groups, please call the restaurant directly.",
     "Private dining room: available for groups of 10 to 20. A $100 deposit is required."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Bella Tavola"
     ],
     [
      "From",
      "Chloe Ramirez"
     ],
     [
      "Date",
      "November 2"
     ],
     [
      "Subject",
      "Dinner on November 18"
     ]
    ],
    "paras": [
     "Hello,",
     "I'm organizing a farewell dinner for a coworker on November 18. There will be 14 of us, and we would like some privacy. Could you tell me how to reserve?",
     "Chloe Ramirez"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is true about online reservations?",
    "choices": [
     "They require a deposit.",
     "They are for groups of eight or fewer.",
     "They are only for the private room.",
     "They must be made a month ahead."
    ],
    "answer": 1,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "オンライン予約について正しいものを問う問題。",
    "s2": "groups of up to eight people online とある。",
    "s3": "(B) が正解。",
    "point": "文書1だけで解ける。up to eight → eight or fewer の言い換え。"
   },
   {
    "q": "What is the purpose of the dinner?",
    "choices": [
     "To celebrate a birthday",
     "To say goodbye to a coworker",
     "To welcome a client",
     "To mark a company anniversary"
    ],
    "answer": 1,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "夕食会の目的を問う問題。",
    "s2": "a farewell dinner for a coworker とある。",
    "s3": "(B) が正解。",
    "point": "文書2だけで解ける。farewell は「送別」。"
   },
   {
    "q": "What will Ms. Ramirez most likely need to do?",
    "choices": [
     "Make a reservation online",
     "Reduce the number of guests",
     "Choose a different date",
     "Pay a deposit of $100"
    ],
    "answer": 3,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "ラミレスさんがすべきことを推測するクロス問題。",
    "s2": "14人で個室希望（文書2）。個室は10〜20人で予約金100ドルが必要（文書1）。8人を超えるのでオンライン予約は不可。",
    "s3": "(D) が正解。",
    "point": "人数を文書1の2つの条件に当てはめる。不正解の選択肢が文書1の別条件とどう矛盾するかも確認。"
   }
  ],
  "vocab": [
   [
    "deposit",
    "予約金、手付金"
   ],
   [
    "farewell",
    "送別の"
   ],
   [
    "privacy",
    "人目を気にしない状態"
   ]
  ]
 },
 {
  "id": "P016",
  "kind": "practice",
  "title": "出張の経費精算",
  "level": 2,
  "targetSec": 180,
  "passages": [
   {
    "label": "Memo",
    "head": [
     [
      "To",
      "All Sales Staff"
     ],
     [
      "From",
      "Accounting Department"
     ],
     [
      "Date",
      "January 10"
     ],
     [
      "Subject",
      "Travel expense reports"
     ]
    ],
    "paras": [
     "Travel expense reports must be submitted within 14 days after a trip ends. Receipts are required for all expenses over $25.",
     "Reports submitted late will be processed in the following month."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Accounting Department"
     ],
     [
      "From",
      "Diego Alvarez"
     ],
     [
      "Date",
      "January 30"
     ],
     [
      "Subject",
      "Expense report"
     ]
    ],
    "paras": [
     "Hello,",
     "Attached is my expense report for my trip to Denver, which ended on January 12. I'm sorry it's late. I lost the receipt for a $40 taxi ride, but I have the hotel and meal receipts.",
     "Diego Alvarez"
    ]
   }
  ],
  "questions": [
   {
    "q": "When must travel expense reports be submitted?",
    "choices": [
     "Within 14 days after a trip",
     "Before a trip begins",
     "At the end of each year",
     "Within 25 days after a trip"
    ],
    "answer": 0,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "報告書の提出期限を問う問題。",
    "s2": "within 14 days after a trip ends とある。25 は金額の数字。",
    "s3": "(A) が正解。",
    "point": "文書1だけで解ける。数字のひっかけに注意。"
   },
   {
    "q": "What does Mr. Alvarez say he lost?",
    "choices": [
     "His hotel key",
     "A receipt for transportation",
     "A meal receipt",
     "His travel schedule"
    ],
    "answer": 1,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "アルバレスさんがなくしたものを問う問題。",
    "s2": "I lost the receipt for a $40 taxi ride とある。",
    "s3": "(B) が正解。",
    "point": "文書2だけで解ける。taxi ride → transportation の言い換え。"
   },
   {
    "q": "What will most likely happen to Mr. Alvarez's report?",
    "choices": [
     "It will be returned without review.",
     "It will be processed in January.",
     "It will be processed in February.",
     "It will be sent to his manager first."
    ],
    "answer": 2,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "報告書がどう扱われるかを推測するクロス問題。",
    "s2": "出張終了1月12日、提出1月30日で14日を超えている（文書2）。遅れた報告は翌月処理（文書1）。",
    "s3": "(C) が正解。",
    "point": "日付の計算と規則の適用。メモの最後の文のような「例外の扱い」は設問になりやすい。"
   }
  ],
  "vocab": [
   [
    "submit",
    "提出する"
   ],
   [
    "receipt",
    "領収書"
   ],
   [
    "process",
    "処理する"
   ]
  ]
 },
 {
  "id": "P017",
  "kind": "practice",
  "title": "オンライン講座の受講",
  "level": 2,
  "targetSec": 180,
  "passages": [
   {
    "label": "Advertisement",
    "title": "Learn Spreadsheets with OfficePro Online",
    "paras": [
     "Our six-week course teaches spreadsheet skills, from basic formulas to charts. Lessons are released every Monday.",
     "Beginner Plan: $49, lessons only. Plus Plan: $79, lessons and weekly feedback from an instructor."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "OfficePro Online"
     ],
     [
      "From",
      "Aisha Bello"
     ],
     [
      "Date",
      "September 4"
     ],
     [
      "Subject",
      "Question about the course"
     ]
    ],
    "paras": [
     "Hello,",
     "I'm interested in your spreadsheet course. I've used spreadsheets before, but I often make mistakes and would like someone to check my work each week. Which plan would be right for me?",
     "Aisha Bello"
    ]
   }
  ],
  "questions": [
   {
    "q": "How often are new lessons released?",
    "choices": [
     "Every day",
     "Twice a week",
     "Once a month",
     "Once a week"
    ],
    "answer": 3,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "レッスンの公開頻度を問う問題。",
    "s2": "Lessons are released every Monday とある。",
    "s3": "(D) が正解。",
    "point": "文書1だけで解ける。every Monday → once a week の言い換え。"
   },
   {
    "q": "What does Ms. Bello want?",
    "choices": [
     "Someone to review her work",
     "A refund for a course",
     "A course for beginners only",
     "A shorter course"
    ],
    "answer": 0,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "ベロさんが望んでいることを問う問題。",
    "s2": "would like someone to check my work each week とある。",
    "s3": "(A) が正解。",
    "point": "文書2だけで解ける。check → review の言い換え。"
   },
   {
    "q": "Which plan will most likely be recommended to Ms. Bello?",
    "choices": [
     "The plan that costs $49",
     "A free trial plan",
     "A plan for teams",
     "The plan that costs $79"
    ],
    "answer": 3,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "すすめられるプランを推測するクロス問題。",
    "s2": "毎週チェックしてほしい（文書2）→ 講師の毎週のフィードバックがあるのはプラスプラン79ドル（文書1）。",
    "s3": "(D) が正解。",
    "point": "選択肢がプラン名ではなく価格で表されている。文書1で名前と価格を対応させる。"
   }
  ],
  "vocab": [
   [
    "formula",
    "数式"
   ],
   [
    "release",
    "公開する"
   ],
   [
    "instructor",
    "講師"
   ]
  ]
 },
 {
  "id": "P018",
  "kind": "practice",
  "title": "社内イベントのアンケート",
  "level": 2,
  "targetSec": 180,
  "passages": [
   {
    "label": "Survey results",
    "title": "Company Picnic Survey Results",
    "paras": [
     "Thank you to the 120 employees who answered our survey. Most people preferred a Saturday in late September.",
     "As for location, 55 percent chose Lakeside Park, and 30 percent chose Hill Garden. The rest had no preference."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Picnic Committee"
     ],
     [
      "From",
      "Sophie Grant"
     ],
     [
      "Date",
      "August 20"
     ],
     [
      "Subject",
      "Picnic booking"
     ]
    ],
    "paras": [
     "Hi all,",
     "I contacted both parks today. Lakeside Park is fully booked on Saturdays in September, but Hill Garden is available on September 23 and 30. Let's decide at Friday's meeting.",
     "Sophie"
    ]
   }
  ],
  "questions": [
   {
    "q": "Which location was the most popular?",
    "choices": [
     "Hill Garden",
     "The company office",
     "A local beach",
     "Lakeside Park"
    ],
    "answer": 3,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "最も人気の場所を問う問題。",
    "s2": "55 percent chose Lakeside Park とある。",
    "s3": "(D) が正解。",
    "point": "文書1だけで解ける。"
   },
   {
    "q": "What does Ms. Grant suggest?",
    "choices": [
     "Canceling the picnic",
     "Conducting another survey",
     "Moving the picnic to October",
     "Making a decision at a meeting"
    ],
    "answer": 3,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "グラントさんの提案を問う問題。",
    "s2": "Let's decide at Friday's meeting とある。",
    "s3": "(D) が正解。",
    "point": "文書2だけで解ける。Let's は提案の目印。"
   },
   {
    "q": "Where will the picnic most likely be held?",
    "choices": [
     "At the most popular location",
     "At the company office",
     "At a location chosen by no one",
     "At the second most popular location"
    ],
    "answer": 3,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "ピクニックの開催場所を推測するクロス問題。",
    "s2": "レイクサイドは満員、ヒル・ガーデンは空きあり（文書2）。ヒル・ガーデンは2番目の人気（文書1）。",
    "s3": "(D) が正解。",
    "point": "選択肢が場所の名前ではなく「何番目に人気か」で書かれている。両文書の情報をつなげないと選べない形。"
   }
  ],
  "vocab": [
   [
    "prefer",
    "〜を好む"
   ],
   [
    "preference",
    "好み"
   ],
   [
    "fully booked",
    "予約で満員の"
   ]
  ]
 },
 {
  "id": "P019",
  "kind": "practice",
  "title": "工場見学の案内",
  "level": 3,
  "targetSec": 210,
  "passages": [
   {
    "label": "Web page",
    "title": "Tours of the Kestrel Juice Factory",
    "paras": [
     "Free guided tours are offered Tuesday through Saturday at 10:00 A.M. and 2:00 P.M. Each tour lasts about 90 minutes and ends with a tasting session.",
     "Groups of more than 15 must book at least one week in advance. For safety reasons, closed-toe shoes are required."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Kestrel Juice Factory"
     ],
     [
      "From",
      "Brian Okafor"
     ],
     [
      "Date",
      "March 2"
     ],
     [
      "Subject",
      "Tour for my class"
     ]
    ],
    "paras": [
     "Hello,",
     "I teach a business class at Westfield College. I would like to bring 22 students on a tour on Monday, March 13, if possible. Please let me know what we need to prepare.",
     "Brian Okafor"
    ]
   }
  ],
  "questions": [
   {
    "q": "What happens at the end of each tour?",
    "choices": [
     "Visitors can taste products.",
     "Visitors receive a gift.",
     "Visitors watch a video.",
     "Visitors meet the company president."
    ],
    "answer": 0,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "見学の最後に何があるかを問う問題。",
    "s2": "ends with a tasting session とある。",
    "s3": "(A) が正解。",
    "point": "文書1だけで解ける。"
   },
   {
    "q": "Who is Mr. Okafor?",
    "choices": [
     "A college instructor",
     "A factory employee",
     "A tour guide",
     "A juice store owner"
    ],
    "answer": 0,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "オカフォーさんが誰かを問う問題。",
    "s2": "I teach a business class at Westfield College とある。",
    "s3": "(A) が正解。",
    "point": "文書2だけで解ける。teach ... at College → college instructor。"
   },
   {
    "q": "What problem does Mr. Okafor's request have?",
    "choices": [
     "His group is too large for a tour.",
     "He did not book early enough.",
     "The tours are not free for students.",
     "Tours are not offered on the day he wants."
    ],
    "answer": 3,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "オカフォーさんの依頼の問題点を問うクロス問題。",
    "s2": "希望は月曜日（文書2）。見学は火曜〜土曜のみ（文書1）。予約は11日前なので期限内、人数制限はない。",
    "s3": "(D) が正解。",
    "point": "複数の条件（曜日・人数・予約期限）を1つずつ照合する。不正解の選択肢がなぜ違うかも確認すること。"
   }
  ],
  "vocab": [
   [
    "in advance",
    "前もって"
   ],
   [
    "tasting",
    "試飲、試食"
   ],
   [
    "for safety reasons",
    "安全上の理由で"
   ]
  ]
 },
 {
  "id": "P020",
  "kind": "practice",
  "title": "携帯電話の料金プラン",
  "level": 3,
  "targetSec": 210,
  "passages": [
   {
    "label": "Advertisement",
    "title": "Nova Mobile Plans",
    "paras": [
     "Basic: 5 GB of data per month, $25. Standard: 20 GB of data per month, $40. Unlimited: no data limit, $60.",
     "New customers who sign up before June 30 get their first month free. All plans include unlimited calls."
    ]
   },
   {
    "label": "Text message",
    "paras": [
     "Hi Mom, I checked my phone bill. I use about 15 GB of data each month, and I'm paying $55 with my current company. I'm thinking of switching to Nova next week (July 2). What do you think?"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is included in all Nova Mobile plans?",
    "choices": [
     "Unlimited data",
     "A free phone",
     "International calls",
     "Unlimited calls"
    ],
    "answer": 3,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "全プランに含まれるものを問う問題。",
    "s2": "All plans include unlimited calls とある。データ無制限は Unlimited プランのみ。",
    "s3": "(D) が正解。",
    "point": "文書1だけで解ける。unlimited が2か所に出てくるので注意。"
   },
   {
    "q": "What is the writer of the text message considering?",
    "choices": [
     "Buying a new phone",
     "Using less data",
     "Asking for a refund",
     "Changing phone companies"
    ],
    "answer": 3,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "メッセージの書き手が考えていることを問う問題。",
    "s2": "I'm thinking of switching to Nova とある。",
    "s3": "(D) が正解。",
    "point": "文書2だけで解ける。switch → change の言い換え。"
   },
   {
    "q": "What can be concluded about the writer's plan to switch?",
    "choices": [
     "The Basic plan will be enough.",
     "The bill will be more than $55.",
     "The free first month will not apply.",
     "The Unlimited plan is the cheapest choice."
    ],
    "answer": 2,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "乗り換え計画について言えることを問うクロス問題。",
    "s2": "乗り換えは7月2日（文書2）で、無料特典は6月30日まで（文書1）。15GBならスタンダード40ドルで今より安い。",
    "s3": "(C) が正解。",
    "point": "日付と特典期限を照合する。数量（15GB）とプランの対応も選択肢ごとに確認する。"
   }
  ],
  "vocab": [
   [
    "sign up",
    "申し込む"
   ],
   [
    "switch",
    "乗り換える"
   ],
   [
    "bill",
    "請求書"
   ]
  ]
 },
 {
  "id": "P021",
  "kind": "practice",
  "title": "展示会のブース",
  "level": 3,
  "targetSec": 210,
  "passages": [
   {
    "label": "Floor plan information",
    "title": "Home & Garden Expo: Booth Areas",
    "paras": [
     "Hall A: Furniture and home decor. Hall B: Gardening tools and plants. Hall C: Kitchen appliances.",
     "Booths near the main entrance cost $800. All other booths cost $500. Every booth comes with one table and two chairs."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Expo Organizers"
     ],
     [
      "From",
      "Mei Tanaka, Tanaka Garden Supply"
     ],
     [
      "Date",
      "April 11"
     ],
     [
      "Subject",
      "Booth request"
     ]
    ],
    "paras": [
     "Hello,",
     "Our company sells garden tools and flower seeds. We would like a booth in the appropriate hall. To keep costs down, we do not need a location near the entrance. We will bring our own display shelves.",
     "Mei Tanaka"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is provided with every booth?",
    "choices": [
     "Display shelves",
     "A table and chairs",
     "Electricity",
     "Free advertising"
    ],
    "answer": 1,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "全ブースに付くものを問う問題。",
    "s2": "Every booth comes with one table and two chairs とある。",
    "s3": "(B) が正解。",
    "point": "文書1だけで解ける。comes with は「〜が付いてくる」。"
   },
   {
    "q": "What does Ms. Tanaka's company sell?",
    "choices": [
     "Kitchen appliances",
     "Furniture",
     "Home decorations",
     "Gardening products"
    ],
    "answer": 3,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "田中さんの会社が売るものを問う問題。",
    "s2": "sells garden tools and flower seeds とある。",
    "s3": "(D) が正解。",
    "point": "文書2だけで解ける。具体物 → 上位語（products）の言い換え。"
   },
   {
    "q": "What will Ms. Tanaka most likely request?",
    "choices": [
     "An $800 booth in Hall B",
     "A $500 booth in Hall C",
     "An $800 booth in Hall A",
     "A $500 booth in Hall B"
    ],
    "answer": 3,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "田中さんが申し込むブースを推測するクロス問題。",
    "s2": "園芸用品なのでBホール、入口近くは不要なので500ドル（文書1）。",
    "s3": "(D) が正解。",
    "point": "2つの条件（ホールと価格）を同時に満たす選択肢を選ぶ。片方だけ合う選択肢がひっかけ。"
   }
  ],
  "vocab": [
   [
    "appliance",
    "家電製品"
   ],
   [
    "appropriate",
    "ふさわしい"
   ],
   [
    "keep costs down",
    "費用を抑える"
   ]
  ]
 },
 {
  "id": "P022",
  "kind": "practice",
  "title": "求人広告と応募",
  "level": 3,
  "targetSec": 210,
  "passages": [
   {
    "label": "Job advertisement",
    "title": "Part-Time Receptionist Wanted",
    "paras": [
     "Clearview Dental Clinic is looking for a part-time receptionist to work Monday, Wednesday, and Friday mornings.",
     "Applicants should have at least one year of customer service experience. Knowledge of Spanish is a plus. Send your résumé to jobs@clearviewdental.com."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "jobs@clearviewdental.com"
     ],
     [
      "From",
      "Tomás Silva"
     ],
     [
      "Date",
      "February 8"
     ],
     [
      "Subject",
      "Receptionist position"
     ]
    ],
    "paras": [
     "Dear Hiring Manager,",
     "I am writing to apply for the receptionist position. I worked at a hotel front desk for three years and speak both English and Spanish. I am available on weekday mornings. My résumé is attached.",
     "Tomás Silva"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is required of applicants?",
    "choices": [
     "A dental license",
     "Knowledge of Spanish",
     "A university degree",
     "Customer service experience"
    ],
    "answer": 3,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "応募者に必須の条件を問う問題。",
    "s2": "should have at least one year of customer service experience とある。スペイン語は a plus（あれば有利）。",
    "s3": "(D) が正解。",
    "point": "文書1だけで解ける。required と a plus（尚可）の区別がポイント。"
   },
   {
    "q": "Where did Mr. Silva work before?",
    "choices": [
     "At a dental clinic",
     "At a school",
     "At a hotel",
     "At a bank"
    ],
    "answer": 2,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "シルヴァさんの以前の職場を問う問題。",
    "s2": "I worked at a hotel front desk とある。",
    "s3": "(C) が正解。",
    "point": "文書2だけで解ける。"
   },
   {
    "q": "Why is Mr. Silva likely a strong candidate?",
    "choices": [
     "He has worked at a dental clinic.",
     "He can work on weekends.",
     "He has more experience than required and speaks Spanish.",
     "He was recommended by a clinic employee."
    ],
    "answer": 2,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "シルヴァさんが有力な候補である理由を問うクロス問題。",
    "s2": "必要は1年以上→彼は3年。スペイン語は尚可→彼は話せる（文書1と文書2）。",
    "s3": "(C) が正解。",
    "point": "求人の条件（文書1）と応募者の資格（文書2）を1つずつ照らし合わせる。求人と応募は定番の組み合わせ。"
   }
  ],
  "vocab": [
   [
    "applicant",
    "応募者"
   ],
   [
    "a plus",
    "有利な点"
   ],
   [
    "available",
    "都合がつく"
   ]
  ]
 },
 {
  "id": "P023",
  "kind": "practice",
  "title": "家電の保証",
  "level": 3,
  "targetSec": 210,
  "passages": [
   {
    "label": "Warranty card",
    "title": "Zenith Appliances Limited Warranty",
    "paras": [
     "Your Zenith vacuum cleaner is covered for two years from the date of purchase. The warranty covers repairs for defects in materials and workmanship.",
     "The warranty does not cover damage caused by accidents or misuse. To make a claim, please keep your original receipt."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Zenith Customer Support"
     ],
     [
      "From",
      "Grace Holm"
     ],
     [
      "Date",
      "May 20"
     ],
     [
      "Subject",
      "Vacuum not working"
     ]
    ],
    "paras": [
     "Hello,",
     "I bought a Zenith vacuum cleaner about 18 months ago. Last week, the motor suddenly stopped working during normal use. I still have the receipt. Can it be repaired?",
     "Grace Holm"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is NOT covered by the warranty?",
    "choices": [
     "Defects in materials",
     "Problems in workmanship",
     "Damage from accidents",
     "Repairs within two years"
    ],
    "answer": 2,
    "step": 0,
    "qtype": "NOT",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "保証の対象外のものを問う NOT 問題。",
    "s2": "does not cover damage caused by accidents とある。",
    "s3": "(C) が正解。",
    "point": "文書1だけで解ける。NOT 問題は本文と1つずつ照合する。"
   },
   {
    "q": "What does Ms. Holm say about the vacuum cleaner?",
    "choices": [
     "It stopped working suddenly.",
     "It was a gift.",
     "She dropped it.",
     "She bought it last week."
    ],
    "answer": 0,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "ホルムさんが掃除機について述べていることを問う問題。",
    "s2": "the motor suddenly stopped working とある。last week は故障した時期。",
    "s3": "(A) が正解。",
    "point": "文書2だけで解ける。時を表す語句がどの出来事に付くかに注意。"
   },
   {
    "q": "What will most likely happen to Ms. Holm's vacuum cleaner?",
    "choices": [
     "It will not be repaired because the warranty expired.",
     "She will have to buy a new one.",
     "She will need to find her receipt first.",
     "It will be repaired under the warranty."
    ],
    "answer": 3,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "掃除機がどうなるかを推測するクロス問題。",
    "s2": "購入18か月で2年以内、通常使用中の故障（誤用ではない）、領収書あり（文書2）→ 保証条件をすべて満たす（文書1）。",
    "s3": "(D) が正解。",
    "point": "保証の3条件（期間・原因・領収書）をすべて確認する。条件の多い文書はメモを取りながら読む。"
   }
  ],
  "vocab": [
   [
    "warranty",
    "保証"
   ],
   [
    "defect",
    "欠陥"
   ],
   [
    "misuse",
    "誤った使用"
   ]
  ]
 },
 {
  "id": "P024",
  "kind": "practice",
  "title": "社員旅行の投票",
  "level": 3,
  "targetSec": 210,
  "passages": [
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "All Staff"
     ],
     [
      "From",
      "Lena Fischer"
     ],
     [
      "Date",
      "June 1"
     ],
     [
      "Subject",
      "Company trip vote"
     ]
    ],
    "paras": [
     "Hello everyone,",
     "This year's company trip will be either a mountain hiking trip or a city tour. Please vote by June 10 using the link below.",
     "The trip will take place on the last weekend of August. Employees may bring one family member.",
     "Lena Fischer"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "All Staff"
     ],
     [
      "From",
      "Lena Fischer"
     ],
     [
      "Date",
      "June 12"
     ],
     [
      "Subject",
      "Vote results"
     ]
    ],
    "paras": [
     "Hello everyone,",
     "Thank you for voting. Sixty-two people chose the option that does not involve walking in the mountains, compared with 38 for the other one. I will send details next week.",
     "Lena Fischer"
    ]
   }
  ],
  "questions": [
   {
    "q": "What are employees allowed to do?",
    "choices": [
     "Choose their own dates",
     "Skip the vote",
     "Bring a family member",
     "Invite a client"
    ],
    "answer": 2,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "社員に許されていることを問う問題。",
    "s2": "Employees may bring one family member とある。",
    "s3": "(C) が正解。",
    "point": "文書1だけで解ける。may は許可。"
   },
   {
    "q": "How many people voted in total?",
    "choices": [
     "38",
     "62",
     "24",
     "100"
    ],
    "answer": 3,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "投票者の総数を問う問題。",
    "s2": "62人と38人で合計100人。",
    "s3": "(D) が正解。",
    "point": "文書2だけで解ける。足し算が必要な数字問題。"
   },
   {
    "q": "What kind of trip will employees most likely take?",
    "choices": [
     "A city tour",
     "A mountain hiking trip",
     "A beach trip",
     "A trip abroad"
    ],
    "answer": 0,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "どの旅行になるかを推測するクロス問題。",
    "s2": "山を歩かない方が多数（文書2）。選択肢はハイキングと街の観光（文書1）なので、街の観光ツアー。",
    "s3": "(A) が正解。",
    "point": "文書2は答えを直接言わず遠回しに表現している。文書1の選択肢と照らし合わせて特定する。"
   }
  ],
  "vocab": [
   [
    "vote",
    "投票する"
   ],
   [
    "take place",
    "行われる"
   ],
   [
    "involve",
    "伴う、含む"
   ]
  ]
 },
 {
  "id": "P025",
  "kind": "practice",
  "title": "新しいコピー機の使い方",
  "level": 3,
  "targetSec": 210,
  "passages": [
   {
    "label": "Memo",
    "title": "New Copiers on Each Floor",
    "paras": [
     "New copiers were installed on every floor this week. To use them, employees must scan their ID cards.",
     "Color printing is limited to the copier on the fifth floor, next to the Marketing Department. Please report paper jams to the IT help desk at extension 220."
    ]
   },
   {
    "label": "Online chat",
    "paras": [
     "Raj Kapoor (3:02 P.M.): I'm on the second floor. Do you know how to print in color with the new copier? I need ten color copies of a brochure for a client.",
     "Kim Larsen (3:05 P.M.): I don't think you can do it from there."
    ]
   }
  ],
  "questions": [
   {
    "q": "What must employees do to use the new copiers?",
    "choices": [
     "Enter a password",
     "Call the help desk",
     "Sign a form",
     "Scan an ID card"
    ],
    "answer": 3,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "新しいコピー機の使い方を問う問題。",
    "s2": "employees must scan their ID cards とある。",
    "s3": "(D) が正解。",
    "point": "文書1だけで解ける。must の文はルールの中心。"
   },
   {
    "q": "What does Mr. Kapoor need?",
    "choices": [
     "A new ID card",
     "Help with a paper jam",
     "Color copies of a brochure",
     "A meeting room"
    ],
    "answer": 2,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "カプールさんが必要なものを問う問題。",
    "s2": "I need ten color copies of a brochure とある。",
    "s3": "(C) が正解。",
    "point": "文書2だけで解ける。"
   },
   {
    "q": "Why does Ms. Larsen say, \"I don't think you can do it from there\"?",
    "choices": [
     "The second-floor copier is broken.",
     "Mr. Kapoor does not have an ID card.",
     "The copiers have not been installed yet.",
     "Color printing is available only on another floor."
    ],
    "answer": 3,
    "step": 2,
    "qtype": "intention",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "発言の意図を問うクロス問題。",
    "s2": "カプールさんは2階にいる（文書2）。カラー印刷は5階のコピー機だけ（文書1）。",
    "s3": "(D) が正解。",
    "point": "意図問題は、発言の there が何を指すかを確認する。根拠はもう一方の文書にあることが多い。"
   }
  ],
  "vocab": [
   [
    "install",
    "設置する"
   ],
   [
    "paper jam",
    "紙詰まり"
   ],
   [
    "extension",
    "内線"
   ]
  ]
 },
 {
  "id": "P026",
  "kind": "practice",
  "title": "会員の更新",
  "level": 3,
  "targetSec": 210,
  "passages": [
   {
    "label": "Letter",
    "title": "Membership Renewal Notice",
    "paras": [
     "Dear Member, your membership in the City Art Museum will expire on September 30. Renew before that date to keep enjoying free admission and a 10 percent discount at the gift shop.",
     "Members who renew for two years instead of one will receive a free museum tote bag."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "City Art Museum"
     ],
     [
      "From",
      "Victor Huang"
     ],
     [
      "Date",
      "September 15"
     ],
     [
      "Subject",
      "Membership"
     ]
    ],
    "paras": [
     "Hello,",
     "I received the renewal notice. I visit the museum often, so I'd like to renew for two years. Also, I'm planning to buy several art books at the gift shop next month.",
     "Victor Huang"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is a benefit of museum membership?",
    "choices": [
     "Free entry to the museum",
     "Free parking",
     "Private tours",
     "Free art books"
    ],
    "answer": 0,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "会員特典を問う問題。",
    "s2": "free admission とある。",
    "s3": "(A) が正解。",
    "point": "文書1だけで解ける。admission → entry の言い換え。"
   },
   {
    "q": "What does Mr. Huang plan to do next month?",
    "choices": [
     "Buy some books",
     "Visit another museum",
     "Cancel his membership",
     "Take an art class"
    ],
    "answer": 0,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "来月の予定を問う問題。",
    "s2": "I'm planning to buy several art books とある。",
    "s3": "(A) が正解。",
    "point": "文書2だけで解ける。"
   },
   {
    "q": "What will Mr. Huang most likely receive?",
    "choices": [
     "A tote bag only",
     "A tote bag and a discount on his books",
     "Free art books",
     "A refund on his membership"
    ],
    "answer": 1,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "ファンさんが受け取るものを推測するクロス問題。",
    "s2": "2年更新→トートバッグ、期限前の更新→ギフトショップ10%割引（文書1）。来月本を買う（文書2）。",
    "s3": "(B) が正解。",
    "point": "文書2の2つの行動を、文書1の2つの特典にそれぞれ結びつける。"
   }
  ],
  "vocab": [
   [
    "expire",
    "期限が切れる"
   ],
   [
    "renew",
    "更新する"
   ],
   [
    "admission",
    "入場"
   ]
  ]
 },
 {
  "id": "P027",
  "kind": "practice",
  "title": "引っ越し業者の見積もり",
  "level": 3,
  "targetSec": 210,
  "passages": [
   {
    "label": "Web page",
    "title": "Swift Movers: Pricing",
    "paras": [
     "Local moves (within 50 km): $90 per hour for a truck and two movers. Long-distance moves: please request a free estimate.",
     "Packing service is available for an extra $150. Moves on weekends cost 15 percent more."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Swift Movers"
     ],
     [
      "From",
      "Paula Novak"
     ],
     [
      "Date",
      "March 3"
     ],
     [
      "Subject",
      "Moving estimate"
     ]
    ],
    "paras": [
     "Hello,",
     "I'm moving from Springfield to Lakeview, which is about 200 km away, on Saturday, March 25. I'd like you to pack everything for me since I'll be busy at work. Please send me an estimate.",
     "Paula Novak"
    ]
   }
  ],
  "questions": [
   {
    "q": "What is included in the hourly rate for local moves?",
    "choices": [
     "Packing materials",
     "Insurance",
     "Storage",
     "A truck and two workers"
    ],
    "answer": 3,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "近距離の時間料金に含まれるものを問う問題。",
    "s2": "$90 per hour for a truck and two movers とある。",
    "s3": "(D) が正解。",
    "point": "文書1だけで解ける。movers → workers の言い換え。"
   },
   {
    "q": "Why does Ms. Novak want packing help?",
    "choices": [
     "She will be busy with her job.",
     "She has many fragile items.",
     "She is moving abroad.",
     "She injured her back."
    ],
    "answer": 0,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "荷造りを頼む理由を問う問題。",
    "s2": "since I'll be busy at work とある。",
    "s3": "(A) が正解。",
    "point": "文書2だけで解ける。since は理由を表す。"
   },
   {
    "q": "What is indicated about Ms. Novak's move?",
    "choices": [
     "It will cost more because it is on a weekend.",
     "It will be charged at $90 per hour.",
     "It does not require an estimate.",
     "It is a local move."
    ],
    "answer": 0,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "ノヴァクさんの引っ越しについてわかることを問うクロス問題。",
    "s2": "土曜日の引っ越し（文書2）→ 週末は15%高い（文書1）。200kmなので長距離で、時間料金ではなく見積もりが必要。",
    "s3": "(A) が正解。",
    "point": "距離・曜日・サービスの3点を文書1の料金ルールに当てはめる。"
   }
  ],
  "vocab": [
   [
    "estimate",
    "見積もり"
   ],
   [
    "local",
    "近距離の、地元の"
   ],
   [
    "pack",
    "荷造りする"
   ]
  ]
 },
 {
  "id": "P028",
  "kind": "practice",
  "title": "社内報の記事",
  "level": 3,
  "targetSec": 210,
  "passages": [
   {
    "label": "Newsletter article",
    "title": "Employee of the Month: Fatima Noor",
    "paras": [
     "Fatima Noor from the Customer Support team has been named Employee of the Month. Last month, she created a new online guide that helps customers solve common problems on their own.",
     "Since the guide was introduced, the number of support calls has fallen by 30 percent. Ms. Noor joined the company four years ago."
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "Fatima Noor"
     ],
     [
      "From",
      "Daniel Brooks"
     ],
     [
      "Date",
      "July 5"
     ],
     [
      "Subject",
      "Congratulations"
     ]
    ],
    "paras": [
     "Hi Fatima,",
     "Congratulations on your award! My team in the Sales Department has been sharing your guide with new clients, and they love it. Could you give a short talk about it at our team meeting next Tuesday?",
     "Daniel Brooks"
    ]
   }
  ],
  "questions": [
   {
    "q": "What has happened since the guide was introduced?",
    "choices": [
     "More staff have been hired.",
     "Fewer customers have called for support.",
     "Sales have increased by 30 percent.",
     "Ms. Noor has changed departments."
    ],
    "answer": 1,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "ガイド導入後の変化を問う問題。",
    "s2": "the number of support calls has fallen by 30 percent とある。",
    "s3": "(B) が正解。",
    "point": "文書1だけで解ける。fallen → fewer の言い換え。30 percent を売上と結びつけたひっかけに注意。"
   },
   {
    "q": "What does Mr. Brooks ask Ms. Noor to do?",
    "choices": [
     "Speak at a meeting",
     "Write a new guide",
     "Join the Sales Department",
     "Call a client"
    ],
    "answer": 0,
    "step": 1,
    "qtype": "request",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "ブルックスさんの依頼を問う問題。",
    "s2": "Could you give a short talk ... at our team meeting とある。",
    "s3": "(A) が正解。",
    "point": "文書2だけで解ける。Could you ... が依頼の目印。"
   },
   {
    "q": "What will Ms. Noor most likely talk about next Tuesday?",
    "choices": [
     "How to win an award",
     "Sales techniques for new clients",
     "An online guide that helps customers solve problems",
     "Her first four years at the company"
    ],
    "answer": 2,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "ヌールさんの話の内容を推測するクロス問題。",
    "s2": "文書2で your guide について話してほしいと依頼。文書1でそのガイドの内容がわかる。",
    "s3": "(C) が正解。",
    "point": "文書2の it / your guide が具体的に何かを文書1で確認する。"
   }
  ],
  "vocab": [
   [
    "be named",
    "〜に選ばれる"
   ],
   [
    "introduce",
    "導入する"
   ],
   [
    "fall",
    "減る"
   ]
  ]
 },
 {
  "id": "P029",
  "kind": "practice",
  "title": "イベント会場の変更",
  "level": 3,
  "targetSec": 210,
  "passages": [
   {
    "label": "Flyer",
    "title": "Summer Jazz Night",
    "paras": [
     "Enjoy live jazz at Elm Street Park on Friday, July 21, from 7:00 to 9:30 P.M. Admission is free.",
     "In case of rain, the concert will be moved to the Elm Street Community Center. Seating there is limited to 200 people, so please arrive early."
    ]
   },
   {
    "label": "Text message",
    "paras": [
     "Hi Ben, it's Carla. The weather forecast says heavy rain all day Friday. Let's meet at 6:15 instead of 6:45 so we can get seats. I'll wait for you at the front door."
    ]
   }
  ],
  "questions": [
   {
    "q": "What is mentioned about the concert?",
    "choices": [
     "It is free to attend.",
     "It requires a ticket.",
     "It lasts all day.",
     "It is held every Friday."
    ],
    "answer": 0,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "コンサートについて述べられていることを問う問題。",
    "s2": "Admission is free とある。",
    "s3": "(A) が正解。",
    "point": "文書1だけで解ける。"
   },
   {
    "q": "Why does Carla want to meet earlier?",
    "choices": [
     "To get seats",
     "To buy tickets",
     "To eat dinner first",
     "To avoid traffic"
    ],
    "answer": 0,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "早く会いたい理由を問う問題。",
    "s2": "so we can get seats とある。",
    "s3": "(A) が正解。",
    "point": "文書2だけで解ける。so (that) は目的。"
   },
   {
    "q": "Where will Carla most likely wait for Ben?",
    "choices": [
     "At the community center",
     "At Elm Street Park",
     "At Ben's house",
     "At a train station"
    ],
    "answer": 0,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "カーラが待つ場所を推測するクロス問題。",
    "s2": "大雨の予報（文書2）→ 雨天時はコミュニティセンター（文書1）。front door はセンターの正面玄関。",
    "s3": "(A) が正解。",
    "point": "文書2は場所の名前を言っていない。文書1の条件（雨天時）から場所を特定する。"
   }
  ],
  "vocab": [
   [
    "in case of",
    "〜の場合は"
   ],
   [
    "forecast",
    "予報"
   ],
   [
    "seating",
    "座席"
   ]
  ]
 },
 {
  "id": "P030",
  "kind": "practice",
  "title": "ソフトウェアの更新",
  "level": 3,
  "targetSec": 210,
  "passages": [
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "All Employees"
     ],
     [
      "From",
      "IT Department"
     ],
     [
      "Date",
      "October 2"
     ],
     [
      "Subject",
      "Software update"
     ]
    ],
    "paras": [
     "Dear staff,",
     "On Saturday, October 7, we will update the accounting software. The system will be unavailable from 8:00 A.M. to 6:00 P.M. that day.",
     "After the update, all users will need to set a new password when they first log in. Passwords must have at least 10 characters.",
     "IT Department"
    ]
   },
   {
    "label": "E-mail",
    "head": [
     [
      "To",
      "IT Department"
     ],
     [
      "From",
      "Yuki Sato"
     ],
     [
      "Date",
      "October 9"
     ],
     [
      "Subject",
      "Login problem"
     ]
    ],
    "paras": [
     "Hello,",
     "I tried to log in to the accounting software this morning, but my old password did not work. I created a new one with eight characters, but it was rejected. What should I do?",
     "Yuki Sato"
    ]
   }
  ],
  "questions": [
   {
    "q": "What will happen on October 7?",
    "choices": [
     "New computers will be delivered.",
     "A training session will be held.",
     "The office will close early.",
     "The software will be updated."
    ],
    "answer": 3,
    "step": 0,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     0
    ],
    "s1": "10月7日の出来事を問う問題。",
    "s2": "On Saturday, October 7, we will update the accounting software とある。",
    "s3": "(D) が正解。",
    "point": "文書1だけで解ける。"
   },
   {
    "q": "What problem does Ms. Sato describe?",
    "choices": [
     "Her new password was not accepted.",
     "She forgot her user name.",
     "Her computer would not start.",
     "The software was deleted."
    ],
    "answer": 0,
    "step": 1,
    "qtype": "detail",
    "cross": false,
    "evidence": [
     1
    ],
    "s1": "佐藤さんの問題を問う問題。",
    "s2": "it was rejected とある。",
    "s3": "(A) が正解。",
    "point": "文書2だけで解ける。rejected → not accepted の言い換え。"
   },
   {
    "q": "What should Ms. Sato most likely do?",
    "choices": [
     "Wait until the system is available",
     "Use her old password again",
     "Create a longer password",
     "Contact the accounting manager"
    ],
    "answer": 2,
    "step": 2,
    "qtype": "inference",
    "cross": true,
    "evidence": [
     0,
     1
    ],
    "s1": "佐藤さんがすべきことを推測するクロス問題。",
    "s2": "8文字で拒否された（文書2）。パスワードは10文字以上が必要（文書1）。",
    "s3": "(C) が正解。",
    "point": "不具合の原因を、もう一方の文書のルールから見つける。数字の比較がカギ。"
   }
  ],
  "vocab": [
   [
    "unavailable",
    "利用できない"
   ],
   [
    "character",
    "文字"
   ],
   [
    "reject",
    "拒否する"
   ]
  ]
 }
];
