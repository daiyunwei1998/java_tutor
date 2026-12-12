# Unit6-Writing-Classes：Coding exercises 全集

每個 ActiveCode（可執行的 Java 程式題）與 Mixed Up（Parsons）題，依出現順序。類型：Programming Challenge／Coding Practice／課文內練習／FRQ／Lab；解答另外標出。

| # | 類型 | id | 小節 | 測試 | 題目（開頭） |
|---|---|---|---|---|---|
| 1 | 課文內練習 | `code6_1_1` | Creating a Class | ✔ | Run the following class. Try changing the Person p2 object in main to your name. |
| 2 | Programming Challenge | `code6_1_2` |  Programming Challenge : Riddle Class | ✔ | Complete the Riddle class below and complete the main method to construct 2 Riddle objects… |
| 3 | 課文內練習 | `code6_2_1` | Practice | ✔ | The following class defines a Fraction with the instance variables numerator and denominat… |
| 4 | 課文內練習 | `code6_2_2` | Practice | ✔ | The following class defines a Car with the instance variables model and year, for example … |
| 5 | Programming Challenge | `code6_2_3` |  Programming Challenge : Student Class | ✔ | Create a class Student with 4 instance variables, 3 constructors, and a print method. Writ… |
| 6 | 課文內練習 | `code6_3_1` | Preconditions and  Postconditions | ✔ | （無說明，見程式） |
| 7 | Programming Challenge | `code6_3_2` |  Programming Challenge : Comments and Conditions | ✔ | （無說明，見程式） |
| 8 | 課文內練習 | `code6_4_1` | Accessor Methods | ✔ | Try the following code. Note that it has a bug! It tries to access the private instance va… |
| 9 | 課文內練習 | `code6_4_2` | toString() | ✔ | See the toString() method in action. |
| 10 | Programming Challenge | `code6_4_3` |  Programming Challenge : Class Pet |  | Create a Pet class that keeps track of the name, age, weight, type of animal, and breed fo… |
| 11 | 課文內練習 | `code6_5_1` | Mutator Methods |  | Fix the main method to include a call to the appropriate set method. |
| 12 | Programming Challenge | `code6_5_2` |  Programming Challenge : Class Pet Setters |  | Create a Pet class that keeps track of the name, age, weight, type of animal, and breed fo… |
| 13 | 課文內練習 | `code6_7_1` | Static Variables and Methods | ✔ | What will the following code print out? Try adding another Person object and see what happ… |
| 14 | 課文內練習 | `code6_7_2` | Static Variables and Methods | ✔ | Fix the bugs in the following code. |
| 15 | Programming Challenge | `code6_7_3` |  Programming Challenge : Static Song and counter |  | Add a static variable to the Song class that keeps track of the number of verses. Incremen… |
| 16 | 課文內練習 | `code6_8_1` | Scope and Access |  | Try the following code to see that you cannot access the variables outside of their scope … |
| 17 | 課文內練習 | `code6_8_2` | Scope and Access |  | （無說明，見程式） |
| 18 | Programming Challenge | `code6_8_3` |  Programming Challenge : Debugging |  | Debug the following program that has scope violations. Then, add comments that label the v… |
| 19 | 課文內練習 | `code6_9_1` | this Keyword |  | Observe the use of the keyword this in the code below. |
| 20 | 課文內練習 | `code6_9_2` | this Keyword |  | What does this code print out? Trace through the code. Notice how the this Pay object is p… |
| 21 | Programming Challenge | `code6_9_3` |  Programming Challenge : Bank Account |  | Create a class called BankAccount that keeps track of the account holder's name, the accou… |
| 22 | 課文內練習 | `code6_13_1` | Lesson Workspace |  | （無說明，見程式） |
| 23 | 課文內練習 | `code6_13_2` | Lesson Workspace |  | （無說明，見程式） |
| 24 | 課文內練習 | `code6_13_3` | Lesson Workspace |  | （無說明，見程式） |
| 25 | 課文內練習 | `code6_13_4` | Lesson Workspace |  | （無說明，見程式） |
| 26 | 課文內練習 | `code6_13_5` | Lesson Workspace |  | （無說明，見程式） |
| 27 | 課文內練習 | `code6_13_6` | Lesson Workspace |  | （無說明，見程式） |
| 28 | 課文內練習 | `code6_13_7` | Lesson Workspace |  | （無說明，見程式） |
| 29 | 課文內練習 | `code6_13_8` | Lesson Workspace |  | （無說明，見程式） |
| 30 | 課文內練習 | `code6_13_9` | Lesson Workspace |  | （無說明，見程式） |
| 31 | 課文內練習 | `code6_13_10` | Lesson Workspace |  | （無說明，見程式） |
| 32 | FRQ（額外頁） | `APLineFRQ` | Try and Solve It | ✔ | （無說明，見程式） |
| 33 | FRQ（額外頁） | `stepTrackerCode1` | Writing the Class Header and Constructor |  | Write the first draft of the class StepTracker below with the class name, the instance var… |
| 34 | FRQ（額外頁） | `stepTrackerCode2` | Writing the Accessor Method activeDays |  | Copy the code from your first draft of the class StepTracker above  with the instance vari… |
| 35 | FRQ（額外頁） | `stepTrackerCode3` | Writing the Mutator Method addDailySteps |  | Copy the code from your draft of the class StepTracker above  with the class name, the ins… |
| 36 | FRQ（額外頁） | `stepTrackerCode4` | Writing the Accessor Method averageSteps |  | Copy the code from your draft of the class StepTracker above  with the instance variables,… |
| 37 | FRQ（額外頁） | `time_part_a` | Free Response Question - Time | ✔ | （無說明，見程式） |
| 38 | FRQ（額外頁） | `time_part_b` | Free Response Question - Time | ✔ | （無說明，見程式） |

