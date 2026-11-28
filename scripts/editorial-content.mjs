const SITE = 'https://gekkotari.com';

export const CATEGORY_META = {
  Aksiyon: {
    slug: 'aksiyon',
    icon: 'fas fa-fist-raised',
    color: '#e55353',
    guideSlug: 'en-iyi-2-kisilik-klavye-oyunlari',
    title: 'Aksiyon Oyunları',
    metaDesc: 'Tarayıcıda ücretsiz oynanabilen klasik Flash ve HTML5 aksiyon oyunları: dövüş, platform, nişancı ve 2 kişilik arena kapışmaları Gekkotari’de.',
    intro: [
      'Aksiyon kategorisi; hızlı refleks, doğru zamanlama ve anlık karar verme becerisi isteyen platform, dövüş ve nişancı yapımlarını bir araya getirir. Gekkotari arşivinde Super Fighters ve Bleach vs Naruto gibi aynı klavyeden iki kişilik kapışmalardan Strike Force Heroes, Raft Wars ve Cactus McCoy gibi görev tabanlı efsanelere kadar yüzlerce doğrulanmış yapım yer alır.',
      'Klasik Flash motorlu aksiyon oyunlarında karakter kontrolleri çoğunlukla WASD, Ok tuşları ve Z/X/Boşluk kombinasyonlarına dayanır. Tuş Kilidi özelliğini açık tutarak oynarken tarayıcı sayfasının aşağı kaymasını önleyebilir, Ruffle kalite ayarını yüksek veya orta seviyeye çekerek yoğun efekt sahnelerinde akıcı kare hızı elde edebilirsiniz.'
    ],
    tips: [
      'Dövüş ve nişancı oyunlarında zıplama veya yuvarlanma tuşlarıyla düşman saldırılarından kaçınarak kombo zincirinizi koruyun.',
      'Bölüm arası mağaza ekranlarında yalnızca saldırı gücüne değil, can ve zırh yükseltmelerine de pay ayırın.',
      'Klavye ağırlıklı oyunları mobilde denemek isterseniz araç çubuğundaki Sanal Tuşlar panelini aktifleştirebilirsiniz.'
    ],
    faqs: [
      {
        q: 'Aksiyon oyunları telefonda oynanabilir mi?',
        a: 'HTML5 tabanlı aksiyon oyunları dokunmatik ekranda doğrudan oynanır. Klavye odaklı Flash klasikleri için ise oynatıcının üst kısmındaki Sanal Tuşlar paneli dokunmatik yön ve aksiyon tuşları sağlar.'
      },
      {
        q: 'İki kişilik aksiyon oyunlarında tuşlar karışıyor, ne yapmalıyım?',
        a: 'Bazı dizüstü klavyelerinde aynı anda 3–4 tuşa basıldığında donanım sınırı (key rollover) oluşabilir. Oyunculara WASD + F/G ve Oklar + Numpad gibi farklı klavye bölgelerini paylaştırmak sorunu azaltır.'
      }
    ]
  },
  Macera: {
    slug: 'macera',
    icon: 'fas fa-mountain',
    color: '#f39c12',
    guideSlug: 'ates-ve-su-tum-bolumler-ve-taktikler',
    title: 'Macera Oyunları',
    metaDesc: 'Ateş ve Su 1-6, Red Ball, Henry Stickmin, Snail Bob ve Ben 10 serileri dahil yüzlerce tarayıcı macera oyununu keşfet.',
    intro: [
      'Macera oyunları; bulmaca çözmeyi, çevreyi keşfetmeyi ve hikâye odaklı bölüm ilerleyişini birleştirir. Ateş ve Su (Fireboy and Watergirl) serisinin altı tapınak bölümü, Henry Stickmin’in çoklu son sunan karar maceraları ve Red Ball’un fizik tabanlı platform engelleri Gekkotari’nin en çok ziyaret edilen klasiklerini oluşturur.',
      'Bu kategorideki yapımların önemli bir kısmı acele yerine dikkatli gözlem gerektirir. Kaldıraçların açtığı kapıları, hareketli platformların zamanlamasını ve bölüm içindeki gizli yıldız ya da elmas yollarını takip etmek tüm yıldızlarla bölüm bitirmenin anahtarıdır.'
    ],
    tips: [
      'Ateş ve Su gibi iki karakterli maceralarda iki oyuncunun da kendi element rengindeki engellere dikkat etmesi gerekir; yeşil sıvı her iki karakter için de tehlikelidir.',
      'Henry Stickmin tarzı seçim oyunlarında başarısız olan seçenekler de özgün animasyonlar içerir; farklı yolları deneyerek tüm sonları açabilirsiniz.',
      'Ruffle önbelleği sayesinde Flash macera oyunlarındaki bölüm kilitleriniz aynı tarayıcıda otomatik saklanır.'
    ],
    faqs: [
      {
        q: 'Macera oyunlarında bölüm ilerlemem kaydedilir mi?',
        a: 'Evet. HTML5 oyunlar tarayıcı LocalStorage alanında, klasik Flash oyunlar ise Ruffle’ın yerel sanal kayıt deposunda ilerlemenizi aynı cihaz ve tarayıcı için saklar.'
      },
      {
        q: 'Ateş ve Su oyunlarını tek kişi oynayabilir miyim?',
        a: 'Evet. Tek başınıza bir elinizle Ok tuşlarını, diğer elinizle W-A-S-D tuşlarını yöneterek veya sırayla karakterleri hareket ettirerek tüm bölümleri tamamlayabilirsiniz.'
      }
    ]
  },
  Strateji: {
    slug: 'strateji',
    icon: 'fas fa-chess',
    color: '#3498db',
    guideSlug: 'kule-savunma-bloons-ve-kingdom-rush-taktikleri',
    title: 'Strateji Oyunları',
    metaDesc: 'Stick War, Çağlar Boyu Savaş, Bloons TD 1-5, Kingdom Rush ve Plants vs. Zombies Flash gibi klasik strateji oyunları.',
    intro: [
      'Strateji kategorisi; kaynak yönetimi, kule savunması (Tower Defense) ve gerçek zamanlı ordu komutasını tarayıcıya taşır. Stick War, Çağlar Boyu Savaş (Age of War), Kingdom Rush, Bloons TD serisi ve GemCraft gibi başyapıtlar hem kısa molalarda hem uzun strateji oturumlarında derin oynanış sunar.',
      'Başarılı bir strateji oyununun ortak kuralı erken ekonomi yatırımıdır. İşçi, güneş çiçeği ya da mana kuyusu gibi kaynak üreticilerini ilk dakikalarda kurmak, orta ve geç oyun dalgalarında pahalı birlikleri ve alan hasarı veren kuleleri rahatça sahaya sürmenizi sağlar.'
    ],
    tips: [
      'Kule savunma oyunlarında kuleleri yolun uzun kıvrımlarına ve kesişim noktalarına yerleştirerek menzil içinde geçirdikleri süreyi maksimize edin.',
      'Ordu gönderme oyunlarında tek bir güçlü birim basmak yerine ön safta tank/kalkan, arkada okçu veya büyücü kombinasyonu kurun.',
      'Düşman zırh ve kamuflaj tiplerine göre erken aşamada delici veya görünmezlik algılayan kule yükseltmeleri açın.'
    ],
    faqs: [
      {
        q: 'Strateji oyunları daha çok fareyle mi oynanır?',
        a: 'Çoğu kule savunma ve gerçek zamanlı strateji oyunu tamamen fare ile yönetilir; Stick War gibi oyunlarda ise ek olarak tek askeri doğrudan yönetmek için klavye tuşları da kullanılabilir.'
      },
      {
        q: 'Yoğun dalgalarda FPS düşerse ne yapabilirim?',
        a: 'Oyun penceresi üstündeki Kalite: Yüksek düğmesini Orta veya Düşük konumuna getirerek Ruffle çizim yükünü hafifletebilirsiniz.'
      }
    ]
  },
  RPG: {
    slug: 'rpg',
    icon: 'fas fa-hat-wizard',
    color: '#9b59b6',
    guideSlug: 'en-iyi-strateji-ve-ordulu-savas-oyunlari',
    title: 'RPG Oyunları',
    metaDesc: 'Swords and Sandals, Jacksmith, Feudalism, Sonny ve Epic Battle Fantasy serileriyle tarayıcı RPG deneyimi.',
    intro: [
      'Rol yapma (RPG) oyunları; karakter geliştirme, eşya üretimi, yetenek ağacı planlama ve sıra tabanlı veya gerçek zamanlı taktiksel dövüş sistemleriyle öne çıkar. Swords and Sandals arena düellolarından Jacksmith’in demircilik atölyesine, Feudalism’in açık harita fetihlerinden Crystal Story’ye kadar derin progresyon sunan klasikler burada toplanır.',
      'RPG yapımlarında seviye atladıkça verilen statü puanlarının karakter sınıfıyla uyumlu dağıtılması belirleyicidir. Örneğin büyü odaklı bir gladyatör veya şövalyede yalnızca fiziksel güce yatırım yapmak yerine mana havuzu, kritik şans ve savunma dengesi kurmak zorlu boss savaşlarını kolaylaştırır.'
    ],
    tips: [
      'Her zindan veya turnuva öncesinde kasabadaki dükkanları gezerek iksir ve sarf malzemesi stoğu yapın.',
      'Jacksmith gibi üretim odaklı oyunlarda kalıp dökümü ve çekiç zamanlamasını doğru yakalayarak epik bonuslu silahlar elde edin.',
      'Sıra tabanlı savaşlarda düşmanın bir sonraki güçlü saldırısından önce savunma veya sersemletme yeteneklerini saklayın.'
    ],
    faqs: [
      {
        q: 'Uzun süren RPG oyunlarında kaydımı kaybetmemek için ne yapmalıyım?',
        a: 'Oyun içi kayıt (Save) düğmesini kullandıktan sonra sekmeyi hemen kapatmayın; Ruffle veya HTML5 yerel depolama yazımının tamamlanması için birkaç saniye bekleyin ve gizli sekme yerine normal tarayıcı profilini kullanın.'
      },
      {
        q: 'Yeni başlayanlar için hangi RPG oyunları önerilir?',
        a: 'Jacksmith mekanikleri hızlı kavranır ve her savaşta ödüllendiricidir; sıra tabanlı arena düellolarını seviyorsanız Swords and Sandals 2 ve Sonny harika birer başlangıç noktasıdır.'
      }
    ]
  },
  Spor: {
    slug: 'spor',
    icon: 'fas fa-futbol',
    color: '#2ecc71',
    guideSlug: 'en-iyi-2-kisilik-klavye-oyunlari',
    title: 'Spor Oyunları',
    metaDesc: 'Kafa Topu Şampiyonası, Stick Figure Badminton, bilardo, penaltı ve 2 kişilik tarayıcı spor oyunları.',
    intro: [
      'Spor kategorisi; futbol, basketbol, tenis, badminton ve bilardo gibi rekabetçi branşları hızlı tarayıcı maçlarına dönüştürür. Sports Heads (Kafa Topu) serisi, Stick Figure Badminton ve Billiard Blitz Hustle hem tek kişilik turnuvalar hem aynı klavyede 2 kişilik arkadaş maçları için idealdir.',
      'Fizik motoruna dayalı klasik spor oyunlarında şut şiddeti kadar topun geliş açısı ve karakterin zıplama zamanlaması da önemlidir. Rakipten gelen yüksek topları bekleyip kafa veya smaç vuruşunu iniş anında yapmak isabet oranını belirgin biçimde artırır.'
    ],
    tips: [
      'Sports Heads oyunlarında havada beliren yeşil güçlendirmelere vurarak rakibin kalesini büyütebilir veya hareketini yavaşlatabilirsiniz.',
      'Penaltı ve serbest vuruş oyunlarında fare imlecini topun tam altına veya köşesine göre ayarlayıp falso kontrolünü kullanın.',
      'Bilardo oyunlarında beyaz topun vuruş sonrası duracağı noktayı hesaplayarak bir sonraki atışı hazırlayın.'
    ],
    faqs: [
      {
        q: 'En popüler 2 kişilik spor oyunları hangileri?',
        a: 'Kafa Topu Şampiyonası (Sports Heads Football), Kafa Topu Dünya Kupası ve Stick Figure Badminton 1-2 tek ekranda en çok tercih edilen spor kapışmalarıdır.'
      },
      {
        q: 'Klasik spor oyunları kaç dakika sürer?',
        a: 'Çoğu maç 60–90 saniyelik hızlı raundlardan oluştuğu için kısa molalarda oynamaya çok uygundur.'
      }
    ]
  },
  'Yarış': {
    slug: 'yaris',
    icon: 'fas fa-flag-checkered',
    color: '#e67e22',
    guideSlug: 'tarayici-oyunlarinda-performans-ve-kayit-rehberi',
    title: 'Yarış Oyunları',
    metaDesc: 'Moto X3M, Earn to Die, Uphill Rush ve hız tutkunu klasik tarayıcı yarış oyunları ücretsiz oyna.',
    intro: [
      'Yarış kategorisi; hız, denge ve araç yükseltme mekaniklerini farklı pist tasarımlarıyla buluşturur. Moto X3M’in testere ve rampalı akrobasi parkurlarından Earn to Die’ın zombi kıyameti çöl modifiyelerine ve Uphill Rush su parkı kaydıraklarına kadar geniş bir seçki sunulur.',
      'İki boyutlu fizik tabanlı motor ve araba oyunlarında sürekli gaza basmak yerine havadaki ağırlık merkezini Sol/Sağ tuşlarla dengelemek gerekir. Tekerleklerin yere paralel inmesi hem hız kaybını önler hem de kaza yapmadan ekstra takla süresi kazanmanızı sağlar.'
    ],
    tips: [
      'Moto X3M’de her tam ön veya arka takla toplam süreden 0.5 saniye düşer; güvenli yüksekliklerde takla atarak 3 yıldız hedefleyin.',
      'Earn to Die’da ilk günlerde kazandığınız parayı önce yakıt deposu ve zırhlı tekerleklere yatırın, nitro ve silahları sonrasında yükseltin.',
      'Kaygan rampalarda iniş öncesi gazı hafifçe kesmek aracın takla atmasını engeller.'
    ],
    faqs: [
      {
        q: 'Yarış oyunlarında klavye hassasiyeti nasıl iyileştirilir?',
        a: 'Tuşlara basılı tutmak yerine kısa ve ritmik dokunuşlarla (tap) denge kurmak havada aşırı dönmeyi önler; ayrıca Tuş Kilidi açıkken Ok tuşları sayfayı kaydırmaz.'
      },
      {
        q: 'Araç yükseltme oyunlarında bölüm geçemezsem ne olur?',
        a: 'Earn to Die tarzı progresyon oyunlarında her deneme mesafenize göre nakit kazandırır; birkaç turda aracınızı güçlendirip engelleri kolayca aşabilirsiniz.'
      }
    ]
  },
  Korku: {
    slug: 'korku',
    icon: 'fas fa-ghost',
    color: '#c0392b',
    guideSlug: 'klasik-bulmaca-ve-zeka-oyunlari-rehberi',
    title: 'Korku & Gerilim Oyunları',
    metaDesc: 'Cube Escape, The Visitor, Submachine ve atmosferik Flash korku & gizem oyunları tarayıcıda oynanır.',
    intro: [
      'Korku ve gerilim kategorisi; karanlık oda kaçışlarından (Escape Room) psikolojik gizem serilerine kadar yüksek atmosferli klasikleri içerir. Rusty Lake’in Cube Escape dedektif dosyaları, Don’t Escape kurtadam/uzaylı hayatta kalma bulmacaları ve The Visitor uzaylı yaratık hikâyeleri bu türün öne çıkan örnekleridir.',
      'Jump-scare yerine zekice kurgulanmış ipuçlarına ve çevresel hikâye anlatımına dayanan bu oyunlarda odadaki küçük notları, saat göstergelerini, renk şifrelerini ve nesne etkileşimlerini dikkatle incelemek gerekir.'
    ],
    tips: [
      'Işıkları Kapat (Sinema Modu) düğmesi ekran çevresini karartarak karanlık odalardaki gizli ipuçlarını seçmenizi kolaylaştırır.',
      'Kaçış oyunlarında envanterdeki bir eşyayı başka bir eşyayla birleştirmeyi ve aynı odaya olaylar değiştikten sonra tekrar bakmayı unutmayın.',
      'Ses efektleri birçok gizem oyununda ipucu taşır; hoparlör veya kulaklıkla oynamanız önerilir.'
    ],
    faqs: [
      {
        q: 'Korku oyunları indirme gerektirir mi?',
        a: 'Hayır, tamamı doğrudan tarayıcı içinden güvenle çalışır ve ek bir eklenti kurmanıza gerek kalmaz.'
      },
      {
        q: 'Takıldığım bir kaçış odasında nasıl ilerleyebilirim?',
        a: 'Oyunların büyük çoğunluğunda duvarlardaki semboller, telefon numaraları ve saat kadranları şifre olarak kullanılır; bulduğunuz sayıları not alarak deneyin.'
      }
    ]
  },
  Klasik: {
    slug: 'klasik',
    icon: 'fas fa-gem',
    color: '#1abc9c',
    guideSlug: 'ruffle-nedir-flash-oyunlar-nasil-calisir',
    title: 'Klasik Arcade Oyunları',
    metaDesc: 'Bad Ice-Cream, Yılan, Tetris, Mayın Tarlası, Pac-Xon ve internet kafe döneminin ölümsüz arcade klasikleri.',
    intro: [
      'Klasik kategorisi; 2000’li yılların internet kafe ve okul bilgisayarlarından aşina olduğumuz saf arcade eğlencesini korur. Nitrome’un buz kıran Bad Ice-Cream serisinden Pac-Xon alan kapmaca oyununa, Altın Avcısı (Gold Miner) ve yerli HTML5 Mayın Tarlası, Tetris, Yılan klasiklerine kadar zamansız yapımlar burada buluşur.',
      'Kuralları saniyeler içinde öğrenilen ancak ustalaşması yüksek skor hırsı yaratan bu oyunlar hem masaüstünde hem de mobil cihazlarda kısa molaların vazgeçilmezidir.'
    ],
    tips: [
      'Alan kaplama oyunlarında (Pac-Xon gibi) rakipler köşeden uzakken büyük parçalar yerine hızlı küçük şeritler çizerek riski düşürün.',
      'Bad Ice-Cream’de buz bloklarını yalnızca kendinizi korumak için değil, düşmanları belirli bir köşeye hapsetmek için de kullanabilirsiniz.',
      'Yerli HTML5 klasiklerde skorunuzu küresel liderlik tablosuna kaydetmek için oyun sayfasından bir rumuz belirleyebilirsiniz.'
    ],
    faqs: [
      {
        q: 'Adobe Flash desteği kalktıktan sonra bu oyunlar nasıl çalışıyor?',
        a: 'Gekkotari, açık kaynaklı Ruffle WebAssembly öykünücüsünü doğrudan sayfa içinde çalıştırarak Flash (.swf) klasiklerini modern Chrome, Edge, Firefox ve Safari tarayıcılarında güvenli sandbox ortamında oynatır.'
      },
      {
        q: 'Hangi klasiklerde küresel skor tablosu var?',
        a: 'Yılan, Tetris, 2048, Mayın Tarlası ve Hafıza gibi yerli HTML5 oyunlarımızda kırdığınız rekorlar doğrudan ilk 10 küresel tabloya işlenir.'
      }
    ]
  },
  'Simülasyon': {
    slug: 'simulasyon',
    icon: 'fas fa-city',
    color: '#64748b',
    guideSlug: 'papas-serisi-mukemmel-siparis-rehberi',
    title: 'Simülasyon Oyunları',
    metaDesc: "Papa's Pizzeria, Burgeria, Freezeria, Taco Mia, Duck Life ve işletme simülasyonlarını tarayıcıda oyna.",
    intro: [
      'Simülasyon kategorisi; restoran işletmeciliğinden ördek yetiştirmeye, köprü mühendisliğinden uzay roketi geliştirmeye kadar pek çok günlük yaşam ve bilim kurgusunu eğlenceli mekaniklere dönüştürür. Flipline Studios’un Papa’s restoran serisi, Duck Life 1-4 ve Into Space serileri bu türün temel taşlarıdır.',
      'Zaman yönetimi simülasyonlarında başarı, aynı anda birden fazla istasyonu sıraya koyabilmekten geçer. Yeni gelen müşterinin siparişini alıp ocağa veya ızgaraya ürün bıraktıktan sonra beklemeden diğer müşterinin sos ve sunum aşamasına geçmek yüksek puanın sırrıdır.'
    ],
    tips: [
      "Papa's oyunlarında özel yemek tarifi veren müşterilere öncelik verin; açtığınız tarifler gün sonu puan çarpanını artırır.",
      'Duck Life serisinde tek bir yeteneğe yüklenmek yerine koşu, yüzme ve uçuş antrenmanlarını turnuva gereksinimlerine göre dengeleyin.',
      'Mağaza geliştirmelerinden pişirme alarmı ve hızlandırıcı aksesuarları erken almak yoğun günlerde hata payını azaltır.'
    ],
    faqs: [
      {
        q: "Papa's serisinden hangisiyle başlamalıyım?",
        a: "İlk adım için Papa's Pizzeria en sade mekaniklere sahiptir; ardından sos ve şurup katmanları içeren Papa's Freezeria ve Taco Mia oldukça keyiflidir."
      },
      {
        q: 'Simülasyon oyunlarında ilerleme kaydediliyor mu?',
        a: 'Evet, restoran günleri, kazanılan bahşişler ve açılan yükseltmeler oynadığınız cihazdaki tarayıcı önbelleğinde saklanır.'
      }
    ]
  },
  Bulmaca: {
    slug: 'bulmaca',
    icon: 'fas fa-puzzle-piece',
    color: '#10b981',
    guideSlug: 'klasik-bulmaca-ve-zeka-oyunlari-rehberi',
    title: 'Bulmaca & Zeka Oyunları',
    metaDesc: "Water Sort Puzzle 3, 2048, Dünyanın En Zor Oyunu, Sugar Sugar, Cover Orange ve zeka oyunları Gekkotari'de.",
    intro: [
      'Bulmaca kategorisi; mantık yürütme, fizik çizim bulmacaları ve sabır gerektiren refleks testlerini bir araya getirir. Yerli HTML5 Water Sort Puzzle 3 ve 2048’den Sugar Sugar bardak doldurma bulmacalarına, Cover Orange koruma mekaniklerine ve efsanevi Dünyanın En Zor Oyunu serisine kadar zengin bir zihin egzersizi arşivi sunar.',
      'Fizik tabanlı çizim bulmacalarında tek bir kalın çizgi yerine açılı yönlendirme rampaları çizmek ve yerçekimi ivmesini hesaba katmak daha verimlidir. Mantık oyunlarında ise birkaç hamle sonrasını öngörerek çıkmaz durumları başlamadan önleyebilirsiniz.'
    ],
    tips: [
      'Water Sort Puzzle 3’te en az bir boş cam şişeyi daima ara transfer alanı olarak saklamaya çalışın.',
      '2048’de en büyük sayıyı sabit bir köşede tutun ve yalnızca iki ana yönde kaydırma yaparak tabloyu kilitlemeyin.',
      "Dünyanın En Zor Oyunu'nda mavi topların dönüş periyodunu sayarak güvenli bölmeler arasında tek seferde geçiş yapın."
    ],
    faqs: [
      {
        q: 'Bulmaca oyunları telefondan rahat oynanır mı?',
        a: 'Water Sort Puzzle 3, 2048, Mayın Tarlası, XOX ve fare tabanlı Flash fizik bulmacalarının büyük çoğunluğu telefonda parmak dokunuşuyla rahatça oynanır.'
      },
      {
        q: 'Zor bölümleri atlamanın yolu var mı?',
        a: 'Bazı bulmaca oyunlarında bölüm seçimi veya yeniden başlatma düğmeleri mevcuttur; ayrıca Gekkotari oyun sayfasındaki oyun ipucu alanı çözüm yaklaşımını özetler.'
      }
    ]
  }
};

