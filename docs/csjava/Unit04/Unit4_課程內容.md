# Unit4-Iteration：課程內容（本書正式章節，依目錄順序）

來源：RunestoneInteractive/csjava（Runestone CSJava 的原始檔），自動轉成 Markdown。互動元件（程式、選擇題、Parsons、填空）都保留了題目與答案。

---

<!-- source: Unit4-Iteration/topic-4-1-while-loops.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/topic-4-1-while-loops.html)

## While Loops

![](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/Figures/loops.png)

When you play a song, you can set it to loop, which means that when it reaches the end it starts over at the beginning.  A **loop** in programming, also called **iteration** or **repetition**,  is a way to repeat one or more statements. If you didn't have loops to allow you to repeat code, your programs would get very long very quickly! Using a sequence of code, selection (ifs), and repetition (loops), the **control structures** in programming, you can construct an algorithm to solve almost any programming problem!

A `while` loop executes the body of the loop as long as (or while) a Boolean condition is true.  When the condition is false, we exit the loop and continue with the statements that are after the body of the `while` loop.  If the condition is false the first time you check it, the body of the loop will not execute.

Notice the `while` statement looks a lot like an `if` statement, but it runs more than once. The curly brackets { } are optional when there is just 1 statement following the condition, but required if there are more than 1 statement in the loop. In the AP exam, they will always use curly brackets, which is a good practice to follow.

```java
// if statements just run once if the condition is true
if (condition)
{
    statements;
}
// while statements are repeated while the condition is true
while (condition)
{
  statements;
}
```

Here's what the flow of control looks like in a Java while loop.
Notice that while the condition is true, the loop body is repeated.

![](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/Figures/WhileLoopFlow.png)
*Figure 1: Control Flow in a while Loop*

The loop condition usually involves a **loop control variable** that controls when to stop the loop. The simplest loops are **counter-controlled loops** like below, where the loop variable is a counter that controls how many times to repeat the loop. There are 3 steps to writing a loop using this loop control variable as seen below in a loop that counts from 1 to 10.

![](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/Figures/loop3steps.png)
*Figure 2: Three Steps of Writing a Loop*

> **Note**
> Remember these 3 steps to writing a loop:
>
> 1. Initialize the loop variable (before the while loop)
> 2. Test the loop variable (in the loop header)
> 3. Change the loop variable (in the while loop body at the end)

 **Coding Exercise**

**▶ ActiveCode `code4_1_1`**（課文內練習，有自動測試）

Here is a while loop that counts from 1 to 5 that demonstrates the 3 steps of writing a loop.
Use the CodeLens to step through the execution.
Can you change it to count from 2 to 10?
```java
public class LoopTest1
{
   public static void main(String[] args)
   {
     // 1. initialize the loop variable
     int count = 1;

     // 2. test the loop variable
     while (count <= 5)
     {
        System.out.println(count);
        // 3. change the loop variable
        count++;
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
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "2\n3\n4\n5\n6\n7\n8\n9\n10\n";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
 }
```

</details>

Java doesn't require your code to be correctly indented (code moved to the right a few spaces) to make it clear what statements are part of the body of the loop, but it is standard practice to do so.

 **Check your understanding**

**❓ 選擇題 `q4_1_1`**

Consider the following code segment. Which of the following can be used as a replacement for the missing loop header so that the loop prints out "0 2 4 6 8 10"?

```java
int count = 0;
/* missing loop header */
{
    System.out.print(count + " ");
    count += 2;
}
```

- 　 (a) while (count == 10)  — *This would not print out anything because count = 0 at the start of the loop, so it never equals 10.*
- 　 (b) while (count < 10)  — *This would print out 0 2 4 6 8. Try it in the Active Code window above.*
- ✔ (c) while (count <= 10)  — *Yes, try it in the Active Code window above.*
- 　 (d) while (count > 10)  — *This would not print out anything because count = 0 at the start of the loop, so it is not greater than 10.*

### Tracing Loops

A really important skill to develop is the ability to trace the values of variables and how they change during each iteration of a loop.

You can create a tracing table that keeps track of the variable values each time through the loop as shown below.  This is very helpful on the exam. Studies have shown that students who create tables like this do much better on code tracing problems on multiple choice exams.

![](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/Figures/traceTable.png)
*Figure 5: A trace table showing the values of all of the variables each time through the loop.  Iteration 0 means before the loop.*

Watch the following video for a tracing demo. When you are tracing through code, pretend to be the computer running the code line by line, repeating the code in the loop, and keeping track of the variable values and output.

▶ 影片：https://www.youtube.com/watch?v=TZss5ukwN8s

 **Check your understanding**

**❓ 選擇題 `q4_1_2`**

Consider the following code segment. What is count's value after running this code segment? (To trace through the code, keep track of the variable count and its value through each iteration of the loop.)

```java
int count = 1;
while (count <= 10)
{
    count *= 2;
}
count = count - 10;
```

- 　 (a) 0  — *Count is changed inside the loop and after the loop. *
- 　 (b) 1  — *Count is changed inside the loop and after the loop. *
- 　 (c) 16  — *Don't forget to subtract 10 from count after the loop.*
- ✔ (d) 6  — *Yes, the loop will keep multiplying count by 2 to get 2, 4, 8, 16 and then it subtracts 10 from 16 after the loop. *

Step through the code above with the visualizer.

**❓ 選擇題 `q4_1_3`**

What does the following code print? (To trace through the code, keep track of the variable x and its value, the iteration of the loop, and the output every time through the loop.)

```java
int x = -5;
while (x < 0)
{
   x++;
   System.out.print(x + " ");
}
```

- 　 (a) 5 4 3 2 1  — *x is initialized (set) to -5 to start. *
- 　 (b) -5 -4 -3 -2 -1  — *x is incremented (x++) before the print statement executes.*
- ✔ (c) -4 -3 -2 -1 0  — *x is set to -5 to start but then incremented by 1 so it first prints -4.*

### Common Errors with Loops

One common error with loops is **infinite loops**.  An infinite loop is one that never stops (the condition is always true).

```java
// an infinite loop
while (true)
{
   System.out.println("This is a loop that never ends");
}
```

The infinite loop above is pretty obvious.  But, most infinite loops are accidental.  They usually occur because you forget to change the loop variable in the loop (step 3 of a loop).

Another common error with loops is an **off-by-one error** where the loop runs one too many or one too few times. This is usually a problem with step 2 the test condition and using the incorrect relational operator < or <=.

 **Coding Exercise**

**▶ ActiveCode `code4_1_2`**（課文內練習，有自動測試）

The while loop should print out the numbers 1 to 8, but it has 2 errors that cause an infinite loop and an off-by-one error. Can you fix the errors? If you run an infinite loop, you may need to refresh the page to stop it (so make sure all active code windows on the page have been saved and click on Load History after refreshing).
```java
public class LoopTest2
{
   public static void main(String[] args)
   {
     int count = 1;
     while (count < 8)
     {
        System.out.println(count);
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
         super("LoopTest2");
     }

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "1\n2\n3\n4\n5\n6\n7\n8";

         boolean passed = getResults(expect, output, "Running main");
         assertTrue(passed);
     }
 }
```

</details>

### Input-Controlled Loops

You can use a `while` loop to repeat the body of the loop a certain number of times as shown above.
However, a `while` loop is typically used when you don't know how many times the loop will execute.
It is often used for a **input-controlled loop** where the user's input indicates when to stop.

 **Coding Exercise**

The code below shows a simple chatbot. The while loop stops when you type in "Bye".
The stopping value is often called the **sentinel value** for the loop.
Notice that if you type in "Bye" right away, the loop will never run.
If the loop condition evaluates to false initially, the loop body is not executed at all.
Another way to stop the loop prematurely is to put in a return statement that makes it immediately return from the method.

 **Coding Exercise**

Here's another example with numbers on repl.it. This code calculates the average of positive numbers, but it is missing the condition for the loop on line 14.  Let's use -1 as the **sentinel value**. Add the condition to  the while loop to run while the user does not input -1. What would happen if you forgot step 3 (change the loop variable - get a new input)? Try commenting out line 19 with // to see what happens (note there is a stop button at the top!).

There are standard algorithms that use loops to compute the sum or average like above, or determine the minimum or maximum
value entered, or the frequency of a certain condition. You can also use loops to identify if some integers are
evenly divisible by other integers or identify the individual digits in an integer. We will see a lot more of these
algorithms in Unit 7 with loops and arrays.

###  Programming Challenge  :  Guessing Game

![](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/Figures/questionmark.jpg)

In the guessing game, the computer picks a random number from 0-100 and you have to guess it.
After each guess, the computer will give you clues like "Too high" or "Too low".
Here's the pseudocode for the guessing game. **Pseudocode** is an English
description or plan of what your code will do step by step. What's the loop variable
for this program? Can you identify the 3 steps of writing this loop with respect to
the loop variable?

1. Choose a random number from 0-100
2. Get the first guess
3. Loop while the guess does not equal the random number,

   - If the guess is less than the random number, print out "Too low!"
   - If the guess is greater than the random number, print out "Too high!"
   - Get a new guess (save it into the same variable)

4. Print out something like "You got it!"

As an extension to this project, you can add a counter variable to count how many guesses the user took and print it out when they guess correctly.

When you finish and run your program, what is a good guessing strategy for guessing a number between 0 and 100? What was your first guess? One great strategy is to always split the guessing space into two and eliminating half, so guessing 50 for the first guess. This is called a **divide and conquer** or **binary search** algorithm. If your guess is between 0-100, you should be able to guess the number within 7 guesses. Another extension to this challenge is to test whether the user got it in 7 guesses or less and provide feedback on how well they did.

For this project, you will need to use the Scanner class for input and repl.it or another IDE of your choice.

**▶ ActiveCode `code4_1_3`**（Programming Challenge，有自動測試）

Copy and paste all of your code from your repl.it and run to see if it passes the autograder tests. Include the link to your repl.it code in comments. Note that this code will only run with the autograder's input and will not ask the user for input.
```java
// Copy in your link to your code on repl.it here:
// Copy in all of your code from repl.it below (include import and public class Main)
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
  import org.junit.*;
  import java.io.*;

  public class RunestoneTests extends CodeTestHelper
  {
      public RunestoneTests() {
          super("Main", input1.replaceAll(" ", "\n")); // For Book
          //super("GuessingGame", input1.replaceAll(" ", "\n")); // For Repl.it
      }

      private static int goal = 1;
      private static String input1 = "100 99 98 97 96 95 94 93 92 91 90 89 88 87 86 85 84 83 82 81 80 79 78 77 76 75 74 73 72 71 70 69 68 67 66 65 64 63 62 61 60 59 58 57 56 55 54 53 52 51 50 49 48 47 46 45 44 43 42 41 40 39 38 37 36 35 34 33 32 31 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1 0";
      private static String input2 = "0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100";
      private String output1, output2;

      @Test
      public void test1()
      {
          String input = input1.replaceAll(" ", "\n");
          String output = getMethodOutputWithInput("main", input);
          output1 = output;

          String[] lines = output.split("\n");

          boolean passed = lines.length >= goal;

          passed = getResults(">" + goal +" lines", "" + lines.length + " lines", "Outputs at least " + goal +" lines", passed);
          assertTrue(passed);
      }

      @Test
      public void test2()
      {
          String input = input2.replaceAll(" ", "\n");
          String output = getMethodOutputWithInput("main", input);
          output2 = output;

          if (output1 == null) {
              input = input1.replaceAll(" ", "\n");
              output1 = getMethodOutputWithInput("main", input);
          }

          boolean passed = !output1.equals(output2);

          passed = getResults("true", "" + passed, "Outputs different results for different inputs", passed);
          assertTrue(passed);
      }

      @Test
      public void test3()
      {
          String code = getCode();
          int num = countOccurences(code, "if");
          boolean passed = num >= 2;

          getResults("2", "" + num, "Number of if statements", passed);
          assertTrue(passed);
      }

      @Test
      public void test4()
      {
          boolean passed = checkCodeContainsRegex("while loop", "while(*)");
          assertTrue(passed);
      }

      @Test
      public void test5()
      {
          String input = input1.replaceAll(" ", "\n");
          int[] values = new int[10];

          for (int i = 0; i < values.length; i++) {
              String output = getMethodOutputWithInput("main", input);
              values[i] = output.split("\n").length;
          }

          boolean passed = false;
          for (int i = 0; i < values.length-1; i++) {
              if (values[i] != values[i+1])
                  passed = true;

          }

          passed = getResults("true", "" + passed, "Guesses random numbers", passed);
          assertTrue(passed);
      }
  }
```

