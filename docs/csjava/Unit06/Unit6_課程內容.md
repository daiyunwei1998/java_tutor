# Unit6-Writing-Classes：課程內容（本書正式章節，依目錄順序）

來源：RunestoneInteractive/csjava（Runestone CSJava 的原始檔），自動轉成 Markdown。互動元件（程式、選擇題、Parsons、填空）都保留了題目與答案。

---

<!-- source: Unit6-Writing-Classes/topic-6-1-parts-of-class.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-1-parts-of-class.html)

## Anatomy of a Java Class

In Unit 2, we learned to use **classes** and **objects** that are built-in to Java or
written by other programmers.
In this unit, you will learn to write your own classes and objects!

### Creating a Class

Remember that a **class** in programming defines a new **abstract data type**. When you create **objects**, you create new variables or **instances** of that class data type. For example in Unit 2, we created yertle and myrtle, 2 turtle objects created from the class Turtle, and we used the Java String class to create different String variables, also called **object references**.

To write your own class, you typically start a class declaration with `public` then `class` then the name of the class.  The body of the class is defined inside a `{` and a `}`. For example, the class House below. Then, you can create objects of that new House type by using `Classname objectname = new Classname();`

```java
public class House
{
   // define class here - a blueprint

}

House myHouse = new House();
House neighborsHouse = new House();
```

Remember that objects have attributes and behaviors. These correspond to **instance variables** and **methods** in the class definition.   Instance variables hold the data for objects where as the methods code the behaviors or the actions the object can do.   A class also has **constructors** which initialize the instance variables when the object is created, for example new House() above.  And a class can also have a **main method** which can be used to test the class.

Let's create a class called Person. What would we want to know about a person?  What we want to know depends on what problem we are trying to solve.  In one situation, perhaps when creating an address book, we might want to know the person's name and phone number and email. Here's a possible Person class with instance variables, constructor, and methods.

![Person ](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/personClassDefn.png)
*Figure 1: Person class*

Run the code below to see how it constructs 2 Person objects and fills in their data. We will explain all parts of this class in the next sections, but notice that execution always starts in the main method. When a method like the print() method is called, we run the code in the print method for that object. After a method is done, the control returns back to the next line of code in the main method. You can also see this in the Java visualizer (click on the link and then Forward at the bottom to run the code step by step).

**▶ ActiveCode `code6_1_1`**（課文內練習，有自動測試）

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

<details><summary>自動測試</summary>

```java
// Test for Lesson 5.1.0 - Person class - should pass if/when they run code
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
      @Test
      public void testMain() throws IOException
      {
         String output = getMethodOutput("main");
          String expect = "Name: Sana\nEmail: sana@gmail.com\nPhone Number: 123-456-7890\nName: Jean\nEmail: jean@gmail.com\nPhone Number: 404 899-9955";

          boolean passed = getResults(expect, output, "Expected output from main", true);
          assertTrue(passed);
      }
}
```

</details>

### Instance Variables

**Instance Variables** hold the data for an object.  They record what an object needs to know to do work in the program.  Instance variables are also called **attributes**, **fields**, or **properties**.

Instance variables in general should be declared **private**.
In this case `private` means that only the methods in this class can directly access the instance  variable values.

> **Note**
> Instance variables are declared right after the class declaration.  They usually start with `private` then the *type* of the variable and then a *name* for the variable. Private means only the code in this class has access to it.

The `Person` class declares 3 private instance variables: name, email, and phoneNumber. These are things that you might want to know about a person.  They are declared at the top of the class and they exist inside the { } of the class. The methods of the class share the instance variables. They can access and use them.

Once we have created a class like Person, we can have many objects declared of the class.  The class is like a blueprint or cookie cutter that defines the variables and methods for that class. Each object will have their own copies of the same instance variables but with possibly different values in them (as seen in the cookie decorations below).

![Person data encapsulation](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/PersonClassWithCookies.png)
*Figure 2: Person Class and Objects*

**Object-oriented Programming** stresses **data encapsulation** where  the data (instance variables) and the code acting on the data (methods) are wrapped together into a single unit and the implementation details are hidden. The data is protected from harm by being kept private. Anything outside the class can only interact with the public methods and cannot interact directly with the private instance variables (encapsulated in the pink box above).

When designing a class, programmers make decisions about what data to make accessible and/or modifiable from an external class. The private access modifier is used to encapsulate and protect the data from external access. Private instance variables can only be accessed by methods within the class in which they are defined.

 **Check Your Understanding**

**✏️ 點選題 `q6_1_1`**：Click on all the instance  variable declarations in the following class
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
:click-incorrect:public class Name {:endclick:

    :click-correct:private String first;:endclick:
    :click-correct:private String last;:endclick:

    :click-incorrect:public Name(String theFirst, String theLast) {:endclick:
        :click-incorrect:first = theFirst;:endclick:
        :click-incorrect:last = theLast;:endclick:
     :click-incorrect:}:endclick:

     :click-incorrect:public void setFirst(String theFirst) {:endclick:
        :click-incorrect:first = theFirst;:endclick:
     :click-incorrect:}:endclick:

     :click-incorrect:public void setLast(String theLast) {:endclick:
        :click-incorrect:first = theLast;:endclick:
     :click-incorrect:}:endclick:

:click-incorrect:}:endclick:
```

### Methods

**Methods** define what an object can do or the behavior of the object.   Most methods are `public` which means they can be accessed from outside the class. Some methods can be marked as`private` if they are helper methods that are just used internally by other methods inside the same class. They will not be accessible outside of the class. The private and public keywords determine the external access and visibility of classes, data, constructors, and methods.

> **Note**
> Methods define what the object can do.  They typically start with `public` then a type, then the name of the method followed by parentheses for optional parameters. Methods defined for an object can access and use its instance variables!

The `Person` class above has a constructor called Person() which we will discuss in the next lesson,  a print() method for output, and a main method which runs the whole program. We will also discuss **accessor** (also called getters) and **mutator** (also called setters or modifier) methods in the next lessons which allow get and set access to the instance variables.

Here is an example of the print() method that prints out all the data stored for a person object. Notice that it starts with public and then the return type.
The **void** return type is used to indicate that the method does not return anything. Then it has the method name followed by parentheses for possible parameters. The body of the method is in curly brackets. Notice that the method can access and use the instance variables in the class: name, email, and phoneNumber. The instance variables are shared by all the methods of the class.

```java
public void print()
{
  System.out.println("Name: " + name);
  System.out.println("Email: " + email);
  System.out.println("Phone Number: " + phoneNumber);
}
```

To call a method to do its job, we create an object of the class and then use the dot (.) operator to call its public methods, for example p1.print() means call p1's print method.

```java
// call the constructor to create a new person
Person p1 = new Person("Sana", "sana@gmail.com", "123-456-7890");
// call p1's print method
p1.print();
```

 Check Your Understanding

**✏️ 點選題 `q6_1_2`**：Click on all the lines of code that are part of a method in the following class.
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
:click-incorrect:public class Name {:endclick:

    :click-incorrect:private String first;:endclick:
    :click-incorrect:private String last;:endclick:

    :click-incorrect:public Name(String theFirst, String theLast) {:endclick:
        :click-incorrect:first = theFirst;:endclick:
        :click-incorrect:last = theLast;:endclick:
     :click-incorrect:}:endclick:

     :click-correct:public void setFirst(String theFirst) {:endclick:
        :click-correct:first = theFirst;:endclick:
     :click-correct:}:endclick:

     :click-correct:public void setLast(String theLast) {:endclick:
        :click-correct:first = theLast;:endclick:
     :click-correct:}:endclick:

:click-incorrect:}:endclick:
```

### Object-Oriented Design

In **Object-Oriented Design** (OOD), programmers first spend time to decide which classes are needed and then figure out the data and methods in each class. For example, here is the class diagram for the Turtle class that we have seen before. The - in front of the attributes indicate that they are private, and the + in front of the methods indicate that they are public. Here is a tutorial on class diagrams that explains it in more detail if you are curious. If you want to draw your own, Creately.com is a good free online drawing tool for class diagrams.

![Turtle class diagram](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/turtleUMLClassDiagram.png)
*Figure 3: Turtle Class Diagram*

When you are given a problem specification, look for the **nouns** to identify what classes you need to create. For an example, try the problem below.

 **Check Your Understanding**

**✏️ 簡答題 `q6_1_3`**
You've been hired by your school to create a program that keeps track of "students at your school and the courses they are taking". Name 2 classes that you would create in your program. Name 2 attributes (data kept in instance variables) for each class.

The two nouns in the problem description above, **Student** and **Course** would make good class names! Then, you can think about what data you need to keep track of for students and courses and what methods you need. Note that the instance variables in the Person class could also work for a Student class!

 **Check Your Understanding**

**✏️ 簡答題 `q6_1_4`**
Say you wanted to make a computer game from a board game that you are playing. Think about what objects are in the game. For example, here is the description for Monopoly (trademark Hasbro games): "Buy, sell, dream and scheme your way to riches. Players buy, sell and trade to win. Build houses and hotels on your properties and bankrupt your opponents to win it all. Chance and Community Chest cards can change everything." What classes would you need to create a computer version of this game? (Remember to look for the nouns). Take one of the classes you listed, and try to come up with 2 pieces of data in that class that will be the instance variables.

###  Programming Challenge : Riddle Class

![Chicken](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/chicken.png)

In this project, you will create a class that can tell riddles like the following:

- Riddle Question: Why did the chicken cross the playground?
- Riddle Answer: To get to the other slide!

1. First, brainstorm in pairs to do the **Object-Oriented Design** for a riddle asking program. What should we call this class? What data does it need to keep track of in instance variables? What is the data type for the instance variables? What methods do we need? (You could draw a Class Diagram for this class using Creately.com, although it is not required).

2. Using the Person class above as a guide, write a Riddle class in the Active Code template below that has 2 instance variables for the riddle's question and answer, a constructor that initializes the riddle, and 2 methods to ask the riddle and answer the riddle. Hint:  Don't name your instance variables initQuestion and initAnswer -- we'll explain why shortly. If you came up with other instance variables and methods for this class, you can add those too! Don't forget to specify the private or public access modifiers. Use the outline in the Active Code below. You will learn how to write constructors and other methods in detail in the next lessons.

3. Complete the main method to construct at least 2 Riddle objects and call their printQuestion() and printAnswer() methods to ask and answer the riddle. You can look up some good riddles online.

**▶ ActiveCode `code6_1_2`**（Programming Challenge，有自動測試）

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

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 5.1.5 - Riddle
// @author Kate McDonnell
// Test Code for Lesson 5.1.5 - Riddle
import static org.junit.Assert.*;
import org.junit.*;

import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
      public RunestoneTests()
      {
          super("Riddle"); // class name / location of main

          Object[] values = new Object[]{"Question", "Answer"};
          setDefaultValues(values);
      }

      @Test
      public void testPrintQuestion()
      {
          String output = getMethodOutput("printQuestion");
          String expect = "Question";

          boolean passed = getResults(expect, output, "Checking method printQuestion()");
          assertTrue(passed);
      }

      @Test
      public void testPrintAnswer()
      {
          String output = getMethodOutput("printAnswer");
          String expect = "Answer";

          boolean passed = getResults(expect, output, "Checking method printAnswer()");
          assertTrue(passed);
      }

      @Test
      public void testDefaultConstructor()
      {
          String[] args = {"Question 1", "Answer 1"};
          String output = checkDefaultConstructor();
          String expect = "fail";

          boolean passed = getResults(expect, output, "Checking default constructor");
          assertTrue(passed);
      }

      @Test
      public void testConstructor()
      {
          String[] args = {"Question 1", "Answer 1"};
          String output = checkConstructor(args);
          String expect = "pass";

          boolean passed = getResults(expect, output, "Checking constructor with parameters");
          assertTrue(passed);
      }

      @Test
      public void testVariableTypes()
      {
          String varTypes = "String String";
          String output = testInstanceVariableTypes(varTypes.split(" "));

          boolean passed = getResults(varTypes, output, "Checking Instance Variable Type(s)");
          assertTrue(passed);
      }

      @Test
      public void testPrivateVariables()
      {
          String expect = "2 Private";
          String output = testPrivateInstanceVariables();

          boolean passed = getResults(expect, output, "Checking Private Instance Variable(s)");
          assertTrue(passed);
      }

      @Test
      public void testMain()
      {
          String output = getMethodOutput("main");

          String expect = "2+ line(s) of text";
          String actual = " line(s) of text";

          int len = output.split("\n").length;

          if (output.length() > 0) {
              actual = len + actual;
          } else {
              actual = output.length() + actual;
          }
          boolean passed = len >= 2;

          getResults(expect, actual, "Checking main method", passed);
          assertTrue(passed);
      }
  }
