# Unit1-Getting-Started：課程內容（本書正式章節，依目錄順序）

來源：RunestoneInteractive/csjava（Runestone CSJava 的原始檔），自動轉成 Markdown。互動元件（程式、選擇題、Parsons、填空）都保留了題目與答案。

---

<!-- source: Unit1-Getting-Started/topic-1-1-preface.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/topic-1-1-preface.html)

## Preface

**Introduction to Programming with Java** is designed to teach software application
development using the Java programming language.
This textbook includes an introduction to 2D graphics and animation.
The material is organized into units that are flexible enough to support both objects-early and objects-late approaches.

**Introduction to Programming with Java** is an adaption of the **CS Awesome** book created by
Dr. Beryl Hoffman, Associate Professor of Computer Science at Elms College, MA.
**CS Awesome** is a free AP CS A curriculum that was created in 2019 by adapting the AP CS A Java
Review e-book written by Dr. Barbara Ericson, Assistant Professor of Information at University of Michigan.
**Introduction to Programming with Java** was subsequently developed by Dr. Linda Seiter and Dr. Dan Palmer,
Professors of Computer Science
at John Carroll University, to evolve the curriculum to be suitable for a college-level course.

If you see errors or bugs, please report them with this form.

**Acknowledgements**

We gratefully acknowledge the use of the Runestone platform and Jobe server run by Brad Miller.
Please see the preface of CSAwesome **course.csawesome.org** for a list of the many contributors of the original eBook.

**License**

![](https://i.creativecommons.org/l/by-nc-sa/4.0/88x31.png)

This work is licensed under a creative commons.

Barbara Ericson barbarer@umich.edu
2014
All rights reserved.

Beryl Hoffman hoffmanb@elms.edu
2019
All rights reserved.

Linda Seiter lseiter@jcu.edu and Dan Palmer dpalmer@jcu.edu
2020
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright
   notice, this list of conditions and the following disclaimer.
* Redistributions in binary form must reproduce the above copyright
   notice, this list of conditions and the following disclaimer in the
   documentation and/or other materials provided with the distribution.
* Neither the name of the <organization> nor the
   names of its contributors may be used to endorse or promote products
   derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL <COPYRIGHT HOLDER> BE LIABLE FOR ANY
DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND
ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

---

<!-- source: Unit1-Getting-Started/topic-1-2-java-intro.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/topic-1-2-java-intro.html)

## Why Programming? Why Java?

What do Android phones, Minecraft, and Netflix have in common?
They're all programmed in Java! Many of the apps you use in an Android phone
or tablet are written in Java.
Java is a **programming language** that is used worldwide to
create software that we all use.

### First Java Program

Every program in Java is written as a **class**. Java is an **object-oriented language** and
we'll learn more about classes and objects in Unit 2. Inside the class,
there can be a **main method** that starts the program. When you ask the
Java environment to *run* a class, it will always start execution in the main method.
Here is the template for a simple Java program with a main method:

```java
public class MyClass
{
   public static void main(String[] args)
   {
      // Put your code here!
   }
}
```

> **Note**
> In Java every open curly brace `{` must have a matched close curly brace `}`.
> These are used to start and end class definitions and method definitions.
>
> The special characters `//` are used to mark the rest of the line as a comment.
> Comments can be helpful in describing what the code is doing.

 **Coding Exercise**:

Click on the `Save & Run` button below to have the
computer execute the `main` method in the following class.
`System.out.println("Hi there!");` prints out the characters between the first `"` and the
second `"` followed by a new line.
The `"Hi there!"` is called a **string literal**, and it can have zero to many characters
enclosed in starting and ending double quotes.
Then,
change the code  to print your name.
Be sure to keep the starting `"` and ending `"`.
Run the modified code to test your changes. If you revisit this page later and login,
click on `Load History` button and move the bar above it to see your previous code changes.

**▶ ActiveCode `code1_2_1`**（課文內練習，有自動測試）

Run this code to see the output below it.
Then change the code to print your name, for example "Hi Pat!", and run again.
If you mess up the code, hit the "Load History" button and use the slider to go back to a previous version.
```java
public class HelloExample
{
   public static void main(String[] args)
   {
      System.out.println("Hi there!");
   }
}
```

<details><summary>自動測試</summary>

```java
// should pass if/when they run code
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "Hi there!";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
}
```

</details>

You can copy the Java source code shown in this book into a file and save
it if you want to run it in an integrated development environment (IDE)
on your local computer (see section 1.7 for different IDEs).
You must name the file the same name as the class name with ".java" as the extension.
All code (programs) in Java must be defined inside a class in a source file,
and the name of the class must match the file name.

**▶ ActiveCode `code1_2_2`**（課文內練習，有自動測試）

Run this code to see the output below it.
Then change the code to add two more lines to the poem: "Java is interesting," followed by "And so are you!".
```java
public class PoemExample
{
   public static void main(String[] args)
   {
      System.out.println("Roses are red,");
      System.out.println("Violets are blue,");
   }
}
```

<details><summary>自動測試</summary>

```java
// should pass if/when they run code
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "Roses are red,\nViolets are blue,\nJava is interesting,\nAnd so are you!";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
}
```

</details>

Most command keywords in Java must be in lowercase,
but class names such as System and String are capitalized.
Commands in Java must end with a semicolon `;`. Think of the semicolon `;`
in Java like a period in English. You use a semicolon `;` to show the
end of a Java **statement**, just the way you use a period to show the end
of an English sentence.   Your programs won't run if you forget the semicolon at the
end of each statement.

### Print Commands

Java has two different print commands to print output to the screen:

- **System.out.println(value)** : prints the value followed by a new line (ln)
- **System.out.print(value)** : prints the value without advancing to the next line

 **Coding Exercise:**

**▶ ActiveCode `code1_2_3`**（課文內練習，有自動測試）

Run this code to see the output below it.
How would you change it to print the ! on the same line as Hi there
keeping all 3 print statements?
```java
public class HelloExample2
{
   public static void main(String[] args)
   {
      System.out.print("Hi ");
      System.out.println("there");
      System.out.print("!");
   }
}
```

<details><summary>自動測試</summary>

```java
// should pass if/when they run code
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "Hi there!";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
     @Test
     public void testLineCount() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "1 output line";
         String actual = "  output line";

         if (output.length() > 0) {
            actual = output.split("\n").length + actual;
         } else {
            actual = output.length() + actual;
        }
        boolean passed = getResults(expect, actual, "Checking lines of output");
        assertTrue(passed);
     }
}
```

</details>

 **Check Your Understanding**

**❓ 選擇題 `q1_2_1`**

Consider the following code segment.

```java
System.out.print("Java is ");
System.out.println("fun ");
System.out.print("and cool!");
```

What is printed as a result of executing the code segment?

- .. raw:: html

     <pre>Java is fun and cool!</pre>

  - Notice the println in line 2.

- .. raw:: html

     <pre>
     Java isfun
     and cool!
     </pre>

  - Notice the space after is in the first line.

- .. raw:: html

     <pre>Java is
     fun
     and cool!  </pre>

  - Notice that the first line is a print, not println.

- .. raw:: html

     <pre>Java is fun
     and cool!  </pre>

  + Correct! Pay attention to which lines are print or println.

A print statement can also contain numeric values and arithmetic expressions.  Don't use double quotes for
expressions that have a numeric value.

**▶ ActiveCode `code1_2_4`**（課文內練習，有自動測試）

Run this code to see the output below it.
Can you change the last print statement to print the sum of the values from 1 to 10?
```java
public class CalculationExample
{
   public static void main(String[] args)
   {
      System.out.println(570 * 23);
      System.out.println(12.34 / 5);
      System.out.println(1 + 2 + 3 + 4 + 5 );
   }
}
```

<details><summary>自動測試</summary>

```java
// should pass if/when they run code
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "13110\n2.468\n55\n";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }

}
```

</details>

**▶ ActiveCode `code1_2_5`**（課文內練習，有自動測試）

Run this code to see the output below it.  The output is not correct.
The second System.out.println statement should print the value resulting from the computation, not a literal string for the computation.
Get rid of the double quotes in the second println statement and run the program.
```java
public class CalculationErrorPrint
{
   public static void main(String[] args)
   {
      System.out.println("570 * 23 = ");
      System.out.println("570 * 23");
   }
}
```

<details><summary>自動測試</summary>

```java
// should pass if/when they run code
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "570 * 23 = \n13110\n";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }

}
```

</details>

**▶ ActiveCode `code1_2_6`**（課文內練習，有自動測試）

Assume you have some bills to pay.  The individual bill amounts are 89.50, 14.75, 45.12, and 92.50.
Add another print statement to sum and print the total bill amount on a separate line.  Don't just add the numbers in
your head and print the result. You must write the code to add up the numbers and print the result.
```java
public class CalculateBillTotal
{
   public static void main(String[] args)
   {
      System.out.println("Bill total:");

   }
}
```

<details><summary>自動測試</summary>

```java
// should pass if/when they run code
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "Bill total:\n241.87\n";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }

    @Test
    public void test2() throws IOException
    {
        String target1 = "System.out.println( 89.50 + 14.75 + 45.12 + 92.50";
        boolean passed1 = checkCodeContains("bill calculation", target1);

        assertTrue(passed1);
    }

}
```

</details>

**▶ ActiveCode `code1_2_7`**（課文內練習，有自動測試）

A bus starts out with no passengers.  Three people get on at the first stop.
Five people get on at the second stop.
One person gets off and eight people get on at the third stop.
Three people get off at the fourth stop. How many people are left on the bus?
Add another print statement to calculate and print the passengers remaining on the bus.
```java
public class PassengersOnBus
{
   public static void main(String[] args)
   {
      System.out.print("Passengers remaining : ");

   }
}
```

<details><summary>自動測試</summary>

```java
// should pass if/when they run code
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "Passengers remaining : 12\n";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }

    @Test
    public void test2() throws IOException
    {
        String target1 = "3 + 5 - 1 + 8 -3";
        boolean passed1 = checkCodeContains("passenger calculation", target1);

        assertTrue(passed1);
    }

}
```

</details>

### Syntax Errors

Computers don't actually speak Java so we have to **compile**
(translate) Java source files that we write into class files which is
code that a computer can understand and run. In this e-book, the Java
code is actually being sent to a Java server to compile and run, and the
output is sent back to your browser to show on the same page.

**Syntax errors** are reported to you by the compiler if your Java code is not correctly
written. Examples of syntax errors are a semicolon `;` missing or if the code
has a open curly brace `{` or open quote `"`, but no close curly brace `}` or
close quote `"`. Informally, a syntax error is called a **bug**, and the process of
removing errors is called **debugging**. An early computer science pioneer Grace Hopper
documented a real bug, a moth that flew into a computer in 1947!

![First Bug](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/Figures/firstbug.jpg)
*Figure 1: Grace Hopper’s log showing a real bug, 1947.*

The compiler tries to make sense of your code, but if your code has **syntax errors**,
you will see error messages displayed below the code. Compiler error messages will
tell the line number that the compiler found the error and the type of error.
The error messages are not always easy to understand and sometimes the actual
error is before the line that the compiler says is the problem.
Debugging can be frustrating but you will get better at it with practice!

Let's practice debugging some code!

 **Check Your Understanding: Mixed up programs**

**🧩 Mixed Up（Parsons）`q1_2_2`**

The following has all the correct code to print out "Hi my friend!" when the code is run,
but the code is mixed up.  Drag the blocks from left to right and put them in the
correct order.  You can go back and look at the previous programs if you
are having trouble understanding how to order the blocks.

Click on the "Check" button to check your solution.
You will be told if any of the blocks are in the wrong order or if you need to
remove one or more blocks.

After three incorrect attempts you will be able to use
the "Help me" button to make the problem easier.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class HelloExample3
{
   public static void main(String[] args)
   {
      System.out.println("Hi my friend!");
   }
}
```

**🧩 Mixed Up（Parsons）`q1_2_3`**

The following has all the correct code to print out "Hi there!" when the code is run,
but the code is mixed up and contains some extra blocks with errors.
Drag the needed blocks from left to right and put them in the correct order, then check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class HelloExample4
{
// ✗ 干擾方塊：public Class HelloExample4
//   {
   public static void main(String[] args)
   {
// ✗ 干擾方塊：public static void main()
//   {
      System.out.println("Hi there!");
// ✗ 干擾方塊：System.out.println("Hi there!")
   }
}
```

 **Coding Exercise: Compile Time Error 1**

Run the following code.  Look for an error message after the code.  This is called a **compile time error** because it is an error detected by the compiler.

What is wrong?  Can you fix it?  The error message will tell you the line number that it thinks is
causing the error (`Error1.java:5: error: unclosed string literal`).  Check line 5 to make sure that everything looks correct.  One good thing to check is that all `{` have a matching `}` and all `(` have a matching `)` and all starting `"` have a ending `"` as well. Try putting in the missing symbol and run again. This is called **debugging**.

**▶ ActiveCode `code1_2_8`**（課文內練習，有自動測試）

Fix the code below.
```java
public class Error1
{
   public static void main(String[] args)
   {
      System.out.println("Hi there!);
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
         String expect = "Hi there!";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
}
```

</details>

 **Coding Exercise: Compile Time Error 2**

Try and run the following code.
Look for an error message after the code. What is wrong this time?  Can you fix it?
One good thing to check is that all `{` have a matching `}` and all `(` have a matching `)` and all starting `"` have a ending `"` as well.

**▶ ActiveCode `code1_2_9`**（課文內練習，有自動測試）

Fix the code below.
```java
public class Error2
{
   public static void main(String[] args)
   {
      System.out.println("Hi there!";
   }
}
```

<details><summary>自動測試</summary>

```java
// should pass if/when they run code
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "Hi there!";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
}
```

</details>

 **Coding Exercise: Compile Time Error 3**

Try and run the following code.
What is wrong this time?  Can you fix it?  After you fix the first error, you may
encounter a 2nd error! Fix that one too!

**▶ ActiveCode `code1_2_10`**（課文內練習，有自動測試）

Fix the code below.
```java
public class Error3
{
   public static void main(String[] args)
   {
      system.out.println("Hi there!")
   }
}
```

<details><summary>自動測試</summary>

```java
// should pass if/when they run code
// This doesn't really work because it filters out the \n
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "Hi there!";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
}
```

</details>

Did you remember that System is capitalized in System.out.println? Did you find the missing semicolon?

###  Debugging Challenge

**▶ ActiveCode `code1_2_11`**（Programming Challenge，有自動測試）

Debug the following code.
Can you find all the bugs and get the code to run?
```java
public class Challenge1
{
   public static void main(String[] args)
   {
      System.out.print("Good morning! ")
      system.out.print("Good afternoon!);
      System.Print " And good evening!";
   }
}
```

<details><summary>自動測試</summary>

```java
// should pass if/when they run code
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "Good morning! Good afternoon! And good evening";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
}
```

</details>

### Comments