## 1. `code6_1_1`（課文內練習）

- 小節：Anatomy of a Java Class > Creating a Class
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-1-parts-of-class.html

Run the following class. Try changing the Person p2 object in main to your name.

```java
public class Person 
{
   // instance variables 
   private String name;
   private String email;
   private String phoneNumber;

   // constructor: construct a Person copying in the data into the instance variables
   public Person(String initName, String initEmail, String initPhone)
   {
      name = initName;
      email = initEmail;
      phoneNumber = initPhone;
   }

   // Print all the data for a person
   public void print()
   {
     System.out.println("Name: " + name);
     System.out.println("Email: " + email);
     System.out.println("Phone Number: " + phoneNumber);
   }

   // main method for testing
   public static void main(String[] args)
   {
      // call the constructor to create a new person
      Person p1 = new Person("Sana", "sana@gmail.com", "123-456-7890");
      // call p1's print method
      p1.print();
      Person p2 = new Person("Jean", "jean@gmail.com", "404 899-9955");
      p2.print();
   }
}
```

## 2. `code6_1_2`（Programming Challenge）

- 小節：Anatomy of a Java Class >  Programming Challenge : Riddle Class
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-1-parts-of-class.html

Complete the Riddle class below and complete the main method to construct 2 Riddle objects and call their printQuestion() and printAnswer() methods.

```java
public class Riddle
{
   // write 2 instance variables for Riddle's question and answer: private type variableName;


   // constructor
   public Riddle(String initQuestion, String initAnswer)
   {
      // set the instance variables to the init parameter variables

   }

   // Print riddle question
   public void printQuestion()
   {
     // print out the riddle question with System.out.println

   }

   // Print riddle answer
   public void printAnswer()
   {
     // print out the riddle answer with System.out.println

   }

   // main method for testing
   public static void main(String[] args)
   {
      // call the constructor to create 2 new Riddle objects

      // call their printQuestion() and printAnswer methods

   }
}
```

## 3. `code6_2_1`（課文內練習）

- 小節：Writing Constructors > Practice
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-2-writing-constructors.html

The following class defines a Fraction with the instance variables numerator and denominator. It uses 2 constructors. Note that this constructor sets the default instance variable values to 1 rather than 0 -- so we don't end up with divide by zero. Try to guess what it will print before you run it.  Hint!  Remember to start with the main method! You can also view it in the Java visualizer by clicking on the Code Lens button below.

```java
public class Fraction
{
   //  instance variables
   private int numerator;
   private int denominator;

   // constructor: set instance variables to default values
   public Fraction()
   {
      numerator = 1;
      denominator = 1;
   }

   // constructor: set instance variables to init parameters
   public Fraction(int initNumerator, int initDenominator)
   {
      numerator = initNumerator;
      denominator = initDenominator;
   }

   // Print fraction
   public void print()
   {
     System.out.println(numerator + "/" + denominator);
   }

   // main method for testing
   public static void main(String[] args)
   {
      Fraction f1 = new Fraction();
      Fraction f2 = new Fraction(1,2);
      // What will these print out?
      f1.print();
      f2.print();
   }
}
```