```

</details>

### Practice

**❓ 選擇題 `q6_1_5`**

Consider the Cat class which will contain a String and an int attribute for a cat’s name and age and a constructor.

```java
public class Cat
{
  /* missing code */
}

Which of the following replacements for /* missing code */ is the most appropriate
implementation of the class?
```

- .. code-block:: java

    public String name;
    private int age;
    private Cat(String name, int age)
    { /* implementation not shown */ }

  - Instance variables should be private.

- .. code-block:: java

    public String name;
    private int age;
    private Cat(String name, int age)
    { /* implementation not shown */ }

  - Instance variables should be private.

- .. code-block:: java

    private String name;
    private int age;
    public Cat(String name, int age)
    { /* implementation not shown */ }

  + Correct! The instance variables are private and the constructor is public.

- .. code-block:: java

    public String name;
    public int age;
    public Cat(String name, int age)
    { /* implementation not shown */ }

  - Instance variables should be private.

- .. code-block:: java

    private String name;
    private int age;
    private Cat(String name, int age)
    { /* implementation not shown */ }

  - Constructor should be public.

**❓ 選擇題 `q6_1_6`**

Consider the Party class below which will contain three int attributes for numOfPeople, volumeOfMusic, and numOfBoxesOfPizza, a constructor, and a startParty method. The startParty method is intended to be accessed outside the class.

```java
public class Party
{
/* missing code */
}

Which of the following replacements for /* missing code */ is the most appropriate
implementation of the class?
```

- .. code-block:: java

    private int numOfPeople;
    private int volumeOfMusic;
    private int numOfBoxesOfPizza;
    public Party()
    { /* implementation not shown */ }
    private void startParty()
    { /* implementation not shown */ }

  - Method startParty() should be public.

- .. code-block:: java

    private int numOfPeople;
    private int volumeOfMusic;
    private int numOfBoxesOfPizza;
    public Party()
    { /* implementation not shown */ }
    public void startParty()
    { /* implementation not shown */ }

  + Correct, instance variables should be private and the methods should be public.

- .. code-block:: java

    public int numOfPeople;
    public int volumeOfMusic;
    public int numOfBoxesOfPizza;
    public Party()
    { /* implementation not shown */ }
    public void startParty()
    { /* implementation not shown */ }

  - Instance variables should be private.

- .. code-block:: java

    private int numOfPeople;
    private int volumeOfMusic;
    private int numOfBoxesOfPizza;
    private Party()
    { /* implementation not shown */ }
    private void startParty()
    { /* implementation not shown */ }

  - Methods should be public.

### Summary

- Programmers use code to represent a physical object or nonphysical concept, real or imagined, by defining a class based on the attributes and/or behaviors of the object or concept.

- **Instance Variables** define the attributes or data needed for objects, and **methods** define the behaviors or functions of the object.

- **Data encapsulation** is a technique in which the implementation details of a class are kept hidden from the user. The data is kept private with access only through the public methods that can act on the data in the class.

- The keywords **public** and **private** affect the access of classes, data, constructors, and methods.

- The keyword private restricts access to the declaring class, while the keyword public allows access from classes outside the declaring class.

- Instance variables are encapsulated by using the **private access modifier**.

- Methods can be public or private, but they are usually public.

---

<!-- source: Unit6-Writing-Classes/topic-6-2-writing-constructors.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-2-writing-constructors.html)

## Writing Constructors

In Unit 2, we learned how to create objects using constructor. Objects are created in programs by declaring a variable of the class and using the keyword new followed by a call to a constructor. **Constructors**  set the initial values for the object's instance variables.    For example, here is how we create World, Turtle, and Person objects.

```java
// To create a new object, write:
// ClassName variableName = new ConstructorName(arguments);
World world = new World();
Turtle t = new Turtle(world);
Person p = new Person("Pat","pat@gmail.com","123-456-7890");
```

In a new class, constructors are usually written after the instance variables and before any methods.    They typically start with `public` and then the *name* of the class: `public ClassName()`. Unlike other methods, they do not have a return type, not even void, after the access modifier public.  They can take **parameters** (specified in parentheses) for the data which is used to initialize the instance variables.

```java
public class ClassName
{

   /* Instance Variable Declarations -- not shown */

   /* Constructor - same name as Class, no return type */
   public ClassName()
   {
     /* Implementation not shown */
   }
}
```

> **Note**
> Constructors must have the same name as the class! Constructors have no return type!

Classes usually have more than one constructor. There are usually at least 2 constructors:

- a constructor that takes no parameters
- a constructor that takes all the parameters necessary for initializing all the instance variables

The attributes of an object and their values at a given time define that object's state. The constructors initialize the object's state by assigning initial values to the instance variables that the object has as its attributes.

Here are two constructors that could be written for the Person class. Notice that the first one initializes name, email, and phoneNumber to empty string "" as the default values. Most programmers use "" as the default value for String variables and 0 as the default value for int and double variables.

```java
// default constructor: initialize instance vars to default empty strings
public Person()
{
   name = "";
   email = "";
   phoneNumber = "";
}

// constructor: initialize all 3 instance variables to parameters
public Person(String initName, String initEmail, String initPhone)
{
   name = initName;
   email = initEmail;
   phoneNumber = initPhone;
}
```

If there are no constructors written for a class, Java provides a no-argument **default constructor** where the instance variables are set to their default values. For int and double variables, the default value used is **0**, and for String and other object variables, the default is **null**. However, if you do write at least one constructor, Java will not generate the default constructor for you, so you should write at least a constructor with no parameters and one with many parameters.

 **Check Your Understanding**

**✏️ 點選題 `q6_2_1`**：Click on all the lines of code that are part of constructors in the following class.
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
:click-incorrect:public class Name {:endclick:

    :click-incorrect:private String first;:endclick:
    :click-incorrect:private String last;:endclick:

    :click-correct:public Name(String theFirst, String theLast) {:endclick:
        :click-correct:first = theFirst;:endclick:
        :click-correct:last = theLast;:endclick:
     :click-correct:}:endclick:

     :click-incorrect:public void setFirst(String theFirst) {:endclick:
        :click-incorrect:first = theFirst;:endclick:
     :click-incorrect:}:endclick:

     :click-incorrect:public void setLast(String theLast) {:endclick:
        :click-incorrect:last = theLast;:endclick:
     :click-incorrect:}:endclick:

:click-incorrect:}:endclick:
```

**❓ 選擇題 `q6_2_2`**

What best describes the purpose of a class's constructor?

- 　 (a) Determines the amount of space needed for an object and creates the object  — *The object is already created before the constructor is called but the constructor initializes the instance variables.*
- 　 (b) Names the new object  — *Constructors do not name the object.  *
- 　 (c) Return to free storage all the memory used by this instance of the class.  — *Constructors do not free any memory. In Java the freeing of memory is done when the object is no longer referenced.*
- ✔ (d) Initialize the instance variables in the object  — *A constructor  initializes the instance variables to their default values or in the case of a parameterized constructor, to the values passed in to the constructor.*

### Practice

**❓ 選擇題 `q6_2_3`**

 Consider the following class. Which of the following successfully creates a new Cat object?

```java
public class Cat
{
    private String color;
    private String breed;
    private boolean isHungry;

    public Cat()
    {
        color = "unknown";
        breed = "unknown";
        isHungry = false;
    }

    public Cat(String c, String b, boolean h)
    {
        color = c;
        breed = b;
        isHungry = h;
    }
}

I.   Cat a = new Cat();
II.  Cat b = new Cat("Shorthair", true);
III. String color = "orange";
     boolean hungry = false;
     Cat c = new Cat(color, "Tabby", hungry);
```

- 　 (a) I only  — *I is one of the correct constructors but the second constructor can also be used.*
- 　 (b) I and II  — *II is not correct because there is no Cat constructor that takes 2 parameters.*
- ✔ (c) I and III  — *I and III call the correct constructors.*
- 　 (d) I, II, and III  — *II is not correct because there is no Cat constructor that takes 2 parameters.*
- 　 (e) II and III  — *II is not correct because there is no Cat constructor that takes 2 parameters.*

**❓ 選擇題 `q6_2_4`**

Consider the following class.  Which of the following code segments will construct a Movie object m with a title of "Lion King" and rating of 8.0?

```java
public class Movie
{
    private String title;
    private String director;
    private double rating;
    private boolean inTheaters;

    public Movie(String t, String d, double r)
    {
        title = t;
        director = d;
        rating = r;
        inTheaters = false;
    }

    public Movie(String t)
    {
        title = t;
        director = "unknown";
        rating = 0.0;
        inTheaters = false;
    }
}
```

- 　 (a) Movie m = new Movie(8.0, "Lion King");  — *There is no Movie constructor with 2 parameters.*
- 　 (b) Movie m = Movie("Lion King", 8.0);  — *There is no Movie constructor with 2 parameters.*
- 　 (c) Movie m = new Movie();  — *This creates a Movie object but it does not have the correct title and rating.*
- ✔ (d) Movie m = new Movie("Lion King", "Disney", 8.0);  — *This creates a Movie object with the correct title and rating.*
- 　 (e) Movie m = new Movie("Lion King");  — *This creates a Movie object but it does not have a rating of 8.0.*

 **Coding Exercise**

**▶ ActiveCode `code6_2_1`**（課文內練習，有自動測試）

The following class defines a Fraction with the instance variables numerator and denominator.
It uses 2 constructors. Note that this constructor sets the default instance
variable values to 1 rather than 0 -- so we don't end up with divide by zero. Try to guess what it will print before you run it.  Hint!  Remember to start with the main method! You can also view it in the Java visualizer by clicking on the Code Lens button below.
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

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 5.2.0.1 - Fraction
  import static org.junit.Assert.*;
  import org.junit.After;
  import org.junit.Before;
  import org.junit.Test;

  import java.io.*;

  public class RunestoneTests extends CodeTestHelper
  {
      @Test
      public void test() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "1/1\n1/2";

          boolean passed = getResults(expect, output, "Running main", true);
          assertTrue(passed);
      }

  }
```

</details>

 **Coding Exercise**

**▶ ActiveCode `code6_2_2`**（課文內練習，有自動測試）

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

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 5.2.0 - Car
  import static org.junit.Assert.*;
  import org.junit.After;
  import org.junit.Before;
  import org.junit.Test;

  import java.io.*;

  public class RunestoneTests extends CodeTestHelper
  {
      @Test
      public void testMain() throws IOException
      {
          String output = getMethodOutput("main");
          String expect = "Car model: \nCar year: 2019\nCar model: Honda\nCar year: 2010";

          boolean passed = getResults(expect, output, "Running main");
          assertTrue(passed);
      }

  }
```

</details>

Constructors are used to set the initial state of an object by initializing its instance variables. The examples above have instance variables that are primitive types, but you can have other objects, reference types, as instance variables. For example, a Person class could have an Address object as an instance variable, and the Address class could have String instance variables for the street, city, and state.

When you pass object references as parameters to constructors or methods, they become aliases for the original object and can change it. If a constructor has an object instance variable, it can copy   the referenced object in the parameter using new and the constructor of the referenced object like below so that it does not change the state of the original object. You will see more examples like this in later lessons.

```java
public class Person
{
  private String name;
  private Address addr; //Assumes an Address class is already defined

  // constructor: initialize instance variable and call Address constructor to make a copy
  public Person(String initName, Address initAddr)
  {
     name = initName;
     addr = new Address(initAddr.getStreet(),
                initAddr.getCity(), initAddr.getState());
  }
 }
```

###  Programming Challenge : Student Class

This challenge requires you to create a Student class with constructors.

1. First, brainstorm in pairs to do the **Object-Oriented Design** for a Student class. What data should we store about Students? Come up with at least 4 different instance variables. What are the data types for the instance variables?

2. Write a Student class below that has your 4 instance variables and write at least 3 different constructors: one that has no parameters and initializes the instance variables to default values, one that has 4 parameters to set the instance variables, and one that has 1 parameter for the most important instance variable and uses defaults for the others.

3. Add a print() method that uses System.out.println to print out all the instance variables.

4. Add a main method that constructs at least 3 Student objects using the 3 different constructors and then calls their print() methods.

**▶ ActiveCode `code6_2_3`**（Programming Challenge，有自動測試）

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

<details><summary>自動測試</summary>