export const GUIDES = [
  {
    slug: 'ruffle-nedir-flash-oyunlar-nasil-calisir',
    title: 'Ruffle Nedir? Klasik Flash Oyunlar Tarayıcıda Nasıl Güvenle Çalışıyor?',
    shortDesc: 'Adobe Flash Player döneminin ardından WebAssembly tabanlı Ruffle emülatörünün eski SWF oyunlarını nasıl çalıştırdığını ve kayıtları nasıl sakladığını öğrenin.',
    category: 'Teknoloji & Rehber',
    readTime: '5 dk okuma',
    updatedAt: '2026-11-28',
    relatedGames: [
      { slug: 'stick-war-cop-adam-savasi', name: 'Stick War (Çöp Adam Savaşı)' },
      { slug: 'caglar-boyu-savas-age-of-war', name: 'Çağlar Boyu Savaş (Age of War)' },
      { slug: 'swords-and-sandals-2-emperors-reign', name: "Swords and Sandals 2: Emperor's Reign" }
    ],
    bodyHtml: `
      <p>2000’li yılların sonu ve 2010’ların başı, tarayıcı tabanlı bağımsız oyun geliştiriciliğinin altın çağıydı. Armor Games, Kongregate, Newgrounds, Nitrome ve Flipline Studios gibi üreticiler binlerce efsane oyunu Adobe Flash (<code>.swf</code>) biçiminde yayımladı. Adobe’un 2020 sonunda Flash Player eklentisini sonlandırmasıyla bu oyunların büyük kısmı modern tarayıcılarda çalışamaz hale geldi. <strong>Ruffle</strong>, bu kültürel mirası eklentisiz ve güvenli biçimde yeniden hayata döndüren açık kaynaklı bir Flash öykünücüsüdür.</p>

      <h2>Ruffle WebAssembly Mimarisi Nasıl Çalışır?</h2>
      <p>Eski Flash Player eklentisi tarayıcının güvenlik duvarı (sandbox) dışında yerel sistem erişimi istediği için güvenlik açıklarına yol açabiliyordu. Ruffle ise bellek güvenli <strong>Rust</strong> programlama diliyle yazılmış ve modern tarayıcıların yerel olarak çalıştırabildiği <strong>WebAssembly (WASM)</strong> formatına derlenmiştir. Bu sayede:</p>
      <ul>
        <li>Bilgisayarınıza veya telefonunuza herhangi bir program ya da eklenti kurmanız gerekmez.</li>
        <li>Oyun kodu yalnızca tarayıcı sekmesinin izole sanal alanında çalışır, sistem dosyalarına erişemez.</li>
        <li>Vektör grafikler modern ekran çözünürlüklerine bozulmadan ölçeklenir.</li>
      </ul>

      <h2>ActionScript 1/2 ve ActionScript 3 Oyunları Arasındaki Farklar</h2>
      <p>Klasik Flash oyunları iki ana programlama altyapısına ayrılır. 2008 öncesi yapımların çoğu <strong>ActionScript 1 veya 2 (AS2)</strong> ile yazılmıştır; Stick War 1, Age of War 1, Hobo 1 ve Papa’s Pizzeria gibi klasikler bu gruptadır ve Ruffle tarafından son derece yüksek uyumlulukla çalıştırılır. Daha karmaşık grafik ve fizik motorları barındıran Bloons TD 5, Kingdom Rush veya Cactus McCoy gibi <strong>ActionScript 3 (AS3)</strong> oyunları ise güncel Ruffle sürümlerinin gelişmiş AVM2 sanal makinesiyle oynanabilir hale gelmiştir.</p>

      <h2>Oyun İçi Kayıtlar (Save Verileri) Nasıl Korunur?</h2>
      <p>Orijinal Flash Player oyun ilerlemelerini bilgisayarınızdaki gizli <code>.sol</code> (SharedObject) dosyalarına yazardı. Gekkotari üzerindeki Ruffle motoru bu SharedObject çağrılarını yakalayarak tarayıcınızın <strong>LocalStorage</strong> belleğine şeffaf biçimde kaydeder. Yani Swords and Sandals 2 veya Feudalism oynayıp oyunu kaydettiğinizde, aynı tarayıcıyla ertesi gün siteye döndüğünüzde karakterinize kaldığınız yerden devam edebilirsiniz.</p>

      <h2>Daha Yüksek Performans ve Ses Kontrolü İçin İpuçları</h2>
      <p>Bazı çok nesneli Flash oyunlarında (örneğin geç dalgalardaki kule savunma oyunları) kare hızı düşebilir. Gekkotari oynatıcı araç çubuğundaki pratik araçlar bu deneyimi kolaylaştırır:</p>
      <ul>
        <li><strong>Kalite Anahtarı:</strong> Görüntü kalitesini Yüksek’ten Orta veya Düşük ayara çekmek vektör anti-aliasing yükünü hafifletir ve kare hızını belirgin artırır.</li>
        <li><strong>Tuş Kilidi:</strong> Ok tuşları ve Boşluk (Space) kullanımında sayfanın aşağı yukarı kaymasını otomatik olarak engeller.</li>
        <li><strong>Tam Ekran &amp; Işıkları Kapat:</strong> Dikkati dağıtan dış unsurları gizleyip tam odağa geçmenizi sağlar.</li>
      </ul>
    `
  },
  {
    slug: 'ates-ve-su-tum-bolumler-ve-taktikler',
    title: 'Ateş ve Su (Fireboy & Watergirl) 1–6: Tüm Tapınaklar ve Ortak Çalışma Taktikleri',
    shortDesc: 'Orman, Işık, Buz, Kristal, Elementler ve Peri Masalları tapınaklarındaki mekanikleri, zamanlı elmas bölümlerini ve 2 kişilik koordinasyon ipuçlarını inceleyin.',
    category: 'Seri Rehberi',
    readTime: '6 dk okuma',
    updatedAt: '2026-11-28',
    relatedGames: [
      { slug: 'ates-ve-su-1-orman-tapinagi', name: 'Ateş ve Su 1: Orman Tapınağı' },
      { slug: 'ates-ve-su-2-isik-tapinagi', name: 'Ateş ve Su 2: Işık Tapınağı' },
      { slug: 'ates-ve-su-3-buz-tapinagi', name: 'Ateş ve Su 3: Buz Tapınağı' },
      { slug: 'ates-ve-su-4-kristal-tapinak', name: 'Ateş ve Su 4: Kristal Tapınak' },
      { slug: 'ates-ve-su-5-elementler', name: 'Ateş ve Su 5: Elementler' },
      { slug: 'ates-ve-su-6-peri-masallari-fairy-tales', name: 'Ateş ve Su 6: Peri Masalları' }
    ],
    bodyHtml: `
      <p>Oslo Albet tarafından geliştirilen <strong>Ateş ve Su (Fireboy and Watergirl)</strong> serisi, aynı klavyeyi paylaşarak iş birliği yapma mantığının en tanınan klasiklerinden biridir. Her iki karakter de kendi element havuzlarından etkilenmezken karşı elementle veya yeşil zehirli bataklıkla temas ettiğinde bölüm başa döner. Altı ana tapınağın her biri oynanışa farklı bir fizik veya bulmaca mekaniği ekler.</p>

      <h2>Tapınaklara Göre Mekanik Farkları</h2>
      <table class="editorial-table my-3">
        <tr><th>Bölüm</th><th>Temel Mekanik</th><th>Öne Çıkan Taktik</th></tr>
        <tr><td>1. Orman Tapınağı</td><td>Butonlar, kaldıraçlar ve itilebilir kutular</td><td>İki oyuncu aynı anda zıt renkli havuzları geçmeden kapı ağırlıklarını dengelemelidir.</td></tr>
        <tr><td>2. Işık Tapınağı</td><td>Aynalar, prizmalar ve ışık sensörleri</td><td>Işını sensöre yönlendiren aynaları karakterlerden biri sabit tutarken diğeri geçitleri kullanır.</td></tr>
        <tr><td>3. Buz Tapınağı</td><td>Buz ve kar zemin sürtünmesi</td><td>Su karakteri buzda hızla kayarken Ateş karakteri karlı yokuşlarda zorlanır; kısa zıplamalarla hızı kontrol edin.</td></tr>
        <tr><td>4. Kristal Tapınak</td><td>Işınlanma (teleport) portalları</td><td>Siyah ve beyaz kristaller arasındaki yön bağlantısını kavrayıp önce elmasları toplayın.</td></tr>
        <tr><td>5. Elementler</td><td>Altı klasik temanın harmanlanmış haritası</td><td>Her tapınağın kendine has kuralı ayrı odalarda uygulanır; süreli bölümlerde önce geçiş sırasını belirleyin.</td></tr>
        <tr><td>6. Peri Masalları</td><td>Fareyle kontrol edilen periler</td><td>İki karaktere ek olarak periyi fareyle yönlendirip anahtar ve ışıkları uzaktan aktif edebilirsiniz.</td></tr>
      </table>

      <h2>Elmas Puanlama Sistemi ve A Derecesi Alma</h2>
      <p>Her bölüm sonunda verilen A, B veya C derecesi yalnızca toplanan kırmızı ve mavi elmas sayısına değil, <strong>bölüm bitirme süresine</strong> de bağlıdır. Bir oyuncu butonun üzerinde beklerken diğerinin hem elmasları toplaması hem de ileri yolu temizlemesi süreyi yarı yarıya kısaltır. Eş zamanlı bölümlerde iki karakteri farklı katlarda paralel hareket ettirmek A derecesi almanın en güvenilir yoludur.</p>

      <h2>Tek Kişi Oynayanlar İçin Pratik Yöntem</h2>
      <p>Yanınızda ikinci bir oyuncu yoksa Ateş ve Su serisini tek başınıza da bitirebilirsiniz. Bir karakteri buton veya kaldıraç üzerine güvenle park ettikten sonra diğer karakterle karşı tarafa geçin. Yalnızca zamanlayıcılı yeşil şekilli bölümlerde ellerinizden birini Ok tuşlarında, diğerini <code>W-A-S-D</code> üzerinde sabit tutarak senkron hareket edebilirsiniz.</p>
    `
  },
  {
    slug: 'en-iyi-2-kisilik-klavye-oyunlari',
    title: 'Aynı Bilgisayarda Oynanan En İyi 2 Kişilik Klavye Oyunları Rehberi',
    shortDesc: 'Arkadaşınızla tek klavyeyi paylaşarak rekabet veya iş birliği yapabileceğiniz klasik Flash ve HTML5 oyunları ile tuş yerleşimi önerileri.',
    category: 'Oyun Seçkisi',
    readTime: '5 dk okuma',
    updatedAt: '2026-11-28',
    relatedGames: [
      { slug: 'bomb-it-1-2-kisilik-bombaci-robotlar-1', name: 'Bomb It 1' },
      { slug: 'bad-ice-cream-2-kotu-dondurma-2', name: 'Bad Ice-Cream 2' },
      { slug: 'super-fighters-super-dovusculer', name: 'Super Fighters' },
      { slug: 'kafa-topu-sampiyonasi-sports-heads-football', name: 'Kafa Topu Şampiyonası' },
      { slug: 'bleach-vs-naruto-1-2-kisilik-anime-dovus', name: 'Bleach vs Naruto' }
    ],
    bodyHtml: `
      <p>Çevrimiçi maçların aksine aynı odada, yan yana otururken oynanan <strong>2 kişilik yerel oyunlar</strong> refleks kadar eğlenceli rekabet duygusuyla öne çıkar. Gekkotari kataloğunda hem iş birliğine dayalı hem de birebir kapışma sunan onlarca doğrulanmış 2 kişilik klasik bulunur.</p>

      <h2>Türlere Göre Öne Çıkan 2 Kişilik Seçimler</h2>
      <h3>1. Hızlı Rekabet ve Arena Kapışmaları</h3>
      <ul>
        <li><strong>Super Fighters:</strong> Variller, ağır çekim patlamalar, ateşli silahlar ve yakın dövüş kombinasyonlarıyla küçük arenalarda yüksek tempolu maçlar sunar.</li>
        <li><strong>Bomb It Serisi (1–6):</strong> Labirentlerde kutuları patlatıp hız ve bomba menzili güçlendirmelerini toplayarak rakibi köşeye sıkıştırmaya dayalı klasik Bomberman uyarlamasıdır.</li>
        <li><strong>Bleach vs Naruto Serisi:</strong> Geniş karakter kadrosu, yardımcı çağrıları ve özel dönüşüm saldırılarıyla anime dövüşlerinin en sevilen örneğidir.</li>
      </ul>

      <h3>2. Ortak Çalışma ve Bölüm Geçme</h3>
      <ul>
        <li><strong>Bad Ice-Cream 1–3:</strong> Dondurma karakterinizle buz blokları örüp kırarak düşmanları hapsedebilir, meyveleri beraber toplayabilirsiniz.</li>
        <li><strong>Sürekli Dizi: Yumruk Dövüşü (Fist Punch):</strong> Mordecai ve Rigby gibi karakterlerle yan yana sokak dövüşü ilerleyişi sunar.</li>
        <li><strong>Money Movers Serisi:</strong> Küçük ve büyük kardeşin farklı fiziksel avantajlarını kullanarak hapishaneden kaçmasını konu alır.</li>
      </ul>

      <h3>3. Kısa Süreli Spor Düelloları</h3>
      <p>2–3 dakikalık hızlı bir rövanş arıyorsanız <strong>Kafa Topu Şampiyonası (Sports Heads Football)</strong> veya <strong>Stick Figure Badminton</strong> harika birer tercihtir. Her iki oyun da sade zıplama ve şut mekaniği sayesinde yeni başlayanların dahi saniyeler içinde alışmasını sağlar.</p>

      <h2>Klavye Tuş Çakışması (Ghosting) Nasıl Azaltılır?</h2>
      <p>Özellikle standart dizüstü klavyelerinde iki kişi aynı anda yön ve saldırı tuşlarına bastığında klavye matrisi bazı tuşları geçici olarak algılamayabilir. Bunu önlemek için:</p>
      <ul>
        <li>Oyun içi ayarlardan 1. oyuncuyu klavyenin en soluna (<code>WASD + F/G</code>), 2. oyuncuyu en sağına (<code>Oklar + Numpad</code>) atayın.</li>
        <li>İmkân varsa harici ikinci bir USB klavye bağlamak donanımsal tuş sıkışmasını tamamen ortadan kaldırır.</li>
      </ul>
    `
  },
  {
    slug: 'papas-serisi-mukemmel-siparis-rehberi',
    title: "Papa's Restoran Serisi: %100 Sipariş Puanı ve Yüksek Bahşiş Taktikleri",
    shortDesc: "Papa's Pizzeria, Burgeria, Freezeria ve Jacksmith gibi Flipline Studios oyunlarında istasyon zamanlaması ve müşteri sabrı yönetimi.",
    category: 'Strateji & Simülasyon',
    readTime: '5 dk okuma',
    updatedAt: '2026-11-28',
    relatedGames: [
      { slug: 'papas-pizzeria-pizza-dukkani', name: "Papa's Pizzeria" },
      { slug: 'papas-burgeria-hamburger-dukkani', name: "Papa's Burgeria" },
      { slug: 'papas-freezeria-dondurma-dukkani', name: "Papa's Freezeria" },
      { slug: 'jacksmith-demirci-esek-armor-games', name: 'Jacksmith (Demirci Eşek)' }
    ],
    bodyHtml: `
      <p>Flipline Studios tarafından geliştirilen <strong>Papa Louie restoran oyunları</strong>, dışarıdan bakıldığında basit bir yemek yapma oyunu gibi görünse de arka planda sıkı bir zaman yönetimi ve çoklu görev (multitasking) sistemine sahiptir. Gekkotari üzerinde Pizzeria’dan Burgeria ve Freezeria’ya, aynı ekibin efsanesi Jacksmith’e kadar tüm seri tarayıcıdan kesintisiz oynanabilir.</p>

      <h2>Dört İstasyon Arasında Doğru Sıra Kurma</h2>
      <p>Her Papa’s oyununda akış dört aşamadan oluşur: <em>Order (Sipariş), Grill/Cook (Pişirme), Build (Hazırlama) ve Top/Bake (Sunum)</em>. Yeni oyuncuların yaptığı en büyük hata bir müşterinin yemeğini tamamen bitirmeden diğer müşterinin siparişini almamaktır. Oysa ideal döngü şudur:</p>
      <ol>
        <li>İlk müşterinin siparişini alın ve hemen pişirme istasyonuna hamur/köfte/dondurma bazını koyun.</li>
        <li>O ürün pişerken Order istasyonuna dönüp ikinci müşterinin fişini alın.</li>
        <li>İlk pişirmeyi çıkarıp sunum istasyonunda son rötuşları yaparken ikinci ürünü ızgaraya sürün.</li>
      </ol>

      <h2>İstasyonlara Özel %100 Puan İpuçları</h2>
      <ul>
        <li><strong>Sunum ve Simetri:</strong> Pizzeria’da dilimleri çemberin tam ortasından eşit açı ile kesmek ve malzemeleri her çeyreğe istenen sayıda dağıtmak ekstra puan getirir.</li>
        <li><strong>Karıştırma &amp; Sıcaklık:</strong> Burgeria ve Freezeria’da etin iki yüzünün de tam çizgiye gelmesi ve mikserin yeşil göstergede durdurulması gerekir; birkaç saniye geç kalmak skoru ciddi oranda düşürür.</li>
        <li><strong>Altın Zarf Taşıyan Müşteriler (Closers):</strong> Gün sonunda gelen seçici müşteriler daha zor beğenir ancak tam puan aldığınızda ertesi günkü taban bahşişiniz kalıcı artar.</li>
      </ul>

      <h2>Kazandığınız Bahşişleri Öncelikle Neye Harcamalısınız?</h2>
      <p>Mağazada dekorasyon eşyaları bekleme salonundaki müşteri sabrını artırırken asıl farkı <strong>mutfak ekipmanları</strong> yaratır. Pişirme süresi uyarı zili (Cooking Alarm) ve otomatik hızlandırıcılar yoğun 5. ve 6. günlerde aynı anda dört siparişi kaçırmadan yönetmenizi sağlar. Ayrıca dekorları yalnızca temaya göre değil, yüksek lobi puanı veren ürünlerden seçmeye özen gösterin.</p>
    `
  },
  {
    slug: 'kule-savunma-bloons-ve-kingdom-rush-taktikleri',
    title: 'Kule Savunma (Tower Defense) Rehberi: Bloons TD, Kingdom Rush ve GemCraft',
    shortDesc: 'Harita köşe yerleşimi, zırhlı ve kamuflajlı hedeflere karşı kule çeşitliliği ve geç dalga ekonomi dengesi.',
    category: 'Strateji Rehberi',
    readTime: '6 dk okuma',
    updatedAt: '2026-11-28',
    relatedGames: [
      { slug: 'bloons-tower-defense-5-btd-5', name: 'Bloons Tower Defense 5' },
      { slug: 'bloons-tower-defense-4-btd-4', name: 'Bloons Tower Defense 4' },
      { slug: 'kingdom-rush-krallik-savunmasi', name: 'Kingdom Rush' },
      { slug: 'kingdom-rush-frontiers', name: 'Kingdom Rush Frontiers' },
      { slug: 'gemcraft-1-mucevher-savunmasi', name: 'GemCraft 1' }
    ],
    bodyHtml: `
      <p>Tarayıcı oyun tarihinin en çok saat harcanan türü kuşkusuz <strong>Kule Savunma (Tower Defense)</strong> oyunlarıdır. Balon ordularını durduran Bloons TD serisi, asker barakaları ve kahraman yönetimi sunan Kingdom Rush ve mücevher birleştirme matematiğine dayanan GemCraft birbirinden tamamen farklı stratejik derinlikler sunar.</p>

      <h2>Altın Kural: Dış Çeper Yerine İç Kıvrımları Tutun</h2>
      <p>Yeni başlayanların sık yaptığı hata haritanın en girişine tüm parayı yatırmaktır. Yolun düz bir giriş çizgisinde kule bir hedefi yalnızca kısa bir süre görür. Bunun yerine yolun <strong>U dönüşü yaptığı iç kıvrımlara</strong> veya iki yolun kesiştiği merkez noktalara yerleştirilen kuleler aynı düşmana iki kat daha uzun süre ateş eder.</p>

      <h2>Bloons TD 4 ve 5’te Kritik Dalgalar</h2>
      <ul>
        <li><strong>24. Dalga (Kamuflaj / Camo):</strong> Normal maymun kuleleri kamuflaj balonlarını göremez; bu dalgadan önce mutlaka Ninja Maymun veya Radar Köyü (Monkey Village) yükseltmesi hazırlayın.</li>
        <li><strong>28. Dalga (Kurşun / Lead):</strong> Sivri dartlar kurşun balonları patlatamaz; Bombacı kule, Büyücü ateş topu veya asit yükseltmesi zorunludur.</li>
        <li><strong>Muz Çiftliği (Banana Farm):</strong> Erken turlarda dikilen bir muz çiftliği 40. dalga ve sonrasında ZOMG dev zeplinlerini durduracak Süper Maymun bütçesini oluşturur.</li>
      </ul>

      <h2>Kingdom Rush İçin Kule Sinerjisi</h2>
      <p>Kingdom Rush haritalarında tek başına hasar kulesi dikmek yeterli olmaz. Kalabalık goblin veya kurt sürüleri hızlı geçer. Bu nedenle her kilit geçide mutlaka bir <strong>Baraka (Barracks)</strong> koyup düşmanı yürüyüş yolunda durdurmalı, tam o durma noktasını da <strong>Topçu (Artillery)</strong> alan hasarı ve zırh eriten <strong>Büyücü (Mage)</strong> kulesiyle çevrelemelisiniz. Kahramanınızı ise tehlikeli büyücü veya boss birimleri gelmeden önce arkaya çekip canını yeniletmeyi unutmayın.</p>
    `
  },
  {
    slug: 'en-iyi-strateji-ve-ordulu-savas-oyunlari',
    title: 'Ordunu Kur ve Fethet: Stick War, Age of War ve Feudalism Stratejileri',
    shortDesc: 'Hat savaşlarında altın madenciliği, çağ atlama zamanlaması ve birim taş-kâğıt-makas dengesini öğrenin.',
    category: 'Strateji & RPG',
    readTime: '5 dk okuma',
    updatedAt: '2026-11-28',
    relatedGames: [
      { slug: 'stick-war-cop-adam-savasi', name: 'Stick War' },
      { slug: 'stick-war-2-order-empire', name: 'Stick War 2: Order Empire' },
      { slug: 'caglar-boyu-savas-age-of-war', name: 'Çağlar Boyu Savaş 1' },
      { slug: 'caglar-boyu-savas-2-age-of-war-2', name: 'Çağlar Boyu Savaş 2' },
      { slug: 'feudalism-1-feodalizm', name: 'Feudalism 1' }
    ],
    bodyHtml: `
      <p>Kule savunmanın aksine saldırı ve savunmayı eş zamanlı yürüttüğünüz <strong>hat savaşı (tug-of-war) ve ordu yönetimi oyunları</strong>, tarayıcı klasiklerinin en heyecanlı türlerinden biridir. Stick War, Çağlar Boyu Savaş (Age of War) ve açık dünya haritalı Feudalism serisi bunun en başarılı örnekleridir.</p>

      <h2>Stick War: Madenci Sayısı Zaferi Belirler</h2>
      <p>Stick War bölümlerine başlarken ilk düşman akını gelene kadar vakit kazanmak çok kritiktir. Birçok oyuncu hemen kılıççı (Swordwrath) üretip saldırıya geçer; fakat uzun süren bölümlerde ekonomisi güçlü olan kazanır:</p>
      <ul>
        <li>Açılışta 4–6 adet <strong>Madenci (Miner)</strong> üreterek her altın damarına iki madenci yerleştirin.</li>
        <li>İlk rakip keşif birliğini kule okçularına çektirip veya tek bir kılıççıyı kendiniz yönetip oyalayın.</li>
        <li>Arka safta <strong>Okçu (Archidon)</strong> biriktirip önlerine Spearton duvarı kurduğunuzda rakip üs savunmasını kayıpsız kırabilirsiniz.</li>
      </ul>

      <h2>Çağlar Boyu Savaş (Age of War 1 &amp; 2): Erken Çağda Kalmayın</h2>
      <p>Age of War’da düşman öldürdükçe kazandığınız deneyim puanı (XP), sizi Taş Devri’nden Kale Çağı, Rönesans, Modern Çağ ve Gelecek Çağı’na taşır. İlk iki çağda gereksiz yere pahalı taret (turret) slotları satın almak yerine mevcut çağın ucuz birimleriyle kaleyi savunup bir an önce üst çağa geçmek gerekir. Çünkü her yeni çağ üssünüzün canını artırır ve önceki çağın pahalı askerlerini kolayca ezen daha güçlü birimler açar.</p>

      <h2>Feudalism Serisinde Dünya Haritası Yönetimi</h2>
      <p>Feudalism oyunlarında seçtiğiniz kahramanın liderlik (Leadership) puanını yükseltmek harita üzerinde yanınızda taşıyabileceğiniz maksimum asker kapasitesini artırır. İlk şehirleri ele geçirdikten sonra garnizonlara savunma askeri bırakmayı ve zayıf krallıklardan altın vergisi toplayarak elit süvari ve topçu birlikleri kiralamayı ihmal etmeyin.</p>
    `
  },
  {
    slug: 'klasik-bulmaca-ve-zeka-oyunlari-rehberi',
    title: 'Zeka Oyunları Nasıl Çözülür? 2048, Water Sort, Mayın Tarlası ve Snail Bob Taktikleri',
    shortDesc: 'Matematiksel olasılık, 2048 köşe stratejisi, Water Sort şişe yönetimi ve fizik bulmaca çözümleri.',
    category: 'Bulmaca Rehberi',
    readTime: '5 dk okuma',
    updatedAt: '2026-11-28',
    relatedGames: [
      { slug: 'water-sort-puzzle-3', name: 'Water Sort Puzzle 3' },
      { slug: '2048-klasik-sayi-birlestirme', name: '2048 Klasik' },
      { slug: 'mayin-tarlasi-minesweeper', name: 'Mayın Tarlası' },
      { slug: 'dunyanin-en-zor-oyunu-1-worlds-hardest-game', name: "Dünyanın En Zor Oyunu 1" },
      { slug: 'snail-bob-1-insaat-macerasi', name: 'Snail Bob 1' }
    ],
    bodyHtml: `
      <p>Zeka ve bulmaca oyunları şanstan çok örüntü tanıma, planlama ve dikkat gerektirir. Gekkotari hem modern dokunmatik uyumlu HTML5 bulmacaları hem de nostaljik fizik bilmecelerini tek platformda sunar.</p>

      <h2>2048 Oyununda Altın Kural: En Büyük Kareyi Köşede Kilitleyin</h2>
      <p>2048’de rastgele dört yöne kaydırmak tahtayı birkaç dakika içinde küçük sayılarla tıkar. Profesyonel oyuncuların neredeyse tamamı <strong>köşe kilitleme tekniğini</strong> uygular:</p>
      <ul>
        <li>Kendinize tek bir köşe seçin (örneğin sol alt köşe) ve tüm oyun boyunca en yüksek sayınızı orada tutun.</li>
        <li>Tablonuzu büyükten küçüğe azalan bir yılan sırasıyla dizin (örneğin alt satırda soldan sağa 512 - 256 - 128 - 64).</li>
        <li>Zorunlu kalmadıkça belirlediğiniz yönün tersine (örneğin yukarı) asla kaydırmayın; alt satır tamamen doluysa sağa/sola hareket ederken köşenizin kaymasını önlersiniz.</li>
      </ul>

      <h2>Water Sort Puzzle 3’te Tıkanmamak İçin 3 Adım</h2>
      <p>Renkli sıvıları cam tüplere ayırırken en sık yapılan hata iki yarım dolu tüpü birleştirmeden boş tüplere rastgele renk dökmektir. Boş kalan iki tüpten en az birini daima "tampon şişe" olarak boş tutmaya çalışın. Üç farklı renkte takılı kaldığınızda üst üste aynı renkten kaç birim olduğunu sayıp uzun sütunları birleştirmeye öncelik verin.</p>

      <h2>Mayın Tarlası: 1-2-1 ve 1-2-2-1 Kalıpları</h2>
      <p>Mayın Tarlası yalnızca tahmin oyunu değildir. Bir duvar boyunca yan yana <code>1 - 2 - 1</code> dizisi görürseniz mayınlar neredeyse her zaman iki adet <code>1</code>’in tam hizasındadır; ortadaki <code>2</code>’nin önü ise boştur. Benzer şekilde <code>1 - 2 - 2 - 1</code> duvar diziliminde mayınlar tam ortadaki iki adet <code>2</code>’nin üzerindedir. Bu temel örüntüleri ezberlemek orta ve zor seviye tabloları çok daha hızlı çözmenizi sağlar.</p>
    `
  },
  {
    slug: 'tarayici-oyunlarinda-performans-ve-kayit-rehberi',
    title: 'Tarayıcı Oyunlarında Yüksek FPS, Mobil Kullanım ve Kayıt Koruma Rehberi',
    shortDesc: 'Chrome ve Edge üzerinde donanım hızlandırma açma, Ruffle kalite ayarları, mobil sanal tuşlar ve yerel oyun kayıtlarını kaybetmeme yöntemleri.',
    category: 'Yardım & Ayarlar',
    readTime: '4 dk okuma',
    updatedAt: '2026-11-28',
    relatedGames: [
      { slug: 'moto-x3m-klasik-motor-yarisi', name: 'Moto X3M' },
      { slug: 'earn-to-die', name: 'Earn to Die' },
      { slug: 'water-sort-puzzle-3', name: 'Water Sort Puzzle 3' }
    ],
    bodyHtml: `
      <p>Modern tarayıcılar yalnızca web sayfalarını görüntülemekle kalmaz; WebAssembly ve WebGL sayesinde masaüstü program hızında oyun çalıştırabilir. Ancak bilgisayar veya telefon ayarlarına bağlı olarak bazen kare hızı düşüklüğü, klavye kayması veya kayıt sıfırlanması yaşanabilir. Bu rehberde en pürüzsüz oyun deneyimi için gereken pratik adımları derledik.</p>

      <h2>1. Tarayıcı Donanım Hızlandırmasını Açın</h2>
      <p>Hem HTML5 WebGL oyunları hem de Ruffle’ın WebGPU/WebGL çizim motoru ekran kartınızdan güç alır. Chrome veya Edge tarayıcısında oyunlar yavaş çalışıyorsa <code>Ayarlar → Sistem → Kullanılabilir olduğunda grafik hızlandırmayı kullan</code> seçeneğinin açık olduğundan emin olun.</p>

      <h2>2. Klavye Oynarken Sayfanın Kaymasını Önleme</h2>
      <p>Platform ve dövüş oyunlarında <code>Boşluk (Space)</code> veya <code>Yukarı / Aşağı Ok</code> tuşlarına basıldığında tarayıcının pencereyi kaydırması can sıkıcı olabilir. Gekkotari’de her oyun penceresinin üst çubuğunda varsayılan olarak aktif gelen <strong>Tuş Kilidi</strong> özelliği bu tuşları doğrudan oyuna yönlendirir. Yorum yazarken ise otomatik olarak devre dışı kalır.</p>

      <h2>3. Mobilde Flash Oyunları Oynama (Sanal Tuşlar)</h2>
      <p>Klasik Flash oyunlarının çoğu yalnızca klavye ile tasarlanmıştır. Akıllı telefon veya tablette böyle bir oyunu açtığınızda oynatıcının üst kısmındaki <strong>Sanal Tuşlar</strong> düğmesine basarak ekran altına dokunmatik D-Pad yön tuşları ve <code>Z, X, Boşluk, Enter, WASD</code> butonları ekleyebilirsiniz.</p>

      <h2>4. Oyun Kayıtlarını ve Kütüphaneyi Kaybetmeme</h2>
      <ul>
        <li>Gizli (Incognito) pencerede oynanan oyunların kayıtları sekme kapatıldığında silinir; ilerlemenizi korumak için normal tarayıcı profili kullanın.</li>
        <li>Tarayıcı geçmişini temizlerken <em>"Site verileri ve çerezler"</em> kutucuğunu işaretlerseniz Ruffle yerel kayıtlarınız da sıfırlanır.</li>
        <li>Ücretsiz Gekkotari hesabı oluşturarak favori <strong>Oyun Kütüphanenizi</strong> bulutta eşitleyebilir, farklı cihazlardan aynı oyun listesine erişebilirsiniz.</li>
      </ul>
    `
  }
];

