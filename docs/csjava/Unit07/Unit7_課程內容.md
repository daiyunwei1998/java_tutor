# Unit7-Arrays：課程內容（本書正式章節，依目錄順序）

來源：RunestoneInteractive/csjava（Runestone CSJava 的原始檔），自動轉成 Markdown。互動元件（程式、選擇題、Parsons、填空）都保留了題目與答案。

---

<!-- source: Unit7-Arrays/topic-7-1-array-basics.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/topic-7-1-array-basics.html)

## Array Creation and Access

To keep track of 10 exam scores, we could declare 10 separate variables:  int score1, score2, score3, … , score10;
But what if we had 100 exam scores? That would be a lot of variables! Most programming languages have a simple **data structure** for a collection of related data that makes this easier. In App Inventor, this is called a list. In Java and many programming languages, this is called an **array**.

An **array** is a block of memory that stores a collection of data items (**elements**) of the same type under one name. Arrays are useful whenever you have many elements of data of the same type that you want to keep track of, but you don't need to name each one. Instead you use the array name and a number (called an **index**) for the position of an item in the array. You can make arrays of ints, doubles, Strings, and even classes that you have written like Students.

Here's a fun video that introduces the concept of an array and gives an example.

▶ 影片：https://www.youtube.com/watch?v=G7aF-OuLfl4

An array is like a row of small lockers, except that you can't cram lots of stuff into it. You can only store one value at each locker.

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/rowLockers.jpg)
*Figure 1: A row of lockers*

You can store a value in an array using an **index** (location in the array). An array index is like a locker number.  It helps you find a particular place to store your stuff and retrieve stuff.    You can get or store a value from or to an array using an index.

Arrays and lists in most programming languages start counting elements from the number 0,
so the first element in an array is at index 0.
This is similar to how Strings are indexed in Java -- the first character is at index 0.

### Declaring and Creating an Array

When we declare a variable, we specify its type and then the variable name.  To make a variable into an array, we put square brackets after the data type. This data type will be for all the elements in the array.

```java
// Declaration for a single int variable
int score;
// Declaration for an array of ints
int[] scores;
```

The declarations do not create the array.  Arrays are **objects** in Java, so any variable that declares an array holds a reference to an object.  If the array hasn't been created yet and you try to print the value of the variable, it will print **null** (meaning it doesn't reference any object yet).

To actually create an array after declaring the variable, use the **new** keyword with the type and the size of the array (the number of elements it can hold). This will actually create the array in memory.  You can do the declaration and the creation all in one step, see the String array names below. The size of an array is set at the time of creation and cannot be changed after that.

```java
//declare an array variable
int[] highScores;
// create the array
highScores = new int[5];
// declare and create array in 1 step!
String[] names = new String[5];
```

 **Check Your Understanding**

**❓ 選擇題 `q7_1_1`**

Which of the following creates an array of 10 doubles called prices?

- 　 (a) int[] prices = new int[10];  — *We need double for money amounts in prices.*
- ✔ (b) double[] prices = new double[10];  — *Yes correct!*
- 　 (c) double[] prices;  — *This declares the array but does not create it with new.*
- 　 (d) double[10] prices = new double[];  — *This is not the correct syntax.*

 **Coding Exercise**

**▶ ActiveCode `code7_1_1`**（課文內練習，有自動測試）

In the following code, add another array declaration that creates an array of 5 doubles called prices and another array of 5 Strings called names and corresponding System.out.println commands.
```java
public class Test1
{
   public static void main(String[] args)
   {
     // Array example
     int[] highScores = new int[10];
     // Add an array of 5 doubles called prices.

     // Add an array of 5 Strings called names.

     System.out.println("Array highScores declared with size " + highScores.length);
     // Print out the length of the new arrays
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
         super("Test1");
     }

     @Test
     public void testDouble() throws IOException
     {
         String target = "new double[5];";
         boolean passed = checkCodeContains(target);
         assertTrue(passed);
     }

     @Test
     public void testString() throws IOException
     {
         String target = "new String[5];";
         boolean passed = checkCodeContains(target);
         assertTrue(passed);
     }
 }
```

</details>

> **Note**
> Array elements are initialized to default values like the following.
>
> - 0 for elements of type `int`
> - 0.0 for elements of type `double`
> - false for elements of type `boolean`
> - null for elements of type `String`

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/arrayIndicies.png)
*Figure 3: Two 5 element arrays with their values set to the default values for integer and object arrays.*

### Initializer Lists

Another way to create an array is to use an **initializer list**. You can initialize (set) the values in the array to a list of values in curly brackets { } when you create it, like below.  In this case you don't specify the size of the array, it will be determined from the number of values that you specify.

```java
int[ ] highScores = {99,98,98,88,68};
String[ ] names = {"Jamal", "Emily", "Destiny", "Mateo", "Sofia"};
```

When you create an array of a **primitive type** (like `int`) with initial values specified, space is allocated for the specified number of items of that type and the values in the array are set to the specified values.  When you create an array of an **object type** (like `String`) with initial values, space is set aside for that number of object references.  The objects are created and the object references set so that the objects can be found.

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/intAndStringArrays.png)
*Figure 4: A primitive array and an object array*

Arrays know their length (how many elements they can store).  It is a public read-only instance variable so you can use **dot-notation** to access the instance variable (`arrayName.length`).  **Dot-notation** is using variable name followed by a `.` and then the instance variable (property) name or a method name. Try the following.

 **Coding Exercise**

**▶ ActiveCode `code7_1_2`**（課文內練習，有自動測試）

Try running the code below to see the length. Try adding another value to the highScores initializer list and run again to see the length value change.
```java
public class Test2
{
   public static void main(String[] args)
   {
     int[ ] highScores = {99,98,98,88,68};
     System.out.println(highScores.length);
   }
}
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 6.1.2 - While Loop FindAndReplace lclw1
 import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("Test2");
     }

     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main").trim();
         String expect = "6";

         //boolean pass = !output.equals(expect.trim());

         boolean passed = getResults(expect, output, "Did you add another value?");
         assertTrue(passed);
     }

     @Test
     public void testChangedCode() {
         String origCode = "public class Test2 { public static void main (String [] args) { int [] highScores = {99,98,98,88,68}; System.out.println(highScores.length); } }";

         boolean changed = codeChanged(origCode);

         assertTrue(changed);

     }
 }
```

</details>

> **Note**
> Note that length is an instance variable and not a method, unlike the String `length()` method, so you don't add parentheses after length.  However, if you use parentheses after length during the exam, you won't lose any points. The length instance variable is declared as a `public final int`.  `public` means you can access it and `final` means the value can't change.

 **Check your understanding**

**❓ 選擇題 `q7_1_2`**

Which index is for the last element of an array called `highScores`?

- 　 (a) `highScores.length`  — *Remember that the first element in an array starts at index 0. If the length (the number of elements) of the array is 5, at what index would you find the last element?  *
- ✔ (b) `highScores.length - 1`  — *Since the first element in an array is at index 0 the last element is the length minus 1.*

### Access and Modify Array Values

To access the items in an array, we use an **indexed array variable** which is the array name and the
index inside of square bracket [ ]. Remember that an **index** is a number that indicates
the position of an item in a list, starting at 0.

An indexed variable like **arrayname[index]** can be used anywhere a regular variable can be used, for example to assign a new value or to get a value from the array like below.

```java
// assign a new value 99 to the first element in the array
highScores[0] = 99;
// print the first element of the array
System.out.println( highScores[0] );
```

> **Note**
> The first value in an array is stored at index 0 and the index of the last value is the length of the array minus one (since the first index is 0). Use arrayname[index] to access or modify array items.

 **Check your understanding**

**❓ 選擇題 `q7_1_3`**

At what index do you find the first element of an array?

- ✔ (a) 0  — *The index is really telling the computer how far the item is from the front of the array.  So the first element in an array is at index 0. *
- 　 (b) 1  — *While this matches with how we number some things, the first item in an array is at index 0.*

**✏️ 填空題 `q7_1_4`**
 Fill in the blank with code to access the cars array.

String[] cars = {"Honda", "Volvo", "BMW"};

// Access cars array to get Volvo

String v = blank;

- 答案（regex）`cars\[1\]`：Correct.

**✏️ 填空題 `q7_1_5`**
 Fill in the blank with code to access the cars array.  NOTE: The semicolon is provided for you after the box.

String[] cars = {"Honda", "Volvo", "BMW"};

// Set the first item of the cars array to be Toyota

blank  = "Toyota";

- 答案（regex）`cars\[0\]`：Correct.

**✏️ 點選題 `q7_1_6`**：Click on the value at index 2 in the following array.
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
+----+----+----+----+
| 4  | -2 |  8 | 7  |
+----+----+----+----+
```

Try out the following code which has an int array of highScores and names. Can you print out 3rd score in the array (remember that the first score is at index 0)? Can you change last score to 97 using an assignment statement in the code? Can you change the array so that it has 6 elements and add another score and print it out? What happens if you try to access an element that is not there, for example at index 7?

**▶ ActiveCode `code7_1_3`**（課文內練習）

```java
public class Test1
{
   public static void main(String[] args)
   {
     // declare and create arrays
     int[ ] highScores = new int[5];
     // Print initial highScore
     System.out.println(scores[0]);
     // put values in highScore using an indexed variable
     highScores[0] = 99;
     highScores[1] = 98;
     highScores[2] = 98;
     highScores[3] = 88;
     highScores[4] = 68;

     // Print first highScore at index 0
     System.out.println( highScores[0] );

   }
}
```

If you want to keep track of the top 5 highest scores in a game and the names of the people with those scores, you could use two **parallel arrays**.  One array could keep track of the scores and the other the names. You have to make sure you keep them in the same order so that the same index can be used to get correponding names and scores.

 **Coding Exercise**

**▶ ActiveCode `code7_1_4`**（課文內練習，有自動測試）

Try out the following code which has two parallel arrays, highScores and names. Can you print out Mateo's score? Can you change Sofia's score to 97 using an assignment statement in the code? Can you change the arrays so that they have 6 elements and add your name and score and print them out?
```java
public class Test1
{
   public static void main(String[] args)
   {
     // declare, create, initialize arrays
     int[ ] highScores = {99,98,98,88,68};
     String[ ] names = {"Jamal", "Emily", "Destiny", "Mateo", "Sofia"};

     // Print corresponding names and scores
     System.out.println(names[0] + " has a score of " + highScores[0]);
     System.out.println(names[1] + " has a score of " + highScores[1]);
   }
}
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 6.1.2 - While Loop FindAndReplace lclw1

 import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("Test1");
     }

     @Test
     public void test1() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "Jamal has a score of 99\nEmily has a score of 98";

         boolean passed = !output.equals(expect);

         passed = getResults(expect, output, "Did you change the main?", passed);
         assertTrue(passed);
     }

     @Test
     public void test2() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "Mateo has a score of 88";

         boolean passed = output.contains("Mateo");

         passed = getResults(expect, output, "Did you print out Mateo?", passed);
         assertTrue(passed);
     }
 }
```

</details>

What happens if you try to access an element that is not there? Try to access a highScore or name at index 7 above to see what happens. The index must be between 0 and the length of the array - 1 or it will give an error message called ArrayIndexOutOfBoundsException.

> **Note**
> Using an index value outside of 0 - (length-1) will result in an ArrayIndexOutOfBoundsException being thrown.

One powerful feature in the array **data abstraction** is that we can use variables for the index! As long as the variable holds an integer, we can use it as an index.

```java
// use a variable for the index
int index = 3;
System.out.println(  highScores[index] );
```

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/6-1-images/cow.jpg)

 **Coding Exercise**

Here's a fun String array of image filenames. The following code displays an online image using an HTML tag. (Note that this just works in this Active Code window which interprets HTML. In other Java IDEs you would need to use Java Swing graphics instead). Run the code and see that it displays images[0] which is "cow.jpg". The images array holds 5 images.

**▶ ActiveCode `code7_1_5`**（課文內練習）

Can you change the index variable's value so that it prints out the puppy image? Can you print out the reindeer? Try all of them! What indices did you need to use? Then try using a random number for the index instead. Remember that (int)(Math.random()*max) will return a number from 0 up to max. What's the maximum number it can be for this array?
```java
public class ImageEx
{
 public static void main(String[] args)
 {
     String[] images = {"cow.jpg", "kitten.jpg",
               "puppy.jpg", "pig.jpg", "reindeer.jpg"};

     // Change index to see different images in the array!
     // Can you have it pick out a random image?
     int index = 0;
     printHTMLimage( images[index] );
  }

  // This method will just work in Active Code which interprets html
  public static void printHTMLimage(String filename)
  {
     String baseURL = "https://raw.githubusercontent.com/bhoffman0/CSAwesome/master/_sources/Unit6-Arrays/6-1-images/";
     System.out.print("<img src=" + baseURL + filename + ">");
   }
 }
