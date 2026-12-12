# Unit3-If-Statements：課程內容（本書正式章節，依目錄順序）

來源：RunestoneInteractive/csjava（Runestone CSJava 的原始檔），自動轉成 Markdown。互動元件（程式、選擇題、Parsons、填空）都保留了題目與答案。

---

<!-- source: Unit3-If-Statements/topic-3-1-booleans.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-1-booleans.html)

## Boolean Expressions

**Boolean** variables or expressions can only have **true** or **false** values.

### Testing Equality (==)

Primitive values like ints and reference values like Strings can be compared
using the operators == and != (not equal) to return boolean values.
The expression `x == 4` evaluates to
`true` if the memory location for variable x currently stores the value 4, otherwise the expression is `false`.
Note that `x == 4` does not assign a value to variable x, rather it simply compares the value of x to 4.

> **Note**
> The operator `=` changes the value of a variable. The operator `==` tests if a variable holds a certain value, without changing its value!

 **Coding Exercise**

**▶ ActiveCode `code3_1_1`**（課文內練習）

What will the code below print out?
Try to guess before you run it!
Note that 1 equal sign (=) is used for assigning a value
and 2 equal signs (==) for testing equality between values.  The != operator tests for inequality.
```java
public class BoolTest1
{
   public static void main(String[] args)
   {
     int age = 15;
     int year = 14;
     // Will this print true or false?
     System.out.println( age == year );
     year = 15;
     // Will this print true or false?
     System.out.println( age == year );
     // Will this print true or false?
     System.out.println( age != year );
   }
}
```

We can also use == or != to test if two reference values, like Turtle and String objects,  refer to the same object. In the figure below, we are creating two separate Turtle objects called juan and mia. They do not refer to same object or turtle. Then, we create a reference variable called friend that is set to mia. The turtle mia will have two ways (**references** or **aliases**) to name her -- she's both mia and friend, and these variables refer to the same object (same Turtle) in memory. If two reference  variables refer to the same object like the turtle on the right in the image below, the test with == will return true which you can see in the code below.

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/turtleEquality.png)
*Figure 1: Turtle Reference Equality*

 **Coding Exercise**

**▶ ActiveCode `code3_1_2`**（課文內練習）

What will the code below print out? Try to guess before you run it!
```java
import java.util.*;
import java.awt.*;

public class BoolTestRef
{
   public static void main(String[] args)
   {
       World world = new World(300,300);
       Turtle juan = new Turtle(world);
       Turtle mia = new Turtle(world);

       // Will these print true or false?
       System.out.println(juan == mia);
       Turtle friend = mia; // set friend to be an alias for mia
       System.out.println(friend == mia);
   }
 }
```

### Relational Operators (<, >)

The **Relational Operators** below in Java are used to compare numeric values or arithmetic expressions. Although some programming languages allow using relational operators like < to compare strings, Java only uses these operators for numbers, and uses the string methods compareTo() and equals() for comparing String values.

- < Less Than
- > Greater Than
- <= Less than or equal to
- >= Greater than or equal to
- == Equals
- != Does not equal

With <= and >=, remember to write the two symbols in the order that you would say them "less than" followed by "or equal to".

 **Coding Exercise**

**▶ ActiveCode `code3_1_3`**（課文內練習）

Try to guess what the code below will print out before you run it.
```java
public class BoolTest2
{
   public static void main(String[] args)
   {
     int age = 15;
     int year = 14;
     // Will these print true or false?
     System.out.println( age < year );
     System.out.println( age > year );
     System.out.println( age <= year+1 );
     System.out.println( age-1 >= year );
   }
}
```

 **Check your understanding**

**✏️ 配對題 `q3_1_1`**
Drag the boolean expression from the left and drop it on what it is testing on the right.  Click the "Check Me" button to see if you are correct.
- x > 0 ↔ x is positive
- x == y ↔ x equals y
- x < 0 ↔ x is negative
- x != y ↔ x does not equal y
- x < y ↔ x is less than y
- x > y ↔ x is greater than y
- x >= y ↔ x is greater than or equal to y

### Testing with mod (%)

Here are some boolean expressions that are very useful in coding:

```java
// Test if a number is positive
(number > 0)
//Test if a number is negative
(number < 0)
//Test if a number is even by seeing if the remainder is 0 when divided by 2
(number % 2 == 0)
//Test if a number is odd by seeing if there is a remainder when divided by 2
(number % 2 > 0)
//Test if a number is a multiple of x (or divisible by x with no remainder)
(number % x == 0)
```

**▶ ActiveCode `code3_1_4`**（課文內練習）

Try the expressions containing the % operator below to see how they can be used to check for even or odd numbers. All even numbers are divisible (with no remainder) by 2.
```java
public class BoolMod
{
   public static void main(String[] args)
   {
     int age1 = 15;
     int age2 = 16;
     int divisor = 2;
     System.out.println("Remainder of " + age1 + "/" + divisor + " is " + (age1 % divisor) );
     System.out.println("Remainder of " + age2 + "/" + divisor + " is " + (age2 % divisor) );
     System.out.println("Is " + age1 + " even? " + (age1 % 2 == 0) );
     System.out.println("Is " + age2 + " even? " + (age2 % 2 == 0) );
   }
}
```

The **modulo** operator has been used quite a bit on the AP CS A exam, so you should be familiar with it.

-  Use it to check for odd or even numbers `(num % 2 == 1) is odd` and `(num % 2 == 0) is even`.  Actually, you can use it to check if any number is evenly divisible by another (`num1 % num2 == 0`)

-  Use it to get the last digit from an integer number (`num % 10 = last digit on right`).

-  Use it to get the number of minutes left when you convert to hours (`num % 60`).

- Use it whenever you have limited storage and you need to wrap around to the front if the value goes over the limit (`num % limit`).

### Negation !

You can use the `!` operator to negate
the value of a Boolean expression.  When you see `!`, think of the word "not".

**▶ ActiveCode `code3_1_5`**（課文內練習）

Try to guess what the code below will print out before you run it.
```java
public class BooleanExpressions
{
   public static void main(String[] args)
   {
     boolean isRaining = true;
     boolean hasMoney = false;

     // Will these print true or false?
     System.out.println( isRaining );
     System.out.println( !isRaining );
     System.out.println( hasMoney );
     System.out.println( !hasMoney );
     System.out.println( 5 == 7 );
     System.out.println( !(5 == 7) );

   }
}
```

 **Check your understanding**

**❓ 選擇題 `q3_1_2`**

What is printed?

```java
boolean isHappy = false;
System.out.println( !isHappy );
```

- ✔ (a) true  — *Correct.  !false == true *
- 　 (b) false  — *Incorrect.  !false == true   *

**❓ 選擇題 `q3_1_3`**

What is printed?

```java
int num1 = 5;
int num2 = 10;
boolean isGt =  num1 > num2;
System.out.println( isGt );
```

- 　 (a) true  — *Incorrect.  5 > 10 is false *
- ✔ (b) false  — *Correct.  5 > 10 is false*

###  Programming Challenge : Prime Numbers

In this activity, you will use boolean expressions to explore prime numbers.
A prime number is an integer number that is only divisible by 1 and itself.
For example, 3 is a prime number because it's only divisible by 1 and 3 and no other numbers, but 4 is not a prime number because it's divisible by 2 as well as 1 and 4.

Prime numbers are very useful in encryption algorithms because they can be used as keys for encoding and decoding. If you have the key, you can use it to divide a large number that represents something encrypted to decode it, but if you don't have the key, it's very hard to guess the factors of a large number to decode it. If you're curious about this, watch this Numberphile video.

The following program checks if 5 is a prime number by seeing if it is divisible by the numbers 1 - 5. Run the code, and then answer the following questions.

1. Is 5 a prime number?
2. What boolean tests determine that a number is prime?
3. Change the number to 6 and add more boolean expressions to determine if 6 is prime. Is 6 prime?
4. Change the number to 7 and add more boolean expressions to determine if 7 is prime. Is 7 prime?
5. If you changed the boolean expressions to use <= instead of ==, would the code still help you to find prime numbers? Why or why not? Experiment and find out.
6. If you changed the boolean expressions to use >= instead of ==, would the code still help you to find prime numbers? Why or why not? Experiment and find out.
7. Are all odd numbers prime? Can you find one that is not by using boolean expressions in the code below?
8. Are all even numbers not prime? Can you find an even prime number?

**▶ ActiveCode `code3_1_6`**（Programming Challenge，有自動測試）

Experiment with the code below changing the value of number and adding more print statements with boolean expressions to determine if the numbers 5, 6, and 7 are prime. Are all odd numbers prime? Are all even numbers not prime?
```java
public class PrimeNumbers
{
   public static void main(String[] args)
   {
     int number = 5;
     System.out.println("A prime number is only divisible by 1 and itself.");
     System.out.println("Is " + number + " divisible by 1 up to " + number + "?");
     System.out.println("Divisible by 1? " + (number % 1 == 0));
     System.out.println("Divisible by 2? " + (number % 2 == 0));
     System.out.println("Divisible by 3? " + (number % 3 == 0));
     System.out.println("Divisible by 4? " + (number % 4 == 0));
     System.out.println("Divisible by 5? " + (number % 5 == 0));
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
     public void testChangedCode() {
         String origCode = "public class PrimeNumbers{public static void main(String[] args){int number = 5; System.out.println(\"A prime number is only divisible by 1 and itself.\"); System.out.println(\"Is \" + number + \" divisible by 1 up to \" + number + \"?\"); System.out.println(\"Divisible by 1? \" + (number % 1 == 0)); System.out.println(\"Divisible by 2? \" + (number % 2 == 0)); System.out.println(\"Divisible by 3? \" + (number % 3 == 0)); System.out.println(\"Divisible by 4? \" + (number % 4 == 0)); System.out.println(\"Divisible by 5? \" + (number % 5 == 0));}}";

         boolean changed = codeChanged(origCode);
         assertTrue(changed);
     }

      @Test
    public void testBool6() throws IOException
    {
        String target = "number % 6 == 0";
        boolean passed = checkCodeContains("boolean check for divisibility by 6", target);
        assertTrue(passed);
    }

    @Test
    public void testBool7() throws IOException
    {
        String target = "number % 7 == 0";
        boolean passed = checkCodeContains("boolean check for divisibility by 7", target);
        assertTrue(passed);
    }
 }
```

</details>

### Summary

- Primitive values and reference values can be compared using relational operators (i.e., == and !=) in Java.
- Arithmetic expression values can be compared using relational operators (i.e., <, >, <=, >=) in Java.
- An expression involving relational operators evaluates to a Boolean value of true or false.

---

<!-- source: Unit3-If-Statements/topic-3-2-ifs.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-2-ifs.html)

## If Statements and Control Flow

The statements in a Java main method normally run or execute one at a time in the order they are found.
**If statements** (also called **conditionals** or **selection**) change the flow of control so that certain lines of code only run when something is true.
An **if statement** checks a boolean condition that is either true or false.  A block of statements will execute if the condition is true and will be skipped if the condition is false.

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/Condition.png)
*Figure 1: The order that statements execute in a conditional*

A conditional uses the keyword `if` followed by **Boolean expression** inside of  an
open parenthesis `(` and a close parenthesis `)` and then followed by a single statement or block of statements.
The single statement or block of statements are only executed if the condition is true.
The open curly brace `{` and a close curly brace `}` are used to group a block of statements together.
It is recommended to always put in the curly braces even if you have just one statement under the if statement.

> **Note**
> Note that there is no semicolon (;) at the end of the boolean expression in an if statement even if it is the end of that line. The semicolon goes at the end of the whole if statement, often on the next line. Or { } are used to mark the beginning and end of the block of code under the if condition.

Imagine that your cell phone wanted to remind you to take an umbrella if it was currently raining in your area when it detected that you were leaving the house.  This type of thing is going to become more common in the future and it is an area of research called Human Computer Interaction (HCI) or Ubiquitous Computing (computers are everywhere).

**▶ ActiveCode `code3_2_1`**（課文內練習）

The variable `isRaining` is a boolean variable that is either true or false.
Use the CodeLens to step through the code.
```java
public class TestRaining
{
   public static void main(String[] args)
   {
     boolean isRaining = true;
     if (isRaining)
     {
        System.out.println("Take an umbrella!");
     }
     System.out.println("Drive carefully");
   }
}
```

 **Check your understanding**

**✏️ 填空題 `q3_2_0`**
Change the code above to `boolean isRaining = false;`. Use the CodeLens to step through the code. What does it print?

- 答案（regex）`^Drive carefully$`：Correct.  If the boolean is false, it will skip executing the print statement after the if.

You can test for a false value using the `!` operator, which is read as "not".  We will see a better way to test for both
true and false in the next lesson.  However, the code below shows how to print different messages based on whether a value is true or false.

**▶ ActiveCode `code3_2_2`**（課文內練習）

This program reads in a boolean value from standard input and tests whether the value is true `if (passedExam)` or false `if (!passedExam)`.
Use the CodeLens to step through the program.   Change the value in the standard input window to test the program with each possible boolean value.
```java
import java.util.Scanner;
public class TestMidterm
{
   public static void main(String[] args)
   {
     Scanner scan = new Scanner(System.in);

     System.out.println("Did you pass the midterm exam?");

     boolean passedExam = scan.nextBoolean();
     if (passedExam)
     {
        System.out.println("Good job studying!");
     }
     if (!passedExam)
     {
        System.out.println("Study harder next time.");
     }
   }
}
```

> **Note**
> In an `if statement`, it is good style to indent the lines of code nested between the curly braces.

 **Check your understanding**

**❓ 選擇題 `q3_2_1`**

Consider the following code segment. Why does it always print "ERROR"?

```java
int x = 3;
if (x < 2) ;
{
    System.out.println("ERROR");
}
```

- 　 (a) Because x < 2 is always true  — *Incorrect, 3 < 2 is always false so the print statement should never execute *
- ✔ (b) Because there is a semicolon ; at the end of the condition "if (x < 2) ;"  — *Correct.  Get rid of the ; at the end of the condition "if (x < 2) " *
- 　 (c) Because Java makes a random decision  — *Incorrect, 3 < 2 is always false so the print statement should never execute*