export const STATIC_TRUST_PAGES = [
  {
    slug: 'hakkimizda',
    title: 'Hakkımızda — Gekkotari',
    metaDesc: 'Gekkotari bağımsız tarayıcı oyun portalı hakkında: misyonumuz, Ruffle WebAssembly arşivleme yaklaşımımız, kalite test sürecimiz ve iletişim bilgileri.',
    bodyHtml: `
      <p><strong>Gekkotari</strong>, 2000’li yılların unutulmaz klasik Flash oyunları ile günümüzün hızlı HTML5 tarayıcı oyunlarını güvenli, düzenli ve kurulum gerektirmeyen tek bir çatıda buluşturan bağımsız bir Türkçe web oyun ve oyun rehberi portalıdır.</p>

      <h2>Misyonumuz ve İçerik Kalite Politikamız</h2>
      <p>İnternetteki pek çok eski oyun sitesi Adobe Flash’ın kaldırılmasının ardından bozuk bağlantılar, açılmayan pencereler ve yanıltıcı yönlendirmelerle dolmuştur. Gekkotari’de yayınlanan her içerik kataloğa alınmadan önce tek tek teknik testten geçirilir:</p>
      <ul>
        <li><strong>Oynanış ve Varlık Doğrulaması:</strong> Eklenen her oyun tarayıcıda gerçekten çalıştırılarak ana dosya bütünlüğü, harici kaynak yüklemesi ve kontrol tepkisi kontrol edilir. Dış siteye yönlendiren veya kilitlenen bağlantılar arşivden çıkarılır.</li>
        <li><strong>Türkçe Rehberlik ve Mekanik Açıklaması:</strong> Ziyaretçilerimiz yalnızca bir oyun ekranıyla baş başa bırakılmaz; her oyun sayfasında Türkçe açıklama, tuş haritası, başlangıç taktikleri ve ilgili tür/seri rehberleri sunulur.</li>
        <li><strong>Güvenli Tarayıcı Emülasyonu:</strong> Klasik <code>.swf</code> içerikleri açık kaynaklı <strong>Ruffle WebAssembly</strong> teknolojisiyle doğrudan modern tarayıcının güvenli sandbox ortamında çalıştırılır; hiçbir eklenti indirilmesi istenmez.</li>
      </ul>

      <h2>Platform Özellikleri</h2>
      <ul>
        <li><strong>Kişiselleştirilmiş Kütüphane ve Devam Et:</strong> Beğendiğiniz oyunları kütüphanenize ekleyebilir, son oynadığınız yapımlara ana sayfadan tek tıkla geri dönebilirsiniz.</li>
        <li><strong>Yerli HTML5 Liderlik Tabloları:</strong> 2048, Tetris, Yılan, Mayın Tarlası ve Hafıza gibi yerli HTML5 klasiklerimizde küresel yüksek skor yarışına katılabilirsiniz.</li>
        <li><strong>Oyuncu Konfor Araçları:</strong> Tuş kilidi, Sinema Modu (Işıkları Kapat), geniş mod, ses/kalite kontrolü ve mobil sanal tuş takımı tüm ziyaretçilere ücretsiz sunulur.</li>
      </ul>

      <h2>Editoryal Ekip ve İletişim</h2>
      <p>Gekkotari bağımsız web geliştiricileri ve retro oyun meraklıları tarafından yönetilmektedir. İçerik önerileri, hata bildirimleri, iş birlikleri veya telif talepleri için <a href="/iletisim">İletişim sayfamızı</a> veya <a href="mailto:gekkotari@gmail.com">gekkotari@gmail.com</a> e-posta adresini kullanabilirsiniz.</p>
    `
  },
  {
    slug: 'gizlilik',
    title: 'Gizlilik Politikası ve Çerez Bildirimi',
    metaDesc: 'Gekkotari gizlilik politikası: KVKK aydınlatma, tarayıcı yerel depolama, Supabase veri güvenliği, Google AdSense çerezleri ve reklam kişiselleştirme tercihleri.',
    bodyHtml: `
      <p><em>Son güncelleme: 28 Kasım 2026</em></p>
      <p><strong>Gekkotari</strong> (<code>https://gekkotari.com</code>) olarak ziyaretçilerimizin kişisel verilerinin korunmasına ve şeffaf çerez yönetimine önem veriyoruz. Bu politika, sitemizi ziyaret ettiğinizde hangi verilerin hangi amaçlarla işlendiğini ve tercihlerinizi nasıl yönetebileceğinizi açıklar.</p>

      <h2>1. Tarayıcı Depolaması (LocalStorage) ve Oyun Kayıtları</h2>
      <p>Kayıt olmadan oyun oynayan ziyaretçilerimizin çerez onay durumu, son oynanan oyun listesi, misafir favori kütüphanesi ve klasik Flash oyunlarına ait yerel ilerleme verileri (<em>Ruffle SharedObject / save dosyaları</em>) yalnızca kendi cihazınızdaki tarayıcı <code>localStorage</code> alanında tutulur; sunucularımıza otomatik yüklenmez.</p>

      <h2>2. Üyelik, Yorum, Skor ve Bildirim Verileri</h2>
      <p>Kendi isteğinizle hesap oluşturduğunuzda veya yorum/skor/bildirim gönderdiğinizde gerekli minimum veriler (e-posta, seçtiğiniz kullanıcı adı/rumuz, paylaştığınız yorum metni, skor ve kütüphane kayıtları) <strong>Supabase</strong> bulut veritabanı altyapısında saklanır. E-posta adresiniz ve şifreleriniz üçüncü şahıslarla paylaşılmaz veya reklam listesi olarak satılmaz.</p>

      <h2>3. Google AdSense ve Üçüncü Taraf Reklam Çerezleri</h2>
      <p>Gekkotari, site barındırma ve geliştirme giderlerini karşılamak amacıyla <strong>Google AdSense</strong> ve yetkili üçüncü taraf reklam ortaklarından yararlanır. Bu kapsamda:</p>
      <ul>
        <li>Google dahil üçüncü taraf tedarikçiler, kullanıcının bu web sitesine veya internetteki diğer sitelere yaptığı önceki ziyaretlere dayalı olarak reklam sunmak için <strong>çerezlerden</strong> (Google/DoubleClick DART çerezi dahil) yararlanır.</li>
        <li>Google’ın reklam çerezlerini kullanması, Google ve iş ortaklarının kullanıcılara sitemize ve internetteki diğer sitelere yaptıkları ziyaretlere göre reklam sunmasına olanak tanır.</li>
        <li>Kullanıcılar diledikleri zaman <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Reklam Ayarları</a> sayfasını ziyaret ederek kişiselleştirilmiş reklamları devre dışı bırakabilirler. Ayrıca alternatif olarak <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a> üzerinden üçüncü taraf tedarikçilerin kişiselleştirilmiş reklam çerezlerini kapatabilirsiniz.</li>
        <li>Google’ın reklam teknolojilerinde verileri nasıl kullandığı hakkında daha fazla bilgiye <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google Reklam Politikaları</a> sayfasından ulaşabilirsiniz.</li>
      </ul>

      <h2>4. Güvenlik, Günlük Kayıtları ve Altyapı</h2>
      <p>Sitemiz statik içerik sunumu, DDoS koruması ve proxy güvenliği için <strong>Cloudflare</strong> ağ altyapısını kullanır. Kötüye kullanım, bot trafiği ve ağ saldırılarını engellemek amacıyla standart geçici erişim başlıkları güvenlik politikaları çerçevesinde işlenebilir.</p>

      <h2>5. KVKK Haklarınız ve Veri Silme Talepleri</h2>
      <p>6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında hesabınızın, yorumlarınızın veya kişisel verilerinizin silinmesini istemek ve sorularınızı iletmek için <a href="mailto:gekkotari@gmail.com">gekkotari@gmail.com</a> adresine yazabilirsiniz.</p>
    `
  },
  {
    slug: 'kullanim-sartlari',
    title: 'Kullanım Şartları',
    metaDesc: 'Gekkotari web sitesi kullanım şartları, topluluk kuralları, yaş uygunluğu ve hizmet kapsamı.',
    bodyHtml: `
      <p><em>Son güncelleme: 28 Kasım 2026</em></p>
      <p><code>https://gekkotari.com</code> adresini ziyaret ederek veya sitede sunulan tarayıcı oyunları ile rehber içeriklerinden faydalanarak aşağıdaki kullanım şartlarını kabul etmiş sayılırsınız.</p>

      <h2>1. Hizmetin Kapsamı ve Kişisel Kullanım</h2>
      <p>Gekkotari üzerinde yer alan tüm Flash ve HTML5 oyunları, oynanış rehberleri ve skor özellikleri yalnızca kişisel ve ticari olmayan eğlence amaçlı ücretsiz erişime sunulmuştur. İçeriklerin otomatik botlarla kopyalanması, izinsiz çerçevelenmesi (hotlinking/scraping) veya proxy uç noktalarının harici sitelerce kullanılması yasaktır.</p>

      <h2>2. Topluluk ve Yorum Kuralları</h2>
      <ul>
        <li>Oyun sayfalarındaki yorum bölümleri ile geri bildirim formlarında hakaret, nefret söylemi, reklam/spam, oltalama (phishing) bağlantısı veya zararlı içerik paylaşmak kesinlikle yasaktır.</li>
        <li>Kural ihlali tespit edilen yorumlar önceden bildirim yapılmaksızın kaldırılır ve ilgili hesap kısıtlanabilir.</li>
      </ul>

      <h2>3. Fikri Mülkiyet ve Üçüncü Taraf İçerikler</h2>
      <p>Portalda yayınlanan tüm editoryal yazılar, rehberler, arayüz tasarımları ve yerli HTML5 kodları Gekkotari’ye; arşiv niteliğindeki klasik oyunların adları, logoları ve ticari markaları ise ilgili orijinal stüdyo ve hak sahiplerine aittir.</p>

      <h2>4. Sorumluluk Sınırı ve Süreklilik</h2>
      <p>Gekkotari tüm oyunları yayın öncesinde test etse de teknik bakım, öykünücü güncellemeleri veya hak sahiplerinin talepleri doğrultusunda dilediği zaman katalog içeriğini değiştirme veya kaldırma hakkını saklı tutar. Tarayıcı önbelleğinin kullanıcı tarafından temizlenmesinden doğabilecek yerel kayıt kayıplarından site sorumlu tutulamaz.</p>

      <h2>5. İletişim</h2>
      <p>Kullanım şartları hakkında sorularınız için <a href="/iletisim">İletişim sayfamızdan</a> veya <a href="mailto:gekkotari@gmail.com">gekkotari@gmail.com</a> üzerinden bize ulaşabilirsiniz.</p>
    `
  },
  {
    slug: 'telif-dmca',
    title: 'Telif Hakları & DMCA Kaldırma Bildirimi',
    metaDesc: 'Gekkotari telif hakları, dijital arşivleme ilkesi ve DMCA içerik kaldırma başvuru süreci.',
    bodyHtml: `
      <p><strong>Gekkotari</strong>, oyun geliştiricilerinin ve yayın stüdyolarının fikri mülkiyet haklarına tam saygı gösterir. Sitemizin amacı ticari hakları ihlal etmek değil, klasik web oyun kültürünü tanıtmak ve yasal çerçevede erişilebilir tutmaktır.</p>

      <h2>1. İçerik Barındırma Yaklaşımımız</h2>
      <ul>
        <li>HTML5 oyunları geliştiricinin sağladığı izinli sürümler veya doğrudan Gekkotari tarafından sıfırdan geliştirilen özgün açık web oyunlarından oluşur.</li>
        <li>Tarihsel Adobe Flash (<code>.swf</code>) oyunları ise kamuya açık dijital koruma arşivlerinden (<em>Internet Archive vb.</em>) Ruffle emülatörü aracılığıyla salt oynanış amacıyla çağrılır.</li>
      </ul>

      <h2>2. Telif / DMCA Kaldırma Talebi Nasıl Gönderilir?</h2>
      <p>Eğer sitemizde bağlantısı verilen bir oyunun, görselin veya metnin telif hakkı sahibi ya da yetkili hukuki temsilcisiyseniz ve kaldırılmasını talep ediyorsanız lütfen aşağıdaki bilgileri içeren bir e-posta gönderin:</p>
      <ul>
        <li>Telif hakkına konu olan oyunun veya eserin adı ve Gekkotari üzerindeki tam URL adresi</li>
        <li>Hak sahipliğinizi veya yetkili temsilci olduğunuzu doğrulayan resmi bilgileriniz</li>
        <li>İletişim kurulabilecek kurumsal e-posta adresiniz ve ad-soyad bilginiz</li>
      </ul>

      <h2>3. İnceleme ve Kaldırma Süresi</h2>
      <p>Geçerli telif bildirimlerinizi <a href="mailto:gekkotari@gmail.com">gekkotari@gmail.com</a> adresine veya <a href="/iletisim">İletişim sayfasına</a> ilettiğinizde, talebiniz genellikle <strong>24–48 saat içerisinde</strong> incelenir ve ilgili içerik yayından kalıcı olarak kaldırılır.</p>
    `
  },
  {
    slug: 'iletisim',
    title: 'İletişim & Destek',
    metaDesc: 'Gekkotari iletişim bilgileri: oyun istekleri, teknik destek, reklam iş birlikleri ve telif bildirimleri için gekkotari@gmail.com.',
    bodyHtml: `
      <p><strong>Gekkotari</strong> hakkındaki görüşlerinizi, eklenmesini istediğiniz oyunları, teknik hata bildirimlerinizi veya kurumsal/telif hakları taleplerinizi bize doğrudan iletebilirsiniz.</p>

      <div class="row g-3 my-3">
        <div class="col-md-6">
          <div class="editorial-faq-item h-100">
            <h5><i class="fas fa-envelope me-2 text-success"></i>E-posta İletişimi</h5>
            <p>Genel destek, KVKK, telif/DMCA bildirimleri ve iş birlikleri için:<br><a href="mailto:gekkotari@gmail.com"><strong>gekkotari@gmail.com</strong></a></p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="editorial-faq-item h-100">
            <h5><i class="fas fa-clock me-2 text-success"></i>Yanıt Süremiz</h5>
            <p>Teknik sorun ve telif talepleri öncelikli olarak incelenir ve genellikle <strong>24–48 saat içinde</strong> yanıtlanır.</p>
          </div>
        </div>
      </div>

      <h2>Hızlı Bildirim / Oyun İste Formu</h2>
      <p>Aşağıdaki butonu kullanarak site içi bildirim penceresini açabilir; açılmayan bir oyunu, istediğiniz yeni bir oyunu veya önerinizi tek tıkla editör ekibimize gönderebilirsiniz.</p>
      <p>
        <button type="button" onclick="openFeedbackModal('Oneri', '')" class="btn btn-primary-custom px-4">
          <i class="fas fa-paper-plane me-2"></i>Bildirim / İletişim Formunu Aç
        </button>
      </p>

      <h2>Sık Başvurulan Konular</h2>
      <ul>
        <li><strong>Çalışmayan Oyun Bildirimi:</strong> Oyun sayfasının altındaki <em>Bildir</em> butonunu kullanmanız hangi oyunda hata yaşandığını otomatik olarak ekibimize iletir.</li>
        <li><strong>Gizlilik ve Veri Silme:</strong> Hesabınıza veya yorumlarınıza ait verilerin silinmesi için <a href="/gizlilik">Gizlilik Politikası</a> sayfasındaki adımları takip ederek e-posta gönderebilirsiniz.</li>
        <li><strong>Telif Hakları (DMCA):</strong> Hak sahiplerinin kaldırma talepleri <a href="/telif-dmca">Telif &amp; DMCA</a> prosedürümüze uygun biçimde derhal işleme alınır.</li>
      </ul>
    `
  }
];

