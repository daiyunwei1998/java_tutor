# Unit9-2DArray：課程內容（本書正式章節，依目錄順序）

來源：RunestoneInteractive/csjava（Runestone CSJava 的原始檔），自動轉成 Markdown。互動元件（程式、選擇題、Parsons、填空）都保留了題目與答案。

---

<!-- source: Unit9-2DArray/topic-9-1-2D-arrays.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/topic-9-1-2D-arrays.html)

## Two-dimensional (2D) Arrays

We have only worked with one-dimensional arrays so far, which have a single row of elements. But in the real world, data is often represented in a two-dimensional table with rows and columns. Programming languages can also represent arrays this way with multiple dimensions. A two-dimensional (2D) array has rows and columns. A 2D array in Java is actually an array of arrays.

---

<!-- source: Unit9-2DArray/topic-9-1-2D-arrays-Day1.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/topic-9-1-2D-arrays-Day1.html)

## 2D Arrays

Arrays in Java can store many items of the same type.  You can even store items in **two-dimensional** (2D) arrays which are arrays that have both **rows** and **columns**.  A **row** has horizontal elements.  A **column** has vertical elements.  In the picture below there are 3 rows of lockers and 6 columns.

![](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/Figures/2DLockers.jpg)
*Figure 1: Lockers in rows and columns *

Two dimensional arrays are especially useful when the data is naturally organized in rows and columns like in a spreadsheet, bingo, battleship, theater seats, classroom seats, or a picture.  In battleship, letters map to the rows (A is the first row, B is the second row, and so on) and the column indices start with 1.

## Array Storage

Many programming languages actually store two-dimensional array data in a one-dimensional array.  The typical way to do this is to store all the data for the first row followed by all the data for the second row and so on.  This is called **row-major** order.  Some languages store all the data for the first column followed by all the data for the second column and so on.  This called **column-major** order.

![](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/Figures/rowMajor.png)
*Figure 1: A 2D array stored in row-major order or column-major order as a 1D array.*

## How Java Stores 2D Arrays

Java actually stores two-dimensional arrays as arrays of arrays.  Each element of the outer array has a reference to each inner array.  The picture below shows a 2D array that has 3 rows and 7 columns.  Notice that the array indices start at 0 and end at the length - 1.

![](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/Figures/ArrayRowsAndCols.png)
*Figure 3: Java arrays of arrays*

On the exam assume that any 2 dimensional (2D) array is in row-major order.  The outer array can be thought of as the rows and the inner arrays the columns.  On the exam all inner arrays will have the same length even though it is possible in Java to have inner arrays of different lengths (also called **ragged arrays**).

 **Check your understanding**

Try to answer the following questions.  Click on the value or values to select them.  Click again to unselect a value.

**✏️ 點選題 `q9_1_1`**：Click on all the values in the row at index 2
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
+----+----+----+----+
| 8  | -2 | 3  | -1 |
+----+----+----+----+
| 4  |  5 | 0  | -7 |
+----+----+----+----+
| 2  | -3 | -4 | -5 |
+----+----+----+----+
```

**✏️ 點選題 `q9_1_2`**：Click on all the values in the column at index 1
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
+----+----+----+----+
| 8  | -2 | 3  | -1 |
+----+----+----+----+
| 4  |  5 | 0  | -7 |
+----+----+----+----+
| 2  | -3 | -4 | -5 |
+----+----+----+----+
```

**✏️ 點選題 `q9_1_3`**：Click on the value at row index 2 and column index 1
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
+----+----+----+----+
| 8  | -2 | 3  | -1 |
+----+----+----+----+
| 4  |  5 | 0  | -7 |
+----+----+----+----+
| 2  | -3 | -4 | -5 |
+----+----+----+----+
```

**✏️ 點選題 `q9_1_4`**：Click on the value at row index 0 and column index 2
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
+----+----+----+----+
| 8  | -2 | 3  | -1 |
+----+----+----+----+
| 4  |  5 | 0  | -7 |
+----+----+----+----+
| 2  | -3 | -4 | -5 |
+----+----+----+----+
```

**✏️ 點選題 `q9_1_5`**：Click on the value at row index 1 and column index 1
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
+----+----+----+----+
| 8  | -2 | 3  | -1 |
+----+----+----+----+
| 4  |  5 | 0  | -7 |
+----+----+----+----+
| 2  | -3 | -4 | -5 |
+----+----+----+----+
```

## Declaring 2D Arrays

To declare a 2D array, specify the type of elements that will be stored in the array, then (`[][]`) to show that it is a 2D array of that type, then at least one space, and then a name for the array.  Note that the declarations below just name the variable and say what type of array it will reference.  **The declarations do not create the array**.  Arrays are objects in Java, so any variable that declares an array holds a reference to an object.  If the array hasn't been created yet and you try to print the value of the variable, it will print **null** (meaning it doesn't reference any object yet).  Try the the following in DrJava's interaction pane.

```java
int[][] ticketInfo;
String[][] seatingChart;
```

 **Check your understanding**

**✏️ 填空題 `q9_1_6`**
What is printed when you type System.out.println(ticketInfo); after you do the above declarations?

- 答案（regex）`null$`：Correct.  The array hasn't actually been created yet so it prints null.

To create an array use the **new** keyword, followed by a space, then the type, and then the number of rows in square brackets followed by the number of columns in square brackets, like this `new int[numRows][numCols]`.

The code below creates a 2D array with 2 rows and 3 columns named `ticketInfo` and a 2D array with 3 rows and 2 columns named `seatingChart`.  The number of elements in a 2D  array is the number of rows times the number of columns.

```java
ticketInfo = new int [2][3];
seatingChart = new String [3][2];
```

 **Check your understanding**

**✏️ 填空題 `q9_1_7`**
How many elements are in ticketInfo?

- 答案（regex）`6$`：Correct.  2 * 3 = 6

 **Coding Exercise**

**▶ ActiveCode `code9_1_1`**（課文內練習，有自動測試）

What will the following code print out? Can you change ticketInfo to be an array of 5 rows and 10 columns? Can you declare another array called studentNames that has 10 rows and 5 columns? The length property of arrays will be explained in the next lesson.
```java
public class TicketInfo
{
   public static void main(String[] args)
   {
      // declare arrays
      int[][] ticketInfo = new int[2][3];
      System.out.println(ticketInfo.length + " rows");
      System.out.println(ticketInfo[0].length + " columns");
   }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
  import org.junit.*;
  import java.io.*;

  public class RunestoneTests extends CodeTestHelper
  {
      public RunestoneTests() {
          super("TicketInfo");
      }
      @Test
      public void test1()
      {
          String output = getMethodOutput("main");
          String expected = "5 rows\n10 columns";

          boolean passed = output.contains(expected);passed = getResults(expected, output, "Changed ticketInfo to 5 rows and 10 columns", passed);

          assertTrue(passed);
      }

      @Test
      public void test2()
      {
          String expected = "studentNames = new String[10][5]";

          boolean passed = checkCodeContains(expected);
          assertTrue(passed);
      }
  }
```

</details>

This lesson is continued on the next page.

---

<!-- source: Unit9-2DArray/topic-9-1-2D-arrays-Day2.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/topic-9-1-2D-arrays-Day2.html)

## Set Value(s) in a 2D Array

When arrays are created their contents are automatically initialized to 0 for numeric types, null for object references, and false for type boolean.  To explicitly put a value in an array, you can use assignment statements with the name of the array followed by the row index in brackets followed by the column index in brackets and then an `=` followed by a value.

```java
int[][] ticketInfo = new int[2][3];
ticketInfo[0][0] = 15;
```

 **Coding Exercise**

Try the code below. Did it print what you expected?  When you print a two dimensional array you just get the reference to the object. In the next lesson, we'll learn how to use nested loops to print out the whole 2D Array. Right now, use the Java visualizer with the Code Lens button to see what the values are after this code runs. Edit the code to add in an extra row to the seatingChart and add your name and a friend's name in the columns of this extra row using assignment statements.

**▶ ActiveCode `code9_1_2`**（課文內練習，有自動測試）

Add another row of data to the arrays by changing the size of the arrays and adding in the assignment statements for the cells in those rows. Use the CodeLens button to see the contents of the array.
```java
public class TwoDArraySet
{
   public static void main(String[] args)
   {
      // declare arrays
      int[][] ticketInfo;
      String[][] seatingChart;

      // create arrays
      ticketInfo = new int [2][3];
      seatingChart =  new String [3][2];

      // initialize the array elements
      ticketInfo[0][0] = 15;
      ticketInfo[0][1] = 10;
      ticketInfo[0][2] = 15;
      ticketInfo[1][0] = 25;
      ticketInfo[1][1] = 20;
      ticketInfo[1][2] = 25;
      seatingChart[0][0] = "Jamal";
      seatingChart[0][1] = "Maria";
      seatingChart[1][0] = "Jacob";
      seatingChart[1][1] = "Suzy";
      seatingChart[2][0] = "Emma";
      seatingChart[2][1] = "Luke";

      // print the contents
      System.out.println(ticketInfo);
      System.out.println(seatingChart);
   }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
  import org.junit.*;
  import java.io.*;

  public class RunestoneTests extends CodeTestHelper
  {
      public RunestoneTests() {
          super("TwoDArraySet");
      }

      @Test
      public void test1()
      {
          String output = getMethodOutput("main");
          String expected = "[[I@", expected2 = "[[Ljava.lang.String;@";

          boolean passed = output.contains(expected) && output.contains(expected2);

          passed = getResults("true", ""+passed, "Prints two 2D arrays");
          assertTrue(passed);
      }

      @Test
      public void test2()
      {
          String code = getCode();
          String expected = "new String [4][2]";

          boolean passed = code.contains(expected);

          passed = getResults("true", ""+passed, "Add another row to seatingChart");
          assertTrue(passed);
      }

      @Test
      public void test3()
      {
          String code = getCode();
          String expected1 = "seatingChart[3][0]";
          String expected2 = "seatingChart[3][1]";

          boolean passed = code.contains(expected1) && code.contains(expected2);

          passed = getResults("true", ""+passed, "Give values to new elements");
          assertTrue(passed);
      }
  }
```

</details>

 **Check your understanding**

**❓ 選擇題 `q9_1_8`**

Which of the following sets the value for the 3rd row and 2nd column of a 2D array called `nums`?

- 　 (a) nums[3][2] = 5;  — *Remember that the indices start at 0.*
- 　 (b) nums[1][2] = 5;  — *Remember that the row is first then the column.*
- ✔ (c) nums[2][1] = 5;  — *This will set the value  of the 3rd row and 2nd column.*
- 　 (d) nums[2][3] = 5;  — *Remember that the row is first and then the column and that the indicies start at 0.*

## Initializer Lists for 2D Arrays

You can also initialize (set) the values for the array when you create it.  In this case you don't need to specify the size of the array, it will be determined from the values you give.  The code below creates an array called `ticketInfo` with 2 rows and 3 columns.  It also creates an array called `seatingInfo` with 3 rows and 2 columns.

```java
int[][] ticketInfo = { {25,20,25}, {25,20,25} };
String[][] seatingInfo = { {"Jamal", "Maria"}, {"Jake", "Suzy"}, {"Emma", "Luke"} };
```

 **Check your understanding**

**✏️ 填空題 `q9_1_9`**
What is the value at `seatingInfo[2][1]` after the code above executes?

- 答案（regex）`Luke$`：Correct.  The string at row index 2 and column index 1 is Luke.

## Get a Value from a 2D Array

To get the value in a 2D array give the name of the array followed by the row and column indicies in square brackets. The code below will get the value at row index 1 and column index 0 from `ticketInfo`.  It will also get the value at row index 0 and column index 1 from `seatingChart`.

```java
int[][] ticketInfo = { {25,20,25}, {25,20,25} };
String[][] seatingInfo = { {"Jamal", "Maria"}, {"Jake", "Suzy"}, {"Emma", "Luke"} };
int value = ticketInfo[1][0];
String name = seatingInfo[0][1];
```

 **Check your understanding**

**❓ 選擇題 `q9_1_10`**

What is the value of `name` after the code above executes?

- 　 (a) Jamal  — *This would be true for if `name` was set to `seatingInfo[0][0];` instead.*
- ✔ (b) Maria  — *Maria is the value of `seatingInfo[0][1];`.*
- 　 (c) Jake  — *This would be true for if `name` was set to `seatingInfo[1][0];` instead.*
- 　 (d) Suzy  — *This would be true for if `name` was set to `seatingInfo[1][1];` instead.*
- 　 (e) Emma  — *This would be true for if `name` was set to `seatingInfo[2][1];` instead.*

 **Coding Exercise**

**▶ ActiveCode `code9_1_3`**（課文內練習，有自動測試）

Add another row to seatingInfo initialized to your name and a friend's name. Get these names out of the array using the correct indices and then print them out.
```java
public class TwoDArrayInitGet
{
   public static void main(String[] args)
   {
      String[][] seatingInfo = { {"Jamal", "Maria"},
                                 {"Jake", "Suzy"},
                                 {"Emma", "Luke"} };
      String name = seatingInfo[0][0];
      System.out.println(name + " is at [0,0]");

   }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
  import org.junit.*;
  import java.io.*;