Adding comments to your code helps to make it more readable and maintainable.
In the commercial world, software development is usually a team effort where many
programmers will use your code and maintain it for years. Commenting is essential in this kind of
environment and a good habit to develop. Comments will also help you to remember what you
were doing when you look back to your code a month or a year from now.

There are 3 types of comments in Java:

1. `//` Single line comment
2. `/*` Multiline comment `*/`
3. `/**` Documentation comment `*/`

In Java and many text-based coding languages, `//` is used to mark the beginning of a comment.
Everything on the line that
follows the `//` is ignored by the compiler.
For multi-line comments, use `/*` to start the comment and `*/` to end the comment.
There is also a special version of the multi-line comment, `/**`  `*/`, called the documentation comment.
Java has a cool tool called javadoc that will pull out all of these
comments to make documentation of a class as a web page.

The compiler will skip over comments. However, it is a good idea to use comments
to make notes to yourself and other programmers working with you. Here is an example of commenting:

```java
/* MyClass.java
   Programmer: My Name
   Date:
*/

int max = 10; // this keeps track of the max score
```

 **Check your understanding**

**✏️ 配對題 `q1_2_4`**
Drag the definition from the left and drop it on the correct symbols on the right.  Click the "Check Me" button to see if you are correct.
- single-line comment ↔ //
- multi-line comment ↔ /* */
- Java documentation comment ↔ /** */

The compiler will skip over comments, and they don't affect how your program runs.
They are for you and other programmers working with you.

### Summary

- A basic Java program looks like the following:

```java
public class MyClass
{
   public static void main(String[] args)
   {
      System.out.println("Hi there!");
   }
}
```

- A Java program starts with **public class NameOfClass { }**. If you are using your own files for your code, each class should be in a separate file that matches the class name inside it, for example NameOfClass.java.

- Most Java classes have a main method that will be run automatically. It looks like this: **public static void main(String[] args) { }**.

- The **System.out.print()** and **System.out.println()** methods display information given inside the parentheses on the computer monitor.

- System.out.println moves the cursor to a new line after the information has been displayed, while System.out.print does not.

- A **string literal** is enclosed in double quotes ('' '').

- Java command lines end in ; (semicolon). { } are used to enclose blocks of code. `//` and `/* */` are used for comments.

- A **compiler** translates Java code into a class file that can be run on your computer. **Compiler or syntax errors** are reported to you by the compiler if the Java code is not correctly written. Some things to check for are ; at end of command lines, matching { }, (), and "".

---

<!-- source: Unit1-Getting-Started/topic-1-3-variables.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/topic-1-3-variables.html)

## Variables and Data Types

In this lesson, you will learn about variables and primitive data types.

### What is a Variable?

A **variable** is a name associated with a memory location in the computer.
Computer memory can store a value and that value can change or vary.

