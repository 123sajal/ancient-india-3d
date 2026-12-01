// Categories, places and mahajanapada regions.
// Coordinates are decimal degrees (lat, lon). Dates follow standard Indian textbook usage.
export const CATS = {
  har: { name: 'Harappan', long: 'Harappan (Indus Valley) sites', color: '#e8590c', era: 'c. 3300–1300 BCE · mature phase 2600–1900 BCE', shape: 'brick' },
  pal: { name: 'Palaeolithic', long: 'Palaeolithic sites', color: '#7048e8', era: 'Old Stone Age · c. 1.5 million – 10,000 BCE in India', shape: 'tetra' },
  mes: { name: 'Mesolithic', long: 'Mesolithic sites', color: '#d6336c', era: 'Middle Stone Age · c. 10,000–6000 BCE · microliths', shape: 'cone' },
  neo: { name: 'Neolithic', long: 'Neolithic sites', color: '#0c9fb5', era: 'New Stone Age · c. 7000–1000 BCE · farming, polished tools', shape: 'capsule' },
  bud: { name: 'Buddhist', long: 'Buddhist sites', color: '#e6a100', era: 'The Buddha c. 563–483 BCE (traditional) to Pala monasteries', shape: 'dome' },
  jai: { name: 'Jain', long: 'Jain sites', color: '#2f9e44', era: 'Mahavira c. 599–527 BCE (traditional) and later tirthas', shape: 'diamond' },
  mjp: { name: 'Mahajanapadas', long: '16 Mahajanapadas & capitals', color: '#3b5bdb', era: '6th century BCE · listed in the Anguttara Nikaya', shape: 'hex' },
};
export const ORDER = ['mjp', 'bud', 'jai', 'har', 'neo', 'mes', 'pal'];

