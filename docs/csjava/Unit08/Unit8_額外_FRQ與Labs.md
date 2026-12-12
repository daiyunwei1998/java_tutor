# Unit8-ArrayList：額外頁面（側欄的 FRQ、Labs、練習考）

---

<!-- source: Unit8-ArrayList/2016freeresponseQ4A.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/2016freeresponseQ4A.html)

## Free Response - StringFormatter A

The following is a free response question from 2016. It was question 4 part A on the exam. You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

4.  This question involves the process of taking a list of words, called `wordList`, and producing a formatted string of a specified length.
The list `wordList` contains at least two words, consisting of letters only.
When the formatted string is constructed, spaces are placed in the gaps between words so that as many spaces as possible are evenly distributed to each gap.
The equal number of spaces inserted into each gap is referred to as the basic gap width.
Any leftover spaces are inserted one at a time into the gaps from left to right until there are no more leftover spaces.

The following three examples illustrate these concepts. In each example, the list of words is to be placed into a formatted string of length 20.

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/2016FRQ4A1.png)

The leftover spaces are inserted one at a time between the words from left to right until there are no more leftover spaces.
In this example, the first two gaps get an extra space.

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/2016FRQ4A2.png)

You will implement three static methods in a class named `StringFormatter` that is not shown.

### Part A

(a) Write the `StringFormatter` method `totalLetters`, which returns the total number of letters in the words in its parameter `wordList`.
For example, if the `variableList<String> words` is ["A", "frog", "is"],then the call `StringFormatter.totalLetters(words)` returns 7.
You may assume that all words in `wordList` consist of one or more letters.

Complete method `totalLetters` below.

```java
/** Returns the total number of letters in wordList.
*  Precondition: wordList contains at least two words, consisting of letters only.
*/
public static int totalLetters(List<String> wordList)
```

### How to Solve Part A

We need to return the total number of letters for all of the strings in `wordList`.  We will need to create an
integer variable to keep track of the number of letters and initialize it to 0.  Then we will loop through all of the strings in `wordList` and
add the length of the current string to the number of letters.  When the loop is finished we will return the number of letters.

### Put the Code in Order

**🧩 Mixed Up（Parsons）`2016Q4A`**

The following has the correct code to solve this problem, but also contains extra code that isn't needed in a correct solution.  Drag the needed blocks from the left into the correct order on the right and indent them as well. Check your solution by clicking on the *Check Me* button.  You will be told if any of the blocks are in the wrong or are in the wrong order.  You will also be told if the indention is wrong.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int totalLetters(List<String> wordList)
{
    int numLetters = 0;
    for (String s : wordList)
// ✗ 干擾方塊：for (String s in wordList)
        numLetters = numLetters + s.length();
// ✗ 干擾方塊：numLetters = numLetters + wordList.length();
    return numLetters;
// ✗ 干擾方塊：return numletters;
}
```

### Write the Code

Finish writing the `totalLetters` method below so that it returns the number of letters for all the strings in `wordList`.  The `main` method below will test your code to check that you solved it correctly.

**▶ ActiveCode `lcfrsTotalLetters`**（FRQ）

```java
import java.util.*;
public class StringFormatter
{
    /** Returns the total number of letters in wordList.
     *  Precondition: wordList contains at least two words, consisting of letters only.
     */
    public static int totalLetters(List<String> wordList)
    {
    }

    public static void main(String[] args)
    {
         List<String> myWords = new ArrayList<String>();
         myWords.add("A");
         myWords.add("frog");
         myWords.add("is");
         System.out.println("Should print 7 and prints: " + totalLetters(myWords));

         List<String>words2 = new ArrayList<String>();
         words2.add("Hi");
         words2.add("Bye");
         System.out.println("Should print 5 and prints: " + totalLetters(words2));
    }
}
```

---

<!-- source: Unit8-ArrayList/2016freeresponseQ4B.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/2016freeresponseQ4B.html)

## Free Response - StringFormatter B

The following is a free response question from 2016. It was question 4 part B on the exam. You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

This question involves the process of taking a list of words, called `wordList`, and producing a formatted string of a specified length.
The list `wordList` contains at least two words, consisting of letters only.
When the formatted string is constructed, spaces are placed in the gaps between words so that as many spaces as possible are evenly distributed to each gap.
The equal number of spaces inserted into each gap is referred to as the basic gap width.
Any leftover spaces are inserted one at a time into the gaps from left to right until there are no more leftover spaces.

The following three examples illustrate these concepts. In each example, the list of words is to be placed into a formatted string of length 20.

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/2016FRQ4A1.png)

### Part B

(b) Write the `StringFormatter` method `basicGapWidth`, which returns the basic gap width as defined above.

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/2016FRQ4B1.png)

Assume that `totalLetters` works as specified regardless of what you wrote in part (a).
You must use `totalLetters` appropriately to receive full credit.

Complete method `basicGapWidth` below.

```java
/** Returns the basic gap width when wordList is used to produce
*  a formatted string of formattedLen characters.
*  Precondition: wordList contains at least two words, consisting of letters only.
*            formattedLen is large enough for all the words and gaps.
*/
public static int basicGapWidth(List<String> wordList,
                                 int formattedLen)
```

### How to Solve Part B

To calculate `basicGapWidth` we need to find the number of spaces left after the characters fill the `formattedLen` and divide that
by the number of gaps between words.  We can use `totalLetters` (written in part A) to get the total number of characters for all the strings in `wordList`.
The number of gaps between words is the number of words in `wordList` minus 1.  The `basicGapWidth` is the number of spaces left divided by the number of gaps between words.  Remember that if we do an integer division any fractional part will be thrown away, which is what we want to happen in this case.

For example, if `formattedLen` is 20 and `wordList` is ["AP", "COMP", "SCI", "ROCKS"] then the number of spaces left is 20 - 14 = 6 and the number of gaps is 4 - 1 = 3.  The result is 6 / 3 = 2.

If `formattedLen` is 20 and `wordList` is ["GREEN", "EGGS", "AND", "HAM"] then the number of spaces left is 20 - 15 = 5 and the number of gaps is 4 - 1 = 3 so 5 / 3 = 1.  There will be two extra spaces left over.

If `formattedLen` is 20 and `wordList` is ["BEACH", "BALL"] then the number of spaces left is 20 - 9 = 11 and the number of gaps is 2 - 1 = 1 so 11 / 1 = 11.

### Put the Code in Order

**🧩 Mixed Up（Parsons）`2016Q4B`**

The following has the correct code to solve this problem, but also contains extra code that isn't needed in a correct solution.  Drag the needed blocks from the left into the correct order on the right and indent them as well. Check your solution by clicking on the *Check Me* button.  You will be told if any of the blocks are in the wrong or are in the wrong order.  You will also be told if the indention is wrong.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int basicGapWidth(List<String> wordList,
                                int formattedLen)
{
    int numSpaces = formattedLen - totalLetters(wordList);
    int numGaps = wordList.size() - 1;
// ✗ 干擾方塊：int numSpaces = formattedLen + totalLetters(wordList);
//   int numGaps = wordList.length - 1;
    return numSpaces / numGaps;
}
```

### Write the Code

Finish writing the `basicGapWidth` method below so that it returns the size that the gap should be.  The `main` method below will test your code to check that you solved it correctly.

**▶ ActiveCode `lcfrsbasicGapWidth`**（FRQ）

