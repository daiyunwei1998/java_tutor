# Unit5-Writing-Methods：課程內容（本書正式章節，依目錄順序）

來源：RunestoneInteractive/csjava（Runestone CSJava 的原始檔），自動轉成 Markdown。互動元件（程式、選擇題、Parsons、填空）都保留了題目與答案。

---

<!-- source: Unit5-Writing-Methods/topic-5-1-writing-methods.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-1-writing-methods.html)

## Writing Methods

Up until this unit, you wrote all  code in the main method,
but now you will be creating new methods that can be called by the main method.
Why have multiple methods instead of just one?
**Procedural Abstraction** allows us to name a block of code as a method and
call it whenever we need it, abstracting away the details of how it works.
This serves to organize our code by function and reduce
the repetition of code. In addition, it helps with debugging and maintenance since
changes to that block of code only need to happen in one place.
Here are some of the main reasons to use multiple methods in your programs:

- Reducing Complexity: Divide a problem into subproblems to solve it a piece at a time.
- Reusing Code: Avoid repetition of code.
- Maintainability and Debugging: Smaller methods are easier to debug and understand.

Let's look at an example with repetition and then we will
create a method to reduce the redundant code.

**✏️ 點選題 `q5_1_1`**：Click on each line that occurs more than once in the song.
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
:click-incorrect:public static void main(String args[]) {:endclick:
    :click-correct:System.out.println("I'm looking over a four-leaf clover");:endclick:
    :click-correct:System.out.println("That I overlooked before");:endclick:
    :click-incorrect:System.out.println("One leaf is sunshine, the second is rain");:endclick:
    :click-incorrect:System.out.println("Third is the roses that grow in the lane");:endclick:
    :click-incorrect:System.out.println();:endclick:
    :click-incorrect:System.out.println("No need explaining, the one remaining");:endclick:
    :click-incorrect:System.out.println("Is somebody I adore");:endclick:
    :click-correct:System.out.println("I'm looking over a four-leaf clover");:endclick:
    :click-correct:System.out.println("That I overlooked before");:endclick:
:click-incorrect:}:endclick:
```

The two-line chorus is
repeated at the beginning and ending of the song.

When you see duplicate lines of code, that is a signal for you to make a new method!
A method is a **named** set of statements.  When we want to execute the statements,
we call the method using its name.
In a subsequent lesson you will create methods that are called using an object,
referred to as **instance methods** or **object methods**.
The methods in this unit are called without an object, so they are  **static methods**.
Static methods are also referred to as **class methods**.

> **Note**
> static methods - can call without an object `m()`
>
> instance methods - must call using an object  `obj.m()`

### Writing Static Methods

There are two steps to writing and using a static method:

- Step 1. Method Definition
- Step 2. Method Call

You define a method by writing the method's **header** and **body**.
The header is also called
a method **signature**.  The parts of the main method header are shown in the figure below,
which include an access modifier,
static modifier, return type, name, and formal parameters.   The method body
consists of a set of statements enclosed in curly braces { }.

**❓ 選擇題 `q5_1_2`**

Given the method signature, what is the method name?

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/methodsig.png)

- 　 (a) public  — *This is the access modifier.*
- 　 (b) static  — *This is the non-access modifier.*
- 　 (c) void  — *This is the return type.*
- ✔ (d) main  — *Correct.*

The code below contains a chorus() method definition
that we could write to encapsulate the two lines that get repeated in the song.

```java
// Step 1: define a new method named chorus
public static void chorus()
{
    System.out.println("I'm looking over a four-leaf clover");
    System.out.println("That I overlooked before");
}
```

Whenever you want to use a method, you call it using the method name followed by parentheses.
The method header `public static void chorus()` indicates the return type is void and there are no formal parameters
between the parentheses, which means you can call the method as shown:

```java
// Step 2: call the chorus method
chorus();
```

Notice that we can just call the static method, we don't need to create an object to use for calling the method.
The main method can call the chorus method multiple times to repeat the two lines of the song.

 **Coding Exercise**

**▶ ActiveCode `code5_1_1`**（課文內練習，有自動測試）

Run the following code to see the song print out.
Notice the first line of code in the main method
is a call to the new method `chorus()`.
Can you replace the last two print statements in the main
method with another call to the `chorus()` method?
Use the CodeLens to step through the program and notice what happens when the main method calls the chorus method.
```java
public class Song
{
  // The chorus method
  public static void chorus()
  {
     System.out.println("I'm looking over a four-leaf clover");
     System.out.println("That I overlooked before");
  }

  public static void main(String args[])
  {
    chorus();
    System.out.println("One leaf is sunshine, the second is rain");
    System.out.println("Third is the roses that grow in the lane");
    System.out.println();
    System.out.println("No need explaining, the one remaining");
    System.out.println("Is somebody I adore");
    // Can you replace these 2 lines with a method call to chorus()?
    System.out.println("I'm looking over a four-leaf clover");
    System.out.println("That I overlooked before");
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
          String expect = "I'm looking over a four-leaf clover\nThat I overlooked before\nOne leaf is sunshine, the second is rain\nThird is the roses that grow in the lane\n\nNo need explaining, the one remaining\nIs somebody I adore\nI'm looking over a four-leaf clover\nThat I overlooked before";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }

      @Test
      public void testcodeContains(){
        int count = countOccurences(getCode(),"chorus();");
        boolean passed = count > 1;
        passed = getResults("> 1 chorus call",  count  + " chorus call(s)", "Added second call to chorus?", passed);
        assertTrue(passed);
      }

  }
```

</details>

 **Check Your Understanding**

**✏️ 點選題 `q5_1_3`**：A method definition consists of a method header and a method body. Click on the method header for the method named "greet" in the following code.
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
:click-incorrect:public class GreetingExample:endclick:
:click-incorrect:{:endclick:
    :click-correct:public static void greet():endclick:
    :click-incorrect:{:endclick:
        :click-incorrect:System.out.println("Hello!");:endclick:
        :click-incorrect:System.out.println("How are you?");:endclick:
    :click-incorrect:}:endclick:
    :click-incorrect: :endclick:
    :click-incorrect:public static void main(String[] args):endclick:
    :click-incorrect:{:endclick:
        :click-incorrect:System.out.println("Before greeting");:endclick:
        :click-incorrect:greet();:endclick:
        :click-incorrect:System.out.println("After greeting");:endclick:
    :click-incorrect:}:endclick:
:click-incorrect:}:endclick:
```