// p = priority for labels (1 major, 2, 3 minor)
export const PLACES = [
  // ---------------- Harappan ----------------
  { id: 'harappa', r: ["ravi"], u: {"har": ["Six granaries in two rows", "Working floors and workmen’s quarters", "Cemetery R-37 and Cemetery H", "Coffin burial", "Red sandstone male torso", "Copper scale, mirror and dice", "Stone lingam and yoni symbols"]}, n: 'Harappa', loc: 'Sahiwal, Punjab (Pakistan)', lat: 30.63, lon: 72.87, p: 1, f: {
    har: 'First Indus site excavated — Daya Ram Sahni, 1921, on the Ravi. Rows of granaries, working platforms, Cemetery R-37. The civilisation is named after it.' } },
  { id: 'mohenjodaro', r: ["indus"], u: {"har": ["Great Bath", "Great Granary — the largest Harappan building", "Pillared assembly hall", "Bronze “Dancing Girl”", "Steatite “Priest-King” bust", "Pashupati (proto-Shiva) seal", "Piece of woven cotton cloth", "Three Mesopotamian-type cylinder seals"]}, n: 'Mohenjo-daro', loc: 'Larkana, Sindh (Pakistan)', lat: 27.33, lon: 68.14, p: 1, f: {
    har: 'Excavated by R.D. Banerji, 1922, on the Indus. Great Bath, Great Granary, bronze “Dancing Girl”, steatite “Priest-King”, Pashupati seal. UNESCO World Heritage Site.' } },
  { id: 'chanhudaro', r: ["indus"], u: {"har": ["The only city without a citadel", "Bead-making factory", "Lipstick and other cosmetics", "Inkpot", "Dog’s paw prints chasing a cat’s, on a brick", "Bronze models of bullock carts and ekkas"]}, n: 'Chanhudaro', loc: 'Sindh (Pakistan)', lat: 26.17, lon: 68.32, p: 2, f: {
    har: 'N.G. Majumdar, 1931. The only Harappan city without a citadel; bead-making and seal workshops.' } },
  { id: 'kotdiji', r: ["indus"], u: {"har": ["Fortified pre-Harappan town", "Houses of stone and mud brick", "Wheel-made pottery", "Signs of destruction by fire"]}, n: 'Kot Diji', loc: 'Khairpur, Sindh (Pakistan)', lat: 27.34, lon: 68.71, p: 2, f: {
    har: 'Fortified pre-Harappan town (c. 3300 BCE) east of the Indus; gives its name to the Kot Dijian phase. Excavated by F.A. Khan, 1955.' } },
  { id: 'amri', r: ["indus"], u: {"har": ["Pre-Harappan layers beneath Harappan ones", "Remains of rhinoceros", "Distinct “Amri ware” pottery"]}, n: 'Amri', loc: 'Jamshoro, Sindh (Pakistan)', lat: 25.91, lon: 67.92, p: 2, f: {
    har: 'N.G. Majumdar, 1929 — first site to show a pre-Harappan culture lying beneath a Harappan one. Type site of the Amri culture.' } },
  { id: 'sutkagendor', r: ["dasht"], u: {"har": ["Westernmost Harappan site", "Fortified citadel", "Trade post on the route to Mesopotamia", "Clay bangles"]}, n: 'Sutkagen Dor', loc: 'Makran coast, Balochistan (Pakistan)', lat: 25.53, lon: 61.98, p: 2, f: {
    har: 'Westernmost Harappan site, near the Iran border; a coastal trading post. Found by Aurel Stein, 1927.' } },
  { id: 'rakhigarhi', r: ["chautang"], u: {"har": ["Largest Harappan site in India", "First Harappan genome sequenced (2019)", "Cemetery with dozens of burials", "Bead and jewellery workshops", "Terracotta wheels, toys and figurines"]}, n: 'Rakhigarhi', loc: 'Hisar, Haryana', lat: 29.29, lon: 76.11, p: 1, f: {
    har: 'One of the largest Harappan cities and the largest in India. Ancient DNA from a skeleton here was published in 2019.' } },
  { id: 'banawali', r: ["ghaggar"], u: {"har": ["Terracotta toy plough", "High-quality barley", "Radial (not grid) street plan", "Lapis lazuli beads"]}, n: 'Banawali', loc: 'Fatehabad, Haryana', lat: 29.60, lon: 75.39, p: 2, f: {
    har: 'R.S. Bisht, 1974. Terracotta toy plough, high-quality barley, radial street plan.' } },
  { id: 'bhirrana', r: ["ghaggar"], u: {"har": ["Claimed earliest levels (c. 7570–6200 BCE)", "Graffiti of a dancing girl on pottery", "Hakra ware (pre-Harappan pottery)"]}, n: 'Bhirrana', loc: 'Fatehabad, Haryana', lat: 29.55, lon: 75.55, p: 3, f: {
    har: 'Claimed by the ASI to have the oldest Harappan-culture levels (pre-Harappan, c. 7th–6th millennium BCE). A potsherd shows a “dancing girl” figure.' } },
  { id: 'kalibangan', r: ["ghaggar"], u: {"har": ["Ploughed field (pre-Harappan)", "Fire altars", "Black bangles — the meaning of the name", "Wooden drain", "Camel bones", "Mesopotamian cylinder seal", "Earliest recorded earthquake evidence", "Both citadel and lower town fortified"]}, n: 'Kalibangan', loc: 'Hanumangarh, Rajasthan', lat: 29.47, lon: 74.13, p: 1, f: {
    har: '“Black bangles”, on the Ghaggar. Ploughed field (pre-Harappan), fire altars, earliest recorded earthquake evidence. Identified by A. Ghosh (1953); excavated by B.B. Lal and B.K. Thapar.' } },
  { id: 'lothal', r: ["bhogavo", "sabarmati"], u: {"har": ["Dockyard", "Rice husk", "Fire altars", "Bead-making factory", "Persian Gulf button seal", "Terracotta ship model", "Double burial (man and woman)", "Ivory scale", "Game board like chess"]}, n: 'Lothal', loc: 'Ahmedabad, Gujarat', lat: 22.52, lon: 72.25, p: 1, f: {
    har: 'S.R. Rao, 1954–55. Port town with the earliest known dockyard, bead factory, rice husk and fire altars, near the Gulf of Khambhat.' } },
  { id: 'dholavira', r: ["manhar"], u: {"har": ["Three-part city: citadel, middle and lower town", "Reservoirs and dams for water harvesting", "Signboard of ten large Indus signs", "Open ground often called a stadium", "Memorial burial mounds (tumuli)"]}, n: 'Dholavira', loc: 'Kutch, Gujarat', lat: 23.89, lon: 70.21, p: 1, f: {
    har: 'On Khadir Bet in the Rann of Kutch. Three-part city, elaborate water reservoirs, “signboard” of ten Indus signs. Found by J.P. Joshi (1967–68), excavated by R.S. Bisht (1990). UNESCO site, 2021.' } },
  { id: 'surkotada', u: {"har": ["Bones identified as horse (debated)", "Fortified citadel and residential area", "Pot burials"]}, n: 'Surkotada', loc: 'Kutch, Gujarat', lat: 23.62, lon: 70.84, p: 2, f: {
    har: 'J.P. Joshi, 1964. Fortified settlement; bones identified (debatably) as horse remains.' } },
  { id: 'rangpur', r: ["bhadar"], u: {"har": ["Rice husk", "Type site of the late Harappan “Rangpur culture”", "Middle Palaeolithic tools in the river sections"]}, n: 'Rangpur', loc: 'Surendranagar, Gujarat', lat: 22.40, lon: 71.92, p: 3, f: {
    har: 'Late Harappan site in Saurashtra; rice husk found. Excavated by M.S. Vats and later S.R. Rao (1953–56).' } },
  { id: 'ropar', r: ["sutlej"], u: {"har": ["Burial of a man with his dog", "First Harappan site dug after Independence", "Long sequence from Harappan to medieval times"]}, n: 'Ropar (Rupnagar)', loc: 'Rupnagar, Punjab', lat: 30.97, lon: 76.53, p: 2, f: {
    har: 'On the Sutlej. First Harappan site excavated after Independence (Y.D. Sharma, 1953–55); a man buried with his dog.' } },
  { id: 'alamgirpur', r: ["hindon"], u: {"har": ["Easternmost Harappan site", "Impression of cloth on a trough", "Late Harappan pottery and beads"]}, n: 'Alamgirpur', loc: 'Meerut, Uttar Pradesh', lat: 29.00, lon: 77.48, p: 2, f: {
    har: 'Easternmost Harappan site, on the Hindon (a Yamuna tributary). Excavated by Y.D. Sharma, 1958.' } },
  { id: 'manda', r: ["chenab"], u: {"har": ["Northernmost Harappan site in India", "In the Himalayan foothills", "Pre-, mature and late Harappan phases"]}, n: 'Manda', loc: 'Jammu, J&K', lat: 32.93, lon: 74.82, p: 2, f: {
    har: 'Northernmost Harappan site in India, on the Chenab near Akhnoor. Excavated by J.P. Joshi.' } },
  { id: 'shortugai', r: ["amudarya", "kokcha"], u: {"har": ["Northernmost Harappan site", "Trading post near the lapis lazuli mines of Badakhshan", "Irrigation canals"]}, n: 'Shortugai', loc: 'Takhar (Afghanistan)', lat: 37.35, lon: 69.47, p: 2, f: {
    har: 'Northernmost Harappan site — a trading colony on the Amu Darya (Oxus), probably for lapis lazuli from Badakhshan. Excavated by a French team under H.-P. Francfort.' } },
  { id: 'daimabad', r: ["pravara"], u: {"har": ["Southernmost Harappan-linked site", "Bronze chariot with a driver, drawn by two oxen", "Bronze rhinoceros, elephant and buffalo"]}, n: 'Daimabad', loc: 'Ahilyanagar (Ahmednagar), Maharashtra', lat: 19.51, lon: 74.70, p: 2, f: {
    har: 'Southernmost Harappan-linked site, on the Pravara. Hoard of bronzes: chariot with driver, rhinoceros, elephant and buffalo.' } },
  { id: 'sanauli', r: ["yamuna", "hindon"], u: {"har": ["Wooden chariots sheathed in copper", "Coffins with copper decoration", "Antenna swords, shields and a helmet", "Large cemetery (more than 100 burials)"]}, n: 'Sanauli', loc: 'Baghpat, Uttar Pradesh', lat: 29.14, lon: 77.24, p: 3, f: {
    har: 'Large Bronze Age cemetery (c. 2000–1800 BCE), contemporary with the late Harappan phase; 2018 digs found chariots, swords and coffins.' } },

  // ---------------- Palaeolithic ----------------
  { id: 'bhimbetka', n: 'Bhimbetka', loc: 'Raisen, Madhya Pradesh', lat: 22.94, lon: 77.61, p: 1, f: {
    pal: 'Rock shelters used from the Lower Palaeolithic onward, with Acheulian tools. Discovered by V.S. Wakankar, 1957. UNESCO site (2003).',
    mes: 'Hundreds of rock paintings, many of them Mesolithic — hunting, dancing and animals — with microliths in the shelters.' } },
  { id: 'attirampakkam', r: ["kortallaiyar"], n: 'Attirampakkam', loc: 'Tiruvallur, Tamil Nadu', lat: 13.23, lon: 79.88, p: 1, f: {
    pal: 'Acheulian tools dated to c. 1.5 million years ago — among the oldest in India. Found by Robert Bruce Foote and William King, 1863.' } },
  { id: 'pallavaram', n: 'Pallavaram', loc: 'Chennai, Tamil Nadu', lat: 12.97, lon: 80.15, p: 2, f: {
    pal: 'Robert Bruce Foote found India’s first recognised Palaeolithic tool (a handaxe) here in 1863 — the “Madrasian” industry.' } },
  { id: 'soan', r: ["soan"], n: 'Soan Valley', loc: 'Potwar Plateau, Punjab (Pakistan)', lat: 33.50, lon: 73.10, p: 2, f: {
    pal: 'Type area of the Soanian culture — pebble chopper and chopping tools of the Lower Palaeolithic (de Terra and Paterson, 1935).' } },
  { id: 'hunsgi', r: ["krishna"], n: 'Hunsgi–Isampur', loc: 'Yadgir, Karnataka', lat: 16.46, lon: 76.52, p: 2, f: {
    pal: 'Hunsgi–Baichbal valleys: rich Acheulian sites, including the Isampur quarry-workshop (c. 1.2 million years). Excavated by K. Paddayya.' } },
  { id: 'didwana', n: 'Didwana', loc: 'Nagaur, Rajasthan', lat: 27.40, lon: 74.57, p: 3, f: {
    pal: 'Lower to Middle Palaeolithic sequence at Singi Talav in the Thar, recording wetter climate phases.' } },
  { id: 'hathnora', r: ["narmada"], n: 'Hathnora', loc: 'Sehore, Madhya Pradesh', lat: 22.87, lon: 77.83, p: 1, f: {
    pal: 'On the Narmada. The “Narmada Man” skull cap, found by Arun Sonakia (GSI) in 1982 — India’s oldest known hominin fossil.' } },
  { id: 'nevasa', r: ["pravara"], n: 'Nevasa', loc: 'Ahilyanagar (Ahmednagar), Maharashtra', lat: 19.55, lon: 74.93, p: 2, f: {
    pal: 'On the Pravara. Type site of the Middle Palaeolithic “Nevasian” flake industry (H.D. Sankalia).' } },
  { id: 'patne', n: 'Patne', loc: 'Jalgaon, Maharashtra', lat: 20.40, lon: 74.95, p: 3, f: {
    pal: 'Upper Palaeolithic site with engraved ostrich-eggshell pieces (c. 25,000 years ago).' } },
  { id: 'belan', r: ["belan"], n: 'Belan Valley (Lohanda Nala)', loc: 'Prayagraj, Uttar Pradesh', lat: 24.98, lon: 82.18, p: 2, f: {
    pal: 'Continuous Palaeolithic → Mesolithic → Neolithic sequence (G.R. Sharma). An Upper Palaeolithic bone figurine, often called a “mother goddess”, came from Lohanda Nala.' } },
  { id: 'kurnool', n: 'Kurnool Caves', loc: 'Kurnool, Andhra Pradesh', lat: 15.43, lon: 78.16, p: 3, f: {
    pal: 'Billa Surgam caves: Upper Palaeolithic bone tools and animal remains, explored by Robert Bruce Foote in 1884.' } },
  { id: 'jwalapuram', r: ["jurreru"], n: 'Jwalapuram', loc: 'Kurnool, Andhra Pradesh', lat: 15.30, lon: 78.12, p: 3, f: {
    pal: 'Middle Palaeolithic tools found both below and above the Toba volcanic ash (c. 74,000 years ago).' } },
  { id: 'renigunta', n: 'Renigunta', loc: 'Tirupati, Andhra Pradesh', lat: 13.65, lon: 79.51, p: 3, f: {
    pal: 'Upper Palaeolithic blade-and-burin industry.' } },
  { id: 'pahalgam', r: ["lidder"], n: 'Pahalgam', loc: 'Anantnag, J&K', lat: 34.01, lon: 75.31, p: 3, f: {
    pal: 'Lower Palaeolithic tools from the terraces of the Liddar valley.' } },
  { id: 'baghor', r: ["son"], n: 'Baghor I', loc: 'Sidhi, Madhya Pradesh', lat: 24.35, lon: 82.00, p: 3, f: {
    pal: 'Son valley. Late Upper Palaeolithic platform with a natural triangular stone, read as one of the earliest shrines in India (c. 9000–8000 BCE).' } },
  { id: 'adamgarh', r: ["narmada"], n: 'Adamgarh', loc: 'Narmadapuram (Hoshangabad), Madhya Pradesh', lat: 22.75, lon: 77.73, p: 2, f: {
    pal: 'Acheulian tools in the rock shelters.',
    mes: 'With Bagor, gives the earliest evidence of animal domestication in India (c. 5000 BCE); microliths and rock art.' } },

  // ---------------- Mesolithic ----------------
  { id: 'bagor', r: ["kothari"], n: 'Bagor', loc: 'Bhilwara, Rajasthan', lat: 25.36, lon: 74.37, p: 1, f: {
    mes: 'On the Kothari river; the largest Mesolithic site in India. Early domesticated sheep and goat (c. 5000 BCE). Excavated by V.N. Misra.' } },
  { id: 'langhnaj', n: 'Langhnaj', loc: 'Mehsana, Gujarat', lat: 23.45, lon: 72.48, p: 2, f: {
    mes: 'Microliths, human skeletons and animal bones on sand dunes. Excavated by H.D. Sankalia.' } },
  { id: 'sarainaharrai', r: ["ganga"], n: 'Sarai Nahar Rai', loc: 'Pratapgarh, Uttar Pradesh', lat: 25.80, lon: 81.85, p: 1, f: {
    mes: 'Earliest dated Mesolithic site of the Ganga plain (c. 8400 BCE). 11 burials, including a grave with four individuals.' } },
  { id: 'mahadaha', n: 'Mahadaha', loc: 'Pratapgarh, Uttar Pradesh', lat: 26.05, lon: 81.97, p: 2, f: {
    mes: 'Lake-side camp with a butchering area and a cemetery of about 28 burials, some double; bone ornaments.' } },
  { id: 'damdama', r: ["sai"], n: 'Damdama', loc: 'Pratapgarh, Uttar Pradesh', lat: 25.95, lon: 82.20, p: 2, f: {
    mes: '41 human burials, including multiple burials; an ivory pendant. Excavated by Allahabad University, 1982–87.' } },
  { id: 'chopanimando', r: ["belan"], u: {"neo": ["Beehive-shaped huts", "Hand-made pottery — among the earliest", "Wild rice"]}, n: 'Chopani Mando', loc: 'Prayagraj, Uttar Pradesh', lat: 24.917, lon: 82.083, p: 1, f: {
    mes: 'Belan valley. Beehive-shaped huts and hand-made pottery — among the earliest pottery in the world (G.R. Sharma).',
    neo: 'Shows the shift from food-gathering to food-producing, with early wild rice.' } },
  { id: 'tilwara', r: ["luni"], n: 'Tilwara', loc: 'Balotra (Barmer), Rajasthan', lat: 25.87, lon: 72.07, p: 3, f: {
    mes: 'On the Luni; microliths with bones of domesticated animals.' } },
  { id: 'birbhanpur', r: ["damodar"], n: 'Birbhanpur', loc: 'Paschim Bardhaman, West Bengal', lat: 23.55, lon: 87.35, p: 3, f: {
    mes: 'On the Damodar near Durgapur; microliths and possible hut floors (B.B. Lal, 1957).' } },
  { id: 'teri', n: 'Teri sites', loc: 'Thoothukudi, Tamil Nadu', lat: 8.65, lon: 78.00, p: 3, f: {
    mes: 'Microliths on coastal red sand dunes (“teri”).' } },
  { id: 'lekhahia', n: 'Lekhahia', loc: 'Mirzapur, Uttar Pradesh', lat: 24.85, lon: 82.85, p: 3, f: {
    mes: 'Rock shelters in the Kaimur hills with paintings and 17 human skeletons.' } },

  // ---------------- Neolithic ----------------
  { id: 'mehrgarh', r: ["bolan"], u: {"neo": ["Earliest farming in South Asia — wheat and barley", "Domesticated cattle, sheep and goats", "Mud-brick houses and storage buildings", "Earliest cotton in South Asia", "Drilled teeth — early dentistry"]}, n: 'Mehrgarh', loc: 'Kachhi, Balochistan (Pakistan)', lat: 29.38, lon: 67.61, p: 1, f: {
    neo: 'Earliest farming village in South Asia (c. 7000 BCE): wheat, barley, cattle, mud-brick houses. A forerunner of the Harappan civilisation. J.-F. Jarrige, 1974.' } },
  { id: 'burzahom', r: ["jhelum"], u: {"neo": ["Pit dwellings (underground homes)", "Dogs buried with their masters", "Rectangular stone harvesters — rare in India", "Bone tools: harpoons, needles, arrowheads", "Slab engraved with a hunting scene and two “suns”", "Trepanned (drilled) skull — early surgery", "Name means “place of birch”"]}, n: 'Burzahom', loc: 'Srinagar, J&K', lat: 34.17, lon: 74.88, p: 1, f: {
    neo: 'Pit-dwellings; dogs buried with their masters; bone tools. Excavated by T.N. Khazanchi (ASI), 1960–71.' } },
  { id: 'gufkral', r: ["jhelum"], u: {"neo": ["Name means “cave of the potter”", "Pit dwellings", "Early aceramic (pre-pottery) phase", "Bone tools and domestic animals"]}, n: 'Gufkral', loc: 'Pulwama, J&K', lat: 33.93, lon: 75.10, p: 2, f: {
    neo: '“Cave of the potter”: pit-dwellings, bone tools, early farming and herding.' } },
  { id: 'koldihwa', r: ["belan"], u: {"neo": ["Rice husk in pottery — early rice (dates disputed)", "Circular huts", "Cord-impressed pottery"]}, n: 'Koldihwa', loc: 'Prayagraj, Uttar Pradesh', lat: 24.90, lon: 82.03, p: 1, f: {
    neo: 'Belan valley. Rice husk impressions in pottery — once claimed as the earliest rice in India; the early dates are disputed.' } },
  { id: 'mahagara', r: ["belan"], u: {"neo": ["Cattle pen with hoof impressions", "Hut floors with post-holes", "Rice and cord-impressed pottery"]}, n: 'Mahagara', loc: 'Prayagraj, Uttar Pradesh', lat: 24.88, lon: 82.07, p: 2, f: {
    neo: 'Across the Belan from Koldihwa; a cattle pen and hut floors.' } },
  { id: 'lahuradewa', r: ["ghaghara"], u: {"neo": ["Early rice (claimed 7th millennium BCE)", "Among the earliest pottery in South Asia", "Lake-side settlement"]}, n: 'Lahuradewa', loc: 'Sant Kabir Nagar, Uttar Pradesh', lat: 26.77, lon: 82.95, p: 2, f: {
    neo: 'Lake-side site with very early rice (7th millennium BCE claimed) and early pottery.' } },
  { id: 'chirand', r: ["ganga", "ghaghara"], u: {"neo": ["Rich bone and antler tools", "Rice, wheat, barley and lentils", "Reed huts plastered with mud", "Terracotta figurines"]}, n: 'Chirand', loc: 'Saran, Bihar', lat: 25.73, lon: 84.85, p: 1, f: {
    neo: 'Near the Ganga–Ghaghara confluence; rich bone and antler tools, rice cultivation.' } },
  { id: 'maski', r: ["maski"], u: {"neo": ["Ashokan edict that names “Asoka”", "Neolithic–Chalcolithic levels", "Megalithic burials"]}, n: 'Maski', loc: 'Raichur, Karnataka', lat: 15.96, lon: 76.65, p: 2, f: {
    neo: 'Neolithic–Chalcolithic settlement. Also the Ashokan edict (found 1915) that first named “Devanampiya Asoka”.' } },
  { id: 'brahmagiri', u: {"neo": ["Neolithic → megalithic → early historic sequence", "Excavated by Mortimer Wheeler (1947)", "Ashokan minor rock edict", "Child burials in urns"]}, n: 'Brahmagiri', loc: 'Chitradurga, Karnataka', lat: 14.82, lon: 76.80, p: 2, f: {
    neo: 'Neolithic → megalithic → early historic sequence (Mortimer Wheeler, 1947); Ashokan minor rock edict nearby.' } },
  { id: 'sanganakallu', u: {"neo": ["Stone-axe workshops on granite hills", "Ash mounds of burnt cattle dung", "Kupgal rock art and “rock gongs”"]}, n: 'Sanganakallu', loc: 'Ballari, Karnataka', lat: 15.18, lon: 76.97, p: 2, f: {
    neo: 'Large Neolithic settlement on granite hills with stone-axe workshops; Kupgal rock art nearby.' } },
  { id: 'tekkalakota', u: {"neo": ["Circular huts on granite hills", "Burials beneath houses", "Neolithic–Chalcolithic farming"]}, n: 'Tekkalakota', loc: 'Ballari, Karnataka', lat: 15.53, lon: 76.88, p: 3, f: {
    neo: 'Circular huts and burials of the southern Neolithic–Chalcolithic.' } },
  { id: 'paiyampalli', u: {"neo": ["Pit dwellings", "Horse-gram (kulthi) cultivation", "Neolithic to megalithic sequence"]}, n: 'Paiyampalli', loc: 'Tirupattur, Tamil Nadu', lat: 12.52, lon: 78.62, p: 3, f: {
    neo: 'Neolithic–megalithic site in Tamil Nadu; pit dwellings and horse-gram.' } },
  { id: 'daojali', u: {"neo": ["Polished stone axes", "Jadeite, probably from Myanmar", "Cord-marked pottery", "Grinding stones"]}, n: 'Daojali Hading', loc: 'Dima Hasao, Assam', lat: 25.40, lon: 93.03, p: 2, f: {
    neo: 'North-east Neolithic: polished stone axes, jadeite and cord-marked pottery, linked with South-east Asia.' } },
  { id: 'sarutaru', r: ["brahmaputra"], u: {"neo": ["Shouldered stone celts", "Cord-marked pottery"]}, n: 'Sarutaru', loc: 'Kamrup, Assam', lat: 26.07, lon: 91.87, p: 3, f: {
    neo: 'Shouldered stone celts and cord-marked pottery.' } },
  { id: 'kuchai', r: ["burhabalang"], u: {"neo": ["Polished stone celts", "Hand-made coarse pottery"]}, n: 'Kuchai', loc: 'Mayurbhanj, Odisha', lat: 21.95, lon: 86.73, p: 3, f: {
    neo: 'Polished stone celts and coarse pottery of the eastern Neolithic.' } },

  // ---------------- Buddhist ----------------
  { id: 'lumbini', n: 'Lumbini', loc: 'Rupandehi (Nepal)', lat: 27.47, lon: 83.28, p: 1, f: {
    bud: 'Birthplace of Siddhartha Gautama (c. 563 BCE, traditional). Ashoka’s Rummindei pillar marks the spot. UNESCO site.' } },
  { id: 'kapilavastu', r: ["rohini"], n: 'Kapilavastu (Piprahwa)', loc: 'Siddharthnagar, Uttar Pradesh', lat: 27.44, lon: 83.13, p: 2, f: {
    bud: 'Capital of the Shakyas, where the Buddha grew up. A relic casket was found in the Piprahwa stupa (W.C. Peppé, 1898). Tilaurakot in Nepal is the rival identification.' } },
  { id: 'bodhgaya', r: ["phalgu"], n: 'Bodh Gaya', loc: 'Gaya, Bihar', lat: 24.70, lon: 84.99, p: 1, f: {
    bud: 'Enlightenment under the Bodhi tree beside the Niranjana (Phalgu). Mahabodhi Temple — UNESCO site.' } },
  { id: 'sarnath', r: ["ganga"], n: 'Sarnath', loc: 'Varanasi, Uttar Pradesh', lat: 25.38, lon: 83.02, p: 1, f: {
    bud: 'First sermon in the Deer Park (Dharmachakra-pravartana). Ashoka’s Lion Capital — India’s national emblem; Dhamek Stupa.' } },
  { id: 'kushinagar', r: ["hiranyavati"], n: 'Kushinagar (Kushinara)', loc: 'Kushinagar, Uttar Pradesh', lat: 26.74, lon: 83.89, p: 1, jp: 'Malla', f: {
    bud: 'Mahaparinirvana — where the Buddha died (c. 483 BCE). Mahaparinirvana Temple with its reclining Buddha.',
    mjp: 'Malla · capital Kushinara (with Pava). The Mallas were a republic (gana-sangha).' } },
  { id: 'rajgir', n: 'Rajgir (Rajagriha)', loc: 'Nalanda, Bihar', lat: 25.03, lon: 85.42, p: 1, jp: 'Magadha', f: {
    bud: 'First Buddhist Council (c. 483 BCE) in the Saptaparni cave under Ajatashatru, presided by Mahakassapa; Sutta and Vinaya Pitakas compiled. Gridhrakuta hill, Venuvana.',
    jai: 'Mahavira spent 14 rainy seasons here; Digambaras place his first sermon on Vipulachal hill.',
    mjp: 'Magadha · capital Rajagriha (Girivraja), ringed by five hills. Haryanka kings Bimbisara and Ajatashatru made Magadha the strongest mahajanapada.' } },
  { id: 'vaishali', r: ["gandak"], n: 'Vaishali', loc: 'Vaishali, Bihar', lat: 25.99, lon: 85.13, p: 1, jp: 'Vajji', f: {
    bud: 'Second Buddhist Council (c. 383 BCE) under Kalashoka, presided by Sabakami. Ashokan lion pillar at Kolhua; home of Amrapali.',
    mjp: 'Vajji · capital Vaishali — a republic (gana-sangha) of eight clans including the Licchavis and Videhas; conquered by Ajatashatru.' } },
  { id: 'pataliputra', r: ["ganga", "son", "gandak"], n: 'Pataliputra', loc: 'Patna, Bihar', lat: 25.61, lon: 85.14, p: 1, jp: 'Magadha', f: {
    bud: 'Third Buddhist Council (c. 250 BCE) under Ashoka, presided by Moggaliputta Tissa; Abhidhamma Pitaka completed.',
    jai: 'First Jain Council (c. 300 BCE) under Sthulabhadra; the 12 Angas compiled.',
    mjp: 'Magadha · later capital. Fort of Pataligrama built by Ajatashatru; Udayin made it the capital. Later the Mauryan capital.' } },
  { id: 'kundalvana', r: ["jhelum"], n: 'Kundalvana', loc: 'Near Srinagar, J&K', lat: 34.15, lon: 74.90, p: 2, f: {
    bud: 'Fourth Buddhist Council (1st–2nd c. CE) under Kanishka, presided by Vasumitra with Ashvaghosha; Buddhism split into Mahayana and Hinayana. Usually identified with Harwan.' } },
  { id: 'shravasti', r: ["rapti"], n: 'Shravasti', loc: 'Shravasti, Uttar Pradesh', lat: 27.52, lon: 82.05, p: 1, jp: 'Kosala', f: {
    bud: 'Jetavana monastery, gifted by Anathapindika; the Buddha spent about 24 rainy seasons here.',
    jai: 'Birthplace of Sambhavanatha, the 3rd Tirthankara.',
    mjp: 'Kosala · capital Shravasti. King Prasenajit was a contemporary of the Buddha; Kosala later fell to Magadha.' } },
  { id: 'sankassa', n: 'Sankassa (Sankisa)', loc: 'Farrukhabad, Uttar Pradesh', lat: 27.33, lon: 79.27, p: 3, f: {
    bud: 'Where the Buddha descended from the Trayastrimsha heaven; Ashokan elephant capital. One of the eight great pilgrimage sites.' } },
  { id: 'sanchi', r: ["betwa"], n: 'Sanchi', loc: 'Raisen, Madhya Pradesh', lat: 23.48, lon: 77.74, p: 1, f: {
    bud: 'Great Stupa, begun by Ashoka (3rd c. BCE); the carved toranas were added in the 1st c. BCE. UNESCO site.' } },
  { id: 'bharhut', n: 'Bharhut', loc: 'Satna, Madhya Pradesh', lat: 24.45, lon: 80.85, p: 2, f: {
    bud: 'Shunga-period stupa (2nd c. BCE) with Jataka reliefs on its railings. Found by Alexander Cunningham, 1873; now in the Indian Museum, Kolkata.' } },
  { id: 'nalanda', n: 'Nalanda', loc: 'Nalanda, Bihar', lat: 25.14, lon: 85.44, p: 1, f: {
    bud: 'Mahavihara founded under Kumaragupta I (5th c. CE); Xuanzang studied here. Sacked by Bakhtiyar Khalji c. 1200. UNESCO site.' } },
  { id: 'vikramashila', r: ["ganga"], n: 'Vikramashila', loc: 'Bhagalpur, Bihar', lat: 25.32, lon: 87.28, p: 2, f: {
    bud: 'Mahavihara founded by the Pala king Dharmapala (late 8th c.); Atisha Dipankara taught here.' } },
  { id: 'ajanta', r: ["waghora"], n: 'Ajanta', loc: 'Chh. Sambhajinagar (Aurangabad), Maharashtra', lat: 20.55, lon: 75.70, p: 1, f: {
    bud: '30 rock-cut caves (2nd c. BCE – 5th c. CE) on the Waghora, with Jataka murals; Vakataka patronage. UNESCO site.' } },
  { id: 'ellora', n: 'Ellora', loc: 'Chh. Sambhajinagar (Aurangabad), Maharashtra', lat: 20.03, lon: 75.18, p: 1, f: {
    bud: 'Caves 1–12 are Buddhist (including the Vishvakarma chaitya). Ellora’s 34 caves are Buddhist, Hindu (Kailasa, cave 16) and Jain. UNESCO site.',
    jai: 'Caves 30–34 are Digambara Jain (Indra Sabha, Jagannath Sabha), 9th c. CE.' } },
  { id: 'karla', n: 'Karla Caves', loc: 'Pune, Maharashtra', lat: 18.78, lon: 73.47, p: 2, f: {
    bud: 'Great Chaitya (1st c. BCE – 1st c. CE) — the largest rock-cut chaitya hall in India.' } },
  { id: 'kanheri', n: 'Kanheri Caves', loc: 'Mumbai, Maharashtra', lat: 19.21, lon: 72.91, p: 3, f: {
    bud: 'More than 100 Buddhist caves (1st c. BCE – 10th c. CE) in Sanjay Gandhi National Park.' } },
  { id: 'amaravati', r: ["krishna"], n: 'Amaravati', loc: 'Guntur region, Andhra Pradesh', lat: 16.57, lon: 80.36, p: 1, f: {
    bud: 'Great stupa of the Satavahana period on the Krishna; gives its name to the Amaravati school of art.' } },
  { id: 'nagarjunakonda', r: ["krishna"], n: 'Nagarjunakonda', loc: 'Palnadu, Andhra Pradesh', lat: 16.52, lon: 79.24, p: 2, f: {
    bud: 'Ikshvaku capital Vijayapuri (3rd c. CE), named after the philosopher Nagarjuna. Monuments moved to an island when the Nagarjuna Sagar dam flooded the valley.' } },
  { id: 'taxila', n: 'Taxila (Takshashila)', loc: 'Rawalpindi, Punjab (Pakistan)', lat: 33.75, lon: 72.82, p: 1, jp: 'Gandhara', f: {
    bud: 'Great centre of learning and of Gandhara art; Dharmarajika stupa. UNESCO site.',
    mjp: 'Gandhara · capital Takshashila. King Pukkusati; later conquered by the Achaemenid Persians.' } },
  { id: 'dhauli', r: ["daya"], n: 'Dhauli', loc: 'Khordha, Odisha', lat: 20.19, lon: 85.84, p: 2, f: {
    bud: 'Ashokan rock edicts beside the Daya river, linked with the Kalinga War (261 BCE), including the separate Kalinga edicts. Shanti Stupa (1972).' } },
  { id: 'ratnagiri', n: 'Ratnagiri', loc: 'Jajpur, Odisha', lat: 20.64, lon: 86.33, p: 3, f: {
    bud: 'Vajrayana monastery (5th–13th c.) — part of Odisha’s “Diamond Triangle” with Udayagiri and Lalitgiri.' } },
  { id: 'kesariya', r: ["gandak"], n: 'Kesariya', loc: 'East Champaran, Bihar', lat: 26.33, lon: 84.85, p: 3, f: {
    bud: 'One of the largest stupas ever excavated; tradition says the Buddha gave his alms bowl to the Licchavis here.' } },

  // ---------------- Jain ----------------
  { id: 'kundagrama', r: ["gandak"], n: 'Kundagrama', loc: 'Vaishali, Bihar', lat: 26.03, lon: 85.17, p: 1, f: {
    jai: 'Birthplace of Mahavira (c. 599 BCE, traditional), son of Siddhartha and the Licchavi princess Trishala. Identified with Basokund near Vaishali.' } },
  { id: 'pawapuri', n: 'Pawapuri', loc: 'Nalanda, Bihar', lat: 25.09, lon: 85.54, p: 1, f: {
    jai: 'Where Mahavira attained nirvana (c. 527 BCE, traditional). The Jal Mandir stands in a lotus tank.' } },
  { id: 'vallabhi', n: 'Vallabhi', loc: 'Bhavnagar, Gujarat', lat: 21.89, lon: 71.88, p: 1, f: {
    jai: 'Second Jain Council (5th c. CE) under Devardhi Kshamashramana — the Shvetambara canon was written down.' } },
  { id: 'mathura', r: ["yamuna"], n: 'Mathura', loc: 'Mathura, Uttar Pradesh', lat: 27.49, lon: 77.67, p: 1, jp: 'Surasena', f: {
    jai: 'Kankali Tila: a Jain stupa and Kushan-period sculptures (1st–2nd c. CE) of the Mathura school.',
    mjp: 'Surasena · capital Mathura, on the Yamuna. King Avantiputra was a disciple of the Buddha.' } },
  { id: 'shravanabelagola', n: 'Shravanabelagola', loc: 'Hassan, Karnataka', lat: 12.86, lon: 76.49, p: 1, f: {
    jai: '57-ft monolithic Gommateshwara (Bahubali), made for Chavundaraya, minister of the Western Gangas (c. 981–983 CE); Mahamastakabhisheka every 12 years. Chandragupta Maurya and Bhadrabahu ended their lives on Chandragiri hill.' } },
  { id: 'dilwara', n: 'Dilwara Temples', loc: 'Mount Abu, Rajasthan', lat: 24.61, lon: 72.72, p: 1, f: {
    jai: 'Marble temples: Vimal Vasahi (1031) by Vimal Shah, minister of the Chalukya king Bhima I; Luna Vasahi (1230) by Vastupala and Tejapala.' } },
  { id: 'ranakpur', n: 'Ranakpur', loc: 'Pali, Rajasthan', lat: 25.12, lon: 73.47, p: 2, f: {
    jai: 'Chaumukha temple of Adinatha (15th c.), built by Dharna Shah under Rana Kumbha; 1,444 carved pillars.' } },
  { id: 'palitana', r: ["shetrunji"], n: 'Palitana (Shatrunjaya)', loc: 'Bhavnagar, Gujarat', lat: 21.48, lon: 71.80, p: 1, f: {
    jai: 'Shatrunjaya hill: more than 800 temples — the holiest Shvetambara pilgrimage, linked with Rishabhanatha.' } },
  { id: 'girnar', n: 'Girnar', loc: 'Junagadh, Gujarat', lat: 21.53, lon: 70.53, p: 2, f: {
    jai: 'Neminatha, the 22nd Tirthankara, attained nirvana here. Ashoka’s rock edict and Rudradaman’s inscription lie at the foot of the hill.' } },
  { id: 'sammedshikhar', n: 'Sammed Shikharji', loc: 'Giridih, Jharkhand', lat: 23.96, lon: 86.13, p: 1, f: {
    jai: 'Parasnath hill: 20 of the 24 Tirthankaras attained nirvana here — the most sacred Jain tirtha.' } },
  { id: 'udayagiri', n: 'Udayagiri & Khandagiri', loc: 'Bhubaneswar, Odisha', lat: 20.26, lon: 85.78, p: 1, f: {
    jai: 'Rock-cut cells for Jain monks under Kharavela of Kalinga (Mahameghavahana dynasty, 1st c. BCE); Hathigumpha inscription; Rani Gumpha.' } },
  { id: 'khajuraho', n: 'Khajuraho', loc: 'Chhatarpur, Madhya Pradesh', lat: 24.85, lon: 79.93, p: 2, f: {
    jai: 'Eastern group: Parshvanatha and Adinatha temples of the Chandelas (10th–11th c.). UNESCO site.' } },
  { id: 'sittanavasal', n: 'Sittanavasal', loc: 'Pudukkottai, Tamil Nadu', lat: 10.46, lon: 78.73, p: 2, f: {
    jai: 'Arivar Koil cave with Jain murals (7th–9th c.); nearby rock beds carry Tamil-Brahmi inscriptions.' } },
  { id: 'moodabidri', n: 'Moodabidri', loc: 'Dakshina Kannada, Karnataka', lat: 13.07, lon: 74.99, p: 3, f: {
    jai: '“Jain Kashi” of the south; Saavira Kambada Basadi (1,000 pillars), 1430 CE.' } },
  { id: 'gwalior', n: 'Gopachal, Gwalior', loc: 'Gwalior, Madhya Pradesh', lat: 26.23, lon: 78.17, p: 3, f: {
    jai: 'Colossal rock-cut Tirthankara images on the fort hill, Tomara period (15th c.).' } },
  { id: 'ayodhya', r: ["ghaghara"], n: 'Ayodhya (Saketa)', loc: 'Ayodhya, Uttar Pradesh', lat: 26.80, lon: 82.20, p: 2, jp: 'Kosala', f: {
    jai: 'Birthplace of Rishabhanatha, the 1st Tirthankara, and of four others.',
    mjp: 'Kosala · Saketa/Ayodhya was Kosala’s other great city, sometimes named as its capital.' } },
  { id: 'hastinapur', r: ["ganga"], n: 'Hastinapur', loc: 'Meerut, Uttar Pradesh', lat: 29.16, lon: 78.01, p: 2, jp: 'Kuru', f: {
    jai: 'Birthplace of Shantinatha, Kunthunatha and Aranatha (16th–18th Tirthankaras).',
    mjp: 'Kuru · the older capital in tradition, before Indraprastha. Excavated by B.B. Lal, 1950–52.' } },

  // ---------------- Mahajanapada capitals ----------------
  { id: 'champa', r: ["ganga"], n: 'Champa', loc: 'Bhagalpur, Bihar', lat: 25.25, lon: 86.95, p: 1, jp: 'Anga', f: {
    mjp: 'Anga · capital Champa, where the Champa meets the Ganga. Annexed by Bimbisara of Magadha.',
    jai: 'Vasupujya, the 12th Tirthankara, was born and attained nirvana here.' } },
  { id: 'varanasi', r: ["ganga"], n: 'Varanasi', loc: 'Varanasi, Uttar Pradesh', lat: 25.32, lon: 83.01, p: 1, jp: 'Kashi', f: {
    mjp: 'Kashi · capital Varanasi. Famed for textiles; absorbed by Kosala, then Magadha.',
    jai: 'Birthplace of Parshvanatha (23rd Tirthankara) and Suparshvanatha (7th).' } },
  { id: 'pava', n: 'Pava', loc: 'Fazilnagar, Kushinagar, Uttar Pradesh', lat: 26.72, lon: 84.04, p: 3, jp: 'Malla', f: {
    mjp: 'Malla · second capital, usually identified with Fazilnagar. Some link Pava with Pawapuri in Bihar, where Mahavira died.' } },
  { id: 'suktimati', n: 'Suktimati', loc: 'Near Banda, Uttar Pradesh (exact site uncertain)', lat: 25.47, lon: 80.33, p: 2, jp: 'Chedi', f: {
    mjp: 'Chedi · capital Suktimati (Sotthivati), in Bundelkhand. Linked in legend with Shishupala.' } },
  { id: 'kaushambi', r: ["yamuna"], n: 'Kaushambi', loc: 'Kaushambi, Uttar Pradesh', lat: 25.34, lon: 81.39, p: 1, jp: 'Vatsa', f: {
    mjp: 'Vatsa · capital Kaushambi on the Yamuna. King Udayana, hero of Bhasa’s Svapnavasavadattam.',
    bud: 'Ghoshitarama monastery; the Buddha stayed here several times.',
    jai: 'Birthplace of Padmaprabha, the 6th Tirthankara.' } },
  { id: 'indraprastha', r: ["yamuna"], n: 'Indraprastha', loc: 'Purana Qila, Delhi', lat: 28.61, lon: 77.24, p: 1, jp: 'Kuru', f: {
    mjp: 'Kuru · capital Indraprastha. The Kurus later turned into a republic.' } },
  { id: 'ahichchhatra', r: ["ramganga"], n: 'Ahichchhatra', loc: 'Bareilly, Uttar Pradesh', lat: 28.37, lon: 79.13, p: 2, jp: 'Panchala', f: {
    mjp: 'Panchala (north) · capital Ahichchhatra.' } },
  { id: 'kampilya', r: ["ganga"], n: 'Kampilya', loc: 'Farrukhabad, Uttar Pradesh', lat: 27.62, lon: 79.28, p: 2, jp: 'Panchala', f: {
    mjp: 'Panchala (south) · capital Kampilya.',
    jai: 'Birthplace of Vimalanatha, the 13th Tirthankara.' } },
  { id: 'viratnagar', n: 'Viratanagara (Bairat)', loc: 'Kotputli-Behror (Jaipur), Rajasthan', lat: 27.45, lon: 76.18, p: 1, jp: 'Matsya', f: {
    mjp: 'Matsya · capital Viratanagara. Bairat also has Ashoka’s Bhabru edict and a circular Buddhist temple.' } },
  { id: 'potana', r: ["manjira"], n: 'Potana (Potali)', loc: 'Bodhan, Telangana', lat: 18.66, lon: 77.89, p: 1, jp: 'Assaka', f: {
    mjp: 'Assaka · capital Potana, usually identified with Bodhan. The only mahajanapada south of the Vindhyas, on the Godavari.' } },
  { id: 'ujjayini', r: ["shipra"], n: 'Ujjayini (Ujjain)', loc: 'Ujjain, Madhya Pradesh', lat: 23.18, lon: 75.78, p: 1, jp: 'Avanti', f: {
    mjp: 'Avanti (north) · capital Ujjayini. King Chanda Pradyota; Avanti was annexed by Magadha under Shishunaga.' } },
  { id: 'mahishmati', r: ["narmada"], n: 'Mahishmati', loc: 'Maheshwar, Madhya Pradesh', lat: 22.18, lon: 75.59, p: 2, jp: 'Avanti', f: {
    mjp: 'Avanti (south) · capital Mahishmati, on the Narmada.' } },
  { id: 'rajapura', n: 'Rajapura', loc: 'Rajouri, J&K (identification debated)', lat: 33.38, lon: 74.31, p: 2, jp: 'Kamboja', f: {
    mjp: 'Kamboja · capital Rajapura (Hataka), often identified with Rajouri; many scholars place Kamboja further north-west, in the Hindu Kush. Famed for horses; later a republic.' } },
];