```java
import java.util.*;
public class StringFormatter
{
    /** Returns the basic gap width when wordList is used to produce
    *  a formatted string of formattedLen characters.
    *  Precondition: wordList contains at least two words, consisting of letters only.
    *            formattedLen is large enough for all the words and gaps.
    */
    public static int basicGapWidth(List<String> wordList,
                                    int formattedLen)
    {
    }

    public static int totalLetters(List<String> wordList)
    {
        int numLetters = 0;
        for (String s : wordList)
        {
            numLetters = numLetters + s.length();
        }
        return numLetters;
    }

    public static void main(String[] args)
    {
        List<String> wordList = new ArrayList<String>();
        wordList.add("AP");
        wordList.add("COMP");
        wordList.add("SCI");
        wordList.add("ROCKS");
        System.out.println("Should print 2 and prints: " + basicGapWidth(wordList,20));

        List<String>words2 = new ArrayList<String>();
        words2.add("GREEN");
        words2.add("EGGS");
        words2.add("AND");
        words2.add("HAM");
        System.out.println("Should print 1 and prints: " + basicGapWidth(words2,20));

        List<String>words3 = new ArrayList<String>();
        words3.add("BEACH");
        words3.add("BALL");
        System.out.println("Should print 11 and prints: " + basicGapWidth(words3,20));
    }
}
```

---

<!-- source: Unit8-ArrayList/2019delimitersQ3a.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/2019delimitersQ3a.html)

## Free Response - Delimiters A

The following is a free response question from 2019. It was question 3 part A on the exam. You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

3.   Many encoded strings contain *delimiters*. A delimiter is a non-empty string that acts as a boundary between
different parts of a larger string. The delimiters involved in this question occur in pairs that must be *balanced*,
with each pair having an open delimiter and a close delimiter. There will be only one type of delimiter for each
string. The following are examples of delimiters.

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/2019del1.png)

In this question, you will write two methods in the following `Delimiters` class.

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/2019del2.png)

### Part A

(a) A string containing text and possibly delimiters has been split into *tokens* and stored in
`String[] tokens`. Each token is either an open delimiter, a close delimiter, or a substring that is not a
delimiter. You will write the method `getDelimitersList`, which returns an `ArrayList`
containing all the open and close delimiters found in `tokens` in their original order.

The following examples show the contents of an `ArrayList` returned by `getDelimitersList` for
different open and close delimiters and different `tokens` arrays.

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/2019del3.png)

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/2019del4.png)

### Check your understanding of the question

There are problems in this section that can help you check your understanding of the question.  You can skip these if you think you know what to do already.  Click the buttons to reveal the problems if you want to do them.

**【Reveal（Reveal Problem）】**

**✏️ 點選題 `delim_find_parts_ca`**：Click on the part of the sentences below with the type of thing passed to the method `getDelimitersList` and the type it returns.
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
:click-incorrect:A string:endclick::click-incorrect: containing text and possibly delimiters has been split into *tokens* and stored inTest2:endclick:
:click-correct:String[] tokens:endclick:. :click-incorrect:Each token is either an open delimiter, a close delimiter, or a substring that is not a
delimiter:endclick:. :click-incorrect: You will write the method :endclick::click-incorrect:getDelimitersList:endclick:, :click-incorrect: which returns an:endclick: :click-correct:ArrayList:endclick::click-incorrect:
containing all the open and close delimiters found in tokens in their original order.:endclick:
```

**【Reveal（Reveal Problem）】**

**❓ 選擇題 `delim_cu_mc_1`**

What type is tokens?

- ✔ (a) array  — *tokens is an array of Strings*
- 　 (b) List  — *Check again*
- 　 (c) String  — *Check again*
- 　 (d) ArrayList  — *Check again*

**【Reveal（Reveal Problem）】**

**❓ 選擇題 `delim_cu_mc_2`**

What type of thing is in tokens?

- 　 (a) int  — *Check again.*
- ✔ (b) String  — *Yes, tokens is an array of strings.*
- 　 (c) List  — *Check again.*
- 　 (d) double  — *Check again.*

**【Reveal（Reveal Problem）】**

**❓ 選擇題 `delim_cu_mc_3`**

What type of thing does getDelimitersList return?

- 　 (a) int  — *Check again.*
- 　 (b) String  — *Check again.*
- ✔ (c) ArrayList  — *It returns a list of strings, which is actually an ArrayList.*
- 　 (d) double  — *Check again.*

### How to Solve Part A

Here is the question again.

A string containing text and possibly delimiters has been split into *tokens* and stored in
`String[] tokens`. Each token is either an open delimiter, a close delimiter, or a substring that is not a
delimiter. You will write the method `getDelimitersList`, which returns an `ArrayList`
containing all the open and close delimiters found in `tokens` in their original order.

**✏️ 簡答題 `delim_algorithm`**
Explain in plain English what your code will have to do to answer this question.  Use the variable names given above.

This section contains a plain English explanation of one way to solve this problem as well as problems that test your understanding of how to write the code to do those things.  Click on a button to reveal the algorithm or problem.

**【Reveal（Reveal Algorithm）】**
The method `getDelimtersList` needs to return an `ArrayList` of `Strings` containing all the open and close delimiters found in the `tokens` array in their original order.

This implies that the code needs to create an empty `ArrayList` of type `String`.  Let's call it `delList`.  The code will loop through the strings in the array `tokens` from the start to the end and if the current string is equal to either the `openDel` or `closeDel` it adds that string to the end of delList.  Finally it should return delList.

**【Reveal（Reveal Problem）】**

**❓ 選擇題 `delim_solve_mc_1`**

Which Java expression correctly creates an empty ArrayList of type String called delList?

- 　 (a) delList = new ArrayList&lt;String&gt;();  — *You must declare the type for delList*
- 　 (b) ArrayList&lt;String&gt; delList = new ArrayList&lt;String&gt;;  — *You must include the () when creating a new object*
- 　 (c) ArrayList&lt;String&gt; delList = new List&lt;String&gt;();  — *You must create an ArrayList using a concrete subclass like ArrayList*
- ✔ (d) ArrayList&lt;String&gt; delList = new ArrayList&lt;String&gt;();  — *The declared type must be the same or a parent class of the actual type.*

**【Reveal（Reveal Problem）】**

**❓ 選擇題 `delim_solve_mc_2`**

Which loop would be best for this situation?

- 　 (a) while  — *You can use a while loop, but it would make your code more error prone than another type of loop*
- 　 (b) for  — *You can use a for loop, but it would make your code more error prone than another type of loop*
- ✔ (c) for-each  — *Since you need to loop through all the strings in the array tokens in order, a for-each loop would be best*
- 　 (d) nested for loop  — *There is no need for a nested loop in this situation*

**【Reveal（Reveal Problem）】**

**❓ 選擇題 `delim_solve_mc_3`**

Which code adds item to the end of the list called delList?

- 　 (a) delList.set(0,item);  — *This would change the value at index 0 to item.*
- 　 (b) delList.add(0,item);  — *This would add item at index 0 and move right any other items in the list*
- 　 (c) delList.remove(item);  — *This would remove item from the list*
- ✔ (d) delList.add(item);  — *This adds item to the end of the list*

**【Reveal（Reveal Problem）】**

**❓ 選擇題 `delim_solve_mc_4`**

Which code correctly checks if token is equal to (has the same characters as) openDel or closeDel?

- 　 (a) if (token == openDel && token == closeDel)  — *You should use .equals with strings and || for or*
- 　 (b) if (token == openDel || token == closeDel)  — *You should use .equals with strings*
- 　 (c) if (token.equals(openDel) && token.equals(closeDel))  — *You should use || for or not &&*
- ✔ (d) if (token.equals(openDel) || token.equals(closeDel))  — *This returns true when openDel or closeDel have the same characters as token*

### Write the Code

A string containing text and possibly delimiters has been split into *tokens* and stored in
`String[] tokens`. Each token is either an open delimiter, a close delimiter, or a substring that is not a
delimiter. You will write the method `getDelimitersList`, which returns an `ArrayList`
containing all the open and close delimiters found in `tokens` in their original order.

Write the method getDelimitersList in the code below. The main method contains code to test your solution.

**▶ ActiveCode `frq2019Q3A-delim`**（FRQ）

```java
import java.util.*;
public class Delimiters
{

