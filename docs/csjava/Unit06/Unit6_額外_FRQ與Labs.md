# Unit6-Writing-Classes：額外頁面（側欄的 FRQ、Labs、練習考）

---

<!-- source: Unit6-Writing-Classes/APLine.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/APLine.html)

## Free Response Question - APLine

The following is a free response question from 2010.  It was question 2 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 2.**  An `APLine` is a line defined by the equation `ax + by + c = 0`,where `a` is not equal to zero, `b` is not equal to
zero, and `a`, `b`, and `c` are all integers. The slope of an `APLine` is defined to be the double value `-a / b` . A point (represented by integers `x` and `y`) is on an `APLine` if the equation of the `APLine` is satisfied when those `x` and `y` values are substituted into the equation. That is, a point represented by `x` and `y` is on the line if
`ax + by + c` is equal to 0. Examples of two `APLine` equations are shown in the following table.

![](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/apLineTable.png)

Assume that the following code segment appears in a class other than `APLine`. The code segment shows an example of using the `APLine` class to represent the two equations shown in the table.

```java
APLine line1 = new APLine(5, 4, -17);
double slope1 = line1.getSlope();        // slope1 is assigned -1.25
boolean onLine1 = line1.isOnLine(5, -2); // true because 5(5) + 4(-2) + (-17) = 0

APLine line2 = new APLine(-25, 40, 30);
double slope2 = line2.getSlope();        // slope2 is assigned 0.625
boolean onLine2 = line2.isOnLine(5, -2); // false because -25(5) + 40(-2) + 30 != 0
```

### Try and Solve It

Write the `APLine` class. Your implementation must include a constructor that has three integer parameters that represent `a`, `b`, and `c`, in that order.
You may assume that the values of the parameters representing `a` and `b` are not zero.
It must also include a method `getSlope` that calculates and returns the slope of the line, and a method `isOnLine` that returns `true` if the point represented by its two parameters (`x` and `y`, in that order) is on the `APLine` and returns `false` otherwise.
Your class must produce the indicated results when the main method below is run.
You may ignore any issues related to integer overflow.

**▶ ActiveCode `APLineFRQ`**（FRQ，有自動測試）

```java
// Declare the APLine class
{
 /** State variables. Any numeric type; object or primitive. */

 /** Constructor with 3 int parameters. */

 /** Determine the slope of this APLine. */

 /** Determine if coordinates represent a point on this APLine. */

 /** Test with this main method */
 public static void main(String[] args)
 {
     APLine line1 = new APLine(5, 4, -17);
     double slope1 = line1.getSlope(); // slope1 is assigned -1.25
     boolean onLine1 = line1.isOnLine(5, -2); // true because 5(5) + 4(-2) + (-17) = 0

     APLine line2 = new APLine(-25, 40, 30);
     double slope2 = line2.getSlope(); // slope2 is assigned 0.625
     boolean onLine2 = line2.isOnLine(5, -2); // false because -25(5) + 40(-2) + 30 != 0
     // Should print out true and false
     System.out.println(onLine1 + " " + onLine2);
  }
}
```

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 5.15 - FRQ - APLine
 import static org.junit.Assert.*;
 import org.junit.After;
 import org.junit.Before;
 import org.junit.Test;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests()
     {
         super("APLine");
         // This sets default values for when objects are instantiated
         Object[] values = new Object[]{3, 2, -6};
         setDefaultValues(values);
     }

     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = " true false";

         boolean passed = getResults(expect, output, "Running main");
         assertTrue(passed);
     }

     @Test
     public void testConstructor()
     {
         String output = checkConstructor(3);
         String expect = "pass";

         boolean passed = getResults(expect, output, "Checking constructor with 3 parameters");
         assertTrue(passed);
     }

     @Test
     public void testGetSlope() throws IOException
     {
         double output = Double.parseDouble(getMethodOutput("getSlope"));
         double expect = -1.5;

         boolean passed = getResults(expect, output, "Checking method getSlope()");
         assertTrue(passed);
     }

     @Test
     public void testIsOnLine1() throws IOException
     {
         Object[] args =  {2, 0};
         String output = getMethodOutput("isOnLine", args);
         String expect = "true";

         boolean passed = getResults(expect, output, "Checking method isOnLine(5, -2)");
         assertTrue(passed);
     }

     @Test
     public void testIsOnLine2() throws IOException
     {
         Object[] args =  {5, -2};
         String output = getMethodOutput("isOnLine", args);
         String expect = "false";

         boolean passed = getResults(expect, output, "Checking method isOnLine(5, -2)");
         assertTrue(passed);
     }

     @Test
     public void testPrivateVariables()
     {
         String expect = "3 Private";
         // Will produce a printout with number of private and public variables
         String output = testPrivateInstanceVariables();

         boolean passed = getResults("3 Private", output, "Checking Instance Variable(s)");

         assertTrue(passed);
     }
 }
