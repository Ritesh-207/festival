/* References for every festival and historical place.
   Entry: [kind, source, where in the source, how it relates, parallel?]
   kind: S = scripture / sacred text, H = history / chronicle / scholarship, L = literature, O = official record.
   parallel = 1 when the text is a thematic parallel and does not describe the festival or place by name. */
(function () {
  var S = function (a, b, c, p) { return ['S', a, b, c, p ? 1 : 0]; };
  var H = function (a, b, c, p) { return ['H', a, b, c, p ? 1 : 0]; };
  var L = function (a, b, c, p) { return ['L', a, b, c, p ? 1 : 0]; };
  var O = function (a, b, c, p) { return ['O', a, b, c, p ? 1 : 0]; };

  /* shared entries */
  var GAZ_SATARA = O('Gazetteer of the Bombay Presidency, Vol. XIX: Satara (1885)', 'Chapters on history, places and fairs', 'Colonial-era record of Satara district, its temples, fairs and hill forts.');
  var GAZ_KOLHAPUR = O('Gazetteer of the Bombay Presidency, Vol. XXIV: Kolhapur (1886)', 'Chapters on places and fairs', 'Colonial-era record of Kolhapur, its temples, fairs and royal house.');
  var GAZ_POONA = O('Gazetteer of the Bombay Presidency, Vol. XVIII: Poona (1885)', 'Parts on history and places', 'Colonial-era record of Pune district, its forts and Peshwa-era sites.');
  var GAZ_NAGPUR = O('Maharashtra State Gazetteers: Nagpur District (1966)', 'History and places of interest', 'Official district record for Nagpur and nearby sites.');
  var EDWARDES = O('S. M. Edwardes, The Gazetteer of Bombay City and Island (1909)', 'Volumes on history and places', 'Standard early record of Mumbai’s forts, churches and monuments.');
  var UNESCO_MML = O('UNESCO World Heritage List: Maratha Military Landscapes of India (2025)', 'Serial site of twelve forts', 'Lists this fort among the twelve Maratha forts recognised in 2025.');
  var DHERE = H('R. C. Dhere, Maharashtrache Upasya Daivat (1964)', 'Chapters on the folk deities', 'Standard Marathi study of Maharashtra’s kuladevatas and folk gods.');
  var SONTHEIMER = H('G.-D. Sontheimer, Pastoral Deities in Western India (Oxford University Press, 1989)', 'Chapters on Khandoba and Vitthal', 'Scholarly study of Khandoba and the shepherd traditions behind many yatras.');
  var SABHASAD = H('Sabhasad Bakhar (1697)', 'Account of Shivaji Maharaj’s campaigns', 'Early Marathi chronicle of Shivaji Maharaj’s life.');
  var SHIVABHARAT = L('Shivabharat of Kavindra Paramananda (17th century)', 'Sanskrit epic on Shivaji Maharaj', 'Contemporary Sanskrit poem on Shivaji Maharaj’s life and campaigns.');
  var MANU_FORT = S('Manusmriti', '7.70', 'Names six kinds of fort, including hill (giri), forest (vriksha) and water forts, and advises a ruler to live in one.');
  var DEVI_MAHATMYA = S('Devi Mahatmya (Durga Saptashati, Markandeya Purana)', 'Chapters 2–4', 'Durga’s fight with Mahishasura, the story recited through Navaratri.');
  var DEVI_BHAG3 = S('Devi Bhagavata Purana', 'Book 3', 'Contains the teaching on how Navaratri worship is observed.');
  var VIRATA = S('Mahabharata', 'Virata Parva', 'The Pandavas take their hidden weapons from the shami tree, the origin of weapon worship on Dasara.');
  var GITA_FARM = S('Bhagavad Gita', '3.14 and 15.13', 'Krishna says beings live on food, food comes from rain, and he nourishes all plants as the moon, a farmer’s view of the seasons.', 1);
  var SURYA_SIDDHANTA = S('Surya Siddhanta', 'Chapter 1 and the chapters on the sun’s motion', 'Ancient Indian astronomy text on the sun’s path, the basis for reckoning the solstices and Sankranti.', 1);
  var GANESHA = [
    S('Ganapati Atharvashirsha (Upanishad)', 'Whole text', 'The hymn chanted at Ganesh aartis and abhishek during the festival.'),
    S('Ganesha Purana', 'Upasana Khanda and Krida Khanda', 'The main Puranic account of Ganesha’s birth, deeds and worship.')
  ];
  var GUDI = [
    S('Brahma Purana tradition, quoted in Hemadri’s Chaturvargachintamani (13th century)', 'Section on Chaitra Shukla Pratipada', 'Says Brahma began creation on this day, which is why it opens the new year. Hemadri was a minister of the Yadavas of Devagiri.'),
    S('Valmiki Ramayana', 'Yuddha Kanda, closing chapters', 'Rama’s return to Ayodhya and coronation, the story popularly tied to the day. The Ramayana itself does not name Gudi Padwa.', 1),
    S('Bhagavad Gita', '10.35', 'Krishna names spring, the season of flowers, as his own among the seasons, a fitting verse for a spring new year.', 1),
    H('Shalivahana Shaka era (from 78 CE)', 'Traditional Maharashtra calendar', 'The era whose year begins on Chaitra Shukla Pratipada; Gudi Padwa is often linked to Shalivahana’s victory.')
  ];
  var HOLI_VERS = [
    S('Bhagavata Purana', 'Canto 7, chapters 5–10', 'The story of the young devotee Prahlada and his father Hiranyakashipu.'),
    S('Narada Purana and Bhavishya Purana', 'Sections on Phalguna Purnima', 'Describe the Holika bonfire observance and its legend.')
  ];

  var FEST = {
    'pune-ganeshotsav': GANESHA.concat([
      S('Bhagavad Gita', '9.26', 'Krishna accepts even a leaf, flower, fruit or water offered with love, the idea behind simple offerings of durva and red flowers.', 1),
      H('Kesari (newspaper edited by Lokmanya Tilak), 1893–94 issues', 'Articles and appeals on the public festival', 'Tilak’s paper promoted the sarvajanik Ganeshotsav in Pune.'),
      H('Lokmanya Tilak, Srimad Bhagavad Gita Rahasya (1915)', 'Chapters on karma-yoga', 'Written in Mandalay jail; his reading of the Gita as a call to action is often linked to his public campaigns.', 1)
    ]),
    'pune-gudi-padwa': GUDI,
    'pune-ashadhi-wari': [
      L('Dnyaneshwari (Bhavartha Deepika) of Sant Dnyaneshwar, c. 1290', 'Closing Pasaydan of chapter 18', 'A Marathi commentary on the Gita; its closing prayer for the well-being of all is sung by warkaris.'),
      L('Tukaram Gatha (abhangas of Sant Tukaram, 17th century)', 'Abhangas on Pandharpur and Vitthal', 'Verses that the palkhi carries and the warkaris sing along the road.'),
      S('Bhagavad Gita', '9.22 and 18.66', 'Krishna promises to look after those who think of him alone and asks for complete surrender, the message Dnyaneshwari explains in Marathi.', 1),
      S('Pandurang Mahatmya', 'Story of Pundalik', 'The sacred account of Pundalik, whom Vitthal came to meet at Pandharpur.'),
      H('R. C. Dhere, The Rise of a Folk God: Vitthal of Pandharpur (Oxford University Press, 2011)', 'Chapters on the Vitthal cult and the wari', 'Scholarly history of Vitthal worship and the pilgrimage.')
    ],
    'pune-jejuri-bhandara': [
      S('Malhari Mahatmya (Malla-Mahatmya)', 'Khandoba’s fight with the demons Mani and Malla', 'Sanskrit mahatmya text on Khandoba, behind the victory the Bhandara celebrates.'),
      S('Bhagavad Gita', '10.23 and 4.8', 'Krishna calls himself Shankara among the Rudras and says he appears to destroy evil, a parallel to Khandoba as a warrior form of Shiva.', 1),
      DHERE,
      SONTHEIMER
    ],
    'pune-mangala-gauri': [
      S('Shiva Purana', 'Rudra Samhita, Parvati Khanda', 'Parvati’s penance to win Shiva, the story behind prayers to Gauri for a good marriage.'),
      S('Mangala Gauri Vrata Katha', 'Traditional vrata story read on Shravan Tuesdays', 'The story told when women keep the Mangala Gauri vow.'),
      S('Bhagavad Gita', '10.34', 'Among womanly qualities, Krishna names fame, prosperity, speech, memory, intelligence, steadfastness and forgiveness as his own.', 1)
    ],
    'pune-rang-panchami': [
      S('Bhavishya Purana', 'Uttara Parva, Holika and Phalguna Purnima', 'The Holika legend and the colour-play that follows it.'),
      S('Bhagavad Gita', '10.35', 'Krishna’s verse on spring, the season of flowers.', 1),
      H('G. S. Sardesai, New History of the Marathas, Vol. 2', 'Chapters on the Peshwa court at Pune', 'Background on Peshwa-era court life. The Shaniwar Wada gulal gatherings come from local tradition.')
    ],

    'mumbai-ganeshotsav': GANESHA.concat([
      S('Mudgala Purana', 'Chapters on Ganesha’s eight incarnations', 'A Purana devoted to Ganesha, widely read in Ganapatya tradition.'),
      S('Bhagavad Gita', '18.46', 'Worship through one’s own daily work brings fulfilment, a fitting verse for mandals of mill workers and fishermen.', 1),
      H('Kesari (newspaper edited by Lokmanya Tilak), 1893–94 issues', 'Articles on the public festival', 'The 1893 Tilak campaign that Mumbai’s mandals grew from.')
    ]),
    'mumbai-gudi-padwa': GUDI,
    'mumbai-kite-festival': [
      S('Bhagavad Gita', '8.24–25', 'Describes the bright northward course of the sun (Uttarayana), which Makar Sankranti begins.'),
      S('Mahabharata', 'Bhishma Parva and Anushasana Parva', 'Bhishma waits on his bed of arrows for Uttarayana before leaving his body.'),
      SURYA_SIDDHANTA
    ],
    'mumbai-navratri-garba': [
      DEVI_MAHATMYA,
      DEVI_BHAG3,
      S('Bhagavad Gita', '3.16', 'Speaks of the wheel of creation set in motion, a parallel to the circling dance of garba.', 1),
      L('Garbis of Dayaram and Vallabh Bhatt (Gujarati, 18th–19th century)', 'Devotional garba songs', 'Classic Gujarati garba poets whose songs are still sung to the goddess.')
    ],
    'mumbai-kala-ghoda': [
      S('Natya Shastra of Bharata Muni', 'Chapter 1 and chapters 6–7', 'Foundational Indian text on drama, dance and the theory of rasa, the base of the performing arts shown at the festival.', 1),
      H('Christopher W. London, Bombay Gothic (2002)', 'Chapters on the Fort precinct', 'Describes the heritage buildings around Kala Ghoda.'),
      O('Kala Ghoda Association', 'Festival programme and history', 'The organisers’ own account of how the festival began in 1999.')
    ],
    'mumbai-christmas': [
      S('The Bible, Gospel of Luke', '2:1–20', 'The nativity account that Christmas celebrates.'),
      S('The Bible, Gospel of Matthew', '1:18–2:12', 'The birth of Jesus and the visit of the Magi.'),
      EDWARDES,
      H('Basilica of Our Lady of the Mount, Bandra (parish history)', 'History of the church and the Bandra Fair', 'The church history behind Bandra’s September fair.')
    ],

    'satara-dasara': [
      DEVI_MAHATMYA,
      S('Valmiki Ramayana', 'Yuddha Kanda', 'Rama’s victory over Ravana, the story popularly tied to Vijayadashami.', 1),
      VIRATA,
      SABHASAD,
      GAZ_SATARA
    ],
    'satara-yamai-yatra': [
      S('Valmiki Ramayana', 'Aranya Kanda, the search for Sita', 'The Yamai name legend places the goddess in Rama’s search for Sita. That legend itself is local tradition.', 1),
      S('Devi Mahatmya', '11.10', 'The verse hailing the Goddess as the auspicious one of all that is auspicious.', 1),
      DHERE,
      GAZ_SATARA
    ],
    'satara-bagad-yatra': [
      S('Skanda Purana', 'Kashi Khanda, on Kalabhairava', 'Describes Kalabhairava as the fierce guardian form of Shiva.'),
      S('Shiva Purana', 'Shatarudra Samhita, on Bhairava', 'Names Bhairava as a form of Shiva.'),
      S('Bhagavad Gita', '17.5–6', 'Criticises severe bodily penance not laid down by scripture, a scriptural view for context on the Bagad vow.', 1),
      DHERE,
      GAZ_SATARA
    ],
    'satara-ghoda-yatra': [
      L('Lilacharitra of Mhaimbhat (c. 1280)', 'Life of Chakradhara Swami', 'The first prose work in Marathi and the key text of the Mahanubhava Panth.'),
      L('Sutrapatha (teachings of Chakradhara Swami)', 'Aphorisms', 'The sect’s own collection of Chakradhara’s sayings.'),
      H('S. G. Tulpule, Classical Marathi Literature (History of Indian Literature, vol. IX, 1979)', 'Chapters on Mahanubhava literature', 'Scholarly survey of the sect’s writings.'),
      GAZ_SATARA
    ],
    'satara-strawberry-festival': [
      GITA_FARM,
      O('Gazetteer of the Bombay Presidency, Vol. XIX: Satara (1885)', 'Chapter on Mahabaleshwar', 'Records how Mahabaleshwar grew into a hill station after 1828 and its natural setting.'),
      O('Maharashtra Tourism (MTDC), Mahabaleshwar and Panchgani', 'Festival information', 'Current official information on the festival and the hill stations.')
    ],
    'satara-kaas-festival': [
      O('UNESCO World Heritage List: Western Ghats (ref. 1342, inscribed 2012)', 'Serial site including the Kaas Plateau', 'The listing that recognises the plateau’s special flora.'),
      S('Atharva Veda', '12.1 (Bhumi Sukta)', 'Hymn to Mother Earth, a reminder of reverence for land and living things.', 1),
      S('Isha Upanishad', 'Verse 1', 'Teaches that the divine pervades everything that lives.', 1),
      H('Report of the Western Ghats Ecology Expert Panel (Gadgil Committee, 2011)', 'Sections on Sahyadri ecology', 'Official assessment of the Western Ghats’ ecology.')
    ],

    'kolhapur-navratri': [
      DEVI_MAHATMYA,
      S('Devi Bhagavata Purana', 'Book 7, list of the Devi’s sacred places', 'Lists Kolhapur among the holy seats of the Goddess as Mahalakshmi.'),
      S('Karavira Mahatmya', 'Praise of Karaveer and Ambabai', 'Local Sanskrit text on Kolhapur’s goddess.'),
      GAZ_KOLHAPUR
    ],
    'kolhapur-dasara': [
      DEVI_MAHATMYA,
      VIRATA,
      H('Dhananjay Keer, Shahu Chhatrapati: A Royal Revolutionary (1976)', 'Chapters on Kolhapur’s royal house', 'Biography of Rajarshi Shahu and background on royal patronage of festivals.'),
      GAZ_KOLHAPUR
    ],
    'kolhapur-rathotsav': [
      S('Katha Upanishad', '1.3.3–4', 'Compares the body to a chariot and the senses to horses, the image behind chariot processions.', 1),
      S('Bhagavad Gita', '1.21–24', 'Krishna as Arjuna’s charioteer drives the chariot between the armies.', 1),
      S('Karavira Mahatmya', 'Praise of Karaveer and Ambabai', 'Local Sanskrit text on the goddess whose chariot is taken out.'),
      GAZ_KOLHAPUR
    ],
    'kolhapur-kirnotsav': [
      S('Rig Veda', '3.62.10 (Gayatri mantra)', 'Prayer to the sun’s light, the oldest verse tradition about the sun.', 1),
      S('Bhagavad Gita', '10.21 and 15.12', 'Krishna calls the sun the radiant one among lights and says the sun’s light illumines the world.', 1),
      SURYA_SIDDHANTA,
      GAZ_KOLHAPUR
    ],
    'kolhapur-jyotiba-yatra': [
      S('Bhagavad Gita', '13.17', 'Calls the Supreme the light of all lights, beyond darkness, a parallel to Jyotiba as the deity of light.', 1),
      DHERE,
      SONTHEIMER,
      GAZ_KOLHAPUR
    ],
    'kolhapur-tulsi-vivah': [
      S('Bhagavad Gita', '9.26', 'Krishna accepts a leaf offered with love, a verse often linked to tulsi worship.', 1),
      S('Padma Purana', 'Uttara Khanda, Kartika Mahatmya', 'On the merit of the Kartik bath and Tulsi worship.'),
      S('Brahmavaivarta Purana', 'Prakriti Khanda, Tulasi episode', 'The story of Tulasi (Vrinda) and Vishnu in the form of the shaligrama stone.')
    ],

    'nagpur-dipotsav': [
      S('Mahaparinibbana Sutta (Digha Nikaya 16)', '2.26', 'The Buddha’s advice to be a lamp unto oneself, the idea behind lighting lamps on Buddha Purnima.'),
      L('Buddhacarita of Ashvaghosha', 'Cantos on birth, enlightenment and nirvana', 'Classical poem on the three events Buddha Purnima marks.'),
      H('B. R. Ambedkar, The Buddha and His Dhamma (1957)', 'Book I and Book II', 'Dr Ambedkar’s own account of the Buddha’s life and teaching.'),
      O('Dr. Babasaheb Ambedkar Smarak Samiti, Deekshabhoomi, Nagpur', 'Trust information', 'The trust that runs the Deekshabhoomi complex.')
    ],
    'nagpur-pravartan-din': [
      S('Dhammacakkappavattana Sutta (Samyutta Nikaya 56.11)', 'Whole sutta', 'The Buddha’s first sermon at Sarnath, the “turning of the wheel of Dhamma” that gives the day its name.'),
      H('Ashoka’s Major Rock Edict XIII', 'Whole edict', 'Ashoka turns to Dhamma after Kalinga, the history behind the name Ashok Vijaya Dashami.'),
      H('B. R. Ambedkar, The Buddha and His Dhamma (1957)', 'Whole book', 'The text Dr Ambedkar wrote for the new Buddhists.'),
      H('Dhananjay Keer, Dr. Ambedkar: Life and Mission', 'Chapters on the conversion', 'Standard biography that covers the 1956 event.')
    ],
    'nagpur-ramnavami': [
      S('Valmiki Ramayana', 'Bala Kanda 18', 'Describes Rama’s birth on Chaitra Shukla Navami.'),
      L('Ramcharitmanas of Tulsidas', 'Bala Kanda, the birth of Rama', 'The widely sung Hindi retelling of Rama’s birth.'),
      S('Bhagavad Gita', '4.7–8', 'Krishna says he takes birth whenever dharma declines, the avatar idea Rama’s birth stands for.', 1),
      GAZ_NAGPUR
    ],
    'nagpur-durga-puja': [
      DEVI_MAHATMYA,
      DEVI_BHAG3,
      L('Krittivasi Ramayana (Bengali, 15th century)', 'Rama’s untimely worship of Durga (Akal Bodhan)', 'The tradition behind Bengal’s autumn Durga Puja, which Nagpur’s Bengali community brought.'),
      GAZ_NAGPUR
    ],
    'nagpur-pola': [
      S('Bhagavad Gita', '18.44', 'Names farming and cow-protection as the work of the farming community.', 1),
      S('Rig Veda', '6.28 (hymn to cows)', 'An ancient hymn that wishes cattle well.', 1),
      S('Bhagavata Purana', 'Canto 10', 'Krishna’s cowherd life. The Polasur legend itself is a regional tradition.', 1),
      GAZ_NAGPUR
    ],
    'nagpur-holi': HOLI_VERS.concat([
      S('Bhagavad Gita', '4.8', 'Krishna says he appears to protect the good and destroy evil, a parallel to Prahlada’s triumph.', 1),
      S('Bhagavad Gita', '3.14', 'Food comes from rain and rain from sacrifice, the thanks-giving thread behind harvest-time festivals.', 1)
    ])
  };

  /* Places: key = cityId + ':' + index in PLACES */
  var PLACE = {
    'pune:0': [
      H('G. S. Sardesai, New History of the Marathas, Vol. 2', 'Chapters on Bajirao I and the Peshwa capital', 'Standard history of the Peshwa period.'),
      H('Selections from the Peshwa Daftar (ed. G. S. Sardesai)', 'Volumes on Pune and the Peshwa court', 'Edited Peshwa-era records.'),
      GAZ_POONA,
      O('Archaeological Survey of India', 'Protected monument listing', 'Shaniwar Wada is a protected monument under the ASI.')
    ],
    'pune:1': [
      SABHASAD,
      L('Powada on Tanaji Malusare (traditional ballad)', 'Account of the climb of 1670', 'Marathi ballad tradition that preserved the story of the fort’s capture.'),
      MANU_FORT,
      S('Bhagavad Gita', '2.37', 'A fallen warrior gains heaven, a victorious one rules the earth, a parallel to Tanaji’s sacrifice.', 1),
      GAZ_POONA
    ],
    'pune:2': [
      H('Jedhe Shakavali', 'Entry for Shivaji Maharaj’s birth', 'Early chronicle that records the year of his birth.'),
      SHIVABHARAT,
      UNESCO_MML,
      MANU_FORT
    ],
    'pune:3': [
      H('Pyarelal, Mahatma Gandhi: The Last Phase (1956–58)', 'Chapters on the Aga Khan Palace detention', 'Detailed account of Gandhi’s 1942–44 detention and the deaths of Mahadev Desai and Kasturba.'),
      S('Bhagavad Gita', '2.54–72', 'The verses on the steady-minded person that Gandhi’s prayer meetings recited daily.', 1),
      L('M. K. Gandhi, Anasaktiyoga (Gita commentary, 1929)', 'Introduction and notes', 'Gandhi’s own reading of the Gita as selfless action.')
    ],

    'mumbai:0': [
      EDWARDES,
      H('Thomas R. Metcalf, An Imperial Vision: Indian Architecture and Britain’s Raj (1989)', 'Chapters on Indo-Saracenic architecture', 'Puts George Wittet’s design in its architectural context.')
    ],
    'mumbai:1': [
      O('UNESCO World Heritage List: Chhatrapati Shivaji Terminus (ref. 945)', 'Inscribed 2004', 'Recognised as a Victorian Gothic Revival railway station with Indian elements.'),
      H('Christopher W. London, Bombay Gothic (2002)', 'Chapters on the station', 'Study of Mumbai’s Gothic buildings.'),
      H('Thomas R. Metcalf, An Imperial Vision (1989)', 'Chapters on railway architecture', 'Places the station among Britain’s imperial buildings.')
    ],
    'mumbai:2': [
      O('UNESCO World Heritage List: Elephanta Caves (ref. 244)', 'Inscribed 1987', 'Recognises the caves as a masterpiece of Shaiva rock-cut art.'),
      H('Carmel Berkson, Elephanta: The Cave of Shiva (Princeton University Press, 1983)', 'Whole book', 'Detailed art-historical study of the sculptures.'),
      S('Shiva Purana', 'Vidyeshvara and Rudra Samhitas', 'Background on Shiva’s forms such as Maheshamurti and Nataraja shown in the caves.', 1),
      O('Archaeological Survey of India', 'Protected monument listing', 'The ASI looks after the caves.')
    ],
    'mumbai:3': [
      EDWARDES,
      O('Maharashtra State Gazetteer: Greater Bombay District', 'History of Bandra', 'Official district record of Bandra and its Portuguese past.')
    ],

    'satara:0': [
      GAZ_SATARA,
      H('G. S. Sardesai, New History of the Marathas, Vols. 1–2', 'Chapters on Shahu and Satara', 'Standard history of Satara as the Chhatrapati’s seat.'),
      MANU_FORT
    ],
    'satara:1': [
      SABHASAD,
      SHIVABHARAT,
      UNESCO_MML,
      S('Bhagavad Gita', '2.31–33 and 18.43', 'On a warrior’s duty and courage, a parallel to the story of Afzal Khan’s defeat.', 1)
    ],
    'satara:2': [
      L('Dasbodh of Samarth Ramdas', 'Dashak 1 and others', 'Ramdas Swami’s main Marathi work on devotion and practical wisdom.'),
      L('Manache Shlok of Samarth Ramdas', 'Verses', 'Ramdas’s verses addressed to the mind, widely memorised in Maharashtra.'),
      SABHASAD,
      GAZ_SATARA
    ],
    'satara:3': [
      MANU_FORT,
      O('Maharashtra Forest Department: Koyna Wildlife Sanctuary and Sahyadri Tiger Reserve', 'Protected area records', 'Official records for the forest around Vasota.'),
      GAZ_SATARA
    ],

    'kolhapur:0': [
      SABHASAD,
      L('Panhalaparvatagrahanakhyana of Jayarama Pindye (17th century)', 'Whole poem', 'Sanskrit poem on Shivaji Maharaj’s capture of Panhala.'),
      UNESCO_MML,
      GAZ_KOLHAPUR
    ],
    'kolhapur:1': [
      SABHASAD,
      SHIVABHARAT,
      S('Bhagavad Gita', '2.37', 'A fallen warrior gains heaven, a parallel to Baji Prabhu holding the pass.', 1),
      GAZ_KOLHAPUR
    ],
    'kolhapur:2': [
      H('Dhananjay Keer, Shahu Chhatrapati: A Royal Revolutionary (1976)', 'Chapters on Kolhapur’s royal house', 'Biography of Shahu Maharaj, the palace’s best-known resident.'),
      H('Thomas R. Metcalf, An Imperial Vision (1989)', 'Chapters on Indo-Saracenic palaces', 'Background on the architecture of Mant’s palace.'),
      GAZ_KOLHAPUR
    ],
    'kolhapur:3': [
      S('Karavira Mahatmya', 'Praise of Karaveer and Ambabai', 'Local Sanskrit text on Kolhapur’s goddess and temple.'),
      DHERE,
      GAZ_KOLHAPUR
    ],

    'nagpur:0': [
      H('James Grant Duff, A History of the Mahrattas (1826)', 'Chapters on the Nagpur war of 1817', 'Early British account of the Battle of Sitabuldi.'),
      GAZ_NAGPUR
    ],
    'nagpur:1': [
      H('B. R. Ambedkar, The Buddha and His Dhamma (1957)', 'Whole book', 'The text Dr Ambedkar wrote for the new Buddhists.'),
      S('Dhammacakkappavattana Sutta (Samyutta Nikaya 56.11)', 'Whole sutta', 'The Buddha’s first sermon, the idea of “turning the wheel of Dhamma”.', 1),
      O('UNESCO World Heritage List: Buddhist Monuments at Sanchi (ref. 524)', 'Inscribed 1989', 'The Sanchi stupa that inspired the design of the stupa.'),
      H('Dhananjay Keer, Dr. Ambedkar: Life and Mission', 'Chapters on the conversion', 'Standard biography that covers the 1956 event.')
    ],
    'nagpur:2': [
      H('John Keay, The Great Arc (2000)', 'Chapters on the Great Trigonometrical Survey', 'Tells the story of the survey that Zero Mile belongs to.'),
      S('Surya Siddhanta', 'Chapter 1', 'Places a prime meridian through Ujjain, an old Indian idea of a central reference line.', 1),
      O('Survey of India', 'History of the Great Trigonometrical Survey', 'The survey body’s own account of its measurements.')
    ],
    'nagpur:3': [
      L('Meghaduta of Kalidasa', 'Opening verses (Ramagiri)', 'The poem begins on Ramagiri, traditionally identified with Ramtek.'),
      S('Valmiki Ramayana', 'Aranya Kanda', 'Rama’s exile in the Dandaka forest, which tradition links to the Ramtek hill.', 1),
      H('V. V. Mirashi, Corpus Inscriptionum Indicarum, Vol. V: Vakataka–Gupta Age (1963)', 'Vakataka inscriptions including those from Ramtek', 'Edited inscriptions of the Vakataka rulers who shaped the hill’s early history.'),
      O('Archaeological Survey of India, Nagpur Circle', 'Protected monument listing', 'The ASI looks after temples on the hill.')
    ]
  };

  window.REFS = { fest: FEST, place: PLACE };
})();
