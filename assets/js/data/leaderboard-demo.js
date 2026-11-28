/**
 * DEMO LEADERBOARD DATA - FOR DESIGN PREVIEW ONLY
 *
 * Every name and amount in this file is SAMPLE data. They are not real members and not real earnings.
 * It is used ONLY while config.js > demo.enabled is true (the site shows a "Demo Website" label then).
 *
 * HOW IT CHANGES BY ITSELF (no editing needed):
 *   WEEKLY   - every 7 days (same week boundary as the "This week: 28 Nov - 4 Dec" label) the page shows a
 *              NEW set of 100 names, and every amount moves up or down by 1,000 - 3,000 compared with the
 *              same rank in the week before.
 *   MONTHLY  - on the 1st of every month (Bangladesh time) a NEW set of 100 names is shown, and every
 *              amount moves up or down by 1,000 - 3,000 compared with the same rank the month before.
 *   RANGE    - weekly and monthly amounts never leave their own 10,000 band. An amount of 10,500 can only
 *              move between 10,000 and 20,000; 36,985 only between 30,000 and 40,000; 267,375 only between
 *              260,000 and 270,000. So the amounts never grow or shrink out of control.
 *   ALL-TIME - the same 100 names stay; every month each member's total grows by 10,000 - 50,000.
 *              It only ever goes up, never down.
 *   NAMES    - taken from a large pool (Bangladesh, India, Pakistan and a few other countries; boys and girls).
 *   The numbers below (BASE) are what is shown during the week / month the site was prepared
 *   (week 28 Nov - 4 Dec 2026, and November 2026). Everything after that is calculated from them, always
 *   the same for every visitor, so nothing needs to be uploaded again.
 *
 * TO GO LIVE: set demo.enabled to false in config.js (or delete the line that loads this file in
 * leaderboard.html) and put real, approved member earnings in assets/js/data/leaderboard.js.
 */