```java
// Test Code for Lesson 5.2.1 - Challenge - Student
 import static org.junit.Assert.*;
 import org.junit.After;
 import org.junit.Before;
 import org.junit.Test;

 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     public RunestoneTests() {
         super("Student");

         Object[] values = new Object[]{"Name", 0};
         setDefaultValues(values);
     }

     @Test
     public void testDefaultConstructor()
     {
         String output = checkDefaultConstructor();
         String expect = "pass";

         boolean passed = getResults(expect, output, "Checking default constructor");
         assertTrue(passed);
     }

     @Test
     public void testConstructor4()
     {
         String output = checkConstructor(4);
         String expect = "pass";

         boolean passed = getResults(expect, output, "Checking constructor with 4 parameters");
         assertTrue(passed);
     }

     @Test
     public void testConstructor1()
     {
         String output = checkConstructor(1);
         String expect = "pass";

         boolean passed = getResults(expect, output, "Checking constructor with 1 parameter");
         assertTrue(passed);
     }

     @Test
     public void testPrivateVariables()
     {
         String expect = "4 Private";
         String output = testPrivateInstanceVariables();

         boolean passed = getResults(expect, output, "Checking Private Instance Variable(s)");
         assertTrue(passed);
     }

     @Test
     public void testPrint()
     {
         String output = getMethodOutput("print");
         String expect = "More than 15 characters";
         String actual = " than 15 characters";

         if (output.length() < 15) {
             actual = "Less" + actual;
         } else {
             actual = "More" + actual;
         }
         boolean passed = getResults(expect, actual, "Checking print method");
         assertTrue(passed);
     }

     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");//.split("\n");
         String expect = "3+ line(s) of text";
         String actual = " line(s) of text";
         int len = output.split("\n").length;

         if (output.length() > 0) {
             actual = len + actual;
         } else {
             actual = output.length() + actual;
         }
         boolean passed = len >= 3;

         getResults(expect, actual, "Checking output", passed);
         assertTrue(passed);
     }
 }
```

</details>

### Practice

**❓ 選擇題 `q6_2_5`**

Consider the definition of the Cat class below. The class uses the instance variable isSenior to indicate whether a cat is old enough to be considered a senior cat or not.

```java
public class Cat
{
    private String name;
    private int age;
    private boolean isSenior;
    public Cat(String n, int a)
    {
        name = n;
        age = a;
        if (age >= 10)
        {
            isSenior = true;
        }
        else
        {
            isSenior = false;
        }
    }
}
```

Which of the following statements will create a Cat object that represents a cat that is considered a senior cat?

- Cat c = new Cat ("Oliver", 7);

  - The age 7 is less than 10, so this cat would not be considered a senior cat.

- Cat c = new Cat ("Max", "15");

  - An integer should be passed in as the second parameter, not a string.

- Cat c = new Cat ("Spots", true);

  - An integer should be passed in as the second parameter, not a boolean.

- Cat c = new Cat ("Whiskers", 10);

  + Correct!

- Cat c = new Cat ("Bella", isSenior);

  - An integer should be passed in as the second parameter and isSenior would be undefined outside of the class.

**❓ 選擇題 `q6_2_6`**

Consider the following class definition. Each object of the class Cat will store the cat’s name as name, the cat’s age as age, and the number of kittens the cat has as kittens. Which of the following code segments, found in a class other than Cat, can be used to create a cat that is 5 years old with no kittens?

```java
public class Cat
{
    private String name;
    private int age;
    private int kittens;

    public Cat(String n, int a, int k)
    {
        name = n;
        age = a;
        kittens = k;
    }
    public Cat(String n, int a)
    {
        name = n;
        age = a;
        kittens = 0;
    }
    /* Other methods not shown */
}

I.   Cat c = new Cat("Sprinkles", 5, 0);
II.  Cat c = new Cat("Lucy", 0, 5);
III. Cat c = new Cat("Luna", 5);
```

- 　 (a) I only  — *Option III can also create a correct Cat instance.*
- 　 (b) II only  — *Option II will create a cat that is 0 years old with 5 kittens.*
- 　 (c) III only  — *Option I can also create a correct Cat instance.*
- ✔ (d) I and III only  — *Good job!*
- 　 (e) I, II and III  — *Option II will create a cat that is 0 years old with 5 kittens.*

**❓ 選擇題 `q6_2_7`**

Consider the following class definition.

```java
public class Cat
{
    private String color;
    private boolean isHungry;
    /* missing constructor */
}
```

The following statement appears in a method in a class other than Cat. It is intended to create a new Cat object c with its attributes set to "black" and true. Which of the following can be used to replace  **missing constructor code** in the class definition so that the object c below is correctly created?

```java
Cat c = new Cat("black", true);
```

- .. code-block:: java

    public Cat(String c, boolean h)
    {
        c = "black";
        h = true;
    }

  - The constructor should be changing the instance variables, not the local variables.

- .. code-block:: java

    public Cat(String c, boolean h)
    {
        c = "black";
        h = "true";
    }

  - The constructor should be changing the instance variables, not the local variables.

- .. code-block:: java

    public Cat(String c, boolean h)
    {
        c = color;
        h = isHungry;
    }

  - The constructor should be changing the instance variables, not the local variables.

- .. code-block:: java

    public Cat(String c, boolean h)
    {
        color = black;
        isHungry = true;
    }

  - The constructor should be using  the local variables to set the instance variables.

- .. code-block:: java

    public Cat(String c, boolean h)
    {
        color = c;
        isHungry = h;
    }

  + Correct!

### Summary

- **Constructors** are used to set the initial state of an object, which includes initial values for all instance variables.

- When no constructor is written, Java provides a no-argument **default constructor**, and the instance variables are set to their default values (0 for int and double, null for objects like String).

- Constructor parameters are local variables to the constructor and provide data to initialize instance variables.

---

<!-- source: Unit6-Writing-Classes/topic-6-3-comments-conditions.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-3-comments-conditions.html)

## Comments and Conditions

### Comments

Recall there are 3 types of comments in Java:

1. `//` Single line comment
2. `/*` Multiline comment `*/`
3. `/**` Documentation comment `*/`

There is also a special version of the multi-line comment, `/**`  `*/`, called the documentation comment.
The javadoc  tool will pull out all of these
comments to make documentation of a class as a web page.
It's a good idea to use the documentation comment in front of classes, methods, and instance
variables in case you want ot use this tool.

```java
/**
* MyClass.java
* @author My Name
* @since Date
* This class keeps track of the max score.
*/
public class MyClass()
{
   private int max = 10; // this keeps track of the max score
   /* The print() method prints out the max */
   public print() {  System.out.println(max); }
```

### Preconditions and  Postconditions

If you recall from Unit 5, is a good idea to keep in mind the **preconditions** and the **postconditions** for
each method and write them in the comments.
A precondition is a condition that must be true for your method code to work,
for example the assumption that the parameters have values and are not null.
The methods could check for these preconditions, but they do not have to.
The precondition is what the method expects in order to do its job properly.

A postcondition is a condition that is true after running the method.
It is what the method promises to do. Postconditions describe the outcome of running the method,
for example what is being returned or the changes to the instance variables.
These assumptions are very useful to other programmers who want to use your class and get the correct results.

Here is an example of preconditions, postconditions, and @param in the Turtle code that we have used in the past for our drawing turtles.

```java
/**
  * Constructor that takes the x and y position for the
  * turtle
  * Preconditions: parameters x and y are coordinates from 0 to
  *    the width and height of the world.
  * Postconditions: the turtle is placed in (x,y) coordinates
  * @param x the x position to place the turtle
  * @param y the y position to place the turtle
  */
 public Turtle(int x, int y)
 {
   xPos = x;
   yPos = y;
 }
```

 **Coding Exercise**

Try to break the preconditions of the Turtle constructor below. Does the Turtle constructor behave properly if you break the preconditions that x and y are between 0 and 300. Try giving the Turtle constructor  x and y values out of these ranges. What happens? Does the method give good results? Does it give any warnings? What about the t.forward() method? Does it have any preconditions that you can break?

(If the code below does not work for you, you can copy the code into  this repl link (refresh page after forking and if it gets stuck) or download the files github to use in your own IDE.)

**▶ ActiveCode `code6_3_1`**（課文內練習，有自動測試）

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

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

public class RunestoneTests extends CodeTestHelper
{
    public RunestoneTests() {
        super("TurtlePreconditions");
    }

    @Test
    public void test1()
    {
        String orig = "import java.util.*;\nimport java.awt.*;\n\npublic class TurtlePreconditions\n{\n  public static void main(String[] args)\n  {\n      World world = new World(300,300);\n      // Change 0,0 to other values outside of 0-300 to break the preconditions and see what happens\n      Turtle t = new Turtle(0,0,world);\n      t.turnRight();\n      world.show(true);\n  }\n}";
        boolean passed = codeChanged(orig);
        assertTrue(passed);
    }
}
```

</details>

The Turtle constructor's precondition is that x and y should be between 0 and the width and height of the world. If it receives values out of this range, it sets x and y to the closest legal values that it can so that the turtle appears just at the edge of the world. Similarly, the forward() method will not allow the turtle to leave the world.

 **Check your understanding**

**❓ 選擇題 `q6_3_1`**

Consider the following class definition.

```java
   public class TestScore
   {
       private String studentName;
       private double score;
       private double extraCredit;

       public TestScore (String n, double s, double ec)
       {
           studentName = n;
           score = s;
           extraCredit = ec;
       }
       /* Other methods not shown */
   }

Which of the following preconditions are reasonable for the TestScore constructor?
```

- 　 (a) /* Precondition: s <= 0 */  — *It is not reasonable the s which sets the score should be negative.*
- 　 (b) /* Precondition: score >= 0 */  — *The precondition should be about the parameters of the constructor. score is not the parameter variable.*
- ✔ (c) /* Precondition: s and ec >= 0 */  — *Correct. It is reasonable that the score and extraCredit should be set to positive values using the parameters s and ec.*
- ✔ (d) /* Precondition: n is not the empty String */  — *Correct. It is reasonable that the parameter n which sets the name should be not empty. *
- 　 (e) /* Precondition: studentName is not the empty String */  — *The precondition should be about the parameters of the constructor. score is not the parameter variable.*

### Software Validity and Use-Case Diagrams

Determining the preconditions and postconditions help us to test our code and determine the **validity** of our software.  Software validity tests whether the software does what it is supposed to do before it is released. This is sometimes very important. For example, if the code is part of a satellite going to outerspace or is going to be used in an emergency condition, we want to test it thoroughly and make sure it works and is valid before it is put into use.

Good software testers actually try to break the code! They try all kinds of input to see what the software will do because you never know what users will try or what conditions there will be. So, always think what the preconditions of your code are and see what happens when you break them, and then see if you can protect or warn against that.

Preconditions and postconditions can also help us to design better software systems. Software designers often first draw a high-level **Use-Case Diagram** of a system that shows the different ways that a user might interact with a system before they build it. Here is a simple Use-Case Diagram of a restaurant system. It shows 2 actors in the system: the customer and the staff at the restaurant, and 3 use-cases in circles. A **Use-case** is a particular user interaction or situation in the system or software, and they often become methods in the program.

![Use Case Diagram](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/use-case-restaurant.png)
*Figure 1: Use-Case Diagram of a Restaurant System*

After drawing a Use-Case Diagram, designers write down the preconditions and the postconditions for each Use-Case. Often the successful post-condition for one use-case becomes the preconditions for the next use-case. For example, for the "Order Food" and "Eat Food" Use Cases:

- Preconditions for "Order Food": Customer enters restaurant. Staff is ready to take the order.
- Postconditions for "Order Food": Customer orders the food. Staff takes the order.
- Preconditions for "Eat Food": Customer has already ordered food. Staff has delivered food.
- Postcondition for "Eat Food": Customer eats the food.

 **Check your understanding**

**✏️ 簡答題 `q6_3_2`**
What are the preconditions and postconditions of the use-case "Pay for food"? Remember that these are often related to the other use-case conditions "order food" and "eat food".

### Agile Software Development

There are many different models for software development. The **waterfall model**, developed in the 1970s, is a step by step model where each phase is finished before the next phase begins. This model has recently been criticized because it is not very adaptable. The more recent **Agile** development model involves iterative, incremental development where  teams works in short 2-3 week **sprints** to completely develop, test, and release a component of the project to the customer for feedback. It is very adaptable as project requirements change because of early testing, immediate customer feedback and collaboration.

![](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/waterfallVsAgile.png)
*Figure 2: Waterfall vs Agile Models *

One very popular type of agile development is called **Scrum**. The following short video describes software development  with Scrum.

▶ 影片：https://www.youtube.com/watch?v=TRcReyRYIMg

 Group Exercise

###  Programming Challenge : Comments and Conditions

Come up with 4 steps that a user must do to purchase a product, for example a book on Java, in an online store, and list the preconditions and postconditions for each step. You could pretend to buy something online to come up with the steps. (You could use an online drawing tool like Creately.com (choose Use-Case Diagrams) to draw a Use-Case diagram for the Online Store System, but it is not required). Don't forget to list  the preconditions and postconditions for each step.  You can type in your answer below.

**✏️ 簡答題 `q6_3_3`**
Write down 4 steps that a user must do to purchase a product, for example a book on Java, in an online store, and list the preconditions and postconditions for each step.

Here is a simple class called User that could be used in an online store. Add good commenting to this code before the class, the instance variables, and the methods.

**▶ ActiveCode `code6_3_2`**（Programming Challenge，有自動測試）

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

<details><summary>自動測試</summary>

```java
// Test for 5.3.5 Comments
import static org.junit.Assert.*;
import org.junit.*;
import java.io.*;