```

</details>

---

<!-- source: Unit6-Writing-Classes/CBLabs.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/CBLabs.html)

## College Board Celebrity and Data Labs

The new AP CS A Labs released in 2019, the Celebrity Lab (Activity 1-3) and the Data Lab (Activity 1 and 2 but not 3), are for students to practice writing classes. The teacher guide and the code files are available in the AP Course Audit Portal. This page will eventually include tips to complete the labs.

---

<!-- source: Unit6-Writing-Classes/FRQstepTracker.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/FRQstepTracker.html)

## Free Response Question (FRQ) for Classes

As of 2019, the AP exam's second free response question (FRQ) is on classes, where students design and implement a described class.  This question involves creating a class with private instance variables and public methods. The College Board will provide a description of the class and the methods. This question does not involve more complex topics such as arrays.

To succeed on the FRQ Question 2 on Classes, you must know how to:

- Create a class using `public class Classname { }`

- Write a constructor with the same name as the class and no return type. This constructor will probably have a parameter that is assigned to an instance variable  and will need to assign default values to the other instance variables.

- Write public methods in the class that use the instance variables as well as parameters and return values. These methods will probably use if statements but not more complex coding. One of these methods will probably be an **accessor method** that returns an instance variable or a calculated value that is dependent on the instance variables, and one will probably be a **mutator method** that changes the value of an instance variable.

### 2019 StepTracker Class FRQ

The 2019 FRQ 2 for the class StepTracker is a good example of what to expect. It is available as question 2 on page 7 of https://apstudents.collegeboard.org/sites/default/files/2019-05/ap19-frq-computer-science-a.pdf , reproduced below.

Question 2.

This question involves the implementation of a fitness tracking system that is represented by the **StepTracker** class. A StepTracker object is created with a parameter that defines the minimum number of steps that must be taken for a day to be considered active. The StepTracker class provides a constructor and the following methods.

- **addDailySteps**, which accumulates information about steps, in readings taken once per day

- **activeDays**, which returns the number of active days

- **averageSteps**, which returns the average number of steps per day, calculated by dividing the total number of steps taken by the number of days tracked

The following table contains a sample code execution sequence and the corresponding results.

This question asks you to write the complete StepTracker class, including the constructor and any required instance variables and
methods. Your implementation must meet all specifications and conform to the example.

###  Determining the Instance Variables

Work in pairs or groups to read through the problem statement and determine the instance variables required for this class. During the exam, it helps to circle the words that are important and may describe the instance variables. Different groups may come up with different variables that will still work. Groups should report back and compare answers in class to determine the best variables before writing the class.

It may help to first identify the variables that are needed for the constructor and the accessor and mutator methods.

**✏️ 點選題 `steptracker_instance_variables`**：Select the phrases below which probably mention an instance variable. Note that some of these may be referring to the same variable or to local variables.
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
This question involves the implementation of :click-incorrect:a fitness tracking system that is represented by the **StepTracker** class.:endclick:

:click-incorrect:A StepTracker object:endclick: is created with a parameter that defines :click-correct:the minimum number of steps that must be taken for a day to be considered active. :endclick:

:click-incorrect:The StepTracker class:endclick: provides a constructor and the following methods.

    - addDailySteps, which accumulates :click-correct:information about steps:endclick:, in readings taken once per day.

    - activeDays, which returns :click-correct:the number of active days.:endclick:

    - averageSteps, which returns :click-correct:the average number of steps per day:endclick:, calculated by dividing :click-correct:the total number of steps taken:endclick: by :click-correct:the number of days tracked.:endclick:
```

**❓ 選擇題 `steptracker-constructor`**

Given the StepTracker class description above, which of these statements describes an instance variable that the StepTracker constructor should set using a parameter?