## 4. `code6_2_2`（課文內練習）

- 小節：Writing Constructors > Practice
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-2-writing-constructors.html

The following class defines a Car with the instance variables model and year, for example a Honda 2010 car. However, some of the code is missing. Fill in the code for the 2 constructors that are numbered 1 and 2. And fill in the code to call the constructors in the main method numbered 3. The car1 object should test the first constructor with default values and the car2 object should test the second constructor to create a Honda 2010 car. Run your program and make sure it works and prints out the information for both cars.

```java
public class Car
{
   //  instance variables
   private String model;
   private int year;

   // constructor: set instance variables to default values
   public Car()
   {
      // 1. set the instance variables to default values "" and 2019


   }

   // constructor: set instance variables to init parameters
   public Car(String initModel, int initYear)
   {
      // 2. set the instance variables to the init parameter variables


   }

   // Print Car info
   public void print()
   {
     System.out.println("Car model: " + model);
     System.out.println("Car year: " + year);
   }

   // main method for testing
   public static void main(String[] args)
   {
      // 3. call the constructor to create 2 new Car objects using the 2 constructors. car1 will be the default values. car2 should be a Honda 2010 car.
      Car car1 = 
      Car car2 = 

      car1.print();
      car2.print();
   }
}
```

## 5. `code6_2_3`（Programming Challenge）

- 小節：Writing Constructors >  Programming Challenge : Student Class
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-2-writing-constructors.html

Create a class Student with 4 instance variables, 3 constructors, and a print method. Write a main method that creates 3 Student objects with the 3 different constructors and calls their print() method.

```java
/** class Student 
 * with 4 instance variables,
 * 3 constructors, a print method, 
 * and a main method to test them.
 */
 public class Student 
 {
    // Write 4 instance variables


    // Write 3 constructors to initialize the instance variables
    //  1. no parameters using default values
    //  2. 1 parameter and the rest default values
    //  3. 4 parameters


    // Write a print method that prints all the instance variables
    public void print()
    {


    }

    // main method 
    public static void main(String[] args)
    {  
       // Construct 3 Student objects using the 3 different constructors 


       // call their print() methods

    }
 }
```

## 6. `code6_3_1`（課文內練習）

- 小節：Comments and Conditions > Preconditions and  Postconditions
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-3-comments-conditions.html

```java
import java.util.*;
import java.awt.*;

public class TurtlePreconditions
{
  public static void main(String[] args)
  {
      World world = new World(300,300);
      // Change 0,0 to other values outside of 0-300 to break the preconditions and see what happens
      Turtle t = new Turtle(0,0,world);
      t.turnRight();
      world.show(true); 
  }
}
```

## 7. `code6_3_2`（Programming Challenge）

- 小節：Comments and Conditions >  Programming Challenge : Comments and Conditions
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-3-comments-conditions.html

```java
// comments?
public class User
{

  private String username;
  private String password;

  public User()
  {
     username = "guest";
     password = "guest" + (int)(Math.random()*1000);
  }

  public User(String nameInit, String pwordInit)
  {
      username = nameInit;
      password = pwordInit;
  }

  public void welcome()
  {
     System.out.println("Welcome " + username + "!");
  }

  public static void main(String[] args)
  {
      User u1 = new User(); // guest login
      // new user 
      User u2 = new User("cooldude@gmail.com", "Coolness*10"); 
      u1.welcome();
      u2.welcome();
  }
}
```

## 8. `code6_4_1`（課文內練習）

- 小節：Accessor Methods
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-4-accessor-methods.html

Try the following code. Note that it has a bug! It tries to access the private instance variable email from outside the class Student.  Change the main method in Tester class so that it uses the appropriate public accessor method (get method) to access the email value instead.