// Approximate extents (centre lat/lon, radii in degrees) — indicative only.
export const JANAPADAS = [
  { n: 'Gandhara', lat: 34.0, lon: 72.3, rx: 1.3, ry: 0.9 },
  { n: 'Kamboja', lat: 33.75, lon: 74.2, rx: 0.85, ry: 0.55 },
  { n: 'Kuru', lat: 29.2, lon: 77.2, rx: 1.0, ry: 0.95 },
  { n: 'Panchala', lat: 28.0, lon: 79.3, rx: 1.15, ry: 1.0 },
  { n: 'Matsya', lat: 27.15, lon: 76.35, rx: 0.8, ry: 0.65 },
  { n: 'Surasena', lat: 27.35, lon: 77.8, rx: 0.5, ry: 0.45 },
  { n: 'Chedi', lat: 25.0, lon: 79.9, rx: 0.9, ry: 0.75 },
  { n: 'Vatsa', lat: 25.35, lon: 81.4, rx: 0.55, ry: 0.45 },
  { n: 'Kosala', lat: 27.05, lon: 82.2, rx: 1.15, ry: 0.85 },
  { n: 'Kashi', lat: 25.35, lon: 82.85, rx: 0.5, ry: 0.42 },
  { n: 'Malla', lat: 26.8, lon: 83.95, rx: 0.5, ry: 0.42 },
  { n: 'Vajji', lat: 26.2, lon: 85.5, rx: 0.85, ry: 0.5 },
  { n: 'Magadha', lat: 25.0, lon: 85.3, rx: 0.95, ry: 0.62 },
  { n: 'Anga', lat: 25.0, lon: 87.05, rx: 0.7, ry: 0.6 },
  { n: 'Avanti', lat: 22.85, lon: 75.8, rx: 1.15, ry: 1.05 },
  { n: 'Assaka', lat: 18.9, lon: 77.7, rx: 1.1, ry: 0.9 },
];