export const SERIES_SPOTLIGHTS = {
  'fireboy-watergirl': 'Ateş ve Su (Fireboy & Watergirl) serisi, iki farklı element karakterinin aynı anda tuzakları, renkli havuzları ve fizik kaldıraçlarını aşmasına dayanan ikonik bir iş birliği platform bulmacasıdır.',
  'papas-restaurants': "Flipline Studios imzalı Papa's serisi, sipariş alma, pişirme, malzeme dizme ve kesim istasyonları arasında hızlı zaman yönetimi kurmayı gerektiren kült restoran simülasyonlarından oluşur.",
  'bloons': 'Ninja Kiwi tarafından yaratılan Bloons serisi, maymun kulelerinin yerleşimi, kamuflaj/kurşun balonlara karşı yükseltme seçimleri ve muz çiftliği ekonomisiyle kule savunma türünün temel taşlarındandır.',
  'kingdom-rush': 'Ironhide Game Studio klasiklerinden Kingdom Rush, okçu, büyücü, topçu ve kışla kulelerini kahraman kontrolü ve destek büyüleriyle birleştiren yüksek kaliteli bir strateji serisidir.',
  'stick-war': 'Inamorta kıtasındaki uluslara karşı altın madenciliği yapıp okçu, büyücü, mızrakçı ve devlerden ordu kurduğunuz Stick War, gerçek zamanlı çöp adam stratejisinin öncüsüdür.',
  'age-of-war': 'Çağlar Boyu Savaş (Age of War), Taş Devri’nden başlayıp düşman üssünü yıkmak için deneyim puanlarıyla çağ atladığınız efsanevi bir hat savaşı (tug-of-war) serisidir.',
  'swords-and-sandals': 'Swords and Sandals serisi; karakter özelleştirme, silah/zırh dükkanı ve sıra tabanlı gladyatör arena düellolarını harmanlayan unutulmaz bir tarayıcı RPG klasiğidir.',
  'hobo': 'Klasik Flash mizahıyla tanınan Hobo serisi, şehir sokaklarından hapishane ve uzaya uzanan bölümlerde yeni tuş kombinasyonları açarak ilerlenen bir beat-em-up aksiyon dizisidir.',
  'henry-stickmin': 'Henry Stickmin serisi, her sahnede sunulan absürt veya akılcı eşya seçenekleriyle onlarca komik başarısızlık animasyonu ve alternatif son sunan interaktif bir macera dizisidir.',
  'red-ball': 'Fizik tabanlı Red Ball serisi, yuvarlanan kırmızı topla hareketli platformları, tuzakları ve kutu bulmacalarını aşarak bölüm sonu bayrağına ulaşmaya dayanır.',
  'snail-bob': 'Snail Bob serisinde doğrudan salyangozu değil, yol üzerindeki düğmeleri, köprüleri ve kaldıraçları yöneterek sevimli Bob’u tuzaklardan sağ salim çıkışa ulaştırırsınız.',
  'bomb-it': 'Renkli robotlarla labirentte bombalar yerleştirip duvarları kırarak hız, ekstra bomba ve kalkan güçlendirmeleri topladığınız Bomb It serisi, yerel 2 kişilik eğlencenin zirvesidir.',
  'bad-ice-cream': 'Nitrome klasiği Bad Ice-Cream, buz blokları oluşturup kırarak düşmanların yolunu kestiğiniz ve tüm meyveleri toplamaya çalıştığınız 1 ve 2 kişilik bir arcade serisidir.',
  'sports-heads': 'Koca Kafalar (Sports Heads) serisi, sade kafa vuruşu fiziği ve sahada beliren sürpriz güçlendirmelerle dakikalar içinde kıran kırana maçlar oynanan klasik bir spor dizisidir.',
  'sift-heads': 'Vinnie ve ekibinin suç örgütleriyle yüzleştiği Sift Heads serisi, hikâye anlatımıyla nişancı mekaniklerini ve keskin nişancı görevlerini birleştiren bir aksiyon dizisidir.',
  'strike-force-heroes': 'Strike Force Heroes, farklı asker sınıfları, seviye atladıkça açılan geniş silah cephaneliği ve dinamik arena haritalarıyla 2D nişancı türünün en kapsamlı Flash serilerindendir.',
  'submachine': 'Mateusz Skutnik tarafından tasarlanan Submachine, gizemli mekanik odaları, notları ve birbirine bağlı şifreleri çözerek ilerlediğiniz derin bir point-and-click kaçış serisidir.',
  'cube-escape': 'Rusty Lake evreninin Cube Escape serisi, sıra dışı nesne bulmacaları ve sürükleyici dedektif hikâyesiyle klasik oda kaçış oyunlarının kült örneklerinden biridir.',
  'gemcraft': 'GemCraft, farklı renk ve özelliklere sahip mücevherleri kulelere yerleştirip birleştirerek güçlendirdiğiniz derin matematikli bir kule savunma serisidir.',
  'feudalism': 'Feudalism serisi, seçtiğiniz kahramanla açık dünya haritasında şehirler fethedip asker topladığınız köklü bir Flash aksiyon-RPG deneyimi sunar.',
  'cactus-mccoy': 'Flipline Studios yapımı Cactus McCoy, onlarca farklı yakın dövüş ve ateşli silahı deneyimleyerek gizli hazineleri topladığınız hızlı bir platform-dövüş serisidir.',
  'earn-to-die': 'Zombi istilası altındaki çölde hurda araçlardan başlayıp roket takviyeli ve zırhlı makineler inşa ettiğiniz Earn to Die, fizik tabanlı yükseltme yarışlarının lideridir.',
  'motox3m': 'Moto X3M, testereli çukurlar, patlayan variller ve devasa rampalar arasında denge kurup havada takla atarak en iyi süreyi yakaladığınız klasik bir motor akrobasi serisidir.',
  'bleach-vs-naruto': 'Bleach vs Naruto serisi, ikonlaşmış anime karakterlerinin özel kombolarını, yardımcı çağrılarını ve nihai saldırılarını tek veya 2 kişilik modda karşı karşıya getirir.',
  'ben-10': 'Ben 10 Flash oyunları, Omnitrix uzaylı formlarının farklı fiziksel güçlerini doğru engelde kullanmayı gerektiren klasik çizgi film maceralarıdır.',
  'vex': 'Çöp adam parkurunun sınırlarını zorlayan Vex serisi, duvar tırmanışı, yüzme ve tuzaklardan milimetrik kaçışlarla hız rekoru kırmaya odaklanır.',
  'plazma-burst': 'Bilim kurgu temalı Plazma Burst serisi, gerçekçi ragdoll fiziği, zaman yavaşlatma (bullet time) ve plazma silahlarıyla tempolu bir 2D nişancı deneyimi yaşatır.',
  'zombotron': 'Gezegenin terk edilmiş tesislerinde zombilere ve robotlara karşı çevre patlayıcılarını da silah olarak kullandığınız Zombotron, yoğun aksiyonlu bir bilim kurgu serisidir.',
  'monkey-go-happy': 'Her bölümde çevredeki gizli ipuçlarını ve mekanizmaları çözerek mutsuz maymunları sevindirmeye çalıştığınız Monkey GO Happy, her yaştan bulmaca severin favorisidir.',
  'cover-orange': 'Cover Orange serisinde elinizdeki sandık, varil ve tekerlek nesnelerini doğru açıyla bırakarak portakalları zehirli asit yağmurundan korursunuz.',
  'duck-life': 'Kendi ördek yavrunuzu koşu, yüzme ve uçuş antrenmanlarıyla şampiyonaya hazırladığınız Duck Life, sade ama bağlayıcı bir spor-simülasyon dizisidir.'
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeJsonScript(obj) {
  return JSON.stringify(obj).replace(/<\//g, '<\\/');
}

export function getCategorySlug(catName) {
  return CATEGORY_META[catName]?.slug || 'genel';
}

export function renderStaticHeader(categories = [], gameCount = 785, activeKey = '') {
  const catLinks = categories
    .map((k) => {
      const slug = getCategorySlug(k.kategori_adi);
      return `<li><a class="dropdown-item" href="/kategori/${slug}"><i class="${escapeHtml(k.ikon)} me-2"></i>${escapeHtml(k.kategori_adi)}</a></li>`;
    })
    .join('');

  return `<header class="site-header">
        <div class="container-xl">
            <div class="row align-items-center g-2">
                <div class="col-lg-3 col-md-4 col-6">
                    <a class="brand-logo" href="/">
                        <i class="fas fa-gamepad"></i>
                        <span>Gekkotari</span>
                    </a>
                </div>
                <div class="col-lg-5 col-md-4 d-none d-md-block">
                    <form class="search-form" action="/kategori.html" method="GET">
                        <div class="search-wrapper">
                            <input type="text" name="arama" class="search-input" placeholder="${escapeHtml(String(gameCount))} doğrulanmış oyunda ara (Ateş ve Su, Stick War, Feodalizm...)" autocomplete="off">
                            <button type="submit" class="search-btn" aria-label="Ara"><i class="fas fa-search"></i></button>
                            <div class="search-autocomplete"></div>
                        </div>
                    </form>
                </div>
                <div class="col-lg-4 col-md-4 col-6 text-end" id="userArea">
                    <a href="/giris.html" class="btn btn-outline-light btn-sm me-2 btn-auth">
                        <i class="fas fa-sign-in-alt"></i> <span class="d-none d-sm-inline">Giriş</span>
                    </a>
                    <a href="/kayit.html" class="btn btn-primary-custom btn-sm btn-auth">
                        <i class="fas fa-user-plus"></i> <span class="d-none d-sm-inline">Kayıt Ol</span>
                    </a>
                </div>
                <div class="col-12 d-md-none mt-2">
                    <form class="search-form" action="/kategori.html" method="GET">
                        <div class="search-wrapper">
                            <input type="text" name="arama" class="search-input" placeholder="Oyun ara (Stick War, Ateş ve Su...)" autocomplete="off">
                            <button type="submit" class="search-btn" aria-label="Mobilde Ara"><i class="fas fa-search"></i></button>
                            <div class="search-autocomplete"></div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </header>
    <nav class="navbar navbar-expand-lg site-nav sticky-top">
        <div class="container-xl">
            <button class="navbar-toggler border-secondary" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-label="Menüyü Aç">
                <span class="navbar-toggler-icon" style="filter:invert(1);"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav me-auto">
                    <li class="nav-item">
                        <a class="nav-link ${activeKey === 'index' ? 'active' : ''}" href="/"><i class="fas fa-home me-1"></i> Ana Sayfa</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link ${activeKey === 'kategori' ? 'active' : ''}" href="/kategori.html"><i class="fas fa-th-large me-1"></i> Tüm Oyunlar</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/kategori.html?mod=2%20Ki%C5%9Filik"><i class="fas fa-user-friends me-1"></i> 2 Kişilik</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link ${activeKey === 'rehber' ? 'active' : ''}" href="/rehberler"><i class="fas fa-book-open me-1"></i> Rehberler</a>
                    </li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown"><i class="fas fa-list me-1"></i> Kategoriler</a>
                        <ul class="dropdown-menu dropdown-menu-dark">${catLinks}</ul>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link ${activeKey === 'kutuphane' ? 'active' : ''}" href="/kutuphane.html"><i class="fas fa-bookmark me-1"></i> Kütüphanem</a>
                    </li>
                </ul>
                <ul class="navbar-nav ms-auto d-flex align-items-lg-center">
                    <li class="nav-item">
                        <a class="nav-link nav-feedback-pill" href="/iletisim" onclick="openFeedbackModal('Oyun İste', ''); return false;">
                            <i class="fas fa-comment-medical me-1"></i> Oyun İste / İletişim
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/oyun.html?random=1" onclick="rastgeleOyunAc(); return false;" title="Rastgele Oyun Aç">
                            <i class="fas fa-dice me-1" style="color:var(--primary);"></i> Rastgele
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>`;
}

export function renderStaticFooter() {
  return `<footer class="site-footer">
        <div class="container-xl">
            <div class="row g-4">
                <div class="col-lg-4 col-md-6">
                    <div class="footer-brand">
                        <a href="/" class="brand-logo">
                            <i class="fas fa-gamepad"></i>
                            <span>Gekkotari</span>
                        </a>
                        <p class="mt-3 text-muted small">Kurulum gerektirmeyen, tek tek oynanış testinden geçmiş klasik Flash oyunları, modern HTML5 yapımları ve Türkçe oyun rehberleri tek adreste.</p>
                    </div>
                </div>
                <div class="col-lg-2 col-md-6">
                    <h6 class="footer-title">Keşfet</h6>
                    <ul class="footer-links">
                        <li><a href="/">Ana Sayfa</a></li>
                        <li><a href="/kategori.html">Tüm Oyunlar</a></li>
                        <li><a href="/rehberler">Oyun Rehberleri</a></li>
                        <li><a href="/kategori/aksiyon">Aksiyon Oyunları</a></li>
                        <li><a href="/kategori/strateji">Strateji Oyunları</a></li>
                    </ul>
                </div>
                <div class="col-lg-3 col-md-6">
                    <h6 class="footer-title">Kurumsal &amp; Yasal</h6>
                    <ul class="footer-links">
                        <li><a href="/hakkimizda">Hakkımızda</a></li>
                        <li><a href="/gizlilik">Gizlilik &amp; Çerez Politikası</a></li>
                        <li><a href="/kullanim-sartlari">Kullanım Şartları</a></li>
                        <li><a href="/telif-dmca">Telif Hakları / DMCA</a></li>
                        <li><a href="/iletisim">İletişim &amp; Destek</a></li>
                    </ul>
                </div>
                <div class="col-lg-3 col-md-6">
                    <h6 class="footer-title">Destek &amp; İstek</h6>
                    <ul class="footer-contact">
                        <li><i class="fas fa-envelope"></i> gekkotari@gmail.com</li>
                        <li><i class="fas fa-globe"></i> gekkotari.com • Web Oyun Portalı</li>
                    </ul>
                    <a href="/iletisim" onclick="openFeedbackModal('Oyun İste', ''); return false;" class="btn btn-sm btn-outline-success mt-1">
                        <i class="fas fa-paper-plane me-1"></i> Oyun İste / Sorun Bildir
                    </a>
                </div>
            </div>
            <hr class="border-secondary my-4" style="opacity:0.25;">
            <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
                <p class="text-muted small mb-0">© 2026 Gekkotari Oyun Portalı. Tüm oyun markaları ilgili yapımcılarına aittir.</p>
                <a href="/admin.html" class="text-muted small"><i class="fas fa-shield-alt me-1"></i>Yönetim</a>
            </div>
        </div>
    </footer>`;
}

export function renderStaticGameCard(oyun, colClass = 'col') {
  const gorselRaw = oyun.gorsel || '';
  const gorsel = gorselRaw.startsWith('http') ? gorselRaw : '/' + gorselRaw.replace(/^\/+/, '');
  const renk = oyun.renk || CATEGORY_META[oyun.kategori_adi]?.color || '#2EE57A';
  const ikon = oyun.ikon || 'fas fa-gamepad';
  const hasImage = gorselRaw && gorselRaw !== 'default_game.png';
  const isSwf = String(oyun.oyun_linki || '').toLowerCase().endsWith('.swf');
  const is2P = Array.isArray(oyun.modlar) && oyun.modlar.includes('2 Kişilik');
  const gameUrl = `/oyun/${oyun.slug}`;

  let badgeColor = 'info text-dark';
  if (is2P || oyun.etiket === '2 Kişilik') badgeColor = 'success';
  else if (oyun.etiket === 'Popüler') badgeColor = 'warning text-dark';
  else if (oyun.etiket === 'Efsane') badgeColor = 'danger';
  else if (oyun.etiket === 'Yeni') badgeColor = 'success';

  const typePill = isSwf
    ? `<span class="badge bg-dark border border-secondary" style="position:absolute;bottom:7px;left:7px;z-index:2;font-size:0.64rem;opacity:0.92;"><i class="fas fa-bolt me-1 text-warning"></i>Flash</span>`
    : `<span class="badge bg-dark border border-secondary" style="position:absolute;bottom:7px;left:7px;z-index:2;font-size:0.64rem;opacity:0.92;"><i class="fab fa-html5 me-1 text-info"></i>HTML5</span>`;

  const posterHtml = hasImage
    ? `<div style="width:100%; height:100%; position:relative; background:linear-gradient(135deg, ${renk}55, var(--bg-darker)); display:flex; align-items:center; justify-content:center;">
           <img src="${escapeHtml(gorsel)}" alt="${escapeHtml(oyun.oyun_adi)}" loading="lazy" class="game-thumb"
                style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1;"
                onerror="this.style.display='none';">
           <div class="d-flex flex-column align-items-center justify-content:center text-center p-2" style="z-index:0;">
               <i class="${escapeHtml(ikon)} fa-2x mb-1" style="color:rgba(255,255,255,0.75);"></i>
               <span class="fw-bold text-white small px-1">${escapeHtml(oyun.oyun_adi)}</span>
           </div>
       </div>`
    : '';

  return `<article class="${colClass}">
        <div class="game-card h-100 d-flex flex-column">
            <a href="${gameUrl}" class="d-block game-thumb-wrapper text-decoration-none">
                ${posterHtml}
                ${(is2P || oyun.etiket) ? `<span class="game-badge bg-${badgeColor}">${escapeHtml(is2P ? '2 Kişilik' : oyun.etiket)}</span>` : ''}
                <span class="game-rating" data-game-rating="${escapeHtml(String(oyun.id))}" style="display:none;"><i class="fas fa-star"></i> </span>
                ${typePill}
            </a>
            <div class="game-info d-flex flex-column flex-grow-1">
                <a href="${gameUrl}" class="text-decoration-none">
                    <h4 class="game-title" title="${escapeHtml(oyun.oyun_adi)}">${escapeHtml(oyun.oyun_adi)}</h4>
                </a>
                <div class="game-stats mb-2">
                    <span class="game-category"><i class="${escapeHtml(ikon)} me-1"></i>${escapeHtml(oyun.kategori_adi)}</span>
                    <span><i class="fas fa-play me-1"></i><span data-game-plays="${escapeHtml(String(oyun.id))}">0</span></span>
                </div>
                <div class="d-flex gap-1 mt-auto">
                    <a href="${gameUrl}" class="btn btn-play flex-grow-1 text-center"><i class="fas fa-play me-1"></i>Oyna</a>
                    <button type="button" onclick="kutuphaneyeEkle(${escapeHtml(String(oyun.id))})" class="btn btn-add-library-icon" title="Kütüphaneye Ekle" aria-label="Kütüphaneye Ekle"><i class="fas fa-bookmark"></i></button>
                </div>
            </div>
        </div>
    </article>`;
}

export function buildGameEditorialHtml(game, seriesGames = []) {
  const catMeta = CATEGORY_META[game.kategori_adi] || CATEGORY_META.Aksiyon;
  const catSlug = catMeta.slug;
  const guide = GUIDES.find((g) => g.slug === catMeta.guideSlug) || GUIDES[0];
  const isSwf = String(game.oyun_linki || '').toLowerCase().endsWith('.swf');
  const mods = Array.isArray(game.modlar) ? game.modlar : [];
  const is2P = mods.includes('2 Kişilik');
  const seriesBlurbs = game.seri && SERIES_SPOTLIGHTS[game.seri]
    ? `<p>${escapeHtml(SERIES_SPOTLIGHTS[game.seri])}</p>`
    : '';
  const seriesLinks = seriesGames.filter((s) => String(s.id) !== String(game.id)).slice(0, 6);
  const seriesLinksHtml = seriesLinks.length
    ? `<p class="mb-2">Bu seride ilginizi çekebilecek diğer bölümler: ${seriesLinks.map((s) => `<a href="/oyun/${s.slug}">${escapeHtml(s.oyun_adi)}</a>`).join(', ')}.</p>`
    : '';

  const fallbackTip = isSwf
    ? (is2P
      ? 'Aynı klavyeyi iki kişi paylaşırken her oyuncunun elini farklı bir bölgeye yerleştirmesi tuş çakışmasını azaltır; Tuş Kilidi sayesinde ok tuşları sayfayı kaydırmaz.'
      : 'İlk dakikalarda tuş tepkilerini ve bölüm kurallarını tanıyıp oyun penceresi üstündeki Tam Ekran ve Kalite ayarlarıyla odaklanabilirsiniz.')
    : 'Bu HTML5 oyununu hem bilgisayarda fare/klavye ile hem de telefonunuzu yan çevirerek tam ekranda akıcı biçimde oynayabilirsiniz.';
  const effectiveTip = game.ipucu && game.ipucu.trim().length > 15 ? game.ipucu : fallbackTip;

  const techNote = isSwf
    ? `<strong>${escapeHtml(game.oyun_adi)}</strong>, klasik Adobe Flash (<code>.swf</code>) formatında geliştirilmiş olup Gekkotari üzerinde <strong>Ruffle WebAssembly</strong> emülatörü ile doğrudan tarayıcı içi güvenli alanda çalıştırılır. Ek program ya da eklenti kurmanıza gerek kalmaz; yüksek efektli sahnelerde üst araç çubuğundaki <em>Kalite</em> seçeneğini ayarlayabilirsiniz.`
    : `<strong>${escapeHtml(game.oyun_adi)}</strong>, modern web standartlarına uygun <strong>HTML5</strong> altyapısıyla çalışır ve hem masaüstü tarayıcılarda hem de dokunmatik mobil cihazlarda yüksek akıcılık sunar.`;

  const modeSummary = is2P
    ? 'Aynı cihaz üzerinden iki kişilik rekabet veya iş birliği modunu destekler.'
    : 'Tek oyunculu hikâye, bölüm ilerleyişi veya yüksek skor odaklı oynanış sunar.';

  return `
    <div class="editorial-guide-card editorial-article mb-4" id="gameEditorialSection">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
            <h2 class="mt-0 mb-0"><i class="fas fa-book-reader me-2"></i>${escapeHtml(game.oyun_adi)} Oynanış İncelemesi ve Rehberi</h2>
            <a href="/rehber/${guide.slug}" class="btn btn-sm btn-outline-success"><i class="fas fa-compass me-1"></i>${escapeHtml(guide.category)} Rehberi</a>
        </div>
        <p>${escapeHtml(game.aciklama)} ${escapeHtml(modeSummary)} <a href="/kategori/${catSlug}">${escapeHtml(game.kategori_adi)} oyunları</a> arasında sevilen özellikleriyle öne çıkan bu yapım, kurulum gerektirmeden ücretsiz oynanabilir.</p>
        ${seriesBlurbs}
        <p>${techNote}</p>

        <h3>Kontroller ve Oynanış İpuçları</h3>
        <p><strong>Temel Kontroller:</strong> ${escapeHtml(game.kontroller || 'Fare ve Klavye')}. ${escapeHtml(effectiveTip)}</p>
        ${seriesLinksHtml}

        <h3>Teknik Özellikler</h3>
        <table class="editorial-table my-3">
            <tr><th>Oyun Adı</th><td>${escapeHtml(game.oyun_adi)}</td></tr>
            <tr><th>Kategori</th><td><a href="/kategori/${catSlug}">${escapeHtml(game.kategori_adi)}</a></td></tr>
            <tr><th>Çalışma Altyapısı</th><td>${isSwf ? 'Flash (Ruffle WebAssembly 0.8.0)' : 'HTML5 Tarayıcı Motoru'}</td></tr>
            <tr><th>Oynanış Modları</th><td>${escapeHtml(mods.length ? mods.join(', ') : 'Tarayıcı Oyunu')}</td></tr>
            <tr><th>Önerilen Rehber</th><td><a href="/rehber/${guide.slug}">${escapeHtml(guide.title)}</a></td></tr>
        </table>

        <h3>Sıkça Sorulan Sorular</h3>
        <div class="editorial-faq-item">
            <h4>${escapeHtml(game.oyun_adi)} ücretsiz ve indirmesiz oynanır mı?</h4>
            <p>Evet. Oyunu başlatmak için hiçbir dosya indirmenize veya hesap açmanıza gerek yoktur; doğrudan Gekkotari sayfası üzerinden açılır.</p>
        </div>
        <div class="editorial-faq-item">
            <h4>Oyun içi ilerlemem kaydedilir mi?</h4>
            <p>${isSwf ? 'Ruffle öykünücüsü oyun kayıtlarını kendi tarayıcınızın yerel belleğinde saklar. Aynı cihaz ve tarayıcıyla döndüğünüzde kaldığınız yerden devam edebilirsiniz.' : 'HTML5 oyun ilerlemeleri tarayıcınızın yerel depolama alanında saklanır; üye olarak favori kütüphanenizi cihazlar arasında eşitleyebilirsiniz.'}</p>
        </div>
        <div class="editorial-faq-item mb-0">
            <h4>Mobilde veya dokunmatik ekranda nasıl kontrol ederim?</h4>
            <p>${isSwf ? 'Klavye ağırlıklı Flash oyunlarında oynatıcının üzerindeki Sanal Tuşlar düğmesini açarak dokunmatik yön ve aksiyon butonlarını kullanabilirsiniz.' : 'Ekranı yatay konuma çevirerek veya tam ekran modunu açarak dokunmatik kontrollerle rahatça oynayabilirsiniz.'}</p>
        </div>
    </div>`;
}

export function buildHomepageEditorialHtml(games, categories) {
  const guideCards = GUIDES.slice(0, 4).map((g) => `
      <div class="col-md-6 col-lg-3">
          <div class="guide-card">
              <span class="badge bg-success align-self-start mb-2">${escapeHtml(g.category)}</span>
              <h4 class="text-white fw-bold mb-2" style="font-size:1rem;line-height:1.35;">
                  <a href="/rehber/${g.slug}" class="text-white text-decoration-none">${escapeHtml(g.title)}</a>
              </h4>
              <p class="small text-muted mb-3 flex-grow-1">${escapeHtml(g.shortDesc)}</p>
              <a href="/rehber/${g.slug}" class="small fw-semibold" style="color:var(--primary-bright);">Rehberi Oku <i class="fas fa-arrow-right ms-1"></i></a>
          </div>
      </div>`).join('');

  const catSummaryLinks = categories.map((k) => {
    const slug = getCategorySlug(k.kategori_adi);
    const count = games.filter((g) => g.kategori_adi === k.kategori_adi).length;
    return `<a href="/kategori/${slug}" class="filter-btn"><i class="${escapeHtml(k.ikon)} me-1"></i>${escapeHtml(k.kategori_adi)} (${count})</a>`;
  }).join('');

  return `
    <section class="my-5">
        <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <h3 class="section-title mb-0"><i class="fas fa-book-open"></i> Oyun Rehberleri &amp; Taktikler</h3>
            <a href="/rehberler" class="text-muted small">Tüm Rehberleri Gör (${GUIDES.length}) <i class="fas fa-chevron-right ms-1"></i></a>
        </div>
        <div class="row g-3">${guideCards}</div>
    </section>

    <section class="editorial-guide-card editorial-article mb-4">
        <h2 class="mt-0">Gekkotari Nedir? Klasik Flash ve Modern HTML5 Oyun Arşivi</h2>
        <p><strong>Gekkotari</strong>, Adobe Flash Player desteğinin sona ermesinin ardından internetten silinmeye yüz tutmuş klasik tarayıcı oyunları ile günümüzün hızlı HTML5 yapımlarını tek bir güvenli portalda buluşturan Türkçe oyun platformudur. Kataloğumuzdaki <strong>${games.length} oyunun</strong> tamamı yayına alınmadan önce açılış, ses ve kontrol testlerinden geçirilir.</p>
        <p>Efsanevi <strong>Ateş ve Su 1–6</strong>, <strong>Stick War</strong>, <strong>Çağlar Boyu Savaş</strong>, <strong>Papa's Restoran Serisi</strong>, <strong>Bloons TD 1–5</strong>, <strong>Swords and Sandals</strong> ve <strong>Hobo</strong> gibi Flash klasikleri, açık kaynaklı <strong>Ruffle WebAssembly</strong> teknolojisiyle eklenti kurmadan çalışır. Masaüstü oyuncular için Tuş Kilidi ve Geniş Mod, mobil ziyaretçiler için ise dokunmatik Sanal Tuşlar sunulur.</p>

        <h3>Kategorilere Göre Hızlı Keşif</h3>
        <div class="d-flex flex-wrap gap-2 my-3">${catSummaryLinks}</div>

        <h3>Sıkça Sorulan Sorular</h3>
        <div class="editorial-faq-item">
            <h4>Oyunları oynamak için eklenti veya dosya indirmem gerekir mi?</h4>
            <p>Hayır. Gekkotari’deki tüm HTML5 ve Flash oyunları doğrudan tarayıcınız içinde çalışır; herhangi bir ek uygulama kurulumu gerektirmez.</p>
        </div>
        <div class="editorial-faq-item">
            <h4>Telefondan hangi oyunlar oynanabilir?</h4>
            <p>HTML5 oyunlarının tamamı mobil dokunmatik ekrana tam uyumludur. Klasik Flash oyunlarında ise oynatıcı araç çubuğundaki <em>Sanal Tuşlar</em> seçeneği ile dokunmatik yön ve aksiyon butonlarını açabilirsiniz.</p>
        </div>
        <div class="editorial-faq-item mb-0">
            <h4>Gekkotari ile ilgili sorularımı veya oyun isteklerimi nasıl iletebilirim?</h4>
            <p>Üst menüdeki <em>Oyun İste / İletişim</em> butonunu, <a href="/iletisim">İletişim sayfamızı</a> veya <a href="mailto:gekkotari@gmail.com">gekkotari@gmail.com</a> adresini kullanarak ekibimize doğrudan ulaşabilirsiniz.</p>
        </div>
    </section>`;
}

export function buildCategoryEditorialHtml(catName, catGames, relatedGuides = []) {
  const meta = CATEGORY_META[catName];
  if (!meta) return '';
  const topList = catGames.slice(0, 6).map((g) => `<a href="/oyun/${g.slug}">${escapeHtml(g.oyun_adi)}</a>`).join(', ');
  const guideLinks = relatedGuides.slice(0, 3).map((g) => `<a href="/rehber/${g.slug}">${escapeHtml(g.title)}</a>`).join(' • ');

  return `
    <section class="editorial-guide-card editorial-article mt-5">
        <h2 class="mt-0">${escapeHtml(meta.title)} Hakkında</h2>
        ${meta.intro.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n')}
        ${topList ? `<p><strong>Öne Çıkan Başlangıç Önerileri:</strong> ${topList}.</p>` : ''}
        <h3>Oynanış İpuçları</h3>
        <ul>
            ${meta.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join('\n')}
        </ul>
        ${guideLinks ? `<p><strong>İlgili Rehberler:</strong> ${guideLinks}</p>` : ''}
        <h3>Sıkça Sorulan Sorular</h3>
        ${meta.faqs.map((f, idx) => `<div class="editorial-faq-item ${idx === meta.faqs.length - 1 ? 'mb-0' : ''}"><h4>${escapeHtml(f.q)}</h4><p>${escapeHtml(f.a)}</p></div>`).join('\n')}
    </section>`;
}

function wrapEditorialShell({
  title,
  metaDesc,
  canonicalUrl,
  includeAdsense = true,
  schemaJsonList = [],
  bodyHtml,
  categories,
  gameCount,
  activeKey,
  extraHead = '',
}) {
  const adTags = includeAdsense
    ? `<meta name="google-adsense-account" content="ca-pub-7220337370405776">
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7220337370405776" crossorigin="anonymous"></script>`
    : '';
  const schemas = schemaJsonList
    .map((s) => `<script type="application/ld+json">${escapeJsonScript(s)}</script>`)
    .join('\n    ');

  return `<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <base href="/">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${escapeHtml(metaDesc)}">
    <meta name="robots" content="index, follow, max-image-preview:large">
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="Gekkotari">
    <meta property="og:locale" content="tr_TR">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(metaDesc)}">
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
    <meta property="og:image" content="${SITE}/assets/icon-512.png">
    <meta name="theme-color" content="#2ee57a">
    <link rel="manifest" href="/manifest.json">
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
    <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png">
    <title>${escapeHtml(title)}</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/assets/css/style.css?v=15">
    ${adTags}
    ${schemas}
    ${extraHead}
</head>
<body>
<div id="siteHeaderMount">${renderStaticHeader(categories, gameCount, activeKey)}</div>
${bodyHtml}
<div id="siteFooterMount">${renderStaticFooter()}</div>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<script src="/assets/js/ads-config.js?v=13"></script>
<script src="/assets/js/supabase-sync.js?v=12"></script>
<script src="/assets/js/games-data.js?v=27"></script>
<script src="/assets/js/common.js?v=26"></script>
<script>
document.addEventListener('DOMContentLoaded', () => {
    renderHeader(${JSON.stringify(activeKey === 'rehber' ? 'rehberler' : 'sayfa.html')});
    renderFooter();
});
</script>
</body>
</html>`;
}

export function renderGuideArticlePage(guide, allGuides, categories, gameCount) {
  const canonicalUrl = `${SITE}/rehber/${guide.slug}`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.shortDesc,
    author: { '@type': 'Organization', name: 'Gekkotari Editör Ekibi' },
    publisher: { '@type': 'Organization', name: 'Gekkotari', url: SITE },
    datePublished: guide.updatedAt,
    dateModified: guide.updatedAt,
    mainEntityOfPage: canonicalUrl,
    image: `${SITE}/assets/icon-512.png`,
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Oyun Rehberleri', item: `${SITE}/rehberler` },
      { '@type': 'ListItem', position: 3, name: guide.title, item: canonicalUrl },
    ],
  };

  const otherGuides = allGuides.filter((g) => g.slug !== guide.slug).slice(0, 4);
  const bodyHtml = `
  <main class="container-xl my-4">
      <nav aria-label="breadcrumb" class="gekkotari-breadcrumb">
          <a href="/"><i class="fas fa-home me-1"></i>Ana Sayfa</a>
          <span>/</span>
          <a href="/rehberler">Oyun Rehberleri</a>
          <span>/</span>
          <span class="text-white fw-semibold">${escapeHtml(guide.title)}</span>
      </nav>
      <div class="row g-4">
          <div class="col-lg-8">
              <article class="editorial-guide-card editorial-article">
                  <div class="d-flex flex-wrap gap-2 align-items-center mb-2">
                      <span class="badge bg-success">${escapeHtml(guide.category)}</span>
                      <span class="small text-muted"><i class="fas fa-clock me-1"></i>${escapeHtml(guide.readTime)}</span>
                      <span class="small text-muted"><i class="fas fa-calendar me-1"></i>Güncelleme: ${escapeHtml(guide.updatedAt)}</span>
                  </div>
                  <h1 class="text-white fw-bold mb-3" style="font-size:1.75rem;">${escapeHtml(guide.title)}</h1>
                  <p class="lead" style="color:var(--text-primary);font-size:1.05rem;">${escapeHtml(guide.shortDesc)}</p>
                  <hr class="border-secondary my-3" style="opacity:0.25;">
                  ${guide.bodyHtml}
              </article>
          </div>
          <aside class="col-lg-4">
              <div class="editorial-guide-card mb-3">
                  <h5 class="text-white fw-bold mb-3"><i class="fas fa-play-circle me-2 text-success"></i>Rehberde Geçen Oyunlar</h5>
                  <div class="d-grid gap-2">
                      ${guide.relatedGames.map((rg) => `<a href="/oyun/${rg.slug}" class="btn btn-sm btn-outline-success text-start"><i class="fas fa-gamepad me-2"></i>${escapeHtml(rg.name)}</a>`).join('')}
                  </div>
              </div>
              <div class="editorial-guide-card">
                  <h5 class="text-white fw-bold mb-3"><i class="fas fa-book-open me-2 text-success"></i>Diğer Rehberler</h5>
                  <ul class="footer-links mb-0">
                      ${otherGuides.map((og) => `<li class="mb-2"><a href="/rehber/${og.slug}">${escapeHtml(og.title)}</a></li>`).join('')}
                  </ul>
              </div>
          </aside>
      </div>
  </main>`;

  return wrapEditorialShell({
    title: `${guide.title} - Gekkotari`,
    metaDesc: guide.shortDesc,
    canonicalUrl,
    includeAdsense: true,
    schemaJsonList: [articleSchema, breadcrumbSchema],
    bodyHtml,
    categories,
    gameCount,
    activeKey: 'rehber',
  });
}