```java
public class TesterClass 
{
   // main method for testing
   public static void main(String[] args)
   {
      Student s1 = new Student("Skyler", "skyler@sky.com", 123456);
      System.out.println("Name:" +  s1.getName() );
      // Fix the bug here!
      System.out.println("Email:" +  s1.email );
      System.out.println("ID: " + s1.getId() );
   }   
 }
/** Class Student keeps track of name, email, and id of a Student. */
class Student 
{
   private String name;
   private String email;
   private int id;

   public Student(String initName, String initEmail, int initId)
   {
      name = initName;
      email = initEmail;
      id = initId;
   }

   // accessor methods - getters 
   /** getName()  @return name */
   public String getName() 
   { 
      return name;
   }
   /** getEmail()  @return email */
   public String getEmail() 
   { 
      return email;
   }
   /** getName()  @return id */
   public int getId() 
   { 
      return id;
   }
}
```

## 9. `code6_4_2`（課文內練習）

- 小節：Accessor Methods > toString()
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-4-accessor-methods.html

See the toString() method in action.

```java
public class TesterClass 
{
   // main method for testing
   public static void main(String[] args)
   {
      Student s1 = new Student("Skyler", "skyler@sky.com", 123456);
      System.out.println(s1);
   }
 }

class Student 
{
   private String name;
   private String email;
   private int id;

   public Student(String initName, String initEmail, int initId)
   {
      name = initName;
      email = initEmail;
      id = initId;
   }

   // toString() method
   public String toString() 
   { 
     return id + ": " + name + ", " + email;
   }
}
```

## 10. `code6_4_3`（Programming Challenge）

- 小節：Accessor Methods >  Programming Challenge : Class Pet
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-4-accessor-methods.html

Create a Pet class that keeps track of the name, age, weight, type of animal, and breed for records at an animal clinic.

```java
/**
    Pet class (complete comments)
    @author
    @since

*/
class Pet 
{
   // keep track of the name, age, weight, type of animal, and breed of the pet


   // Write 2 constructors, accessor (get) methods, and a toString method. Use good commenting.

   // Don't forget to complete the main method in the TesterClass below!   
}

public class TesterClass 
{
   // main method for testing
   public static void main(String[] args)
   {
      // Create 3 Pet objects and test all your methods

   }   
 }
```

## 11. `code6_5_1`（課文內練習）

- 小節：Mutator Methods
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-5-mutator-methods.html

Fix the main method to include a call to the appropriate set method.

```java
public class TesterClass 
{
   // main method for testing
   public static void main(String[] args)
   {
      Student s1 = new Student("Skyler", "skyler@sky.com", 123456);
      System.out.println(s1);
      s1.setName("Skyler 2");
      // Main doesn't have access to email, use set method!
      s1.email = "skyler2@gmail.com";
      System.out.println(s1);
   }   
 }

class Student 
{
   private String name;
   private String email;
   private int id;

   public Student(String initName, String initEmail, int initId)
   {
      name = initName;
      email = initEmail;
      id = initId;
   }
   // mutator methods - setters
   public void setName(String newName)
   { 
     name = newName; 
   }
   public void setEmail(String newEmail)
   { 
     email = newEmail; 
   }
   public void setId(int newId)
   { 
     id = newId; 
   }
   // accessor methods - getters 
   public String getName() 
   { 
      return name;
   }
   public String getEmail() 
   { 
      return email;
   }
   public int getId() 
   { 
      return id;
   }
   public String toString() {
      return id + ": " + name + ", " + email;
   }
}
```

## 12. `code6_5_2`（Programming Challenge）

- 小節：Mutator Methods >  Programming Challenge : Class Pet Setters
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-5-mutator-methods.html

Create a Pet class that keeps track of the name, age, weight, type of animal, and breed for records at an animal clinic with 2 constructors, accessor (get) methods, a toString method, and mutator (set) methods for each instance variable.

```java
/**
    Pet class (complete comments)
    @author
    @since 

*/
class Pet 
{
   // complete class definition with set methods

}

public class TesterClass 
{
   // main method for testing
   public static void main(String[] args)
   {
      // Create Pet objects and test all your set methods

   }   
 }
```

## 13. `code6_7_1`（課文內練習）

- 小節：Static Variables and Methods
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-7-static-vars-methods.html

What will the following code print out? Try adding another Person object and see what happens. Try the CodeLens button to run the code step by step.

