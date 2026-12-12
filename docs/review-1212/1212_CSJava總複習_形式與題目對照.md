# 12/12 CSJava Unit 1–10 總複習：形式建議與題目對照

> 原則（老師指定）：學生實際寫 1 小時；不從頭教，基本觀念放進複雜題裡問「為什麼這樣寫」；**每一題 coding exercise 都要 cover 到**。
> 「coding exercise」這裡指每個 Unit 的 **Coding Practice**（1.10、2.12、3.10、4.8、7.6、8.10、9.5、10.10），加上 **Unit 5、6 的 Programming Challenge**，因為這兩個 Unit 沒有 Coding Practice。合計 104 題。其他 Unit 的 Programming Challenge 標在「順帶」欄，有時間再做。
> 題目全文在 repo 的 `docs/csjava/UnitXX/UnitX_coding_exercises.md`。

---

## 1. 建議的形式：5 個「合體題」＋ 1 輪找錯

104 題一題一題做不完，但大部分題目都是同一個技能的變化，例如 1.10 有 9 題都在練「算錢、算時間、int 除法」。所以我把同技能的題目**合併成一個比較大的程式**。學生寫完一個合體題，等於做完它對應的十幾題。每個合體題都附「為什麼」快問，取代從頭教的部分。

| 段落 | 時間（60 分鐘版） | 內容 | 涵蓋 |
|---|---|---|---|
| R0 找錯快攻 | 0–8' | 一支 40 行、藏了 12 個錯的程式，學生修到能跑 | 所有「Fix the code」題的錯誤類型（U1/3/4/7/8） |
| A 旅行預算器 | 8–22' | 一個 class 裡寫 6–8 個 static method | U1、U2、U3、U4、U5 |
| B 陣列與 ArrayList 工具箱 | 22–36' | 同一組成績資料，先用 `int[]` 再用 `ArrayList<Integer>` | U7、U8 |
| C 銀行帳戶 | 36–50' | `Account` → `SavingsAccount`，最後放進 `ArrayList<Account>` | U6、U10 |
| D 座位表 | 50–58' | `String[][]` 和 `int[][]` 的小操作 | U9 |
| 收尾 | 58–60' | 學生自己說：哪 3 個「為什麼」最沒把握 → 當作業 | |

**90 分鐘版：** 每段多 5 分鐘，讓學生自己寫，不要老師帶；另外加做「順帶」欄的 Programming Challenge 1–2 題（建議 U8 WordPairs FRQ）。

**進行方式：**
- 學生寫 → 跑 → 老師挑 2–3 行問「為什麼這樣寫」。答不出來才講，講完立刻回到程式。
- 每個合體題都給 starter code：method 簽名寫好，body 留空，附 `main` 測試輸出。這樣時間花在邏輯，不是花在打 `public static`。
- U9、U10 在 repo 的 Sprint 1、2 已經完整做過，D 和 C 的後半可以壓縮，把時間讓給 U1–U8。

---

## 2. 題目對照（每一題都有歸屬）

### R0 找錯快攻（8'）
一支程式，每個錯誤對應一類題目：

| 錯誤 | 對應題目 | 為什麼快問 |
|---|---|---|
| 少分號、字串少引號、變數名大小寫不一致 | 1.10 `code1_10_1`、`_2` | 編譯錯誤和執行錯誤差在哪？ |
| `int` 存小數、`double` 結果被截斷 | 1.10 `code1_10_7`、`_8`、`_9`、`_10` | `7/2` 和 `7/2.0` 為什麼不一樣？ |
| `if (x = 0)` | 3.10 `ch5Ex1q`、`ch5Ex2q`、`ch5Ex2qb` | `=` 和 `==` 差在哪？ |
| `&&` 寫成 `&`、範圍條件寫錯 | 3.10 `ch5Ex3q`、`ch5Ex4q` | `0 <= x <= 10` 為什麼不能這樣寫？ |
| 迴圈 `i <= 10` 少印或多印、無窮迴圈 | 4.8 `code4_8_5`、`_6`、`_7` | 怎麼確定迴圈跑幾次？ |
| `i <= arr.length` | 7.6 `ch7Ex1q`、`ch7Ex2q` | 最後一個 index 為什麼是 `length - 1`？ |
| `ArrayList<int>`、`names[i]`、少 `import` | 8.10 `ch8Ex1q`、`ch8Ex2q`、`ch8Ex3q`、`ch8Ex4q` | 為什麼不能放 `int`？`size()` 和 `length` 差在哪？ |

### A 旅行預算器 `TripPlanner`（U1–U5，14'）
全部寫成 `static` method，有參數、有回傳值，所以 Unit 5 的觀念自然帶到。