**✏️ 點選題 `q5_1_4`**：Click on all statements contained within the greet method body.
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
:click-incorrect:public class GreetingExample:endclick:
:click-incorrect:{:endclick:
    :click-incorrect:public static void greet():endclick:
    :click-incorrect:{:endclick:
        :click-correct:System.out.println("Hello!");:endclick:
        :click-correct:System.out.println("How are you?");:endclick:
    :click-incorrect:}:endclick:
    :click-incorrect: :endclick:
    :click-incorrect:public static void main(String[] args):endclick:
    :click-incorrect:{:endclick:
        :click-incorrect:System.out.println("Before greeting");:endclick:
        :click-incorrect:greet();:endclick:
        :click-incorrect:System.out.println("After greeting");:endclick:
    :click-incorrect:}:endclick:
:click-incorrect:}:endclick:
```

**✏️ 點選題 `q5_1_5`**：Click on the greet method call.
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
:click-incorrect:public class GreetingExample:endclick:
:click-incorrect:{:endclick:
    :click-incorrect:public static void greet():endclick:
    :click-incorrect:{:endclick:
        :click-incorrect:System.out.println("Hello!");:endclick:
        :click-incorrect:System.out.println("How are you?");:endclick:
    :click-incorrect:}:endclick:
    :click-incorrect: :endclick:
    :click-incorrect:public static void main(String[] args):endclick:
    :click-incorrect:{:endclick:
        :click-incorrect:System.out.println("Before greeting");:endclick:
        :click-correct:greet();:endclick:
        :click-incorrect:System.out.println("After greeting");:endclick:
    :click-incorrect:}:endclick:
:click-incorrect:}:endclick:
```

**✏️ 填空題 `q5_1_6`**
Given the GreetingExample class in the previous problem, how many times is  **System.out.println** called in total when the program runs?

- 答案（regex）`4`：Correct.

### Flow of Execution - Stack Diagrams

A class can contain several methods.  It can be tempting to think the methods are executed in the order they
appear in the class, but this is not the case.

A program always begins at the first statement in the main method.
Each statement in the main is executed one at a time until you reach a method call.
A method call causes the program execution to jump to the first line of the called method.
Each statement in the called method is then executed in order.
When the called method is done, the program returns back to the main method.

How does the program keep track of all of this?
The Java runtime environment keeps track of the method calls using a **call stack**.
The call stack is made up of stack **frames**.  Each time a method is called, a new frame is created
and added to the stack. A frame contains the method’s parameters and local variables, along with the number of the current line that is about to be executed.

The CodeLens Visualizer represents the call stack using a **stack diagram**, with each
method frame drawn as a box.  When a method is called, a new frame is added to the bottom of the stack diagram.
You can tell which method is currently executing by looking at the bottom of the stack.

 **Check your understanding**

Click on each tab to observe the flow of control for the `GreetingExample` class.

**【Tab：Tab 1】**
The program starts at the first line of the main method.
The red arrow shows that line 11 is next to execute.

The stack diagram is in the right portion of the screen print, below the print output section
where it says "Frames".  There is a single frame for the main method  `main:11`,
indicating line 11 is the current line in the method.

Click on the next tab to see what happens after line 11 executes.

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/greet0.png)

**【Tab：Tab 2】**
The red arrow shows that line 12 is next to execute.
The main method frame `main:12` is updated to indicate the current line.

Click on the next tab to see what happens when line 12 executes and the greet() method is called.

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/greet1.png)

**【Tab：Tab 3】**
Control is transferred into the greet() method.

The stack diagram shows a new frame was created for the greet() method `greet:5`, indicating
line 5 is the current line in the method.

Note that the CodeLens tool adds the new method frame to the bottom of the stack diagram.

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/greet2.png)

**【Tab：Tab 4】**
The output is updated after line 5 is executed.  The `greet:6` frame indicates line 6 is next to execute.

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/greet2b.png)

**【Tab：Tab 5】**
The output is updated after line 6 is executed.  The `greet:7` frame indicates line 7 is next to execute, which is the last line of code in the method.

When line 7 executes, the greet() method will return to the previous frame in the stack, which is the main method.
But how does the program know which line in the main to return to?
The method frame `main:12` indicates that control should return to line 12.

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/greet3.png)

**【Tab：Tab 6】**
The greet() method completed and its frame was removed from the stack.
Control returned to the main method and since there was nothing else to do on line 12, the
program moves forward to line 13 as depicted in the method frame `main:13`.  The program
will execute the remaining lines of code in the main method and then terminate.

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/greet4.png)

**【Tab：Tab 7】**
You can step through the program using the visualizeTrace.

 **Check your understanding**

**❓ 選擇題 `q5_1_8`**

What does the following code print?

```java
  public class LikeFood
  {

    public static void fruit()
    {
        System.out.println("apples and bananas!");
    }

    public static void consume()
    {
       System.out.print("eat ");
    }

    public static void main(String[] args)
    {
        System.out.print("I like to ");
        consume();
        consume();
        consume();
        fruit();
    }
}
```

- 　 (a) apples and bananas! eat I like to.  — *Try tracing through the main method and see what happens when it calls the other methods.*
- 　 (b) I like to consume consume consume fruit.  — *The consume() method does not print the word consume, and the fruit() method but it does not print the word fruit.*
- 　 (c) I like to apples and bananas! eat.  — *Try tracing through the main method and see what happens when it calls the other methods.*
- ✔ (d) I like to eat eat eat apples and bananas!  — *Yes, the print method calls the consume method 3 times and then the fruit method to print this.*

**❓ 選擇題 `q5_1_9`**

Given the stack diagram shown in the figure, which line is next to execute?

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/stackframeq1.png)

- 　 (a) 9  — *Look at the frame on the bottom of the stack diagram to determine the current method.*
- ✔ (b) 11  — *Correct. The bottom stack frame shows the current method is greet() and line 11 is next to execute.*
- 　 (c) 19  — *Look at the frame on the bottom of the stack diagram to determine the current method.*
- 　 (d) 20  — *Look at the frame on the bottom of the stack diagram to determine the current method.*

**❓ 選擇題 `q5_1_10`**

After line 12 executes and the greet() method completes, control will return to which line in the main method?

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/stackframeq2.png)

- 　 (a) 16  — *Look at the main method frame in the stack diagram.*
- 　 (b) 17  — *Look at the main method frame in the stack diagram.*
- 　 (c) 18  — *Look at the main method frame in the stack diagram.*
- ✔ (d) 19  — *Correct. The main method frame shows the greet method was called at line 19.*

**❓ 選擇題 `q5_1_11`**

Notice the n() method is called both in method o() and method m().
The stack diagram shows the current execution
trace.  After line 12 executes and the n() method completes,
control will return to which line in which method?

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/stackframeq3.png)