### Relational Operators in If Statements

Most if statements have a boolean condition that uses relational operators like ==, !=, <, >, <=, >=, as we saw in the last lesson.

 **Coding Exercise**

**▶ ActiveCode `code3_2_3`**（課文內練習，有自動測試）

Run the following active code a couple times until you see all the possible outputs. It prints out whether a random number is positive or equal to 0. Add another if statement that tests if it is a negative number.
```java
public class TestNumbers
{
   public static void main(String[] args)
   {
     // Get a random number from -10 up to 10.
     int number = (int) (Math.random()*21 - 10);
     System.out.println("The number is " + number);

     // is it positive?
     if (number > 0)
     {
        System.out.println(number + " is positive!");
     }
     // is it 0?
     if (number == 0)
     {
        System.out.println(number + " is zero!");
     }
   }
}
```

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 3.2.1 - Activity 1 - if-relational
 import static org.junit.Assert.*;
 import org.junit.After;
 import org.junit.Before;
 import org.junit.Test;

 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     @Test
     public void testPositive()
     {
         String output = "";
         int num = -999;

         while(num <= 0) {
             output = getMethodOutput("main");
             num = getNumber(output);
         }

         String expect = "The number is " + num + "\n" + num + " is positive!";

         boolean passed = getResults(expect, output, "Testing positive numbers");
         assertTrue(passed);
     }

     @Test
     public void testZero()
     {
         String output = "";
         int num = -999;

         while(num != 0) {
             output = getMethodOutput("main");
             num = getNumber(output);
         }

         String expect = "The number is " + num + "\n" + num + " is zero!";

         boolean passed = getResults(expect, output, "Testing zero");
         assertTrue(passed);
     }

     @Test
     public void testNegative()
     {
         String output = "";
         int num = 999;

         while(num >= 0) {
             output = getMethodOutput("main");
             num = getNumber(output);
         }

         String expect = "The number is " + num + "\n" + num + " is negative!";

         boolean passed = getResults(expect, output,"Testing negative numbers");
         assertTrue(passed);
     }

     private int getNumber(String output) {
         output = output.replaceAll("The number is ", "");
         int space = output.indexOf("\n");

         String numStr = output;

         if (space >= 0)
             numStr = numStr.substring(0, space).trim();

         return Integer.parseInt(numStr);
     }
 }
```

</details>

> **Note**
> A common mistake in if statements is using = instead of == in the condition by mistake. You should always **use ==**, not =, in the condition of an if statement to test a variable. One equal sign (=) assigns a value to a variable, and two equal signs (==) test if a variable has a certain value.

 **Check your understanding**

**❓ 選擇題 `q3_2_2`**

Consider the following code segment. What is printed as a result of executing the code segment?

```java
int x = 3;
if (x > 2)
{
    x = x * 2;
}
if (x > 4)
{
   x = 0;
}
System.out.print(x);
```

- 　 (a) 3  — *x is changed by the if statements.*
- 　 (b) 6  — *What happens when x is greater than 2 and then greater than 4? Do both if statements.  *
- ✔ (c) 0  — *If x is greater than 2, it's always doubled, and then that result is always greater than 4, so it's set to 0 in the second if statement.  *
- 　 (d) 4  — *x is changed by the if statements.*
- 　 (e) The code will not compile  — *This code will compile.*

### Conditional Control Flow

Recall the program to compute the number of pizza slices per person from Unit 1.

**▶ ActiveCode `code3_2_4`**（課文內練習）

Run the program to confirm that it fails when a value of 0 is entered for numPeople (second input value).
```java
import java.util.Scanner;
public class PizzaCalculatorInput {

    public static void main(String[] args) {
        int pizzaSlices, numPeople, slicesPerPerson, leftoverSlices;
        Scanner scan = new Scanner(System.in);
        pizzaSlices = scan.nextInt();
        numPeople = scan.nextInt();
        slicesPerPerson = pizzaSlices / numPeople;
        leftoverSlices = pizzaSlices % numPeople;
        System.out.println(slicesPerPerson);
        System.out.println(leftoverSlices);
    }

}
```

To avoid division by 0, the calculation for `slicesPerPerson` and `leftoverSlices` should be skipped when the number of people is 0.
In fact, the calculation is nonsense if the number of people is a negative number so the program should check if a positive value is read from input.
The program should actually ensure positive values are input for both the number of people and number of pizza slices, but for now you will only test the number of people.
You will see how to test compound boolean expressions in a later lesson.

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/flow_3.png)
*Figure 2: Conditional Control Flow*

The flowchart in Figure 2 demonstrates the desired control flow based on an `if` statement, represented with a diamond symbol.
If the condition `numPeople > 0` is true, the process follows the path labelled **true**, which contains the 4 steps to calculate and
print `slicesPerPerson` and `leftoverSlices`.
The 4 statements along the `true` branch must be nested within curly braces in a Java program otherwise only the first step would be considered part of the true branch.
If the condition `numPeople > 0` is false, the **false** branch is followed and the 4 statements for calculating and printing are skipped.

**▶ ActiveCode `code3_2_5`**（課文內練習，有自動測試）

Update the program based on the conditional control flow shown in Figure 2.  Add an if statement to test the value stored in numPeople.
Don't forget curly braces around the 4 lines for computing and printing slicesPerPerson and leftoverSlices.

Run the program multiple times with negative, 0, and positive values for number of people.  The program should no longer result in a divide by zero exception.
```java
import java.util.Scanner;
public class PizzaCalculatorInput {

    public static void main(String[] args) {
        int pizzaSlices, numPeople, slicesPerPerson, leftoverSlices;
        Scanner scan = new Scanner(System.in);
        pizzaSlices = scan.nextInt();
        numPeople = scan.nextInt();

        slicesPerPerson = pizzaSlices / numPeople;
        leftoverSlices = pizzaSlices % numPeople;
        System.out.println(slicesPerPerson);
        System.out.println(leftoverSlices);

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
public void test1a()
{
  String code = getCode();
  int count= countOccurences(code, "if (numPeople > 0)");
  boolean passed = (count== 1);

  passed = getResults("1 numPeople > 0", count+ " numPeople > 0", "Missing test: if (numPeople > 0)", passed);
}
}
```

</details>

### Common Errors with If Statements

Here are some rules to follow to avoid common errors:

- Always use curly brackets `{` and `}` to enclose the block of statements under the if condition. Java doesn't care if you indent the code -- it goes by the { }.

- Don't put in a semicolon `;` after the first line of the if statement, if (test);. The if statement is a multiline block of code that starts with the if condition and then { the body of the if statement }.

- Always use **==**, not =, in the condition of an if statement to test a variable. One = assigns, two == tests!

 **Coding Exercise**

**▶ ActiveCode `code3_2_6`**（課文內練習，有自動測試）

The code below doesn't work as expected. It has 2 errors.
Run the program with input true, then change the input to false and run again.
Even when the input is false, the program still prints both messages.
Fix it to only print both "Wear a coat" and "Wear gloves" when isCold is true.
Nothing should print when isCold is false.
```java
import java.util.Scanner;
public class TestCold
{
   public static void main(String[] args)
   {
     Scanner scan = new Scanner(System.in);

     System.out.println("Is it cold?");
     boolean isCold = scan.nextBoolean();

     if (isCold);
         System.out.println("Wear a coat");
         System.out.println("Wear gloves");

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
    public void testsemicolon()
    {
        String code = getCode();
        int num = countOccurences(code, "isCold);");
        boolean passed1 = num == 0;

        getResults("0", "" + num, "if (isCold);  get rid of semicolon", passed1);

        int num2 = countOccurences(code, "{");
        boolean passed2 = num2 >= 3;

        getResults("3", "" + num2, "Number of {", passed2);
        assertTrue(passed1 && passed2);
    }
}
```

</details>

###  Programming Challenge : Magic 8 Ball

![Magic 8 Ball](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/Magic_eight_ball.png)

Have you ever seen a Magic 8 ball? You ask it a yes-no question and then shake it to get a random response like "Signs point to yes!", "Very doubtful", etc. If you've never seen a Magic 8 ball, check out this video.

Come up with 8 responses to yes-no questions.
Write a program below that chooses a random number from 1 to 8 and then uses if
statements to test the number and print out the associated random response from 1-8.

If you need help with random numbers, see lesson 2.9.

For an extra challenge, have the program create a Scanner and read the question from standard
input before generating a response.   Repeat the user's question as part of the response.

**▶ ActiveCode `code3_2_7`**（Programming Challenge，有自動測試）

```java
import java.util.Scanner;
public class Magic8Ball
{
   public static void main(String[] args)
   {
     // Get a random number from 1 to 8

     // Use if statements to test the random number
     // and print out 1 of 8 random responses

   }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;
 import java.util.ArrayList;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("Magic8Ball");
     }

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");

         boolean passed = output.length() > 0;

         passed = getResults("Output length > 0", "Output length of " + output.length(), "Prints a statement", passed);
         assertTrue(passed);
     }

     @Test
     public void test2()
     {
         String[] output = new String[200];

         for (int i = 0; i < output.length; i++) {
             output[i] = getMethodOutput("main");
         }

         ArrayList <String> lines = new ArrayList <String> ();

         for (int i = 0; i < output.length; i++) {
             if (!lines.contains(output[i]))
                 lines.add(output[i]);
         }

         int responses = lines.size();
         boolean passed = lines.size() >= 8;

         passed = getResults("8", ""+responses, "Unique responses", passed);
         assertTrue(passed);
     }

     @Test
     public void test3()
     {
         String code = getCodeWithoutComments();

         int numIfs = countOccurences(code, "if");

         boolean passed = numIfs >= 7;

         passed = getResults("7 or more", ""+numIfs, "Code has at least 7 if statements", passed);
         assertTrue(passed);
     }
 }
```

</details>

### Summary

- if statements test a boolean expression and if it is true, go on to execute the following statement or block of statements surrounded by curly brackets { } like below.

```java
// A single if statement
if (boolean expression)
    Do statement;
// A block if statement
if (boolean expression)
{
   Do Statement1;
   Do Statement2;
   ...
   Do StatementN;
}
```

- Java boolean expressions can compare primitive values and reference values with the relational operators == and != and arithmetic expression values with the relational operators (i.e., <, >, <=, >=).

- Conditional (if) statements affect the flow of control by executing different statements based on the value of a Boolean expression.

---

<!-- source: Unit3-If-Statements/topic-3-3-if-else.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-3-if-else.html)

## Two-way Selection: if-else Statements

What if you want to pick between two possibilities?  If you are trying to decide between a couple of things to do, you might flip a coin and do one thing if it lands as heads and another if it is tails.  In programming, you can use the **if** keyword followed by a statement or block of statements and then the **else** keyword also followed by a statement or block of statements.

```java
// A block if/else statement
if (boolean expression)
{
   statement1;
   statement2;
}
else
{
   do other statement;
   and another one;
}
```

```java
// A single if/else statement
if (boolean expression)
    Do statement;
else
    Do other statement;
```

The following flowchart demonstrates that if the condition (the boolean expression) is true, one block of statements is executed, but if the condition is false, a different block of statements inside the else clause is executed.

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/Condition-two.png)
*Figure 1: The order that statements execute in a conditional with 2 options: if and else*

> **Note**
> The else will only execute if the condition is false.

Assume you are flipping a coin to decide whether to go to a game or watch a movie.  If the coin is heads then you will go to a game, if tails then watch a movie.
The flowchart in Figure 2 shows the conditional control flow with 2 branches based on a boolean variable `isHeads`.

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/flow_4.png)
*Figure 2: If-Else Decision*

**▶ ActiveCode `code3_3_1`**（課文內練習）

Run the following code twice for each boolean value for isHeads (true and false).    Notice the program always prints "after conditional" since that statement is not nested inside the if or else blocks.
```java
import java.util.Scanner;
public class HeadsOrTails
{
   public static void main(String[] args)
   {
     Scanner scan = new Scanner(System.in);

     boolean isHeads = scan.nextBoolean();
     if (isHeads)
     {
         System.out.println("Let's go to the game");
     }
     else
     {
         System.out.println("Let's watch a movie");
     }
     System.out.println("after conditional");
   }
}
```

 **Check your understanding**

**✏️ 填空題 `q3_3_1`**
Try changing the standard input value to false in the HeadsOrTails program.  What line will be printed before the `after conditional`?

- 答案（regex）`^Let's watch a movie$`：Correct.  If the boolean value is false, the statement following the else will execute

If/else statements can also be used with relational operators and numbers like below. If your code has an if/else statement, you need to test it with 2 test-cases to make sure that both parts of the code work.

 **Coding Exercise**

**▶ ActiveCode `code3_3_2`**（課文內練習，有自動測試）

Run the following code to see what it prints  when the variable age is set to the value 18.
Change the input value to 18 and then run it again to see the result of the print
statement in the else part.
Can you change the if-statement to indicate that you can get a license at age 16 instead of 18?
Use 2 test cases for the value of age to test your code to see the results of both print statements.
```java
import java.util.Scanner;
public class DriversTest
{
   public static void main(String[] args)
   {
     Scanner scan = new Scanner(System.in);
     int age = scan.nextInt();
     if (age >= 18)
     {
         System.out.println("You can get a driver's license in most states!");
     }
     else
     {
         System.out.println("Sorry, you need to be older to get a driver's license.");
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
    public void testCodeContains() throws IOException
    {
        String target = "age >= 16";
        boolean passed = checkCodeContains("check age >= 16", target);
        assertTrue(passed);
    }
 }
```

</details>

Recall the program from the previous lesson that outputs a message based on whether you passed the midterm.  The program uses two separate `if` statements to decide what to print.
Notice the second condition is simply the negation of the first condition.

**▶ ActiveCode `code3_3_3`**（課文內練習，有自動測試）

Rewrite this code to use a single if-else rather than two separate if statements.
```java
import java.util.Scanner;
public class TestMidterm
{
   public static void main(String[] args)
   {
     Scanner scan = new Scanner(System.in);

     System.out.println("Did you pass the midterm exam?");

     boolean passedExam = scan.nextBoolean();
     if (passedExam)
     {
        System.out.println("Good job studying!");
     }
     if (!passedExam)
     {
        System.out.println("Study harder next time.");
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
    public void testCodeContains() throws IOException
    {
        String target = "else";
        boolean passed = checkCodeContains("check else", target);
        assertTrue(passed);
    }
 }
```