```java
public class Person 
{
   // instance variables 
   private String name;
   private String email;
   private String phoneNumber;

   // Static counter variable
   public static int personCounter = 0;

   // static method to print out counter
   public static void printPersonCounter() {
        System.out.println("Person counter: " + personCounter);
   }

   // constructor: construct a Person copying in the data into the instance variables
   public Person(String initName, String initEmail, String initPhone)
   {
      name = initName;
      email = initEmail;
      phoneNumber = initPhone;
      personCounter++;
   }

   // toString() method
   public String toString() 
   { 
     return  name + ": " + email + " " + phoneNumber;
   }

   // main method for testing
   public static void main(String[] args)
   {
      // call the constructor to create a new person
      Person p1 = new Person("Sana", "sana@gmail.com", "123-456-7890");
      Person p2 = new Person("Jean", "jean@gmail.com", "404 899-9955");

      Person.printPersonCounter();
   }
}
```

## 14. `code6_7_2`（課文內練習）

- 小節：Static Variables and Methods
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-7-static-vars-methods.html

Fix the bugs in the following code.

```java
public class Temperature 
{
  private double temperature;
  public static double maxTemp = 0;

  public Temperature(double t)
  {
      temperature = t;
      if (t > maxTemp)
         maxTemp = t;
  }

  public static printMax()
  {
     System.out.println(temperature);
  }

  public static void main(String[] args)
  {
     Temperature t1 = new Temperature(75);
     Temperature t2 = new Temperature(100);
     Temperature.printMax();   
  }
 }
```

## 15. `code6_7_3`（Programming Challenge）

- 小節：Static Variables and Methods >  Programming Challenge : Static Song and counter
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-7-static-vars-methods.html

Add a static variable to the Song class that keeps track of the number of verses. Increment this variable each time the method to print a verse is called and print it out. Update the main method to add a few more verses (pig says oink, chicken says cluck) and rerun the program.

```java
public class Song 
{ 

  //add a static variable to count how many times the verse method is called


  //update the method to increment the counter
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
    //add a few more verses


    //print the counter value


  }
}
```

## 16. `code6_8_1`（課文內練習）

- 小節：Scope and Access
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-8-scope-access.html

Try the following code to see that you cannot access the variables outside of their scope levels in the toString() method. Explain to someone sitting next to you why you can't access these. Try to fix the errors by either using variables that are in scope or moving the variable declarations so that the variables have larger scope.

```java
public class Person 
{
   private String name;
   private String email;

   public Person(String initName, String initEmail)
   {
      name = initName;
      email = initEmail;
   }

   public String toString() 
   { 
     for (int i=0; i < 5; i++) {
        int id = i;
     } 
     // Can you access the blockScope variables i or id?
     System.out.println("i at the end of the loop is " + i);
     System.out.println("The last id is " + id);

     // Can toString() access parameter variables in Person()?
     return  initName + ": " + initEmail;
   }

   // main method for testing
   public static void main(String[] args)
   {
      // call the constructor to create a new person
      Person p1 = new Person("Sana", "sana@gmail.com");
      System.out.println(p1);
   }
}
```

## 17. `code6_8_2`（課文內練習）

- 小節：Scope and Access
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-8-scope-access.html

```java
public class Person 
{
   private String name;
   private String email;

   public Person(String initName, String initEmail)
   {
      name = initName;
      email = initEmail;
   }

   public String toString() 
   { 
     String name = "unknown";
     // The local variable name here will be used,
     //  not the instance variable name.
     return  name + ": " + email;
   }

   // main method for testing
   public static void main(String[] args)
   {
      // call the constructor to create a new person
      Person p1 = new Person("Sana", "sana@gmail.com");
      System.out.println(p1);
   }
}
```

## 18. `code6_8_3`（Programming Challenge）

- 小節：Scope and Access >  Programming Challenge : Debugging
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-8-scope-access.html

Debug the following program that has scope violations. Then, add comments that label the variable declarations as class, method, or block scope.

```java
public class TesterClass 
{
   public static void main(String[] args)
   {
      Fraction f1 = new Fraction();
      Fraction f2 = new Fraction(1,2);
      System.out.println(f1);
      System.out.println(f2.numerator / f2.denominator);
   }   
 }

/** Class Fraction */
class Fraction
{
   //  instance variables
   private int numerator;
   private int denominator;

   // constructor: set instance variables to default values
   public Fraction()
   {
      int d = 1;
      numerator = d;
      denominator = d;
   }

   // constructor: set instance variables to init parameters
   public Fraction(int initNumerator, int initDenominator)
   {
      numerator = initNumerator;
      denominator = initDenominator;
   }

   public String toString()
   {
     // if the denominator is 1, then just return the numerator
     if (denominator == d) {
        int newNumerator = 1;
     }
     return newNumerator + "/" + denominator;
   }
}
```