import java.nio.file.Files;
import java.nio.file.Paths;

public class RunestoneTests extends CodeTestHelper
{
    private String program;

    @Test
    public void testMain()
    {
        String output = getMethodOutput("main");
        String expect = "Welcome guest!\nWelcome cooldude@gmail.com!";
        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);
    }

    @Test
    public void testClassComment() {
        program = getCodeWithComments();

        int index = program.indexOf("public class User");

        String beginning = program.substring(0, index-1).trim();
        String expected = "A comment starting with // or /* and not // comments?";
        //System.out.println(beginning);

        boolean pass = !beginning.startsWith("// comments") && isComment(beginning);

        boolean passed = getResults(expected, beginning, "Class comment", pass);
        assertTrue(passed);
    }

    @Test
    public void testVariablesComment() {
        program = getCodeWithComments();

        int start = program.indexOf("{") + 1;
        int end = program.indexOf("private String username");

        String comment = program.substring(start, end).trim();
        String expected = "A comment starting with // or /*";
        //System.out.println(beginning);

        boolean passed = getResults(expected, comment, "Variable comment", isComment(comment));
        assertTrue(passed);
    }

    @Test
    public void testDefaultConstructorComment() {
        program = getCodeWithComments();

        int start = program.indexOf("password;") + "password;".length() + 1;
        int end = program.indexOf("public User()");

        String comment = program.substring(start, end).trim();
        String expected = "A comment starting with // or /*";
        //System.out.println(beginning);

        boolean passed = getResults(expected, comment, "Default constructor comment", isComment(comment));
        assertTrue(passed);
    }

    @Test
    public void testConstructorComment() {
        program = getCodeWithComments();

        int start = program.indexOf("*1000);");
        start = program.indexOf("}", start) + 1;
        int end = program.indexOf("public User(String nameInit, String pwordInit)");

        String comment = program.substring(start, end).trim();
        String expected = "A comment starting with // or /*";
        //System.out.println(beginning);

        boolean passed = getResults(expected, comment, "Constructor comment", isComment(comment));
        assertTrue(passed);
    }

    @Test
    public void testWelcomeComment() {
        program = getCodeWithComments();

        int start = program.indexOf("password = pwordInit;");
        start = program.indexOf("}", start) + 1;
        int end = program.indexOf("public void welcome()");

        String comment = program.substring(start, end).trim();
        String expected = "A comment starting with // or /*";
        //System.out.println(beginning);

        boolean passed = getResults(expected, comment, "Welcome method comment", isComment(comment));
        assertTrue(passed);
    }

    @Test
    public void testMainComment() {
        program = getCodeWithComments();

        int start = program.indexOf("username + \"!\");");
        start = program.indexOf("}", start) + 1;
        int end = program.indexOf("public static void main");

        String comment = program.substring(start, end).trim();
        String expected = "A comment starting with // or /*";
        //System.out.println(beginning);

        boolean passed = getResults(expected, comment, "Main method comment", isComment(comment));
        assertTrue(passed);
    }

    private boolean isComment(String block) {
        if (!block.contains("\n") && block.startsWith("//"))
            return true;
        if (block.startsWith("/*") && block.endsWith("*/"))
            return true;
        return false;

    }
}
```

</details>

### Summary

- Comments are ignored by the compiler and are not executed when the program is run.

- Three types of comments in Java include `/* */`, which generates a block of comments, `//`, which generates a comment on one line, and `/** */`, which are Javadoc comments and are used to create API documentation.

- A precondition is a condition that must be true just prior to the execution of a section of program code in order for the method to behave as expected. There is no expectation that the method will check to ensure preconditions are satisfied.

- A postcondition is a condition that must always be true after the execution of a section of program code. Postconditions describe the outcome of the execution in terms of what is being returned or the state of an object.

- Programmers write method code to satisfy the postconditions when preconditions are met.

---

<!-- source: Unit6-Writing-Classes/topic-6-4-accessor-methods.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-4-accessor-methods.html)

## Accessor Methods

Since the instance variables in a class are usually marked as private to the class,
programmers provide public methods that allow safe access to the instance variable values in a class.
**Accessor methods**, also called **get methods** or **getters**, allow a way to get the
value of each instance variable from outside of the class.
In the next lesson, we will see **mutator methods**, also called **set methods** or **setters**, that
allow a way to change the values of the instance variables.
In Unit 2, we also used set/get methods with the Turtle class to get the Turtle object's width, height, xPosition, etc. or to change them.

Java programmers write get methods for each instance variable that look like the following.
Notice that the get method returns the instance variable's value and it has a return type
that is the same type as the variable that it is returning.

```java
 class ExampleTemplate {

   //Instance variable declaration
   private typeOfVar varName;

   // Accessor (getter) method template
   public typeOfVar getVarName()
   {
      return varName;
   }

}
```

Here's an example of an accessor method called getName() for the Student class which also
demonstrates how to call getName() using a Student object.

Notice the signature **does not include the keyword static**.
A static method does not have access to instance variables since it is not called on an object.  A non-static method
on the other hand must be called with an object, and therefore can access the instance variables.

```java
class Student {

  //Instance variable name
  private String name;

  /** getName() example
   *  @return name */
  public String getName()
  {
     return name;
  }

  public static void main(String[] args)
  {
     // To call a get method, use objectName.getVarName()
     Student s = new Student();
     System.out.println("Name: " + s.getName() );
  }
```

> **Note**
> Some common errors with methods that return values are:
>
> - Forgetting a return type like int before the method name.
> - Forgetting to use the return keyword to return a value at the end of the method.
> - Forgetting to do something with the value returned from a method (like saving it into a variable or printing it out).

Try the following code. Note that this active code window has 2 classes! The main method is in a separate **Tester** or **Driver** class. It does not have access to the private instance variables in the other Student class. Note that when you use multiple classes in an IDE, you usually put them in separate files, and you give the files the same name as the public class in them. In active code and IDEs, you can put 2 classes in 1 file, as demonstrated here, but only 1 of them can be public and have a main method in it. You can also view the fixed code in the Java visualizer1.

 **Coding Exercise**

**▶ ActiveCode `code6_4_1`**（課文內練習，有自動測試）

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
          String expect = "Name:Skyler\nEmail:skyler@sky.com\nID: 123456";
          boolean passed = getResults(expect, output, "Checking for expected output");
          assertTrue(passed);
      }

      @Test
      public void testMethodCall() throws IOException
      {
          String target = "s1.getEmail()";
          boolean passed = checkCodeContains("call to accessor method for email", target);
          assertTrue(passed);
      }
  }
```

</details>

There is a subtle difference in methods that return primitive types versus reference/object types. If the method is returning a primitive type like int, it returns a copy of the value. This is called **return by value**. This means the original value is not changed and it is a safe way to access the instance variables.

However, object variables really hold a reference to the object in memory. This is not the actual value, but its address in memory. So, if the method is returning an object like String, Java returns a copy of the object reference, not the value itself. Java was especially designed this way because objects tend to be large and we want to avoid copying large objects, so we just pass around references to the objects (their addresses in memory). So, when we call getName(), we actually get back a reference to the String for the name in memory.

### toString()

Another common method that returns a value is the toString() method which returns a String description of the instance variables of the object.

This method is called automatically to try to convert an object to a String when it is needed, for example in a print statement.

Here is the Student class again, but this time with a toString() method. Note that when we call System.out.println(s1); it will automatically call the toString() method to cast the object into a String. The toString() method will return a String that is then printed out. Watch how the control moves to the toString() method and then comes back to main in the Java visualizer or by using the Code Lens button.

**▶ ActiveCode `code6_4_2`**（課文內練習，有自動測試）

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
          String expect = "123456: Skyler, skyler@sky.com";
          boolean passed = getResults(expect, output, "Checking for expected output", true);
          assertTrue(passed);
      }
  }
```

</details>

###  Programming Challenge : Class Pet

You've been hired to create a software system for the Awesome Animal Clinic! They would like to keep track of their animal patients. Here are some attributes of the pets that they would like to track:

- Name
- Age
- Weight
- Type (dog, cat, lizard, etc.)
- Breed

1. Create a class that keeps track of the attributes above for pet records at the animal clinic. Decide what instance variables are needed and their data types. Make sure you use int, double, and String data types. Make the instance variables private.

2. Create 2 constructors, one with no parameters and one with many parameters to initialize all the instance variables.

3. Create Accessor (get) methods for each of the instance variables.

4. Create a toString() method that returns all the information in a pet record.

5. In the main method below, create 3 pet objects and call their constructors, accessor methods, and toString methods to test all of your methods.

6. Make sure you use good commenting!

**▶ ActiveCode `code6_4_3`**（Programming Challenge）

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

### Practice

**❓ 選擇題 `q6_4_1`**

 Consider the following Party class. The getNumOfPeople method is intended to allow methods in other classes to access a Party object’s numOfPeople instance variable value; however, it does not work as intended. Which of the following best explains why the getNumOfPeople method does NOT work as intended?

```java
public class Party
{
    private int numOfPeople;

    public Party(int num)
    {
        numOfPeople = num;
    }

    private int getNumOfPeople()
    {
        return numOfPeople;
    }
}
```

- ✔ (a) The getNumOfPeople method should be declared as public.  — *Correct, accessor methods should be public so they can be accessed from outside the class.*
- 　 (b) The return type of the getNumOfPeople method should be void.  — *The method return type should stay as int.*
- 　 (c) The getNumOfPeople method should have at least one parameter.  — *This method should not have any parameters*
- 　 (d) The variable numOfPeople is not declared inside the getNumOfPeople method.  — *This is an instance variable and should be declared outside.*
- 　 (e) The instance variable num should be returned instead of numOfPeople,  which is local to the constructor.  — *The numOfPeople variable is correctly returned.*

**❓ 選擇題 `q6_4_2`**

Consider the following class definition. The class does not compile.

```java
public class Student
{
    private int id;
    public getId()
    {
        return id;
    }
    // Constructor not shown
}
```

The accessor method getId is intended to return the id of a Student object. Which of the following best explains why the class does not compile?

- The id instance variable should be public.

  - Instance variables should be private.

- The getId method should be declared as private.

  - Accessor methods should be public methods.

- The getId method requires a parameter.

  - Accessor methods usually do not require parameters.

- The return type of the getId method needs to be defined as void.

  - void is not the correct return type.

- The return type of the getId method needs to be defined as int.

  + Correct! Accessor methods have a return type of the instance variable they are returning.

### Summary

- An accessor method allows other objects to obtain the value of instance variables or static variables.

- A non-void method returns a single value. Its header includes the return type in place of the keyword void.

- Accessor methods that return primitive types use "return by value" where a copy of the value is returned.

- When the return expression is a reference to an object, a copy of that reference is returned, not a copy of the object.

- The return keyword is used to return the flow of control to the point immediately following where the method or constructor was called.

- The toString method is an overridden method that is included in classes to provide a description of a specific object. It generally includes what values are stored in the instance data of the object.

- If System.out.print or System.out.println is passed an object, that object’s toString method is called, and the returned string is printed.

---

<!-- source: Unit6-Writing-Classes/topic-6-5-mutator-methods.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-5-mutator-methods.html)

## Mutator Methods

Corresponding to each get method, programmers also provide a public **set method** to change the value of a private instance variable in a class. These are called **mutator methods** (or settters or set or modifier methods). They are **void methods** meaning that they do not return a value, but they do take a **parameter**, the new value for the instance variable. Here are some examples of how to write a set method for an instance variable:

```java
class ExampleTemplate {

    //Instance variable declaration
    private typeOfVar varName;

    // Mutator (setter) method template
    public void setVarName(typeOfVar newValue)
    {
       varName = newValue;
    }
}
```

Here's an example of the Student class with a mutator method called setName():

```java
class Student {

   //Instance variable name
   private String name;

   /** setName sets name to newName
    *  @param newName                */
   public void setName(String newName)
   {
      name = newName;
   }

   public static void main(String[] args)
   {
      // To call a set method, use objectName.setVar(newValue)
      Student s = new Student();
      s.setName("Ayanna");
   }
  }
```

Notice the difference between set (mutator) and get (accessor) methods in the following figure. Getters return an instance variable's value and have the same return type as this variable and no parameters. Setters have a void return type and take a new value as a parameter to change the value of the instance variable.

![](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/get-set-comparison.png)
*Figure 1: Comparison of set and get methods*

 **Coding Exercise**

Try the Student class below which this time has set methods added. You will need to fix one error. The main method is in a separate Tester class and does not have access to the private instance variables in the other Student class. Change the main method so that it uses a public mutator method (set method) to access the value instead.

**▶ ActiveCode `code6_5_1`**（課文內練習）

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

 **Check your understanding**

**❓ 選擇題 `q6_5_1`**

Consider the class Party which keeps track of the number of people at the party.

```java
public class Party
{
    //number of people at the party
    private int numOfPeople;

    /* Missing header of set method */
    {
        numOfPeople = people;
    }
}
```

Which of the following method signatures could replace the missing header for the set method in the code above so that the method will work as intended?

- public int getNum(int people)

  - The set method should not have a return value and is usually named set, not get.

- public int setNum()

  - The set method should not have a return value and needs a parameter.

- public int setNum(int people)

  - The set method should not have a return value.

- public void setNum(int people)

  + Yes, the set method should take a parameter called people and have a void return value. The name of the set method is usually set followed by the full instance variable name, but it does not have to be an exact match.

- public int setNumOfPeople(int p)

  - The parameter of this set method should be called people in order to match the code in the method body.

**✏️ 配對題 `q6_5_2`**
Drag the definition from the left and drop it on the correct word on the right.  Click the "Check Me" button to see if you are correct.
- gets and returns the value of an instance variable ↔ accessor method
- sets the instance variable to a value in its parameter ↔ mutator method
- initializes the instance variables to values ↔ constructor
- accessible from outside the class ↔ public
- accessible only inside the class ↔ private

Mutator methods do not have to have a name with "set" in it, although most do. They can be any methods that change the value of an instance
variable or a static variable in the class.

###  Programming Challenge : Class Pet Setters

![Animal Clinic](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/animalclinic.png)

1. Copy your Awesome Animal Clinic Pet class from the last lesson into this Active Code window.
2. Add set methods for each of the 5 instance variables. Make sure you use good commenting!
3. Test each of the set methods in the main method.

**▶ ActiveCode `code6_5_2`**（Programming Challenge）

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

### Practice

**❓ 選擇題 `q6_5_3`**

Consider the following class definition.

```java
public class Liquid
{
    private int currentTemp;

    public Liquid(int temp)
    {
        currentTemp = temp;
    }

    public void resetTemp()
    {
        currentTemp = newTemp;
    }
}
```

Which of the following best identifies the reason the class does not compile?

- The constructor header does not have a return type.

  - The constructor should not have a return type.

- The resetTemp method is missing a return type.

  - Mutator methods usually have a void return type.

- The constructor should not have a parameter.

  - Constructors can have parameters.

- The resetTemp method should have a parameter.

  + Correct! The resetTemp method should have a parameter for the newTemp value to set the currentTemp.

- The instance variable currentTemp should be public instead of private.

  - Instance variables should be private variables.

**❓ 選擇題 `q6_5_4`**

In the Party class below, the addPeople method is intended to increase the value of the instance variable numOfPeople by the value of the parameter additionalPeople. The method does not work as intended.

```java
public class Party
{
    private int numOfPeople;

    public Party(int n)
    {
        numOfPeople = n;
    }

    public int addPeople(int additionalPeople) // Line 10
    {
        numOfPeople += additionalPeople; // Line 12
    }
}
```

Which of the following changes should be made so that the class definition compiles without error and the method addPeople works as intended?

- 　 (a) Replace line 12 with numOfPeople = additionalPeople;  — *This method should add additionalPeople to numOfPeople.*
- 　 (b) Replace line 12 with return additionalPeople;  — *This method should add additionalPeople to numOfPeople.*
- 　 (c) Replace line 12 with additionalPeople += 3;  — *This method should add additionalPeople to numOfPeople.*
- 　 (d) Replace line 10 with public addPeople (int additionalPeople)  — *Mutator methods should have a void return type.*
- ✔ (e) Replace line 10 with public void addPeople(int additionalPeople)  — *Mutator methods should have a void return type.*

### Summary

- A void method does not return a value. Its header contains the keyword void before the method name.

- A **mutator method** is often a void method that changes the values of instance variables or static variables.

---

<!-- source: Unit6-Writing-Classes/topic-6-6-writing-methods.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-6-writing-methods.html)

## Writing Instance Methods

In Unit 5 you saw how to write **static methods**.  A static method is also referred to as a **class method**, and it is called
without an object.  Because of this, static methods can't access y attributes (instance variables) or other non-static methods without first
creating an object.

Non-static methods, which we will refer to  as **instance methods** or **object methods**
are called using an object and therefore have access to an object's instance variables.
Note the method header will not include the keyword static.

There are three steps to creating and calling an instance method:

1. **Object of the Class**: Declare an object of your class in the main method or from outside the class.

```java
// Step 1: declare an object in main or from outside the class
Classname objectName = new Classname();
```

2. **Method Definition**:  write the method's **header** and **body** code like below:

```java
// Step 3: Define the method in the class
// method header
public void methodName()
{
      // method body for the code
}
```

3. **Method Call**: whenever you want to use the method, call objectName.methodName();

```java
// Step 2: call the object's method
objectName.methodName(); //Step 2
```

How is this different than calling a static method?  Notice the object reference and dot notation before the method name.
Since the method may set and get instance variables, you must call the method on an actual instance of the class.

### Practice

**❓ 選擇題 `q6_6_1`**

Consider the following class, which uses the instance variable dollars to represent the money in a wallet in dollars.

```java
public class Wallet
{
    private double dollars;

    public double putMoneyInWallet(int amount)
    {
        /* missing code */
    }
}
```

The putMoneyInWallet method is intended to increase the dollars in the wallet by the parameter amount and then return the updated dollars in the wallet. Which of the following code segments should replace  *missing code* so that the putMoneyInWallet method will work as intended?

- .. code-block:: java

    amount += dollars;
    return dollars;

  - dollars should be incremented by amount.

- .. code-block:: java

    dollars = amount;
    return amount;

  - dollars should be incremented by amount.

- .. code-block:: java

    dollars += amount;
    return dollars;

  + Correct.

- .. code-block:: java

    dollars = dollars + amount;
    return amount;

  - amount is returned instead of dollars.

- .. code-block:: java

    amount = dollars + amount;
    return dollars;

  - dollars should be incremented by amount.

**❓ 選擇題 `q6_6_2`**

Consider the Liquid class below.

```java
public class Liquid
{
    private int currentTemp;
    private int boilingPoint;

    public Liquid(int ct, int bp)
    {
        currentTemp = ct;
        boilingPoint = bp;
    }

    public boolean isBoiling(int amount)
    {
        /* missing code */
    }
}
```

The isBoiling method is intended to return true if increasing the currentTemp by the parameter amount is greater than or equal to the boilingPoint, or otherwise return false. Which of the following code segments can replace *missing code* to ensure that the isBoiling method works as intended?

```java
I.   if (currentTemp + amount < boilingPoint)
     {
         return false;
     }
     else
     {
         return true;
     }
II.  if (amount > currentTemp)
     {
         return false;
     }
     else
     {
         return currentTemp;
     }
III. if (amount + currentTemp >= boilingPoint)
     {
         return true;
     }
     else
     {
         return false;
     }
```

- I only

  - I would work but it is not the only code that would work.

- II only

  - II does not check against the boilingPoint and does not return only boolean values.

- III only

  - III would work but it is not the only code that would work.

- I and III only.

  + Correct!

- I, II, III

  - II does not check against the boilingPoint and does not return only boolean values.

### Summary

- **Procedural Abstraction** (creating methods) reduces the complexity and repetition of code. We can name a block of code as a method and call it whenever we need it, abstracting away the details of how it works.

- A programmer breaks down a large problem into smaller subproblems by creating methods to solve each individual subproblem.

- To write methods, write a **method definition** with a **method signature** like "public void chorus()" and a **method body** in {} and method calls using an object.the method name and arguments whenever you need it to do its job.

- To call an object's method, you must use the object name and the dot (.) operator followed by the method name, for example **object.method();**

- When you call a method, you can give or pass in **arguments** or **actual parameters** to it inside the parentheses **object.method(arguments)**. The arguments are saved in local **formal parameter** variables that are declared in the method header, for example: public void method(type param1, type param2) { ... }.

- Values provided in the arguments in a method call need to correspond to the order and type of the parameters in the method signature.

- When an actual parameter is a primitive value, the formal parameter is initialized with a copy of that value. Changes to the formal parameter have no effect on the corresponding actual parameter.

- When an actual parameter is a reference to an object, the formal parameter is initialized with a copy of that reference, not a copy of the object. The formal parameter and the actual parameter are then aliases, both refering to the same object.

-  When an actual parameter is a reference to an object, the method or constructor could use this reference to alter the state of the original object. However, it is good programming practice to not modify mutable objects that are passed as parameters unless required in the specification.

---

<!-- source: Unit6-Writing-Classes/topic-6-7-static-vars-methods.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-7-static-vars-methods.html)

## Static Variables and Methods

In Unit 2, we explored the Math class and its many static methods like Math.random(), and we've always used a main method which is static. In this lesson, you will learn to write your own static variables and methods.

- **Static** variables and methods belong to a class and are called with the Class Name rather than using object variables, like ClassName.methodName();

- If you are calling a static method from within the same class, you can leave off the Classname and dot notation as we saw in Unit 5.

- There is only one copy of a static variable or method for the whole class. For example, the main method is static because there should only be 1 main method.

- Static methods can be public or private.

- The static keyword is placed right after the public/private modifier and right before the type of variables and methods in their declarations.

- A static method does not have a **this** variable, since it is not called with an object.

```java
class ClassName {
  // static variable
  public static type variableName;

  // static method
  public static returnType methodName(parameters) {
        // implementation not shown
  }
}
// To call a static method or variable, use the Class Name
System.out.println(ClassName.staticVariable);
ClassName.staticMethod();
```

Static methods only have access to other static variables and static methods (unless the static method creates an object through which to access instance variables and methods).
Static methods cannot access or change the values of instance variables or use the "this" reference (since there is no calling object for them), and static methods cannot call non-static methods. However, non-static methods have access to all variables (instance or static) and methods (static or non-static) in the class.

Since there is only 1 copy of a static variable or method, static variables are often used to count how many objects are generated. In the following class Person, there is a static variable called personCounter that is incremented each time the Person constructor is called to initialize a new Person object. The static method printCounter() prints out its value.  You can also watch how it works in the Java visualizer by clicking the CodeLens button below.

**▶ ActiveCode `code6_7_1`**（課文內練習，有自動測試）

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
          String expect = "Person counter: 2";
          boolean passed = getResults(expect, output, "Expected output from main", true);
          assertTrue(passed);
      }
  }
```

</details>

Another common use for static variables is the keep track of a minimum or maximum value or an average of the values in a collection of objects.

 **Check Your Understanding**

**❓ 選擇題 `q6_7_1`**

Consider the class Temperature below which has a static variable. What is the output of the main method below?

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

   public static void main(String[] args)
   {
        Temperature t1 = new Temperature(75);
        Temperature t2 = new Temperature(100);
        Temperature t3 = new Temperature(65);
        System.out.println("Max Temp: " + Temperature.maxTemp);
   }
 }
```

- Max Temp: 0

  - maxTemp is changed in each call to the Temperature() constructor.

- There is a compiler error because the static variable maxTemp cannot be used inside a non-static constructor.

  - Non-static methods and constructors can use any instance or static variables in the class.

- Max Temp: 100

  + Yes, maxTemp is initialized to 0 and then changed to 75 and then 100 by the constructor calls.