</details>

**🧩 Mixed Up（Parsons）`q3_3_2`**

The following program should print out "x is even" if the remainder of x divided by 2 is 0 and "x is odd" otherwise, but the code is mixed up.   Drag the blocks from the left and place them in the correct order on the right.  Click on *Check Me* to see if you are right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class EvenOrOdd
{
   public static void main(String[] args)
   {
     int x = 92;
     if (x % 2 == 0)
     {
         System.out.println("x is even");
     }
     else
     {
         System.out.println("x is odd");
     }
    }
 }
```

 **Coding Exercise**

**▶ ActiveCode `code3_3_4`**（課文內練習，有自動測試）

Try the following code. Add an else statement to the if statement that prints out "Good job!" if the score is greater than 9. Change the value of score to test it. Can you change the boolean test to only print out "Good job" if the score is greater than 20?
```java
public class ScoreTest
{
   public static void main(String[] args)
   {
     int score = 8;
     if (score <= 9)
     {
         System.out.println("Try for a higher score!");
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
     public void testChangedCode() {
         String origCode = "public class ScoreTest   {      public static void main(String[] args)      {        int score = 8;        if (score <= 9)         {            System.out.println(\"Try for a higher score!\");        }      }} ";

         boolean changed = codeChanged(origCode);
         assertTrue(changed);
     }
     @Test
     public void testCodeContainsElse(){
       boolean ifCheck2 = checkCodeContains("else", "else");
       assertTrue(ifCheck2);
     }
     @Test
     public void testCodeContains(){
         boolean ifCheck1 = checkCodeContains("if testing with 20", "if (score <= 20)");
         assertTrue(ifCheck1);
     }
 }
```

</details>

### Nested Ifs and Dangling Else

If statements can be nested inside other if statements. Sometimes with nested ifs we find a **dangling else** that could potentially belong to either if statement. The rule is that the else clause will always be a part of the closest if statement in the same block of code, regardless of indentation.

```java
// Nested if with dangling else
if (boolean expression)
   if (boolean expression)
       statement1;
   else  // belongs to closest if
       statement2;
```

 **Coding Exercise**

**▶ ActiveCode `code3_3_5`**（課文內練習，有自動測試）

Try the following code with a dangling else. Notice that the indentation does not matter. How could you get the else to belong to the first if statement?
```java
public class DanglingElseTest
{
   public static void main(String[] args)
   {
      boolean sunny = true;
      boolean hot = false;
      if (sunny)
         if (hot)
             System.out.println("Head for the beach!");
       else // Which if is else attached to??
        System.out.println("Bring your umbrella!");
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
         String expect = "";
         boolean passed = getResults(expect, output, "Expected no output from main");
         assertTrue(passed);
     }
 }
```

</details>

You can use curly brackets { } to enclose a nested if and have the else clause belong to the the top level if clause like below:

```java
// Nested if with dangling else
if (boolean expression)
{
   if (boolean expression)
       statement1;
}
else  // belongs to first if
   statement2;
```

###  Programming Challenge : 20 Questions

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/questionmark.jpg)

This challenge is on repl.it.

Have you ever played 20 Questions? 20 Questions is a game where one person thinks of an object and the other players ask up to 20 questions to guess what it is.

There is great online version called Akinator that guesses whether you are thinking of a real or fictional character by asking you questions. Akinator is a simple Artificial Intelligence algorithm that uses a decision tree of yes or no questions to pinpoint the answer.
Although Akinator needs a very large decision tree, we can create a  guessing game for animals using a much smaller number of if-statements.

The Animal Guessing program below uses the following decision tree:

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/decision-tree.png)
*Figure 2: Animal Guessing Game Decision Tree*

1. Try the Animal Guessing program below and run it a couple times thinking of an animal and answering the questions with y or n for yes or no. Did it guess your animal? Probably not! It's not very good. It can only guess 3 animals. Let's try to expand it!

2. In the very last else clause, the program knows that it is not a mammal and it guesses a bird. Let's add to that part. (You may want to click on Open in Repl.it on the top right of the window and then click on Sign up or Log in to save your work). Instead of saying "I guess a bird! Click on run to play again.", change it to ask a question that distinguishes between birds and reptiles (for example does it fly?). Then, get their response and use an if statement to guess "bird" or "turtle" (or another reptile). For example, here's how we decided to choose between a dog or an elephant. We asked the question "Is it a pet?", got the response, and then with an if statement on the y/n answer we determined dog or elephant. You would use similar code to distinguish between a bird and a turtle. Run your code and test both possibilities!

```java
System.out.println("Is it a pet (y/n)?");
answer = scan.nextLine();
if (answer.equals("y")) {
     System.out.println("I guess a dog! Click on run to play again.");
 }
 else {
     System.out.println("I guess an elephant! Click on run to play again.");
 }
```

3. Did you notice that when it asked "Is it a pet?" and you said "y", it immediately guessed "dog"? What if you were thinking of a cat? Try to come up with a question that distinguishes dogs from cats and put in code in the correct place (in place of I guess a dog) to ask the question, get the answer, and use an if/else to guess cat or dog. Run your code and test both possibilities!

4. How many animals can your game now guess? How many test-cases are needed to test all branches of your code?

After you complete your code on repl.it, paste in your code below to run it through the auto-grader. Also include a link to your code on repl.it in comments.

**▶ ActiveCode `code3_3_6`**（Programming Challenge，有自動測試）

Copy and paste your code from your repl.it and run to see if it passes the autograder tests. Include the link to your repl.it code in comments. Note that this code will only run with the autograder's input and will not ask the user for input.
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
          super("Main", input1.replaceAll(" ", "\n")); // Use in book
      }

      private static int goal = 5;

      private static String input1 = "y y y y y y y y y y y y y y y y y y y y y y y y y y";
      private static String input2 = "n n n n n n n n n n n n n n n n n n n n n n n n n n";
      private String output1, output2;

      @Test
      public void test1()
      {
          String input = input1.replaceAll(" ", "\n");
          String output = getMethodOutputWithInput("main", input);
          output1 = output;

          String[] lines = output.split("\n");

          boolean passed = lines.length >= goal;

          passed = getResults(goal +"+ lines", "" + lines.length + " lines", "Outputs at least " + goal +" lines", passed);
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
          boolean passed = num >= 4;

          getResults("4+", "" + num, "Number of if statements", passed);
          assertTrue(passed);
      }

      @Test
      public void test4()
      {
          String code = getCode();
          int numIfs = countOccurences(code, "if");
          int numElse = countOccurences(code, "else");
          boolean passed = numIfs == numElse;

          getResults(numIfs + " & " + numIfs, numIfs + " & " + numElse, "Ifs & Elses Match", passed);
          assertTrue(passed);
      }

      @Test
      public void test5()
      {
          String code = getCode();
          int num = countOccurences(code, "scan.nextLine()");
          boolean passed = num >= 4;

          getResults("4+", "" + num, "Number of scan.nextLine()", passed);
          assertTrue(passed);
      }
  }
```

</details>

**✏️ 簡答題 `q3_3_5`**
After you complete your code on repl, paste in a link to it (click on share) here.

### Summary

- If statements can be followed by an associated **else** part to form a 2-way branch:

```java
if (boolean expression) {
    Do statement;
}
else {
    Do other statement;
}
```

- A two way selection (if/else) is written when there are two sets of statements: one to be executed when the Boolean condition is true, and another set for when the Boolean condition is false.

- The body of the "if" statement is executed when the Boolean condition is true, and the body of the "else" is executed when the Boolean condition is false.

- Use 2 test-cases to find errors or validate results to try both branches of an if/else statement.

- The else statement attaches to the closest if statement.

---

<!-- source: Unit3-If-Statements/topic-3-4-else-ifs.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-4-else-ifs.html)

## Multi-Selection: else-if Statements

Using if/else statements, you can even pick between 3 or more possibilites. Just add **else if** for each possibility after the first **if**, and **else** before the last possibility.

```java
// 3 way choice with else if
if (boolean expression)
{
   statement1;
}
else if (boolean expression)
{
   statement2;
}
else
{
   statement3;
}
```

 **Coding Exercise**

**▶ ActiveCode `code3_4_1`**（課文內練習，有自動測試）

Run the code below and try changing the value of x to get each of the three possible lines in the conditional to print.
```java
public class TestElseIf
{
   public static void main(String[] args)
   {
     int x = 2;
     if (x < 0)
     {
       System.out.println("x is negative");
     }
     else if (x == 0)
     {
        System.out.println("x is 0");
     }
     else
     {
       System.out.println("x is positive");
     }
     System.out.println("after conditional");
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
     public void testChangedCode() {
         String origCode = "public class TestElseIf { public static void main(String[] args) { int x = 2; if (x < 0) { System.out.println(\"x is negative\");  } else if (x == 0) {  System.out.println(\"x is 0\"); } else { System.out.println(\"x is positive\"); } System.out.println(\"after conditional\"); } }";
         boolean changed = codeChanged(origCode);
         assertTrue(changed);
     }
 }
```

</details>

Here is a flowchart for a conditional with 3 options like in the code above.

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/Condition-three.png)
*Figure 1: The order that statements execute in a conditional with 3 options: if, else if, and else*

> **Note**
> Another way to handle 3 or more conditional cases is to use the `switch` and `break`
> keywords.  For a tutorial on using switch see https://docs.oracle.com/javase/tutorial/java/nutsandbolts/switch.html.

 **Check your understanding**

**❓ 選擇題 `q3_4_1`**

What does the following code print when x has been set to -5?

```java
if (x < 0)
{
   System.out.println("x is negative");
}
else if (x == 0)
{
   System.out.println("x is zero");
}
else
{
   System.out.println("x is positive");
}
```

- ✔ (a) x is negative  — *When x is equal to -5 the condition of x < 0 is true. *
- 　 (b) x is zero  — *This will only print if x has been set to 0.  Has it?*
- 　 (c) x is positive  — *This will only print if x is greater than zero.  Is it?*

**❓ 選擇題 `q3_4_2`**

What does the following code print when x has been set to 2000?

```java
if (x < 0)
{
   System.out.println("x is negative");
}
else if (x == 0)
{
   System.out.println("x is zero");
}
else
{
   System.out.println("x is positive");
}
```

- 　 (a) x is negative  — *This will only print if x has been set to a number less than zero. Has it? *
- 　 (b) x is zero  — *This will only print if x has been set to 0.  Has it?*
- ✔ (c) x is positive  — *The first condition is false and x is not equal to zero so the else will execute.  *

**❓ 選擇題 `q3_4_3`**

What does the following code print when x has been set to .8?

```java
if (x < .25)
{
    System.out.println("first quartile");
}
else if (x < .5)
{
    System.out.println("second quartile");
}
else if (x < .75)
{
    System.out.println("third quartile");
}
else
{
    System.out.println("fourth quartile");
}
```

- 　 (a) first quartile  — *This will only print if x is less than 0.25.*
- 　 (b) second quartile  — *This will only print if x is greater than or equal to 0.25 and less than 0.5.*
- 　 (c) third quartile  — *The first only print if x is greater than or equal to 0.5 and less than 0.75.*
- ✔ (d) fourth quartile  — *This will print whenever x is greater than or equal to 0.75.*

 **Coding Exercise**

**▶ ActiveCode `code3_4_2`**（課文內練習，有自動測試）

The else-if connection is necessary if you want to hook up conditionals together. In the following code, there are 4 separate if statements instead of the if-else-if pattern. Will this code print out the correct grade? First, trace through the code to see why it prints out the incorrect grade. Use the Code Lens button. Then, fix the code by adding in 3 else's to connect the if statements and see if it works.
```java
public class IfDebug
{
   public static void main(String[] args)
   {
     int score = 93;
     String grade = "";

     if (score >= 90)
     {
         grade = "A";
     }
     if (score >= 80)
     {
         grade = "B";
     }
     if (score >= 70)
     {
        grade = "C";
     }
     if (score >= 60)
     {
         grade = "D";
     }
     else
     {
       grade = "F";
     }

     System.out.println(grade);
   }
}
```

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 3.4 - lccbIfDebug
 import static org.junit.Assert.*;
 import org.junit.After;
 import org.junit.Before;
 import org.junit.Test;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     @Test
     public void testMainCorrectOutput() throws IOException
     {
         String output = getMethodOutput("main");
         String expected = "A\n";
         boolean passed = getResults(expected, output, "Expected output from main");
         assertTrue(passed);
     }

     @Test
     public void testCodeContainsFourElses()
     {
         String code = getCode();
         String[] tokens = code.split("\\s+");

         int expectedElseCount = 4;
         int actualElseCount  = 0;
         for (int i = 0; i < tokens.length; i++) {
             if (tokens[i].equals("else")) {
                 actualElseCount++;
             }
         }
         boolean passed = getResults(expectedElseCount, actualElseCount, "Expected number of else's");
         assertTrue(passed);
     }
 }
