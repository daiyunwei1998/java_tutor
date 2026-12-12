# Unit5-Writing-Methods：Coding exercises 全集

每個 ActiveCode（可執行的 Java 程式題）與 Mixed Up（Parsons）題，依出現順序。類型：Programming Challenge／Coding Practice／課文內練習／FRQ／Lab；解答另外標出。

| # | 類型 | id | 小節 | 測試 | 題目（開頭） |
|---|---|---|---|---|---|
| 1 | 課文內練習 | `code5_1_1` | Writing Static Methods | ✔ | Run the following code to see the song print out. Notice the first line of code in the mai… |
| 2 | 課文內練習 | `code5_1_2` | Flow of Execution - Stack Diagrams | ✔ | A refrain is similar to a chorus, although usually shorter in length such as a single line… |
| 3 | 課文內練習 | `code5_2_1` | Method Parameters | ✔ | Update the main method to add a third verse to the song with another animal and noise. Use… |
| 4 | 課文內練習 | `code5_2_2` | Refactoring - Removing Duplicate Code | ✔ | Update the code below to add the `calculatePay` method.  Update the `main` method to call … |
| 5 | 課文內練習 | `code5_2_3` | Variable Scope |  | Use the CodeLens button to step through the two method calls in the main.  Notice the `inc… |
| 6 | 課文內練習 | `code5_2_4` | Pass by value |  | Use the CodeLens button to watch how the square method alters the value of x, while the va… |
| 7 | Programming Challenge | `code5_2_5` |  Programming Challenge : Calculating Shipping Costs | ✔ | - Update the program below to add a new method  `calculateShipping` that has one formal pa… |
| 8 | 課文內練習 | `code5_3_1` | Method Return Type |  | Use the CodeLens to step through the code.  Experiment with passing different values to th… |
| 9 | 課文內練習 | `code5_3_2` | Method Return Type | ✔ | The code below contains a method `inchesToCentimeters` that computes and prints the centim… |
| 10 | 課文內練習 | `code5_3_3` | Method Return Type | ✔ | A pedometer estimates that taking 2,000 steps is the same as walking 1 mile. Write a metho… |
| 11 | 課文內練習 | `code5_3_4` | Method Return Type | ✔ | Write a function `randomInteger` that takes two integer parameters `min` and `max` and ret… |
| 12 | 課文內練習 | `code5_4_1` | Preconditions and  Postconditions | ✔ | The following code breaks the preconditions of the substring method and throws an IndexOut… |
| 13 | 課文內練習 | `code5_5_1` | Lesson Workspace |  | （無說明，見程式） |
| 14 | 課文內練習 | `code5_5_2` | Lesson Workspace |  | （無說明，見程式） |
| 15 | 課文內練習 | `code5_5_3` | Lesson Workspace |  | （無說明，見程式） |
| 16 | 課文內練習 | `code5_5_4` | Lesson Workspace |  | （無說明，見程式） |
| 17 | 課文內練習 | `code5_5_5` | Lesson Workspace |  | （無說明，見程式） |
| 18 | 課文內練習 | `code5_5_6` | Lesson Workspace |  | （無說明，見程式） |
| 19 | 課文內練習 | `code5_5_7` | Lesson Workspace |  | （無說明，見程式） |
| 20 | 課文內練習 | `code5_5_8` | Lesson Workspace |  | （無說明，見程式） |
| 21 | 課文內練習 | `code5_5_9` | Lesson Workspace |  | （無說明，見程式） |
| 22 | 課文內練習 | `code5_5_10` | Lesson Workspace |  | （無說明，見程式） |
| 23 | 課文內練習 | `testaudio` | Lesson Workspace |  | Testing audio tour |

## 1. `code5_1_1`（課文內練習）

- 小節：Writing Methods > Writing Static Methods
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-1-writing-methods.html

Run the following code to see the song print out. Notice the first line of code in the main method is a call to the new method `chorus()`. Can you replace the last two print statements in the main method with another call to the `chorus()` method? Use the CodeLens to step through the program and notice what happens when the main method calls the chorus method.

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

## 2. `code5_1_2`（課文內練習）

- 小節：Writing Methods > Flow of Execution - Stack Diagrams
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-1-writing-methods.html

A refrain is similar to a chorus, although usually shorter in length such as a single line that gets repeated. In the song below, the refrain is "The farmer in the dell". Add a method named "refrain" and update the main method to call the new method 3 times in place of the duplicate print statements. Run your program to ensure the output is correct.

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

## 3. `code5_2_1`（課文內練習）

- 小節：Method Parameters
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-2-method-parameters.html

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

## 4. `code5_2_2`（課文內練習）

- 小節：Method Parameters > Refactoring - Removing Duplicate Code
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-2-method-parameters.html

Update the code below to add the `calculatePay` method.  Update the `main` method to call the `calculatePay` method twice to compute the pay for each employee. Use the CodeLens button to confirm that your main method makes the two calls to calculatePay, with the correct values passed into the method.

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

## 5. `code5_2_3`（課文內練習）

- 小節：Method Parameters > Variable Scope
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-2-method-parameters.html

Use the CodeLens button to step through the two method calls in the main.  Notice the `inches` and `centimeters` variables are visible in the `inchesToCentimeters` method but not the `main` method.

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

## 6. `code5_2_4`（課文內練習）

- 小節：Method Parameters > Pass by value
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-2-method-parameters.html

Use the CodeLens button to watch how the square method alters the value of x, while the value of y in the main method is not affected. Try changing the name of the variable in the main method to "x" and rerun the program.  You should see that the variable in the main method remains unaffected by changes made in the square method, even when the variables have the same name.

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

## 7. `code5_2_5`（Programming Challenge）

- 小節：Method Parameters >  Programming Challenge : Calculating Shipping Costs
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-2-method-parameters.html

- Update the program below to add a new method  `calculateShipping` that has one formal parameter for `weight`.  The method will need a local variable for `cost`.  The method should test the weight and print the corresponding cost. - Update the main method to replace the existing code with 3 calls to `calculateShipping`, each passing an actual value for weight.  The main method will no longer need local variables. - Confirm that the new version of the program produces the same output as the original version.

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

## 8. `code5_3_1`（課文內練習）

- 小節：Method Returns > Method Return Type
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-3-method-return.html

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

## 9. `code5_3_2`（課文內練習）

- 小節：Method Returns > Method Return Type
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-3-method-return.html

The code below contains a method `inchesToCentimeters` that computes and prints the centimeter equivalent of the value passed into the inches parameter. Instead of printing the centimeter value inside the inchesToCentimeters method, you should update the method to return the value and then move the printing to the main method.  You will have to change the return type of the inchesToCentimeters method to match the type of the value being returned. Update the `main` method to print the value returned by the `inchesToCentiments` method.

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

## 10. `code5_3_3`（課文內練習）

- 小節：Method Returns > Method Return Type
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-3-method-return.html

A pedometer estimates that taking 2,000 steps is the same as walking 1 mile. Write a method `convertToMiles` that takes a parameter for the number of steps and returns the equivalent miles walked. Update the main method to call `convertToMiles` 3 times with values 500, 2000, 3000. Carefully consider the method return type.  Watch out for integer division in the method body! You can assume the number of steps is an integer.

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

## 11. `code5_3_4`（課文內練習）

- 小節：Method Returns > Method Return Type
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-3-method-return.html

Write a function `randomInteger` that takes two integer parameters `min` and `max` and returns a random integer value between min and max (inclusive). Have the main method call the function with different values.  You might want to go back and review random number generation in Unit 2-9.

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

## 12. `code5_4_1`（課文內練習）

- 小節：Method Comments and Conditions > Preconditions and  Postconditions
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-4-comments.html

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

## 13. `code5_5_1`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-5-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 14. `code5_5_2`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-5-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 15. `code5_5_3`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-5-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 16. `code5_5_4`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-5-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 17. `code5_5_5`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-5-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 18. `code5_5_6`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-5-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 19. `code5_5_7`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-5-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 20. `code5_5_8`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-5-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 21. `code5_5_9`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-5-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 22. `code5_5_10`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-5-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 23. `testaudio`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit5-Writing-Methods/topic-5-5-lesson-workspace.html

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