- Max Temp: 75

  - maxTemp will be changed to 100 by the second constructor call since 100 > 75.

- Max Temp: 65

  - maxTemp will not be changed to 65 by the third constructor call because 67 is not > 100.

You can see this code in action in the visualizer2.

 **Coding Exercise**

**▶ ActiveCode `code6_7_2`**（課文內練習，有自動測試）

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

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
 import org.junit.*;
 import java.io.*;

 public class RunestoneTests extends CodeTestHelper
 {
     @Test
     public void testCodeContains1()
     {

         boolean passed = checkCodeContains("return type of printMax()", "public static void printMax()");
         assertTrue(passed);
     }

      @Test
     public void testCodeContains2()
     {

         boolean passed = checkCodeContains("static variable maxTemp in static function", "System.out.println(maxTemp);");
         assertTrue(passed);
     }

     @Test
     public void testMain() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "100.0";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

###  Programming Challenge : Static Song and counter

In Unit 5-2, we wrote a class with a static method to print out the verses in the Old MacDonald song.
Notice that this is a class where
there are no instance variables and we don't really need to generate multiple objects.
With students or pets, it makes sense to have multiple objects.
With the Song, we were able to make the verse method static and have just 1 copy.

**▶ ActiveCode `code6_7_3`**（Programming Challenge）

Add a static variable to the Song class that keeps track of the number of verses.
Increment this variable each time the method to print a verse is called and print it out.
Update the main method to add a few more verses (pig says oink, chicken says cluck) and rerun the program.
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

### Summary

- Static methods and variables include the keyword static  before their name in the header or declaration. They can be public or private.

- Static variables belong to the class, with all objects of a class sharing a single static variable.

- Static methods are associated with the class, not objects of the class.

- Static variables are used with the class name and the dot operator, since they are associated with a class, not objects of a class.

- Static methods cannot access or change the values of instance variables, but they can access or change the values of static variables.

- Static methods cannot call non-static methods.

---

<!-- source: Unit6-Writing-Classes/topic-6-8-scope-access.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-8-scope-access.html)

## Scope and Access

The **scope** of a variable is defined as where a variable is accessible or can be used. The scope is determined by where you declare the variable when you write your programs. When you declare a variable, look for the closest enclosing curly brackets { } -- this is its scope.

Java has 3 levels of scope that correspond to different types of variables:

- **Class Level Scope** for **instance variables** inside a class.

- **Method Level Scope** for **local variables** (including **parameter variables**) inside a method.

- **Block Level Scope** for **loop variables** and other local variables defined inside of blocks of code with { }.

The image below shows these 3 levels of scope.

![Scope Levels](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/scopeDiagram.png)
*Figure 1: Class, Method, and Block Level Scope*

 Check Your Understanding

**✏️ 點選題 `q6_8_1`**：Click on all the variable declarations that are at Class Level Scope.
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
:click-incorrect:public class Name {:endclick:

    :click-correct:private String first;:endclick:
    :click-correct:public String last;:endclick:

    :click-incorrect:public Name(String theFirst, String theLast) {:endclick:
        :click-incorrect:String firstName = theFirst;:endclick:
        :click-incorrect:first = firstName;:endclick:
        :click-incorrect:last = theLast;:endclick:
     :click-incorrect:}:endclick:
:click-incorrect:}:endclick:
```

**✏️ 點選題 `q6_8_2`**：Click on all the variable declarations that are at Method Level Scope.
（`:click-correct:` 是正確答案，`:click-incorrect:` 是錯的）
```java
:click-incorrect:public class Name {:endclick:

    :click-incorrect:private String first;:endclick:
    :click-incorrect:public String last;:endclick:

    :click-correct:public Name(String theFirst, String theLast) {:endclick:
        :click-correct:String firstName = theFirst;:endclick:
        :click-incorrect:first = firstName;:endclick:
        :click-incorrect:last = theLast;:endclick:
     :click-incorrect:}:endclick:
:click-incorrect:}:endclick:
```

**Local variables** are variables that are declared inside a method, usually at the top of the method. These variables can only be used within the method and do not exist outside of the method. Parameter variables are also considered local variables that only exist for that method. It's good practice to keep any variables that are used by just one method as local variables in that method.

Instance variables at class scope are shared by all the methods in the class and can be marked as public or private with respect to their access outside of the class. They have Class scope regardless of whether they are public or private.

Another way to look at scope is that a variable's scope is where it lives and exists. You cannot use the variable in code outside of its scope. The variable does not exist outside of its scope.

 **Coding Exercise**

**▶ ActiveCode `code6_8_1`**（課文內練習）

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

If there is a local variable with the same name as an instance variable, the variable name will refer to the local variable instead of the instance variable, as seen below. We'll see in the next lesson, that we can distinguish between the local variable and the instance variable using the keyword this to refer to this object's instance variables.

**▶ ActiveCode `code6_8_2`**（課文內練習）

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

###  Programming Challenge : Debugging

**▶ ActiveCode `code6_8_3`**（Programming Challenge）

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

### Practice

**❓ 選擇題 `q6_8_3`**

Consider the following class definitions. Which of the following best explains why the class will not compile?

```java
public class Party
{
    private int boxesOfFood;
    private int numOfPeople;

    public Party(int people, int foodBoxes)
    {
        numOfPeople = people;
        boxesOfFood = foodBoxes;
    }

    public void orderMoreFood(int additionalFoodBoxes)
    {
        int updatedAmountOfFood = boxesOfFood + additionalFoodBoxes;
        boxesOfFood = updatedAmountOfFood;
    }

    public void eatFoodBoxes(int eatenBoxes)
    {
        boxesOfFood = updatedAmountOfFood - eatenBoxes;
    }
}
```

- 　 (a) The class is missing an accessor method.  — *There is a scope violation.*
- 　 (b) The instance variables boxesOfFood and numOfPeople should be designated public instead of private.  — *There is a scope violation. Instance variables are usually private.*
- 　 (c) The return type for the Party constructor is missing.  — *There is a scope violation. Constructors do not have return types.*
- ✔ (d) The variable updatedAmountOfFood is not defined in eatFoodBoxes method.  — *There is a scope violation. The updatedAmountOfFood variable is a local variable in another method.*
- 　 (e) The Party class is missing a constructor  — *There is a scope violation.*

**❓ 選擇題 `q6_8_4`**

Consider the following class definition.

```java
public class Movie
{
    private int currentPrice;
    private int movieRating;

    public Movie(int p, int r)
    {
        currentPrice = p;
        movieRating = r;
    }

    public int getCurrentPrice()
    {
        int currentPrice = 16;
        return currentPrice;
    }

    public void printPrice()
    {
        System.out.println(getCurrentPrice());
    }
}
```

Which of the following reasons explains why the printPrice method is "broken" and only ever prints out a value of 16?

- The private variables currentPrice and movieRating are not properly initialized.

  - The constructor will initialize them.

- The private variables currentPrice and movieRating should have been declared public.

  - Instance variables should be private.

- The printPrice method should have been declared as private.

  - Methods are usually public.

- currentPrice is declared as a local variable in the getCurrentPrice method and set to 16, and will be used instead of the instance variable currentPrice.

  + Correct!

- The currentPrice instance variable does not have a value.

  - Accessor methods are usually public.

### Summary

- **Scope** is defined as where a variable is accessible or can be used.

- Local variables can be declared in the body of constructors and methods. These variables may only be used within the constructor or method and cannot be declared to be public or private.

- When there is a local variable with the same name as an instance variable, the variable name will refer to the local variable instead of the instance variable.

- Formal parameters and variables declared in a method or constructor can only be used within that method or constructor.

---

<!-- source: Unit6-Writing-Classes/topic-6-9-this.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-9-this.html)

## this Keyword

The keyword **this** can be used in a class to refer to the current calling object.

For example, in the following Class Person, when we create an object p1 and call the constructor or p1.setEmail(), the word "this" refers to p1. And when we make the same method calls with object p2, "this" refers to p2.
Run the code below and also check it out in the Java visualizer which shows how this refers to different objects when the code is run.

**▶ ActiveCode `code6_9_1`**（課文內練習）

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

> **Note**
> Note that in the code above, this.name, this.email, and this.phoneNumber are equivalent to writing just name, email, and phoneNumber, but `this.variable` is a way to indicate that we are referring to the instance variables of this object instead of a local variable.

Static methods cannot refer to this or instance variables because they are called with the classname, not an object, so there is no this object.

The keyword this is sometimes used by programmers to distinguish between variables. Programmers can give the parameter variables the same names as the instance variables and this can distinguish them and avoid a naming conflict. For example, both the instance variable and the parameter variable are called name in the code below.

```java
// instance variables
private String name;

// constructor
public Person(String name)
{
   // Set this object's instance variable name to the parameter variable name
   this.name = name;
}
```

The **this** variable can be used anywhere you would use an object variable.  You can even pass it to another method as an argument. Consider the classes below, Pay and Overtime. The Pay class declares an Overtime object and passes in **this** (the current Pay object) to its constructor which computes the overtime with respect to that Pay object. Try this code in the Java visualizer2. Here is an image that shows how this and myPay and p all refer to the same object in memory.

![](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/thisTrace.png)

**▶ ActiveCode `code6_9_2`**（課文內練習）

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

 Check Your Understanding

**❓ 選擇題 `q6_9_1`**

Consider the following class definitions.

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
}

public class Overtime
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

The following code segment appears in a class other than Pay or Overtime.

```java
Pay one = new Pay(20.0);
one.calculatePayWithOvertime();
System.out.println(one.getPay());
```

What, if anything, is printed as a result of executing the code segment?

- 10.0

  - The pay starts at 20 and then increases with overtime.

- 15.0

  - If the pay started at 10, this would be the result.

- 20.0

  - The pay starts at 20 and then increases with overtime.

- 30.0

  + Correct! The pay starts at 20 and then increases with overtime by multiplying by 1.5.

- Nothing is printed because the code will not compile.

  - Incorrect. The code will compile.

###  Programming Challenge : Bank Account

![](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Figures/dollarSign.png)

- Create a class called BankAccount below that keeps track of the account holder's name, the account number, and the balance in the account. Make sure you use the appropriate data types for these.

- Write 2 constructors for the class that initialize the instance variables to default values and to given parameters. For the parameters, use the same variable names as your instance variables. Use the **this** keyword to distinguish between the instance variables and the parameter variables.

- Write a toString() method for the class. Use the **this** keyword to return the instance variables.

- Write a withdraw(amount) and deposit(amount) for the class. Withdraw should subtract the amount from the balance as long as there is enough money in the account (the balance is larger than the amount). Deposit should add the amount to the balance.  Use the **this** keyword to refer to the balance.

- Test your class below with a main method that creates a Bank Account object and calls its deposit and withdraw methods and prints out the object to test its toString() method.

**▶ ActiveCode `code6_9_3`**（Programming Challenge）

Create a class called BankAccount that keeps track of the account holder's name, the account number, and the balance in the account. Create 2 constructors, a toString() method, and withdraw(amount) and deposit(amount) methods. Test your class in a main method.
```java
public class BankAccount
{

}
```

### Practice

**❓ 選擇題 `q6_9_2`**

Consider the following class definitions.

```java
public class Liquid
{
    private int currentTemp;

    public Liquid (int ct)
    {
        currentTemp = ct;
    }

    public int getCurrentTemp()
    {
        return currentTemp;
    }

    public void addToJar(LiquidJar j)
    {
        j.addLiquid(this);
    }
}

public class LiquidJar
{
    private int totalTemp;

    public LiquidJar()
    {
      totalTemp = 0;
    }

    public void addLiquid(Liquid l)
    {
        totalTemp += l.getCurrentTemp();
    }

    public int getTotalTemp()
    {
        return totalTemp;
    }
    // Constructor not shown.
}
```

Consider the following code segment, which appears in a class other than Liquid or LiquidJar.

```java
Liquid water = new Liquid(50);
Liquid milk = new Liquid(15);