## 19. `code6_9_1`（課文內練習）

- 小節：this Keyword
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-9-this.html

Observe the use of the keyword this in the code below.

```java
public class Person 
{
   // instance variables 
    private String name;
    private String email;
    private String phoneNumber;

   // constructor
   public Person(String theName)
   {
      this.name = theName;
   }

   // accessor methods - getters 
   public String getName() { return this.name;}
   public String getEmail() { return this.email;}
   public String getPhoneNumber() { return this.phoneNumber;}

   // mutator methods - setters
   public void setName(String theName) { this.name = theName;}
   public void setEmail(String theEmail) {this.email = theEmail;}
   public void setPhoneNumber(String thePhoneNumber) { this.phoneNumber = thePhoneNumber;}
   public String toString()
   {
      return this.name + " " + this.email + " " + this.phoneNumber;
   }

   // main method for testing
   public static void main(String[] args)
   {
      Person p1 = new Person("Sana");
      System.out.println(p1);
      Person p2 = new Person("Jean");
      p2.setEmail("jean@gmail.com");
      p2.setPhoneNumber("404 899-9955");
      System.out.println(p2);
   }
}
```

## 20. `code6_9_2`（課文內練習）

- 小節：this Keyword
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-9-this.html

What does this code print out? Trace through the code. Notice how the this Pay object is passed to the Overtime constructor.

```java
public class Pay
{
 private double pay;

 public Pay(double p)
 {
     pay = p;
 }

 public double getPay()
 {
     return pay;
 }

 public void calculatePayWithOvertime()
 {
     // this Pay object is passed to the Overtime constructor
     Overtime ot = new Overtime(this);
     pay = ot.getOvertimePay();
 }

 public static void main(String[] args) 
 {
     Pay myPay = new Pay(100.0);
     myPay.calculatePayWithOvertime();
     System.out.println(myPay.getPay());
 }
}

class Overtime
{
 private double payWithOvertime;

 public Overtime(Pay p)
 {
     payWithOvertime = p.getPay() * 1.5;
 }

 public double getOvertimePay()
 {
     return payWithOvertime;
 }
}
```

## 21. `code6_9_3`（Programming Challenge）

- 小節：this Keyword >  Programming Challenge : Bank Account
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-9-this.html

Create a class called BankAccount that keeps track of the account holder's name, the account number, and the balance in the account. Create 2 constructors, a toString() method, and withdraw(amount) and deposit(amount) methods. Test your class in a main method.

```java
public class BankAccount
{


}
```

## 22. `code6_13_1`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-13-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 23. `code6_13_2`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-13-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 24. `code6_13_3`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-13-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 25. `code6_13_4`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-13-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 26. `code6_13_5`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-13-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 27. `code6_13_6`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-13-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 28. `code6_13_7`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-13-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 29. `code6_13_8`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-13-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 30. `code6_13_9`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-13-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 31. `code6_13_10`（課文內練習）

- 小節：Lesson Workspace
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-13-lesson-workspace.html

```java
public class Example {

    public static void main(String[] args) {


    }

}
```

## 32. `APLineFRQ`（FRQ）

- 小節：Free Response Question - APLine > Try and Solve It
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/APLine.html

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

## 33. `stepTrackerCode1`（FRQ）

- 小節：Free Response Question (FRQ) for Classes > Writing the Class Header and Constructor
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/FRQstepTracker.html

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

## 34. `stepTrackerCode2`（FRQ）

- 小節：Free Response Question (FRQ) for Classes > Writing the Accessor Method activeDays
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/FRQstepTracker.html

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

## 35. `stepTrackerCode3`（FRQ）

- 小節：Free Response Question (FRQ) for Classes > Writing the Mutator Method addDailySteps
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/FRQstepTracker.html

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

## 36. `stepTrackerCode4`（FRQ）

- 小節：Free Response Question (FRQ) for Classes > Writing the Accessor Method averageSteps
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/FRQstepTracker.html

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

## 37. `time_part_a`（FRQ）

- 小節：Free Response Question - Time
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/timeFRQ.html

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

## 38. `time_part_b`（FRQ）

- 小節：Free Response Question - Time
- 原網頁：https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/timeFRQ.html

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