- 　 (a) line 21 in method main.  — *Incorrect. The stack diagram shows method n was called by method m.*
- 　 (b) line 6 in method o.  — *Incorrect. The stack diagram shows method n was called by method m.*
- ✔ (c) line 16 in method m.  — *Correct. The stack diagram shows method n was called by method m.*

**❓ 選擇題 `q5_1_12`**

What is the last thing printed when the program runs?

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/stackframeq4.png)

- 　 (a) Called n  — *Incorrect. The last method call in the main is to method o().  Look at the last line in method o().*
- 　 (b) Called o  — *Incorrect. The last method call in the main is to method o().  Look at the last line in method o().*
- 　 (c) Called m  — *Incorrect. The last method call in the main is to method o().  Look at the last line in method o().*
- ✔ (d) After n  — *Correct. *

 **Coding Exercise**

**▶ ActiveCode `code5_1_2`**（課文內練習，有自動測試）

A refrain is similar to a chorus, although usually shorter in length such as a single line that gets repeated.
In the song below, the refrain is "The farmer in the dell".
Add a method named "refrain" and update the main method to call the new method 3 times in place of the duplicate print statements.
Run your program to ensure the output is correct.
```java
public class FarmerSong
{

  //add your new method here

  public static void main(String args[])
  {
     System.out.println("The farmer in the dell");
     System.out.println("The farmer in the dell");
     System.out.println("Heigh ho the derry-o");
     System.out.println("The farmer in the dell");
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
      public void testSignature(){
        int count = countOccurences(getCode(),"public static void refrain()");
        boolean passed = count == 1;
        passed = getResults("1 refrain signature",  count  + " refrain signature", "Refrain method signature", passed);
        assertTrue(passed);
      }

      @Test
      public void testcodeContains(){
        int count = countOccurences(getCode(),"refrain();");
        boolean passed = count == 3;
        passed = getResults("3 refrain calls",  count  + " refrain calls", "Call refrain() from the main method", passed);
        assertTrue(passed);
      }

  }
```

</details>

### Summary

- **Procedural Abstraction** (creating methods) reduces the complexity and repetition of code. We can name a block of code as a method and call it whenever we need it, abstracting away the details of how it works.

- A programmer breaks down a large problem into smaller subproblems by creating methods to solve each individual subproblem.

- Write a **method definition** with a **method signature** like `public static void chorus()` and a **method body** that consists of statements nested within {}.

- Call the method using its name followed by parentheses `chorus()`.  The method call executes the statements in the method body.

---

<!-- source: Unit5-Writing-Methods/topic-5-2-method-parameters.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-2-method-parameters.html)

## Method Parameters

Consider two verses in the "Old MacDonald" song:

===================================  ===================================
           Verse 1                             Verse 2
===================================  ===================================
 Old MacDonald had a farm            Old MacDonald had a farm
 E-I-E-I-O                           E-I-E-I-O
 And on that farm he had a **cow**   And on that farm he had a **duck**
 E-I-E-I-O                           E-I-E-I-O
 With a **moo-moo** here             With a **quack-quack** here
 And a **moo-moo** there             And a **quack-quack** there
 Here a **moo**, there a **moo**     Here a **quack**, there a **quack**
 Everywhere a **moo-moo**            Everywhere a **quack-quack**
 Old MacDonald had a farm            Old MacDonald had a farm
 E-I-E-I-O                           E-I-E-I-O
===================================  ===================================
Each verse is identical, except for the animal (cow vs duck) and the noise (moo vs quack).
We can create a method named **verse** to abstract the repetitive lines,
but the method will need two **formal parameters**, which are placeholders that allow
different values to be substituted for the animal and noise when the method is called.
The method body will use the formal parameter variables to customize the
print statements.

```java
public static void verse( String animal, String noise )
{
  System.out.println( "Old MacDonald had a farm" );
  System.out.println( "E-I-E-I-O" );
  System.out.println( "And on that farm he had a " + animal );
  System.out.println( "E-I-E-I-O" );
  System.out.println( "With a " + noise + "-" + noise + " here") ;
  System.out.println( "And a " + noise + "-" + noise + " there" );
  System.out.println( "Here a " + noise + ", there a " + noise );
  System.out.println( "Everywhere a " + noise + "-" + noise );
  System.out.println( "Old MacDonald had a farm" );
  System.out.println( "E-I-E-I-O" );
}
```

When you call the method, you provide values between the parentheses, called **actual arguments** or **actual parameters**, that are
copied into the formal parameter variables.

```java
verse( "cow", "moo" );
verse( "duck", "quack" );
```

The main method will call the verse method twice, once for the cow and once for the duck.
The call stack diagram shown below corresponding to the `verse( "cow" , "moo" );`  method call.
If you look at the frame on the call stack for the `verse` method, it
contains not only the current line but also the formal parameter variables and values.  The print statements will use the formal parameter variables to customize the output.

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/stackframesong.png)

**▶ ActiveCode `code5_2_1`**（課文內練習，有自動測試）

Update the main method to add a third verse to the song with another animal and noise. Use the CodeLens button to step through the code.
```java
public class Song
{

  public static void verse(String animal, String noise)
  {
    System.out.println( "Old MacDonald had a farm" );
    System.out.println( "E-I-E-I-O" );
    System.out.println( "And on that farm he had a " + animal );
    System.out.println( "E-I-E-I-O" );
    System.out.println( "With a " + noise + "-" + noise + " here") ;
    System.out.println( "And a " + noise + "-" + noise + " there" );
    System.out.println( "Here a " + noise + ", there a " + noise );
    System.out.println( "Everywhere a " + noise + "-" + noise );
    System.out.println( "Old MacDonald had a farm" );
    System.out.println( "E-I-E-I-O" );
  }

  public static void main(String[] args)
  {
    verse( "cow" , "moo" );
    verse( "duck" , "quack" );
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
    super("Song");
  }

  @Test
  public void test1()
  {
    String code = getCode();
    int numVerses = countOccurences(code, "verse(");
    numVerses--; //exclude definition
    boolean passed = numVerses >= 3;

    passed = getResults("3 verses", numVerses + " verses", "Update the main with a third verse call", passed);
    assertTrue(passed);
  }
}
```

</details>

### Refactoring - Removing Duplicate Code

Sometimes a program has blocks of code that are similar, but not exactly the same.
The code might perform a similar function but with different values.

We can introduce a method to perform a task that can be generalised by having formal parameter variables.
The method can adapt to a variety of  situations
depending on the values passed into the method.

The `PayrollCalculator` class listed below calculates and prints the weekly pay for two employees.
Do you notice any redundancy?