export function renderGuidesIndexPage(allGuides, categories, gameCount) {
  const canonicalUrl = `${SITE}/rehberler`;
  const bodyHtml = `
  <main class="container-xl my-4">
      <nav aria-label="breadcrumb" class="gekkotari-breadcrumb">
          <a href="/"><i class="fas fa-home me-1"></i>Ana Sayfa</a>
          <span>/</span>
          <span class="text-white fw-semibold">Oyun Rehberleri</span>
      </nav>
      <div class="editorial-guide-card editorial-article mb-4">
          <h1 class="text-white fw-bold mb-2" style="font-size:1.85rem;"><i class="fas fa-book-open me-2 text-success"></i>Gekkotari Oyun Rehberleri &amp; Taktik Kütüphanesi</h1>
          <p class="mb-0">Klasik Flash ve modern HTML5 oyunlarında yüksek skor almanıza, takıldığınız bölümleri geçmenize ve tarayıcı performansını artırmanıza yardımcı olan özgün Türkçe rehberlerimiz.</p>
      </div>
      <div class="row g-3">
          ${allGuides.map((g) => `
          <div class="col-md-6">
              <article class="guide-card">
                  <div class="d-flex justify-content-between align-items-center mb-2">
                      <span class="badge bg-success">${escapeHtml(g.category)}</span>
                      <small class="text-muted">${escapeHtml(g.readTime)}</small>
                  </div>
                  <h2 class="text-white fw-bold mb-2" style="font-size:1.15rem;">
                      <a href="/rehber/${g.slug}" class="text-white text-decoration-none">${escapeHtml(g.title)}</a>
                  </h2>
                  <p class="small text-muted flex-grow-1">${escapeHtml(g.shortDesc)}</p>
                  <div class="d-flex justify-content-between align-items-center mt-2">
                      <small class="text-muted">Güncelleme: ${escapeHtml(g.updatedAt)}</small>
                      <a href="/rehber/${g.slug}" class="btn btn-sm btn-outline-success">Rehberi Oku <i class="fas fa-arrow-right ms-1"></i></a>
                  </div>
              </article>
          </div>`).join('')}
      </div>
  </main>`;

  return wrapEditorialShell({
    title: 'Oyun Rehberleri ve Taktikler - Gekkotari',
    metaDesc: 'Ateş ve Su, Papa’s restoranları, Bloons TD, Kingdom Rush, Stick War, 2048 ve Ruffle Flash rehberleri Gekkotari’de.',
    canonicalUrl,
    includeAdsense: true,
    bodyHtml,
    categories,
    gameCount,
    activeKey: 'rehber',
  });
}