  public class RunestoneTests extends CodeTestHelper
  {
      public RunestoneTests() {
          super("TwoDArrayInitGet");
      }

      @Test
      public void test1()
      {
          String output = getMethodOutput("main");
          String expected = "Jamal is at [0,0]";

          boolean passed = output.contains(expected);

          passed = getResults("true", "" + passed, "Output contains " + expected);
          assertTrue(passed);
      }

      @Test
      public void test2()
      {
          String output = getMethodOutput("main");
          String[] lines = output.split("\n");

          String expected = "[3,0]";
          String actual = "";

          boolean passed = false;

          for (String l : lines) {
              if (l.replaceAll(" ", "").contains(expected)) {
                  actual = l;
                  passed = true;
              }
          }

          passed = getResults("Name is at "+ expected, actual, "Add one name to new row and print it out", passed);
          assertTrue(passed);
      }

      @Test
      public void test3()
      {
          String output = getMethodOutput("main");
          String[] lines = output.split("\n");

          String expected = "[3,1]";
          String actual = "";

          boolean passed = false;

          for (String l : lines) {
              if (l.replaceAll(" ", "").contains(expected)) {
                  actual = l;
                  passed = true;
              }
          }

          passed = getResults("Name is at "+ expected, actual, "Add second name to new row and print it out", passed);
          assertTrue(passed);
      }
  }
```

</details>

##  Programming Challenge : ASCII Art

ASCII is a commonly used character encoding standard where each key you press on the keyboard is translated to an ASCII number to be stored in the computer. ASCII has been mostly replaced by UNICODE which includes characters in other languages like Chinese. In the days before good graphics, some people made ASCII art just using the keyboard characters. Take a look at this ASCII art collection!

We can represent ASCII art in a 2D array of rows and columns. What do you think the following code will print out? Try to guess before you run it. The loops to print out the 2D array will be explained in the next lesson. Then, do the following:

1. Change the code to use 2 assignment statements with the 2D array asciiArt to change the "o" characters to "@" characters. You should figure out what the row and column indices should be for the "o" characters and use them with the array name to set that character to "@". After testing this code, comment it out so that your teacher can still see it.

2. Add a new asciiArt array with a different ASCII art from the collection or of your own design. Be careful with the special characters like `"` and `\`. You will need to put another backslash in front of these to print them out like `\"` and `\\`.

**▶ ActiveCode `code9_1_4`**（Programming Challenge，有自動測試）

Part 1: Add 2 assignment statements for the 2D array asciiArt to change the "o" characters to "@" characters. Part 2: Create a new asciiArt array and print it out.
```java
public class AsciiArt
{
   public static void main(String[] args)
   {

      String[][] asciiArt = {
            {" ", " ", "_", "_", "_", " ", " "},
            {" ", "(", "o", " ", "o", ")", " "},
            {"(", " ", " ", "V", " ", " ", ")"},
            {" ", "-", "m", "-", "m", "-", " "},
       };

      //Part 1: Add 2 assignment statements to change "o" to "@"

      // print the asciiArt for Part 1
      System.out.println("ASCII Art:");
      for(String[] row : asciiArt) {
        for(String column : row)
          System.out.print(column);
        System.out.println();
      }

      //Part 2: Create your own ASCII art array and print it out!

   }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
  import org.junit.*;
  import java.io.*;

  public class RunestoneTests extends CodeTestHelper
  {
      public RunestoneTests() {
          super("AsciiArt");
      }

      @Test
      public void test1()
      {
          String output = getMethodOutput("main");
          String expect = "___  \n (@ @) \n(  V  )\n -m-m-";

          boolean passed = output.replaceAll(" ", "").contains(expect.replaceAll(" ", ""));
          passed = getResults(expect, output, "changed o to @", passed);
          assertTrue(passed);
      }

      @Test
      public void test2()
      {
          String output = getMethodOutput("main");
          String expect = "___  \n (@ @) \n(  V  )\n -m-m-";

          if (output.contains("-m-m-")) {
              int i = output.indexOf("-m-m-") + "-m-m-".length();
              output = output.substring(i);
          }

          String[] lines = output.split("\n");

          boolean passed = output.length() >= 10 && lines.length >= 3;

          passed = getResults("Your art", output, "added your own ascii art (should be at least 3 x 3)", passed);
          assertTrue(passed);
      }

      @Test
      public void test3()
      {
          String expect = "asciiArt[#][#] = \"@\"";

          boolean passed = checkCodeContains(expect);
          assertTrue(passed);
      }
  }
```

</details>

## Summary

- 2D arrays are stored as arrays of arrays. Therefore, the way 2D arrays are created and indexed is similar to 1D array objects.

- 2D arrays are declared and created with the following syntax: datatype[][] variableName = new datatype[numberRows][numberCols];

- 2D array objects that are not rectangular (that are ragged arrays) are outside the scope of the course and AP Exam.

- For the purposes of the exam, when accessing the element at arr[first][second], the first index is used for rows, the second index is used for columns.

- The initializer list used to create and initialize a 2D array consists of initializer lists that represent 1D arrays. For example, int[][] ticketInfo = { {25,20,25}, {25,20,25} };

- The square brackets [row][col] are used to access and modify an element in a 2D array.

- "Row-major order" refers to an ordering of 2D array elements where traversal occurs across each row, while "column-major order" traversal occurs down each column.

---

<!-- source: Unit9-2DArray/topic-9-2-2D-array-loops.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/topic-9-2-2D-array-loops.html)

## Traversing 2D Arrays (nested loops)

Nested loops can be used to traverse 2D arrays row by row and column by column.

---

<!-- source: Unit9-2DArray/topic-9-2-2D-array-loops-Day1.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/topic-9-2-2D-array-loops-Day1.html)

## Nested Loops for 2D Arrays

In this lesson, you will learn how to use nested loops to traverse a 2D Array.

## Getting the Number of Rows and Columns

Arrays know their length (how many elements they can store).  The length is a public read-only field so you can use *dot-notation* to access the field (`arrayName.length`). The length of the outer array is the number of rows and the length of one of the inner arrays is the number of columns.

```java
ticketInfo.length // returns the number of rows
ticketInfo[0].length // returns the number of columns
```

> **Note**
> Note that length is a field and not a method, so you don't add parentheses after length.  However, if you use parentheses after length during the exam, you won't lose any points. Since for the AP CS A exam all two-dimensional arrays are rectangular arrays (arrays that have the same number of columns in each row) you can just use the length of the first inner array as the number of columns as shown by `ticketInfo[0].length`.

 **Check your understanding**

**❓ 選擇題 `q9_2_1`**

How many rows does `a` have if it is created as follows `int[][] a = { {2, 4, 6, 8}, {1, 2, 3, 4}};`?

- ✔ (a) 2  — *The size of outer list is the number of rows.*
- 　 (b) 4  — *The size of the inner list is the number of columns.*
- 　 (c) 8  — *This is the total number of items in the array.*

**❓ 選擇題 `q9_2_2`**

Which of the following would I use to get the value in the third row and second column from a 2D array called `nums`?

- 　 (a) nums[3][2]  — *This would be true if array indices started with 1 but they start with 0. *
- 　 (b) nums[2][3]  — *This would be true if array indicies started with 1 and the column was specified first.  However, array indices start at 0 and the row is given first in row-major order.*
- ✔ (c) nums[2][1]  — *Array indices start with 0 so the third row has an index of 2 and the second column has an index of 1.  *
- 　 (d) nums[1][2]  — *This would be true if the column index was first, but in row-major order the row index is first.*

## Looping Through a 2D Array

Since you can find out the number of rows and columns in a 2D array you can use a **nested for loop** (one loop inside of another loop) to loop/traverse through all of the elements of a 2D array.

```java
int[][] array = { {1,2,3},{4,5,6}};
for (int row = 0; row < array.length; row++)
{
    for (int col = 0; col < array[0].length; col++)
    {
         System.out.println( array[row][col] );
    }
 }
```

 **Coding Exercise**

**▶ ActiveCode `code9_2_1`**（課文內練習，有自動測試）

What does the following code do? Add another row of numbers to the matrix. Will the loops traverse this row too? Note that an array can be passed in as an argument to a method. Click on the CodeLens button and then next to step through this code in the visualizer.
```java
public class Test1
{

   public static double getAverage(int[][] a)
   {
      double total = 0;
      int value = 0;
      for (int row = 0; row < a.length; row++)
      {
         for (int col = 0; col < a[0].length; col++)
         {
            value = a[row][col];
            total = total + value;
         }
      }
      return total / (a.length * a[0].length);
   }

   public static void main(String[] args)
   {
      int[][] matrix = { {1,2,3},{4,5,6}};
      System.out.println(getAverage(matrix));
   }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expected = "3.5";

         boolean passed = !output.contains(expected);

         passed = getResults("true", ""+passed, "Average has changed");
         assertTrue(passed);
     }

     @Test
     public void test2()
     {
         String code = getCode();
         String expected = "int[][] matrix = { {1,2,3},{4,5,6}};";

         boolean passed = !code.replaceAll(" ","").contains(expected.replaceAll(" ",""));

         passed = getResults("true", ""+passed, "Matrix has been changed");
         assertTrue(passed);
     }
 }
```

</details>

Some key things to notice about this code are:

- `total` is declared to be a double so that the result will be a double.  If `total` was declared to be an `int` then the result would be an integer and the values after the decimal point would be thrown away.
- The array is passed in as an argument to the method.
- The number of rows is `a.length`
- The number of columns is `a[0].length`
- The number of times this loop executes is the number of rows times the number of columns.

 **Mixed up programs**

**🧩 Mixed Up（Parsons）`q9_2_3`**

The following has the correct code to find the largest value in a 2D array. Drag the blocks from the left into the correct order on the right and indent them as well. Check your solution by clicking on the *Check Me* button.  You will be told if any of the blocks are in the wrong order or have the wrong indention.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int getLargest(int[][] arr)  {
 int largest = arr[0][0];
 int current = 0;
 for (int r = 0; r < arr.length; r++)  {
   for (int c = 0; c < arr[0].length; c++)  {
     current = arr[r][c];
     if (current > largest)  {
       largest = current;
     } // end if
   } // end column loop
 } // end row loop
 return largest;
} // end method
```

You can step through this code using the Java Visualizer by clicking on the following Java Visualizer.

Most nested loops with 2D Arrays use "row-major order" where the outer loop goes through each row. However, you can write nested loops that traverse in "column-major order" like below.

 **Coding Exercise**

**▶ ActiveCode `code9_2_2`**（課文內練習，有自動測試）

What will the following code print out? Try to guess before you run it. Then, step through it with the CodeLens button.
```java
public class ColumnMajorTraversal
{
  public static void main(String[] args)
   {
     int[][] array = { {1,2,3},{4,5,6}};
     for (int col = 0; col < array[0].length; col++)
     {
         for (int row = 0; row < array.length; row++)
         {
             System.out.println( array[row][col] );
         }
     }
   }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expected = "1\n4\n2\n5\n3\n6";

         boolean passed = getResults(expected, output, "main()", true);
         assertTrue(passed);
     }
 }
```

</details>

This lesson is continued on the next page.

---

<!-- source: Unit9-2DArray/topic-9-2-2D-array-loops-Day2.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/topic-9-2-2D-array-loops-Day2.html)

## Enhanced For-Each Loop for 2D Arrays

Since 2D arrays are really arrays of arrays you can also use a nested enhanced for-each loop to loop through all elements in an array.  We loop through each of the inner arrays and loop through all the values in each inner array. Notice the type of the outer loop array variable -- it is an array that will hold each row!

**▶ ActiveCode `code9_2_3`**（課文內練習）

Nested enhanced for loops demo. Click on the CodeLens button to visualize and step through the code.
```java
public class Average
{

   public static double getAvg(int[][] a)
   {
      double total = 0;
      for (int[] innerArray : a)
      {
         for (int val : innerArray)
         {
            total = total + val;
         }
      }
      return total / (a.length * a[0].length);
   }

   public static void main(String[] args)
   {
      int[][] theArray = {  {80, 90, 70}, {20, 80, 75}};
      System.out.println(getAvg(theArray));
   }
}
```

In this case the `for (int[] colArray : a)` means to loop through each element of the outer array which will set colArray to the current column array.  Then you can loop through the value in the column array.

## 2D Array Algorithms

All of the array algorithms can be applied to 2D arrays too. For example, counting and searching algorithms work very similarly. The following code adds all of the values in a given row.

 **Coding Exercise**

**▶ ActiveCode `code9_2_4`**（課文內練習）

What will the following code print out? Can you add another method that gets the total for a column?
```java
public class Total
{