// Ghaggar–Hakra palaeochannel (often identified with the Vedic Sarasvati), approximate.
export const SARASVATI = [[76.95, 30.70], [76.45, 30.25], [75.9, 29.95], [75.03, 29.53], [74.32, 29.58], [73.9, 29.32], [73.21, 29.19], [72.86, 29.12], [72.2, 28.95], [71.33, 28.77], [70.6, 28.2], [70.0, 27.6], [69.6, 26.8], [69.4, 25.9], [69.6, 24.9]];

// Painted map labels: [text, lon, lat, size, rotationDeg, kind]
export const MAP_LABELS = [
  ['Arabian Sea', 65.5, 15.5, 44, 0, 'sea'],
  ['Bay of Bengal', 88.5, 15.0, 44, 0, 'sea'],
  ['Indian Ocean', 78.5, 6.6, 40, 0, 'sea'],
  ['H I M A L A Y A', 83.6, 29.6, 30, -19, 'mtn'],
  ['Hindu Kush', 69.0, 35.6, 26, 18, 'mtn'],
  ['Karakoram', 76.4, 35.9, 22, -20, 'mtn'],
  ['Tibetan Plateau', 87.0, 33.2, 30, 0, 'mtn'],
  ['Thar Desert', 71.3, 26.4, 28, 0, 'mtn'],
  ['Deccan Plateau', 77.3, 17.2, 30, 0, 'mtn'],
  ['Vindhya Range', 78.3, 23.75, 22, -8, 'mtn'],
  ['Satpura Range', 76.8, 21.8, 20, -4, 'mtn'],
  ['Aravalli', 73.9, 25.55, 20, -55, 'mtn'],
  ['Western Ghats', 74.6, 14.3, 22, -72, 'mtn'],
  ['Eastern Ghats', 80.0, 15.6, 20, -58, 'mtn'],
  ['Rann of Kutch', 70.2, 24.15, 18, 0, 'mtn'],
];