export function renderTrustPage(page, categories, gameCount) {
  const canonicalUrl = `${SITE}/${page.slug}`;
  const navItems = [
    { slug: 'hakkimizda', icon: 'fas fa-info-circle', label: 'Hakkımızda' },
    { slug: 'gizlilik', icon: 'fas fa-user-shield', label: 'Gizlilik & Çerezler' },
    { slug: 'kullanim-sartlari', icon: 'fas fa-file-contract', label: 'Kullanım Şartları' },
    { slug: 'telif-dmca', icon: 'fas fa-balance-scale', label: 'Telif & DMCA' },
    { slug: 'iletisim', icon: 'fas fa-envelope', label: 'İletişim & Destek' },
  ];

  const bodyHtml = `
  <main class="container-xl my-5">
      <div class="row g-4 justify-content-center">
          <div class="col-lg-3">
              <div class="page-content p-3">
                  <h6 class="footer-title mb-3">Kurumsal Sayfalar</h6>
                  <div class="d-grid gap-2">
                      ${navItems.map((it) => `<a href="/${it.slug}" class="filter-btn ${it.slug === page.slug ? 'active' : ''}"><i class="${it.icon}"></i> ${escapeHtml(it.label)}</a>`).join('')}
                  </div>
              </div>
          </div>
          <div class="col-lg-9">
              <div class="page-content editorial-article">
                  <h1 class="mb-4" style="color: var(--primary-bright); font-weight: 800; font-size: 1.8rem;">${escapeHtml(page.title)}</h1>
                  <div>${page.bodyHtml}</div>
                  <hr class="border-secondary my-4" style="opacity:0.25;">
                  <div class="d-flex gap-2 flex-wrap">
                      <a href="/" class="btn btn-primary-custom"><i class="fas fa-arrow-left me-2"></i>Ana Sayfaya Dön</a>
                      <a href="/rehberler" class="btn btn-outline-light"><i class="fas fa-book-open me-2"></i>Oyun Rehberleri</a>
                  </div>
              </div>
          </div>
      </div>
  </main>`;

  return wrapEditorialShell({
    title: `${page.title} - Gekkotari`,
    metaDesc: page.metaDesc,
    canonicalUrl,
    includeAdsense: false,
    bodyHtml,
    categories,
    gameCount,
    activeKey: page.slug,
  });
}
