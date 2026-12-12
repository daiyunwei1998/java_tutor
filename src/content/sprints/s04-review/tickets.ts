import type { Ticket } from "../../types";

/*
 * Sprint 4 = CSJava Unit 1–10 review (12/12). Five composite tickets that together cover every Coding Practice
 * exercise of CSJava Units 1–10 (plus the Unit 5/6 Programming Challenges). Mapping: docs/review-1212/.
 * Instructions are short Traditional Chinese on purpose. Reference solutions: tools/solutions/RV-40x/.
 */

const rv401: Ticket = {
  "id": "RV-401",
  "slug": "bug-hunt",
  "title": "R0 找錯快攻",
  "xp": 80,
  "learningGoal": {
    "level": "easy",
    "goal": "Spot the classic compile and logic mistakes from Units 1–8 and explain each fix.",
    "techniques": [
      "int division",
      "= vs ==",
      "loop bounds",
      "array index",
      "ArrayList<Integer>, size(), get()",
      "String equals"
    ]
  },
  "briefing": "**複習 Sprint 第一關：找錯。**\n\n先回答 6 個「這行哪裡錯？」，再修 `FixMe.java` 裡的 8 個錯。每個 method 只有 **1 個錯**。",
  "objectives": [
    "看得出常見的編譯錯誤",
    "修好 8 個結果錯誤",
    "說得出每個錯「為什麼」會錯"
  ],
  "blocks": [
    {
      "type": "markdown",
      "md": "### Part 1：這行哪裡錯？"
    },
    {
      "type": "predict",
      "id": "rv401-quote",
      "question": "這行哪裡錯？",
      "options": [
        "少了引號",
        "String 要小寫",
        "沒有錯"
      ],
      "answer": 0,
      "explain": "沒有引號，Java 會以為 `Maffin` 是一個變數名稱。字串要寫成 `\"Maffin\"`。",
      "code": "String name = Maffin;"
    },
    {
      "type": "predict",
      "id": "rv401-assign",
      "question": "這行為什麼不能編譯？",
      "options": [
        "`=` 是指定，`==` 才是比較",
        "5 要加引號",
        "if 後面不能有括號"
      ],
      "answer": 0,
      "explain": "`x = 5` 是把 5 放進 x，結果是 int，不是 boolean。比較要用 `==`。",
      "code": "int x = 5;\nif (x = 5) { ... }"
    },
    {
      "type": "predict",
      "id": "rv401-range",
      "question": "這行為什麼不能編譯？",
      "options": [
        "要拆成 `0 <= x && x <= 10`",
        "要寫成 `0 =< x`",
        "沒有錯"
      ],
      "answer": 0,
      "explain": "Java 先算 `0 <= x`，得到 true／false，接著變成 `true <= 10`，boolean 不能跟數字比較。",
      "code": "if (0 <= x <= 10) { ... }"
    },
    {
      "type": "predict",
      "id": "rv401-int",
      "question": "為什麼不能寫 `ArrayList<int>`？",
      "options": [
        "ArrayList 只能裝物件，要用 `Integer`",
        "要寫 `ArrayList[int]`",
        "可以，沒有錯"
      ],
      "answer": 0,
      "explain": "`<>` 裡面一定要放 class。`int` 是基本型別，所以要用包裝類別 `Integer`。",
      "code": "ArrayList<int> list = new ArrayList<int>();"
    },
    {
      "type": "predict",
      "id": "rv401-size",
      "question": "ArrayList 的長度要怎麼寫？",
      "options": [
        "`list.size()` 和 `list.get(i)`",
        "`list.length()` 和 `list(i)`",
        "沒有錯"
      ],
      "answer": 0,
      "explain": "陣列用 `.length` 和 `[i]`；ArrayList 是物件，要用 method：`size()` 和 `get(i)`。",
      "code": "for (int i = 0; i < list.length; i++)\n    System.out.print(list[i]);"
    },
    {
      "type": "predict",
      "id": "rv401-index",
      "question": "這段會發生什麼事？",
      "options": [
        "印出 7",
        "ArrayIndexOutOfBoundsException",
        "印出 0"
      ],
      "answer": 1,
      "explain": "index 從 0 開始，最後一個是 `arr.length - 1`，也就是 3。`arr[4]` 不存在。",
      "code": "int[] arr = {1, 3, 5, 7};\nSystem.out.println(arr[arr.length]);"
    },
    {
      "type": "markdown",
      "md": "### Part 2：修好 `FixMe.java`\n按 **✓ Test** 看哪幾個錯，一個一個修。"
    },
    {
      "type": "short-answer",
      "id": "rv401-why-div",
      "question": "`average(7, 2)` 為什麼原本回傳 3.0，不是 3.5？",
      "placeholder": "因為…",
      "modelAnswer": "`7 / 2` 兩邊都是 int，所以算出來是 int 3（小數直接丟掉），存進 double 才變成 3.0。要先把其中一個變成 double：`(double) total / count`。"
    },
    {
      "type": "short-answer",
      "id": "rv401-why-eq",
      "question": "`sameWord` 為什麼不能用 `==`？",
      "placeholder": "因為…",
      "modelAnswer": "`==` 比的是「是不是同一個物件」（位址），`equals` 比的是「內容一不一樣」。`new String(\"hi\")` 是另一個物件，所以 `==` 是 false。"
    }
  ],
  "visualizations": [],
  "task": {
    "instructions": "修好 `FixMe.java` 的 8 個 method，每個只有 1 個錯。按 **✓ Test** 檢查。",
    "files": [
      {
        "path": "FixMe.java",
        "content": "import java.util.ArrayList;\n\n/*\n * R0 找錯：每個 method 都有 1 個錯（不是編譯錯誤，是結果錯）。\n * 按 ✓ Test 看哪個錯，修好它。\n */\npublic class FixMe {\n\n    // 1. 平均要有小數。例：average(7, 2) → 3.5\n    public static double average(int total, int count) {\n        return total / count;\n    }\n\n    // 2. x 在 0 到 10 之間（包含 0 和 10）。\n    public static boolean inRange(int x) {\n        return x > 0 && x < 10;\n    }\n\n    // 3. 回傳 \"1 2 3 ... n \"。例：countUp(5) → \"1 2 3 4 5 \"\n    public static String countUp(int n) {\n        String s = \"\";\n        for (int i = 1; i < n; i++) {\n            s = s + i + \" \";\n        }\n        return s;\n    }\n\n    // 4. 回傳 \"n ... 3 2 1 \"。例：countDown(3) → \"3 2 1 \"\n    public static String countDown(int n) {\n        String s = \"\";\n        while (n >= 0) {\n            s = s + n + \" \";\n            n--;\n        }\n        return s;\n    }\n\n    // 5. 倒著接起來。例：backwards({1, 3, 5, 7}) → \"7 5 3 1 \"\n    public static String backwards(int[] arr) {\n        String s = \"\";\n        for (int i = arr.length - 1; i > 0; i--) {\n            s = s + arr[i] + \" \";\n        }\n        return s;\n    }\n\n    // 6. 兩個字串內容一樣嗎？\n    public static boolean sameWord(String a, String b) {\n        return a == b;\n    }\n\n    // 7. list 全部加起來。\n    public static int sumList(ArrayList<Integer> list) {\n        int sum = 0;\n        for (int i = 1; i < list.size(); i++) {\n            sum += list.get(i);\n        }\n        return sum;\n    }\n\n    // 8. 第一個字母。例：firstLetter(\"Maffin\") → \"M\"\n    public static String firstLetter(String s) {\n        return s.substring(1, 2);\n    }\n\n    /** ▶ Run */\n    public static void main(String[] args) {\n        System.out.println(\"average(7, 2) = \" + average(7, 2));\n        System.out.println(\"inRange(10) = \" + inRange(10));\n        System.out.println(\"countUp(5) = \" + countUp(5));\n        System.out.println(\"countDown(3) = \" + countDown(3));\n        System.out.println(\"backwards = \" + backwards(new int[]{1, 3, 5, 7}));\n        System.out.println(\"sameWord = \" + sameWord(\"hi\", new String(\"hi\")));\n        ArrayList<Integer> list = new ArrayList<Integer>();\n        list.add(4);\n        list.add(9);\n        System.out.println(\"sumList = \" + sumList(list));\n        System.out.println(\"firstLetter = \" + firstLetter(\"Maffin\"));\n    }\n}\n"
      },
      {
        "path": "FixMeTest.java",
        "content": "import tutor.Check;\nimport java.util.ArrayList;\n\npublic class FixMeTest {\n    static void test1_average() { Check.equal(3.5, FixMe.average(7, 2), 0.001, \"average(7, 2)\"); }\n    static void test2_inRange() {\n        Check.isTrue(FixMe.inRange(0), \"inRange(0) 應該是 true\");\n        Check.isTrue(FixMe.inRange(10), \"inRange(10) 應該是 true\");\n        Check.isTrue(!FixMe.inRange(11), \"inRange(11) 應該是 false\");\n        Check.isTrue(!FixMe.inRange(-1), \"inRange(-1) 應該是 false\");\n    }\n    static void test3_countUp() { Check.equal(\"1 2 3 4 5 \", FixMe.countUp(5), \"countUp(5)\"); }\n    static void test4_countDown() { Check.equal(\"3 2 1 \", FixMe.countDown(3), \"countDown(3)\"); }\n    static void test5_backwards() { Check.equal(\"7 5 3 1 \", FixMe.backwards(new int[]{1, 3, 5, 7}), \"backwards({1, 3, 5, 7})\"); }\n    static void test6_sameWord() { Check.isTrue(FixMe.sameWord(\"hi\", new String(\"hi\")), \"sameWord(\\\"hi\\\", new String(\\\"hi\\\")) 應該是 true\"); }\n    static void test7_sumList() {\n        ArrayList<Integer> list = new ArrayList<Integer>();\n        list.add(4);\n        list.add(9);\n        Check.equal(13, FixMe.sumList(list), \"sumList([4, 9])\");\n    }\n    static void test8_firstLetter() { Check.equal(\"M\", FixMe.firstLetter(\"Maffin\"), \"firstLetter(\\\"Maffin\\\")\"); }\n}\n",
        "readOnly": true
      }
    ],
    "mainClass": "FixMe",
    "testClass": "FixMeTest",
    "testLabels": {
      "test1_average": "1 average 有小數",
      "test2_inRange": "2 inRange 包含 0 和 10",
      "test3_countUp": "3 countUp",
      "test4_countDown": "4 countDown",
      "test5_backwards": "5 backwards",
      "test6_sameWord": "6 sameWord",
      "test7_sumList": "7 sumList",
      "test8_firstLetter": "8 firstLetter"
    },
    "hints": [
      "average：int / int 會丟掉小數。",
      "迴圈題：拿最小的例子（n = 1）在紙上跑一次。",
      "sameWord：字串比內容要用哪個 method？"
    ],
    "solution": "RV-401/FixMe"
  }
};