```

###  Programming Challenge : Countries Array

In this challenge, you will create a guide to different countries using arrays.

1. Use the Active Code window below to create 4 parallel arrays and intialize them using initialization lists that represent the data below. Remember that the order of these arrays has to match so that you can use the same index and get corresponding values out.

  - **Countries:** China, Egypt, France, Germany, India, Japan, Kenya, Mexico, United Kingdom, United States
  - **Capitals:** Beijing, Cairo, Paris, Berlin, New Delhi, Tokyo, Nairobi, Mexico City, London, Washington D.C.
  - **Languages:** Chinese, Arabic, French, German, Hindi, Japanese, Swahili, Spanish, English, English
  - **Filenames for map images:** China.jpg, Egypt.jpg, France.jpg, Germany.jpg, India.jpg, Japan.jpg, Kenya.jpg, Mexico.jpg, UK.jpg, US.jpg

2. Choose a random number using Math.random() and the **length** of one of the arrays and save it in a variable called index.

3. Print out the country name, its capital, and its language, and the map image for that country using the random index to access the corresponding item in each parallel array. For the images, the printHTMLimage method has been given to get the image URL online and print it out as an HTML image.

**▶ ActiveCode `code7_1_6`**（Programming Challenge，有自動測試）

```java
public class Countries
{
  public static void main(String[] args)
  {
     // 1. Declare 4 arrays and initialize them to the given values.
     // Countries: China, Egypt, France, Germany, India, Japan, Kenya, Mexico, United Kingdom, United States
     // Capitals: Beijing, Cairo, Paris, Berlin, New Delhi, Tokyo, Nairobi, Mexico City, London, Washington D.C.
     // Languages: Chinese, Arabic, French, German, Hindi, Japanese, Swahili, Spanish, English, English
     // Filenames for map images: China.jpg, Egypt.jpg, France.jpg, Germany.jpg, India.jpg, Japan.jpg, Kenya.jpg, Mexico.jpg, UK.jpg, US.jpg

     // 2. Pick a random number up to the length of one of the arrays and save in the variable index

     // 3. Print out the info in each array using the random index

     // Sample image printing - this will only work in Active Code
     // printHTMLimage( images[index] );

   }

   // This method will just work in Active Code which interprets html
   public static void printHTMLimage(String filename)
   {
     String baseURL = "https://raw.githubusercontent.com/bhoffman0/CSAwesome/master/_sources/Unit6-Arrays/6-1-images/";
     System.out.print("<img src=" + baseURL + filename + ">");
   }
  }
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 6.1 - challenge
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
   public RunestoneTests() {
       super("Countries");
   }

   @Test
   public void test1() throws IOException
   {
       String output = getMethodOutput("main");
       String expect = "Country Capital Language Image";

       int len = expect.split(" ").length;

       boolean passed = len == 4 && output.contains(".jpg");

       passed = getResults(expect, expect, "Did you print all the info?", passed);
       assertTrue(passed);
   }

   @Test
   public void test2() throws IOException
   {
       String output = getMethodOutput("main");
       String expect = "<img src";

       boolean passed = output.contains(expect);

       //passed = getResults(expect + "...", output, "Did you uncomment the image code?", passed);
       passed = getResults("image", "image", "Did you uncomment the image code?", passed);
       assertTrue(passed);
   }

   @Test
   public void test3() throws IOException
   {
       String[] lines = new String[10];

       for (int i = 0; i < lines.length; i++)
       {
           lines[i] = getMethodOutput("main");
       }

       int difft = 10;

       for (int i = 0; i < lines.length-1; i++) {
           if (lines[i].equals(lines[i+1])) {
               difft--;
           }
       }

       boolean passed = difft > 3;

       passed = getResults("> 3 Countries", difft + " countries", "Can pick a random different country > 3 times?", passed);
       assertTrue(passed);
   }

   @Test
   public void testArrays() throws IOException {
       //System.out.println(program);
       String program = getCode();

       int arrays = 0;
       int index = program.indexOf("String[]");
       while (index >= 0) {
           arrays++;
           index = program.indexOf("String[]", index + 7);
       }

       boolean passed = getResults("5 x String[]", arrays + " x String[]", "Did you declare 4 arrays?");
       assertTrue(passed);
   }
}
```

</details>

### Summary

- Arrays represent collections of related data all of the same data type.

- The size of an array is established at the time of creation and cannot be changed.

- Arrays can store either primitive data or object reference data.

- When an array is created using the keyword new, all of its elements are initialized with a specific value based on the type of elements:

  - Elements of type int are initialized to 0
  - Elements of type double are initialized to 0.0
  - Elements of type boolean are initialized to false
  - Elements of a reference type are initialized to the reference value null. No objects are automatically created.

- Initializer lists can be used to create and initialize arrays.

- Square brackets ([ ]) are used to access and modify an element in an array using an index. The indexed array variable, for example array[index], can be used anywhere a regular variable can be used, for example to get or assign values.

- The valid index values for an array are 0 through one less than the number of elements in the array, inclusive. Using an index value outside of this range will result in an ArrayIndexOutOfBoundsException being thrown.

---

<!-- source: Unit7-Arrays/topic-7-2-traversing-arrays.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/topic-7-2-traversing-arrays.html)

## Traversing Arrays with For Loops

### Index Variables

In the last lesson, we mentioned that you can use a variable for the index of an array.
You can even do math with that index and have an arithmetic expression inside the [], like below.

```java
// highScores array declaration
int[] highScores = { 10, 9, 8, 8};
// use a variable for the index
int index = 3;
// modify array value at index
highScores[index] = 11;
// print array value at index
System.out.println(  highScores[index] );
System.out.println(  highScores[index - 1] );
```

What does the code above print out? You can follow the code in this visualizer and look at the image depicting the array below.

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/arraywithindex.png)
*Figure 1: Array with index variable*

 **Coding Exercise**

**▶ ActiveCode `code7_2_1`**（課文內練習，有自動測試）

What do you think the following code will print out? First trace through it on paper keeping track of the array and the index variable. Then, run it to see if you were right. You can also follow it in the visualizer2 by clicking on the Show Code Lens button.
```java
public class Test1
{
   public static void main(String[] args)
   {
     String[ ] names = {"Jamal", "Emily", "Destiny", "Mateo", "Sofia"};

     int index = 1;
     System.out.println(names[index - 1]);
     index++;
     System.out.println(names[index]);
     System.out.println(names[index/2]);
     names[index] = "Rafi";
     index--;
     System.out.println(names[index+1]);
   }
}
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 6.2

 import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("Test1");
     }

     @Test
     public void test1() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "Jamal\nDestiny\nEmily\nRafi";

         boolean passed = getResults(expect, output, "Did you run the code?", true);
         assertTrue(passed);
     }
 }
```

</details>

### For Loop to Traverse Arrays

We can use iteration with a **for loop** to visit each element of an array.  This is called **traversing** the array. Just start the index at **0** and loop while the index is less than the **length** of the array. Note that the variable **i** (short for index) is often used in loops as the loop counter variable and is used here to access each element of an array with its index.

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/arrayForLoop.png)
*Figure 2: For Loop Traversing Array*

For example, here is a loop traversing the highScores array to print every score. Follow the code below in the visualizer3.

```java
int[] highScores = { 10, 9, 8, 11};
for (int i = 0; i < highScores.length; i++)
{
    System.out.println(  highScores[i] );
}
```

> **Note**
> Using a variable as the index is a powerful **data abstraction** feature because it allows us to use loops with arrays where the loop counter variable is the index of the array! This allows our code to generalize to work for the whole array.

 **Coding Exercise**

**▶ ActiveCode `code7_2_2`**（課文內練習，有自動測試）

What do you think the following code will print out? First trace through it on paper keeping track of the array and the index variable. Then, run it to see if you were right. Try the Code Lens button. Then, try adding your name and a friend's name to the array names and run the code again. Did the code work without changing the loop?
```java
public class Test2
{
   public static void main(String[] args)
   {
     String[ ] names = {"Jamal", "Emily", "Destiny", "Mateo", "Sofia"};

     for (int i = 0; i < names.length; i++)
     {
         System.out.println( names[i] );
     }
   }
}
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 6.2

 import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("Test2");
     }

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "Jamal\nEmily\nDestiny\nMateo\nSofia";

         boolean passed = output.contains(expect);
         passed = getResults(expect, output, "Did you run the code?", passed);
         assertTrue(passed);
     }

     @Test
     public void test2()
     {
         String output = getMethodOutput("main");
         String expect = "Jamal\nEmily\nDestiny\nMateo\nSofia\nYour name\nFriend's name";

         int len = output.split("\n").length;

         boolean passed = len >= 6;

         passed = getResults(expect, output, "Did you add two more names?", passed);
         assertTrue(passed);
     }
 }
```

</details>

The following code demonstrates a loop that changes the values in an array. In this code, the array is passed as an argument to the static methods in the class.  Arrays in Java are objects. The array variables are references to an address in memory. Since arrays can be very large, we do not want to copy them when we pass them into methods. When an array is passed as an argument to a method, the name of the array refers to its address in memory. Therefore, any changes to the array in the method will affect the original array. You can also try the code in the Java visualizer.

 **Coding Exercise**

**▶ ActiveCode `code7_2_3`**（課文內練習，有自動測試）

What does the following code print out? Trace through it keeping track of the array values and the output. Then run it to see if you're right. Notice that in this code, the array is passed as an argument to the methods. You can also try the code in the Java visualizer with the Code Lens button.
```java
public class ArrayLoop
{

  // What does this method do?
   public static void multAll(int[] values, int amt)
   {
     for (int i = 0; i < values.length; i++)
     {
       values[i] = values[i] * amt;
     }
   }

   // What does this method do?
   public static void printValues(int[] values)
   {
     for (int i = 0; i < values.length; i++)
     {
        System.out.println(  values[i] );
     }
   }

   public static void main(String[] args)
   {
     int[] numArray =  {2, 6, 7, 12, 5};
     multAll(numArray, 2);
     printValues(numArray);
   }
}
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 6.2

 import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("ArrayLoop");
     }

     @Test
     public void test1() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "4 12 14 24 10";

         boolean passed = getResults(expect, output, "Did you run the code?",true);
         assertTrue(passed);
     }
 }
```

</details>

> **Note**
> Arrays in Java are objects. When arrays are passed in as arguments to methods, any changes to the array in the method will affect the original array, since the array name is a reference value refering to the address of the array in memory.

 **Check Your Understanding**

**🧩 Mixed Up（Parsons）`q7_2_1`**

The following method has the correct code to subtract amt from all the values in the array **values**, but the code is mixed up.  Drag the blocks from the left into the correct order on the right. You will be told if any of the blocks are in the wrong order.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void subAll(int[] values, int amt)
{
     for (int i = 0;
        i < values.length;
        i++)
   {
      values[i] = values[i] - amt;
   } // end for loop
} // end method
```

### Looping From Back to Front

You don't have to loop through an array from the front to the back.  You can loop by starting at the back of the array and move toward the front during each time through the loop.  In the example below,  the method `getIndexOfLastElementSmallerThanTarget` returns the index of the last element in the array that is smaller than the given argument.  The **return** statement inside the loop stops the execution of the loop and the method and returns the index that is found immediately back to the main method. It returns -1 if there is no number in the array that is smaller than the given number.

 **Coding Exercise**

**▶ ActiveCode `code7_2_4`**（課文內練習，有自動測試）

What does the following code print out? Notice that the array and the target are passed in as arguments to the getIndexOfLastElementSmallerThanTarget method. Trace through it keeping track of the array values and the output. Then run it to see if you're right.  You can also try the code in the visualizerBF with the Code Lens button. Can you add another method that finds the index of the last element greater than the target instead of smaller than the target and have main print out a test of it? Call this method getIndexOfLastElementGreaterThanTarget and give it 2 arguments and a return value like the method below.
```java
public class ArrayFindSmallest
{

   /** @return index of the last number smaller than target */
   public static int getIndexOfLastElementSmallerThanTarget(int[ ] values, int target)
   {
      for (int index = values.length - 1; index >= 0; index--)
      {
         if (values[index] < target)
             return index;
      }
      return -1;
   }

   /** Add a method called getIndexOfLastElementGreaterThanTarget
       @param int array
       @param int target
       @return index of the last number greater than target
   */

   public static void main (String[] args)
   {
      int[] theArray = {-30, -5, 8, 23, 46};
      System.out.println("Last index of element smaller than 50: " + getIndexOfLastElementSmallerThanTarget(theArray, 50));
      System.out.println("Last index of element smaller than 30: " + getIndexOfLastElementSmallerThanTarget(theArray, 30));
      System.out.println("Last index of element smaller than 10: " + getIndexOfLastElementSmallerThanTarget(theArray, 10));
      System.out.println("Last index of element smaller than 0: " + getIndexOfLastElementSmallerThanTarget(theArray,0));
      System.out.println("Last index of element smaller than -20: " + getIndexOfLastElementSmallerThanTarget(theArray,-20));
      System.out.println("Last index of element smaller than -30: " + getIndexOfLastElementSmallerThanTarget(theArray,-30));
   }
}
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 6.2.3 - ArrayFindSmallest

 import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("ArrayFindSmallest");
     }

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "Last index of element smaller than ";

         boolean passed = output.contains(expect);
         output = output.substring(0, output.indexOf("\n"));
         passed = getResults("Last index of element smaller than 50: 4", output, "Ran getIndexOfLastElementSmallerThanTarget", passed);
         assertTrue(passed);
     }

     @Test
     public void test2()
     {
         int[] nums = {10, 50, 20, 30, 40, 20};
         Object[] args = {nums, 30};

         String output = getMethodOutput("getIndexOfLastElementGreaterThanTarget", args);
         String expect = "4";

         boolean passed = getResults(expect, output, "getIndexOfLastElementGreaterThanTarget({10, 50, 20, 30, 40, 20}, 30)");
         assertTrue(passed);
     }

     @Test
     public void test3()
     {
         int[] nums = {10, 50, 20, 30, 40, 20};
         Object[] args = {nums, 100};

         String output = getMethodOutput("getIndexOfLastElementGreaterThanTarget", args);
         String expect = "-1";

         boolean passed = getResults(expect, output, "getIndexOfLastElementGreaterThanTarget({10, 50, 20, 30, 40, 20}, 100)");
         assertTrue(passed);
     }
 }
```

</details>

 **Check Your Understanding**

**❓ 選擇題 `q7_2_2`**