// Rivers: present name, Rigvedic name (rv) where the Rigveda names it, other ancient names (anc).
export const RIVERS = {
  indus: { now: 'Indus', rv: 'Sindhu', anc: 'Greek: Indos' },
  jhelum: { now: 'Jhelum', rv: 'Vitasta', anc: 'Greek: Hydaspes' },
  chenab: { now: 'Chenab', rv: 'Asikni', anc: 'Later: Chandrabhaga · Greek: Akesines' },
  ravi: { now: 'Ravi', rv: 'Parushni', anc: 'Later: Iravati · Greek: Hydraotes' },
  beas: { now: 'Beas', rv: 'Vipash', anc: 'Later: Vipasha · Greek: Hyphasis' },
  sutlej: { now: 'Sutlej', rv: 'Shutudri', anc: 'Later: Shatadru' },
  ghaggar: { now: 'Ghaggar–Hakra', rv: 'Sarasvati', note: 'Widely identified with the Rigvedic Sarasvati; the identification is debated.' },
  chautang: { now: 'Chautang', rv: 'Drishadvati', note: 'Identification debated.' },
  yamuna: { now: 'Yamuna', rv: 'Yamuna', anc: 'Kalindi' },
  ganga: { now: 'Ganga', rv: 'Ganga', anc: 'Jahnavi, Bhagirathi', note: 'Named in the Rigveda’s Nadistuti hymn (10.75).' },
  kabul: { now: 'Kabul', rv: 'Kubha', anc: 'Greek: Kophen' },
  swat: { now: 'Swat', rv: 'Suvastu', anc: 'Greek: Soastos' },
  gomal: { now: 'Gomal', rv: 'Gomati' },
  kurram: { now: 'Kurram', rv: 'Krumu' },
  soan: { now: 'Soan', rv: 'Sushoma (?)', note: 'The Sushoma of the Nadistuti hymn is sometimes identified with the Soan.' },
  amudarya: { now: 'Amu Darya', rv: null, anc: 'Vakshu (Sanskrit) · Greek: Oxus' },
  kokcha: { now: 'Kokcha', rv: null, note: 'Joins the Amu Darya at Shortugai.' },
  narmada: { now: 'Narmada', rv: null, anc: 'Reva · Greek: Namados' },
  tapi: { now: 'Tapi', rv: null, anc: 'Tapti' },
  son: { now: 'Son', rv: null, anc: 'Shona, Hiranyavaha · Greek: Erannoboas' },
  gandak: { now: 'Gandak', rv: null, anc: 'Sadanira (Shatapatha Brahmana), Narayani' },
  ghaghara: { now: 'Ghaghara', rv: null, anc: 'Sarayu', note: 'The Rigveda names a Sarayu, but it may be a river further north-west.' },
  rapti: { now: 'Rapti', rv: null, anc: 'Achiravati (Pali texts)' },
  gomti: { now: 'Gomti', rv: null, anc: 'Gomati (Puranas)', note: 'Not the Rigvedic Gomati, which is the Gomal.' },
  chambal: { now: 'Chambal', rv: null, anc: 'Charmanvati' },
  betwa: { now: 'Betwa', rv: null, anc: 'Vetravati' },
  shipra: { now: 'Shipra', rv: null, anc: 'Kshipra' },
  luni: { now: 'Luni', rv: null, anc: 'Lavanavari' },
  sabarmati: { now: 'Sabarmati', rv: null },
  godavari: { now: 'Godavari', rv: null, anc: 'Gautami' },
  krishna: { now: 'Krishna', rv: null, anc: 'Krishnaveni' },
  tungabhadra: { now: 'Tungabhadra', rv: null, anc: 'Pampa' },
  kaveri: { now: 'Kaveri', rv: null, anc: 'Ponni (Tamil)' },
  mahanadi: { now: 'Mahanadi', rv: null, anc: 'Chitrotpala' },
  brahmaputra: { now: 'Brahmaputra', rv: null, anc: 'Lauhitya' },
  damodar: { now: 'Damodar', rv: null },
  hindon: { now: 'Hindon', rv: null, note: 'Tributary of the Yamuna.' },
  dasht: { now: 'Dasht', rv: null },
  bolan: { now: 'Bolan', rv: null },
  bhogavo: { now: 'Bhogavo', rv: null, note: 'Tributary of the Sabarmati.' },
  bhadar: { now: 'Bhadar', rv: null },
  pravara: { now: 'Pravara', rv: null, note: 'Tributary of the Godavari.' },
  manhar: { now: 'Mansar and Manhar', rv: null, note: 'Seasonal streams on Khadir Bet.' },
  belan: { now: 'Belan', rv: null, note: 'Tributary of the Tons, in the Ganga basin.' },
  kothari: { now: 'Kothari', rv: null, note: 'Tributary of the Banas.' },
  sai: { now: 'Sai', rv: null, note: 'Tributary of the Gomti.' },
  maski: { now: 'Maski', rv: null, note: 'Tributary of the Tungabhadra.' },
  kortallaiyar: { now: 'Kortallaiyar', rv: null },
  jurreru: { now: 'Jurreru', rv: null },
  lidder: { now: 'Lidder', rv: null, note: 'Tributary of the Jhelum.' },
  burhabalang: { now: 'Burhabalang', rv: null },
  rohini: { now: 'Rohini', rv: null, note: 'The Shakyas and Koliyas quarrelled over its waters.' },
  phalgu: { now: 'Phalgu (Lilajan)', rv: null, anc: 'Niranjana (Nairanjana)' },
  hiranyavati: { now: 'Hiranyavati', rv: null, note: 'Small river beside the Mahaparinirvana site.' },
  waghora: { now: 'Waghora', rv: null },
  daya: { now: 'Daya', rv: null, note: 'Tradition says it ran red after the Kalinga War.' },
  shetrunji: { now: 'Shetrunji', rv: null },
  ramganga: { now: 'Ramganga', rv: null },
  manjira: { now: 'Manjira', rv: null, note: 'Tributary of the Godavari.' },
};