The following [video](https://youtu.be/pHgYlVjagmA) explains what a variable is and gives a couple of real word examples of variables.

▶ 影片：https://www.youtube.com/watch?v=pHgYlVjagmA

### Data Types

There are two types of variables in Java: **primitive variables**
that hold primitive types and **object variables** that hold a reference
to an object of a class.  A reference is a way to find the object
(like a UPS tracking number helps you find your package).
The primitive types presented in this chapter are:

-  **int** - which store integers (numbers like 3, -76, 20393)

-  **double** - which store floating point numbers (decimal numbers like 6.3 -0.9, and 60293.93032)

-  **boolean** - which store Boolean values (either true or false).

**String** is an object type and is the name of a class in Java.
A string object has a sequence of characters enclosed in a pair of double quotes - like "Hello".
You will learn more about `String` and other object types in Unit 2.

> **Note**
> Some languages use 0 to represent false and 1 to represent true, but Java uses the keywords `true` and `false` in boolean variables.

A type is a set of values (a domain) and a set of operations on them.
For example, you can do mathematical addition with ints and doubles but not with booleans and Strings.

 **Check your understanding**

**❓ 選擇題 `q1_3_1`**

What type should you use to represent the average grade for a course?

- 　 (a) int  — *While you could use an int, this would throw away any digits after the decimal point, so it isn't the best choice.  You might want to round up a grade based on the average (89.5 or above is an A). *
- ✔ (b) double  — *An average is calculated by summing all the values and dividing by the number of values.  To keep the most amount of information this should be done with decimal numbers so use a double. *
- 　 (c) boolean  — *Is an average true or false?*
- 　 (d) String  — *While you can use a string to represent a number, using a number type (int or double) is better for doing calculations.*

**❓ 選擇題 `q1_3_2`**

What type should you use to represent the number of people in a household?

- ✔ (a) int  — *The number of people is a whole number so using an integer make sense.  *
- 　 (b) double  — *Can you have 2.5 people in a household?*
- 　 (c) boolean  — *Is the number of people something that is either true or false?*
- 　 (d) String  — *While you can use a string, a number is better for doing calculations with (like finding the average number of people in a household).*

**❓ 選擇題 `q1_3_3`**

What type should you use to hold the first name of a person?

- 　 (a) int  — *People don't usually have whole numbers like 7 as their first name. *
- 　 (b) double  — *People don't usually have decimal numbers like 3.5 as their first name.*
- 　 (c) boolean  — *This could only be used if the name was true or false.  People don't usually have those as first names.*
- ✔ (d) String  — *Strings hold sequences of characters like you have in a person's name.*

**❓ 選擇題 `q1_3_4`**

What type should you use to record if it is raining or not?

- 　 (a) int  — *While you could use an int and use 0 for false and 1 for true this would waste 31 of the 32 bits an int uses. Java has a special type for things that are either true or false.*
- 　 (b) double  — *Java has a special type for variables that are either true or false.*
- ✔ (c) boolean  — *Java uses boolean for values that are only true or false.*
- 　 (d) String  — *While you can use a string to represent "True" or "False", using a boolean variable would be better for making decisions.  *

**❓ 選擇題 `q1_3_5`**

What type should you use to represent the amount of money you have?

- 　 (a) int  — *The integer type (int) can't be used to represent decimal numbers so you couldn't use it if you had any cents.*
- ✔ (b) double  — *The double type can be used to represent an amount of money.*
- 　 (c) boolean  — *Java uses boolean for values that are only true or false.*
- 　 (d) String  — *While you can use a string to represent the amount of money you have it is easier to do calculations on the numeric types (int or double).*

**✏️ 填空題 `q1_3_6`**
What type should you use for a shoe size like 8.5?

- 答案（regex）`^\s*double$`：Correct.  Any variable that needs to values after the decimal point should be declared as a double.

**✏️ 填空題 `q1_3_7`**
What type should you use for the number of tickets purchased?

- 答案（regex）`^\s*int$`：Correct. You can't buy half a ticket so this will be an integer.

### Declaring Variables in Java

A variable allows you to store a value in a named memory location.
To create a variable, you must tell Java its data type and its name.
Creating a variable is also called **declaring a variable**.
The type is a keyword like int, double, or boolean, but you get to make up the
name for the variable.  When you create a **primitive variable** Java will set aside
enough bits in memory for that primitive type and associate that memory location
with the variable name that you used.

To **declare** (create) a variable, you  specify the type, leave at least one space,
then the name for the variable and end the line with a semicolon (`;`).
Java uses the keyword **int** for integer, **double** for a floating point
number (a double precision number), and **boolean** for a Boolean value (true or false).

Here is an example **declaration** of a variable called *score*  that has type *int*.

```java
int score;
```

After declaring a variable, you can give it a value like below using an equals sign `=` followed
by the value.  The first time a variable is assigned a value is referred to as **variable initialization**.

```java
int score;
score = 4;
```

Or you can set an initial value for the variable in the variable declaration.
Here is an example that shows **declaring** a variable and **initializing** it all in a single statement.

```java
int score = 4;
```

The equal sign here `=` doesn't mean the same as it does in a mathematical equation
where it implies that the two sides are equal.
Here it means set the value in the memory
location associated with the variable name on the left to a *copy* of the
value on the right.
The line above sets the value in
the memory location called score to 4.

![](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/Figures/memory.png)
*Figure 1: Storing variables in memory*

> **Note**
> The equal sign `=` operator performs variable assignment.  `score=4` results in the value 4 being copied into the memory location for variable score.

 **Coding Exercise:**

**▶ ActiveCode `code1_3_1`**（課文內練習，有自動測試）

Run the following code to see what is printed.
Then, change the values and run it again.

Click the `Show CodeLens` button and then use the `Next` button to step through the
program one line at a time.  Stepping through a program lets you see how memory is assigned for each variable.
```java
public class VariableAssignment
{
   public static void main(String[] args)
   {
     int score;
     score = 4;
     System.out.println(score);

     double price = 23.25;
     System.out.println(price);

     boolean won = false;
     System.out.println(won);
     won = true;
     System.out.println(won);

     String name = "Jose";
     System.out.println(name);
   }
}
```

<details><summary>自動測試</summary>

```java
// should pass if/when they run code
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "4\n23.25\nfalse\ntrue\nJose";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
}
```

</details>

When you are printing the value of a variable, never put double quotes `" "` around the variable
because that will print out the variable
name letter by letter. For example, `System.out.println("score");` will print out the string "score",
rather than the value 4 stored in the variable.  Normally you do not want to print out the variable name,
but the value of the variable in memory. If you're not sure what this means, try
putting quotes around the variables in the print statements above and see what happens.

> **Note**
> Avoid putting a variable inside quotes `" "` in a print statement since that
> would print the variable name instead of its value.

 **Check Your Understanding**

**✏️ 點選題 `q1_3_8`**：Click on all of the variable declarations in the following code.
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
:click-incorrect:public class Test2:endclick:
:click-incorrect:{:endclick:
    :click-incorrect:public static void main(String[] args):endclick:
    :click-incorrect:{:endclick:
        :click-correct:int numLives;:endclick:
        :click-incorrect:numLives = 0;:endclick:
        :click-incorrect:System.out.println(numLives);:endclick:
        :click-correct:double health;:endclick:
        :click-incorrect:health = 8.5;:endclick:
        :click-incorrect:System.out.println(health);:endclick:
        :click-correct:boolean powerUp;:endclick:
        :click-incorrect:powerUp = true;:endclick:
        :click-incorrect:System.out.println(powerUp);:endclick:
    :click-incorrect:}:endclick:
:click-incorrect:}:endclick:
```

**✏️ 點選題 `q1_3_9`**：Click on all of the variable initializations (first time the variable is set to a value) in the following code.
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
:click-incorrect:public class Test2:endclick:
:click-incorrect:{:endclick:
    :click-incorrect:public static void main(String[] args):endclick:
    :click-incorrect:{:endclick:
        :click-incorrect:int numLives;:endclick:
        :click-correct:numLives = 0;:endclick:
        :click-incorrect:System.out.println(numLives);:endclick:
        :click-correct:double health = 8.5;:endclick:
        :click-incorrect:System.out.println(health);:endclick:
        :click-correct:boolean powerUp = true;:endclick:
        :click-incorrect:System.out.println(powerUp);:endclick:
        :click-incorrect:numLives = 5;:endclick:
        :click-incorrect:System.out.println(numLives);:endclick:
        :click-incorrect:powerUp = false;:endclick:
        :click-incorrect:System.out.println(powerUp);:endclick:

    :click-incorrect:}:endclick:
:click-incorrect:}:endclick:
```

**✏️ 點選題 `q1_3_10`**：Click on all of the statements that both declare and initialize a variable in one statement.
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
:click-incorrect:public class Test2:endclick:
:click-incorrect:{:endclick:
    :click-incorrect:public static void main(String[] args):endclick:
    :click-incorrect:{:endclick:
        :click-incorrect:int numLives;:endclick:
        :click-incorrect:numLives = 0;:endclick:
        :click-incorrect:System.out.println(numLives);:endclick:
        :click-correct:double health = 8.5;:endclick:
        :click-incorrect:System.out.println(health);:endclick:
        :click-correct:boolean powerUp = true;:endclick:
        :click-incorrect:System.out.println(powerUp);:endclick:
    :click-incorrect:}:endclick:
:click-incorrect:}:endclick:
```

 **Check Your Understanding - Mixed up Code Problems**

**🧩 Mixed Up（Parsons）`q1_3_11`**

The following code declares and initializes variables for storing a number of
visits, a person's temperature, and if the person has insurance or not.
It also includes extra blocks that are not needed in a correct solution.
Drag the needed blocks from the left area into the correct order
(declaring numVisits, temp, and hasInsurance in that order) in the right area.
Check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
int numVisits = 5;
// ✗ 干擾方塊：Int numVisits = 5;
double temp = 101.2;
// ✗ 干擾方塊：Double temp = 101.2;
boolean hasInsurance = false;
// ✗ 干擾方塊：Boolean hasInsurance = false;
```

 **Check Your Understanding**

**✏️ 填空題 `q1_3_12`**
Fill in the following: [blank] age = [blank]; to declare age to be an int and set its value to 5.

- 答案（regex）`int`：Correct.  You typically use whole numbers for ages after age 1.
- 答案（regex）`5`：Correct.  You can initialize to a value.

**✏️ 填空題 `q1_3_13`**
Fill in the following: Declare a double variable named gpa.

- 答案（regex）`double gpa;`：Correct.

**✏️ 填空題 `q1_3_14`**
Fill in the following: Declare in int named studentCount and initialize it to 46.  Follow the textbook style of using one space before and after the equal sign.

- 答案（regex）`int studentCount = 46;`：Correct.

**✏️ 填空題 `q1_3_15`**
Fill in the following: Declare in boolean variable isRaining and initialize it to true.

- 答案（regex）`boolean isRaining = true;`：Correct.

### String Concatenation

You often need to print a message that mixes text with a variable value.  You can use the **string concatenation** operator `+` to
combine strings.  So `"hi " + "there"` will create a new String object with the
value `"hi there"`.  If the variable **name** has a value "Jose",
then the code `"Hi " + name` will create a new String object with value `"Hi Jose"`.

 **Coding Exercise:**

**▶ ActiveCode `code1_3_2`**（課文內練習，有自動測試）

Run the following code to see what is printed.
```java
public class StringConcatenation
{
   public static void main(String[] args)
   {
     int score;
     score = 0;
     System.out.println("The score is " + score);

     double price = 23.25;
     System.out.println("The price is " + price);

     boolean won = false;
     System.out.println("Won? " + won);
     won = true;
     System.out.println("Won? " + won);

     String name = "Jose";
     System.out.println("Hi " + name);
   }
}
```

<details><summary>自動測試</summary>

```java
// should pass if/when they run code
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "The score is 0\nThe price is 23.25\nWon? false\nWon? true\nHi Jose";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
}
```

</details>

If you want spaces between words and variables when printing, you must put the
space within the quoted string.  For example, notice the space in the string "Hi " in the last print statement. If you forget to add spaces, you will get smushed output
like "HiJose" instead of "Hi Jose".

**❓ 選擇題 `q1_3_16`**

Assume variable declaration `double price = 9.50;`.  Which print statement will result in the output: `Price is 9.50`

- 　 (a) System.out.println("Price is + price");  — *This will print:  Price is + price*
- 　 (b) System.out.println("Price is "  price);  — *This results in a compile time error.  Missing + for string concatenation*
- ✔ (c) System.out.println("Price is " + price);  — *Correct!*
- 　 (d) System.out.println(Price is + price);  — *This results in a compile time error.  Missing quotes "Price is "*
- 　 (e) System.out.println("Price is " + "price");  — *This will print:  Price is price*

**▶ ActiveCode `code1_3_3`**（課文內練習，有自動測試）

Add a print statement to concatenate the string literal "Favorite color is " with the value stored in the `color` variable.
```java
public class StringConcatenation2
{
   public static void main(String[] args)
   {
     String color = "red";

   }
}
```

<details><summary>自動測試</summary>

```java
// should pass if/when they run code
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "Favorite color is red\n";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
     @Test
     public void test2() throws IOException
     {
        String target1 = " + color);";
        boolean passed1 = checkCodeContains("string concatenation for color variable", target1);

        assertTrue(passed1);
     }
}
```

</details>

Also note that the variable has to be on the
left side of the `=` and the value on the right.  Switching the two is
called **assignment dyslexia**.

 **Coding Exercise:**

**▶ ActiveCode `code1_3_4`**（課文內練習，有自動測試）

This is an example of *assignment dyslexia*, when the coder has put the value on the left and the declaration on the right side.  Try to fix the following code to compile and run.
```java
public class Dyslexia
{
   public static void main(String[] args)
   {
     int score;
     4 = score;
     System.out.println(score);
   }
}
```

<details><summary>自動測試</summary>

```java
// should pass if/when they run code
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
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
}
```

</details>

### Naming Variables

While you can name your variable almost anything, there are some rules.  A variable name should start with an alphabetic character (like a, b, c, etc.) and can include letters, numbers, and underscores `_`. It must be all one word with no spaces.

You can't use any of the keywords or reserved words as variable names in Java (`for`, `if`, `class`, `static`, `int`, `double`, etc).  For a complete list of keywords and reserved words see http://docs.oracle.com/javase/tutorial/java/nutsandbolts/_keywords.html.

The name of the variable should describe the data it holds.
A name like `score` helps make your code easier to read.
A name like `x` is usually not a good variable name in programming,
because it gives no clues as to what kind of data it holds.  Do not name
your variables crazy things like `thisIsAReallyLongName`.
You want to make your code easy to understand, not harder.

The convention in Java and many programming languages is to always start a variable name with a lower case letter and then uppercase the first letter of each additional word. Variable names can not include spaces so uppercasing the first letter of each additional word makes it easier to read the name.  Uppercasing the first letter of each additional word is called **camel case**. Another option is to use underscore `_` to separate words, but you cannot have spaces in a variable name.

> **Note**
> - Use meaningful variable names!
> - Start variable names with a lower case letter and use camelCase.
> - Variable names are case-sensitive and spelling sensitive! Each use of the variable in the code must match the variable name in the declaration exactly.
> - Never put variables inside quotes (" "), unless you actually want to print the name of the variable rather than its value.

 **Coding Exercise:**

**▶ ActiveCode `code1_3_5`**（課文內練習，有自動測試）

Java is case sensitive so `playerScore` and `playerscore` are not the same.  Run the code below to see the difference.
```java
public class CaseSensitive
{
   public static void main(String[] args)
   {
     int playerScore = 0; // variable name using camel case
     int playerscore = 1; // this is a different variable
     System.out.println("playerScore is " + playerScore);
     System.out.println("playerscore is " + playerscore);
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
         String expect = "playerScore is 0\nplayerscore is 1";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

 **Check Your Understanding**

**✏️ 填空題 `q1_3_17`**
What is the camel case variable name for a variable that represents a shoe size?

- 答案（regex）`^\s*shoeSize$`：Correct.  Start with the first word in all lowercase and uppercase the first letter of each additional word

**✏️ 填空題 `q1_3_18`**
What is the camel case variable name for a variable that represents the top score?

- 答案（regex）`^\s*topScore$`：Correct.

###  Debugging Challenge : Weather Report

**▶ ActiveCode `code1_3_6`**（Programming Challenge，有自動測試）

Debug the following code. Can you find the all the bugs and get the code to run?
```java
public class WeatherChannel
{
   public static void main(String[] args)
   {
      int temperature = 70.5;
      double radioChannel = 101;
      boolean sunny = 1

      System.out.print("Welcome to the weather report on Channel ")
      System.out.println(Radiochannel);
      System.out.print("The temperature today is );
      System.out.println(tempurature);
      System.out.print("Is it sunny today? ");
      System.out.println(sunny);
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
     String expect = "Welcome to the weather report on Channel 101 \nThe temperature today is 70.5\nIs it sunny today? true";
     boolean passed = getResults(expect, output, "Expected output from main");
     assertTrue(passed);
   }
}
```

</details>

### Summary

- A **variable** is a name for a memory location where you can store a value that can change or vary.

- A **variable declaration** indicates the type and name of the variable.

- Use the assignment operator `=` to assign a value to the variable.  You must initialize a variable before using it as an expression.

- **Data types** can be categorized as either primitive type (like int) or reference type (like String).
- The three primitive data types used in this course are **int** (integer numbers), **double** (decimal numbers), and **boolean** (true or false).
- Each variable has associated memory that is used to hold its value.
- The memory associated with a variable of a primitive type holds an actual primitive value.
- When a variable is declared final, its value cannot be changed once it is initialized.

---

<!-- source: Unit1-Getting-Started/topic-1-4-assignment.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/topic-1-4-assignment.html)

## Expressions and Assignment Statements

In this lesson, you will learn about assignment statements and expressions
that contain math operators and variables.

### Assignment Statements

Remember that a variable holds a value that can change or
vary.  **Assignment statements** initialize or change the value stored
in a variable using the assignment operator `=`.  An assignment statement always has a
single variable on the left hand side of the = sign. The **value of the
expression**  on the right hand side of
the = sign (which can contain math operators and other variables) is copied
into the memory location of the variable on the left hand side.

![Assignment statement](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/Figures/assignment.png)
*Figure 1: Assignment Statement (variable = expression)*

Instead of saying equals for the `=` operator in an assignment statement,
say “gets” or “is assigned” to
remember that the variable on the left hand side gets or is assigned the value on the right.
In the figure above, score is assigned the value of 10 times points
(which is another variable) plus 5.

The following video by Dr. Colleen Lewis shows how variables can change values in
memory using assignment statements.

▶ 影片：https://www.youtube.com/watch?v=MZwIgM__5C8

As we saw in the video,
we can set one variable to a copy of the value of another variable like y = x;.
This won’t change the value of the variable that you are copying from.

 **Coding Exercise:**

**▶ ActiveCode `code1_4_1`**（課文內練習）

Click on the `Show CodeLens` button to step through the code and see how the values of the variables change.
```java
public class VariableAssignment
{
  public static void main(String[] args)
  {
    int x = 3;
    int y = 2;
    System.out.println(x);
    System.out.println(y);
    x = y;
    System.out.println(x);
    System.out.println(y);
    y = 5;
    System.out.println(x);
    System.out.println(y);
  }
}
```

**▶ ActiveCode `code1_4_2`**（課文內練習，有自動測試）

The program is supposed to figure out the total money value given the number of dimes, quarters and nickels.
There is an error in the calculation of the total.  Fix the error to compute the correct amount.
```java
public class CalculateMoney
{
  public static void main(String[] args)
  {
    int numDimes = 7;
    int numQuarters = 3;
    int numNickels = 8;

    int total = numDimes * 10 + numQuarters + 25;

    System.out.println("Total = " + total);
  }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.After;
import org.junit.Before;
import org.junit.Test;

import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
    @Test
    public void test1()
    {
        String output = getMethodOutput("main");
        String expect = "Total = 185\n";
        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);
    }

    @Test
    public void test2() throws IOException
    {
       String target1 = "numQuarters * 25";
       boolean passed1 = checkCodeContains("numQuarters * 25", target1);

       assertTrue(passed1);
    }

    @Test
    public void test3() throws IOException
    {
       String target1 = "numNickels * 5";
       boolean passed1 = checkCodeContains("numNickels * 5", target1);

       assertTrue(passed1);
    }

}
```

</details>

**▶ ActiveCode `code1_4_3`**（課文內練習，有自動測試）

Calculate and print the total pay given the weekly salary and the number of weeks worked.
Use
string concatenation with the totalPay variable to produce the output `Total Pay = $3000`.
Don't hardcode the number 3000 in your print statement.
```java
public class SalaryExample
{
  public static void main(String[] args)
  {
    int weeklySalary = 500;
    int numWeeks = 6;
    int totalPay;

  }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.After;
import org.junit.Before;
import org.junit.Test;

import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
    @Test
    public void test1()
    {
        String output = getMethodOutput("main");
        String expect = "Total Pay = $3000\n";
        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);
    }

    @Test
    public void testPrintStringsB() throws IOException
    {

        String code = getCode();
        int count = countOccurences(code, "totalPay = weeklySalary * numWeeks")  +
                    countOccurences(code, "totalPay = numWeeks * weeklySalary") ;
        boolean passed = count >= 1;

        passed = getResults("1", "" + count , "correct totalPay calculation", passed);
        assertTrue(passed);
    }

   @Test
   public void testStrConcat() throws IOException
   {
       String target1 = "+ totalPay);";
       boolean passed1 = checkCodeContains("print statement concatenation of totalPay variable", target1);
      assertTrue(passed1);
   }

}
```

</details>

 **Check your understanding**

**✏️ 填空題 `q1_4_1`**

The code above shows the variable state in memory after line 9 is executed. What is printed when line 10 is executed?

- 答案（regex）`12`：Correct.

 **Coding Exercise:**

**▶ ActiveCode `code1_4_4`**（課文內練習）

Assume you have a package with a given height 3 inches and width 5 inches.  If the package is rotated 90 degrees, you should swap the
values for the height and width.
The code below makes an attempt to swap the values stored in two variables h and w, which represent  height and width.  Variable h should end up with w's initial
value  of 5 and w should get h's initial value of 3.  Unfortunately this code has an error and does not work.
Use the CodeLens to step through the code to understand why it fails to swap the values in h and w.
```java
public class ErrorSwap
{
  public static void main(String[] args)
  {
    int h = 3;
    int w = 5;
    System.out.println(h);  //3
    System.out.println(w);  //5
    h = w;
    w = h;
    System.out.println(h);  //expected 5
    System.out.println(w);  //expected 3
  }
}
```

**✏️ 簡答題 `q1_4_2`**
Explain in your own words why the `ErrorSwap` program code does not swap the values stored in h and w.

 **Check your understanding**

Swapping two variables requires a third variable.  Before assigning `h = w`, you need to store the original value of `h` in the temporary variable.
In the mixed up programs below, drag the blocks to the right to put them in the right order.

**🧩 Mixed Up（Parsons）`q1_4_3`**

The following has the correct code that uses a third variable named "temp" to swap the
values in h and w.

The code is mixed up and contains **one extra block** which is not needed
in a correct solution.  Drag the needed blocks from the left into the correct
order on the right, then check your solution.
You will be told if any of the blocks are in the wrong order or if you need to remove
one or more blocks.

After three incorrect attempts you will be able to use the *Help Me* button to make the problem easier.

正確順序（標 ✗ 的是干擾方塊）：
```java
int h = 3;
int w = 5;
int temp = 0;
temp = h;
h = w;
w = temp;
// ✗ 干擾方塊：w = h;
```

**▶ ActiveCode `code1_4_5`**（課文內練習，有自動測試）

Fix the code below to perform a correct swap of h and w.
You need to add a new variable named `temp` to use for the swap.
```java
public class CorrectSwap
{
  public static void main(String[] args)
  {
    int h = 3;
    int w = 5;
    System.out.println(h);
    System.out.println(w);
    h = w;
    w = h;
    System.out.println(h);
    System.out.println(w);
  }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.After;
import org.junit.Before;
import org.junit.Test;

import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
    @Test
    public void test1()
    {
        String output = getMethodOutput("main");
        String expect = "3\n5\n5\n3\n";
        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);
    }

    @Test
    public void test2()
    {
        String code = getCode();
        String expect = "int temp";

        int count = countOccurences(code, expect);

        boolean passed = count >= 1;

        passed = getResults("1 temp declaration", "" + count  + " temp declaration", "Declare variable temp", passed);
        assertTrue(passed);
    }

    @Test
    public void test3()
    {
        String code = getCode();
        String expect = "temp = h";

        int count = countOccurences(code, expect);

        boolean passed = count >= 1;

        passed = getResults("1 temp assignment to h", "" + count  + " temp assignment to h", "Assign variable temp to h", passed);
        assertTrue(passed);
    }

    @Test
    public void test4()
    {
        String code = getCode();
        String expect = "w = temp";

        int count = countOccurences(code, expect);

        boolean passed = count >= 1;

        passed = getResults("1 w assignment to temp", "" + count  + " w assignment to temp", "Assign variable w to temp", passed);
        assertTrue(passed);
    }

}
```

</details>

### Incrementing the value of a variable

If you use a variable to keep score you would probably increment it
(add one to the current value) whenever score should go up.
You can do this by setting the variable to the current value of the
variable plus one (score = score + 1) as shown below. The formula
looks a little crazy in math class, but it makes sense in coding
because the variable on the left is set to the value of the arithmetic
expression on the right. So, the score variable is set to the
previous value of score + 1.

 **Coding Exercise:**

**▶ ActiveCode `code1_4_6`**（課文內練習，有自動測試）

Click on the `Show CodeLens` button to step through the code and see how the score value changes.
```java
public class UpdateScore
{
   public static void main(String[] args)
   {
     int score = 0;
     System.out.println(score);
     score = score + 1;
     System.out.println(score);
     score = score + 1;
     System.out.println(score);
   }
}
```

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 1.4 Expressions - iccv1
 import static org.junit.Assert.*;
 import org.junit.After;
 import org.junit.Before;
 import org.junit.Test;

 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "0\n1\n2\n";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

 **Check your understanding**

**❓ 選擇題 `q1_4_4`**

What is the value of b after the following code executes?

```java
int b = 5;
b = b * 2;
```

- 　 (a) b = 5  — *It sets the value for the variable on the left to the value from evaluating the right side.  What is 5 * 2?*
- 　 (b) b = 2  — *It sets the value for the variable on the left to the value from evaluating the right side.  What is 5 * 2?*
- 　 (c) b = 7  — *It sets the value for the variable on the left to the value from evaluating the right side.  What is 5 * 2?*
- ✔ (d) b = 10  — *Correct. 5 * 2 is 10. *

**❓ 選擇題 `q1_4_5`**

What are the values of x, y, and z after the following code executes?

```java
int x = 0;
int y = 1;
int z = 2;
x = y;
y = y * 2;
z = 3;
```

- 　 (a) x = 0, y = 1, z = 2  — *These are the initial values in the variable, but the values are changed.*
- ✔ (b) x = 1, y = 2, z = 3  — *x changes to y's initial value, y's value is doubled, and z is set to 3*
- 　 (c) x = 2, y = 2, z = 3  — *Remember that the equal sign doesn't mean that the two sides are equal.  It sets the value for the variable on the left to the value from evaluating the right side.*
- 　 (d) x = 1, y = 0, z = 3  — *Remember that the equal sign doesn't mean that the two sides are equal.  It sets the value for the variable on the left to the value from evaluating the right side.*

### Operators

Java uses the standard mathematical operators for addition (`+`), subtraction (`-`), multiplication (`*`), and division (`/`). Arithmetic expressions can be of type int or double. An arithmetic operation that uses two int values will evaluate to an int value. An arithmetic operation that uses at least one double value will evaluate to a double value.  (You may have noticed that + was also used to put text together in the input program above -- more on this when we talk about strings.)

Java uses the operator `==` to test if the value on the left is equal to the value on the right and `!=` to test if two items are not equal.   Don't get one equal sign `=` confused with two equal signs `==`! They mean different things in Java. One equal sign is used to assign a value to a variable. Two equal signs are used to test a variable to see if it is a certain value and that returns true or false as you'll see below.  Use == and != only with int values and not doubles because double values are an approximation and 3.3333 will not equal 3.3334 even though they are very close.

 **Coding Exercise:**

**▶ ActiveCode `code1_4_7`**（課文內練習，有自動測試）

Run the code below to see all the operators in action. Do all of those operators do what you expected?  What about `2 / 3`? Isn't surprising that it prints `0`?  See the note below.
```java
public class OperatorExample
{
   public static void main(String[] args)
   {
     System.out.println(2 + 3);
     System.out.println(2 - 3);
     System.out.println(2 * 3);
     System.out.println(2 / 3);
     System.out.println(2 == 3);
     System.out.println(2 != 3);
   }
}
```

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 1.4 Expressions - iccv1
 import static org.junit.Assert.*;
 import org.junit.After;
 import org.junit.Before;
 import org.junit.Test;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "5\n-1\n6\n0\nfalse\ntrue";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

> **Note**
> When Java sees you doing integer division (or any operation with integers) it assumes you want an integer result so it throws away anything after the decimal point in the answer, essentially rounding down the answer to a whole number. If you need a double answer, you should make at least one of the values in the expression a double like 2.0.

With division, another thing to watch out for is dividing by 0. An attempt to divide an integer by zero will result in an **ArithmeticException** error message. Try it in one of the active code windows above.

Operators can be used to create compound expressions with more than one operator. You can either use a literal value which is a fixed value like 2, or variables in them.  When compound expressions are evaluated, **operator precedence** rules are used, so that \*, /, and % are done before + and -. However, anything in parentheses is done first. It doesn't hurt to put in extra parentheses if you are unsure as to what will be done first.

 **Coding Exercise:**

**▶ ActiveCode `code1_4_8`**（課文內練習，有自動測試）

In the example below, try to guess what it will print out and then run it to see if you are right. Remember to consider **operator precedence**.
```java
public class TestCompound
{
   public static void main(String[] args)
   {
     System.out.println(2 + 3 * 2);
     System.out.println((2 + 3) * 2);
     System.out.println(2 + (3 * 2));
   }
}
```

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 1.4 Expressions - compunds
 import static org.junit.Assert.*;
 import org.junit.After;
 import org.junit.Before;
 import org.junit.Test;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "8\n10\n8";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

 **Check Your Understanding**

**❓ 選擇題 `q1_4_6`**

Consider the following code segment.  Be careful about integer division.

```java
int a = 5;
int b = 2;
double c = 3.0;
System.out.println(5 + a / b * c - 1);
```

What is printed when the code segment is executed?

- 　 (a) 0.666666666666667  — *Don't forget that division and multiplication will be done first due to operator precedence. *
- 　 (b) 9.0  — *Don't forget that division and multiplication will be done first due to operator precedence.*
- ✔ (c) 10.0  — *Yes, this is equivalent to (5 + ((a/b)*c) - 1).   *
- 　 (d) 11.5  — *Don't forget that division and multiplication will be done first due to operator precedence, and that an int/int gives an int result where it is rounded down to the nearest int.*
- 　 (e) 14.0  — *Don't forget that division and multiplication will be done first due to operator precedence.*

**❓ 選擇題 `q1_4_7`**

Consider the following code segment.

```java
(7 + 5 + 6 + 4) / 4
```

What is the value of the expression?

- 　 (a) 5.5  — *Dividing an integer by an integer results in an integer*
- ✔ (b) 5  — *Correct. Dividing an integer by an integer results in an integer*
- 　 (c) 6  — *The value 5.5 will be rounded down to 5  *
- 　 (d) 5.0  — *Dividing an integer by an integer results in an integer*

**❓ 選擇題 `q1_4_8`**

Consider the following code segment.

```java
(7 + 5.0 + 6 + 4) / 4
```

What is the value of the expression?

- ✔ (a) 5.5  — *Correct. Dividing a double by an integer results in a double*
- 　 (b) 5  — *Dividing a double by an integer results in a double*
- 　 (c) 6  — *Dividing a double by an integer results in a double*
- 　 (d) 5.0  — *Dividing a double by an integer results in a double*

**❓ 選擇題 `q1_4_9`**

Consider the following code segment.

```java
(7 + 5 + 6 + 4) / 4.0
```

What is the value of the expression?

- ✔ (a) 5.5  — *Correct. Dividing an integer by an double results in a double*
- 　 (b) 5  — *Dividing an integer by an double results in a double*
- 　 (c) 6  — *Dividing an integer by an double results in a double*
- 　 (d) 5.0  — *Dividing an integer by an double results in a double*

### The Modulo Operator

The percent sign operator (`%`) is the **mod (modulo)** or **remainder** operator.  The mod operator (`x % y`) returns the remainder after you divide `x` (first number) by `y` (second number) so `5 % 2` will return 1 since 2 goes into 5 two times with a remainder of 1.  Remember long division when you had to specify how many times one number went into another evenly and the remainder?  That remainder is what is returned by the modulo operator.

![](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/Figures/mod-py.png)
*Figure 2: Long division showing the whole number result and the remainder*

▶ 影片：https://www.youtube.com/watch?v=jp-T9lFISlI

 **Coding Exercise:**

**▶ ActiveCode `code1_4_9`**（課文內練習，有自動測試）

In the example below, try to guess what it will print out and then run it to see if you are right.
```java
public class ModExample
{
   public static void main(String[] args)
   {
     System.out.println(11 % 10);
     System.out.println(3 % 4);
     System.out.println(8 % 2);
     System.out.println(9 % 2);
   }
}
```

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 1.4 Expressions - lcop2
 import static org.junit.Assert.*;
 import org.junit.After;
 import org.junit.Before;
 import org.junit.Test;

 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "1\n3\n0\n1";
         boolean passed = getResults(expect, output, "Expected output from main",true);
         assertTrue(passed);
     }
 }
```