Given the following code segment (which is identical to the method above) what will be returned
when you execute: getIndexOfLastElementSmallerThanTarget(values,-13);

```java
int[ ] values = {-20, -15, 2, 8, 16, 33};

public static int getIndexOfLastElementSmallerThanTarget(int[ ] values, int compare)
{
   for (int i = values.length - 1; i >=0; i--)
   {
      if (values[i] < compare)
         return i;
   }
   return -1; // to show none found
}
```

- 　 (a) -1  — *The method will only return -1 if no value in the array is less than the passed value.  *
- 　 (b) -15  — *The method returns the index of the first item in the array that is less than the value, not the value.*
- ✔ (c) 1  — *Since the method loops from the back towards the front -15 is the last value in the array that is less than -13 and it is at index 1. *
- 　 (d) You will get an out of bounds error.    — *No, the method correctly starts the index at values.length - 1 and continues as long as i is greater than or equal to 0.  *

**❓ 選擇題 `q7_2_3`**

Given the following code segment (which is identical to the method above) what will be returned
when you execute: getIndexOfLastElementSmallerThanTarget(values, 7);

```java
int[ ] values = {-20, -15, 2, 8, 16, 33};

public static int getIndexOfLastElementSmallerThanTarget(int[] values, int compare)
{
   for (int i = values.length; i >=0; i--)
   {
      if (values[i] < compare)
         return i;
   }
   return -1; // to show none found
}
```

- 　 (a) -1  — *The method will only return -1 if no value in the array is less than the passed value.  *
- 　 (b) 1  — *Check the starting index.   Is it correct?*
- 　 (c) 2  — *Check the starting index.   Is it correct?*
- ✔ (d) You will get an out of bounds error.    — *You can not start the index at the length of the array.  You must start at the length of the array minus one.  This is a common mistake.*

### Looping through Part of an Array

You don't have to loop through all of the elements of an array.  You can loop through just some of the elements of an array using a for loop.  The following code doubles the first five elements in an array.  Notice that it uses a complex conditional (`&&`) on line 14 to make sure that the loop doesn't go beyond the length of the array, because if you had an array that had less than 5 elements, you wouldn't want the code to try to double the 5th element which doesn't exist! Notice that in this code, the array is a private instance variable of the class ArrayWorker. It is created in the constructor and changed or accessed by the methods.

**▶ ActiveCode `code7_2_5`**（課文內練習，有自動測試）

What will the following code print out? Can you write a similar method called tripleFirstFour() that triples the first 4 elements of the array? Make sure you test it in main.
```java
public class ArrayWorker
{

   /** Doubles the first 5 elements of the array */
   public static void doubleFirstFive(int[] values)
   {
     // Notice: && i < 5
     for (int i = 0; i < values.length && i < 5; i++)
     {
       values[i] = values[i] * 2;
     }
   }

   /** Write a method called tripleFirstFour() that triples the first 4 elements of the array **/

   public static void printArray(int[] values)
   {
     for (int i = 0; i < values.length; i++)
      {
        System.out.println(  values[i] );
      }
   }

   public static void main(String[] args)
   {
     int[] numArray = {3, 8, -3, 2, 20, 5, 33, 1};
     doubleFirstFive(numArray);
     printArray(numArray);
   }
}
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 6.2.4 - ArrayWorker

 import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("ArrayWorker");

         int[] numArray = {0, 1, 2, 3, 4, 5};
         setDefaultValues(new Object[]{numArray});
     }

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "6 16 -6 4 40 5 33 1".replaceAll(" ", "\n");

         boolean passed = output.contains(expect);

         passed = getResults(expect, output, "Did you run the doubleFirstFiveMethod?", passed);
         assertTrue(passed);
     }

     @Test
     public void test2()
     {
         String output = getMethodOutput("tripleFirstFour");
         output = getMethodOutput("printArray");
         String expect = "0 3 6 9 4 5".replaceAll(" ", "\n");

         boolean passed = output.contains(expect);

         passed = getResults(expect, output, "Testing tripleFirstFour() method on array [0, 1, 2, 3, 4, 5]", passed);
         assertTrue(passed);
     }
 }
```

</details>

 **Coding Exercise**

You can even start in the middle and loop through the rest of the array.

**▶ ActiveCode `code7_2_6`**（課文內練習）

Does this work for arrays that have an even number of elements?  Does it work for arrays that have an odd number of elements?  Modify the main code below to test with both arrays with an even number of items and an odd number.
```java
public class ArrayWorker
{

   public static void doubleLastHalf(int[] values)
   {
     for (int i = values.length / 2; i < values.length; i++)
     {
       values[i] = values[i] * 2;
     }
   }

   public static void printArray(int[] values)
   {
      for (int i = 0; i < values.length; i++)
      {
        System.out.println(  values[i] );
      }
   }

   public static void main(String[] args)
   {
     int[] numArray = {3,8,-3, 2};
     doubleLastHalf(numArray);
     printArray(numArray);
   }
}
```

**❓ 選擇題 `q7_2_4`**

Given the following values of a and the method doubleLast what will the values of a be after you
execute: doubleLast(a)?

```java
int[ ] a = {-20, -15, 2, 8, 16, 33};

public static void doubleLast(int[] values)
{

   for (int i = values.length / 2; i < values.length; i++)
   {
      values[i] = values[i] * 2;
   }
}
```

- 　 (a) {-40, -30, 4, 16, 32, 66}  — *This would true if it looped through the whole array.  Does it?*
- 　 (b) {-40, -30, 4, 8, 16, 32}  — *This would be true if it looped from the beginning to the middle.  Does it?*
- ✔ (c) {-20, -15, 2, 16, 32, 66}  — *It loops from the middle to the end doubling each value. Since there are 6 elements it will start at index 3.  *
- 　 (d) {-20, -15, 2, 8, 16, 33}   — *This would be true if array elements didn't change, but they do.  *

### Parameter passing and arrays - pass by value

Wait a minute!  In Unit 5 we discussed Java parameter passing and pass by value,
in which the actual argument value is copied into the formal parameter variable.  We saw how
assigning a new value to a formal parameter variable inside the method does not alter the
value stored in the actual argument
variable used in the method call.

How come the **doubleFirstFive**, **doubleLastHalf**, and **doubleLast** methods in the last 3 programs
were able to modify the contents of an array that was passed into a method through a formal parameter?  It is because arrays are objects and the value that gets passed into
the method is a reference to the array, meaning a copy of the array's memory location.
Notice the methods do not reassign the formal parameter variable that references the array, but instead
use array indexing through the [] operator to assign values into one or more array cells.
When you use array indexing to assign a value within a method, you will be
assigning to the same array object that was used for the method call.

 **Check Your Understanding**

**❓ 選擇題 `q7_2_5`**

Given the following values of a and the method mystery what will the values of a be after you
execute: mystery(a)?

```java
int[] a = {-20, -15, 2, 8, 16, 33};

public static void mystery(int[] values)
{

   for (int i = 0; i < values.length/2; i+=2)
   {
      values[i] = values[i] * 2;
   }
}
```

- 　 (a) {-40, -30, 4, 16, 32, 66}  — *This would true if it looped through the whole array and doubled each.  Does it?*
- 　 (b) {-40, -30, 4, 8, 16, 33}  — *This would be true if it looped from the beginning to the middle and doubled each.  Does it?*
- 　 (c) {-20, -15, 2, 16, 32, 66}  — *This would be true if it looped from the middle to the end and doubled each.  Does it?  *
- ✔ (d) {-40, -15, 4, 8, 16, 33}  — *This loops from the beginning to the middle and doubles every other element (i+=2 is the same as i = i + 2). *
- 　 (e) {-40, -15, 4, 8, 32, 33}  — *This would be true if it looped through the whole array and doubled every other element.  Does it?*

**🧩 Mixed Up（Parsons）`q7_2_6`**

The following program has the correct code to reverse the elements in an array, a,  but the code is mixed up.  Drag the blocks from the left into the correct order on the right. You will be told if any of the blocks are in the wrong order.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void reverse(int[] a)
{
  int temp = 0;
  int half = a.length / 2;
  int max = a.length - 1;
  for (int i = 0; i < half; i++)
  {
     temp = a[i];
     a[i] = a[max - i];
     a[max - i] = temp;
  } // end for
} // end method
```

**🧩 Mixed Up（Parsons）`q7_2_7`**

The following program has the correct code to return the average of the first 3 items in the array a, but the code is mixed up.  Drag the blocks from the left into the correct order on the right. You will be told if any of the blocks are in the wrong order or are indented incorrectly.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static double avg3(int[] a)
{
  double total = 0;
  for (int i = 0; i < a.length && i < 3; i++)
  {
    total = total + a[i];
  } // end for
  return total / 3;
} // end method
```

### Common Errors When Looping Through an Array

When processing all array elements, be careful to start at the first index which is `0` and end at the last index. Usually loops are written so that the index starts at 0 and continues while the index is less than `arrayName.length` since (arrayName.length - 1) is the index for the last element in the array. Make sure you do not use <= instead of <! If the index is less than 0 or greater than (arrayName.length - 1), an **ArrayIndexOutOfBoundsException** will be  thrown.  **Off by one** errors, where you go off the array by 1 element, are easy to make when traversing an array which result in an **ArrayIndexOutOfBoundsException** being thrown.

 **Check Your Understanding**

**❓ 選擇題 `q7_2_8`**

Which of the following loop headers will cause an ArrayIndexOutOfBounds error while traversing the array scores?

- for (int i = 0; i < scores.length; i++)

  - This loop will traverse the complete array.

- for (int i = 1; i < scores.length; i++)

  - This loop will not cause an error even though it will not visit the element at index 0.

- for (int i = 0; i <= scores.length; i++)

  + The index cannot be equal to scores.length, since (scores.length - 1) is the index of the last element.

- for (int i = 0; scores.length > i; i++)

  - Although the ending condition looks strange, (scores.length > i) is equivalent to (i < scores.length).

- for (int i = scores.length - 1; i >= 0; i++)

  + This will cause an error because i++ will continue to increment the index past the end of the array. It should be replaced with i-- to avoid this error.

 **Coding Exercise**

**▶ ActiveCode `code7_2_7`**（課文內練習）

The following code has an ArrayIndexOutOfBoundsException. It has 2 common off-by-one errors in the loop. Can you fix it and make the loop print out all the scores?
```java
public class OffByone
{
   public static void main(String[] args)
   {
       int[] scores = { 10, 9, 8, 7};
       // Make this loop print out all the scores!
       for (int i = 1; i <= scores.length; i++)
       {
            System.out.println(  scores[i] );
       }
   }
 }
```

Be careful not to jump out of loop too early when you are looking for a value in an array.  The method below uses **return** statements to stop the execution of the method and return a value to the method that called this method.  However, you must be careful not to stop the loop too soon.

 **Coding Exercise**

**▶ ActiveCode `code7_2_8`**（課文內練習）

What is wrong with the code below?  The first time through the loop it will start with the
element at index 0 and check if the item at the array index equals the passed target string.
If they have the same characters in the same order it will return 0, otherwise it will return -1.
But, it has only processed one element of the array.  How would you fix the code to
work correctly (process all array elements before returning)?
```java
public class StringWorker
{

   public static int findString(String target, String[] arr)
   {
     String word = null;
     for (int index = 0; index < arr.length; index++)
     {
       word = arr[index];

       if (word.equals(target))
       {
         return index;
       }
       else
       {
         return -1;
       }
     }
     return -1;
   }

   public static void main(String[] args)
   {
     String[] arr = {"Hello", "Hey", "Good morning!"};
     System.out.println(findString("Hey", arr));
   }
}
```

**❓ 選擇題 `q7_2_9`**

Given the following code segment, which of the following will cause an infinite loop?  Assume that `temp` is an int variable initialized to be greater than zero and that `a` is an array of integers.

```java
for ( int k = 0; k < a.length; k++ )
{
   while ( a[ k ] < temp )
   {
      a[ k ] *= 2;
   }
}
```

- 　 (a) The values don't matter this will always cause an infinite loop.  — *An infinite loop will not always occur in this code segment.*
- ✔ (b) Whenever *a* includes a value that is less than or equal to zero.  — *When *a* contains a value that is less than or equal to zero then multiplying that value by 2 will never make the result larger than the *temp* value (which was set to some value > 0), so an infinite loop will occur.*
- 　 (c) Whenever *a* has values larger then *temp*.  — *Values larger then *temp* will not cause an infinite loop.*
- 　 (d) When all values in *a* are larger than *temp*.  — *Values larger then *temp* will not cause an infinite loop.*
- 　 (e) Whenever *a* includes a value equal to *temp*.  — *Values equal to *temp* will not cause the infinite loop.*

###  Programming Challenge : SpellChecker

Make sure you have done the last coding exercise above which will help you with this challenge.

The following Active Code uses a dictionary array of the most common 100 English words. We can use it as a spelling checker! For a more realistic application, you may want to use this repl.it code instead that has a huge dictionary of English words read in from a file and lets you do input with your spell checker. If you use repl, copy in the link for your repl in the Active Code window below to turn it in.

1. Write a print10() method that takes an array as a parameter and prints out the first 10 words of the array.
2. Write a spellcheck() method that takes a word and an array as parameters and returns true if the word is in the array. It should return false if it is not found. Test your code below by changing the word sent to the spellcheck() method in main. This algorithm is called a **linear search** where we step through the array one element at a time (here the dictionary one word at a time) looking for a certain element.
3. Optional Challenge: Write a method printStartsWith(String firstLetters, String[] dictionary) that prints out the words in the dictionary array that start with the characters in the word firstLetters. You could use the Java String startsWith() method here if you'd like to, or use indexOf() to see if the firstLetters is at index 0 of the string. This is not autograded.