```java
public class PayrollCalculator
{

  public static void main(String[] args) {

    double hourlyRate, hoursWorked, weeklyPay;
    String employee;

    //Calculate weekly pay for Fred
    employee = "Fred";
    hourlyRate = 12.50;
    hoursWorked = 20;
    weeklyPay = hourlyRate * hoursWorked;
    System.out.println(employee  + ":" + weeklyPay);

    //Calculate weekly pay for Amir
    employee = "Amir";
    hourlyRate = 15.0;
    hoursWorked = 35;
    weeklyPay = hourlyRate * hoursWorked;
    System.out.println(employee  + ":" + weeklyPay);

  }

}
```

The table below displays the code for each employee side by side.  The first three lines of code
are the same except for
the value in the right hand side of each assignment, while the last two lines of code are identical.

================================================   =================================================
Calculate pay for first employee                   Calculate pay for second employee
================================================   =================================================
employee = "Fred";                                 employee = "Amir";
hourlyRate = 12.50;                                hourlyRate = 15.0;
hoursWorked = 20;                                  hoursWorked = 35;
weeklyPay = hourlyRate * hoursWorked;              weeklyPay = hourlyRate * hoursWorked;
System.out.println(employee  + ":" + weeklyPay);   System.out.println(employee  + ":" + weeklyPay);
================================================   =================================================
The redundant calculation and printing can be eliminated by adding a new method named `calculatePay`.
Three formal parameters are needed to allow different
values to be passed into the method: `employee`, `hourlyRate`, and `hoursWorked`.
The `weeklyPay` variable is declared in the method body, since its value is computed using the formal parameter variables.
A variable declared in a method is called a **local variable**.

```java
public static void calculatePay ( String employee, double hourlyRate, double hoursWorked)
{
   double weeklyPay = hourlyRate * hoursWorked;
   System.out.println(employee  + ":" + weeklyPay);
}
```

When the **calculatePay** method is called, actual values must be provided for each parameter:

```java
calculatePay ( "Fred", 12.50, 20.0 );
calculatePay ( "Amir", 15.00, 35.0 );
```

**▶ ActiveCode `code5_2_2`**（課文內練習，有自動測試）

Update the code below to add the `calculatePay` method.  Update the `main` method to
call the `calculatePay` method twice to compute the pay for each employee.
Use the CodeLens button to confirm that your main method makes the two calls to calculatePay, with the correct values passed into the method.
```java
public class PayrollCalculator
{

  //add a new static method calculatePay here

  public static void main(String[] args)
  {

      //call calculatePay for employee Fred, hourly rate 12.50 and hours worked 20.0

      //call calculatePay for employee Amir, hourly rate 15.0 and hours worked 35.0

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
    super("PayrollCalculator");
  }

  @Test
      public void test1()
      {
          String output = getMethodOutput("main");
          String expect = "Fred:250.0\nAmir:525.0\n";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }

  @Test
      public void test2()
      {
         String code = getCode();
         int sig = countOccurences(code, "public static void calculatePay(");
         boolean passed = sig == 1;
         passed = getResults("1 method signature", sig + " method signature", "Add a new method calculatePay", passed);
         assertTrue(passed);
      }

  @Test
      public void test3()
      {
         String code = getCode();
         int calls = countOccurences(code, "calculatePay(\"");
         boolean passed = (calls==2);
         passed = getResults("2 calls", calls + " calls", "Update the main with two calls to calculatePay", passed);
         assertTrue(passed);
      }

}
```

</details>

 **Check your understanding**

**❓ 選擇題 `q5_2_1`**

What is printed by the method call:  calculatePay ( "Chen", 20.00, 15.00 ) ;

- 　 (a) Chen 20.00 15.00  — *Incorrect. The weeklyPay is computed as 20.00 * 15.00.  This result is used in the print statement.*
- ✔ (b) Chen:300.0  — *Correct.*
- 　 (c) employee:weeklyPay  — *Incorrect. The actual values of the employee and weeklyPay variables will be printed.  *

> **Note**
> A call stack method frame stores formal parameter variables as well as local variables.

**❓ 選擇題 `q5_2_2`**

The figure shows the call stack after line 8 executed.  Notice the weeklyPay local variable is stored in the
calculatePay method frame on the call stack.    What is printed when line 9 executes?

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/stackframecalculatepay.png)

- ✔ (a) Chris:125.0  — *Correct.*
- 　 (b) employee:weeklyPay  — *Incorrect. The actual values of the employee and weeklyPay variables will be printed.*
- 　 (c) "Chris":125.0  — *Incorrect. The CodeLens tool just shows quotes to let you know the value is a String.  *

When a method is called, the right method definition is found by
checking the **method header** at the top of the method
definition to match the name, number and type of arguments, and return type.

**❓ 選擇題 `q5_2_3`**

Based on the method header shown below, which method call is correct?

```java
public static void mystery(int i)
```

- 　 (a) mystery("9");  — *The type of the actual argument "9" is String, but the formal parameter i is an int.*
- ✔ (b) mystery(9);  — *The type of the actual argument 9 and the formal parameter i are both int.*
- 　 (c) mystery(5, 7);  — *The method expects one int to be passed as an actual argument, not 2.  *

**❓ 選擇題 `q5_2_4`**

Based on the method header shown below, which method call is correct?

```java
public static void mystery(String s, int i)
```

- ✔ (a) mystery("abc", 9);  — *The actual argument and formal parameter types match.*
- 　 (b) mystery("xyz", "9");  — *The second parameter i has type int, while the second argument "9" is a string.*
- 　 (c) mystery(9, 5);  — *The method expects a string and an int as actual arguments, not two ints. *

**❓ 選擇題 `q5_2_5`**

Based on the method header shown below, which method call is correct?

```java
public static void mystery(boolean b, String s)
```

- 　 (a) mystery("true", "hello");  — *"true" is a String, not a boolean.*
- 　 (b) mystery("hello", false);  — *The first argument should be a boolean, and the second argument should be a String.*
- ✔ (c) mystery(true, "hello");  — *The actual argument and formal parameter types match. *

**❓ 選擇題 `q5_2_6`**

A class can have several methods with the same name as long as the type or number of formal parameters is different.
You may recall from the constructor lesson that this is called "overloading".
Select the method call that causes the program to print `second method 5`.

```java
public class TestArgumentPassing {
  public static void mystery ( String str )
  {
    System.out.println("first method " + str);
  }

  public static void mystery ( int num )
  {
    System.out.println("second method " + num);
  }

  public static void mystery ( int num , String str)
  {
    System.out.println("third method " + num + "," + str);
  }

  public static void main (String[] args)
  {

  }

}
```