   public static int getTotalForRow(int row, int[][] a)
   {
      int total = 0;
      for (int col = 0; col < a[0].length; col++)
      {
         total = total + a[row][col];
      }
      return total;
   }

   public static void main(String[] args)
   {
      int[][] matrix = {  {1,2,3},{4,5,6}};
      System.out.println(getTotalForRow(0,matrix));
   }
}
```

You can loop through just part of a 2D array. You can change the starting value and ending value to loop through a subset of a 2D array.

**▶ ActiveCode `code9_2_5`**（課文內練習）

Loooping through just part of a 2D array.
```java
public class Count
{
   public static int countValues(int value, int[][] a,
                              int rowStart, int rowEnd,
                              int colStart, int colEnd)
   {
      int count = 0;
      for (int row = rowStart; row <= rowEnd; row++)
      {
         for (int col = colStart; col <= colEnd; col++)
         {
            if (a[row][col] == value) count++;
         }
      }
      return count;
   }

   public static void main(String[] args)
   {
      int[][] matrix = {  {3,2,3},{4,3,6},{8,9,3},{10,3,3}};
      System.out.println(countValues(3,matrix,0,2,0,2));
   }
}
```

Here is a linear search algorithm where we access each row and then apply a linear search on it to find an element.

 **Coding Exercise**

**▶ ActiveCode `code9_2_6`**（課文內練習）

What will the following code print? Can you change the code to work for a String 2D array?
```java
public class Search
{
   public static boolean search(int[][] array, int value)
   {
      boolean found = false;
      for (int row = 0; row < array.length; row++)
      {
         for (int col = 0; col < array[0].length; col++)
         {
            if (array[row][col] == value)
                found = true;
         }
      }
      return found;
   }

   public static void main(String[] args)
   {
      int[][] matrix = {  {3,2,3},{4,3,6},{8,9,3},{10,3,3}};
      System.out.println(search(matrix,10));
      System.out.println(search(matrix,11));

   }
}
```

##  Programming Challenge : Picture Lab

![](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/../../_static/arch.jpg)

Photographs and images are made up of a 2D array of **pixels** which are tiny picture elements that color in the image.  The color of a pixel is  represented using the RGB (Red, Green, Blue) color
model, which stores values for red, green, and blue, each ranging from 0 to 255. You can make any color by mixing these values! Try the RGB Color Mixer to experiment. Can you make black? Can you make white? Can you make purple?

Scroll down to the bottom of the following code and take a look at the switchColors method. Run the code and watch what it does. It switches RGB values of each pixel and the colors change!

Now, write a similar method called zeroBlue() that sets the blue values at all pixels to zero. You can test it in the active code below or in this repl.it project or this repl 2 by teacher Jason Stark from LA (click output.jpg to see the result) or your own IDE to see what it does.

**資料檔 `arch.jpg`**
```
```

**▶ ActiveCode `code9_2_7`**（Programming Challenge）

Picture Lab: write a method called zeroBlue() that sets the blue values at all pixels to zero. Continue on with other picture lab exercises as described below.
```java
import java.awt.*;
import java.awt.font.*;
import java.awt.geom.*;
import java.awt.image.BufferedImage;
import java.text.*;
import java.util.*;
import java.util.List;

/**
 * A class that represents a picture.  This class inherits from
 * SimplePicture and allows the student to add functionality to
 * the Picture class.
 *
 * @author Barbara Ericson ericson@cc.gatech.edu
 */
public class Picture extends SimplePicture
{
  ///////////////////// constructors //////////////////////////////////

  /**
   * Constructor that takes no arguments
   */
  public Picture ()
  {
    /* not needed but use it to show students the implicit call to super()
     * child constructors always call a parent constructor
     */
    super();
  }

  /**
   * Constructor that takes a file name and creates the picture
   * @param fileName the name of the file to create the picture from
   */
  public Picture(String fileName)
  {
    // let the parent class handle this fileName
    super(fileName);
  }

  /**
   * Constructor that takes the height and width
   * @param height the height of the desired picture
   * @param width the width of the desired picture
   */
  public Picture(int height, int width)
  {
    // let the parent class handle this width and height
    super(width,height);
  }

  /**
   * Constructor that takes a picture and creates a
   * copy of that picture
   * @param copyPicture the picture to copy
   */
  public Picture(Picture copyPicture)
  {
    // let the parent class do the copy
    super(copyPicture);
  }

  /**
   * Constructor that takes a buffered image
   * @param image the buffered image to use
   */
  public Picture(BufferedImage image)
  {
    super(image);
  }
  ////////////////////// methods ///////////////////////////////////////

  /**
   * Method to return a string with information about this picture.
   * @return a string with information about the picture such as fileName,
   * height and width.
   */
  public String toString()
  {
    String output = "Picture, filename " + getFileName() +
      " height " + getHeight()
      + " width " + getWidth();
    return output;

  }

 /** switchColors() traverses the 2D pixel array and
  * switches the RGB colors.
  */
 public void switchColors()
 {
   Pixel[][] pixels = this.getPixels2D();
   int red, green, blue = 0;

   for (Pixel[] rowArray : pixels)
    {
      for (Pixel p: rowArray)
      {
       red = p.getRed();
       green = p.getGreen();
       blue = p.getBlue();
       p.setRed(green);
       p.setGreen(blue);
       p.setBlue(red);
     }
   }
 }

 /* Add new methods here.
    zeroBlue() method sets the blue values at all pixels to zero
 */

  /* Main method for testing
   */
  public static void main(String[] args)
  {
    Picture arch = new Picture("arch.jpg");
    arch.show();
    arch.switchColors();
    arch.show();

    //Uncomment the follow code to test your zeroBlue method.
    /*
    Picture arch2 = new Picture("arch.jpg");
    System.out.println("Zero blue: "); //using new method
    arch2.zeroBlue();
    arch2.show();
    */
    System.out.println();

    //Uncomment the follow code to test your keepOnlyBlue method.
    /*
    System.out.println("Keep only blue: ");
    arch.keepOnlyBlue();// using new method
    arch.show();
    */
  }
}
```

Here are some more exercises from the Picture Lab:

- Write a method keepOnlyBlue that will keep only the blue values, that is, it will set the red and green values to zero.

- Write a negate method to negate all the pixels in a picture. To negate a picture, set the red value to 255 minus the current red value, the green value to 255 minus the current green value and the blue value to 255 minus the current blue value.

- Write the grayscale method to turn the picture into shades of gray. Set the red, green, and blue values to the average of the current red, green, and blue values (add all three values and divide by 3).

You can continue on with the Picture Lab to mirror images and create collages and detect edges as the first step in recognizing objects in images.

## Summary

- We can loop through 2D arrays using nested for loops or nested enhanced for each loops.

- The outer loop for a 2D array usually traverses the rows, while the inner loop traverses the columns in a single row.

- The 2D array's length gives the number of rows. A row's length array[0].length gives the number of columns.

- Nested iteration statements can be written to traverse the 2D array in "row-major order" or "column-major order."

- In a enhanced for each loop, the variable of the outer loop must be the type of each row, which is a 1D array. The inner enhanced for loop variable must be the same type as the elements stored in the array.

- All standard 1D array algorithms can be applied to 2D array objects.

- When applying sequential/linear search algorithms to 2D arrays, each row must be accessed then sequential/linear search applied to each row of a 2D array.

**資料檔 `pictureClasses.jar`**
```
import java.awt.Image;
import java.awt.image.BufferedImage;

/**
 * Interface to describe a digital picture.  A digital picture can have an
 * associated file name.  It can have a title.  It has pixels
 * associated with it and you can get and set the pixels.  You
 * can get an Image from a picture or a BufferedImage.  You can load
 * it from a file name or image.  You can show a picture.  You can
 * explore a picture.  You can create a new image for it.
 *
 * @author Barb Ericson ericson@cc.gatech.edu
 */
public interface DigitalPicture
{
  public String getFileName(); // get the file name that the picture came from
  public String getTitle(); // get the title of the picture
  public void setTitle(String title); // set the title of the picture
  public int getWidth(); // get the width of the picture in pixels
  public int getHeight(); // get the height of the picture in pixels
  public Image getImage(); // get the image from the picture
  public BufferedImage getBufferedImage(); // get the buffered image
  public int getBasicPixel(int x, int y); // get the pixel information as an int
  public void setBasicPixel(int x, int y, int rgb); // set the pixel information
  public Pixel getPixel(int x, int y); // get the pixel information as an object
  public Pixel[] getPixels(); // get all pixels in row-major order
  public Pixel[][] getPixels2D(); // get 2-D array of pixels in row-major order
  public void load(Image image); // load the image into the picture
  public boolean load(String fileName); // load the picture from a file
  public void show(); // show the picture
  public boolean write(String fileName); // write out a file
}

import java.awt.Color;

/**
 * Class that references a pixel in a picture. Pixel
 * stands for picture element where picture is
 * abbreviated pix.  A pixel has a column (x) and
 * row (y) location in a picture.  A pixel knows how
 * to get and set the red, green, blue, and alpha
 * values in the picture.  A pixel also knows how to get
 * and set the color using a Color object.
 *
 * @author Barb Ericson ericson@cc.gatech.edu
 */
public class Pixel
{

  ////////////////////////// fields ///////////////////////////////////

  /** the digital picture this pixel belongs to */
  private DigitalPicture picture;

  /** the x (column) location of this pixel in the picture; (0,0) is top left */
  private int x;

  /** the y (row) location of this pixel in the picture; (0,0) is top left */
  private int y;

  ////////////////////// constructors /////////////////////////////////

  /**
   * A constructor that takes the x and y location for the pixel and
   * the picture the pixel is coming from
   * @param picture the picture that the pixel is in
   * @param x the x location of the pixel in the picture
   * @param y the y location of the pixel in the picture
   */
  public Pixel(DigitalPicture picture, int x, int y)
  {
    // set the picture
    this.picture = picture;

    // set the x location
    this.x = x;

    // set the y location
    this.y = y;

  }

  ///////////////////////// methods //////////////////////////////

  /**
   * Method to get the x location of this pixel.
   * @return the x location of the pixel in the picture
   */
  public int getX() { return x; }

  /**
   * Method to get the y location of this pixel.
   * @return the y location of the pixel in the picture
   */
  public int getY() { return y; }

  /**
   * Method to get the row (y value)
   * @return the row (y value) of the pixel in the picture
   */
  public int getRow() { return y; }

  /**
   * Method to get the column (x value)
   * @return the column (x value) of the pixel
   */
  public int getCol() { return x; }

  /**
   * Method to get the amount of alpha (transparency) at this pixel.
   * It will be from 0-255.
   * @return the amount of alpha (transparency)
   */
  public int getAlpha() {

    /* get the value at the location from the picture as a 32 bit int
     * with alpha, red, green, blue each taking 8 bits from left to right
     */
    int value = picture.getBasicPixel(x,y);

    // get the alpha value (starts at 25 so shift right 24)
    // then and it with all 1's for the first 8 bits to keep
    // end up with from 0 to 255
    int alpha = (value >> 24) & 0xff;

    return alpha;
  }

  /**
   * Method to get the amount of red at this pixel.  It will be
   * from 0-255 with 0 being no red and 255 being as much red as
   * you can have.
   * @return the amount of red from 0 for none to 255 for max
   */
  public int getRed() {

    /* get the value at the location from the picture as a 32 bit int
     * with alpha, red, green, blue each taking 8 bits from left to right
     */
    int value = picture.getBasicPixel(x,y);

    // get the red value (starts at 17 so shift right 16)
    // then AND it with all 1's for the first 8 bits to
    // end up with a resulting value from 0 to 255
    int red = (value >> 16) & 0xff;

    return red;
  }

  /**
   * Method to get the red value from a pixel represented as an int
   * @param value the color value as an int
   * @return the amount of red
   */
  public static int getRed(int value)
  {
    int red = (value >> 16) & 0xff;
    return red;
  }

  /**
   * Method to get the amount of green at this pixel.  It will be
   * from 0-255 with 0 being no green and 255 being as much green as
   * you can have.
   * @return the amount of green from 0 for none to 255 for max
   */
  public int getGreen() {

    /* get the value at the location from the picture as a 32 bit int
     * with alpha, red, green, blue each taking 8 bits from left to right
     */
    int value = picture.getBasicPixel(x,y);

    // get the green value (starts at 9 so shift right 8)
    int green = (value >>  8) & 0xff;

    return green;
  }