**▶ ActiveCode `code7_2_9`**（Programming Challenge，有自動測試）

```java
public class SpellChecker
{

   /* 1. Write a print10() method that takes an array as a parameter and prints out the first
    * 10 words of the array.
    */

   /* 2. Write a spellcheck() method that takes a word and an array as
    * parameters  and returns true if the word is in the array.
    * Return false if it is not found.
    */

   public static void main(String[] args)
   {
     String[] dictionary = {"the","of","and","a","to","in","is","you","that","it","he","was","for","on","are","as","with","his","they","I","at","be","this","have","from","or","one","had","by","word","but","not","what","all","were","we","when","your","can","said","there","use","an","each","which","she","do","how","their","if","will","up","other","about","out","many","then","them","these","so","some","her","would","make","like","him","into","time","has","look","two","more","write","go","see","number","no","way","could","people","my","than","first","water","been","call","who","oil","its","now","find","long","down","day","did","get","come","made","may","cat","dog","cats","dogs"};

     /* Uncomment to test Part 1
     print10(dictionary);
     */

     /* Uncomment to test Part 2
     String word = "catz";
     if (spellcheck(word, dictionary) == true)
     {
         System.out.println(word + " is spelled correctly!");
      }
     else
     {
         System.out.println(word + " is misspelled!");
     }
     */

     // 3. optional and not autograded
     // printStartsWith("a", dictionary);
   }
}
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 6.2.5 - challenge-6-2-spell-checker

 import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("SpellChecker");
     }

     @Test
     public void testMain()
     {
         String output = getMethodOutput("main");
         String expect = "the of and a to in is you that it".replaceAll(" ", "\n") + "\ncatz is misspelled!";

         boolean passed = output.contains(expect);

         passed = getResults(expect, output, "Did you uncomment the main method?", passed);
         assertTrue(passed);
     }

     @Test
     public void test2()
     {
         String output = getMethodOutput("print10");
         String expect = "the of and a to in is you that it".replaceAll(" ", "\n");

         boolean passed = getResults(expect, output, "print10()");
         assertTrue(passed);
     }

     @Test
     public void test3()
     {
         Object[] args = {"dogz"};
         String output = getMethodOutput("spellcheck", args);
         String expect = "false";

         boolean passed = getResults(expect, output, "spellcheck(\"dogz\")");
         assertTrue(passed);
     }

     @Test
     public void test4()
     {
         Object[] args = {"dog"};
         String output = getMethodOutput("spellcheck", args);
         String expect = "true";

         boolean passed = getResults(expect, output, "spellcheck(\"dog\")");
         assertTrue(passed);
     }
 }
```

</details>

### Summary

- Iteration (loops) can be used to access all the elements in an array, **traversing the array**.

- Traversing an array with an indexed for loop or while loop requires elements to be accessed using their indices.

- Since the index for an array starts at 0 and end at the number of elements − 1, "off by one" errors are easy to make when traversing an array, resulting in an **ArrayIndexOutOfBoundsException** being thrown.

---

<!-- source: Unit7-Arrays/topic-7-3-arrays-with-foreach.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/topic-7-3-arrays-with-foreach.html)

## Enhanced For-Loop (For-Each) for Arrays

There is a special kind of loop that can be used with arrays  called an **enhanced for loop** or a **for each loop**. This loop is much easier to write because it does not involve an index variable or the use of the []. It just sets up a variable that is set to each value in the array successively.

To set up a for-each loop, use **for (type variable : arrayname)** where the type is the type for elements
in the array, and read it as "for each variable value in arrayname".

```java
for (type item: array)
{
     //statements using item;
}
```

See the examples below in Java that loop through an int and a String array. Notice the type of the loop variable is the type of the array.

```java
int[] highScores = { 10, 9, 8, 8};
String[] names = {"Jamal", "Emily", "Destiny", "Mateo"};
// for each loop: for each value in highScores
// for (type variable : arrayname)
for (int value : highScores)
{
    // Notice no index or [ ], just the variable value!
    System.out.println( value );
}
// for each loop with a String array to print each name
// the type for variable name is String!
for (String name : names)
{
    System.out.println(name);
}
```

Use the enhanced for each loop with arrays whenever you can, because it cuts down on errors. You can use it whenever you need to loop through all the elements of an array and don't need to know their index and don't need to change their values.  It starts with the first item in the array (the one at index 0) and continues through in order to the last item in the array. This type of loop can only be used with arrays and some other collections of items like ArrayLists which we will see in the next unit.

 **Coding Exercise**

**▶ ActiveCode `code7_3_1`**（課文內練習，有自動測試）

Try the following code. Notice the for each loop with an int array and a String array. Add another high score and another name to the arrays and run again.
```java
public class ForEachDemo
{
   public static void main(String[] args)
   {
     int[] highScores = { 10, 9, 8, 8};
     String[] names = {"Jamal", "Emily", "Destiny", "Mateo"};
     // for each loop with an int array
     for (int value : highScores)
     {
         System.out.println( value );
     }
     // for each loop with a String array
     for (String value : names)
     {
         System.out.println(value); // this time it's a name!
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
    public RunestoneTests() {
        super("ForEachDemo");
    }

    @Test
    public void test1()
    {
        String output = getMethodOutput("main");
        String expect1 = "10\n9\n8\n8";
        String expect2 = "Jamal\nEmily\nDestiny\nMateo";

        boolean passed = output.contains(expect1) && output.contains(expect2);

        passed = getResults(expect1 + " " + expect2, output, "Original main()", passed);
        assertTrue(passed);
    }

    @Test
    public void test2()
    {
        String output = getMethodOutput("main");
        String expect = "10 9 8 8 Jamal Emily Destiny Mateo".replaceAll(" ", "\n");

        boolean passed = !output.equals(expect) && output.length() > expect.length();

        passed = getResults(expect, output, "Added another high score and name", passed);
        assertTrue(passed);
    }
}
```

</details>

 **Coding Exercise**

**▶ ActiveCode `code7_3_2`**（課文內練習，有自動測試）

Rewrite the following for loop which prints out the even numbers in the array as an enhanced for-each loop. Make sure it works!
```java
public class EvenLoop
{
   public static void main(String[] args)
   {
     int[ ] values = {6, 2, 1, 7, 12, 5};
     // Rewrite this loop as a for each loop and run
     for (int i=0; i < values.length; i++)
     {
       if (values[i] % 2 == 0)
           System.out.println(values[i] + " is even!");
     }
   }
}
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 6.3.2 - EvenLoop

 import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("EvenLoop");
     }

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "6 is even!\n2 is even!\n12 is even!";

         boolean passed = getResults(expect, output, "main()");
         assertTrue(passed);
     }

     @Test
     public void test2()
     {
         boolean passed = checkCodeContains("for each loop", "for(int * : values)");
         assertTrue(passed);
     }
 }
```

</details>

### Foreach Loop Limitations

What if we had a loop that incremented all the elements in the array. Would that work with an enhanced for-each loop? Unfortunately not! Because only the variable in the loop changes, not the real array values. We would need an indexed loop to modify array elements. Try it in the Active Code below or in the visualizer by clicking the CodeLens button and step through the code to see why it doesn't work.

 **Coding Exercise**

**▶ ActiveCode `code7_3_3`**（課文內練習，有自動測試）

The for-each loop below cannot change the values in the array because only the loop variable value will change. Run it with the CodeLens button to see why this is. Then, change the loop to an indexed for loop to make it change the array values.
```java
public class IncrementLoop
{
   public static void main(String[] args)
   {
     int[ ] values = {6, 2, 1, 7, 12, 5};
     // Can this loop increment the values?
     for (int val : values)
     {
       val++;
       System.out.println("New val: " + val);
     }
     // Print out array to see if they really changed
     System.out.println("Array after the loop: ");
     for (int v : values)
     {
       System.out.print(v + " ");
     }
   }
}
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 6.3.3 - IncrementLoop

 import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("IncrementLoop");
     }

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "New val: 7\nNew val: 3\nNew val: 2\nNew val: 8\nNew val: 13\nNew val: 6\nArray after the loop:\n7 3 2 8 13 6";

         boolean passed = getResults(expect, output, "main()");
         assertTrue(passed);
     }

     @Test
     public void test2()
     {
         String target = "for (int * = #; * ? *.length; *~)";
         boolean passed = checkCodeContains("for loop", target);
         assertTrue(passed);

     }
 }
```

</details>

> **Note**
> Enhanced for each loops cannot be used in all situations. Only use for-each loops when you want to loop through **all** the values in an array without changing their values.
>
> - Do not use for each loops if you need the index.
> - Do not use for each loops if  you need to change the values in the array.
> - Do not use for each loops if you want to loop through only part of an array or in a different order.

 **Check Your Understanding**

**❓ 選擇題 `q7_3_1`**

What are some of the reasons you would use an enhanced for-each loop instead of a for loop?

```java
I: If you wish to access every element of an array.
II: If you wish to modify elements of the array.
III: If you wish to refer to elements through a variable name instead of an array index.
```

- 　 (a) Only I.  — *This style of loop does access every element of the array, but using a for-each loop also means the user can access elements through the variable name.*
- ✔ (b) I and III only.  — *Correct! For-each loops access all elements and enable users to use a variable name to refer to array elements, but do not allow users to modify elements directly.*
- 　 (c) II and III only.  — *For-each loops, as well as allowing users to refer to array elements, run through every element. For-each loops also do not allow users to modify elements directly.*
- 　 (d) All of the Above.  — *For-each loops access all of an array's elements and allow users to refer to elements through a variable, but do not allow users to modify elements directly.  *

**❓ 選擇題 `q7_3_2`**

What is the output of the following code segment?

```java
int[ ] numbers = {44, 33, 22, 11};
for (int num : numbers)
{
    num *= 2;
}
for (int num : numbers)
{
    System.out.print(num + " ");
}
```

- 44 33 22 11

  + The array is unchanged because the foreach loop cannot modify the array elements.

- 46 35 24 13

  - Remember that the foreach loop cannot modify the array elements, but it also uses multiplication, not addition.

- 88 66 44 22

  - Remember that the foreach loop cannot modify the array elements. Only the variable num will be doubled, not the original array values.

- The code will not compile.

  - This code will compile.

### Foreach Loop Algorithms

Here is an object-oriented example that has the array as a private instance variable in the class and provides a public method average that uses a for-each loop.  You can use the Java Visualizer or the Code Lens button to step through this code.

**▶ ActiveCode `code7_3_4`**（課文內練習，有自動測試）

Try the code below.
```java
public class ArrayWorker
{

   public static double getAverage(int[] values)
   {
     double total = 0;
     for (int val : values)
     {
       total  = total + val;
     }
     return total / values.length;
   }

   public static void main(String[] args)
   {
     int[] numArray =  {2, 6, 7, 12, 5};
     System.out.println(getAverage(numArray));
   }
}
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 6.3.3 - IncrementLoop

 import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("ArrayWorker");
     }

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "6.4";

         boolean passed = getResults(expect, output, "main()", true);
         assertTrue(passed);
     }
 }
```

</details>

 **Check Your Understanding**

**🧩 Mixed Up（Parsons）`q7_3_3`**

The following method has the correct code to return the largest value in an integer array called *vals* (an instance variable of the current object), but the code is mixed up.  Drag the blocks from the left into the correct order on the right and indent them correctly as well. You will be told if any of the blocks are in the wrong order or not indented correctly.

正確順序（標 ✗ 的是干擾方塊）：
```java
public int getLargest()
{
  int largest = vals[0];
  for (int item : vals)
  {
    if (item > largest)
    {
      largest = item;
    }  // end if
  } // end for
  return largest;
} // end method
```

If you want to step through the correct code to see what it does in the Java Visualizer click on the following Java visualizer link.

 **Check Your Understanding**

**❓ 選擇題 `q7_3_4`**

Given that `array` is an array of integers and `target` is an integer value, which of the following best describes the conditions under which the following code segment will return true?

```java
boolean temp = false;
for (int val : array)
{
  temp = ( target == val );
}
return temp;
```

- 　 (a) Whenever the first element in *array* is equal to *target*.  — *This would be true if the loop started at the end of the array and moved toward the beginning.  But, it will loop from the first element to the last.  *
- 　 (b) Whenever *array* contains any element which equals *target*.  — *This would be true if temp was only set to the result of checking if the current element in the array is equal to *target* when it is *false*.  But, it is reset each time through the loop.*
- ✔ (c) Whenever the last element in *array* is equal to *target*.  — *The variable *temp* is assigned to the result of checking if the current element in the array is equal to *target*.  The last time through the loop it will check if the last element is equal to *val*.*
- 　 (d) Whenever only 1 element in *array* is equal to *target*.  — *There is no count of the number of times the array element is equal to *target*.  *

###  Programming Challenge : SpellChecker 2

![Spell Checker](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/spellcheck.png)

Copy the spellcheck method that you used in the Spell Checker Challenge in the last lesson.
Re-write the method  to use an enhanced for-each loop instead of an indexed for-loop.
If you did the optional printStartsWith(firstLetters) method, re-write that one too.

**▶ ActiveCode `code7_3_5`**（Programming Challenge，有自動測試）