const rv402: Ticket = {
  "id": "RV-402",
  "slug": "trip-planner",
  "title": "A 旅行預算器（Unit 1–5）",
  "xp": 150,
  "learningGoal": {
    "level": "medium",
    "goal": "Write small static methods with parameters and return values covering arithmetic, Strings, if/else and loops.",
    "techniques": [
      "int vs double, casting, %",
      "String methods: substring, indexOf, toUpperCase",
      "if / else if, && ||",
      "for, while, nested loops",
      "static methods with parameters and return"
    ]
  },
  "briefing": "**20 個小 method，涵蓋 Unit 1–5。**\n\n每個 method 上面都有：目標＋例子。把 `// TODO` 換成你的程式，按 **✓ Test** 看結果。",
  "objectives": [
    "算錢、算時間：int、double、轉型、%",
    "字串：substring、indexOf",
    "if／else if、&&、||",
    "for、while、巢狀迴圈"
  ],
  "blocks": [
    {
      "type": "markdown",
      "md": "### 做法\n1. 一次寫一個 method，寫完就按 **✓ Test**。\n2. 卡住先看 method 上面的「例」。\n3. 16–20 是「印出」的題目，可以按 **▶ Run** 看。"
    },
    {
      "type": "short-answer",
      "id": "rv402-cast",
      "question": "`wings(4.50, 0.75)` 為什麼要寫 `(int)`？",
      "placeholder": "因為…",
      "modelAnswer": "4.50 / 0.75 算出來是 double 6.0。method 要回傳 int，double 不能直接放進 int，要用 `(int)` 轉型；轉型會把小數丟掉，剛好就是「不能買半隻」。"
    },
    {
      "type": "short-answer",
      "id": "rv402-indexof",
      "question": "`replaceAll` 為什麼要用 while，不用 for？",
      "placeholder": "因為…",
      "modelAnswer": "我們不知道 from 會出現幾次，只知道「還找得到（indexOf 不是 -1）就繼續」。不知道次數、只知道停止條件，就用 while。"
    },
    {
      "type": "short-answer",
      "id": "rv402-elseif",
      "question": "`grade` 裡的 else if 順序可以隨便換嗎？",
      "placeholder": "因為…",
      "modelAnswer": "不行。如果先寫 `score >= 62` 回傳 D，那 95 分也會先符合，拿到 D。從最嚴格的條件（>= 92）開始寫，後面的 else if 才不用再寫上限。"
    },
    {
      "type": "short-answer",
      "id": "rv402-nested",
      "question": "`stars(rows, cols)` 的外圈和內圈各控制什麼？",
      "placeholder": "因為…",
      "modelAnswer": "外圈控制「第幾列」（跑 rows 次，每跑完一次換行），內圈控制「這一列印幾個 *」（跑 cols 次）。"
    }
  ],
  "visualizations": [],
  "task": {
    "instructions": "完成 `TripPlanner.java` 的 20 個 method。按 **✓ Test** 檢查，按 **▶ Run** 看例子。",
    "files": [
      {
        "path": "TripPlanner.java",
        "content": "/*\n * A 旅行預算器（Unit 1–5）\n * 每個 method 都有：目標、例子。把 // TODO 換成你的程式。\n */\npublic class TripPlanner {\n\n    // 1. 開車要花多少油錢？\n    //    例：tripCost(300, 36, 2.5) → 20.83...\n    public static double tripCost(int miles, double mpg, double gasPrice) {\n        // TODO\n        return 0.0;\n    }\n\n    // 2. 幾秒鐘 = 幾「整」天？\n    //    例：wholeDays(320893) → 3\n    public static int wholeDays(int seconds) {\n        // TODO\n        return 0;\n    }\n\n    // 3. 每週存 perWeek 元，存到 goal 要幾個月？（1 個月 = 4 週）\n    //    例：monthsToSave(200, 20) → 2\n    public static int monthsToSave(int goal, int perWeek) {\n        // TODO\n        return 0;\n    }\n\n    // 4. 有 money 元，雞翅一隻 price 元，可以買幾隻？（不能買半隻）\n    //    例：wings(4.50, 0.75) → 6\n    public static int wings(double money, double price) {\n        // TODO\n        return 0;\n    }\n\n    // 5. 先打 3 折（70% off），再用 coupon 打 8 折（20% off）。\n    //    例：salePrice(100) → 24.0\n    public static double salePrice(double price) {\n        // TODO\n        return 0.0;\n    }\n\n    // 6. 三個整數的平均（要有小數）。\n    //    例：average(90, 85, 84) → 86.33...\n    public static double average(int a, int b, int c) {\n        // TODO\n        return 0.0;\n    }\n\n    // 7. 組一句話。\n    //    例：profile(\"Justin\", 16, \"red\") → \"Justin is 16. Color: red\"\n    public static String profile(String name, int age, String color) {\n        // TODO\n        return \"\";\n    }\n\n    // 8. 三個名字的第一個字母。\n    //    例：initials(\"Maffin\", \"Jay\", \"Lee\") → \"MJL\"\n    public static String initials(String first, String middle, String last) {\n        // TODO\n        return \"\";\n    }\n\n    // 9. 第一個字大寫，其他小寫。\n    //    例：fixName(\"ALEX\") → \"Alex\"\n    public static String fixName(String s) {\n        // TODO\n        return \"\";\n    }\n\n    // 10. 把所有 from 換成 to。只能用 indexOf 和 substring（不能用 replace）。\n    //    例：replaceAll(\"cat and cat\", \"cat\", \"dog\") → \"dog and dog\"\n    //    例：replaceAll(\"very very good\", \"very \", \"\") → \"good\"\n    public static String replaceAll(String msg, String from, String to) {\n        // TODO\n        return \"\";\n    }\n\n    // 11. msg 裡有幾個 x？用 indexOf 和 substring。\n    //    例：countX(\"xaxbxx\") → 4\n    public static int countX(String msg) {\n        // TODO\n        return 0;\n    }\n\n    // 12. 擲骰子：回傳 1 到 6 的亂數。\n    public static int rollDice() {\n        // TODO\n        return 0;\n    }\n\n    // 13. 天氣：低於 30 \"freezing\"，低於 50 \"cold\"，低於 90 \"nice\"，其他 \"hot\"。\n    //    例：weather(45) → \"cold\"\n    public static String weather(int temp) {\n        // TODO\n        return \"\";\n    }\n\n    // 14. 成績：92 以上 A，82–91 B，72–81 C，62–71 D，其他 F。\n    //    例：grade(85) → 'B'\n    public static char grade(int score) {\n        // TODO\n        return ' ';\n    }\n\n    // 15. 可以出門嗎？功課寫完「而且」房間整理好，「而且」（有人載「或」可以走路）。\n    //    例：canGoOut(true, true, false, true) → true\n    public static boolean canGoOut(boolean homework, boolean room, boolean ride, boolean walk) {\n        // TODO\n        return false;\n    }\n\n    // 16. 印出：100 90 80 ... 0（同一行）\n    public static void countdown() {\n        // TODO\n    }\n\n    // 17. 從 10 到 1，每行印「10 is even」「9 is odd」…\n    public static void evenOdd() {\n        // TODO\n    }\n\n    // 18. 每次少最後一個字：hello / hell / hel / he / h\n    public static void shrink(String msg) {\n        // TODO\n    }\n\n    // 19. 印 rows 列、每列 cols 個 *\n    //    例：stars(2, 3) →  ***\n    //                       ***\n    public static void stars(int rows, int cols) {\n        // TODO\n    }\n\n    // 20. 印：55555 / 4444 / 333 / 22 / 1（每個一行）\n    public static void numberTriangle() {\n        // TODO\n    }\n}\n"
      },
      {
        "path": "Main.java",
        "content": "/** ▶ Run：印出幾個例子。（不用改） */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"tripCost(300, 36, 2.5) = \" + TripPlanner.tripCost(300, 36, 2.5));\n        System.out.println(\"wholeDays(320893) = \" + TripPlanner.wholeDays(320893));\n        System.out.println(\"fixName(\\\"ALEX\\\") = \" + TripPlanner.fixName(\"ALEX\"));\n        System.out.println(\"replaceAll(\\\"cat and cat\\\", \\\"cat\\\", \\\"dog\\\") = \" + TripPlanner.replaceAll(\"cat and cat\", \"cat\", \"dog\"));\n        System.out.println(\"grade(85) = \" + TripPlanner.grade(85));\n        System.out.println(\"--- countdown() ---\");\n        TripPlanner.countdown();\n        System.out.println(\"--- stars(2, 3) ---\");\n        TripPlanner.stars(2, 3);\n        System.out.println(\"--- numberTriangle() ---\");\n        TripPlanner.numberTriangle();\n    }\n}\n",
        "readOnly": true
      },
      {
        "path": "TripPlannerTest.java",
        "content": "import tutor.Check;\n\npublic class TripPlannerTest {\n    static void test01_tripCost() { Check.equal(20.83, TripPlanner.tripCost(300, 36, 2.5), 0.01, \"tripCost(300, 36, 2.5)\"); }\n    static void test02_wholeDays() { Check.equal(3, TripPlanner.wholeDays(320893), \"wholeDays(320893)\"); }\n    static void test03_monthsToSave() { Check.equal(2, TripPlanner.monthsToSave(200, 20), \"monthsToSave(200, 20)\"); }\n    static void test04_wings() { Check.equal(6, TripPlanner.wings(4.50, 0.75), \"wings(4.50, 0.75)\"); }\n    static void test05_salePrice() { Check.equal(24.0, TripPlanner.salePrice(100), 0.001, \"salePrice(100)\"); }\n    static void test06_average() { Check.equal(86.33, TripPlanner.average(90, 85, 84), 0.01, \"average(90, 85, 84)\"); }\n    static void test07_profile() { Check.equal(\"Justin is 16. Color: red\", TripPlanner.profile(\"Justin\", 16, \"red\"), \"profile(\\\"Justin\\\", 16, \\\"red\\\")\"); }\n    static void test08_initials() { Check.equal(\"MJL\", TripPlanner.initials(\"Maffin\", \"Jay\", \"Lee\"), \"initials\"); }\n    static void test09_fixName() {\n        Check.equal(\"Alex\", TripPlanner.fixName(\"ALEX\"), \"fixName(\\\"ALEX\\\")\");\n        Check.equal(\"Mia\", TripPlanner.fixName(\"mIA\"), \"fixName(\\\"mIA\\\")\");\n    }\n    static void test10_replaceAll() {\n        Check.equal(\"dog and dog\", TripPlanner.replaceAll(\"cat and cat\", \"cat\", \"dog\"), \"replaceAll(\\\"cat and cat\\\", \\\"cat\\\", \\\"dog\\\")\");\n        Check.equal(\"good\", TripPlanner.replaceAll(\"very very good\", \"very \", \"\"), \"replaceAll(\\\"very very good\\\", \\\"very \\\", \\\"\\\")\");\n    }\n    static void test11_countX() {\n        Check.equal(4, TripPlanner.countX(\"xaxbxx\"), \"countX(\\\"xaxbxx\\\")\");\n        Check.equal(0, TripPlanner.countX(\"abc\"), \"countX(\\\"abc\\\")\");\n    }\n    static void test12_rollDice() {\n        boolean saw1 = false, saw6 = false;\n        for (int i = 0; i < 2000; i++) {\n            int d = TripPlanner.rollDice();\n            Check.isTrue(d >= 1 && d <= 6, \"rollDice() gave \" + d + \", must be 1 to 6\");\n            if (d == 1) saw1 = true;\n            if (d == 6) saw6 = true;\n        }\n        Check.isTrue(saw1 && saw6, \"rollDice() should sometimes give 1 and sometimes 6\");\n    }\n    static void test13_weather() {\n        Check.equal(\"freezing\", TripPlanner.weather(10), \"weather(10)\");\n        Check.equal(\"cold\", TripPlanner.weather(45), \"weather(45)\");\n        Check.equal(\"nice\", TripPlanner.weather(70), \"weather(70)\");\n        Check.equal(\"hot\", TripPlanner.weather(95), \"weather(95)\");\n    }\n    static void test14_grade() {\n        Check.equal(\"ABBCDF\", \"\" + TripPlanner.grade(95) + TripPlanner.grade(91) + TripPlanner.grade(82) + TripPlanner.grade(72) + TripPlanner.grade(62) + TripPlanner.grade(30), \"grade(95, 91, 82, 72, 62, 30)\");\n    }\n    static void test15_canGoOut() {\n        Check.isTrue(TripPlanner.canGoOut(true, true, false, true), \"canGoOut(true, true, false, true) should be true\");\n        Check.isTrue(!TripPlanner.canGoOut(true, false, true, true), \"canGoOut(true, false, true, true) should be false\");\n        Check.isTrue(!TripPlanner.canGoOut(true, true, false, false), \"canGoOut(true, true, false, false) should be false\");\n    }\n    static void test16_countdown() { Check.equal(\"100 90 80 70 60 50 40 30 20 10 0\", out(() -> TripPlanner.countdown()), \"countdown()\"); }\n    static void test17_evenOdd() {\n        String o = out(() -> TripPlanner.evenOdd());\n        Check.isTrue(o.startsWith(\"10 is even\\n9 is odd\"), \"evenOdd() should start with: 10 is even / 9 is odd\");\n        Check.isTrue(o.endsWith(\"2 is even\\n1 is odd\"), \"evenOdd() should end with: 2 is even / 1 is odd\");\n        Check.equal(10, o.split(\"\\n\").length, \"evenOdd() number of lines\");\n    }\n    static void test18_shrink() { Check.equal(\"hello\\nhell\\nhel\\nhe\\nh\", out(() -> TripPlanner.shrink(\"hello\")), \"shrink(\\\"hello\\\")\"); }\n    static void test19_stars() { Check.equal(\"***\\n***\", out(() -> TripPlanner.stars(2, 3)), \"stars(2, 3)\"); }\n    static void test20_numberTriangle() { Check.equal(\"55555\\n4444\\n333\\n22\\n1\", out(() -> TripPlanner.numberTriangle()), \"numberTriangle()\"); }\n\n    // ---- helper: captures what a method prints ----\n    static String out(Runnable r) {\n        java.io.PrintStream old = System.out;\n        java.io.ByteArrayOutputStream b = new java.io.ByteArrayOutputStream();\n        System.setOut(new java.io.PrintStream(b));\n        try {\n            r.run();\n        } finally {\n            System.setOut(old);\n        }\n        return b.toString().trim().replace(\"\\r\", \"\");\n    }\n}\n",
        "readOnly": true
      }
    ],
    "mainClass": "Main",
    "testClass": "TripPlannerTest",
    "testLabels": {
      "test01_tripCost": "1 tripCost",
      "test02_wholeDays": "2 wholeDays",
      "test03_monthsToSave": "3 monthsToSave",
      "test04_wings": "4 wings",
      "test05_salePrice": "5 salePrice",
      "test06_average": "6 average",
      "test07_profile": "7 profile",
      "test08_initials": "8 initials",
      "test09_fixName": "9 fixName",
      "test10_replaceAll": "10 replaceAll",
      "test11_countX": "11 countX",
      "test12_rollDice": "12 rollDice",
      "test13_weather": "13 weather",
      "test14_grade": "14 grade",
      "test15_canGoOut": "15 canGoOut",
      "test16_countdown": "16 countdown",
      "test17_evenOdd": "17 evenOdd",
      "test18_shrink": "18 shrink",
      "test19_stars": "19 stars",
      "test20_numberTriangle": "20 numberTriangle"
    },
    "hints": [
      "一天 = 60 * 60 * 24 秒。",
      "`(a + b + c) / 3` 是 int 除法，改成除以 3.0。",
      "`s.substring(0, 1)` 是第一個字，`s.substring(1)` 是其他字。",
      "`(int)(Math.random() * 6) + 1` 是 1 到 6。"
    ],
    "solution": "RV-402/TripPlanner"
  }
};