  /**
   * Method to get the green value from a pixel represented as an int
   * @param value the color value as an int
   * @return the amount of green
   */
  public static int getGreen(int value)
  {
    int green = (value >> 8) & 0xff;
    return green;
  }

  /**
   * Method to get the amount of blue at this pixel.  It will be
   * from 0-255 with 0 being no blue and 255 being as much blue as
   * you can have.
   * @return the amount of blue from 0 for none to 255 for max
   */
  public int getBlue() {

    /* get the value at the location from the picture as a 32 bit int
     * with alpha, red, green, blue each taking 8 bits from left to right
     */
    int value = picture.getBasicPixel(x,y);

    // get the blue value (starts at 0 so no shift required)
    int blue = value & 0xff;

    return blue;
  }

  /**
   * Method to get the blue value from a pixel represented as an int
   * @param value the color value as an int
   * @return the amount of blue
   */
  public static int getBlue(int value)
  {
    int blue = value & 0xff;
    return blue;
  }

  /**
   * Method to get a color object that represents the color at this pixel.
   * @return a color object that represents the pixel color
   */
  public Color getColor()
  {
     /* get the value at the location from the picture as a 32 bit int
     * with alpha, red, green, blue each taking 8 bits from left to right
     */
    int value = picture.getBasicPixel(x,y);

    // get the red value (starts at 17 so shift right 16)
    // then AND it with all 1's for the first 8 bits to
    // end up with a resulting value from 0 to 255
    int red = (value >> 16) & 0xff;

    // get the green value (starts at 9 so shift right 8)
    int green = (value >>  8) & 0xff;

    // get the blue value (starts at 0 so no shift required)
    int blue = value & 0xff;

    return new Color(red,green,blue);
  }

  /**
   * Method to set the pixel color to the passed in color object.
   * @param newColor the new color to use
   */
  public void setColor(Color newColor)
  {
    // set the red, green, and blue values
    int red = newColor.getRed();
    int green = newColor.getGreen();
    int blue = newColor.getBlue();

    // update the associated picture
    updatePicture(this.getAlpha(),red,green,blue);
  }

  /**
   * Method to update the picture based on the passed color
   * values for this pixel
   * @param alpha the alpha (transparency) at this pixel
   * @param red the red value for the color at this pixel
   * @param green the green value for the color at this pixel
   * @param blue the blue value for the color at this pixel
   */
  public void updatePicture(int alpha, int red, int green, int blue)
  {
    // create a 32 bit int with alpha, red, green blue from left to right
    int value = (alpha << 24) + (red << 16) + (green << 8) + blue;

    // update the picture with the int value
    picture.setBasicPixel(x,y,value);
  }

  /**
   * Method to correct a color value to be within 0 to 255
   * @param the value to use
   * @return a value within 0 to 255
   */
  private static int correctValue(int value)
  {
    if (value < 0)
      value = 0;
    if (value > 255)
      value = 255;
    return value;
  }

  /**
   * Method to set the red to a new red value
   * @param value the new value to use
   */
  public void setRed(int value)
  {
    // set the red value to the corrected value
    int red = correctValue(value);

    // update the pixel value in the picture
    updatePicture(getAlpha(), red, getGreen(), getBlue());
  }

  /**
   * Method to set the green to a new green value
   * @param value the value to use
   */
  public void setGreen(int value)
  {
    // set the green value to the corrected value
    int green = correctValue(value);

    // update the pixel value in the picture
    updatePicture(getAlpha(), getRed(), green, getBlue());
  }

  /**
   * Method to set the blue to a new blue value
   * @param value the new value to use
   */
  public void setBlue(int value)
  {
    // set the blue value to the corrected value
    int blue = correctValue(value);

    // update the pixel value in the picture
    updatePicture(getAlpha(), getRed(), getGreen(), blue);
  }

   /**
   * Method to set the alpha (transparency) to a new alpha value
   * @param value the new value to use
   */
  public void setAlpha(int value)
  {
    // make sure that the alpha is from 0 to 255
    int alpha = correctValue(value);

    // update the associated picture
    updatePicture(alpha, getRed(), getGreen(), getBlue());
  }

  /**
  * Method to get the distance between this pixel's color and the passed color
  * @param testColor the color to compare to
  * @return the distance between this pixel's color and the passed color
  */
 public double colorDistance(Color testColor)
 {
   double redDistance = this.getRed() - testColor.getRed();
   double greenDistance = this.getGreen() - testColor.getGreen();
   double blueDistance = this.getBlue() - testColor.getBlue();
   double distance = Math.sqrt(redDistance * redDistance +
                               greenDistance * greenDistance +
                               blueDistance * blueDistance);
   return distance;
 }

 /**
  * Method to compute the color distances between two color objects
  * @param color1 a color object
  * @param color2 a color object
  * @return the distance between the two colors
  */
 public static double colorDistance(Color color1,Color color2)
 {
   double redDistance = color1.getRed() - color2.getRed();
   double greenDistance = color1.getGreen() - color2.getGreen();
   double blueDistance = color1.getBlue() - color2.getBlue();
   double distance = Math.sqrt(redDistance * redDistance +
                               greenDistance * greenDistance +
                               blueDistance * blueDistance);
   return distance;
 }

 /**
  * Method to get the average of the colors of this pixel
  * @return the average of the red, green, and blue values
  */
 public double getAverage()
 {
   double average = (getRed() + getGreen() + getBlue()) / 3.0;
   return average;
 }

  /**
   * Method to return a string with information about this pixel
   * @return a string with information about this pixel
   */
  public String toString()
  {
    return "Pixel row=" + getRow() +
      " col=" + getCol() +
      " red=" + getRed() +
      " green=" + getGreen() +
      " blue=" + getBlue();
  }

}

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import javax.swing.ImageIcon;
import java.awt.*;
import java.io.*;
import java.awt.geom.*;

import java.io.ByteArrayOutputStream;
//import javax.xml.bind.DatatypeConverter;
import java.util.Base64;

import java.util.Scanner;

/**
 * A class that represents a simple picture.  A simple picture may have
 * an associated file name and a title.  A simple picture has pixels,
 * width, and height.  A simple picture uses a BufferedImage to
 * hold the pixels. You can also explore a simple picture.
 *
 * @author Barb Ericson ericson@cc.gatech.edu
 */
public class SimplePicture implements DigitalPicture
{

  /////////////////////// Fields /////////////////////////

  /**
   * the file name associated with the simple picture
   */
  private String fileName;

  /**
   * the path name for the file
   */
  private String pathName;

  /**
   * the title of the simple picture
   */
  private String title;

  /**
   * buffered image to hold pixels for the simple picture
   */
  private BufferedImage bufferedImage;

  /**
   * extension for this file (jpg or bmp)
   */
  private String extension;

 /////////////////////// Constructors /////////////////////////

 /**
  * A Constructor that takes no arguments.  It creates a picture with
  * a width of 200 and a height of 100 that is all white.
  * A no-argument constructor must be given in order for a class to
  * be able to be subclassed.  By default all subclasses will implicitly
  * call this in their parent's no-argument constructor unless a
  * different call to super() is explicitly made as the first line
  * of code in a constructor.
  */
 public SimplePicture()
 {this(200,100);}

 /**
  * A Constructor that takes a file name and uses the file to create
  * a picture
  * @param fileName the file name to use in creating the picture
  */
 public SimplePicture(String fileName)
 {

   // load the picture into the buffered image
   load(fileName);

 }

 /**
  * A constructor that takes the width and height desired for a picture and
  * creates a buffered image of that size.  This constructor doesn't
  * show the picture.  The pixels will all be white.
  * @param width the desired width
  * @param height the desired height
  */
 public  SimplePicture(int width, int height)
 {
   bufferedImage = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
   title = "None";
   fileName = "None";
   extension = "jpg";
   setAllPixelsToAColor(Color.white);
 }

 /**
  * A constructor that takes the width and height desired for a picture and
  * creates a buffered image of that size.  It also takes the
  * color to use for the background of the picture.
  * @param width the desired width
  * @param height the desired height
  * @param theColor the background color for the picture
  */
 public  SimplePicture(int width, int height, Color theColor)
 {
   this(width,height);
   setAllPixelsToAColor(theColor);
 }

 /**
  * A Constructor that takes a picture to copy information from
  * @param copyPicture the picture to copy from
  */
 public SimplePicture(SimplePicture copyPicture)
 {
   if (copyPicture.fileName != null)
   {
      this.fileName = new String(copyPicture.fileName);
      this.extension = copyPicture.extension;
   }
   if (copyPicture.title != null)
      this.title = new String(copyPicture.title);
   if (copyPicture.bufferedImage != null)
   {
     this.bufferedImage = new BufferedImage(copyPicture.getWidth(),  copyPicture.getHeight(), BufferedImage.TYPE_INT_RGB);
     this.copyPicture(copyPicture);
   }
 }

 /**
  * A constructor that takes a buffered image
  * @param image the buffered image
  */
 public SimplePicture(BufferedImage image)
 {
   this.bufferedImage = image;
   title = "None";
   fileName = "None";
   extension = "jpg";
 }

 ////////////////////////// Methods //////////////////////////////////

 /**
  * Method to get the extension for this picture
  * @return the extension (jpg, bmp, giff, etc)
  */
 public String getExtension() { return extension; }

 /**
  * Method that will copy all of the passed source picture into
  * the current picture object
  * @param sourcePicture  the picture object to copy
  */
 public void copyPicture(SimplePicture sourcePicture)
 {
   Pixel sourcePixel = null;
   Pixel targetPixel = null;

   // loop through the columns
   for (int sourceX = 0, targetX = 0;
        sourceX < sourcePicture.getWidth() &&
        targetX < this.getWidth();
        sourceX++, targetX++)
   {
     // loop through the rows
     for (int sourceY = 0, targetY = 0;
          sourceY < sourcePicture.getHeight() &&
          targetY < this.getHeight();
          sourceY++, targetY++)
     {
       sourcePixel = sourcePicture.getPixel(sourceX,sourceY);
       targetPixel = this.getPixel(targetX,targetY);
       targetPixel.setColor(sourcePixel.getColor());
     }
   }

 }

 /**
  * Method to set the color in the picture to the passed color
  * @param color the color to set to
  */
 public void setAllPixelsToAColor(Color color)
 {
   // loop through all x
   for (int x = 0; x < this.getWidth(); x++)
   {
     // loop through all y
     for (int y = 0; y < this.getHeight(); y++)
     {
       getPixel(x,y).setColor(color);
     }
   }
 }

 /**
  * Method to get the buffered image
  * @return the buffered image
  */
 public BufferedImage getBufferedImage()
 {
    return bufferedImage;
 }

 /**
  * Method to get a graphics object for this picture to use to draw on
  * @return a graphics object to use for drawing
  */
 public Graphics getGraphics()
 {
   return bufferedImage.getGraphics();
 }

 /**
  * Method to get a Graphics2D object for this picture which can
  * be used to do 2D drawing on the picture
  */
 public Graphics2D createGraphics()
 {
   return bufferedImage.createGraphics();
 }

 /**
  * Method to get the file name associated with the picture
  * @return  the file name associated with the picture
  */
 public String getFileName() { return fileName; }

 /**
  * Method to set the file name
  * @param name the full pathname of the file
  */
 public void setFileName(String name)
 {
   fileName = name;
 }

 /**
  * Method to get the title of the picture
  * @return the title of the picture
  */
 public String getTitle()
 { return title; }

 /**
  * Method to set the title for the picture
  * @param title the title to use for the picture
  */
 public void setTitle(String title)
 {
   this.title = title;
 }

 /**
  * Method to get the width of the picture in pixels
  * @return the width of the picture in pixels
  */
 public int getWidth() { return bufferedImage.getWidth(); }

 /**
  * Method to get the height of the picture in pixels
  * @return  the height of the picture in pixels
  */
 public int getHeight() { return bufferedImage.getHeight(); }

 /**
  * Method to get an image from the picture
  * @return  the buffered image since it is an image
  */
 public Image getImage()
 {
   return bufferedImage;
 }

 /**
  * Method to return the pixel value as an int for the given x and y location
  * @param x the x coordinate of the pixel
  * @param y the y coordinate of the pixel
  * @return the pixel value as an integer (alpha, red, green, blue)
  */
 public int getBasicPixel(int x, int y)
 {
    return bufferedImage.getRGB(x,y);
 }

 /**
  * Method to set the value of a pixel in the picture from an int
  * @param x the x coordinate of the pixel
  * @param y the y coordinate of the pixel
  * @param rgb the new rgb value of the pixel (alpha, red, green, blue)
  */
 public void setBasicPixel(int x, int y, int rgb)
 {
   bufferedImage.setRGB(x,y,rgb);
 }