Write a spellcheck() method using an enhanced for-each loop that takes a word as a parameter and returns true if it is in the dictionary array. Return false if it is not found.
```java
public class SpellChecker
{
   // Re-write the spellcheck(word, dictionary) (and optionally the printStartsWith(firstLetters, dictionary)) methods to use enhanced for-each loops.

   public static void main(String[] args)
   {
     String[] dictionary = {"the","of","and","a","to","in","is","you","that","it","he","was","for","on","are","as","with","his","they","I","at","be","this","have","from","or","one","had","by","word","but","not","what","all","were","we","when","your","can","said","there","use","an","each","which","she","do","how","their","if","will","up","other","about","out","many","then","them","these","so","some","her","would","make","like","him","into","time","has","look","two","more","write","go","see","number","no","way","could","people","my","than","first","water","been","call","who","oil","its","now","find","long","down","day","did","get","come","made","may","cat","dog","cats","dogs"};

     /* Uncomment to test your method
     String word = "catz";
     if (checker.spellcheck(word, dictionary) == true)
         System.out.println(word + " is spelled correctly!");
     else
         System.out.println(word + " is misspelled!");
     */

    // Optional (not autograded)
    // checker.printStartsWith("a", dictionary);
   }
}
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 6.2.5 - challenge-6-2-spell-checker

 import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("SpellChecker");
     }

     @Test
     public void testMain()
     {
         String output = getMethodOutput("main");
         String expect = "catz is misspelled!";

         boolean passed = output.contains(expect);

         passed = getResults(expect, output, "Did you uncomment the main method?", passed);
         assertTrue(passed);
     }

     @Test
     public void test3()
     {
         Object[] args = {"dogz"};
         String output = getMethodOutput("spellcheck", args);
         String expect = "false";

         boolean passed = getResults(expect, output, "spellcheck(\"dogz\")");
         assertTrue(passed);
     }

     @Test
     public void test4()
     {
         Object[] args = {"dog"};
         String output = getMethodOutput("spellcheck", args);
         String expect = "true";

         boolean passed = getResults(expect, output, "spellcheck(\"dog\")");
         assertTrue(passed);
     }

     @Test
     public void testFor() throws IOException
     {
         String target = "for (int * = #; * ? #; *~)";
         boolean passed = checkCodeNotContains("for loop", target);
         assertTrue(passed);
     }

     @Test
     public void testForEach()
     {
         boolean passed = checkCodeContains("for each loop", "for(String * : dictionary)");
         assertTrue(passed);
     }
 }
```

</details>

### Summary

- An **enhanced for loop**, also called a **for each loop**, can be used to loop through an array without using an index variable.

- An enhanced for loop header includes a variable, referred to as the enhanced for loop variable, that holds each value in the array.

- For each iteration of the enhanced for loop, the enhanced for loop variable is assigned a copy of an element without using its index.

- Assigning a new value to the enhanced for loop variable does not change the value stored in the array.

- Program code written using an enhanced for loop to traverse and access elements in an array can be rewritten using an indexed for loop or a while loop.

---

<!-- source: Unit7-Arrays/topic-7-4-summary.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/topic-7-4-summary.html)

## Unit 7 Summary

In this chapter you learned about **Arrays**.  An **array** is consecutive storage for multiple items of the same type like the top five scores in a game.  You learned how to declare arrays, create them, and access array elements.  Array elements are accessed using an index.  The first element in an array is at index 0.

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/arrayIndicies.png)
*Figure 1: Two 5 element arrays with their values set to the default values for integer and object arrays.*

### Concept Summary

- **Array** - An array can hold many items (elements) of the same type.  You can access an item (element) at an index and set an item (element) at an index.
- **Array Declaration** - To declare an array specify the type of elements that will be stored in the array, then (`[]`) to show that it is an array of that type, then at least one space, and then a name for the array. Examples:  `int[] highScores;`  `String[] names;`
- **Array Creation** - To create an array type the name and an equals sign then use the *new* keyword, followed by a space, then the type, and then in square brackets the size of the array (the number of elements it can hold). Example:   `names = new String[5];`
- **Array Index** - You can access and set values in an array using an index.  The first element in an array called `arr` is at index 0 `arr[0]`.  The last element in an array is at the length minus one - `arr[arr.length - 1]`.
- **Array Initialization** - You can also initialize (set) the values in the array when you create it. In this case you don’t need to specify the size of the array, it will be determined from the number of values that you specify. Example: `int[] highScores = {99,98,98,88,68};`
- **Array Length** - The length of an array is the number of elements it can hold. Use the public `length` field to get the length of the array. Example: given `int[] scores = {1,2,2,1,3,1};`, `scores.length` equals 6.
- **Element Reference** - A specific element can be referenced by using the name of the array and the element's index in square brackets. Example: `scores[3]` will return the 4th element (since index starts at 0, not 1). To reference the last element in an array, use `array[array.length - 1]`
- **For-each Loop** - Used to loop through all elements of an array.  Each time through the loop the loop variable will be the next element in the array starting with the element at index 0, then index 1, then index 2, etc.
- **Out of Bounds Exception** - An error that means that you tried to access an element of the array that doesn't exist maybe by doing `arr[arr.length]`.  The first valid indices is 0 and the last is the length minus one.

### Java Keyword Summary

- **for** - starts both a general for loop and a for-each loop.  The syntax for a for each loop is `for (type variable : array)`.  Each time through the loop the variable will take on the next value in the array.  The first time through the loop it will hold the value at index 0, then the value at index 1, then the value at index 2, etc.
- **static** - used to create a class method, which is a method that can be called using the class name like `Math.abs(-3)`.

### Vocabulary Practice

**✏️ 配對題 `q7_4_1`**
Drag the item from the left and drop it on its corresponding answer on the right.  Click the "Check Me" button to see if you are correct.
- The index of the last element ↔ length - 1
- The number of elements in the array ↔ length
- The index of the first element ↔ 0
- The index of the second element ↔ 1

**✏️ 配對題 `q7_4_2`**
Drag the description from the left and drop it on the correct code on the right.  Click the "Check Me" button to see if you are correct.
- Declare an integer array named nums ↔ int[] nums;
- Declare and create a String array named list1 that can hold 3 elements ↔ String[] list1 = new String[3];
- Initialize an array of integers named nums to contain the first 3 whole numbers ↔ int[] nums = {1,2,3};
- Initialize a String array named list1 to contain the first 3 letters of the alphabet as separate strings ↔ String[] list1 = {"a", "b", "c"};

### Common Mistakes

-  forgetting to create the array - only declaring it (`int[ ] nums;`)
-  using 1 as the first index not 0
-  using `array.length` as the last valid index in an array, not `array.length - 1`.
-  using `array.length()` instead of `array.length` (not penalized on the free response)
-  using `array.get(0)` instead of `array[0]` (not penalized on the free response)
-  going out of bounds when looping through an array  (using `index <= array.length`).  You will get an `ArrayIndexOutOfBoundsException`.
-  jumping out an loop too early by using one or more return statements before every value has been processed.

---

<!-- source: Unit7-Arrays/ArrayParsonsPractice.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/ArrayParsonsPractice.html)

## Mixed Up Code Practice

Try to solve each of the following. Click the *Check Me* button to check each solution.  You will be told if your solution is too short, has a block in the wrong order, or you are using the wrong block.  Some of the problems have an extra block or two that aren't needed in the correct solution.  Try to solve these on your phone or other mobile device!

**🧩 Mixed Up（Parsons）`q7_5_1`**

The following program segment should double each element in the array then print out the new value -- so (1,2,3,4,5) should become (2,4,6,8,10).  But, the blocks have been mixed up.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
int[] arr = {1, 2, 3, 4, 5};
for (int i = 0; i < arr.length; i++) {
    arr[i] = arr[i] * 2;
    System.out.println(arr[i]);
}
```

**🧩 Mixed Up（Parsons）`q7_5_2`**

The following program segment should fill an array with elements that count up from 0 to 50 by 5 (0, 5, 10, 15, 20...).  But the blocks have been mixed up.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
int[] arr = new int[11];
for (int i = 0; i < 11; i++) {
    arr[i] = i * 5;
    System.out.println(arr[i]);
}
```

**🧩 Mixed Up（Parsons）`q7_5_3`**

The following program segment should print each element in the array that is even using an enhanced for each loop.  But, the blocks have been mixed up.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
int[] arr = {14, -5, 2, 17, 29, -8, 36};
for (int value : arr) {
    if (value % 2 == 0) {
        System.out.println(value);
    } //end conditional
} //end for loop
```

**🧩 Mixed Up（Parsons）`q7_5_4`**

The following program segment is a method that should return the smallest integer given an array of integers (the parameter).  But, the blocks have been mixed up and include **one extra block** that is not needed in a correct solution.  Drag the blocks from the left and put them in the correct order with the correct indentation on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int findSmallest(int[] arr) {
    int smallest = arr[0];
    for (int i = 0 ; i < arr.length; i++) {
        if (arr[i] < smallest) {
// ✗ 干擾方塊：if (arr[i] > smallest) {
            smallest = arr[i];
        }
    } //end for loop
    return smallest;
} //end findSmallest method
```

**🧩 Mixed Up（Parsons）`q7_5_5`**

The following program segment is a method that should return the average given an array of integers (the parameter).  But, the blocks have been mixed up and include **one extra block** that is not needed in a correct solution.  Drag the blocks from the left and put them in the correct order with the correct indentation on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static double findAverage(int[] arr) {
    double sum = 0;
// ✗ 干擾方塊：int sum = 0;
    for (int i = 0; i < arr.length; i++) {
        sum += arr[i];
    } //end for loop
    return (sum / arr.length);
} //end findAverage method
```

**🧩 Mixed Up（Parsons）`q7_5_6`**

The following program segment is a method that should return the largest integer given an array of integers (the parameter).  But, the blocks have been mixed up and include **two extra blocks** that are not needed in a correct solution.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int findLargest(int[] arr) {
   int largest = arr[0];
// ✗ 干擾方塊：int largest = arr.get(0);
   for (int i = 0; i < arr.length; i++) {
       if (largest < arr[i]) {
// ✗ 干擾方塊：if (largest > arr[i]) {
           largest = arr[i];
       } //end conditional
   } //end for loop
   return largest;
} //end findLargest method
```

**🧩 Mixed Up（Parsons）`q7_5_7`**

The following program segment is a method that should return an integer array that is "right shifted" by one -- so {6, 2, 5, 3} returns {3, 6, 2, 5} (the parameter). Note that the method return type is int[] which means it will return an int array. But, the blocks have been mixed up and include **one extra block** that is not needed in a correct solution.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int[] shiftRight(int[] arr) {
    int[] result = new int[arr.length];
    result[0] = arr[arr.length-1];
    for (int i = 0; i < arr.length - 1; i++) {
// ✗ 干擾方塊：for (int i = 0; i < arr.length; i++) {
        result[i + 1] = arr[i];
    } //end for loop
    return result;
} //end shiftRight method
```

**🧩 Mixed Up（Parsons）`q7_5_8`**

The following program segment is a method that should return a new array of length 2 containing the middle two elements of a given array of integers of even length (the parameter) -- so {1,2,3,4} should return {2,3}.  But, the blocks have been mixed up and include **one extra block** that is not needed in a correct solution.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int[] makeMiddle(int[] arr) {
    int[] result = new int[2];
    int middleIndex = (arr.length / 2) - 1;
// ✗ 干擾方塊：int middleIndex = (arr.length / 2);
    result[0] = arr[middleIndex];
    result[1] = arr[middleIndex + 1];
    return result;
} //end makeMiddle method
```

**🧩 Mixed Up（Parsons）`q7_5_9`**

The following program segment is a method that should return string array that is in reverse order -- so {"b", "a", "z"} should return {"z", "a", "b"}.  But, the blocks have been mixed up and include **two extra blocks** that are not needed in a correct solution.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static String[] reverse(String[] arr) {
    String[] result = new String[arr.length];
    int i = arr.length - 1;
// ✗ 干擾方塊：int i = arr.length;
    for (String element: arr) {
// ✗ 干擾方塊：for (element: arr) {
      result[i] = element;
      i--;
    } //end for loop
    return result;
} //end reverse method
```

**🧩 Mixed Up（Parsons）`q7_5_10`**

The following program copies the first half of an array given as an argument to the method into a result array which is returned. But, the blocks have been mixed up and include **one extra block** that is not needed in a correct solution.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int[] firstHalf(int[] arr) {
    int[] result = new int[arr.length / 2];
    for (int i = 0; i < result.length; i++) {
// ✗ 干擾方塊：for (int i = 0; i < arr.length; i++) {
      result[i] = arr[i];
    } //end for loop
    return result;
} //end firstHalf method
```

---

<!-- source: Unit7-Arrays/ArrayPractice.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/ArrayPractice.html)

## Code Practice with Arrays

**【Tab：Question】**

**▶ ActiveCode `ch7Ex1q`**（Coding Practice）

Fix the following code so that it prints every other value in the array `arr1` starting with the value at index 0.
```java
public class Test
{
    public static void main(String[] args)
    {
        int arr1 = {1, 3, 7, 9, 15, 17};
        for (int index = 0; index <= arr1.length; index+=2)
        {
            System.out.print(index + ", ");
        }
    }
}
```

**【Tab：Answer】**
Change line 5 to add the `[]` on the declaration of `arr1` to show that it is an array of integer values.  Change line 6 to `index < arr1.length` so that you don't go out of bounds (the last valid index is the length minus one).  Change line 8 to print `arr1[index]`.

**▶ ActiveCode `ch7Ex1a`**（解答）

Solution to question above.
```java
public class Test
{
    public static void main(String[] args)
    {
        int[] arr1 = {1, 3, 7, 9, 15};
        for (int index = 0; index < arr1.length; index+=2)
        {
            System.out.print(arr1[index] + ", ");
        }
    }
}
```

**▶ ActiveCode `ch7Ex2q`**（Coding Practice）