const rv403: Ticket = {
  "id": "RV-403",
  "slug": "score-tools",
  "title": "B 成績工具箱（Unit 7–8）",
  "xp": 150,
  "learningGoal": {
    "level": "medium",
    "goal": "Traverse arrays and ArrayLists with index and for-each loops, and change an ArrayList safely while looping.",
    "techniques": [
      "array traversal: every other, backwards, odd index",
      "sum, min, average",
      "for-each vs index loop",
      "ArrayList add/get/remove/size",
      "remove while traversing (go backwards)"
    ]
  },
  "briefing": "**同一組成績：`{90, -3, 75, 100, 62, -8, 88}`。**\n\n上半部用 `int[]`，下半部用 `ArrayList<Integer>`。兩邊對照著寫。",
  "objectives": [
    "用 index 和 for-each 走訪陣列",
    "寫 sum、min、average",
    "用 ArrayList 的 add、get、remove、size",
    "邊走邊刪不出錯"
  ],
  "blocks": [
    {
      "type": "markdown",
      "md": "### 陣列 vs ArrayList\n| | `int[]` | `ArrayList<Integer>` |\n|---|---|---|\n| 長度 | `arr.length` | `list.size()` |\n| 拿第 i 個 | `arr[i]` | `list.get(i)` |\n| 改第 i 個 | `arr[i] = x` | `list.set(i, x)` |\n| 加 / 刪 | 不行 | `add(x)`、`remove(i)` |"
    },
    {
      "type": "predict",
      "id": "rv403-min",
      "question": "`findMin` 寫成這樣，`findMin({-5, -2, -9})` 會回傳什麼？",
      "options": [
        "-9",
        "0",
        "-5"
      ],
      "answer": 0,
      "explain": "這組剛好全部是負數，所以會對。可是換成 `{7, 3, 9}` 就會回傳 0，錯了。所以 min 要從 `arr[0]` 開始。",
      "code": "int min = 0;\nfor (int v : arr)\n    if (v < min) min = v;\nreturn min;"
    },
    {
      "type": "predict",
      "id": "rv403-remove",
      "question": "從前往後刪「長度 > 4」的字，`[apple, banana, kiwi]` 會剩下什麼？",
      "options": [
        "[kiwi]",
        "[banana, kiwi]",
        "Exception"
      ],
      "answer": 1,
      "explain": "刪掉 apple（i = 0）之後，banana 往前移到 index 0，但 i 已經變成 1，所以 banana 被跳過了。解法：**從後往前**走，或刪掉之後不要 i++。",
      "code": "for (int i = 0; i < list.size(); i++)\n    if (list.get(i).length() > 4) list.remove(i);"
    },
    {
      "type": "short-answer",
      "id": "rv403-foreach",
      "question": "`printOddIndices` 為什麼不能用 for-each？",
      "placeholder": "因為…",
      "modelAnswer": "for-each 只給你「值」，不給你 index。這題要判斷 index 是不是奇數，所以要用一般的 for。"
    },
    {
      "type": "short-answer",
      "id": "rv403-avg",
      "question": "`getAverage` 為什麼要寫 `(double)`？",
      "placeholder": "因為…",
      "modelAnswer": "getSum 回傳 int，arr.length 也是 int，int / int 會把小數丟掉。先把其中一個轉成 double，才會得到 57.71。"
    }
  ],
  "visualizations": [],
  "task": {
    "instructions": "完成 `ScoreTools.java` 的 19 個 method。⚠️ 第 15 題 `removeLong` 要小心。",
    "files": [
      {
        "path": "ScoreTools.java",
        "content": "import java.util.ArrayList;\n\n/*\n * B 成績工具箱（Unit 7–8）\n * 上半部用 int[]，下半部用 ArrayList。把 // TODO 換成你的程式。\n * 測試資料：{90, -3, 75, 100, 62, -8, 88}\n */\npublic class ScoreTools {\n\n    // ========== Part 1：int[] ==========\n\n    // 1. 隔一個印一個（index 0, 2, 4...）。例：90 75 62 88\n    public static void printEveryOther(int[] arr) {\n        // TODO\n    }\n\n    // 2. 從最後一個印到第一個。例：88 -8 62 100 75 -3 90\n    public static void printBackwards(int[] arr) {\n        // TODO\n    }\n\n    // 3. 用 for-each 印出所有「奇數值」。例：-3 75\n    public static void printOddValues(int[] arr) {\n        // TODO\n    }\n\n    // 4. 印出「奇數 index」的值（index 1, 3, 5...）。例：-3 100 -8\n    public static void printOddIndices(int[] arr) {\n        // TODO\n    }\n\n    // 5. 全部加起來。例：404\n    public static int getSum(int[] arr) {\n        // TODO\n        return 0;\n    }\n\n    // 6. 只加 >= 0 的。例：415\n    public static int getSumNonNeg(int[] arr) {\n        // TODO\n        return 0;\n    }\n\n    // 7. 平均（要有小數）。例：57.71...\n    public static double getAverage(int[] arr) {\n        // TODO\n        return 0.0;\n    }\n\n    // 8. 最小值。例：-8\n    public static int findMin(int[] arr) {\n        // TODO\n        return 0;\n    }\n\n    // 9. 所有字串的字數加起來。例：{\"cat\", \"banana\", \"hi\"} → 11\n    public static int getSumChars(String[] words) {\n        // TODO\n        return 0;\n    }\n\n    // ========== Part 2：ArrayList ==========\n\n    // 10. 用 for-each 把 int[] 放進 ArrayList。\n    public static ArrayList<Integer> toList(int[] arr) {\n        // TODO\n        return new ArrayList<Integer>();\n    }\n\n    // 11. 回傳一個「新的」反過來的 list。例：[1, 2, 3] → [3, 2, 1]\n    public static ArrayList<Integer> reverse(ArrayList<Integer> list) {\n        // TODO\n        return new ArrayList<Integer>();\n    }\n\n    // 12. 回傳「偶數 index」的值組成的 list。例：[90, 75, 62, 88]\n    public static ArrayList<Integer> evenIndex(ArrayList<Integer> list) {\n        // TODO\n        return new ArrayList<Integer>();\n    }\n\n    // 13. 回傳「偶數值」組成的 list。例：[90, 100, 62, -8, 88]\n    public static ArrayList<Integer> evenValues(ArrayList<Integer> list) {\n        // TODO\n        return new ArrayList<Integer>();\n    }\n\n    // 14. 負數加起來。例：-11\n    public static int sumNeg(ArrayList<Integer> list) {\n        // TODO\n        return 0;\n    }\n\n    // 15. ⚠️ 刪掉所有「長度 > 4」的字串（直接改 list）。\n    //    例：[apple, banana, kiwi, grape, melon, fig] → [kiwi, fig]\n    public static void removeLong(ArrayList<String> list) {\n        // TODO\n    }\n\n    // 16. 全部往左移一格，第一個放到最後。例：[1, 2, 3, 4] → [2, 3, 4, 1]\n    public static void shiftLeftOne(ArrayList<Integer> list) {\n        // TODO\n    }\n\n    // 17. 把最小的移到最前面。例：[5, 3, 8, 1, 9] → [1, 5, 3, 8, 9]\n    public static void moveSmallest(ArrayList<Integer> list) {\n        // TODO\n    }\n\n    // 18. 最長的字串。例：[kiwi, banana, fig] → \"banana\"\n    public static String findLongest(ArrayList<String> list) {\n        // TODO\n        return \"\";\n    }\n\n    // 19. 把數字拆成一個一個的位數（提示：/ 10 和 % 10）。例：1234 → [1, 2, 3, 4]\n    public static ArrayList<Integer> digits(int n) {\n        // TODO\n        return new ArrayList<Integer>();\n    }\n}\n"
      },
      {
        "path": "Main.java",
        "content": "import java.util.ArrayList;\n\n/** ▶ Run：印出幾個例子。（不用改） */\npublic class Main {\n    public static void main(String[] args) {\n        int[] s = {90, -3, 75, 100, 62, -8, 88};\n        System.out.print(\"printBackwards: \");\n        ScoreTools.printBackwards(s);\n        System.out.println(\"getSum = \" + ScoreTools.getSum(s));\n        System.out.println(\"findMin = \" + ScoreTools.findMin(s));\n        ArrayList<Integer> list = ScoreTools.toList(s);\n        System.out.println(\"toList = \" + list);\n        ArrayList<String> w = new ArrayList<String>();\n        w.add(\"apple\"); w.add(\"banana\"); w.add(\"kiwi\"); w.add(\"grape\"); w.add(\"melon\"); w.add(\"fig\");\n        ScoreTools.removeLong(w);\n        System.out.println(\"removeLong = \" + w + \"（應該是 [kiwi, fig]）\");\n        System.out.println(\"digits(1234) = \" + ScoreTools.digits(1234));\n    }\n}\n",
        "readOnly": true
      },
      {
        "path": "ScoreToolsTest.java",
        "content": "import tutor.Check;\nimport java.util.ArrayList;\n\npublic class ScoreToolsTest {\n    static int[] S = {90, -3, 75, 100, 62, -8, 88};\n    static ArrayList<Integer> L(int... v) { ArrayList<Integer> o = new ArrayList<Integer>(); for (int x : v) o.add(x); return o; }\n    static ArrayList<String> W(String... v) { ArrayList<String> o = new ArrayList<String>(); for (String x : v) o.add(x); return o; }\n\n    static void test01_printEveryOther() { Check.equal(\"90 75 62 88\", out(() -> ScoreTools.printEveryOther(S)), \"printEveryOther\"); }\n    static void test02_printBackwards() { Check.equal(\"88 -8 62 100 75 -3 90\", out(() -> ScoreTools.printBackwards(S)), \"printBackwards\"); }\n    static void test03_printOddValues() { Check.equal(\"-3 75\", out(() -> ScoreTools.printOddValues(S)), \"printOddValues（-3 也是奇數）\"); }\n    static void test04_printOddIndices() { Check.equal(\"-3 100 -8\", out(() -> ScoreTools.printOddIndices(S)), \"printOddIndices\"); }\n    static void test05_getSum() { Check.equal(404, ScoreTools.getSum(S), \"getSum\"); }\n    static void test06_getSumNonNeg() { Check.equal(415, ScoreTools.getSumNonNeg(S), \"getSumNonNeg\"); }\n    static void test07_getAverage() { Check.equal(57.714, ScoreTools.getAverage(S), 0.01, \"getAverage\"); }\n    static void test08_findMin() {\n        Check.equal(-8, ScoreTools.findMin(S), \"findMin\");\n        Check.equal(-9, ScoreTools.findMin(new int[]{-5, -2, -9}), \"findMin({-5, -2, -9})\");\n        Check.equal(3, ScoreTools.findMin(new int[]{7, 3, 9}), \"findMin({7, 3, 9})\");\n    }\n    static void test09_getSumChars() { Check.equal(11, ScoreTools.getSumChars(new String[]{\"cat\", \"banana\", \"hi\"}), \"getSumChars\"); }\n    static void test10_toList() { Check.equal(\"[90, -3, 75, 100, 62, -8, 88]\", ScoreTools.toList(S).toString(), \"toList\"); }\n    static void test11_reverse() {\n        ArrayList<Integer> in = L(1, 2, 3);\n        Check.equal(\"[3, 2, 1]\", ScoreTools.reverse(in).toString(), \"reverse([1, 2, 3])\");\n        Check.equal(\"[1, 2, 3]\", in.toString(), \"reverse 要回傳新的 list，原本的不能改\");\n    }\n    static void test12_evenIndex() { Check.equal(\"[90, 75, 62, 88]\", ScoreTools.evenIndex(L(S)).toString(), \"evenIndex\"); }\n    static void test13_evenValues() { Check.equal(\"[90, 100, 62, -8, 88]\", ScoreTools.evenValues(L(S)).toString(), \"evenValues\"); }\n    static void test14_sumNeg() { Check.equal(-11, ScoreTools.sumNeg(L(S)), \"sumNeg\"); }\n    static void test15_removeLong() {\n        ArrayList<String> w = W(\"apple\", \"banana\", \"kiwi\", \"grape\", \"melon\", \"fig\");\n        ScoreTools.removeLong(w);\n        Check.equal(\"[kiwi, fig]\", w.toString(), \"removeLong\");\n    }\n    static void test16_shiftLeftOne() {\n        ArrayList<Integer> a = L(1, 2, 3, 4);\n        ScoreTools.shiftLeftOne(a);\n        Check.equal(\"[2, 3, 4, 1]\", a.toString(), \"shiftLeftOne\");\n    }\n    static void test17_moveSmallest() {\n        ArrayList<Integer> a = L(5, 3, 8, 1, 9);\n        ScoreTools.moveSmallest(a);\n        Check.equal(\"[1, 5, 3, 8, 9]\", a.toString(), \"moveSmallest\");\n    }\n    static void test18_findLongest() { Check.equal(\"banana\", ScoreTools.findLongest(W(\"kiwi\", \"banana\", \"fig\")), \"findLongest\"); }\n    static void test19_digits() {\n        Check.equal(\"[1, 2, 3, 4]\", ScoreTools.digits(1234).toString(), \"digits(1234)\");\n        Check.equal(\"[7]\", ScoreTools.digits(7).toString(), \"digits(7)\");\n    }\n\n    // ---- helper: captures what a method prints ----\n    static String out(Runnable r) {\n        java.io.PrintStream old = System.out;\n        java.io.ByteArrayOutputStream b = new java.io.ByteArrayOutputStream();\n        System.setOut(new java.io.PrintStream(b));\n        try {\n            r.run();\n        } finally {\n            System.setOut(old);\n        }\n        return b.toString().trim().replace(\"\\r\", \"\");\n    }\n}\n",
        "readOnly": true
      }
    ],
    "mainClass": "Main",
    "testClass": "ScoreToolsTest",
    "testLabels": {
      "test01_printEveryOther": "1 printEveryOther",
      "test02_printBackwards": "2 printBackwards",
      "test03_printOddValues": "3 printOddValues",
      "test04_printOddIndices": "4 printOddIndices",
      "test05_getSum": "5 getSum",
      "test06_getSumNonNeg": "6 getSumNonNeg",
      "test07_getAverage": "7 getAverage",
      "test08_findMin": "8 findMin",
      "test09_getSumChars": "9 getSumChars",
      "test10_toList": "10 toList",
      "test11_reverse": "11 reverse",
      "test12_evenIndex": "12 evenIndex",
      "test13_evenValues": "13 evenValues",
      "test14_sumNeg": "14 sumNeg",
      "test15_removeLong": "15 removeLong",
      "test16_shiftLeftOne": "16 shiftLeftOne",
      "test17_moveSmallest": "17 moveSmallest",
      "test18_findLongest": "18 findLongest",
      "test19_digits": "19 digits"
    },
    "hints": [
      "奇數：`v % 2 != 0`（-3 % 2 是 -1，不是 1）。",
      "removeLong：從最後一個往前走，`for (int i = list.size() - 1; i >= 0; i--)`。",
      "`list.remove(0)` 會回傳被刪掉的那個值。",
      "digits：`n % 10` 是最後一位，`n / 10` 是去掉最後一位。"
    ],
    "solution": "RV-403/ScoreTools"
  }
};