- ✔ (a) the minimum number of steps that must be taken for a day to be considered active  — *Yes, the problem definition describes this as a parameter to create a StepTracker object.*
- 　 (b) the number of active days  — *This is not described as a parameter to create an StepTracker object. *
- 　 (c) the average number of steps per day  — *This is not described as a parameter to create an StepTracker object.*
- 　 (d) the total number of steps taken  — *This is not described as a parameter to create an StepTracker object.*
- 　 (e) number of days tracked  — *This is not described as a parameter to create an StepTracker object.*

**❓ 選擇題 `steptracker-accessor`**

Which of the following methods is an accessor method that returns the value of an instance variable?

- 　 (a) StepTracker tr = new StepTracker(1000)  — *This is a call to the constructor. *
- 　 (b) tr.addDailysteps(1000);  — *No, addDailySteps(1000) probably adds the given steps to an instance variable as a mutator method.*
- ✔ (c) tr.activeDays();  — *Yes, activeDays() is an accessor method that returns the number of active days (a great instance variable!).*

**❓ 選擇題 `steptracker-mutator`**

Which of the following methods is a mutator method that changes the value of an instance variable?

- 　 (a) StepTracker tr = new StepTracker(1000)  — *No, this is a call to the constructor. *
- ✔ (b) tr.addDailysteps(1000);  — *Yes, addDailySteps(1000) is a mutator method that adds the steps given as a parameter to an instance variable that keeps track of the steps taken so far.*
- 　 (c) tr.activeDays();  — *No, activeDays() is an accessor method that returns the number of active days.*
- 　 (d) tr.averageSteps();  — *No, averageSteps() is a complex accessor method that calculates and returns the average number of steps from the instance variable.*

**✏️ 簡答題 `steptracker-variables`**
What are the instance variables (at least 4!) that you need for the StepTracker class? What are the data types for each instance variable?

### Writing the Class Header and Constructor

You will receive at least 1 point if you write the class header and a constructor that has the same name as the class and no return type. You will receive another point for creating **private** instance variables inside the class. Complete the class definition below with the class name, the instance variables you determined above, and the constructor. Remember that for this problem, a StepTracker object is created (with a constructor) with a parameter that defines the minimum number of steps that must be taken for a day to be considered active. The constructor will often have a parameter which it should assign to an instance variable. It should also assign default values to the other instance variables.

**▶ ActiveCode `stepTrackerCode1`**（FRQ）

Write the first draft of the class StepTracker below with the class name, the instance variables, and the constructor with a parameter for the minimum number of steps threshold for active days. Make sure it compiles.
```java
// Write class name here

{
   // write instance variable declarations here

   // write the constructor with a parameter here

   public static void main(String[] args)
   {
      StepTracker tr = new StepTracker(10000);
   }
}
```

Here is the rubric for the instance variables and the constructor for this problem. Did you receive all 3 points? In class, your teacher may have you grade each others' code.

![Rubric for instance variables and constructor](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/stepTrackerRubric1.png)
*Figure 1: Rubric for instance variables and constructor*

### Writing the Accessor Method activeDays

Each method in the FRQ is worth 1 - 3 points. The method header is usually worth 1 point and the code in the method body is usually worth another point or two depending on how complex it is.

This problem asks you to write a simple accessor method called **activeDays** which returns the number of active days (which should be an instance variable) for 1 point.

Remember that accessor methods usually look like the following:

```java
class ExampleClass
{
  //Instance variable declaration
  private typeOfVar varName;

  // Accessor method template
  public typeOfVar getVarName()
  {
     return varName;
  }
}
```

**❓ 選擇題 `steptracker-accessor-header`**

Which of the following is a good method header for the accessor method activeDays()?

- 　 (a) public void activeDays()  — *Accessor methods need a return type since they return the value of an instance variable or a value calculated from instance variables.*
- 　 (b) private void activeDays()  — *Accessor methods should not be private.*
- 　 (c) public int activeDays(int numSteps)  — *Accessor methods do not usually take parameters.*
- 　 (d) public void activeDays(int numSteps)  — *Accessor methods need a return type since they return the value of an instance variable or a value calculated from instance variables, and  they do not usually have a parameter.*
- ✔ (e) public int activeDays()  — *Correct, accessor methods are public, have a return type, and no parameter.  *

**▶ ActiveCode `stepTrackerCode2`**（FRQ）