Fix the following to print the values in the array `a1` starting with the value at the last index and then backwards to the value at the first index.
```java
public class Test
{
    public static void main(String[] args)
    {
        int[] a1 = {1, 3, 7, 9, 15};
        for (int i = a1.length; i > 0; i--)
            System.out.print(arr[i] + ", ");
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Change line 6 to `a1.length - 1` since the last valid index is one less than the length of the array and `i >= 0` since the first valid index is 0. Change line 7 to `a1`.

**▶ ActiveCode `ch7Ex2a`**（解答）

Solution to question above.
```java
public class Test
{
    public static void main(String[] args)
    {
        int[] a1 = {1, 3, 7, 9, 15};
        for (int i = a1.length - 1; i >= 0; i--)
            System.out.print(a1[i] + ", ");
    }
}
```

**▶ ActiveCode `ch7Ex3q`**（Coding Practice）

Rewrite the following code so that it prints all the values in an array `arr1` using a for-each loop instead of a `for` loop.
```java
public class Test
{
    public static void main(String[] args)
    {
        int[] arr1 = {1, 3, 7, 9};
        for (int index = 0; index < arr1.length; index++)
        {
            System.out.print(arr1[index] + ", ");
        }
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
In a for-each loop you specify the type of the values in the array, a name for the current value, and then a `:` and then the name of the array.  The first time through the loop the value will be the one at index 0.  The next time the one at index 1 and so on until you reach the last value in the array.

**▶ ActiveCode `ch7Ex3a`**（解答）

Solution to question above.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int[] arr1 = {1, 3, 7, 9};
        for (int value: arr1)
        {
            System.out.print(value + ", ");
        }
    }
}
```

**▶ ActiveCode `ch7Ex4q`**（Coding Practice）

Finish the following code so that it prints out all of the odd values in the array `a1`.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int[] a1 = {0, 3, 6, 7, 9, 10};
        for (int value : a1)
        {
        }
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
If the remainder of the value divided by 2 is 1 then it is odd so print it out followed by a space (to keep the values separated).

**▶ ActiveCode `ch7Ex4a`**（解答）

Solution to question above.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int[] a1 = {0, 3, 6, 7, 9, 10};
        for (int value : a1)
        {
            if (value % 2 == 1)
            {
                System.out.print(value + " ");
            }
        }
    }
}
```

**▶ ActiveCode `ch7Ex5q`**（Coding Practice）

Finish the following method `getSum` to return the sum of all values in the passed array.
```java
public class Test
{

    public static int getSum(int[] arr)
    {

    }

    public static void main(String[] args)
    {
        int[] a1 = {1, 2, 5, 3};
        System.out.println("It should print 11 " +
                           " and your answer is: " + getSum(a1));
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Declare a variable to hold the `sum` and initialize it to zero.  Loop through all the values in the array using a for-each loop and add each value to the `sum`.  Return the `sum`.

**▶ ActiveCode `ch7Ex5a`**（解答）

Solution to question above.
```java
public class Test
{

    public static int getSum(int[] arr)
    {
       int sum = 0;
       for (int value : arr)
       {
           sum = sum + value;
       }
       return sum;
    }

    public static void main(String[] args)
    {
        int[] a1 = {1, 2, 5, 3};
        System.out.println("It should print 11 " +
                           " and your answer is: " + getSum(a1));
    }
}
```

**▶ ActiveCode `ch7Ex6q`**（Coding Practice）

Finish the following method to return the sum of all of the non-negative values in the passed array.
```java
public class Test
{

    public static int getSumNonNeg(int[] arr)
    {
    }

    public static void main(String[] args)
    {
        int[] a1 = {1, 2, 5, 3, -1, -20};
        System.out.println("The code should print 11 " +
                           "and your answer is: " + getSumNonNeg(a1));
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**

Declare a variable to hold the `sum` and initialize it to zero.  Loop through all the values in the array.  If the current value is non negative (greater than or equal to 0) then add it to the `sum`.  Return the `sum`.

**▶ ActiveCode `ch7Ex6a`**（解答）

Solution to question above.
```java
public class Test
{

    public static int getSumNonNeg(int[] arr)
    {
        int sum = 0;
        for (int value : arr)
        {
            if (value >= 0)
                sum = sum + value;
        }
        return sum;
    }

    public static void main(String[] args)
    {
        int[] a1 = {1, 2, 5, 3, -1, -20,};
        System.out.println("The code should print 11 " +
                           "and your answer is: " + getSumNonNeg(a1));
    }
}
```

**▶ ActiveCode `ch7Ex7nq`**（Coding Practice）

Finish the following code to print the strings at the odd indices in the array.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String[] stArr1 = {"Destini", "Landon", "Anaya", "Gabby", "Evert"};

    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Use a for loop and start the index at 1 and increment it by 2 each time through the loop.  Print the value at the index.

**▶ ActiveCode `ch7Ex7na`**（解答）

Solution to question above.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String[] stArr1 = {"Destini", "Landon", "Anaya", "Gabby", "Evert"};
        for (int i = 1; i < stArr1.length; i+=2)
        {
            System.out.println(stArr1[i]);
        }
    }
}
```

**▶ ActiveCode `ch7Ex8nq`**（Coding Practice）

Finish the method `getSumChars` below to return the total number of characters in the array of strings `strArr`.
```java
public class Test
{

    public static int getSumChars(String[] strArr)
    {
    }