 /**
  * Method to get a pixel object for the given x and y location
  * @param x  the x location of the pixel in the picture
  * @param y  the y location of the pixel in the picture
  * @return a Pixel object for this location
  */
 public Pixel getPixel(int x, int y)
 {
   // create the pixel object for this picture and the given x and y location
   Pixel pixel = new Pixel(this,x,y);
   return pixel;
 }

 /**
  * Method to get a one-dimensional array of Pixels for this simple picture
  * @return a one-dimensional array of Pixel objects starting with y=0
  * to y=height-1 and x=0 to x=width-1.
  */
 public Pixel[] getPixels()
 {
   int width = getWidth();
   int height = getHeight();
   Pixel[] pixelArray = new Pixel[width * height];

   // loop through height rows from top to bottom
   for (int row = 0; row < height; row++)
     for (int col = 0; col < width; col++)
       pixelArray[row * width + col] = new Pixel(this,col,row);

   return pixelArray;
 }

 /**
  * Method to get a two-dimensional array of Pixels for this simple picture
  * @return a two-dimensional array of Pixel objects in row-major order.
  */
 public Pixel[][] getPixels2D()
 {
   int width = getWidth();
   int height = getHeight();
   Pixel[][] pixelArray = new Pixel[height][width];

   // loop through height rows from top to bottom
   for (int row = 0; row < height; row++)
     for (int col = 0; col < width; col++)
       pixelArray[row][col] = new Pixel(this,col,row);

   return pixelArray;
 }

 /**
  * Method to load the buffered image with the passed image
  * @param image  the image to use
  */
 public void load(Image image)
 {
   // get a graphics context to use to draw on the buffered image
   Graphics2D graphics2d = bufferedImage.createGraphics();

   // draw the image on the buffered image starting at 0,0
   graphics2d.drawImage(image,0,0,null);

   // show the new image
   show();
 }

 /**
  * Method to show the picture in a picture frame
  */
 public void show()
 {
     try {
         ByteArrayOutputStream output = new ByteArrayOutputStream();
         ImageIO.write(this.bufferedImage, "png", output);
         String result = Base64.getEncoder().encodeToString(output.toByteArray());
         //BH: using Base64 instead of DatatypeConverter.printBase64Binary(output.toByteArray());
         System.out.println("&lt;img src=\'data:image/" + this.extension + ";base64," + result + "\'/>");
     } catch (IOException e) {
         System.out.println("Errors occured in image conversion");
     }
 }

 /**
  * Method to open a picture explorer on a copy (in memory) of this
  * simple picture
  */
 /*
 public void explore()
 {
   // create a copy of the current picture and explore it
   new PictureExplorer(new SimplePicture(this));
 }
 */

 /**
  * Method to load the picture from the passed file name
  * @param fileName the file name to use to load the picture from
  * @throws IOException if the picture isn't found
  */
 public void loadOrFail(String fileName) throws IOException
 {
    // set the current picture's file name
   this.fileName = fileName;

   // set the extension
   int posDot = fileName.lastIndexOf('.');
   if (posDot >= 0)
     this.extension = fileName.substring(posDot + 1);

    // get file location
    String[] paths = fileName.split("/");
    this.pathName = "";
    if(paths.length != 1) {
        for(int i = 0; i < paths.length - 1; i++) {
            this.pathName = this.pathName + paths[i] + "/";
        }
    }
   // if the current title is null use the file name
   if (title == null)
     title = fileName;

   File file = new File(this.fileName);

   if (!file.canRead())
   {
     throw new IOException(this.fileName +
                         " could not be opened. Check that you specified the path");
   }
   this.bufferedImage = ImageIO.read(file);

 }

 /**
  * Method to read the contents of the picture from a filename
  * without throwing errors
  * @param fileName the name of the file to write the picture to
  * @return true if success else false
  */
 public boolean load(String fileName)
 {
     try {
         this.loadOrFail(fileName);
         return true;

     } catch (Exception ex) {
         System.out.println("There was an error trying to open " + fileName);
         bufferedImage = new BufferedImage(600,200,
                                           BufferedImage.TYPE_INT_RGB);
         addMessage("Couldn't load " + fileName,5,100);
         return false;
     }

 }

 /**
  * Method to load the picture from the passed file name
  * this just calls load(fileName) and is for name compatibility
  * @param fileName the file name to use to load the picture from
  * @return true if success else false
  */
 public boolean loadImage(String fileName)
 {
     return load(fileName);
 }

 /**
  * Method to draw a message as a string on the buffered image
  * @param message the message to draw on the buffered image
  * @param xPos  the x coordinate of the leftmost point of the string
  * @param yPos  the y coordinate of the bottom of the string
  */
 public void addMessage(String message, int xPos, int yPos)
 {
   // get a graphics context to use to draw on the buffered image
   Graphics2D graphics2d = bufferedImage.createGraphics();

   // set the color to white
   graphics2d.setPaint(Color.white);

   // set the font to Helvetica bold style and size 16
   graphics2d.setFont(new Font("Helvetica",Font.BOLD,16));

   // draw the message
   graphics2d.drawString(message,xPos,yPos);

 }

 /**
  * Method to draw a string at the given location on the picture
  * @param text the text to draw
  * @param xPos the left x for the text
  * @param yPos the top y for the text
  */
 public void drawString(String text, int xPos, int yPos)
 {
   addMessage(text,xPos,yPos);
 }

 /**
   * Method to create a new picture by scaling the current
   * picture by the given x and y factors
   * @param xFactor the amount to scale in x
   * @param yFactor the amount to scale in y
   * @return the resulting picture
   */
  public Picture scale(double xFactor, double yFactor)
  {
    // set up the scale transform
    AffineTransform scaleTransform = new AffineTransform();
    scaleTransform.scale(xFactor,yFactor);

    // create a new picture object that is the right size
    Picture result = new Picture((int) (getHeight() * yFactor),
                                 (int) (getWidth() * xFactor));

    // get the graphics 2d object to draw on the result
    Graphics graphics = result.getGraphics();
    Graphics2D g2 = (Graphics2D) graphics;

    // draw the current image onto the result image scaled
    g2.drawImage(this.getImage(),scaleTransform,null);

    return result;
  }

  /**
   * Method to create a new picture of the passed width.
   * The aspect ratio of the width and height will stay
   * the same.
   * @param width the desired width
   * @return the resulting picture
   */
  public Picture getPictureWithWidth(int width)
  {
    // set up the scale transform
    double xFactor = (double) width / this.getWidth();
    Picture result = scale(xFactor,xFactor);
    return result;
  }

  /**
   * Method to create a new picture of the passed height.
   * The aspect ratio of the width and height will stay
   * the same.
   * @param height the desired height
   * @return the resulting picture
   */
  public Picture getPictureWithHeight(int height)
  {
    // set up the scale transform
    double yFactor = (double) height / this.getHeight();
    Picture result = scale(yFactor,yFactor);
    return result;
  }

 /**
  * Method to load a picture from a file name and show it in a picture frame
  * @param fileName the file name to load the picture from
  * @return true if success else false
  */
 public boolean loadPictureAndShowIt(String fileName)
 {
   boolean result = true;  // the default is that it worked

   // try to load the picture into the buffered image from the file name
   result = load(fileName);

   // show the picture in a picture frame
   show();

   return result;
 }

 /**
  * Method to write the contents of the picture to a file with
  * the passed name
  * @param fileName the name of the file to write the picture to
  */
 public void writeOrFail(String fileName) throws IOException
 {
   String extension = this.extension; // the default is current

   // create the file object
   File file = new File(this.pathName + fileName);
   //File fileLoc = file.getParentFile(); // directory name

   // if there is no parent directory use the current media dir
   //if (fileLoc == null)
   //{
     //fileName = FileChooser.getMediaPath(fileName);
     //file = new File(fileName);
     //fileLoc = file.getParentFile();
   //}

   // check that you can write to the directory
   //if (!fileLoc.canWrite()) {
    //    throw new IOException(fileName +
    //    " could not be opened. Check to see if you can write to the directory.");
   //}

   // get the extension
   int posDot = fileName.indexOf('.');
   if (posDot >= 0)
       extension = fileName.substring(posDot + 1);

   // write the contents of the buffered image to the file
   ImageIO.write(bufferedImage, extension, file);

 }

 /**
  * Method to write the contents of the picture to a file with
  * the passed name without throwing errors
  * @param fileName the name of the file to write the picture to
  * @return true if success else false
  */
 public boolean write(String fileName)
 {
     try {
         this.writeOrFail(fileName);
         return true;
     } catch (Exception ex) {
         System.out.println("There was an error trying to write " + fileName);
         ex.printStackTrace();
         return false;
     }

 }

  /**
   * Method to get the coordinates of the enclosing rectangle after this
   * transformation is applied to the current picture
   * @return the enclosing rectangle
   */
  public Rectangle2D getTransformEnclosingRect(AffineTransform trans)
  {
    int width = getWidth();
    int height = getHeight();
    double maxX = width - 1;
    double maxY = height - 1;
    double minX, minY;
    Point2D.Double p1 = new Point2D.Double(0,0);
    Point2D.Double p2 = new Point2D.Double(maxX,0);
    Point2D.Double p3 = new Point2D.Double(maxX,maxY);
    Point2D.Double p4 = new Point2D.Double(0,maxY);
    Point2D.Double result = new Point2D.Double(0,0);
    Rectangle2D.Double rect = null;

    // get the new points and min x and y and max x and y
    trans.deltaTransform(p1,result);
    minX = result.getX();
    maxX = result.getX();
    minY = result.getY();
    maxY = result.getY();
    trans.deltaTransform(p2,result);
    minX = Math.min(minX,result.getX());
    maxX = Math.max(maxX,result.getX());
    minY = Math.min(minY,result.getY());
    maxY = Math.max(maxY,result.getY());
    trans.deltaTransform(p3,result);
    minX = Math.min(minX,result.getX());
    maxX = Math.max(maxX,result.getX());
    minY = Math.min(minY,result.getY());
    maxY = Math.max(maxY,result.getY());
    trans.deltaTransform(p4,result);
    minX = Math.min(minX,result.getX());
    maxX = Math.max(maxX,result.getX());
    minY = Math.min(minY,result.getY());
    maxY = Math.max(maxY,result.getY());

    // create the bounding rectangle to return
    rect = new Rectangle2D.Double(minX,minY,maxX - minX + 1, maxY - minY + 1);
    return rect;
  }

  /**
   * Method to get the coordinates of the enclosing rectangle after this
   * transformation is applied to the current picture
   * @return the enclosing rectangle
   */
  public Rectangle2D getTranslationEnclosingRect(AffineTransform trans)
  {
    return getTransformEnclosingRect(trans);
  }

