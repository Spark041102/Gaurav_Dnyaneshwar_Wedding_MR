/**
 * मराठी शुभविवाह निमंत्रण डेटा कॉन्फिगरेशन
 * चि. गौरव व चि. सौ. का. ज्ञानेश्वरी | रविवार, २१ फेब्रुवारी २०२७
 */

const weddingData = {
  // वधू-वर व परिवार तपशील
  couple: {
    groom: 'गौरव जगताप',
    groomFirstName: 'गौरव',
    bride: 'ज्ञानेश्वरी धकटोडे',
    brideFirstName: 'ज्ञानेश्वरी',
    groomParents: 'सौ. सुवर्णा व श्री. कैलास जगताप',
    brideParents: 'सौ. संगीता व श्री. तुकाराम धकटोडे',
    monogram: 'गौ·ज्ञा'
  },

  // मंगल श्लोक व वंदना
  shloka: '॥ श्री गणेशाय नमः ॥',
  shlokaTranslation: 'ॐ गं गणपतये नमो नमः — श्री गणेशाच्या मंगल आशीर्वादाने',
  invocationIntro: 'श्री गणेशाच्या कृपाशीर्वादाने',

  // औपचारिक निमंत्रण शीर्षक
  invitationHeading: 'जगताप आणि धकटोडे परिवार',
  invitationSubheading: 'आपल्या स्नेह्यांच्या उपस्थितीत वधू-वरांच्या शुभविवाह सोहळ्यास आपली सस्नेह उपस्थिती प्रार्थनीय आहे.',

  // मुख्य विवाह दिनांक (ISO फॉरमॅट +05:30 IST)
  weddingDate: '2027-02-21T13:30:00+05:30',
  weddingDateFormatted: 'रविवार, २१ फेब्रुवारी २०२७',
  venueCity: 'अमरपूर, ता. शेवगाव, जि. अहिल्यानगर ४१४५०५',
  hashtag: '#गौरवज्ञानेश्वरीविवाह',

  // पार्श्वसंगीत
  audio: {
    src: 'assets1/vaaroon.m4a',
    title: 'वारून'
  },

  // स्क्रॅच-टू-रिव्हील शुभ दिनांक कार्ड
  scratchCard: {
    badge: 'एक गोड सरप्राईज',
    title: 'शुभ दिनांक जतन करा',
    day: 'रविवार',
    dateNumber: '२१',
    monthYear: 'फेब्रुवारी · २०२७',
    location: 'अमरपूर, ता. शेवगाव, जि. अहिल्यानगर',
    scratchText: '✦ पाहण्यासाठी स्क्रॅच करा ✦',
    revealButtonText: 'दिनांक पाहण्यासाठी येथे स्पर्श करा'
  },

  // पोलेरॉइड छायाचित्र दालन ("मोहक क्षण")
  photoGallery: {
    title: 'मोहक क्षण',
    photos: [
      {
        id: 'photo-1',
        src: 'assets1/couple-1.jpg',
        caption: 'स्नेहबंध',
        alt: 'गौरव व ज्ञानेश्वरी आनंदमयी क्षण'
      },
      {
        id: 'photo-2',
        src: 'assets1/couple-2.jpg',
        caption: 'मेहंदीचे शुभ रंग',
        alt: 'पावन बंधन व मेहंदी सोहळा'
      },
      {
        id: 'photo-3',
        src: 'assets1/couple-3.jpg',
        caption: 'मंगल सुरुवात',
        alt: 'शाही विवाह छायाचित्र'
      },
      {
        id: 'photo-4',
        src: 'assets1/couple-4.jpg',
        caption: 'अतूट साथ',
        alt: 'गौरव व ज्ञानेश्वरी मंगल सोहळा'
      }
    ]
  },

  // ४ मुख्य सोहळे: मेहंदी (१९ फेब्रु.), साखरपुडा (२० फेब्रु.), हळद (२० फेब्रु.), शुभविवाह (२१ फेब्रु.)
  events: [
    {
      id: 'mehndi',
      title: 'मेहंदी',
      dayDate: 'शुक्रवार, १९ फेब्रुवारी २०२७',
      date: 'शुक्रवार, १९ फेब्रु. २०२७',
      time: 'सायंकाळी ४:०० वाजल्यापासून',
      venue: 'स्वर्णांगण - निवास',
      address: 'आदिनाथ वसाहत, राहुरी-फॅक्टरी, ता. राहुरी, जि. अहिल्यानगर, ४१३७०६',
      location: 'आदिनाथ वसाहत, राहुरी-फॅक्टरी, ता. राहुरी, जि. अहिल्यानगर, ४१३७०६',
      dressCode: 'उत्सवी पेस्टल रंग',
      mapUrl: 'https://maps.app.goo.gl/D3cwtWPB4Sae6sk76',
      startISO: '2027-02-19T16:00:00+05:30',
      endISO: '2027-02-19T19:30:00+05:30',
      icon: '🌿'
    },
    {
      id: 'engagement',
      title: 'साखरपुडा',
      dayDate: 'शनिवार, २० फेब्रुवारी २०२७',
      date: 'शनिवार, २० फेब्रु. २०२७',
      time: 'सायंकाळी ४:०० वाजल्यापासून',
      venue: 'श्री लॉन्स',
      address: 'अमरपूर, ता. शेवगाव, जि. अहिल्यानगर ४१४५०५',
      location: 'अमरपूर, ता. शेवगाव, जि. अहिल्यानगर ४१४५०५',
      dressCode: 'आकर्षक सायंकाळचा पोशाख',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Lawns%2C+Amarapur%2C+Shevgaon%2C+Maharashtra+414505',
      startISO: '2027-02-20T16:00:00+05:30',
      endISO: '2027-02-20T19:00:00+05:30',
      icon: '💍'
    },
    {
      id: 'haldi',
      title: 'हळद',
      dayDate: 'शनिवार, २० फेब्रुवारी २०२७',
      date: 'शनिवार, २० फेब्रु. २०२७',
      time: 'सायंकाळी ४:०० वाजल्यापासून',
      venue: 'श्री लॉन्स',
      address: 'अमरपूर, ता. शेवगाव, जि. अहिल्यानगर ४१४५०५',
      location: 'अमरपूर, ता. शेवगाव, जि. अहिल्यानगर ४१४५०५',
      dressCode: 'पिवळ्या रंगाच्या छटा',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Lawns%2C+Amarapur%2C+Shevgaon%2C+Maharashtra+414505',
      startISO: '2027-02-20T16:00:00+05:30',
      endISO: '2027-02-20T19:30:00+05:30',
      icon: '🌼'
    },
    {
      id: 'marriage',
      title: 'शुभविवाह',
      dayDate: 'रविवार, २१ फेब्रुवारी २०२७',
      date: 'रविवार, २१ फेब्रु. २०२७',
      time: 'दुपारी १:३० वाजल्यापासून',
      venue: 'श्री लॉन्स',
      address: 'अमरपूर, ता. शेवगाव, जि. अहिल्यानगर ४१४५०५',
      location: 'अमरपूर, ता. शेवगाव, जि. अहिल्यानगर ४१४५०५',
      dressCode: 'पारंपरिक शाही भारतीय पोशाख',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Lawns%2C+Amarapur%2C+Shevgaon%2C+Maharashtra+414505',
      startISO: '2027-02-21T13:30:00+05:30',
      endISO: '2027-02-21T18:30:00+05:30',
      icon: '🌸'
    }
  ],

  // वर पक्ष संपर्क
  contact: [
    {
      name: 'श्री. कैलास जगताप',
      phone: '+91 94047 83853',
      role: 'वर पक्ष'
    },
    {
      name: 'श्री. संकेत जगताप',
      phone: '+91 96657 56603',
      role: 'वर पक्ष'
    }
  ],

  // शुभाशीर्वाद संदेश
  closingMessage: 'आपल्या शुभाशीर्वादाने आमचा हा मंगल दिन परिपूर्ण होईल.'
};

if (typeof window !== 'undefined') {
  window.weddingData = weddingData;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = weddingData;
}
