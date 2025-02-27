const albums = [
  {
    id: 1,
    title: "Thriller",
    name: "Michael Jackson",
    imgSrc: "https://xonomax.com/cdn/shop/files/700067.jpg?v=1713455618",
    detailImage: "https://cdn-p.smehost.net/sites/28d35d54a3c64e2b851790a18a1c4c18/wp-content/uploads/2023/04/230411-mj-thrillerpicdisc.jpg",
    detail: "Released in 1982, Michael Jackson's Thriller became the best-selling album of all time, with over 70 million copies sold globally. Produced by Quincy Jones, it blends pop, rock, funk, and R&B. Iconic tracks include 'Billie Jean,' 'Beat It,' and the title track 'Thriller,' which featured an innovative 14-minute music video. The album earned 8 Grammy Awards, broke cultural barriers, and cemented Jackson as the King of Pop.",
    released: "November 30, 1982",
    recorded: "April - November 1982",
    studio: "Westlake Recording Studios, Los Angeles",
    genre: "Pop, post-disco, rock, funk",
    length: "42:19",
    producer: "Quincy Jones"
  },
  {
    id: 2,
    title: "Back in Black",
    name: "AC/DC",
    imgSrc: "https://i.discogs.com/Hg8cxh7Tma8cakJHDeRIOHtqEn47j3Swtg74YmwuNt4/rs:fit/g:sm/q:90/h:595/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTIxNjcw/NDEtMTI2NzYzNDU2/My5qcGVn.jpeg",
    detailImage: "https://images.radiobob.de/files/2020-07/068660474366a63e1263e53ff370eb50.jpg?crop=1417%2C797%2C0%2C229&rect=0%2C229%2C1417%2C797&fit=crop&crop=faces&w=500&h=281&dpr=3&width=1500&height=843&fm=webp",
    detail: "Released in 1980, AC/DC's Back in Black is a tribute to their late lead singer Bon Scott and marked the debut of Brian Johnson. Featuring hard rock anthems like 'Hells Bells,' 'Shoot to Thrill,' and 'You Shook Me All Night Long,' the album has sold over 50 million copies worldwide. Its no-frills production and high-energy performances solidified AC/DC's legendary status in rock history.",
    released: "July 25, 1980",
    recorded: "April – May 1980",
    studio: "Compass Point Studios, Bahamas",
    genre: "Hard rock",
    length: "42:11",
    producer: "Robert John 'Mutt' Lange"
  },
  {
    id: 3,
    title: "The Dark Side of the Moon",
    name: "Pink Floyd",
    imgSrc: "https://m.media-amazon.com/images/I/612oMd6P3iL._UF1000,1000_QL80_.jpg",
    detailImage: "https://www.qvmag.tas.gov.au/files/assets/qvmag/v/1/planetarium/pink-floyd-dark-side-of-the-moon-launceston-planetarium-qvmag-tasmania.jpg",
    detail: "Pink Floyd's 1973 masterpiece The Dark Side of the Moon is a progressive rock concept album that explores themes of time, mental health, greed, and human experience. It features classics like 'Time,' 'Money,' and 'Us and Them.' The album's innovative production techniques, seamless transitions, and philosophical lyrics have made it a timeless work, remaining on the Billboard 200 charts for over 14 years.",
    released: "March 1, 1973",
    recorded: "June 1972 – January 1973",
    studio: "Abbey Road Studios, London",
    genre: "Progressive rock",
    length: "42:49",
    producer: "Pink Floyd"

  },
  {
    id: 4,
    title: "The Bodyguard",
    name: "Whitney Houston",
    imgSrc: "https://pbcdn1.podbean.com/imglogo/ep-logo/pbblog3193288/TheBodyguard.jpg",
    detailImage: "https://sysfilessacbe149174fee.blob.core.windows.net/public-container/clients/worthingtheatres/files/2f437257-78cd-4289-8c6e-52aadc060434.jpg",
    detail: "The soundtrack for the 1992 film The Bodyguard, featuring Whitney Houston, became the best-selling soundtrack of all time with over 45 million copies sold. It includes her iconic rendition of 'I Will Always Love You,' as well as tracks like 'I'm Every Woman' and 'Run to You.' The album's mix of pop, R&B, and soul showcases Houston's unmatched vocal talent.",
    released: "November 17, 1992",
    recorded: "1991–1992",
    studio: "Various",
    genre: "R&B, soul, pop",
    length: "53:49",
    producer: "Whitney Houston, Clive Davis, David Foster, others"
  },
  {
    id: 5,
    title: "Rumours",
    name: "Fleetwood Mac",
    imgSrc: "https://m.media-amazon.com/images/I/71HWqbh0BLL._UF1000,1000_QL80_.jpg",
    detailImage: "https://imusic.b-cdn.net/images/item/original/578/0081227815578.jpg?fleetwood-mac-2024-rumours-lp&class=scaled&v=1716369990",
    detail: "Fleetwood Mac's 1977 album Rumours is a rock masterpiece shaped by the personal turmoil of its band members. With hits like 'Dreams,' 'Go Your Own Way,' and 'Don't Stop,' it captures the raw emotions of heartbreak and hope. The album has sold over 40 million copies worldwide and remains one of the most influential albums in rock history.",
    released: "February 4, 1977",
    recorded: "1976",
    studio: "Record Plant, Sausalito",
    genre: "Rock, pop",
    length: "39:43",
    producer: "Fleetwood Mac, Ken Caillat, Richard Dashut"
  },
  {
    id: 6,
    title: "Hotel California",
    name: "Eagles",
    imgSrc: "https://www.rhino.com/sites/g/files/g2000012691/files/styles/article_image/public/2021-02/Hotel-California-Album-Cover.png?itok=UOcj7O1q",
    detailImage: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/7d/2c/b5/hotel-california.jpg?w=700&h=-1&s=1",
    detail: "The Eagles' 1976 album Hotel California explores themes of decadence, disillusionment, and the American dream. The title track, with its haunting guitar solo, is a rock classic, while tracks like 'New Kid in Town' and 'Life in the Fast Lane' showcase the band's versatility. With over 40 million copies sold, it remains one of the greatest rock albums of all time.",
    released: "December 8, 1976",
    recorded: "March – October 1976",
    studio: "Criteria Studios, Miami & Record Plant, Los Angeles",
    genre: "Rock",
    length: "43:28",
    producer: "Bill Szymczyk"
  },
  {
    id: 7,
    title: "Come On Over",
    name: "Shania Twain",
    imgSrc: "https://m.media-amazon.com/images/I/71tHVLo9+qL._UF1000,1000_QL80_.jpg",
    detailImage: "https://i.ytimg.com/vi/ijJz0gH6H2s/maxresdefault.jpg",
    detail: "Released in 1997, Shania Twain's Come On Over is the best-selling country music album of all time, with over 40 million copies sold. Blending country and pop, the album features hits like 'You're Still the One,' 'That Don't Impress Me Much,' and 'Man! I Feel Like a Woman!' Its crossover appeal made Twain a global superstar.",
    released: "November 4, 1997",
    recorded: "1996–1997",
    studio: "Various",
    genre: "Country pop",
    length: "60:06",
    producer: "Robert John 'Mutt' Lange"
  },
  {
    id: 8,
    title: "Led Zeppelin IV",
    name: "Led Zeppelin",
    imgSrc: "https://m.media-amazon.com/images/I/81x364UAGAL._UF1000,1000_QL80_.jpg",
    detailImage: "https://live-production.wcms.abc-cdn.net.au/98fe4575bae03fd42fe2c4954ea1558b?impolicy=wcms_crop_resize&cropH=1000&cropW=1778&xPos=222&yPos=0&width=862&height=485",
    detail: "Led Zeppelin's untitled 1971 album, commonly referred to as Led Zeppelin IV, features iconic tracks like 'Stairway to Heaven,' 'Black Dog,' and 'Rock and Roll.' A perfect blend of hard rock, folk, and blues, the album has sold over 37 million copies worldwide and is considered a cornerstone of rock music.",
    released: "November 8, 1971",
    recorded: "December 1970 – March 1971",
    studio: "Island Studios, London",
    genre: "Hard rock, heavy metal, blues rock",
    length: "42:25",
    producer: "Jimmy Page"
  },
  {
    id: 9,
    title: "Saturday Night Fever",
    name: "Bee Gees",
    imgSrc: "https://m.media-amazon.com/images/I/91nRFXdD3fL._AC_UF894,1000_QL80_.jpg",
    detailImage: "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-1191107937.jpg?c=original",
    detail: "The 1977 soundtrack for the film Saturday Night Fever, featuring the Bee Gees, popularized disco worldwide. With hits like 'Stayin' Alive,' 'Night Fever,' and 'How Deep Is Your Love,' the album has sold over 40 million copies. Its infectious grooves and cultural impact made it a defining moment of the disco era.",
    released: "November 15, 1977",
    recorded: "1975–1977",
    studio: "Criteria Studios, Miami & Château d'Hérouville, France",
    genre: "Disco, soul, pop",
    length: "74:33",
    producer: "Bee Gees, Albhy Galuten, Karl Richardson"
  },
  {
    id: 10,
    title: "Abbey Road",
    name: "The Beatles",
    imgSrc: "https://m.media-amazon.com/images/I/81sBKBIcwvL._UF1000,1000_QL80_.jpg",
    detailImage: "https://media1.jpc.de/image/w1155/front/0/0602577915123.jpg",
    detail: "The Beatles' 1969 album Abbey Road is widely regarded as one of their finest works. It features iconic songs like 'Come Together,' 'Here Comes the Sun,' and the medley that closes the album. Known for its innovative production and the famous cover photo of the band crossing a zebra crossing, it has sold over 31 million copies worldwide.",
    released: "September 26, 1969",
    recorded: "February – August 1969",
    studio: "EMI, Olympic, Trident Studios, London",
    genre: "Rock",
    length: "47:23",
    producer: "George Martin"
  },
  {
    id: 11,
    title: "21",
    name: "Adele",
    imgSrc: "https://making-pictures.com/wp-content/uploads/2023/02/Lauren_Dukoff_Adele_21_Commissions_2023_0002.jpg",
    detailImage: "https://telegrafi.com/wp-content/uploads/2017/04/adja2.png",
    detail: "Adele's 2011 album 21 is an emotional powerhouse, blending soul, pop, and blues. It features chart-topping hits like 'Rolling in the Deep,' 'Someone Like You,' and 'Set Fire to the Rain.' The album has sold over 31 million copies globally and won multiple Grammy Awards, including Album of the Year.",
    released: "January 24, 2011",
    recorded: "2009–2010",
    studio: "Various",
    genre: "Pop, soul, R&B",
    length: "48:12",
    producer: "Adele, Paul Epworth, Rick Rubin"
  },
  {
    id: 12,
    title: "Bat Out of Hell",
    name: "Meat Loaf",
    imgSrc: "https://i.scdn.co/image/ab67616d0000b273dfe4f829e78bfccb38406715",
    detailImage: "https://media1.jpc.de/image/w600/front/0/0198028103411.jpg",
    detail: "Meat Loaf's 1977 debut album Bat Out of Hell is a theatrical rock opera produced by Jim Steinman. Featuring epic tracks like 'Paradise by the Dashboard Light' and 'Two Out of Three Ain't Bad,' it has sold over 30 million copies worldwide and remains one of the most enduring rock albums.",
    released: "October 21, 1977",
    recorded: "1975–1976",
    studio: "Bearsville Studios, Woodstock, New York",
    genre: "Rock, hard rock",
    length: "46:33",
    producer: "Todd Rundgren, John Jansen"
  },
  {
    id: 13,
    title: "1",
    name: "The Beatles",
    imgSrc: "https://m.media-amazon.com/images/I/61rUBHuW4IL._UF1000,1000_QL80_.jpg",
    detailImage: "https://i.ytimg.com/vi/CX000xqUS6I/maxresdefault.jpg",
    detail: "The Beatles' self-titled 1968 album, commonly known as The White Album, is an eclectic double album featuring a wide range of styles. With tracks like 'While My Guitar Gently Weeps,' 'Blackbird,' and 'Helter Skelter,' it showcases the band's versatility and creative genius.",
    released: "July 22, 1968",
    recorded: "1967–1968",
    studio: "EMI, Trident Studios, London",
    genre: "Rock, pop",
    length: "93:35",
    producer: "George Martin"
  },
  {
    id: 14,
    title: "Goodbye Yellow Brick Road",
    name: "Elton John",
    imgSrc: "https://m.media-amazon.com/images/I/91qO99Pdt1L._UF1000,1000_QL80_.jpg",
    detailImage: "https://us-store.eltonjohn.com/cdn/shop/files/J3401_EJ_GYBR_2LP-1000px.png?v=1724344048",
    detail: "Elton John's 1973 double album Goodbye Yellow Brick Road features timeless hits like 'Candle in the Wind,' 'Bennie and the Jets,' and the title track. Blending rock, pop, and glam, the album has sold over 30 million copies and is regarded as John's magnum opus.",
    released: "October 5, 1973",
    recorded: "May 1972 – May 1973",
    studio: "Château d'Hérouville, France & Trident Studios, London",
    genre: "Rock, glam rock",
    length: "76:20",
    producer: "Gus Dudgeon"
  },
  {
    id: 15,
    title: "Born in the U.S.A.",
    name: "Bruce Springsteen",
    imgSrc: "https://i.discogs.com/PWg-CJ1xct5HZfYgWioZk6pY5BYgiHdP2hGix_JluOs/rs:fit/g:sm/q:90/h:600/w:598/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTExMjU0/MDUtMTYxODU3Nzk0/My00NDU0LmpwZWc.jpeg",
    detailImage: "https://cdn-p.smehost.net/sites/e8622626f9584d40b1a8fce8dfa6f567/wp-content/uploads/2024/05/Springsteen_BITUSA_product-shot-scaled.jpg",
    detail: "Bruce Springsteen's 1984 album Born in the U.S.A. is a rock anthem-filled record with hits like 'Dancing in the Dark,' 'Glory Days,' and the title track. With over 30 million copies sold, it reflects themes of working-class struggles and American identity.",
    released: "June 4, 1984",
    recorded: "January 1982 – March 1984",
    studio: "Power Station, The Hit Factory, New York",
    genre: "Rock, heartland rock",
    length: "46:57",
    producer: "Bruce Springsteen, Jon Landau, Chuck Plotkin, Steve Van Zandt"
  },
  {
    id: 16,
    title: "The Wall",
    name: "Pink Floyd",
    imgSrc: "https://i.scdn.co/image/ab67616d0000b2735d48e2f56d691f9a4e4b0bdf",
    detailImage: "https://www.vinyllegend.co.za/cdn/shop/files/pinkfloydthewallnew.jpg?v=1717444830&width=1445",
    detail: "Pink Floyd's 1979 double album The Wall is a concept album exploring themes of isolation, alienation, and self-destruction. Featuring iconic tracks like 'Another Brick in the Wall (Part II)' and 'Comfortably Numb,' it has sold over 30 million copies and inspired a groundbreaking live show and film.",
    released: "November 30, 1979",
    recorded: "April – November 1979",
    studio: "Super Bear Studios, France",
    genre: "Progressive rock",
    length: "81:09",
    producer: "Roger Waters, David Gilmour, Bob Ezrin"
  },
  {
    id: 17,
    title: "Jagged Little Pill",
    name: "Alanis Morissette",
    imgSrc: "https://m.media-amazon.com/images/I/81UsU658UVL.jpg",
    detailImage: "https://i.etsystatic.com/23856871/r/il/17c911/3513036505/il_570xN.3513036505_sa3w.jpg",
    detail: "Alanis Morissette's 1995 album Jagged Little Pill is an alternative rock classic, featuring deeply personal and raw songs like 'Ironic,' 'You Oughta Know,' and 'Hand in My Pocket.' With over 33 million copies sold, it became a defining album of the 1990s.",
    released: "June 13, 1995",
    recorded: "1994–1995",
    studio: "Various",
    genre: "Rock, pop, alternative",
    length: "57:17",
    producer: "Glen Ballard"
  },
  {
    id: 18,
    title: "Supernatural",
    name: "Santana",
    imgSrc: "https://media1.jpc.de/image/w1155/front/0/0888837149822.jpg",
    detailImage: "https://i0.wp.com/mrvinyliosrecords.gr/wp-content/uploads/2023/05/Santana-%E2%80%93-Supernatural22-1.png?fit=1852%2C1454&ssl=1",
    detail: "Santana's 1999 album Supernatural blends rock, Latin, and pop influences, featuring collaborations with artists like Rob Thomas on 'Smooth' and Everlast on 'Put Your Lights On.' It sold over 30 million copies and won 9 Grammy Awards, including Album of the Year.",
    released: "June 15, 1999",
    recorded: "1997–1999",
    studio: "Various",
    genre: "Latin rock, pop rock",
    length: "75:56",
    producer: "Clive Davis, Carlos Santana"
  },
  {
    id: 19,
    title: "Bridge Over Troubled Water",
    name: "Simon & Garfunkel",
    imgSrc: "https://i.scdn.co/image/ab67616d0000b273ba7fe7dd76cd4307e57dd75f",
    detailImage: "https://www.swr.de/swr1/rp/meilensteine/1713444665616%2Csimon-and-garfunkel-bridge-over-troubled-water-cover-100~_v-16x9@2dM_-ad6791ade5eb8b5c935dd377130b903c4b5781d8.jpg",
    detail: "Simon & Garfunkel's 1970 album Bridge Over Troubled Water is a folk-rock masterpiece featuring timeless songs like the title track, 'The Boxer,' and 'Cecilia.' With over 25 million copies sold, it remains one of the duo's most celebrated works.",
    released: "January 26, 1970",
    recorded: "November 1969",
    studio: "Columbia Studios, New York",
    genre: "Folk rock, soft rock",
    length: "37:14",
    producer: "Paul Simon, Roy Halee"
  },
  {
    id: 20,
    title: "Appetite for Destruction",
    name: "Guns N' Roses",
    imgSrc: "https://thecircle.de/cdn/shop/articles/appetite-1.jpg?v=1719391277",
    detailImage: "https://thecircle.de/cdn/shop/files/Guns-N-Roses-Appetite-For-Destruction-Vinyl-Album-504183-394108.97169452.png?v=1727269200",
    detail: "Guns N' Roses' 1987 debut album Appetite for Destruction is a hard rock classic featuring hits like 'Sweet Child o' Mine,' 'Welcome to the Jungle,' and 'Paradise City.' With over 30 million copies sold, it remains one of the greatest rock albums of all time.",
    released: "July 21, 1987",
    recorded: "1986–1987",
    studio: "Various",
    genre: "Hard rock, heavy metal",
    length: "53:51",
    producer: "Mike Clink"
  }
];