// Rivers missing from the base data, drawn approximately: [lon, lat]
export const EXTRA_RIVERS = [
  { n: 'Kabul', c: [[69.17, 34.53], [69.77, 34.59], [70.45, 34.43], [71.0, 34.3], [71.36, 34.17], [71.72, 34.05], [71.98, 34.0], [72.24, 33.9]] },
  { n: 'Swat', c: [[72.58, 35.47], [72.53, 35.13], [72.36, 34.78], [72.03, 34.65], [71.75, 34.45], [71.72, 34.1]] },
  { n: 'Gomal', c: [[68.4, 32.45], [69.0, 32.2], [69.6, 32.05], [70.1, 32.0], [70.5, 31.9], [70.85, 31.65]] },
  { n: 'Kurram', c: [[69.6, 33.8], [70.05, 33.75], [70.3, 33.55], [70.55, 33.35], [70.6, 33.0], [70.9, 32.8], [71.25, 32.65]] },
  { n: 'Soan', c: [[73.4, 33.85], [73.15, 33.62], [73.0, 33.5], [72.65, 33.25], [72.3, 33.15], [71.85, 33.1]] },
  { n: 'Chautang', dash: true, c: [[77.25, 30.3], [76.85, 29.95], [76.45, 29.6], [76.11, 29.3], [75.72, 29.15], [75.2, 29.2], [74.6, 29.3], [74.32, 29.55]] },
  { n: 'Luni', c: [[74.6, 26.5], [74.0, 26.2], [73.4, 25.95], [72.8, 25.9], [72.24, 25.85], [72.0, 25.65], [71.75, 24.95], [71.4, 24.5], [71.2, 24.25]] },
  { n: 'Sabarmati', c: [[73.35, 24.35], [73.05, 23.85], [72.75, 23.45], [72.63, 23.2], [72.58, 23.0], [72.5, 22.6], [72.45, 22.3]] },
  { n: 'Rapti', c: [[82.6, 28.05], [82.3, 27.85], [82.05, 27.6], [82.25, 27.45], [82.7, 27.25], [83.1, 26.95], [83.35, 26.75], [83.57, 26.28]] },
  { n: 'Gomti', c: [[80.1, 28.6], [80.4, 27.9], [80.75, 27.3], [80.95, 26.85], [81.5, 26.55], [82.07, 26.26], [82.68, 25.75], [83.17, 25.5]] },
  { n: 'Hindon', c: [[77.6, 30.1], [77.62, 29.6], [77.55, 29.0], [77.43, 28.65], [77.42, 28.45]] },
  { n: 'Shipra', c: [[75.95, 22.62], [75.85, 22.95], [75.77, 23.18], [75.6, 23.5], [75.45, 23.8], [75.3, 24.05]] },
  { n: 'Damodar', c: [[84.8, 23.75], [85.5, 23.7], [86.1, 23.68], [86.8, 23.62], [87.32, 23.48], [87.9, 23.1], [88.05, 22.6], [88.1, 22.25]] },
];