</details>

### Summary

- Iteration statements (loops) change the flow of control by repeating a set of statements zero or more times until a condition is met.

- Loops often have a **loop control variable** that is used in the boolean condition of the loop. Remember the 3 steps of writing a loop:

  - Initialize the loop variable
  - Test the loop variable
  - Change the loop variable

- In loops, the Boolean expression is evaluated before each iteration of the loop body, including the first. When the expression evaluates to true, the loop body is executed. This continues until the expression evaluates to false which signals to exit the loop. If the Boolean expression evaluates to false initially, the loop body is not executed at all.

- A loop is an **infinite loop** when the Boolean expression always evaluates to true so that the loop never ends.

- **Off by one** errors occur when the iteration statement loops one time too many or one time too few.

- If the Boolean expression evaluates to false initially, the loop body is not executed at all.

- **Input-controlled loops** often use a **sentinel value** that is input by the user like "bye" or -1 as the condition for the loop to stop. Input-controlled loops are not on the AP CS A exam, but are very useful to accept data from the user.

- There are standard algorithms to compute a sum or average.

---

<!-- source: Unit4-Iteration/topic-4-2-for-loops.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/topic-4-2-for-loops.html)

## For Loops

Another type of loop in Java is a **for loop**. This is usually used when you know how many times you want the loop to execute. It is often a simple **counter-controlled loop** to do the loop body a set number of times.

### Three Parts of a For Loop

A for-loop combines all 3 parts of writing a loop in one line to initialize, test, and change the loop control variable.  The 3 parts are separated by semicolons (`;`).  Each of the three parts of a `for` loop declaration is optional (initialization, condition, and change), but the semicolons are not optional.

```java
for (initialize; test condition; change)
{
   loop body
}
```

The for-loop is almost a shortcut way to write a while loop with all three steps that you need in one line. One of the strange things about a `for` loop is that the code doesn't actually execute where you see it in the declaration.  The code in the initialization area is executed only one time before the loop begins, the test condition is checked each time through the loop and the loop continues as long as the condition is true, and the loop control variable change is done at the end of each execution of the body of the loop, just like a while loop.  When the loop condition is false, execution will continue at the next statement after the body of the loop.

![](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/Figures/ForLoopFlow.png)
*Figure 2: Control flow in a for loop*

You can compare a `while` loop to a `for` loop to understand that a `for` loop actually executes like a `while` loop does if you use the `while` loop to repeat the body of the loop a specific number of times.

![](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/Figures/compareForAndWhile.png)
*Figure 3: Showing how a for loop maps to a while loop*

 **Coding Exercise**

**▶ ActiveCode `code4_2_1`**（課文內練習，有自動測試）

Here is a for loop that counts from 1 to 5. Can you change it to count from 2 to 10?
```java
public class ForLoop
{
   public static void main(String[] args)
   {
     for(int count = 1; count <= 5; count++)
     {
        System.out.println(count);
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
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "2\n3\n4\n5\n6\n7\n8\n9\n10\n";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
}
```

</details>

**▶ ActiveCode `code4_2_2`**（課文內練習，有自動測試）

Here is a while loop that counts from 5 to 10. Run it and see what it does. Can you change it to a for-loop? Run your for-loop. Does it do the same thing?
```java
public class ForLoopFromWhile
{
   public static void main(String[] args)
   {
     int count = 5;
     while (count <= 10)
     {
        System.out.println(count);
        count++;
     }
   }
}
```

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 4.1 - For Loop

 import static org.junit.Assert.*;

 import org.junit.After;
 import org.junit.Before;
 import org.junit.Test;

 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("ForLoopFromWhile");
     }

     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "5\n6\n7\n8\n9\n10\n";

         boolean passed = getResults(expect, output, "Running main");
         assertTrue(passed);
     }

     @Test
     public void testWhile() throws IOException
     {
         String target = "while (*)";
         boolean passed = checkCodeNotContains("while loop", target);
         assertTrue(passed);
     }

     @Test
     public void testFor() throws IOException
     {
         String target = "for (int * = #; * ? #; *~)";
         boolean passed = checkCodeContains("for loop", target);
         assertTrue(passed);
     }
 }
```

</details>

> **Note**
> Two common patterns in for-loops are to count from 0 up to an number (using <) or count from 1 to the number including the number (using <=). Remember that if you start at 0 use <, and if you start at 1, use <=. The two loops below using these two patterns both run 10 times. The variable i (for index) is often used as a counter in for-loops.
>
>
> ```java
> // These loops both run 10 times
> // If you start at 0, use <
> for(int i = 0; i < 10; i++)
> {
>    System.out.println(i);
> }
> // If you start at 1, use <=
> for(int i = 1; i <= 10; i++)
> {
>    System.out.println(i);
> }
> ```
>

 **Check your understanding**

**❓ 選擇題 `q4_2_1`**

What does the following code print?

```java
for (int i = 3; i < 8; i++)
{
   System.out.print(i + " ");
}
```

- 　 (a) 3 4 5 6 7 8  — *This loop starts with i equal to 3 but ends when i is equal to 8.  *
- 　 (b) 0 1 2 3 4 5 6 7 8   — *What is i set to in the initialization area?*
- 　 (c) 8 8 8 8 8   — *This would be true if the for loop was missing the change part `(int i = 3; i < 8; )` but it does increment i in the change part `(int i = 3; i < 8; i++)`.*
- ✔ (d) 3 4 5 6 7   — *The value of i is set to 3 before the loop executes and the loop stops when i is equal to 8.  So the last time through the loop i is equal to 7.  *

**❓ 選擇題 `q4_2_2`**

What does the following code print?

```java
for (int i = 1; i <= 10; i++)
{
   System.out.print(i + " ");
}
```

- 　 (a) 3 4 5 6 7 8  — *What is i set to in the initialization area? *
- 　 (b) 0 1 2 3 4 5 6 7 8 9   — *What is i set to in the initialization area? *
- ✔ (c) 1 2 3 4 5 6 7 8 9 10  — *The value of i starts at 1 and this loop will execute until i equals 11.  The last time through the loop the value of i is 10.  *
- 　 (d) 1 3 5 7 9  — *This loop changes i by 1 each time in the change area.  *

**❓ 選擇題 `q4_2_3`**

How many times does the following method print a `*`?

```java
for (int i = 3; i <= 9; i++)
{
   System.out.print("*");
}
```

- 　 (a) 10  — *This would be true if i started at 0 and ended at 9.  Does it?*
- 　 (b) 6  — *Since i starts at 3 and the last time through the loop it is 9 the loop executes 7 times (9 - 3 + 1 = 7)*
- ✔ (c) 7  — *How many numbers are between 3 and 9 (including 3 and 9)?   *
- 　 (d) 9  — *This would be true if i started at 0 and the value of i the last time through the loop it was 8.   *

**🧩 Mixed Up（Parsons）`q4_2_4`**

The following method has the correct code to print out all the even values from 0 to the value of 10, but the code is mixed up.  Drag the blocks from the left into the correct order on the right and indent them correctly.  Even though Java doesn't require indention it is a good habit to get into. You will be told if any of the blocks are in the wrong order or not indented correctly when you click the "Check Me" button.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void printEvens()
{
   for (int i = 0;
        i <= 10;
        i+=2)
   {
      System.out.println(i);
   } // end for
} // end method
```

### Decrementing Loops

You can also count backwards in a loop starting from the last number and decrementing down to 0 or 1. All 3 parts of the loop must change to count backwards including the test of when to stop. For example, "for (int i=5; i > 0; i--)`` counts from 5 down to 1.

 **Coding Exercise**

**▶ ActiveCode `code4_2_3`**（課文內練習，有自動測試）

What do you think will happen when you run the code below?  How would it change if you changed line 11 to initialize i's value to 3? Try the Code Lens button to visualize and trace through this code.
```java
public class SongTest
{

   public static void printPopSong()
   {
      String line1 = " bottles of pop on the wall";
      String line2 = " bottles of pop";
      String line3 = "Take one down and pass it around";

      // loop 5 times (5, 4, 3, 2, 1)
      for (int i = 5; i > 0; i--)
      {
         System.out.println(i + line1);
         System.out.println(i + line2);
         System.out.println(line3);
         System.out.println((i - 1) + line1);
         System.out.println();
      }
   }

   public static void main(String[] args)
   {
      SongTest.printPopSong();
   }
}
```

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 4.1 - popSong
 import static org.junit.Assert.*;
 import org.junit.After;
 import org.junit.Before;
 import org.junit.Test;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("SongTest");
     }

     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "3 bottles of pop on the wall";

         String expect1 = expect.split("\n")[0];
         String output1 = output.split("\n")[0];

         boolean passed = output.contains(expect);
         passed = getResults(expect1, output1, "Print the song from 3", passed);
         assertTrue(passed);
     }

     @Test
     public void testMain2() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "5 bottles of pop on the wall";

         boolean passed = !output.contains(expect);

         String expect1 = expect.split("\n")[0];
         String output1 = output.split("\n")[0];

         passed = getResults(expect1, output1, "Do not start loop from 5", passed);
         assertTrue(passed);
     }
 }