    public static void main(String[] args)
    {
        String[] strArr = {"hi", "bye", "hola"};
        System.out.println(getSumChars(strArr));
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Declare the `sum` and initialize it to 0.  Use a for-each loop to loop through each string in the array.  Add the length of the current string to the `sum`.  Return the `sum`.

**▶ ActiveCode `ch7Ex8na`**（解答）

Solution to question above.
```java
public class Test
{
    public static int getSumChars(String[] strArr)
    {
        int sum = 0;
        for (String str : strArr)
        {
            sum = sum + str.length();
        }
        return sum;
    }

    public static void main(String[] args)
    {
        String[] strArr = {"hi", "bye", "hola"};
        System.out.println(getSumChars(strArr));
    }
}
```

**▶ ActiveCode `ch7Ex9nq`**（Coding Practice）

Finish the method `findMin` so that it finds and returns the minimum value in the array.
```java
public class Test
{

    public static int findMin(int[] arr)
    {
    }

    public static void main(String[] args)
    {
        int[] arr = {20, -3, 18, 55, 4};
        System.out.println(findMin(arr));
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Declare a variable to hold the minimum value found and initialize it to the first value in the array.  Loop from 1 to the length of the array minus one and get the value at that index.  If the value is less than the minimum found so far reset the minimum found so far to the value.  Return the minimum.

**▶ ActiveCode `ch7Ex9na`**（解答）

Solution to question above.
```java
public class Test
{

    public static int findMin(int[] arr)
    {
         int min = arr[0];
         int value = 0;
         for (int i = 1; i < arr.length; i++)
         {
             value = arr[i];
             if (value < min)
             {
                 min = value;
             }
          }
          return min;
    }

    public static void main(String[] args)
    {
        int[] arr = {20, -3, 18, 55, 4};
        System.out.println(findMin(arr));
    }
}
```

**▶ ActiveCode `ch7Ex10nq`**（Coding Practice）

Finish the method `getAverage` to calculate and return the average of all of the values in the array.
```java
public class Test
{

    public static double getAverage(int[] arr)
    {
    }

    public static void main(String[] args)
    {
        int[] arr = {20, 3, 18, 55, 4};
        System.out.println(getAverage(arr));;
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Declare a variable to hold the `total` and it should be of type `double` so that the average is a `double`.  Initialize it to 0.  Loop through all the values in the array and add each to the `total`.  Return the `total` divided by the length of the array.

**▶ ActiveCode `ch7Ex10na`**（解答）

Solution to question above.
```java
public class Test
{

    public static double getAverage(int[] arr)
    {
        double total = 0;
        for (int value : arr)
        {
            total = total + value;
        }
        return total / arr.length;
    }

    public static void main(String[] args)
    {
        int[] arr = {20, 3, 18, 55, 4};
        System.out.println(getAverage(arr));;
    }
}
```

### More Practice

For practice with simple array manipulation and conditionals, but no loops see http://codingbat.com/java/Array-1.
For more practice with loops and arrays go to http://codingbat.com/java/Array-2.

Here are problems without loops

* http://codingbat.com/prob/p167011
* http://codingbat.com/prob/p191991
* http://codingbat.com/prob/p146256
* http://codingbat.com/prob/p199519
* http://codingbat.com/prob/p109537

Here are problems with loops

* http://codingbat.com/prob/p180920
* http://codingbat.com/prob/p104627
* http://codingbat.com/prob/p199612
* http://codingbat.com/prob/p105031
* http://codingbat.com/prob/p100246

---

<!-- source: Unit7-Arrays/Exercises.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Exercises.html)

## Multiple-Choice Exercises

### Easier Multiple Choice Questions

**❓ 選擇題 `q7_7_1`**

Which index is the last element in an array called `nums` at?

- 　 (a) `nums.length`  — *Since the first element in an array is at index 0 the last element is the length minus 1.*
- ✔ (b) `nums.length - 1`  — *Since the first element in an array is at index 0 the last element is the length minus 1.*

**❓ 選擇題 `q7_7_2`**

Which of the following declarations will cause a compile time error?

- 　 (a) `int[] scores = null;`  — *You can initialize an array reference to null to show that it doesn't refer to any array yet.*
- 　 (b) `int[] scoreArray = {50,90,85};`  — *You can provide the values for an array when you declare it.*
- 　 (c) `String[] nameArray = new String[10];`  — *You can declare and array and create the array using the `new` operator in the same statement.*
- ✔ (d) `String[] nameArray = {5, 3, 2};`  — *You can not put integers into an array of String objects.*
- 　 (e) `int[] scores = new int[5];`  — *You can declare and array and create it in the same statement.  Use the `new` operator to create the array and specify the size in square brackets.  *

**❓ 選擇題 `q7_7_3`**

What is returned from `arr[3]` if `arr={6, 3, 1, 2}`?

- 　 (a) 1  — *This would be returned from `arr[2]`.*
- ✔ (b) 2  — *This returns the value in `arr` at index 3.  Remember that the first item in an array is at index 0. *
- 　 (c) 3  — *This would be returned from `arr[1]`.*
- 　 (d) 6  — *This would be returned from `arr[0]`.*
- 　 (e) 4  — *This would be returned from `arr.length`*

**❓ 選擇題 `q7_7_4`**

What is returned from `mystery` when it is passed `{10, 30, 30, 60}`?

```java
public static double mystery(int[] arr)
{
     double output = 0;
   for (int i = 0; i < arr.length; i++)
   {
      output = output + arr[i];
   }
   return output / arr.length;
}
```

- 　 (a) 17.5  — *This would be true if the loop stopped at `arr.length - 1`.  *
- 　 (b) 30.0  — *This would be true if the loop started at 1 instead of 0.  *
- 　 (c) 130  — *This would be true if it returned `output` rather than `output / arr.length` *
- 　 (d) 32  — *This would be true if `output` was declared to be an int rather than a double. *
- ✔ (e) 32.5  — *This sums all the values in the array and then returns the sum divided by the number of items in the array.  This is the average.  *

You can step through the code above using the Java Visualizer by clicking on the following link [Prob-7-9-4](http://www.pythontutor.com/java.html#code=public+class+ClassNameHere+%7B%0A+++%0A+++public+static+double+mystery(int%5B%5D+arr)%0A+++%7B%0A++++++double+output+%3D+0%3B%0A++++++for+(int+i+%3D+0%3B+i+%3C+arr.length%3B+i%2B%2B)%0A++++++%7B%0A+++++++++output+%3D+output+%2B+arr%5Bi%5D%3B%0A++++++%7D%0A++++++return+output+/+arr.length%3B%0A+++%7D%0A+++%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++int%5B%5D+test+%3D+%7B10,+30,+30,+60%7D%3B%0A++++++System.out.println(mystery(test))%3B%0A++++++%0A+++%7D%0A%7D&mode=display&curInstr=0).

**❓ 選擇題 `q7_7_5`**

Given the following values of `a` and the method `doubleLast` what will the values of `a` be after you execute: `doubleLast()`?

```java
private int[ ] a = {-10, -5, 1, 4, 8, 30};

public void doubleLast()
{

   for (int i = a.length / 2; i < a.length; i++)
   {
      a[i] = a[i] * 2;
   }
}
```

- 　 (a) {-20, -10, 2, 8, 16, 60}  — *This would true if it looped through the whole array.  Does it?*
- 　 (b) {-20, -10, 2, 4, 8, 30}  — *This would be true if it looped from the beginning to the middle.  Does it?*
- ✔ (c) {-10, -5, 1, 8, 16, 60}  — *It loops from the middle to the end doubling each value. Since there are 6 elements it will start at index 3.  *
- 　 (d) {-10, -5, 1, 4, 8, 30}   — *This would be true if array elements didn't change, but they do.  *

You can step through the code above using the Java Visualizer by clicking on the following link [Prob-7-9-5](http://www.pythontutor.com/java.html#code=public+class+Test+%7B%0A+++%0A+++private+int%5B+%5D+a+%3D+%7B-10,+-5,+1,+4,+8,+30%7D%3B%0A%0A+++public+void+doubleLast()%0A+++%7B%0A++++%0A+++++++for+(int+i+%3D+a.length+/+2%3B+i+%3C+a.length%3B+i%2B%2B)%0A+++++++%7B%0A+++++++++++a%5Bi%5D+%3D+a%5Bi%5D+*+2%3B%0A+++++++%7D%0A+++%7D%0A+++%0A+++%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++%0A++++++Test+myTest+%3D+new+Test()%3B%0A++++++myTest.doubleLast()%3B%0A+++%7D%0A%7D&mode=display&curInstr=0).

**❓ 選擇題 `q7_7_6`**

What are the values in a after multAll(3) executes?

```java
private int[ ] a = {1, 3, -5, -2};

public void multAll(int amt)
{
   int i = 0;
   while (i < a.length)
   {
      a[i] = a[i] * amt;
      i++;
   } // end while
} // end method
```

- 　 (a) {1, 3, -5, -2}  — *This would be true if the contents of arrays could not be changed but they can. *
- ✔ (b) {3, 9, -15, -6}  — *This code multiplies each value in a by the passed amt which is 3 in this case.*
- 　 (c) {2, 6, -10, -4}  — *This would be correct if we called multAll(2) instead of multAll(3).*
- 　 (d) The code will never stop executing due to an infinite loop  — *The variable i starts at 0 and increments each time through the loop and stops when it equals the number of items in a.  *

**❓ 選擇題 `q7_7_7`**

What are the values in a after mult(2) executes?

```java
private int[ ] a = {1, 3, -5, -2};

public void mult(int amt)
{
   int i = 0;
   while (i < a.length)
   {
      a[i] = a[i] * amt;
   } // end while
} // end method
```

- 　 (a) {1, 3, -5, -2}  — *Does the value of i ever change inside the loop?*
- 　 (b) {3, 9, -15, -6}  — *Does the value of i ever change inside the loop?*
- 　 (c) {2, 6, -10, -4}  — *Does the value of i ever change inside the loop?*
- ✔ (d) The code will never stop executing due to an infinite loop  — *The value of i is initialized to 0 and then never changes inside the body of the loop, so this loop will never stop.  It is an infinite loop.   *

### Medium Multiple Choice Questions

**❓ 選擇題 `q7_7_8`**

Which of the following statements is a valid conclusion. Assume that variable `b` is an array of `k` integers and that the following is true:

```java
b[0] != b[i] for all i from 1 to k-1
```

- ✔ (a) The value in `b[0]` does not occur anywhere else in the array  — *The assertion denotes that `b[0]` occurs only once, regardless of the order or value of the other array values.*
- 　 (b) Array `b` is sorted  — *The array does not necessarily need to be in order for the assertion to be true.*
- 　 (c) Array `b` is not sorted  — *We can't tell if it is sorted or not from this assertion.*
- 　 (d) Array `b` contains no duplicates  — *The only value that must not have a duplicate is `b[0]`*
- 　 (e) The value in `b[0]` is the smallest value in the array  — *`b[0]` can be any value, so long as no other array element is equal to it.*

**❓ 選擇題 `q7_7_9`**

Consider the following code segment. Which of the following statements best describes the condition when it returns true?

```java
boolean temp = false;
for (int i = 0; i < a.length; i++) {
   temp = (a[i] == val);
}
return temp;
```

- 　 (a) whenever the first element in `a` is equal to `val`  — *It is the last value in `a` that controls the final state of `temp`, as the loop is progressing through the array from 0 to the end.*
- 　 (b) Whenever `a` contains any element which equals `val`  — *Because `temp` is reset every time through the loop, only the last element controls whether the final value is true or false.*
- ✔ (c) Whenever the last element in `a` is equal to `val`  — *Because each time through the loop `temp` is reset, it will only be returned as true if the last value in `a` is equal to `val`.  *
- 　 (d) Whenever more than 1 element in `a` is equal to `val`  — *Because `temp` is reset every time through the loop, only the last element controls whether the final value is true or false, so it is possible for just the last value to be equal to `val`.*
- 　 (e) Whenever exactly 1 element in `a` is equal to `val`  — *Because `temp` is reset every time through the loop, only the last element controls whether the final value is true or false, so it is possible for several elements to be equal to `val`.*

You can step through the code above with the Java Visualizer by clicking the following link [Prob-7-10-2](http://www.pythontutor.com/java.html#code=public+class+ClassNameHere+%7B%0A+++%0A+++public+static+boolean+test(int%5B%5D+a,int+val)+%7B%0A++++++boolean+temp+%3D+false%3B%0A+++++for+(int+i+%3D+0%3B+i+%3C+a.length%3B+i%2B%2B)+%7B%0A++++++++temp+%3D+(a%5Bi%5D+%3D%3D+val)%3B%0A+++++%7D%0A+++++return(temp)%3B%0A+++%7D%0A++++++%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++int%5B%5D+myArray+%3D+%7B9,+-3,+81,+-3028,+5%7D%3B%0A++++++System.out.println(test(myArray,9))%3B%0A++++++System.out.println(test(myArray,5))%3B%0A++++++System.out.println(test(myArray,0))%3B%0A++++++System.out.println(test(myArray,-3))%3B+%0A+++%7D%0A%7D&mode=display&curInstr=0).

**❓ 選擇題 `q7_7_10`**

Consider the following data field and method `findLongest`. Method `findLongest` is intended to find the longest consecutive block of the value `target` occurring in the array `nums`; however, `findLongest` does not work as intended. For example given the code below the call `findLongest(10)` should return 3, the length of the longest consecutive block of 10s. Which of the following best describes the value actually returned by a call to `findLongest`?

```java
private int[] nums = {7, 10, 10, 15, 15, 15, 15, 10, 10, 10, 15, 10, 10};

public int findLongest(int target) {
   int lenCount = 0; // length of current consecutive numbers
   int maxLen = 0;   // max length of consecutive numbers
   for (int k = 0; k < nums.length; k++) {
      if (nums[k] == target) {
         lenCount++;
      } else if (lenCount > maxLen) {
         maxLen = lenCount;
      }
   }
   if (lenCount > maxLen) {
      maxLen = lenCount;
   }
   return maxLen;
}
```

- 　 (a) It is the length of the shortest consecutive block of the value `target`  in `nums`   — *It doesn't reset `lenCount` ever, so it just counts all the times the `target` value appears in the array.*
- 　 (b) It is the length of the array `nums`   — *The only count happens when `lenCount` is incremented when `nums[k] == target`. `nums.length` is only used to stop the loop.*
- 　 (c) It is the length of the first consecutive block of the value `target`  in `nums`   — *It doesn't reset `lenCount` ever, so it just counts all the times the `target` value appears in the array.*
- ✔ (d) It is the number of occurrences of the value `target`  in `nums`   — *The variable `lenCount` is incremented each time the current array element is the same value as the `target`. It is never reset so it counts the number of occurrences of the value `target` in `nums`. The method returns `maxLen` which is set to `lenCount` after the loop finishes if `lenCount` is greater than `maxLen`.*
- 　 (e) It is the length of the last consecutive block of the value `target`  in `nums`   — *It doesn't reset `lenCount` ever, so it just counts all the times the `target` value appears in the array.*

You can step through the code above with the Java Visualizer by clicking the following link [Prob-7-10-3](http://www.pythontutor.com/java.html#code=public+class+ArrayWorker+%7B%0A+++%0A++++private+int%5B%5D+nums%3B%0A+++%0A++++public+ArrayWorker(int%5B%5D+theNums)%0A++++%7B%0A+++++++nums+%3D+theNums%3B%0A++++%7D%0A+++%0A+++++public+int+findLongest(int+target)+%7B%0A++++++++int+lenCount+%3D+0%3B%0A++++++++int+maxLen+%3D+0%3B%0A++++++++for+(int+k+%3D+0%3B+k+%3C+nums.length%3B+k%2B%2B)+%7B%0A+++++++++++if+(nums%5Bk%5D+%3D%3D+target)+%7B%0A++++++++++++++lenCount%2B%2B%3B%0A+++++++++++%7D+else+if+(lenCount+%3E+maxLen)+%7B%0A++++++++++++++maxLen+%3D+lenCount%3B%0A+++++++++++%7D%0A++++++++%7D%0A++++++++if+(lenCount+%3E+maxLen)+%7B%0A+++++++++++maxLen+%3D+lenCount%3B%0A++++++++%7D%0A++++++++return+maxLen%3B%0A+++++%7D%0A+++%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++int%5B%5D+temp+%3D+%7B7,+10,+10,+15,+15,+15,+15,+10,+10,+10,+15,+10,+10%7D%3B%0A++++++ArrayWorker+arrayWorker+%3D+new+ArrayWorker(temp)%3B%0A++++++System.out.println(arrayWorker.findLongest(10))%3B%0A+++%7D%0A%7D&mode=display&curInstr=0).  Can you fix the code in the Java Visualizer so that it works as intended?

**❓ 選擇題 `q7_7_11`**

Consider the following data field and method. Which of the following best describes the contents of `myStuff` in terms of `m` and `n` after the following statement has been executed?

```java
private int[] myStuff;

//precondition: myStuff contains
//   integers in no particular order
public int mystery(int num) {
   for (int k = myStuff.length - 1; k >= 0; k--) {
      if (myStuff[k] < num) {
          return k;
      }
   }
   return -1;
}

int m = mystery(n)
```

- ✔ (a) All values in positions `m+1` through `myStuff.length-1` are greater than or equal to `n`.  — *Mystery steps backwards through the array until the first value less than the passed `num` (`n`) is found and then it returns the index where this value is found. Nothing is known about the elements of the array prior to the index at which the condition is met.*
- 　 (b) All values in position 0 through `m` are less than `n`.  — *Mystery steps backwards through the array and quits the first time the value at the current index is less than the passed `num` (`n`). This would be true if we went forward through the array and returned when it found a value greater than the passed `num` (`n`).*
- 　 (c) All values in position `m+1` through `myStuff.length-1` are less than `n`.  — *This would be true if it returned when it found a value at the current index that was greater than `num` (`n`).*
- 　 (d) The smallest value is at position `m`.  — *The condition compares the value at the current index of the array to the passed `num`. It returns the first time the condition is met so nothing is known about the values which are unchecked. One of the unchecked values could be smaller.*
- 　 (e) The largest value that is smaller than `n` is at position `m`.  — *The condition checks for any value that is smaller than the passed `num` and returns from `mystery` the first time that the condition is encountered. The values are not ordered so we don't know if this is the largest value smaller than `n`.*

You can step through the code above with the Java Visualizer by clicking the following link [Prob-7-10-4](http://www.pythontutor.com/java.html#code=public+class+ArrayWorker+%7B%0A+++%0A++++private+int%5B%5D+myStuff%3B%0A+++%0A++++public+ArrayWorker(int%5B%5D+theStuff)%0A++++%7B%0A+++++++myStuff+%3D+theStuff%3B%0A++++%7D%0A%0A+++++//precondition%3A+myStuff+contains%0A+++++//+++integers+in+no+particular+order%0A+++++public+int+mystery(int+num)+%7B%0A++++++++for+(int+k+%3D+myStuff.length+-+1%3B+k+%3E%3D+0%3B+k--)+%7B%0A+++++++++++if+(myStuff%5Bk%5D+%3C+num)+%7B%0A+++++++++++++++return+k%3B%0A+++++++++++%7D%0A++++++++%7D%0A++++++++return+-1%3B%0A+++++%7D%0A%0A+++++%0A+++%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++int%5B%5D+temp+%3D+%7B-3,+1,+3,+2,+6%7D%3B%0A++++++ArrayWorker+arrayWorker+%3D+new+ArrayWorker(temp)%3B%0A++++++int+m+%3D+arrayWorker.mystery(2)%3B%0A++++++System.out.println(m)%3B%0A+++%7D%0A%7D&mode=display&curInstr=0).

**❓ 選擇題 `q7_7_12`**

Consider the following field `arr` and method `checkArray`.  Which of the following best describes what `checkArray` returns?

```java
private int[] arr;

// precondition: arr.length != 0
public int checkArray()
{
    int loc = arr.length / 2;
    for (int k = 0; k < arr.length; k++)
    {
        if (arr[k] > arr[loc])
        {
            loc = k;
        }
    }
    return loc;
}
```

- ✔ (a) Returns the index of the largest value in array `arr`.  — *This code sets `loc` to the middle of the array and then loops through all the array elements.  If the value at the current index is greater than the value at `loc` then it changes `loc` to the current index.  It returns `loc`, which is the index of the largest value in the array.*
- 　 (b) Returns the index of the first element in array `arr` whose value is greater than `arr[loc]`.  — *This would be true if there was a `return loc` after `loc = k` in the `if` block.*
- 　 (c) Returns the index of the last element in array `arr` whose value is greater than `arr[loc]`.  — *This would be true if it returned `loc` after setting `loc = k` and if it started at the end of the array and looped toward the beginning of the array.*
- 　 (d) Returns the largest value in array `arr`.  — *It returns the *index* to the largest value in array `arr`, not the largest value.*
- 　 (e) Returns the index of the largest value in the second half of array `arr`.  — *`k` loops from 0 to `arr.length - 1`.  So it checks all of the elements in the array.*

You can step through the code above with the Java Visualizer by clicking the following link [Prob-7-10-5](http://www.pythontutor.com/java.html#code=public+class+Test+%7B%0A+++%0A+++private+int%5B%5D+arr+%3D+null%3B%0A+++%0A+++public+Test(int%5B%5D+theArr)%0A+++%7B%0A++++++arr+%3D+theArr%3B%0A+++%7D%0A%0A+++//+precondition%3A+arr.length+!%3D+0%0A+++public+int+checkArray()%0A+++%7B%0A++++++int+loc+%3D+arr.length+/+2%3B%0A++++++for+(int+k+%3D+0%3B+k+%3C+arr.length%3B+k%2B%2B)%0A++++++%7B%0A++++++++if+(arr%5Bk%5D+%3E+arr%5Bloc%5D)%0A++++++++%7B%0A++++++++++++loc+%3D+k%3B%0A++++++++%7D%0A++++++%7D%0A++++++return+loc%3B%0A+++%7D%0A+++%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++int%5B%5D+temp+%3D+%7B5,+93,+3,+20,+81%7D%3B%0A++++++Test+myTest+%3D+new+Test(temp)%3B%0A++++++System.out.println(myTest.checkArray())%3B%0A++++++%0A+++%7D%0A%7D&mode=display&curInstr=0).

**❓ 選擇題 `q7_7_13`**

Given the following field and method declaration, what is the value in `a[1]` when `m1(a)` is run?

```java
   int[] a = {7, 3, -1};

public static int m1(int[] a)
{
   a[1]--;
   return (a[1] * 2);
}
```

- 　 (a) 4  — *This would be true if it was `return (a[1] *= 2);`, which would change the value at `a[1]`. *
- ✔ (b) 2  — *The statement `a[1]--;` is the same as `a[1] = a[1] - 1;` so this will change the 3 to 2.  The `return (a[1] * 2)` does not change the value at `a[1]`.  *
- 　 (c) 12   — *This would be true if array indicies started at 1 instead of 0 and if the code changed the value at index 1 to the current value times two.  *
- 　 (d) 6  — *This would be true if array indices started at 1 rather than 0.   *
- 　 (e) 3  — *This can't be true because `a[1]--;`  means the same as `a[1] = a[1] - 1;`  so the 3 changes to 2.  Parameters are all pass by value in Java which means that a copy of the value is passed to a method. But, since an array is an object a copy of the value is a copy of the reference to the object. So changes to objects in methods are permanent.*

You can step through the code above with the Java Visualizer by clicking the following link [Prob-7-10-6](http://www.pythontutor.com/java.html#code=public+class+Test+%7B%0A+++%0A%0A+++public+static+int+m1(int%5B%5D+a)%0A+++%7B%0A++++++a%5B1%5D--%3B%0A++++++return+(a%5B1%5D+*+2)%3B%0A+++%7D%0A+++%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++int%5B%5D+temp+%3D+%7B7,+3,+-1%7D%3B%0A++++++System.out.println(temp%5B1%5D)%3B%0A++++++m1(temp)%3B%0A++++++System.out.println(temp%5B1%5D)%3B+%0A+++%7D%0A%7D&mode=display&curInstr=0).

**❓ 選擇題 `q7_7_14`**

Consider the following code. What is the *maximum* amount of times that `HELLO` could possibly be printed?

```java
for (int i = 1; i < k; i++)
{
   if (arr[i] < someValue)
   {
     System.out.print("HELLO")
   }
}
```

- ✔ (a) k - 1  — *This loop will start at 1 and continue until `k` is reached as long as `arr[i] < someValue` is true.  The last time the loop executes, `i` will equal `k-1`, if the condition is always true.  The number of times a loop executes is equal to the largest value when the loop executes minus the smallest value plus one.  In this case that is `(k - 1) - 1 + 1` which equals `k - 1`.  *
- 　 (b) k + 1  — *This would be true if `arr[i] < someValue` was always true and the loop started at 0 instead of 1 and continued while it was less than or equal to `k`.*
- 　 (c) k   — *This would be true if `arr[i] < someValue` was always true and the loop started at 0 instead of 1.  *
- 　 (d) 1  — *This would be the case if only one element in the array would fulfill the condition that `arr[i] < someValue`.*
- 　 (e) 0  — *This is the minimum number of times that `HELLO` could be executed.  This would be true if `k` was less than `i` initially.  *

You can step through the code above with the Java Visualizer by clicking the following link [Prob-7-10-7](http://www.pythontutor.com/java.html#code=public+class+ClassNameHere+%7B%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++int%5B%5D+arr+%3D+%7B1,+5,+3%7D%3B%0A++++++int+someValue+%3D+10%3B%0A++++++int+k+%3D+3%3B%0A++++++%0A++++++for+(int+i+%3D+1%3B+i+%3C+k%3B+i%2B%2B)%0A++++++%7B%0A+++++++++if+(arr%5Bi%5D+%3C+someValue)%0A+++++++++%7B%0A++++++++++++System.out.print(%22HELLO%22)%3B%0A+++++++++%7D%0A++++++%7D%0A++++++%0A+++%7D%0A%7D&mode=display&curInstr=0).

**❓ 選擇題 `q7_7_15`**

Consider the following method `changeArray`. An array is created that contains `{2, 8, 10, 9, 6}` and is passed to `changeArray`. What are the contents of the array after the `changeArray` method executes?

```java
public static void changeArray(int[] data)
{
   for (int k = data.length - 1; k > 0; k--)
      data[k - 1] = data[k] + data[k - 1];
}
```

- 　 (a) {2, 6, 2, -1, -3}  — *This would be correct if `data[k]` was modified in the for-loop. In this for-loop, `data[k - 1]` is the element that changes.*
- 　 (b) {-23, -21, -13, -3, 6}  — *This would be correct if `data[k - 1]` was subtracted from `data[k]`. Notice that for every instance of the for-loop, `data[k]` and `data[k - 1]` are added together and `data[k - 1]` is set to that value.*
- 　 (c) {10, 18, 19, 15, 6}  — *This would be correct if the for-loop began at 1 and continued to `data.length - 1`. Notice the for-loop indexing.*
- 　 (d) This method results in an IndexOutOfBounds exception.  — *The indexing of this method is correct. The for-loop begins at the last valid index and ends when `k` is equal to 0, and the method does not access any values other than the ones specified.*
- ✔ (e) {35, 33, 25, 15, 6}  — *This method starts at the last valid index of the array and adds the value of the previous element to the element at index `k - 1`.*

You can step through the code above with the Java Visualizer by clicking the following link [Prob-7-10-8](http://www.pythontutor.com/java.html#code=public+class+Test+%7B%0A+++%0A+++public+static+void+changeArray(int%5B%5D+data)%0A+++%7B%0A++++++for+(int+k+%3D+data.length+-+1%3B+k+%3E+0%3B+k--)%0A+++++++++data%5Bk+-+1%5D+%3D+data%5Bk%5D+%2B+data%5Bk+-+1%5D%3B%0A+++%7D%0A+++%0A+++%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++%0A++++++int%5B%5D+temp+%3D+%7B2,+8,+10,+9,+6%7D%3B%0A++++++changeArray(temp)%3B%0A+++%7D%0A%7D&mode=display&curInstr=0).

**❓ 選擇題 `q7_7_16`**

Assume that `arr1={1, 5, 3, -8, 6}` and `arr2={-2, -1, -5, 3, -4}` what will the contents of `arr1` be after `copyArray` finishes executing?

```java
public static void copyArray(int[] arr1, int[] arr2)
{
   for (int i = arr1.length / 2; i < arr1.length; i++)
   {
      arr1[i] = arr2[i];
   }
}
```

- 　 (a) [-2, -1, -5, 3, -4]  — *This would be true if `i` started at 0 instead of `arr1.length / 2`.  *
- 　 (b) [-2, -1, 3, -8, 6]  — *This would be true if `i` started at 0 and ended when it reached `arr1.length / 2`.*
- ✔ (c) [1, 5, -5, 3, -4]  — *This loop starts at `arr2.length / 2` which is 2 and loops to the end of the array copying from `arr2` to `arr1`.*
- 　 (d) [1, 5, 3, -8, 6]  — *This would be correct if this loop didn't change `arr1`, but it does.  *
- 　 (e) [1, 5, -2, -5, 2]  — *This would be correct if it set `arr1[i]` equal to `arr[i] + arr[2]` instead.  *

You can step through the code above with the Java Visualizer by clicking the following link [Prob-7-10-9](http://www.pythontutor.com/java.html#code=public+class+Test+%7B%0A+++%0A%0A+++public+static+void+copyArray(int%5B%5D+arr1,+int%5B%5D+arr2)%0A+++%7B%0A+++++++++for+(int+i+%3D+arr1.length+/+2%3B+i+%3C+arr1.length%3B+i%2B%2B)%0A+++++++++%7B%0A++++++++++++arr1%5Bi%5D+%3D+arr2%5Bi%5D%3B%0A+++++++++%7D%0A+++%7D%0A+++%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++int%5B%5D+temp1+%3D+%7B1,+5,+3,+-8,+6%7D%3B%0A++++++int%5B%5D+temp2+%3D+%7B-2,+-1,+-5,+3,+-4%7D%3B%0A++++++copyArray(temp1,temp2)%3B%0A+++%7D%0A%7D&mode=display&curInstr=0).

**❓ 選擇題 `q7_7_17`**

Given the following code segment, which of the following will cause an infinite loop?  Assume that `temp` is an `int` variable initialized to be greater than zero and that `a` is an array of ints.

```java
for ( int k = 0; k < a.length; k++ )
{
   while ( a[ k ] < temp )
   {
      a[ k ] *= 2;
   }
}
```

- 　 (a) The values don't matter this will always cause an infinite loop.  — *An infinite loop will not always occur in this code segment.*
- ✔ (b) Whenever `a` includes a value that is less than or equal to zero.  — *When `a` contains a value that is less than or equal to zero then multiplying that value by 2 will never make the result larger than `temp` (which was set to some value > 0), so an infinite loop will occur.*
- 　 (c) Whenever `a` has values larger then `temp`.  — *Values larger then `temp` will not cause an infinite loop.*
- 　 (d) When all values in `a` are larger than `temp`.  — *Values larger then `temp` will not cause an infinite loop.*
- 　 (e) Whenever `a` includes a value equal to `temp`.  — *Values equal to `temp` will not cause the infinite loop.*

You can step through the code above using the Java Visualizer by clicking on the following link [Prob-7-10-10](http://www.pythontutor.com/java.html#code=public+class+ClassNameHere+%7B%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++%0A++++++int%5B%5D+a+%3D+%7B1,+5,+2,+-1,+3%7D%3B%0A++++++int+temp+%3D+10%3B%0A++++++%0A++++++for+(+int+k+%3D+0%3B+k+%3C+a.length%3B+k%2B%2B+)%0A++++++%7B%0A+++++++++while+(+a%5B+k+%5D+%3C+temp+)%0A+++++++++%7B%0A++++++++++++a%5B+k+%5D+*%3D+2%3B%0A+++++++++%7D%0A++++++%7D%0A++++++%0A+++%7D%0A%7D&mode=display&curInstr=0). Can you fix the code so that it won't result in an infinite loop?

**❓ 選擇題 `q7_7_18`**

Given the following array instance variable and method, which of the following best describes the contents of `myStuff` after (`int m = mystery(n);`) has been executed?

```java
// private field in the class
private int[ ] myStuff;

//precondition: myStuff contains
//  integers in no particular order
public int mystery(int num)
{
   for (int k = myStuff.length - 1; k >= 0; k--)
   {
       if (myStuff[k] < num)
       {
          return k;
       }
   }
   return -1;
 }
```

- ✔ (a) All values in positions *m+1* through *myStuff.length-1* are greater than or equal to *n*.  — *Mystery steps backwards through the array until the first value less than the passed num (*n*) is found and then it returns the index where this value is found.*
- 　 (b) All values in position 0 through *m* are less than *n*.  — *This would be true if mystery looped forward through the array and returned when it found a value greater than the passed num (*n*).*
- 　 (c) All values in position *m+1* through *myStuff.length-1* are less than *n*.  — *This would be true if it returned when it found a value at the current index that was greater than num (*n*).*
- 　 (d) The smallest value is at position *m*.  — *It returns the first time the condition is met so nothing is known about the values which are unchecked. *

### Hard Multiple Choice Questions

**❓ 選擇題 `q7_7_19`**

Consider the following data field and incomplete method, `partialSum`, which is intended to return an integer array `sum` such that for all `i`, `sum[i]` is equal to `arr[0] + arr[1] + ... + arr[i]`. For instance, if arr contains the values `{1, 4, 1, 3}`, the array `sum` will contain the values `{1, 5, 6, 9}`. Which of the following is true about the two implementations of `missing code` on line 9 that are proposed?

```java
private int[] arr;

public int[] partialSum() {
   int[] sum = new int[arr.length];

   for (int j = 0; j < sum.length; j++)
      sum[j] = 0;

   /* missing code */
   return sum;
}

Implementation 1

for (int j = 0; j < arr.length; j++)
    sum[j] = sum[j - 1] + arr[j];

Implementation 2

for (int j = 0; j < arr.length; j++)
   for (int k = 0; k <= j; k++)
      sum[j] = sum [j] + arr[k];
```

- 　 (a) Both implementations work as intended and are equally fast.  — *Implementation 1 doesn't work and will cause an ArrayIndexOutOfBoundsException. If Implementation 1 was correct, it would be faster.*
- 　 (b) Both implementations work as intended, but implementation 1 is faster than implementation 2.  — *Implementation 1 doesn't work and will cause an ArrayIndexOutOfBoundsException.*
- 　 (c) Both implementations work as intended, but implementation 2 is faster than implementation 1.  — *Implementation 1 doesn't work and will cause an ArrayIndexOutOfBoundsException. If it did work, it would be faster than 2.*
- ✔ (d) Implementation 1 does not work as intended, because it will cause an ArrayIndexOutOfBoundsException.  — *When `j` is 0, `sum[j-1]` will be `sum[-1]` which will cause an ArrayIndexOutOfBoundsException.*
- 　 (e) Implementation 2 does not work as intended, because it will cause an ArrayIndexOutOfBoundsException.  — *Implementation 1 doesn't work and will cause an ArrayIndexOutOfBoundsException.*

---

<!-- source: Unit7-Arrays/topic-7-8-lesson-workspace.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/topic-7-8-lesson-workspace.html)

## Lesson Workspace

**▶ ActiveCode `code7_8_1`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code7_8_2`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code7_8_3`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code7_8_4`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code7_8_5`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code7_8_6`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code7_8_7`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code7_8_8`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code7_8_9`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code7_8_10`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```