// River name labels on the map: key into RIVERS, river line to snap to, approximate spot.
export const RIVER_LABELS = [
  ['indus', 'Indus', 70.85, 29.4], ['jhelum', 'Jhelum', 73.4, 32.6], ['chenab', 'Chenab', 73.0, 31.7], ['ravi', 'Ravi', 73.5, 31.0],
  ['beas', 'Beas', 75.7, 31.75], ['sutlej', 'Sutlej', 75.5, 30.95], ['ghaggar', 'Sarasvati', 73.6, 29.25], ['chautang', 'Chautang', 75.9, 29.2],
  ['yamuna', 'Yamuna', 78.9, 26.85], ['ganga', 'Ganges', 80.6, 26.4], ['kabul', 'Kabul', 70.6, 34.4], ['swat', 'Swat', 72.4, 35.0],
  ['gomal', 'Gomal', 69.7, 32.05], ['kurram', 'Kurram', 70.5, 33.4], ['soan', 'Soan', 72.7, 33.28], ['amudarya', 'Amu Darya', 66.8, 37.3],
  ['narmada', 'Narmada', 76.3, 22.3], ['tapi', 'Tapi', 75.0, 21.25], ['son', 'Son', 83.0, 24.6], ['gandak', 'Gandak', 84.5, 26.6],
  ['ghaghara', 'Ghaghara', 83.4, 26.4], ['rapti', 'Rapti', 82.6, 27.3], ['gomti', 'Gomti', 81.5, 26.55], ['chambal', 'Chambal', 77.0, 25.95],
  ['betwa', 'Betwa', 78.7, 25.0], ['shipra', 'Shipra', 75.6, 23.5], ['luni', 'Luni', 73.3, 25.95], ['sabarmati', 'Sabarmati', 72.7, 23.4],
  ['godavari', 'Godavari', 79.8, 18.6], ['krishna', 'Krishna', 78.3, 16.2], ['tungabhadra', 'Tungabhadra', 76.5, 15.5], ['kaveri', 'Cauvery', 78.3, 11.1],
  ['mahanadi', 'Mahananadi', 84.2, 20.9], ['brahmaputra', 'Brahmaputra', 91.2, 26.25], ['damodar', 'Damodar', 86.5, 23.65], ['hindon', 'Hindon', 77.6, 29.4],
];