| method | 對應題目 | 為什麼快問 |
|---|---|---|
| `double tripCost(int miles, double mpg, double gasPrice)` | 1.10 `code1_10_0a`、`_0b`、`_0c`、`_7`、`_8`、`_12`；5.2 `code5_2_5`（Shipping） | 為什麼參數一個是 `int`、一個是 `double`？local variable 和 parameter 差在哪？ |
| `int wholeDays(int seconds)`、`int monthsToSave(int goal, int perWeek)`、`int wingsYouCanBuy(double money, double price)` | 1.10 `code1_10_10`、`_11`、`_13`、`_14`；1.6 Average（順帶） | 為什麼要 `(int)`？`%` 在這裡做什麼？ |
| `double salePrice(double price)`（打 7 折後再 8 折） | 1.10 `code1_10_9` | 為什麼不能直接減 90%？ |
| `String profile(String name, String color, int age)` | 1.10 `code1_10_3`～`_6` | `+` 什麼時候是加法、什麼時候是串接？ |
| `String initials(String first, String middle, String last)`、`String fixName(String s)`（"ALEX"→"Alex"） | 2.12 `code2_12_2`、`_3`、`_4` | `substring(0,1)` 為什麼是第一個字？String 為什麼不會被改掉？ |
| `String removeWord(String msg, String w)`、`String replaceAll(String msg, String from, String to)`（while 迴圈） | 2.12 `code2_12_5`、`_6`；4.8 `code4_8_12`、`_13`；4.3 Cats and Dogs（順帶） | `indexOf` 回傳 `-1` 代表什麼？為什麼要用 while 不用 for？ |
| `int rollDice()`（1–6）、`int randomPercent()`（1–100） | 2.12 `code2_12_1`；2.9 Random（順帶） | `(int)(Math.random()*6)+1` 每一段在做什麼？ |
| `String weather(int temp)`、`char grade(int score)`、`boolean canGoOut(boolean hw, boolean room, boolean ride, boolean walk)`、`String sign(int x)` | 3.10 `ch5Ex5q`～`ch5Ex10q`；3.6 De Morgan（順帶） | else-if 的順序為什麼重要？把 `!(a && b)` 展開 |
| `void countdown()`：100 到 0 每次減 10；`void evenOdd()`：10 到 1 | 4.8 `code4_8_1`～`_4`、`_8`、`_9`、`_10` | 這個 for 改寫成 while，三個部分分別放哪？ |
| `void shrink(String msg)`：每次少一個字 | 4.8 `code4_8_11` | 為什麼迴圈條件是 `length() > 0`？ |
| `void stars(int rows, int cols)`、`void numberTriangle()`（55555…1） | 4.8 `code4_8_14`、`_15`、`_16`；4.4 nested（順帶） | 外圈和內圈各控制什麼？內圈為什麼要用外圈的變數？ |

### B 陣列與 ArrayList 工具箱 `ScoreTools`（U7–U8，14'）
同一組資料 `{90, -3, 75, 100, 62, -8, 88}`，先寫 `int[]` 版，再寫 `ArrayList<Integer>` 版。兩版對照本身就是「為什麼」。

| method | 對應題目 | 為什麼快問 |
|---|---|---|
| `printEveryOther`、`printBackwards`、`printOddValues`、`printOddIndices` | 7.6 `ch7Ex1q`、`ch7Ex2q`、`ch7Ex4q`、`ch7Ex7nq` | 什麼時候一定要用 index、不能用 for-each？ |
| `getSum`、`getSumNonNeg`、`getAverage`、`findMin` | 7.6 `ch7Ex3q`、`ch7Ex5q`、`ch7Ex6q`、`ch7Ex10nq`、`ch7Ex9nq` | `findMin` 為什麼從 `arr[0]` 開始、不從 0 開始？平均值為什麼要轉型？ |
| `getSumChars(String[] words)` | 7.6 `ch7Ex8nq`；7.2、7.3 SpellChecker（順帶） | `length` 和 `length()` 各用在哪？ |
| `toList(int[] a)`（for-each 填 ArrayList） | 8.10 `ch8Ex5q`；8.2 Array to ArrayList（順帶） | 為什麼可以 `add(int)`？（autoboxing） |
| `reverse`、`printEvenIndex`、`printEvenElements`、`sumNegVal` | 8.10 `ch8Ex2q`、`ch8Ex3q`、`ch8Ex4q`、`ch8Ex6q` | `get(i)` 和 `arr[i]` 的差別 |
| `removeLong(ArrayList<String> list)` | 8.10 `ch8Ex7q` | **為什麼邊走邊刪會漏掉元素？**（今晚最重要的陷阱） |
| `shiftLeftOne`、`moveSmallest`、`findLongest` | 8.10 `ch8Ex8q`、`ch8Ex9q`、`ch8Ex10q` | `remove(0)` 回傳什麼？`add(0, x)` 後其他元素去哪了？ |
| `digits(int n)`：把數字拆成 ArrayList | 8.1 FRQ Digits（順帶） | `/10` 和 `%10` 各給你什麼？ |