- 　 (a) mystery("5");  — *Incorrect.  This will call the first method, which expects a String value.*
- ✔ (b) mystery(5);  — *Correct.  The second method expects an integer value.*
- 　 (c) mystery(5, "5");  — *Incorrect.  This will call the third method, which expects two values to be passed as arguments.*

### Variable Scope

A variable may be available for use in some lines of code, but not others.
The **scope** of a variable is the region of the program that is it visible, which means it is accessible by name
and can be used in the code.

A variable declared inside a method is called a **local variable**.
The scope of a local variable is the method body
in which it is declared.
You can't use a variable before it is declared, so in fact the scope begins on the line that declares the variable
and continues until the last line of code in the method or block.    The local variable's memory location is  only available while
the method is executing.  When the method completes, the memory location is released. If you called
the method again, the old value is not available.

**▶ ActiveCode `code5_2_3`**（課文內練習）

Use the CodeLens button to step through the two method calls in the main.  Notice the `inches` and `centimeters` variables are
visible in the `inchesToCentimeters` method but not the `main` method.
```java
public class ScopeExample
{
  public static void inchesToCentimeters(double inches)
  {
      double centimeters = inches * 2.54;
      System.out.println(inches + "-->" + centimeters);
  }

  public static void main(String[] args)
  {
      inchesToCentimeters(10);
      inchesToCentimeters(15.7);
  }

}
```

The `inchestToCentimeters` method defines a local
variable `centimeters`, which is only visible inside that method.
The main method can't see or use the variable.  Each time the inchestToCentimeters method is called, a new memory location is
created for the local variable.

A formal parameter is like a local variable in that its scope is the body of the corresponding method.
The `inches` variable is only visible in the `inchesToCentimeters` method body.

> **Note**
> A local variable has its value initialized within the method body.
>
> A formal parameter has its value initialized by the method call.

You must explicitly assign a local variable a value before you can use it
in a calculation.  The compiler will warn you if you try to use a local variable in a calculation or print statement before it has been assigned a value.

 **Check your understanding**

**❓ 選擇題 `q5_2_7`**

The variable `age` is visible in which method(s)?

```java
public class Visibility {

  public static void print1(int num) {
    System.out.println("num is " + num);
  }

  public static void main(String[] args) {
      int age = 20;
      print1(age);
  }
}
```

- 　 (a) print1  — *Method print1 accesses num, which is a formal parameter with method level scope.*
- ✔ (b) main  — *Method main can accesses the local variable age, since it is declared in the main method.*
- 　 (c) print1 and main  — *Variable age is declared in the main method, so it can't be accessed in the print1 method.*

**❓ 選擇題 `q5_2_8`**

Which method has a scope error (i.e. uses a variable that is not visible in that method)?

```java
public class Visibility {

  public static void print1(int num) {
    System.out.println("num is " + num);
  }

  public static void print2() {
    System.out.println("age is " + age);
  }

  public static void main(String[] args) {
      int age = 20;
      print1(age);
      print2();
  }
}
```

- 　 (a) print1  — *Method print1 accesses num, which is a formal parameter with method level scope.*
- ✔ (b) print2  — *Method print2 accesses age, which is not accessible since it is declared in the main method.*
- 　 (c) main  — *Method main accesses age, which is a local variable with method level scope..*

### Method Tracing

A method can call other methods to help it do its job.

 **Check your understanding**

**❓ 選擇題 `q5_2_9`**

Consider the following methods:

```java
public static void inchesToCentimeters(double i)
{
    double c = i * 2.54;
    printInCentimeters(i, c);
}

public static void printInCentimeters(double inches, double centimeters)
{
    System.out.println(inches + "-->" + centimeters);
}

public static void main(String[] args)
{
    inchesToCentimeters(10);
}
```

What is printed when the main method is run?    It might help to draw out a stack diagram on paper, or use the CodeLens visualizer to step through the code.

- inches --> centimeters

  - The values of the variables inches and centimeters should be printed out, not the words.

- 10 -->  25

  - Two doubles should be printed, not two ints, and the centimeters should be 25.4

- 25.4 --> 10

  - Inches should be printed before centimeters.

- 10 --> 12.54

  - c = 10 * 2.54 = 25.4, not 12.54.

- 10.0 --> 25.4

  + Correct! centimeters = 10 * 2.54 = 25.4.

**❓ 選擇題 `q5_2_10`**

Consider the following methods.

```java
public static void splitPizza(int numOfPeople)
{
    int slicesPerPerson = 8/numOfPeople;
    /* INSERT CODE HERE */
}

public static void printSlices(int slices)
{
    System.out.println("Each person gets " + slices + " slices each");
}
```

Which of the following lines would go into `/* INSERT CODE HERE */` in the method splitPizza in
order to call the `printSlices` method to print the number of slices per person correctly?

- printSlices(slicesPerPerson);

  + Correct! If you had 4 people, slicesPerPerson would be 8/4=2 and printSlices would print out "Each person gets 2 slices each".

- printSlices(numOfPeople);

  - If you had 4 people, this would print out that they get 4 slices each of an 8 slice pizza.

- printSlices(8);

  - This would always print out 8 slices each.

- splitPizza(8);

  - This would not call the printSlices method.

- splitPizza(slicesPerPerson);

  - This would not call the printSlices method.

 **Check your understanding**

**❓ 選擇題 `q5_2_11`**

What does the following code print?

```java
public class MethodTrace
{
  public static void square(int x)
  {
      System.out.print(x*x);
  }
  public static void divide(int x, int y)
  {
      System.out.println(x/y);
  }
  public static void main(String[] args) {
      square(5);
      System.out.print(" and ");
      divide(4,2);
  }
 }
```

- ✔ (a) 25 and 2  — *Correct.*
- 　 (b) 25 and .5  — *The order of the arguments to the divide(x,y) method will divide x by y and return an int result.*
- 　 (c) 2 25  — *The square(x) method is called before the divide(x,y) method.*
- 　 (d) 25 2  — *The main method prints out " and " in between the method calls.*
- 　 (e) Nothing, it does not compile.  — *Try the code in the CodeLens visualizer.*

### Pass by value

Java uses **pass by Value** when it passes arguments into a method.
This means that a copy of the actual parameter value is stored in the formal parameter variable.
The original value outside the method is not changed if a new value is assigned to the formal parameter within the method body.  **It is generally not a good idea to change the
value of a formal parameter inside a method, however it is possible as the example below shows.**

 **Check your understanding**

**▶ ActiveCode `code5_2_4`**（課文內練習）

Use the CodeLens button to watch how the square method
alters the value of x, while the value of y in the main method is not affected.