const rv404: Ticket = {
  "id": "RV-404",
  "slug": "bank-accounts",
  "title": "C 銀行帳戶（Unit 6、10）",
  "xp": 200,
  "learningGoal": {
    "level": "hard",
    "goal": "Write a class with private fields, constructors, static counter, overloading, toString/equals/compareTo, then a subclass using super.",
    "techniques": [
      "private fields, getters, setters with rules",
      "this(...) and this.x",
      "static variable",
      "overloading vs overriding",
      "extends, super(...), super.method()",
      "polymorphism, instanceof"
    ]
  },
  "briefing": "**先寫 `Account`（Unit 6），再寫 `SavingsAccount extends Account`（Unit 10）。**\n\n最後在 `Bank.java` 數一數 list 裡有幾個儲蓄帳戶。",
  "objectives": [
    "寫一個完整的 class：private 欄位、建構子、getter",
    "static 計數器",
    "overload 和 override",
    "子類別：super(...)、super.toString()、super.withdraw()"
  ],
  "blocks": [
    {
      "type": "markdown",
      "md": "### 順序\n1. `Account.java`：欄位 → 建構子 → getter → deposit → withdraw → toString → equals → compareTo\n2. `SavingsAccount.java`\n3. `Bank.java` 的 `countSavings`\n\n每寫完一段就按 **✓ Test**。"
    },
    {
      "type": "short-answer",
      "id": "rv404-private",
      "question": "`balance` 為什麼要 private？",
      "placeholder": "因為…",
      "modelAnswer": "如果是 public，任何人都可以寫 `a.balance = -999`。private 之後只能透過 deposit／withdraw 改，而這兩個 method 可以檢查規則（不能存負數、錢不夠不能領）。"
    },
    {
      "type": "short-answer",
      "id": "rv404-static",
      "question": "`count` 為什麼要是 static？",
      "placeholder": "因為…",
      "modelAnswer": "static 變數整個 class 只有一份，所有帳戶共用。如果不是 static，每個帳戶都有自己的 count，永遠都是 1。"
    },
    {
      "type": "short-answer",
      "id": "rv404-super",
      "question": "`SavingsAccount` 的建構子為什麼一定要先寫 `super(owner, balance)`？",
      "placeholder": "因為…",
      "modelAnswer": "owner 和 balance 是 Account 的 private 欄位，子類別碰不到，只能請父類別的建構子幫忙設定。而且物件要先把「父類別的部分」建好，所以 super(...) 一定要在第一行。"
    },
    {
      "type": "predict",
      "id": "rv404-dispatch",
      "question": "會印出什麼？",
      "options": [
        "Leo: $1000.0",
        "Leo: $1000.0 (rate 0.05)",
        "編譯錯誤"
      ],
      "answer": 1,
      "explain": "變數的型別是 Account，但物件其實是 SavingsAccount。執行時會跑「物件真正的 class」的 toString，這就是多型（polymorphism）。",
      "code": "Account a = new SavingsAccount(\"Leo\", 1000, 0.05);\nSystem.out.println(a);"
    },
    {
      "type": "short-answer",
      "id": "rv404-overload",
      "question": "`deposit(double)` 和 `deposit(double, String)` 是 overload 還是 override？差在哪？",
      "placeholder": "因為…",
      "modelAnswer": "Overload：同一個 class 裡，名字一樣、參數不一樣。Override：子類別寫一個跟父類別一模一樣（名字和參數都一樣）的 method，取代它。"
    },
    {
      "type": "markdown",
      "md": "**口頭問：** interface 和 class 有什麼不一樣？（不用寫）"
    }
  ],
  "visualizations": [],
  "task": {
    "instructions": "完成 `Account.java`、`SavingsAccount.java`、`Bank.java` 裡的 `// TODO`。",
    "files": [
      {
        "path": "Account.java",
        "content": "/** Part 1：Account（Unit 6） */\npublic class Account {\n    // 欄位：owner（名字）、balance（餘額）\n    // 還要一個 static 的 count：記錄總共開了幾個帳戶\n    // TODO\n\n    // 1. 兩個建構子。每建一個帳戶，count 加 1。\n    //    Account(\"Maffin\") → 餘額 0（提示：用 this(...) 呼叫另一個建構子）\n    public Account(String owner) {\n        // TODO\n    }\n\n    public Account(String owner, double balance) {\n        // TODO\n    }\n\n    // getter\n    public String getOwner() {\n        // TODO\n        return \"\";\n    }\n\n    public double getBalance() {\n        // TODO\n        return 0.0;\n    }\n\n    public static int getCount() {\n        // TODO\n        return 0;\n    }\n\n    // 2. 存錢。amount <= 0 就不存。\n    public void deposit(double amount) {\n        // TODO\n    }\n\n    // 3. 一樣是存錢，但多印一行：「note: gift」（overload）\n    public void deposit(double amount, String note) {\n        // TODO\n    }\n\n    // 4. 領錢。錢夠才領，回傳 true；不夠回傳 false。\n    //    在這裡寫 precondition / postcondition 的註解：\n    //    Precondition:\n    //    Postcondition:\n    public boolean withdraw(double amount) {\n        // TODO\n        return false;\n    }\n\n    // 5. 回傳 \"Amy: $70.0\"\n    public String toString() {\n        // TODO\n        return \"\";\n    }\n\n    // 6. 名字一樣就算相等。\n    public boolean equals(Object other) {\n        // TODO\n        return false;\n    }\n\n    // 7. 比餘額：我比較少回傳負數，比較多回傳正數，一樣回傳 0。\n    public int compareTo(Account other) {\n        // TODO\n        return 0;\n    }\n\n    // 找錯：把下面 4 行的註解拿掉會編譯錯誤。為什麼？修好它（月費 5 元）。\n    // public void monthlyFee() {\n    //     if (balance > 0) { double fee = 5; }\n    //     balance = balance - fee;\n    // }\n}\n"
      },
      {
        "path": "SavingsAccount.java",
        "content": "/** Part 2：SavingsAccount（Unit 10） */\n// 8. SavingsAccount 是一種 Account，多一個 rate（利率）。\npublic class SavingsAccount extends Account {\n    // 欄位：rate\n    // TODO\n\n    // 建構子：用 super(...) 設定 owner 和 balance，再設定 rate\n    public SavingsAccount(String owner, double balance, double rate) {\n        // TODO\n        super(owner, balance);   // 問：為什麼這行一定要寫，而且要在第一行？\n    }\n\n    // 9. 加利息：餘額 × rate。（balance 是 private，你要怎麼改它？）\n    public void addInterest() {\n        // TODO\n    }\n\n    // 10. 回傳 \"Leo: $1050.0 (rate 0.05)\"。要用 super.toString()。\n    public String toString() {\n        // TODO\n        return \"\";\n    }\n\n    // 11. 一次最多領 500。超過回傳 false；沒超過就用 Account 原本的 withdraw。\n    public boolean withdraw(double amount) {\n        // TODO\n        return false;\n    }\n}\n"
      },
      {
        "path": "Bank.java",
        "content": "import java.util.ArrayList;\n\npublic class Bank {\n    // 12. bank 裡面有幾個是 SavingsAccount？（提示：instanceof）\n    public static int countSavings(ArrayList<Account> bank) {\n        // TODO\n        return 0;\n    }\n\n\n    /** ▶ Run：猜猜看每一行會印什麼，再按 Run。 */\n    public static void main(String[] args) {\n        ArrayList<Account> bank = new ArrayList<Account>();\n        bank.add(new Account(\"Maffin\", 60));\n        bank.add(new SavingsAccount(\"Leo\", 1000, 0.05));\n        bank.add(new SavingsAccount(\"Mia\", 200, 0.1));\n        for (Account a : bank) {\n            System.out.println(a);\n        }\n        System.out.println(\"countSavings = \" + countSavings(bank));\n        System.out.println(\"Account.getCount() = \" + Account.getCount());\n    }\n}\n"
      },
      {
        "path": "BankTest.java",
        "content": "import tutor.Check;\nimport java.util.ArrayList;\n\npublic class BankTest {\n    static void test01_constructors() {\n        Account a = new Account(\"Maffin\");\n        Account b = new Account(\"Amy\", 100);\n        Check.equal(\"Maffin\", a.getOwner(), \"new Account(\\\"Maffin\\\").getOwner()\");\n        Check.equal(0.0, a.getBalance(), 0.001, \"new Account(\\\"Maffin\\\").getBalance()\");\n        Check.equal(\"Amy\", b.getOwner(), \"new Account(\\\"Amy\\\", 100).getOwner()\");\n        Check.equal(100.0, b.getBalance(), 0.001, \"new Account(\\\"Amy\\\", 100).getBalance()\");\n    }\n    static void test02_deposit() {\n        Account a = new Account(\"Maffin\");\n        a.deposit(50);\n        a.deposit(-20);\n        Check.equal(50.0, a.getBalance(), 0.001, \"deposit(50) 再 deposit(-20)（負數不能存）\");\n    }\n    static void test03_depositNote() {\n        Account a = new Account(\"Maffin\", 50);\n        String o = out(() -> a.deposit(10, \"gift\"));\n        Check.equal(\"note: gift\", o, \"deposit(10, \\\"gift\\\") 印出的字\");\n        Check.equal(60.0, a.getBalance(), 0.001, \"deposit(10, \\\"gift\\\") 後的餘額\");\n    }\n    static void test04_withdraw() {\n        Account b = new Account(\"Amy\", 100);\n        Check.isTrue(b.withdraw(30), \"withdraw(30) 應該回傳 true\");\n        Check.isTrue(!b.withdraw(500), \"withdraw(500) 錢不夠，應該回傳 false\");\n        Check.equal(70.0, b.getBalance(), 0.001, \"領錢後的餘額\");\n    }\n    static void test05_toString() { Check.equal(\"Amy: $70.0\", new Account(\"Amy\", 70).toString(), \"toString()\"); }\n    static void test06_equals() {\n        Check.isTrue(new Account(\"Amy\", 5).equals(new Account(\"Amy\", 99)), \"名字一樣 → equals 是 true\");\n        Check.isTrue(!new Account(\"Amy\", 5).equals(new Account(\"Leo\", 5)), \"名字不一樣 → equals 是 false\");\n    }\n    static void test07_compareTo() {\n        Account a = new Account(\"A\", 60), b = new Account(\"B\", 70);\n        Check.isTrue(a.compareTo(b) < 0, \"60 比 70 少 → 負數\");\n        Check.isTrue(b.compareTo(a) > 0, \"70 比 60 多 → 正數\");\n        Check.equal(0, a.compareTo(new Account(\"C\", 60)), \"一樣多 → 0\");\n    }\n    static void test08_count() {\n        int before = Account.getCount();\n        new Account(\"x\");\n        new Account(\"y\", 5);\n        new SavingsAccount(\"z\", 5, 0.1);\n        Check.equal(before + 3, Account.getCount(), \"建了 3 個帳戶後的 getCount()\");\n    }\n    static void test09_savingsConstructor() {\n        SavingsAccount s = new SavingsAccount(\"Leo\", 1000, 0.05);\n        Check.equal(\"Leo\", s.getOwner(), \"SavingsAccount 的 owner\");\n        Check.equal(1000.0, s.getBalance(), 0.001, \"SavingsAccount 的 balance\");\n    }\n    static void test10_addInterest() {\n        SavingsAccount s = new SavingsAccount(\"Leo\", 1000, 0.05);\n        s.addInterest();\n        Check.equal(1050.0, s.getBalance(), 0.001, \"addInterest() 後的餘額\");\n    }\n    static void test11_savingsToString() { Check.equal(\"Leo: $1000.0 (rate 0.05)\", new SavingsAccount(\"Leo\", 1000, 0.05).toString(), \"SavingsAccount 的 toString()\"); }\n    static void test12_savingsWithdraw() {\n        SavingsAccount s = new SavingsAccount(\"Leo\", 1000, 0.05);\n        Check.isTrue(!s.withdraw(600), \"withdraw(600) 超過 500，應該是 false\");\n        Check.isTrue(s.withdraw(50), \"withdraw(50) 應該是 true\");\n        Check.equal(950.0, s.getBalance(), 0.001, \"領 50 之後的餘額\");\n        SavingsAccount poor = new SavingsAccount(\"Mia\", 100, 0.1);\n        Check.isTrue(!poor.withdraw(300), \"餘額 100 領 300，就算沒超過 500 也要是 false（用 super.withdraw）\");\n    }\n    static void test13_countSavings() {\n        ArrayList<Account> bank = new ArrayList<Account>();\n        bank.add(new Account(\"A\", 1));\n        bank.add(new SavingsAccount(\"B\", 1, 0.1));\n        bank.add(new Account(\"C\", 1));\n        bank.add(new SavingsAccount(\"D\", 1, 0.1));\n        Check.equal(2, Bank.countSavings(bank), \"countSavings\");\n    }\n\n    // ---- helper: captures what a method prints ----\n    static String out(Runnable r) {\n        java.io.PrintStream old = System.out;\n        java.io.ByteArrayOutputStream b = new java.io.ByteArrayOutputStream();\n        System.setOut(new java.io.PrintStream(b));\n        try {\n            r.run();\n        } finally {\n            System.setOut(old);\n        }\n        return b.toString().trim().replace(\"\\r\", \"\");\n    }\n}\n",
        "readOnly": true
      }
    ],
    "mainClass": "Bank",
    "testClass": "BankTest",
    "testLabels": {
      "test01_constructors": "1 兩個建構子",
      "test02_deposit": "2 deposit 不能存負數",
      "test03_depositNote": "3 deposit(amount, note)",
      "test04_withdraw": "4 withdraw",
      "test05_toString": "5 toString",
      "test06_equals": "6 equals",
      "test07_compareTo": "7 compareTo",
      "test08_count": "8 static count",
      "test09_savingsConstructor": "9 SavingsAccount 建構子",
      "test10_addInterest": "10 addInterest",
      "test11_savingsToString": "11 SavingsAccount toString",
      "test12_savingsWithdraw": "12 SavingsAccount withdraw",
      "test13_countSavings": "13 countSavings"
    },
    "hints": [
      "`Account(String owner)` 可以寫 `this(owner, 0);`，交給另一個建構子。",
      "count++ 放在「每個帳戶都會經過」的那個建構子。",
      "equals 的參數是 Object，要先轉型：`Account o = (Account) other;`",
      "addInterest：balance 是 private，用 `deposit(getBalance() * rate)`。",
      "countSavings：`if (acc instanceof SavingsAccount)`"
    ],
    "solution": "RV-404"
  }
};