LiquidJar j = new LiquidJar();
water.addToJar(j);
milk.addToJar(j);
System.out.println(j.getTotalTemp());
```

What, if anything, is printed out after the execution of the code segment?

- 50

  - The liquid water has a temperature of 50 but more is added to the jar.

- 15

  - The liquid milk has a temperature of 15 but more is added to the jar.

- 65

  + Correct! The liquid water with a temperature of 50 and then the liquid milk with a temperature of 15 are added to the jar.

- Nothing, the code segment attempts to access the private variable currentTemp outside of its scope.

  - Incorrect. The currentTemp is never used outside its scope.

- Nothing, the code segment attempts to access the private variable totalTemp outside of its scope.

  - Incorrect. The totalTemp is never used outside its scope.

### Summary

- Within a non-static method or a constructor, the keyword this is a reference to the current object, the object whose method or constructor is being called.

- this.instanceVariable can be used to distinguish between this object's instance variables and local parameter variables that may have the same variable names.

- Static methods do not have a this reference.

- The this variable can be used anywhere you would use an object variable, even to pass it to another method as an argument.

---

<!-- source: Unit6-Writing-Classes/topic-6-10-social-impacts.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-10-social-impacts.html)

## Social Impacts of CS

We are living in an age of rapid development in technology and automation. Software and hardware developers increasingly have real impacts on people's lives. In computer science, we follow the following ACM professional code of ethics which includes guidelines such as "Avoid harm" and "Respect privacy".

However, sometimes programs have unintended consequences, and sometimes, it is hard to ensure **system reliability**, where everything will work as intended. Software developers also need to be aware of the legal implications and intellectual property laws.

The fields of **AI (Artificial Intelligence)** and **Machine Learning** increasingly pose ethical questions in our world. For example, self-driving cars that use machine learning to learn to follow lanes and avoid collisions could make our world much safer. Self-driving cars do not get distracted by text messages and don't drink and drive. However, what if the car needs to make an ethical decision about avoiding a collision with a pedestrian by causing an accident that may also lead to the loss of life? Who makes these decisions? The software? the programmers? If you were a programmer for a self-driving car, how would you approach such decisions? Here's a great Wired article about self-driving cars and ethical problems.

Another problem in machine learning is **bias** in algorithms or data. Machine learning software learns from lots of data examples, but the data in our world is often biased, and machines can then learn these biases.

Watch the following video1 about gender and race bias in face recognition algorithms by computer scientist Joy Buolamwini (MIT Media Lab and Algorithmic Justice League).

▶ 影片：https://www.youtube.com/watch?v=TWWsW1w-BVo

Here are some other interesting videos to watch about bias in algorithms:

###  Impacts of CS

hoose a software application that has social and ethical implications. Discuss the beneficial and harmful effects of this software application. Discuss the ethical problems that may arise and how programmers can try to avoid them. Prepare a presentation for your class.

### Summary

- While programs are typically designed to achieve a specific purpose, they may have unintended consequences.

- System reliability is limited. Programmers should make an effort to maximize system reliability.

- Legal issues and intellectual property concerns arise when creating programs.

- The creation of programs has impacts on society, economies, and culture. These impacts can be beneficial and/or harmful.

---

<!-- source: Unit6-Writing-Classes/topic-6-11-summary.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-11-summary.html)

## Unit 6 Summary

### Concept Summary

- **Class** - A class defines a type and is used to define what all objects of that class know and can do.
- **Compiler** - Software that translates the Java source code (ends in .java) into the Java class file (ends in .class).
- **Compile time error** - An error that is found during the compilation.  These are also called syntax errors.
- **Constructor** - Used to initialize fields in a newly created object.
- **Field** - A field holds data or a property - what an object knows or keeps track of.
- **Java** - A programming language that you can use to tell a computer what to do.
- **Main Method** - Where execution starts in a Java program.
- **Method** - Defines behavior - what an object can do.
- **Object** - Objects do the actual work in an object-oriented program.
- **Syntax Error** - A syntax error is an error in the specification of the program.

### Java Keyword Summary

- **class** - used to define a new class
- **public** - a visibility keyword which is used to control the classes that have access.  The keyword public means the code in any class has direct access.
- **private** - a visibility keyword which is used to control the classes that have access.  The keyword private means that only the code in the current class has direct access.

### Vocabulary Practice

**✏️ 配對題 `q6_11_1`**
Drag the definition from the left and drop it on the correct concept on the right.  Click the "Check Me" button to see if you are correct
- does the actual work in an object-oriented program. ↔ object
- defines a type ↔ class
- A programming language that you can use to tell a computer what to do. ↔ Java
- Translates a Java source file (ends in .java) into a Java class file (ends in .class) ↔ compiler

**✏️ 配對題 `q6_11_2`**
Drag the definition from the left and drop it on the correct concept on the right.  Click the "Check Me" button to see if you are correct.
- initializes the fields of an object after it has been created ↔ constructor
- defines behavior ↔ method
- holds data or a property ↔ field
- where execution starts ↔ main method

### Common Mistakes

- Forgetting to declare an object to call its methods.
- Forgetting to write get/set methods for private instance variables.
- Forgetting to write a constructor.
- Mismatch in name, number, type, order of arguments and return type between the  method definition and the method call.
- Forgetting data types for every argument in the method definition.
- Forgetting to use what the method returns.

---

<!-- source: Unit6-Writing-Classes/Exercises.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/Exercises.html)

## Exercises

**❓ 選擇題 `q6_12_1`**

The Liquid class will contain two double attributes for a liquid’s boiling point temperature and freezing point temperature. The class will also contain a constructor.

```java
public class Liquid
{
   /* missing code */
}
Which of the following replacements for /* missing code */ is the most appropriate
implementation of the class?
```

- .. code-block:: java

    private double boilingPoint;
    private double freezingPoint;
    public Liquid(double boilingPoint, double freezingPoint)
    { /* implementation not shown */ }

  + Correct! The instance variables should be private and the constructor and methods should be public.

- .. code-block:: java

    private double boilingPoint;
    private double freezingPoint;
    private Liquid(double boilingPoint, double freezingPoint)
    { /* implementation not shown */ }

  - Constructors should be public.

- .. code-block:: java

    private double boilingPoint;
    public double freezingPoint;
    private Liquid(double freezingPoint, double boilingPoint)
    { /* implementation not shown */ }

  - The instance variables should be private and the constructor and methods should be public.

- .. code-block:: java

    public double boilingPoint;
    public double freezingPoint;
    private Liquid(double boilingPoint, double freezingPoint)
    { /* implementation not shown */ }

  - The instance variables should be private and the constructor and methods should be public.

- .. code-block:: java

      public double freezingPoint;
      public double boilingPoint;
      public Liquid(double freezingPoint, double boilingPoint)
      { /* implementation not shown */ }

  - The instance variables should be private.

**❓ 選擇題 `q6_12_2`**

The Cat class below will contain two String attributes and one int attribute for name, color, and age; a constructor; and an adoptCat method. The adoptCat method is intended to be accessed outside the class.

```java
public class Cat
{
  /* missing code */
}
Which of the following replacements for /* missing code */ is the most appropriate
implementation of the class?
```

- .. code-block:: java

    private String name;
    private String color;
    private int age;
    public Cat()
    { /* implementation not shown */ }
    private void adoptCat(String n, String c, int a)
    { /* implementation not shown */ }

  - Method adoptCat() should be public.

- .. code-block:: java

    public String name;
    public String color;
    public int age;
    private Cat()
    { /* implementation not shown */ }
    private void adoptCat(String n, String c, int a)
    { /* implementation not shown */ }

  - Method and constructor should be public, and instance variables should be private.

- .. code-block:: java

    private String name;
    private String color;
    private int age;
    public Cat()
    { /* implementation not shown */ }
    public void adoptCat(String n, String c, int a)
    { /* implementation not shown */ }

  + Correct! Method and constructor should be public, and instance variables should be private.

- .. code-block:: java

    public String name;
    public String color;
    public int age;
    public Cat()
    { /* implementation not shown */ }
    public void adoptCat(String n, String c, int a)
    { /* implementation not shown */ }

  - Instance variables should be private.

- .. code-block:: java

    public String name;
    public String color;
    public int age;
    private Cat()
    { /* implementation not shown */ }
    public void adoptCat(String n, String c, int a)
    { /* implementation not shown */ }

  - Instance variables should be private, and the constructor should be public.

**❓ 選擇題 `q6_12_3`**

Consider the definition of the Party class below. The class uses the instance variable numOfPeople to indicate how many people are at the party.

```java
public class Party
{
    private int numOfPeople;
    private String partyHost;

    public Party (String name, int people)
    {
        partyHost = name;
        numOfPeople = people;
    }
}

Which of the following statements will create a Party object
that represents a party that has three people at it?
```

- Party p = new Party ("Natasha", "3");

  - An int should be passed in as the second parameter, not a String.

- Party p = new Party ("Eduardo", 3);

  + Correct

- Party p = new Party ("Emillio", "three");

  - An int should be passed in as the second parameter, not a string.

- Party p = new Party ("Bob", three);

  - The word three would be treated as an undeclared variable here.

- Party p = new Party ("Billie", "2+1");

  - Strings cannot perform addition.

**❓ 選擇題 `q6_12_4`**

Consider the following class definition. Each object of the class Party will store the party host’s name as partyHost, the number of people as numOfPeople, and the capacity that the event can hold as capacity. Which of the following code segments, found in a class other than Party, can be used to create a party hosted by Charlie without anyone there initially, but the place can hold 78 people ?

```java
public class Party
{
    private String partyHost;
    private int numOfPeople;
    private int capacity;

    public Party(String name, int num, int cap)
    {
        partyHost = name;
        numOfPeople = num;
        capacity = cap;
    }
    public Party (String name, int cap)
    {
        partyHost = name;
        numOfPeople = 0;
        capacity = cap;
    }
    /* Other methods not shown */
}

I.   Party b = new Party("Charlie", 78);
II.  Party b = new Party("Charlie", 0, 70+8);
III. Party b = new Party("Charlie", 0, 78);
```

- 　 (a) I only  — *II and III can also create a correct Party instance*
- 　 (b) I and II   — *III can also create a correct Party instance*
- 　 (c) I and III  — *II can also create a correct Party instance*
- ✔ (d) I, II, and III  — *I, II, and III can successfully create the Party instance.*
- 　 (e) II and III  — *I can also create a correct Party instance*

**❓ 選擇題 `q6_12_5`**

Consider the following class definition.

```java
public class Party
{
    private int numOfPeople;
    private double volumeOfMusic;
    /* missing constructor */
}
```

The following statement appears in a method in a class other than Party. It is intended to create a new Party object p with its attributes set to 10 and 5.0.

```java
Party p = new Party(10, 5.0);

Which of the following can be used to replace /* missing constructor */
so that the object p is correctly created?
```

- .. code-block:: java

    public Party(int first, double second)
    {
        numOfPeople = 10;
        volumeOfMusic = 5.0;
    }

  - The constructor should be using the local variables to set the instance variables.

- .. code-block:: java

    public Party(int first, double second)
    {
        numOfPeople = first;
        volumeOfMusic = second;
    }

  + Correct

- .. code-block:: java

    public Party(int first, double second)
    {
        first = 10;
        second = 5.0;
    }

  - The constructor should be using the parameters to set the instance variables.

- .. code-block:: java

    public Party(int first, double second)
    {
        first = numOfPeople;
        second = volumeOfMusic;
    }

  - The constructor should be changing the instance variables, not the local variables.

**❓ 選擇題 `q6_12_6`**

Consider the following class definition that defines a Liquid class with a boilingPoint, a currentTemperature, and a freezingPoint. For example, Liquid water = new Liquid(100, 50, 0); defines a water object with a boiling point of 100, a current temperature of 50, and a freezing temperature of 0.

```java
public class Liquid
{
    private int boilingPoint;
    private int currentTemp;
    private int freezingPoint;

    public Liquid(int bp, int ct, int fp)
    {
        boilingPoint = bp;
        currentTemp = ct;
        freezingPoint = fp;
    }
    /* Other methods not shown */
}
```

Which of the following preconditions is reasonable for the Liquid constructor?

- Precondition: fp \> 0

  - Incorrect. The freezing point could be negative.

- Precondition: currentTemp \> 0

  - Incorrect. Unable to make this assumption for all liquids.

- Precondition: fp < ct < bp

  + Correct!

- Precondition: fp > ct > bp

  - Incorrect. This would again result in freezing point being > boiling point which is impossible.

**❓ 選擇題 `q6_12_7`**

 Consider the following Cat class, with the cat’s age stored in the method’s int attribute. The getAge method is intended to allow methods in other classes to access a Cat object’s age value; however, it does not work as intended. Which of the following best explains why the getAge method does NOT work as intended?

```java
public class Cat
{
    private int age;

    public Cat(int a)
    {
        age = a;
    }