Copy the code from your first draft of the class StepTracker above  with the instance variables and constructor. Write the accessor methods **activeDays** which returns the number of active days.
```java
public class StepTracker
{
   // copy the instance variable declarations here

   // copy the constructor with a parameter here

   // Write the accessor method activeDays() here
   // @return activeDays

   public static void main(String[] args)
   {
      StepTracker tr = new StepTracker(10000);
      System.out.println(tr.activeDays()); // returns 0. No data have been recorded yet.
   }
}
```

Here is the rubric for the accessor method activeDays() for this problem. The second column is small mistakes that will still earn the point but the third column is larger mistakes that will not earn the point. Did you receive the point for this method? In class, your teacher may have you grade each others' code.

![Rubric for acccessor methods](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/stepTrackerRubric3.png)
*Figure 2: Rubric for accessor method activeDays()*

### Writing the Mutator Method addDailySteps

This problem asks you to write a more complex mutator method called addDailySteps worth 3 points.

Remember that mutator methods often look like the following:

```java
class Example
{
    //Instance variable declaration
    private typeOfVar varName;

    // Mutator method template
    public void changeVarName(typeOfVar newValue)
    {
       // an instance variable is changed through = or an operator like +=, -=, ++, etc.
       varName = newValue;
    }
}
```

**❓ 選擇題 `steptracker-mutator-header`**

Which of the following is a good method header for the mutator method addDailySteps?

- 　 (a) public void addDailySteps()  — *Mutator methods take a parameter to change the value of an instance variable.*
- 　 (b) private void addDailySteps()  — *Mutator methods should not be private.*
- 　 (c) public int addDailySteps(int numSteps)  — *Mutator methods do not usually return a value.*
- ✔ (d) public void addDailySteps(int numSteps)  — *Correct, mutator methods are public with a void return type and take a parameter to change the value of an instance variable.*
- 　 (e) private int addDailySteps()  — *Mutator methods should not be private and should take a parameter to change the value of an instance variable.*

The code for this mutator method is a little more complex than the template above, because it needs to change more than 1 instance variable. Notice the comments in the sample code execution:

Consider each of your instance variables and whether this method should change them.

**❓ 選擇題 `steptracker-mutator-changes`**

Which of the following values does the mutator method addDailySteps need to change? (check all that apply)

- 　 (a) the minimum number of steps that must be taken for a day to be considered active  — *The minimum is set by the constructor.*
- ✔ (b) the number of active days  — *Yes, addDailySteps should determine whether the number of steps given in its parameter is an active day and if so, change this variable.*
- 　 (c) the average number of steps per day  — *This method does not have to calculate the average.*
- ✔ (d) the total number of steps taken  — *Yes, addDailySteps should add the number of steps taken that day in its parameter to the total.*
- ✔ (e) number of days tracked  — *Yes, addDailySteps is called each day and can change the variable for the number of days being tracked.*

**▶ ActiveCode `stepTrackerCode3`**（FRQ）

Copy the code from your draft of the class StepTracker above  with the class name, the instance variables, constructor, and accessory method. Write the mutator method **addDailySteps** which takes a parameter and adds it to the appropriate instance variable and changes other instance variables appropriately.
```java
public class StepTracker
{
   // copy the instance variable declarations here

   // copy the constructor with a parameter here

   // copy the accessor method activeDays() here.

   // Write the mutator method addDailySteps here.
   // @param number of steps taken that day

   public static void main(String[] args)
   {
      StepTracker tr = new StepTracker(10000);
      System.out.println(tr.activeDays()); // returns 0. No data have been recorded yet.
      tr.addDailySteps(9000); // This is too few steps for the day to be considered active.
      tr.addDailySteps(5000); // This is too few steps for the day to be considered active.
      System.out.println(tr.activeDays()); // returns 0.  No day had at least 10,000 steps.
      tr.addDailySteps(13000); // This represents an active day.
      System.out.println(tr.activeDays());  // returns 1. Of the three days for which step data were entered, one day had at least 10,000 steps.
   }
}
```

Here is the rubric for the mutator method for this problem. The second column is small mistakes that will still earn the point but the third column is larger mistakes that will not earn the point. Did you receive all the points? In class, your teacher may have you grade each others' code.

![Rubric for mutator method](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/stepTrackerRubric2.png)
*Figure 3: Rubric for mutator method*

### Writing the Accessor Method averageSteps

This problem asks you to write a more complex accessor method which uses the instance variables to calculate and return the **averageSteps** for 2 points. This method returns the average number of steps per day, calculated by dividing the total number of steps taken by the number of days tracked.

**❓ 選擇題 `steptracker-accessor-header2`**