    /** The open and close delimiters **/
    private String openDel;
    private String closeDel;

    /** Constructs a Delimiters object were open is the open delimiter and close is the
     *  close delimiter.
     *  Precondition: open and close are non-empty strings
     */
    public Delimiters (String open, String close)
    {
        openDel = open;
        closeDel = close;
    }

    /** Returns an ArrayList of delimiters from the array tokens, as described in part (a). */
    public ArrayList<String> getDelimtersList(String[] tokens)
    {
        /* to be implemented in part a */
    }

    public static void main(String[] args)
    {
        Delimiters d1 = new Delimiters("(", ")");
        String[] tokens = {"(", "x + y", ")", " * 5" };
        ArrayList<String> res1 = d1.getDelimtersList(tokens);
        System.out.println("It should print [(, )] and it prints" + res1);

        Delimiters d2 = new Delimiters("<q>", "</q>");
        String[] tokens2 = {"<q>", "yy", "</q>", "zz", "</q>"};
        ArrayList<String> res2 = d2.getDelimtersList(tokens2);
        System.out.println("It should print [<q>, </q>, </q>] and it prints" + res2);

    }
}
```

---

<!-- source: Unit8-ArrayList/2019delimitersQ3b.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/2019delimitersQ3b.html)

## Free Response - Delimiters B

### Part B

(b) Write the method `isBalanced`, which returns `true` when the delimiters are balanced and returns `false` otherwise.  The delimiters are balanced when both
of the following conditions are satisfied; otherwise they are not balanced.

#. When traversing the `ArrayList` from the first element to the last element, there is no point at which there are more close delimiters than open delimiters at or before that point.

#. the total number of open delimiters is equal to the total number of close delimiters.

Consider a `Delimiters` object for which `openDel` is `"<sup>"` and `closeDel` is `"</sup>"`.  The examples below show different `ArrayList`` objects that could
be returned by calls to `getDelimitersList` and the value that would be returned by a call to `isBalanced`.

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/frq-delim-2019-q3b.png)

### Check your understanding of the Question

The problems in this section can help you check your understanding of part B.  You can skip these if you think you know what to do already.  Click on a button to reveal a question.

**【Reveal（Reveal Problem）】**

**❓ 選擇題 `delim_cub_mc_1`**

What type does isBalanced return?

- 　 (a) String  — *What type are false and true?*
- ✔ (b) boolean  — *The values false and true are of type boolean.*
- 　 (c) int  — *In some languages false and true are represented by integers, but not in Java.*
- 　 (d) ArrayList  — *What type are false and true?*

**【Reveal（Reveal Problem）】**

**❓ 選擇題 `delim_cub_mc_2`**

What is the name of the variable the code will be looping through?

- 　 (a) openDel  — *openDel holds the open delimiter*
- 　 (b) closeDel  — *closeDel holds the close delimiter*
- 　 (c) Delimiters  — *Delimiters is the class name*
- ✔ (d) delimiters  — *delimiters is the variable which is passed to the isBalanced method*

### How to Solve Part B

Here is the question again.

Write the method `isBalanced`, which returns `true` when the delimiters are balanced and returns `false` otherwise.  The delimiters are balanced when both
of the following conditions are satisfied; otherwise they are not balanced.

#. When traversing the `ArrayList<String> delimiters` from the first element to the last element, there is no point at which there are more close delimiters than open delimiters at or before that point.

#. the total number of open delimiters is equal to the total number of close delimiters.

**✏️ 簡答題 `delim_algorithm_partb`**
Explain in plain English what your code will have to do to answer this question.  Use the names given above.

This section contains a plain English explanation of one way to solve this problem as well as problems that test your understanding of how to write the code to do those things.  Click on a button to reveal the algorithm or problem.

**【Reveal（Reveal Algorithm）】**
The method `isBalanced` will loop through `delimiters` and keep track of the number of open and close delimiters we have found so far.  To do that we can create two integer variables: `totalOpen` and `totalClose` and set them to 0
initially. Each time through the loop we will check if the current string which we will call currString is equal to `openDel` and if so increment `totalOpen`, otherwise if it is equal to `closeDel` increment `totalClose`.   Next if `totalClose` > `totalOpen` the method should return false.  A
After the loop return `totalOpen` == `totalClose`.  This will return true if they are equal and false otherwise.

**【Reveal（Reveal Problem）】**

**❓ 選擇題 `delim_solveb_mc_1`**

Which loop would be best for this situation?

- 　 (a) while  — *You can use a while loop, but it would make your code more error prone than another type of loop*
- 　 (b) for  — *You can use a for loop, but it would make your code more error prone than another type of loop*
- ✔ (c) for-each  — *Since you need to loop through all the strings in the ArrayList in order, a for-each loop would be best*
- 　 (d) nested for loop  — *There is no need for a nested loop in this situation*

**【Reveal（Reveal Problem）】**

**❓ 選擇題 `delim_solveb_mc_2`**

Which Java expression correctly tests if currString is equal to openDel?

- 　 (a) if (currString = openDel)  — *You must declare the type for delList*
- 　 (b) if (currString == openDel)  — *You must include the () when creating a new object*
- ✔ (c) if (currString.equals(openDel))  — *You must create an ArrayList using a concrete subclass like ArrayList*
- 　 (d) if (currString.equal(openDel))  — *The declared type must be the same or a parent class of the actual type.*

### Write the Code

Write the method `isBalanced`, which returns `true` when the delimiters are balanced and returns `false` otherwise.  The delimiters are balanced when both
of the following conditions are satisfied; otherwise they are not balanced.

#. When traversing the `ArrayList` from the first element to the last element, there is no point at which there are more close delimiters than open delimiters at or before that point.

#. the total number of open delimiters is equal to the total number of close delimiters.

Write the method `isBalanced` in the code below. The `main` method contains code to test your solution.

**▶ ActiveCode `frq2019Q3B-delim`**（FRQ）

```java
import java.util.*;
public class Delimiters
{

    /** The open and close delimiters **/
    private String openDel;
    private String closeDel;

    /** Constructs a Delimiters object were open is the open delimiter and close is the
     *  close delimiter.
     *  Precondition: open and close are non-empty strings
     */
    public Delimiters (String open, String close)
    {
        openDel = open;
        closeDel = close;
    }

    /** Returns an ArrayList of delimiters from the array tokens, as described in part (a). */
    public ArrayList<String> getDelimtersList(String[] tokens)
    {
       ArrayList<String> delList = new ArrayList<String>();

       for (String currString : tokens)
       {
          if (currString.equals(openDel) || currString.equals(closeDel))
          {
              delList.add(currString);
          }
       }
       return delList;
    }

    /** Returns true if the delimiters are balanced and false otherwise, as described in part (b).
     *  Precondition: delimiters contains only valid open and close delimiters.
     */
    public boolean isBalanced(ArrayList<String> delimiters)
    {
       /* to be implemented in part (b)
    }

    public static void main(String[] args)
    {
        Delimiters d1 = new Delimiters("<sup>", "</sup>");
        String[] tokens = {"<sup>", "<sup>", "</sup>", "<sup>", "</sup>", "</sup>"};
        ArrayList<String> delList1 = d1.getDelimtersList(tokens);
        boolean res1 = d1.isBalanced(delList1);
        System.out.println("It should print true and it prints " + res1);

        String[] tokens2 = {"<sup>", "</sup>", "</sup>", "<sup>"};
        ArrayList<String> delList2 = d1.getDelimtersList(tokens2);
        boolean res2 = d1.isBalanced(delList2);
        System.out.println("It should print false and it prints " + res2);

        String[] tokens3 = {"</sup>"};
        ArrayList<String> delList3 = d1.getDelimtersList(tokens3);
        boolean res3 = d1.isBalanced(delList2);
        System.out.println("It should print false and it prints " + res3);

        String[] tokens4 = {"<sup>", "</sup>", "</sup>"};
        ArrayList<String> delList4 = d1.getDelimtersList(tokens4);
        boolean res4 = d1.isBalanced(delList2);
        System.out.println("It should print false and it prints " + res4);
    }
}
```