Try changing the name of the variable in the main method to "x" and rerun the program.  You should see
that the variable in the main method remains unaffected by changes made in the square method, even when
the variables have the same name.
```java
public class CallByValue
{
  public static void square(int x)
  {
    x = x * x;
    System.out.println(x);
  }

  public static void main(String[] args)
  {
    int y = 5;
    square(y);
    System.out.println(y);
  }
}
```

If you pass in an argument that holds a reference to an object,
like a String or Person or Turtle object, a copy of this reference
is passed in and saved in the parameter variable. You will explore
this more in the following unit.

###  Programming Challenge : Calculating Shipping Costs

The ShippingCostCalculator class listed below computes and prints the shipping cost for 3 different items based on their weight.
The cost is 9.95 if the item weighs less than 15.0, otherwise the cost is 12.95.
While the if-else statements are not identical
due to the different variables names (weight1 vs weight2 vs weight3, cost1 vs cost2 vs cost3),
each tests the weight and assigns the cost in the same way.

```java
public class ShippingCostCalculator {

  public static void main(String[] args) {

    double weight1, weight2, weight3;
    double cost1, cost2, cost3;

    weight1 = 22.0;
    weight2 = 10.0;
    weight3 = 12.0;

    //calculate cost for item#1
    if (weight1 < 15.0)
    {
      cost1 = 9.95;
    }
    else
    {
      cost1 = 12.95;
    }
    System.out.println(cost1);

    //calculate cost for item#2
    if (weight2 < 15.0)
    {
      cost2 = 9.95;
    }
    else
    {
      cost2 = 12.95;
    }
    System.out.println(cost2);

    //calculate cost for item#3
    if (weight3 < 15.0)
    {
      cost3 = 9.95;
    }
    else
    {
      cost3 = 12.95;
    }
    System.out.println(cost3);

    }
  }
```

The redundant code will be eliminated by adding a new method to
compute and print the cost based on item weight.

**▶ ActiveCode `code5_2_5`**（Programming Challenge，有自動測試）

- Update the program below to add a new method  `calculateShipping` that has one formal parameter for `weight`.  The method will need a local variable for `cost`.  The method should test the weight and print the corresponding cost.
- Update the main method to replace the existing code with 3 calls to `calculateShipping`, each passing an actual value for weight.  The main method will no longer need local variables.
- Confirm that the new version of the program produces the same output as the original version.
```java
public class ShippingCostCalculator {

public static void main(String[] args) {

   double weight1, weight2, weight3;
   double cost1, cost2, cost3;

   weight1 = 22.0;
   weight2 = 10.0;
   weight3 = 12.0;

   //calculate cost for item#1
   if (weight1 < 15.0)
   {
      cost1 = 9.95;
   }
   else
   {
      cost1 = 12.95;
   }
   System.out.println(cost1);

   //calculate cost for item#2
   if (weight2 < 15.0)
   {
      cost2 = 9.95;
   }
   else
   {
      cost2 = 12.95;
   }
   System.out.println(cost2);

   //calculate cost for item#3
   if (weight3 < 15.0)
   {
      cost3 = 9.95;
   }
   else
   {
      cost3 = 12.95;
   }
   System.out.println(cost3);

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
    super("ShippingCostCalculator");
  }
    @Test
    public void checkSig(){
      String code = getCode();
      int num = countOccurences(code, "public static void calculateShipping(");
      boolean passed = num == 1;
      passed = getResults("1 method declaration", num + " method declaration", "Declare the static calculateShipping method", passed);
      assertTrue(passed);
    }

    @Test
    public void checkCodeContains3(){
      String code = getCode();
      int num = countOccurences(code, "calculateShipping(");
      num--;  //exclude method signature
      boolean passed = num ==3;
      passed = getResults("3 method calls", num + " method calls", "Call the calculateShipping method 3 times", passed);
      assertTrue(passed);
    }

    @Test
    public void testMain() throws IOException
    {
          String output = getMethodOutput("main");
          String expect = "12.95\n9.95\n9.95";
          boolean passed = output.contains(expect);
          getResults(expect, output, "Expected output from main");
          assertTrue(passed);
    }
  }
```

</details>

### Summary

- When you call a method, you can give or pass in values called **arguments** or **actual parameters** inside the parentheses. The arguments are saved in local **formal parameter** variables  that are declared in the method header.

- Values provided in the arguments in a method call need to correspond to the order and type of the parameters in the method signature.

- When an actual parameter is a primitive value, the formal parameter is initialized with a copy of that value.

- New values assigned to the formal parameter within the method have no effect on the corresponding actual parameter.

---

<!-- source: Unit5-Writing-Methods/topic-5-3-method-return.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-3-method-return.html)

## Method Returns

A method bundles together lines of code that perform a specific task.

- You can pass values into a method using formal parameters.
- You can pass a value out of a method using a **return statement**.

You saw examples of  methods that return values in Unit 2 with the `Turtle` methods (getWidth, getXpos, etc).
The method calls were usually on the right hand side of an assignment, or they were contained in a print statement.
When a method returns a value, the code should do something with the value such as store it in a
variable or print it.

You will learn how to  create methods that access object attributes in a later lesson.
This lesson shows
you how to create static methods that are functions.
A function takes one or more values passed as formal parameters and computes a new value to return.

A method can return at most one value.  The method signature specifies the **return type**, which can be a primitive (int, double, boolean),
a class (String, Turtle, etc), or void.

**❓ 選擇題 `q5_3_1`**

This method computes the volume of a cylinder.  The method has formal parameters for radius and height, and returns a value representing the corresponding volume.
Given the method signature, what is the return type?

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/volumeCylinder.png)

- 　 (a) public  — *This is the access modifier.*
- 　 (b) static  — *This is the non-access modifier.*
- ✔ (c) double  — *Correct. This is the return type.*
- 　 (d) volumeCylinder  — *This is the method name.*

### Method Return Type

A **void** return type means the method does not return a value.
If a method has a **non-void** return type, then it must contain a **return statement** that specifies the value to return.
The return type must match with the value in the return statement.

Click on each tab to observe the data flowing into the method through the formal parameters and out of the method through the return statement.

**【Tab：Tab 1】**
The program starts at the first line of the main method.
The red arrow shows that line 12 is next to execute, which will call the volumeCylinder function.

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/frame1.png)

**【Tab：Tab 2】**
The stack diagram shows a new frame was created for the volumeCylinder(4,10) method call. The new
stack frame contains the formal parameter variables initialized to the actual argument values.

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/frame2.png)

**【Tab：Tab 3】**
After line 6 is executed, the stack frame shows the computed value 502.6 will be returned
out of the method.  Where does the returned value go?  The call stack diagram indicates the value
is returned to line 12 of the main method, since that is the line of code that called the volumeCylinder method.

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/frame3.png)