```

</details>

The method **printPopSong** prints the words to a song.  It initializes the value of the variable i equal to 5 and then checks if i is greater than 0.  Since 5 is greater than 0, the body of the loop executes.  Before the condition is checked again, i is decreased by 1.  When the value in i is equal to 0 the loop stops executing.

**▶ ActiveCode `code4_2_4`**（課文內練習，有自動測試）

Can you make the loop count by 2s backwards? It should print out 5 3 1?
Remember to change all 3 parts of the for loop.   Use the CodeLens if you need to debug your code.
```java
public class ForLoop
{
   public static void main(String[] args)
   {
     for(int count = 1; count <= 5; count++)
     {
        System.out.println(count);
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
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "5\n3\n1";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
}
```

</details>

### Turtle Loops

 **Coding Exercise**

Do you remember when we used the turtle objects to draw shapes? To create a square without loops we had to repeat code to go forward and turn 90 degrees to the right 4 times like below. Can you change the code below to remove the repeated lines of code and use a loop to draw 4 sides of the square? Did you notice that the code becomes a lot shorter? You should only need 1 forward and 1 turn command in the loop. Whenever you find yourself repeating code, try to use a loop instead!

(If the code below does not work for you, you can copy the code into  this repl link (refresh page after forking and if it gets stuck) or download the files github to use in your own IDE.)

**▶ ActiveCode `code4_2_5`**（課文內練習，有自動測試）

Can you change the code below to remove the repeated lines of code and use a loop to draw 4 sides of the square?
```java
import java.util.*;
import java.awt.*;

public class TurtleDrawSquare
{
  public static void main(String[] args)
  {
      World world = new World(300,300);
      Turtle yertle = new Turtle(world);

      // Change the following code to use a for loop to draw the square
      yertle.forward();
      yertle.turn(90);
      yertle.forward();
      yertle.turn(90);
      yertle.forward();
      yertle.turn(90);
      yertle.forward();
      yertle.turn(90);

      world.show(true);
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
        super("TurtleDrawSquare");
    }

    @Test
    public void test1()
    {
       String target = "for (int * = #; * ? #; *~)";
       boolean passed = checkCodeContains("for loop", target);
       assertTrue(passed);
    }

    @Test
    public void test2()
    {
        String code = getCode();
        String forwards = ".forward()";

        int count = countOccurences(code, forwards);

        boolean passed = count == 1;

        passed = getResults("1 forward()", "" + count  + " forward()", "Should only need forward() once", passed);
        assertTrue(passed);
    }

    @Test
    public void test3()
    {
        String code = getCode();
        String forwards = ".turn(90)";

        int count = countOccurences(code, forwards);

        boolean passed = count == 1;

        passed = getResults("1 turn(90)", "" + count  + " turn(90)", "Should only need turn(90) once", passed);
        assertTrue(passed);
    }
}
```

</details>

###  Programming Challenge : Turtles Drawing Shapes

In the last exercise, you used a for-loop to have the turtle draw a square. Use the Active Code window below or this repl link to have yertle draw the following shapes using loops.

1. Have yertle draw an equilateral triangle using a loop. How many times should the loop run? Remember that it ran 4 times for a square, so how many for a triangle? What angle should you use for the turns? One way to figure this out is to notice that to complete a shape, all the exterior angles should add up to 360 degrees. So, for a square 4x90 = 360.

2. Have yertle draw a pentagon using a loop. A pentagon has 5 sides. What external angle should you use for the turns? Remember they have to add up to 360 degrees.

3. Create a variable n that holds the number of sides for any polygon, and use n in your loop. Can you have the loop draw a variety of shapes by just changing the value of the variable n? The power of abstraction! Can you draw a 9 sided nonagon? (Note that if the turtle runs into walls, it stays there and will mess up the shape, so you may have to move the turtle or go forward smaller amounts).

**▶ ActiveCode `code4_2_6`**（Programming Challenge，有自動測試）

Use a for-loop to draw a triangle. Then, change it to a pentagon. Then change it to draw any polygon using a variable n that holds the number of sides. Note that the angles in the turns have to add up to 360.
```java
import java.util.*;
import java.awt.*;

public class TurtleDrawShapes
{
  public static void main(String[] args)
  {
      World world = new World(400,400);
      Turtle yertle = new Turtle(world);
      yertle.penUp();  // move a little to the left
      yertle.moveTo(100,200);
      yertle.penDown();
      yertle.setColor(Color.blue);

      // Add your loop here!
      yertle.forward(100);
      yertle.turn(90);

      world.show(true);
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
        super("TurtleDrawShapes");
    }

    @Test
    public void test1()
    {
       String target = "for (int * = *; * ? *; *~)";
       boolean passed = checkCodeContains("for loop", target);
       assertTrue(passed);
    }

    @Test
    public void test2()
    {
        String code = getCode();
        String forwards = ".forward(";

        int count = countOccurences(code, forwards);

        boolean passed = count == 1;

        passed = getResults("1 forward(...)", "" + count  + " forward(...)", "Should only need forward() once", passed);
        assertTrue(passed);
    }

    @Test
    public void test3()
    {
        String code = getCode();
        String forwards = ".turn(";

        int count = countOccurences(code, forwards);

        boolean passed = count == 1;

        passed = getResults("1 turn(...)", "" + count  + " turn(...)", "Should only need turn(...) once", passed);
        assertTrue(passed);
    }

    @Test
    public void test4()
    {
        String code = getCode();
        String forwards = "int n";

        int count = countOccurences(code, forwards);

        boolean passed = count == 1;

        passed = getResults("true", "" + passed, "Declare int n", passed);
        assertTrue(passed);
    }

    @Test
    public void test5()
    {
        String code = getCode();
        String test = "360/n";

        int count = countOccurences(code.replaceAll(" ",""), test);
        boolean passed = count == 1;

        passed = getResults("true", "" + passed, "Calculates angle correctly using n", passed);
        assertTrue(passed);
    }
}
```

</details>

### Summary

- There are three parts in a for loop header: the initialization, the test condition (a Boolean expression), and an increment or decrement statement to change the loop control variable.

- In a for loop, the initialization statement is only executed once before the evaluation of the test Boolean expression. The variable being initialized is referred to as a **loop control variable**.

- In each iteration of a for loop, the increment or decrement statement is executed after the entire loop body is executed and before the Boolean expression is evaluated again.

- A for loop can be rewritten into an equivalent while loop and vice versa.

---

<!-- source: Unit4-Iteration/topic-4-3-strings-loops.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/topic-4-3-strings-loops.html)

## Loops and Strings

Loops are often used for **String Traversals** or **String Processing** where the code steps through a string character by character. In lesson 2.6 and 2.7, we learned to use String objects and built-in string methods to process strings. In this lesson, we will write our own loops to process strings.

Remember that strings are a sequence of characters where each character is at a position or **index** starting at 0.

![a string with the position (index) shown above each character](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/Figures/stringIndicies.png)
*Figure 1: A string with the position (index) shown above each character*

> **Note**
> The first character in a Java String is at index 0 and the last characters is at **length()** - 1. So loops processing Strings should start at 0!

The String methods (previously covered in unit 2.7) that are most often used to process strings are:

- **int length()** : returns the number of characters in a String object.

- **int indexOf(String str)** : returns the index of the first occurrence of str; returns -1 if not found.

- **String substring(int from, int to)** : returns the substring beginning at index from  and ending at index (to – 1). Note that s.substring(i,i+1) returns the character at index i.

- **String substring(int from)** : returns substring(from, length()).

### While Find and Replace Loop

A while loop can be used with the String indexOf method to find certain characters in a string and process them, usually using the substring method.

```java
String s = "example";
int i = 0;
// while there is an a in s
while (s.indexOf("a") >= 0)
{
  // Find and save the next index for an a
  i = s.indexOf("a");
  // Process the string at that index
  String ithLetter = s.substring(i,i+1);
  ...
}
```

The example in the mixed up code below finds and removes all the letter a's in a string. You can watch it in action in this Java visualizer1.

 **Check Your Understanding**

**🧩 Mixed Up（Parsons）`q4_3_1`**

The following program removes all the a's from a string, but the code is mixed up.  Drag the blocks from the left area into the correct order in the right area.  Click on the "Check Me" button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void main(String[] args)
{
   String s = "are apples tasty without an a?";
   int index = 0;
   System.out.println("Original string: " + s);
   // while there is an a in s
   while (s.indexOf("a") >= 0)
   {
      // Find the next index for an a
      index = s.indexOf("a");
      // Remove the a at index by concatenating
      // substring up to index and then rest of the string.
      s = s.substring(0,index) +
          s.substring(index+1);
   } // end loop
   System.out.println("String with a's removed:" + s);
} // end method
```

Google has been scanning old books and then using software to read the scanned text.  But, the software can get things mixed up like using the number 1 for the letter l. Try the code below (and in the Java visualizer) to clean up scanning mistakes like this.

 **Coding Exercise**

The following code loops through a string replacing all 1's with l's.  Trace through the code below with a partner and explain how it works on the given message.  You can run it line by line in the Java visualizer. Note that indexOf here can work repeatedly to find the next occurrence of a 1 because they are replaced as soon as they are found.

**▶ ActiveCode `code4_3_1`**（課文內練習，有自動測試）

Change the code to add code for a counter variable to count the number of 1's replaced in the message and print it out. Change the message to have more mistakes with 1's to test it.
```java
public class FindAndReplace
{
   public static void main(String[] args)
   {
     String message = "Have a 1ong and happy 1ife";
     int index = 0;

     // while more 1's in the message
     while (message.indexOf("1") >= 0)
     {
        // Find the next index for 1
        index = message.indexOf("1");
        System.out.println("Found a 1 at index: " + index);
        // Replace the 1 with a l at index by concatenating substring up to index and then the rest of the string.
        String firstpart = message.substring(0,index);
        String lastpart = message.substring(index+1);
        message = firstpart + "l" + lastpart;
        System.out.println("Replaced 1 with l at index " + index);
        System.out.println("The message is currently " + message + " but we aren't done looping yet!");
     }
     System.out.println("Cleaned text: " + message);
   }
}
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 4.3.1 - While Loop FindAndReplace lclw1
 import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("FindAndReplace");
     }

     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main").trim();
         String expect = "Found a 1 at index: 7\n" +
             "Replaced 1 with l at index 7\n" +
             "The message is currently Have a long and happy 1ife but we aren't done looping yet!\n" +
             "Found a 1 at index: 22\n" +
             "Replaced 1 with l at index 22\n" +
             "The message is currently Have a long and happy life but we aren't done looping yet!\n" +
             "Cleaned text: Have a long and happy life\n";

         boolean pass = !output.equals(expect.trim());

         boolean passed = getResults(expect, output, "Output should be different", pass);
         assertTrue(passed);
      }
     }
```

</details>

### For Loops: Reverse String

For-loops can also be used to process strings, especially in situations where you know you will visit every character.

> **Note**
> While loops are often used with strings when you are looking for a certain character or substring in a string and do not know how many times the loop needs to run. For loops are used when you know you want to visit every character.

For loops with strings usually start at 0 and use the string's length() for the ending condition to step through the string character by character.

```java
String s = "example";
// loop through the string from 0 to length
for(int i=0; i < s.length(); i++)
{
   String ithLetter = s.substring(i,i+1);
   // Process the string at that index
   ...
}
```

 **Check Your Understanding**

**🧩 Mixed Up（Parsons）`q4_3_2`**

The following main method has the correct code to count the number of e's in a string, but the code is mixed up.  Drag the blocks from the left area into the correct order in the right area.  Click on the "Check Me" button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void main(String[] args)
{
   String message = "e is the most frequent English letter.";
   int count = 0;
   for(int i=0; i < message.length(); i++)
   {
      if (message.substring(i,i+1).equalsIgnoreCase("e"))
         count++;
   }
     System.out.println(count);
}
```

Here is a for-loop that creates a new string that reverses the string s.  We start with a blank string sReversed and build up our reversed string in that variable by copying in characters from the string s. You can also run this code in this Java visualizer link or by clicking on the Code Lens button below.

 **Coding Exercise**

**▶ ActiveCode `code4_3_2`**（課文內練習，有自動測試）

What would happen if you started the loop at 1 instead? What would happen if you used <= instead of <? What would happen if you changed the order in which you added the ithLetter in line 12?
```java
public class ReverseString
{
   public static void main(String[] args)
   {
     String s = "Hello";
     String sReversed = "";
     String ithLetter;

     for(int i=0; i < s.length(); i++) {
         ithLetter = s.substring(i,i+1);
         // add the letter at index i to what's already reversed.
         sReversed = ithLetter + sReversed;
     }
     System.out.println(s + " reversed is " + sReversed);
   }
 }
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 4.3 - ReverseString
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
    public RunestoneTests() {
        super("ReverseString");
    }

    @Test
    public void testMain() throws IOException
    {
        String origCode = "public class ReverseString {    public static void main(String[] args)    {      String s = \"Hello\";      String sReversed = \"\";      String ithLetter;       for(int i=0; i < s.length(); i++) {          ithLetter = s.substring(i,i+1);          // add the letter at index i to what's already reversed.          sReversed = ithLetter + sReversed;      }      System.out.println(s + \" reversed is \" + sReversed);    }  }";

        boolean passed = codeChanged(origCode);
        assertTrue(passed);
    }
}
```

</details>

###  Programming Challenge : String Replacement Cats and Dogs

Are you a cat person or a dog person? The code below prints a nice message about cats, but if you're a dog person, you might not agree.

1. Write some code below that changes every occurrence of "cat" to "dog" in the message. This code will be more like the first program in this lesson where we replaced 1's with l's.

2. (Optional - not autograded) add a counter to count the number of replacements and print it out.

3. (Optional - challenging and not autograded) What if you like both cats and dogs? After you replace "cat" with "dog", add another loop that looks for the word "dogs" and adds " and cats" to it. Do not replace "dog", just replace "dogs". This will just replace the first sentence in the example below but you can add other sentences to test. For this loop, you will need to use a special version of indexOf that searches from a given index, so that you don't end up with an infinite loop that keeps finding the first "dogs". Make sure you add a variable **fromIndex** that is initialized to 0 and that is changed each time through the loop to skip over the last word that was found.

   - **int indexOf(String target, int fromIndex)** searches left-to-right for the target substring, but starts the search at the given fromIndex.

**▶ ActiveCode `code4_3_3`**（Programming Challenge，有自動測試）

Write a while loop that replaces every occurrence of "cat" in the message with "dog" using the indexOf and substring methods.
```java
public class ChallengeReplace
{
  public static void main(String[] args)
  {
     String message = "I love cats! I have a cat named Coco. My cat's very smart!";

     // Write a loop here that replaces every occurrence of "cat"
     // in the message with "dog", using indexOf and substring.

     System.out.println(message);
   }
}
```

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 4.3.3 - String Replacement - ChallengeReplace

 import static org.junit.Assert.*;

 import org.junit.After;
 import org.junit.Before;
 import org.junit.Test;

 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("ChallengeReplace");
     }

     @Test
     public void test1() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "I love cats! I have a cat named Coco. My cat's very smart!".replaceAll("cat","dog");

         boolean passed = getResults(expect, output, "Running main");
         assertTrue(passed);
     }

     @Test
     public void testWhile() throws IOException
     {
         String target = "while(";
         boolean passed = checkCodeContains("while loop", target);
         assertTrue(passed);
     }

     @Test
     public void testSubString()
     {
         String target = "substring(";
         boolean passed = checkCodeContains("substring", target);
         assertTrue(passed);
     }

     @Test
     public void testReplace() throws IOException
     {
         String target = ".replace";
         boolean passed = checkCodeNotContains("shortcut replace", target);
         assertTrue(passed);
     }

 }
```

</details>

### Summary

- Loops can be used to traverse or process a string.

There are standard algorithms that utilize String traversals to:

* Find if one or more substrings has a particular property
* Determine the number of substrings that meet specific criteria
* Create a new string with the characters reversed

For more practice with string processing, see the Free Response Question in the Practice and Summary section of this unit.

---

<!-- source: Unit4-Iteration/topic-4-4-nested-loops.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/topic-4-4-nested-loops.html)