---

<!-- source: Unit8-ArrayList/CBLabs.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/CBLabs.html)

## College Board Data Lab

The Data Lab, a new AP CS A Lab released in 2019, was seen in Unit 5. The third part of this lab, Activity 3, can be used here for more practice with ArrayLists. The teacher guide and the code files are available in the AP Course Audit Portal. This page will eventually include tips to complete the labs.

---

<!-- source: Unit8-ArrayList/climbClubA.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/climbClubA.html)

## Free Response - Climbing Club A

The following is part a of a free response question from 2012.  It was question 1 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 1.**  A mountain climbing club maintains a record of the climbs that its members have made. Information about a
climb includes the name of the mountain peak and the amount of time it took to reach the top. The information is
contained in the `ClimbInfo` class as declared below.

```java
public class ClimbInfo
{
   /** Creates a ClimbInfo object with name peakName and time climbTime.
     * @param peakName the name of the mountain peak
     * @param climbTime the number of minutes taken to complete the climb
     */
   public ClimbInfo(String peakName, int climbTime)
   { /* implementation not shown */ }

   /** @return the name of the mountain peak*/
   public String getName()
   { /* implementation not shown */ }

   /** @return the number of minutes taken to complete the climb*/
   public int getTime()
   { /* implementation not shown */ }

   // There may be instance variables, constructors, and methods
   // that are not shown.
}
```

The `ClimbingClub` class maintains a list of the climbs made by members of the club. The declaration of the
`ClimbingClub` class is shown below. You will write two different implementations of the `addClimb`
method. You will also answer two questions about an implementation of the `distinctPeakNames` method

```java
public class ClimbingClub
{
   /** The list of climbs completed by members of the club.
    * Guaranteed not to be null. Contains only non-null
    * references.
    */
   private List<ClimbInfo> climbList;

   /** Creates a new ClimbingClub object. */
   public ClimbingClub()
   {
      climbList = new ArrayList<ClimbInfo>();
   }

   /** Adds a new climb with name peakName and time climbTime
    * to the list of climbs.
    * @param peakName the name of the mountain peak climbed
    * @param climbTime the number of minutes taken to complete
    * the climb
    */
   public void addClimb(String peakName, int climbTime)
   {
      /* to be implemented in part (a) */
   }

   /** @return the number of distinct names in the list of climbs */
   public int distinctPeakNames()
   {
      /* implementation shown in part (c) */
   }

   // There may be instance variables, constructors, and methods
   // that are not shown.
}
```

**Part a.**  Write an implementation of the `ClimbingClub` method `addClimb` that stores the `ClimbInfo`
objects in the order they were added. This implementation of `addClimb` should create a new
`ClimbInfo` object with the given name and time. It appends a reference to that object to the end of
climbList. For example, consider the following code segment.

```java
ClimbingClub hikerClub = new ClimbingClub();
hikerClub.addClimb("Monadnock", 274);
hikerClub.addClimb("Whiteface", 301);
hikerClub.addClimb("Algonquin", 225);
hikerClub.addClimb("Monadnock", 344);
```

When the code segment has completed executing, the instance variable `climbList` would contain the
following entries.

![Picture of the list after the above code executes](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/climbClubA.png)

### How To Solve This

In the `addClimb` method you need to create a new `ClimbInfo` object and initialize the `peakName` and `climbTime`.  How do you create a new object of a class and initialize the fields?

Once you have created the `ClimbInfo` object you want to add it in the order they were created.  To do this you can add it to the end of the `climbList`.  How do you add an object to the end of a list?

### Try and Solve It

Complete the method `addClimb` in the `ClimbingClub` class in the code below.  The code includes a `main` method that will test the `addClimb` method.

**▶ ActiveCode `ClimbClubA`**（FRQ）

```java
import java.util.List;
import java.util.ArrayList;

class ClimbInfo
{
  private String name;
  private int time;

  /** Creates a ClimbInfo object with name peakName and time climbTime.
    *
    * @param peakName the name of the mountain peak
    * @param climbTime the number of minutes taken to complete the climb */
  public ClimbInfo(String peakName, int climbTime)
  {
    name = peakName;
    time = climbTime;
  }

  /** @return the name of the mountain peak */
  public String getName()
  {
    return name;
  }

  /** @return the number of minutes taken to complete the climb */
  public int getTime()
  {
    return time;
  }

  public String toString()
  {
    return "Peak name: " + name + " time: " + time;
  }
}

public class ClimbingClub
{
   /** The list of climbs completed by members of the club.
    * * Guaranteed not to be null. Contains only non-null references.
    */
  private List<ClimbInfo> climbList;

  /** Creates a new ClimbingClub object. */
  public ClimbingClub()
  {
     climbList = new ArrayList<ClimbInfo>();
  }

  /** Adds a new climb with name peakName and time climbTime to the end of the list of climbs
   *
   * @param peakName the name of the mountain peak climbed
   * @param climbTime the number of minutes taken to complete the climb
   */
  public void addClimb(String peakName, int climbTime)
  {

  }

  public String toString()
  {
    String output ="";
    for (ClimbInfo info : climbList)
    {
      output = output + info.toString() + "\n";
    }
    return output;
  }

  public static void main(String[] args)
  {
    // test a
    ClimbingClub hikerClub = new ClimbingClub();
    hikerClub.addClimb("Monadnock", 274);
    hikerClub.addClimb("Whiteface", 301);
    hikerClub.addClimb("Algonquin", 225);
    hikerClub.addClimb("Monadnock", 344);
    System.out.print(hikerClub);
    System.out.println("The order printed above should be Monadnock, Whiteface, Algonquin, Monadnock");
  }

}
```

### Video - One way to code the solution

There are many possible solutions to this problem.  The video below shows one solution.

The following video is also on YouTube at https://youtu.be/dAbU9_Qn92I.  It walks through coding a solution.

▶ 影片：https://www.youtube.com/watch?v=dAbU9_Qn92I

---

<!-- source: Unit8-ArrayList/climbClubB.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/climbClubB.html)

## Free Response - Climbing Club B

The following is part b of a free response question from 2012.  It was question 1 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 1.**  A mountain climbing club maintains a record of the climbs that its members have made. Information about a
climb includes the name of the mountain peak and the amount of time it took to reach the top. The information is
contained in the `ClimbInfo` class as declared below.

```java
public class ClimbInfo
{
   /** Creates a ClimbInfo object with name peakName and time climbTime.
     * @param peakName the name of the mountain peak
     * @param climbTime the number of minutes taken to complete the climb
     */
   public ClimbInfo(String peakName, int climbTime)
   { /* implementation not shown */ }

   /** @return the name of the mountain peak*/
   public String getName()
   { /* implementation not shown */ }

   /** @return the number of minutes taken to complete the climb*/
   public int getTime()
   { /* implementation not shown */ }

   // There may be instance variables, constructors, and methods
   // that are not shown.
}
```