</details>

> **Note**
> The result of `x % y` when `x` is smaller than `y` is always `x`.  The value `y` can't go into `x` at all (goes in 0 times), since `x` is smaller than `y`, so the result is just `x`.  So if you see `2 % 3` the result is `2`.

 **Check Your Understanding**

**❓ 選擇題 `q1_4_10`**

What is the result of 158 % 10?

- 　 (a) 15  — *This would be the result of 158 divided by 10.  modulo gives you the remainder.*
- 　 (b) 16  — *modulo gives you the remainder after the division.*
- ✔ (c) 8  — *When you divide 158 by 10 you get a remainder of 8.  *

**❓ 選擇題 `q1_4_11`**

What is the result of 3 % 8?

- ✔ (a) 3  — *8 goes into 3 no times so the remainder is 3.  The remainder of a smaller number divided by a larger number is always the smaller number!*
- 　 (b) 2  — *This would be the remainder if the question was 8 % 3 but here we are asking for the reminder after we divide 3 by 8.*
- 　 (c) 8  — *What is the remainder after you divide 3 by 8?  *

### FlowCharting

Assume you have 16 pieces of pizza and 5 people.  If everyone gets the same number of slices, how many slices does each person get?  Are there any leftover pieces?

In industry, a **flowchart** is used to describe a process through symbols and text.
A flowchart usually does not show variable declarations, but it can show assignment statements (drawn as rectangle) and output statements (drawn as rhomboid).

The flowchart in figure 3 shows a process to compute the fair distribution of pizza slices among a number of people.
The process relies on integer division to determine slices per person, and the mod operator to determine remaining slices.

![Flow Chart](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/Figures/flow_1.png)
*Figure 3: Example Flow Chart*

> **Note**
> A flowchart shows pseudo-code, which is like Java but not exactly the same.  Syntactic details like semi-colons are omitted, and input and output is described in abstract terms.

 **Coding Exercise:**

**▶ ActiveCode `code1_4_10`**（課文內練習，有自動測試）

Complete the program based on the process shown in the Figure 3 flowchart.  Note the first line of code declares all 4 variables as type int.
Add assignment statements and print statements to compute and print the slices per person and leftover slices.    Use System.out.println for output.
```java
public class PizzaCalculator {

    public static void main(String[] args) {
        int pizzaSlices, numPeople, slicesPerPerson, leftoverSlices;
        //add your code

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
   String code = getCode();
   int count= countOccurences(code, "slicesPerPerson = pizzaSlices / numPeople;");
   boolean passed = (count== 1);

   passed = getResults("1 assignment slicesPerPerson", count+ " assignment slicesPerPerson", "compute slicesPerPerson", passed);
}
 @Test
 public void test2()
 {
   String code = getCode();
   int count= countOccurences(code, "leftoverSlices = pizzaSlices % numPeople;");
   boolean passed = (count== 1);

   passed = getResults("1 assignment leftoverSlices", count+ " assignment leftoverSlices", "compute leftoverSlices", passed);
}
@Test
 public void test3()
 {
   String code = getCode();
   int count= countOccurences(code, "println(slicesPerPerson)");
   boolean passed = (count== 1);

   passed = getResults("1 print slicesPerPerson", count+ " print slicesPerPerson", "output slicesPerPerson", passed);
}
@Test
 public void test4()
 {
   String code = getCode();
   int count= countOccurences(code, "println(leftoverSlices)");
   boolean passed = (count== 1);

   passed = getResults("1 print leftoverSlices", count+ " print leftoverSlices", "output leftoverSlices", passed);
}
}
```

</details>

### Storing User Input in Variables

Variables are a powerful abstraction in programming because the same algorithm can be
used with different input values saved in variables.

![Program input and output](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/Figures/iostream.png)
*Figure 4: Program input and output*

A Java program can ask the user to type in one or more values.
The Java class `Scanner` is used to read from
the keyboard input stream, which is referenced by `System.in`. Normally the keyboard input is typed into a console window, but since this is running
in a browser you will type in a small textbox window displayed below the code.   The code below shows an example of prompting the user to enter a name and
then printing a greeting.
The code `String name = scan.nextLine()`
gets the string value you enter as program input and then stores the value in a variable.

Run the program a few times, typing in a different name. The code works for any name:
behold, the power of variables!

 **Coding Exercise:**

**▶ ActiveCode `code1_4_11`**（課文內練習）

Run this program to read in a name from the input stream.
You can type a different name in the input window shown below the code.

Try stepping through the code with the CodeLens tool to see how the name variable is assigned to the value read by the scanner.
You will have to click "Hide CodeLens"  and then "Show in CodeLens" to enter a different name for input.
```java
import java.util.Scanner;
public class NameReader {

    public static void main(String[] args) {

        Scanner scan = new Scanner(System.in);

        System.out.println("Please Enter your name: ");
        String name = scan.nextLine();
        System.out.println("Hello " + name);

    }

}
```

The Scanner class has several useful methods for reading user input.  A token is a sequence of characters separated by white space.

=========================  ================================================
Method                           Description
=========================  ================================================
nextLine()                 Scans all input up to the line break as a String
next()                     Scans the next token of the input as a String
nextInt()                  Scans the next token of the input as an int
nextDouble()               Scans the next token of the input as a double
nextBoolean()              Scans the next token of the input as a boolean
=========================  ================================================
 **Coding Exercise:**

**▶ ActiveCode `code1_4_12`**（課文內練習）

Run this program to read in an integer from the input stream.
You can type a different integer value in the input window shown below the code.
```java
import java.util.Scanner;
public class AgeReader {
    public static void main(String[] args) {
        int age;
        Scanner scan = new Scanner(System.in);

        System.out.println("How old are you?");
        age = scan.nextInt();
        System.out.println(age + " is a great age!");

    }
}
```

A rhomboid (slanted rectangle) is used in a flowchart to depict data flowing into and out of a program.
The previous flowchart in Figure 3 used a rhomboid to indicate program output.  A rhomboid is
also used to denote reading a value from the input stream.

![Flow Chart](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/Figures/flow_2.png)
*Figure 5: Flow Chart Reading User Input*

Figure 5 contains an updated version of the pizza calculator process.
The first two steps have been altered to initialize the pizzaSlices and numPeople variables by reading two values from the input stream.
In Java this will be done using a Scanner object and reading from System.in.

**▶ ActiveCode `code1_4_13`**（課文內練習，有自動測試）

Complete the program based on the process shown in the Figure 5 flowchart.
The program should scan two integer values to initialize pizzaSlices and numPeople.  Run the program a few times to experiment with different values for input.
What happens if you enter 0 for the number of people?  The program will bomb due to division by zero! We will see how to prevent this in a later lesson.
```java
import java.util.Scanner;
public class PizzaCalculatorInput {

    public static void main(String[] args) {
        int pizzaSlices, numPeople, slicesPerPerson, leftoverSlices;
        Scanner scan = new Scanner(System.in);
        //add code to initialize pizzaSlices and numPeople from user input

        //add code to compute and print slicesPerPerson and leftoverSlices

    }

}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.After;
import org.junit.Before;
import org.junit.Test;

import java.io.*;

public class RunestoneTests extends CodeTestHelper
{

   @Test
   public void test1() throws IOException
   {
       String target1 = "pizzaSlices = scan.nextInt()";
       boolean passed1 = checkCodeContains("pizzaSlices = scan.nextInt()", target1);
       String target2 = "numPeople = scan.nextInt()";
       boolean passed2 = checkCodeContains("numPeople = scan.nextInt()", target2);
       assertTrue(passed1 && passed2);
   }

}
```

</details>

 **Coding Exercise:**

The program below reads two integer values from the input stream and attempts to print the sum.  Unfortunately there is a problem
with the last line of code that prints the sum.

**▶ ActiveCode `code1_4_14`**（課文內練習，有自動測試）

