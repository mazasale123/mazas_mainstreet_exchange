/* =============================================================
   SURVEY CONTENT — Downtown Dunedin Douglas Parking Center Survey
   Mirrors the SurveyMonkey form (surveymonkey.com/r/QMJ3SH8).
   Questions are grouped into wizard steps. Edit copy here.

   Question types:
     text     -> short text input
     textarea -> long text input
     single   -> choose one (radio chips)
     multi    -> choose many (checkbox chips); `max` limits selections
     rating   -> 1–5 scale across several `items`
   ============================================================= */

export const surveyMeta = {
  title: "Downtown Dunedin · Douglas Parking Center Survey",
  intro:
    "Share your feedback on the Douglas Parking Center — the first phase of Main Street Exchange, featuring 318 structured parking spaces and 20,000 sq. ft. of ground-floor retail and recreation.",
};

export const surveySteps = [
  {
    title: "About you",
    blurb: "A few quick details to understand the community.",
    questions: [
      { id: "zip", q: "What is your residential zip code?", type: "text", required: true, placeholder: "e.g. 34698" },
      {
        id: "age",
        q: "Age",
        type: "single",
        options: ["Under 18", "18–24", "25–35", "36–45", "46–55", "56–65", "65+"],
      },
      { id: "dwelling", q: "Do you live in a…", type: "single", options: ["Home", "Apartment", "Condo"] },
      {
        id: "tie",
        q: "Do you currently live in Dunedin or own a business there?",
        type: "single",
        options: ["Resident", "Business owner / operator", "Both", "Neither"],
      },
      {
        id: "income",
        q: "Household income",
        type: "single",
        options: [
          "Under $50,000",
          "$50,000–$74,999",
          "$75,000–$99,999",
          "$100,000–$149,999",
          "$150,000–$200,000",
          "Above $200,000",
        ],
      },
      { id: "gender", q: "Gender", type: "single", options: ["Male", "Female", "Non-binary"] },
    ],
  },
  {
    title: "Your downtown habits",
    blurb: "How and when you spend time in Downtown Dunedin.",
    questions: [
      {
        id: "visitFreq",
        q: "How often do you visit Downtown Dunedin?",
        type: "single",
        options: [
          "I live there!",
          "At least once per week",
          "1–2 times per month",
          "Weekly or more",
          "A few times a year",
          "Once a year",
          "Have never been to Downtown Dunedin",
        ],
      },
      {
        id: "expectedFreq",
        q: "How often would you expect to visit ground-floor retail or recreation spaces in your neighborhood?",
        type: "single",
        options: ["Daily", "A few times a week", "Weekly", "Monthly", "Rarely"],
      },
      {
        id: "whenVisit",
        q: "When would you be most likely to use these retail or recreation spaces?",
        type: "multi",
        note: "Select all that apply",
        options: [
          "Weekday mornings",
          "Weekday afternoons",
          "Weekday evenings",
          "Weekend days",
          "Weekend evenings",
        ],
      },
      {
        id: "price",
        q: "What price point would you expect for food, retail, or activities in this space?",
        type: "single",
        options: ["Budget-friendly", "Mid-range", "Higher-end", "A mix of price points"],
      },
    ],
  },
  {
    title: "Retail & recreation",
    blurb: "What you'd like to see in the ground-floor space.",
    questions: [
      {
        id: "retailTypes",
        q: "Which types of retail would you most like to see in this space?",
        type: "multi",
        max: 3,
        note: "Select up to three",
        options: [
          "Local restaurants or cafés",
          "Specialty food or market",
          "Local tasting concept",
          "Fitness or wellness studios",
          "Family-friendly or children's activities",
          "Artisan gifts or art gallery",
          "Everyday convenience retail (coffee, grab-and-go, services)",
          "Other",
        ],
      },
      {
        id: "recUses",
        q: "What types of recreation or experiential uses would you be most interested in?",
        type: "multi",
        note: "Select all that apply",
        options: [
          "Indoor or outdoor fitness classes",
          "Social gathering or event spaces",
          "Interactive or experiential entertainment",
          "Green or open community space",
          "Youth or family recreation",
          "Cultural or educational programming",
        ],
      },
      {
        id: "creative",
        q: "Which creative / cultural activities are of interest to you?",
        type: "multi",
        note: "Select all that apply",
        options: ["Painting workshop", "Sculpting", "Glass blowing", "Educational classes", "Other"],
      },
      {
        id: "localImportance",
        q: "How important is it that offerings feature local or small businesses?",
        type: "single",
        options: ["Not important", "Not very important", "Neutral", "Somewhat important", "Very important"],
      },
    ],
  },
  {
    title: "Rate your interests",
    blurb: "1 = least interested · 5 = most interested.",
    questions: [
      {
        id: "activeRec",
        q: "Which active recreation activities most interest you?",
        type: "rating",
        lowLabel: "Least",
        highLabel: "Most",
        items: ["Pickleball / Padel", "Bocce Ball", "Shuffleboard", "Yoga", "General Fitness"],
      },
      {
        id: "retailCategory",
        q: "Which retail categories would you like to see in storefront space?",
        type: "rating",
        lowLabel: "Least",
        highLabel: "Most",
        items: [
          "Gourmet shop (wine, cheese, etc.)",
          "Art gallery",
          "Gift shop (candles, local artisan goods)",
          "Clothing",
          "Beauty and wellness",
        ],
      },
    ],
  },
  {
    title: "Food & dining",
    blurb: "Tell us what you'd love to eat and drink here.",
    questions: [
      { id: "cuisine", q: "What is your favorite cuisine?", type: "text", placeholder: "e.g. Mediterranean" },
      {
        id: "restaurantStyle",
        q: "What style of restaurant would you most like to see at Douglas Parking Center?",
        type: "single",
        options: [
          "Grab and go (smoothies, açaí, sandwiches)",
          "Quick & casual local deli — sit down and take-out",
          "Casual bar and grille",
          "Wine bar",
          "Rooftop or elevated casual dining / bar experience",
        ],
      },
    ],
  },
  {
    title: "What matters most",
    blurb: "1 = least important · 5 = most important.",
    questions: [
      {
        id: "devImportance",
        q: "How important are the following to you in downtown development?",
        type: "rating",
        lowLabel: "Least",
        highLabel: "Most",
        items: [
          "Safe pedestrian connections",
          "Bicycle access and trail connectivity",
          "Wayfinding and signage",
          "Parking convenience",
          "Easy access for rideshare",
        ],
      },
      {
        id: "features",
        q: "How important are the following features to you?",
        type: "rating",
        lowLabel: "Least",
        highLabel: "Most",
        items: [
          "Walkability and ease of access",
          "Outdoor seating or gathering areas",
          "Family-friendly design",
          "Pet-friendly spaces",
          "Programming or events",
        ],
      },
      {
        id: "visitDrivers",
        q: "What would make you more likely to regularly visit and spend time here?",
        type: "rating",
        lowLabel: "Least",
        highLabel: "Most",
        items: [
          "Unique or one-of-a-kind offerings",
          "Trending events, pop-ups, or programming",
          "Convenience and accessibility",
          "Atmosphere and design",
          "Promotions or loyalty programs",
        ],
      },
    ],
  },
  {
    title: "Open feedback",
    blurb: "In your own words — this is the most valuable part.",
    questions: [
      {
        id: "missing",
        q: "Are there any retail or recreation concepts you feel are currently missing in Downtown Dunedin?",
        type: "textarea",
        placeholder: "Share your thoughts…",
      },
      {
        id: "ideal",
        q: "If you could describe your ideal ground-floor retail space in one sentence, what would it be?",
        type: "textarea",
        placeholder: "My ideal space would be…",
      },
      {
        id: "concerns",
        q: "Is there anything about downtown development that concerns you or should be done carefully?",
        type: "textarea",
        placeholder: "Anything we should keep in mind…",
      },
    ],
  },
];

export const ratingScale = [1, 2, 3, 4, 5];