## Nested For Loops

A **nested loop** has one loop inside of another.  These are typically used for working with two dimensions such as printing stars in rows and columns as shown below.   When a loop is nested inside another loop, the inner loop is runs many times inside the outer loop. In each iteration of the outer loop, the inner loop will be re-started. The inner loop must finish all of its iterations before the outer loop can continue to its next iteration.

![](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/Figures/nestedloops.png)
*Figure 1: Nested Loops*

 **Coding Exercises**

What does the following code print out? Watch the code run in the  Java visualizer by clicking the CodeLens button and then forward. Notice how the inner loop is started over for each row. Can you predict how many rows and columns of stars there will be?

**▶ ActiveCode `code4_4_1`**（課文內練習，有自動測試）

Can you change the code to be a 10x8 rectangle? Try replacing line 10 with this print statement to see the rows and columns: System.out.print(row + "-" + col + " ");
```java
public class NestedLoops
{

   public static void main(String[] args)
   {
       for (int row = 1; row <= 3; row++)
       {
           for (int col = 1; col <= 5; col++)
           {
               System.out.print("*");
           }
           System.out.println();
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
         super("NestedLoops");
     }

     @Test
     public void test1()
     {
         String orig = "public class NestedLoops\n{\n\n   public static void main(String[] args)\n   {\n       for (int row = 1; row <= 3; row++)\n       {\n           for (int col = 1; col <= 5; col++)\n           {\n               System.out.print(\"*\");\n           }\n           System.out.println();\n       }\n   }\n}\n";

         boolean passed = codeChanged(orig);
         assertTrue(passed);
     }

     @Test
     public void test2()
     {
       boolean passed = checkCodeContains("10 rows","row <= 10")
            && checkCodeContains("8 columns","col <= 8");
       assertTrue(passed);
     }
 }
```

</details>

 **Check your understanding**

**❓ 選擇題 `q4_4_1`**

What does the following code print?

```java
for (int i = 1; i < 7; i++)
{
    for (int y = 1; y <= 5; y++)
    {
        System.out.print("*");
    }
    System.out.println();
}
```

- 　 (a) A rectangle of 7 rows with 5 stars per row.  — *This would be true if i was initialized to 0.  *
- 　 (b) A rectangle of 7 rows with 4 stars per row.  — *This would be true if i was initialized to 0 and the inner loop continued while `y < 5`.*
- ✔ (c) A rectangle of 6 rows with 5 stars per row.  — *The outer loop runs from 1 up to 7 but not including 7 so there are 6 rows and the inner loop runs 1 to 5 times including 5 so there are 5 columns.  *
- 　 (d) A rectangle of 6 rows with 4 stars per row.  — *This would be true if the inner loop continued while `y < 5`.    *

**❓ 選擇題 `q4_4_2`**

What does the following code print?

```java
for (int i = 0; i < 5; i++)
{
    for (int j = 3; j >= 1; j--)
    {
        System.out.print("*");
    }
    System.out.println();
}
```

- 　 (a) A rectangle of 4 rows with 3 star per row.  — *This would be true if i was initialized to 1 or ended at 4.  *
- ✔ (b) A rectangle of 5 rows with 3 stars per row.  — *Yes, the outer loop runs from 0 up to 5 but not including 5 so there are 5 rows and the inner loop runs from 3 down to 1 so 3 times.  *
- 　 (c) A rectangle of 4 rows with 1 star per row.  — *The inner loop runs 3 times when j is 3, 2, and then 1, so there are 3 stars per row.  *
- 　 (d) The loops have errors.  — *Try the code in an Active Code window and you will see that it does run.    *

**🧩 Mixed Up（Parsons）`q4_4_3`**

The main method in the following class should print 10 rows with 5 `*` in each row.   But, the blocks have been mixed up and include **one extra block** that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        for (int x = 0; x < 10; x++)
        {
            for (int y = 0; y < 5; y++)
            {
// ✗ 干擾方塊：for (int y = 0; y <= 5; y++)
//   {
                System.out.print("*");
            }
            System.out.println();
        }
    }
}
```

 **Coding Exercise**

Try a nested loop with turtles! If the code below does not work in your browser, you can copy the code into  this repl link (refresh page after forking and if it gets stuck) or download the files github to use in your own IDE.

**▶ ActiveCode `code4_4_2`**（課文內練習，有自動測試）

The turtle below is trying to draw a square many times to create a snowflake pattern. Can you change the outer loop so that the pattern completes all the way around? Try different ending values for the counter i to find the smallest number that works between 5 and 15.
```java
import java.util.*;
import java.awt.*;

public class TurtleDrawSnowflake
{
  public static void main(String[] args)
  {
      World world = new World(300,300);
      Turtle yertle = new Turtle(world);
      yertle.setColor(Color.blue);

      for (int i = 1; i <= 5; i++) {

         // inner loop draws a square
         for(int sides = 1; sides <= 4; sides++) {
             yertle.forward();
             yertle.turn(90);
         }
         // turn a little before drawing square again
         yertle.turn(30);
      }
      world.show(true);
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
        super("TurtleDrawSnowflake");
    }

    @Test
    public void test1()
    {
        String orig = "import java.util.*;\nimport java.awt.*;\n\npublic class TurtleDrawSnowflake\n{\n  public static void main(String[] args)\n  {\n      World world = new World(300,300);\n      Turtle yertle = new Turtle(world);\n      yertle.setColor(Color.blue);\n\n      for (int i = 1; i <= 5; i++) {\n\n         // inner loop draws a square\n         for(int sides = 1; sides <= 4; sides++) {\n             yertle.forward();\n             yertle.turn(90);\n         }\n         // turn a little before drawing square again\n         yertle.turn(30);\n      }\n      world.show(true);\n  }\n}\n";

        boolean passed = codeChanged(orig);
        assertTrue(passed);
    }

    @Test
    public void test2()
    {
      boolean passed = false;
      String code = getCode();
      int find = code.indexOf("i <=");
      if (find != -1) {
        int end = code.indexOf(";", find);
        String s = code.substring(find+5,end);
        int max = 0;
        try {
          max = Integer.parseInt(s);
        } catch (NumberFormatException e) {
             System.out.println("Couldn't parse int");        }
        passed = max >= 12;
        getResults("i <= ?;", "i <= " + max + ";", "Iterations complete drawing", passed);
      }
      else
        getResults("i <= ?;", "i <= ", "Could not find number of iterations - check spacing", passed);
      assertTrue(passed);
    }
}
```

</details>

###  Programming Challenge : Turtle Snowflakes

In the last exercise, you used nested for-loops to have the turtle draw a square repeatedly to make a snowflake. Use the Active Code window below or this repl link to have yertle draw the following shapes using nested loops.

1. Complete the code in the active code window below to draw a snowflake of triangles. How many times did you need to run the outer loop to go all the way around?

2. In the exercise above, you figured out how many times to run the outer loop to finish the snowflake. You may have noticed that the number of times the loop needs to run is related to the angle you turn before drawing the next triangle (30 degrees). These turns have to add up to 360 degrees to go all the way around. Create a variable called **turnAmount** to use instead of 30 in the last turn command and change it to a different value (try 45 or 15). Change the outer loop so that it runs the number of times needed by using a formula with this turnAmount variable and 360. Can you draw a snowflake using more or less triangles than before?

3. Create another variable called **n** for the number of sides in the polygon the inner loop draws. Change the angle in the inner loop to also use a formula with 360 and this new variable. Can you change your snowflake to draw squares or pentagons instead? (Note this may overwhelm the Active Code server, so you may need to switch to using this repl link or your own IDE).

4. Let's add some more color! Add an if/else statement that changes the Color of the pen before the inner loop depending on whether the outer loop variable is odd or even. Remember that even numbers have no remainder when divided by 2.

5. Be creative and design a unique snowflake!

**▶ ActiveCode `code4_4_3`**（Programming Challenge，有自動測試）

Use nested for-loops to have the turtle draw a snowflake of polygons. Use the variable turnAmount to turn after each shape and the variable n for the sides of the polygon.
```java
import java.util.*;
import java.awt.*;

public class TurtleSnowflakes
{
  public static void main(String[] args)
  {
      World world = new World(300,300);
      Turtle yertle = new Turtle(world);
      yertle.setColor(Color.blue);

      // Use this variable in the loops
      int turnAmount = 30;

      // 1. Write a for loop that runs many times
      // 2. Change it to use turnAmount to figure out how many times to run

         // 1 & 2. Write an inner loop that draws a triangle
         // 3. Then change it to be any polygon with a variable n

         // turn turnAmount degrees before drawing the polygon again

         // 4. Add an if statement that changes the colors depending on the loop variables

      world.show(true);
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
        super("TurtleSnowflakes");
    }

    @Test
    public void test1()
    {
        String orig = "import java.util.*;\nimport java.awt.*;\n\npublic class TurtleSnowflakes\n{\n  public static void main(String[] args)\n  {\n      World world = new World(300,300);\n      Turtle yertle = new Turtle(world);\n      yertle.setColor(Color.blue);\n\n      // Write a for loop that runs many times\n\n         // Write an inner loop that draws a triangle\n\n\n\n         // turn 30 degrees before drawing triangle again\n\n\n      world.show(true);\n  }\n}\n";

        boolean passed = codeChanged(orig);
        assertTrue(passed);
    }

    @Test
    public void test2() {
        String code = getCode();
        String target = "for (int * = #; * ? *; *~)";

        int num = countOccurencesRegex(code, target);

        boolean passed = num == 2;

        getResults("2", ""+num, "2 For loops (nested)", passed);
        assertTrue(passed);
    }

    @Test
    public void test3() {
         boolean passed = checkCodeContains("if statement to change colors", "if");
          assertTrue(passed);
    }

    @Test
        public void test4()
        {
            String code = getCode();
            String forwards = ".forward(";

            int count = countOccurences(code, forwards);

            boolean passed = count == 1;

            passed = getResults("1 forward(...)", "" + count  + " forward(...)", "Should only need forward() once", passed);
            assertTrue(passed);
        }

        @Test
        public void test5()
        {
            String code = getCode();
            String forwards = ".turn(";

            int count = countOccurences(code, forwards);

            boolean passed = count == 2;

            passed = getResults("2 turn(...)", "" + count  + " turn(...)", "Should only need turn(...) twice", passed);
            assertTrue(passed);
        }