 /**
  * Method to return a string with information about this picture
  * @return a string with information about the picture
  */
 public String toString()
 {
   String output = "Simple Picture, filename " + fileName +
     " height " + getHeight() + " width " + getWidth();
   return output;
 }

} // end of SimplePicture class
```

---

<!-- source: Unit9-2DArray/a2dSummary.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/a2dSummary.html)

## 2D Arrays Summary

In this chapter you learned about **two dimensional arrays**.  A **two dimensional array** stores objects in a 2d table.  You can think of it as storing objects in rows and columns, but it actually uses an array of arrays to store the objects as shown below.  In this chapter you learned how to declare 2d arrays, create them, and access array elements.  Array elements are accessed using a row and column index.  The first element in a 2d array is at row 0 and column 0.

![](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/Figures/ArrayRowsAndCols.png)
*Figure 1: Java arrays of arrays*

### Concept Summary

- **2d Array** - An array that holds items in a two dimensional grid.  You can think of it as storing items in rows and columns (like a bingo card or battleship game).  You can access an item (element) at a given row and column index.
- **2d Array Declaration** - To declare an array, specify the type of elements that will be stored in the array, then (`[][]`) to show that it is a 2d array of that type, then at least one space, and then a name for the array. Examples:  `int[][] seats;`  `String[][] seatingChart;`
- **2d Array Creation** - To create a 2d array, type the name and an equals sign then use the *new* keyword, followed by a space, then the type, and then [numRows][numCols]. Example:   `seatingChart = new String[5][4];`.  This will have 5 rows and 4 columns.
- **2d Array Index** - You can access and set values in a 2d array using the row and column index.  The first element in an array called `arr` is at row 0 and column 0 `arr[0][0]`.
- **2d Array Initialization** - You can also initialize (set) the values in the array when you first create it. In this case you don’t need to specify the size of the array, it will be determined from the number of values that you specify. Example: `String[][] seatingInfo = { {"Jamal", "Maria"}, {"Jake", "Suzy"}, {"Emma", "Luke"}};`  This will create a 2d array with 3 rows and 2 columns.
- **2d Array Number of Rows** - The number of rows (or height) is the length of the outer array.  For an array `arr` use `arr.length` to get the number of rows in the array.
- **2d Array Number of Columns** - The number of columns (or width) is the length of the inner array.  For an array `arr` use `arr[0].length` to get the number of columns.
- **nested for loop** - A for loop inside of another for loop.  These are used to loop through all the elements in a 2d array.  One loop can work through the rows and the other the columns.
- **out of bounds error** - This happens when a loop goes beyond the last valid index in an array.  Remember that the last valid row index is `arr.length - 1`.  The last valid column index is `arr[0].length - 1`.

### Vocabulary Practice

**✏️ 配對題 `q9_3_1`**
Drag the item from the left and drop it on its corresponding answer on the right.  Click the "Check Me" button to see if you are correct.
- The index of the last row ↔ arr.length - 1
- The number of elements in the array ↔ arr.length * arr[0].length
- The index of the item in the first row and first column ↔ arr[0][0]
- The index of the item in the first row and second column ↔ arr[0][1]

**✏️ 配對題 `q9_3_2`**
Drag the description from the left and drop it on the correct code on the right.  Click the "Check Me" button to see if you are correct.
- Declare an 2d integer array named nums ↔ int[][] nums;
- Declare and create a String 2d array named list1 that has 3 rows and 2 columns ↔ String[][] list1 = new String[3][2];
- Initialize a 2d array of integers named nums so that it has 1,2,3 in the first row and 4,5,6 in the second row. ↔ int[][] nums = { {1,2,3},{4,5,6}};
- Initialize a 2d String array named list1 so that it has a,b,c in the first row and d,e,f in the second row. ↔ String[][] list1 = { {"a","b","c"},{"d","e","f"}};

### Common Mistakes

-  forgetting to create the array - only declaring it (`int[][] nums;`).
-  using 1 as the first index not 0 for rows and/or columns.
-  using `array.length` as the last valid row index, not `array.length - 1`.
-  using `array[0].length` as the last valid column index, not `array[0].length - 1`.
-  using `array.length()` instead of `array.length` (not penalized on the free response)
-  going out of bounds when looping through an array  (using `index <= array.length`).  You will get an `ArrayIndexOutOfBoundsException`.
-  jumping out an loop by using one or more return statements before every value has been processed.
-  using the wrong starting and ending indicies on loops.
-  using `array.length` for both the number of rows and columns.  Use `array[0].length` for the number of columns.

---

<!-- source: Unit9-2DArray/Array2dParsonsPractice.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/Array2dParsonsPractice.html)

## Mixed Up Code Practice

Try to solve each of the following. Click the *Check Me* button to check each solution.  You will be told if your solution is too short, has a block in the wrong order, or you are using the wrong block.  Some of the problems have an extra block or two that aren't needed in the correct solution.  Try to solve these on your phone or other mobile device!

**🧩 Mixed Up（Parsons）`q9_4_1`**

The following program segment should create a 10 by 10 two-dimensional int array. It should fill this array with numbers 0 to 99 from left to right, top row to bottom row and print the output (in row-column order).  But, the blocks have been mixed up and contain an extra block that is not needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
int[][] table = new int[10][10];
for (int row = 0; row < table.length; row++) {
    for (int col = 0; col < table[row].length; col++) {
        table[row][col] = col + 10 * row;
// ✗ 干擾方塊：table[row][col] = row + 10 * col;
        System.out.print(table[row][col] + "\t");
    } //end inner for loop
} //end outer for loop
```

**🧩 Mixed Up（Parsons）`q9_4_2`**

The following program segment should create a 8 by 8 two-dimensional int array. It should fill this array with a checkered pattern of 0s and 1s -- starting with a 1 in the top left corner and print the output (in row-column order).  But, the blocks have been mixed up and include **one extra block** that is not needed in a correct solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
int[][] checkerboard = new int[8][8];
for (int row = 0; row < checkerboard.length; row++) {
    for (int col = 0; col < checkerboard[row].length; col++) {
        if ( (row + col) % 2 == 0) {
// ✗ 干擾方塊：if ( (row + col) % 2 == 1) {
            checkerboard[row][col] = 1;
        } //end if
        System.out.print(checkerboard[row][col] + " ");
    } //end inner for loop
} //end outer for loop
```

**🧩 Mixed Up（Parsons）`q9_4_3`**

The following program segment is a method that should accept a two-dimensional int array and return the sum of all of its values.  But, the blocks have been mixed up and include **three extra blocks** that are not needed in a correct solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int sumVals(int[][] nums) {
   int sum = 0;
// ✗ 干擾方塊：int sum;
   for (int row = 0; row < nums.length; row++) {
// ✗ 干擾方塊：for (int row = 0; row < nums.length(); row++) {
         for (int col = 0; col < nums[row].length; col++) {
             sum += nums[row][col];
// ✗ 干擾方塊：sum = nums[row][col];
         } //end inner for loop
   } //end outer for loop
   return sum;
} //end method
```

**🧩 Mixed Up（Parsons）`q9_4_4`**

The following program segment is a method that should accept a two-dimensional String array "image" and flip the "image" 180 degrees vertically. For example:  </br>

1 2 3 4&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4 3 2 1 </br>
1 2 3 4&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4 3 2 1 </br>
1 2 3 4&nbsp;&nbsp;->&nbsp;&nbsp;4 3 2 1 </br>
1 2 3 4&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;4 3 2 1 </br>

But, the blocks have been mixed up and include **one extra block** that is not needed in a correct solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void flipImage(String[][] image) {
    for (int row = 0; row < image.length; row++) {
        for (int col = 0; col < image[0].length / 2; col++) {
            String temp = image[row][col];
            image[row][col] = image[row][image.length - 1 - col];
            image[row][image.length - 1 - col] = temp;
// ✗ 干擾方塊：image[row][col] = image[row][image.length - 1 - col];
//   image[row][image.length - 1 - col] = image[row][col];
        } //end inner for loop
    } //end outer for loop
} //end method
```

**🧩 Mixed Up（Parsons）`q9_4_5`**

The following program segment is a method that should accept a two-dimensional array of ints and edit it such that all even numbers are replaced by zero.  But, the blocks have been mixed up and include **two extra blocks** that are not needed in a correct solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void makeEvenNumsZero(int[][] nums) {
    for (int row = 0; row < nums.length; row++) {
        for (int col = 0; col < nums[row].length; col++) {
// ✗ 干擾方塊：for (int col = 0; col < nums[row].length(); col++) {
            if (nums[row][col] % 2 == 0) {
                nums[row][col] = 0;
            } //end if
// ✗ 干擾方塊：if (nums[row][col] % 2 == 1) {
//   nums[row][col] = 0;
//   } //end if
        } //end inner for loop
    } //end outer for loop
} //end method
```

**🧩 Mixed Up（Parsons）`q9_4_6`**

The following program segment is a method that should accept a two-dimensional array of ints and a desired int and return the number of occurrences of the desired int in the two-dimensional array.  But, the blocks have been mixed up and include **two extra blocks** that are not needed in a correct solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int numOccurrences(int[][] nums,
                                 int desired) {
    int occurrences = 0;
// ✗ 干擾方塊：int occurrences;
    for (int i = 0; i < nums.length; i++) {
        for (int j = 0; j < nums[i].length; j++) {
            if (nums[i][j] == desired) {
                occurrences++;
            }
// ✗ 干擾方塊：if (nums[i][j] != desired) {
//   occurrences++;
//   }
        } //end inner for loop
    } //end outer for loop
    return occurrences;
} //end method
```

**🧩 Mixed Up（Parsons）`q9_4_7`**

The following program segment is a method that should accept a two-dimensional int array and return a single dimensional (normal) int array containing the average of each of the columns.  But, the blocks have been mixed up and include **three extra blocks** that are not needed in a correct solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int[] averageCols(int[][] nums) {
// ✗ 干擾方塊：int[] averages = new int[nums.length];
    int[] averages = new int[nums[0].length];
    for (int col = 0; col < nums[0].length; col++) {
        int colSum = 0;
        for (int row = 0; row < nums.length; row++) {
            colSum += nums[row][col];
        } //end inner for loop
// ✗ 干擾方塊：for (int row = 0; row < nums.length; row++) {
//   colSum += nums[col][row];
//   } //end inner for loop
        averages[col] = colSum / nums.length;
// ✗ 干擾方塊：averages[col] = colSum / nums.length();
    } //end outer for loop
    return averages;
} //end method
```

**🧩 Mixed Up（Parsons）`q9_4_8`**

The following program segment is a method that should accept a two-dimensional int array and return a new two-dimensional int array containing only the odd index rows.  But, the blocks have been mixed up and include **three extra blocks** that are not needed in a correct solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int[][] oddRows(int[][] nums) {
// ✗ 干擾方塊：public static int[] oddRows(int[][] nums) {
    int[][] odds = new int[nums.length / 2][nums[0].length];
// ✗ 干擾方塊：int[][] odds = new int[nums.length][nums[0].length];
    int index = 0;
    for (int i = 0; i < nums.length; i++) {
        if (i % 2 == 1) {
            for (int j = 0; j < nums[i].length; j++) {
                odds[index][j] = nums[i][j];
            }
// ✗ 干擾方塊：for (int j = 0; j < nums[i].length; j++) {
//   odds[index][j] = nums[j][i];
//   }
            index++;
        } //end if
    } //end outer for loop
    return odds;
} //end method
```

**🧩 Mixed Up（Parsons）`q9_4_9`**

The following program segment is a method that should accept a two-dimensional String array, in which each row contains the characters of a word.  The method should return a single-dimensional (normal) String array containing the words in each row of the two-dimensional array.

Take for example, the input 2d array: { {"b", "a", "t", "h"},
                                       {"t", "e", "n", "s"},
                                       {"j", "a", "c", "k"},
                                       {"l", "a", "z", "y"}}

Resulting array: {"bath", "tens", "jack", "lazy"}

But, the blocks have been mixed up.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static String[] breakIntoLetters(String[][] words) {
   String[] result = new String[words.length];
   for (int i = 0; i < words.length; i++) {
       String word = "";
       for (int j = 0; j < words[i].length; j++) {
           word += words[i][j];
       }
       result[i] = word;
   } //end for loop
   return result;
} //end method
```

**🧩 Mixed Up（Parsons）`q9_4_10`**

The following program segment is a method that should accept a two-dimensional int array, and return a single-dimensional (normal) int array containing the max of each row.  But, the blocks have been mixed up and include **one extra block** that is not needed in a correct solution.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int[] maxEachRow(int[][] nums) {
   int[] max = new int[nums.length];
   for (int i = 0; i < nums.length; i++) {
       int maxVal = nums[i][0];
       for (int j = 1; j < nums[i].length; j++) {
           if (maxVal < nums[i][j]) {
               maxVal = nums[i][j];
           }
// ✗ 干擾方塊：if (maxVal > nums[i][j]) {
//   maxVal = nums[i][j];
//   }
       } //end inner for loop
       max[i] = maxVal;
   } //end outer for loop
   return max;
} //end method
```

---

<!-- source: Unit9-2DArray/Array2dCodePractice.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/Array2dCodePractice.html)

## Code Practice with 2D Arrays

**【Tab：Question】**
Replace the "ADD CODE HERE" below with the code to declare and create a 3 by 3 two-dimensional int array named `table`. The finished code will print the values 0 to 8.

**▶ ActiveCode `arr2DEx1q`**（Coding Practice）

```java
public class Test1
{

    public static void main(String[] args)
    {
        // ADD CODE HERE //

        // Should print the values in table
        int count = 0;
        for (int row = 0; row < table.length; row++)
        {
            for (int col = 0; col < table.length; col++)
            {
                 table[row][col] = count;
                 count++;
                 System.out.print(table[row][col] + " ");
              }
        }
    }
}
```

**【Tab：Answer】**
Declaring and creating a 3 by 3 two-dimensional int array only takes one line.  To declare the array specify the type of values in the array followed by `[][]` to indicate a 2D array and then provide a name for the array. To create the array add an `= new`, followed by the same type as before and `[num rows][num cols]`.

**▶ ActiveCode `arr2DEx1a`**（解答）

```java
public class Test1
{