const posts = [
    {
        userId: 1,
        id: 1,
        title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
        body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
      },
      {
        userId: 1,
        id: 2,
        title: "qui est esse",
        body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla"
      },
      {
        userId: 1,
        id: 3,
        title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
        body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut"
      },
      {
        userId: 1,
        id: 4,
        title: "eum et est occaecati",
        body: "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit"
      },
];

const products = [
  {
    id: 1,
    artistName: "Micheal Jackson",
    title: "Thriller Album Vinyle",
    price: "25.00 €",
    description: "Thriller is one of the best albums of the legendary Micheal Jackson | vinyle",
    link: "https://www.amazon.fr/Thriller-Multi-Artistes/dp/B01B2M9H76/ref=sr_1_1?crid=39G7A7WMR14GZ&dib=eyJ2IjoiMSJ9.PwBEwQCXe6LWkWL2SpMY7tk99LEH0DhgJd9Ihxpjbsh28JcJ7c66wOd9eongeJw9ZoBWVkaENRUvpv1OWf2A9aseT2jrjcaWMVkgYjVeIRQkraKDkqndps-9QVru5-Q3ygfcdxgAoo_7E4PoW0IZdC1bzBvhANsmRZiI-_2vk40ECNfjy_XcDIbYKPw_1dx7g1WtCrpdIsajiQiqkzvMhNI6RtS0ZUch-Mm9iv6gnSteqIb9Ux2R0inNu0wCXs6HjnxnGzX1yAvfZR_al7ipps_WOb4jJajU0UGaQfke2aTRWkv8pbZGIPNdGj_KbSCQKcdhg0SyVdI1oMqRbB7TdFneg0kE8FaGVazdwZWisRKh4_dQ1unk7uSCJ_LRH5dBMvd7JStpvtrAY80mKlHnAatTcGrMqXyK0kvQeATYQfChwjzw7AIZS0AssNTpdM2a.SC3F_l7jWFJy5QaqLk7hge4p3YcCyYkU2xcF57Z8vnA&dib_tag=se&keywords=album+thriller+michael+jackson+vinyle&nsdOptOutParam=true&qid=1734372654&sprefix=thriller+album+%2Caps%2C116&sr=8-1",
    image: "/mjvinyle.png"
  },
  {
    id: 2,
    artistName: "Micheal Jackson",
    title: "Funko Pop!",
    price: "16.00 $",
    description: "POP Rocks: Michael Jackson - Thriller Funko Vinyl Figure (Bundled with Compatible Box Protector Case), Multicolored, 3.75 inches",
    link: "https://www.amazon.com/POP-Rocks-Compatible-Protector-Multicolored/dp/B0CHPNR1QK/ref=sr_1_7?crid=V0WWR0WLK2LG&dib=eyJ2IjoiMSJ9.gtL5ojY8O678t08UqciEdLNeN56vgrmf6V53JZO4fioUxDsSrE_Fave-cK7R2NbC4U6IAF52A5nMSP0UuX7O0ri2-PZ546ViUFDPqYNt-aE3Wx_sR6wp7Te_0a4ovH-6330G4wAQCEnpLfvqfbcxG4KlOWIRX5waeTXSMQuZuvWI3UlChnMOPXApcF30cm7Kd4eZJfh7HSKyAwCHD6V93rPtzPS0VB0JHgnGl15CE6Q.up1tZABVpPeFxhZKRSZSiJMhLo4y86C1_FUdLjC1vso&dib_tag=se&keywords=michael+jackson+thriller&qid=1739786129&sprefix=michael+jackson+thriller%2Caps%2C158&sr=8-7",
    image: "https://m.media-amazon.com/images/I/51gBLjtNPVL._AC_SX679_.jpg"
  },
  {
    id: 3,
    artistName: "AC/DC",
    title: "Back in Black Gold",
    price: "59.99 $",
    description: "AC/DC - Back in Black Gold Limited Edition, 0th Anniversary Edition",
    link: "https://www.amazon.com/AC-DC-Black-Anniversary-Limited/dp/B0D8BV1SPP/ref=sr_1_1_sspa?crid=L8KF6T3V0L1R&dib=eyJ2IjoiMSJ9.i1wyVtV5rOsxzkUyN0WgfHeg4BRzqyubyNpPE5oxehCvtfy_UCoijwv1fNssqD_ynOo0nlut5IEcVfYyYP7ewErhBBlK_4z_GA121ASrPIpnXwIyjeTNMuJiEQOU9Y18R9Ohaa--Fv5YRmmkEPNzoF2_OMFa7tqvp6qpyBymKgTR4SL90O_0VEzmpaWcdY2PPmE4jZD80MtYzsBg7yJ7eeGgTdo84vuhPfAnD2V02zk.2k68swAgdvHm0x-ZfhqHEI0nMnhacIvp7ImjWAPp6PY&dib_tag=se&keywords=back+in+black&qid=1739535658&sprefix=back+in+black%2Caps%2C189&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&psc=1",
    image: "https://m.media-amazon.com/images/I/41Td4cwVR6L._SX425_.jpg"
  },
  {
    id: 4,
    artistName: "Pink Floyd",
    title: "The Dark Side of the Moon Redux",
    price: "229.98 $",
    description: "The Dark Side of the Moon Redux Limited Edition, Deluxe Edition",
    link: "https://www.amazon.com/Dark-Side-Moon-Redux/dp/B0DVH4JHPZ/ref=sr_1_6?crid=2X2DFE6RKLSGM&dib=eyJ2IjoiMSJ9.oGCKbFezxB_cN8POxnPOYHCOKNezstw6Za5-Y-4-vJ8HinN7HCe_QlCS6cK4VAeCXHExf7xCRyi6RQk6ANfORjWRqQO8z7Z4yo8Bu4LvPTU4dQ27ofS9Cj9CrNSu8Sb8OwMl62w5-MsEokWg6RM03T8f64CJ0xCaeZ-o-vvj1fsOHgSzYf5xfxwVrE4BQZTEZnvThkLSuh_I2YFJemUkSi1-8MEUJcCM7BgKBolkO-k.mUKUgyPO1iVVUPlYYWrQzaA1piuLJrtN53AtN9rdLKE&dib_tag=se&keywords=the+dark+side+of+the+moon&qid=1739536353&sprefix=the+dark+side+of+the+moon%2Caps%2C195&sr=8-6",
    image: "https://m.media-amazon.com/images/I/71TAWtFq-rL._SX450_.jpg"
  },
  {
    id: 5,
    artistName: "Whitney Houston",
    title: "Bodyguard | DVD",
    price: "11.78 $",
    description: "Bodyguard, The: Special Edition by Warner Home Video",
    link: "https://www.amazon.com/Bodyguard-Special-Warner-Home-Video/dp/B00UGR51Y2/ref=sr_1_5?crid=T5QUB8ZETYSO&dib=eyJ2IjoiMSJ9.5vceKEu5fSzcyVtjjgbpcCtTiL8Lnmt1HlddAnIYAMsJ1fdwiLWhzWxXrq1-Y6RCFr5r8Va9tnjRdOWVXTVkDe6MGyjurNSELfSMekxMlgrFOXHjn_ireC8ZSSPDNkkUPeo2jIQhI322FbCdXmkp8lWzrW15F2Fvk0H7YVJlwhGBAJyDh3aLkgWanIjrrgdXKxAXaJgZnAINtJ7iGBZ7ROKHtRqYLAmkM11QVsdmL28.Yxg0W1SNckyI5j7pDYa63ltLqtwj9g7grVCBPE1neGY&dib_tag=se&keywords=the+bodyguard+whitney+houston&qid=1739536687&sprefix=the+bodyguard+w%2Caps%2C183&sr=8-5",
    image: "https://m.media-amazon.com/images/I/412KT4+BnvL._SY445_.jpg"
  },
  {
    id: 6,
    artistName: "Fleetwood Mac",
    title: "Rumours | vinyl",
    price: "24.98 $",
    description: "Rumours (Amazon Exclusive Purple Vinyl), Amazon Exclusive Edition",
    link: "https://www.amazon.com/Rumours-Amazon-Exclusive-Purple-Vinyl/dp/B0CYJVF1V6/ref=sr_1_5?crid=1CIYXPMZJA4BS&dib=eyJ2IjoiMSJ9.G7VgA7us2LK-uTmtBtfpOfkNc9xMmaOFY2MiOVddLb_HEC86BgW--7EH-gma7W_3GqtNvL8xjiaA7--HS1WJsE50Y59pN7_i0U8zurNBL24DCVHMmwQyLDnXset-GqDe_0oekJC9Kis6Jsf4S-toYUuH9RzU8CSJiQbIn1-brq5iNcn-L_11Fwjr5jrOXb5FVGBZqCtNwGQkQxtfuEECsogWUapmULbfTfDd-Noq8vA.1xFS9B6fl82Cd1Jh33tY6AqLp_eXe8aWPlUxwyqX_xc&dib_tag=se&keywords=Rumours&qid=1739537610&sprefix=rumours+%2Caps%2C227&sr=8-5",
    image: "https://m.media-amazon.com/images/I/71XQF72yfvL._SX425_.jpg"
  },
  {
    id: 7,
    artistName: "The Eagles",
    title: "Hotel California T-Shirt",
    price: "16.86 $ - 30.00 $",
    description: "FEA Men's Eagles Hotel California Short Sleeve T-Shirt",
    link: "https://www.amazon.com/FEA-Eagles-Hotel-California-Black/dp/B001RNO2ZI/ref=sr_1_5?crid=E2GL42XPILBM&dib=eyJ2IjoiMSJ9.wkzgX_RusNrdKRkeSN62jPbu-DXwPQlEC0MZgNUJyIMl2-32AdLek4O_INbtxYsZTpnlLjof_YsgGNT8HwvgfZMR2MiJRXkJtxuhduRk-iyimRdgiKMWosh2jm15EtvqbkK_ONvNoV8x87J9kzBbFSiXFLFIPTNqBsDapf64G2PF514Anad6UJkMt6qT6N5CnXs3nz_MESEuLCWvp7-QTxp5RqiRlBdct4kL0Hs_sdo.SBOLPV3UkU8PB4Nenu_6ZDegKqy6zAR5fT_W46TDJ7c&dib_tag=se&keywords=hotel+california&qid=1739537969&sprefix=hotel+california%2Caps%2C219&sr=8-5",
    image: "https://m.media-amazon.com/images/I/71OlmClHblS._AC_SX522_.jpg"
  },
  {
    id: 8,
    artistName: "The Eagles",
    title: "Hotel California License Plate",
    price: "14.00 $",
    description: "The Eagles | Hotel California | Metal Stamped License Plate",
    link: "https://www.amazon.com/Eagles-Hotel-California-Stamped-License/dp/B0BPJPNWGY/ref=sr_1_6?crid=E2GL42XPILBM&dib=eyJ2IjoiMSJ9.wkzgX_RusNrdKRkeSN62jPbu-DXwPQlEC0MZgNUJyIMl2-32AdLek4O_INbtxYsZTpnlLjof_YsgGNT8HwvgfZMR2MiJRXkJtxuhduRk-iyimRdgiKMWosh2jm15EtvqbkK_ONvNoV8x87J9kzBbFSiXFLFIPTNqBsDapf64G2PF514Anad6UJkMt6qT6N5CnXs3nz_MESEuLCWvp7-QTxp5RqiRlBdct4kL0Hs_sdo.SBOLPV3UkU8PB4Nenu_6ZDegKqy6zAR5fT_W46TDJ7c&dib_tag=se&keywords=hotel+california&qid=1739537969&sprefix=hotel+california%2Caps%2C219&sr=8-6",
    image: "https://m.media-amazon.com/images/I/61kd6jo2p8L._AC_SX466_.jpg"
  },
  {
    id: 9,
    artistName: "Shania Twain",
    title: "Come On Over",
    price: "22.29 $",
    description: "Come On Over Diamond Edition Super Deluxe",
    link: "https://www.amazon.com/Come-Over-Diamond-Super-Deluxe/dp/B0C9F5KSQ7/ref=sr_1_6?crid=1637WEY27U2S0&dib=eyJ2IjoiMSJ9.OVJPZsCDYLG5MU3LGltoRa_bdOpTmOXwH47Y80zCAhm-eoxQc-NjcXF_V1qE4U-oplGy3Ue8Dgdu7BD3tA50sWFdu7OYjS3Dc3rEW4NpncOsNkuhR-iMAhzidZDeoOi3KHr7yh_6R0tNPCEX_UrW1WHF3uSvchCJuAQEfJqHTFAkU9DC_WOvwTli47_GSGsRSAcUpYuYo-PLcf4y9rfZrct5i6KsVgDkA34JSgbhqJU.NuuHObTZ3ViyCuKfEuXT67g2wy0uTNnt9gJ6zoy4R4c&dib_tag=se&keywords=Come+On+Over&qid=1739538601&sprefix=come+on+over%2Caps%2C199&sr=8-6",
    image: "https://m.media-amazon.com/images/I/81thtTzjcxL._SX425_.jpg"
  },
  {
    id: 10,
    artistName: "Led Zeppelin",
    title: "Led Zeppelin T-Shirt",
    price: "19.99 $",
    description: "Led Zeppelin Electric Magic Colors T-Shirt - Sparse Purple Black Cloud Wash",
    link: "https://www.amazon.com/Zeppelin-Electric-Magic-Colors-T-Shirt/dp/B0CM9HMMRB/ref=sr_1_7_sspa?crid=1L7BIHZOCGO2Q&dib=eyJ2IjoiMSJ9.I9aydaNu5n5jlu5S5tKw-BVOsda3u72wNq4KT-F-6LjT-gATSkt8zrJN7Uh0O3BM8_Tmm2KjCtfaWS0FGZlzzrcwQ8rsBKdd02JogqDXtoJmckvlcGNOMOdgSUnB5UoJH3-5c-nhiwudHJgjOGBRl7pBdDrN4vuPtjtzbaKia1kg2qlbXw4_vUoc3vLMQksLlrVfwZaPMzLtCMaLX3jK33qGURqFUCNtMC8gtEq2vBg.BMQpnn3tCH2DIDH1Ovs8NM_Wn-dzeidAQqZWT6ETyPI&dib_tag=se&keywords=Led+Zeppelin+IV&qid=1739538715&sprefix=led+zeppelin+iv%2Caps%2C338&sr=8-7-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9tdGY&psc=1",
    image: "https://m.media-amazon.com/images/I/81kpPotiktL._AC_SX569_.jpg"
  },  
  {
    id: 11,
    artistName: "AC/DC",
    title: "Back in Black T-Shirt",
    price: "19.11 - 19.99 $",
    description: "Ac/Dc Back In Black Bell T Shirt",
    link: "https://www.amazon.com/Back-Black-Bell-Shirt-Size/dp/B0DNBBXZJX/ref=sr_1_4?crid=ZDODDADWY3OV&dib=eyJ2IjoiMSJ9.BjrEOFzzym8PtAKLAnRYfDulCQ2NkNq1Jgg2J45CB7iRTSb-QnruX4XFcDHbQgx1WRxePwkyGl9l8kSYCRN4ifNcoscWhZqVZRdvsR5NhDzZinvL6DhMhRecwjzTNUr3svwNEWKGJn_7l10MOhgye2gNb77aUqR-tRRtRnyGTKYUJ4y9czA3STh4yXRnOm-I_AIkYFHZlRhqCVYaKManracK2_8y1dmfPp8o8VKmkF_k12SdfF5NMVnM9GkWM5QIMvIKJTi9VxLrD8xrcxfAjoZOvfevXHwTTj62_fS76nLn9NwhlBWCvQoVP6CtmsXQNf6WitkZLnQVSlttVXlCaua8y6fwtVOqMSGceaZ6eLxRyypaZCcE4sZ-ySG_Hc0uw76l2e5ov2d3kYqn6kY-GiDzrJrUX5Wj3kJsGeoPbQiAEh7lA0Gl1GPCMdvXi3hl.g1JpZQhQNfezJrUQWxh31xuGunYKHc44or6W3ocfJnk&dib_tag=se&keywords=ac%2Bdc%2Bback%2Bin%2Bblack%2Bt%2Bshirts%2Bfor%2Bmen&qid=1739786292&sprefix=ac%2Bdc%2Bback%2Bin%2Bblack%2Bt%2Bshirts%2Bfor%2Bmen%2Caps%2C153&sr=8-4&th=1",
    image: "https://m.media-amazon.com/images/I/51M03py230L._AC_SX569_.jpg"
  },
  {
    id: 12,
    artistName: "Pink Floyd",
    title: "Pink Floyd T-Shirt",
    price: "24.95 $",
    description: "Liquid Blue Men's Dark Side Invasion T-Shirt",
    link: "https://www.amazon.com/Liquid-Blue-Invasion-T-Shirt-X-Large/dp/B00B76YVX8/ref=sr_1_1?crid=33PCBSJ7JYRF4&dib=eyJ2IjoiMSJ9.fWBHni4Ao5WJGkaOl5MLKa8MuiYyJEQ1i56yzfyOAPL_924NbikhjsS0QFMwbzYCPnky3lv9fg_4yb2E_wIsurF-d8Ke0hVDbekyE0sCf3mitW1QZRWO17hB2xjfdWEYh-NsJcN1iy_WRlFjuTOyToVAuoKyq-6Vu80iFuHnp41TT9FlpBMeQ_Xyt0ClMGMqzD_2uJg6jREkUaNi61FTxpOJ3P6Fvc9CqOIZxC8MfsQT54TQKWCUI9cPSzQjumYq.CLfXi1mdDdV2oalz3IWcMbep6l29xuWdrzkWnFWZXSQ&dib_tag=se&keywords=The+Dark+Side+of+the+Moon+Redux+tshirt&qid=1739786981&sprefix=the+dark+side+of+the+moon+redux+tshirt%2Caps%2C172&sr=8-1",
    image: "https://m.media-amazon.com/images/I/81XmfDbsdLL._AC_SX569_.jpg"
  },
  {
    id: 13,
    artistName: "Led Zeppelin",
    title: "Led Zeppelin IV",
    price: "22.14 $",
    description: "Led Zeppelin IV | LP, Import, Remastered",
    link: "https://www.amazon.com/Led-Zeppelin-Remastered-Original-Vinyl/dp/B00M30T9F2/ref=sr_1_1?content-id=amzn1.sym.2e227621-8824-498b-bd09-0f137343a36b%3Aamzn1.sym.2e227621-8824-498b-bd09-0f137343a36b&crid=HEZD5I3UU4KQ&dib=eyJ2IjoiMSJ9.JubqS7QNP1enDy6wjWiT9FDV0ZyvjmX_HdJfLEUh6MtGJaNoAzivdjBMjGq5yu7qDNS4qDyUl5tUce6FwkkU49BPjO-zpPj-7AJFYlR1TGmIkZNZmsW1hsJ__heg_63u-lhXGqk8upPeADVaIzskaJf8PTT9HVziVgZjQNhNi3zK9HJiPTiyWzqbQyQdq5Zp3gUYeZhDawrMhAURODEro8ucvwBTaezQNBboaB-vh9c.gnwyX_jVc5fPRZTQgKJk4ZLZcCV-LZ34rOa9twzwlts&dib_tag=se&keywords=led+zeppelin&pd_rd_r=546903df-683d-4807-a3ad-0f6a98e72636&pd_rd_w=sxKqU&pd_rd_wg=iHVf5&qid=1739787096&refinements=p_lbr_music_artists_browse-bin%3ALed+Zeppelin&rnid=3458810011&s=music&sprefix=led%2Cpopular%2C128&sr=1-1&wi=m3dbzjuz_0",
    image: "https://m.media-amazon.com/images/I/81x364UAGAL._SX425_.jpg"
  },
  {
    id: 14,
    artistName: "Whitney Houston",
    title: "Whitney Houston T-Shirt",
    price: "27.95 - 29.95 $",
    description: "Whitney Houston Singer Icon Adult Short Sleeve T-Shirts Graphic Tees",
    link: "https://www.amazon.com/Whitney-Houston-Singer-T-Shirts-Graphic/dp/B09RQ6FZVH/ref=sr_1_3?crid=3T5DEDG4BE2G0&dib=eyJ2IjoiMSJ9.Ie6ieNLSLaBs-N_lBILzw0OECtVJmKDtSMruQzmLOks3EuTFAnN33L-FV-tbWJcjyxnluQKKLH_Ni1wsycByUpEYkBk-C3ibUT-XLK5_ILPryTFPnXd-IduXFgC6pTFzIRTFWknUCzUkEIV09g2z4g.Ku51rbb8EgyoS-BvUHPXUt8jFvH7HIQGf-lFQsXOFSE&dib_tag=se&keywords=the+bodyguard+whitney+houston+tshirt&qid=1739787213&sprefix=the+bodyguard+whitney+houston+tshirt%2Caps%2C143&sr=8-3",
    image: "https://m.media-amazon.com/images/I/61FChBcB4SL._AC_SX569_.jpg"
  },
  {
    id: 15,
    artistName: "Fleetwood Mac",
    title: "Rumours T-Shirt",
    price: "21.57 $",
    description: "Ladies Fleetwood Mac Rumours Official Tee T-Shirt Womens Girls",
    link: "https://www.amazon.com/Ladies-Fleetwood-Rumours-Official-T-Shirt/dp/B08T6D6KLW/ref=sr_1_4?crid=2Y9D54AJ7IN58&dib=eyJ2IjoiMSJ9.1yfNZtSWisjmx1JbELbLtlY6IMJPvCbLu_ahEf488QU6nn3vriDI7QokloHdpWnfvZPjzs0S9kf0VNtghX8H78dd9eV1b5PSFgKzq-4iQ1CPBr4rn01T6aacGUPMcodKBYWGxjEm21aLjEm_55QMaT0qD1zRWKM-QCRZhaxDb-EPpUOkOUj0ILbuce4OSQUFFEZ6YW8EkcyrS7YjpaVQUX0T8g9f6jMPNAEiX09Be4b8lmPxEmB_eECl5oP2yUlUaaSUpA2VZwYjOYfBfx0uUG9X3ganSs4FfrCGwNC5fI3htHSoYQzFIE1GUBpj8G0ajo1jGkjSJ4Du6WRNqqd0-xM5fEtw3LfOdkVUbAWYM3z55Ah7POaDHmIaYV1n37l23mPmZzETUd9n1VV558L3pWqUGOmu9WH85rNce0_49ITuVimLBr0kKKpPmovPd84o.E7nQ2XZDupTTfCnqyoBf9sP3zatG7LawIdq2L4-1mMQ&dib_tag=se&keywords=Rumours+tshirt&qid=1739787349&sprefix=rumours+tshirt%2Caps%2C303&sr=8-4",
    image: ""
  },
  {
    id: 16,
    artistName: "Michael Jackson",
    title: "Thriller 40th Anniversary",
    price: "13.98 $",
    description: "Released in 1982, 'Thriller' is the best-selling album of all time, featuring hits like 'Billie Jean' and 'Beat It'.",
    link: "https://www.amazon.com/Thriller-40th-Anniversary-Michael-Jackson/dp/B09ZCSVZH7/ref=sr_1_3?crid=2M70MPTXO1JXJ&dib=eyJ2IjoiMSJ9.XYjo_Fmu3Riw3wDrH4sKYlQ06iRNhxk2AT-JtmlGJnbyX2YuTsHO2eW6LfORlx2h5hVPgeCuDlDt8NFcp25pFNoq1thi0zI9UwY6VqJNytPa6iZlW9j2NGfRhNGdUW4XgVw04BJOQrg0Euz_muyftNoU7bVi4J9dyCeBiXNUBamaI8c07ivn1Q1mRG60jjTXqp-XPexvZY1-n9rugUGxgoigjHa5KewPoIQU1iL5-pA.tv3NHI6a9GOgH6ClwRwBOJvdheq3iccY5MeGXtZdkXc&dib_tag=se&keywords=michael+jackson+thriller+album&qid=1739883137&sprefix=micheal+jackson+thriller+album%2Caps%2C197&sr=8-3",
    image: "https://m.media-amazon.com/images/I/81339SYfoiL._SX522_.jpg"
  },
  {
    id: 17,
    artistName: "AC/DC",
    title: "Funko Pop! Rocks: AC/DC",
    price: "13.98 $",
    description: "Funko Pop! Rocks: AC/DC - Agnus Young with Chase (Styles May Vary)",
    link: "https://www.amazon.com/Funko-Pop-Rocks-Styles-Multicolor/dp/B07HB7WTQD/ref=sr_1_4?crid=1CQUY1PIKUXET&dib=eyJ2IjoiMSJ9.9EO8H5prJ_i13rjlwYCAjUrw6QQ5SDn0vaPubWln2sPBinXCT2lym9HAXdihPndZdJ_DiZ-prJxRBM8fwolmalmwBu8pE8HRPmUExDPsLUqlBlarIXpwmHf8G9lcjUsk-GxWXDsaiHqfi6-Uw5dTcip5Nu4I19jCtT6xneYuxv0tYqoszUA5WPtPWoYvb-aNj-g_2244vuXTa5HLrbRV7kkmfrgkU8ftjJvQObzG268.6NkKvnh9uWdDnzXkxBe-l4Oy7_245rlBUhgKwc9RbXI&dib_tag=se&keywords=ac%2Bdc&qid=1739882202&sprefix=ac%2Bdc%2Caps%2C185&sr=8-4&th=1",  
    image: "https://m.media-amazon.com/images/I/81gzwZXgVfL._AC_SX679_.jpg"
  },
  {
    id: 18,
    artistName: "Pink Floyd",
    title: "The Dark Side of the Moon 50th Anniversary",
    price: "29.99 $",
    description: "Released in 1973, this iconic album includes classics like 'Time' and 'Money', 180 grams, Remastered",
    link: "https://www.amazon.com/Dark-Side-Moon-Anniversary-Remaster/dp/B0CGJVLF9Q/ref=sr_1_2?crid=13JYZ0KA2O1SS&dib=eyJ2IjoiMSJ9.oGCKbFezxB_cN8POxnPOYG0OL6ND01C8VRLTmRh7FHKyTr0KE8x2F5AQ39n6Hnhhsz6F966j9p2WXOn8E_guYky_TyYt2Ok7JWhKQm0Boo0ifSDuY6p9tZ_qBf8-I1OWZFXdwJWaYeuGCR6O4eg_YdlAMT7aslvy_H_1i8f5_Wqs8FecBUaBe84DRklvMmV_1JP_7EKYsedA6hlPc8RuS90raJLMrpjPrCnfLqFe3ZI.KHFko1Du4xSJTiF9mJB7VL8h0_YtlLNwFtdG6gAW2Ds&dib_tag=se&keywords=The+Dark+Side+of+the+Moon&qid=1739883337&sprefix=the+dark+side+of+the+moon%2Caps%2C266&sr=8-2",
    image: "https://m.media-amazon.com/images/I/61OBOiVbkeL._SX425_.jpg"
  },
  {
    id: 19,
    artistName: "Fleetwood Mac",
    title: "Rumours In Concert Deluxe",
    price: "39.99 $",
    description: "Released in 1977, 'Rumours' includes timeless tracks like 'Go Your Own Way' and 'Dreams', Rumours In Concert Deluxe Experience Version Golden",
    link: "https://www.amazon.com/Rumours-Concert-Experience-Version-Limited/dp/B0DGHSV12V/ref=sr_1_1_sspa?crid=MW70HZLV6ER7&dib=eyJ2IjoiMSJ9.OU0XSWpxb9nxJt6Mqq82VJxBCZFNu1x4ijUFAQJiognCpMcde2a1a67mDY-NM-xY-QaGoM6Sr5CBRmc_ZXSz7EiSphRobRQ4jK-8uCkQFrEC4O-mEU5mzIGzWC6Pa6wv6mVMIYZgpMm3p0jIhMN6tbk5_Qf6jIr8684ZxZAlTMpnCq3r0gY6mT-g6-UGIxsdEjLIFrL6WQ9GlDkbdpvX8hMj3k8ivZS2PT_N0uO6tCk.vsrQw65MRt1yzf3WIci7oYq9EDQnbqBTyV3Xzc1NY08&dib_tag=se&keywords=rumours+vinyl&qid=1739883556&sprefix=Rumours+%2Caps%2C287&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&psc=1",
    image: "https://m.media-amazon.com/images/I/51RLmY3tg3L._SX522_.jpg"
    }
];

export {albums,posts,products};