        @Test
        public void test6()
        {
             boolean passed = checkCodeContains("Calculates number of iterations using turnAmount", "360/turnAmount");
             assertTrue(passed);
        }
}
```

</details>

### Summary

- Nested iteration statements are iteration statements that appear in the body of another iteration statement.

- When a loop is nested inside another loop, the inner loop must complete all its iterations before the outer loop can continue.

---

<!-- source: Unit4-Iteration/topic-4-5-loop-analysis.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/topic-4-5-loop-analysis.html)

## Loop Analysis

In this lesson, you will practice tracing through code with loops and analyzing loops to determine how many times they run.

### Tracing Loops

Let's practice tracing through loops with many variables. Remember to make a tracing table to keep track of all the variables, the iterations, and the output.

 **Coding Exercise**

Here is a complex loop.  See if you can trace the code on paper by making a tracing table to predict what the code will do when you run it. Click on the this Java visualizer link or the Code Lens button to help you step through the code.

**▶ ActiveCode `code4_5_1`**（課文內練習，有自動測試）

Can you trace through this code? Add in output statements `System.out.println("var1: " + var1 + " var2: " + var2);` before the loop and inside the loop at the end to keep track of the variables and run. Click on the Code Lens button to visualize the code step by step.
```java
public class Trace
{
    public static void main(String[] args)
    {
        int var1 = 3;
        int var2 = 2;

        while ((var2 != 0) && ((var1 / var2) >= 0))
        {
            var1 = var1 + 1;
            var2 = var2 - 1;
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
   public void testMain() throws IOException
   {
     String output = getMethodOutput("main");
     String expect = "var1: 3 var2: 2\nvar1: 4 var2: 1\nvar1: 5 var2: 0\n";
     boolean passed = getResults(expect, output, "Expected output from main", true);
     assertTrue(passed);
   }
 }
```

</details>

Did your trace table look like the following?

![](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/Figures/whileLoopTrace.png)
*Figure 1: A table showing the values of all of the variables each time through the loop.  The 0 means before the first loop.*

 **Check your understanding**

**❓ 選擇題 `q4_5_1`**

What are the values of var1 and var2 when the code finishes executing?

```java
int var1 = 0;
int var2 = 2;

while ((var2 != 0) && ((var1 / var2) >= 0))
{
   var1 = var1 + 1;
   var2 = var2 -1;
}
```

- 　 (a) var1 = 1, var2 = 1  — *The loop stops one of two ways, when var2 = 0 or when var1 / var2 = 0 - neither is true in this case*
- ✔ (b) var1 = 2, var2 = 0  — *The loop stopped because var2 = 0.  After the first execution of the loop var1 = 1 and var2 = 1.  After the second execution of the loop var1 = 2 and var2 = 0.  This stops the loop and doesn't execute the second part of the complex conditional.*
- 　 (c) var1 = 3, var2 = -1  — *The loop stops one of two ways, when var2 = 0 or when var1 / var2 = 0 - neither is true in this case*
- 　 (d) var1 = 0, var2 = 2  — *The loop stops one of two ways, when var2 = 0 or when var1 / var2 = 0 - neither is true in this case*
- 　 (e) The loop will cause a run-time error with a division by zero  — *Even though var1 = 2 and var2 = 0 when the conditional is executed the first condition is true so the rest of the complex conditional won't execute.  *

**❓ 選擇題 `q4_5_2`**

What are the values of x and y when the code finishes executing?

```java
int x = 2;
int y = 5;

while (y > 2 && x < y)
{
   x = x + 1;
   y = y - 1;
}
```

- 　 (a) x = 5, y = 2  — *This would be true if the and (&&) was an or (||) instead.  But in a complex conditional joined with and (&&) both conditions must be true for the condition to be true.*
- 　 (b) x = 2, y = 5  — *This would be true if the loop never executed, but both conditions are true so the loop will execute.*
- 　 (c) x = 5, y = 2  — *This would be true if the values were swapped, but they are not.*
- 　 (d) x = 3, y = 4  — *This would be true the loop only executed one time, but it will execute twice.*
- ✔ (e) x = 4, y = 3  — *The first time the loop changes to x = 3, y = 4, the second time x = 4, y = 3 then the loop will stop since x is not less than y anymore.  *

### Counting Loop Iterations

Loops can be also analyzed to determine how many times they run.  This is called **run-time analysis** or a **statement execution count**.

 **Coding Exercise**

**▶ ActiveCode `code4_5_2`**（課文內練習，有自動測試）

How many stars are printed out in this loop? How many times does the loop run? Figure it out on paper before you run the code.
```java
public class CountLoop
{

   public static void main(String[] args)
   {
       for (int i = 3; i < 7; i++)
            System.out.print("*");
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
   public void testMain() throws IOException
   {
     String output = getMethodOutput("main");
     String expect = "****\n";
     boolean passed = getResults(expect, output, "Expected output from main");
     assertTrue(passed);
   }
 }
```

</details>

If you made a trace table, you would know that the loop runs when i = 3, 4, 5, 6 but finishes as soon as i becomes 7 since that is not less than 7. So, the loop runs 4 times. Or you can use the shortcut formula in the note below.

> **Note**
> The number of times a loop executes can be calculated by *(largestValue - smallestValue + 1)*.
>
> - If the loop uses counter <= limit, limit is the largest value.
> - If the loop uses counter < limit, limit-1 is the largest value that allows the loop to run.

In the code above the largest value that allows the loop to run is 6 (which is the largest value < 7) and the smallest value that allows the loop to execute is 3 so this loop executes (6 - 3 + 1 = 4 times).

 **Coding Exercise**

**▶ ActiveCode `code4_5_3`**（課文內練習，有自動測試）

How many stars are printed out by the following loops? How many times do the loops run? Calculate on paper before you run the code.
```java
public class NestedLoops
{

   public static void main(String[] args)
   {
       for (int row = 0; row < 5; row++)
       {
           for (int col = 0; col < 10; col++)
           {
               System.out.print("*");
           }
           System.out.println();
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
   public void testMain() throws IOException
   {
     String output = getMethodOutput("main");
     String expect = "**********\n**********\n**********\n**********\n**********\n";
     boolean passed = getResults(expect, output, "Expected output from main");
     assertTrue(passed);
   }
 }
```

</details>

> **Note**
> The number of times a nested for loop body is executed is the number of times the outer loop runs multiplied by the number of times the inner loop runs (outer loop runs * inner loop runs).

For the example above, the outer loop executes 4-0+1= 5 times and the inner 9-0+1=10 times so the total is 5 * 10 = 50.

###  Programming Challenge : Analyzing Loops

Do the following exercises. Make sure you draw the trace tables keeping track of all the variables in the loops. Use the formulas to determine how many times the loops run. If your group finishes early, do some of the multiple-choice problems in the 4.6 Practice and Summary section of this unit.

**❓ 選擇題 `q4_5_3`**

How many times does the following code print a `*`?

```java
for (int i = 3; i < 8; i++)
{
    for (int y = 1; y < 5; y++)
    {
        System.out.print("*");
    }
    System.out.println();
}
```

- 　 (a) 40  — *This would be true if the outer loop executed 8 times and the inner 5 times, but what is the initial value of `i`?   *
- ✔ (b) 20  — *The outer loop executes 7-3+1=5 times and the inner 4-1+1=4 so this will print 5 * 4 = 20 stars.  *
- 　 (c) 24  — *This would be true if the outer loop executed 6 times such as if it was `i <= 8`. *
- 　 (d) 30  — *This would be true if the inner loop executed 5 times such as if it was `y <= 5`.  *

**❓ 選擇題 `q4_5_4`**

What does the following code print?

```java
for (int i = 2; i < 8; i++)
{
    for (int y = 1; y <= 5; y++)
    {
        System.out.print("*");
    }
    System.out.println();
}
```

- 　 (a) A rectangle of 8 rows with 5 stars per row.  — *This would be true if i was initialized to 0.  *
- 　 (b) A rectangle of 8 rows with 4 stars per row.  — *This would be true if i was initialized to 0 and the inner loop continued while `y < 5`.*
- ✔ (c) A rectangle of 6 rows with 5 stars per row.  — *The outer loop executes 8-2+1=6 times so there are 6 rows and the inner loop executes 5-1+1=5 times so there are 5 columns.  *
- 　 (d) A rectangle of 6 rows with 4 stars per row.  — *This would be true if the inner loop continued while `y < 5`.    *

**❓ 選擇題 `q4_5_5`**

What does the following print?

```java
for (int i = 3; i <= 9; i++)
{
   for (int j = 6; j > 0; j--)
   {
       System.out.print("*");
   }
   System.out.println();
}
```

- 　 (a) A rectangle of 9 rows and 5 stars per row.  — *Did you notice what i was initialized to?  *
- 　 (b) A rectangle of 6 rows and 6 stars per row.  — *It would print 6 rows if it was `i < 9`.  *
- 　 (c) A rectangle of 7 rows and 5 stars per row.  — *It would print 5 stars per row if it was `j > 1`.  *
- ✔ (d) A rectangle of 7 rows and 6 stars per row.  — *The outer loop executes 9 - 3 + 1 = 7 times and the inner 6 - 1 + 1 = 6 times. *

**❓ 選擇題 `q4_5_6`**

Consider the following code segment. How many times is the string "Hi!" printed as a result of executing the code segment?

```java
int i = 0;
while (i <= 4)
{
  for (int j = 0; j < 3; j++)
  {
    System.out.println("Hi!");
  }
  i++;
}
```

- ✔ (a) 15  — *The outer loop executes 4-0+1=5 times and the inner loop 2-0+1=3, so hi is printed 5*3 = 15 times  *
- 　 (b) 12  — *The outer loop runs 5 times for i = 0, 1, 2, 3, 4.  *
- 　 (c) 10  — *The inner loop runs 3 times for j = 0, 1, 2.*
- 　 (d) 8  — *The outer loop runs 5 times for i = 0, 1, 2, 3, 4.*

### Summary

- A trace table can be used to keep track of the variables and their values throughout each iteration of the loop.

- We can determine the number of times a code segment will execute with a **statement execution count**. This is called **run-time analysis**.

- The number of times a loop executes can be calculated by (largestValue - smallestValue + 1) where these are the largest and smallest values of the loop counter variable possible in the body of the loop.

- The number of times a nested for-loop runs is the number of times the outer loop runs **times** the number of times the inner loop runs.

---

<!-- source: Unit4-Iteration/topic-4-6-summary.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/topic-4-6-summary.html)

## Unit 4 Summary

In this chapter you learned about **loops**.  **Loops** are used to repeat a statement or block of statements inside a pair of curly braces.

### Vocabulary Practice

**✏️ 配對題 `q4_6_1`**
Drag the definition from the left and drop it on the correct concept on the right.  Click the "Check Me" button to see if you are correct
- a loop that repeats while a Boolean condition is true ↔ while loop
- a loop that has three parts: initialization, condition, and change ↔ for loop
- one loop inside of another ↔ nested loop

**✏️ 配對題 `q4_6_2`**
Drag the definition from the left and drop it on the correct method on the right.  Click the "Check Me" button to see if you are correct.
- the statement or block of statements following a loop header that is repeated ↔ body of a loop
- a loop that never ends ↔ infinite loop
- writing down the values of variables for each execution of the loop body ↔ trace code

### Concept Summary

- **Body of a Loop** - The single statement or a block of statements that *can* be repeated (a loop may not execute at all if the condition is false to start with). In Java the body of the loop is either the first statement following a `while` or `for` loop is the body of the loop or a block of statements enclosed in `{` and `}`.
- **For Loop** - A loop that has a header with 3 optional parts: initialization, condition, and change.  It does the initialization one time before the body of the loop executes, executes the body of the loop if the condition is true, and executes the change after the body of the loop executes before checking the condition again.
- **Infinite Loop** - A loop that never ends.
- **Loop** - A way to repeat one or more statements in a program.
- **Nested Loop** - One loop inside of another.
- **Out of Bounds error** - A run-time error that occurs when you try to access past the end of a string or list in a loop.
- **Trace Code** - Writing down the values of the variables and how they change each time the body of the loop executes.
- **While Loop** - A loop that repeats while a Boolean expression is true.

### Java Keyword Summary

- **while** - used to start a while loop
- **for** - used to start a for loop or a for each loop
- **System.out.println(variable)** - used to print the value of the variable.  This is useful in tracing the execution of code and when debugging.

For more practice, see this Quizlet.

### Common Mistakes

-  Forgetting to change the thing you are testing in a `while` loop and ending up with an infinite loop.

-  Getting the start and end conditions wrong on the `for` loop. This will often result in you getting an **out of bounds error**.  An **out of bounds** error occurs when you try to access past the end of a string.

-  Jumping out of a loop too early by using one or more return statements inside of the loop.

Here is an example of a while loop that doesn't ever change the value in the loop so it never ends.  The code should count down from 3 to 1. If you run it refresh the page to stop it.  Fix it.

**▶ ActiveCode `code4_6_1`**（課文內練習）

```java
public class Test
{
   public static void main(String[] args)
   {
       int x = 3;
       while (x > 0)
       {
          System.out.println(x);
       }
   }
}
```

Here is an example of going past the bounds of a string.  This code should double all but the first and last letter in message.  Fix the code so that it doesn't cause an out of bounds an error.

**▶ ActiveCode `code4_6_2`**（課文內練習）

```java
public class Test
{
   public static void main(String[] args)
   {
       String result = "";
       String message = "watch out";
       int pos = 0;
       while (pos < message.length())
       {
          result = result + message.substring(pos,pos+2);
          pos = pos + 1;
       }
       System.out.println(result);
   }
}
```

---

<!-- source: Unit4-Iteration/topic-4-7-practice-mixed-code.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/topic-4-7-practice-mixed-code.html)

## Mixed Up Code Practice

Try to solve each of the following. Click the *Check* button to check each solution.  You will be told if your solution is too short, has a block in the wrong order, or you are using the wrong block.  Some of the problems have an extra block or two that aren't needed in the correct solution.  Try to solve these on your phone or other mobile device!

**🧩 Mixed Up（Parsons）`q4_7_1`**

The following program segment should print out all the values from 20 to 30 (20, 21, 22, ... 30). But, the blocks have been mixed up.  Drag the blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
int x = 20;
while (x <= 30) {
    System.out.println(x);
    x++;
}
```

**🧩 Mixed Up（Parsons）`q4_7_2`**

The following program segment should print a countdown from 15 to 0 (15, 14, 13, ... 0).  But the blocks have been mixed up and include **one extra block** that is not needed in a correct solution.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        for (int i = 15; i >=0; i--)
// ✗ 干擾方塊：for (int i = 15; i > 0; i--)
            System.out.println(i);
    }
}
```

**🧩 Mixed Up（Parsons）`q4_7_3`**

The main method in the following class should print up from 0 to 50 by 5 (0, 5, 10, 15 ... 50). But, the blocks have been mixed up and include **an extra block** that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        int x = 0;
        while (x <= 50) {
// ✗ 干擾方塊：while (x < 50) {
            System.out.println(x);
            x = x + 5;
        }
    }
}
```

**🧩 Mixed Up（Parsons）`q4_7_4`**

The main method in the following class should print out the values from 0 to 100 by 20's (0, 20, 40, .. 100). But, the blocks have been mixed up and include **an extra block** that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
       for (int i = 0; i <= 100; i+=20)
// ✗ 干擾方塊：for (int i = 100; i >= 0; i-=20)
           System.out.println(i);
    }
}
```

**🧩 Mixed Up（Parsons）`q4_7_5`**

The main method in the following class should print out the values from 100 to 0 by 10's (100, 90, 80, ... 0). But, the blocks have been mixed up and include **an extra block** that is not needed in a correct solution.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        for (int i = 100; i >= 0; i -= 10)
// ✗ 干擾方塊：for (int i = 0; i <= 100; i += 10)
            System.out.println(i);
    }
}
```

**🧩 Mixed Up（Parsons）`q4_7_6`**

The main method in the following class should print 3 rows with 6 `*` in each row.  But, the blocks have been mixed up and include **two extra blocks** that aren't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        for (int x = 3; x > 0; x--) {
// ✗ 干擾方塊：for (int x = 0; x <= 3; x++) {
            for (int y = 6; y > 0; y--) {
// ✗ 干擾方塊：for (int y = 0; y <= 6; y++) {
                System.out.print("*");
            }
            System.out.println();
        }
    }
}
```

**🧩 Mixed Up（Parsons）`q4_7_7`**

The main method in the following class should print 1 (followed by a newline), then 22 (followed by a newline), and then 333 (followed by a newline).  But, the blocks have been mixed up and include **an extra block** that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        for (int x = 1; x <= 3; x++) {
// ✗ 干擾方塊：for (int x = 0; x < 3; x++) {
            for (int y = 0; y < x; y++) {
                System.out.print(x);
            }
            System.out.println();
        }
    }
}
```