```

</details>

**▶ ActiveCode `code3_4_3`**（課文內練習，有自動測試）

Finish the following code so that it prints "Plug in your phone!" if the battery is below 50, "Unplug your phone!" if it is above 100, and "All okay!" otherwise. Change the battery value to test all 3 conditions.
```java
public class BatteryTest
{
    public static void main(String[] args)
    {
        int battery = 60;

        System.out.println("All okay!");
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
      public void testChangedCode() {
          String origCode = "public class BatteryTest {  public static void main(String[] args)  {  int battery = 60;  System.out.println(\"All okay!\");  }  }";

          boolean changed = codeChanged(origCode);
          assertTrue(changed);
      }

      @Test
      public void testCodeContains3(){
        boolean ifCheck1 = checkCodeContains("if statement for battery above 100", "if (battery > 100)");
          assertTrue(ifCheck1);
      }

      @Test
      public void testCodeContains5(){
          boolean ifCheck1 = checkCodeContains("if statement for battery less than 50", "if (battery < 50)");
          assertTrue(ifCheck1);
      }

      @Test
      public void testCodeContains4(){
        boolean ifCheck2 = checkCodeContains("else", "else");
        assertTrue(ifCheck2);
      }
  }
```

</details>

###  Programming Challenge : Adventure

![Adventure map](http://www.spitenet.com/cave/images/AdventureMap.jpg)

This challenge is on repl.it.

One of the first games coded for early computers in the 1970s was called Colossal Cave Adventure. It was a text-based interactive fiction game where you had to make your way through an elaborate cave. The program only understood one word or phrase commands like north, south, enter, take, etc. You can try playing adventure recreated online following some of the commands in this walkthrough. Part of the challenge is finding the commands that the code will understand.

In a game like Adventure, else if statements can be used to respond to commands from the user like n, s, e, w.

1. Try the program below or with this repl link. This is a very simple adventure game that lets the user move in 4 different directions. Right now, it only lets the user move north.

2. Add in **else if** statements to go in the directions of "s" for south and "e" for east, and an else statement that says "You can't go in that direction". Be creative and come up with different situations in each direction.

2. How many test-cases are needed to test all branches of your code?

3. If your class has time, your teacher may ask you to expand this game further or to come up with a different adventure location.

**▶ ActiveCode `code3_4_4`**（Programming Challenge，有自動測試）

Copy and paste your all of your code from repl.it and run to see if it passes the autograder tests. Include the link to your repl.it code in comments. Note that this code will only run with the autograder's input and will not ask the user for input.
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
      }

      private static int goal = 5;
      private static String input1 = "n s e w y y y y y y y y y y y y y y";
      private static String input2 = "s e w y n y y y y y y y y y y y y y";
      private static String input3 = "e w y n s y y y y y y y y y y y y y";
      private static String input4 = "w y n s e y y y y y y y y y y y y y";
      private static String input5 = "y n s e w y y y y y y y y y y y y y";
      private String output1, output2, output3, output4, output5;

      @Test
      public void test1()
      {
          String input = input1.replaceAll(" ", "\n");
          String output = getMethodOutputWithInput("main", input);
          output1 = output;

          String[] lines = output.split("\n");

          boolean passed = lines.length >= goal;

          passed = getResults(goal +"+ lines", "" + lines.length + " lines", "Outputs at least " + goal +" lines", passed);
          assertTrue(passed);
      }

      @Test
      public void test2()
      {
          String input = input2.replaceAll(" ", "\n");
          String output = getMethodOutputWithInput("main", input);
          output2 = output;

          input = input3.replaceAll(" ", "\n");
          output = getMethodOutputWithInput("main", input);
          output3 = output;

          input = input4.replaceAll(" ", "\n");
          output = getMethodOutputWithInput("main", input);
          output4 = output;

          input = input5.replaceAll(" ", "\n");
          output = getMethodOutputWithInput("main", input);
          output5 = output;

          if (output1 == null) {
              input = input1.replaceAll(" ", "\n");
              output1 = getMethodOutputWithInput("main", input);
          }

          boolean passed = !output1.equals(output2) && !output1.equals(output3) && !output1.equals(output4) && !output1.equals(output5);

          passed = getResults("true", "" + passed, "Outputs different results for different inputs", passed);
          assertTrue(passed);
      }

      @Test
      public void test3()
      {
          String code = getCode();
          int num = countOccurences(code, "if");
          boolean passed = num >= 4;

          getResults("4", "" + num, "Number of if statements", passed);
          assertTrue(passed);
      }

      @Test
      public void test4()
      {
          String code = getCode();
          int elseif = countOccurences(code, "else if");
          boolean passed = elseif == 3;

          getResults(""+3, ""+elseif, "Number of else if statements", passed);
          assertTrue(passed);
      }

      @Test
      public void test5()
      {
          String code = getCode();
          int num = countOccurences(code, "else {");
          boolean passed = num >= 1;

          getResults("1", "" + num, "Number of else statements", passed);
          assertTrue(passed);
      }
  }
```

</details>

### Summary

- A multi-way selection is written when there are a series of conditions with different statements for each condition.

- Multi-way selection is performed using if-else-if statements such that exactly one section of code is executed based on the first condition that evaluates to true.

```java
// 3 way choice with else if
if (boolean expression)
{
   statement1;
}
else if (boolean expression)
{
   statement2;
}
else
{
    statement3;
}
```

---

<!-- source: Unit3-If-Statements/topic-3-5-compound-ifs.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-5-compound-ifs.html)

## Compound Boolean Expressions

### And (&&), Or (||), and Not (!)

What if you want two things to be true before the body of the conditional is executed?  Use `&&` as a logical **and** to join
two Boolean expressions and the body of the condition will only be executed  if both are true.

 **Coding Exercise**

**▶ ActiveCode `code3_5_1`**（課文內練習，有自動測試）

What if you want to go out and your parents say you can go out if you clean your room and do your homework?  Run the code below and try different values for `cleanedRoom` and `didHomework` and see what they have to be for it to print `You can go out`.
```java
public class Test1
{
   public static void main(String[] args)
   {
     boolean cleanedRoom = true;
     boolean didHomework = false;
     if (cleanedRoom && didHomework)
     {
         System.out.println("You can go out");
     }
     else
     {
         System.out.println("No, you can't go out");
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
     public void testChangedCode() {
         String origCode = "public class Test1 { public static void main(String[] args){ boolean cleanedRoom = true; boolean didHomework = false;if (cleanedRoom && didHomework){System.out.println(\"You can go out\");} else { System.out.println(\"No, you can't go out\");}}}";

         boolean changed = codeChanged(origCode);
         assertTrue(changed);
     }
     @Test
     public void testMain() {
         String output = getMethodOutput("main");
        String expect = "You can go out";

        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);
     }
 }
```

</details>

What if it is okay if only one of two things is true? Use `||` as a logical **or** to join two Boolean expressions and the body of the condition will be executed if one or both are true.

 **Coding Exercise**

**▶ ActiveCode `code3_5_2`**（課文內練習，有自動測試）

For example, your parents might say you can go out if you can walk or they don't need the car.  Try different values for `walking` and `carIsAvailable` and see what the values have to be to print `You can go out`.
```java
public class Test2
{
   public static void main(String[] args)
   {
     boolean walking = false;
     boolean carIsAvailable = false;
     if (walking || carIsAvailable)
     {
        System.out.println("You can go out");
     }
     else
     {
       System.out.println("No, you can't go out");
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
     public void testChangedCode() {
         String origCode = "public class Test2 {public static void main(String[] args){boolean walking = false;boolean carIsAvailable = false;if (walking || carIsAvailable){System.out.println(\"You can go out\");}else{System.out.println(\"No, you can't go out\"); }}}";

         boolean changed = codeChanged(origCode);
         assertTrue(changed);
     }
     @Test
     public void testMain() {
         String output = getMethodOutput("main");
        String expect = "You can go out";

        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);
     }
 }
```

</details>

> **Note**
> In English, we often use an exclusive-or like in the sentence "do you want to be player 1 *or* player 2?" where you can't be both player 1 and player 2. In programming, the or-operator is an inclusive-or which means that the whole expression is true if either one or the other or *both* conditions are true.

With numerical values, the or-operator is often used to check for error conditions on different ends of the number line, while the and-operator is often used to see if a number is in an range.

 **Coding Exercise**

**▶ ActiveCode `code3_5_3`**（課文內練習）

Explore how && and || are used with numbers below. Try different values for score like -10 and 110 in the code below.
```java
public class TestNum
{
   public static void main(String[] args)
   {
     int score = 10; // Try -10 and 110
     if (score < 0 || score > 100)
     {
         System.out.println("Score has an illegal value.");
     }
     if (score >= 0 && score <= 100)
     {
         System.out.println("Score is in the range 0-100");
     }

   }
}
```

The **not** (!) operator can be used to negate a boolean value. We've seen ! before in != (not equal).
In Java, ! has precedence (is executed before) &&, and && has precedence over ||. Parentheses can be used to
force the order of execution in a different way. If you mix ! with && and ||, be careful because the results are
often the opposite of what you think. We'll see examples of this in the next lesson.

 **Coding Exercise**

**▶ ActiveCode `code3_5_4`**（課文內練習，有自動測試）

The code below says if homework is not done, you can't go out. Try different values for `homeworkDone`.
```java
public class TestNot
{    public static void main(String[] args)
   {
     boolean homeworkDone = false;
     if (!homeworkDone)
     {
         System.out.println("Sorry, you can't go out!");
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
     public void testChangedCode() {
         String origCode = "public class TestNot{public static void main(String[] args){ boolean homeworkDone = false; if (!homeworkDone) { System.out.println(\"Sorry, you can't go out!\"); } } }";

         boolean changed = codeChanged(origCode);
         assertTrue(changed);
     }
 }
```

</details>

> **Note**
> In Java, ! will be executed before &&, and && will be executed before ||, unless there are parentheses. Anything inside parentheses is executed first.

### Truth Tables

The following table (also called a **truth table**) shows the result for P && Q when P and Q are both expressions that can be true or false. An expression involving logical operators like (P && Q) evaluates to a Boolean value, true or false. As you can see below the result of P && Q is only true if both P and Q are true.

+-------+-------+-----------+
 P      Q      P && Q
+=======+=======+===========+
true   true   true
+-------+-------+-----------+
false  true   false
+-------+-------+-----------+
true   false  ?
+-------+-------+-----------+
false  false  false
+-------+-------+-----------+

 **Check your understanding**

**✏️ 填空題 `q3_5_1`**
The truth table above is missing one result.  What is the result of P && Q when `P=true` and `Q=false`?

- 答案（regex）`^false$`：Correct.  Both values must be true for && to return true.

The following table shows the result for P | Q when P and Q are both expressions that can be true or false.  As you can see below the result of P | Q is true if either P or Q is true.  It is also true when both of them are true.

+-------+-------+-----------+
 P      Q      P  Q
+=======+=======+===========+
true   true   true
+-------+-------+-----------+
false  true   ?
+-------+-------+-----------+
true   false  true
+-------+-------+-----------+
false  false  false
+-------+-------+-----------+

 **Check your understanding**

**✏️ 填空題 `q3_5_2`**
The truth table above is missing one result.  What is the result of `P || Q` when `P=false` and `Q=true`?

- 答案（regex）`^true$`：Correct.  Only one of the two has to be true with || so this will print true.

 **Check your understanding**

**❓ 選擇題 `q3_5_3`**

What is printed when the following code executes and x has been set to 3 and y has been set to 9?

```java
if (x > 0 && (y / x) == 3)
{
   System.out.println("first case");
}
else
{
   System.out.println("second case");
}
```

- ✔ (a) first case  — *first case will print if both of the conditions are true and they are.  *
- 　 (b) second case  — *second case will print either of the conditions are false. *

**❓ 選擇題 `q3_5_4`**

What is printed when the following code executes and x has been set to 3 and y has been set to 6?

```java
if (x > 0 && (y / x) == 3)
{
   System.out.println("first case");
}
else
{
   System.out.println("second case");
}
```

- 　 (a) first case  — *first case will print if both of the conditions are true, but the second is not. *
- ✔ (b) second case  — *second case will print if either of the conditions are false and the second one is (6 / 3 == 2).*

**❓ 選擇題 `q3_5_5`**

What is printed when the following code executes and x has been set to 3 and y has been set to 6?  Notice that it is now an **or** (||) instead of and.

```java
if (x > 0 || (y / x) == 3)
{
   System.out.println("first case");
}
else
{
   System.out.println("second case");
}
```

- ✔ (a) first case  — *first case will print if either of the two conditions are true.  The first condition is true, even though the second one isn't.*
- 　 (b) second case  — *second case will print if both of the conditions are false, but the first condition is true.   *

### Short Circuit Evaluation

Both `&&` and `|` use **short circuit evaluation**.  That means that the second condition isn't necessarily checked if the result from the first condition is enough to tell if the result is true or false.   In a complex conditional with a logical and (`&&`) both conditions must be true, so if the first is false, then the second doesn't have to be evaluated.  If the complex conditional uses a logical or (`|`) and the first condition is true, then the second condition won't be executed, since only one of the conditions needs to be true.

> **Note**
> In a complex conditional using a logical and (`&&`) the evaluation will short circuit (not execute the second condition) if the first condition is false.  In a complex conditional using a logical or (`||`) the evaluation will short circuit if the first condition is true.

 **Check your understanding**

**❓ 選擇題 `q3_5_6`**

What is printed when the following code executes and x has been set to 0 and y to 3?

```java
if (x > 0 && (y / x) == 3)
{
   System.out.println("first case");
}
else
{
   System.out.println("second case");
}
```

- 　 (a) first case  — *first case will only print if x is greater than 0 and it is not.  *
- ✔ (b) second case  — *second case will print if x is less than or equal to zero or if y divided by x is not equal to 3.  *
- 　 (c) You will get a error because you can't divide by zero.    — *Since the first condition is false when x is equal to zero the second condition won't execute.  Execution moves to the else.    *

**❓ 選擇題 `q3_5_7`**

What is printed when the following code executes and x has been set to zero and y is set to 3?

```java
if (x == 0 || (y / x) == 3)
{
   System.out.println("first case");
}
else
{
   System.out.println("second case");
}
```

- ✔ (a) first case  — *Since x is equal to zero the first expression in the complex conditional will be true and the (y / x) == 3 won't be evaluated, so it won't cause a divide by zero error.  It will print "first case".*
- 　 (b) second case  — *Since x is equal to zero the first part of the complex conditional is true so it will print first case.*
- 　 (c) You will get a error because you can't divide by zero.    — *You won't get an error because of short circuit evaluation.  The (y / x) == 3 won't be evaluated since the first expression is true and an or is used.  *

**❓ 選擇題 `q3_5_8`**

What is printed when the following code executes and x has been set to zero and y is set to 3?

```java
if ((y / x) == 3 || x == 0 )
{
   System.out.println("first case");
}
else
{
   System.out.println("second case");
}
```

