/* =====================================================================
   QUESTION BANK  -  Ideology and Constitution of Pakistan (ICP)
   Source: ICP_MCQs.docx  (correct answers taken from the bold options)
   Wording is copied exactly from the source file.
   answer: "A" | "B" | "C" | "D"   (null = not usable, see "flag")
   Questions with a "flag" are NOT used in tests until you fix them:
   set the correct letter in "answer" and delete the "flag" line.
   ===================================================================== */
const TOPICS = [
  "Topic 1: Government of India Act 1919 (Indian Councils Act 1919)",
  "Topic 2: Government of India Act 1935",
  "Topic 3: Congress Ministries 1937",
  "Topic 4: 3rd June Plan (1947)",
  "Topic 5: Formation and Dissolution of the First Constituent Assembly, Drafts and Bogra Formula",
  "Topic 6: Constitution of 1956",
  "Topic 7: Constitution of 1973",
  "Topic 8: 18th Constitutional Amendment (2010)",
];

const QUESTION_BANK = [
  {
    id: 1, topic: 0, srcNo: "1",
    q: "The Act of 1919 is also called the —",
    options: ["Morley–Minto Reforms", "Montagu–Chelmsford Reforms", "Cripps Proposals", "Simon Reforms"],
    answer: "B",
    explanation: ""
  },
  {
    id: 2, topic: 0, srcNo: "2",
    q: "Edwin Montagu was the?",
    options: ["Viceroy of India", "Prime Minister of Britain", "Secretary of State for India", "Governor of Bengal"],
    answer: "C",
    explanation: ""
  },
  {
    id: 3, topic: 0, srcNo: "3",
    q: "Lord Chelmsford was the?",
    options: ["Viceroy of India", "Secretary of State for India", "Governor of Punjab", "Leader of Congress"],
    answer: "A",
    explanation: ""
  },
  {
    id: 4, topic: 0, srcNo: "4",
    q: "The Montagu Declaration was made in the year —",
    options: ["1909", "1919", "1935", "1917"],
    answer: "D",
    explanation: ""
  },
  {
    id: 5, topic: 0, srcNo: "5",
    q: "The Montagu Declaration promised —",
    options: ["Immediate freedom for India", "Slow and gradual growth of self-governing institutions", "A separate country for Muslims", "The end of the Viceroy's post"],
    answer: "B",
    explanation: ""
  },
  {
    id: 6, topic: 0, srcNo: "6",
    q: "The Act was passed by the British Parliament in —",
    options: ["1919", "1917", "1921", "1923"],
    answer: "A",
    explanation: ""
  },
  {
    id: 7, topic: 0, srcNo: "7",
    q: "The reforms of this Act started working in —",
    options: ["1919", "1925", "1930", "1921"],
    answer: "D",
    explanation: ""
  },
  {
    id: 8, topic: 0, srcNo: "8",
    q: "The main feature of the Act in the provinces was —",
    options: ["Provincial autonomy", "Federation", "Dyarchy", "One Unit"],
    answer: "C",
    explanation: ""
  },
  {
    id: 9, topic: 0, srcNo: "9",
    q: "The word \"Dyarchy\" means —",
    options: ["Rule by two authorities", "Rule by one person", "Rule by the army", "Rule by the people"],
    answer: "A",
    explanation: ""
  },
  {
    id: 10, topic: 0, srcNo: "10",
    q: "Under the Act, provincial subjects were divided into —",
    options: ["Federal and Concurrent", "Reserved and Transferred", "Central and Local", "Open and Closed"],
    answer: "B",
    explanation: ""
  },
  {
    id: 11, topic: 0, srcNo: "11",
    q: "Transferred subjects were run by —",
    options: ["The Viceroy", "The Governor with his Executive Council", "The army", "Indian ministers answerable to the Legislative Council"],
    answer: "D",
    explanation: ""
  },
  {
    id: 12, topic: 0, srcNo: "12",
    q: "Reserved subjects were run by —",
    options: ["The Governor with his Executive Council", "Elected ministers", "The Council of State", "Congress leaders"],
    answer: "A",
    explanation: ""
  },
  {
    id: 13, topic: 0, srcNo: "16",
    q: "At the Centre, the legislature became —",
    options: ["One-house", "Three-house", "Abolished", "Two-house (bicameral)"],
    answer: "D",
    explanation: ""
  },
  {
    id: 14, topic: 0, srcNo: "17",
    q: "The upper house at the Centre was called the —",
    options: ["Council of State", "Legislative Assembly", "House of Lords", "Senate"],
    answer: "A",
    explanation: ""
  },
  {
    id: 15, topic: 0, srcNo: "18",
    q: "The lower house at the Centre was called the —",
    options: ["Council of State", "Legislative Assembly", "House of Commons", "Federal Assembly"],
    answer: "B",
    explanation: ""
  },
  {
    id: 16, topic: 0, srcNo: "19",
    q: "The term of the Council of State was —",
    options: ["3 years", "4 years", "6 years", "5 years"],
    answer: "D",
    explanation: ""
  },
  {
    id: 17, topic: 0, srcNo: "20",
    q: "The term of the Legislative Assembly was —",
    options: ["5 years", "2 years", "3 years", "4 years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 18, topic: 0, srcNo: "21",
    q: "The Council of State had about how many members?",
    options: ["60", "45", "100", "145"],
    answer: "A",
    explanation: ""
  },
  {
    id: 19, topic: 0, srcNo: "22",
    q: "The Legislative Assembly had about how many members?",
    options: ["60", "100", "200", "145"],
    answer: "D",
    explanation: ""
  },
  {
    id: 20, topic: 0, srcNo: "23",
    q: "Under the Act, the right to vote was given to —",
    options: ["All adults", "A small number of people with property, tax or education", "Only women", "Only Muslims"],
    answer: "B",
    explanation: ""
  },
  {
    id: 21, topic: 0, srcNo: "24",
    q: "Separate electorates for Muslims were —",
    options: ["Ended", "Reduced", "Continued", "Given for the first time"],
    answer: "C",
    explanation: ""
  },
  {
    id: 22, topic: 0, srcNo: "25",
    q: "Separate electorates were also given to —",
    options: ["Only Hindus", "Sikhs, Christians, Anglo-Indians and Europeans", "Only Parsis", "Nobody"],
    answer: "B",
    explanation: ""
  },
  {
    id: 23, topic: 0, srcNo: "26",
    q: "Separate electorates were first given to Muslims by the —",
    options: ["Act of 1909", "Act of 1919", "Act of 1935", "Act of 1947"],
    answer: "A",
    explanation: ""
  },
  {
    id: 24, topic: 0, srcNo: "27",
    q: "The Lucknow Pact (1916) was an agreement between —",
    options: ["Congress and the British", "Muslim League and the Sikhs", "Congress and the Muslim League", "Muslim League and the Unionists"],
    answer: "C",
    explanation: ""
  },
  {
    id: 25, topic: 0, srcNo: "28",
    q: "The Governor-General's power over Bills was that he could —",
    options: ["Do nothing", "Only give advice", "Only read them", "Certify a Bill and use his veto"],
    answer: "D",
    explanation: ""
  },
  {
    id: 26, topic: 0, srcNo: "29",
    q: "Who kept the real power under this Act?",
    options: ["The voters", "The ministers", "The Governor-General and the Governors", "The Legislative Assembly"],
    answer: "C",
    explanation: ""
  },
  {
    id: 27, topic: 0, srcNo: "31",
    q: "The salary of the Secretary of State for India was now paid from —",
    options: ["Indian revenue", "Provincial funds", "British revenue", "Princely states"],
    answer: "C",
    explanation: ""
  },
  {
    id: 28, topic: 0, srcNo: "32",
    q: "The Act said a Commission should review the reforms after —",
    options: ["5 years", "10 years", "15 years", "20 years"],
    answer: "B",
    explanation: ""
  },
  {
    id: 29, topic: 0, srcNo: "33",
    q: "The Commission that came later to review the reforms was the —",
    options: ["Cripps Mission", "Cabinet Mission", "Radcliffe Commission", "Simon Commission"],
    answer: "D",
    explanation: ""
  },
  {
    id: 30, topic: 0, srcNo: "34",
    q: "The Indian Councils Act of 1909 is also known as the —",
    options: ["Morley–Minto Reforms", "Montagu–Chelmsford Reforms", "Wavell Plan", "Cripps Plan"],
    answer: "A",
    explanation: ""
  },
  {
    id: 31, topic: 0, srcNo: "35",
    q: "Which sad event took place in Amritsar in 1919?",
    options: ["Lahore Resolution", "Poona Pact", "Quit India Movement", "Jallianwala Bagh massacre"],
    answer: "D",
    explanation: ""
  },
  {
    id: 32, topic: 0, srcNo: "36",
    q: "The Rowlatt Act (1919) allowed the government to —",
    options: ["Give votes to all", "Arrest people without a trial", "Give freedom to the press", "Create the Council of State"],
    answer: "B",
    explanation: ""
  },
  {
    id: 33, topic: 0, srcNo: "37",
    q: "The first Indian to become a Governor (1920) was —",
    options: ["Muhammad Ali Jinnah", "Motilal Nehru", "Lord S. P. Sinha", "Gokhale"],
    answer: "C",
    explanation: ""
  },
  {
    id: 34, topic: 0, srcNo: "38",
    q: "The Indian National Congress reacted to the reforms by —",
    options: ["Calling them weak and starting the Non-Cooperation Movement", "Accepting them fully", "Demanding Pakistan", "Passing the Lahore Resolution"],
    answer: "A",
    explanation: ""
  },
  {
    id: 35, topic: 0, srcNo: "39",
    q: "About the voting rights of women, the Act —",
    options: ["Gave full vote at once", "Allowed provinces to give women the vote", "Banned it", "Gave it only to Europeans"],
    answer: "B",
    explanation: ""
  },
  {
    id: 36, topic: 0, srcNo: "42",
    q: "The head of a province was the —",
    options: ["Premier", "Chief Minister", "Governor", "Commissioner"],
    answer: "C",
    explanation: ""
  },
  {
    id: 37, topic: 0, srcNo: "43",
    q: "In the provinces, the subject of finance was —",
    options: ["Transferred", "Reserved", "Concurrent", "Local"],
    answer: "B",
    explanation: ""
  },
  {
    id: 38, topic: 0, srcNo: "44",
    q: "The 1918 report on these reforms is known as the —",
    options: ["Montagu–Chelmsford Report", "Simon Report", "Nehru Report", "Cabinet Mission Report"],
    answer: "A",
    explanation: ""
  },
  {
    id: 39, topic: 0, srcNo: "45",
    q: "The idea of dyarchy was first suggested by —",
    options: ["Jinnah", "Gandhi", "Lionel Curtis", "Radcliffe"],
    answer: "C",
    explanation: ""
  },
  {
    id: 40, topic: 0, srcNo: "46",
    q: "Which thing did the Act NOT give to Indians?",
    options: ["A vote", "Full self-rule", "Legislatures", "Ministers"],
    answer: "B",
    explanation: ""
  },
  {
    id: 41, topic: 0, srcNo: "47",
    q: "In the central budget, some items were —",
    options: ["Non-votable (the legislature could not vote on them)", "All voted by the Assembly", "Not part of the budget", "Only for the provinces"],
    answer: "A",
    explanation: ""
  },
  {
    id: 42, topic: 0, srcNo: "48",
    q: "Which movement of Muslims was supported by Gandhi around 1919–1924?",
    options: ["Quit India Movement", "Salt March", "Swadeshi Movement", "Khilafat Movement"],
    answer: "D",
    explanation: ""
  },
  {
    id: 43, topic: 0, srcNo: "49",
    q: "The Indians who were given charge of Transferred subjects were called —",
    options: ["Ministers", "Premiers", "Viceroys", "Commissioners"],
    answer: "A",
    explanation: ""
  },
  {
    id: 44, topic: 1, srcNo: "1",
    q: "The Government of India Act was passed in —",
    options: ["1932", "1933", "1937", "1935"],
    answer: "D",
    explanation: ""
  },
  {
    id: 45, topic: 1, srcNo: "2",
    q: "The provincial part of the Act came into force on —",
    options: ["1 April 1937", "15 August 1947", "1 January 1936", "26 January 1950"],
    answer: "A",
    explanation: ""
  },
  {
    id: 46, topic: 1, srcNo: "3",
    q: "The Act was based on the reports of —",
    options: ["The Cabinet Mission", "The Radcliffe Commission", "The Simon Commission and the Round Table Conferences", "The Cripps Mission"],
    answer: "C",
    explanation: ""
  },
  {
    id: 47, topic: 1, srcNo: "4",
    q: "How many Round Table Conferences were held?",
    options: ["2", "3", "4", "5"],
    answer: "B",
    explanation: ""
  },
  {
    id: 48, topic: 1, srcNo: "6",
    q: "The main feature of the Act in the provinces was —",
    options: ["Dyarchy", "Federation", "One Unit", "Provincial autonomy"],
    answer: "D",
    explanation: ""
  },
  {
    id: 49, topic: 1, srcNo: "7",
    q: "The Act of 1935 ended dyarchy in the —",
    options: ["Provinces", "Centre", "Both Centre and provinces", "Princely states"],
    answer: "A",
    explanation: ""
  },
  {
    id: 50, topic: 1, srcNo: "8",
    q: "The Act of 1935 introduced dyarchy at the —",
    options: ["Provinces", "Centre", "Villages", "Courts"],
    answer: "B",
    explanation: ""
  },
  {
    id: 51, topic: 1, srcNo: "13",
    q: "The three lists of subjects in the Act of 1935 were —",
    options: ["Reserved, Transferred and Local", "Federal, Provincial and Concurrent", "Central, State and Local", "Open, Closed and Mixed"],
    answer: "B",
    explanation: ""
  },
  {
    id: 52, topic: 1, srcNo: "14",
    q: "The Federal Court was set up in —",
    options: ["Karachi in 1947", "Lahore in 1935", "Delhi in 1937", "Calcutta in 1920"],
    answer: "C",
    explanation: ""
  },
  {
    id: 53, topic: 1, srcNo: "16",
    q: "The Reserve Bank of India was established in —",
    options: ["1935", "1919", "1947", "1950"],
    answer: "A",
    explanation: ""
  },
  {
    id: 54, topic: 1, srcNo: "17",
    q: "Burma was separated from India in —",
    options: ["1919", "1935", "1937", "1947"],
    answer: "C",
    explanation: ""
  },
  {
    id: 55, topic: 1, srcNo: "18",
    q: "Sindh was separated from —",
    options: ["Punjab", "Balochistan", "NWFP", "Bombay"],
    answer: "D",
    explanation: ""
  },
  {
    id: 56, topic: 1, srcNo: "19",
    q: "Sindh became a separate province in —",
    options: ["1919", "1930", "1936", "1947"],
    answer: "C",
    explanation: ""
  },
  {
    id: 57, topic: 1, srcNo: "20",
    q: "Orissa was separated from —",
    options: ["Bihar", "Bengal", "Madras", "UP"],
    answer: "A",
    explanation: ""
  },
  {
    id: 58, topic: 1, srcNo: "21",
    q: "The Council of the Secretary of State for India was —",
    options: ["Made bigger", "Moved to Delhi", "Ended and replaced by advisers", "Given more power"],
    answer: "C",
    explanation: ""
  },
  {
    id: 59, topic: 1, srcNo: "25",
    q: "Under the Act of 1935, the right to vote was given to about —",
    options: ["100% of people", "1% of people", "50% of people", "10% of people"],
    answer: "D",
    explanation: ""
  },
  {
    id: 60, topic: 1, srcNo: "26",
    q: "The Communal Award (1932) was announced by —",
    options: ["Lord Linlithgow", "Ramsay MacDonald", "Clement Attlee", "Edwin Montagu"],
    answer: "B",
    explanation: ""
  },
  {
    id: 61, topic: 1, srcNo: "27",
    q: "The Poona Pact (1932) was between —",
    options: ["Jinnah and Gandhi", "Nehru and Jinnah", "Gandhi and Ambedkar", "Patel and Nehru"],
    answer: "C",
    explanation: ""
  },
  {
    id: 62, topic: 1, srcNo: "28",
    q: "The Governor's special powers in the Act were called —",
    options: ["Safeguards (special responsibilities)", "Dyarchy", "Federation", "Transferred powers"],
    answer: "A",
    explanation: ""
  },
  {
    id: 63, topic: 1, srcNo: "29",
    q: "Section 93 of the Act allowed —",
    options: ["The end of the Governor's post", "The Governor to take over the province's administration", "Federal elections", "Votes for women"],
    answer: "B",
    explanation: ""
  },
  {
    id: 64, topic: 1, srcNo: "30",
    q: "Who could change the Act?",
    options: ["The Federal Assembly", "The provincial assemblies", "The Viceroy", "The British Parliament only"],
    answer: "D",
    explanation: ""
  },
  {
    id: 65, topic: 1, srcNo: "31",
    q: "Under the Federation plan, defence and foreign affairs were to be run by the —",
    options: ["Ministers", "The Assembly", "The Council of State", "Governor-General"],
    answer: "D",
    explanation: ""
  },
  {
    id: 66, topic: 1, srcNo: "32",
    q: "Jinnah described the Act as —",
    options: ["Excellent", "Partly good", "Thoroughly rotten and totally unacceptable", "Perfect"],
    answer: "C",
    explanation: ""
  },
  {
    id: 67, topic: 1, srcNo: "33",
    q: "Nehru said the Act was like —",
    options: ["A golden key", "A machine with strong brakes but no engine", "A bridge", "A lamp"],
    answer: "B",
    explanation: ""
  },
  {
    id: 68, topic: 1, srcNo: "34",
    q: "After 1947, Pakistan used which law as its interim constitution?",
    options: ["Government of India Act 1935", "Act of 1919", "1956 Constitution", "Objectives Resolution"],
    answer: "A",
    explanation: ""
  },
  {
    id: 69, topic: 1, srcNo: "35",
    q: "Elections under the Act of 1935 were held in —",
    options: ["1930", "1945", "1937", "1940"],
    answer: "C",
    explanation: ""
  },
  {
    id: 70, topic: 1, srcNo: "36",
    q: "The Viceroy when provincial autonomy began was —",
    options: ["Mountbatten", "Lord Linlithgow", "Wavell", "Chelmsford"],
    answer: "B",
    explanation: ""
  },
  {
    id: 71, topic: 1, srcNo: "37",
    q: "Provincial ministers were answerable to —",
    options: ["The provincial legislature", "The Viceroy", "The Federal Court", "The Secretary of State"],
    answer: "A",
    explanation: ""
  },
  {
    id: 72, topic: 1, srcNo: "40",
    q: "The 1935 Act is known as the —",
    options: ["Smallest law", "Oldest law", "Longest Act passed by the British Parliament for India", "Shortest law"],
    answer: "C",
    explanation: ""
  },
  {
    id: 73, topic: 1, srcNo: "41",
    q: "The Governor-General could —",
    options: ["Do nothing", "Veto laws and issue ordinances", "Only give advice", "Resign any time"],
    answer: "B",
    explanation: ""
  },
  {
    id: 74, topic: 1, srcNo: "43",
    q: "The right to vote under the Act of 1935 depended on —",
    options: ["Property, tax and education", "Religion only", "Age only", "No rule"],
    answer: "A",
    explanation: ""
  },
  {
    id: 75, topic: 1, srcNo: "44",
    q: "The Act gave India —",
    options: ["Full independence", "Pakistan", "A republic", "Provincial autonomy, but not full freedom"],
    answer: "D",
    explanation: ""
  },
  {
    id: 76, topic: 1, srcNo: "45",
    q: "Who contested the elections under the Act?",
    options: ["Nobody", "Congress and the Muslim League", "Only Sikhs", "Only princes"],
    answer: "B",
    explanation: ""
  },
  {
    id: 77, topic: 1, srcNo: "46",
    q: "Separate electorates under the Act were —",
    options: ["Continued", "Abolished", "Reduced", "Only for Hindus"],
    answer: "A",
    explanation: ""
  },
  {
    id: 78, topic: 1, srcNo: "47",
    q: "Pakistan's first Governor-General under the 1935 Act was —",
    options: ["Ghulam Muhammad", "Khawaja Nazimuddin", "Iskander Mirza", "Quaid-i-Azam Muhammad Ali Jinnah"],
    answer: "D",
    explanation: ""
  },
  {
    id: 79, topic: 1, srcNo: "48",
    q: "The federal legislature under the Act had —",
    options: ["One house", "Three houses", "Two houses", "No house"],
    answer: "C",
    explanation: ""
  },
  {
    id: 80, topic: 1, srcNo: "50",
    q: "The Round Table Conferences were held in —",
    options: ["Delhi", "London", "Karachi", "Lahore"],
    answer: "B",
    explanation: ""
  },
  {
    id: 81, topic: 2, srcNo: "1",
    q: "In which year were provincial elections held under the Government of India Act 1935?",
    options: ["1935", "1937", "1940", "1945"],
    answer: "B",
    explanation: ""
  },
  {
    id: 82, topic: 2, srcNo: "2",
    q: "Which political party won power in several provinces in the 1937 elections?",
    options: ["Muslim League", "Unionist Party", "Indian National Congress", "Khilafat Movement"],
    answer: "C",
    explanation: ""
  },
  {
    id: 83, topic: 2, srcNo: "3",
    q: "How many provinces did Congress form ministries in after the 1937 elections?",
    options: ["Four", "Six", "Eight", "Eleven"],
    answer: "C",
    explanation: ""
  },
  {
    id: 84, topic: 2, srcNo: "4",
    q: "Which political party was led by Muhammad Ali Jinnah?",
    options: ["Indian National Congress", "Unionist Party", "All-India Muslim League", "Communist Party"],
    answer: "C",
    explanation: ""
  },
  {
    id: 85, topic: 2, srcNo: "5",
    q: "Which Act provided the basis for the 1937 provincial elections?",
    options: ["Government of India Act 1919", "Indian Independence Act 1947", "Government of India Act 1935", "Constitution of 1956"],
    answer: "C",
    explanation: ""
  },
  {
    id: 86, topic: 2, srcNo: "6",
    q: "Which province was governed by the Unionist Party in 1937?",
    options: ["Bengal", "Sindh", "Punjab", "Madras"],
    answer: "C",
    explanation: ""
  },
  {
    id: 87, topic: 2, srcNo: "13",
    q: "What did Congress demand before forming ministries in 1937?",
    options: ["Complete independence immediately", "Abolition of all provincial assemblies", "Assurance about the use of Governors' special powers", "Formation of Pakistan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 88, topic: 2, srcNo: "14",
    q: "Why did Congress initially delay taking office?",
    options: ["It had lost all elections", "It did not want provincial governments", "It was concerned about the Governors' special powers", "It wanted to join the Muslim League"],
    answer: "C",
    explanation: ""
  },
  {
    id: 89, topic: 2, srcNo: "15",
    q: "What was the main purpose of the Wardha Scheme?",
    options: ["Military training", "Industrial development", "Basic education", "Land distribution"],
    answer: "C",
    explanation: ""
  },
  {
    id: 90, topic: 2, srcNo: "16",
    q: "Who was closely associated with the Wardha Scheme?",
    options: ["Muhammad Ali Jinnah", "Liaquat Ali Khan", "Mahatma Gandhi", "Lord Mountbatten"],
    answer: "C",
    explanation: ""
  },
  {
    id: 91, topic: 2, srcNo: "17",
    q: "Which language did Congress promote in some educational and public activities?",
    options: ["Persian", "Arabic", "Hindi", "French"],
    answer: "C",
    explanation: ""
  },
  {
    id: 92, topic: 2, srcNo: "18",
    q: "What was the Bande Mataram controversy related to?",
    options: ["A land dispute", "A military issue", "The use of a song in schools and public events", "A boundary dispute"],
    answer: "C",
    explanation: ""
  },
  {
    id: 93, topic: 2, srcNo: "19",
    q: "What was the Pirpur Report about?",
    options: ["British military policy", "The partition of Bengal", "Complaints about Muslim treatment under Congress ministries", "The 1973 Constitution"],
    answer: "C",
    explanation: ""
  },
  {
    id: 94, topic: 2, srcNo: "24",
    q: "Which party published reports about alleged Muslim complaints under Congress ministries?",
    options: ["Indian National Congress", "Unionist Party", "All-India Muslim League", "British Labour Party"],
    answer: "C",
    explanation: ""
  },
  {
    id: 95, topic: 2, srcNo: "25",
    q: "What was one major complaint made by some Muslim groups?",
    options: ["Muslims were given complete control of all provinces", "Muslims controlled the British Army", "Muslim religious and cultural interests were not properly protected", "Muslims were not allowed to vote in Britain"],
    answer: "C",
    explanation: ""
  },
  {
    id: 96, topic: 2, srcNo: "26",
    q: "What was the main political effect of Congress ministries?",
    options: ["They ended all political disagreements", "They united Congress and the Muslim League", "They increased political differences between Congress and the Muslim League", "They created Pakistan immediately"],
    answer: "C",
    explanation: ""
  },
  {
    id: 97, topic: 2, srcNo: "27",
    q: "In which year did Congress ministries resign?",
    options: ["1937", "1938", "1939", "1942"],
    answer: "C",
    explanation: ""
  },
  {
    id: 98, topic: 2, srcNo: "28",
    q: "What was the main reason for the resignation of Congress ministries in 1939?",
    options: ["The death of Gandhi", "The end of provincial elections", "India was involved in the Second World War without consulting Indian leaders", "The passing of the 1973 Constitution"],
    answer: "C",
    explanation: ""
  },
  {
    id: 99, topic: 2, srcNo: "29",
    q: "In which year did the Second World War begin?",
    options: ["1919", "1935", "1939", "1945"],
    answer: "C",
    explanation: ""
  },
  {
    id: 100, topic: 2, srcNo: "30",
    q: "Who announced India's involvement in the Second World War?",
    options: ["Lord Mountbatten", "Lord Curzon", "Lord Linlithgow", "Lord Chelmsford"],
    answer: "C",
    explanation: ""
  },
  {
    id: 101, topic: 2, srcNo: "31",
    q: "Who was the Viceroy of India when the Second World War began?",
    options: ["Lord Wavell", "Lord Mountbatten", "Lord Linlithgow", "Lord Minto"],
    answer: "C",
    explanation: ""
  },
  {
    id: 102, topic: 2, srcNo: "32",
    q: "Which day was observed by the Muslim League after the resignation of Congress ministries?",
    options: ["Pakistan Day", "Independence Day", "Day of Deliverance", "Republic Day"],
    answer: "C",
    explanation: ""
  },
  {
    id: 103, topic: 2, srcNo: "33",
    q: "On which date was the Day of Deliverance observed?",
    options: ["14 August 1947", "23 March 1940", "22 December 1939", "3 June 1947"],
    answer: "C",
    explanation: ""
  },
  {
    id: 104, topic: 2, srcNo: "34",
    q: "Who called for the Day of Deliverance?",
    options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Muhammad Ali Jinnah", "Lord Mountbatten"],
    answer: "C",
    explanation: ""
  },
  {
    id: 105, topic: 2, srcNo: "35",
    q: "What did the Day of Deliverance mark?",
    options: ["The creation of Pakistan", "The end of British rule", "The resignation of Congress ministries", "The passing of the 1956 Constitution"],
    answer: "C",
    explanation: ""
  },
  {
    id: 106, topic: 2, srcNo: "36",
    q: "Which political party gained an opportunity to strengthen its position among Muslims after the resignations?",
    options: ["Congress", "Unionist Party", "Muslim League", "Communist Party"],
    answer: "C",
    explanation: ""
  },
  {
    id: 107, topic: 2, srcNo: "37",
    q: "Which system gave provincial governments greater powers in 1937?",
    options: ["Dyarchy", "Presidential system", "Provincial autonomy", "Military rule"],
    answer: "C",
    explanation: ""
  },
  {
    id: 108, topic: 2, srcNo: "41",
    q: "What was the position of Governors under the Government of India Act 1935?",
    options: ["They had no powers", "They were elected by all adults", "They had special powers", "They were members of the Muslim League"],
    answer: "C",
    explanation: ""
  },
  {
    id: 109, topic: 2, srcNo: "42",
    q: "What was the main concern of the Muslim League about Congress rule?",
    options: ["Congress wanted to end all elections", "Congress wanted to create a British colony", "Muslim political, religious and cultural rights needed protection", "Congress wanted to abolish all provincial governments"],
    answer: "C",
    explanation: ""
  },
  {
    id: 110, topic: 2, srcNo: "44",
    q: "Which political party was in power in Punjab after the 1937 elections?",
    options: ["Congress", "Muslim League alone", "Unionist Party", "Khilafat Movement"],
    answer: "C",
    explanation: ""
  },
  {
    id: 111, topic: 2, srcNo: "46",
    q: "What was the main role of provincial ministers under the 1935 Act?",
    options: ["Control foreign affairs", "Control the British Army", "Manage provincial departments", "Appoint the Viceroy"],
    answer: "C",
    explanation: ""
  },
  {
    id: 112, topic: 2, srcNo: "47",
    q: "Which of the following was NOT a result of the 1937 elections?",
    options: ["Congress formed ministries in several provinces", "Provincial governments gained experience", "Political differences continued", "Pakistan became independent"],
    answer: null,
    flag: "The answer key marks B, but the question asks which option was NOT a result of the 1937 elections, so the marked answer looks inconsistent. Please confirm the correct option.",
    keyMarked: "B",
    explanation: ""
  },
  {
    id: 113, topic: 2, srcNo: "49",
    q: "What happened to Congress ministries in 1939?",
    options: ["They became permanent governments", "They joined the Muslim League", "They resigned", "They declared independence"],
    answer: null,
    flag: "No answer is marked (bold) for this question in the answer key.",
    explanation: ""
  },
  {
    id: 114, topic: 2, srcNo: "50",
    q: "Which event followed the resignation of Congress ministries?",
    options: ["Lahore Resolution", "Indian Independence Act", "Day of Deliverance", "18th Amendment"],
    answer: "C",
    explanation: ""
  },
  {
    id: 115, topic: 3, srcNo: "1",
    q: "On which date was the 3rd June Plan announced?",
    options: ["23 March 1940", "14 August 1947", "3 June 1947", "15 August 1947"],
    answer: "C",
    explanation: ""
  },
  {
    id: 116, topic: 3, srcNo: "2",
    q: "Who announced the 3rd June Plan?",
    options: ["Lord Wavell", "Lord Curzon", "Lord Mountbatten", "Lord Chelmsford"],
    answer: "C",
    explanation: ""
  },
  {
    id: 117, topic: 3, srcNo: "3",
    q: "What was the main purpose of the 3rd June Plan?",
    options: ["To introduce provincial autonomy", "To create a united Indian government", "To divide British India into two dominions", "To introduce the 1973 Constitution"],
    answer: "C",
    explanation: ""
  },
  {
    id: 118, topic: 3, srcNo: "4",
    q: "Which two countries were to be created under the plan?",
    options: ["Pakistan and Bangladesh", "India and Afghanistan", "Pakistan and India", "India and Nepal"],
    answer: "C",
    explanation: ""
  },
  {
    id: 119, topic: 3, srcNo: "5",
    q: "Who was the Viceroy of India when the 3rd June Plan was announced?",
    options: ["Lord Linlithgow", "Lord Wavell", "Lord Mountbatten", "Lord Curzon"],
    answer: "C",
    explanation: ""
  },
  {
    id: 120, topic: 3, srcNo: "6",
    q: "Who accepted the plan on behalf of the Muslim League?",
    options: ["Liaquat Ali Khan", "Khawaja Nazimuddin", "Muhammad Ali Jinnah", "A. K. Fazlul Huq"],
    answer: "C",
    explanation: ""
  },
  {
    id: 121, topic: 3, srcNo: "7",
    q: "Who was the main Congress leader who supported the plan?",
    options: ["Mahatma Gandhi", "Subhas Chandra Bose", "Jawaharlal Nehru", "Bal Gangadhar Tilak"],
    answer: "C",
    explanation: ""
  },
  {
    id: 122, topic: 3, srcNo: "8",
    q: "Which Sikh leader represented Sikh interests in the discussions?",
    options: ["Master Tara Singh", "Baldev Singh", "Bhagat Singh", "Lala Lajpat Rai"],
    answer: "B",
    explanation: ""
  },
  {
    id: 123, topic: 3, srcNo: "9",
    q: "Which two provinces were to be divided under the plan?",
    options: ["Sindh and Assam", "Bihar and Orissa", "Punjab and Bengal", "Madras and Bombay"],
    answer: "C",
    explanation: ""
  },
  {
    id: 124, topic: 3, srcNo: "10",
    q: "What was to decide the division of Punjab?",
    options: ["British Army", "Muslim League alone", "Punjab Legislative Assembly", "Supreme Court of India"],
    answer: "C",
    explanation: ""
  },
  {
    id: 125, topic: 3, srcNo: "11",
    q: "What was to decide the division of Bengal?",
    options: ["British Parliament", "Muslim League alone", "Bengal Legislative Assembly", "Governor of Punjab"],
    answer: "C",
    explanation: ""
  },
  {
    id: 126, topic: 3, srcNo: "12",
    q: "Which district of Assam was given a referendum on joining East Bengal?",
    options: ["Guwahati", "Silchar", "Sylhet", "Dibrugarh"],
    answer: "C",
    explanation: ""
  },
  {
    id: 127, topic: 3, srcNo: "13",
    q: "In which month was the Sylhet referendum held?",
    options: ["March 1947", "May 1947", "July 1947", "December 1947"],
    answer: "C",
    explanation: ""
  },
  {
    id: 128, topic: 3, srcNo: "15",
    q: "Which province held a referendum to decide whether to join India or Pakistan?",
    options: ["Punjab", "Bengal", "North-West Frontier Province", "Bombay"],
    answer: "C",
    explanation: ""
  },
  {
    id: 129, topic: 3, srcNo: "16",
    q: "What were the two choices in the NWFP referendum?",
    options: ["Pakistan or Afghanistan", "East Pakistan or West Pakistan", "India or Pakistan", "Independence or British rule"],
    answer: "C",
    explanation: ""
  },
  {
    id: 130, topic: 3, srcNo: "17",
    q: "Which party's leadership boycotted the NWFP referendum?",
    options: ["Muslim League", "Unionist Party", "Khudai Khidmatgar leadership", "British Labour Party"],
    answer: "C",
    explanation: ""
  },
  {
    id: 131, topic: 3, srcNo: "18",
    q: "Who led the Congress ministry in NWFP before partition?",
    options: ["Abdul Qayyum Khan", "Muhammad Ali Jinnah", "Dr Khan Sahib", "Liaquat Ali Khan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 132, topic: 3, srcNo: "19",
    q: "Who chaired the Boundary Commissions?",
    options: ["Lord Mountbatten", "Lord Wavell", "Sir Cyril Radcliffe", "Lord Chelmsford"],
    answer: "C",
    explanation: ""
  },
  {
    id: 133, topic: 3, srcNo: "20",
    q: "What was the main task of the Boundary Commissions?",
    options: ["Divide the British Army", "Select the Prime Minister", "Decide the borders between India and Pakistan", "Prepare the 1973 Constitution"],
    answer: "C",
    explanation: ""
  },
  {
    id: 134, topic: 3, srcNo: "21",
    q: "Which law gave legal effect to the 3rd June Plan?",
    options: ["Government of India Act 1919", "Government of India Act 1935", "Indian Independence Act 1947", "Constitution of 1956"],
    answer: "C",
    explanation: ""
  },
  {
    id: 135, topic: 3, srcNo: "23",
    q: "On which date did Pakistan become independent?",
    options: ["3 June 1947", "15 August 1947", "14 August 1947", "23 March 1947"],
    answer: "C",
    explanation: ""
  },
  {
    id: 136, topic: 3, srcNo: "24",
    q: "On which date did India become independent?",
    options: ["14 August 1947", "15 August 1947", "3 June 1947", "23 March 1947"],
    answer: "B",
    explanation: ""
  },
  {
    id: 137, topic: 3, srcNo: "25",
    q: "Who became the first Governor-General of Pakistan?",
    options: ["Liaquat Ali Khan", "Khawaja Nazimuddin", "Muhammad Ali Jinnah", "Iskander Mirza"],
    answer: "C",
    explanation: ""
  },
  {
    id: 138, topic: 3, srcNo: "26",
    q: "Who became the first Prime Minister of Pakistan?",
    options: ["Muhammad Ali Jinnah", "Khawaja Nazimuddin", "Liaquat Ali Khan", "Ayub Khan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 139, topic: 3, srcNo: "27",
    q: "Who became the first Governor-General of India after independence?",
    options: ["Jawaharlal Nehru", "Sardar Patel", "Lord Mountbatten", "Rajendra Prasad"],
    answer: "C",
    explanation: ""
  },
  {
    id: 140, topic: 3, srcNo: "28",
    q: "What was the constitutional status of Pakistan and India immediately after independence?",
    options: ["Republics", "British provinces", "Independent dominions", "United provinces"],
    answer: "C",
    explanation: ""
  },
  {
    id: 141, topic: 3, srcNo: "29",
    q: "What happened to the British Indian Army after partition?",
    options: ["It was completely abolished", "It remained under Britain", "It was divided between India and Pakistan", "It was transferred to Afghanistan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 142, topic: 3, srcNo: "30",
    q: "What happened to the government services after partition?",
    options: ["They were closed", "They remained only in India", "They were divided between the two countries", "They were transferred to Britain"],
    answer: "C",
    explanation: ""
  },
  {
    id: 143, topic: 3, srcNo: "31",
    q: "What happened to the assets of British India?",
    options: ["They were all given to Britain", "They were destroyed", "They were to be divided between India and Pakistan", "They were given to Afghanistan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 144, topic: 3, srcNo: "32",
    q: "What choice was given to the princely states?",
    options: ["Join Britain or remain British colonies", "Join Afghanistan or Iran", "Accede to India or Pakistan", "Join the United Nations directly"],
    answer: "C",
    explanation: ""
  },
  {
    id: 145, topic: 3, srcNo: "33",
    q: "What happened to the Constituent Assemblies after partition?",
    options: ["One Assembly ruled both countries", "Both Assemblies were abolished", "Each dominion had its own Constituent Assembly", "Only India had a Constituent Assembly"],
    answer: "C",
    explanation: ""
  },
  {
    id: 146, topic: 3, srcNo: "34",
    q: "What was the main responsibility of the Constituent Assemblies?",
    options: ["Conduct military operations", "Divide the British Army", "Prepare constitutions for their countries", "Appoint the British Prime Minister"],
    answer: "C",
    explanation: ""
  },
  {
    id: 147, topic: 3, srcNo: "38",
    q: "What was the result of the NWFP referendum?",
    options: ["A majority voted to join India", "A majority voted for independence", "A majority voted to join Pakistan", "The referendum was cancelled"],
    answer: "C",
    explanation: ""
  },
  {
    id: 148, topic: 3, srcNo: "41",
    q: "Which group of people moved across the new borders in large numbers?",
    options: ["Only government officers", "Only British soldiers", "Muslims, Hindus and Sikhs", "Only business owners"],
    answer: "C",
    explanation: ""
  },
  {
    id: 149, topic: 3, srcNo: "42",
    q: "What was the main reason for creating Pakistan?",
    options: ["To create another British province", "To divide the Muslim League", "To establish a separate homeland for Muslims of British India", "To unite India and Afghanistan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 150, topic: 3, srcNo: "44",
    q: "Which organisation was led by Muhammad Ali Jinnah?",
    options: ["Indian National Congress", "Unionist Party", "All-India Muslim League", "Khudai Khidmatgar"],
    answer: "C",
    explanation: ""
  },
  {
    id: 151, topic: 3, srcNo: "45",
    q: "Which political party accepted the 3rd June Plan along with the Muslim League?",
    options: ["Communist Party", "Unionist Party", "Indian National Congress", "Khilafat Committee"],
    answer: "C",
    explanation: ""
  },
  {
    id: 152, topic: 3, srcNo: "50",
    q: "Why is the 3rd June Plan important in Pakistan's history?",
    options: ["It introduced provincial autonomy", "It passed the 1956 Constitution", "It provided the plan for the creation of Pakistan and India", "It introduced the 18th Amendment"],
    answer: "C",
    explanation: ""
  },
  {
    id: 153, topic: 4, srcNo: "1",
    q: "In which year was Pakistan's first Constituent Assembly formed?",
    options: ["1935", "1940", "1947", "1956"],
    answer: "C",
    explanation: ""
  },
  {
    id: 154, topic: 4, srcNo: "2",
    q: "What was the main purpose of the first Constituent Assembly?",
    options: ["To conduct provincial elections", "To divide British India", "To prepare a constitution for Pakistan", "To establish British rule"],
    answer: "C",
    explanation: ""
  },
  {
    id: 155, topic: 4, srcNo: "3",
    q: "Who was the first President of Pakistan's Constituent Assembly?",
    options: ["Liaquat Ali Khan", "Khawaja Nazimuddin", "Muhammad Ali Jinnah", "Maulvi Tamizuddin Khan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 156, topic: 4, srcNo: "4",
    q: "Who became President of the Constituent Assembly after Jinnah's death?",
    options: ["Ghulam Muhammad", "Liaquat Ali Khan", "Maulvi Tamizuddin Khan", "Muhammad Ali Bogra"],
    answer: "C",
    explanation: ""
  },
  {
    id: 157, topic: 4, srcNo: "6",
    q: "On which date was the Objectives Resolution passed?",
    options: ["23 March 1940", "14 August 1947", "12 March 1949", "23 March 1956"],
    answer: "C",
    explanation: ""
  },
  {
    id: 158, topic: 4, srcNo: "7",
    q: "Who presented the Objectives Resolution?",
    options: ["Muhammad Ali Jinnah", "Khawaja Nazimuddin", "Liaquat Ali Khan", "Muhammad Ali Bogra"],
    answer: "C",
    explanation: ""
  },
  {
    id: 159, topic: 4, srcNo: "8",
    q: "What was the main purpose of the Objectives Resolution?",
    options: ["To divide Pakistan into provinces", "To establish military rule", "To provide basic principles for the future constitution", "To introduce the One Unit system"],
    answer: "C",
    explanation: ""
  },
  {
    id: 160, topic: 4, srcNo: "9",
    q: "According to the Objectives Resolution, sovereignty belongs to whom?",
    options: ["Parliament", "President", "People alone", "Allah Almighty"],
    answer: "D",
    explanation: ""
  },
  {
    id: 161, topic: 4, srcNo: "10",
    q: "What did the Objectives Resolution promise to religious minorities?",
    options: ["No religious rights", "Only voting rights", "Freedom to practise their religions and develop their cultures", "Complete control over Parliament"],
    answer: "C",
    explanation: ""
  },
  {
    id: 162, topic: 4, srcNo: "11",
    q: "Which system of government did the Objectives Resolution support?",
    options: ["Military government", "Absolute monarchy", "Democratic system", "Colonial government"],
    answer: "C",
    explanation: ""
  },
  {
    id: 163, topic: 4, srcNo: "12",
    q: "Which committee was formed to prepare constitutional proposals?",
    options: ["Boundary Commission", "Election Commission", "Basic Principles Committee", "Simon Commission"],
    answer: "C",
    explanation: ""
  },
  {
    id: 164, topic: 4, srcNo: "13",
    q: "Who headed the Basic Principles Committee initially?",
    options: ["Muhammad Ali Jinnah", "Khawaja Nazimuddin", "Liaquat Ali Khan", "Ghulam Muhammad"],
    answer: "C",
    explanation: ""
  },
  {
    id: 165, topic: 4, srcNo: "14",
    q: "In which year was the first report of the Basic Principles Committee presented?",
    options: ["1947", "1950", "1953", "1956"],
    answer: "B",
    explanation: ""
  },
  {
    id: 166, topic: 4, srcNo: "15",
    q: "Why was the first report criticised in East Pakistan?",
    options: ["It gave East Pakistan too many seats", "It did not support provincial autonomy", "It did not provide fair representation based on population", "It made East Pakistan an independent country"],
    answer: "C",
    explanation: ""
  },
  {
    id: 167, topic: 4, srcNo: "16",
    q: "Which language issue became a major political problem in Pakistan?",
    options: ["English and Persian", "Arabic and Urdu", "Urdu and Bengali", "Sindhi and Punjabi"],
    answer: "C",
    explanation: ""
  },
  {
    id: 168, topic: 4, srcNo: "17",
    q: "What did many people in East Pakistan demand?",
    options: ["Punjabi as the only national language", "English as the only national language", "Bengali as a national language", "Urdu as the national language"],
    answer: "C",
    explanation: ""
  },
  {
    id: 169, topic: 4, srcNo: "18",
    q: "In which month and year did Jinnah address people in Dhaka on the language issue?",
    options: ["August 1947", "March 1949", "March 1948", "March 1956"],
    answer: "C",
    explanation: ""
  },
  {
    id: 170, topic: 4, srcNo: "19",
    q: "Which language did Jinnah support as the state language of Pakistan?",
    options: ["Bengali", "Sindhi", "Urdu", "Punjabi"],
    answer: "C",
    explanation: ""
  },
  {
    id: 171, topic: 4, srcNo: "20",
    q: "In which year was the second Basic Principles Committee report presented?",
    options: ["1949", "1950", "1952", "1956"],
    answer: "C",
    explanation: ""
  },
  {
    id: 172, topic: 4, srcNo: "21",
    q: "Who presented the second Basic Principles Committee report?",
    options: ["Liaquat Ali Khan", "Muhammad Ali Bogra", "Khawaja Nazimuddin", "Maulvi Tamizuddin Khan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 173, topic: 4, srcNo: "22",
    q: "What type of legislature was proposed in the second report?",
    options: ["One house", "Three houses", "Two houses", "No legislature"],
    answer: "C",
    explanation: ""
  },
  {
    id: 174, topic: 4, srcNo: "24",
    q: "Who presented the Bogra Formula?",
    options: ["Liaquat Ali Khan", "Khawaja Nazimuddin", "Muhammad Ali Bogra", "Iskander Mirza"],
    answer: "C",
    explanation: ""
  },
  {
    id: 175, topic: 4, srcNo: "25",
    q: "In which year was the Bogra Formula presented?",
    options: ["1949", "1950", "1954", "1956"],
    answer: "C",
    explanation: ""
  },
  {
    id: 176, topic: 4, srcNo: "26",
    q: "What was Muhammad Ali Bogra's position when he presented the formula?",
    options: ["President", "Governor-General", "Prime Minister", "Chief Justice"],
    answer: "C",
    explanation: ""
  },
  {
    id: 177, topic: 4, srcNo: "27",
    q: "What was the main purpose of the Bogra Formula?",
    options: ["To end provincial governments", "To divide Pakistan", "To solve the dispute over representation between East and West Pakistan", "To introduce martial law"],
    answer: "C",
    explanation: ""
  },
  {
    id: 178, topic: 4, srcNo: "28",
    q: "How many seats were proposed in the lower house under the Bogra Formula?",
    options: ["150", "200", "300", "350"],
    answer: "C",
    explanation: ""
  },
  {
    id: 179, topic: 4, srcNo: "29",
    q: "How many seats were proposed for East Pakistan in the lower house?",
    options: ["135", "150", "165", "175"],
    answer: "C",
    explanation: ""
  },
  {
    id: 180, topic: 4, srcNo: "30",
    q: "How many seats were proposed for West Pakistan in the lower house?",
    options: ["125", "135", "150", "165"],
    answer: "B",
    explanation: ""
  },
  {
    id: 181, topic: 4, srcNo: "31",
    q: "How many seats were proposed in the upper house?",
    options: ["25", "40", "50", "100"],
    answer: "C",
    explanation: ""
  },
  {
    id: 182, topic: 4, srcNo: "33",
    q: "What was the total proposed membership of both houses?",
    options: ["300", "325", "350", "400"],
    answer: "C",
    explanation: ""
  },
  {
    id: 183, topic: 4, srcNo: "34",
    q: "What was the main basis of representation in the lower house?",
    options: ["Equal seats for both wings", "Seats based on religion", "Population", "Seats based on income"],
    answer: "C",
    explanation: ""
  },
  {
    id: 184, topic: 4, srcNo: "35",
    q: "What was the main basis of representation in the upper house?",
    options: ["Population", "Income", "Equal representation of provinces", "Number of political parties"],
    answer: "C",
    explanation: ""
  },
  {
    id: 185, topic: 4, srcNo: "38",
    q: "Did the Bogra Formula become Pakistan's first constitution?",
    options: ["Yes, in 1954", "Yes, in 1955", "No", "Yes, in 1956"],
    answer: "C",
    explanation: ""
  },
  {
    id: 186, topic: 4, srcNo: "39",
    q: "Who dissolved the first Constituent Assembly?",
    options: ["Muhammad Ali Jinnah", "Liaquat Ali Khan", "Malik Ghulam Muhammad", "Muhammad Ali Bogra"],
    answer: "C",
    explanation: ""
  },
  {
    id: 187, topic: 4, srcNo: "40",
    q: "On which date was the first Constituent Assembly dissolved?",
    options: ["12 March 1949", "23 March 1953", "24 October 1954", "29 February 1956"],
    answer: "C",
    explanation: ""
  },
  {
    id: 188, topic: 4, srcNo: "41",
    q: "What reason did Ghulam Muhammad give for dissolving the Assembly?",
    options: ["It had completed the constitution", "It had declared independence", "It had failed to prepare a constitution", "It had joined India"],
    answer: "C",
    explanation: ""
  },
  {
    id: 189, topic: 4, srcNo: "42",
    q: "Who challenged the dissolution of the Assembly in court?",
    options: ["Liaquat Ali Khan", "Muhammad Ali Bogra", "Maulvi Tamizuddin", "Ayub Khan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 190, topic: 4, srcNo: "43",
    q: "Which court first upheld the Governor-General's action?",
    options: ["Supreme Court of India", "Sindh High Court", "Federal Court of Pakistan", "Lahore High Court"],
    answer: "C",
    explanation: ""
  },
  {
    id: 191, topic: 4, srcNo: "44",
    q: "Who was the Chief Justice of the Federal Court during the case?",
    options: ["A. R. Cornelius", "Hamoodur Rahman", "Muhammad Munir", "Iftikhar Muhammad Chaudhry"],
    answer: "C",
    explanation: ""
  },
  {
    id: 192, topic: 4, srcNo: "46",
    q: "In which year was the second Constituent Assembly formed?",
    options: ["1950", "1953", "1955", "1958"],
    answer: "C",
    explanation: ""
  },
  {
    id: 193, topic: 4, srcNo: "47",
    q: "What was the main task of the second Constituent Assembly?",
    options: ["To announce the 3rd June Plan", "To divide British India", "To complete Pakistan's first constitution", "To introduce provincial autonomy in British India"],
    answer: "C",
    explanation: ""
  },
  {
    id: 194, topic: 4, srcNo: "48",
    q: "On which date was Pakistan's first Constitution passed?",
    options: ["23 March 1940", "14 August 1947", "29 February 1956", "14 August 1973"],
    answer: "C",
    explanation: ""
  },
  {
    id: 195, topic: 4, srcNo: "49",
    q: "Which document provided the basic principles for Pakistan's constitution-making process?",
    options: ["Lahore Resolution", "3rd June Plan", "Objectives Resolution", "Indian Independence Act"],
    answer: "C",
    explanation: ""
  },
  {
    id: 196, topic: 5, srcNo: "1",
    q: "In which year was Pakistan's first Constitution passed?",
    options: ["1949", "1952", "1956", "1962"],
    answer: "C",
    explanation: ""
  },
  {
    id: 197, topic: 5, srcNo: "3",
    q: "On which date did the 1956 Constitution come into force?",
    options: ["14 August 1947", "29 February 1956", "23 March 1956", "7 October 1958"],
    answer: "C",
    explanation: ""
  },
  {
    id: 198, topic: 5, srcNo: "4",
    q: "What name did Pakistan adopt under the 1956 Constitution?",
    options: ["Dominion of Pakistan", "Republic of Pakistan", "Islamic Republic of Pakistan", "United Republic of Pakistan"],
    answer: null,
    flag: "More than one option is marked (bold) as correct in the answer key: B and C.",
    keyMarked: "B & C",
    explanation: ""
  },
  {
    id: 199, topic: 5, srcNo: "5",
    q: "Who became the first President under the 1956 Constitution?",
    options: ["Ayub Khan", "Muhammad Ali Jinnah", "Iskander Mirza", "Liaquat Ali Khan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 200, topic: 5, srcNo: "6",
    q: "Which system of government was introduced by the 1956 Constitution?",
    options: ["Presidential system", "Military system", "Parliamentary system", "Monarchy"],
    answer: "C",
    explanation: ""
  },
  {
    id: 201, topic: 5, srcNo: "7",
    q: "Who was the head of state under the 1956 Constitution?",
    options: ["Prime Minister", "Chief Justice", "President", "Governor-General"],
    answer: "C",
    explanation: ""
  },
  {
    id: 202, topic: 5, srcNo: "8",
    q: "Who was the head of government under the 1956 Constitution?",
    options: ["President", "Governor", "Prime Minister", "Chief Justice"],
    answer: "C",
    explanation: ""
  },
  {
    id: 203, topic: 5, srcNo: "9",
    q: "To whom was the Cabinet responsible under the 1956 Constitution?",
    options: ["President alone", "Supreme Court", "National Assembly", "Provincial Governors"],
    answer: "C",
    explanation: ""
  },
  {
    id: 204, topic: 5, srcNo: "10",
    q: "What type of legislature was established under the 1956 Constitution?",
    options: ["Bicameral", "Tricameral", "Unicameral", "No legislature"],
    answer: "C",
    explanation: ""
  },
  {
    id: 205, topic: 5, srcNo: "11",
    q: "What does unicameral legislature mean?",
    options: ["A legislature with two houses", "A legislature with three houses", "A legislature with one house", "A legislature without elected members"],
    answer: "C",
    explanation: ""
  },
  {
    id: 206, topic: 5, srcNo: "12",
    q: "What was the name of the central legislature?",
    options: ["Senate", "Federal Assembly", "National Assembly", "Council of State"],
    answer: "C",
    explanation: ""
  },
  {
    id: 207, topic: 5, srcNo: "13",
    q: "How many seats were provided in the National Assembly?",
    options: ["150", "200", "300", "350"],
    answer: "C",
    explanation: ""
  },
  {
    id: 208, topic: 5, srcNo: "14",
    q: "How were the National Assembly seats divided between East and West Pakistan?",
    options: ["165 and 135", "200 and 100", "150 and 150", "100 and 200"],
    answer: "C",
    explanation: ""
  },
  {
    id: 209, topic: 5, srcNo: "15",
    q: "Why were equal seats given to East and West Pakistan?",
    options: ["To give East Pakistan complete control", "To give West Pakistan complete control", "To give both wings equal representation", "To end the federal system"],
    answer: "C",
    explanation: ""
  },
  {
    id: 210, topic: 5, srcNo: "16",
    q: "What was the normal term of the National Assembly?",
    options: ["Three years", "Four years", "Five years", "Six years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 211, topic: 5, srcNo: "17",
    q: "What was the minimum voting age under the 1956 Constitution?",
    options: ["18 years", "20 years", "21 years", "25 years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 212, topic: 5, srcNo: "18",
    q: "What was the state religion under the 1956 Constitution?",
    options: ["Christianity", "Hinduism", "Islam", "Buddhism"],
    answer: "C",
    explanation: ""
  },
  {
    id: 213, topic: 5, srcNo: "19",
    q: "Which two languages were recognised as national languages?",
    options: ["Urdu and English", "Urdu and Sindhi", "Urdu and Bengali", "Bengali and Punjabi"],
    answer: "C",
    explanation: ""
  },
  {
    id: 214, topic: 5, srcNo: "20",
    q: "Which language was recognised as the national language along with Urdu?",
    options: ["Persian", "Punjabi", "Bengali", "Arabic"],
    answer: "C",
    explanation: ""
  },
  {
    id: 215, topic: 5, srcNo: "21",
    q: "What type of state was Pakistan under the 1956 Constitution?",
    options: ["Secular state", "Communist state", "Islamic Republic", "Monarchy"],
    answer: "C",
    explanation: ""
  },
  {
    id: 216, topic: 5, srcNo: "22",
    q: "Who could become President under the 1956 Constitution?",
    options: ["Any foreign citizen", "Any non-Muslim citizen", "A Muslim citizen", "Only a provincial Governor"],
    answer: "C",
    explanation: ""
  },
  {
    id: 217, topic: 5, srcNo: "23",
    q: "What was the minimum age required to become President?",
    options: ["30 years", "35 years", "40 years", "45 years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 218, topic: 5, srcNo: "24",
    q: "Who elected the President under the 1956 Constitution?",
    options: ["Direct public vote", "British Parliament", "An electoral college", "Supreme Court"],
    answer: "C",
    explanation: ""
  },
  {
    id: 219, topic: 5, srcNo: "25",
    q: "What was the main duty of the Prime Minister?",
    options: ["To act as the head of state", "To lead the Supreme Court", "To lead the government", "To appoint the British Viceroy"],
    answer: "C",
    explanation: ""
  },
  {
    id: 220, topic: 5, srcNo: "26",
    q: "Which institution had the power to make federal laws?",
    options: ["Supreme Court", "Provincial High Court", "National Assembly", "Election Commission"],
    answer: "C",
    explanation: ""
  },
  {
    id: 221, topic: 5, srcNo: "27",
    q: "What was the main role of the Supreme Court?",
    options: ["Conducting elections", "Making the national budget", "Interpreting the Constitution and deciding legal cases", "Appointing the Prime Minister directly"],
    answer: "C",
    explanation: ""
  },
  {
    id: 222, topic: 5, srcNo: "28",
    q: "Did the 1956 Constitution provide for provincial legislatures?",
    options: ["No", "Yes", "Only for East Pakistan", "Only for West Pakistan"],
    answer: "B",
    explanation: ""
  },
  {
    id: 223, topic: 5, srcNo: "29",
    q: "Which system was used to divide government powers between the centre and provinces?",
    options: ["Military system", "Unitary system", "Federal system", "Monarchy"],
    answer: "C",
    explanation: ""
  },
  {
    id: 224, topic: 5, srcNo: "30",
    q: "Who had the power to amend the Constitution?",
    options: ["President alone", "Prime Minister alone", "National Assembly through a special procedure", "Provincial Governors alone"],
    answer: "C",
    explanation: ""
  },
  {
    id: 225, topic: 5, srcNo: "31",
    q: "Which of the following was a major feature of the 1956 Constitution?",
    options: ["Presidential government", "Two houses in Parliament", "Parliamentary government", "Military government"],
    answer: "C",
    explanation: ""
  },
  {
    id: 226, topic: 5, srcNo: "32",
    q: "Which institution was responsible for making laws for the whole country?",
    options: ["Provincial Assembly", "District Council", "National Assembly", "Local government"],
    answer: "C",
    explanation: ""
  },
  {
    id: 227, topic: 5, srcNo: "33",
    q: "Who was the President when the 1956 Constitution was introduced?",
    options: ["Ayub Khan", "Yahya Khan", "Iskander Mirza", "Zulfikar Ali Bhutto"],
    answer: "C",
    explanation: ""
  },
  {
    id: 228, topic: 5, srcNo: "34",
    q: "Who abrogated the 1956 Constitution?",
    options: ["Muhammad Ali Jinnah", "Liaquat Ali Khan", "Iskander Mirza", "Zulfikar Ali Bhutto"],
    answer: "C",
    explanation: ""
  },
  {
    id: 229, topic: 5, srcNo: "35",
    q: "On which date was the 1956 Constitution abrogated?",
    options: ["23 March 1956", "14 August 1957", "7 October 1958", "25 March 1969"],
    answer: "C",
    explanation: ""
  },
  {
    id: 230, topic: 5, srcNo: "36",
    q: "What happened to the National Assembly after the Constitution was abrogated?",
    options: ["It became the Senate", "It continued working normally", "It was dissolved", "It became the Supreme Court"],
    answer: "C",
    explanation: ""
  },
  {
    id: 231, topic: 5, srcNo: "37",
    q: "Who was appointed Chief Martial Law Administrator in 1958?",
    options: ["Iskander Mirza", "Zulfikar Ali Bhutto", "General Ayub Khan", "General Yahya Khan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 232, topic: 5, srcNo: "38",
    q: "Who took power after the imposition of martial law in 1958?",
    options: ["Liaquat Ali Khan", "Khawaja Nazimuddin", "General Ayub Khan", "Muhammad Ali Bogra"],
    answer: "C",
    explanation: ""
  },
  {
    id: 233, topic: 5, srcNo: "39",
    q: "What happened to political parties after martial law in 1958?",
    options: ["They were given more power", "They formed a new Parliament", "They were banned", "They became part of the Supreme Court"],
    answer: "C",
    explanation: ""
  },
  {
    id: 234, topic: 5, srcNo: "40",
    q: "For approximately how long did the 1956 Constitution remain in force?",
    options: ["Six months", "One year", "About two and a half years", "Ten years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 235, topic: 5, srcNo: "41",
    q: "Which political system did the 1956 Constitution establish?",
    options: ["Presidential", "Military", "Parliamentary", "Absolute monarchy"],
    answer: "C",
    explanation: ""
  },
  {
    id: 236, topic: 5, srcNo: "42",
    q: "Which office was the head of state under the Constitution?",
    options: ["Prime Minister", "Governor-General", "President", "Speaker"],
    answer: "C",
    explanation: ""
  },
  {
    id: 237, topic: 5, srcNo: "44",
    q: "Which date is celebrated as Pakistan Day and is also linked with the 1956 Constitution?",
    options: ["14 August", "6 September", "23 March", "25 December"],
    answer: "C",
    explanation: ""
  },
  {
    id: 238, topic: 5, srcNo: "48",
    q: "What was the main achievement of the 1956 Constitution?",
    options: ["It created Pakistan", "It ended all political problems", "It gave Pakistan its first written constitution", "It introduced the 18th Amendment"],
    answer: "C",
    explanation: ""
  },
  {
    id: 239, topic: 5, srcNo: "49",
    q: "Who was the first President of Pakistan under the 1956 Constitution?",
    options: ["Ayub Khan", "Yahya Khan", "Iskander Mirza", "Zulfikar Ali Bhutto"],
    answer: "C",
    explanation: ""
  },
  {
    id: 240, topic: 5, srcNo: "50",
    q: "What major political change took place in Pakistan in October 1958?",
    options: ["The 1973 Constitution was passed", "The 18th Amendment was introduced", "Martial law was imposed and the Constitution was abrogated", "Pakistan became independent"],
    answer: "C",
    explanation: ""
  },
  {
    id: 241, topic: 6, srcNo: "1",
    q: "On which date was the 1973 Constitution passed by the National Assembly?",
    options: ["23 March 1956", "14 August 1947", "10 April 1973", "19 April 2010"],
    answer: "C",
    explanation: ""
  },
  {
    id: 242, topic: 6, srcNo: "3",
    q: "On which date did the 1973 Constitution come into force?",
    options: ["10 April 1973", "12 April 1973", "14 August 1973", "23 March 1973"],
    answer: "C",
    explanation: ""
  },
  {
    id: 243, topic: 6, srcNo: "5",
    q: "Who was the President when the Constitution was passed?",
    options: ["Iskander Mirza", "Ayub Khan", "Zulfikar Ali Bhutto", "General Yahya Khan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 244, topic: 6, srcNo: "6",
    q: "Which system of government was established by the 1973 Constitution?",
    options: ["Presidential system", "Military system", "Parliamentary system", "Monarchy"],
    answer: "C",
    explanation: ""
  },
  {
    id: 245, topic: 6, srcNo: "7",
    q: "Who is the head of state under the 1973 Constitution?",
    options: ["Prime Minister", "Chief Justice", "President", "Speaker"],
    answer: "C",
    explanation: ""
  },
  {
    id: 246, topic: 6, srcNo: "8",
    q: "Who is the head of government under the 1973 Constitution?",
    options: ["President", "Governor", "Prime Minister", "Chief Justice"],
    answer: "C",
    explanation: ""
  },
  {
    id: 247, topic: 6, srcNo: "9",
    q: "To whom is the federal Cabinet responsible?",
    options: ["President alone", "Supreme Court", "National Assembly", "Election Commission"],
    answer: "C",
    explanation: ""
  },
  {
    id: 248, topic: 6, srcNo: "10",
    q: "What type of Parliament does Pakistan have under the 1973 Constitution?",
    options: ["Unicameral", "Tricameral", "Bicameral", "No Parliament"],
    answer: "C",
    explanation: ""
  },
  {
    id: 249, topic: 6, srcNo: "11",
    q: "What are the two houses of Parliament?",
    options: ["Council of State and Federal Assembly", "House of Commons and Senate", "National Assembly and Senate", "National Assembly and Supreme Court"],
    answer: "C",
    explanation: ""
  },
  {
    id: 250, topic: 6, srcNo: "12",
    q: "Which house represents the people mainly on the basis of population?",
    options: ["Senate", "Supreme Court", "National Assembly", "Council of Common Interests"],
    answer: "C",
    explanation: ""
  },
  {
    id: 251, topic: 6, srcNo: "13",
    q: "Which house provides equal representation to the provinces?",
    options: ["National Assembly", "Provincial Assembly", "Senate", "Cabinet"],
    answer: "C",
    explanation: ""
  },
  {
    id: 252, topic: 6, srcNo: "14",
    q: "What is the normal term of the National Assembly?",
    options: ["Three years", "Four years", "Five years", "Six years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 253, topic: 6, srcNo: "15",
    q: "What is the term of a Senator?",
    options: ["Three years", "Four years", "Six years", "Seven years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 254, topic: 6, srcNo: "16",
    q: "After how many years are half of the Senators replaced?",
    options: ["One year", "Two years", "Three years", "Five years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 255, topic: 6, srcNo: "17",
    q: "What is the official name of Pakistan under the Constitution?",
    options: ["Republic of Pakistan", "Federal Republic of Pakistan", "Islamic Republic of Pakistan", "Dominion of Pakistan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 256, topic: 6, srcNo: "18",
    q: "Which religion is declared the state religion?",
    options: ["Christianity", "Hinduism", "Islam", "Buddhism"],
    answer: "C",
    explanation: ""
  },
  {
    id: 257, topic: 6, srcNo: "21",
    q: "Which article deals with equality of citizens?",
    options: ["Article 2", "Article 9", "Article 25", "Article 160"],
    answer: "C",
    explanation: ""
  },
  {
    id: 258, topic: 6, srcNo: "22",
    q: "Which article protects freedom of speech, subject to law?",
    options: ["Article 9", "Article 10", "Article 19", "Article 25A"],
    answer: "C",
    explanation: ""
  },
  {
    id: 259, topic: 6, srcNo: "24",
    q: "Which article provides the right to education?",
    options: ["Article 19", "Article 20", "Article 25", "Article 25A"],
    answer: "D",
    explanation: ""
  },
  {
    id: 260, topic: 6, srcNo: "25",
    q: "Which age group is covered by the right to free and compulsory education under Article 25A?",
    options: ["3 to 10 years", "10 to 18 years", "5 to 16 years", "18 to 25 years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 261, topic: 6, srcNo: "27",
    q: "What is the national language of Pakistan under the Constitution?",
    options: ["English", "Sindhi", "Punjabi", "Urdu"],
    answer: "D",
    explanation: ""
  },
  {
    id: 262, topic: 6, srcNo: "29",
    q: "Who is the constitutional head of a province?",
    options: ["Chief Minister", "Speaker", "Governor", "Chief Secretary"],
    answer: "C",
    explanation: ""
  },
  {
    id: 263, topic: 6, srcNo: "30",
    q: "Who leads the provincial government?",
    options: ["President", "Governor", "Chief Minister", "Prime Minister"],
    answer: "C",
    explanation: ""
  },
  {
    id: 264, topic: 6, srcNo: "31",
    q: "To whom is a provincial Cabinet responsible?",
    options: ["National Assembly", "Senate", "Provincial Assembly", "Supreme Court"],
    answer: "C",
    explanation: ""
  },
  {
    id: 265, topic: 6, srcNo: "32",
    q: "What is the highest court in Pakistan?",
    options: ["High Court", "Federal Shariat Court", "Supreme Court of Pakistan", "District Court"],
    answer: "C",
    explanation: ""
  },
  {
    id: 266, topic: 6, srcNo: "33",
    q: "Who elects the Prime Minister?",
    options: ["Senate alone", "President alone", "National Assembly", "Supreme Court"],
    answer: "C",
    explanation: ""
  },
  {
    id: 267, topic: 6, srcNo: "34",
    q: "Who elects the President?",
    options: ["Only the National Assembly", "Only the Senate", "An electoral college of Parliament and provincial assemblies", "Only the provincial Governors"],
    answer: "C",
    explanation: ""
  },
  {
    id: 268, topic: 6, srcNo: "35",
    q: "What is the minimum age to become President?",
    options: ["25 years", "35 years", "45 years", "50 years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 269, topic: 6, srcNo: "36",
    q: "What is the minimum age to become a member of the National Assembly?",
    options: ["18 years", "21 years", "25 years", "30 years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 270, topic: 6, srcNo: "37",
    q: "What majority is generally required to amend the Constitution?",
    options: ["Simple majority", "One-third majority", "Two-thirds majority", "Majority of the provincial Governors"],
    answer: "C",
    explanation: ""
  },
  {
    id: 271, topic: 6, srcNo: "38",
    q: "Which institution deals with matters shared by the federation and provinces?",
    options: ["Election Commission", "Supreme Court", "Council of Common Interests", "Federal Public Service Commission"],
    answer: "C",
    explanation: ""
  },
  {
    id: 272, topic: 6, srcNo: "40",
    q: "Which institution recommends the distribution of financial resources between the federation and provinces?",
    options: ["Election Commission", "Supreme Court", "National Finance Commission", "Council of Islamic Ideology"],
    answer: "C",
    explanation: ""
  },
  {
    id: 273, topic: 6, srcNo: "42",
    q: "What is the main role of the Election Commission?",
    options: ["Make laws", "Appoint judges", "Organise and conduct elections", "Prepare the national budget"],
    answer: "C",
    explanation: ""
  },
  {
    id: 274, topic: 6, srcNo: "44",
    q: "What is the main purpose of the Senate?",
    options: ["To appoint the Prime Minister", "To control the Supreme Court", "To protect the small provinces", "To manage local police"],
    answer: "C",
    explanation: ""
  },
  {
    id: 275, topic: 6, srcNo: "47",
    q: "What is the constitutional process for removing a Prime Minister through a vote of no confidence?",
    options: ["Decision by the President alone", "Decision by the Supreme Court alone", "A vote in the National Assembly", "A vote in the Senate alone"],
    answer: "C",
    explanation: ""
  },
  {
    id: 276, topic: 6, srcNo: "49",
    q: "Which institution interprets the Constitution at the highest judicial level?",
    options: ["National Assembly", "Senate", "Supreme Court", "Election Commission"],
    answer: "C",
    explanation: ""
  },
  {
    id: 277, topic: 7, srcNo: "1",
    q: "In which year was the 18th Amendment passed?",
    options: ["2008", "2009", "2010", "2013"],
    answer: "C",
    explanation: ""
  },
  {
    id: 278, topic: 7, srcNo: "3",
    q: "Who was the President when the 18th Amendment was signed?",
    options: ["Pervez Musharraf", "Mamnoon Hussain", "Asif Ali Zardari", "Arif Alvi"],
    answer: "C",
    explanation: ""
  },
  {
    id: 279, topic: 7, srcNo: "4",
    q: "Which political party led the federal government when the 18th Amendment was passed?",
    options: ["Pakistan Muslim League-N", "Pakistan Muslim League-Q", "Pakistan Peoples Party", "Pakistan Tehreek-e-Insaf"],
    answer: "C",
    explanation: ""
  },
  {
    id: 280, topic: 7, srcNo: "5",
    q: "Who chaired the Parliamentary Committee on Constitutional Reforms?",
    options: ["Bilawal Bhutto Zardari", "Aitzaz Ahsan", "Raza Rabbani", "Yousaf Raza Gillani"],
    answer: "C",
    explanation: ""
  },
  {
    id: 281, topic: 7, srcNo: "6",
    q: "What was a major purpose of the 18th Amendment?",
    options: ["To introduce military rule", "To end provincial governments", "To increase provincial autonomy", "To abolish Parliament"],
    answer: "C",
    explanation: ""
  },
  {
    id: 282, topic: 7, srcNo: "7",
    q: "Which office lost many of its powers under the 18th Amendment?",
    options: ["Prime Minister", "Chief Minister", "President", "Speaker of the National Assembly"],
    answer: "C",
    explanation: ""
  },
  {
    id: 283, topic: 7, srcNo: "8",
    q: "Which office became stronger under the 18th Amendment?",
    options: ["Governor", "President", "Prime Minister", "Chief Justice"],
    answer: "C",
    explanation: ""
  },
  {
    id: 284, topic: 7, srcNo: "9",
    q: "What happened to the Concurrent Legislative List under the 18th Amendment?",
    options: ["It was increased", "It was renamed", "It was abolished", "It was transferred to the Senate"],
    answer: "C",
    explanation: ""
  },
  {
    id: 285, topic: 7, srcNo: "10",
    q: "How many subjects were included in the Concurrent Legislative List before its abolition?",
    options: ["25", "35", "47", "60"],
    answer: "C",
    explanation: ""
  },
  {
    id: 286, topic: 7, srcNo: "11",
    q: "What was the main result of abolishing the Concurrent Legislative List?",
    options: ["All powers went to the President", "All powers went to the Senate", "Many subjects were transferred to the provinces", "Provincial governments were abolished"],
    answer: "C",
    explanation: ""
  },
  {
    id: 287, topic: 7, srcNo: "12",
    q: "Which level of government gained more responsibility for education?",
    options: ["Federal government", "Local police", "Provincial governments", "Supreme Court"],
    answer: "C",
    explanation: ""
  },
  {
    id: 288, topic: 7, srcNo: "13",
    q: "Which level of government gained more responsibility for health?",
    options: ["Federal government only", "President's office", "Provincial governments", "Election Commission"],
    answer: "C",
    explanation: ""
  },
  {
    id: 289, topic: 7, srcNo: "14",
    q: "Which institution was strengthened to deal with federal-provincial matters?",
    options: ["Election Commission", "Supreme Court", "Council of Common Interests", "Federal Public Service Commission"],
    answer: "C",
    explanation: ""
  },
  {
    id: 290, topic: 7, srcNo: "15",
    q: "Who chairs the Council of Common Interests?",
    options: ["President", "Chief Justice", "Prime Minister", "Speaker of the National Assembly"],
    answer: "C",
    explanation: ""
  },
  {
    id: 291, topic: 7, srcNo: "16",
    q: "How often must the Council of Common Interests meet under the amended constitutional rule?",
    options: ["Once a year", "Once every six months", "At least once every 90 days", "Once every five years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 292, topic: 7, srcNo: "17",
    q: "Which province was renamed under the 18th Amendment?",
    options: ["Punjab", "Sindh", "Balochistan", "North-West Frontier Province"],
    answer: "D",
    explanation: ""
  },
  {
    id: 293, topic: 7, srcNo: "18",
    q: "What is the new name of the former NWFP?",
    options: ["Northern Punjab", "West Pakistan", "Khyber Pakhtunkhwa", "Hazara Province"],
    answer: "C",
    explanation: ""
  },
  {
    id: 294, topic: 7, srcNo: "20",
    q: "Which constitutional article was amended to remove the President's power to dissolve the National Assembly under Article 58(2)(b)?",
    options: ["Article 19", "Article 25", "Article 58 (2)(b)", "Article 160"],
    answer: "C",
    explanation: ""
  },
  {
    id: 295, topic: 7, srcNo: "21",
    q: "What happened to the President's unilateral power to dissolve the National Assembly under Article 58(2)(b)?",
    options: ["It was increased", "It was transferred to the Senate", "It was removed", "It was transferred to provincial Governors"],
    answer: "C",
    explanation: ""
  },
  {
    id: 296, topic: 7, srcNo: "22",
    q: "Which article was added to provide the right to education?",
    options: ["Article 19A", "Article 10A", "Article 25A", "Article 140A"],
    answer: "C",
    explanation: ""
  },
  {
    id: 297, topic: 7, srcNo: "28",
    q: "What was the main purpose of giving more powers to provinces?",
    options: ["To end the federation", "To increase military control", "To allow provinces to manage more of their own affairs", "To remove provincial assemblies"],
    answer: "C",
    explanation: ""
  },
  {
    id: 298, topic: 7, srcNo: "29",
    q: "Did the 18th Amendment abolish the Senate?",
    options: ["Yes", "No", "Only in 2010", "Only for one year"],
    answer: "B",
    explanation: ""
  },
  {
    id: 299, topic: 7, srcNo: "30",
    q: "Did the 18th Amendment abolish the National Assembly?",
    options: ["Yes", "No", "Only during elections", "Only in the provinces"],
    answer: "B",
    explanation: ""
  },
  {
    id: 300, topic: 7, srcNo: "31",
    q: "What is meant by provincial autonomy?",
    options: ["Provinces become separate countries", "Provinces leave the federation", "Provinces receive greater powers to manage their own affairs", "Provinces have no central government"],
    answer: "C",
    explanation: ""
  },
  {
    id: 301, topic: 7, srcNo: "38",
    q: "Who was responsible to the appointment process for superior court judges?",
    options: ["It was given completely to the President", "It was given to provincial Governors", "Judicial Commission", "Judges became directly elected"],
    answer: "C",
    explanation: ""
  },
  {
    id: 302, topic: 7, srcNo: "40",
    q: "Which constitutional system did the 18th Amendment aim to strengthen?",
    options: ["Presidential system", "Military system", "Parliamentary system", "Monarchy"],
    answer: "C",
    explanation: ""
  },
  {
    id: 303, topic: 7, srcNo: "43",
    q: "What was the main purpose of changing the name of NWFP?",
    options: ["To divide the province", "To create a new country", "To give the province a new name based on its regional identity", "To transfer it to Punjab"],
    answer: "C",
    explanation: ""
  },
  {
    id: 304, topic: 7, srcNo: "44",
    q: "Which institution is responsible for organising elections under the Constitution?",
    options: ["Council of Common Interests", "National Finance Commission", "Election Commission of Pakistan", "Council of Islamic Ideology"],
    answer: "C",
    explanation: ""
  },
  {
    id: 305, topic: 7, srcNo: "47",
    q: "What was the role of the Parliamentary Committee on Constitutional Reforms?",
    options: ["To conduct general elections", "To appoint the Prime Minister", "To prepare recommendations for constitutional changes", "To establish military rule"],
    answer: "C",
    explanation: ""
  },
  {
    id: 306, topic: 7, srcNo: "49",
    q: "What was the overall effect of the 18th Amendment on the federal system?",
    options: ["It ended federalism", "It made Pakistan a unitary state", "It strengthened provincial autonomy within the federation", "It abolished provincial assemblies"],
    answer: "C",
    explanation: ""
  },
  {
    id: 307, topic: 7, srcNo: "50",
    q: "Why is the 18th Amendment important in Pakistan's constitutional history?",
    options: ["It created Pakistan", "It introduced the first Constitution", "It strengthened parliamentary democracy and provincial autonomy", "It ended the Constitution of 1973"],
    answer: "C",
    explanation: ""
  },
];

/* =====================================================================
   APP LOGIC
   ===================================================================== */
'use strict';

const LETTERS = ['A', 'B', 'C', 'D'];
const SESSION_KEY = 'icpMcq.session.v1';
const COUNT_KEY = 'icpMcq.prefs.v1';

/* ---------- Helpers ---------- */
const $ = (id) => document.getElementById(id);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function randomInt(max) {
  // Unbiased random integer in [0, max)
  if (window.crypto && window.crypto.getRandomValues) {
    const buf = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / max) * max;
    let x;
    do { window.crypto.getRandomValues(buf); x = buf[0]; } while (x >= limit);
    return x % max;
  }
  return Math.floor(Math.random() * max);
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatPercent(p) {
  return (Math.round(p * 100) / 100).toString() + '%';
}

function letterIndex(letter) {
  return LETTERS.indexOf(letter);
}

function topicLabel(i) {
  return TOPICS[i] || '';
}

/* ---------- Question bank ---------- */
const BANK_BY_ID = new Map(QUESTION_BANK.map((q) => [q.id, q]));

function isUsable(q) {
  return !q.flag && q.answer && letterIndex(q.answer) !== -1 &&
    Array.isArray(q.options) && q.options.length === 4;
}

const USABLE = QUESTION_BANK.filter(isUsable);
const FLAGGED = QUESTION_BANK.filter((q) => !isUsable(q));

function poolFor(topic) {
  return topic === 'all' ? USABLE : USABLE.filter((q) => String(q.topic) === String(topic));
}

/* Pick `count` random questions (or all, if fewer are available) in random order */
function pickQuestions(count, topic) {
  const pool = poolFor(topic);
  return shuffle(pool).slice(0, Math.min(count, pool.length)).map((q) => q.id);
}

/* ---------- State ---------- */
let state = null;       // current test
let lastConfig = null;  // to support "Retake Test"
let lastWrongIds = [];  // to support "Practise My Mistakes"

function newState(ids, config) {
  return {
    ids: ids,
    answers: new Array(ids.length).fill(null), // index (0-3) chosen by user
    index: 0,
    config: config,
    finished: false,
    startedAt: Date.now()
  };
}

function currentQuestion() {
  return BANK_BY_ID.get(state.ids[state.index]);
}

function computeResult(s) {
  let correct = 0;
  let attempted = 0;
  s.ids.forEach((id, i) => {
    const q = BANK_BY_ID.get(id);
    if (s.answers[i] !== null) {
      attempted++;
      if (s.answers[i] === letterIndex(q.answer)) correct++;
    }
  });
  const total = s.ids.length;
  const wrong = attempted - correct;
  const percent = total ? (correct / total) * 100 : 0;
  return { total, attempted, correct, wrong, percent };
}

/* ---------- Persistence (resume an unfinished test) ---------- */
function saveSession() {
  try {
    if (state && !state.finished) localStorage.setItem(SESSION_KEY, JSON.stringify(state));
  } catch (e) { /* storage unavailable – ignore */ }
}
function clearSession() {
  try { localStorage.removeItem(SESSION_KEY); } catch (e) { /* ignore */ }
}
function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (!s || !Array.isArray(s.ids) || !s.ids.length || s.finished) return null;
    if (!s.ids.every((id) => BANK_BY_ID.has(id) && isUsable(BANK_BY_ID.get(id)))) return null;
    if (!Array.isArray(s.answers) || s.answers.length !== s.ids.length) return null;
    return s;
  } catch (e) { return null; }
}
function savePrefs(count, topic) {
  try { localStorage.setItem(COUNT_KEY, JSON.stringify({ count, topic })); } catch (e) { /* ignore */ }
}
function loadPrefs() {
  try { return JSON.parse(localStorage.getItem(COUNT_KEY)) || null; } catch (e) { return null; }
}

/* ---------- Screens ---------- */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  $(id).classList.add('active');
  $('quitBtn').classList.toggle('hidden', id !== 'quizScreen');
  window.scrollTo({ top: 0, behavior: 'auto' });
  updateHeaderHeight();
}

function toast(msg, ms) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.add('hidden'), ms || 3200);
}

let confirmHandler = null;
function confirmDialog(title, text, yesLabel, onYes) {
  $('confirmTitle').textContent = title;
  $('confirmText').textContent = text;
  $('confirmYes').textContent = yesLabel;
  confirmHandler = onYes;
  $('confirmModal').classList.remove('hidden');
  $('confirmNo').focus();
}
function closeConfirm() {
  $('confirmModal').classList.add('hidden');
  confirmHandler = null;
}

/* ---------- Start screen ---------- */
function getSelectedCount() {
  const checked = document.querySelector('input[name="count"]:checked');
  return checked ? parseInt(checked.value, 10) : 20;
}

function updateAvailableNote() {
  const topic = $('topicSelect').value;
  const available = poolFor(topic).length;
  const count = getSelectedCount();
  const note = $('availableNote');
  if (available < count) {
    note.textContent = `${available} questions available for this selection – all ${available} will be used.`;
  } else {
    note.textContent = `${available} questions available. ${count} will be picked at random.`;
  }
}

function renderFlagged() {
  if (!FLAGGED.length) return;
  $('flaggedBox').classList.remove('hidden');
  $('flaggedSummary').textContent =
    `${FLAGGED.length} question${FLAGGED.length > 1 ? 's' : ''} flagged (answer missing/unclear) – excluded from tests`;
  const list = $('flaggedList');
  list.innerHTML = '';
  FLAGGED.forEach((q) => {
    const item = el('div', 'flag-item');
    item.appendChild(el('div', 'topic-badge', topicLabel(q.topic) + ' – Q' + q.srcNo));
    item.appendChild(el('div', 'review-q', q.q));
    const ol = el('ol');
    (q.options || []).forEach((o, i) => ol.appendChild(el('li', null, LETTERS[i] + ') ' + o)));
    item.appendChild(ol);
    if (q.keyMarked) item.appendChild(el('div', 'hint', 'Answer key marks: ' + q.keyMarked));
    item.appendChild(el('div', 'flag-reason', '⚠ ' + (q.flag || 'Answer missing.')));
    list.appendChild(item);
  });
}

function initStartScreen() {
  $('bankCount').textContent = USABLE.length;
  $('topicCount').textContent = TOPICS.length;
  const sel = $('topicSelect');
  TOPICS.forEach((t, i) => {
    const n = poolFor(i).length;
    if (!n) return;
    const opt = el('option', null, `${t} (${n})`);
    opt.value = String(i);
    sel.appendChild(opt);
  });
  sel.options[0].textContent = `All topics (mixed) (${USABLE.length})`;

  const prefs = loadPrefs();
  if (prefs) {
    const r = document.querySelector(`input[name="count"][value="${prefs.count}"]`);
    if (r) r.checked = true;
    if ([...sel.options].some((o) => o.value === String(prefs.topic))) sel.value = String(prefs.topic);
  }
  updateAvailableNote();
  renderFlagged();
  refreshResumeBox();
}

function refreshResumeBox() {
  const saved = loadSession();
  const box = $('resumeBox');
  if (saved) {
    const answered = saved.answers.filter((a) => a !== null).length;
    $('resumeText').textContent = `Question ${Math.min(saved.index + 1, saved.ids.length)} of ${saved.ids.length} · ${answered} answered.`;
    box.classList.remove('hidden');
  } else {
    box.classList.add('hidden');
  }
}

/* ---------- Test flow ---------- */
function startTest(config) {
  let ids;
  if (config.type === 'custom') {
    ids = shuffle(config.ids);
  } else {
    ids = pickQuestions(config.count, config.topic);
  }
  if (!ids.length) {
    toast('No questions available for this selection.');
    return;
  }
  lastConfig = config;
  state = newState(ids, config);
  saveSession();
  showScreen('quizScreen');
  renderQuestion();
}

function renderQuestion() {
  const q = currentQuestion();
  const total = state.ids.length;
  const pos = state.index;

  $('qCounter').textContent = `Question ${pos + 1} of ${total}`;
  updateProgress();
  updateLiveScore();

  $('qTopic').textContent = topicLabel(q.topic);
  $('qText').textContent = q.q;

  const box = $('optionsBox');
  box.innerHTML = '';
  q.options.forEach((opt, i) => {
    const b = el('button', 'option');
    b.type = 'button';
    b.dataset.index = String(i);
    b.setAttribute('aria-label', `Option ${LETTERS[i]}: ${opt}`);
    b.appendChild(el('span', 'letter', LETTERS[i]));
    b.appendChild(el('span', 'opt-text', opt));
    b.appendChild(el('span', 'mark', ''));
    b.addEventListener('click', () => selectAnswer(i));
    box.appendChild(b);
  });

  $('feedback').classList.add('hidden');
  $('nextBtn').disabled = true;
  $('nextBtn').textContent = pos === total - 1 ? 'See Results ➜' : 'Next Question ➜';

  // restart entrance animation
  const card = $('questionCard');
  card.classList.remove('enter');
  void card.offsetWidth;
  card.classList.add('enter');

  // If this question was already answered (resumed session), show its feedback
  if (state.answers[pos] !== null) showFeedback(state.answers[pos], false);
}

function selectAnswer(choice) {
  if (!state || state.finished) return;
  const pos = state.index;
  if (state.answers[pos] !== null) return; // answer is locked
  state.answers[pos] = choice;
  saveSession();
  showFeedback(choice, true);
  updateLiveScore();
  updateProgress();
}

function showFeedback(choice, animate) {
  const q = currentQuestion();
  const correctIdx = letterIndex(q.answer);
  const isCorrect = choice === correctIdx;

  $('optionsBox').querySelectorAll('.option').forEach((b) => {
    const i = parseInt(b.dataset.index, 10);
    b.disabled = true;
    b.setAttribute('aria-disabled', 'true');
    const mark = b.querySelector('.mark');
    if (i === correctIdx) {
      b.classList.add('correct');
      if (animate) b.classList.add('reveal');
      mark.textContent = '✔';
    } else if (i === choice) {
      b.classList.add('wrong');
      if (!animate) b.style.animation = 'none';
      mark.textContent = '✖';
    } else {
      b.classList.add('dim');
    }
  });

  const fb = $('feedback');
  fb.classList.remove('hidden', 'is-correct', 'is-wrong');
  fb.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
  $('feedbackTitle').textContent = isCorrect ? '✔ CORRECT!' : '✖ WRONG!';
  $('feedbackAnswer').textContent = isCorrect
    ? `Well done. The correct answer is ${q.answer}) ${q.options[correctIdx]}`
    : `You chose ${LETTERS[choice]}) ${q.options[choice]}. The correct answer is ${q.answer}) ${q.options[correctIdx]}`;
  const ex = $('feedbackExplain');
  if (q.explanation && q.explanation.trim()) {
    ex.textContent = '💡 ' + q.explanation.trim();
    ex.classList.remove('hidden');
  } else {
    ex.classList.add('hidden');
  }

  $('nextBtn').disabled = false;
  if (animate) {
    // make sure feedback is visible on small screens
    setTimeout(() => fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }
}

function nextQuestion() {
  if (!state) return;
  if (state.answers[state.index] === null) return; // must answer first
  if (state.index < state.ids.length - 1) {
    state.index++;
    saveSession();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderQuestion();
  } else {
    finishTest();
  }
}

function updateProgress() {
  const total = state.ids.length;
  const answered = state.answers.filter((a) => a !== null).length;
  const pct = total ? (answered / total) * 100 : 0;
  $('progressBar').style.width = pct + '%';
  document.querySelector('.progress').setAttribute('aria-valuenow', String(Math.round(pct)));
}

function updateLiveScore() {
  const r = computeResult(state);
  $('liveCorrect').textContent = r.correct;
  $('liveWrong').textContent = r.wrong;
}

/* ---------- Results ---------- */
function performanceMessage(p) {
  if (p === 100) return '🏆 Perfect score! Outstanding – you have mastered this set.';
  if (p >= 90) return '🌟 Excellent! You are fully exam-ready.';
  if (p >= 75) return '👏 Very good! Just a few points to revise.';
  if (p >= 60) return '👍 Good effort! Review your mistakes to improve further.';
  if (p >= 50) return '🙂 Fair. You passed, but more practice is recommended.';
  if (p >= 33) return '📚 Needs improvement. Study the topics and try again.';
  return '💪 Keep practising! Go through the review below and retake the test.';
}

function finishTest() {
  state.finished = true;
  clearSession();
  const r = computeResult(state);

  $('resAttempted').textContent = r.attempted;
  $('resCorrect').textContent = r.correct;
  $('resWrong').textContent = r.wrong;
  $('resPercent').textContent = formatPercent(r.percent);
  $('resPercent2').textContent = formatPercent(r.percent);
  $('resScore').textContent = `${r.correct}/${r.total}`;
  $('resScore2').textContent = `${r.correct}/${r.total}`;
  $('resMessage').textContent = performanceMessage(r.percent);

  const ring = $('ringFg');
  const circ = 2 * Math.PI * 52;
  ring.style.strokeDasharray = String(circ);
  ring.style.strokeDashoffset = String(circ);
  ring.style.stroke = r.percent >= 75 ? 'var(--correct)' : r.percent >= 50 ? 'var(--primary)' : 'var(--wrong)';

  lastWrongIds = state.ids.filter((id, i) => state.answers[i] !== null &&
    state.answers[i] !== letterIndex(BANK_BY_ID.get(id).answer));
  $('mistakesBtn').classList.toggle('hidden', lastWrongIds.length === 0);

  renderReview();
  showScreen('resultScreen');
  requestAnimationFrame(() => requestAnimationFrame(() => {
    ring.style.strokeDashoffset = String(circ * (1 - r.percent / 100));
  }));
}

function buildReviewItem(q, pos, chosen) {
  const correctIdx = letterIndex(q.answer);
  const isCorrect = chosen === correctIdx;
  const item = el('div', 'review-item ' + (isCorrect ? 'r-correct' : 'r-wrong'));

  const head = el('div', 'review-head');
  head.appendChild(el('span', 'review-num', `Question ${pos + 1}`));
  head.appendChild(el('span', 'review-status', isCorrect ? '✔ Correct' : '✖ Wrong'));
  item.appendChild(head);
  item.appendChild(el('span', 'topic-badge', topicLabel(q.topic)));
  item.appendChild(el('div', 'review-q', q.q));

  const ul = el('ul', 'review-opts');
  q.options.forEach((opt, i) => {
    const li = el('li');
    li.appendChild(el('b', null, LETTERS[i] + ')'));
    li.appendChild(el('span', null, opt));
    if (i === correctIdx) {
      li.classList.add('ro-correct');
      li.appendChild(el('em', null, i === chosen ? '✔ Your answer' : '✔ Correct answer'));
    } else if (i === chosen) {
      li.classList.add('ro-wrong');
      li.appendChild(el('em', null, '✖ Your answer'));
    }
    ul.appendChild(li);
  });
  item.appendChild(ul);

  const sum = el('div', 'review-summary');
  if (!isCorrect) {
    sum.appendChild(el('div', 'ys', `Your answer: ${LETTERS[chosen]}) ${q.options[chosen]}`));
  }
  sum.appendChild(el('div', 'ca', `Correct answer: ${q.answer}) ${q.options[correctIdx]}`));
  item.appendChild(sum);

  if (q.explanation && q.explanation.trim()) {
    item.appendChild(el('div', 'review-explain', '💡 Explanation: ' + q.explanation.trim()));
  }
  return item;
}

function renderReview() {
  const wrongBox = $('reviewWrong');
  const allBox = $('reviewAll');
  wrongBox.innerHTML = '';
  allBox.innerHTML = '';
  let wrongCount = 0;
  const fragWrong = document.createDocumentFragment();
  const fragAll = document.createDocumentFragment();

  state.ids.forEach((id, pos) => {
    const q = BANK_BY_ID.get(id);
    const chosen = state.answers[pos];
    if (chosen === null) return;
    fragAll.appendChild(buildReviewItem(q, pos, chosen));
    if (chosen !== letterIndex(q.answer)) {
      wrongCount++;
      fragWrong.appendChild(buildReviewItem(q, pos, chosen));
    }
  });

  if (!wrongCount) {
    const empty = el('div', 'empty-state');
    empty.appendChild(el('div', 'big', '🎉'));
    empty.appendChild(el('p', null, 'No wrong answers – excellent work!'));
    wrongBox.appendChild(empty);
  } else {
    wrongBox.appendChild(fragWrong);
  }
  allBox.appendChild(fragAll);
  $('wrongCountTab').textContent = wrongCount;
  $('allCountTab').textContent = state.ids.length;
  setTab('wrong');
}

function setTab(which) {
  const wrong = which === 'wrong';
  $('tabWrong').classList.toggle('active', wrong);
  $('tabAll').classList.toggle('active', !wrong);
  $('tabWrong').setAttribute('aria-selected', String(wrong));
  $('tabAll').setAttribute('aria-selected', String(!wrong));
  $('reviewWrong').classList.toggle('hidden', !wrong);
  $('reviewAll').classList.toggle('hidden', wrong);
}

function goHome() {
  state = null;
  clearSession();
  refreshResumeBox();
  updateAvailableNote();
  showScreen('startScreen');
}

/* ---------- Header / PWA ---------- */
function updateHeaderHeight() {
  const h = document.querySelector('.app-header');
  if (h) document.documentElement.style.setProperty('--header-h', h.offsetHeight + 'px');
}

let deferredInstallPrompt = null;
function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}
function isIOS() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function initPWA() {
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => { /* ignore */ });
    });
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    $('installBtn').classList.remove('hidden');
    updateHeaderHeight();
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    $('installBtn').classList.add('hidden');
    toast('App installed! Open it from your home screen.');
  });
  if (isIOS() && !isStandalone()) $('installBtn').classList.remove('hidden');
  $('installBtn').addEventListener('click', async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      try { await deferredInstallPrompt.userChoice; } catch (e) { /* ignore */ }
      deferredInstallPrompt = null;
      $('installBtn').classList.add('hidden');
    } else if (isIOS()) {
      toast('On iPhone: tap the Share button ⬆ in Safari, then "Add to Home Screen".', 6000);
    } else {
      toast('Open the browser menu ⋮ and choose "Add to Home screen" / "Install app".', 6000);
    }
  });

  const updateOnline = () => $('offlineBadge').classList.toggle('hidden', navigator.onLine);
  window.addEventListener('online', updateOnline);
  window.addEventListener('offline', updateOnline);
  updateOnline();
}

/* ---------- Events ---------- */
function bindEvents() {
  $('setupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const count = getSelectedCount();
    const topic = $('topicSelect').value;
    savePrefs(count, topic);
    const begin = () => startTest({ type: 'random', count, topic });
    if (loadSession()) {
      confirmDialog('Start a new test?', 'Your unfinished test will be discarded.', 'Start new', begin);
    } else {
      begin();
    }
  });
  document.querySelectorAll('input[name="count"]').forEach((r) => r.addEventListener('change', updateAvailableNote));
  $('topicSelect').addEventListener('change', updateAvailableNote);

  $('resumeBtn').addEventListener('click', () => {
    const saved = loadSession();
    if (!saved) { refreshResumeBox(); return; }
    state = saved;
    lastConfig = saved.config || null;
    showScreen('quizScreen');
    renderQuestion();
  });
  $('discardBtn').addEventListener('click', () => { clearSession(); refreshResumeBox(); });

  $('nextBtn').addEventListener('click', nextQuestion);

  $('quitBtn').addEventListener('click', () => {
    confirmDialog('Restart test?', 'Your current progress will be lost and you will return to the start screen.',
      'Yes, restart', goHome);
  });
  $('restartBtn').addEventListener('click', goHome);
  $('retakeBtn').addEventListener('click', () => {
    if (lastConfig) startTest(lastConfig); else goHome();
  });
  $('mistakesBtn').addEventListener('click', () => {
    if (lastWrongIds.length) startTest({ type: 'custom', ids: lastWrongIds.slice() });
  });

  $('tabWrong').addEventListener('click', () => setTab('wrong'));
  $('tabAll').addEventListener('click', () => setTab('all'));

  $('confirmNo').addEventListener('click', closeConfirm);
  $('confirmYes').addEventListener('click', () => {
    const fn = confirmHandler;
    closeConfirm();
    if (fn) fn();
  });
  $('confirmModal').addEventListener('click', (e) => { if (e.target === $('confirmModal')) closeConfirm(); });

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (!$('confirmModal').classList.contains('hidden')) {
      if (e.key === 'Escape') closeConfirm();
      return;
    }
    if (!$('quizScreen').classList.contains('active') || !state) return;
    const k = e.key.toLowerCase();
    const map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
    if (k in map) {
      e.preventDefault();
      selectAnswer(map[k]);
    } else if ((k === 'enter' || k === 'arrowright') && !$('nextBtn').disabled) {
      e.preventDefault();
      nextQuestion();
    }
  });

  window.addEventListener('resize', updateHeaderHeight);
  window.addEventListener('orientationchange', () => setTimeout(updateHeaderHeight, 250));
}

/* ---------- Boot ---------- */
initStartScreen();
bindEvents();
initPWA();
updateHeaderHeight();