The `ClimbingClub` class maintains a list of the climbs made by members of the club. The declaration of the
`ClimbingClub` class is shown below. You will write two different implementations of the `addClimb`
method. You will also answer two questions about an implementation of the `distinctPeakNames` method

```java
public class ClimbingClub
{
   /** The list of climbs completed by members of the club.
    * Guaranteed not to be null. Contains only non-null
    * references.
    */
   private List<ClimbInfo> climbList;

   /** Creates a new ClimbingClub object. */
   public ClimbingClub()
   {
      climbList = new ArrayList<ClimbInfo>();
   }

   /** Adds a new climb with name peakName and time climbTime
    * to the list of climbs.
    * @param peakName the name of the mountain peak climbed
    * @param climbTime the number of minutes taken to complete
    * the climb
    */
   public void addClimb(String peakName, int climbTime)
   {
      /* to be implemented in part (a) */
   }

   /** @return the number of distinct names in the list of climbs */
   public int distinctPeakNames()
   {
      /* implementation shown in part (c) */
   }

   // There may be instance variables, constructors, and methods
   // that are not shown.
}
```

**Part b.**  Write an implementation of the `ClimbingClub` method `addClimb` that stores the elements of
`climbList` in alphabetical order by name (as determined by the `compareTo` method of the `String`
class). This implementation of `addClimb` should create a new `ClimbInfo` object with the given name
and time and then insert the object into the appropriate position in `climbList`. Entries that have the
same name will be grouped together and can appear in any order within the group. For example, consider the
following code segment.

```java
ClimbingClub hikerClub = new ClimbingClub();
hikerClub.addClimb("Monadnock", 274);
hikerClub.addClimb("Whiteface", 301);
hikerClub.addClimb("Algonquin", 225);
hikerClub.addClimb("Monadnock", 344);
```

When the code segment has completed execution, the instance variable climbList would contain the
following entries in either of the orders shown below.

![Picture of the list after the above code executes](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/climbClubB.png)

### Walk Through the Example

#. First you will create a new `ClimbInfo` object with a `peakName` of Monadnock and a climbTime of 274 and insert it in the empty `climbList`.
#. Next you will create a new `ClimbInfo` object with a `peakName` of Whiteface and a climbTime of 301.  You will compare the peakName of Whiteface to Monadnock and since it is greater you will try to continue but you will have reached the end of the `climbList` so you will insert it there.
#. Next you will create a new `ClimbInfo` object with a `peakName` of Algonquin and a climbTime of 225.  You will compare Algonquin to Monadnock and since Algonquin is less than Monadnock you will insert it at position 0.
#. Next you will create a new `ClimbInfo` object with a `peakName` of Monadnock and a climbTime of 334. You will compare Monadnock to Algonquin and since it is greater you will continue.  You will next check Monadnock to Monadnock and since they are equal you can insert it there.

### Algorithm

Loop through the elements of `climbList` until you find the index where the new peakName is less than the peakName of the `ClimbInfo` object at the current index.  Insert the new `ClimbInfo` object there.

### How To Solve This

#. How will you find the correct place to add it in the list?  You will need to loop through the `climbList` and find the first place that the new `peakName` is less than the current list element's `peakName`.   What type of loop should you use?
#. You have to watch out for the case when the new peakName is greater than anything else in the list or the list is empty.
#. Once you find the right place to add the new object how can you add it at that location?  What method of the `ArrayList` class lets you add an object at a particular location in a list?
#. How can you tell if one string is less than or equal to another?
#. How can you get the peakName from the next `ClimbInfo` object?
#. In the `addClimb` method you need to create a new `ClimbInfo` object and initialize the `peakName` and `climbTime`.  How do you create a new object of a class and initialize the fields?

### Try and Solve It

Complete the method `addClimb` in the `ClimbingClub` class in the code below.  It should create a new `ClimbInfo` object and insert it in alphabetical order by `peakName` in the `climbList`.  The code includes a `main` method that will test the `addClimb` method.

**▶ ActiveCode `ClimbClubB`**（FRQ）

```java
import java.util.List;
import java.util.ArrayList;

class ClimbInfo
{
   private String name;
   private int time;

   /** Creates a ClimbInfo object with name peakName and time climbTime.
     *
     * @param peakName the name of the mountain peak
     * @param climbTime the number of minutes taken to complete the climb */
   public ClimbInfo(String peakName, int climbTime)
   {
      name = peakName;
      time = climbTime;
   }

   /** @return the name of the mountain peak */
   public String getName()
   {
      return name;
   }

   /** @return the number of minutes taken to complete the climb */
   public int getTime()
   {
      return time;
   }

   public String toString()
   {
      return "Peak name: " + name + " time: " + time;
   }
}

public class ClimbingClub
{
   /** The list of climbs completed by members of the club.
     *  Guaranteed not to be null. Contains only non-null references.
     */
   private List<ClimbInfo> climbList;

   /** Creates a new ClimbingClub object. */
   public ClimbingClub()
   {
      climbList = new ArrayList<ClimbInfo>();
   }

   /** Adds a new climb with name peakName and time climbTime
     * to the list of climbs in order by name
     * @param peakName the name of the mountain peak climbed
     * @param climbTime the number of minutes taken to complete the climb
     */
   public void addClimb(String peakName, int climbTime)
   {

   }

   public String toString()
   {
      String output ="";
      for (ClimbInfo info : climbList)
      {
         output = output + info.toString() + "\n";
      }
      return output;
   }

   public static void main(String[] args)
   {
      ClimbingClub hikerClub = new ClimbingClub();
      hikerClub.addClimb("Monadnock", 274);
      hikerClub.addClimb("Whiteface", 301);
      hikerClub.addClimb("Algonquin", 225);
      hikerClub.addClimb("Monadnock", 344);
      System.out.print(hikerClub);
      System.out.println("The order printed above should be Algonquin, Monadnock, Monadnock, Whiteface");
   }

}
```

### Video - One way to code the solution

There are many possible solutions to this problem.  The video below shows one solution.

The following video is also on YouTube at https://youtu.be/Fye33yPQk-g.  It walks through coding a solution.

▶ 影片：https://www.youtube.com/watch?v=Fye33yPQk-g

---

<!-- source: Unit8-ArrayList/climbClubC.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/climbClubC.html)

## Free Response - Climbing Club C

The following is part c of a free response question from 2012.  It was question 1 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 1.**  A mountain climbing club maintains a record of the climbs that its members have made. Information about a
climb includes the name of the mountain peak and the amount of time it took to reach the top. The information is
contained in the `ClimbInfo` class as declared below.

```java
public class ClimbInfo
{
   /** Creates a ClimbInfo object with name peakName and time climbTime.
     * @param peakName the name of the mountain peak
     * @param climbTime the number of minutes taken to complete the climb
     */
   public ClimbInfo(String peakName, int climbTime)
   { /* implementation not shown */ }

   /** @return the name of the mountain peak*/
   public String getName()
   { /* implementation not shown */ }

   /** @return the number of minutes taken to complete the climb*/
   public int getTime()
   { /* implementation not shown */ }

   // There may be instance variables, constructors, and methods
   // that are not shown.
}
```

The `ClimbingClub` class maintains a list of the climbs made by members of the club. The declaration of the
`ClimbingClub` class is shown below. You will write two different implementations of the `addClimb`
method. You will also answer two questions about an implementation of the `distinctPeakNames` method

