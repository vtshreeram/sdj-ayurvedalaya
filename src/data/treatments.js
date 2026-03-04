export const basicsOfAyurveda = {
  intro: {
    sanskrit: "आयुष: पालनं वेदमुपवेदमथर्वण:|",
    translation: "Ayurveda, an upaveda of Atharva Veda, encompasses all aspects of life protection and sustenance. It offers holistic health, addressing physical, mental, and spiritual well-being.",
    source: "Astanga Sangraham.Su.1/8"
  },
  mainAims: [
    {
      title: "Preserving the health of the healthy",
      description: "Maintaining optimal health through preventive measures and lifestyle practices."
    },
    {
      title: "Curing the disease in the unhealthy",
      description: "Treating existing ailments and restoring balance to the body and mind."
    }
  ],
  healthMarkers: {
    sanskrit: `अन्नाभिलाषो भुक्तस्य परिपाक: सुखेन च |
सृष्टविण्मूत्रवातत्वं शरीरस्य तु लाघवं ||
सुप्रसन्नेन्द्रियत्वं च सुखस्वप्नप्रबोधनम् |
बलवर्णायुषो लाभ: सौमनस्यं समाग्निता ||`,
    source: "Kashyapa samhita. Khi.St 5/6-8",
    markers: [
      "Desire for food intake",
      "Proper digestion",
      "Easy evacuation of waste",
      "Lightness in the body",
      "Pleasantness in sense organs",
      "Proper sleep and awakening",
      "Strength, vitality, and a pleasant mind",
      "Normal agni (digestive fire)"
    ]
  },
  treatmentTypes: [
    {
      name: "Shamanam",
      description: "Palliative approach to suppress and balance doshas without expelling them.",
      sanskrit: "शोधनं शमनं चेति समासादौषधं द्विधा |",
      source: "A.H.SU. 1/25, 26"
    },
    {
      name: "Shodhanam",
      description: "Remedial approach using purificatory procedures called Panchakarma.",
      sanskrit: "यदीरयेत् बहिर्दोषान् पञ्चधा शोधनं च तत् |",
      source: "A.H.Sutra Sthana 1/22"
    }
  ],
  fivePurifications: [
    {
      name: "Niruha",
      description: "Decoction enema"
    },
    {
      name: "Vamana",
      description: "Emesis, Vomiting therapy"
    },
    {
      name: "Kayareka (Virechanam)",
      description: "Purgation therapy"
    },
    {
      name: "Shiroreka (Nasya)",
      description: "Purgation for the head, Nasal instillation of medicines"
    },
    {
      name: "Asra-Visruti (Rakta Mokshana)",
      description: "Blood letting"
    }
  ],
  threeDoshas: {
    sanskrit: "वायु: पित्तं कफश्चेति त्रयो दोषा: समासत:|| विकृताविकृता देहं घ्नन्ति ते वर्तयन्ति च।",
    source: "A.H.Sutra Sthana 1/6",
    description: "Vayu (Vata), Pitta and Kapha are the three dosas in brief; they destroy and support the body when they are abnormal and normal respectively."
  }
};