**【Tab：Tab 4】**
The value was returned to the main method and line 12 assigns the value to the "vol" local variable.
Line 13 is the next line to execute.

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/frame4.png)

**【Tab：Tab 5】**
Line 13 prints the value stored in the vol local variable.  The output window shows what was printed.

![](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/Figures/frame5.png)

**▶ ActiveCode `code5_3_1`**（課文內練習）

Use the CodeLens to step through the code.  Experiment with passing different values to the volumeCylinder method.
```java
public class VolumeExample
{
  public static double volumeCylinder(double radius, double height)
  {
    return Math.PI * radius * radius * height;
  }

  public static void main(String args[])
  {
    // Calculate the volume of a cylinder  radius=4 and height=10
    double vol = volumeCylinder(4, 10);
    System.out.println(vol);
  }
}
```

 **Coding Exercise**

**▶ ActiveCode `code5_3_2`**（課文內練習，有自動測試）

The code below contains a method `inchesToCentimeters` that computes and prints the centimeter equivalent of the value passed into the inches parameter.
Instead of printing the centimeter value inside the inchesToCentimeters method, you should update the
method to return the value and then move the printing to the main method.  You will have to change
the return type of the inchesToCentimeters method to match the type of the value being returned.
Update the `main` method to print the value returned by the `inchesToCentiments` method.
```java
public class InchesToCentimeters
{
  public static void inchesToCentimeters(double inches)
      {
          double centimeters = inches * 2.54;
          System.out.println(centimeters);
      }

      public static void main(String[] args)
      {
          inchesToCentimeters(10);
          inchesToCentimeters(12.5);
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
    super("InchesToCentimeters");
  }

  @Test
  public void checkCodeContainsSig(){
    String code = getCode();
    int num = countOccurences(code, "public static double inchesToCentimeters(double inches)");
    boolean passed = num ==1;
    passed = getResults("1 signature", num + " signature", "Return type of inchesToCentimeters method", passed);
    assertTrue(passed);
  }

  @Test
  public void checkCodeContainsReturn(){
    String code = getCode();
    int num = countOccurences(code, "return");
    boolean passed = num ==1;
    passed = getResults("1 return", num + " return" , "Return statement in inchesToCentiments method", passed);
    assertTrue(passed);
  }

  @Test
  public void testMain() throws IOException
  {
        String output = getMethodOutput("main");
        String expect = "25.4\n31.75";
        boolean passed = output.contains(expect);
        getResults(expect, output, "Expected output from main");
        assertTrue(passed);
  }
}
```

</details>

 **Check your understanding**

**❓ 選擇題 `q5_3_3`**

Based on the method header below, which return statement has the correct type?

```java
public static int mystery()
```

- 　 (a) return "hello";  — *The method return type int does not match the return statement type String. *
- 　 (b) return true;  — *The method return type int does not match the return statement type boolean.*
- 　 (c) return 7.5;  — *The method return type int does not match the return statement type double.*
- ✔ (d) return 10;  — *The method return type int matches the return statement type int.*

**❓ 選擇題 `q5_3_4`**

Based on the method header below, which return statement has the correct type?

```java
public static boolean mystery2()
```

- 　 (a) return "hello";  — *The method return type boolean does not match the return statement type String. *
- ✔ (b) return true;  — *The method return type boolean matches the return statement type boolean.*
- 　 (c) return "true";  — *The method return type boolean does not match the return statement type String.*
- 　 (d) return 10;  — *The method return type boolean does not match the return statement type int.*

**❓ 選擇題 `q5_3_5`**

Based on the method header below, which assignment statement is correct?

```java
public static int mystery3()
```

- 　 (a) String result = mystery3();  — *The method return type int does not match the variable type String. *
- ✔ (b) int result = mystery3();  — *The method return type int matches the variable type int.*
- 　 (c) boolean result = mystery3();  — *The method return type int does not match the variable type boolean.*

**❓ 選擇題 `q5_3_6`**

Based on the method header below, which statement is correct for calling the method?

```java
public static void mystery4()
```

- 　 (a) String result = mystery4();  — *A void return type means no value is returned.  There is no value to assign. *
- 　 (b) int result = mystery4();  — *A void return type means no value is returned.  There is no value to assign. *
- 　 (c) boolean result = mystery4();  — *A void return type means no value is returned.  There is no value to assign. *
- ✔ (d) mystery4();  — *A void return type means no value is returned.  You call the method as a statement.*

**❓ 選擇題 `q5_3_7`**

Based on the method header below, which return statement DOES NOT have the correct type?

```java
public static int mystery()
```

- 　 (a) return 10;  — *The method return type int matches the return statement type int.*
- 　 (b) return 12 * 4;  — *The method return type int matches the return statement type int.*
- 　 (c) return 15 / 2;  — *The method return type int matches the return statement type int.*
- ✔ (d) return 3.7 ;  — *The method return type int does not match the return statement type double.*

 **Coding Exercise**

**▶ ActiveCode `code5_3_3`**（課文內練習，有自動測試）

A pedometer estimates that taking 2,000 steps is the same as walking 1 mile.
Write a method `convertToMiles` that takes a parameter for the number of steps and returns the equivalent miles walked.
Update the main method to call `convertToMiles` 3 times with values 500, 2000, 3000.
Carefully consider the method return type.  Watch out for integer division in the method body!
You can assume the number of steps is an integer.
```java
public class StepCounter
{
    //add convertToMiles method here

    public static void main(String[] args)
    {
       System.out.println("500 steps is equal to " + convertToMiles(500) + " miles");
       //add 2 more method calls here for 2000 and 3000 steps.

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
  public void checkCodeContainsSig()
  {
    String code = getCode();
    int num = countOccurences(code, "public static double convertToMiles(int");
    boolean passed = num ==1;
    passed = getResults("1 signature", num + "signature", "The convertToMiles signature is not correct. Check your return type and the parameter type", passed);
    assertTrue(passed);
  }

  @Test
  public void checkCodeContainsReturn()
  {
    String code = getCode();
    int num = countOccurences(code, "return");
    boolean passed = num ==1;
    passed = getResults("1 return", num + " return", "The method convertToMiles is missing a return statement", passed);
    assertTrue(passed);
  }

  @Test
  public void testMain() throws IOException
  {
        String output = getMethodOutput("main");
        String expect = "500 steps is equal to 0.25 miles\n2000 steps is equal to 1.0 miles\n3000 steps is equal to 1.5 miles";
        boolean passed = output.equals(expect);
        getResults(expect, output, "Expected output from main");
        assertTrue(passed);
  }
}
```