// Present-day capitals, keyed by region id (regions themselves are in geo.json).
export const REGION_CAPITALS = {
  'andaman-and-nicobar-islands': 'Sri Vijaya Puram (Port Blair)', 'andhra-pradesh': 'Amaravati', 'arunachal-pradesh': 'Itanagar', assam: 'Dispur',
  bihar: 'Patna', chandigarh: 'Chandigarh', chhattisgarh: 'Raipur', 'dadra-and-nagar-haveli-and-daman-and-diu': 'Daman', 'delhi-nct': 'New Delhi',
  goa: 'Panaji', gujarat: 'Gandhinagar', haryana: 'Chandigarh', 'himachal-pradesh': 'Shimla', 'jammu-and-kashmir': 'Srinagar (summer), Jammu (winter)',
  jharkhand: 'Ranchi', karnataka: 'Bengaluru', kerala: 'Thiruvananthapuram', ladakh: 'Leh', lakshadweep: 'Kavaratti', 'madhya-pradesh': 'Bhopal',
  maharashtra: 'Mumbai', manipur: 'Imphal', meghalaya: 'Shillong', mizoram: 'Aizawl', nagaland: 'Kohima', odisha: 'Bhubaneswar', puducherry: 'Puducherry',
  punjab: 'Chandigarh', rajasthan: 'Jaipur', sikkim: 'Gangtok', 'tamil-nadu': 'Chennai', telangana: 'Hyderabad', tripura: 'Agartala',
  'uttar-pradesh': 'Lucknow', uttarakhand: 'Dehradun', 'west-bengal': 'Kolkata',
  sindh: 'Karachi', 'punjab-pakistan': 'Lahore', balochistan: 'Quetta', 'khyber-pakhtunkhwa': 'Peshawar', 'islamabad-capital-territory': 'Islamabad',
  nepal: 'Kathmandu', bangladesh: 'Dhaka', bhutan: 'Thimphu', 'sri-lanka': 'Sri Jayawardenepura Kotte', afghanistan: 'Kabul',
};