export const modeOfOperation = {
  stages: [
    {
      id: "medical-consultation",
      title: "Medical Consultation",
      description: "The process starts with the three kinds of Diagnostic procedures as explained in Ayurveda shastra.",
      steps: [
        "Darshana – Observing",
        "Sparshana – Physical examination",
        "Prasna – Interrogating"
      ],
      details: "Then a detailed evaluation of the disease is done based on Nidana – Causative Factors, Pragrupa - Prodromal symptoms, Lakshana – Signs and Symptoms, Upasaya- Factors causing alleviation of symptoms and Samprapthi – Disease pathogenesis. The modern diagnostic tests reports and modern diagnosis are used as an additional tool for Ayurveda Diagnosis.",
      image: "https://www.sdjayur.com/wp-content/uploads/2024/06/medical-consulatation.jpg"
    },
    {
      id: "treatment-course",
      title: "Treatment Course",
      description: "Panchakarma, which literally means 'five actions,' includes Vamana, Virechana, Niruha Vasthi, Nasya, and Rakthamokshana.",
      stages: [
        {
          name: "Poorvakarma (Preparatory Stage)",
          description: "This stage prepares the body for the elimination of toxins through two main methods:",
          subTreatments: [
            { name: "Snehanam", description: "Internal oleation with medicated ghee and external oleation with Abyangam (oil massage)" },
            { name: "Swedanam", description: "Therapeutic sweating to facilitate the movement of toxins to the gastrointestinal tract" }
          ]
        },
        {
          name: "Pradhanakarma (Main Stage)",
          description: "The primary treatment phase where one or two of the five actions are performed."
        },
        {
          name: "Paschatkarma (Post Care Stage)",
          description: "The recovery phase, focusing on diet and lifestyle. Treatments like Nyavarakizhi, Thalapothichil, Sirovasthi, and Abyangam are performed for rejuvenation."
        }
      ],
      supportingTreatments: [
        { category: "Eye Treatments", items: ["Sekam (herbal water)", "Aschyothanam (eye drops)", "Bidalakam (eye paste)", "Anjanam (eyelid medicine)", "Tharpanam (medicated ghee/oil pool)"] },
        { category: "Head Treatments", items: ["Sirodhara (oil pouring on forehead)", "Shiro Pichu (cotton soaked in oil)", "Sirovasthy (oil pool on head)"] },
        { category: "Ear Treatments", items: ["Karna Poornam (oil in ear)", "Karnadhoopanam (ear fumigation)"] },
        { category: "Mouth Treatments", items: ["Gandoosham (holding medicated oil)", "Kabalam (oil gargling)"] },
        { category: "Face and Body Treatments", items: ["Mukahalepam (face treatment)", "Lepa (medicated paste)", "Pada Abhyangam (foot massage)"] },
        { category: "Vasthi Treatments", items: ["Kadeevasthy (lower back)", "Januvasthy (knee)", "Greevas Vasthy (neck)", "Uro Vasthy (chest)"] }
      ],
      image: "https://www.sdjayur.com/wp-content/uploads/2024/06/treatment-course.jpg"
    },
    {
      id: "oushadham-medicines",
      title: "Oushadham - Medicines",
      description: "Commonly used internal medicines at SDJ Ayurvedalaya.",
      medicines: [
        { name: "Kashayam", description: "An ayurvedic formulation prepared by taking aqueous extract by boiling raw herbs/drugs in water." },
        { name: "Kwatham/Kashayam tablet", description: "A relatively new concept in Ayurveda to make Kashayam into tablets with improved shelf life." },
        { name: "Arishtam and Asavam", description: "A concept based on controlled natural Alcoholic fermentation of herbs in a sugar medium." },
        { name: "Choornam", description: "A fine dry powder of herb or combination of different herbs mentioned in the classical formulation." },
        { name: "Gritham", description: "A Medicated ghee prepared by boiling the ghee, medicinal herbs in various forms, liquids like water kashayam, Juice, milk etc." },
        { name: "Gulika / Vati / Guggulu", description: "Powder of raw drugs are triturated together with certain Kashayam or Juice or even honey and prepared in the form of pills or tablets." },
        { name: "Lehyam and Rasayana", description: "A semi-solid formulation prepared with herbs, juices and decoction, adding jaggery or sugar syrup & later, spices, honey etc." }
      ],
      external: "The primary substance used for External treatments are medicated oils which are commonly called as Thailam.",
      image: "https://www.sdjayur.com/wp-content/uploads/2024/06/oushadham.jpg"
    },
    {
      id: "aahaara-food",
      title: "Aahaara - Food",
      description: "Food plays an important role in the treatment process and hence our carefully curated cuisine strictly adhering the principles of Ayurveda adds a great value to the treatment.",
      image: "https://www.sdjayur.com/wp-content/uploads/2024/06/ahara.jpg"
    },
    {
      id: "vihaara-regimen",
      title: "Vihaara – Regimen and Rhythm",
      description: "Your lifestyle and activities shapes your treatment and we will also host some activities like Bhajans, Ayurveda discussions, Guided Meditation, Celebrations, Prayers etc.",
      notes: [
        "We learn that people take one or two days to settle & get used to this slow and natural rhythm.",
        "It's normal to feel low during the process as the treatments are draining unlike the popular belief that it energizes day by day.",
        "Mid way of the treatment process, there can be some flare-ups, both physically and emotionally which start to settle down after the subsequent main purification phase.",
        "At the end of one's stay, there would be some sense of equilibrium and well-being but this is just the beginning.",
        "Generally, it is seen that most patients respond positively 3 months after the completion of treatments.",
        "Ayurveda treatments are not immediate alternatives for the allopathic medications & one cannot expect to quit one's allopathic medicines by the end of or during the treatments."
      ],
      image: "https://www.sdjayur.com/wp-content/uploads/2024/06/vihara.jpg"
    }
  ]
};