```java
public class ClimbingClub
{
   /** The list of climbs completed by members of the club.
    * Guaranteed not to be null. Contains only non-null
    * references.
    */
   private List<ClimbInfo> climbList;

   /** Creates a new ClimbingClub object. */
   public ClimbingClub()
   {
      climbList = new ArrayList<ClimbInfo>();
   }

   /** Adds a new climb with name peakName and time climbTime
    * to the list of climbs.
    * @param peakName the name of the mountain peak climbed
    * @param climbTime the number of minutes taken to complete
    * the climb
    */
   public void addClimb(String peakName, int climbTime)
   {
      /* to be implemented in part (a) */
   }

   /** @return the number of distinct names in the list of climbs */
   public int distinctPeakNames()
   {
      /* implementation shown in part (c) */
   }

   // There may be instance variables, constructors, and methods
   // that are not shown.
}
```

**Part c.**  The `ClimbingClub` method `distinctPeakNames` is intended to return the number of different
names in `climbList`. For example, after the following code segment has completed execution, the value
of the variable `numNames` would be 3.

```java
ClimbingClub hikerClub = new ClimbingClub();
hikerClub.addClimb("Monadnock", 274);
hikerClub.addClimb("Whiteface", 301);
hikerClub.addClimb("Algonquin", 225);
hikerClub.addClimb("Monadnock", 344);
```

Consider the following implementation of method distinctPeakNames.

```java
/** @return the number of distinct names in the list of climbs */
public int distinctPeakNames()
{
   if (climbList.size() == 0)
   {
      return 0;
   }

   ClimbInfo currInfo = climbList.get(0);
   String prevName = currInfo.getName();
   String currName = null;
   int numNames = 1;
   for (int k = 1; k < climbList.size(); k++)
   {
      currInfo = climbList.get(k);
      currName = currInfo.getName();
      if (prevName.compareTo(currName) != 0)
      {
         numNames++;
         prevName = currName;
      }
   }
  return numNames;
}
```

**❓ 選擇題 `frqccc_1`**

Does this implementation of the `distinctPeakNames` method work as intended when the `addClimb` method stores the `ClimbInfo` objects in the order they were added as described in part (a)?

- 　 (a) yes  — *Did you trace it to see what it would do?*
- ✔ (b) no  — *This code depends on the peakNames being in alphabetical order by peakName.    *

**❓ 選擇題 `frqccc_2`**

Does this implementation of the `distinctPeakNames` method work as intended when the `addClimb` method stores the `ClimbInfo` objects in alphabetical order by name as described in part (b)?

- ✔ (a) yes  — *This code depends on the peakNames being in alphabetical order by peakName.*
- 　 (b) no  — *Did you trace it to see what it would do?   *

### Try it Out

**▶ ActiveCode `ClimbClubC`**（FRQ）

```java
import java.util.List;
import java.util.ArrayList;

class ClimbInfo
{
   private String name;
   private int time;

   /** Creates a ClimbInfo object with name peakName and time climbTime.
     *
     * @param peakName the name of the mountain peak
     * @param climbTime the number of minutes taken to complete the climb */
   public ClimbInfo(String peakName, int climbTime)
   {
      name = peakName;
      time = climbTime;
   }

   /** @return the name of the mountain peak */
   public String getName()
   {
      return name;
   }

   /** @return the number of minutes taken to complete the climb */
   public int getTime()
   {
      return time;
   }

   public String toString()
   {
      return "Peak name: " + name + " time: " + time;
   }
}

public class ClimbingClub
{
   /** The list of climbs completed by members of the club.
     *  Guaranteed not to be null. Contains only non-null references.
     */
   private List<ClimbInfo> climbList;

   /** Creates a new ClimbingClub object. */
   public ClimbingClub()
   {
      climbList = new ArrayList<ClimbInfo>();
   }

   /** Adds a new climb with name peakName and time climbTime to the end of the list of climbs
     *
     * @param peakName the name of the mountain peak climbed
     * @param climbTime the number of minutes taken to complete the climb
     */
   public void addClimbA(String peakName, int climbTime)
   {
      climbList.add(new ClimbInfo(peakName, climbTime));
   }

   /** Adds a new climb with name peakName and time climbTime to the list of climbs in order by name
     *
     * @param peakName the name of the mountain peak climbed
     * @param climbTime the number of minutes taken to complete the climb
     */
   public void addClimbB(String peakName, int climbTime)
   {
      // find the position for the new item
      int index = 0;
      while (index < climbList.size() && climbList.get(index).getName().compareTo(peakName) <= 0)
      {
         index++;
      }
      climbList.add(index, new ClimbInfo(peakName, climbTime));
   }

   /** @return the number of distinct names in the list of climbs */
   public int distinctPeakNames()
   {
      if (climbList.size() == 0)
      {
         return 0;
      }

      ClimbInfo currInfo = climbList.get(0);
      String prevName = currInfo.getName();
      String currName = null;
      int numNames = 1;
      for (int k = 1; k < climbList.size(); k++)
      {
         currInfo = climbList.get(k);
         currName = currInfo.getName();
         if (prevName.compareTo(currName) != 0)
         {
            numNames++;
            prevName = currName;
         }
      }
      return numNames;
   }

   public String toString()
   {
      String output ="";
      for (ClimbInfo info : climbList)
      {
         output = output + info.toString() + "\n";
      }
      return output;
   }

   public static void main(String[] args)
   {
      ClimbingClub hikerClub = new ClimbingClub();
      hikerClub.addClimbA("Monadnock", 274);
      hikerClub.addClimbA("Whiteface", 301);
      hikerClub.addClimbA("Algonquin", 225);
      hikerClub.addClimbA("Monadnock", 344);
      System.out.print(hikerClub);
      System.out.println("The order printed above should be Monadnock, Whiteface, Algonquin, Monadnock");
      System.out.println("Distinct peaks is " + hikerClub.distinctPeakNames() + " and should be " + 3);

      hikerClub = new ClimbingClub();
      hikerClub.addClimbB("Monadnock", 274);
      hikerClub.addClimbB("Whiteface", 301);
      hikerClub.addClimbB("Algonquin", 225);
      hikerClub.addClimbB("Monadnock", 344);
      System.out.print(hikerClub);
      System.out.println("The order printed above should be Algonquin, Monadnock, Monadnock, Whiteface");
      System.out.println("Distinct peaks is " + hikerClub.distinctPeakNames() + " and should be " + 3);
   }

}
```

---

<!-- source: Unit8-ArrayList/cookieOrderA.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/cookieOrderA.html)

## Free Response - CookieOrder A

The following is a free response question from 2010.  It was question 1 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 1.**  An organization raises money by selling boxes of cookies. A cookie order specifies the variety of cookie and the number of boxes ordered. The declaration of the `CookieOrder` class is shown below.

```java
public class CookieOrder
{
 /** Constructs a new CookieOrder object */
 public CookieOrder(String variety, int numBoxes)
 { /* implementation not shown */ }

 /** @return the variety of cookie being ordered
 */
 public String getVariety()
 { /* implementation not shown */ }

 /** @return the number of boxes being ordered
 */
 public int getNumBoxes()
 { /* implementation not shown */ }

 // There may be instance variables, constructors, and methods that are not shown.
}
```

The `MasterOrder` class maintains a list of the cookies to be purchased. The declaration of the `MasterOrder` class is shown below.