    public int getAge()
    {
        return a;
    }
}
```

- 　 (a) The getAge method should be declared as private.  — *The method should be public so it can be accessed outside of the class.*
- 　 (b) The return type of the getAge method should be void.  — *The method return type should stay as int.*
- 　 (c) The getAge method should have at least one parameter.  — *The getAge should not take any parameters.*
- 　 (d) The variable age is not declared inside the getAge method.  — *This is an instance variable and should be declared outside.*
- ✔ (e) The instance variable age should be returned instead of a, which is local to the constructor.  — *The accessor method getAge should return the instance variable age.*

**❓ 選擇題 `q6_12_8`**

Consider the following Liquid class. The currentTemperature is stored in the method’s int attribute. The getCurrentTemp method is intended to allow methods in other classes to access a Liquid object’s currentTemperature value; however, it does not work as intended. Which of the following best explains why the getCurrentTemperature method does NOT work as intended?

```java
public class Liquid
{
    private int currentTemperature;

    public Liquid(int ct)
    {
        currentTemperature = ct;
    }

    public void getCurrentTemperature()
    {
        return currentTemperature;
    }
}
```

- The getCurrentTemperature method should be declared as private.

  - Accessor methods should be public methods.

- The return type of the getCurrentTemperature method should be int.

  + Correct! The return type should match the type of the variable being returned.

- The getCurrentTemperature method should have at least one parameter.

  - Get methods do not need parameters.

- The variable currentTemperature is not declared inside of the getCurrentTemperature method.

  - currentTemperature is an instance variable that is shared by all the methods in the class.

- The instance variable ct should be returned instead of currentTemperature.

  - The getCurrentTemperature method does not have access to the ct variable which is the parameter for the constructor.

**❓ 選擇題 `q6_12_9`**

Consider the following class definition.

```java
public class Liquid
{
    private int currentTemp;

    public Liquid(int temp)
    {
        currentTemp = temp;
    }

    public int getTemp()
    {
      return currentTemp;
    }

    public void resetTemp(int new_temp)
    {
        currentTemp = new_temp;
    }
}
```

Consider the following code segment, which appears in a method in a class other than Liquid. The code segment does not compile.

```java
Liquid liq = new Liquid(50);
System.out.println("The temperature of the liquid is " + liq.currentTemp);
```

Which of the following best identifies the reason the code segment does not compile?

- The Liquid class constructor should not have a parameter.

  - The constructor does have a parameter.

- The resetTemperature method does not return a value that can be printed.

  - This is a void mutator method.

- The private instance variable cannot be accessed from outside the class unless the accessor method is used.

  + Correct! The currentTemp instance variable is private and cannot be accessed outside of the class but the public accessor method getTemp() can be used instead.

- The getTemp method cannot be called from outside the Liquid class.

  - The getTemp accessor method should be used from outside the class.

- currentTemp does not have a value.

  - currentTemp is initialized to a value by the constructor but it is private and cannot be accessed outside the class.

**❓ 選擇題 `q6_12_10`**

In the Liquid class below, the raiseTemperature method is intended to increase the value of the instance variable currentTemp by the value of the parameter increase. The method does not work as intended.

```java
public class Liquid
{
    private int currentTemp;

    public Liquid(int ct)
    {
        currentTemp = ct;
    }

    public void raiseTemperature(int increase) // Line 10
    {
        return currentTemp + increase; // Line 12
    }
}
```

Which of the following changes should be made so that the class definition compiles without error and the method raiseTemperature works as intended?

- Replace line 12 with `currentTemp += increase;`

  + Correct! This void mutator method should just change the value of currentTemp and not return a value.

- Replace line 12 with `return currentTemp += increase;`

  - This void mutator method should just change the value of currentTemp and not return a value.

- Replace line 12 with  `increase += currentTemp;`

  - This method should  change the value of currentTemp, not increase.

- Replace line 10 with  `public raiseTemperature(int increase)`

  - This mutator method needs a return type of void.

- Replace line 10 with  `public int raiseTemperature(int increase)`

  - This mutator method should have a void return value and just change the value of currentTemp without returning a value.

**❓ 選擇題 `q6_12_11`**

Consider the following class definition. The calculatePizzaCostPerPerson method is intended to calculate the amount each person at the party must pay for pizza. The amount is equal to the total price of all the pizza boxes divided by the number of people at the party. Which of the following code segments should replace *missing code* so that the calculatePizzaCostPerPerson method will work as intended?

```java
public class Party
{
    private int numOfPeople; //number of people at the party

    public Party(int people)
    {
        numOfPeople = people;
    }

    public double calculatePizzaCostPerPerson(int numOfBoxes, double priceOfOnePizzaBox)
    {
        /* missing code */
    }
}
```

- 　 (a) return (numOfBoxes + priceOfOnePizzaBox) / numOfPeople;  — *Assume you have 5 boxes at $10 each. You would need to multiply them to get a total cost of $50. If you had 10 people at the party, you would need to divide $50 by 10 to get $5 per person.*
- 　 (b) return numOfPeople * numOfBoxes * priceOfOnePizzaBox;.  — *Assume you have 5 boxes at $10 each for a total cost of $50. If you had 10 people at the party, you would need to divide $50 by 10 to get $5 per person.*
- 　 (c) return numOfBoxes / priceOfOnePizzaBox / numOfPeople;  — *Assume you have 5 boxes at $10 each. You would need to multiply them to get a total cost of $50. If you had 10 people at the party, you would need to divide $50 by 10 to get $5 per person.*
- 　 (d) return numOfPeople / (numOfBoxes * priceOfOnePizzaBox);  — *Assume you have 5 boxes at $10 each for a total cost of $50. If you had 10 people at the party, you would need to divide $50 by 10 to get $5 per person.*
- ✔ (e) return (numOfBoxes * priceOfOnePizzaBox) / numOfPeople;  — *Assume you have 5 boxes at $10 each for a total cost of $50. If you had 10 people at the party, you would need to divide $50 by 10 to get $5 per person.*

**❓ 選擇題 `q6_12_12`**

Consider the Party class below.

```java
public class Party
{
    private int numOfPeople; //number of people at the party
    private int capacity;    //total capacity of people at party

    public Party(int people, int cap)
    {
        numOfPeople = people;
        capacity = cap;
    }

    public boolean updateNumOfPeople(int additionalPeople)
    {
        /* missing code */
    }
}
```

The class contains the updateNumOfPeople method, which is intended to update the instance variable numOfPeople under certain conditions and return a value indicating whether the  update was successful. If adding additionalPeople to the current number of people would lead to the number going over the capacity, then the update would be unsuccessful. Otherwise, if adding the number of additional people is still below or at the capacity, the update is successful. Which of the following code segments can replace *missing code* to ensure that the updateNumOfPeople method works as intended?

```java
I.  if (numOfPeople + additionalPeople > capacity)
    {
        return false;
    }
    else
    {
        numOfPeople += additionalPeople;
        return true;
    }
II. if (numOfPeople + additionalPeople <= capacity)
    {
        numOfPeople += additionalPeople;
        return true;
    }
    else
    {
        return false;
    }
III. if (numOfPeople += additionalPeople <= capacity)
     {
        return true;
     }
     else
     {
        return false;
     }
```

- 　 (a) I only  — *I would work but this is not the only code that would work.*
- 　 (b) II only  — *II would work but this is not the only code that would work.*
- 　 (c) III only  — *You cannot put a shortcut assignment operator in the conditional test of an if statement.*
- ✔ (d) I and II only  — *Correct!*
- 　 (e) I, II, and III  — *III would not work because you cannot put a shortcut assignment operator in the conditional test of an if statement.*

**❓ 選擇題 `q6_12_13`**

Consider the following class definition.

```java
public class Liquid
{
    private int currentTemp;
    private int boilingPoint;

    public Liquid(int ct, int bp)
    {
        currentTemp = ct;
        boilingPoint = bp;
    }

    public void changeTemp(int newTemp)
    {
        currentTemp = newTemp;
    }

    public void increaseTemp(int howMuch)
    {
        currentTemp = newTemp + howMuch;
    }

}
```

Which of the following best explains why the class will not compile?

- The class is missing an accessor method.

  - The class does not necessarily need an accessor method.

- The instance variables currentTemp and boilingPoint should be  public instead of private.

  - Instance variables are usually private.

- The Liquid constructor needs a return type.

  - Constructors do not have return types.

- The Liquid class is missing a constructor.

  - The class includes a constructor.

- The variable newTemp is not defined in the increaseTemp method.

  + Correct! newTemp is defined in a different method. The instance variable currentTemp should be used instead.

**❓ 選擇題 `q6_12_14`**

Consider the following class definition for Party.  The following code segment appears in a method in a class other than Party. The code segment is intended to print the value 30, but does not print the correct value because of an error in the Party class. Which of the following best explains why the correct value isn’t printed?

```java
Party p = new Party(20, 15);
p.orderMoreFood(20);
p.eatFood(5);
System.out.println(p.getBoxesOfFood());

public class Party
{
 private int boxesOfFood;
 private int numOfPeople;

 public Party(int people, int foodBoxes)
 {
     numOfPeople = people;
     boxesOfFood = foodBoxes;
 }

 public void orderMoreFood(int additionalFoodBoxes)
 {
     int updatedAmountOfFood = boxesOfFood + additionalFoodBoxes;
     boxesOfFood = updatedAmountOfFood;
 }

 public int getNumOfPeople() {
     return numOfPeople;
 }

 public int getBoxesOfFood() {
     return boxesOfFood;
 }

 public void eatFood(int eatenBoxes)
 {
     boxesOfFood = updatedAmountOfFood - eatenBoxes;
 }
}
```

- 　 (a) The private variables boxesOfFood and numOfPeople are not properly initialized.  — *The private variables boxesOfFood and numOfPeople are initialized by the constructor.*
- 　 (b) The private variables boxesOfFood and numOfPeople should have been declared public.  — *Instance variables are usually private.*
- 　 (c) The public method getBoxesOfFood should have been declared private.  — *Methods are usually public.*
- ✔ (d) The variable updatedAmountOfFood in the eatFoodBoxes method is not declared in this method.  — *The variable updatedAmountOfFood in the eatFood method is not declared in this method. It could be replaced by the boxesOfFood instance variable.*
- 　 (e) The variables boxesOfFood and numOfPeople in the updatedAmountOfFood method are local variables.  — *The variables boxesOfFood and numOfPeople are instance variables.*

**❓ 選擇題 `q6_12_15`**

Consider the following class definitions.

```java
public class Party
{
    private String partyHost;
    private int monthOfParty;
    private int partyStartTime;

    public Party (String h, int month, int startTime)
    {
        partyHost = h;
        monthOfParty = month;
        partyStartTime = startTime;
    }

    public int getMonth()
    {
        return monthOfParty;
    }

    public int getStartTime()
    {
        return partyStartTime;
    }

    public String getHost()
    {
        return partyHost;
    }

    public void addToOptions(PartyOptions o)
    {
        o.addParty(this);
    }
}

public class PartyOptions
{
    private int onlyThisMonth;

    public PartyOptions(int month)
    {
        onlyThisMonth = month;
    }

    /* A Party should only be added to this PartyOption if the party’s month matches onlyThisMonth */
    public void addParty(Party p)
    {
        if (p.getMonth() == onlyThisMonth)
        {
            System.out.print("Party by " + p.getHost() + " accepted; ");
        }
        else
        {
            System.out.print("Party by " + p.getHost() + " rejected; ");
        }
    }
}
```

Consider the following code segment, which appears in a class other than Party or PartyOptions.

```java
Party p1 = new Party("Kerry", 10, 7);
Party p2 = new Party("Jules", 9, 6);

PartyOptions options = new PartyOptions(10);
p1.addToOptions(options);
p2.addToOptions(options);
```

- Party by Kerry rejected; Party by Jules rejected;

  - Kerry's party should be accepted because it is in the 10th month.

- Party by Kerry rejected; Party by Jules accepted;

  - Kerry's party should be accepted because it is in the 10th month. Jules' party should be rejected because it is not in the 10th month.

- Party by Kerry accepted; Party by Jules rejected;

  + Kerry's party is accepted because it is in the 10th month, and Jules' party is not.

- Party by Kerry accepted; Party by Jules accepted;

  - Jules' party should be rejected because it is not in the 10th month.

---

<!-- source: Unit6-Writing-Classes/topic-6-13-lesson-workspace.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit6-Writing-Classes/topic-6-13-lesson-workspace.html)

## Lesson Workspace

**▶ ActiveCode `code6_13_1`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code6_13_2`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code6_13_3`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code6_13_4`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code6_13_5`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code6_13_6`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code6_13_7`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code6_13_8`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code6_13_9`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code6_13_10`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```
