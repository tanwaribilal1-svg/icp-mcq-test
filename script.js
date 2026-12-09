/* =====================================================================
   QUESTION BANK  -  Ideology and Constitution of Pakistan (ICP)
   Source: ICP_MCQs.docx  (correct answers taken from the bold options)
   Wording is copied verbatim; answer options are balanced-shuffled.
   answer: "A" | "B" | "C" | "D"   (null = not usable, see "flag")
   ===================================================================== */
const TOPICS = [
  "Topic 1: Government of India Act 1919 (Indian Councils Act 1919)",
  "Topic 2: Government of India Act 1935",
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
    options: ["Cripps Proposals", "Montagu–Chelmsford Reforms", "Morley–Minto Reforms", "Simon Reforms"],
    answer: "B",
    explanation: ""
  },
  {
    id: 2, topic: 0, srcNo: "2",
    q: "Edwin Montagu was the?",
    options: ["Governor of Bengal", "Viceroy of India", "Secretary of State for India", "Prime Minister of Britain"],
    answer: "C",
    explanation: ""
  },
  {
    id: 3, topic: 0, srcNo: "3",
    q: "Lord Chelmsford was the?",
    options: ["Secretary of State for India", "Leader of Congress", "Viceroy of India", "Governor of Punjab"],
    answer: "C",
    explanation: ""
  },
  {
    id: 4, topic: 0, srcNo: "4",
    q: "The Montagu Declaration was made in the year —",
    options: ["1917", "1935", "1919", "1909"],
    answer: "A",
    explanation: ""
  },
  {
    id: 5, topic: 0, srcNo: "5",
    q: "The Montagu Declaration promised —",
    options: ["The end of the Viceroy's post", "Slow and gradual growth of self-governing institutions", "A separate country for Muslims", "Immediate freedom for India"],
    answer: "B",
    explanation: ""
  },
  {
    id: 6, topic: 0, srcNo: "6",
    q: "The Act was passed by the British Parliament in —",
    options: ["1917", "1919", "1923", "1921"],
    answer: "B",
    explanation: ""
  },
  {
    id: 7, topic: 0, srcNo: "7",
    q: "The reforms of this Act started working in —",
    options: ["1930", "1925", "1919", "1921"],
    answer: "D",
    explanation: ""
  },
  {
    id: 8, topic: 0, srcNo: "8",
    q: "The main feature of the Act in the provinces was —",
    options: ["Dyarchy", "One Unit", "Federation", "Provincial autonomy"],
    answer: "A",
    explanation: ""
  },
  {
    id: 9, topic: 0, srcNo: "9",
    q: "The word \"Dyarchy\" means —",
    options: ["Rule by the army", "Rule by two authorities", "Rule by one person", "Rule by the people"],
    answer: "B",
    explanation: ""
  },
  {
    id: 10, topic: 0, srcNo: "10",
    q: "Under the Act, provincial subjects were divided into —",
    options: ["Central and Local", "Federal and Concurrent", "Open and Closed", "Reserved and Transferred"],
    answer: "D",
    explanation: ""
  },
  {
    id: 11, topic: 0, srcNo: "11",
    q: "Transferred subjects were run by —",
    options: ["The army", "The Governor with his Executive Council", "The Viceroy", "Indian ministers answerable to the Legislative Council"],
    answer: "D",
    explanation: ""
  },
  {
    id: 12, topic: 0, srcNo: "12",
    q: "Reserved subjects were run by —",
    options: ["Congress leaders", "Elected ministers", "The Governor with his Executive Council", "The Council of State"],
    answer: "C",
    explanation: ""
  },
  {
    id: 13, topic: 0, srcNo: "16",
    q: "At the Centre, the legislature became —",
    options: ["One-house", "Abolished", "Two-house (bicameral)", "Three-house"],
    answer: "C",
    explanation: ""
  },
  {
    id: 14, topic: 0, srcNo: "17",
    q: "The upper house at the Centre was called the —",
    options: ["Council of State", "Senate", "House of Lords", "Legislative Assembly"],
    answer: "A",
    explanation: ""
  },
  {
    id: 15, topic: 0, srcNo: "18",
    q: "The lower house at the Centre was called the —",
    options: ["Legislative Assembly", "Council of State", "House of Commons", "Federal Assembly"],
    answer: "A",
    explanation: ""
  },
  {
    id: 16, topic: 0, srcNo: "19",
    q: "The term of the Council of State was —",
    options: ["3 years", "5 years", "4 years", "6 years"],
    answer: "B",
    explanation: ""
  },
  {
    id: 17, topic: 0, srcNo: "20",
    q: "The term of the Legislative Assembly was —",
    options: ["4 years", "5 years", "2 years", "3 years"],
    answer: "D",
    explanation: ""
  },
  {
    id: 18, topic: 0, srcNo: "21",
    q: "The Council of State had about how many members?",
    options: ["145", "45", "60", "100"],
    answer: "C",
    explanation: ""
  },
  {
    id: 19, topic: 0, srcNo: "22",
    q: "The Legislative Assembly had about how many members?",
    options: ["145", "60", "100", "200"],
    answer: "A",
    explanation: ""
  },
  {
    id: 20, topic: 0, srcNo: "23",
    q: "Under the Act, the right to vote was given to —",
    options: ["A small number of people with property, tax or education", "Only women", "Only Muslims", "All adults"],
    answer: "A",
    explanation: ""
  },
  {
    id: 21, topic: 0, srcNo: "24",
    q: "Separate electorates for Muslims were —",
    options: ["Given for the first time", "Reduced", "Ended", "Continued"],
    answer: "D",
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
    options: ["Act of 1935", "Act of 1919", "Act of 1947", "Act of 1909"],
    answer: "D",
    explanation: ""
  },
  {
    id: 24, topic: 0, srcNo: "27",
    q: "The Lucknow Pact (1916) was an agreement between —",
    options: ["Congress and the Muslim League", "Muslim League and the Sikhs", "Congress and the British", "Muslim League and the Unionists"],
    answer: "A",
    explanation: ""
  },
  {
    id: 25, topic: 0, srcNo: "28",
    q: "The Governor-General's power over Bills was that he could —",
    options: ["Do nothing", "Only read them", "Only give advice", "Certify a Bill and use his veto"],
    answer: "D",
    explanation: ""
  },
  {
    id: 26, topic: 0, srcNo: "29",
    q: "Who kept the real power under this Act?",
    options: ["The Governor-General and the Governors", "The Legislative Assembly", "The ministers", "The voters"],
    answer: "A",
    explanation: ""
  },
  {
    id: 27, topic: 0, srcNo: "31",
    q: "The salary of the Secretary of State for India was now paid from —",
    options: ["Princely states", "Indian revenue", "British revenue", "Provincial funds"],
    answer: "C",
    explanation: ""
  },
  {
    id: 28, topic: 0, srcNo: "32",
    q: "The Act said a Commission should review the reforms after —",
    options: ["15 years", "20 years", "10 years", "5 years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 29, topic: 0, srcNo: "33",
    q: "The Commission that came later to review the reforms was the —",
    options: ["Cripps Mission", "Simon Commission", "Cabinet Mission", "Radcliffe Commission"],
    answer: "B",
    explanation: ""
  },
  {
    id: 30, topic: 0, srcNo: "34",
    q: "The Indian Councils Act of 1909 is also known as the —",
    options: ["Wavell Plan", "Morley–Minto Reforms", "Montagu–Chelmsford Reforms", "Cripps Plan"],
    answer: "B",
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
    options: ["Give freedom to the press", "Give votes to all", "Create the Council of State", "Arrest people without a trial"],
    answer: "D",
    explanation: ""
  },
  {
    id: 33, topic: 0, srcNo: "37",
    q: "The first Indian to become a Governor (1920) was —",
    options: ["Lord S. P. Sinha", "Motilal Nehru", "Muhammad Ali Jinnah", "Gokhale"],
    answer: "A",
    explanation: ""
  },
  {
    id: 34, topic: 0, srcNo: "38",
    q: "The Indian National Congress reacted to the reforms by —",
    options: ["Demanding Pakistan", "Calling them weak and starting the Non-Cooperation Movement", "Accepting them fully", "Passing the Lahore Resolution"],
    answer: "B",
    explanation: ""
  },
  {
    id: 35, topic: 0, srcNo: "39",
    q: "About the voting rights of women, the Act —",
    options: ["Gave it only to Europeans", "Allowed provinces to give women the vote", "Banned it", "Gave full vote at once"],
    answer: "B",
    explanation: ""
  },
  {
    id: 36, topic: 0, srcNo: "42",
    q: "The head of a province was the —",
    options: ["Governor", "Chief Minister", "Commissioner", "Premier"],
    answer: "A",
    explanation: ""
  },
  {
    id: 37, topic: 0, srcNo: "43",
    q: "In the provinces, the subject of finance was —",
    options: ["Local", "Concurrent", "Reserved", "Transferred"],
    answer: "C",
    explanation: ""
  },
  {
    id: 38, topic: 0, srcNo: "44",
    q: "The 1918 report on these reforms is known as the —",
    options: ["Nehru Report", "Simon Report", "Cabinet Mission Report", "Montagu–Chelmsford Report"],
    answer: "D",
    explanation: ""
  },
  {
    id: 39, topic: 0, srcNo: "45",
    q: "The idea of dyarchy was first suggested by —",
    options: ["Radcliffe", "Lionel Curtis", "Jinnah", "Gandhi"],
    answer: "B",
    explanation: ""
  },
  {
    id: 40, topic: 0, srcNo: "46",
    q: "Which thing did the Act NOT give to Indians?",
    options: ["A vote", "Ministers", "Full self-rule", "Legislatures"],
    answer: "C",
    explanation: ""
  },
  {
    id: 41, topic: 0, srcNo: "47",
    q: "In the central budget, some items were —",
    options: ["All voted by the Assembly", "Non-votable (the legislature could not vote on them)", "Not part of the budget", "Only for the provinces"],
    answer: "B",
    explanation: ""
  },
  {
    id: 42, topic: 0, srcNo: "48",
    q: "Which movement of Muslims was supported by Gandhi around 1919–1924?",
    options: ["Quit India Movement", "Swadeshi Movement", "Salt March", "Khilafat Movement"],
    answer: "D",
    explanation: ""
  },
  {
    id: 43, topic: 0, srcNo: "49",
    q: "The Indians who were given charge of Transferred subjects were called —",
    options: ["Premiers", "Ministers", "Viceroys", "Commissioners"],
    answer: "B",
    explanation: ""
  },
  {
    id: 44, topic: 1, srcNo: "1",
    q: "The Government of India Act was passed in —",
    options: ["1935", "1932", "1937", "1933"],
    answer: "A",
    explanation: ""
  },
  {
    id: 45, topic: 1, srcNo: "2",
    q: "The provincial part of the Act came into force on —",
    options: ["26 January 1950", "1 April 1937", "15 August 1947", "1 January 1936"],
    answer: "B",
    explanation: ""
  },
  {
    id: 46, topic: 1, srcNo: "3",
    q: "The Act was based on the reports of —",
    options: ["The Radcliffe Commission", "The Simon Commission and the Round Table Conferences", "The Cabinet Mission", "The Cripps Mission"],
    answer: "B",
    explanation: ""
  },
  {
    id: 47, topic: 1, srcNo: "4",
    q: "How many Round Table Conferences were held?",
    options: ["2", "5", "3", "4"],
    answer: "C",
    explanation: ""
  },
  {
    id: 48, topic: 1, srcNo: "6",
    q: "The main feature of the Act in the provinces was —",
    options: ["Federation", "Dyarchy", "Provincial autonomy", "One Unit"],
    answer: "C",
    explanation: ""
  },
  {
    id: 49, topic: 1, srcNo: "7",
    q: "The Act of 1935 ended dyarchy in the —",
    options: ["Centre", "Provinces", "Both Centre and provinces", "Princely states"],
    answer: "B",
    explanation: ""
  },
  {
    id: 50, topic: 1, srcNo: "8",
    q: "The Act of 1935 introduced dyarchy at the —",
    options: ["Villages", "Provinces", "Courts", "Centre"],
    answer: "D",
    explanation: ""
  },
  {
    id: 51, topic: 1, srcNo: "13",
    q: "The three lists of subjects in the Act of 1935 were —",
    options: ["Federal, Provincial and Concurrent", "Central, State and Local", "Reserved, Transferred and Local", "Open, Closed and Mixed"],
    answer: "A",
    explanation: ""
  },
  {
    id: 52, topic: 1, srcNo: "14",
    q: "The Federal Court was set up in —",
    options: ["Calcutta in 1920", "Karachi in 1947", "Lahore in 1935", "Delhi in 1937"],
    answer: "D",
    explanation: ""
  },
  {
    id: 53, topic: 1, srcNo: "16",
    q: "The Reserve Bank of India was established in —",
    options: ["1947", "1919", "1950", "1935"],
    answer: "D",
    explanation: ""
  },
  {
    id: 54, topic: 1, srcNo: "17",
    q: "Burma was separated from India in —",
    options: ["1947", "1937", "1919", "1935"],
    answer: "B",
    explanation: ""
  },
  {
    id: 55, topic: 1, srcNo: "18",
    q: "Sindh was separated from —",
    options: ["Punjab", "Bombay", "Balochistan", "NWFP"],
    answer: "B",
    explanation: ""
  },
  {
    id: 56, topic: 1, srcNo: "19",
    q: "Sindh became a separate province in —",
    options: ["1930", "1947", "1919", "1936"],
    answer: "D",
    explanation: ""
  },
  {
    id: 57, topic: 1, srcNo: "20",
    q: "Orissa was separated from —",
    options: ["Madras", "Bihar", "UP", "Bengal"],
    answer: "B",
    explanation: ""
  },
  {
    id: 58, topic: 1, srcNo: "21",
    q: "The Council of the Secretary of State for India was —",
    options: ["Ended and replaced by advisers", "Moved to Delhi", "Made bigger", "Given more power"],
    answer: "A",
    explanation: ""
  },
  {
    id: 59, topic: 1, srcNo: "25",
    q: "Under the Act of 1935, the right to vote was given to about —",
    options: ["100% of people", "50% of people", "1% of people", "10% of people"],
    answer: "D",
    explanation: ""
  },
  {
    id: 60, topic: 1, srcNo: "26",
    q: "The Communal Award (1932) was announced by —",
    options: ["Clement Attlee", "Lord Linlithgow", "Ramsay MacDonald", "Edwin Montagu"],
    answer: "C",
    explanation: ""
  },
  {
    id: 61, topic: 1, srcNo: "27",
    q: "The Poona Pact (1932) was between —",
    options: ["Gandhi and Ambedkar", "Jinnah and Gandhi", "Patel and Nehru", "Nehru and Jinnah"],
    answer: "A",
    explanation: ""
  },
  {
    id: 62, topic: 1, srcNo: "28",
    q: "The Governor's special powers in the Act were called —",
    options: ["Transferred powers", "Federation", "Dyarchy", "Safeguards (special responsibilities)"],
    answer: "D",
    explanation: ""
  },
  {
    id: 63, topic: 1, srcNo: "29",
    q: "Section 93 of the Act allowed —",
    options: ["The end of the Governor's post", "Federal elections", "Votes for women", "The Governor to take over the province's administration"],
    answer: "D",
    explanation: ""
  },
  {
    id: 64, topic: 1, srcNo: "30",
    q: "Who could change the Act?",
    options: ["The Federal Assembly", "The British Parliament only", "The Viceroy", "The provincial assemblies"],
    answer: "B",
    explanation: ""
  },
  {
    id: 65, topic: 1, srcNo: "31",
    q: "Under the Federation plan, defence and foreign affairs were to be run by the —",
    options: ["Ministers", "Governor-General", "The Council of State", "The Assembly"],
    answer: "B",
    explanation: ""
  },
  {
    id: 66, topic: 1, srcNo: "32",
    q: "Jinnah described the Act as —",
    options: ["Thoroughly rotten and totally unacceptable", "Perfect", "Excellent", "Partly good"],
    answer: "A",
    explanation: ""
  },
  {
    id: 67, topic: 1, srcNo: "33",
    q: "Nehru said the Act was like —",
    options: ["A golden key", "A bridge", "A lamp", "A machine with strong brakes but no engine"],
    answer: "D",
    explanation: ""
  },
  {
    id: 68, topic: 1, srcNo: "34",
    q: "After 1947, Pakistan used which law as its interim constitution?",
    options: ["Objectives Resolution", "Act of 1919", "1956 Constitution", "Government of India Act 1935"],
    answer: "D",
    explanation: ""
  },
  {
    id: 69, topic: 1, srcNo: "35",
    q: "Elections under the Act of 1935 were held in —",
    options: ["1937", "1945", "1940", "1930"],
    answer: "A",
    explanation: ""
  },
  {
    id: 70, topic: 1, srcNo: "36",
    q: "The Viceroy when provincial autonomy began was —",
    options: ["Lord Linlithgow", "Wavell", "Mountbatten", "Chelmsford"],
    answer: "A",
    explanation: ""
  },
  {
    id: 71, topic: 1, srcNo: "37",
    q: "Provincial ministers were answerable to —",
    options: ["The Viceroy", "The Secretary of State", "The provincial legislature", "The Federal Court"],
    answer: "C",
    explanation: ""
  },
  {
    id: 72, topic: 1, srcNo: "40",
    q: "The 1935 Act is known as the —",
    options: ["Smallest law", "Shortest law", "Longest Act passed by the British Parliament for India", "Oldest law"],
    answer: "C",
    explanation: ""
  },
  {
    id: 73, topic: 1, srcNo: "41",
    q: "The Governor-General could —",
    options: ["Veto laws and issue ordinances", "Resign any time", "Only give advice", "Do nothing"],
    answer: "A",
    explanation: ""
  },
  {
    id: 74, topic: 1, srcNo: "43",
    q: "The right to vote under the Act of 1935 depended on —",
    options: ["No rule", "Age only", "Religion only", "Property, tax and education"],
    answer: "D",
    explanation: ""
  },
  {
    id: 75, topic: 1, srcNo: "44",
    q: "The Act gave India —",
    options: ["Provincial autonomy, but not full freedom", "A republic", "Pakistan", "Full independence"],
    answer: "A",
    explanation: ""
  },
  {
    id: 76, topic: 1, srcNo: "45",
    q: "Who contested the elections under the Act?",
    options: ["Only Sikhs", "Congress and the Muslim League", "Nobody", "Only princes"],
    answer: "B",
    explanation: ""
  },
  {
    id: 77, topic: 1, srcNo: "46",
    q: "Separate electorates under the Act were —",
    options: ["Reduced", "Abolished", "Only for Hindus", "Continued"],
    answer: "D",
    explanation: ""
  },
  {
    id: 78, topic: 1, srcNo: "47",
    q: "Pakistan's first Governor-General under the 1935 Act was —",
    options: ["Khawaja Nazimuddin", "Ghulam Muhammad", "Quaid-i-Azam Muhammad Ali Jinnah", "Iskander Mirza"],
    answer: "C",
    explanation: ""
  },
  {
    id: 79, topic: 1, srcNo: "48",
    q: "The federal legislature under the Act had —",
    options: ["Three houses", "One house", "No house", "Two houses"],
    answer: "D",
    explanation: ""
  },
  {
    id: 80, topic: 1, srcNo: "50",
    q: "The Round Table Conferences were held in —",
    options: ["Lahore", "Karachi", "Delhi", "London"],
    answer: "D",
    explanation: ""
  },
  {
    id: 81, topic: 2, srcNo: "1",
    q: "On which date was the 3rd June Plan announced?",
    options: ["14 August 1947", "23 March 1940", "3 June 1947", "15 August 1947"],
    answer: "C",
    explanation: ""
  },
  {
    id: 82, topic: 2, srcNo: "2",
    q: "Who announced the 3rd June Plan?",
    options: ["Lord Chelmsford", "Lord Curzon", "Lord Mountbatten", "Lord Wavell"],
    answer: "C",
    explanation: ""
  },
  {
    id: 83, topic: 2, srcNo: "3",
    q: "What was the main purpose of the 3rd June Plan?",
    options: ["To introduce the 1973 Constitution", "To create a united Indian government", "To introduce provincial autonomy", "To divide British India into two dominions"],
    answer: "D",
    explanation: ""
  },
  {
    id: 84, topic: 2, srcNo: "4",
    q: "Which two countries were to be created under the plan?",
    options: ["Pakistan and Bangladesh", "India and Afghanistan", "India and Nepal", "Pakistan and India"],
    answer: "D",
    explanation: ""
  },
  {
    id: 85, topic: 2, srcNo: "5",
    q: "Who was the Viceroy of India when the 3rd June Plan was announced?",
    options: ["Lord Mountbatten", "Lord Wavell", "Lord Curzon", "Lord Linlithgow"],
    answer: "A",
    explanation: ""
  },
  {
    id: 86, topic: 2, srcNo: "6",
    q: "Who accepted the plan on behalf of the Muslim League?",
    options: ["Muhammad Ali Jinnah", "Liaquat Ali Khan", "Khawaja Nazimuddin", "A. K. Fazlul Huq"],
    answer: "A",
    explanation: ""
  },
  {
    id: 87, topic: 2, srcNo: "7",
    q: "Who was the main Congress leader who supported the plan?",
    options: ["Bal Gangadhar Tilak", "Subhas Chandra Bose", "Mahatma Gandhi", "Jawaharlal Nehru"],
    answer: "D",
    explanation: ""
  },
  {
    id: 88, topic: 2, srcNo: "8",
    q: "Which Sikh leader represented Sikh interests in the discussions?",
    options: ["Bhagat Singh", "Lala Lajpat Rai", "Baldev Singh", "Master Tara Singh"],
    answer: "C",
    explanation: ""
  },
  {
    id: 89, topic: 2, srcNo: "9",
    q: "Which two provinces were to be divided under the plan?",
    options: ["Bihar and Orissa", "Punjab and Bengal", "Madras and Bombay", "Sindh and Assam"],
    answer: "B",
    explanation: ""
  },
  {
    id: 90, topic: 2, srcNo: "10",
    q: "What was to decide the division of Punjab?",
    options: ["Supreme Court of India", "British Army", "Punjab Legislative Assembly", "Muslim League alone"],
    answer: "C",
    explanation: ""
  },
  {
    id: 91, topic: 2, srcNo: "11",
    q: "What was to decide the division of Bengal?",
    options: ["British Parliament", "Bengal Legislative Assembly", "Governor of Punjab", "Muslim League alone"],
    answer: "B",
    explanation: ""
  },
  {
    id: 92, topic: 2, srcNo: "12",
    q: "Which district of Assam was given a referendum on joining East Bengal?",
    options: ["Sylhet", "Dibrugarh", "Silchar", "Guwahati"],
    answer: "A",
    explanation: ""
  },
  {
    id: 93, topic: 2, srcNo: "13",
    q: "In which month was the Sylhet referendum held?",
    options: ["July 1947", "May 1947", "December 1947", "March 1947"],
    answer: "A",
    explanation: ""
  },
  {
    id: 94, topic: 2, srcNo: "15",
    q: "Which province held a referendum to decide whether to join India or Pakistan?",
    options: ["Punjab", "Bengal", "North-West Frontier Province", "Bombay"],
    answer: "C",
    explanation: ""
  },
  {
    id: 95, topic: 2, srcNo: "16",
    q: "What were the two choices in the NWFP referendum?",
    options: ["Independence or British rule", "Pakistan or Afghanistan", "East Pakistan or West Pakistan", "India or Pakistan"],
    answer: "D",
    explanation: ""
  },
  {
    id: 96, topic: 2, srcNo: "17",
    q: "Which party's leadership boycotted the NWFP referendum?",
    options: ["Muslim League", "British Labour Party", "Unionist Party", "Khudai Khidmatgar leadership"],
    answer: "D",
    explanation: ""
  },
  {
    id: 97, topic: 2, srcNo: "18",
    q: "Who led the Congress ministry in NWFP before partition?",
    options: ["Abdul Qayyum Khan", "Muhammad Ali Jinnah", "Dr Khan Sahib", "Liaquat Ali Khan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 98, topic: 2, srcNo: "19",
    q: "Who chaired the Boundary Commissions?",
    options: ["Sir Cyril Radcliffe", "Lord Wavell", "Lord Mountbatten", "Lord Chelmsford"],
    answer: "A",
    explanation: ""
  },
  {
    id: 99, topic: 2, srcNo: "20",
    q: "What was the main task of the Boundary Commissions?",
    options: ["Select the Prime Minister", "Divide the British Army", "Prepare the 1973 Constitution", "Decide the borders between India and Pakistan"],
    answer: "D",
    explanation: ""
  },
  {
    id: 100, topic: 2, srcNo: "21",
    q: "Which law gave legal effect to the 3rd June Plan?",
    options: ["Indian Independence Act 1947", "Government of India Act 1935", "Constitution of 1956", "Government of India Act 1919"],
    answer: "A",
    explanation: ""
  },
  {
    id: 101, topic: 2, srcNo: "23",
    q: "On which date did Pakistan become independent?",
    options: ["23 March 1947", "15 August 1947", "14 August 1947", "3 June 1947"],
    answer: "C",
    explanation: ""
  },
  {
    id: 102, topic: 2, srcNo: "24",
    q: "On which date did India become independent?",
    options: ["23 March 1947", "14 August 1947", "15 August 1947", "3 June 1947"],
    answer: "C",
    explanation: ""
  },
  {
    id: 103, topic: 2, srcNo: "25",
    q: "Who became the first Governor-General of Pakistan?",
    options: ["Muhammad Ali Jinnah", "Liaquat Ali Khan", "Iskander Mirza", "Khawaja Nazimuddin"],
    answer: "A",
    explanation: ""
  },
  {
    id: 104, topic: 2, srcNo: "26",
    q: "Who became the first Prime Minister of Pakistan?",
    options: ["Liaquat Ali Khan", "Muhammad Ali Jinnah", "Ayub Khan", "Khawaja Nazimuddin"],
    answer: "A",
    explanation: ""
  },
  {
    id: 105, topic: 2, srcNo: "27",
    q: "Who became the first Governor-General of India after independence?",
    options: ["Sardar Patel", "Rajendra Prasad", "Lord Mountbatten", "Jawaharlal Nehru"],
    answer: "C",
    explanation: ""
  },
  {
    id: 106, topic: 2, srcNo: "28",
    q: "What was the constitutional status of Pakistan and India immediately after independence?",
    options: ["Republics", "Independent dominions", "United provinces", "British provinces"],
    answer: "B",
    explanation: ""
  },
  {
    id: 107, topic: 2, srcNo: "29",
    q: "What happened to the British Indian Army after partition?",
    options: ["It was divided between India and Pakistan", "It was completely abolished", "It remained under Britain", "It was transferred to Afghanistan"],
    answer: "A",
    explanation: ""
  },
  {
    id: 108, topic: 2, srcNo: "30",
    q: "What happened to the government services after partition?",
    options: ["They were transferred to Britain", "They were closed", "They remained only in India", "They were divided between the two countries"],
    answer: "D",
    explanation: ""
  },
  {
    id: 109, topic: 2, srcNo: "31",
    q: "What happened to the assets of British India?",
    options: ["They were all given to Britain", "They were to be divided between India and Pakistan", "They were given to Afghanistan", "They were destroyed"],
    answer: "B",
    explanation: ""
  },
  {
    id: 110, topic: 2, srcNo: "32",
    q: "What choice was given to the princely states?",
    options: ["Join Afghanistan or Iran", "Accede to India or Pakistan", "Join the United Nations directly", "Join Britain or remain British colonies"],
    answer: "B",
    explanation: ""
  },
  {
    id: 111, topic: 2, srcNo: "33",
    q: "What happened to the Constituent Assemblies after partition?",
    options: ["Each dominion had its own Constituent Assembly", "One Assembly ruled both countries", "Only India had a Constituent Assembly", "Both Assemblies were abolished"],
    answer: "A",
    explanation: ""
  },
  {
    id: 112, topic: 2, srcNo: "34",
    q: "What was the main responsibility of the Constituent Assemblies?",
    options: ["Divide the British Army", "Prepare constitutions for their countries", "Conduct military operations", "Appoint the British Prime Minister"],
    answer: "B",
    explanation: ""
  },
  {
    id: 113, topic: 2, srcNo: "38",
    q: "What was the result of the NWFP referendum?",
    options: ["A majority voted to join Pakistan", "The referendum was cancelled", "A majority voted for independence", "A majority voted to join India"],
    answer: "A",
    explanation: ""
  },
  {
    id: 114, topic: 2, srcNo: "41",
    q: "Which group of people moved across the new borders in large numbers?",
    options: ["Muslims, Hindus and Sikhs", "Only government officers", "Only business owners", "Only British soldiers"],
    answer: "A",
    explanation: ""
  },
  {
    id: 115, topic: 2, srcNo: "42",
    q: "What was the main reason for creating Pakistan?",
    options: ["To divide the Muslim League", "To create another British province", "To unite India and Afghanistan", "To establish a separate homeland for Muslims of British India"],
    answer: "D",
    explanation: ""
  },
  {
    id: 116, topic: 2, srcNo: "44",
    q: "Which organisation was led by Muhammad Ali Jinnah?",
    options: ["Khudai Khidmatgar", "Indian National Congress", "Unionist Party", "All-India Muslim League"],
    answer: "D",
    explanation: ""
  },
  {
    id: 117, topic: 2, srcNo: "45",
    q: "Which political party accepted the 3rd June Plan along with the Muslim League?",
    options: ["Communist Party", "Unionist Party", "Indian National Congress", "Khilafat Committee"],
    answer: "C",
    explanation: ""
  },
  {
    id: 118, topic: 2, srcNo: "50",
    q: "Why is the 3rd June Plan important in Pakistan's history?",
    options: ["It passed the 1956 Constitution", "It introduced provincial autonomy", "It introduced the 18th Amendment", "It provided the plan for the creation of Pakistan and India"],
    answer: "D",
    explanation: ""
  },
  {
    id: 119, topic: 3, srcNo: "1",
    q: "In which year was Pakistan's first Constituent Assembly formed?",
    options: ["1935", "1940", "1947", "1956"],
    answer: "C",
    explanation: ""
  },
  {
    id: 120, topic: 3, srcNo: "2",
    q: "What was the main purpose of the first Constituent Assembly?",
    options: ["To conduct provincial elections", "To prepare a constitution for Pakistan", "To establish British rule", "To divide British India"],
    answer: "B",
    explanation: ""
  },
  {
    id: 121, topic: 3, srcNo: "3",
    q: "Who was the first President of Pakistan's Constituent Assembly?",
    options: ["Maulvi Tamizuddin Khan", "Liaquat Ali Khan", "Muhammad Ali Jinnah", "Khawaja Nazimuddin"],
    answer: "C",
    explanation: ""
  },
  {
    id: 122, topic: 3, srcNo: "4",
    q: "Who became President of the Constituent Assembly after Jinnah's death?",
    options: ["Liaquat Ali Khan", "Ghulam Muhammad", "Maulvi Tamizuddin Khan", "Muhammad Ali Bogra"],
    answer: "C",
    explanation: ""
  },
  {
    id: 123, topic: 3, srcNo: "6",
    q: "On which date was the Objectives Resolution passed?",
    options: ["23 March 1940", "12 March 1949", "23 March 1956", "14 August 1947"],
    answer: "B",
    explanation: ""
  },
  {
    id: 124, topic: 3, srcNo: "7",
    q: "Who presented the Objectives Resolution?",
    options: ["Khawaja Nazimuddin", "Muhammad Ali Bogra", "Muhammad Ali Jinnah", "Liaquat Ali Khan"],
    answer: "D",
    explanation: ""
  },
  {
    id: 125, topic: 3, srcNo: "8",
    q: "What was the main purpose of the Objectives Resolution?",
    options: ["To divide Pakistan into provinces", "To introduce the One Unit system", "To provide basic principles for the future constitution", "To establish military rule"],
    answer: "C",
    explanation: ""
  },
  {
    id: 126, topic: 3, srcNo: "9",
    q: "According to the Objectives Resolution, sovereignty belongs to whom?",
    options: ["People alone", "President", "Parliament", "Allah Almighty"],
    answer: "D",
    explanation: ""
  },
  {
    id: 127, topic: 3, srcNo: "10",
    q: "What did the Objectives Resolution promise to religious minorities?",
    options: ["No religious rights", "Freedom to practise their religions and develop their cultures", "Only voting rights", "Complete control over Parliament"],
    answer: "B",
    explanation: ""
  },
  {
    id: 128, topic: 3, srcNo: "11",
    q: "Which system of government did the Objectives Resolution support?",
    options: ["Absolute monarchy", "Colonial government", "Military government", "Democratic system"],
    answer: "D",
    explanation: ""
  },
  {
    id: 129, topic: 3, srcNo: "12",
    q: "Which committee was formed to prepare constitutional proposals?",
    options: ["Boundary Commission", "Election Commission", "Simon Commission", "Basic Principles Committee"],
    answer: "D",
    explanation: ""
  },
  {
    id: 130, topic: 3, srcNo: "13",
    q: "Who headed the Basic Principles Committee initially?",
    options: ["Liaquat Ali Khan", "Muhammad Ali Jinnah", "Ghulam Muhammad", "Khawaja Nazimuddin"],
    answer: "A",
    explanation: ""
  },
  {
    id: 131, topic: 3, srcNo: "14",
    q: "In which year was the first report of the Basic Principles Committee presented?",
    options: ["1956", "1947", "1950", "1953"],
    answer: "C",
    explanation: ""
  },
  {
    id: 132, topic: 3, srcNo: "15",
    q: "Why was the first report criticised in East Pakistan?",
    options: ["It gave East Pakistan too many seats", "It made East Pakistan an independent country", "It did not provide fair representation based on population", "It did not support provincial autonomy"],
    answer: "C",
    explanation: ""
  },
  {
    id: 133, topic: 3, srcNo: "16",
    q: "Which language issue became a major political problem in Pakistan?",
    options: ["Urdu and Bengali", "English and Persian", "Arabic and Urdu", "Sindhi and Punjabi"],
    answer: "A",
    explanation: ""
  },
  {
    id: 134, topic: 3, srcNo: "17",
    q: "What did many people in East Pakistan demand?",
    options: ["Punjabi as the only national language", "English as the only national language", "Bengali as a national language", "Urdu as the national language"],
    answer: "C",
    explanation: ""
  },
  {
    id: 135, topic: 3, srcNo: "18",
    q: "In which month and year did Jinnah address people in Dhaka on the language issue?",
    options: ["March 1949", "March 1948", "March 1956", "August 1947"],
    answer: "B",
    explanation: ""
  },
  {
    id: 136, topic: 3, srcNo: "19",
    q: "Which language did Jinnah support as the state language of Pakistan?",
    options: ["Sindhi", "Urdu", "Punjabi", "Bengali"],
    answer: "B",
    explanation: ""
  },
  {
    id: 137, topic: 3, srcNo: "20",
    q: "In which year was the second Basic Principles Committee report presented?",
    options: ["1949", "1950", "1952", "1956"],
    answer: "C",
    explanation: ""
  },
  {
    id: 138, topic: 3, srcNo: "21",
    q: "Who presented the second Basic Principles Committee report?",
    options: ["Muhammad Ali Bogra", "Maulvi Tamizuddin Khan", "Khawaja Nazimuddin", "Liaquat Ali Khan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 139, topic: 3, srcNo: "22",
    q: "What type of legislature was proposed in the second report?",
    options: ["Two houses", "One house", "Three houses", "No legislature"],
    answer: "A",
    explanation: ""
  },
  {
    id: 140, topic: 3, srcNo: "24",
    q: "Who presented the Bogra Formula?",
    options: ["Khawaja Nazimuddin", "Liaquat Ali Khan", "Iskander Mirza", "Muhammad Ali Bogra"],
    answer: "D",
    explanation: ""
  },
  {
    id: 141, topic: 3, srcNo: "25",
    q: "In which year was the Bogra Formula presented?",
    options: ["1954", "1949", "1956", "1950"],
    answer: "A",
    explanation: ""
  },
  {
    id: 142, topic: 3, srcNo: "26",
    q: "What was Muhammad Ali Bogra's position when he presented the formula?",
    options: ["Governor-General", "President", "Chief Justice", "Prime Minister"],
    answer: "D",
    explanation: ""
  },
  {
    id: 143, topic: 3, srcNo: "27",
    q: "What was the main purpose of the Bogra Formula?",
    options: ["To solve the dispute over representation between East and West Pakistan", "To end provincial governments", "To divide Pakistan", "To introduce martial law"],
    answer: "A",
    explanation: ""
  },
  {
    id: 144, topic: 3, srcNo: "28",
    q: "How many seats were proposed in the lower house under the Bogra Formula?",
    options: ["150", "350", "300", "200"],
    answer: "C",
    explanation: ""
  },
  {
    id: 145, topic: 3, srcNo: "29",
    q: "How many seats were proposed for East Pakistan in the lower house?",
    options: ["175", "150", "135", "165"],
    answer: "D",
    explanation: ""
  },
  {
    id: 146, topic: 3, srcNo: "30",
    q: "How many seats were proposed for West Pakistan in the lower house?",
    options: ["150", "125", "165", "135"],
    answer: "D",
    explanation: ""
  },
  {
    id: 147, topic: 3, srcNo: "31",
    q: "How many seats were proposed in the upper house?",
    options: ["40", "50", "100", "25"],
    answer: "B",
    explanation: ""
  },
  {
    id: 148, topic: 3, srcNo: "33",
    q: "What was the total proposed membership of both houses?",
    options: ["400", "350", "325", "300"],
    answer: "B",
    explanation: ""
  },
  {
    id: 149, topic: 3, srcNo: "34",
    q: "What was the main basis of representation in the lower house?",
    options: ["Seats based on income", "Seats based on religion", "Population", "Equal seats for both wings"],
    answer: "C",
    explanation: ""
  },
  {
    id: 150, topic: 3, srcNo: "35",
    q: "What was the main basis of representation in the upper house?",
    options: ["Number of political parties", "Income", "Population", "Equal representation of provinces"],
    answer: "D",
    explanation: ""
  },
  {
    id: 151, topic: 3, srcNo: "38",
    q: "Did the Bogra Formula become Pakistan's first constitution?",
    options: ["Yes, in 1954", "Yes, in 1956", "Yes, in 1955", "No"],
    answer: "D",
    explanation: ""
  },
  {
    id: 152, topic: 3, srcNo: "39",
    q: "Who dissolved the first Constituent Assembly?",
    options: ["Muhammad Ali Bogra", "Muhammad Ali Jinnah", "Malik Ghulam Muhammad", "Liaquat Ali Khan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 153, topic: 3, srcNo: "40",
    q: "On which date was the first Constituent Assembly dissolved?",
    options: ["29 February 1956", "24 October 1954", "23 March 1953", "12 March 1949"],
    answer: "B",
    explanation: ""
  },
  {
    id: 154, topic: 3, srcNo: "41",
    q: "What reason did Ghulam Muhammad give for dissolving the Assembly?",
    options: ["It had completed the constitution", "It had declared independence", "It had joined India", "It had failed to prepare a constitution"],
    answer: "D",
    explanation: ""
  },
  {
    id: 155, topic: 3, srcNo: "42",
    q: "Who challenged the dissolution of the Assembly in court?",
    options: ["Muhammad Ali Bogra", "Ayub Khan", "Liaquat Ali Khan", "Maulvi Tamizuddin"],
    answer: "D",
    explanation: ""
  },
  {
    id: 156, topic: 3, srcNo: "43",
    q: "Which court first upheld the Governor-General's action?",
    options: ["Sindh High Court", "Federal Court of Pakistan", "Lahore High Court", "Supreme Court of India"],
    answer: "B",
    explanation: ""
  },
  {
    id: 157, topic: 3, srcNo: "44",
    q: "Who was the Chief Justice of the Federal Court during the case?",
    options: ["Muhammad Munir", "Hamoodur Rahman", "A. R. Cornelius", "Iftikhar Muhammad Chaudhry"],
    answer: "A",
    explanation: ""
  },
  {
    id: 158, topic: 3, srcNo: "46",
    q: "In which year was the second Constituent Assembly formed?",
    options: ["1955", "1950", "1958", "1953"],
    answer: "A",
    explanation: ""
  },
  {
    id: 159, topic: 3, srcNo: "47",
    q: "What was the main task of the second Constituent Assembly?",
    options: ["To introduce provincial autonomy in British India", "To announce the 3rd June Plan", "To complete Pakistan's first constitution", "To divide British India"],
    answer: "C",
    explanation: ""
  },
  {
    id: 160, topic: 3, srcNo: "48",
    q: "On which date was Pakistan's first Constitution passed?",
    options: ["14 August 1947", "14 August 1973", "29 February 1956", "23 March 1940"],
    answer: "C",
    explanation: ""
  },
  {
    id: 161, topic: 3, srcNo: "49",
    q: "Which document provided the basic principles for Pakistan's constitution-making process?",
    options: ["Objectives Resolution", "Lahore Resolution", "Indian Independence Act", "3rd June Plan"],
    answer: "A",
    explanation: ""
  },
  {
    id: 162, topic: 4, srcNo: "1",
    q: "In which year was Pakistan's first Constitution passed?",
    options: ["1956", "1952", "1949", "1962"],
    answer: "A",
    explanation: ""
  },
  {
    id: 163, topic: 4, srcNo: "3",
    q: "On which date did the 1956 Constitution come into force?",
    options: ["14 August 1947", "23 March 1956", "29 February 1956", "7 October 1958"],
    answer: "B",
    explanation: ""
  },
  {
    id: 164, topic: 4, srcNo: "4",
    q: "What name did Pakistan adopt under the 1956 Constitution?",
    options: ["Dominion of Pakistan", "Republic of Pakistan", "Islamic Republic of Pakistan", "United Republic of Pakistan"],
    answer: null,
    flag: "More than one option is marked (bold) as correct in the answer key: B and C.",
    keyMarked: "B & C",
    explanation: ""
  },
  {
    id: 165, topic: 4, srcNo: "5",
    q: "Who became the first President under the 1956 Constitution?",
    options: ["Ayub Khan", "Iskander Mirza", "Muhammad Ali Jinnah", "Liaquat Ali Khan"],
    answer: "B",
    explanation: ""
  },
  {
    id: 166, topic: 4, srcNo: "6",
    q: "Which system of government was introduced by the 1956 Constitution?",
    options: ["Monarchy", "Presidential system", "Parliamentary system", "Military system"],
    answer: "C",
    explanation: ""
  },
  {
    id: 167, topic: 4, srcNo: "7",
    q: "Who was the head of state under the 1956 Constitution?",
    options: ["Governor-General", "Prime Minister", "President", "Chief Justice"],
    answer: "C",
    explanation: ""
  },
  {
    id: 168, topic: 4, srcNo: "8",
    q: "Who was the head of government under the 1956 Constitution?",
    options: ["President", "Prime Minister", "Governor", "Chief Justice"],
    answer: "B",
    explanation: ""
  },
  {
    id: 169, topic: 4, srcNo: "9",
    q: "To whom was the Cabinet responsible under the 1956 Constitution?",
    options: ["National Assembly", "Supreme Court", "Provincial Governors", "President alone"],
    answer: "A",
    explanation: ""
  },
  {
    id: 170, topic: 4, srcNo: "10",
    q: "What type of legislature was established under the 1956 Constitution?",
    options: ["Unicameral", "Bicameral", "No legislature", "Tricameral"],
    answer: "A",
    explanation: ""
  },
  {
    id: 171, topic: 4, srcNo: "11",
    q: "What does unicameral legislature mean?",
    options: ["A legislature with two houses", "A legislature with one house", "A legislature with three houses", "A legislature without elected members"],
    answer: "B",
    explanation: ""
  },
  {
    id: 172, topic: 4, srcNo: "12",
    q: "What was the name of the central legislature?",
    options: ["National Assembly", "Federal Assembly", "Council of State", "Senate"],
    answer: "A",
    explanation: ""
  },
  {
    id: 173, topic: 4, srcNo: "13",
    q: "How many seats were provided in the National Assembly?",
    options: ["150", "300", "200", "350"],
    answer: "B",
    explanation: ""
  },
  {
    id: 174, topic: 4, srcNo: "14",
    q: "How were the National Assembly seats divided between East and West Pakistan?",
    options: ["150 and 150", "100 and 200", "165 and 135", "200 and 100"],
    answer: "A",
    explanation: ""
  },
  {
    id: 175, topic: 4, srcNo: "15",
    q: "Why were equal seats given to East and West Pakistan?",
    options: ["To end the federal system", "To give West Pakistan complete control", "To give both wings equal representation", "To give East Pakistan complete control"],
    answer: "C",
    explanation: ""
  },
  {
    id: 176, topic: 4, srcNo: "16",
    q: "What was the normal term of the National Assembly?",
    options: ["Three years", "Six years", "Five years", "Four years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 177, topic: 4, srcNo: "17",
    q: "What was the minimum voting age under the 1956 Constitution?",
    options: ["21 years", "20 years", "18 years", "25 years"],
    answer: "A",
    explanation: ""
  },
  {
    id: 178, topic: 4, srcNo: "18",
    q: "What was the state religion under the 1956 Constitution?",
    options: ["Hinduism", "Christianity", "Buddhism", "Islam"],
    answer: "D",
    explanation: ""
  },
  {
    id: 179, topic: 4, srcNo: "19",
    q: "Which two languages were recognised as national languages?",
    options: ["Urdu and Bengali", "Bengali and Punjabi", "Urdu and Sindhi", "Urdu and English"],
    answer: "A",
    explanation: ""
  },
  {
    id: 180, topic: 4, srcNo: "20",
    q: "Which language was recognised as the national language along with Urdu?",
    options: ["Persian", "Punjabi", "Arabic", "Bengali"],
    answer: "D",
    explanation: ""
  },
  {
    id: 181, topic: 4, srcNo: "21",
    q: "What type of state was Pakistan under the 1956 Constitution?",
    options: ["Islamic Republic", "Secular state", "Communist state", "Monarchy"],
    answer: "A",
    explanation: ""
  },
  {
    id: 182, topic: 4, srcNo: "22",
    q: "Who could become President under the 1956 Constitution?",
    options: ["Any foreign citizen", "Only a provincial Governor", "A Muslim citizen", "Any non-Muslim citizen"],
    answer: "C",
    explanation: ""
  },
  {
    id: 183, topic: 4, srcNo: "23",
    q: "What was the minimum age required to become President?",
    options: ["35 years", "40 years", "45 years", "30 years"],
    answer: "B",
    explanation: ""
  },
  {
    id: 184, topic: 4, srcNo: "24",
    q: "Who elected the President under the 1956 Constitution?",
    options: ["An electoral college", "Direct public vote", "British Parliament", "Supreme Court"],
    answer: "A",
    explanation: ""
  },
  {
    id: 185, topic: 4, srcNo: "25",
    q: "What was the main duty of the Prime Minister?",
    options: ["To lead the government", "To lead the Supreme Court", "To appoint the British Viceroy", "To act as the head of state"],
    answer: "A",
    explanation: ""
  },
  {
    id: 186, topic: 4, srcNo: "26",
    q: "Which institution had the power to make federal laws?",
    options: ["Supreme Court", "Provincial High Court", "Election Commission", "National Assembly"],
    answer: "D",
    explanation: ""
  },
  {
    id: 187, topic: 4, srcNo: "27",
    q: "What was the main role of the Supreme Court?",
    options: ["Appointing the Prime Minister directly", "Making the national budget", "Conducting elections", "Interpreting the Constitution and deciding legal cases"],
    answer: "D",
    explanation: ""
  },
  {
    id: 188, topic: 4, srcNo: "28",
    q: "Did the 1956 Constitution provide for provincial legislatures?",
    options: ["Only for West Pakistan", "Yes", "No", "Only for East Pakistan"],
    answer: "B",
    explanation: ""
  },
  {
    id: 189, topic: 4, srcNo: "29",
    q: "Which system was used to divide government powers between the centre and provinces?",
    options: ["Monarchy", "Federal system", "Military system", "Unitary system"],
    answer: "B",
    explanation: ""
  },
  {
    id: 190, topic: 4, srcNo: "30",
    q: "Who had the power to amend the Constitution?",
    options: ["Prime Minister alone", "President alone", "Provincial Governors alone", "National Assembly through a special procedure"],
    answer: "D",
    explanation: ""
  },
  {
    id: 191, topic: 4, srcNo: "31",
    q: "Which of the following was a major feature of the 1956 Constitution?",
    options: ["Parliamentary government", "Military government", "Two houses in Parliament", "Presidential government"],
    answer: "A",
    explanation: ""
  },
  {
    id: 192, topic: 4, srcNo: "32",
    q: "Which institution was responsible for making laws for the whole country?",
    options: ["District Council", "Local government", "National Assembly", "Provincial Assembly"],
    answer: "C",
    explanation: ""
  },
  {
    id: 193, topic: 4, srcNo: "33",
    q: "Who was the President when the 1956 Constitution was introduced?",
    options: ["Zulfikar Ali Bhutto", "Ayub Khan", "Yahya Khan", "Iskander Mirza"],
    answer: "D",
    explanation: ""
  },
  {
    id: 194, topic: 4, srcNo: "34",
    q: "Who abrogated the 1956 Constitution?",
    options: ["Zulfikar Ali Bhutto", "Iskander Mirza", "Liaquat Ali Khan", "Muhammad Ali Jinnah"],
    answer: "B",
    explanation: ""
  },
  {
    id: 195, topic: 4, srcNo: "35",
    q: "On which date was the 1956 Constitution abrogated?",
    options: ["25 March 1969", "14 August 1957", "23 March 1956", "7 October 1958"],
    answer: "D",
    explanation: ""
  },
  {
    id: 196, topic: 4, srcNo: "36",
    q: "What happened to the National Assembly after the Constitution was abrogated?",
    options: ["It continued working normally", "It became the Senate", "It became the Supreme Court", "It was dissolved"],
    answer: "D",
    explanation: ""
  },
  {
    id: 197, topic: 4, srcNo: "37",
    q: "Who was appointed Chief Martial Law Administrator in 1958?",
    options: ["General Yahya Khan", "General Ayub Khan", "Zulfikar Ali Bhutto", "Iskander Mirza"],
    answer: "B",
    explanation: ""
  },
  {
    id: 198, topic: 4, srcNo: "38",
    q: "Who took power after the imposition of martial law in 1958?",
    options: ["Khawaja Nazimuddin", "Muhammad Ali Bogra", "General Ayub Khan", "Liaquat Ali Khan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 199, topic: 4, srcNo: "39",
    q: "What happened to political parties after martial law in 1958?",
    options: ["They formed a new Parliament", "They were banned", "They became part of the Supreme Court", "They were given more power"],
    answer: "B",
    explanation: ""
  },
  {
    id: 200, topic: 4, srcNo: "40",
    q: "For approximately how long did the 1956 Constitution remain in force?",
    options: ["Ten years", "One year", "About two and a half years", "Six months"],
    answer: "C",
    explanation: ""
  },
  {
    id: 201, topic: 4, srcNo: "41",
    q: "Which political system did the 1956 Constitution establish?",
    options: ["Absolute monarchy", "Parliamentary", "Presidential", "Military"],
    answer: "B",
    explanation: ""
  },
  {
    id: 202, topic: 4, srcNo: "42",
    q: "Which office was the head of state under the Constitution?",
    options: ["Prime Minister", "Governor-General", "Speaker", "President"],
    answer: "D",
    explanation: ""
  },
  {
    id: 203, topic: 4, srcNo: "44",
    q: "Which date is celebrated as Pakistan Day and is also linked with the 1956 Constitution?",
    options: ["6 September", "25 December", "14 August", "23 March"],
    answer: "D",
    explanation: ""
  },
  {
    id: 204, topic: 4, srcNo: "48",
    q: "What was the main achievement of the 1956 Constitution?",
    options: ["It introduced the 18th Amendment", "It created Pakistan", "It gave Pakistan its first written constitution", "It ended all political problems"],
    answer: "C",
    explanation: ""
  },
  {
    id: 205, topic: 4, srcNo: "49",
    q: "Who was the first President of Pakistan under the 1956 Constitution?",
    options: ["Ayub Khan", "Zulfikar Ali Bhutto", "Iskander Mirza", "Yahya Khan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 206, topic: 4, srcNo: "50",
    q: "What major political change took place in Pakistan in October 1958?",
    options: ["Pakistan became independent", "Martial law was imposed and the Constitution was abrogated", "The 1973 Constitution was passed", "The 18th Amendment was introduced"],
    answer: "B",
    explanation: ""
  },
  {
    id: 207, topic: 5, srcNo: "1",
    q: "On which date was the 1973 Constitution passed by the National Assembly?",
    options: ["23 March 1956", "10 April 1973", "19 April 2010", "14 August 1947"],
    answer: "B",
    explanation: ""
  },
  {
    id: 208, topic: 5, srcNo: "3",
    q: "On which date did the 1973 Constitution come into force?",
    options: ["12 April 1973", "23 March 1973", "14 August 1973", "10 April 1973"],
    answer: "C",
    explanation: ""
  },
  {
    id: 209, topic: 5, srcNo: "5",
    q: "Who was the President when the Constitution was passed?",
    options: ["Zulfikar Ali Bhutto", "Iskander Mirza", "Ayub Khan", "General Yahya Khan"],
    answer: "A",
    explanation: ""
  },
  {
    id: 210, topic: 5, srcNo: "6",
    q: "Which system of government was established by the 1973 Constitution?",
    options: ["Military system", "Parliamentary system", "Presidential system", "Monarchy"],
    answer: "B",
    explanation: ""
  },
  {
    id: 211, topic: 5, srcNo: "7",
    q: "Who is the head of state under the 1973 Constitution?",
    options: ["President", "Prime Minister", "Chief Justice", "Speaker"],
    answer: "A",
    explanation: ""
  },
  {
    id: 212, topic: 5, srcNo: "8",
    q: "Who is the head of government under the 1973 Constitution?",
    options: ["President", "Prime Minister", "Chief Justice", "Governor"],
    answer: "B",
    explanation: ""
  },
  {
    id: 213, topic: 5, srcNo: "9",
    q: "To whom is the federal Cabinet responsible?",
    options: ["National Assembly", "Election Commission", "Supreme Court", "President alone"],
    answer: "A",
    explanation: ""
  },
  {
    id: 214, topic: 5, srcNo: "10",
    q: "What type of Parliament does Pakistan have under the 1973 Constitution?",
    options: ["No Parliament", "Bicameral", "Unicameral", "Tricameral"],
    answer: "B",
    explanation: ""
  },
  {
    id: 215, topic: 5, srcNo: "11",
    q: "What are the two houses of Parliament?",
    options: ["Council of State and Federal Assembly", "House of Commons and Senate", "National Assembly and Senate", "National Assembly and Supreme Court"],
    answer: "C",
    explanation: ""
  },
  {
    id: 216, topic: 5, srcNo: "12",
    q: "Which house represents the people mainly on the basis of population?",
    options: ["Council of Common Interests", "Senate", "National Assembly", "Supreme Court"],
    answer: "C",
    explanation: ""
  },
  {
    id: 217, topic: 5, srcNo: "13",
    q: "Which house provides equal representation to the provinces?",
    options: ["Cabinet", "Senate", "National Assembly", "Provincial Assembly"],
    answer: "B",
    explanation: ""
  },
  {
    id: 218, topic: 5, srcNo: "14",
    q: "What is the normal term of the National Assembly?",
    options: ["Three years", "Six years", "Four years", "Five years"],
    answer: "D",
    explanation: ""
  },
  {
    id: 219, topic: 5, srcNo: "15",
    q: "What is the term of a Senator?",
    options: ["Seven years", "Four years", "Six years", "Three years"],
    answer: "C",
    explanation: ""
  },
  {
    id: 220, topic: 5, srcNo: "16",
    q: "After how many years are half of the Senators replaced?",
    options: ["Three years", "Five years", "One year", "Two years"],
    answer: "A",
    explanation: ""
  },
  {
    id: 221, topic: 5, srcNo: "17",
    q: "What is the official name of Pakistan under the Constitution?",
    options: ["Republic of Pakistan", "Dominion of Pakistan", "Islamic Republic of Pakistan", "Federal Republic of Pakistan"],
    answer: "C",
    explanation: ""
  },
  {
    id: 222, topic: 5, srcNo: "18",
    q: "Which religion is declared the state religion?",
    options: ["Hinduism", "Christianity", "Islam", "Buddhism"],
    answer: "C",
    explanation: ""
  },
  {
    id: 223, topic: 5, srcNo: "21",
    q: "Which article deals with equality of citizens?",
    options: ["Article 2", "Article 160", "Article 9", "Article 25"],
    answer: "D",
    explanation: ""
  },
  {
    id: 224, topic: 5, srcNo: "22",
    q: "Which article protects freedom of speech, subject to law?",
    options: ["Article 19", "Article 25A", "Article 10", "Article 9"],
    answer: "A",
    explanation: ""
  },
  {
    id: 225, topic: 5, srcNo: "24",
    q: "Which article provides the right to education?",
    options: ["Article 25", "Article 19", "Article 25A", "Article 20"],
    answer: "C",
    explanation: ""
  },
  {
    id: 226, topic: 5, srcNo: "25",
    q: "Which age group is covered by the right to free and compulsory education under Article 25A?",
    options: ["10 to 18 years", "3 to 10 years", "18 to 25 years", "5 to 16 years"],
    answer: "D",
    explanation: ""
  },
  {
    id: 227, topic: 5, srcNo: "27",
    q: "What is the national language of Pakistan under the Constitution?",
    options: ["Urdu", "Sindhi", "Punjabi", "English"],
    answer: "A",
    explanation: ""
  },
  {
    id: 228, topic: 5, srcNo: "29",
    q: "Who is the constitutional head of a province?",
    options: ["Chief Secretary", "Speaker", "Governor", "Chief Minister"],
    answer: "C",
    explanation: ""
  },
  {
    id: 229, topic: 5, srcNo: "30",
    q: "Who leads the provincial government?",
    options: ["Prime Minister", "President", "Chief Minister", "Governor"],
    answer: "C",
    explanation: ""
  },
  {
    id: 230, topic: 5, srcNo: "31",
    q: "To whom is a provincial Cabinet responsible?",
    options: ["National Assembly", "Provincial Assembly", "Senate", "Supreme Court"],
    answer: "B",
    explanation: ""
  },
  {
    id: 231, topic: 5, srcNo: "32",
    q: "What is the highest court in Pakistan?",
    options: ["Federal Shariat Court", "District Court", "Supreme Court of Pakistan", "High Court"],
    answer: "C",
    explanation: ""
  },
  {
    id: 232, topic: 5, srcNo: "33",
    q: "Who elects the Prime Minister?",
    options: ["National Assembly", "Senate alone", "President alone", "Supreme Court"],
    answer: "A",
    explanation: ""
  },
  {
    id: 233, topic: 5, srcNo: "34",
    q: "Who elects the President?",
    options: ["Only the provincial Governors", "Only the National Assembly", "An electoral college of Parliament and provincial assemblies", "Only the Senate"],
    answer: "C",
    explanation: ""
  },
  {
    id: 234, topic: 5, srcNo: "35",
    q: "What is the minimum age to become President?",
    options: ["35 years", "45 years", "25 years", "50 years"],
    answer: "B",
    explanation: ""
  },
  {
    id: 235, topic: 5, srcNo: "36",
    q: "What is the minimum age to become a member of the National Assembly?",
    options: ["30 years", "25 years", "21 years", "18 years"],
    answer: "B",
    explanation: ""
  },
  {
    id: 236, topic: 5, srcNo: "37",
    q: "What majority is generally required to amend the Constitution?",
    options: ["Two-thirds majority", "One-third majority", "Simple majority", "Majority of the provincial Governors"],
    answer: "A",
    explanation: ""
  },
  {
    id: 237, topic: 5, srcNo: "38",
    q: "Which institution deals with matters shared by the federation and provinces?",
    options: ["Council of Common Interests", "Election Commission", "Supreme Court", "Federal Public Service Commission"],
    answer: "A",
    explanation: ""
  },
  {
    id: 238, topic: 5, srcNo: "40",
    q: "Which institution recommends the distribution of financial resources between the federation and provinces?",
    options: ["Supreme Court", "Election Commission", "National Finance Commission", "Council of Islamic Ideology"],
    answer: "C",
    explanation: ""
  },
  {
    id: 239, topic: 5, srcNo: "42",
    q: "What is the main role of the Election Commission?",
    options: ["Appoint judges", "Organise and conduct elections", "Make laws", "Prepare the national budget"],
    answer: "B",
    explanation: ""
  },
  {
    id: 240, topic: 5, srcNo: "44",
    q: "What is the main purpose of the Senate?",
    options: ["To appoint the Prime Minister", "To manage local police", "To control the Supreme Court", "To protect the small provinces"],
    answer: "D",
    explanation: ""
  },
  {
    id: 241, topic: 5, srcNo: "47",
    q: "What is the constitutional process for removing a Prime Minister through a vote of no confidence?",
    options: ["A vote in the Senate alone", "A vote in the National Assembly", "Decision by the President alone", "Decision by the Supreme Court alone"],
    answer: "B",
    explanation: ""
  },
  {
    id: 242, topic: 5, srcNo: "49",
    q: "Which institution interprets the Constitution at the highest judicial level?",
    options: ["National Assembly", "Senate", "Supreme Court", "Election Commission"],
    answer: "C",
    explanation: ""
  },
  {
    id: 243, topic: 6, srcNo: "1",
    q: "In which year was the 18th Amendment passed?",
    options: ["2009", "2013", "2010", "2008"],
    answer: "C",
    explanation: ""
  },
  {
    id: 244, topic: 6, srcNo: "3",
    q: "Who was the President when the 18th Amendment was signed?",
    options: ["Asif Ali Zardari", "Pervez Musharraf", "Mamnoon Hussain", "Arif Alvi"],
    answer: "A",
    explanation: ""
  },
  {
    id: 245, topic: 6, srcNo: "4",
    q: "Which political party led the federal government when the 18th Amendment was passed?",
    options: ["Pakistan Muslim League-N", "Pakistan Muslim League-Q", "Pakistan Tehreek-e-Insaf", "Pakistan Peoples Party"],
    answer: "D",
    explanation: ""
  },
  {
    id: 246, topic: 6, srcNo: "5",
    q: "Who chaired the Parliamentary Committee on Constitutional Reforms?",
    options: ["Raza Rabbani", "Aitzaz Ahsan", "Bilawal Bhutto Zardari", "Yousaf Raza Gillani"],
    answer: "A",
    explanation: ""
  },
  {
    id: 247, topic: 6, srcNo: "6",
    q: "What was a major purpose of the 18th Amendment?",
    options: ["To introduce military rule", "To increase provincial autonomy", "To end provincial governments", "To abolish Parliament"],
    answer: "B",
    explanation: ""
  },
  {
    id: 248, topic: 6, srcNo: "7",
    q: "Which office lost many of its powers under the 18th Amendment?",
    options: ["President", "Speaker of the National Assembly", "Prime Minister", "Chief Minister"],
    answer: "A",
    explanation: ""
  },
  {
    id: 249, topic: 6, srcNo: "8",
    q: "Which office became stronger under the 18th Amendment?",
    options: ["Chief Justice", "Prime Minister", "Governor", "President"],
    answer: "B",
    explanation: ""
  },
  {
    id: 250, topic: 6, srcNo: "9",
    q: "What happened to the Concurrent Legislative List under the 18th Amendment?",
    options: ["It was increased", "It was abolished", "It was renamed", "It was transferred to the Senate"],
    answer: "B",
    explanation: ""
  },
  {
    id: 251, topic: 6, srcNo: "10",
    q: "How many subjects were included in the Concurrent Legislative List before its abolition?",
    options: ["47", "25", "35", "60"],
    answer: "A",
    explanation: ""
  },
  {
    id: 252, topic: 6, srcNo: "11",
    q: "What was the main result of abolishing the Concurrent Legislative List?",
    options: ["Provincial governments were abolished", "All powers went to the President", "All powers went to the Senate", "Many subjects were transferred to the provinces"],
    answer: "D",
    explanation: ""
  },
  {
    id: 253, topic: 6, srcNo: "12",
    q: "Which level of government gained more responsibility for education?",
    options: ["Federal government", "Supreme Court", "Local police", "Provincial governments"],
    answer: "D",
    explanation: ""
  },
  {
    id: 254, topic: 6, srcNo: "13",
    q: "Which level of government gained more responsibility for health?",
    options: ["President's office", "Provincial governments", "Federal government only", "Election Commission"],
    answer: "B",
    explanation: ""
  },
  {
    id: 255, topic: 6, srcNo: "14",
    q: "Which institution was strengthened to deal with federal-provincial matters?",
    options: ["Council of Common Interests", "Supreme Court", "Federal Public Service Commission", "Election Commission"],
    answer: "A",
    explanation: ""
  },
  {
    id: 256, topic: 6, srcNo: "15",
    q: "Who chairs the Council of Common Interests?",
    options: ["Speaker of the National Assembly", "Chief Justice", "President", "Prime Minister"],
    answer: "D",
    explanation: ""
  },
  {
    id: 257, topic: 6, srcNo: "16",
    q: "How often must the Council of Common Interests meet under the amended constitutional rule?",
    options: ["At least once every 90 days", "Once every five years", "Once a year", "Once every six months"],
    answer: "A",
    explanation: ""
  },
  {
    id: 258, topic: 6, srcNo: "17",
    q: "Which province was renamed under the 18th Amendment?",
    options: ["Balochistan", "Punjab", "North-West Frontier Province", "Sindh"],
    answer: "C",
    explanation: ""
  },
  {
    id: 259, topic: 6, srcNo: "18",
    q: "What is the new name of the former NWFP?",
    options: ["Hazara Province", "Northern Punjab", "West Pakistan", "Khyber Pakhtunkhwa"],
    answer: "D",
    explanation: ""
  },
  {
    id: 260, topic: 6, srcNo: "20",
    q: "Which constitutional article was amended to remove the President's power to dissolve the National Assembly under Article 58(2)(b)?",
    options: ["Article 160", "Article 58 (2)(b)", "Article 19", "Article 25"],
    answer: "B",
    explanation: ""
  },
  {
    id: 261, topic: 6, srcNo: "21",
    q: "What happened to the President's unilateral power to dissolve the National Assembly under Article 58(2)(b)?",
    options: ["It was increased", "It was transferred to the Senate", "It was removed", "It was transferred to provincial Governors"],
    answer: "C",
    explanation: ""
  },
  {
    id: 262, topic: 6, srcNo: "22",
    q: "Which article was added to provide the right to education?",
    options: ["Article 25A", "Article 10A", "Article 19A", "Article 140A"],
    answer: "A",
    explanation: ""
  },
  {
    id: 263, topic: 6, srcNo: "28",
    q: "What was the main purpose of giving more powers to provinces?",
    options: ["To increase military control", "To end the federation", "To allow provinces to manage more of their own affairs", "To remove provincial assemblies"],
    answer: "C",
    explanation: ""
  },
  {
    id: 264, topic: 6, srcNo: "29",
    q: "Did the 18th Amendment abolish the Senate?",
    options: ["Only for one year", "No", "Only in 2010", "Yes"],
    answer: "B",
    explanation: ""
  },
  {
    id: 265, topic: 6, srcNo: "30",
    q: "Did the 18th Amendment abolish the National Assembly?",
    options: ["No", "Only during elections", "Yes", "Only in the provinces"],
    answer: "A",
    explanation: ""
  },
  {
    id: 266, topic: 6, srcNo: "31",
    q: "What is meant by provincial autonomy?",
    options: ["Provinces leave the federation", "Provinces have no central government", "Provinces receive greater powers to manage their own affairs", "Provinces become separate countries"],
    answer: "C",
    explanation: ""
  },
  {
    id: 267, topic: 6, srcNo: "38",
    q: "Who was responsible to the appointment process for superior court judges?",
    options: ["It was given to provincial Governors", "Judges became directly elected", "It was given completely to the President", "Judicial Commission"],
    answer: "D",
    explanation: ""
  },
  {
    id: 268, topic: 6, srcNo: "40",
    q: "Which constitutional system did the 18th Amendment aim to strengthen?",
    options: ["Parliamentary system", "Monarchy", "Military system", "Presidential system"],
    answer: "A",
    explanation: ""
  },
  {
    id: 269, topic: 6, srcNo: "43",
    q: "What was the main purpose of changing the name of NWFP?",
    options: ["To create a new country", "To give the province a new name based on its regional identity", "To transfer it to Punjab", "To divide the province"],
    answer: "B",
    explanation: ""
  },
  {
    id: 270, topic: 6, srcNo: "44",
    q: "Which institution is responsible for organising elections under the Constitution?",
    options: ["National Finance Commission", "Election Commission of Pakistan", "Council of Islamic Ideology", "Council of Common Interests"],
    answer: "B",
    explanation: ""
  },
  {
    id: 271, topic: 6, srcNo: "47",
    q: "What was the role of the Parliamentary Committee on Constitutional Reforms?",
    options: ["To appoint the Prime Minister", "To establish military rule", "To prepare recommendations for constitutional changes", "To conduct general elections"],
    answer: "C",
    explanation: ""
  },
  {
    id: 272, topic: 6, srcNo: "49",
    q: "What was the overall effect of the 18th Amendment on the federal system?",
    options: ["It ended federalism", "It made Pakistan a unitary state", "It abolished provincial assemblies", "It strengthened provincial autonomy within the federation"],
    answer: "D",
    explanation: ""
  },
  {
    id: 273, topic: 6, srcNo: "50",
    q: "Why is the 18th Amendment important in Pakistan's constitutional history?",
    options: ["It created Pakistan", "It introduced the first Constitution", "It ended the Constitution of 1973", "It strengthened parliamentary democracy and provincial autonomy"],
    answer: "D",
    explanation: ""
  },
];

/* =====================================================================
   APP LOGIC
   ===================================================================== */
'use strict';

const LETTERS = ['A', 'B', 'C', 'D'];
const SESSION_KEY = 'icpMcq.session.v2';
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

function poolForTopics(topicIds) {
  const set = new Set(topicIds.map((t) => String(t)));
  return USABLE.filter((q) => set.has(String(q.topic)));
}

/* Pick `count` random questions (or all, if fewer are available).
   When multiple topics are provided, distribute questions evenly across them
   via randomized round-robin, then shuffle the combined quiz. */
function pickQuestions(count, topic) {
  const pool = poolFor(topic);
  return shuffle(pool).slice(0, Math.min(count, pool.length)).map((q) => q.id);
}

function pickQuestionsFromTopics(count, topicIds) {
  const pools = shuffle(topicIds.map((t) => shuffle(poolFor(t))).filter((p) => p.length > 0));
  if (!pools.length) return [];
  const totalAvailable = pools.reduce((sum, p) => sum + p.length, 0);
  const target = Math.min(count, totalAvailable);
  const picked = [];
  const cursors = pools.map(() => 0);

  while (picked.length < target) {
    let progressed = false;
    for (let i = 0; i < pools.length && picked.length < target; i++) {
      if (cursors[i] < pools[i].length) {
        picked.push(pools[i][cursors[i]++].id);
        progressed = true;
      }
    }
    if (!progressed) break;
  }
  return shuffle(picked);
}

/* ---------- State ---------- */
let state = null;       // current test
let lastConfig = null;  // to support "Retake Test"
let lastWrongIds = [];  // to support "Practise My Mistakes"

function buildBalancedTargets(n) {
  const arr = [];
  const full = Math.floor(n / 4);
  for (let i = 0; i < full; i++) arr.push(0, 1, 2, 3);
  const rem = shuffle([0, 1, 2, 3]).slice(0, n % 4);
  for (let i = 0; i < rem.length; i++) arr.push(rem[i]);
  let res = shuffle(arr);
  // Break any 3-in-a-row runs so answer positions never feel repetitive
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 2; i < res.length; i++) {
      if (res[i] === res[i - 1] && res[i] === res[i - 2]) {
        const swapIdx = res.findIndex((v, k) => k !== i && v !== res[i] &&
          (k < 2 || !(res[k - 1] === res[i] && res[k - 2] === res[i])));
        if (swapIdx !== -1) [res[i], res[swapIdx]] = [res[swapIdx], res[i]];
      }
    }
  }
  return res;
}

function buildOptionOrders(ids) {
  const targets = buildBalancedTargets(ids.length);
  return ids.map((id, idx) => {
    const q = BANK_BY_ID.get(id);
    const origCorrect = letterIndex(q.answer);
    const targetSlot = targets[idx];
    const wrongs = shuffle([0, 1, 2, 3].filter((k) => k !== origCorrect));
    const order = new Array(4);
    order[targetSlot] = origCorrect;
    let wi = 0;
    for (let k = 0; k < 4; k++) {
      if (k !== targetSlot) order[k] = wrongs[wi++];
    }
    return order;
  });
}

function getPresented(s, pos) {
  const q = BANK_BY_ID.get(s.ids[pos]);
  const order = (s.orders && s.orders[pos]) ? s.orders[pos] : [0, 1, 2, 3];
  const options = order.map((origIdx) => q.options[origIdx]);
  const correctIdx = order.indexOf(letterIndex(q.answer));
  return { q, options, correctIdx, correctLetter: LETTERS[correctIdx] };
}

function newState(ids, config) {
  return {
    ids: ids,
    orders: buildOptionOrders(ids),
    answers: new Array(ids.length).fill(null), // display index (0-3) chosen by user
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
    if (s.answers[i] !== null) {
      attempted++;
      const { correctIdx } = getPresented(s, i);
      if (s.answers[i] === correctIdx) correct++;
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
    if (!Array.isArray(s.orders) || s.orders.length !== s.ids.length ||
      !s.orders.every((o) => Array.isArray(o) && o.length === 4)) return null;
    return s;
  } catch (e) { return null; }
}
function savePrefs(prefs) {
  try { localStorage.setItem(COUNT_KEY, JSON.stringify(prefs)); } catch (e) { /* ignore */ }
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

function getTopicMode() {
  const checked = document.querySelector('input[name="topicMode"]:checked');
  return checked ? checked.value : 'all';
}

function getSelectedMultiTopics() {
  return [...document.querySelectorAll('#multiTopicList input[type="checkbox"]:checked')]
    .map((cb) => parseInt(cb.value, 10));
}

function updateTopicModeUI() {
  const mode = getTopicMode();
  $('singleTopicWrap').classList.toggle('hidden', mode !== 'single');
  $('multiTopicWrap').classList.toggle('hidden', mode !== 'multiple');
  updateMultiSelectionUI();
  updateAvailableNote();
}

function updateMultiSelectionUI() {
  const selected = getSelectedMultiTopics();
  document.querySelectorAll('#multiTopicList .topic-check').forEach((row) => {
    const cb = row.querySelector('input[type="checkbox"]');
    row.classList.toggle('is-checked', cb.checked);
  });
  $('multiCountLabel').textContent =
    `${selected.length} topic${selected.length === 1 ? '' : 's'} selected`;

  const sumBox = $('selectedTopicsSummary');
  const chips = $('selectedTopicsChips');
  chips.innerHTML = '';
  if (selected.length > 0) {
    selected.forEach((idx) => chips.appendChild(el('span', 'selected-chip', TOPICS[idx])));
    sumBox.classList.remove('hidden');
  } else {
    sumBox.classList.add('hidden');
  }
}

function updateAvailableNote() {
  const mode = getTopicMode();
  const count = getSelectedCount();
  const note = $('availableNote');
  const startBtn = $('startBtn');

  if (mode === 'multiple') {
    const selected = getSelectedMultiTopics();
    if (!selected.length) {
      note.textContent = 'Select one or more topics above to start the quiz.';
      startBtn.disabled = true;
      return;
    }
    startBtn.disabled = false;
    const available = poolForTopics(selected).length;
    if (available < count) {
      note.textContent = `${available} questions available across ${selected.length} selected topic${selected.length === 1 ? '' : 's'} – all ${available} will be used.`;
    } else if (selected.length > 1) {
      note.textContent = `${available} questions available across ${selected.length} topics. ${count} will be picked evenly and mixed at random.`;
    } else {
      note.textContent = `${available} questions available. ${count} will be picked at random.`;
    }
    return;
  }

  startBtn.disabled = false;
  const topic = mode === 'all' ? 'all' : $('topicSelect').value;
  const available = poolFor(topic).length;
  if (available < count) {
    note.textContent = `${available} questions available for this selection – all ${available} will be used.`;
  } else {
    note.textContent = `${available} questions available. ${count} will be picked at random.`;
  }
}

function initStartScreen() {
  $('bankCount').textContent = USABLE.length;
  $('topicCount').textContent = TOPICS.length;

  const sel = $('topicSelect');
  const multiList = $('multiTopicList');
  sel.innerHTML = '';
  multiList.innerHTML = '';

  TOPICS.forEach((t, i) => {
    const n = poolFor(i).length;
    if (!n) return;

    // Single-topic dropdown option
    const opt = el('option', null, `${t} (${n})`);
    opt.value = String(i);
    sel.appendChild(opt);

    // Multi-topic checkbox row
    const row = el('label', 'topic-check');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.value = String(i);
    cb.addEventListener('change', () => {
      updateMultiSelectionUI();
      updateAvailableNote();
    });
    row.appendChild(cb);
    row.appendChild(el('span', 'topic-check-name', t));
    row.appendChild(el('span', 'topic-check-count', `${n} Qs`));
    multiList.appendChild(row);
  });

  const prefs = loadPrefs();
  if (prefs) {
    const r = document.querySelector(`input[name="count"][value="${prefs.count}"]`);
    if (r) r.checked = true;
    if (prefs.mode) {
      const mr = document.querySelector(`input[name="topicMode"][value="${prefs.mode}"]`);
      if (mr) mr.checked = true;
    } else if (prefs.topic && prefs.topic !== 'all') {
      const mr = document.querySelector('input[name="topicMode"][value="single"]');
      if (mr) mr.checked = true;
    }
    if (prefs.topic !== undefined && [...sel.options].some((o) => o.value === String(prefs.topic))) {
      sel.value = String(prefs.topic);
    }
    if (Array.isArray(prefs.topics)) {
      const wanted = new Set(prefs.topics.map(String));
      multiList.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.checked = wanted.has(cb.value);
      });
    }
  }
  updateTopicModeUI();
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
  } else if (config.mode === 'multiple') {
    ids = pickQuestionsFromTopics(config.count, config.topics || []);
  } else {
    ids = pickQuestions(config.count, config.mode === 'single' ? config.topic : 'all');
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
  const total = state.ids.length;
  const pos = state.index;
  const { q, options } = getPresented(state, pos);

  $('qCounter').textContent = `Question ${pos + 1} of ${total}`;
  updateProgress();
  updateLiveScore();

  $('qTopic').textContent = topicLabel(q.topic);
  $('qText').textContent = q.q;

  const box = $('optionsBox');
  box.innerHTML = '';
  options.forEach((opt, i) => {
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
  const { q, options, correctIdx, correctLetter } = getPresented(state, state.index);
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
    ? `Well done. The correct answer is ${correctLetter}) ${options[correctIdx]}`
    : `You chose ${LETTERS[choice]}) ${options[choice]}. The correct answer is ${correctLetter}) ${options[correctIdx]}`;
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
    state.answers[i] !== getPresented(state, i).correctIdx);
  $('mistakesBtn').classList.toggle('hidden', lastWrongIds.length === 0);

  renderReview();
  showScreen('resultScreen');
  requestAnimationFrame(() => requestAnimationFrame(() => {
    ring.style.strokeDashoffset = String(circ * (1 - r.percent / 100));
  }));
}

function buildReviewItem(pos, chosen) {
  const { q, options, correctIdx, correctLetter } = getPresented(state, pos);
  const isCorrect = chosen === correctIdx;
  const item = el('div', 'review-item ' + (isCorrect ? 'r-correct' : 'r-wrong'));

  const head = el('div', 'review-head');
  head.appendChild(el('span', 'review-num', `Question ${pos + 1}`));
  head.appendChild(el('span', 'review-status', isCorrect ? '✔ Correct' : '✖ Wrong'));
  item.appendChild(head);
  item.appendChild(el('span', 'topic-badge', topicLabel(q.topic)));
  item.appendChild(el('div', 'review-q', q.q));

  const ul = el('ul', 'review-opts');
  options.forEach((opt, i) => {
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
    sum.appendChild(el('div', 'ys', `Your answer: ${LETTERS[chosen]}) ${options[chosen]}`));
  }
  sum.appendChild(el('div', 'ca', `Correct answer: ${correctLetter}) ${options[correctIdx]}`));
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
    const chosen = state.answers[pos];
    if (chosen === null) return;
    const { correctIdx } = getPresented(state, pos);
    fragAll.appendChild(buildReviewItem(pos, chosen));
    if (chosen !== correctIdx) {
      wrongCount++;
      fragWrong.appendChild(buildReviewItem(pos, chosen));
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
    const mode = getTopicMode();
    const topic = $('topicSelect').value;
    const topics = getSelectedMultiTopics();

    if (mode === 'multiple' && !topics.length) {
      toast('Please select at least one topic.');
      return;
    }

    savePrefs({ count, mode, topic, topics });
    const config = mode === 'multiple'
      ? { type: 'random', count, mode, topics }
      : { type: 'random', count, mode, topic: mode === 'single' ? topic : 'all' };
    const begin = () => startTest(config);
    if (loadSession()) {
      confirmDialog('Start a new test?', 'Your unfinished test will be discarded.', 'Start new', begin);
    } else {
      begin();
    }
  });
  document.querySelectorAll('input[name="count"]').forEach((r) => r.addEventListener('change', updateAvailableNote));
  document.querySelectorAll('input[name="topicMode"]').forEach((r) => r.addEventListener('change', updateTopicModeUI));
  $('topicSelect').addEventListener('change', updateAvailableNote);
  $('selectAllTopicsBtn').addEventListener('click', () => {
    document.querySelectorAll('#multiTopicList input[type="checkbox"]').forEach((cb) => { cb.checked = true; });
    updateMultiSelectionUI();
    updateAvailableNote();
  });
  $('clearTopicsBtn').addEventListener('click', () => {
    document.querySelectorAll('#multiTopicList input[type="checkbox"]').forEach((cb) => { cb.checked = false; });
    updateMultiSelectionUI();
    updateAvailableNote();
  });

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