Run the program and look at the result. When the input is `5` and `7`, the output is `Sum is 57`.
Both of the `+` operators in the print statement are performing string concatenation.
While the first `+` operator
should perform string concatenation, the second `+` operator should perform addition.
You can force the second `+` operator to perform addition by putting the arithmetic expression in parentheses `( num1 + num2 )`.
```java
import java.util.Scanner;
public class SumInput {
    public static void main(String[] args) {
        int num1, num2;
        Scanner scan = new Scanner(System.in);

        System.out.println("Enter first number");
        num1= scan.nextInt();
        System.out.println("Enter second number");
        num2= scan.nextInt();
        System.out.println("Sum is " + num1 + num2);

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
   super("SumInput");
 }

 @Test
 public void test1()
 {
   String code = getCode();
   int sum = countOccurences(code, "(num1 + num2)");
   boolean passed = sum == 1;

   passed = getResults("1 sum", sum + " sum", "Update the last print statement to force addition (num1 + num2)", passed);
   assertTrue(passed);
 }
}
```

</details>

More information on using the Scanner class can be found here https://www.w3schools.com/java/java_user_input.asp

###  Programming Challenge : Dog Years

In this programming challenge, you will calculate your age, and your pet's age
from your birthdates, and your pet's age in dog years.   In the code below, type
in the current year, the year you were born, the year your dog or cat was born
(if you don't have one, make one up!) in the variables below. Then write formulas in
assignment statements to calculate how old you are, how old your dog or cat is, and
how old they are in dog years which is 7 times a human year.  Finally, print it all out.

**▶ ActiveCode `code1_4_15`**（Programming Challenge，有自動測試）

Calculate your age and your pet's age from the birthdates, and then your pet's age in dog years.
If you want an extra challenge, try reading the values using a Scanner.
```java
import java.util.Scanner;
public class DogAgeChallenge
{
   public static void main(String[] args)
   {
      // Fill in values for these variables
      int currentYear =
      int birthYear =
      int dogBirthYear =

      // Write a formula to calculate your age
      // from the currentYear and your birthYear variables
      int age =

      // Write a formula to calculate your dog's age
      // from the currentYear and dogBirthYear variables
      int dogAge =

      // Calculate the age of your dog in dogYears (7 times your dog's age in human years)
      int dogYearsAge =

      // Print out your age, your dog's age, and your dog's age in dog years. Make sure you print out text too so that the user knows what is being printed out.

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
    public void testAsgn1() throws IOException
    {
        String target = "age = currentYear - birthYear";
        boolean passed = checkCodeContains("formula for age", target);
        assertTrue(passed);
    }
    @Test
    public void testAsgn2() throws IOException
    {
        String target = "dogAge = currentYear - dogBirthYear";
        boolean passed = checkCodeContains("formula for dogAge", target);
        assertTrue(passed);
    }
    @Test
    public void testAsgn3() throws IOException
    {
         String target1 = "dogYearsAge = dogAge * 7";
         String target2 = "dogYearsAge = 7 * dogAge";
         boolean passed =
    checkCodeContainsNoRegex("formula for dogYearsAge using dogAge", target1) || checkCodeContainsNoRegex("formula for dogYearsAge using dogAge in another order", target2);
         assertTrue(passed);
    }
    @Test
    public void testPrint() throws IOException
    {
        String target = "System.out.println";
        boolean passed = checkCodeContains("print using System.out.println", target);
        assertTrue(passed);
    }

 }
```

</details>

### Summary

- Arithmetic expressions include expressions of type int and double.

- The arithmetic operators consist of +, -, \* , /, and % (modulo for the remainder in division).

- An arithmetic operation that uses two int values will evaluate to an int value. With integer division, any decimal part in the result will be thrown away, essentially rounding down the answer to a whole number.

- An arithmetic operation that uses at least one double value will evaluate to a double value.

- Operators can be used to construct compound expressions.

- During evaluation, operands are associated with operators according to **operator precedence** to determine how they are grouped. (\*, /, % have precedence over + and -, unless parentheses are used to group those.)

- An attempt to divide an integer by zero will result in an ArithmeticException to occur.

- The assignment operator (=) allows a program to initialize or change the value stored in a variable.  The value of the expression on the right is stored in the variable on the left.

- During execution, expressions are evaluated to produce a single value.

- The value of an expression has a type based on the evaluation of the expression.

---

<!-- source: Unit1-Getting-Started/topic-1-5-shortcutoperators.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/topic-1-5-shortcutoperators.html)

## Compound Assignment Operators

Compound assignment operators are shortcuts that do a math operation and assignment in one step. For example, `x += 1` adds 1 to x and assigns the sum to x. It is the same as `x = x + 1`. This pattern is possible with any operator put in front of the = sign, as seen below.

+------------+------------+-----------+----------+----------+
\+ shortcuts\- shortcuts\* shortcut/ shortcut% shortcut
+============+============+===========+==========+==========+
x = x + 1;  x = x - 1;  x = x * 2; x = x / 2;x = x % 2;
+------------+------------+-----------+----------+----------+
x += 1;     x -= 1;     x \*\= 2;  x /= 2;   x %= 2;
+------------+------------+-----------+----------+----------+
x++;        x\- \-;
+------------+------------+-----------+----------+----------+

The most common shortcut operator `++`, the plus-plus or **increment** operator, is used to add 1 to the current value; `x++` is the same as `x += 1` and the same as `x = x + 1`. It is a shortcut that is used a lot in loops. If you've heard of the programming language C++, the ++ in C++ is an inside joke that C has been incremented or improved to create C++. The `--` decrement operator is used to subtract 1 from the current value: `y--` is the same as `y = y - 1`. These are the only two double operators; this shortcut pattern does not exist with other operators. Run the following code to see these shortcut operators in action!

 **Coding Exercise**

**▶ ActiveCode `code1_5_1`**（課文內練習，有自動測試）

Run the code below to see what the ++ and shorcut operators do.
Use the Codelens to trace through the code and observe how the
variable values change. Try creating more compound assignment
statements with shortcut operators and guess what they would
print out before running the code.
```java
public class Test2
{
   public static void main(String[] args)
   {
     int score = 0;
     System.out.println(score);
     score++;
     System.out.println(score);
     score *= 2;
     System.out.println(score);
     int penalty = 5;
     score -= penalty/2;
     System.out.println(score);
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
         String expect = "0\n1\n2\n0";

         boolean passed = getResults(expect, output, "Expected output from main",true);
         assertTrue(passed);
     }
 }
```

</details>

 **Check Your Understanding**

**❓ 選擇題 `q1_5_1`**

What are the values of x, y, and z after the following code executes?

```java
int x = 0;
int y = 1;
int z = 2;
x--;
y++;
z+=y;
```

- 　 (a) x = -1, y = 1, z = 4  — *This code subtracts one from x, adds one to y, and then sets z to to the value in z plus the current value of y.*
- 　 (b) x = -1, y = 2, z = 3  — *This code subtracts one from x, adds one to y, and then sets z to to the value in z plus the current value of y.*
- 　 (c) x = -1, y = 2, z = 2  — *This code subtracts one from x, adds one to y, and then sets z to to the value in z plus the current value of y.*
- 　 (d) x = -1, y = 2, z = 2  — *This code subtracts one from x, adds one to y, and then sets z to to the value in z plus the current value of y.*
- ✔ (e) x = -1, y = 2, z = 4  — *This code subtracts one from x, adds one to y, and then sets z to to the value in z plus the current value of y.*

**❓ 選擇題 `q1_5_2`**

What are the values of x, y, and z after the following code executes?

```java
int x = 3;
int y = 5;
int z = 2;
x = z * 2;
y /= 2;
z++;
```

- 　 (a) x = 6, y = 2.5, z = 2  — *This code sets x to z * 2 (4), y to y divided by 2 (5 / 2 = 2) and z = to z + 1 (2 + 1 = 3).*
- 　 (b) x = 4, y = 2.5, z = 2  — *This code sets x to z * 2 (4), y to y divided by 2 (5 / 2 = 2) and z = to z + 1 (2 + 1 = 3).*
- 　 (c) x = 6, y = 2, z = 3  — *This code sets x to z * 2 (4), y to y divided by 2 (5 / 2 = 2) and z = to z + 1 (2 + 1 = 3).*
- 　 (d) x = 4, y = 2.5, z = 3  — *This code sets x to z * 2 (4), y to y divided by 2 (5 / 2 = 2) and z = to z + 1 (2 + 1 = 3).*
- ✔ (e) x = 4, y = 2, z = 3  — *This code sets x to z * 2 (4), y to y divided by 2 (5 / 2 = 2) and z = to z + 1 (2 + 1 = 3).*

###  Code Tracing Challenge and Operators Maze

**Code Tracing** is a technique used to simulate by hand a dry run through the code or pseudocode
as if you are the computer executing the code. Tracing can be used for
debugging or proving that your program runs correctly or for figuring out what the code
actually does.

Trace tables can be used to track the values of variables as they change throughout a program.
To trace through code, write down a variable in each column or row in a table and keep
track of its value throughout the program. Some trace tables also keep track of the output
and the line number you are currently tracing.

For example, given the following code:

```java
x = 10;
y = 15;
z = x * y;
z++;
x = z * 2;
```

The corresponding trace table looks like this:

+-----+-----------+-----+-----+-----+
Line Statement    x    y    z
+=====+===========+=====+=====+=====+
1    x = 10;     10
+-----+-----------+-----+-----+-----+
2    y = 15;           15
+-----+-----------+-----+-----+-----+
3    z = x * y;            150
+-----+-----------+-----+-----+-----+
4    z++;                  151
+-----+-----------+-----+-----+-----+
5    x = z * 2;  302
+-----+-----------+-----+-----+-----+

Alternatively, we can show a compressed trace by listing the sequence of values
assigned to each variable as the program executes.  You might want to cross off the previous value
when you assign a new value to a variable.  The last value listed is the variable's final value.

![Compressed Trace](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/Figures/compressedtrace2.png)

Use paper and pencil to trace through the following program to determine the
values of the variables at the end.   Be careful, `%` is the remainder operator, not division.

 **Check Your Understanding**

**✏️ 填空題 `q1_5_3`**

```java
int x = 0;
int y = 5;
int z = 1;
x++;
y -= 3;
z = x + z;
x = y * z;
y %= 2;
z--;
```

The final value for x is blank

The final value for y is blank

The final value for z is blank

- 答案（regex）`4`：Correct.
- 答案（regex）`0`：Correct.
- 答案（regex）`1`：Correct.

### Prefix versus Postfix Operator

**▶ ActiveCode `code1_5_2`**（課文內練習）

What do you think is printed when the following code is executed?
Try to guess the output before running the code.  You might be surprised at the result.
Click on CodeLens to step through the  execution.
Notice that the second println prints the original value 7 even though the memory
location for variable `count` is updated to the value 8.
```java
public class Postfix_Example {
    public static void main(String[] args) {
        int count = 7;
        System.out.println(count);
        System.out.println(count++);
        System.out.println(count);
    }
}
```

The code `System.out.println(count++)` adds one to the variable *after* the value is printed.
Try changing the code to `++count` and run it again. This will result in one being added to
the variable *before* its value is printed.
When the `++` operator is placed before the variable, it is called **prefix** increment.
When it is placed after, it is called **postfix** increment.

+----------------------------+---------------------------------------------------------+-------+
Example                     Description                                              Type
+============================+=========================================================+=======+
System.out.println(count++);Print the current value of count, then add one to count  Postfix
+----------------------------+---------------------------------------------------------+-------+
System.out.println(++count);Add one to count, then print the new value               Prefix
+----------------------------+---------------------------------------------------------+-------+
x = y++;                    Copy the value of y into x, then add one to y            Postfix
+----------------------------+---------------------------------------------------------+-------+
x = ++y;                    Add one to y, then copy the value of y into x            Prefix
+----------------------------+---------------------------------------------------------+-------+
x = y- -;                   Copy the value of y into x, then subtract one from y     Postfix
+----------------------------+---------------------------------------------------------+-------+
x = - -y;                   Subtract one from y, then copy the value of y into x     Prefix
+----------------------------+---------------------------------------------------------+-------+

 **Check Your Understanding**

**✏️ 配對題 `q1_5_4`**
Assume score=5 and each line of code is executed independent of the others.  Match each line of code to the correct result (drag the code block to the matching result).
- System.out.println(score++); ↔ Print the value 5, then assign score the value 6.
- System.out.println(score--); ↔ Print the value 5, then assign score the value 4.
- System.out.println(++score); ↔ Assign score the value 6, then print the value 6.
- System.out.println(--score); ↔ Assign score the value 4, then print the value 4.

> **Note**
> When you are new to programming, it is advisable to avoid mixing unary operators `++` and `--` with assignment or
> print statements. Try to perform the increment or decrement operation on a separate line of code
> from assignment or printing.
>
> For example, instead of writing `x=y++;` or `System.out.println(z--);`
> the code below makes it clear that the increment of *y* happens after the
> assignment to *x*, and that the value of *z* is printed before it is decremented.
>
>
> ```java
> x=y;
> y++;
>
> System.out.println(z);
> z--;
> ```
>

 **Check Your Understanding**

**✏️ 配對題 `q1_5_5`**
Match each single line of code on the left to the equivalent pair of lines on the right.
- System.out.println(score++); ↔ System.out.println(score);   score++;
- System.out.println(score--); ↔ System.out.println(score);   score--;
- System.out.println(++score); ↔ score++;     System.out.println(score);
- System.out.println(--score); ↔ score--;     System.out.println(score);

### Summary

- Compound assignment operators (+=, -=, \*=, /=, %=) can be used in place of the assignment operator.
- The increment operator (++) and decrement operator (--) are used to add 1 or subtract 1 from the stored value of a variable. The new value is assigned to the variable.

---

<!-- source: Unit1-Getting-Started/topic-1-6-casting.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/topic-1-6-casting.html)

## Casting and Ranges of Variables

In Java, **type casting** is used to convert variables from one type to another. By **casting** we don't mean something to do with fishing, but it is a similar idea to casting a pot in clay.  In Java when you cast you are changing the "shape" (or type) of the variable.

![](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/Figures/casting.jpg)
*Figure 1: Casting a pot in clay. *

The casting operators (int) and (double) are used right next to a number or variable to create a temporary value converted to a different data type. For example,  `(double) 1/3` will give a double result instead of an int one. Run this code to find how Java handles division and what casting can do to the results. Notice what happens when you divide an int by an int or an int by a double or an int casted to a double divided by an int.

**▶ ActiveCode `code1_6_1`**（課文內練習，有自動測試）

What happens when you divide an int by an int or with a double operand or with the type cast (double) on one of the operands?
```java
public class OperatorTest
{
   public static void main(String[] args)
   {
     System.out.println(1 / 3);
     System.out.println(1.0 / 3);
     System.out.println(1 / 3.0);
     System.out.println((double) 1 / 3);
     System.out.println((double) (1 / 3));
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
         String expect = "0\n0.3333333333333333\n0.3333333333333333\n0.3333333333333333\n";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
 }
```

</details>

Java assumes that if you are doing division with integers that you want an integer result and it will truncate and throw away the part after the decimal point.  But, if you use a mixture of integers (int) and decimal (double) numbers Java will assume that you want a double result. If there is at least one double in the operation, Java will widen the type of the other operand to double too and return the result in a double. If you have integers and you want a double result from some mathematical operation **cast** one of the integers to a double using (double) as shown above.