export const packages = [
  {
    id: "complete-panchakarma",
    name: "Complete Panchakarma",
    duration: "21 – 35 days",
    description: "This program follows the 'Mode of Operation' as mentioned above and the treatment course will strictly adhere to Purvakarma, Panchakarma, and Paschat Karma with depth and authenticity.",
    suitableFor: [
      "Individuals aged 18 to 70",
      "Those with multiple minor ailments",
      "Those seeking deep purification treatments",
      "Those recovering from lifestyle disorders and non-communicable diseases",
      "Those wishing to overcome addictions and their complications"
    ]
  },
  {
    id: "general-wellness",
    name: "General Wellness",
    duration: "11-21 days",
    description: "This program offers a unique wellness experience for the body, mind, and consciousness through a simplified version of Panchakarma. The treatment is smooth and gentle, yet aims for a holistic cleansing effect for overall wellbeing.",
    suitableFor: [
      "People aged 10 to 80",
      "Those who do not have major illnesses",
      "Those with few medical issues but limited time for treatments",
      "Those wishing to maintain better health",
      "Those wishing to experience Ayurveda Panchakarma",
      "Those wanting to improve strength, stamina, and immunity"
    ]
  },
  {
    id: "stress-management",
    name: "Stress Management",
    duration: "14-21 days",
    description: "Depression, anxiety, mood swings, mental fatigue, and sleep disturbances have become common. This program aims to relax both body and mind, rekindling consciousness positively.",
    suitableFor: [
      "Those aged 14 to 80",
      "Those experiencing stress, anxiety, or sleep issues"
    ],
    specialTreatments: ["ShiroDhara", "Shirovasthi", "Thalapothichil", "Talam", "Nyavarakizhi"],
    additionalPractices: ["Guided meditation", "Yoga Nidra", "Contemplation", "Pranayama", "Japa"]
  },
  {
    id: "weight-management",
    name: "Weight Management",
    duration: "14-21 days",
    description: "Our holistic weight management program prioritizes health, promoting gentle and natural weight loss over time. There will be no rigorous practices like starving or strenuous exercise for quick results.",
    suitableFor: [
      "Those aged 16 to 70",
      "Obese individuals with associated high blood pressure, diabetes, high cholesterol"
    ],
    specialTreatments: ["Udwwarthana", "Podikizhi", "Kadikizhi"],
    focus: "Rukshana treatments and customized food and regimen practices"
  },
  {
    id: "ailment-specific",
    name: "Ailment Specific Treatments",
    duration: "14 to 35 days",
    description: "This Composite program follows the same pattern as a Panchakarma package, with a special focus on the individual's ailment, allowing for rich customization and holistic healing.",
    ailments: [
      "Spondylitis, arthritis, slip disc, low back pain, sports-related injuries",
      "Respiratory diseases, diabetes, paralysis",
      "Migraine, menstrual problems, menopause issues, PCOD",
      "Neurological complaints, psoriasis and other skin issues",
      "IBS, digestive disorders, stomach ulcer, constipation",
      "Infertility"
    ],
    note: "Confirmation requires a Vaidya's discretion based on the medical details provided."
  }
];

export const otherInformation = [
  "Your blood pressure will be monitored regularly, and your weight will be measured once a week.",
  "Diabetic patients should frequently check their blood sugar levels with their glucometers.",
  "Treatments typically start on the day of arrival if you arrive before 1 PM.",
  "Treatments can start any day of the week, but ideally not on Saturdays for astrological reasons.",
  "Treatment slots are available from 9:00 AM to 5:15 PM.",
  "Avoid strenuous physical activities during your stay.",
  "Pranayama and meditation are encouraged.",
  "Minimize energy drain by avoiding intense discussions, excessive gadget use.",
  "Wear easy-to-remove garments to the treatment room.",
  "Dry your hair completely after the treatment/bath.",
  "Avoid exposure to sun, wind, rain, and cold weather during treatments.",
  "If you are in an air-conditioned room, avoid using it at least 2 hours before and after treatments.",
  "Women should plan their arrival considering their menstrual cycle.",
  "Allow time for recovery after discharge and rest well.",
  "External treatments are contraindicated for those with fever, cough, cold, or runny nose."
];