- 　 (a) first case  — *Since (y / x) == 3 is the first expression it is executed, and x is 0 causing a divide by zero error. *
- 　 (b) second case  — *Since (y / x) == 3 is the first expression it is executed, and x is 0 causing a divide by zero error. *
- ✔ (c) You will get a error because you can't divide by zero.    — *Correct. Since (y / x) == 3 is the first expression it is executed, and x is 0 causing a divide by zero error.  *

###  Programming Challenge : Truth Tables

Explore the following problems:

1. Draw or print a Venn diagram of 4 intersecting circles. Put the names of 4 people in each circle. Write down the age of each person in the circles. If two or more people are the same age, put the age in the intersecting parts of their circles. Write a Boolean expression that compares the age of each person in the group using ==, <, >, and &&, for example Ada's age > Alan's age && Alan's age == Grace's age. Then, ask each person in your group their favorite movie. If two or more people have the same favorite movie, put the movie in the intersecting parts of their circles. Write a Boolean expression that compares the favorite movies in the group using ==, !=, and &&, for example Ada's movie == Alan's movie && Alan's movie != Grace's movie. Think of 1 more comparison and write it in the circles and as a Boolean expression. Share the Boolean expressions with the class. (Thank you to Jill Westerlund of Hoover High School and Art Lopez of Sweetwater High School for this activity suggestion).

2. Write the sentence "If it's sunny, OR if the temperature is greater than 80 and it's not raining, I will go to the beach." as a Java if statement using an int variable `temperature` and boolean variables `sunny` and `raining`.  If the conditional is true, print out "Go to the beach!". So, you will go to beach on days that it is sunny in any temperature, or you will go to the beach on days when the temperature is over 80 degrees and it's not raining.

3. Complete a truth table for the if statement that you wrote in #2 with columns for sunny, temperature > 80, raining, and go to the beach.

4. Write Java code below to test your if statement and try all the values in your truth table to see if you filled it out correctly. You will need test case for each of the 8 rows in your truth table, for example when sunny is true and false, when raining is true or false, and for a value of temperature greater than 80, for example 90, and less than 80, for example 60.

**▶ ActiveCode `code3_5_5`**（Programming Challenge，有自動測試）

```java
public class TruthTable
{
   public static void main(String[] args)
   {
      // Test multiple values for these variables
      boolean sunny = false;
      int temperature = 90;
      boolean raining = false;

      // Write an if statement for: If it's sunny,
      //  OR if the temperature is greater than 80
      //     and it's not raining, "Go to the beach!"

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
       String expect = "Go to the beach!";
       String output = getMethodOutput("main");
       String code = getCode();
       boolean passed;
       if (getCode().contains("boolean sunny = false"))
          passed = getResults(expect, output, "Prints Go to the beach! with initial input (sunny = false; temperature = 90; raining = false;)");
       else
         passed = getResults("sunny = false","sunny = true", "Set sunny to false to test");

       assertTrue(passed);
     }

     @Test
     public void testCodeContains1(){
       boolean ifStatement = checkCodeContains("conditional: if sunny", "if (sunny");
       assertTrue(ifStatement);
     }

     @Test
     public void testCodeContains2(){
       boolean ifStatement1 = checkCodeContains("conditional: temperature greater than 80", "temperature > 80");

       assertTrue(ifStatement1);
     }

      @Test
     public void testCodeContains4(){
       boolean ifStatement3 = checkCodeContains("and", "&&");
       assertTrue(ifStatement3);
     }
     @Test
     public void testCodeContains5(){
       boolean ifStatement3 = checkCodeContains("or", "||");
       assertTrue(ifStatement3);
     }
 }
```

</details>

### Summary

- Logical operators !(not), &&(and), and ||(or) are used with Boolean values.

- (A && B) is true if both A and B are true.

- (A || B) is true if either A or B (or both) are true.

- !(A) is true if A is false.

- In Java, ! has precedence (is executed before) && which has precedence over ||. Parentheses can be used to force the order of execution in a different way.

- When the result of a logical expression using && or || can be determined by evaluating only the first Boolean operand, the second is not evaluated. This is known as **short-circuit evaluation**.

---

<!-- source: Unit3-If-Statements/topic-3-6-DeMorgan.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-6-DeMorgan.html)

## Equivalent Boolean Expressions (De Morgan's Laws)

What if you heard a rumor about a senior at your school? And then you heard that the rumor wasn't true. Which part of "a senior at your school" wasn't true? Maybe they weren't a senior? Or maybe they didn't go to your school? You could write this as a logic statement like below using negation (!) and the AND (&&) operator since both parts have to be true for the whole statement to be true. (Thank you to Kevin Saxton from Kent School, CT for this example.)

```java
!(a && b)

a = "senior"
b = "at our school"
```

In this lesson, you will learn about De Morgan's Laws which simplify statements like this. We know that !(a senior at our school) could mean !(a senior) or !(at our school). Let's learn more about De Morgan's Laws.

De Morgan's Laws were developed by Augustus De Morgan in the 1800s.  They show how to simplify the negation of a complex boolean expression, which is when there are multiple expressions joined by an AND (&&) or OR (||), such as `(x < 3) && (y > 2)`. When you negate one of these complex expressions, you can simplify it by flipping the operators and end up with an equivalent expression. De Morgan's Laws state the following equivalencies. Here's an easy way to remember De Morgan's Laws: **move the NOT inside, AND becomes OR** and **move the NOT inside, OR becomes AND**.

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/demorgan.png)
*Figure 1: De Morgan's Laws to simplify complex expressions*

In Java, De Morgan's Laws are written with the following operators:

    -  **!(a && b)** is equivalent to **!a || !b**

    -  **!(a || b)** is equivalent to **!a && !b**

Going back to our example above, !(a senior && at our school) is equivalent to !(a senior) or !(at our school) using De Morgan's Laws:

```java
!(a && b) is equivalent to !a || !b

a = "senior"
b = "at our school"
```

You can also simplify negated boolean expressions that have relational operators like <, >, ==. You can  remove negation by moving it inside and flipping the relational operator to its opposite sign. For example, not (c equals d) is the same as saying c does not equal d.  An easy way to remember this is **Move the NOT inside, flip the sign** (== becomes !=, < becomes >=, and > becomes <=).

  - !(c == d) is equivalent to (c != d)
  - !(c != d) is equivalent to (c == d)
  - !(c < d) is equivalent to (c >= d)
  - !(c > d) is equivalent to (c <= d)
  - !(c <= d) is equivalent to (c > d)
  - !(c >= d) is equivalent to (c < d)

You should be able to show that two boolean expressions are equivalent.
One way to do this is by using truth tables.
For example, we can show that !(a && b) == !a || !b by constructing the truth
table below and seeing that they give identical results for the
2 expressions (the last 2 columns in the table below are identical!).

+-------+-------+-----------+----------+
 a      b      !(a && b)  !a | !b
+=======+=======+===========+==========+
 true   true   false      false    |
+-------+-------+-----------+----------+
 false  true   true       true     |
+-------+-------+-----------+----------+
 true   false  true       true     |
+-------+-------+-----------+----------+
 false  false  true       true     |
+-------+-------+-----------+----------+

Often, you can simplify boolean expressions to create equivalent expressions. For example, applying De Morgan's Laws to `!(x < 3 && y > 2)` yields `!(x < 3) | !(y > 2)` as seen in the figure below. This can then be simplified further by moving the not operator inside and flipping the relation operators. So, `!(x < 3)  !(y > 2)` is simplified to `(x >= 3 | y <= 2)` where the relational operators are flipped and the negation is removed. These two simplification steps are seen below.

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/demorganex.png)
*Figure 2: An example boolean expression simplified*

 **Coding Exercise**

**▶ ActiveCode `code3_6_1`**（課文內練習，有自動測試）

For what values of x and y will the code below print true?  Try out different values of x and y to check your answer.
```java
public class Test1
{
   public static void main(String[] args)
   {
     int x = 2;
     int y = 3;
     System.out.println(!(x < 3 && y > 2));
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
     public void testChangedCode() {
         String origCode = "public class Test1 {public static void main(String[] args) { int x = 2; int y = 3; System.out.println(!(x < 3 && y > 2)); } }";

         boolean changed = codeChanged(origCode);
         assertTrue(changed);
     }
 }
```

</details>

 **Check your understanding**

**❓ 選擇題 `q3_6_1`**

What is printed when the following code executes and x equals 4 and y equals 3?

```java
int x = 4, y = 3;
if (!(x < 3 || y > 2))
{
   System.out.println("first case");
}
else
{
   System.out.println("second case");
}
```

- 　 (a) first case  — *This will be printed if x is greater or equal to 3 and y is less than or equal to 2.  The first part is true but the second is false.  Since the statements are joined by an and the complex expression is false.*
- ✔ (b) second case   — *This will be printed if x is less than 3 or y is greater than 2.  In this case the first will be false, but the second true so since the statements are joined with an or the complex expression is true.*

**❓ 選擇題 `q3_6_2`**

What is printed when the following code executes and x equals 4 and y equals 3?

```java
int x = 4, y = 3;
if (!(x < 3 && y > 2))
{
   System.out.println("first case");
}
else
{
   System.out.println("second case");
}
```

- ✔ (a) first case  — *This will be printed if x is greater than or equal to 3 or y is less than or equal to 2.  In this case x is greater than 3 so the first condition is true.*
- 　 (b) second case   — *This will be printed if x is less than 3 and y is greater than 2.  *

###  Programming Challenge : Truth Tables

Explore the following problems. You may use this worksheet to complete your truth tables. Assume that x is an integer value, for example -1, 0, or 1.

1. Complete a truth table for the boolean expression: !(x == 0 || x >= 1). Is this the set of positive or negative numbers?  Is the expression true when x is positive? Or is it true when x is negative? You can try out the values when x is 1 or -1 or 0. Note that 0 is not positive or negative. You can try running the code below to check your answer.

2. Complete a truth table for the boolean expression: !(x == 0) && !(x >= 1). Is this the set of positive or negative numbers?

3. Complete a truth table for the boolean expression: (x != 0) && (x < 1). Is this the set of positive or negative numbers?

4. Are the 3 boolean expressions equivalent? Why or why not?

5. Test your answers using the active code window below.

**▶ ActiveCode `code3_6_2`**（Programming Challenge，有自動測試）

Are these 3 boolean expressions equivalent? 1. !(x == 0 || x >= 1) , 2. !(x == 0) && !(x >= 1) , 3. (x != 0) && (x < 1)
```java
public class EquivalentExpressions
{
   public static void main(String[] args)
   {
      int x = -1; // try with x = -1, x = 0, and x = 1
      System.out.println(!(x == 0 || x >= 1));
      // add print statements for expressions in #2 and #3
      // to see if they are equivalent when x = -1, 0, and 1.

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
   public void testAddedCode0(){
     boolean output2 = checkCodeContains("!(x == 0 || x >= 1)");
     assertTrue(output2);
   }

   @Test
   public void testAddedCode1(){
     boolean output2 = checkCodeContains("(x != 0) && (x < 1)");
     assertTrue(output2);
   }

   @Test
   public void testAddedCode2(){
     boolean output3 = checkCodeContains("!(x == 0) && !(x >= 1)");
     assertTrue(output3);
   }
 }
```

</details>

**❓ 選擇題 `q3_6_3`**

Which of the following is the same as the code below?

```java
!(x > 2 && y < 4)
```

- 　 (a) (x < 2) || (y > 4)  — *The negation of x > 2 is x <= 2*
- 　 (b) (x < 2) && (y > 4)  — *Don't forget that the and is changed to an or*
- ✔ (c) (x <= 2) || (y >= 4)  — *The x > 2 becomes x <= 2, the y < 4 becomes y >= 4 and the and changes to or*
- 　 (d) (x <= 2) && (y >= 4)  — *Don't forget that the and is changed to an or*

**❓ 選擇題 `q3_6_4`**

Which of the following is the same as the code below?

```java
!(x == 2 && y > 4)
```

- 　 (a) (x != 2) || (y < 4)  — *The negation of y > 4 is y <= 4*
- 　 (b) (x != 2) && (y < 4)  — *Don't forget that the and is changed to an or*
- 　 (c) (x != 2) && (y <= 4)  — *Don't forget that the and is changed to an or*
- ✔ (d) (x != 2) || (y <= 4)  — *The and is changed to an or, the (x == 2) becomes (x != 2) and (y > 4) becomes (y <= 4)*

**❓ 選擇題 `q3_6_5`**

Which of the following is the same as the code below?

```java
!(x!=5 && y!=7)
```

- ✔ (a) (x == 5) || (y == 7)  — *The negation of && is || and the negation of != is ==*
- 　 (b) (x == 5) && (y == 7)  — *The negation of && is ||*
- 　 (c) (x != 5) || (y != 7)   — *The negation of x != 5 is x == 5.  The negation of y !=  7 is y == 7.*
- 　 (d) (x < 5) | (x > 5)  (y > 7) | (y < 7)  — *The negation of == is != which is the same as < or >.  The negation of != is ==.*

**❓ 選擇題 `q3_6_6`**

Which of the following is the same as the code below?

```java
!(x<= 5 && y > 7)
```

- 　 (a) (x > 5) && (y < 7)  — *The negation of && is || and the negation of y > 7 is y <= 7.*
- 　 (b) (x > 5) || (y < 7)  — *The negation of y > 7 is y <= 7.*
- 　 (c) (x > 5) && (y <= 7)  — *The negation of && is ||.*
- ✔ (d) (x > 5) || (y <= 7)  — *The negation of (x <= 5) is (x > 5).  The negation of && is ||.  The negation of (y > 7) is (y <= 7).*

**❓ 選擇題 `q3_6_7`**

 Which of the following best describes the value of the Boolean expression: a && !(b || a)

- 　 (a) The value is always true.  — *Try simplifying !(b ||a) or consider what happens if a and b are true.*
- ✔ (b) The value is always false.  — *Yes, a && !(b || a) = a && !b && !a. Since (a && !a) can never be true, the result will always be false.*
- 　 (c) The value is true when a has the value false, and is false otherwise.  — *Try the expression with a = false. Is the result true? *
- 　 (d) The value is true when b has the value false, and is false otherwise.  — *Try the expression with b = false with a = true and then try it with a = false. Is the result ever true?*
- 　 (e) The value is true when either a or b has the value true, and is false otherwise.  — *Try the expression with a = true. Is the result true?*