Values of type double can be rounded to the nearest integer by adding or subtracting .5 and
casting with (int) using formulas like the following.

> **Note**
> int nearestInt = (int)(number + 0.5);
>
> int nearestNegInt = (int)(negNumber – 0.5);

For example, if you divide 5/3 using integer division, Java will truncate 1.67 to 1 to give an int result. However, we usually round up any answer .5 and above. Using the formula above, if we add 1.67 + 0.50, we get 2.17 and then casting it to an int throws away what's after the decimal point, just leaving 2.

**▶ ActiveCode `code1_6_2`**（課文內練習，有自動測試）

Run the code below to see how the formula of adding or subtracting .5 and then casting with (int) rounds a positive or negative double number to the closest int.
```java
public class NearestInt
{
   public static void main(String[] args)
   {
     double number = 5.0 / 3;
     int nearestInt = (int)(number + 0.5);
     System.out.println("5.0/3 = " + number);
     System.out.println("5/3 truncated: " + (int)number );
     System.out.println("5.0/3 rounded to nearest int: " + nearestInt);
     double negNumber = -number;
     int nearestNegInt = (int)(negNumber - 0.5);
     System.out.println("-5.0/3 rounded to nearest negative int: " + nearestNegInt);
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
        String expect = "5.0/3 = 1.6666666666666667\n5/3 truncated: 1\n5.0/3 rounded to nearest int: 2\n-5.0/3 rounded to nearest negative int: -2\n";

        boolean passed = getResults(expect, output, "Expected output from main", true);
        assertTrue(passed);
    }
 }
```

</details>

What happens to repeating decimal numbers like 3.333333...?  Java limits the number of digits you can save for any `double` number to about 14-15 digits. You should be aware that the accuracy of any calculation on a computer is limited by the fact that computers can only hold a limited number of digits.

For example, int values are stored in 4 bytes of memory. There is an Integer.MAX_VALUE defined as 2147483647 and an Integer.MIN_VALUE defined as -2147483648. If you try to store any number larger or smaller than these numbers in an int variable, it will result in an error called **integer overflow**. Try it below.

**▶ ActiveCode `code1_6_3`**（課文內練習，有自動測試）

Try the code below to see two integer overflow errors for a positive and negative number. An int cannot hold that many digits! Fix the integer overflow error by deleting the last 0 in the numbers.
```java
public class TestOverflow
{
   public static void main(String[] args)
   {
     int id = 2147483650; // overflow error!
     int negative = -2147483650; // overflow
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
         String expect = "214748365\n-214748365\n";

         boolean passed = getResults(expect, output, "Fixed Integer Overflow Error", true);
         assertTrue(passed);
     }
 }
```

</details>

You can format long decimal numbers to just show 2 digits after the decimal point with the following code:

**▶ ActiveCode `code1_6_4`**（課文內練習，有自動測試）

Run the code below to see how a decimal number can be formatted to show 2 digits after the decimal point.
```java
public class TestFormat
{
   public static void main(String[] args)
   {
     double number = 10 / 3.0;
     System.out.println(number);
     System.out.println( String.format("%.02f", number) );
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
         String expect = "3.0\n3.00\n";

         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

 **Check your understanding**

**❓ 選擇題 `q1_6_1`**

True or false: Java rounds up automatically when you do integer division.

- 　 (a) true  — *Did you try this out in Active Code?  Does it work that way?*
- ✔ (b) false  — *Java throws away any values after the decimal point if you do integer division.  It does not round up automatically.  *

**❓ 選擇題 `q1_6_2`**

True or false: casting always results in a double type.

- 　 (a) true  — *Try casting to int instead of double.  What does that do?  *
- ✔ (b) false  — *Casting results in the type that you cast to. However, if you can't really cast the value to the specified type then you will get an error.  *

**❓ 選擇題 `q1_6_3`**

Which of the following returns the correct average for a total that is the sum of 3 int values?

- 　 (a) (double) (total / 3);  — *This does integer division before casting the result to double so it loses the fractional part.  *
- 　 (b) total / 3;  — *When you divide an integer by an integer you get an integer result and lose the fractional part.*
- ✔ (c) (double) total /  3;  — *This will convert total to a double value and then divide by 3 to return a double result.*

###  Programming Challenge : Average 3 Numbers

In the code below, declare and initialize 3 int variables that represent grades, and then sum and average them.
Use casting to report the result as a double.
For example, if the grades are 90, 100, and 94, the sum of the three
numbers is 90 + 100 + 94 = 284, and the average is the sum 284 divided by 3 which
casted to a double is 94.666667. You should use variables instead of the numeric literals
in your formulas. Follow the pseudocode below.

**▶ ActiveCode `code1_6_5`**（Programming Challenge，有自動測試）

Sum and average 3 grades.   Your grade variables must have type int, not double.
Use type casting to compute the average as a double.
For an extra challenge, use a Scanner to read the grades from standard input.
```java
public class Challenge1_6
{
   public static void main(String[] args)
   {
      // 1. Declare 3 int variables called grade1, grade2, grade3
      // and initialize them to 3 values

      // 2. Declare an int variable called sum for the sum of the grades

      // 3. Declare a double variable called average for the average of the grades

      // 4. Write a formula to calculate the sum of the 3 grades (add them up).

      // 5. Write a formula to calculate the average of the 3 grades from the sum using division and type casting.

      // 6. Print out the average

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
    public void testAsgn1() throws IOException
    {
        String target = "sum = grade1 + grade2 + grade3;";
        boolean passed = checkCodeContains("formula for summing grades", target);
        assertTrue(passed);
    }
     @Test
    public void testAsgn2() throws IOException
    {
        String target = "average = (double) sum/3;";
        boolean passed = checkCodeContains("formula for average of 3 grades using sum and type casting to double", target);
        assertTrue(passed);
    }
 }
```

</details>

### Summary

- **Type casting** is used to convert variables from one type to another.
- The casting operators (int) and (double) can be used to create a temporary value converted to a different data type.
- Casting a double value to an int causes the digits to the right of the decimal point to be truncated (cut off and thrown away).

- Some programming code causes int values to be automatically cast (widened) to double values.
- Values of type double can be rounded to the nearest integer by (int)(x + 0.5) or (int)(x – 0.5) for negative numbers.

- Integer values in Java are represented by values of type int, which are stored using a finite amount (4 bytes) of memory. Therefore, an int value must be in the range from Integer.MIN_VALUE to Integer.MAX_VALUE inclusive.

- If an expression would evaluate to an int value outside of the allowed range, an integer overflow occurs. This could result in an incorrect value within the allowed range.

---

<!-- source: Unit1-Getting-Started/topic-1-7-java-IDEs.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/topic-1-7-java-IDEs.html)

## Java Development Environments (optional)

The tool that we use to compile a Java source file into a Java class file is called a **compiler**.
Most programmers use an **Integrated Development Environment** (IDE) that has the compiler
built in and helps you write, compile, run, and debug programs.

You can learn Java by just using the interactive coding panels called **Active Code** in this e-book.
If you are logged in, the Active Code will remember your changes and even show you a history of
your changes to the code if you click on Load History.

However, it's a good idea to also try a Java IDE to build code outside of this e-book,
especially to try coding with user input which Active Code cannot do.
There are many Java IDEs available.
Here are some of most popular ones:

### repl.it

Repl.it (https://repl.it/) is a great online development environment that we would recommend using during this course. You can login with a Google account or make an account and create new projects (click the + new repl button and type in Java) and all of your code will be kept online in your account. Repl is a great option if you are using a Chromebook or you cannot install software on your computer or you want an easy no-installation option.  Repl.it also has a free K12 public school plan (https://repl.it/account/checkout/k12_per_seat) where public school teachers can apply to get a repl.it online classroom.

Some of the Active Code samples in this e-book course also include a link to a repl.it project. These projects are public and as soon as you try to change the code, it will make a copy for you in your own repl.it account. If you are pair programming, there is also a multiplayer icon on the left in repl where you can share your code with another person, and you can both make changes at the same time.

Online IDEs usually cannot use graphical user interfaces and just do input and output as text.
However, repl.it has a new beta that does allow the use of the javax.swing graphical user interface library!
You need to choose Java Swing instead of just Java to get this environment when you start a new repl project.

### Eclipse

Eclipse (https://www.eclipse.org/downloads/packages/installer) is what many professional Java programmers use.
It may be a little complex for beginners. Here are some installation and configuration instructions for
Eclipse: http://skylit.com/javamethods/faqs/Eclipse.pdf.

### Dr. Java

DrJava (from http://DrJava.org) is a free, simple, easy to install and use development environment.
One nice feature is the interactions pane at the bottom which lets you try out Java code without
having to create a class first.

### BlueJ

BlueJ (https://www.bluej.org/) is a free Java IDE designed for beginners.
It is built to explore objects and object-oriented programming and has a teachers'
community as well as a playlist of videos
online https://www.youtube.com/playlist?list=PLYPWr4ErjcnzWB95MVvlKArO6PIfv1fHd to go with the
BlueJ Object-First Java book.

### jGRASP

jGRASP (https://www.jgrasp.org/) is a free lightweight development environment,
created specifically to provide automatic generation of software visualizations.
jGRASP is implemented in Java, and runs on all platforms with a Java Virtual Machine (Java version 1.5 or higher).
jGRASP produces Control Structure Diagrams (CSDs) for Java, C, C++, Objective-C, Python, Ada, and VHDL;
Complexity Profile Graphs (CPGs) for Java and Ada; UML class diagrams for Java; and has dynamic object
viewers and a viewer canvas that work in conjunction with an integrated debugger and workbench for Java.
The site includes both intro video and PDF tutorials.

### IntelliJ

IntelliJ (https://www.jetbrains.com/idea/) is a free Java IDE from JetBrains which many professionals use.
It is a little easier to configure than Eclipse below. Here is a guide on how to set up
IntelliJ: https://www.jetbrains.com/help/idea/install-and-set-up-product.html.

### Netbeans

Netbeans (https://netbeans.org/) is one of the original Java IDEs.
Here is a tutorial on how to set it up: https://netbeans.org/kb/docs/java/quickstart.html.

---

<!-- source: Unit1-Getting-Started/topic-1-8-summary.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/topic-1-8-summary.html)

## Unit 1 Summary

In this unit you learned about the three primitive data types on the exam: `int`, `double`, and `boolean`.  You also learned how to declare (name) and change the value of variables.  You learned about operators, casting, and integer constants for the min and max integer values.

### Vocabulary Practice

**✏️ 配對題 `q1_8_1`**
Drag the definition from the left and drop it on the correct concept on the right.  Click the "Check Me" button to see if you are correct
- Specifying the type and name for a variable ↔ declaring a variable
- A type used to represent a whole number ↔ int
- A name associated with a memory location. ↔ variable
- A type used to represent either true or false ↔ boolean

**✏️ 配對題 `q1_8_2`**
Drag the definition from the left and drop it on the correct concept on the right.  Click the "Check Me" button to see if you are correct.
- Setting the value of a variable the first time ↔ initialize
- An operator that returns the remainder ↔ mod
- A type used to represent decimal values ↔ double
- Changing the type of a variable ↔ casting

### Common Mistakes

-  forgetting that Java is case sensitive - `myScore` is not the same as `myscore`.

-  forgetting to specify the type when declaring a variable (using `name = value;` instead of `type name = value;`)

-  using a variable name, but never declaring the variable.

-  using the wrong name for the variable.  For example calling it `studentTotal` when you declare it, but later calling it `total`.

-  using the wrong type for a variable.  Don't forget that using integer types in calculations will give an integer result.  So either cast one integer value to double or use a double variable if you want the fractional part (the part after the decimal point).

-  using `==` to compare double values. Remember that double values are often an approximation. You might want to test if the absolute value of the difference between the two values is less than some amount instead.

-  assuming that some value like 0 will be smaller than other `int` values.  Remember that `int` values can be negative as well.  If you want to set a value to the smallest possible `int` values use `Integer.MIN_VALUE`.

### Concept Summary

- **Compiler** - Software that translates the Java source code into the Java class file which can be run on the computer.
- **Compiler or syntax error** - An error that is found during the compilation.
- **Main method** - Where execution starts in a Java program.
- **Variable** -  A name associated with a memory location in the computer.
- **Declare a Variable** - Specifying the type and name for a variable.  This sets aside memory for a variable of that type and associates the name with that memory location.
- **Initializing a Variable** - The first time you set the value of a variable.
- **data type** -  determines the size of memory reserved for a variable, for example int, double, boolean, String.
- **integer** - a whole number like 2 or -3
- **boolean** - An expression that is either `true` or `false`.
- **Camel case** - One way to create a variable name by appending several words together and uppercasing the first letter of each word after the first word (`myScore`).
- **Casting a Variable** - Changing the type of a variable using *(type) name*.
- **Operator** - Common mathematical symbols such as `+` for addition and `*` for multiplication.
- **Compound assignment or shortcut operators** - Operators like `x++` which means `x = x + 1` or `x *=y` which means `x = x * y`.
- **modulo** - The `%` operator which returns the remainder from one number divide by another.
- **arithmetic expression** - a sequence of operands and operators that describe a calculation to be performed, for example `3*(2 + x)`
- **operator precedence** - some operators are done before others, for example `*, /, %` have precedence over + and -, unless parentheses are used.

### Java Keyword Summary

- **boolean** - used to declare a variable that can only have the value `true` or `false`.
- **double** - used to declare a variable of type double (a decimal number like 3.25).
- **int** - used to declare a variable of type integer (a whole number like -3 or 235).
- **String** - used to declare a variable of type String which is a sequence of characters or text.
- **System.out.print()** - used to print output to the user
- **System.out.println()** - used to print output followed by a newline to the user
- **=** - used for assignment to a variable
- **+, -, *, /, %** - aritmetic operators

For more practice, see this Quizlet embedded below.

---

<!-- source: Unit1-Getting-Started/topic-1-9-practice-mixed-code.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/topic-1-9-practice-mixed-code.html)

## Unit 1 Mixed Up Code Practice

Try to solve each of the following. Click the *Check Me* button to check each solution.  You will be told if your solution is too short, has a block in the wrong order, or you are using the wrong block.  Some of the problems may have an extra block that isn't needed in the correct solution.  Try to solve these on your phone or other mobile device!

**🧩 Mixed Up（Parsons）`q1_9_1`**

The following program segment should print Maria's first name on one line and her last name on the next line.  But, the blocks have been mixed up and include an extra block that isn't needed in the solution.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
String firstName = "Maria";
String lastName = "Hernandez";
System.out.println(firstName);
System.out.println(lastName);
// ✗ 干擾方塊：System.out.printlln(firstname);
```

**🧩 Mixed Up（Parsons）`q1_9_2`**

The following program segment should print the words to a famous poem. But the blocks have been mixed up.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
System.out.println("Roses are red");
System.out.println("Violets are blue");
System.out.println("Sugar is sweet");
System.out.println("And so are you");
```

**🧩 Mixed Up（Parsons）`q1_9_3`**

The main method in the following class should print Marcus's name on one line and his favorite color on the next line. But, the blocks have been mixed up and include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        String name = "Marcus";
        String color = "Blue";
        System.out.println(name);
        System.out.println(color);
    } // end main method
} // end of class
// ✗ 干擾方塊：System.out.println(Name);
```

**🧩 Mixed Up（Parsons）`q1_9_4`**

The following program segment should figure out the cost for each shirt if they are buy 2 and get the third free and they are originally $45 each.  But, the blocks have been mixed up.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
double price = 45;
double totalCost = price * 2;
double pricePerShirt = totalCost / 3;
System.out.println(pricePerShirt);
```

**🧩 Mixed Up（Parsons）`q1_9_5`**

The following program segment should figure out the cost per person for a dinner including the tip. But the blocks have been mixed up and may include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
double bill = 89.23;
double tip = bill * 0.20;
double total = bill + tip;
int numPeople = 3;
double perPersonCost = total / numPeople;
System.out.println(perPersonCost);
// ✗ 干擾方塊：System.out.println(perpersoncost);
```

**🧩 Mixed Up（Parsons）`q1_9_6`**

The main method in the following class should print the number of seconds in 5 days. But, the blocks have been mixed up and may include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        int sInMin = 60;
        int mInHour = 60;
        int hInDay = 24;
        int sInDay = sInMin * mInHour * hInDay;
        int total = sInDay * 5;
        System.out.println(total);
    } // end main method
} // end class
// ✗ 干擾方塊：public Class Test1
//   {
```

**🧩 Mixed Up（Parsons）`q1_9_7`**

The main method in the following class should calculate the number of months it would take you to save 500 if you make 50 a week. But, the blocks have been mixed up and may include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        double weeklyRate = 50;
        double goal = 500;
        double numWeeks = goal / weeklyRate;
        double numMonths = numWeeks / 4;
        System.out.println(numMonths);
    } // end main method
} // end class
// ✗ 干擾方塊：public void main(String[] args)
//   {
```