    public static void main(String[] args)
    {
        int[][] table = new int[3][3];

        int count = 0;
        for (int row = 0; row < table.length; row++)
        {
            for (int col = 0; col < table[0].length; col++)
            {
                 table[row][col] = count;
                 count++;
                 System.out.print(table[row][col] + " ");
              }
        }
    }
}
```

Replace the "ADD CODE HERE" below with the code to declare and initialize a two-dimensional String array called `students` with the names "Brice, Marvin, Anna" in the first row and "Kamal, Maria, Elissa" in the second. The finished code will print all the names in the array starting with all in the first row followed by all in the second row.

**▶ ActiveCode `arr2DEx2q`**（Coding Practice）

```java
public class Test1
{
    public static void main(String[] args)
    {
        // ADD CODE HERE //

        // Should print the values in students in order
        for (int row = 0; row < students.length; row++)
        {
            for (int col = 0; col < students[0].length; col++)
            {
                 System.out.print(students[row][col] + " ");
             }
        }
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
You can declare, create, and initialize a 3 by 3 two-dimensional String array on one line as shown below.  Declare the array with `type[][] name`.  Create and initialize an array with two rows and three columns
using `={ {item1, item2, item3}, {item4, item5, item6} };`.  Be sure to separate the items with commas.  Also separate the rows with a comma.

**▶ ActiveCode `arr2DEx2a`**（解答）

```java
public class Test1
{
    public static void main(String[] args)
    {
        // Can declare and initialize in one line
        String[][] students = { {"Brice", "Marvin", "Anna"},
                               {"Kamal", "Maria", "Elissa"} };

        for (int row = 0; row < students.length; row++)
        {
            for (int col = 0; col < students[0].length; col++)
            {
                 System.out.print(students[row][col] + " ");
             }
        }
    }
}
```

Print the values 47, 51, and 20 by accessing them in the  the given two-dimensional array.

**▶ ActiveCode `arr2DEx3q`**（Coding Practice）

```java
public class Test1
{
    public static void main(String[] args)
    {
        int[][] arr = { {47,3,12},{51,74,20} };

        // ADD CODE HERE //

    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Use `arr[row][col]` to get the value at a particular row and column.
Remember that the index for the first row is 0 and the index for the first column is also 0.

**▶ ActiveCode `arr2DEx3a`**（解答）

```java
public class Test1
{
    public static void main(String[] args)
    {
        int[][] arr = { {47,3,12},{51,74,20} };

        // Prints 47, 51, 20 in that order
        System.out.println(arr[0][0]);
        System.out.println(arr[1][0]);
        System.out.println(arr[1][2]);
    }
}
```

Print the values 8, 3, 87, and 34 by accessing them from the given two-dimensional array.

**▶ ActiveCode `arr2DEx4q`**（Coding Practice）

```java
public class Test1
{
    public static void main(String[] args)
    {
           int[][] arr = { {10,39,8},{3},{35,87},{22},{34} };

           // ADD CODE HERE //

    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Use `arr[row][col]` to get the value at a particular row and column.
Remember that the index for the first row is 0 and the index for the first column is also 0.

**▶ ActiveCode `arr2DEx4a`**（解答）

```java
public class Test1
{
    public static void main(String[] args)
    {
           int[][] arr = { {10,39,8},{3},{35,87},{22},{34} };

           // Prints 8, 3, 87, and 34 in order
           System.out.println(arr[0][2]);
           System.out.println(arr[1][0]);
           System.out.println(arr[2][1]);
           System.out.println(arr[4][0]);

    }
}
```

Print the number of rows in the given two-dimensional array, or the length of the outer array. Then print the number of columns, or the length of each inner array.

**Ex.** The array { {"hello","there","world"},{"how","are","you"} } should print:

Rows: 2

Columns: 3

**▶ ActiveCode `arr2DEx5q`**（Coding Practice）

```java
public class Test1 {

    public static void main(String[] args)
    {
        String[][] arr = { {"hello","there","world"},
                          {"how","are","you"} };

        System.out.println("Rows:");
        // ADD CODE TO PRINT NUMBER OF ROWS HERE //

        System.out.println("Columns:");
        // ADD CODE TO PRINT NUMBER OF COLUMNS HERE //

    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**

To get the number of rows, or the length of the outer array, use `arrayName.length` .
To get the number of columns, or the length of an inner array, use `arrayName[0].length`.

**▶ ActiveCode `arr2DEx5a`**（解答）

```java
public class Test1 {
    public static void main(String[] args)
    {
        String[][] arr = { {"hello","there","world"},
                          {"how","are","you"} };

        System.out.println("Rows:" + arr.length);
        System.out.println();
        System.out.println("Columns:" + arr[0].length);
    }
}
```

Loop through the given two-dimensional array, printing out the values in the first row followed by those in the second row and so on.

**▶ ActiveCode `arr2DEx6q`**（Coding Practice）

```java
public class Test1
{
    public static void main(String[] args)
    {
        String[][] arr = { {"Hey ", "there! "},{"I ", "hope "},
                          {"you ", "are "}, {"doing ", "well"} };

        // ADD CODE HERE //

    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Create a loop that iterates through all of the outer arrays, or the rows using `arrayName.length`.
Then iterate through the inner arrays, or columns, using `arrayName[0].length`.

**▶ ActiveCode `arr2DEx6a`**（解答）

```java
public class Test1
{
    public static void main(String[] args)
    {
        String[][] arr = { {"Hey ", "there! "},{"I ", "hope "},
                          {"you ", "are "}, {"doing ", "well"} };

        for (int row = 0; row < arr.length; row++)
        {
            for (int col = 0; col < arr[0].length; col++)
            {
                System.out.println(arr[row][col]);
            }
        }
    }
}
```

Declare and create a two-dimensional array of strings named `colors`.  Put the colors ("red", "yellow", "blue") in the first row, and the colors ("orange", "green", "purple") in the second row. Then print every value in the array.

**▶ ActiveCode `arr2DEx7q`**（Coding Practice）

```java
public class Test1
{
    public static void main(String[] args)
    {
        // ADD CODE HERE //
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Declare and initialize the array in one statement as shown below.  Loop through the rows and columns and print each value.

**▶ ActiveCode `arr2DEx7a`**（解答）

```java
public class Test1
{
    public static void main(String[] args)
    {
        String[][] colors = { {"red","yellow","blue"},
                             {"orange","green","purple"} };

        for (int row = 0; row < colors.length; row++)
        {
            for (int col = 0; col < colors[0].length; col++)
            {
                System.out.println(colors[row][col]);
            }
        }
    }
}
```

Replace the "ADD CODE HERE" below with the code to count and print the number of 7's that are in the 2d array. It should print 2.

**▶ ActiveCode `arr2DEx8q`**（Coding Practice）

```java
public class Test1
{

    public static void main(String[] args)
    {
        int[][] array = { {4,7,8},{8,8,7} };

        //ADD CODE HERE

    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Use a nested for loop to loop through all the elements in a 2d array.  Initialize a count variable to zero before the loop, and every time there is a 7 at the current row and column, increment the count variable by 1.

**▶ ActiveCode `arr2DEx8a`**（解答）

```java
public class Test1
{

    public static void main(String[] args)
    {
        int[][] array = { {4,7,8},{8,8,7} };

        int count = 0;

        for (int row = 0; row < array.length; row++)
        {
            for (int col = 0; col < array[0].length; col++)
            {
                if (array[row][col]==7)
                    count++;
            }

        }

        System.out.println(count);
    }
}
```

Replace the "ADD CODE HERE" below with the code to print out the sum of the numbers in the second row of the "table" array.  It should print 18.

**▶ ActiveCode `arr2DEx9q`**（Coding Practice）

```java
public class Test1
{

    public static void main(String[] args)
    {
        int[][] table = { {1,4,9},{11,4,3},{2,2,3} };

        //ADD CODE HERE

    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Use a loop to find the sum of all of the values in the second row. Since we are only looping through one row, we do not need a nested for loop. Initialize the sum to 0 and then loop through each element in the second row and add it to the sum.

**▶ ActiveCode `arr2DEx9a`**（解答）

```java
public class Test1
{

    public static void main(String[] args)
    {
         int[][] table = { {1,4,9},{11,4,3},{2,2,3} };
         int sum = 0;

         for (int col = 0; col < table[0].length; col++)
         {
             sum += table[1][col];
         }

         System.out.println("The sum is: "+sum);
    }
}
```

Replace the "ADD CODE HERE" below with the code to find the sum of the values on the diagonal from [0][0] to [num rows - 1][num rows - 1] Print the sum.  It should print 5.

**▶ ActiveCode `arr2DEx10q`**（Coding Practice）

```java
public class Test1
{

    public static void main(String[] args)
    {
        int[][] array = { {1,2,3},{-1,-2,-3},{4,5,6} };

        //ADD CODE HERE

    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Create a variable to hold the total and loop through the rows in the array.  Each time through the loop add the value at [row][row] to the total.  Print the total.

**▶ ActiveCode `arr2DEx10a`**（解答）

```java
public class Test1
{

    public static void main(String[] args)
    {
        int[][] array = { {1,2,3},{-1,-2,-3},{4,5,6} };
        int total = 0;

        for (int row = 0; row < array.length; row++)
        {
            total += array[row][row];

        }

        System.out.println("The sum of the diagonal is: "+ total);

    }
}
```

Replace the “ADD CODE HERE” below with the code to declare and create a two-dimensional array of integers `numbers` with the numbers (1,2,3) in the first row, and the numbers (4,5,6) in the second row. Then loop through the two-dimensional array, printing out the values in the first row followed by those in the second row.

**▶ ActiveCode `arr2DEx11q`**（Coding Practice）

```java
public class Test1
{
    public static void main(String[] args)
    {
        // ADD CODE HERE //
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Declare and initialize the array in one statement as shown below. Loop through the rows and columns and print each value.

**▶ ActiveCode `arr2DEx11a`**（解答）

```java
public class Test1
{
    public static void main(String[] args)
    {
        int[][] arr = { {1,2,3}, {4,5,6} };

        for (int row = 0; row < arr.length; row++)
        {
            for (int col = 0; col < arr[0].length; col++)
            {
                System.out.println(arr[row][col]);
            }
        }
    }
}
```

Replace the “ADD CODE HERE” below with the code to declare and create a two-dimensional array of integers `numbers` with the numbers (1,2,3) in the first row, the numbers (4,5,6) in the second row, and the numbers (7,8,9) in the third row. Then loop through the two-dimensional array, printing out the values in the first row followed by those in the second row and so on.

**▶ ActiveCode `arr2DEx12q`**（Coding Practice）

```java
public class Test1
{
    public static void main(String[] args)
    {
        // ADD CODE HERE //
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Declare and initialize the array in one statement as shown below. Loop through the rows and columns and print each value.

**▶ ActiveCode `arr2DEx12a`**（解答）

```java
public class Test1
{
    public static void main(String[] args)
    {
        int[][] arr = { {1,2,3}, {4,5,6}, {7,8,9} };
        for (int row = 0; row < arr.length; row++)
        {
            for (int col = 0; col < arr[1].length; col++)
            {
                System.out.println(arr[row][col]);
            }
        }
    }
}
```

Given the following array, replace the “ADD CODE HERE” below with the code to replace the word "purple" with "yellow".

**▶ ActiveCode `arr2DEx13q`**（Coding Practice）

```java
public class Test1
{
    public static void main(String[] args)
    {
        String[][] arr = { {"red","orange", "purple"}, {"green","blue", "indigo"} };

        // ADD CODE HERE //

        for (int row = 0; row < arr.length; row++)
        {
            for (int col = 0; col < arr[1].length; col++)
            {
                System.out.println(arr[row][col]);
            }
        }
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Use arr[row][col] = value; to set the value at a particular row and column.  Remember the index of the first row is 0 and the index of the first column is also 0.

**▶ ActiveCode `arr2DEx13a`**（解答）

```java
public class Test1
{
    public static void main(String[] args)
    {
        String[][] arr = { {"red","orange", "purple"}, {"green","blue", "indigo"} };

        arr[0][2] = "yellow";

        for (int row = 0; row < arr.length; row++)
        {
            for (int col = 0; col < arr[1].length; col++)
            {
                System.out.println(arr[row][col]);
            }
        }
    }
}
```

---

<!-- source: Unit9-2DArray/Exercises.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/Exercises.html)

## Multiple Choice Exercises

### Easier Multiple Choice Questions

**❓ 選擇題 `q9_6_1`**

How many columns does `a` have if it is created as follows `int[][] a = { {2, 4, 6, 8}, {1, 2, 3, 4}};`?

- 　 (a) 2  — *The size of outer array is the number of rows.  Remember that two-dimensional arrays are actually an array of arrays in Java.*
- ✔ (b) 4  — *The size of the inner array is the number of columns.*
- 　 (c) 8  — *This is the total number of items in the array.*

You can see how the array looks by clicking on the following [Ex-9-7-1](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=public+class+ClassNameHere+%7B%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++%0A++++++int%5B%5D%5B%5D+a+%3D+%7B%7B2,+4,+6,+8%7D,+%7B1,+2,+3,+4%7D%7D%3B%0A++++++System.out.println(a%5B0%5D%5B0%5D)%3B%0A++++++System.out.println(a%5B0%5D%5B1%5D)%3B%0A++++++System.out.println(a%5B0%5D%5B2%5D)%3B%0A++++++System.out.println(a%5B0%5D%5B3%5D)%3B%0A++++++System.out.println(a%5B1%5D%5B0%5D)%3B%0A++++++System.out.println(a%5B1%5D%5B1%5D)%3B%0A++++++System.out.println(a%5B1%5D%5B2%5D)%3B%0A++++++System.out.println(a%5B1%5D%5B3%5D)%3B%0A++++++%0A++++++%0A+++%7D%0A%7D&mode=display&curInstr=0).

**❓ 選擇題 `q9_6_2`**

Which of the following statements assigns the letter S to the third row and first column of a two-dimensional array named `strGrid` (assuming row-major order).

- 　 (a) `strGrid[0][2] = "S";`  — *The code `letterGrid[0][2] = "S";` actually sets the 1st row and 3rd column to hold a reference to the `String` object "S".*
- 　 (b) `strGrid[1][3] = "S";`  — *This would be true if row and column indicies started at 1 instead of 0 and if this was in column major order. *
- 　 (c) `strGrid[3][1] = "S";`  — *This would be true if row and column indicies started at 1 instead of 0.  *
- ✔ (d) `strGrid[2][0] = "S";`   — *In row-major order the row is specified first followed by the column.  Row and column indicies start with 0.  So `letterGrid[2][0]` is the 3rd row and 1st column. *
- 　 (e) `strGrid[0][0] = "S";`  — *This would set the element at the first row and column.   *

**❓ 選擇題 `q9_6_3`**

How would you get the value 6 out of the following array `int[][] a = { {2, 4, 6, 8}, {1, 2, 3, 4}};`?

- 　 (a) a[0][3]  — *This would be true if the row index started at 0, but the column index started at 1.*
- 　 (b) a[1][3]  — *Both the row and column indicies start with 0.  *
- ✔ (c) a[0][2]  — *The value 6 is at row 0 and column 2.  *
- 　 (d) a[2][0]  — *The row index is specified first, then the column index.*
- 　 (e) a[3][1]  — *The row index is specified first and the indicies start at 0.  *

### Medium Multiple Choice Questions

**❓ 選擇題 `q9_6_4`**

Given the following code segment, what is the value of sum after this code executes?

```java
int[][] matrix = { {1,1,2,2},{1,2,2,4},{1,2,3,4},{1,4,1,2}};

int sum = 0;
int col = matrix[0].length - 2;
for (int row = 0; row < 4; row++)
{
   sum = sum + matrix[row][col];
}
```

- 　 (a) 4  — *This would be correct if the variable col was 0 because then it would add 1 + 1 + 1 + 1 which is 4.   *
- ✔ (b) 8  — *Since col is matrix[0].length - 2 it is 4 - 2 which is 2.  This code will loop through all the rows and add all the numbers in the third column (index is 2) which is 2  + 2 + 3 + 1 which is 8.*
- 　 (c) 9  — *This would be correct if the variable col was 1 because then it would add 1 + 2 + 2 + 4 which is 9.  *
- 　 (d) 12  — *This would be correct if the variable col was 3 becuase then it would add 2 + 4 + 4+ 2 which is 12. *
- 　 (e) 10  — *This would be true if we were adding the values in the 3rd row (row = 2) instead of the 3rd column.  This would be 1 + 2 + 3 + 4 which is 10.   *

You can step through this code using the following link [Example-9-8-1](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=public+class+ClassNameHere+%7B%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++%0A++++++int%5B%5D%5B%5D+matrix+%3D+%7B%7B1,1,2,2%7D,%7B1,2,2,4%7D,%7B1,2,3,4%7D,%7B1,4,1,2%7D%7D%3B%0A%0A++++++int+sum+%3D+0%3B%0A++++++int+col+%3D+matrix%5B0%5D.length+-+2%3B%0A++++++for+(int+row+%3D+0%3B+row+%3C+4%3B+row%2B%2B)%0A++++++%7B%0A+++++++++sum+%3D+sum+%2B+matrix%5Brow%5D%5Bcol%5D%3B%0A++++++%7D%0A++++++System.out.println(sum)%3B%0A++++++%0A+++%7D%0A%7D&mode=display&curInstr=2).

**❓ 選擇題 `q9_6_5`**

What are the contents of `mat` after the following code segment has been executed?

```java
int [][] mat = new int [4][3];
for (int row = 0; row < mat.length; row++) {
   for (int col = 0; col < mat[0].length; col++) {
      if (row < col)
         mat[row][col] = 1;
      else if (row == col)
         mat[row][col] = 2;
      else
         mat[row][col] = 3; } }
```

- 　 (a) { {2 3 3}, {1 2 3}, {1 1 2}, {1 1 1}}   — *This woud be true if the code put a 3 in the array when the row index is less than the column index and a 2 in the array when the row and column index are the same, and a 1 in the array when the row index is greater than the column index. *
- ✔ (b) { {2 1 1}, {3 2 1}, {3 3 2}, {3 3 3}}   — *This code will put a 1 in the array when the row index is less than the column index and a 2 in the array when the row and column index are the same, and a 3 in the array when the row index is greater than the column index. *
- 　 (c) { {2 1 1 1}, {3 2 1 1}, {3 3 2 1}}   — *This code creates a 2D array with 4 rows and 3 columns so this can't be right.  *
- 　 (d) { {2 3 3 3}, {1 2 3 3}, {1 1 2 3}}   — *This code creates a 2D array with 4 rows and 3 columns so this can't be right.  *
- 　 (e) { {1 1 1 1}, {2 2 2 2}, {3 3 3 3}}   — *This code creates a 2D array with 4 rows and 3 columns so this can't be right.    *

You can step through this code using the following link [Example-9-8-2](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=public+class+ClassNameHere+%7B%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++%0A++++++int+%5B%5D%5B%5D+mat+%3D+new+int+%5B4%5D%5B3%5D%3B%0A++++++for+(int+row+%3D+0%3B+row+%3C+mat.length%3B+row%2B%2B)+%7B+%0A+++++++++for+(int+col+%3D+0%3B+col+%3C+mat%5B0%5D.length%3B+col%2B%2B)+%7B+%0A++++++++++++if+(row+%3C+col)+%0A+++++++++++++++mat%5Brow%5D%5Bcol%5D+%3D+1%3B%0A++++++++++++else+if+(row+%3D%3D+col)++++%0A+++++++++++++++mat%5Brow%5D%5Bcol%5D+%3D+2%3B+%0A++++++++++++else+%0A+++++++++++++++mat%5Brow%5D%5Bcol%5D+%3D+3%3B+%7D+%7D+%0A++++++%0A++++++%0A+++%7D%0A%7D&mode=display&curInstr=0).

**❓ 選擇題 `q9_6_6`**

Given the following code segment, what is the value of sum after this code executes?

```java
int[][] m = { {1,1,1,1},{1,2,3,4},{2,2,2,2},{2,4,6,8}};

int sum = 0;
for (int k = 0; k < m.length; k++) {
    sum = sum + m[m.length-1-k][1];
}
```

- 　 (a) 4  — *This would be correct if it was adding up all the values in the first row.  Does it?*
- 　 (b) 6  — *This would be correct if it was adding up all the values in column 0.  *
- ✔ (c) 9  — *This adds all the values in column 1 starting with the one in the last row (row 3).    *
- 　 (d) 10  — *This would be correct if it was adding up all the values in the second row.  *
- 　 (e) 20  — *This would be correct if it was adding up all the values in the last row.    *

You can step through this code using the following link [Example-9-8-3](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=import+java.util.*%3B%0Apublic+class+Test+%7B%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A+++++int%5B%5D%5B%5D+m+%3D+%7B%7B1,1,1,1%7D,%7B1,2,3,4%7D,%7B2,2,2,2%7D,%7B2,4,6,8%7D%7D%3B%0A%0A+++++int+sum+%3D+0%3B%0A+++++for+(int+k+%3D+0%3B+k+%3C+m.length%3B+k%2B%2B)+%7B%0A+++++++++sum+%3D+sum+%2B+m%5Bm.length-1-k%5D%5B1%5D%3B%0A+++++%7D%0A+++++System.out.println(sum)%3B%0A+++%7D%0A%7D&mode=display&curInstr=0).

### Hard Multiple Choice Questions

**❓ 選擇題 `q9_6_7`**

What are the contents of `arr` after the following code has been executed?

```java
int[][] arr = { {3,2,1},{1,2,3}};
int value = 0;
for (int row = 1; row < arr.length; row++) {
   for (int col = 1; col < arr[0].length; col++) {
      if (arr[row][col] % 2 == 1)
      {
          arr[row][col] = arr[row][col] + 1;
      }
      if (arr[row][col] % 2 == 0)
      {
          arr[row][col] = arr[row][col] * 2;
      }
   }
}
```

- 　 (a) { {6, 4, 2}, {2, 4, 6}}  — *Check the starting values on the nested loops.*
- 　 (b) { {3, 2, 1}, {1, 4, 6}}  — *Notice that there are two if's, not an if and else.*
- ✔ (c) { {3, 2, 1}, {1, 4, 8}}  — *The first if will change an odd number to an even.  The second if will also execute after an odd number has been made even.  Both loops start at index 1 so this only changes the items in the second row and second and third column.   *
- 　 (d) { {4, 4, 2}, {2, 4, 4}}  — *Both if's will execute.  Also, check the bounds on the nested loop. *
- 　 (e) { {3, 2, 1}, {2, 4, 4}}  — *Both if's will execute.  Check the bounds on the inner loop.  When does it stop?    *

To step through this code in the Java Visualizer click on the following link: [Hard 1](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=public+class+ClassNameHere+%7B%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++int%5B%5D%5B%5D+arr+%3D+%7B%7B3,2,1%7D,%7B1,2,3%7D%7D%3B%0A++++++for+(int+row+%3D+1%3B+row+%3C+arr.length%3B+row%2B%2B)+%7B%0A+++++++++for+(int+col+%3D+1%3B+col+%3C+arr%5B0%5D.length%3B+col%2B%2B)+%7B%0A++++++++++++if+(arr%5Brow%5D%5Bcol%5D+%25+2+%3D%3D+1)+%0A++++++++++++%7B%0A+++++++++++++++arr%5Brow%5D%5Bcol%5D+%3D+arr%5Brow%5D%5Bcol%5D+%2B+1%3B%0A++++++++++++%7D%0A++++++++++++if+(arr%5Brow%5D%5Bcol%5D+%25+2+%3D%3D+0)+%0A++++++++++++%7B%0A+++++++++++++++arr%5Brow%5D%5Bcol%5D+%3D+arr%5Brow%5D%5Bcol%5D+*+2%3B%0A++++++++++++%7D%0A+++++++++%7D%0A++++++%7D%0A++++++%0A+++%7D%0A%7D&mode=display&curInstr=0).

**❓ 選擇題 `q9_6_8`**

A two-dimensional array, `imagePixels`, holds the brightness values for the pixels in an image. The brightness can range from 0 to 255. What does the following method compute?

```java
public int findMax(int[][] imagePixels) {
   int r, c;
   int i, iMax = 0;

   for (r = 0; r < imagePixels.length; r++) {
      for (c = 0; c < imagePixels[0].length; c++) {
         i = imagePixels[r][c];
         if (i > iMax)
            iMax = i;
       }
    }
    return iMax;
 }
```

- ✔ (a) The maximum brightness value for all pixels in imagePixel  — *The method works by scanning all the pixels in imagePixels and comparing them to the current iMax value. If the current is greater, it replaces iMax and becomes the new maximum brightness. This is the value that is returned.*
- 　 (b) The column with the greatest brightness sum  — *This could be accomplished by adding the brightness in the second loop and comparing the sum to iMax after the second loop finishes and before the first loop starts again.*
- 　 (c) The most frequent brightness value in imagePixels  — *To do this you would need a third loop and an array, 256 in size. In the second loop you would track how many pixels of a certain brightness had occurred using, countBright[i]++, and then in the third loop find the item in countBright with the highest value.*
- 　 (d) The row with the greatest brightness sum  — *Firstly, you would need to traverse the 2D array in the opposite order, going through the rows instead of the columns. Then, you would sum each row's brightness in the second loop and compare it to the max in the first loop.*
- 　 (e) The sum of the total brightness of imagePixels  — *This would be accomplished by instead of having an if statement to track the currentmax, simply using, sum += imagePixels[r][c];*

---

<!-- source: Unit9-2DArray/topic-9-7-lesson-workspace.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/topic-9-7-lesson-workspace.html)

## Lesson Workspace

**▶ ActiveCode `code9_7_1`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code9_7_2`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code9_7_3`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code9_7_4`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code9_7_5`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code9_7_6`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code9_7_7`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code9_7_8`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code9_7_9`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code9_7_10`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```
