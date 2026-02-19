/**
 * KJV verses aligned with the Holy Spirit sermon content.
 * Korean (흠정역 한글성경전서) column is provided for parallel display;
 * fill from 흠정역 한글성경전서 as needed.
 */

export interface VerseRow {
  ref: string;
  kjv: string;
  krv: string; // 흠정역 한글성경전서
}

export interface Category {
  id: string;
  title: string;
  titleKo: string;
  verses: VerseRow[];
}

export const categories: Category[] = [
  {
    id: "faith-double-minded",
    title: "Faith and single-mindedness (two minds)",
    titleKo: "믿음과 한 마음 (두 마음 품지 말라)",
    verses: [
      {
        ref: "James 1:6",
        kjv: "But let him ask in faith, nothing wavering. For he that wavereth is like a wave of the sea driven with the wind and tossed.",
        krv: "오직 믿음으로 구하고 조금도 의심하지 말라 의심하는 자는 바람에 밀려 흔들리는 바다 물결과 같으니라",
      },
      {
        ref: "James 1:7",
        kjv: "For let not that man think that he shall receive any thing of the Lord.",
        krv: "이런 사람은 무엇이든지 주께 받을 줄로 생각하지 말라",
      },
      {
        ref: "James 1:8",
        kjv: "A double minded man is unstable in all his ways.",
        krv: "두 마음을 품은 사람은 그 모든 행실에 정함이 없느니라",
      },
      {
        ref: "James 4:8",
        kjv: "Draw nigh to God, and he will draw nigh to you. Cleanse your hands, ye sinners; and purify your hearts, ye double minded.",
        krv: "하나님께 가까이 하라 그리하면 너희에게 가까이 하시리라 죄인들아 손을 깨끗이 하라 두 마음을 품은 자들아 마음을 성결하게 하라",
      },
    ],
  },
  {
    id: "psalm-35-persecution",
    title: "Prayer in persecution (Psalm 35)",
    titleKo: "핍박 중의 기도 (시편 35편)",
    verses: [
      {
        ref: "Psalm 35:1",
        kjv: "Plead my cause, O LORD, with them that strive with me: fight against them that fight against me.",
        krv: "여호와여 나와 다투는 자와 다투시며 나와 싸우는 자와 싸우소서",
      },
      {
        ref: "Psalm 35:4",
        kjv: "Let them be confounded and put to shame that seek after my soul: let them be turned back and brought to confusion that devise my hurt.",
        krv: "내 생명을 찾는 자로 부끄러워 수치를 당하게 하시며 나의 해를 꾀하는 자로 물리쳐 욕을 당하게 하소서",
      },
      {
        ref: "Psalm 35:26",
        kjv: "Let them be ashamed and brought to confusion together that rejoice at mine hurt: let them be clothed with shame and dishonour that magnify themselves against me.",
        krv: "나의 재앙을 기뻐하는 자로 함께 부끄러워 수치를 당하게 하시며 나를 대적하여 스스로 큰 체하는 자로 수치와 욕을 입게 하소서",
      },
      {
        ref: "Psalm 35:27",
        kjv: "Let them shout for joy, and be glad, that favour my righteous cause: yea, let them say continually, Let the LORD be magnified, which hath pleasure in the prosperity of his servant.",
        krv: "나의 의를 기뻐하며 나를 위하여 기쁨으로 외치는 자로 말하게 하시되 그 종의 형통을 기뻐하시는 여호와를 크시다 할지어다 하게 하소서",
      },
    ],
  },
  {
    id: "holy-spirit-from-father",
    title: "Holy Spirit: from the Father",
    titleKo: "성령: 아버지로부터 나오심",
    verses: [
      {
        ref: "John 15:26",
        kjv: "But when the Comforter is come, whom I will send unto you from the Father, even the Spirit of truth, which proceedeth from the Father, he shall testify of me:",
        krv: "내가 아버지께로서 너희에게 보낼 보혜사 곧 아버지께로부터 나오시는 진리의 성령이 오시면 그가 나를 증거하시리라",
      },
      {
        ref: "John 14:26",
        kjv: "But the Comforter, which is the Holy Ghost, whom the Father will send in my name, he shall teach you all things, and bring all things to your remembrance, whatsoever I have said unto you.",
        krv: "보혜사 곧 아버지께서 내 이름으로 보내실 성령 그가 너희에게 모든 것을 가르치시고 내가 너희에게 말한 모든 것을 생각나게 하시리라",
      },
      {
        ref: "Isaiah 42:1",
        kjv: "Behold my servant, whom I uphold; mine elect, in whom my soul delighteth; I have put my spirit upon him: he shall bring forth judgment to the Gentiles.",
        krv: "내가 붙드는 나의 종, 내 마음에 기뻐하는 나의 택한 자를 보라 내가 나의 신을 그에게 두었은즉 그가 이방에 공의를 베풀리니",
      },
      {
        ref: "Acts 2:33",
        kjv: "Therefore being by the right hand of God exalted, and having received of the Father the promise of the Holy Ghost, he hath shed forth this, which ye now see and hear.",
        krv: "하나님의 오른손으로 높이신 그가 아버지께서 약속하신 성령을 받아서 너희가 보고 듣는 이것을 부어 주셨느니라",
      },
      {
        ref: "2 Peter 1:21",
        kjv: "For the prophecy came not in old time by the will of man: but holy men of God spake as they were moved by the Holy Ghost.",
        krv: "예언은 언제든지 사람의 뜻으로 낸 것이 아니요 오직 하나님의 사람들이 성령의 감동하심을 받아 말한 것임이니라",
      },
    ],
  },
  {
    id: "spirit-soul-body",
    title: "Spirit, soul, and body",
    titleKo: "영과 혼과 몸",
    verses: [
      {
        ref: "1 Thessalonians 5:23",
        kjv: "And the very God of peace sanctify you wholly; and I pray God your whole spirit and soul and body be preserved blameless unto the coming of our Lord Jesus Christ.",
        krv: "평강의 하나님이 친히 너희를 온전히 거룩하게 하시고 또 너희의 온 영과 혼과 몸이 우리 주 예수 그리스도 강림하실 때에 흠 없게 보전되기를 원하노라",
      },
      {
        ref: "Hebrews 4:12",
        kjv: "For the word of God is quick, and powerful, and sharper than any twoedged sword, piercing even to the dividing asunder of soul and spirit, and of the joints and marrow, and is a discerner of the thoughts and intents of the heart.",
        krv: "하나님의 말씀은 살았고 활력이 있어 좌우에 날선 어떤 검보다도 예리하여 혼과 영과 및 관절과 골수를 찔러 나누며 또 마음의 생각과 뜻을 판단하나니",
      },
      {
        ref: "Ecclesiastes 3:21",
        kjv: "Who knoweth the spirit of man that goeth upward, and the spirit of the beast that goeth downward to the earth?",
        krv: "사람의 영이 위로 올라가고 짐승의 영이 아래 땅으로 내려가는 것을 누가 알겠느냐",
      },
      {
        ref: "Genesis 2:7",
        kjv: "And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul.",
        krv: "여호와 하나님이 흙으로 사람을 지으시고 생기를 그 코에 불어넣으시니 사람이 생령이 되니라",
      },
    ],
  },
  {
    id: "creation-godhead",
    title: "God known through creation",
    titleKo: "창조로 알려지신 하나님",
    verses: [
      {
        ref: "Romans 1:20",
        kjv: "For the invisible things of him from the creation of the world are clearly seen, being understood by the things that are made, even his eternal power and Godhead; so that they are without excuse:",
        krv: "창세로부터 그의 보이지 아니하는 것들 곧 그의 영원하신 능력과 신성이 그가 만드신 만물에 분명히 보여 알게 되나니 그러므로 그들이 핑계하지 못할지니라",
      },
    ],
  },
  {
    id: "inner-man-flesh",
    title: "Inner man, flesh, and law of sin",
    titleKo: "속사람과 육신과 죄의 법",
    verses: [
      {
        ref: "Romans 7:14",
        kjv: "For we know that the law is spiritual: but I am carnal, sold under sin.",
        krv: "우리가 알거니와 율법은 신령한 것이로되 나는 육신에 속하여 죄 아래 팔렸도다",
      },
      {
        ref: "Romans 7:18",
        kjv: "For I know that in me (that is, in my flesh,) dwelleth no good thing: for to will is present with me; but how to perform that which is good I find not.",
        krv: "내 속 곧 내 육신에 선한 것이 거하지 아니하는 줄을 아나니 원함은 내게 있으나 선을 행하는 것은 없음이로다",
      },
      {
        ref: "Romans 7:22",
        kjv: "For I delight in the law of God after the inward man:",
        krv: "내 속사람으로는 하나님의 법을 즐거워하되",
      },
      {
        ref: "Romans 7:23",
        kjv: "But I see another law in my members, warring against the law of my mind, and bringing me into captivity to the law of sin which is in my members.",
        krv: "내 지체 속에서 다른 법이 내 마음의 법과 싸워 내 지체 속에 있는 죄의 법으로 나를 사로잡는 것을 보는도다",
      },
      {
        ref: "Romans 7:24",
        kjv: "O wretched man that I am! who shall deliver me from the body of this death?",
        krv: "오호라 나는 비참한 사람이로다 이 사망의 몸에서 누가 나를 건져내랴",
      },
      {
        ref: "Romans 7:25",
        kjv: "I thank God through Jesus Christ our Lord. So then with the mind I myself serve the law of God; but with the flesh the law of sin.",
        krv: "감사하리로다 하나님께서 예수 그리스도 우리 주로 말미암아 나를 구원하시는도다 그런즉 내 자신이 마음으로는 하나님의 법을, 육신으로는 죄의 법을 섬기니라",
      },
      {
        ref: "Galatians 5:16",
        kjv: "This I say then, Walk in the Spirit, and ye shall not fulfil the lust of the flesh.",
        krv: "내가 이르노니 너희는 성령을 따라 행하라 그리하면 육체의 욕심을 이루지 아니하리라",
      },
      {
        ref: "Galatians 5:17",
        kjv: "For the flesh lusteth against the Spirit, and the Spirit against the flesh: and these are contrary the one to the other: so that ye cannot do the things that ye would.",
        krv: "육체의 소욕은 성령을 거스르고 성령의 소욕은 육체를 거스르나니 이 둘이 서로 대적하여 너희의 원하는 것을 하지 못하게 하려 함이니라",
      },
    ],
  },
  {
    id: "adam-eden-fall-curse",
    title: "Adam, Eden, fall, and curse",
    titleKo: "아담, 에덴, 타락과 저주",
    verses: [
      {
        ref: "Genesis 1:26",
        kjv: "And God said, Let us make man in our image, after our likeness: and let them have dominion over the fish of the sea, and over the fowl of the air, and over the cattle, and over all the earth, and over every creeping thing that creepeth upon the earth.",
        krv: "하나님이 가라사대 우리의 형상을 따라 우리의 모양대로 우리가 사람을 만들고 그로 바다의 고기와 공중의 새와 육축과 온 땅과 땅에 기는 모든 것을 다스리게 하자 하시고",
      },
      {
        ref: "Genesis 2:9",
        kjv: "And out of the ground made the LORD God to grow every tree that is pleasant to the sight, and good for food; the tree of life also in the midst of the garden, and the tree of knowledge of good and evil.",
        krv: "여호와 하나님이 그 땅에서 보기에 아름답고 먹기에 좋은 나무가 나게 하시니 동산 가운데에는 생명 나무와 선악을 알게 하는 나무도 있더라",
      },
      {
        ref: "Genesis 2:16",
        kjv: "And the LORD God commanded the man, saying, Of every tree of the garden thou mayest freely eat:",
        krv: "여호와 하나님이 그 사람에게 명하여 가라사대 동산 각종 나무의 실과는 네가 임의로 먹되",
      },
      {
        ref: "Genesis 2:17",
        kjv: "But of the tree of the knowledge of good and evil, thou shalt not eat of it: for in the day that thou eatest thereof thou shalt surely die.",
        krv: "선악을 알게 하는 나무의 실과는 먹지 말라 네가 먹는 날에는 정녕 죽으리라 하시니라",
      },
      {
        ref: "Genesis 2:24",
        kjv: "Therefore shall a man leave his father and his mother, and shall cleave unto his wife: and they shall be one flesh.",
        krv: "이러므로 남자가 부모를 떠나 그 아내와 연합하여 둘이 한 몸을 이룰지로다",
      },
      {
        ref: "Genesis 3:17",
        kjv: "And unto Adam he said, Because thou hast hearkened unto the voice of thy wife, and hast eaten of the tree, of which I commanded thee, saying, Thou shalt not eat of it: cursed is the ground for thy sake; in sorrow shalt thou eat of it all the days of thy life;",
        krv: "아담에게 이르시되 네가 네 아내의 말을 듣고 내가 네게 먹지 말라 한 나무의 실과를 먹었은즉 땅이 네로 인하여 저주를 받고 너는 평생에 수고하여야 그 소산을 먹으리라",
      },
      {
        ref: "Genesis 3:18",
        kjv: "Thorns also and thistles shall it bring forth to thee; and thou shalt eat the herb of the field;",
        krv: "땅이 네게 가시덤불과 엉겅퀴를 낼 것이며 네가 밭의 채소를 먹을 것이니라",
      },
      {
        ref: "Genesis 3:19",
        kjv: "In the sweat of thy face shalt thou eat bread, till thou return unto the ground; for out of it wast thou taken: for dust thou art, and unto dust shalt thou return.",
        krv: "네가 흙으로 돌아갈 때까지 얼굴에 땀을 흘려야 먹을 것을 먹으리니 네가 흙에서 취하였음이라 너는 흙이니 흙으로 돌아가리라",
      },
    ],
  },
  {
    id: "one-new-man-body",
    title: "One new man and body of Christ",
    titleKo: "한 새 사람과 그리스도의 몸",
    verses: [
      {
        ref: "Ephesians 2:14",
        kjv: "For he is our peace, who hath made both one, and hath broken down the middle wall of partition between us;",
        krv: "그는 우리의 화평이신지라 둘로 하나를 만드사 중간에 막힌 담을 허시고",
      },
      {
        ref: "Ephesians 2:15",
        kjv: "Having abolished in his flesh the enmity, even the law of commandments contained in ordinances; for to make in himself of twain one new man, so making peace;",
        krv: "원수 된 것 곧 의문에 속한 계명의 율법을 자기 육체로 폐하셨으니 이는 이 둘로 자기의 안에서 한 새 사람을 지어 화평하게 하시고",
      },
      {
        ref: "Ephesians 2:16",
        kjv: "And that he might reconcile both unto God in one body by the cross, having slain the enmity thereby:",
        krv: "또 십자가로 이 둘을 한 몸으로 하나님과 화목하게 하시려고 원수 된 것을 죽이시고",
      },
      {
        ref: "Romans 6:3",
        kjv: "Know ye not, that so many of us as were baptized into Jesus Christ were baptized into his death?",
        krv: "무릇 그리스도 예수께 베풀어진 세례를 받은 우리가 그의 죽으심과 함께 세례를 받은 줄을 알지 못하느냐",
      },
      {
        ref: "Romans 6:4",
        kjv: "Therefore we are buried with him by baptism into death: that like as Christ was raised up from the dead by the glory of the Father, even so we also should walk in newness of life.",
        krv: "그러므로 우리가 그의 죽으심과 함께 세례를 받음으로 그와 함께 장사되었나니 이는 아버지의 영광으로 말미암아 그리스도를 죽은 자 가운데서 살리심과 같이 우리로 또한 새 생명 가운데서 행하게 하려 함이라",
      },
      {
        ref: "Romans 6:5",
        kjv: "For if we have been planted together in the likeness of his death, we shall be also in the likeness of his resurrection:",
        krv: "만일 우리가 그의 죽으심과 같은 형으로 연합한 자가 되었으면 또한 그의 부활과 같은 형으로 연합한 자가 되리라",
      },
      {
        ref: "Romans 6:6",
        kjv: "Knowing this, that our old man is crucified with him, that the body of sin might be destroyed, that henceforth we should not serve sin.",
        krv: "우리가 알거니와 우리 옛 사람이 그와 함께 십자가에 못 박힌 것은 죄의 몸이 멸하여 다시는 우리가 죄에게 종 노릇하지 아니하려 함이니",
      },
      {
        ref: "Ephesians 5:30",
        kjv: "For we are members of his body, of his flesh, and of his bones.",
        krv: "우리가 그 지체들이기 때문이라",
      },
      {
        ref: "Ephesians 5:31",
        kjv: "For this cause shall a man leave his father and his mother, and shall be joined unto his wife, and they two shall be one flesh.",
        krv: "이를 인하여 남자가 부모를 떠나 그 아내와 연합하여 둘이 한 몸이 될지니라",
      },
      {
        ref: "Ephesians 5:32",
        kjv: "This is a great mystery: but I speak concerning Christ and the church.",
        krv: "이 비밀이 크도다 내가 그리스도와 교회에 대하여 말하노라",
      },
      {
        ref: "1 Corinthians 12:12",
        kjv: "For as the body is one, and hath many members, and all the members of that one body, being many, are one body: so also is Christ.",
        krv: "몸은 하나인데 많은 지체가 있고 몸의 지체가 많으나 한 몸임과 같이 그리스도도 그러하니라",
      },
      {
        ref: "1 Corinthians 12:13",
        kjv: "For by one Spirit are we all baptized into one body, whether we be Jews or Gentiles, whether we be bond or free; and have been all made to drink into one Spirit.",
        krv: "우리가 유대인이나 헬라인이나 종이나 자유인이나 다 한 성령으로 세례를 받아 한 몸이 되었고 또 다 한 성령을 마시게 하셨느니라",
      },
      {
        ref: "1 Corinthians 12:27",
        kjv: "Now ye are the body of Christ, and members in particular.",
        krv: "너희는 그리스도의 몸이요 지체의 각 부분이라",
      },
      {
        ref: "Colossians 1:18",
        kjv: "And he is the head of the body, the church: who is the beginning, the firstborn from the dead; that in all things he might have the preeminence.",
        krv: "그는 몸의 머리시라 교회의 머리시라 그가 근본이요 죽은 자 가운데서 먼저 나신 자니 이는 친히 만물의 첫째가 되려 하심이니라",
      },
    ],
  },
  {
    id: "resurrection-spirit",
    title: "Resurrection and Spirit raised Jesus",
    titleKo: "부활과 성령이 예수를 살리심",
    verses: [
      {
        ref: "Romans 8:9",
        kjv: "But ye are not in the flesh, but in the Spirit, if so be that the Spirit of God dwell in you. Now if any man have not the Spirit of Christ, he is none of his.",
        krv: "만약 하나님의 성령이 너희 안에 거하시면 너희가 육신에 있지 아니하고 영에 있는 자라 이제 그리스도의 영이 없는 자는 그리스도의 사람이 아니니라",
      },
      {
        ref: "Romans 8:10",
        kjv: "And if Christ be in you, the body is dead because of sin; but the Spirit is life because of righteousness.",
        krv: "그리스도가 너희 안에 계시면 몸은 죄로 인하여 죽은 것이나 영은 의로 인하여 생명이니라",
      },
      {
        ref: "Romans 8:11",
        kjv: "But if the Spirit of him that raised up Jesus from the dead dwell in you, he that raised up Christ from the dead shall also quicken your mortal bodies by his Spirit that dwelleth in you.",
        krv: "예수를 죽은 자 가운데서 살리신 이의 성령이 너희 안에 거하시면 그리스도 예수를 죽은 자 가운데서 살리신 이가 너희 안에 거하시는 그의 성령으로 말미암아 너희 죽을 몸도 살리시리라",
      },
      {
        ref: "John 20:22",
        kjv: "And when he had said this, he breathed on them, and saith unto them, Receive ye the Holy Ghost:",
        krv: "이 말씀을 하시고 그들에게 숨을 내쉬며 이르시되 성령을 받으라",
      },
      {
        ref: "1 Peter 3:18",
        kjv: "For Christ also hath once suffered for sins, the just for the unjust, that he might bring us to God, being put to death in the flesh, but quickened by the Spirit:",
        krv: "그리스도께서도 한 번 죄를 위하여 죽으사 의인으로서 불의한 자를 대신하셨으니 이는 우리를 하나님 앞으로 인도하려 하심이라 육체로는 죽임을 당하시고 영으로는 살리심을 받으셨으니",
      },
    ],
  },
  {
    id: "inheritance-son-psalm2",
    title: "Inheritance, Son, and decree (Psalm 2)",
    titleKo: "상속과 아들, 명령 (시편 2편)",
    verses: [
      {
        ref: "Psalm 2:7",
        kjv: "I will declare the decree: the LORD hath said unto me, Thou art my Son; this day have I begotten thee.",
        krv: "내가 영을 선포하리라 여호와께서 내게 이르시되 너는 내 아들이라 오늘 내가 너를 낳았도다",
      },
      {
        ref: "Acts 13:33",
        kjv: "God hath fulfilled the same unto us their children, in that he hath raised up Jesus again; as it is also written in the second psalm, Thou art my Son, this day have I begotten thee.",
        krv: "하나님이 예수를 살리심으로 말미암아 우리 자녀들에게 그 약속을 온전히 이루셨으니 시편 둘째 편에 기록한 것 같이 너는 내 아들이라 오늘 내가 너를 낳았도다 하셨으니",
      },
      {
        ref: "Hebrews 1:5",
        kjv: "For unto which of the angels said he at any time, Thou art my Son, this day have I begotten thee? And again, I will be to him a Father, and he shall be to me a Son?",
        krv: "어느 때에 천사들에게 이르시되 너는 내 아들이라 오늘 내가 너를 낳았노라 하셨고 또 다시 나는 그에게 아버지가 되고 그는 내게 아들이 되리라 하셨으니",
      },
      {
        ref: "Ephesians 1:4",
        kjv: "According as he hath chosen us in him before the foundation of the world, that we should be holy and without blame before him in love:",
        krv: "곧 창세 전에 그 안에서 우리를 택하사 우리로 사랑 안에서 그 앞에 거룩하고 흠이 없게 하시려고",
      },
      {
        ref: "Psalm 139:16",
        kjv: "Thine eyes did see my substance, yet being unperfect; and in thy book all my members were written, which in continuance were fashioned, when as yet there was none of them.",
        krv: "나의 형체가 숨겨지기 전에 내 모든 날이 주의 책에 기록되었었나이다 나에게 정해진 날이 하루도 없었사오나",
      },
    ],
  },
  {
    id: "fellowship-word-spirit",
    title: "Fellowship, Word and Spirit, life",
    titleKo: "교제, 말씀과 성령, 생명",
    verses: [
      {
        ref: "1 John 1:3",
        kjv: "That which we have seen and heard declare we unto you, that ye also may have fellowship with us: and truly our fellowship is with the Father, and with his Son Jesus Christ.",
        krv: "우리가 보고 들은 바를 너희에게 전함은 너희로 우리와 사귐이 있게 하려 함이니 우리의 사귐은 아버지와 그 아들 예수 그리스도와 함께 함이라",
      },
      {
        ref: "1 John 1:7",
        kjv: "But if we walk in the light, as he is in the light, we have fellowship one with another, and the blood of Jesus Christ his Son cleanseth us from all sin.",
        krv: "그가 빛 가운데 계신 것 같이 우리도 빛 가운데 행하면 우리가 서로 사귐이 있고 그 아들 예수의 피가 우리를 모든 죄에서 깨끗하게 하실 것이요",
      },
      {
        ref: "John 6:63",
        kjv: "It is the spirit that quickeneth; the flesh profiteth nothing: the words that I speak unto you, they are spirit, and they are life.",
        krv: "살리는 것은 영이니 육은 무익하니라 내가 너희에게 이른 말이 영이요 생명이니라",
      },
      {
        ref: "2 Timothy 3:16",
        kjv: "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness:",
        krv: "모든 성경은 하나님의 감동으로 된 것으로 교훈과 책망과 바르게 함과 의로 교육하기에 유익하니",
      },
      {
        ref: "Ephesians 1:17",
        kjv: "That the God of our Lord Jesus Christ, the Father of glory, may give unto you the spirit of wisdom and revelation in the knowledge of him:",
        krv: "우리 주 예수 그리스도의 하나님 영광의 아버지께서 지혜와 계시의 영을 너희에게 주사 하나님을 알게 하시고",
      },
      {
        ref: "Ephesians 1:18",
        kjv: "The eyes of your understanding being enlightened; that ye may know what is the hope of his calling, and what the riches of the glory of his inheritance in the saints,",
        krv: "그의 부르심의 소망이 무엇이며 성도 안에 있는 그 기업의 영광의 풍성이 무엇인지 알게 하시고",
      },
      {
        ref: "Romans 8:26",
        kjv: "Likewise the Spirit also helpeth our infirmities: for we know not what we should pray for as we ought: but the Spirit itself maketh intercession for us with groanings which cannot be uttered.",
        krv: "이와 같이 성령도 우리 연약함을 도우시나니 우리가 마땅히 빌 바를 알지 못하나 오직 성령이 말할 수 없는 탄식으로 우리를 위하여 친히 간구하시느니라",
      },
      {
        ref: "Romans 8:27",
        kjv: "And he that searcheth the hearts knoweth what is the mind of the Spirit, because he maketh intercession for the saints according to the will of God.",
        krv: "마음을 감찰하시는 이가 성령의 생각을 아시나니 이는 성령이 하나님의 뜻대로 성도를 위하여 간구하심이니라",
      },
      {
        ref: "1 Corinthians 2:10",
        kjv: "But God hath revealed them unto us by his Spirit: for the Spirit searcheth all things, yea, the deep things of God.",
        krv: "오직 하나님이 성령으로 이것을 우리에게 보이셨으니 성령은 모든 것 곧 하나님의 깊은 것까지도 통달하시느니라",
      },
      {
        ref: "1 Corinthians 2:12",
        kjv: "Now we have received, not the spirit of the world, but the spirit which is of God; that we might know the things that are freely given to us of God.",
        krv: "우리가 세상의 영을 받지 아니하고 오직 하나님께로 온 영을 받았으니 이는 우리로 하나님께서 우리에게 은혜로 주신 것들을 알게 하려 하심이라",
      },
      {
        ref: "Luke 12:11",
        kjv: "And when they bring you unto the synagogues, and unto magistrates, and powers, take ye no thought how or what thing ye shall answer, or what ye shall say:",
        krv: "사람이 너희를 회당과 관원과 권세 있는 자 앞에 끌어갈 때에 어떻게 또는 무엇으로 말하며 무엇으로 대답할 것을 염려하지 말라",
      },
      {
        ref: "Luke 12:12",
        kjv: "For the Holy Ghost shall teach you in the same hour what ye ought to say.",
        krv: "성령이 그 곧 그때에 너희에게 할 말을 가르치시리라 하시니라",
      },
    ],
  },
  {
    id: "new-heaven-earth",
    title: "New heaven and new earth",
    titleKo: "새 하늘과 새 땅",
    verses: [
      {
        ref: "2 Peter 3:13",
        kjv: "Nevertheless we, according to his promise, look for new heavens and a new earth, wherein dwelleth righteousness.",
        krv: "그의 약속대로 우리가 의의 거하는 바 새 하늘과 새 땅을 바라보도다",
      },
      {
        ref: "Revelation 21:1",
        kjv: "And I saw a new heaven and a new earth: for the first heaven and the first earth were passed away; and there was no more sea.",
        krv: "또 내가 새 하늘과 새 땅을 보니 처음 하늘과 처음 땅이 없어졌고 바다도 다시 있지 않더라",
      },
    ],
  },
  {
    id: "darkness-satan-deception",
    title: "Darkness and Satan's deception",
    titleKo: "어둠과 사탄의 미혹",
    verses: [
      {
        ref: "Ephesians 5:11",
        kjv: "And have no fellowship with the unfruitful works of darkness, but rather reprove them.",
        krv: "밝히지 못할 어둠의 일에 참예하지 말고 오직 도리어 책망하라",
      },
      {
        ref: "2 Corinthians 11:14",
        kjv: "And no marvel; for Satan himself is transformed into an angel of light.",
        krv: "이것이 이상할 것이 아니니 사단 자신도 빛의 천사로 가장하나니",
      },
      {
        ref: "Genesis 3:1",
        kjv: "Now the serpent was more subtil than any beast of the field which the LORD God had made. And he said unto the woman, Yea, hath God said, Ye shall not eat of every tree of the garden?",
        krv: "여호와 하나님의 지으신 들짐승 중에 뱀이 가장 간교하더라 뱀이 여자에게 이르되 하나님이 참으로 너희에게 동산 모든 나무의 실과를 먹지 말라 하시더냐",
      },
      {
        ref: "Genesis 3:4",
        kjv: "And the serpent said unto the woman, Ye shall not surely die:",
        krv: "뱀이 여자에게 이르되 너희가 결코 죽지 아니하리라",
      },
      {
        ref: "Genesis 3:5",
        kjv: "For God doth know that in the day ye eat thereof, then your eyes shall be opened, and ye shall be as gods, knowing good and evil.",
        krv: "너희가 그것을 먹는 날에는 너희 눈이 밝아져 하나님과 같이 되어 선악을 알 줄을 하나님이 아심이니라",
      },
    ],
  },
  {
    id: "redemption-blood",
    title: "Redemption and blood",
    titleKo: "구속과 피",
    verses: [
      {
        ref: "Ephesians 1:7",
        kjv: "In whom we have redemption through his blood, the forgiveness of sins, according to the riches of his grace;",
        krv: "우리가 그 안에서 그의 은혜의 풍성함을 따라 그의 피로 말미암아 구속 곧 죄 사함을 받았도다",
      },
      {
        ref: "Romans 5:8",
        kjv: "But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.",
        krv: "우리가 아직 죄인 되었을 때에 그리스도께서 우리를 위하여 죽으심으로 하나님께서 우리에 대한 자기의 사랑을 확증하셨느니라",
      },
      {
        ref: "Romans 5:9",
        kjv: "Much more then, being now justified by his blood, we shall be saved from wrath through him.",
        krv: "그러면 이제 우리가 그의 피로 말미암아 의롭다 하심을 받았으니 더욱 그로 말미암아 진노하심에서 구원을 받을 것이니",
      },
      {
        ref: "Romans 5:5",
        kjv: "And hope maketh not ashamed; because the love of God is shed abroad in our hearts by the Holy Ghost which is given unto us.",
        krv: "소망이 부끄럽게 아니함은 우리에게 주신 성령으로 말미암아 하나님의 사랑이 우리 마음에 부은 바 됨이니",
      },
    ],
  },
  {
    id: "led-by-spirit-sons",
    title: "Led by the Spirit, sons of God",
    titleKo: "성령으로 이끌림, 하나님의 아들들",
    verses: [
      {
        ref: "Romans 8:14",
        kjv: "For as many as are led by the Spirit of God, they are the sons of God.",
        krv: "무릇 하나님의 영으로 인도함을 받는 그들은 곧 하나님의 아들이라",
      },
      {
        ref: "Romans 8:15",
        kjv: "For ye have not received the spirit of bondage again to fear; but ye have received the Spirit of adoption, whereby we cry, Abba, Father.",
        krv: "너희는 다시 무서워하는 종의 영을 받지 아니하였고 양자의 영을 받았으므로 아바 아버지라 부르짖느니라",
      },
      {
        ref: "Romans 8:16",
        kjv: "The Spirit itself beareth witness with our spirit, that we are the children of God:",
        krv: "성령이 친히 우리의 영과 더불어 우리가 하나님의 자녀인 것을 증거하시나니",
      },
      {
        ref: "Galatians 5:25",
        kjv: "If we live in the Spirit, let us also walk in the Spirit.",
        krv: "만일 우리가 성령으로 살면 또한 성령으로 행할지니",
      },
    ],
  },
];