**🧩 Mixed Up（Parsons）`q1_9_8`**

The main method in the following class should print the name on one line followed by the age on the next line. But, the blocks have been mixed up and include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        String name = "Layla";
        String age = "16";
        System.out.println("Your name is " + name);
        System.out.println("Your age is " + age);
    } // end main method
} // end class
// ✗ 干擾方塊：System.out.println("Your age is " age);
```

**🧩 Mixed Up（Parsons）`q1_9_9`**

The main method in the following class should print the name on one line and the favorite food on the next line. But, the blocks have been mixed up and include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        String name = "Julian";
        String food = "chicken wings";
        System.out.println("Your name is " + name);
        System.out.println("Your favorite food is " + food);
    }
}
// ✗ 干擾方塊：System.println("Your name is " + name);
```

**🧩 Mixed Up（Parsons）`q1_9_10`**

The main method in the following class should calculate the cost of a trip that is 200 miles when the price of gas is 2.20 and the miles per gallon is 42. But, the blocks have been mixed up and may include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        int miles = 200;
        double price = 2.20;
        int mpg = 42;
        double numGalls = (double) miles / mpg;
        double totalCost = numGalls * price;
        System.out.println(totalCost);
    }
}
// ✗ 干擾方塊：System.println(totalCost);
```

**🧩 Mixed Up（Parsons）`q1_9_11`**

The main method in the following class should calculate how many miles you can go on half a tank of gas if the miles per gallon is 26 and your tank holds 15 gallons. But, the blocks have been mixed up and may include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        int mpg = 26;
        int tankHolds = 15;
        double numGalls = (double) tankHolds / 2;
        double miles = numGalls * mpg;
        System.out.println(miles);
    }
}
// ✗ 干擾方塊：public static main(String[] args)
```

**🧩 Mixed Up（Parsons）`q1_9_12`**

The main method in the following class should calculate how many chicken wings you can buy with $3.50 if the wings are $.60 each. But, the blocks have been mixed up and may include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        double cost = 0.6;
        double money = 3.5;
        int numWings = (int) (money / cost);
        System.out.println(numWings);
    }
}
// ✗ 干擾方塊：int cost = 0.6;
//   int money = 3.5;
```

**🧩 Mixed Up（Parsons）`q1_9_13`**

The main method in the following class should calculate how much you will have to pay for an item that is 60% off the original price of $52.99. But, the blocks have been mixed up and may include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        double price = 52.99;
        double discount = 0.6;
        double savings = price * discount;
        double finalPrice = price - savings;
        System.out.println(finalPrice);
    }
}
// ✗ 干擾方塊：int price = 52.99;
//   int discount = 0.6;
```

**🧩 Mixed Up（Parsons）`q1_9_14`**

The main method in the following class should calculate how much the per item costs is for shorts that are buy 2 and get the third free.  The shorts are $39.99 each. But, the blocks have been mixed up and may include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        double price = 39.99;
        double priceForTwo = price * 2;
        double itemPrice = priceForTwo / 3;
        System.out.println(itemPrice);
    }
}
// ✗ 干擾方塊：double priceForTwo = price * 2
```

---

<!-- source: Unit1-Getting-Started/topic-1-10-practice-coding.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/topic-1-10-practice-coding.html)

## Unit 1 Coding Practice

**▶ ActiveCode `code1_10_0a`**（Coding Practice，有自動測試）

Update the main method to calculate and print the perimeter of a rectangle having width 7 and height 9.
Add another statement to calculate and print the area of the rectangle on a separate line.
```java
public class RectangleTest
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
          String expect = "32\n63";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
      @Test
      public void testPrintStringsA() throws IOException
      {
        String target1 = "+";
        boolean passed1 = checkCodeContains("addition", target1);
        String target2 = "*";
        boolean passed2 = checkCodeContains("multiplication", target2);

        assertTrue(passed1 && passed2);
      }

  }
```

</details>

**▶ ActiveCode `code1_10_0b`**（Coding Practice，有自動測試）

Update the main method to calculate and print the area of a triangle with base 7 and height 9.
Recall the formula is 1/2bh.  Your solution must contain at least one multiplication and one division.
Watch out for integer division!  int/int results in an int, while  int/double results in a double.
```java
public class TriangleTest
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
          String expect = "31.5";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
      @Test
      public void testPrintStringsA() throws IOException
      {
        String target1 = "/";
        boolean passed1 = checkCodeContains("division", target1);
        String target2 = "*";
        boolean passed2 = checkCodeContains("multiplication", target2);

        assertTrue(passed1 && passed2);
      }

  }