### Summary

- De Morgan’s Laws can be applied to Boolean expressions to create equivalent ones:

  - !(a && b) is equivalent to !a || !b
  - !(a || b) is equivalent to !a && !b

- A negated expression with a relational operator can be simplified by flipping the relational operator and removing the not.

  - !(c == d) is equivalent to (c != d)
  - !(c != d) is equivalent to (c == d)
  - !(c < d) is equivalent to (c >= d)
  - !(c > d) is equivalent to (c <= d)
  - !(c <= d) is equivalent to (c > d)
  - !(c >= d) is equivalent to (c < d)

- Truth tables can be used to prove that 2 Boolean expressions are identical.

- Equivalent Boolean expressions will evaluate to the same value in all cases.

---

<!-- source: Unit3-If-Statements/topic-3-7-comparing-objects.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-7-comparing-objects.html)

## Comparing Objects

Comparing objects is a little different than comparing primitive typed values like numbers. Objects can be very complex and have many attribute values or instance variables inside them. For example, the turtle objects have many instance variables like name, width, height, xPos, yPos, etc. When comparing two turtle objects, we need a specially written **equals** method to compare all of these values. In this lesson, we will take a look at String objects and how they are compared with == vs. the equals method.

### String Equality

The **equals** method for Strings compares two strings letter by letter. `s1.equals(s2)` is true if s1 and s2 have all the same characters in the same order. With Strings and other objects, you almost always use equals instead of == to check their equality.

When the operator `==` is used to compare object variables, it returns true when the two variables *refer to the same object*. These variables are called **object references** and **aliases** for the same object. With strings this happens when one string variable is set to another.

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/stringEquality.png)
*Figure 1: String aliases*

 **Coding Exercise**

**▶ ActiveCode `code3_7_1`**（課文內練習，有自動測試）

If you run the following, what will be printed?
```java
public class Test1
{
   public static void main(String[] args)
   {
     String s1 = new String("Hello");
     String s2 = new String("Bye");
     String s3 = s2;
     System.out.println(s3);
     System.out.println(s2 == s3);
     System.out.println(s2.equals(s3));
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
         String expect = "Bye\ntrue\ntrue\n";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

The code above will print `Bye` since s3 has been assigned to a copy of the value in s2 which is an object reference to the String object that has the characters "Bye" in it.
In addition, `s2 == s3` will be true since the two variables refer to the same object.  Also, `s2.equals(s3)` will also be true; again since the two variables refer to the same object, of course the characters will be the same.

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/stringRefExamplev2.png)
*Figure 2: Several String variables with references to objects of the String class. *

> **Note**
> Only use `==` with primitive types like int or to test if two strings (or objects) refer to the same object.  Use `equals`, not `==`, with strings which will check to see if they are equal  letter by letter.

The one common place to use == or != with objects is to compare them to **null** to see if they really exist. Sometimes short-circuit evaluation is used to avoid an error if the object doesn't exist. Remember that **short-circuit evaluation** is used with && in Java meaning that if the first part of the if condition is false, it doesn't even have to check the second condition and it knows the whole && test is false.

 **Coding Exercise**

**▶ ActiveCode `code3_7_2`**（課文內練習，有自動測試）

Try the following code to see a NullPointer error. Since s is null, indexOf throws an NullPointer error for s. Comment out the first if statement and run the program again. The second if statement avoids the error with shortcircuit evaluation. Because s != null is false, the rest of the boolean expression is not evaluated. Now, change s to set it to "apple" instead of null in the first line and run the code again to see that the if statements can print out that "apple contains an a".
```java
public class NullTest
{
   public static void main(String[] args)
   {
     String s = null;
     if (s.indexOf("a") >= 0)
     {
         System.out.println(s + " contains an a");
     }
     if (s != null && s.indexOf("a") >= 0)
     {
         System.out.println(s + " contains an a");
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
     public void testChangedCode() {
         String origCode = "public class NullTest { public static void main(String[] args) { String s = null; if (s.indexOf(\"a\") >= 0) {  System.out.println(s + \" contains an a\"); } if (s != null && s.indexOf(\"a\") >= 0) { System.out.println(s + \" contains an a\"); } } }";

         boolean changed = codeChanged(origCode);
         assertTrue(changed);
     }
 }
```

</details>

### Using new with Strings

If you use the `new` keyword to create a string, it will always create a new string object. So, even if we create two string objects with new that contain all the same characters in the same order, they will not refer to the same object.

**▶ ActiveCode `code3_7_3`**（課文內練習，有自動測試）

What will the following print?
```java
public class Test2
{
   public static void main(String[] args)
   {
     String s1 = new String("Hello");
     String s2 = new String("Hello");
     System.out.println(s1 == s2);
     System.out.println(s1.equals(s2));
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
         String expect = "false\ntrue\n";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
 }
```

</details>

Since we used the `new` keyword, two different String objects will be created that each have the characters `Hello` in them.  So `s1 == s2` will be false since they don't refer to the same object, but `s1.equals(s2)` is true since the two different objects contain the same characters in the same order.

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/twoStringRefsv2.png)
*Figure 3: Two strings that are equal with equals but not with ==.*

Note that you can also create Strings using string literals instead of new.
String literals behave a little differently because they are re-used if they
already exist instead of creating a new object.

 **Check your understanding**

**❓ 選擇題 `q3_7_1`**

Which of the following is true after the code executes?

```java
String s1 = new String("hi");
String s2 = new String("bye");
String s3 = new String("hi");
s2 = s1;
```

- 　 (a) s1 == s2 && s1 == s3  — *Do s1 and s3 refer to the same object?*
- ✔ (b) s1 == s2 && s1.equals(s3)  — *Yes s2 was set to refer to the same object as s1 and s1 and s3 have the same characters.*
- 　 (c) s1 != s2 && s1.equals(s3)  — *Did you miss that s2 was set to refer to the same object as s1?*

**❓ 選擇題 `q3_7_2`**

Which of the following is true after the code executes?

```java
String s1 = new String("hi");
String s2 = new String("bye");
String s3 = new String("hi");
```

- 　 (a) s1 == s2 && s1 == s3  — *Do s1 and s2 refer to the same object?*
- 　 (b) s2.equals(s3) && s1.equals(s3)  — *Does s2 have the same characters as s1 or s3?*
- ✔ (c) s1 != s3 && s1.equals(s3)  — *s1 and s3 refer to different string objects but they  contain the same characters "hi" in the same order.   *

**❓ 選擇題 `q3_7_3`**

Which of the following is true after the code executes?

```java
String s1 = new String("hi");
String s2 = new String("bye");
String s3 = new String("hi");
```

- 　 (a) s1 == s3 && s1.equals(s3)  — *Since s3 uses the new operator it will not refer to the same object as s1.  *
- 　 (b) s2.equals(s3) && s1.equals(s3)  — *Do s2 and s3 have the same characters in the same order?*
- ✔ (c) !(s1 == s2) && !(s1 == s3)  — *All of the variables refer to different objects.  But, s1.equals(s3) would be true since they have the same characters in the same order.*

###  Programming Challenge : Tracing Code

What will the following code print out? Trace through the code by drawing diagrams of what is going on in memory like the figures above, and then show the values of s1, s2, s3, s4 and the output after each line of code. Remember that you can use trace tables to track the values of variables as they change throughout a program. To trace through code, write down a variable in each column in a table and keep track of its value throughout the program as you go through it line by line.

```java
String s1 = null;
String s2 = new String("hi");
String s3 = new String("hi");
String s4 = new String("bye");
if (s1 == null)
    s1 = s2;
if (s1 == s2)
   System.out.println("s1 and s2 refer to the same object");
if (s2 == s3)
   System.out.println("s2 and s3 refer to the same object");
if (s3 == s4)
   System.out.println("s3 and s4 refer to the same object");
if (s1.equals(s2) && s2.equals(s3))
    System.out.println("s1, s2, s3 are equal");
```

**✏️ 簡答題 `challenge3-7-tracingStrings`**
Write your tracing table here that keeps track of s1, s2, s3, s4 and the output.

### Summary

- Often classes have their own **equals** method, which can be used to determine whether two objects of the class are equivalent.

- Two object references are considered **aliases** when they both reference the same object.

- Object reference values can be compared, using == and !=, to identify aliases.

- A reference value can be compared with null, using == or !=,  to determine if the reference actually references an object.

---

<!-- source: Unit3-If-Statements/topic-3-8-summary.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-8-summary.html)

## Unit 3 - Summary

In this chapter you learned about **conditionals**.  **Conditionals** are used to execute code when a Boolean expression is true or false.  A Boolean expression is one that is either true or false like `x > 0`.

### Vocabulary Practice

**✏️ 配對題 `q3_8_1`**
Drag the definition from the left and drop it on the correct concept on the right.  Click the "Check Me" button to see if you are correct
- joins two conditions and it will only be true if both of the conditions are true ↔ logical and
- used to execute code only when a Boolean condition is true ↔ conditional
- an expression that is either true or false ↔ Boolean expression
- a conditional with two or more conditions joined together with logical ands or ors ↔ complex conditional

**✏️ 配對題 `q3_8_2`**
Drag the definition from the left and drop it on the correct method on the right.  Click the "Check Me" button to see if you are correct.
- used to execute code when one of two conditions is true ↔ logical or
- one or more statements enclosed in a open curly brace and a close curly brace ↔ blocks of statements
- used to start a conditional and execute code if a condition is true ↔ if
- used to distribute a negation on a complex conditional ↔ DeMorgan's Laws

### Concept Summary

- **Block of statements** - One or more statements enclosed in an open curly brace '{' and a closing curly brace '}'.
- **Boolean expression** - A mathematical or logical expression that is either true or false.
- **complex conditional** - A Boolean expression with two or more conditions joined by a logical and '&&' or a logical or '||'.
- **conditional** - Used to execute code only if a Boolean expression is true.
- **DeMorgan's Laws** - Rules about how to distribute a negation on a complex conditional.
- **logical and** - Used to only execute the following statement or block of statements if both conditions are true
- **logical or** - Used to execute the following statement or block of statements if one of the conditions are true
- **negation** - turns a true statement false and a false statement true
- **short circuit evaluation** - The type of evaluation used for logical and '&&' and logical or '||' expressions.  If the first condition is false in a complex conditional with a logical and the second condition won't be evaluated.  If the first condition is true is a complex conditional with a logical or the second condition won't be evaluated.

### Java Keyword Summary

- **if (Boolean expression)** - used to start a conditional statement.  This is followed by a statement or a block of statements that will be executed if the Boolean expression is true.
- **else** - used to execute a statement or block of statements if the Boolean expression on the if part was false.
- **else if (Boolean expression)** - used to have 3 or more possible outcomes such as if x is equal, x is greater than, or x is less than some value.  It will only execute if the condition in the 'if' was false and the condition in the else if is true.

For more practice, see this Quizlet.

### Common Mistakes

-  Using = instead of == in `if`'s. Remember that = is used to assign values and == is used to test. Ifs always use ==.

- Putting a ; at the end of `if (test);`. Remember that the if statement ends after `if (test) statement;` or use curly brackets `if (test) { statements; }`.

-  Using two `if`'s one after the other instead of an `if` and `else`.

-  Trouble with complex conditionals which are two or more Boolean expressions joined by `&&` or `||`.

- Not understanding that `||` is an inclusive-or where one or *both* conditions must be true.

-  Trouble with understanding or applying negation (`!`).  See the section on DeMorgan's Laws.

-  Not understanding short circuit evaluation which is that if evaluation of the first Boolean expression is enough to determine the truth of a complex conditional the second expression will not be evaluated.

---

<!-- source: Unit3-If-Statements/topic-3-9-practice-mixed-code.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-9-practice-mixed-code.html)

## Mixed Up Code Practice

Try to solve each of the following. Click the *Check* button to check each solution.
You will be told if your solution is too short, has a block in the wrong order,
or you are using the wrong block.  Some of the problems have an extra block or
two that aren't needed in the correct solution.

**🧩 Mixed Up（Parsons）`q3_9_1`**

The following program segment should print if your guess is too low, correct, or too high  But, the blocks have been mixed up.  Drag the blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
int guess = 10;
int answer = 5;
if (guess < answer)
{
    System.out.println("Your guess is too low");
}
else if (guess == answer)
{
    System.out.println("You are right!");
}
else
{
     System.out.println("Your guess is too high");
}
```

**🧩 Mixed Up（Parsons）`q3_9_2`**

The following program segment should print
either "You can go out" if you don't have any homework and have cleaned and
otherwise should print "You can not go out". But the blocks have been mixed up and includes **one extra block** that is not needed in a correct solution.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        boolean homeworkLeft = false;
        boolean cleaned = true;
        if (!homeworkLeft && cleaned)
// ✗ 干擾方塊：if (homeworkLeft && cleaned)
            System.out.println("You can go out");
        else
            System.out.println("You can not go out");
    }
}
```

**🧩 Mixed Up（Parsons）`q3_9_3`**

The main method in the following class should print if x is in the range of 1 to 10 (inclusive) or not. But, the blocks have been mixed up and includes **an extra block** that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        int x = 3;
        if (x >= 1 && x <= 10)
// ✗ 干擾方塊：if (x >= 1 || x <= 10)
            System.out.println("1 <= x <= 10");
        else
            System.out.println("x is not in range");
    }
}
```

**🧩 Mixed Up（Parsons）`q3_9_4`**

The main method in the following class should print out if a string has the word "ringing" in it or not. But, the blocks have been mixed up and includes **an extra block** that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
       String message = "Is that the phone ringing?";
       if (message.indexOf("ringing") >= 0)
// ✗ 干擾方塊：if (message.indexof("ringing") >= 0)
           System.out.println("Answer the phone!");
       else
           System.out.println("I don't hear anything.");
    }
}
```

**🧩 Mixed Up（Parsons）`q3_9_5`**

The main method in the following class should print if your favorite food is junk food (pizza or wings) or not. But, the blocks have been mixed up and includes **an extra block** that is not needed in a correct solution.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        String favFood = "kale";
        boolean favPizza = favFood.equals("pizza");
        boolean favWings = favFood.equals("wings");
        if (favPizza || favWings)
// ✗ 干擾方塊：if (favPizza && favWings)
            System.out.println("Your fav is junk food");
        else
            System.out.println("Your fav is not junk");
    }
}
```