```java
public class MasterOrder
{
 /** The list of all cookie orders */
 private List<CookieOrder> orders;

 /** Constructs a new MasterOrder object */
 public MasterOrder()
 { orders = new ArrayList<CookieOrder>(); }

 /** Adds theOrder to the master order.
 *   @param theOrder the cookie order to add to the master order
 */
 public void addOrder(CookieOrder theOrder)
 { orders.add(theOrder); }

 /** @return the sum of the number of boxes of all of the cookie orders
 */
 public int getTotalBoxes()
 { /* to be implemented in part (a) */ }

 // There may be instance variables, constructors, and methods that are not shown.
}
```

**Part a.**
The `getTotalBoxes` method computes and returns the sum of the number of boxes of all cookie orders. If there are no cookie orders in the master order, the method returns 0.

### How to Solve This

1. You will need to loop through each Cookie Order, since there are more than one. What type of loop will you use?
2. How will you continuously count the amount of boxes? You will need a variable to hold that data.
3. The method has a return type; what will you return?

### The Algorithm

**🧩 Mixed Up（Parsons）`CookieOrderA`**

The method getTotalBoxes below contains the correct code for one solution to this problem, but it is mixed up.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.

正確順序（標 ✗ 的是干擾方塊）：
```java
public int getTotalBoxes() {
    int sum = 0;
    for (CookieOrder co : this.orders) {
        sum += co.getNumBoxes();
    } // end for
    return sum;
} // end method
```

### Solve Part A

Complete the method `getTotalBoxes` below.

**▶ ActiveCode `FRQCookieOrderA`**（FRQ）

```java
import java.util.List;
import java.util.ArrayList;

class CookieOrder
{
 private int numBoxes;
 private String variety;

 /** Constructs a new CookieOrder object */
 public CookieOrder(String variety, int numBoxes)
 {
   this.variety = variety;
   this.numBoxes = numBoxes;
 }

 /** @return the variety of cookie being ordered
 */
 public String getVariety()
 { return this.variety; }

 /** @return the number of boxes being ordered
 */
 public int getNumBoxes()
 { return this.numBoxes; }

 // There may be instance variables, constructors, and methods that are not shown.
}

public class MasterOrder
{
 /** The list of all cookie orders */
 private List<CookieOrder> orders;

 /** Constructs a new MasterOrder object */
 public MasterOrder()
 { orders = new ArrayList<CookieOrder>(); }

 /** Adds theOrder to the master order.
 *   @param theOrder the cookie order to add to the master order
 */
 public void addOrder(CookieOrder theOrder)
 { orders.add(theOrder); }

 /** @return the sum of the number of boxes of all of the cookie orders
 */
 public int getTotalBoxes(){
   // Complete this method
 }

 public static void main(String[] args){
   boolean test1 = false;
   boolean test2 = false;

   MasterOrder order = new MasterOrder();

   if(order.getTotalBoxes() == 0)
     test1 = true;
   else
     System.out.println("Oops! Looks like your code doesn't properly check to see if the master order is empty.\n");

   order.addOrder(new CookieOrder("Raisin", 3));
   order.addOrder(new CookieOrder("Oatmeal", 8));

   if(order.getTotalBoxes() == 11)
     test2 = true;
   else
     System.out.println("Oops! Looks like your code doesn't properly count the number of boxes in the master order.\n");

   if(test1 && test2)
     System.out.println("Looks like your code works well!");
   else
     System.out.println("Make some changes to your code, please.");
 }
}
```

---

<!-- source: Unit8-ArrayList/cookieOrderB.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/cookieOrderB.html)

## Free Response - CookieOrder B

The following is a free response question from 2010.  It was question 1 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 1.**  An organization raises money by selling boxes of cookies. A cookie order specifies the variety of cookie and the number of boxes ordered. The declaration of the `CookieOrder` class is shown below.

```java
public class CookieOrder
{
 /** Constructs a new CookieOrder object */
 public CookieOrder(String variety, int numBoxes)
 { /* implementation not shown */ }

 /** @return the variety of cookie being ordered
 */
 public String getVariety()
 { /* implementation not shown */ }

 /** @return the number of boxes being ordered
 */
 public int getNumBoxes()
 { /* implementation not shown */ }

 // There may be instance variables, constructors, and methods that are not shown.
}
```

The `MasterOrder` class maintains a list of the cookies to be purchased. The declaration of the `MasterOrder` class is shown below.

```java
public class MasterOrder
{
 /** The list of all cookie orders */
 private List<CookieOrder> orders;

 /** Constructs a new MasterOrder object */
 public MasterOrder()
 { orders = new ArrayList<CookieOrder>(); }

 /** Adds theOrder to the master order.
 *   @param theOrder the cookie order to add to the master order
 */
 public void addOrder(CookieOrder theOrder)
 { orders.add(theOrder); }

 /** @return the sum of the number of boxes of all of the cookie orders
 */
 public int getTotalBoxes()
 { /* to be implemented in part (a) */ }

 // There may be instance variables, constructors, and methods that are not shown.
}
```

**Part b.**
The `removeVariety` method updates the master order by removing all of the cookie orders in which the variety of cookie matches the parameter `cookieVar`.
The master order may contain zero or more cookie orders with the same variety as `cookieVar`.
The method returns the total number of boxes removed from the master order.

For example, consider the following code segment.

```java
MasterOrder goodies = new MasterOrder();
goodies.addOrder(new CookieOrder("Chocolate Chip", 1));
goodies.addOrder(new CookieOrder("Shortbread", 5));
goodies.addOrder(new CookieOrder("Macaroon", 2));
goodies.addOrder(new CookieOrder("Chocolate Chip", 3));
```

After the code segment has executed, the contents of the master order are as shown in the following table.

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/cookieOrderTable.png)

The method call `goodies.removeVariety("Chocolate Chip")` returns 4 because there were two Chocolate Chip cookie orders totaling 4 boxes. The master order is modified as shown below.

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/cookieOrderTable2.png)

The method call `goodies.removeVariety("Brownie")` returns `0` and does not change the master order.

### How to Solve This

1. How will you keep track of the number of boxes of cookies that were removed?
2. You will need to check the variety of each cookie order in the list of orders. What type of loop will you use?
3. How will you handle the fact that you may be removing items from the list as you are processing it?  Removing an item will change the length of the list and which item is at which index.
4. How will you check to see if a certain cookie order's variety matches the given variety?
5. How do you remove an item from a list?

### The Algorithm

**🧩 Mixed Up（Parsons）`CookieOrderB`**

The method removeVariety below contains the correct code for one solution to this problem, but it is mixed up.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.  There may be extra blocks that are not needed in a correct solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
private int removeVariety(String cookieVar) {
    int numBoxesRemoved = 0;
    for (int i = this.orders.size() - 1; i >= 0; i--) {
// ✗ 干擾方塊：for (int i = 0; i < this.orders.size(); i++) {
        String thisOrder = this.orders.get(i);
        if(cookieVar.equals(thisOrder.getVariety())) {
// ✗ 干擾方塊：if(cookieVar == thisOrder.getVariety()) {
            numBoxesRemoved += thisOrder.getNumBoxes();
            this.orders.remove(i);
        } // end if
    } // end for
    return numBoxesRemoved;
} // end method
```

### Solve Part B

Complete the method `removeVariety` below.

**▶ ActiveCode `FRQCookieOrderB`**（FRQ）

```java
import java.util.List;
import java.util.ArrayList;

class CookieOrder
{
 private int numBoxes;
 private String variety;

 /** Constructs a new CookieOrder object */
 public CookieOrder(String variety, int numBoxes)
 {
   this.variety = variety;
   this.numBoxes = numBoxes;
 }

 /** @return the variety of cookie being ordered
 */
 public String getVariety()
 { return this.variety; }

 /** @return the number of boxes being ordered
 */
 public int getNumBoxes()
 { return this.numBoxes; }