```

</details>

**▶ ActiveCode `code1_10_0c`**（Coding Practice，有自動測試）

R0 (pronounced R-naught) is a measure for predicting and controlling the transmission of disease.  If R0 is 3, then each person that
has a disease will spread it on average to 3 other people.  The program below shows 4 iterations in the spread of SmallPox,
which has an R0 of 3.    The first person spreads to 3 people, each of whom spread to 3 people, etc.
Update the program with additional print statements to show the spread after 4 iterations of
HIV (R0 of 4) and Measles (R0 of 16).

In Unit 4 you will learn a better way to solve this problem using loops.
```java
public class R0Spread
{
    public static void main(String[] args)
    {
        System.out.println(1*3*3*3*3);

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
          String expect = "81\n256\n65536";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
      @Test
      public void testPrintStringsA() throws IOException
      {
        String target1 = "*4";
        boolean passed1 = checkCodeContains("*4", target1);
        String target2 = "*16";
        boolean passed2 = checkCodeContains("*16", target2);

        assertTrue(passed1 && passed2);
      }

  }
```

</details>

**【Tab：Question】**

**▶ ActiveCode `code1_10_1`**（Coding Practice，有自動測試）

The following code should print "Mary's favorite color is blue".
However, the code has errors.  Fix the code so that it compiles and runs correctly.
It is not an error for System.out.println to perform string concatenation across
several lines of code, but there is a problem with one of the variables in the print statement.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String name = Mary";
        String color = "blue"
        System.out.println(Name +
                           "'s favorite color is " + color);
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
          String expect = "Mary's favorite color is blue";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
      @Test
      public void testPrintStringsA() throws IOException
      {
        String target1 = "println(name +";
        boolean passed1 = checkCodeContains("System.out.println with name variable", target1);

        assertTrue(passed1);
      }
      @Test
      public void testPrintStringsB() throws IOException
      {

       String code = getCode();
       int count = countOccurences(code, "+ color") ;
       boolean passed = count >= 1;

       passed = getResults("1 count", "" + count  + " count", "System.out.println uses string concatenation with color variable", passed);
       assertTrue(passed);
      }
  }
```

</details>

**【Tab：Answer】**
Line 5 is missing a starting `"`.  Line 6 is missing a ending `;`.  Line 7 has `Name` when it should be `name`.  Remember that variable names start with a lowercase letter.

**▶ ActiveCode `ch4Ex2a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String name = "Mary";
        String color = "blue";
        System.out.println(name +
                           "'s favorite color is " + color);
    }
}
```

**▶ ActiveCode `code1_10_2`**（Coding Practice，有自動測試）

The following code should print "Gabby's favorite sport is soccer".  However, the code has errors.  Fix the code so that it compiles and runs correctly.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String name "Gabby";
        String sport = "soccer;
        System.out.println(Name +
                           "'s favorite sport is "
                           sport);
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
          String expect = "Gabby's favorite sport is soccer";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
      @Test
      public void testPrintStringsA() throws IOException
      {
        String target1 = "println(name +";
        boolean passed1 = checkCodeContains("System.out.println with name variable", target1);

        assertTrue(passed1);
      }
      @Test
      public void testPrintStringsB() throws IOException
      {

       String code = getCode();
       int count = countOccurences(code, "+ sport") ;
       boolean passed = count >= 1;

       passed = getResults("1 count", "" + count  + " count", "System.out.println uses string concatenation with sport variable", passed);
       assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Line 5 is missing a `=`.  Line 6 is missing the closing `"`.  Line 7 has `Name` when it should be `name`.  Remember that a variable name starts with a lowercase letter.  Line 8 is missing an ending `+`.

**▶ ActiveCode `ch4Ex3a`**（解答）

```java
public class Test1
{
    public static void main(String[] args)
    {
        String name = "Gabby";
        String sport = "soccer";
        System.out.println(name +
                           "'s favorite sport is " +
                           sport);
    }
}
```

**▶ ActiveCode `code1_10_3`**（Coding Practice，有自動測試）

The following code should print "Your name is Carly and your favorite color is red".  Finish the code so that it prints the output correctly using the variables provided.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String name = "Carly";
        String color = "red";
        System.out.println();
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
          String expect = "Your name is Carly and your favorite color is red";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
      @Test
      public void testPrintStringsA() throws IOException
      {

       String code = getCode();
       int count = countOccurences(code, "+ name") ;
       boolean passed = count >= 1;

       passed = getResults("1 count", "" + count  + " count", "System.out.println uses string concatenation with name variable", passed);
       assertTrue(passed);
      }
      @Test
      public void testPrintStringsB() throws IOException
      {

       String code = getCode();
       int count = countOccurences(code, "+ color") ;
       boolean passed = count >= 1;

       passed = getResults("1 count", "" + count  + " count", "System.out.println uses string concatenation with color variable", passed);
       assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Add the required strings using the `+` operator and be sure to include spaces as needed.

**▶ ActiveCode `ch4Ex5a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String name = "Carly";
        String color = "red";
        System.out.println("Your name is " +
                           name +
                           " and your favorite color is " +
                           color);
     }
}
```

**▶ ActiveCode `code1_10_4`**（Coding Practice，有自動測試）

Finish the code below so that it prints "Your name is Justin and your age is 16" using the variables provided.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String name = "Justin";
        int age = 16;
        System.out.println();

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
          String expect = "Your name is Justin and your age is 16";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
      @Test
      public void testPrintStringsA() throws IOException
      {

       String code = getCode();
       int count = countOccurences(code, "+ name") ;
       boolean passed = count >= 1;

       passed = getResults("1 count", "" + count  + " count", "System.out.println uses string concatenation with name variable", passed);
       assertTrue(passed);
      }
      @Test
      public void testPrintStringsB() throws IOException
      {

       String code = getCode();
       int count = countOccurences(code, "+ age") ;
       boolean passed = count >= 1;

       passed = getResults("1 count", "" + count  + " count", "System.out.println uses string concatenation with age variable", passed);
       assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Use the `+` operator to append the strings.  Be sure to include spaces as needed.

**▶ ActiveCode `ch4Ex6a`**（解答）

```java
public class Test1
{
    public static void main(String[] args)
    {
        String name = "Justin";
        int age = 16;
        System.out.println("Your name is " +
                           name +
                           " and your age is " +
                           age);

    }
}
```

**▶ ActiveCode `code1_10_5`**（Coding Practice，有自動測試）

Write the code to print "Julian's favorite color is green.
His favorite food is pizza." using the variables provided.
Watch out for spaces and the period at the end of each sentence.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String name = "Julian";
        String color = "green";
        String food = "pizza";
        System.out.println();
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
          String expect = "Julian's favorite color is green. His favorite food is pizza.";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
      @Test
      public void testPrintStringsA() throws IOException
      {

       String code = getCode();
       int count = countOccurences(code, "+ color") ;
       boolean passed = count >= 1;

       passed = getResults("1 count", "" + count  + " count", "System.out.println uses string concatenation with color variable", passed);
       assertTrue(passed);
      }
      @Test
      public void testPrintStringsB() throws IOException
      {

       String code = getCode();
       int count = countOccurences(code, "+ food") ;
       boolean passed = count >= 1;

       passed = getResults("1 count", "" + count  + " count", "System.out.println uses string concatenation with food variable", passed);
       assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Add the strings together using `+`.  Don't forget to include spaces and periods at the end of the sentences.

**▶ ActiveCode `ch4Ex7a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String name = "Julian";
        String color = "green";
        String food = "pizza";
        System.out.println(name + "'s favorite color is " + color +
                           ".  His favorite food is " + food + ".");
    }
}
```

**▶ ActiveCode `code1_10_6`**（Coding Practice，有自動測試）

Finish the code below to print your favorite movie and book.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String movie = "";
        String book = "";
        System.out.println();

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
      public void testPrintStringsA() throws IOException
      {

       String code = getCode();
       int count = countOccurences(code, "+ movie") ;
       boolean passed = count >= 1;

       passed = getResults("1 count", "" + count  + " count", "System.out.println uses string concatenation with movie variable", passed);
       assertTrue(passed);
      }

      @Test
      public void testPrintStringsB() throws IOException
      {

       String code = getCode();
       int count = countOccurences(code, "+ book") ;
       boolean passed = count >= 1;

       passed = getResults("1 count", "" + count  + " count", "System.out.println uses string concatenation with book variable", passed);
       assertTrue(passed);
      }

  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Add the strings together using `+`.  Don't forget to include spaces and periods at the end of the sentences.

**▶ ActiveCode `ch4Ex9a`**（解答）

```java
public class Test1
{
    public static void main(String[] args)
    {
        String movie = "The Princess Bride";
        String book = "Harry Potter";
        System.out.println("My favorite movie is " + movie + ".  " +
                           "My favorite book is " + book + ".");

    }
}
```

**▶ ActiveCode `code1_10_7`**（Coding Practice，有自動測試）

The following code should calculate the cost of a trip that is 300 miles if gas is $2.50 a gallon and your car gets 36 miles per gallon.  However, the code has syntax errors, like missing semicolons, wrong case on names, or unmatched `"` or `(`.  Fix the code so that it compiles and runs correctly.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int tripMiles = 300
        Double price = 2.50;
        int milesPerGallon = 30;
        double numberOfGallons = tripmiles / milesPerGallon;
        double totalCost = numberOfGallons * price;
        System.out.println(totalCost);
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
          String expect = "25.0";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
      @Test
      public void testPrintStringsB() throws IOException
      {

       String code = getCode();
       int count = countOccurences(code, "double price") ;
       boolean passed = count >= 1;

       passed = getResults("1 count", "" + count  + " count", "Declare the variable using type double, not Double", passed);
       assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Line 5 is missing a semicolon.  Line 6 has `Double` instead of `double`.  Remember that the primitive types all start with a lowercase letter.  Line 8 has `tripmiles` instead of `tripMiles`.  Remember that you should uppercase the first letter of each new word to make the variable name easier to read (use camel case).

**▶ ActiveCode `ch3Ex1a`**（解答）

This is the answer for the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int tripMiles = 300;
        double price = 2.50;
        int milesPerGallon = 30;
        double numberOfGallons = tripMiles / milesPerGallon;
        double totalCost = numberOfGallons * price;
        System.out.println(totalCost);
    }
}
```

**▶ ActiveCode `code1_10_8`**（Coding Practice，有自動測試）

The following code should calculate the number of miles that you can drive when you have $8.00 and the price of gas is 2.35 and the car gets 40 miles per gallon.  However, the code has errors.  Fix the code so that it compiles and runs correctly.
```java
public class Test1
{
    public static void main(String[] args)
    {
        gallonPrice = 2.35;
        40 = double milesPerGallon;
        double totalFunds = 8.0;
        double numGallons = totalFunds gallonPrice;
        double numMiles = numGallons * milesPerGallon;
        System.out.println(numMiles;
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
          String expect = "136.17021276595744\n";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
      @Test
      public void testPrintStringsB() throws IOException
      {
       String target = "numGallons = totalFunds / gallonPrice";
       boolean passed = checkCodeContains("formula for numGallons", target);
       assertTrue(passed);
      }

  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Line 5 is missing the type `double`.  Line 6 is backwards.  It should be `double milesPerGallon = 40;`.  Line 8 is missing a `/`.  Line 10 is missing a `)`.

**▶ ActiveCode `ch3Ex3a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        double gallonPrice = 2.35;
        double milesPerGallon = 40;
        double totalFunds = 8.0;
        double numGallons = totalFunds / gallonPrice;
        double numMiles = numGallons * milesPerGallon;
        System.out.println(numMiles);
    }
}
```

**▶ ActiveCode `code1_10_9`**（Coding Practice，有自動測試）

The following code should calculate the cost of an item that is on clearance (70% off) when you also have a coupon for an additional 20% off the clearance price.  However, the code has errors.  Fix the code so that it compiles and runs correctly.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int originalPrice = 68.00;
        int clearancePrice = originalPrice * 0.3;
        int finalPrice = clearancePrice * 0.8;
        System.out.println(finalPrice);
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
          String expect = "16.32\n";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Lines 5, 6, and 7 should all be `double` versus `int` so that the decimal portion of the calculation isn't thrown away.

**▶ ActiveCode `ch3Ex4a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        double originalPrice = 68.00;
        double clearancePrice = originalPrice * 0.3;
        double finalPrice = clearancePrice * 0.8;
        System.out.println(finalPrice);
    }
}
```

**▶ ActiveCode `code1_10_10`**（Coding Practice，有自動測試）

The following code should calculate the number of whole days in 320893 seconds. However, the code has errors.  Fix the code so that it compiles and runs correctly.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int numSecs = 320893;
        int numHours = numSecs   3600;
        int numDays = numHours   24;
        System.out.println numDays);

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
          String expect = "3\n";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Lines 6 and 7 are both missing a `/`.  Line 8 is missing a `(`.  Line 9 is missing a `}` to close the `main` method.

**▶ ActiveCode `ch3Ex5a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int numSecs = 320893;
        int numHours = numSecs / 3600;
        int numDays = numHours / 24;
        System.out.println(numDays);
     }
}
```

**▶ ActiveCode `code1_10_11`**（Coding Practice，有自動測試）

Complete the code below to calculate and print how many months it will take to save $200
if you earn $20 a week.  First calculate how many weeks it would take to make $200, then
calculate how many months it will take assuming there are 4 weeks per month.
```java
public class Test1
{
    public static void main(String[] args)
    {
      double goal =
      double weeklyRate =
      double numWeeks =
      double numMonths =
      System.out.println(numMonths);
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
      String expect = "2.5\n";
      boolean passed = getResults(expect, output, "Expected output from main");
      assertTrue(passed);
    }

    @Test
    public void testFormulaNumMonths() throws IOException
    {
      String target = "numMonths =  numWeeks / 4;";
      boolean passed = checkCodeContains("formula for numMonths", target);
      assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Calculate how many weeks it would take to make $200.  Next divide the number of weeks by 4 (roughly the number of weeks in a month).

**▶ ActiveCode `ch3Ex6a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        double weeklyRate = 20;
        double goal = 200;
        double numWeeks = goal / weeklyRate;
        double numMonths = numWeeks / 4;
        System.out.println(numMonths);
    }
}
```

**▶ ActiveCode `code1_10_12`**（Coding Practice，有自動測試）

Write the code to calculate the number of miles you can drive if you have a 10 gallon gas tank and are down to a quarter of a tank of gas and your car gets 32 miles per gallon.
```java
public class Test1
{
    public static void main(String[] args)
    {
       // Your code should use the variables
       // numGallons, milesPerGallon, and miles
       // and print out miles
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
      String expect = "80.0\n";
      boolean passed = getResults(expect, output, "Expected output from main");
      assertTrue(passed);
    }

  @Test
    public void testFormulaMiles() throws IOException
    {

       String code = getCode();
       int count1 = countOccurences(code, "double miles = numGallons * milesPerGallon") ;
       int count2 = countOccurences(code, "double miles = milesPerGallon * numGallons") ;

      boolean passed = count1+count2 >= 1;

      passed = getResults("1 count", "" + (count1 +count2)  + " count", "calculation for miles using numGallons and milesPerGallon", passed);
      assertTrue(passed);
    }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
First calculate the number of gallons you have left and then multiply that by the miles per gallon to get the number of miles you can still drive.

**▶ ActiveCode `ch3Ex7a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        double numGallons = 10.0 / 4;
        double milesPerGallon = 32;
        double miles = numGallons * milesPerGallon;
        System.out.println(miles);

    }
}
```

**▶ ActiveCode `code1_10_13`**（Coding Practice，有自動測試）

Write the code to calculate the number of seconds in 3 days.  Remember that there are 60 seconds in a minute and 60 minutes in an hour and 24 hours in a day.
```java
public class Test1
{
    public static void main(String[] args)
    {
       // Your code should use the variables
       // secondsInDay and secondsInThreeDays
       // and print out secondsInThreeDays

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
      String expect = "259200\n";
      boolean passed = getResults(expect, output, "Expected output from main");
      assertTrue(passed);
    }

  @Test
    public void testFormulaMiles() throws IOException
    {

       String code = getCode();
       int count1 = countOccurences(code, "int secondsInThreeDays = secondsInDay * 3") ;
       int count2 = countOccurences(code, "int secondsInThreeDays = 3 * secondsInDay") ;

      boolean passed = count1+count2 >= 1;

      passed = getResults("1 count", "" + (count1 +count2)  + " count", "formula for secondsInThreeDays using secondsInDay", passed);
      assertTrue(passed);

    }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
First compute the number of seconds in 1 day and then multiple that by 3 days.

**▶ ActiveCode `ch3Ex8a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int secondsInMinute = 60;
        int minutesInHour = 60;
        int hoursInDay = 24;
        int secondsInDay = secondsInMinute * minutesInHour * hoursInDay;
        int secondsInThreeDays = secondsInDay * 3;
        System.out.println(secondsInThreeDays);
    }
}
```

**▶ ActiveCode `code1_10_14`**（Coding Practice，有自動測試）

Write the code to print the number of chicken wings you can buy if you have $4.50 and they cost $0.75 each.
Remember that you can't buy part of a wing.  Divide the amount of money you have by the cost of each wing and then use casting to set the
result to an int since you can't buy a part of a wing.
```java
public class Test1
{
    public static void main(String[] args)
    {
      // Your code should use the variables
      // money, pricePerWing, numWings
      // and print out numWings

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
      String expect = "6\n";
      boolean passed = getResults(expect, output, "Expected output from main");
      assertTrue(passed);
    }

    @Test
    public void testFormulaWings() throws IOException
    {
      String target = "int numWings = (int)(money / pricePerWing);";
      boolean passed = checkCodeContains("formula for numWings using money and pricePerWing, and type casting", target);
      assertTrue(passed);
    }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Divide the amount of money you have by the cost of each wing and set the
result to an integer since you can't buy a part of a wing.

**▶ ActiveCode `ch3Ex10a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        double money = 4.5;
        double pricePerWing = 0.75;
        int num = (int) (money / pricePerWing);
        System.out.println(num);
    }
}
```

---

<!-- source: Unit1-Getting-Started/Exercises.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/Exercises.html)

## Multiple Choice Exercises

**❓ 選擇題 `q1_11_1`**

What does the following code print?

```java
System.out.println(2 % 3);
```

- ✔ (a) 2  — *Whenever the first number is smaller than the second, the remainder is the first number.  Remember that % is the remainder and 3 goes into 2 0 times with a remainder of 2.  *
- 　 (b) 0  — *This is the number of times that 3 goes into 2 but the % operator gives you the remainder.  *
- 　 (c) 3  — *Try it.  Remember that % gives you the remainder after you divide the first number by the second one.*
- 　 (d) 1  — *This would be correct if it was 3 % 2 since 2 would go into 3 one time with a remainder of 1.*

**❓ 選擇題 `q1_11_2`**

What does the following code print?

```java
System.out.println(19 % 5);
```

- 　 (a) 3  — *This is the number of times that 5 goes into 19, but % is the remainder.*
- 　 (b) 0  — *This would only be true if the first number was evenly divisible by the second number.   *
- ✔ (c) 4  — *5 goes into 19 3 times (15) with a remainder of 4 (19-15=4)*
- 　 (d) 1  — *This would be correct if it was 19 % 2, but here we are dividing by 5.  *

**❓ 選擇題 `q1_11_3`**

What does the following code print?

```java
System.out.println(1 / 3);
```

- 　 (a) 0.3333333333333333  — *This would be correct if it was 1.0 / 3 or 1 / 3.0.*
- ✔ (b) 0  — *When two integers are divided the results will also be integer and the fractional part is thrown away.*
- 　 (c) It will give a run-time error  — *You would get a run-time error if it was 1 / 0, because you can not divide by zero.*
- 　 (d) 0.3  — *Try it. Is this what you get?*
- 　 (e) It will give a compile-time error  — *Integer division is allowed in Java.  It gives an integer result.*

**❓ 選擇題 `q1_11_4`**

What does the following code print?

```java
System.out.println(2 + 3 * 5 - 1);
```

- 　 (a) 24  — *This would be true if it was System.out.println(((2 + 3) * 5) - 1), but without the parentheses the multiplication is done first.*
- 　 (b) 14  — *This would be true if it was System.out.println(2 + (3 * (5 - 1))), but without the parentheses the multiplication is done first and the addition and subtraction are handled from left to right.*
- 　 (c) This will give a compile time error.  — *This will compile and run.  Try it in DrJava.  Look up operator precedence in Java.  *
- ✔ (d) 16  — *The multiplication is done first (3 * 5 = 15) and then the addition (2 + 15 = 17) and finally the subtraction (17 - 1 = 16).*

**❓ 選擇題 `q1_11_5`**

Given the following code segment, what is the value of b when it finishes executing?

```java
double a = 9.6982;
int b = 12;
b = (int) a;
```

- 　 (a) 9.6982  — *This would be true if it was b = a.  What does the (int) do? *
- 　 (b) 12   — *This is the initial value of b, but then b is assigned to be the result of casting the value in a to an integer. Casting to an integer from a double will truncate (throw away) the digits after the decimal.*
- 　 (c) 10  — *Java does not round when converting from a double to an integer.*
- ✔ (d) 9  — *When a double is converted into an integer in Java, it truncates (throws away) the digits after the decimal.*

**❓ 選擇題 `q1_11_6`**

What does the following code do when it is executed?

```java
System.out.println(5 / 0);
```

- 　 (a) It will print 0  — *This would be true if it was System.out.println(0 / 5)*
- ✔ (b) It will give a run-time error  — *You can't divide by 0 so this cause a run-time error.*
- 　 (c) It will give a compile-time error (won't compile)  — *You might think that this would be caught at compile time, but it isn't.  *
- 　 (d) It will print 5  — *This would be true if it was System.out.println(5 / 1) *

**❓ 選擇題 `q1_11_7`**

What will the following code print?

```java
System.out.println(1.0 / 3);
```

- 　 (a) 0  — *This would be true if it was (1 / 3).*
- 　 (b) .3   — *It will give you more than just one digit after the decimal sign.*
- ✔ (c) 0.3333333333333333  — *The computer can not represent an infinite number of 3's after the decimal point so it only keeps 14 to 15 significant digits.*
- 　 (d) 0.3 with an infinite number of 3's following the decimal point  — *The computer can not represent an infinite number of 3's after the decimal point.*

**❓ 選擇題 `q1_11_8`**

What are the values of x, y, and z after the following code executes?

```java
int x = 3;
int y = x;
int z = x * y;
x++;
```

- 　 (a) x = 3, y = 3, z = 9  — *This would be true if the x++ wasn't there.*
- ✔ (b) x = 4, y = 3, z = 9  — *First x is set to 3, then y is also set to 3, and next z is set to 3 * 3 = 9.  Finally x is incremented to 4.  *
- 　 (c) x = 0, y = 3, z = 0  — *You might think that y = x means that y takes x's value, but y is set to a copy of x's value.*
- 　 (d) x = 4, y = 4, z = 9  — *You might think that y = x means that if x is incremented that y will also be incremented, but y = x only sets y to a copy of x's value and doesn't keep them in sync.  *

---

<!-- source: Unit1-Getting-Started/topic-1-12-lesson-workspace.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit1-Getting-Started/topic-1-12-lesson-workspace.html)

## Lesson Workspace

**▶ ActiveCode `code1_12_1`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code1_12_2`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code1_12_3`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code1_12_4`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code1_12_5`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code1_12_6`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code1_12_7`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code1_12_8`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code1_12_9`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code1_12_10`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```