**🧩 Mixed Up（Parsons）`q4_7_8`**

The main method in the following class should print 11111, 22222, 33333, 44444, and 55555. But, the blocks have been mixed up and contain **two extra blocks** that are not needed in a correct solution.  Drag the blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        for (int x = 1; x <= 5; x++) {
// ✗ 干擾方塊：for (int x = 1; x < 5; x++) {
            for (int y = 0; y < 5; y++) {
                System.out.print(x);
// ✗ 干擾方塊：System.out.print(y);
            } //end inner loop
            System.out.println();
        } //end outer loop
    }
}
```

**🧩 Mixed Up（Parsons）`q4_7_9`**

The main method in the following class should print 11111, 2222, 333, 44, 5.  But, the blocks have been mixed up and include **one extra block** that isn't needed in a correct solution.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        for (int x = 0; x < 5; x++) {
            for (int y = 5; y > x; y--) {
                System.out.print(x+1);
// ✗ 干擾方塊：System.out.print(x);
            } //end inner loop
            System.out.println();
        } //end outer loop
    }
}
```

---

<!-- source: Unit4-Iteration/topic-4-8-practice-coding.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/topic-4-8-practice-coding.html)

## Coding Practice with Loops

**【Tab：Question】**

**▶ ActiveCode `code4_8_1`**（Coding Practice，有自動測試）

Rewrite the following code so that it uses a `for` loop instead of a `while` loop to print out all the integers from 5 to 1 (inclusive).
```java
public class TestLoop
{
    public static void main(String[] args)
    {
        int x = 5;
        while (x > 0)
        {
            System.out.println(x);
            x = x - 1;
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
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "5\n4\n3\n2\n1\n";

          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }

      @Test
      public void testForLoop() throws IOException
      {
          String target = "for(int x = 5;";
          boolean passed = checkCodeContains("for loop", target);
          assertTrue(passed);
      }
  }
```

</details>

**【Tab：Answer】**

**▶ ActiveCode `ch6ex1a`**（解答）

Answer: In a `for` loop you declare and initialize the variable(s), specify the condition, and specify how the loop variable(s) change in the header of the `for` loop as shown below.
```java
public class TestLoop
{
    public static void main(String[] args)
    {
        for (int x = 5; x > 0; x = x - 1)
            System.out.println(x);
    }
}
```

**▶ ActiveCode `code4_8_2`**（Coding Practice，有自動測試）