Which of the following is a good method header for the accessor method averageSteps() which returns the average number of steps per day?

- 　 (a) public void averageSteps()  — *Accessor methods need a return type since they return the value of an instance variable or a value calculated from instance variables.*
- 　 (b) public int averageSteps()  — *When you compute an average using division, you usually end up with a double value, not int. *
- ✔ (c) public double averageSteps()  — *Correct, accessor methods are public, have a return type, and no parameter. In this case, returning an average requires a double return type.*
- 　 (d) public void averageSteps(int numSteps)  — *Accessor methods need a return type since they return the value of an instance variable or a value calculated from instance variables, and  they do not usually have a parameter.*
- 　 (e) public int averageSteps(int numSteps)  — *Accessor methods do not usually take parameters.*

The complex accessor method **averageSteps()** must calculate the average number of steps from your instance variables. Notice that the first time it is called in the sample code execution, it returns 0.0 since there are no steps recorded. This avoids a divide by 0 error.

**▶ ActiveCode `stepTrackerCode4`**（FRQ）

Copy the code from your draft of the class StepTracker above  with the instance variables, constructor, accessor and mutator methods. Write the accessor method **averageSteps** which returns the average number of steps per day, calculated by dividing the total number of steps taken by the number of days tracked.
```java
public class StepTracker
{
   // copy the instance variable declarations here

   // copy the constructor with a parameter here

   // copy the accessor method activeDays() here

   // copy the mutator method addDailySteps here.
   // @param number of steps taken that day

   //Write the accessor method averageSteps() here
   // @return average steps calculated by dividing the total number of steps taken by the number of days tracked (which should be instance variables).

   public static void main(String[] args)
   {
      StepTracker tr = new StepTracker(10000);
      System.out.println(tr.activeDays()); // returns 0. No data have been recorded yet.
      System.out.println(tr.averageSteps()); // returns 0.0. When no step data have been recorded, the averageSteps method returns 0.0.
      tr.addDailySteps(9000); // This is too few steps for the day to be considered active.
      tr.addDailySteps(5000); // This is too few steps for the day to be considered active.
      System.out.println(tr.activeDays()); // returns 0.  No day had at least 10,000 steps.
      System.out.println(tr.averageSteps()); // returns 7000.0 The average number of steps per day is (14000 / 2).
      tr.addDailySteps(13000); // This represents an active day.
      System.out.println(tr.activeDays());  // returns 1. Of the three days for which step data were entered, one day had at least 10,000 steps.
      System.out.println(tr.averageSteps()); // returns 9000.0. The average number of steps per day is (27000 / 3).
      tr.addDailySteps(23000); // This represents an active day.
      tr.addDailySteps(1111); // This is too few steps for the day to be considered active.
      System.out.println(tr.activeDays()); // returns 2. Of the five days for which step data were entered, two days had at least 10,000 steps.
      System.out.println(tr.averageSteps()); // returns 10222.2. The average number of steps per day is (51111 / 5).
   }
}
```

Here is the rubric for the averageSteps method for this problem.  Did you receive all the points? In class, your teacher may have you grade each others' code.

![Rubric for acccessor methods](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/stepTrackerRubric4.png)
*Figure 4: Rubric for averageSteps method*

---

<!-- source: Unit6-Writing-Classes/timeFRQ.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/timeFRQ.html)

## Free Response Question - Time

The following is part a of a free response question that has been studied at colleges and universities.

You will implement two unrelated methods for a `Time` class that keeps track of the time using a 24 hour clock.  Consider the code for the `Time` class provided below.

**Part a.**  Write the method `tick` which increases the number of seconds by one.  If the number of seconds is 60 it adds one to the number of minutes and resets seconds to 0.  If the number of minutes is 59 it adds one to the number of hours and resets the number of minutes to 0.  If the number of hours reaches 24 it should be reset to 0.