**🧩 Mixed Up（Parsons）`q3_9_6`**

The main method in the following class should print your fine if you are speeding.  If you are going over 65 but less than 75 the fine is 50.  If you are going at least 75 and less than 85 the fine is 100.  Over that the fine is 200.   But, the blocks have been mixed up and includes **two extra blocks** that aren't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        int speed = 90;
        if (speed > 65 && speed < 75)
// ✗ 干擾方塊：if (speed > 65 || speed < 75)
            System.out.println("50");
        else if (speed >= 75 && speed < 85)
// ✗ 干擾方塊：else if (speed >= 75 || speed < 85)
            System.out.println("100");
        else
            System.out.println("200");
    }
}
```

**🧩 Mixed Up（Parsons）`q3_9_7`**

The main method in the following class should print the alarm time.  If it is a weekday you should get up at 7:00am and if not get up at 10:00am. But, the blocks have been mixed up.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        boolean weekend = false;
        if (!weekend)
            System.out.println("7:00am");
        else
            System.out.println("10:00am");
    }
}
```

**🧩 Mixed Up（Parsons）`q3_9_8`**

The main method in the following class should print if you can text now.  You can text if you are not driving and not eating. But, the blocks have been mixed up and includes **an extra block** that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        boolean driving = true;
        boolean eating = false;
        if (!driving && !eating)
// ✗ 干擾方塊：if (!driving || !eating)
            System.out.println("Can text now");
        else
            System.out.println("Can't text now");
    }
}
```

**🧩 Mixed Up（Parsons）`q3_9_9`**

The main method in the following class should print if your name starts with a vowel or not. But, the blocks have been mixed up.  Drag the blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        String name = "Julian";
        String firstLetter = name.substring(0,1);
        String lowerFirst = firstLetter.toLowerCase();
        boolean aF = lowerFirst.equals("a");
        boolean eF = lowerFirst.equals("e");
        boolean iF = lowerFirst.equals("i");
        boolean oF = lowerFirst.equals("o");
        boolean uF = lowerFirst.equals("u");
        if (aF || eF || iF || oF || uF)
            System.out.println("Starts with a vowel");
        else
            System.out.println("Starts with a consonant");
    }
}
```

**🧩 Mixed Up（Parsons）`q3_9_10`**

The main method in the following class should print your grade for score. But, the blocks have been mixed up.  Drag the needed blocks from the left and put them in the correct order on the right.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        int score = 73;
        if (score >= 90)
            System.out.println("A");
        else if (score >= 80)
            System.out.println("B");
        else if (score >= 70)
            System.out.println("C");
        else if (score >= 60)
            System.out.println("D");
        else
            System.out.println("E");
    }
}
```

---

<!-- source: Unit3-If-Statements/topic-3-10-practice-coding.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-10-practice-coding.html)

## Coding Practice

**【Tab：Question】**

**▶ ActiveCode `ch5Ex1q`**（Coding Practice，有自動測試）

The following code should print `x is greater than 0`.  However, the code has errors.  Fix the code so that it compiles and runs correctly.
Run the program several times with different values of x to test both if and else branches.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int x = 3;
        if (x > 0
            System.out.println("x is greater than 0")
        else
            System.out.println(x is less than or equal 0");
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
    public void testIf() throws IOException
    {
      String target = "if (x > 0)";
      boolean passed = checkCodeContains("if boolean expression nested within pair of parentheses", target);
      assertTrue(passed);
    }
  }
```

</details>

**【Tab：Answer】**
Line 6 is missing a final `)`.  Line 7 is missing a semicolon at the end.  Line 9 is missing the starting `"`.

**▶ ActiveCode `ch5Ex1a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int x = 3;
        if (x > 0)
            System.out.println("x is greater than 0");
        else
            System.out.println("x is less than or equal 0");
    }
}
```

**▶ ActiveCode `ch5Ex2qb`**（Coding Practice，有自動測試）

The following code should generate a random number and print if it is evenly divisible by 2.  However, the code has an error and always prints "Your number is even", even if the random number is odd.
Fix the code so that it only prints the message when the number is even.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int num = (int) (Math.random() * 10);
        System.out.println(num);
        if (num % 2 == 0) ;
        {
            System.out.println("Your number is even");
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
    public void testIf() throws IOException
    {
      String target = "if (num % 2 == 0) ;";
      boolean passed = checkCodeNotContains("remove semicolon after boolean condition in if statement", target);
      assertTrue(passed);
    }
  }