</details>

 **Coding Exercise**

**▶ ActiveCode `code5_3_4`**（課文內練習，有自動測試）

Write a function `randomInteger` that takes two integer
parameters `min` and `max` and returns a random integer value between min and max (inclusive).
Have the main method call the function with different values.  You might want to go back and
review random number generation in Unit 2-9.
```java
public class RandomNumberInRange
{
    //add your method here

    public static void main(String args[])
    {
       //test your method by calling it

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
    super("RandomNumberInRange");
  }

  @Test
  public void checkCodeContainsSig(){
    String code = getCode();
    int num = countOccurences(code, "public static int randomInteger(int min, int max");
    boolean passed = num ==1;
    passed = getResults("1 signature", num + " signature" , "The randomInteger signature is not correct. Check your return type and the parameters", passed);
    assertTrue(passed);
  }

  @Test
  public void checkCodeContainsReturn(){
    String code = getCode();
    int num = countOccurences(code, "return");
    boolean passed = num ==1;
    passed = getResults("1 return", num + " return", "The method randomInteger is missing a return statement", passed);
    assertTrue(passed);
  }

  @Test
    public void test1()
    {
        String code = getCode();
        int numRandom = countOccurences(code, "Math.random()");

        boolean passed = numRandom >= 1;
        passed = getResults("1+", ""+numRandom, "1 call to Math.random()", passed);
        assertTrue(passed);
    }

}
```

</details>

### Summary

- A method can return at most one value

- The method signature must specify the return type

- A void return type indicates the method does not return a value

- The return statement is used to return a value

- The return statement causes control to immediately transfer out of the method.

---

<!-- source: Unit5-Writing-Methods/topic-5-4-comments.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-4-comments.html)

## Method Comments and Conditions

In industry you often produce code that other people will use and you will use code other people produced.  It is important
to document your code to facilitate understanding and reuse.

### Method Comments

Recall that there are 3 types of comments in Java:

1. `//` Single line comment
2. `/*` Multiline comment `*/`
3. `/**` Documentation comment `*/`

The special characters `//` are used to mark the rest of the line as a comment in many programming languages.  If the comment is going to be multiple lines, we use `/*` to start the comment and `*/` to end the comment.

The multi-line comment, `/**`  `*/` is called the documentation comment.
Java has a cool tool called javadoc that comes with the Java JDK that will pull out all of these
comments to make documentation of a class as a web page.  This tool generates the official Java
documentation too, for example for the String class.
It's a good idea to use the documentation comment in front of classes, methods, and
instance variables in case you want to use this tool.

The are some special tags that you can use in Java documentation. These are not required but many programmers use them. Here are some common tags:

- @author  Author of the program
- @since   Date released
- @version Version of program
- @param   Parameter of a method
- @return  Return value for a method

The code below shows example commenting for a class and two enclosed methods.

```java
/**
* The Converter program implements an application that
* converts inches to centimeters and prints
* the equivalent quantities.
*
* @author  Fred Smith
* @version 1.0
* @since   2020-01-31
*/
public class Converter {

    /**
    * This method is used to convert inches to centimeters.
    * @param inches A double representing a quantity of inches.
    * @return double The equivalent quantity of centimeters.
    */
    public static double inchesToCentimeters(double inches)
    {
        return inches * 2.54;
    }

    /**
    * The main method demonstrates use of the inchesToCentimeters method.
    * @param args Unused.
    * @return Nothing.
    */
    public static void main(String[] args)
    {
        System.out.println("10 inches = " + inchesToCentimeters(10) + " centimeters");
        System.out.println("15.7 inches = " + inchesToCentimeters(15.7) + " centimeters");
    }

}
```

### Preconditions and  Postconditions

As you write methods in a class, it is a good idea to keep in mind the **preconditions** and the **postconditions** for the method and write them in the comments. A precondition is a condition that must be true for your method code to work, for example the assumption that the parameters have values and are not null. The methods could check for these preconditions, but they do not have to. The precondition is what the method expects in order to do its job properly.

A postcondition is a condition that is true after running the method. It is what the method promises to do. Postconditions describe the outcome of running the method, for example what is being returned or the changes to the instance variables. These assumptions are very useful to other programmers who want to use your class and get the correct results.

Let's consider the substring method in Java. This method has a strong precondition that its arguments refer to indices within the given string.

 **Coding Exercise**

**▶ ActiveCode `code5_4_1`**（課文內練習，有自動測試）

The following code breaks the preconditions of the substring method and throws an IndexOutOfBoundsException. Can you fix the code by changing the arguments for the substring method to print out the substring "lo"? What are the preconditions for the substring method?
```java
public class SubstringPreconditions
{
  public static void main(String[] args)
  {
      String str = "hello";
      System.out.println( str.substring(-1,10) );
  }
}
```

<details><summary>自動測試</summary>

```java
// Test for Lesson 5.3.2 Substring-preconditions
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
    public RunestoneTests() {
        super("SubstringPreconditions");
    }

    @Test
    public void testMain() throws IOException
    {
        String output = getMethodOutput("main");
        String expect = "lo";
        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);
    }
}
```

</details>

> **Note**
> The method str.substring(beginIndex, endIndex) has the precondition that 0 <= beginIndex <= endIndex <= str.length.

 **Check your understanding**

**❓ 選擇題 `q5_4_1`**

The following method is intended to return the substring starting at index i until the end of the string. For example, getiToEnd("012",1) should return "12". Which of the following is the most appropriate precondition for the method so that it does not throw an exception?

```java
/* missing precondition */
public String getiToEnd(String str, int i)
{
    return str.substring(i, str.length());
}
```

- 　 (a) /* Precondition: i >= 0 */  — *This is true but it could still throw an exception if i is a large value.*
- 　 (b) /* Precondition: i <= str.length() */  — *This is true but it could still throw an exception if i is a negative value.   *
- 　 (c) /* Precondition: 0 < i < str.length() */  — *This is true but a little too restrictive.*
- ✔ (d) /* Precondition: 0 <= i < str.length() */  — *Correct. i can refer to character 0 up to str.length().*

---

<!-- source: Unit5-Writing-Methods/topic-5-5-lesson-workspace.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-5-lesson-workspace.html)

## Lesson Workspace

**▶ ActiveCode `code5_5_1`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code5_5_2`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code5_5_3`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code5_5_4`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code5_5_5`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code5_5_6`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code5_5_7`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code5_5_8`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code5_5_9`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code5_5_10`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `testaudio`**（課文內練習）

Testing audio tour
```java
public class TestAudio
{
   public static void main(String[] args)
   {
      System.out.println("Hello");
      System.out.println("Welcome");
   }
}
```