```java
/**
 * Objects of the Time class hold a time value for
 * a European‐style 24 hour clock.
 * The value consists of hours, minutes and seconds.
 * The range of the value is 00:00:00 (midnight)
 * to 23:59:59 (one second before midnight).
 */
public class Time
{
   // The values of the three parts of the time
   private int hours;
   private int minutes;
   private int seconds;

   /**
    * Creates a new Time object set to 00:00:00
    * Do not change this constructor.
    */
   public Time()
   {
      this.hours = 0;
      this.minutes = 0;
      this.seconds = 0;
   }
   /**
    * Constructor for objects of class Time.
    * Creates a new Time object set to h:m:s.
    * Assumes, without checking, that the parameter values are
    * within bounds.
    * For this task, you don't need to worry about invalid parameter values.
    * Do not change this constructor.
    */
   public Time(int h, int m, int s)
   {
      this.hours = h;
      this.minutes = m;
      this.seconds = s;
   }
   /**
    * Add one second to the current time.
    * When the seconds value reaches 60, it rolls over to zero.
    * When the seconds roll over to zero, the minutes advance.
    * So 00:00:59 rolls over to 00:01:00.
    * When the minutes reach 60, they roll over and the hours advance.
    * So 00:59:59 rolls over to 01:00:00.
    * When the hours reach 24, they roll over to zero.
    * So 23:59:59 rolls over to 00:00:00.
    */
   public void tick()
   {
      // Part a: complete the tick() method
   }
   /**
    * Add an offset to this Time.
    * Rolls over the hours, minutes and seconds fields when needed.
    */
   public void add(Time offset)
   {
        // Part b: complete the add method
   }
   public String toString()
   {
      return pad(hours) + ":" + pad(minutes) + ":" + pad(seconds);
   }
   /**
    * Returns a string representing the argument value, adding a leading
    * "0" if needed to make it at least two digits long.
    * Do not change this.
    */
   private String pad(int value)
   {
      String sign = "";
      if (value < 0)
      {
         sign = "‐";
         value = ‐value;
       }
       if (value < 10) {
          return sign + "0" + value;
       } else {
          return sign + value;
       }
    }
 }
```

**How to solve this problem**

The first thing to do is try to solve the examples by hand.  The question tells us that when the value of minutes is 0, and seconds is 59 the method tick should result in minutes = 1 and seconds = 0.  When the value of minutes is 59 and the value of seconds is also 59 and the method tick is called the number of hours should increase and the minutes reset to 0. If the number of hours reaches 24 it should be reset to 0.

Use conditionals (if statements) to check for each of these conditions and take the appropriate actions when each condition is true.

**Part a.**  Write the method `tick` which increases the number of seconds by one.  If the number of seconds is 60 it adds one to the number of minutes and resets seconds to 0.  If the number of minutes is 59 it adds one to the number of hours and resets the number of minutes to 0.  If the number of hours reaches 24 it should be reset to 0.   When you have finished writing the method, click "Run" to test your solution.  The main method has code that will test your solution using several different times.

**▶ ActiveCode `time_part_a`**（FRQ，有自動測試）