```

</details>

**▶ ActiveCode `ch5Ex2q`**（Coding Practice，有自動測試）

The following code should check your guess against the answer and print that it is too low, correct, or too high.  However, the code has errors.  Fix the code so that it compiles and runs correctly.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int guess = 7;
        int answer = 9;
        if guess < answer)
            System.out.println("Your guess is too low);
        else if (guess = answer)
            System.out.println("You are right!");
        else
            System.println("Your guess is too high");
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
          String expect = "Your guess is too low\n";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Line 7 is missing the starting `(`.  Line 8 is missing the closing `"`.  Line 9 should be `==` rather than `=` to test for equality.  Line 12 should be `System.out.println`.

**▶ ActiveCode `ch5Ex2a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int guess = 7;
        int answer = 9;
        if (guess < answer)
            System.out.println("Your guess is too low");
        else if (guess == answer)
            System.out.println("You are right!");
        else
            System.out.println("Your guess is too high");
    }
}
```

**▶ ActiveCode `ch5Ex3q`**（Coding Practice，有自動測試）

The following code should print "You can go out" if you have done your homework and cleaned your room. However, the code has errors.  Fix the code so that it compiles and runs correctly.
```java
public class Test1
{
    public static void main(String[] args)
    {
        boolean doneHomework = True;
        boolean cleanedRoom = true;
        if (doneHomework && cleanedRoom)
             System.out.println("You cannot go out");
        else
            System.out.println("You can go out");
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
          String expect = "You can go out\n";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Line 5 should be `true` not `True`.  Lines 10 and 8 should be swapped.

**▶ ActiveCode `ch5Ex3a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        boolean doneHomework = true;
        boolean cleanedRoom = true;
        if (doneHomework && cleanedRoom)
            System.out.println("You can go out");
        else
            System.out.println("You cannot go out");
    }
}
```

**▶ ActiveCode `ch5Ex4q`**（Coding Practice，有自動測試）

The following code should print if x is in the range of 0 to 10 (including 0 and 10). However, the code has errors.  Fix the errors so that the code runs as intended.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int x = 0
        if (x > 0 && x <= 10)
            System.out.println("x is between 0 and 10 inclusive");
        otherwise
            System.out.println("x is either less than 0 or greater than 10");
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
          String expect = "x is between 0 and 10 inclusive\n";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Line 5 is missing an end  `;`.  Line 6 should be `x >= 0`.  Line 8 should be `else` instead of `otherwise`.

**▶ ActiveCode `ch5Ex4a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int x = 3;
        if (x >= 0 && x <= 10)
            System.out.println("x is between 0 and 10 inclusive");
        else
            System.out.println("x is either less than 0 or greater than 10");
    }
}
```

**▶ ActiveCode `ch5Ex5q`**（Coding Practice，有自動測試）

The following code should print if x is less than 0, equal to 0, or greater than 0.  Finish it to work correctly.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int x = -3;
        if (x > 0)
            System.out.println("x is less than 0");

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
        String expect = "x is less than 0";
        boolean passed = getResults(expect, output, "Expected output from main if x = -3");
        assertTrue(passed);
      }

      @Test
      public void testCheckCodeContains()
      {
          boolean outputLess = checkCodeContains("if (x < 0)");
          assertTrue(outputLess);
      }
      @Test
      public void testCheckCodeContains2()
      {
          String code = getCode();
          boolean ifGreater = code.contains("if (x > 0)");
          boolean ifEqual = code.contains("if (x == 0)");
          boolean passed = getResults("Test if x greater than 0 or test if x is equal to 0", "Greater than: " + ifGreater + ", Equal to: " + ifEqual, "Test if x greater than 0 or if x equal to 0", ifGreater || ifEqual );
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
One way to solve this is to add an `else if` and then print out if x is equal to 0 and an `else` to print that x is greater than 0 as shown below.

**▶ ActiveCode `ch5Ex5a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int x = -3;
        if (x < 0)
            System.out.println("x is less than 0");
        else if (x == 0)
            System.out.println("x is equal to 0");
        else
            System.out.println("x is greater than 0");

    }

}
```

**▶ ActiveCode `ch5Ex6q`**（Coding Practice，有自動測試）

Finish the code below so that it prints `You can go out` if you have a ride or if you can walk and otherwise prints `You can't go out`.  Use a logical or to create a complex conditional.
```java
public class Test1
{
    public static void main(String[] args)
    {
        boolean canWalk = true;
        boolean haveRide = false;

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
      public void testCheckCodeContains()
      {
          boolean output1 = checkCodeContains("print statement You can go out", "System.out.println(\"You can go out\")");
          assertTrue(output1);
      }

      @Test
      public void testCheckCodeContains2()
      {
          boolean output2 = checkCodeContains("print statement You can't go out", "System.out.println(\"You can't go out\")");
          assertTrue(output2);
      }

      @Test
      public void testCheckCodeContains3()
      {
          boolean output3 = checkCodeContains("or", "||");
          assertTrue(output3);
      }

        @Test
      public void testChangedCode() {
          String origCode = "public class Test1 { public static void main(String[] args) { boolean canWalk = true; boolean haveRide = false; } }";

          boolean changed = codeChanged(origCode);

          assertTrue(changed);

      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Add an `if` statement and use a logical or (`||`) to join the conditions and print the one message.  Also add an `else` statement and print the other message.

**▶ ActiveCode `ch5Ex6a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        boolean canWalk = true;
        boolean haveRide = false;
        if (canWalk || haveRide)
            System.out.println("You can go out");
        else
            System.out.println("You can't go out");
    }
}
```

**▶ ActiveCode `ch5Ex7q`**（Coding Practice，有自動測試）

Finish the code below to print you can go out if you don't have homework and you have done the dishes.
```java
public class Test1
{
    public static void main(String[] args)
    {
        boolean haveHomework = false;
        boolean didDishes = true;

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
      public void testCheckCodeContains()
      {
          boolean output1 = checkCodeContains("print statement You can go out", "System.out.println(\"You can go out\")");
          assertTrue(output1);
      }

      @Test
      public void testCheckCodeContains2()
      {
          boolean output2 = checkCodeContains("and", "&&");
          assertTrue(output2);
      }

      @Test
      public void testCheckCodeContains3()
      {
          boolean output2 = checkCodeContains("not", "!");
          assertTrue(output2);
      }

       @Test
      public void testChangedCode() {
          String origCode = "public class Test1 { public static void main(String[] args) { boolean haveHomework = false; boolean didDishes = true; } }";
          boolean changed = codeChanged(origCode);
          assertTrue(changed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Add a conditional with a negation `!` for haveHomework and a logical and to create a complex conditional.

**▶ ActiveCode `ch5Ex7a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        boolean haveHomework = false;
        boolean didDishes = true;
        if (!haveHomework && didDishes)
            System.out.println("You can go out");
        else
            System.out.println("You can't go out");

    }
}
```

**▶ ActiveCode `ch5Ex8q`**（Coding Practice，有自動測試）

Finish the following code so that it prints `You have a fever` if your temperature is above 100 and otherwise prints `You don't have a fever`.
```java
public class Test1
{
    public static void main(String[] args)
    {
        double temp = 103.5;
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
      public void testCheckCodeContains()
      {
          boolean output1 = checkCodeContains("print statement You have a fever", "System.out.println(\"You have a fever\")");
          assertTrue(output1);
      }

      @Test
      public void testCheckCodeContains2()
      {
          boolean output2 = checkCodeContains("print statement You don't have a fever", "System.out.println(\"You don't have a fever\")");
          assertTrue(output2);
      }

      @Test
      public void testCheckCodeContains3()
      {
          boolean output4 = checkCodeContains("if statement for temp greater than 100", "if (temp > 100)");
          assertTrue(output4);
      }

       @Test
      public void testChangedCode() {
          String origCode = "public class Test1 { public static void main(String[] args) { double temp = 103.5; } }";
          boolean changed = codeChanged(origCode);
          assertTrue(changed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Add a conditional and print the first message if the temp is above 100 and otherwise print the other message.

**▶ ActiveCode `ch5Ex8a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        double temp = 103.5;
        if (temp > 100)
            System.out.println("You have a fever");
        else
            System.out.println("You don't have a fever");
    }
}
```

**▶ ActiveCode `ch5Ex9q`**（Coding Practice，有自動測試）

Finish the code to print `It is freezing` if the temperature is below 30, `It is cold` if it is below 50, `It is nice out` if it is below 90, or `It is hot` using nested if else statements.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int temp = 100;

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
      public void testCountIfs()
      {
          String code = getCode();
          int num = countOccurences(code, "if");
          boolean passed = num >= 3;

          getResults("3+", "" + num, "Number of if statements", passed);
          assertTrue(passed);
      }

        @Test
      public void testCountElses()
      {
          String code = getCode();
          int num = countOccurences(code, "else");
          boolean passed = num >= 3;

          getResults("3+", "" + num, "Number of else statements", passed);
          assertTrue(passed);
      }

        @Test
      public void testCountPrints()
      {
          String code = getCode();
          int num = countOccurences(code, "System.out.print");
          boolean passed = num >= 4;

          getResults("4+", "" + num, "Number of print statements", passed);
          assertTrue(passed);
      }

      @Test
      public void testMain() throws IOException
      {
        String expect = "It is hot";
        String output = getMethodOutput("main");
        boolean passed = getResults(expect, output, "Prints It is hot if temp = 100");
        assertTrue(passed);
      }
       @Test
      public void testChangedCode() {
          String origCode = "public class Test1 { public static void main(String[] args) {  int temp = 100; } }";
          boolean changed = codeChanged(origCode);
          assertTrue(changed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Add a conditional with two `else if` statements and a final `else`.

**▶ ActiveCode `ch5Ex9a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        int temp = 100;
        if (temp < 30)
            System.out.println("It is freezing");
        else if (temp < 50)
            System.out.println("It is cold");
        else if (temp < 90)
            System.out.println("It is nice out");
        else
            System.out.println("It is hot");
    }
}
```

**▶ ActiveCode `ch5Ex10q`**（Coding Practice，有自動測試）

Finish the code below to print your grade based on your score.  The score is an A if you scored 92 or higher, a B if you scored 82 to 91, a C if you scored 72 to 81, a D if you scored a 62 to 71, or an E.
```java
public class Test1
{
    public static void main(String[] args)
    {
        double score = 67;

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
      public void testChangedCode() {
          String origCode = "public class Test1 { public static void main(String[] args) {        double score = 67; } }";

          boolean changed = codeChanged(origCode);

          assertTrue(changed);

      }

    @Test
      public void testCheckCodeContains()
      {

         boolean outputA = checkCodeContains("print statement - A", "System.out.println(\"A\")");
         assertTrue(outputA);

      }

      @Test
      public void testCheckCodeContains2()
      {
        boolean outputB = checkCodeContains("print statement - B", "System.out.println(\"B\")");
        assertTrue(outputB);
      }

      @Test
      public void testCheckCodeContains3()
      {
        boolean outputC = checkCodeContains("print statement - C", "System.out.println(\"C\")");
        assertTrue(outputC);
      }

      @Test
      public void testCheckCodeContains4()
      {
        boolean outputD = checkCodeContains("print statement - D", "System.out.println(\"D\")");
        assertTrue(outputD);
      }

      @Test
      public void testCheckCodeContains5()
      {
        boolean outputE = checkCodeContains("print statement - E", "System.out.println(\"E\")");
        assertTrue(outputE);
      }

      @Test
      public void testCheckCodeContains6(){
        boolean output = checkCodeContains("if you scored 92 or higher", "if (score >= 92)");
        assertTrue(output);
      }

      @Test
      public void testCheckCodeContains7(){
        boolean output = checkCodeContains("else if you scored 82 or higher", "else if (score >= 82)");
        assertTrue(output);
      }

      @Test
      public void testCheckCodeContains8(){
        boolean output = checkCodeContains("else if you scored 72 or higher", "else if (score >= 72)");
        assertTrue(output);
      }

      @Test
      public void testCheckCodeContains9(){
        boolean output = checkCodeContains("else if you scored 62 or higher", "else if (score >= 62)");
        assertTrue(output);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Add a conditional with three `else if` statements and a final `else`.

**▶ ActiveCode `ch5Ex10a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        double score = 67;
        if (score >= 92)
            System.out.println("A");
        else if (score >= 82)
            System.out.println("B");
        else if (score >= 72)
            System.out.println("C");
        else if (score >= 62)
            System.out.println("D");
        else
            System.out.println("E");

    }
}
```

For more practice with conditionals, and especially complex conditionals, go to http://codingbat.com/java/Logic-1 and http://codingbat.com/java/Logic-2

In particular we recommend solving the following problems

* http://codingbat.com/prob/p118290
* http://codingbat.com/prob/p183071
* http://codingbat.com/prob/p110973
* http://codingbat.com/prob/p103360
* http://codingbat.com/prob/p169213
* http://codingbat.com/prob/p178728
* http://codingbat.com/prob/p115233

---

<!-- source: Unit3-If-Statements/Exercises.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Exercises.html)

## Multiple Choice Exercises

### Easier Multiple Choice Questions

**❓ 選擇題 `q3_11_1`**

What does the following code print when x has been set to 187?

```java
if (x < 0)
{
   System.out.println("x is negative");
}
else if (x == 0)
{
    System.out.println("x is zero");
}
else
{
    System.out.println("x is positive");
}
```

- 　 (a) x is negative  — *This will only print if x has been set to a number less than zero. Has it? *
- 　 (b) x is zero  — *This will only print if x has been set to 0.  Has it?*
- ✔ (c) x is positive  — *The first condition is false and x is not equal to zero so the else will execute.  *

**❓ 選擇題 `q3_11_2`**

What is printed when the following code executes and x equals 4 and y equals 3?

```java
if (!(x < 3 || y > 2))
   System.out.println("first case");
else
   System.out.println("second case");
```

- 　 (a) first case  — *This will print if x is greater than or equal 3 and y is less than or equal 2.  In this case x is greater than 3 so the first condition is true, but the second condition is false.*
- ✔ (b) second case   — *This will print if x is less than 3 or y is greater than 2.  *

**❓ 選擇題 `q3_11_3`**

What is the value of grade when the following code executes and score is 80?

```java
if (score >= 90) grade = "A";
if (score >= 80) grade = "B";
if (score >= 70) grade = "C";
if (score >= 60) grade = "D";
else grade = "E";
```

- 　 (a) A  — *Notice that each of the first 4 statements start with an if.  What will actually be printed?  Try it.  *
- 　 (b) B  — *Each of the first 4 if statements will execute.*
- 　 (c) C  — *Check this in DrJava.*
- ✔ (d) D  — *Each of the if statements will be executed. So grade will be set to B then C and finally D.  *
- 　 (e) E  — *This will only be true when score is less than 60.   *

**❓ 選擇題 `q3_11_4`**

What is printed when the following code executes and x has been set to zero and y is set to 3?

```java
if (x > 0 || (y / x) == 3)
   System.out.println("first case");
else
   System.out.println("second case");
```

- 　 (a) first case  — *This will print if either of the two conditions are true.  The first isn't true but the second will cause an error.*
- 　 (b) second case  — *This will print if both of the conditions are false.  But, an error will occur when testing the second condition.   *
- ✔ (c) You will get a error because you can't divide by zero.    — *The first condition will be false so the second one will be executed and lead to an error since you can't divide by zero.*

### Medium Multiple Choice Questions

**❓ 選擇題 `q3_11_5`**

Which of the following expressions is equivalent to !(c || d) ?

- ✔ (a) (!c) && (!d)  — *NOTing (negating) an OR expression is the same as the AND of the individual values NOTed (negated). See DeMorgans laws.*
- 　 (b) (c || d)  — *NOTing an OR expression does not result in the same values ORed.  *
- 　 (c) (c && d)  — *You do negate the OR to AND, but you also need to negate the values of c and d. *
- 　 (d) !(c && d)  — *This would be equivalent to (!c || !d)*
- 　 (e) (!c) || (!d)  — *This would be equivalent to !(c && d)*

**❓ 選擇題 `q3_11_6`**

Which of the following is equivalent to the code segment below?

```java
if (x > 2)
   x = x * 2;
if (x > 4)
   x = 0;
```

- 　 (a) x = 0;  — *If x was set to 1 then it would still equal 1.*
- 　 (b) if (x > 2) x *= 2;  — *What happens in the original when x is greater than 2?  *
- ✔ (c) if (x > 2) x = 0;  — *If x is greater than 2 it will be set to 0.  *
- 　 (d) if (x > 2) x = 0; else x *= 2;  — *In the original what happens if x is less than 2?  Does this give the same result?*

**❓ 選擇題 `q3_11_7`**

Which of the following is equivalent to the code segment below?

```java
if (x > 0)
   x = -x;
if (x < 0)
   x = 0;
```

- ✔ (a) x = 0;  — *No matter what x is set to originally, the code will reset it to 0.*
- 　 (b) if (x > 0) x = 0;  — *Even if x is < 0, the above code will set it to 0.*
- 　 (c) if (x < 0) x = 0;  — *Even if x is > than 0 originally, it will be set to 0 after the code executes.*
- 　 (d) if (x > 0) x = -x; else x = 0;  — *The first if statement will always cause the second to be executed unless x already equals 0, such that x will never equal -x.*
- 　 (e) if (x < 0) x = 0; else x = -1;  — *The first if statement will always cause the second to be executed unless x already equals 0, such that x will never equal -x.*

**❓ 選擇題 `q3_11_8`**

At a certain high school students receive letter grades based on the following scale: 93 or above is an A, 84 to 92 is a B, 75 to 83 is a C, and below 75 is an F. Which of the following code segments will assign the correct string to grade for a given integer score?

```java
I.   if (score >= 93)
        grade = "A";
     if (score >= 84 && score <=92)
        grade = "B";
     if (score >=75 && score <= 83)
        grade = "C";
     if (score < 75)
        grade = "F";

II.  if (score >= 93)
        grade = "A";
     if (score >= 84)
        grade = "B";
     if (score >=75)
        grade = "C";
     if (score < 75)
        grade = "F";

III. if (score >= 93)
        grade = "A";
     else if (score >= 84)
        grade = "B";
     else if (score >=75)
        grade = "C";
     else
        grade = "F";
```

- ✔ (a) I and III only  — *Choice I uses multiple if's with logical ands in the conditions to check that the numbers are in range. Choice II won't work since if you had a score of 94, it would first assign the grade to an "A" but then it would execute the next if and change the grade to a "B" and so on until the grade was set to a "C". Choice III uses ifs with else if to make sure that only one conditional is executed.*
- 　 (b) II only  — *Choice II won't work since if you had a score of 94 it would first assign the grade to an "A" but then it would execute the next if and change the grade to a "B" and so on until the grade was set to a "C". This could have been fixed by using else if instead of just if. *
- 　 (c) III only  — *III is one of the correct answers. However, choice I is also correct. Choice I uses multiple if's with logical ands in the conditions to check that the numbers are in range. Choice III uses ifs with else if to make sure that the only one conditional is executed.  *
- 　 (d) I and II only  — *Choice II won't work since if you had a score of 94 it would first assign the grade to an "A" but then it would execute the next if and change the grade to a "B" and so on until the grade was set to a "C". This could have been fixed by using else if instead of just if.*
- 　 (e) I, II, and III  — *Choice II won't work since if you had a score of 94 it would first assign the grade to an "A" but then it would execute the next if and change the grade to a "B" and so on until the grade was set to a "C". This could have been fixed by using else if instead of just if.*

### Hard Multiple Choice Questions

**❓ 選擇題 `q3_11_9`**

Assuming that x and y have been declared as valid integer values, which of the following is equivalent to this statement?

```java
(x > 15 && x < 18) || (x > 10 || y < 20)
```

- 　 (a) (x > 15 && x < 18) && (x > 10)  — *This can't be right as it's only checking the x variable, however the original statement can solely depend on the y variable in some cases.*
- 　 (b) (y < 20) || (x > 15 && x < 18)  — *There's a third condition on x that can affect the output of the statement which is not considered in this solution.*
- ✔ (c) ((x > 10) | (x > 15 && x < 18)) | (y < 20)  — *The commutative property allows the terms to be switched around, while maintaining the value. In this case, the || symbol is used with the commutative property and the statement included the && must stay together to follow the laws of logic.*
- 　 (d) (x < 10 && y > 20) && (x < 15 || x > 18)   — *This is the negation of the original statement, thus returning incorrect values.*

**❓ 選擇題 `q3_11_10`**

What would the following print?

```java
int x = 3;
int y = 2;
if (x > 2)
   x++;
if (y > 1)
   y++;
if (x > 2)
   System.out.print("first ");
if (y < 3)
   System.out.print("second ");
System.out.print("third");
```

- 　 (a) first  — *This will print, but so will something else.*
- 　 (b) first second  — *Are you sure about the "second"?  This only prints if y is less than 3, and while it was originally, it changes.*
- 　 (c) first second third  — *Are you sure about the "second"?  This only prints if y is less than 3, and while it was originally, it changes.*
- ✔ (d) first third   — *The first will print since x will be greater than 2 and the second won't print since y is equal to 3 and not less than it.  The third will always print.*
- 　 (e) third  — *This will print, but so will something else.*

**❓ 選擇題 `q3_11_11`**

What would the following print?

```java
int x = 3;
int y = 2;
if (y / x > 0)
   System.out.print("first ");
   System.out.print("second ");
```

- 　 (a) first   — *When you do integer division you get an integer result so y / x == 0 and is not greater than 0.   *
- ✔ (b) second  — *The first will not print because integer division will mean that y / x is 0.  The second will print since it is not in the body of the if (it would be if there were curly braces around it).  *
- 　 (c) first second   — *Do you see any curly braces?  Indention does not matter in Java. *
- 　 (d) Nothing will be printed  — *This would be true if there were curly braces around the two indented statements.  Indention does not matter in Java.  If you don't have curly braces then only the first statement following an if is executed if the condition is true.*

---

<!-- source: Unit3-If-Statements/topic-3-12-lesson-workspace.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-12-lesson-workspace.html)

## Lesson Workspace

**▶ ActiveCode `code3_12_1`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code3_12_2`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code3_12_3`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code3_12_4`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code3_12_5`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code3_12_6`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code3_12_7`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code3_12_8`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code3_12_9`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code3_12_10`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

---

<!-- source: Unit3-If-Statements/topic-3-13-more-practice-experiment.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-13-more-practice-experiment.html)

## More Practice (Experiment)

Thank you for taking part in this study! We are researchers who are trying to improve the teaching and learning of programming.

*If your teacher is asking you to do this experiment, please wait until your teacher instructs you to complete a section. Do not start it on your own.*

This study has four parts. It will take approximately 45 minutes in total to complete the study.
Please do the parts in order following your teacher's instruction, and answer questions to the best of your ability without any outside help, and please do not discuss with others. You can stop working on a problem after you worked on it for about five minutes without solving it.
If you have questions about this study please email Dr. Barbara Ericson at barbarer@umich.edu.

The four parts are:

* 0. Introduction to the problem types you will see in this study.

* 1.  Pre Test - Questions that measure your knowledge prior to doing the practice problems.

* 2.  Practice - Practice problems. You are going to be randomly assigned to one condition. After you open this page, please finish all problems in one session, otherwise you might lose your progress.

* 3.  Post Test - Post test problems that measure your knowledge after doing the practice problems.

We suggest you do all four parts in one class.