const rv405: Ticket = {
  "id": "RV-405",
  "slug": "seating-chart",
  "title": "D 座位表（Unit 9）",
  "xp": 100,
  "learningGoal": {
    "level": "easy",
    "goal": "Create, read and traverse 2D arrays, including row sum, diagonal and replacing values.",
    "techniques": [
      "new int[r][c] and initializer lists",
      "rows = g.length, cols = g[0].length",
      "row-major nested loops",
      "diagonal with one loop",
      "String equals in 2D arrays"
    ]
  },
  "briefing": "**2D 陣列快速複習。** 8 個小題，Sprint 1 做過的東西，這次要快。",
  "objectives": [
    "建 2D 陣列（new 和 { }）",
    "row 和 col 怎麼算",
    "巢狀迴圈走訪",
    "對角線、換名字"
  ],
  "blocks": [
    {
      "type": "predict",
      "id": "rv405-rc",
      "question": "`int[][] t = new int[3][4];` 中，`t.length` 和 `t[0].length` 是多少？",
      "options": [
        "3 和 4",
        "4 和 3",
        "12 和 4"
      ],
      "answer": 0,
      "explain": "第一個數字是幾列（rows），第二個是每列幾個（cols）。`t.length` 是列數，`t[0].length` 是第 0 列有幾個。"
    },
    {
      "type": "short-answer",
      "id": "rv405-diag",
      "question": "對角線為什麼只要一層迴圈？",
      "placeholder": "因為…",
      "modelAnswer": "對角線的位置是 [0][0]、[1][1]、[2][2]，row 和 col 永遠一樣，所以一個變數 i 就夠了：`t[i][i]`。"
    },
    {
      "type": "short-answer",
      "id": "rv405-equals",
      "question": "`replace` 比名字為什麼要用 `equals`？",
      "placeholder": "因為…",
      "modelAnswer": "String 是物件，`==` 比的是是不是同一個物件，`equals` 才是比內容。"
    }
  ],
  "visualizations": [],
  "task": {
    "instructions": "完成 `SeatingChart.java` 的 8 個 method。",
    "files": [
      {
        "path": "SeatingChart.java",
        "content": "/*\n * D 座位表（Unit 9）\n */\npublic class SeatingChart {\n\n    // 1. 建一個 3x3 的 int 陣列，依序放 0 到 8：\n    //    0 1 2\n    //    3 4 5\n    //    6 7 8\n    public static int[][] makeTable() {\n        // TODO\n        return new int[3][3];\n    }\n\n    // 2. 用 { } 直接建座位表（不要用 new）：\n    //    第 1 排：Brice  Marvin  Anna\n    //    第 2 排：Kevin  Mia     Leo\n    public static String[][] makeSeats() {\n        // TODO\n        return new String[2][3];\n    }\n\n    // 3. 回傳 \"rows: 2, cols: 3\"\n    public static String size(String[][] g) {\n        // TODO\n        return \"\";\n    }\n\n    // 4. 一排一排印出所有名字，每排一行。\n    //    例：Brice Marvin Anna\n    //        Kevin Mia Leo\n    public static void printAll(String[][] g) {\n        // TODO\n    }\n\n    // 5. 有幾個 v？\n    public static int countValue(int[][] t, int v) {\n        // TODO\n        return 0;\n    }\n\n    // 6. 第 row 排的總和（row 從 0 開始）。\n    public static int rowSum(int[][] t, int row) {\n        // TODO\n        return 0;\n    }\n\n    // 7. 對角線 [0][0]、[1][1]、[2][2]… 的總和。\n    public static int diagonalSum(int[][] t) {\n        // TODO\n        return 0;\n    }\n\n    // 8. 把所有 oldName 換成 newName。\n    public static void replace(String[][] g, String oldName, String newName) {\n        // TODO\n    }\n}\n"
      },
      {
        "path": "Main.java",
        "content": "/** ▶ Run：印出幾個例子。（不用改） */\npublic class Main {\n    public static void main(String[] args) {\n        String[][] seats = SeatingChart.makeSeats();\n        System.out.println(SeatingChart.size(seats));\n        SeatingChart.printAll(seats);\n        int[][] t = SeatingChart.makeTable();\n        System.out.println(\"table[1][2] = \" + t[1][2] + \"（應該是 5）\");\n    }\n}\n",
        "readOnly": true
      },
      {
        "path": "SeatingChartTest.java",
        "content": "import tutor.Check;\n\npublic class SeatingChartTest {\n    static int[][] N() { return new int[][]{{7, 2, 3}, {4, 7, 6}, {1, 9, 5}}; }\n\n    static void test1_makeTable() { Check.equal(new int[][]{{0, 1, 2}, {3, 4, 5}, {6, 7, 8}}, SeatingChart.makeTable(), \"makeTable()\"); }\n    static void test2_makeSeats() {\n        String[][] s = SeatingChart.makeSeats();\n        Check.equal(2, s.length, \"排數（rows）\");\n        Check.equal(\"Brice\", s[0][0], \"seats[0][0]\");\n        Check.equal(\"Leo\", s[1][2], \"seats[1][2]\");\n    }\n    static void test3_size() { Check.equal(\"rows: 2, cols: 3\", SeatingChart.size(new String[2][3]), \"size\"); }\n    static void test4_printAll() {\n        String[][] s = {{\"Brice\", \"Marvin\", \"Anna\"}, {\"Kevin\", \"Mia\", \"Leo\"}};\n        Check.equal(\"Brice Marvin Anna\\nKevin Mia Leo\", out(() -> SeatingChart.printAll(s)).replace(\" \\n\", \"\\n\"), \"printAll\");\n    }\n    static void test5_countValue() { Check.equal(2, SeatingChart.countValue(N(), 7), \"countValue（幾個 7）\"); }\n    static void test6_rowSum() { Check.equal(17, SeatingChart.rowSum(N(), 1), \"rowSum(第 1 排)\"); }\n    static void test7_diagonalSum() { Check.equal(19, SeatingChart.diagonalSum(N()), \"diagonalSum\"); }\n    static void test8_replace() {\n        String[][] s = {{\"Brice\", \"Mia\", \"Anna\"}, {\"Kevin\", \"Mia\", \"Leo\"}};\n        SeatingChart.replace(s, \"Mia\", \"Sara\");\n        Check.equal(\"Sara\", s[0][1], \"s[0][1]\");\n        Check.equal(\"Sara\", s[1][1], \"s[1][1]\");\n        Check.equal(\"Leo\", s[1][2], \"s[1][2] 不能被改\");\n    }\n\n    // ---- helper: captures what a method prints ----\n    static String out(Runnable r) {\n        java.io.PrintStream old = System.out;\n        java.io.ByteArrayOutputStream b = new java.io.ByteArrayOutputStream();\n        System.setOut(new java.io.PrintStream(b));\n        try {\n            r.run();\n        } finally {\n            System.setOut(old);\n        }\n        return b.toString().trim().replace(\"\\r\", \"\");\n    }\n}\n",
        "readOnly": true
      }
    ],
    "mainClass": "Main",
    "testClass": "SeatingChartTest",
    "testLabels": {
      "test1_makeTable": "1 makeTable",
      "test2_makeSeats": "2 makeSeats",
      "test3_size": "3 size",
      "test4_printAll": "4 printAll",
      "test5_countValue": "5 countValue",
      "test6_rowSum": "6 rowSum",
      "test7_diagonalSum": "7 diagonalSum",
      "test8_replace": "8 replace"
    },
    "hints": [
      "`String[][] seats = {{\"Brice\", \"Marvin\", \"Anna\"}, {...}};`",
      "rowSum：只跑那一列，`t[row][c]`。"
    ],
    "solution": "RV-405/SeatingChart"
  }
};

export const tickets: Ticket[] = [rv401, rv402, rv403, rv404, rv405];