```java
/**
 * Objects of the Time class hold a time value for
 * a European-style 24 hour clock.
 * The value consists of hours, minutes and seconds.
 * The range of the value is 00:00:00 (midnight)
 * to 23:59:59 (one second before midnight).
 */
public class Time
{
   // The values of the three parts of the time
   private int hours;
   private int minutes;
   private int seconds;

   /**
    * Creates a new Time object set to 00:00:00.
    * Do not change this constructor.
    */
   public Time()
   {
      this.hours = 0;
      this.minutes = 0;
      this.seconds = 0;
   }

   /**
    * Constructor for objects of class Time.
    * Creates a new Time object set to h:m:s.
    * Assumes, without checking, that the parameter values are
    * within bounds.
    * For this task, you don't need to worry about invalid parameter values.
    * Do not change this constructor.
    */
   public Time(int h, int m, int s)
   {
      this.hours = h;
      this.minutes = m;
      this.seconds = s;
   }

   /**
    * Add one second to the current time.
    * When the seconds value reaches 60, it rolls over to zero.
    * When the seconds roll over to zero, the minutes advance.
    * So 00:00:59 rolls over to 00:01:00.
    * When the minutes reach 60, they roll over and the hours advance.
    * So 00:59:59 rolls over to 01:00:00.
    * When the hours reach 24, they roll over to zero.
    * So 23:59:59 rolls over to 00:00:00.
    */
   public void tick()
   {
      // Part a: complete the tick() method
   }

   public String toString()
   {
      return pad(hours) + ":" + pad(minutes) + ":" + pad(seconds);
   }

   /**
    * Returns a string representing the argument value, adding a leading
    * "0" if needed to make it at least two digits long.
    * Do not change this.
    */
   private String pad(int value)
   {
      String sign = "";
      if (value < 0)
      {
         sign = "-";
         value = -1 * value;
       }
       if (value < 10) {
          return sign + "0" + value;
       } else {
          return sign + value;
       }
    }

    public static void main(String[] args)
    {
       Time time = new Time(0,0,0);
       time.tick();
       System.out.println("For (0,0,0) and tick() you got " + time + " which should be 00:00:01");

       time = new Time(0,0, 58);
       time.tick();
       System.out.println("For (0,0,58) and tick() you got " + time + " which should be 00:00:59");

       time = new Time(0,0, 59);
       time.tick();
       System.out.println("For (0,0,59) and tick() you got " + time + " which should be 00:01:00");

       time = new Time(0,58, 59);
       time.tick();
       System.out.println("For (0,58,59) and tick() you got " + time + " which should be 00:59:00");

       time = new Time(0,59, 59);
       time.tick();
       System.out.println("For (0,59,59) and tick() you got " + time + " which should be 01:00:00");

       time = new Time(23,59, 59);
       time.tick();
       System.out.println("For (23,59,59) and tick() you got " + time + " which should be 00:00:00");

    }
 }
```

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 5.14 - FRQ - Time - Part A
import static org.junit.Assert.*;
import org.junit.After;
import org.junit.Before;
import org.junit.Test;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
    private Time[] time = {new Time(0,0,0), new Time(0,0, 58), new Time(0,0, 59), new Time(0,58, 59), new Time(0,59, 59), new Time(23,59, 59)};
    private String[] expected = {"00:00:01", "00:00:59", "00:01:00", "00:59:00", "01:00:00", "00:00:00"};

    @Test
    public void test0() throws IOException
    {
        Time time = new Time(0, 0, 0);
        time.tick();
        String actual = time.toString();
        String expected = "00:00:01";

        boolean passed = getResults(expected, actual, time.toString() +".tick()");
        assertTrue(passed);
    }

    @Test
    public void test1() throws IOException
    {
        int i = 1;
        time[i].tick();
        String actual = time[i].toString();
        boolean passed = getResults(expected[i], actual, time[i].toString() +".tick()");
        assertTrue(passed);
    }

    @Test
    public void test2() throws IOException
    {
        int i = 2;
        time[i].tick();
        String actual = time[i].toString();
        boolean passed = getResults(expected[i], actual, time[i].toString() +".tick()");
        assertTrue(passed);
    }

    @Test
    public void test3() throws IOException
    {
        int i = 3;
        time[i].tick();
        String actual = time[i].toString();
        boolean passed = getResults(expected[i], actual, time[i].toString() +".tick()");
        assertTrue(passed);
    }

    @Test
    public void test4() throws IOException
    {
        int i = 4;
        time[i].tick();
        String actual = time[i].toString();
        boolean passed = getResults(expected[i], actual, time[i].toString() +".tick()");
        assertTrue(passed);
    }

    @Test
    public void test5() throws IOException
    {
        int i = 5;
        time[i].tick();
        String actual = time[i].toString();
        boolean passed = getResults(expected[i], actual, time[i].toString() +".tick()");
        assertTrue(passed);
    }
}
```

</details>

**Part b.**  Write the method `add(Time offset)` which adds the seconds together and makes sure the result is 59 or less (incrementing the minutes as needed), adds the minutes together and makes sure the result is 59 or less (increments the hours as needed), and adds the hours together (resetting the hours to 0 if it reaches 24).  When you have finished writing the method, click "Run" to test your solution.  The main method has code that will test your solution using several different times.

**▶ ActiveCode `time_part_b`**（FRQ，有自動測試）

```java
/**
 * Objects of the Time class hold a time value for
 * a European-style 24 hour clock.
 * The value consists of hours, minutes and seconds.
 * The range of the value is 00:00:00 (midnight)
 * to 23:59:59 (one * second before midnight).
 */
public class Time
{
   // The values of the three parts of the time
   private int hours;
   private int minutes;
   private int seconds;

   /**
    * Creates a new Time object set to 00:00:00.
    * Do not change this constructor.
    */
   public Time()
   {
      this.hours = 0;
      this.minutes = 0;
      this.seconds = 0;
   }

   /**
    * Constructor for objects of class Time.
    * Creates a new Time object set to h:m:s.
    * Assumes, without checking, that the parameter values are
    * within bounds.
    * For this task, you don't need to worry about invalid parameter values.
    * Do not change this constructor.
    */
   public Time(int h, int m, int s)
   {
      this.hours = h;
      this.minutes = m;
      this.seconds = s;
   }

