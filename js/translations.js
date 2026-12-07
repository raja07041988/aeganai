/**
 * Lightweight Client-Side EN / Tamil Bilingual Toggle
 * Aegan Anegan Industries Private Limited
 */
(function () {
  "use strict";

  var STORAGE_KEY = "aeganai_lang";

  // Normalized English text -> Tamil translation dictionary
  var TA_DICT = {
    // Topbar & Navigation
    "Email": "மின்னஞ்சல்",
    "WhatsApp": "வாட்ஸ்அப்",
    "Home": "முகப்பு",
    "About": "எங்களைப் பற்றி",
    "About us": "எங்களைப் பற்றி",
    "About Us": "எங்களைப் பற்றி",
    "Products": "தயாரிப்புகள்",
    "Blog": "வலைப்பதிவு",
    "Blogs": "வலைப்பதிவுகள்",
    "Pages": "பக்கங்கள்",
    "Our History": "நிறுவன வரலாறு",
    "History": "வரலாறு",
    "Our projects": "எங்கள் பணிகள்",
    "Our Projects": "எங்கள் பணிகள்",
    "Project": "திட்டம்",
    "Our team": "எங்கள் குழு",
    "Our Team": "எங்கள் குழு",
    "Team": "குழு",
    "Testimonial": "வாடிக்கையாளர் கருத்துகள்",
    "Subsidy": "அரசு மானியம்",
    "Gallery": "புகைப்படத் தொகுப்பு",
    "Contact": "தொடர்பு",
    "Contact Us": "தொடர்பு கொள்ள",
    "Contact us": "தொடர்பு கொள்ள",
    "Contact With Us": "எங்களைத் தொடர்பு கொள்ள",
    "Join as Investor": "முதலீட்டாளராக இணைய",

    // Hero & Common Buttons
    "Aegan Anegan Industries": "ஏகன் அனேகன் இண்டஸ்ட்ரீஸ்",
    '"Creation with Innovation"': '"புதுமையுடன் படைப்பு"',
    '"Innovating Today, Creating Tomorrow for a Healthier Future."': '"ஆரோக்கியமான எதிர்காலத்திற்காக இன்றே புதுமை, நாளைய படைப்பு."',
    '"Innovating Today, Creating Tomorrow for a Healthier Future"': '"ஆரோக்கியமான எதிர்காலத்திற்காக இன்றே புதுமை, நாளைய படைப்பு"',
    "Our Products": "எங்கள் தயாரிப்புகள்",
    "Read More": "மேலும் படிக்க",
    "Enquire Now": "விசாரிக்கவும்",
    "Go Back To Home": "முகப்புப் பக்கத்திற்குச் செல்ல",

    // Home About Section
    "One time Investment": "ஒருமுறை முதலீடு",
    "Long Time Benefits": "நீண்டகால பயன்கள்",
    "years of experience": "ஆண்டுகள் அனுபவம்",
    "Aegan Anegan Industries Private Limited is built on a foundation of trust, innovation, and engineering excellence. Our journey began in 2015 as Vishnu Engineering, specializing in wooden and steel rotary cold-pressed oil extraction machines and engineering solutions for agriculture and industry.": "ஏகன் அனேகன் இண்டஸ்ட்ரீஸ் பிரைவேட் லிமிடெட் நம்பிக்கை, புதுமை மற்றும் பொறியியல் சிறப்பின் அடித்தளத்தில் உருவாக்கப்பட்டுள்ளது. 2015-ல் விஷ்ணு இன்ஜினியரிங் என்ற பெயரில் தொடங்கிய எங்கள் பயணம், மரச்செக்கு மற்றும் எஃகு சுழற்சி எண்ணெய் பிழியும் இயந்திரங்கள் மற்றும் வேளாண், தொழிற்சாலை பொறியியல் தீர்வுகளில் சிறந்து விளங்குகிறது.",
    "Wooden Rotary oil extraction machine": "மர சுழற்சி எண்ணெய் பிழியும் இயந்திரம் (மரச்செக்கு)",
    "Steel rotary oil extraction machine": "எஃகு சுழற்சி எண்ணெய் பிழியும் இயந்திரம்",
    "Additionally, we are actively engaged in Research and Development in Construction Machinery and Equipment, as well as Industrial and Agricultural Machinery.": "மேலும், கட்டுமான இயந்திரங்கள் மற்றும் உபகரணங்கள், தொழிற்சாலை மற்றும் வேளாண் இயந்திரங்களுக்கான ஆராய்ச்சி மற்றும் மேம்பாட்டுப் பணிகளிலும் தீவிரமாக ஈடுபட்டுள்ளோம்.",

    // Banner
    "We provide Best Oil Extraction Machines for our customer": "வாடிக்கையாளர்களுக்கு சிறந்த எண்ணெய் பிழியும் இயந்திரங்களை வழங்குகிறோம்",

    // Products Section & Product Pages
    "The Best For You": "உங்களுக்கான சிறந்த தேர்வு",
    "Steel Rotary": "எஃகு சுழற்சி",
    "Wooden Rotary": "மர சுழற்சி",
    "Wooden & Stone Rotary": "மரம் மற்றும் கல் சுழற்சி",
    "Steel & Stone & Wood Oil Extraction Machine": "எஃகு, கல் மற்றும் மர எண்ணெய் பிழியும் இயந்திரம்",
    "Steel Rotary Oil Extraction Machine": "எஃகு சுழற்சி எண்ணெய் பிழியும் இயந்திரம்",
    "Low Height Steel Rotary Oil Extraction Machine": "குறைந்த உயர எஃகு சுழற்சி எண்ணெய் பிழியும் இயந்திரம்",
    "Stone & Wood Oil Extraction Machine": "கல் மற்றும் மர எண்ணெய் பிழியும் இயந்திரம்",
    "Wooden Rotary Oil Extraction Machine": "மர சுழற்சி எண்ணெய் பிழியும் இயந்திரம்",
    "Wooden Oil Extraction Machine": "முழு மர எண்ணெய் பிழியும் இயந்திரம்",
    "Overview": "கண்ணோட்டம்",
    "Features": "சிறப்பம்சங்கள்",
    "Ideal For": "யாருக்குப் பொருத்தமானது",
    "Specifications": "தொழில்நுட்ப விவரங்கள்",
    "Benefits": "நன்மைகள்",
    "Material": "பொருள்",
    "Capacity": "திறன்",
    "Motor Power": "மோட்டார் திறன்",
    "Weight": "எடை",
    "Operation": "செயல்பாடு",
    "Noise Level": "சத்த அளவு",
    "Installation": "நிறுவல்",
    "60 kg/hour.": "மணிக்கு 60 கிலோ.",
    "30-40 kg/hour.": "மணிக்கு 30-40 கிலோ.",
    "30-40 kg/hour": "மணிக்கு 30-40 கிலோ",
    "7.5 HP - 10 HP, 3 Phase.": "7.5 HP - 10 HP, 3 ஃபேஸ்.",
    "3HP-5HP, 3 Phase.": "3 HP - 5 HP, 3 ஃபேஸ்.",
    "Approximately 500 kg.": "சுமார் 500 கிலோ.",
    "Approximately 400 kg.": "சுமார் 400 கிலோ.",
    "The Steel Rotary Oil Extraction Machine is a modernized rotary press equipped with a stainless steel hopper and tray, paired with a cast iron mortar and pestle. This combination enhances high durability, efficiency, and oil quality while maintaining traditional extraction techniques. Designed for commercial and small-scale businesses, this model machines ensures maximum oil yield with minimum wastage.": "எஃகு சுழற்சி எண்ணெய் பிழியும் இயந்திரம், ஸ்டெயின்லெஸ் ஸ்டீல் ஹாப்பர் மற்றும் தட்டுடன் வார்ப்பிரும்பு உரல் மற்றும் உலக்கையைக் கொண்ட நவீன சுழற்சி இயந்திரமாகும். பாரம்பரிய முறையைப் பேணி அதிக நீடித்துழைப்பு, செயல்திறன் மற்றும் தரமான எண்ணெய் உற்பத்தியை வழங்குகிறது.",
    "The Low Height Steel Rotary Oil Extraction Machine is an advanced rotary press featuring a stainless steel hopper and tray, designed with a compact structure for space efficiency. This model ensures high oil yield with a low-profile design, making it ideal for workshops with height restrictions.": "குறைந்த உயர எஃகு சுழற்சி எண்ணெய் பிழியும் இயந்திரம் குறைந்த இடவசதி கொண்ட பணிமனைகளுக்காக வடிவமைக்கப்பட்ட நவீன இயந்திரமாகும். ஸ்டெயின்லெஸ் ஸ்டீல் ஹாப்பர் மற்றும் தட்டுடன் அதிக எண்ணெய் மகசூலைத் தருகிறது.",
    "The Stone & Wood Oil Extraction Machine is a unique combination of traditional and modern technology. It integrates the durability of stone grinding with the benefits of wooden rotary pressing to extract oil at a controlled temperature, preserving its natural properties.": "கல் மற்றும் மர எண்ணெய் பிழியும் இயந்திரம் பாரம்பரியத்தையும் நவீன தொழில்நுட்பத்தையும் இணைக்கும் தனித்துவமான வடிவமைப்பாகும். கல் உரலின் உறுதியையும் மர உலக்கையின் குளிர்ந்த பிழிதல் நன்மையையும் ஒருங்கிணைத்து இயற்கைச் சத்துக்கள் மாறாமல் எண்ணெய் எடுக்கிறது.",
    "The Wooden Rotary Oil Extraction Machine is a traditional rotary press that integrates a cast iron mortar with a full wooden pestle for efficient oil extraction. This combination preserves the purity and natural nutrients of the oil while maintaining a cold-press process.": "மர சுழற்சி எண்ணெய் பிழியும் இயந்திரம் வார்ப்பிரும்பு உரலுடன் முழு மர உலக்கையை இணைத்து தூய்மையான குளிர்ந்த பிழிதல் எண்ணெயை வழங்கும் பாரம்பரிய சுழற்சி இயந்திரமாகும்.",
    "The Wooden Oil Extraction Machine, also known as a Full Wooden Ghani Machine, is a traditional oil press designed to extract pure, cold-pressed oil while maintaining the natural qualities of the oilseeds. This machine features both a wooden mortar and a wooden pestle, ensuring a completely natural extraction process that prevents heat buildup and preserves essential nutrients.": "முழு மரச்செக்கு எண்ணெய் பிழியும் இயந்திரம், மர உரல் மற்றும் மர உலக்கை ஆகிய இரண்டையும் கொண்டு வெப்பம் அதிகரிக்காமல் இயற்கையான முறையில் சத்துக்கள் நிறைந்த சுத்தமான செக்கு எண்ணெய் எடுக்கும் பாரம்பரிய இயந்திரமாகும்.",

    // Works / Process Section
    "Our Works": "எங்கள் பணிகள்",
    "How we work Our Projects": "எங்கள் உற்பத்தி செயல்முறைகள்",
    "Machining Process (turning)": "இயந்திர வேலைப்பாடு (டர்னிங்)",
    "Fabrication Process": "உலோகக் கட்டமைப்பு செயல்முறை",
    "Stone Grinding Process": "கல் அரைக்கும் செயல்முறை",
    "Research & Development": "ஆராய்ச்சி மற்றும் மேம்பாடு",

    // Team / Pillars of Strength
    "Our Pillars of Strength": "எங்கள் வலிமையின் தூண்கள்",
    "A Vision Led by Legacy, Purpose, and Innovation": "தொலைநோக்கு, நோக்கம் மற்றும் புதுமையால் வழிநடத்தப்படும் பயணம்",
    "Yuvaraja": "யுவராஜா",
    "Founder & Director": "நிறுவனர் & இயக்குநர்",
    "Loganathan": "லோகநாதன்",
    "Additional Director": "கூடுதல் இயக்குநர்",
    "The driving force behind the company's strategy and innovation, Yuvaraja founded Vishnu Engineering in 2015 and led its growth into Aegan Anegan Industries Private Limited, advancing modern rotary cold-pressed oil extraction technology — rooted in tradition, powered by progress.": "நிறுவனத்தின் உத்தி மற்றும் புதுமைக்கான உந்துசக்தியான யுவராஜா, 2015-ல் விஷ்ணு இன்ஜினியரிங்கை நிறுவி அதனை ஏகன் அனேகன் இண்டஸ்ட்ரீஸ் பிரைவேட் லிமிடெட்டாக வளர்த்தெடுத்து நவீன குளிர்ந்த பிழிதல் எண்ணெய் இயந்திரத் தொழில்நுட்பத்தை முன்னெடுத்து வருகிறார்.",
    "Bringing hands-on mechanical expertise, craftsmanship, and operational integrity to Aegan Anegan Industries Private Limited, supporting our engineering standards and commitment to reliable machinery manufacturing.": "ஏகன் அனேகன் இண்டஸ்ட்ரீஸ் பிரைவேட் லிமிடெட்டிற்கு நேரடி இயந்திரவியல் அனுபவம், கைத்திறன் மற்றும் நேர்மையை வழங்கி எங்கள் தரமான இயந்திர உற்பத்தித் தரநிலைகளுக்குத் துணை நிற்கிறார்.",

    // Services & FAQ Page
    "Services & FAQ": "சேவைகள் & அடிக்கடி கேட்கப்படும் கேள்விகள்",
    "Oil Extraction Machine Services & FAQ": "எண்ணெய் பிழியும் இயந்திர சேவைகள் & கேள்வி-பதில்",
    "Common Frequently Asked Questions": "பொதுவாகக் கேட்கப்படும் கேள்விகள்",
    "We manufacture and supply Wooden Rotary, Steel Rotary, and Stone & Wood Oil Extraction Machines along with installation guidance, replacement Vaagai wood parts, and technical maintenance support.": "மர சுழற்சி, எஃகு சுழற்சி மற்றும் கல்-மர எண்ணெய் பிழியும் இயந்திரங்களை உற்பத்தி செய்து வழங்குவதுடன், நிறுவல் வழிகாட்டுதல், மாற்று வாகை மர பாகங்கள் மற்றும் தொழில்நுட்ப பராமரிப்பு சேவைகளையும் வழங்குகிறோம்.",
    "Q: What types of Oil Extraction Machines do you manufacture?": "கே: நீங்கள் எந்த வகையான எண்ணெய் பிழியும் இயந்திரங்களை உற்பத்தி செய்கிறீர்கள்?",
    "A: We manufacture Wooden Rotary (Marachekku), Steel Rotary, Low Height Steel Rotary, and Stone & Wood Rotary Oil Extraction Machines designed for groundnut, sesame, coconut, and other oilseeds.": "ப: நிலக்கடலை, எள், தேங்காய் மற்றும் பிற எண்ணெய் வித்துக்களுக்காக மர சுழற்சி (மரச்செக்கு), எஃகு சுழற்சி, குறைந்த உயர எஃகு சுழற்சி மற்றும் கல்-மர சுழற்சி எண்ணெய் பிழியும் இயந்திரங்களை நாங்கள் உற்பத்தி செய்கிறோம்.",
    "Q: Do you supply replacement Vaagai wood mortars, pestles, and spare parts?": "கே: மாற்று வாகை மர உரல், உலக்கை மற்றும் உதிரி பாகங்களை வழங்குகிறீர்களா?",
    "A: Yes. We supply seasoned Vaagai wood mortars and pestles, cast iron and stainless steel components, and offer maintenance and service support for rotary oil extraction machines.": "ப: ஆம். பதப்படுத்தப்பட்ட வாகை மர உரல் மற்றும் உலக்கைகள், வார்ப்பிரும்பு மற்றும் எஃகு பாகங்களை வழங்குவதுடன் பராமரிப்பு மற்றும் சேவை ஆதரவையும் வழங்குகிறோம்.",
    "Q: What electrical power supply is required for your rotary machines?": "கே: உங்கள் சுழற்சி இயந்திரங்களுக்கு எந்த மின் இணைப்பு தேவை?",
    "A: Depending on the machine model and capacity (from 3 HP up to 10 HP), our rotary oil extraction machines are available in both single-phase and three-phase configurations.": "ப: இயந்திர மாதிரி மற்றும் திறனைப் பொறுத்து (3 HP முதல் 10 HP வரை), எங்கள் இயந்திரங்கள் சிங்கிள் ஃபேஸ் மற்றும் த்ரீ ஃபேஸ் மின் இணைப்புகளில் கிடைக்கின்றன.",
    "Q: Do you assist with machinery quotations and government subsidy documentation?": "கே: இயந்திர விலைப் பட்டியல் மற்றும் அரசு மானிய ஆவணங்களுக்கு உதவுகிறீர்களா?",
    "A: Yes. We provide machinery quotations and documentation support for entrepreneurs applying under schemes such as PMEGP, NEEDS, PMFME, and KVIC.": "ப: ஆம். PMEGP, NEEDS, PMFME மற்றும் KVIC போன்ற திட்டங்களுக்கு விண்ணப்பிக்கும் தொழில்முனைவோருக்கு இயந்திர விலைப் பட்டியல் மற்றும் ஆவண உதவிகளை வழங்குகிறோம்.",

    // Blog, Testimonial, History, Subsidy, Investors, About, Contact
    "Our Blog": "எங்கள் வலைப்பதிவு",
    "News & Updates": "செய்திகள் & புதுப்பிப்புகள்",
    "The Story Behind Our Oil Extraction Machines": "எங்கள் எண்ணெய் பிழியும் இயந்திரங்களின் பின்னணி",
    "Our Machines: Blending Health with Engineering": "எங்கள் இயந்திரங்கள்: ஆரோக்கியமும் பொறியியலும் இணையும் இடம்",
    "Why Our Oil Extraction Method Stands Apart": "எங்கள் எண்ணெய் பிழிதல் முறை ஏன் தனித்து நிற்கிறது",
    "Pure Oil, Pure Health – Why Our Oil Extraction Method Stands Apart": "தூய எண்ணெய், தூய ஆரோக்கியம் – எங்கள் எண்ணெய் பிழிதல் முறை ஏன் தனித்து நிற்கிறது",
    "A product that truly delivers on its promises": "நம்பிக்கைக்குரிய தரத்தை வழங்கும் தயாரிப்பு",
    "Company Growth Timeline": "நிறுவன வளர்ச்சி காலவரிசை",
    "Government Subsidy & Scheme Support": "அரசு மானியம் & திட்ட உதவி",
    "For Investors": "முதலீட்டாளர்களுக்கு",
    "Investor": "முதலீட்டாளர்",
    "Attention to Investors": "முதலீட்டாளர்கள் கவனத்திற்கு",
    "Our Vision": "எங்கள் தொலைநோக்கு",
    "Our mission": "எங்கள் நோக்கம்",
    "Our Purpose": "எங்கள் இலக்கு",
    "🌱 Our Purpose": "🌱 எங்கள் இலக்கு",
    "🔰 Experience + Innovation": "🔰 அனுபவம் + புதுமை",
    "We specialize in": "எங்கள் சிறப்புப் பிரிவுகள்",
    "🕰️ Our History": "🕰️ எங்கள் வரலாறு",
    "🔰 Our Foundation": "🔰 எங்கள் அடித்தளம்",
    "🛠️ Our Roots: Born from Experience": "🛠️ எங்கள் வேர்கள்: அனுபவத்திலிருந்து பிறந்தது",
    "Our Works": "எங்கள் பணிகள்",
    "Gallery": "புகைப்படத் தொகுப்பு",
    "Spares & Service Support": "உதிரி பாகங்கள் & சேவை ஆதரவு",
    "404 Page": "404 பக்கம்",
    "Page Not Found": "பக்கம் கிடைக்கவில்லை",
    "Schemes": "திட்டங்கள்",
    "Our Commitment": "எங்கள் உறுதிமொழி",
    "In a world full of processed oils, the answer lies in the method of extraction. At Aegan Anegan Industries Private Limited, we believe good oil begins with a good process.": "பதப்படுத்தப்பட்ட எண்ணெய்கள் நிறைந்த உலகில், இதற்கான தீர்வு எண்ணெய் எடுக்கும் முறையில் உள்ளது. ஏகன் அனேகன் இண்டஸ்ட்ரீஸ் பிரைவேட் லிமிடெட்டில், சிறந்த எண்ணெய் சிறந்த செயல்முறையிலிருந்தே தொடங்குகிறது என்று நாங்கள் நம்புகிறோம்.",

    // Contact Page & Footer
    "Address": "முகவரி",
    "Find Our Location - Click here": "எங்கள் இருப்பிடத்தைக் காண - இங்கே கிளிக் செய்யவும்",
    "Mail Us": "மின்னஞ்சல்",
    "Telephone": "தொலைபேசி",
    "Send Machinery Enquiry": "இயந்திரம் குறித்த விசாரணை அனுப்ப",
    "Your Name *": "உங்கள் பெயர் *",
    "Your Phone *": "உங்கள் தொலைபேசி எண் *",
    "Your Email": "உங்கள் மின்னஞ்சல்",
    "Select Machine Interest": "தேவையான இயந்திரத்தைத் தேர்ந்தெடுக்கவும்",
    "Electrical Supply": "மின் இணைப்பு",
    "Single Phase": "சிங்கிள் ஃபேஸ்",
    "Three Phase": "த்ரீ ஃபேஸ்",
    "Your Message / Enquiry": "உங்கள் செய்தி / விசாரணை",
    "Send Enquiry via WhatsApp": "வாட்ஸ்அப் மூலம் விசாரணை அனுப்ப",
    "Please enter your Name and Phone number before submitting.": "சமர்ப்பிப்பதற்கு முன் உங்கள் பெயர் மற்றும் தொலைபேசி எண்ணை உள்ளிடவும்.",
    "Get in touch with us for Wooden, Steel, and Stone & Wood Oil Extraction Machine enquiries, service support, and machinery quotations.": "மரச்செக்கு, எஃகு மற்றும் கல்-மர எண்ணெய் பிழியும் இயந்திரங்கள் குறித்த விசாரணை, சேவை ஆதரவு மற்றும் விலைப் பட்டியலுக்கு எங்களைத் தொடர்பு கொள்ளவும்.",
    "Quick Links": "விரைவு இணைப்புகள்",
    "Service": "சேவைகள்",
    "Top Selling Products": "அதிகம் விற்பனையாகும் தயாரிப்புகள்",
    "Contact Info": "தொடர்பு விவரங்கள்",
    "Steel Rotary OEM": "எஃகு சுழற்சி இயந்திரம்",
    "Wooden Rotary OEM": "மர சுழற்சி இயந்திரம்",
    "Stone & Wood OEM": "கல் & மர இயந்திரம்",
    "Wooden OEM": "மரச்செக்கு இயந்திரம்",
    "Low Height Steel Rotary OEM": "குறைந்த உயர எஃகு இயந்திரம்"
  };

  var TA_ADDRESS_HTML =
    "<b>ஏகன் அனேகன் இண்டஸ்ட்ரீஸ் பிரைவேட் லிமிடெட்</b><br>" +
    "எண். 176/1, தெற்கு தெரு, சி. மேய்யூர்,<br>" +
    "திருக்கோவிலூர் - திருவெண்ணெய்நல்லூர் சாலை,<br>" +
    "விழுப்புரம் மாவட்டம், தமிழ்நாடு - 605803.";

  var TA_ADDRESS_SINGLE =
    "எண். 176/1, தெற்கு தெரு, சி. மேய்யூர், திருக்கோவிலூர் - திருவெண்ணெய்நல்லூர் சாலை, விழுப்புரம் மாவட்டம், தமிழ்நாடு - 605803.";

  var TA_COPYRIGHT_HTML =
    '&copy; ஏகன் அனேகன் இண்டஸ்ட்ரீஸ் பிரைவேட் லிமிடெட். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை. | வடிவமைப்பு: <a class="border-bottom text-white" href="https://htmlcodex.com" target="_blank" rel="noopener noreferrer">HTML Codex</a>';

  function normalize(str) {
    return (str || "").replace(/\s+/g, " ").trim();
  }

  function applyLanguage(lang) {
    var targetLang = lang === "ta" ? "ta" : "en";
    document.documentElement.setAttribute("lang", targetLang);

    try {
      localStorage.setItem(STORAGE_KEY, targetLang);
    } catch (e) {
      // ignore storage errors
    }

    // Update switcher button states
    var buttons = document.querySelectorAll("[data-lang-btn]");
    buttons.forEach(function (btn) {
      var btnLang = btn.getAttribute("data-lang-btn");
      if (btnLang === targetLang) {
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
      } else {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      }
    });

    // 1. Address blocks
    var addrElements = document.querySelectorAll("[data-i18n-address]");
    addrElements.forEach(function (el) {
      if (el.dataset.origHtml === undefined) {
        el.dataset.origHtml = el.innerHTML;
      }
      if (targetLang === "ta") {
        el.innerHTML =
          el.getAttribute("data-i18n-address") === "single"
            ? TA_ADDRESS_SINGLE
            : TA_ADDRESS_HTML;
      } else {
        el.innerHTML = el.dataset.origHtml;
      }
    });

    // 2. Copyright blocks
    var copyrightEls = document.querySelectorAll("[data-i18n-copyright]");
    copyrightEls.forEach(function (el) {
      if (el.dataset.origHtml === undefined) {
        el.dataset.origHtml = el.innerHTML;
      }
      el.innerHTML = targetLang === "ta" ? TA_COPYRIGHT_HTML : el.dataset.origHtml;
    });

    // 3. Elements with data-i18n or standard text selectors
    var selectors = [
      "a.nav-item.nav-link",
      "a.dropdown-item",
      ".nav-link > span.dropdown-toggle",
      ".nav-btn a.btn",
      ".topbar a",
      ".d-lg-none a",
      ".nav-menu a",
      ".mobile-nav-link",
      ".carousel-caption h1",
      ".carousel-caption p",
      ".carousel-caption a.btn",
      ".bg-breadcrumb h4",
      ".breadcrumb-item a",
      ".breadcrumb-item.active",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "p",
      "label",
      "option",
      "button.accordion-button",
      ".accordion-body",
      ".service .nav-item span",
      ".projects .nav-item span",
      ".btn",
      ".footer-item a",
      ".footer-links a",
      ".year",
      ".growth",
      "b"
    ];

    var candidates = document.querySelectorAll(selectors.join(", "));
    candidates.forEach(function (el) {
      if (
        el.hasAttribute("data-lang-btn") ||
        el.closest(".lang-switcher") ||
        el.hasAttribute("data-i18n-address") ||
        el.closest("[data-i18n-address]") ||
        el.hasAttribute("data-i18n-copyright") ||
        el.closest("[data-i18n-copyright]")
      ) {
        return;
      }

      // Skip elements that contain nested structural blocks (cards, inputs, etc.) unless they are simple inline icon + text
      if (el.querySelector("p, div, ul, ol, h1, h2, h3, h4, h5, b, br, img, input, textarea, select")) {
        return;
      }

      var iconEl = el.querySelector("i.fa, i.fas, i.fab, i.bi, span.fa");
      var textOnly = normalize(el.textContent);

      if (!textOnly) return;

      if (el.dataset.origHtml === undefined) {
        el.dataset.origHtml = el.innerHTML;
        el.dataset.origText = textOnly;
      }

      var origKey = el.dataset.origText;
      var translated = TA_DICT[origKey];

      if (!translated) return;

      if (targetLang === "ta") {
        if (iconEl && el.children.length === 1) {
          var iconClone = iconEl.outerHTML;
          el.innerHTML = iconClone + " " + translated;
        } else if (el.children.length === 0) {
          el.textContent = translated;
        }
      } else {
        el.innerHTML = el.dataset.origHtml;
      }
    });

    // 4. Form placeholders
    var placeholderEls = document.querySelectorAll("[data-ta-placeholder]");
    placeholderEls.forEach(function (el) {
      if (el.dataset.origPlaceholder === undefined) {
        el.dataset.origPlaceholder = el.getAttribute("placeholder") || "";
      }
      el.setAttribute(
        "placeholder",
        targetLang === "ta"
          ? el.getAttribute("data-ta-placeholder")
          : el.dataset.origPlaceholder
      );
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-lang-btn]");
      if (btn) {
        e.preventDefault();
        var lang = btn.getAttribute("data-lang-btn");
        applyLanguage(lang);
      }
    });

    var savedLang = "en";
    try {
      savedLang = localStorage.getItem(STORAGE_KEY) || "en";
    } catch (e) {
      savedLang = "en";
    }
    applyLanguage(savedLang);
  });
})();