### C 銀行帳戶 `Account` → `SavingsAccount`（U6、U10，14'）

| 步驟 | 對應題目 | 為什麼快問 |
|---|---|---|
| `Account`：private 欄位、2 個建構子（一個用 `this(...)`）、getter、有規則的 setter、`toString` | 6.1 `code6_1_2`、6.2 `code6_2_3`、6.4 `code6_4_3`、6.5 `code6_5_2`、6.9 `code6_9_3`；10.10 `ooEx9q` | 欄位為什麼是 private？`this.name = name` 拿掉 `this` 會怎樣？ |
| `static int count` 記錄開了幾個帳戶 | 6.7 `code6_7_3` | 為什麼 count 不能是 instance 變數？ |
| 一個故意寫錯 scope 的 method，讓學生修 | 6.8 `code6_8_3` | 這個變數活在哪個 `{}` 裡？ |
| 每個 method 加 precondition／postcondition 註解 | 6.3 `code6_3_2` | precondition 是誰負責檢查？ |
| `deposit(double)` 和 `deposit(double, String note)` | 10.10 `ooEx1q`、`ooEx6q` | overload 和 override 怎麼分？ |
| `SavingsAccount extends Account`：`super(...)` 建構子、加 `rate` | 10.10 `ooEx3q`、`ooEx8q`、`ooEx10q`；10.2 Square（順帶） | `super(...)` 為什麼一定要第一行？子類別能直接碰 `balance` 嗎？ |
| override `toString`（裡面呼叫 `super.toString()`）、override 一個 method 但先呼叫父類別版本 | 10.10 `ooEx5q`、`ooEx7q`、`ooEx12q`；10.4 Customer（順帶） | 拿掉 `super.` 會發生什麼？（無窮遞迴） |
| `equals(Object o)`、`compareTo` | 10.10 `ooEx4q`、`ooEx11q`；10.7 Savings Account（順帶） | `==` 比的是什麼？參數為什麼是 `Object`？ |
| `ArrayList<Account>` 放兩種帳戶，算有幾個是 SavingsAccount、每個都 `addInterest()` | 10.6 Shopping Cart 2（順帶） | `Account a = new SavingsAccount()` 呼叫 `toString` 跑哪一個？ |
| 口頭題：interface 和 class 的差別 | 10.10 `ooEx2q` | 只口頭問，不寫 |

### D 座位表 `SeatingChart`（U9，8'）

| 步驟 | 對應題目 | 為什麼快問 |
|---|---|---|
| 宣告 `new int[3][3]`、用初始化列表建 `String[][]` | 9.5 `arr2DEx1q`、`_2`、`_7`、`_11`、`_12` | `[3][4]` 哪個是列？`table.length` 和 `table[0].length` 各是什麼？ |
| 取特定位置、印出列數與行數 | 9.5 `arr2DEx3q`、`_4`、`_5` | 為什麼 `[r][c]` 不是 `[x][y]`？ |
| row-major 印全部、數有幾個 7、第二列總和、對角線總和、把 "purple" 換成 "yellow" | 9.5 `arr2DEx6q`、`_8`、`_9`、`_10`、`_13`；9.1 ASCII Art、9.2 zeroBlue（順帶） | 對角線為什麼只要一層迴圈？換字串為什麼用 `equals`？ |

---

## 3. 覆蓋檢查

| Unit | 必做題數 | 歸到哪裡 |
|---|---|---|
| 1 | 17（1.10 全部） | R0、A |
| 2 | 6（2.12 全部） | A |
| 3 | 11（3.10 全部） | R0、A |
| 4 | 16（4.8 全部） | R0、A |
| 5 | 1（5.2 Shipping） | A |
| 6 | 8（6.1–6.9 Challenges） | C |
| 7 | 10（7.6 全部） | R0、B |
| 8 | 10（8.10 全部） | R0、B |
| 9 | 13（9.5 全部） | D |
| 10 | 12（10.10 全部，含 interface 口頭題） | C |
| **合計** | **104** | 5 段全部有歸屬 |

Turtle 繪圖類的 Challenge（2.1–2.5、4.2、4.4）沒有放進來，因為它們練的是呼叫 method 和迴圈，A 已經涵蓋。