Rewrite the following code to use a `while` loop instead of a `for` loop to print out the numbers from 1 to 10 (inclusive).
```java
public class TestLoop
{
    public static void main(String[] args)
    {
        for (int x = 1; x <= 10; x++)
            System.out.println(x);
    }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
  import org.junit.*;
  import java.io.*;
  //import java.util.regex.*;
  /* Do NOT change Main or CodeTestHelper.java. */
  public class RunestoneTests extends CodeTestHelper
  {
      @Test
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n";

          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }

      @Test
      public void testForLoop() throws IOException
      {
          String target = "while (x";
          boolean passed = checkCodeContains("while loop", target);
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Answer: You need to specify the declarations and initializations of the loop variables(s) before the Boolean condition.  You need to do the change(s) at the end of the body of the loop.

**▶ ActiveCode `ch6ex2a`**（解答）

```java
public class TestLoop
{
    public static void main(String[] args)
    {
        int x = 1;
        while (x <= 10)
        {
            System.out.println(x);
            x++;
        }
    }
}
```

**▶ ActiveCode `code4_8_3`**（Coding Practice，有自動測試）

Rewrite the following code so that it uses a `for` loop instead of a `while` loop to print out all the integers from 5 to 15 (inclusive).
```java
public class TestLoop
{
    public static void main(String[] args)
    {
        int x = 5;
        while (x <= 15)
        {
            System.out.println(x);
            x = x + 1;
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
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n";

          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }

      @Test
      public void testForLoop() throws IOException
      {
          String target = "for (int x = 5;";
          boolean passed = checkCodeContains("for loop", target);
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Answer: In a `for` loop you declare and initialize the variable(s), specify the condition, and specify how the loop variable(s) change in the header of the `for` loop as shown below.

**▶ ActiveCode `ch6ex3a`**（解答）

```java
public class TestLoop
{
    public static void main(String[] args)
    {
        for (int x = 5; x <= 15; x++)
        {
            System.out.println(x);
        }
    }
}
```

**▶ ActiveCode `code4_8_4`**（Coding Practice，有自動測試）

Rewrite the following code to use a `while` loop instead of a `for` loop to print out the numbers from 10 to 100 by 10's (inclusive).
```java
public class TestLoop
{
    public static void main(String[] args)
    {
        for (int x = 10; x <= 100; x=x+10)
            System.out.println(x);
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
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "10\n20\n30\n40\n50\n60\n70\n80\n90\n100\n";

          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }

      @Test
      public void testForLoop() throws IOException
      {
          String target = "while (x";
          boolean passed = checkCodeContains("while loop", target);
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Answer: You need to specify the declarations and initializations of the loop variables(s) before the Boolean condition.  You need to do the change(s) at the end of the body of the loop.

**▶ ActiveCode `ch6ex4a`**（解答）

```java
 public class TestLoop
 {
    public static void main(String[] args)
    {
        int x = 10;
        while (x <= 100)
        {
            System.out.println(x);
            x = x + 10;
        }
    }
}
```

**▶ ActiveCode `code4_8_5`**（Coding Practice，有自動測試）

The following code should print the values from 1 to 10 (inclusive) but has errors.  Fix the errors so that the code works as intended. If the code is in an infinite loop you can refresh the page in the browser to stop the loop and then click on Load History and move the bar above it to see your last changes.
```java
public class TestLoop
{
    public static void main(String[] args)
    {
        int x = 1;
        while (x < 10)
        {
            System.out.println(x);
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
    public void testMain() throws IOException
    {
      String output = getMethodOutput("main");
      String expect = "1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n";

      boolean passed = getResults(expect, output, "Expected output from main");
      assertTrue(passed);
    }

    @Test
      public void testWhileLoop() throws IOException
      {
          String code = getCode();
          int num = countOccurences(code, "x = x + 1") + countOccurences(code, "x++");
          boolean passed = num >= 1;

          getResults("1", "" + num, "Increment loop variable", passed);
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Answer: On line 6 it should be `while (x <= 10)`.  Add line 9 at the end of the loop body to increment `x` so that the loop ends (isn't an infinite loop).

**▶ ActiveCode `ch6ex5a`**（解答）

```java
public class TestLoop
{
    public static void main(String[] args)
    {
        int x = 1;
        while (x <= 10)
        {
            System.out.println(x);
            x++;
        }
    }
}
```

**▶ ActiveCode `code4_8_6`**（Coding Practice，有自動測試）

The following code should print the values from 10 to 5, but it has errors.  Fix the errors so that the code works as intended.
```java
public class TestLoop
{
    public static void main(String[] args)
    {
        for (int x = 10; x >= 5; x--)
        {
           System.out.println(x);
           x--;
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
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "10\n9\n8\n7\n6\n5\n";

          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Answer: Remove the `x--;` at the end of the body of the loop.  The change area in the for loop decrements `x` by 1, so this line isn't needed.

**▶ ActiveCode `ch6ex6a`**（解答）

```java
public class TestLoop
{
    public static void main(String[] args)
    {
        for (int x = 10; x >= 5; x--)
        {
           System.out.println(x);
        }

    }
}
```

**▶ ActiveCode `code4_8_7`**（Coding Practice，有自動測試）

The following code should print the values from 10 to 1, but it has errors.  Fix the errors so that the code works as intended.
```java
public class TestLoop
{
    public static void main(String[] args)
    {
        int x = 10;
        while (x >= 0)
        {
           x--;
           System.out.println(x);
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
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "10\n9\n8\n7\n6\n5\n4\n3\n2\n1\n";

          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Answer: Move the `x--;` to the end of the loop body (after the `System.out.println`.  Change the `while` to `x > 0`.

**▶ ActiveCode `ch6ex7na`**（解答）

```java
public class TestLoop
{
    public static void main(String[] args)
    {
        int x = 10;
        while (x > 0)
        {
           System.out.println(x);
           x--;
        }
    }
}
```

**▶ ActiveCode `code4_8_8`**（Coding Practice，有自動測試）

Finish the code below to print a countdown from 100 to 0 by 10's using a for or while loop.
```java
public class TestLoop
{
    public static void main(String[] args)
    {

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
    public void testMain() throws IOException
    {
      String output = getMethodOutput("main");
      String expect = "100\n90\n80\n70\n60\n50\n40\n30\n20\n10\n0\n";

      boolean passed = getResults(expect, output, "Expected output from main");
      assertTrue(passed);
      }

       @Test
      public void testForLoop() throws IOException
      {
         String code = getCode();
         boolean passed = code.contains("for") || code.contains("while");
         getResults("Expected loop",""+passed, "Checking for loop",passed);
         assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Answer: You can use a `for` loop as shown below. Start `x` at 100, loop while it is greater or equal to 0, and subtract 10 each time after the body of the loop executes.

**▶ ActiveCode `ch6ex8na`**（解答）

```java
public class TestLoop
{
    public static void main(String[] args)
    {
        for (int x = 100; x >= 0; x = x - 10)
            System.out.println(x);
    }
}
```

**▶ ActiveCode `code4_8_9`**（Coding Practice，有自動測試）

Finish the code to print the value of `x` and `" is even"` if `x` is even and `" is odd"` if it is odd for all values from 10 to 1.
```java
public class TestLoop
{
    public static void main(String[] args)
    {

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
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "10 is even\n9 is odd\n8 is even\n7 is odd\n6 is even\n5 is odd\n4 is even\n3 is odd\n2 is even\n1 is odd\n";

          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }

       @Test
      public void testIfLoop()
      {
         String code = getCode();
         boolean passed = code.contains("if") && (code.contains("for") || code.contains("while"));
         getResults("Expected loop and if",""+passed, "Checking for loop and if statement",passed);
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Answer: Use a `for` loop to loop from 10 to 1.  Use a conditional to test if x is even (x % 2 == 0).

**▶ ActiveCode `ch6ex10na`**（解答）

```java
public class TestLoop
{
    public static void main(String[] args)
    {
        for (int x = 10; x >= 1; x--)
        {
            if (x % 2 == 0)
                System.out.println(x + " is even");
            else
                System.out.println(x + " is odd");
        }
    }
}
```

**▶ ActiveCode `code4_8_10`**（Coding Practice，有自動測試）

Finish the code below to print the values for `10 * x` where `x` changes from 0 to 10 using a loop.
```java
public class TestLoop
{
    public static void main(String[] args)
    {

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
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "0\n10\n20\n30\n40\n50\n60\n70\n80\n90\n100\n";

          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
       @Test
      public void testForLoop()
      {
         // String target = "for (";
         // boolean passed = checkCodeContains("for loop", target);
         String code = getCode();
         boolean passed = code.contains("for") || code.contains("while");
         getResults("Expected loop",""+passed, "Checking for loop",passed);
         assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**

**▶ ActiveCode `ch6ex11na`**（解答）

Answer: Use a `for` loop with `x` changing from 0 to 10 and print the value of `x` and `10 * x`.
```java
public class TestLoop
{
    public static void main(String[] args)
    {
        for (int x = 0; x <= 10; x++)
        {
           System.out.println(x * 10);
        }
    }
}
```

**▶ ActiveCode `code4_8_11`**（Coding Practice，有自動測試）

Finish the following code so that it prints a string message minus the last character
each time through the loop until there are no more characters in message.
The loop condition should test the length of the message.
The loop body should print the message and then use substring to create a new message without the last character.
```java
public class TestLoop
{
    public static void main(String[] args)
    {
           String message = "help";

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
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "help\nhel\nhe\nh\n";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
      @Test
      public void testForLoop()
      {
         String code = getCode();
         boolean passed = code.contains("for") || code.contains("while");
         getResults("Expected loop",""+passed, "Checking for loop",passed);
         assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Answer: Add a `while` loop and loop while there is still at least one character in the string. At the end of the body of the loop reset the message to all characters except the last one.

**▶ ActiveCode `ch6ex9na`**（解答）

```java
public class TestLoop
{
    public static void main(String[] args)
    {
        String message = "help";
        while (message.length() > 0)
        {
            System.out.println(message);
            message = message.substring(0,message.length() - 1);
        }
    }
}
```

**▶ ActiveCode `code4_8_12`**（Coding Practice，有自動測試）

Finish the code to loop printing the message each time through the loop and remove an `x` from the message until all the `x`'s are gone.
```java
public class TestLoop
{
    public static void main(String[] args)
    {
        String message = "Ix lovex youxxx";
        System.out.println(message);

    }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
  import org.junit.*;
  import java.io.*;
  //import java.util.regex.*;
  /* Do NOT change Main or CodeTestHelper.java. */
  public class RunestoneTests extends CodeTestHelper
  {
      @Test
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "Ix lovex youxxx\nI lovex youxxx\nI love youxxx\nI love youxx\nI love youx\nI love you\n";

          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
       @Test
      public void testForLoop()
      {
         String code = getCode();
         boolean passed = code.contains("for") || code.contains("while");
         getResults("Expected loop",""+passed, "Checking for loop",passed);
         assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Answer: Use a `while` loop.  Loop while `x` has been found in the message (using `indexOf`).  Remove the `x` (using substring). Use indexOf again to get the position of the next `x` or -1 if there are none left in the message.

**▶ ActiveCode `ch6ex12na`**（解答）

```java
public class TestLoop
{
    public static void main(String[] args)
    {
        String message = "Ix lovex youxxx";
        System.out.println(message);
        int pos = message.indexOf("x");
        while (pos >= 0)
        {
           message = message.substring(0,pos) + message.substring(pos+1);
           pos = message.indexOf("x");
           System.out.println(message);
        }
    }
}
```

**▶ ActiveCode `code4_8_13`**（Coding Practice，有自動測試）

Write a loop below to print the number of `x`'s in the string message.  Use the `indexOf` and `substring` methods.
```java
public class TestLoop
{
    public static void main(String[] args)
    {
        String message = "xyxxzax";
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
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "4";

          boolean passed = output.contains(expect);
          getResults(expect, output, "Expected output from main", passed);
          assertTrue(passed);
      }
      @Test
      public void testForLoop()
      {
         String code = getCode();
         boolean passed = code.contains("for") || code.contains("while");
         getResults("Expected loop",""+passed, "Checking for loop",passed);
         assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Answer: Use indexOf to find the next `x`.  Loop while pos is greater than or equal to 0.  Use substring to reset message beyond the next `x`.

**▶ ActiveCode `ch6ex16na`**（解答）

```java
public class TestLoop
{
    public static void main(String[] args)
    {

        String message = "xyxxzax";
        int pos = message.indexOf("x");
        int count = 0;
        while (pos >= 0)
        {
            count++;
            message = message.substring(pos+1);
            pos = message.indexOf("x");
        }
        System.out.println("There were " + count + " x's");
    }
}
```

**▶ ActiveCode `code4_8_14`**（Coding Practice，有自動測試）

Write the code below to print a rectangle of stars (`*`) with 5 rows of stars and 3 stars per row. Hint: use nested for loops.
```java
public class TestLoop
{
    public static void main(String[] args)
    {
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
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "***\n***\n***\n***\n***\n";

          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
       @Test
      public void test2() {
          String code = getCode();
          String target = "for (int * = #; * ? *; *~)";

          int num = countOccurencesRegex(code, target);

          boolean passed = num == 2;

          getResults("2", ""+num, "2 For loops (nested)", passed);
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Answer: Use nested `for` loops.  Use the outer loop to control the number of rows and the inner loop to control the number of stars per row.

**▶ ActiveCode `ch6ex14na`**（解答）

```java
public class TestLoop
{
    public static void main(String[] args)
    {
        for (int row = 0; row < 5; row++)
        {
           for (int col = 0; col < 3; col++)
           {
               System.out.print("*");
           }
           System.out.println();
        }
    }
}
```

**▶ ActiveCode `code4_8_15`**（Coding Practice，有自動測試）

Write the code below to print a rectangle of stars (`*`) with 3 rows of stars and 5 stars per row.
```java
public class TestLoop
{
    public static void main(String[] args)
    {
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
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "*****\n*****\n*****\n";

          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
      @Test
      public void test2() {
          String code = getCode();
          String target = "for (int * = #; * ? *; *~)";

          int num = countOccurencesRegex(code, target);

          boolean passed = num == 2;

          getResults("2", ""+num, "2 For loops (nested)", passed);
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Answer: Use nested `for` loops.  Use the outer loop to control the number of rows and the inner loop to control the number of stars per row.

**▶ ActiveCode `ch6ex15na`**（解答）

```java
public class TestLoop
{
    public static void main(String[] args)
    {
        for (int row = 0; row < 3; row++)
        {
           for (int col = 0; col < 5; col++)
           {
               System.out.print("*");
           }
           System.out.println();
        }
    }
}
```

**▶ ActiveCode `code4_8_16`**（Coding Practice，有自動測試）

Write the code below to print 55555, 4444, 333, 22, 1 with each on a different line.
```java
public class TestLoop
{
    public static void main(String[] args)
    {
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
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "55555\n4444\n333\n22\n1\n";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
      @Test
      public void test2() {
          String code = getCode();
          String target = "for (int * = #; * ? *; *~)";

          int num = countOccurencesRegex(code, target);

          boolean passed = num == 2;

          getResults("2", ""+num, "2 For loops (nested)", passed);
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Answer: Use nested `for` loops. The outer loop controls what is printed on each row and the number of rows.  The inner loop controls the number of values printer per row.

**▶ ActiveCode `ch6ex13na`**（解答）

```java
public class TestLoop
{
    public static void main(String[] args)
    {
        for (int x = 5; x >= 1; x--)
        {
           for (int y = x; y > 0; y--)
           {
               System.out.print(x);
           }
           System.out.println();
        }
    }
}
```

---

<!-- source: Unit4-Iteration/Exercises.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/Exercises.html)

## Multiple Choice Exercises

### Easier Multiple Choice Questions

**❓ 選擇題 `q4_9_1`**

What does the following code print?

```java
for (int i = 3; i <= 12; i++)
{
   System.out.print(i + " ");
}
```

- 　 (a) 5 6 7 8 9  — *What is i set to in the initialization area? *
- 　 (b) 4 5 6 7 8 9 10 11 12   — *What is i set to in the initialization area? *
- 　 (c) 3 5 7 9 11  — *This loop changes i by 1 each time in the change area.  *
- ✔ (d) 3 4 5 6 7 8 9 10 11 12  — *The value of i starts at 3 and this loop will execute until i equals 12.  The last time through the loop the value of i is 12 at the begininng and then it will be incremented to 13 which stops the loop since 13 is not less than or equal to 12.  *

**❓ 選擇題 `q4_9_2`**

How many times does the following method print a `*`?

```java
for (int i = 3; i < 9; i++)
{
   System.out.print("*");
}
```

- 　 (a) 9  — *This would be true if i started at 0.*
- 　 (b) 7  — *Note that it stops when i is 9.    *
- ✔ (c) 6  — *Since i starts at 3 and the last time through the loop it is 8 the loop executes 8 - 3 + 1 times = 6 times.*
- 　 (d) 10  — *This would be true if i started at 0 and ended when i was 10.  Does it?*

**❓ 選擇題 `q4_9_3`**

What does the following code print?

```java
int x = -5;
while (x < 0)
{
   x++;
   System.out.print(x + " ");
}
```

- 　 (a) 5 4 3 2 1  — *x is initialized (set) to -5 to start. *
- 　 (b) -5 -4 -3 -2 -1  — *x is incremented (x++) before the print statement executes.*
- ✔ (c) -4 -3 -2 -1 0  — *x is set to -5 to start but then incremented by 1 so it first prints -4.*

**❓ 選擇題 `q4_9_4`**

How many times does the following method print a `*`?

```java
for (int i = 5; i <= 12; i++)
{
   System.out.print("*");
}
```

- 　 (a) 7  — *This would be true if it stopped when i was 12, but it loops when i is 12.*
- ✔ (b) 8  — *Note that it stops when i is 13 so 13 - 5 is 8.   *
- 　 (c) 12  — *This would be true if i started at 1.  *
- 　 (d) 13  — *This would be true if i started at 0.  *

**❓ 選擇題 `q4_9_5`**

How many times does the following method print a `*`?

```java
for (int i = 1; i < 5; i++)
{
   System.out.print("*");
}
```

- ✔ (a) 4  — *The loop starts with i = 1 and loops as long as it is less than 5 so i is 1, 2, 3, 4.  *
- 　 (b) 5  — *This would be true if the condition was i <= 5.  *
- 　 (c) 6  — *This would be true if i started at 0 and ended when it reached 6 (i <= 5). *

**❓ 選擇題 `q4_9_6`**

How many times does the following method print a `*`?

```java
for (int i = 0; i <= 8; i++)
{
   System.out.print("*");
}
```

- 　 (a) 7  — *This would be true if i started at 1 and ended when it reached 8.  *
- 　 (b) 8  — *This would be true if the loop ended when i reached 8. *
- ✔ (c) 9  — *This loop starts with i = 0 and continues till it reaches 9 so (9 - 0 = 9).  *

**❓ 選擇題 `q4_9_7`**

How many times does the following method print a `*`?

```java
for (int x = 0; x < 5; x++)
{
   System.out.print("*");
}
```

- 　 (a) 4  — *This would be true if x started at 1 instead of 0.   *
- ✔ (b) 5  — *The loop starts with x = 0 and ends when it reaches 5 so 5 - 0 = 5.  *
- 　 (c) 6  — *This would be true if the condition was x <= 5 instead of x = 5.*

**❓ 選擇題 `q4_9_8`**

How many times does the following method print a `*`?

```java
for (int x = 2; x < 8; x++)
{
   System.out.print("*");
}
```

- ✔ (a) 6  — *This loop starts with x = 2 and continues while it is less than 8 so 8 - 2 = 6.  *
- 　 (b) 7  — *This would be true if the loop ended when x was 9 instead of 8 (x <= 8).  *
- 　 (c) 8  — *This would be true if the loop started with x = 0.*

**❓ 選擇題 `q4_9_9`**

What does the following code print?

```java
int x = 0;
while (x <= 5)
{
   System.out.print(x + " ");
   x++;
}
```

- 　 (a) 1 2 3 4   — *This would be true if x started at 1 and ended when x was 5. *
- 　 (b) 1 2 3 4 5  — *This would be true if x started at 1.*
- 　 (c) 0 1 2 3 4  — *This would be true if the loop ended when x was 5.*
- ✔ (d) 0 1 2 3 4 5  — *This loop starts with x = 0 and ends when it reaches 6.  *

**❓ 選擇題 `q4_9_10`**

What does the following code print?

```java
int x = 3;
while (x < 9)
{
   System.out.print(x + " ");
}
```

- 　 (a) 3 4 5 6 7 8   — *Notice that x isn't changed in the loop.*
- 　 (b) 3 4 5 6 7 8 9  — *Notice that x isn't changed in the loop.*
- 　 (c) 0 1 2 3 4 5 6 7 8  — *Notice that x isn't changed in the loop.*
- 　 (d) 0 1 2 3 4 5 6 7 8 9  — *Notice that x isn't changed in the loop.*
- ✔ (e) It is an infinite loop   — *Since x is never changed in the loop this is an infinite loop.  *

### Medium Multiple Choice Questions

**❓ 選擇題 `q4_9_11`**

How many stars are output when the following code is executed?

```java
for (int i = 0; i < 5; i++) {
   for (int j = 0; j < 5; j++)
      System.out.println("*");
}
```

- 　 (a) 10  — *The second loop executes 5 times for each of the 5 times the first loop executes, so the answer should be 5 * 5.*
- 　 (b) 5  — *The second loop executes 5 times for each of the 5 times the first loop executes, so the answer should be 5 * 5. *
- ✔ (c) 25  — *The first loop will execute 5 times, and for each time through, the second loop will execute 5 times. So the answer is the number of times through the first loop times the number of times through the second.  *
- 　 (d) 50  — *The second loop executes 5 times for each of the 5 times the first loop executes, so the answer should be 5 * 5.*
- 　 (e) 15  — *The second loop executes 5 times for each of the 5 times the first loop executes, so the answer should be 5 * 5.*

**❓ 選擇題 `q4_9_12`**

Which of the following code segments will produce the displayed output?

```java
1
22
333
4444
55555

I.   for (int i = 1; i <= 5; i++) {
        for (int j = i; j > 0; j--) {
           System.out.print(i);
        }
        System.out.println();
     }

II.  for (int i = 0; i < 5; i++) {
        for (int j = 0; j < i; j++) {
           System.out.print(i);
        }
        System.out.println();
     }

III. for (int i = 1; i < 5; i++) {
        for (int j = i; j > 0; j--) {
           System.out.print(i);
        }
        System.out.println();
     }

IV.  for (int i = 1; i < 6; i++) {
        for (int j = 0; j < i; j++) {
           System.out.println(i);
        }
     }

V.   for (int i = 0; i < 5; i++) {
        for (int j = 0; j < i; j++) {
           System.out.print(i+1);
        }
        System.out.println();
     }
```

- ✔ (a) I  — *This will loop with i changing from 1 to 5 and then for each i, j will loop from i to 0 printing the value of i and then a new line.*
- 　 (b) II  — *This will loop i from 0 to 4 and j from 0 to i, neglecting to ouput 5.*
- 　 (c) III  — *This will loop with i changing from 1 to 4 and j from i to 0. *
- 　 (d) IV  — *This will loop with i changing from 1 to 5 and j from 0 to i but it will print each value on a different line.*
- 　 (e) V  — *This will loop with i changing from 0 to 4 and j from 0 to i.  *

**❓ 選擇題 `q4_9_13`**

What is printed as a result of the following code segment?

```java
for (int k = 0; k < 20; k+=2) {
   if (k % 3 == 1)
      System.out.print(k + " ");
}
```

- 　 (a) 0 2 4 6 8 10 12 14 16 18  — *This would be correct if we were printing out all of the values of k, not just the ones that have a remainder of 1 when divided by 3.*
- 　 (b) 4 16  — *This is missing the value 10 (10 divided by 3 does have a remainder of 1).*
- 　 (c) 0 6 12 18  — *None of these answers have a remainder of 1 when divided by 3.*
- 　 (d) 1 4 7 10 13 16 19  — *This answer would be correct if k was incremented by 1 instead of 2. K will be 0, 2, 4, 6, 8, 10, 12, 14, 16, 18 in this loop.*
- ✔ (e) 4 10 16  — *This will loop with k having a value of 0 to 18 (it will stop when k = 20). It will print out the value of k followed by a space when the remainder of dividing k by 3 is 1.*

**❓ 選擇題 `q4_9_14`**

Which of the following code segments will produce the displayed output?

```java
11111
2222
333
44
5

I.   for (int j = 1; j <= 5; j++) {
        for (int k = 5; k >= j; k--) {
           System.out.print(j + " ");
        }
        System.out.println();
     }

II.  for (int j = 1; j <= 5; j++) {
        for (int k = 5; k >= 1; k--) {
           System.out.print(j + " ");
        }
        System.out.println();
     }

III. for (int j = 1; j <= 5; j++) {
        for (int k = 1; k <= j; k++) {
           System.out.print(j + " ");
        }
        System.out.println();
     }

IV.  for (int j = 1; j <= 5; j++) {
        for (int k = 1; k <= 5; k++) {
           System.out.println(j + " ");
        }
     }

V.   for (int j = 1; j <= 5; j++) {
        for (int k = j; k <= 5; k++) {
           System.out.print(k + " ");
        }
        System.out.println();
     }
```

- ✔ (a) I  — *This will loop with j from 1 to 5 and k from 5 to j and print out the value of j and a space. So the first time through the loop it will print 1 five times and the next time it will print out 2 four times and so on.*
- 　 (b) II  — *This will print out each value from 1 to 5 five times.*
- 　 (c) III  — *This will loop with j from 1 to 5 and k from 1 times.*
- 　 (d) IV  — *This will loop j from 1 to 5 and k from 1 to 5, printing each number 5 times.*
- 　 (e) V  — *This loops with j from 1 to 5 and k from j to 5 and prints out the value of k, printing 1 through 5 on the first line, 2 through 5 on the next, and so on.*

**❓ 選擇題 `q4_9_15`**

What are the values of var1 and var2 after the following code segment is executed and the while loop finishes?

```java
int var1 = 0;
int var2 = 2;

while ((var2 != 0) && ((var1 / var2) >= 0)) {
   var1 = var1 + 1;
   var2 = var2 - 1;
}
```

- 　 (a) var1 = 0, var2 = 2  — *This would be true if the body of the while loop never executed. This would have happened if the while check was if var1 != 0 instead of var2 != 0*
- 　 (b) var1 = 1, var2 = 1  — *This would be true if the body of the while loop only execued one time, but it executes twice.*
- 　 (c) var1 = 3, var2 = -1  — *This would be true if the body of the while loop executed 3 times, but it executes twice.*
- ✔ (d) var1 = 2, var2 = 0  — *The loop starts with var1=0 and var2=2. The while checks that var2 isn't 0 and that var1/var2 is greater than or equal to zero (0/2=0) so this is equal to zero and the body of the while loop will execute. The variable var1 has 1 added to it for a new value of 1. The variable var2 has 1 subtracted from it for a value of 1. At this point var1=1 and var2=1. The while condition is checked again. Since var2 isn't 0 and var1/var2 (1/1=1) is >=0 so the body of the loop will execute a second time. The variable var1 has 1 added to it for a new value of 2. The variable var2 has 1 subtracted from it for a value of 0. At this point var1=2 and var2=0. The while condition is checked again. Since var2 is zero the while loop stops and the value of var1 is 2 and var2 is 0.*
- 　 (e) The loop won't finish executing because of a division by zero.  — *0/2 won't cause a division by zero. The result is just zero.*

### More Practice

For more practice with loops and strings see http://codingbat.com/java/Warmup-2.  For practice with loops and arrays see http://codingbat.com/java/Array-2.

Here are some recommended problems

* http://codingbat.com/prob/p142270
* http://codingbat.com/prob/p101475
* http://codingbat.com/prob/p165666
* http://codingbat.com/prob/p117334
* http://codingbat.com/prob/p121596

---

<!-- source: Unit4-Iteration/topic-4-10-lesson-workspace.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit4-Iteration/topic-4-10-lesson-workspace.html)

## Lesson Workspace

**▶ ActiveCode `code4_10_1`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code4_10_2`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code4_10_3`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code4_10_4`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code4_10_5`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code4_10_6`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code4_10_7`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code4_10_8`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code4_10_9`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code4_10_10`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```