(function () {
  if (!(window.EARNOVA && window.EARNOVA.demo && window.EARNOVA.demo.enabled === true)) {
    return;
  }

var BASE = {

  weekly: [
    { name: 'Arif Mondol', earned: 36985 },
    { name: 'Rupa Adhikari', earned: 36067 },
    { name: 'Mehmet Yilmaz', earned: 35661 },
    { name: 'Rayhan Mridha', earned: 34677 },
    { name: 'Pierre Dubois', earned: 34024 },
    { name: 'Mehzabin Alam', earned: 33447 },
    { name: 'Ivan Petrov', earned: 32477 },
    { name: 'Tanmoy Dhar', earned: 31993 },
    { name: 'Camila Costa', earned: 31399 },
    { name: 'Hasan Kader', earned: 30568 },
    { name: 'Abdullah Alam', earned: 29882 },
    { name: 'Jack Thompson', earned: 29359 },
    { name: 'Humayra Alam', earned: 28802 },
    { name: 'Lavanya Baidya', earned: 28048 },
    { name: 'Chaitali Mitra', earned: 27261 },
    { name: 'Aarav Sharma', earned: 26624 },
    { name: 'Arnab Mondal', earned: 26254 },
    { name: 'Sana Javed', earned: 25581 },
    { name: 'Sadia Siddique', earned: 25073 },
    { name: 'Bilal Ahmad', earned: 24388 },
    { name: 'Mehzabin Parvin', earned: 23713 },
    { name: 'Sanjida Khan', earned: 23201 },
    { name: 'Al-Amin Mallik', earned: 22744 },
    { name: 'Tasnim Talukder', earned: 22103 },
    { name: 'Camille Laurent', earned: 21766 },
    { name: 'Abir Alam', earned: 21243 },
    { name: 'Samrat Rakshit', earned: 20518 },
    { name: 'Maryam Aslam', earned: 20035 },
    { name: 'Pratik Dey', earned: 19747 },
    { name: 'Marjia Islam', earned: 19141 },
    { name: 'Adrija Kundu', earned: 18710 },
    { name: 'Rifat Islam', earned: 18329 },
    { name: 'Abir Rashid', earned: 17763 },
    { name: 'Mahnoor Siddique', earned: 17267 },
    { name: 'Ayesha Parvin', earned: 16975 },
    { name: 'Shreya Karmakar', earned: 16440 },
    { name: 'Priya Nair', earned: 15919 },
    { name: 'Ayan Chowdhury', earned: 15574 },
    { name: 'Nazia Majumder', earned: 15288 },
    { name: 'Soumya Thakur', earned: 14727 },
    { name: 'Naomi Alam', earned: 14474 },
    { name: 'Sara Ahmed', earned: 13973 },
    { name: 'Afnan Khan', earned: 13718 },
    { name: 'Putri Anggraini', earned: 13340 },
    { name: 'Sakura Watanabe', earned: 12895 },
    { name: 'Sourdip Halder', earned: 12663 },
    { name: 'Fahim Mahbub', earned: 12230 },
    { name: 'Riya Dutta', earned: 11872 },
    { name: 'Michael Johnson', earned: 11617 },
    { name: 'Alia Kabir', earned: 11222 },
    { name: 'Hiroshi Tanaka', earned: 11006 },
    { name: 'Sohini Banerjee', earned: 10737 },
    { name: 'Sayan Kar', earned: 10381 },
    { name: 'Ahmad Hakim', earned: 10058 },
    { name: 'Arisha Islam', earned: 9803 },
    { name: 'Rizky Pratama', earned: 9591 },
    { name: 'Usman Tariq', earned: 9349 },
    { name: 'Meher Ahmed', earned: 9020 },
    { name: 'Lucas Silva', earned: 8871 },
    { name: 'Mahnoor Miah', earned: 8633 },
    { name: 'Beatriz Oliveira', earned: 8325 },
    { name: 'Tanha Akter', earned: 8142 },
    { name: 'Muhammad Bhuiyan', earned: 7924 },
    { name: 'David Anderson', earned: 7723 },
    { name: 'Samiul Khandaker', earned: 7503 },
    { name: 'Lucía Fernández', earned: 7330 },
    { name: 'Nibedita Biswas', earned: 7165 },
    { name: 'Mahir Rahman', earned: 6918 },
    { name: 'Anik Banerjee', earned: 6821 },
    { name: 'Nafisa Sultana', earned: 6628 },
    { name: 'Sara Chowdhury', earned: 6489 },
    { name: 'Sumona Alam', earned: 6296 },
    { name: 'Samia Siddique', earned: 6145 },
    { name: 'Abir Haque', earned: 6054 },
    { name: 'Nazia Khan', earned: 5922 },
    { name: 'Kenji Nakamura', earned: 5787 },
    { name: 'Saklain Kader', earned: 5695 },
    { name: 'Hamza Sheikh', earned: 5542 },
    { name: 'Smita Sanyal', earned: 5476 },
    { name: 'Ishita Dasgupta', earned: 5358 },
    { name: 'Sourdip Roy', earned: 5250 },
    { name: 'Meher Hossain', earned: 5184 },
    { name: 'Siti Aminah', earned: 5122 },
    { name: 'Anirban Dutta', earned: 5017 },
    { name: 'Ayan Dey', earned: 4975 },
    { name: 'Lukas Müller', earned: 4894 },
    { name: 'Youssef Haddad', earned: 4856 },
    { name: 'Nandita Bhattacharya', earned: 4783 },
    { name: 'Maisha Sarkar', earned: 4751 },
    { name: 'Sabiha Siddique', earned: 4714 },
    { name: 'Palash Pal', earned: 4673 },
    { name: 'Sabiha Parvin', earned: 4642 },
    { name: 'Ayan Patwary', earned: 4616 },
    { name: 'Ishan Sanyal', earned: 4590 },
    { name: 'Alia Noor', earned: 4580 },
    { name: 'Lavanya Banerjee', earned: 4572 },
    { name: 'Sadia Kabir', earned: 4564 },
    { name: 'Nusrat Chowdhury', earned: 4556 },
    { name: 'Mateo Rodríguez', earned: 4548 },
    { name: 'Ayan Singha', earned: 4540 }
  ],

  monthly: [
    { name: 'Rudra Karmakar', earned: 267375 },
    { name: 'Kamrul Uddin', earned: 262047 },
    { name: 'Nafis Khandaker', earned: 256813 },
    { name: 'Angela Garcia', earned: 251555 },
    { name: 'Naomi Rahman', earned: 246493 },
    { name: 'Dewi Lestari', earned: 241247 },
    { name: 'Rafia Ahmed', earned: 236016 },
    { name: 'Wei Chen', earned: 230767 },
    { name: 'Sayan Seal', earned: 227649 },
    { name: 'Nusaiba Parvin', earned: 220922 },
    { name: 'Inaya Sarkar', earned: 217159 },
    { name: 'Jessica Miller', earned: 213205 },
    { name: 'Ethan Harris', earned: 207723 },
    { name: 'Partha Ghosh', earned: 204759 },
    { name: 'Saugata Biswas', earned: 198286 },
    { name: 'Mahir Mahbub', earned: 194424 },
    { name: 'Dolon Debnath', earned: 190820 },
    { name: 'Yasmin Khan', earned: 186894 },
    { name: 'Inaya Rahman', earned: 182018 },
    { name: 'Ayan Sen', earned: 178777 },
    { name: 'Rajat Dasgupta', earned: 174232 },
    { name: 'Fariha Sultana', earned: 171029 },
    { name: 'Ramesh Adhikari', earned: 166889 },
    { name: 'Samia Hossain', earned: 162470 },
    { name: 'Emily Taylor', earned: 158325 },
    { name: 'Abhijit Singha', earned: 155426 },
    { name: 'Partha Karmakar', earned: 150493 },
    { name: 'Emma Lewis', earned: 147667 },
    { name: 'Maria Siddique', earned: 143833 },
    { name: 'Abdulrahman Al-Otaibi', earned: 140829 },
    { name: 'Charlotte Brown', earned: 136769 },
    { name: 'Hossain Bepari', earned: 133743 },
    { name: 'Ishika Patra', earned: 130227 },
    { name: 'Indraneil Basu', earned: 126864 },
    { name: 'Muntaha Alam', earned: 124071 },
    { name: 'Rumana Miah', earned: 121060 },
    { name: 'Sanjida Sarkar', earned: 118898 },
    { name: 'Ishika Dutta', earned: 115324 },
    { name: 'Sneha Kulkarni', earned: 111974 },
    { name: 'Maria Santos', earned: 110176 },
    { name: 'Harry Davies', earned: 106401 },
    { name: 'Indraneil Ghosh', earned: 104625 },
    { name: 'Ayan Seal', earned: 101307 },
    { name: 'Fahim Miah', earned: 99074 },
    { name: 'Sourav Das', earned: 96883 },
    { name: 'Rudra Aich', earned: 93613 },
    { name: 'Arnab Rakshit', earned: 91529 },
    { name: 'Palash Bhowmik', earned: 89548 },
    { name: 'Fatema Alam', earned: 87323 },
    { name: 'Maisha Sheikh', earned: 84997 },
    { name: 'Ayesha Siddiqui', earned: 82222 },
    { name: 'Sohan Ahmed', earned: 81083 },
    { name: 'Shaunak Debnath', earned: 78075 },
    { name: 'Elif Demir', earned: 76127 },
    { name: 'Priyanka Bagchi', earned: 74759 },
    { name: 'Abir Mazid', earned: 73047 },
    { name: 'Noura Al-Shehri', earned: 70682 },
    { name: 'Vikram Singh', earned: 69399 },
    { name: 'Zainab Bello', earned: 67135 },
    { name: 'Nayana Rudra', earned: 65447 },
    { name: 'Fahim Haider', earned: 63925 },
    { name: 'Ridwan Kabir', earned: 62351 },
    { name: 'James Wilson', earned: 61305 },
    { name: 'Tanmoy Rakshit', earned: 59790 },
    { name: 'Pratik Ghosh', earned: 57960 },
    { name: 'Anupam Nath', earned: 56818 },
    { name: 'Nur Aisyah', earned: 55472 },
    { name: 'Mou Debnath', earned: 54222 },
    { name: 'Anjali Thapa', earned: 53083 },
    { name: 'Zara Sultana', earned: 51517 },
    { name: 'Tanha Hasan', earned: 50485 },
    { name: 'Khalid Al-Mansoori', earned: 49494 },
    { name: 'Rahul Halder', earned: 48766 },
    { name: 'Amelia Walker', earned: 47408 },
    { name: 'Saugata Ganguly', earned: 46764 },
    { name: 'Giulia Bianchi', earned: 45965 },
    { name: 'Mizan Kabir', earned: 44876 },
    { name: 'Yuki Sato', earned: 44288 },
    { name: 'Rajat Chattopadhyay', earned: 43341 },
    { name: 'Rahul Biswas', earned: 42852 },
    { name: 'Afnan Patwary', earned: 42196 },
    { name: 'Mizan Mahbub', earned: 41669 },
    { name: 'Sharif Mallik', earned: 40870 },
    { name: 'Foysal Sheikh', earned: 40490 },
    { name: 'Abhishek Roychowdhury', earned: 39949 },
    { name: 'Min-jun Kim', earned: 39627 },
    { name: 'Sara Islam', earned: 39201 },
    { name: 'Deb Debnath', earned: 38727 },
    { name: 'Rupsa Lahiri', earned: 38454 },
    { name: 'Fatema Chowdhury', earned: 38130 },
    { name: 'Sanchari Sanyal', earned: 37929 },
    { name: 'Samia Rashid', earned: 37707 },
    { name: 'Sagnik Dutta', earned: 37527 },
    { name: 'Rudra Dey', earned: 37355 },
    { name: 'Sayantika Jana', earned: 37275 },
    { name: 'Daniel Martinez', earned: 37217 },
    { name: 'Ananya Ghosh', earned: 37159 },
    { name: 'Seo-yeon Park', earned: 37101 },
    { name: 'Afia Islam', earned: 37043 },
    { name: 'Arif Mondol', earned: 36985 }
  ],

  allTime: [
    { name: 'Shawon Islam', earned: 158975130 },
    { name: 'Maria Parvin', earned: 155692228 },
    { name: 'Nibedita Roychowdhury', earned: 152841260 },
    { name: 'Mehedi Sikder', earned: 150828605 },
    { name: 'Disha Roychowdhury', earned: 147441010 },
    { name: 'Mehedi Patwary', earned: 144408383 },
    { name: 'Adrija Thakur', earned: 141569350 },
    { name: 'Payel Karmakar', earned: 139317401 },
    { name: 'Saklain Noor', earned: 135894523 },
    { name: 'Tirtha Roy', earned: 133702063 },
    { name: 'Mehzabin Khan', earned: 131087728 },
    { name: 'Afnan Sheikh', earned: 129144635 },
    { name: 'Imran Qureshi', earned: 126694188 },
    { name: 'Rifat Majumder', earned: 123995624 },
    { name: 'Srishti Biswas', earned: 121571029 },
    { name: 'Layla Mahmoud', earned: 119131321 },
    { name: 'Mehzabin Sheikh', earned: 116074895 },
    { name: 'Amina Okafor', earned: 113847828 },
    { name: 'Fatimah Al-Qahtani', earned: 112359476 },
    { name: 'Mariam Al-Suwaidi', earned: 109472131 },
    { name: 'Tanjila Sarkar', earned: 107862800 },
    { name: 'Sakib Munshi', earned: 105454658 },
    { name: 'Tanmoy Roychowdhury', earned: 102884563 },
    { name: 'Nusaiba Karim', earned: 100548391 },
    { name: 'Meghla Roy', earned: 98278094 },
    { name: 'Samiul Sheikh', earned: 96558407 },
    { name: 'Iffat Talukder', earned: 94286621 },
    { name: 'Bikash Shrestha', earned: 92601050 },
    { name: 'Ashley Moore', earned: 91066515 },
    { name: 'Neel Seal', earned: 88428825 },
    { name: 'Sohini Pal', earned: 87087486 },
    { name: 'Indraneil Dutta', earned: 84977724 },
    { name: 'Lavanya Neogi', earned: 83293865 },
    { name: 'Sneha Bhowmik', earned: 81503381 },
    { name: 'Joya Mitra', earned: 79974915 },
    { name: 'Mohammed Al-Harbi', earned: 78305427 },
    { name: 'Imran Talukder', earned: 76629356 },
    { name: 'Anik Poddar', earned: 75004942 },
    { name: 'Zubayer Chowdhury', earned: 73081991 },
    { name: 'Sabiha Majumder', earned: 71693804 },
    { name: 'Yasin Kader', earned: 70532395 },
    { name: 'Nayana Saha', earned: 68385661 },
    { name: 'Emre Kaya', earned: 67068731 },
    { name: 'Li Na', earned: 65939552 },
    { name: 'Sanchari Mukherjee', earned: 64400539 },
    { name: 'Sagnik Chattopadhyay', earned: 63015183 },
    { name: 'Rafi Mazid', earned: 61673128 },
    { name: 'Farhan Hossain', earned: 60214795 },
    { name: 'Lena Fischer', earned: 59386524 },
    { name: 'Samrat Banik', earned: 57941773 },
    { name: 'Carlos Hernández', earned: 56789522 },
    { name: 'Jannat Mahmud', earned: 55620508 },
    { name: 'Olivia Clark', earned: 54150463 },
    { name: 'Juan Dela Cruz', earned: 53013806 },
    { name: 'Sharmin Chowdhury', earned: 52330671 },
    { name: 'Anna Schmidt', earned: 51339733 },
    { name: 'Gabriel Souza', earned: 50022230 },
    { name: 'Shawon Molla', earned: 49158912 },
    { name: 'Sophie Evans', earned: 48345831 },
    { name: 'Disha Chakraborty', earned: 47450676 },
    { name: 'Arjun Reddy', earned: 46248125 },
    { name: 'Rohan Mehta', earned: 45706792 },
    { name: 'Rakib Hossain', earned: 44557877 },
    { name: 'Meher Islam', earned: 44040502 },
    { name: 'Kavya Menon', earned: 43195785 },
    { name: 'Zubayer Mahbub', earned: 42357758 },
    { name: 'Rajat Sen', earned: 41524744 },
    { name: 'Felix Wagner', earned: 41045648 },
    { name: 'Mushfiq Sheikh', earned: 40095810 },
    { name: 'Shuvo Nath', earned: 39511828 },
    { name: 'Mushfiq Rahman', earned: 39065868 },
    { name: 'Nadia Khalil', earned: 38435685 },
    { name: 'Ayan Chattopadhyay', earned: 37909611 },
    { name: 'Rumana Khan', earned: 37405010 },
    { name: 'Olga Ivanova', earned: 36836175 },
    { name: 'Rashed Khan', earned: 36411265 },
    { name: 'Tirtha Sen', earned: 35753162 },
    { name: 'Fatema Rashid', earned: 35315576 },
    { name: 'Mehedi Anwar', earned: 34990055 },
    { name: 'Rafi Sarder', earned: 34666682 },
    { name: 'Rudra Banik', earned: 34238930 },
    { name: 'Raisa Khan', earned: 33929536 },
    { name: 'Hossain Sawdagar', earned: 33675743 },
    { name: 'Ananya Iyer', earned: 33275142 },
    { name: 'Mostafiz Khan', earned: 33082431 },
    { name: 'Tunde Adeyemi', earned: 32837236 },
    { name: 'Mahir Howlader', earned: 32581269 },
    { name: 'Shaunak Thakur', earned: 32350443 },
    { name: 'Rishabh Adhikari', earned: 32241438 },
    { name: 'Budi Santoso', earned: 32086961 },
    { name: 'Saugata Patra', earned: 31935019 },
    { name: 'Mark Reyes', earned: 31759701 },
    { name: 'Hasan Chowdhury', earned: 31683564 },
    { name: 'Anik Lahiri', earned: 31588588 },
    { name: 'Siam Hossain', earned: 31554935 },
    { name: 'Chaitali Lahiri', earned: 31523040 },
    { name: 'Adiba Sarkar', earned: 31491145 },
    { name: 'Maisha Akter', earned: 31459250 },
    { name: 'Koushik Aich', earned: 31427355 },
    { name: 'Hina Malik', earned: 31395460 }
  ]
};

/* ------------------------------------------------------------------------------------------------ */
/* Automatic weekly / monthly changes                                                               */
/* ------------------------------------------------------------------------------------------------ */

var DAY = 24 * 60 * 60 * 1000;
var BD_OFFSET = 6 * 60 * 60 * 1000; /* Bangladesh time, UTC+6 (same as pages/leaderboard.js) */
var BASE_WEEK = 1;                  /* BASE.weekly belongs to week number 1 = the week after settings.startDate */
var BASE_YEAR = 2026;               /* BASE.monthly and BASE.allTime belong to November 2026 */
var BASE_MONTH = 10;                /* 0 = January ... 10 = November */

var WEEK_STEP = [1000, 3000];       /* weekly: every amount moves by this much each week (up or down) */
var MONTH_STEP = [1000, 3000];      /* monthly: every amount moves by this much each month (up or down) */
var BAND = 10000;                   /* weekly + monthly: an amount stays inside its own 10,000 band */
var ALLTIME_GROWTH = [10000, 50000]; /* all-time: every member gains this much each month (never loses) */

/*
 * Name pool. Every group has boys' first names, girls' first names and surnames; a full name is
 * "first surname", so one group gives (boys + girls) x surnames different names:
 *   Bangladesh 32+32 first names x 24 surnames = 1,536 names
 *   India      40+40 first names x 25 surnames = 2,000 names (1,000 boys + 1,000 girls)
 *   Pakistan   40+40 first names x 25 surnames = 2,000 names (1,000 boys + 1,000 girls)
 * plus Turkey, Russia, France, Brazil and England.
 * "share" = how many of every 100 leaderboard names come from that group.
 */
var NAME_GROUPS = [
  { share: 30,
    boys: ['Rafiq', 'Tanvir', 'Sabbir', 'Mahin', 'Imran', 'Jahid', 'Sajid', 'Fahim', 'Arman', 'Shakib', 'Mahmud', 'Nayeem', 'Rakib', 'Sohel', 'Masud', 'Kamrul', 'Rubel', 'Tareq', 'Mizanur', 'Shamim', 'Habib', 'Anik', 'Rasel', 'Shuvo', 'Nahid', 'Faruk', 'Monir', 'Jewel', 'Hasan', 'Mehedi', 'Sourav', 'Zahid'],
    girls: ['Nusrat', 'Farhana', 'Tasnim', 'Shirin', 'Rumana', 'Nabila', 'Sumaiya', 'Mahzabin', 'Sadia', 'Jannat', 'Ritu', 'Tania', 'Lamia', 'Mim', 'Shapla', 'Sharmin', 'Popy', 'Rima', 'Moushumi', 'Nasrin', 'Taslima', 'Afrin', 'Mitu', 'Fariha', 'Samira', 'Tahmina', 'Jarin', 'Anika', 'Sumi', 'Rokeya', 'Bithi', 'Sabina'],
    last: ['Hossain', 'Rahman', 'Chowdhury', 'Sarker', 'Biswas', 'Talukder', 'Majumder', 'Akhter', 'Islam', 'Ahmed', 'Sheikh', 'Bhuiyan', 'Mollah', 'Siddiqui', 'Haque', 'Miah', 'Khan', 'Uddin', 'Alam', 'Karim', 'Mondol', 'Roy', 'Das', 'Sikder'] },
  { share: 25,
    boys: ['Aarav', 'Vivaan', 'Aditya', 'Arjun', 'Rohan', 'Karan', 'Rahul', 'Amit', 'Vikram', 'Sanjay', 'Rajesh', 'Suresh', 'Ramesh', 'Manish', 'Nikhil', 'Siddharth', 'Harsh', 'Yash', 'Pranav', 'Ishaan', 'Kabir', 'Dev', 'Varun', 'Gaurav', 'Ankit', 'Deepak', 'Mohit', 'Naveen', 'Prakash', 'Sandeep', 'Tarun', 'Utkarsh', 'Vishal', 'Akash', 'Ravi', 'Sunil', 'Anil', 'Ajay', 'Piyush', 'Rishabh'],
    girls: ['Ananya', 'Diya', 'Isha', 'Kavya', 'Meera', 'Neha', 'Pooja', 'Priya', 'Riya', 'Sakshi', 'Shreya', 'Sneha', 'Tanvi', 'Aditi', 'Anjali', 'Bhavna', 'Divya', 'Garima', 'Heena', 'Jyoti', 'Kritika', 'Lakshmi', 'Madhuri', 'Nandini', 'Pallavi', 'Radhika', 'Sapna', 'Swati', 'Trisha', 'Uma', 'Vandana', 'Yamini', 'Aarti', 'Deepika', 'Kajal', 'Komal', 'Mansi', 'Nisha', 'Preeti', 'Simran'],
    last: ['Sharma', 'Verma', 'Gupta', 'Singh', 'Kumar', 'Patel', 'Shah', 'Mehta', 'Joshi', 'Desai', 'Reddy', 'Nair', 'Iyer', 'Menon', 'Rao', 'Ghosh', 'Banerjee', 'Agarwal', 'Jain', 'Kapoor', 'Malhotra', 'Chopra', 'Bhatt', 'Trivedi', 'Mukherjee'] },
  { share: 20,
    boys: ['Ali', 'Ahmed', 'Hassan', 'Hussain', 'Usman', 'Bilal', 'Hamza', 'Faisal', 'Imran', 'Kamran', 'Zubair', 'Tariq', 'Asif', 'Adnan', 'Waqas', 'Shahid', 'Naveed', 'Junaid', 'Saad', 'Danish', 'Fahad', 'Arslan', 'Haris', 'Rizwan', 'Shoaib', 'Zeeshan', 'Talha', 'Owais', 'Salman', 'Farhan', 'Noman', 'Raza', 'Umair', 'Waleed', 'Anwar', 'Khalid', 'Rashid', 'Nadeem', 'Sajid', 'Yasir'],
    girls: ['Ayesha', 'Fatima', 'Zainab', 'Maryam', 'Hira', 'Sana', 'Noor', 'Iqra', 'Mehwish', 'Sadia', 'Bushra', 'Nimra', 'Rabia', 'Amna', 'Hina', 'Saima', 'Farah', 'Sidra', 'Mahnoor', 'Laiba', 'Areeba', 'Anum', 'Kinza', 'Mariam', 'Aliza', 'Dua', 'Eman', 'Fiza', 'Huma', 'Khadija', 'Madiha', 'Nadia', 'Rida', 'Samina', 'Tahira', 'Uzma', 'Warda', 'Yumna', 'Zara', 'Zoya'],
    last: ['Khan', 'Malik', 'Sheikh', 'Qureshi', 'Butt', 'Chaudhry', 'Mirza', 'Ansari', 'Siddiqui', 'Farooqi', 'Hashmi', 'Rizvi', 'Zaidi', 'Baig', 'Javed', 'Nawaz', 'Aslam', 'Iqbal', 'Bhatti', 'Raja', 'Abbasi', 'Gillani', 'Niazi', 'Cheema', 'Lodhi'] },
  { share: 6,
    boys: ['Emre', 'Burak', 'Murat', 'Cem', 'Serkan', 'Kaan', 'Onur', 'Baran'],
    girls: ['Elif', 'Zeynep', 'Ayse', 'Deniz', 'Merve', 'Selin', 'Gizem', 'Esra'],
    last: ['Kaya', 'Demir', 'Sahin', 'Celik', 'Yildiz', 'Aydin', 'Ozturk', 'Arslan', 'Dogan', 'Kilic', 'Polat', 'Korkmaz', 'Erdogan', 'Aksoy', 'Tekin', 'Gunes'] },
  { share: 6,
    boys: ['Dmitri', 'Sergei', 'Andrei', 'Pavel', 'Nikolai', 'Maxim', 'Viktor', 'Oleg'],
    girls: ['Natalia', 'Olga', 'Irina', 'Svetlana', 'Tatiana', 'Elena', 'Anya', 'Katya'],
    last: ['Ivanov', 'Smirnov', 'Kuznetsov', 'Popov', 'Volkov', 'Sokolov', 'Lebedev', 'Morozov', 'Novikov', 'Fedorov', 'Orlov', 'Egorov', 'Pavlov', 'Kozlov', 'Stepanov', 'Zaitsev'] },
  { share: 4,
    boys: ['Lucas', 'Hugo', 'Louis', 'Jules', 'Antoine', 'Theo', 'Nicolas', 'Julien'],
    girls: ['Camille', 'Chloe', 'Manon', 'Lea', 'Ines', 'Margaux', 'Clara', 'Emma'],
    last: ['Martin', 'Bernard', 'Moreau', 'Laurent', 'Lefevre', 'Garnier', 'Rousseau', 'Fontaine', 'Girard', 'Roux', 'Mercier', 'Faure', 'Blanc', 'Lambert', 'Chevalier', 'Perrin'] },
  { share: 5,
    boys: ['Mateus', 'Gabriel', 'Rafael', 'Thiago', 'Diego', 'Felipe', 'Carlos', 'Andres'],
    girls: ['Beatriz', 'Larissa', 'Juliana', 'Carolina', 'Valentina', 'Isabela', 'Luciana', 'Sofia'],
    last: ['Silva', 'Santos', 'Oliveira', 'Souza', 'Pereira', 'Lima', 'Ferreira', 'Alves', 'Ribeiro', 'Gomes', 'Martins', 'Rocha', 'Carvalho', 'Barbosa', 'Mendes', 'Torres'] },
  { share: 4,
    boys: ['James', 'Ethan', 'Daniel', 'Ryan', 'Connor', 'Nathan', 'Luke', 'Adam'],
    girls: ['Olivia', 'Sophie', 'Grace', 'Hannah', 'Lily', 'Megan', 'Emily', 'Ruby'],
    last: ['Walker', 'Hughes', 'Turner', 'Bennett', 'Cooper', 'Reid', 'Murphy', 'Hayes', 'Foster', 'Morgan', 'Fisher', 'Hunter', 'Palmer', 'Shaw', 'Webb', 'Ellis'] }
];

var NAME_POOLS = NAME_GROUPS.map(function (g) {
  var out = [];

  g.boys.concat(g.girls).forEach(function (first) {
    g.last.forEach(function (last) {
      out.push(first + ' ' + last);
    });
  });

  return out;
});

/* Seeded random numbers: the same seed always gives the same numbers, so every visitor sees the same board. */
function seedOf(a, b, c) {
  var h = 2166136261;

  [a, b, c].forEach(function (n) {
    h ^= (n | 0) + 0x9e3779b9;
    h = Math.imul(h, 16777619);
    h ^= h >>> 13;
  });

  return h >>> 0;
}

function random(seed) {
  var t = seed | 0;

  return function () {
    t = (t + 0x6d2b79f5) | 0;
    var x = Math.imul(t ^ (t >>> 15), 1 | t);

    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;

    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function between(rnd, range) {
  return range[0] + Math.floor(rnd() * (range[1] - range[0] + 1));
}

function byEarned(a, b) {
  return b.earned - a.earned;
}

function shuffled(list, rnd) {
  var pool = list.slice();
  var i;
  var j;
  var tmp;

  for (i = pool.length - 1; i > 0; i--) {
    j = Math.floor(rnd() * (i + 1));
    tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }

  return pool;
}

/**
 * "count" different names for one step (week or month): each group gives its share
 * (Bangladesh 30, India 25, Pakistan 20, others 25 out of 100), then the order is mixed.
 * Salt keeps the weekly and the monthly lists different from each other.
 */
function namesFor(salt, step, count) {
  var rnd = random(seedOf(salt, step, 7));
  var total = NAME_GROUPS.reduce(function (sum, g) { return sum + g.share; }, 0);
  var seen = {};
  var picked = [];

  NAME_GROUPS.forEach(function (g, gi) {
    var want = Math.round((g.share / total) * count);
    var list = shuffled(NAME_POOLS[gi], rnd);
    var i;

    for (i = 0; i < list.length && want > 0; i++) {
      if (!seen[list[i]]) {
        seen[list[i]] = true;
        picked.push(list[i]);
        want--;
      }
    }
  });

  /* Rounding can leave the list a little short or long: top it up from the biggest group, or cut it. */
  var extra = shuffled(NAME_POOLS[0], rnd);
  var k;

  for (k = 0; picked.length < count && k < extra.length; k++) {
    if (!seen[extra[k]]) {
      seen[extra[k]] = true;
      picked.push(extra[k]);
    }
  }

  return shuffled(picked, rnd).slice(0, count);
}

/**
 * Weekly / monthly board for "step" periods after the base period (or before it when step is negative).
 * Step 0 is the base data. Every later step: new names, and each of the 100 amounts moves up or down by a
 * random amount inside "range". Each amount stays inside its own 10,000 band for ever: 10,500 moves only
 * between 10,000 and 20,000, 36,985 only between 30,000 and 40,000. When a move would leave the band it
 * goes the other way instead.
 */
var boardCache = {};

function movingBoard(kind, base, step, range) {
  var key = kind + ':' + step;

  if (boardCache[key]) {
    return boardCache[key];
  }

  var salt = (kind === 'weekly' ? 1 : 2) + (step < 0 ? 10 : 0);
  var steps = Math.abs(step);
  var start = base.map(function (r) { return r.earned; });
  var low = start.map(function (v) { return Math.max(1000, Math.floor(v / BAND) * BAND); });
  var high = start.map(function (v) { return Math.floor(v / BAND) * BAND + BAND; });
  var values = start.slice();
  var k;

  for (k = 1; k <= steps; k++) {
    var rnd = random(seedOf(salt, k, 3));

    values = values.map(function (v, i) {
      var move = between(rnd, range);
      var sign = rnd() < 0.5 ? -1 : 1;
      var next = v + sign * move;

      if (next < low[i] || next > high[i]) {
        next = v - sign * move;
      }

      return Math.min(high[i], Math.max(low[i], next));
    });
  }

  var names = steps === 0 ? base.map(function (r) { return r.name; }) : namesFor(salt, steps, base.length);
  var sorted = values.slice().sort(function (a, b) { return b - a; });

  boardCache[key] = sorted.map(function (v, i) {
    return { name: names[i], earned: v };
  });

  return boardCache[key];
}

/** All-time board: same names; each month every member gains 10,000 - 50,000 more. */
function allTimeBoard(months) {
  var key = 'allTime:' + months;

  if (boardCache[key]) {
    return boardCache[key];
  }

  var totals = BASE.allTime.map(function (r) { return r.earned; });
  var m;

  for (m = 1; m <= months; m++) {
    totals = totals.map(function (v, i) {
      return v + between(random(seedOf(3, m, i)), ALLTIME_GROWTH);
    });
  }

  boardCache[key] = BASE.allTime.map(function (r, i) {
    return { name: r.name, earned: totals[i] };
  }).sort(byEarned);

  return boardCache[key];
}

/** Which week and month the page is showing (same rules as pages/leaderboard.js, Bangladesh time). */
function currentPeriod() {
  var cfg = (window.EARNOVA_LEADERBOARD && window.EARNOVA_LEADERBOARD.settings) || {};
  var parts = String(cfg.startDate || '').split('-');
  var start = Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));

  if (isNaN(start)) {
    start = Date.UTC(2026, 0, 1);
  }

  var forced = parseInt(new URLSearchParams(window.location.search).get('week'), 10);
  var week;
  var ref;

  if (forced > 0) {
    week = forced - 1;
    ref = new Date(start + week * 7 * DAY);
  } else {
    week = Math.max(0, Math.floor((Date.now() + BD_OFFSET - start) / (7 * DAY)));
    ref = new Date(Date.now() + BD_OFFSET);
  }

  return {
    weekStep: week - BASE_WEEK,
    monthStep: (ref.getUTCFullYear() - BASE_YEAR) * 12 + (ref.getUTCMonth() - BASE_MONTH)
  };
}

var board = window.EARNOVA_LEADERBOARD = window.EARNOVA_LEADERBOARD || {};

function define(name, getter) {
  Object.defineProperty(board, name, { configurable: true, enumerable: true, get: getter });
}

define('weekly', function () {
  return movingBoard('weekly', BASE.weekly, currentPeriod().weekStep, WEEK_STEP);
});

define('monthly', function () {
  return movingBoard('monthly', BASE.monthly, currentPeriod().monthStep, MONTH_STEP);
});

define('allTime', function () {
  return allTimeBoard(Math.max(0, currentPeriod().monthStep));
});
})();