   /**
    * Add an offset to this Time.
    * Rolls over the hours, minutes and seconds fields when needed.
    */
   public void add(Time offset)
   {
        // Part b: complete the add method
   }

   public String toString()
   {
      return pad(hours) + ":" + pad(minutes) + ":" + pad(seconds);
   }

   /**
    * Returns a string representing the argument value, adding a leading
    * "0" if needed to make it at least two digits long.
    * Do not change this.
    */
   private String pad(int value)
   {
      String sign = "";
      if (value < 0)
      {
         sign = "-";
         value = -1 * value;
       }
       if (value < 10) {
          return sign + "0" + value;
       } else {
          return sign + value;
       }
    }

    public static void main(String[] args)
    {
       Time time1 = new Time(1,1,1);
       Time time2 = new Time(2,2,2);
       time1.add(time2);
       System.out.println("The result of (1,1,1).add(2,2,2) is " +
                           time1 + " and should be (03:03:03)");

       time1 = new Time(0,0,59);
       time2 = new Time(0,0,1);
       time1.add(time2);
       System.out.println("The result of (0,0,59).add(0,0,1) is " +
                           time1 + " and should be (00:01:00)");

       time1 = new Time(0,59,0);
       time2 = new Time(0,0,1);
       time1.add(time2);
       System.out.println("The result of (0,59,0).add(0,0,1) is " +
                           time1 + " and should be (00:59:01)");

       time1 = new Time(0,59,59);
       time2 = new Time(0,0,1);
       time1.add(time2);
       System.out.println("The result of (0,59,59).add(0,0,1) is " +
                           time1 + " and should be (01:00:00)");

       time1 = new Time(23,0,0);
       time2 = new Time(1,0,0);
       time1.add(time2);
       System.out.println("The result of (23,0,0).add(1,0,0) is " +
                           time1 + " and should be (00:00:00)");

       time1 = new Time(23,59,59);
       time2 = new Time(23,59,59);
       time1.add(time2);
       System.out.println("The result of (23,59,59).add(23,59,59) is " +
                           time1 + " and should be (23:59:58)");

    }
 }
```

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 5.14 - FRQ - Time - Part B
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
        Time time1 = new Time(1,1,1);
        Time time2 = new Time(2,2,2);
        time1.add(time2);

        String expected = "03:03:03";
        String actual = time1.toString();

        String msg = time1.toString() +".add(" + time2.toString() + ")";

        boolean passed = getResults(expected, actual, msg);
        assertTrue(passed);
    }

    @Test
    public void test2() throws IOException
    {
        Time time1 = new Time(0,0,59);
        Time time2 = new Time(0,0,1);
        time1.add(time2);

        String expected = "00:01:00";
        String actual = time1.toString();

        boolean passed = getResults(expected, actual, time1.toString() +".add(" + time2.toString() + ")");
        assertTrue(passed);
    }

    @Test
    public void test3() throws IOException
    {
        Time time1 = new Time(0,59,0);
        Time time2 = new Time(0,0,1);
        time1.add(time2);

        String expected = "00:59:01";
        String actual = time1.toString();

        boolean passed = getResults(expected, actual, time1.toString() +".add(" + time2.toString() + ")");
        assertTrue(passed);
    }

    @Test
    public void test4() throws IOException
    {
        Time time1 = new Time(0,59,59);
        Time time2 = new Time(0,0,1);
        time1.add(time2);

        String expected = "01:00:00";
        String actual = time1.toString();

        boolean passed = getResults(expected, actual, time1.toString() +".add(" + time2.toString() + ")");
        assertTrue(passed);
    }

    @Test
    public void test5() throws IOException
    {
        Time time1 = new Time(23,0,0);
        Time time2 = new Time(1,0,0);
        time1.add(time2);

        String expected = "00:00:00";
        String actual = time1.toString();

        boolean passed = getResults(expected, actual, time1.toString() +".add(" + time2.toString() + ")");
        assertTrue(passed);
    }

    @Test
    public void test6() throws IOException
    {
        Time time1 = new Time(23,59,59);
        Time time2 = new Time(23,59,59);
        time1.add(time2);

        String expected = "23:59:58";
        String actual = time1.toString();

        boolean passed = getResults(expected, actual, time1.toString() +".add(" + time2.toString() + ")");
        assertTrue(passed);
    }
}
```

</details>