 // There may be instance variables, constructors, and methods that are not shown.
}

public class MasterOrder
{
 /** The list of all cookie orders */
 private List<CookieOrder> orders;

 /** Constructs a new MasterOrder object */
 public MasterOrder()
 { orders = new ArrayList<CookieOrder>(); }

 /** Adds theOrder to the master order.
 *   @param theOrder the cookie order to add to the master order
 */
 public void addOrder(CookieOrder theOrder)
 { orders.add(theOrder); }

 /** @return the sum of the number of boxes of all of the cookie orders
 */
 public int getTotalBoxes(){
   int sum = 0;
    for (CookieOrder co : this.orders) {
      sum += co.getNumBoxes();
    }
    return sum;
 }

 public int removeVariety(String cookieVar){
  // Complete this method
 }

 public static void main(String[] args){
   boolean test1 = false;
   boolean test2 = false;

   MasterOrder order = new MasterOrder();
   order.addOrder(new CookieOrder("Raisin", 3));
   order.addOrder(new CookieOrder("Oatmeal", 8));
   order.addOrder(new CookieOrder("Sugar", 2));

   if(order.removeVariety("Raisin") == 3 && order.removeVariety("Sugar") == 2)
     test1 = true;
   else
     System.out.println("Oops! Looks like your code doesn't return the correct value for cookie order varieties that exist.\n");

   if(order.removeVariety("Chocolate Chip") == 0)
     test2 = true;
   else
     System.out.println("Oops! Looks like your code doesn't return the correct value for cookie orders that don't exist in the master order.\n");

   if(test1 && test2)
     System.out.println("Looks like your code works well!");
   else
     System.out.println("Make some changes to your code, please.");
 }
}
```

---

<!-- source: Unit8-ArrayList/stringScrambleB.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/stringScrambleB.html)

## Free Response - String Scramble B

The following is part b of a free response question from 2014.  It was question 1 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 1.**  This question involves reasoning about strings made up of uppercase letters. You will implement two related methods that appear in the same class (not shown). The first method takes a single string parameter and returns a scrambled version of that string. The second method takes a list of strings and modifies the list by scrambling each entry in the list. Any entry that cannot be scrambled is removed from the list.

**Part b.** Write the method `scrambleOrRemove`, which replaces each word in the parameter `wordList` with its scrambled version and removes any words that are unchanged after scrambling.  The relative order of the words in `wordList` remains the same as before the call to `scrambleOrRemove`.

The following example shows how the contents of `wordList` would be modified as a result of calling `scrambleOrRemove`.

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/stringScrambleB.png)
*Figure 1: Example call and result*

Assume that the method `scrambleWord` works as intended and is in the same class.  It will return the scrambled word or the same word.  You will write the `scrambleOrRemove` method to replace each original word with the scrambled word or remove the word if it was not scrambled.

```java
import java.util.List;
import java.util.ArrayList;

public class ScrambledStrings
{

   /** Modifies wordList by replacing each word with its scrambled
     *  version, removing any words that are unchanged as a result of scrambling.
     *  @param wordList the list of words
     *  Precondition: wordList contains only non-null objects
     *  Postcondition:
     *   - all words unchanged by scrambling have been removed from wordList
     *   - each of the remaining words has been replaced by its scrambled version
     *   - the relative ordering of the entries in wordList is the same as it was
     *        before the method was called
     */
   public static void scrambleOrRemove(List<String> wordList)
   {
      /* to be implemented in part b */
   }

}
```

### How to solve this problem

In the example the first word (at index 0) `TAN` is scrambled and replaced.  The second word `ABRACADABRA` (at index 1) is scrambled and replaced.  The third word `WHOA` (at index 2) is removed.  The fourth word `APPLE` (at index 3) is scrambled and replaced.  The fifth word `EGGS` (at index 4) is removed since the scrambled word is the same as the original.

What method of List allows you to replace an element in a list?  What method of list allows you to remove an element from a list?   How can you loop through a list and not always increment the current index?

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/stringScrambleB.png)
*Figure 2: Example call and result*

### The Algorithm

Loop through the list and scramble the current word.  If the scrambled word and original are equal then remove the word from the list and otherwise replace it.  We will have to be careful since the size of the list can change in the loop.  If we remove an element all the other elements will shift left.
We will only want to increment the index if the word was replaced and not removed.

### Mixed Up Code

**🧩 Mixed Up（Parsons）`StringScrambleB1`**

The method test below contains the correct code for one solution to this problem, but it is mixed up.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void test(List<String> wordList) {
  int i = 0;
  while (i < wordList.size()) {
     String current = wordList.get(i);
     String scrambled = scrambleWord(current);
     if (scrambled.equals(current))
        wordList.remove(i);
     else
     {
        wordList.set(i,scrambled);
        i++;
     } // end else
  } // end while
} // end method
```

Another way to solve this problem is to start at the end of the list and loop towards the front of the list.  That way you don't have to worry about the index being off if you remove an item from the list.

**🧩 Mixed Up（Parsons）`StringScrambleB2`**

The method test below contains the correct code for another solution to this problem, but it is mixed up.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void test(List<String> wordList) {
   for (int i = wordList.size() - 1; i >= 0; i--) {
      String word = wordList.get(i);
      String scrambled = scrambleWord(word);
      if (!scrambled.equals(word))
        wordList.set(i, scrambled);
      else
        wordList.remove(i);
   } // end for
} // end method
```

### Try and Solve It

Write the method `scrambleOrRemove` below. The main has code to test the result.

**▶ ActiveCode `frqScrambleOrRemove`**（FRQ）

```java
import java.util.List;
import java.util.ArrayList;

public class ScrambledStrings
{

   /** Scrambles a given word.
     *  @param word the word to be scrambled
     *  @return the scrambled word (possibly equal to word)
     *  Precondition: word is either an empty string or contains only uppercase letters.
     *  Postcondition: the string returned was created from word as follows:
     *   - the word was scrambled, beginning at the first letter and continuing from left to right
     *   - two consecutive letters consisting of "A" followed by a letter that was not "A" were swapped
     *   - letters were swapped at most once
     */
   public static String scrambleWord(String word)
   {
      String scrambled = "";
      int i = 0;

      while (i < word.length())
      {
         String letter1 = word.substring(i, i+1);
         String letter2 = "";
         if (i < word.length() - 1)
         letter2 = word.substring(i+1, i+2);

         if (letter1.equals("A") && !letter2.equals("A") && !letter2.equals(""))
         {
            scrambled += letter2 + letter1;
            i += 2;
         }
         else
         {
            scrambled += letter1;
            i += 1;
         }
     }
     return scrambled;
   }

   /********************** Part (b) *********************/

   /** Modifies wordList by replacing each word with its scrambled
     *  version, removing any words that are unchanged as a result of scrambling.
     *  @param wordList the list of words
     *  Precondition: wordList contains only non-null objects
     *  Postcondition:
     *   - all words unchanged by scrambling have been removed from wordList
     *   - each of the remaining words has been replaced by its scrambled version
     *   - the relative ordering of the entries in wordList is the same as it was
     *        before the method was called
     */

   public static void scrambleOrRemove(List<String> wordList)
   {

   }

   /********************** Test *********************/

   public static void main(String[] args)
   {

      System.out.println("\nTesting Part (b):\n");

      String[] words2 = {"TAN", "ABRACADABRA", "WHOA", "APPLE", "EGGS"};
      ArrayList<String> wordList = new ArrayList<String>();
      for (String word : words2)
         wordList.add(word);
      System.out.print(wordList);
      scrambleOrRemove(wordList);
      System.out.println(" ==> " + wordList);
   }
}
```
