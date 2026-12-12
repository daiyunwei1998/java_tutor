# Unit10-Inheritance：課程內容（本書正式章節，依目錄順序）

來源：RunestoneInteractive/csjava（Runestone CSJava 的原始檔），自動轉成 Markdown。互動元件（程式、選擇題、Parsons、填空）都保留了題目與答案。

---

<!-- source: Unit10-Inheritance/topic-10-1-inheritance.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/topic-10-1-inheritance.html)

## Inheritance, Superclass, Subclass

In this lesson, you will learn how to use inheritance to create subclasses that extend superclasses.

---

<!-- source: Unit10-Inheritance/topic-10-1-inheritance-day1.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/topic-10-1-inheritance-day1.html)

## Inheritance

One of the really useful features of Object-Oriented programming is **inheritance**.  You may have heard of someone coming into an inheritance, which often means they were left something from a relative who died.  Or, you might hear someone say that they have inherited musical ability from a parent.  In Java all classes can **inherit** attributes (instance variables) and behaviors (methods) from another class.  The class being inherited from is called the **parent class** or **superclass**.  The class that is inheriting is called the **child class** or **subclass**.

When one class inherits from another, we can say that it is the *same kind of thing* as the **parent class** (the class it inherits from).  For example, a car is a kind of vehicle.  This is sometimes called the *is-a* relationship, but more accurately it's a *is-a kind of* relationship.  A motorcycle is another kind of vehicle.  All vehicles have a make, model, and year that they were created.  All vehicles can go forward, backward, turn left and turn right.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/vehicle.png)
*Figure 1: A UML Class Diagram Showing Inheritance*

A **UML (Unified Modeling Language) class diagram** shows classes and the relationships between the classes as seen in Figure 1.  An open triangle points to the parent class.  The parent class for `Car` and `Motorcycle` is `Vehicle`. The `Vehicle` class has two child classes or subclasses: `Car` and `Motorcycle`.

## Subclass extends Superclass

To make a subclass inherit from a superclass, use the Java keyword **extends** with the superclass name when creating a new subclass as shown below.

```java
public class Car extends Vehicle
public class Motorcycle extends Vehicle
```

> **Note**
> While a person can have two parents, a Java class can only inherit from one parent class.  If you leave off the **extends** keyword when you declare a class then the class will inherit from the `Object` class that is already defined in Java.

## Why Use Inheritance?

Inheritance allows you to reuse data and behavior from the parent class.  If you notice that several classes share the same data and/or behavior,  you can pull that out into a parent class.  This is called **generalization**. For example,  Customers and Employees are both people so it makes sense use the general Person class as seen below.

Inheritance is also useful for **specialization** which is when you want most of the behavior of a parent class, but want to do at least one thing differently and/or add more data.  The example below can also be seen as specialization.  An employee is a person but also has a unique id.  A customer is a person, but also has a credit card.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/person.png)
*Figure 2: A UML Class Diagram Showing Inheritance*

 **Check your understanding**

**❓ 選擇題 `qoo10-1-1`**

If you don't specify the parent class in a class declaration which of the following is true?

- 　 (a) It doesn't have a parent class.  — *If no parent class is specified using the extends keyword, the current class will still have a parent class.*
- ✔ (b) It inherits from the Object class.  — *If no parent class is specified using the extends keyword, the parent class will be Object.*
- 　 (c) It inherits from the Default class.  — *There isn't a class named Default.*
- 　 (d) It inherits from the Parent class.  — *There isn't a class named Parent.*

**❓ 選擇題 `qoo10-1-2`**

If the class Vehicle has the instance fields make and model and the class Car inherits from the class Vehicle, will a car object have a make and model?

- ✔ (a) Yes  — *Yes, a child class inherits all the parent class object field and methods.  *
- 　 (b) No  — *Why would inheritance be useful if you didn't actually get anything from the parent class?*

**❓ 選擇題 `qoo10-1-3`**

If I had a class ParkingGarage should it inherit from the class Vehicle?

- 　 (a) Yes  — *Is a parking garage a kind of vehicle?*
- ✔ (b) No  — *No, a parking garage is not a kind of vehicle.  Instead it has vehicles in it which implies that the ParkingGarage class would have a field that tracks the vehicles in it.*

**❓ 選擇題 `qoo10-1-4`**

In Java how many parents can a class have?

- 　 (a) 0  — *In Java a class always has at least one parent class.  If none is specified the default is Object.*
- ✔ (b) 1  — *All classes in Java have one and only one parent class.  *
- 　 (c) 2  — *While that is how it works with humans, is that how Java works?*
- 　 (d) infinite  — *This is true for interfaces, but not parent classes.  *

 **Coding Exercise**

The Student class can also inherit from the class Person just like Employee and Customer because a Student is a type of Person.

**▶ ActiveCode `StudentInheritance`**（課文內練習）

What do you need to add to the Student class declaration below to make it inherit from type Person? When you fix the code, the **instanceof** operator will return true that Student s is an instance of both the Student and the Person class. What other private instance variables could you add to Person and Student? In which class would you put an address attribute? Where would you put gpa?
```java
class Person
{
   private String name;
}

// How can we make the Student class inherit from class Person?
public class Student
{
   private int id;

   public static void main(String[] args)
   {
      Student s = new Student();
      System.out.println(s instanceof Student);
      System.out.println(s instanceof Person);
   }
}
```

---

<!-- source: Unit10-Inheritance/topic-10-1-inheritance-day2.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/topic-10-1-inheritance-day2.html)

## is-a vs. has-a

Another type of relationship between classes is the **has-a** relationship or **association** relationship.  Use this when the object of one class contains a reference to one or more of another class.  For example, a course can have many course periods associated with it as shown below.  The `1` near the `Course` means that `1` course object is associated with the number shown near the other class.  In this case it is `*` which means 0 to many.  So one course is associated with 0 to many course periods.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/assoc.png)
*Figure 3: A UML Class Diagram showing Association*

In the code, the `Course` class **has** an array or ArrayList of `CoursePeriod` objects as an attribute inside it.

```java
public class Course
{
   private ArrayList<CoursePeriod> periodList;
}
```

Alternatively, we could say that a CoursePeriod  has a Course attribute inside it to hold the information about the Course. It is up to the programmer how to design these two classes depending on which type of association would be more useful in the program.

```java
public class CoursePeriod
{
   private Course courseInfo;
   private int period;
}
```

Here is another example. Consider the class Student and Course and an APcourse. An APcourse is a special type of Course. Students are in Courses. What are the relationships between these classes? The UML diagram below shows the inherits (is-a) relationship between Course and APcourse and the associate (has-a) relationship between Class and Students.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/APcourseUML.png)
*Figure 4: A UML Class Diagram for Student, Course, APcourse*

 **Coding Exercise**

We can represent the diagram in Figure 4 in the code below. The Course class has an ArrayList of Student objects in it as the roster attribute. And an APcourse extends Course. What do you think the following code will print out?

**▶ ActiveCode `apclass`**（課文內練習）

What do you think the following code will print out?
```java
import java.util.*;

  class Student
  {
    private String name;
    private int id;
  }

  class Course
  {
    private String title;
    private ArrayList<Student> roster;
  }

  public class APcourse extends Course
  {
     private String APexamDate;

     public static void main(String[] args)
     {
        APcourse csa = new APcourse();
        System.out.print("Is an APcourse a Course? ");
        System.out.println(csa instanceof Course);
     }
  }
```

## is-a Substitution Test

If you aren't sure if a class should inherit from another class ask yourself if you can substitute the subclass type for the superclass type.  For example, if you have a `Book` class and it has a subclass of `ComicBook` does that make sense?  Is a comic book a kind of book?  Yes, a comic book is a kind of book so inheritance makes sense.  If it doesn't make sense use *association* or the *has-a* relationship instead.

> **Note**
> Only use inheritance when the child class is really a type of the parent class, otherwise use association.

 **Check your understanding**

**❓ 選擇題 `qoo_1`**

 An online store is working on an online ordering system for Books and Movies. For each type of Published Material (books and movies) they need to track the id, title, date published, and price. Which of the following would be the best design?

- 　 (a) Create one class PublishedMaterial with the requested attributes.  — *This will complicate the process of retrieving objects based on their type. Also if we need to add information that is specific to Book or Movie, it would be best if these were subclasses of PublishedMaterial.*
- 　 (b) Create classes Book and Movie and each class has the requested attributes.  — *This involves writing more code than is necessary (usually people copy and paste the shared code) and makes it harder to fix errors. It would be better to put common attributes and methods in the superclass PublishedMaterial and have Book and Movie be subclasses.*
- ✔ (c) Create the class PublishedMaterial and have Book and Movie inherit from it all the listed attributes.  — *We will need to get objects based on their type so we should create classes for Book and Movie. They have common attributes so we should put these in a common superclass PublishedMaterial.*
- 　 (d) Create one class BookStore with the requested attributes.  — *The class name, BookStore, seems to imply the thing that keeps track of the store. This would be an appropriate class name for an object that handles the items in the Bookstore. However, for the published material, it would be better to use a superclass PublishedMaterial and subclasses for Books and Movies.*
- 　 (e) Create classes for PublishedMaterial, Books, Movies, Title, Price, ID, Authors, DatePublished  — *This is more classes than is necessary. Items such as Title, Price, ID, and DatePublished are simple variables that do not need a class of their own but should be attributes in a PublishedMaterial superclass, with Movies and Books as subclasses.*

**❓ 選擇題 `qoo_2`**

 An online site shows information about Books and Authors. What kind of relationship do these two classes have?

- 　 (a) An is-a relationship. The Author class should be a subclass of the Book class.  — *Is an Author a type of Book?  Or, does a Book have an Author associated with it?*
- 　 (b) An is-a relationship. The Book class should be a subclass of the Author class.  — *Is a Book a type of Author?  Or, does a Book have an Author associated with it?*
- ✔ (c) A has-a relationship. The Book class has an Author attribute.   — *A Book has an Author associated with it. Note that you could also say that an Author has many Books associated with it.*

**❓ 選擇題 `qoo_3`**

What Java keyword is used to set up an inheritance relationship between a subclass and a superclass?

- 　 (a) superclass  — *The parent class is the superclass, but this is not the Java keyword for declaring the parent class.*
- 　 (b) parent  — *The class you are inheriting from is called the parent or superclass, but this is not the Java keyword.*
- ✔ (c) extends  — *The extends keyword is used to specify the parent class.*
- 　 (d) class  — *The class keyword is used to declare a class, but not the parent class.*

##  Programming Challenge : Online Store

Working in pairs or groups, design an online store with classes for Store, ItemForSale, Book, Movie, and Author.

- First, do some research in an online store like Amazon to see what information they store on books, movies, and authors, and what type of information is the same for all items for sale.

- List at least 3 attributes for each class. Which attributes should be in ItemForSale and which in Book, Movie or Author?

- What is the relationship between ItemForSale and Book? between ItemForSale and Movie? between Book and Author? between Store and ItemForSale? You may want to draw UML Class Diagrams for these classes on paper or using an online drawing tool like Creately.com (choose Class Diagrams, click to connect classes and choose the relationship)

- Use the ActiveCode window below to declare each class and specify their relationship to one another with inheritance or association. (Note that usually, each public class would be in a separate file, but since we only have 1 file in Active Code, we only make 1 class public).  Only put in the instance variables for each class. We will learn how to make constructors and methods in the next lessons.

**▶ ActiveCode `challenge-9-1-online-store`**（Programming Challenge）

Declare 3 instance variables for each of the classes below. Create an inheritance or association relationship for some of them.
```java
class ItemForSale
{

}

class Movie
{

}

class Book
{

}

class Author
{

}

public class Store
{
     // instance variables

     public static void main(String[] args)
     {
        Store s = new Store();
        Book b = new Book();
        System.out.println(b instanceof ItemForSale);
     }
}
```

## Summary

- A class hierarchy can be developed by putting common attributes and behaviors of related classes into a single class called a **superclass**.

- Classes that extend a superclass, called subclasses, can draw upon the existing attributes and behaviors of the superclass without repeating these in the code.

- The keyword **extends** is used to establish an **inheritance** relationship between a **subclass** and a **superclass**.  A class can extend only one superclass.

- Extending a subclass from a superclass creates an **is-a relationship** from the subclass to the superclass.

---

<!-- source: Unit10-Inheritance/topic-10-2-constructors.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/topic-10-2-constructors.html)

## Inheritance and Constructors

Subclasses inherit all the private instance variables in a superclass that they extend, but they cannot directly access them since they are private. And constructors are not inherited.

How do you initialize inherited private variables if you don't have direct access to them in the subclass?  In Java you can put a call to the parent constructor using  as the first line in a subclass constructor.   In Java, the superclass constructor can be called from the first line of a subclass constructor by using the keyword super and passing appropriate parameters, for example `super();` or `super(theName);` as in the code below.
The actual parameters given to super() are used to initialize the inherited instance variables, for example the name instance variable in the Person superclass.

```java
public class Employee extends Person
{
    public Employee()
    {
        super(); // calls the Person() constructor
    }
    public Employee(String theName)
    {
        super(theName); // calls Person(theName) constructor
    }
}
```

 **Coding Exercise**

The `super(theName)` in the `Employee` constructor will call the constructor that takes a `String` object in the `Person` class to set the name.

**▶ ActiveCode `InitPrivateInherited`**（課文內練習）

Try creating another Employee object in the main method that passes in your name and then use the get methods to print it out. Which class constructor sets the name? Which class constructor sets the id?
```java
class Person
{
   private String name;

   public Person(String theName)
   {
      this.name = theName;
   }

   public String getName()
   {
      return name;
   }

   public boolean setName(String theNewName)
   {
      if (theNewName != null)
      {
         this.name = theNewName;
         return true;
      }
      return false;
   }
}

public class Employee extends Person
{

   private static int nextId = 1;
   private int id;

   public Employee(String theName)
   {
      super(theName);
      id = nextId;
      nextId++;
   }

   public int getId()
   {
      return id;
   }

   public static void main(String[] args)
   {
      Employee emp = new Employee("Dani");
      System.out.println(emp.getName());
      System.out.println(emp.getId());
   }
}
```

If a class has no constructor in Java, the compiler will add a no-argument constructor.  A no-argument constructor is one that doesn't have any parameters, for example `public Person()`.

If a subclass has no call to a superclass constructor using `super` as the first line in a subclass constructor then the compiler will automatically add a `super()` call as the first line in a constructor.  So, be sure to provide no-argument constructors in parent classes or be sure to use an explicit call to `super()` as the first line in the constructors of subclasses.

Regardless of whether the superclass constructor is called implicitly or explicitly, the process of calling superclass constructors continues until the Object constructor is called since every class inherits from the Object class.

 **Check your understanding**

**❓ 選擇題 `qoo_9`**

Given the class definitions of MPoint and NamedPoint below, which of the constructors that follow (labeled I, II, and III) would be valid in the NamedPoint class?

```java
class MPoint
{
   private int myX; // coordinates
   private int myY;

   public MPoint( )
   {
      myX = 0;
      myY = 0;
   }

   public MPoint(int a, int b)
   {
      myX = a;
      myY = b;
   }

   // ... other methods not shown

}

public class NamedPoint extends MPoint
{
   private String myName;
   // constructors go here
   // ... other methods not shown
}

//  Proposed constructors for this class:
I.   public NamedPoint()
     {
        myName = "";
     }
II.  public NamedPoint(int d1, int d2, String name)
     {
        myX = d1;
        myY = d2;
        myName = name;
     }
III. public NamedPoint(int d1, int d2, String name)
     {
        super(d1, d2);
        myName = name;
     }
```

- 　 (a) I only  — *I is okay but III is also okay.*
- ✔ (b) I and III  — *NamedPoint will inherit from MPoint all fields but the fields are private and they can not be directly accessed in NamedPoint. You can use super as the first line in a constructor to initialize inherited fields. You can also set your own fields in a constructor. If you don't use super as the first line in a constructor one will be put there by the compiler that will call the parent's no argument constructor.*
- 　 (c) II only   — *II is invalid. Children inherit all of the fields from a parent but do not have direct access to private fields. You can use super in a constructor to initialize inherited fields by calling the parent's constructor with the same parameter list.*
- 　 (d) III only  — *I is also okay*

You can step through this code using the Java Visualizer by clicking the following link [Named Point](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=class+MPoint%0A%7B%0A+++private+int+myX%3B+//+coordinates%0A+++private+int+myY%3B%0A%0A+++public+MPoint(+)%0A+++%7B%0A++++++myX+%3D+0%3B%0A++++++myY+%3D+0%3B%0A+++%7D%0A%0A+++public+MPoint(int+a,+int+b)%0A+++%7B%0A++++++myX+%3D+a%3B%0A++++++myY+%3D+b%3B%0A+++%7D%0A%0A+++//+...+other+methods+not+shown%0A%0A%7D%0A++++++%0Apublic+class+NamedPoint+extends+MPoint%0A%7B%0A+++private+String+myName%3B%0A+++%0A+++//+constructors+go+here%0A+++//+I.%0A+++public+NamedPoint()%0A+++%7B%0A++++++myName+%3D+%22%22%3B%0A+++%7D%0A+++%0A+++//+II.%0A+++//+public+NamedPoint(int+d1,+int+d2,+String+name)%0A+++//+%7B%0A+++//++++myX+%3D+d1%3B%0A+++//++++myY+%3D+d2%3B%0A+++//++++myName+%3D+name%3B%0A+++//+%7D%0A+++%0A+++//+III.%0A+++//+public+NamedPoint(int+d1,+int+d2,+String+name)%0A+++//+%7B%0A+++//++++super(d1,+d2)%3B%0A+++//++++myName+%3D+name%3B%0A+++//+%7D%0A+++%0A+++public+static+void+main(String%5B%5D+args)%0A+++%7B%0A++++++NamedPoint+nPt+%3D+new+NamedPoint()%3B%0A++++++//+NamedPoint+nPt+%3D+new+NamedPoint(3,+2,+%22home%22)%3B%0A++++++//+NamedPoint+nPt+%3D+new+NamedPoint(5,+4,+%22work%22)%3B%0A+++%7D%0A%0A%7D&mode=display&curInstr=0).

###  Programming Challenge : Square is-a Rectangle

In this challenge, you are giving a class called Rectangle that has two instance variables, length and width, and two constructors that initialize them, and a method called draw() that uses nested loops to draw a length x width rectangle of stars. Try it out below.

You will write a new class called Square that inherits from Rectangle. Is a square a rectangle? Yes! A square is a rectangle where the length and width are equal. Square will inherit length, width, and the draw method. You will write square constructors that will call the Rectangle constructors.

1. Make the class Square below inherit from Rectangle
2. Add a Square no-argument constructor that calls Rectangle's constructor using super().
3. Add a Square constructor with 1 argument for a side that calls Rectangle's constructor with 2 arguments using super.
4. Uncomment the objects in the main method to test drawing the squares.
5. Add an area() method to Rectangle that computes the area of the rectangle. Does it work for squares too? Test it.
6. Add another subclass called LongRectangle which inherits from Rectangle but has the additional condition that the length is always 2 x the width. Write constructors for it and test it out.

**▶ ActiveCode `challenge-9-2-Square-Rectangle`**（Programming Challenge）

Create a Square class that inherits from Rectangle.
```java
class Rectangle
{
    private int length;
    private int width;

    public Rectangle()
    {
       length = 1;
       width = 1;
    }

    public Rectangle(int l, int w)
    {
       length = l;
       width = w;
    }

    public void draw()
    {
      for(int i=0; i < length; i++)
      {
         for(int j=0; j < width; j++)
             System.out.print("* ");
          System.out.println();
      }
      System.out.println();
    }

}

// 1. Make the class square inherit from Rectangle
public class Square
{
     // 2. Add a Square no-argument constructor

     // 3. Add a Square constructor with 1 argument for a side

     public static void main(String[] args)
     {
        Rectangle r = new Rectangle(3,5);
        r.draw();
        // 4. Uncomment these to test
        // Square s1 = new Square();
        // s1.draw();
        // Square s = new Square(3);
        // s.draw();
     }
}
```

For a more complex example of drawing shapes, try running this repl.it Java Swing code (or download the files here by clicking on Download on the top right and use the files in your own Java IDE). When the yellow panel comes up, click on either the Rectangle or the Oval button and then click and drag somewhere on the yellow panel to draw that shape. Take a look at the Rectangle.java and Oval.java files to see how they inherit from the Shape class in Shape.java. Java Swing graphical programming is not covered on the AP CS A exam, but it is a lot of fun!

### Summary

- Subclasses inherit all the private instance variables in a superclass that they extend, but they cannot directly access them since they are private.

- Constructors are not inherited.

- The superclass constructor can be called from the first line of a subclass constructor by using the keyword super and passing appropriate parameters to set the private instance variables of the superclass.

- The actual parameters passed in the call to the superclass constructor provide values that the constructor can use to initialize the object’s instance variables.

- When a subclass’s constructor does not explicitly call a superclass’s constructor using super, Java inserts a call to the superclass’s no-argument constructor.

- Regardless of whether the superclass constructor is called implicitly or explicitly, the process of calling superclass constructors continues until the Object constructor is called. At this point, all of the constructors within the hierarchy execute beginning with the Object constructor.

---

<!-- source: Unit10-Inheritance/topic-10-3-overriding.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/topic-10-3-overriding.html)

## Overriding Methods

A subclass inherits all public methods from its superclass, and these methods remain public in the subclass. But, we also usually add more methods or instance variables to the subclass. Sometimes, we want to modify existing inherited methods. This is called **overriding**  methods.

**Overriding** an inherited method means providing a public method in a subclass with the same **method signature** (method name, parameter type list and return type) as a public method in the superclass.  The method in the subclass will be called *instead of* the method in the superclass. One common method that is overriden is the toString() method. The example below shows a similar method called greet().

 **Coding Exercise**

In the following example the `MeanGreeter` inherits the `greet()` method from `Greeter`, but then overrides it. Run the program to see.

**▶ ActiveCode `GreeterEx`**（課文內練習）

Add another subclass called SpanishGreeter (or another language that you know) that extends Greeter and override the greet() method to return "Hola!" (or hi in another language) instead of "Hi!". Create an object to test it out.
```java
public class Greeter
{
   public String greet()
   {
      return "Hi";
   }

   public static void main(String[] args)
   {
      Greeter g1 = new Greeter();
      System.out.println(g1.greet());
      Greeter g2 = new MeanGreeter();
      System.out.println(g2.greet());
   }
}

class MeanGreeter extends Greeter
{
   public String greet()
   {
      return "Go Away";
   }
}
```

> **Note**
> To override an inherited method, the method in the child class must have the same name, parameter list, and return type (or a subclass of the return type) as the parent method. Any method that is called must be defined within its own class or its superclass.

You may see the @Override annotation above a method. This is optional but it provides an extra compiler check that you have matched the method signature exactly.

```java
@Override
public String greet()
{
     return "Go Away";
}
```

### Overloading Methods

Don't get **overriding** a method confused with **overloading** a method!
**Overloading** a method is when several methods have the same name but the parameter types, order, or number are different. So with overriding, the method signatures look identical but they are in different classes, but in overloading, only the method names are identical and they have different parameters.

```java
// overriding methods
g2.greet(); // This could be calling an overriden greet method in g2's class
g1.greet("Sam"); // This calls an overloaded greet method
```

 **Coding Exercise**

In the example below the `greet(String who)` method overloads the `greet()` method of `Greeter`.  Notice that `MeanGreeter` inherits this method and it isn't overriden.

**▶ ActiveCode `GreeterOverride`**（課文內練習）

After running the code, try overriding the greet(String) method in the MeanGreeter class to return "Go away" + the who String.
```java
public class Greeter
{
   public String greet()
   {
      return "Hi";
   }

   public String greet(String who)
   {
      return "Hello " + who;
   }

   public static void main(String[] args)
   {
      Greeter g1 = new Greeter();
      System.out.println(g1.greet("Sam"));
      Greeter g2 = new MeanGreeter();
      System.out.println(g2.greet("Nimish"));
   }
}

class MeanGreeter extends Greeter
{
   public String greet()
   {
      return "Go Away";
   }
}
```

> **Note**
> To overload a method the method must have the same name, but the parameter list must be different in some way.  It can have a different number of parameters, different types of parameters, and/or a different order for the parameter types.  The return type can also be different.

 **Check your understanding**

**❓ 選擇題 `qoo_5`**

 Which of the following declarations in `Student` would correctly *override* the `getFood` method in `Person`?

```java
public class Person
{
   private String name = null;

   public Person(String theName)
   {
      name = theName;
   }

   public String getFood()
   {
      return "Hamburger";
   }
}

public class Student extends Person
{
   private int id;
   private static int nextId = 0;

   public Student(String theName)
   {
     super(theName);
     id = nextId;
     nextId++;
   }

   public int getId() {return id;}

   public void setId (int theId)
   {
      this.id = theId;
   }
}
```

- 　 (a) public void getFood()  — *The return type must match the parent method return type.*
- 　 (b) public String getFood(int quantity)  — *The parameter lists must match (must have the same types in the same order).  *
- ✔ (c) public String getFood()  — *The return type and parameter lists must match.   *

You can step through an example of this in the Java Visualizer by clicking on the following link [Override Example](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=public+class+Person+%0A%7B%0A+++private+String+name+%3D+null%3B%0A+++++++++%0A+++public+Person(String+theName)%0A+++%7B%0A++++++name+%3D+theName%3B%0A+++%7D%0A+++++++++%0A+++public+String+getFood()+%0A+++%7B%0A++++++return+%22Hamburger%22%3B%0A+++%7D%0A+++%0A+++public+static+void+main(String%5B%5D+args)%0A+++%7B%0A++++++%0A++++++Person+p+%3D+new+Student(%22Jamal%22)%3B%0A++++++System.out.println(p.getFood())%3B%0A+++%7D%0A%7D%0A++++++++%0Aclass+Student+extends+Person%0A%7B%0A+++private+int+id%3B%0A+++private+static+int+nextId+%3D+0%3B%0A+++++++++%0A+++public+Student(String+theName)%0A+++%7B%0A++++++super(theName)%3B%0A++++++id+%3D+nextId%3B%0A++++++nextId%2B%2B%3B%0A+++%7D%0A+++++++++%0A+++public+int+getId()+%7Breturn+id%3B%7D%0A+++++++++%0A+++public+void+setId+(int+theId)+%0A+++%7B%0A++++++this.id+%3D+theId%3B%0A+++%7D%0A+++%0A+++public+String+getFood()+%0A+++%7B%0A++++++return+%22Pizza%22%3B%0A+++%7D%0A%7D&mode=display&curInstr=19).

 **Check your understanding**

**❓ 選擇題 `qoo_6`**

 Which of the following declarations in `Person` would correctly *overload* the `getFood` method in `Person`?

```java
public class Person
{
   private String name = null;

   public Person(String theName)
   {
      name = theName;
   }

   public String getFood()
   {
      return "Hamburger";
   }
}

public class Student extends Person
{
   private int id;
   private static int nextId = 0;

   public Student(String theName)
   {
     super(theName);
     id = nextId;
     nextId++;
   }

   public int getId() {return id;}
   public void setId (int theId)
   {
      this.id = theId;
   }
}
```

- 　 (a) public void getFood()  — *You can not just change the return type to overload a method.  *
- ✔ (b) public String getFood(int quantity)  — *For overloading you must change the parameter list (number, type, or order of parameters).  *
- 　 (c) public String getFood()  — *How is this different from the current declaration for `getFood`?*

You can step through an example of this using the Java Visualizer by clicking on the following link [Overload Example](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=public+class+Person+%0A%7B%0A+++private+String+name+%3D+null%3B%0A+++++++++%0A+++public+Person(String+theName)%0A+++%7B%0A++++++name+%3D+theName%3B%0A+++%7D%0A+++++++++%0A+++public+String+getFood()+%0A+++%7B%0A++++++return+%22Hamburger%22%3B%0A+++%7D%0A+++%0A+++public+String+getFood(boolean+veggieOnly)%0A+++%7B%0A++++++if+(veggieOnly)%0A++++++%7B%0A+++++++++return+%22Grilled+Cheese%22%3B%0A++++++%7D%0A++++++return+getFood()%3B%0A++++++%0A+++%7D%0A+++%0A+++public+static+void+main(String%5B%5D+args)%0A+++%7B%0A++++++%0A++++++Person+p+%3D+new+Person(%22Jamal%22)%3B%0A++++++System.out.println(p.getFood(true))%3B%0A+++%7D%0A%7D%0A++++++++%0Aclass+Student+extends+Person%0A%7B%0A+++private+int+id%3B%0A+++private+static+int+nextId+%3D+0%3B%0A+++++++++%0A+++public+Student(String+theName)%0A+++%7B%0A++++++super(theName)%3B%0A++++++id+%3D+nextId%3B%0A++++++nextId%2B%2B%3B%0A+++%7D%0A+++++++++%0A+++public+int+getId()+%7Breturn+id%3B%7D%0A+++++++++%0A+++public+void+setId+(int+theId)+%0A+++%7B%0A++++++this.id+%3D+theId%3B%0A+++%7D%0A+++%0A+++public+String+getFood()+%0A+++%7B%0A++++++return+%22Pizza%22%3B%0A+++%7D%0A%7D&mode=display&curInstr=9).

 **Coding Exercise**

What happens if you change the main method in the Java Visualizer to create a new `Student` object instead of a `Person` object?  Does it still print the same thing?

### Inherited Get/Set Methods

Inheritance means that an object of the child class automatically includes the object instance variables and methods defined in the parent class.  But, if the inherited instance variables are private, which they should be, the child class can not directly access the them using dot notation.  The child class can use public **accessors** (also called getters or get methods) which are methods that get instance variable values and public **mutators**  (also called modifier methods or setters or set methods) which set their values.

For example, if a parent has a private instance variables, `name`, then the parent typically provides a public `getName` method and a public `setName` method as shown below.  In the `setName` method below, the code checks if the passed string is null before it sets it and returns true if the set was successful or false otherwise.  The `Employee` class inherits the `name` field but must use the public method `getName` and `setName` to access it.

**▶ ActiveCode `InheritedGetSet`**（課文內練習）

Demonstrated inherited get/set methods.
```java
class Person
{
   private String name;

   public String getName()
   {
      return name;
   }

   public boolean setName(String theNewName)
   {
      if (theNewName != null)
      {
         this.name = theNewName;
         return true;
      }
      return false;
   }
}

public class Employee extends Person
{

   private static int nextId = 1;
   private int id;

   public Employee()
   {
      id = nextId;
      nextId++;
   }

   public int getId()
   {
      return id;
   }

   public static void main(String[] args)
   {
      Employee emp = new Employee();
      emp.setName("Dina");
      System.out.println(emp.getName());
      System.out.println(emp.getId());
   }
}
```

 **Check your understanding**

**❓ 選擇題 `qoo_7`**

Given the following class definitions which of the following would not compile if it was used in place of the missing code in the main method?

```java
class Item
{
   private int x;

   public void setX(int theX)
   {
      x = theX;
   }
   // ... other methods not shown
}

public class EnhancedItem extends Item
{
   private int y;

   public void setY(int theY)
   {
      y = theY;
   }

   // ... other methods not shown

   public static void main(String[] args)
   {
      EnhancedItem currItem = new EnhancedItem();
      // missing code
   }
}
```

- 　 (a) currItem.setX(3);  — *The object currItem is an EnhancedItem object and it will inherit the public setX method from Item.*
- 　 (b) currItem.setY(2);  — *The object currItem is an EnhancedItem object and that class has a public setY method.*
- ✔ (c) currItem.x = 3;  — *Even though an EnhancedItem object will have a x field the subclass does not have direct access to a private field.  Use the public setX method instead.*
- 　 (d) currItem.y = 2;  — *All code in the same class has direct access to all object fields.  *

You can step through this code in the Java Visualizer by clicking on the following link [Private Fields Example](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=class+Item%0A%7B%0A+++private+int+x%3B%0A%0A+++public+void+setX(int+theX)%0A+++%7B%0A++++++x+%3D+theX%3B%0A+++%7D%0A+++//+...+other+methods+not+shown%0A%7D%0A%0Apublic+class+EnhancedItem+extends+Item%0A%7B%0A+++private+int+y%3B%0A%0A+++public+void+setY(int+theY)%0A+++%7B%0A++++++y+%3D+theY%3B%0A+++%7D%0A%0A+++//+...+other+methods+not+shown%0A+++%0A+++public+static+void+main(String%5B%5D+args)%0A+++%7B%0A++++++EnhancedItem+currItem+%3D+new+EnhancedItem()%3B%0A++++++currItem.setX(3)%3B%0A++++++//+currItem.setY(2)%3B%0A++++++//+currItem.x+%3D+3%3B%0A++++++//+currItem.y+%3D+2%3B%0A+++%7D%0A+%7D&mode=display&curInstr=10).

###  Programming Challenge : Pet Sounds

![Pets](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/animalclinic.png)

The following Pet class keeps track of a pet's name and type and has a constructor, get method, and a method called speak() that prints an animal noise.

1. Write a subclass called Dog that inherits from Pet.
2. Write a Dog constructor that has one argument, the name, and calls the super constructor passing it the name and the animal type "dog".
3. Override the method speak() in the Dog class to print out a barking sound like "Woof!". (Do not override the get method. This superclass method should work for all subclasses).
4. Uncomment the Dog object in the main method to test it out.
5. Write a similar Cat class that inherits from Pet and has a similar constructor and overrides the method speak() with a "Meow!". Test it out.

**▶ ActiveCode `challenge-9-3-Pet-Sounds`**（Programming Challenge）

Complete the Dog and Cat classes below to inherit from Pet with a constructor and a method speak() that prints out "Woof!" or "Meow!".
```java
public class Pet
{
    private String name;
    private String type;

    public Pet(String n, String t)
    {
       name = n;
       type = t;
    }
    public String getType(){
      return type;
    }
    public String getName(){
      return name;
    }

    public void speak()
    {
      System.out.println("grr!");
    }
    public static void main(String[] args)
    {
        Pet p = new Pet("Sammy","hamster");
        System.out.println(p.getType());
        p.speak();

       /* Dog d = new Dog("Fido");
        System.out.println(d.getType());
        d.speak();
        Cat c = new Cat("Fluffy");
        System.out.println(c.getType());
        c.speak();
        */
    }
 }

 // Complete the Dog class
 class Dog
 {

 }

 // Add a Cat class
```

### Summary

- Method **overriding** occurs when a public method in a subclass has the same method signature as a public method in the superclass.

- Any method that is called must be defined within its own class or its superclass.

- A subclass is usually designed to have modified (overridden) or additional methods or instance variables.

- A subclass will inherit all public methods from the superclass (for example all the set and get methods); these methods remain public in the subclass.

- **Overloading** a method is when several methods have the same name but the parameter types, order, or number are different.

---

<!-- source: Unit10-Inheritance/topic-10-4-super.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/topic-10-4-super.html)

## super Keyword

Sometimes you want the subclass to do more than what a superclass' method is doing.  You want to still execute the superclass method, but you also want to override the method to do something else.  But, since you have overridden the parent method how can you still call it?  You can use `super.method()` to force the parent's method to be called.

We've used super() before to call the superclass' constructor. There are two uses of the keyword super:

1. **super();** or **super(arguments);** calls just the super constructor if put in as the first line of a subclass constructor.
2. **super.method();** calls a superclass' method (not constructors).

The keyword super is very useful in allowing us to first execute the superclass method and then add on to it in the subclass.

 **Coding Exercise**

In the example below, the Student class overrides the getFood() method of the Person() class, and it uses super.getFood() to call the Person getFood() method before adding on to it. Here, a Person is associated with the food "Hamburger" and a Student is associated with "Hamburger" and "Taco".

**▶ ActiveCode `SuperEx`**（課文內練習）

Add another subclass called Vegan that inherits from the Student class. Override the getFood() method to call the superclass getFood() but add a "No " in front of it and then add a vegan food. Change Javier to a Vegan and try it out!
```java
public class Person
{
      private String name = null;

      public Person(String theName)
      {
         name = theName;
      }

      public String getFood()
      {
         return "Hamburger";
      }

      public static void main(String[] args)
      {
         Person p = new Student("Javier");
         System.out.println(p.getFood());
      }
   }

   class Student extends Person
   {
      private int id;
      private static int nextId = 0;

      public Student(String theName)
      {
        super(theName);
        id = nextId;
        nextId++;
      }

      public String getFood()
      {
         String output = super.getFood();
         return output + " and Taco";
      }

      public int getId() {return this.id;}
      public void setId (int theId)
      {
         this.id = theId;
      }
   }
```

How does this work?  Remember that an object always keeps a reference to the class that created it and always looks for a method during execution starting in the class that created it.  If it finds the method in the class that created it, it will execute that method.  If it doesn't find it in the class that created it, it will look at the parent of that class.  It will keep looking up the ancestor chain until it finds the method, all the way up to the Object class.  The method has to be there, or else the code would not have compiled.

When the student `getFood()` method is executed it will start executing the `getFood` method in `Student`.  When it gets to `super.getFood()` it will execute the `getFood` method in `Person`.  This method will return the string `"Hamburger"`.  Then execution will continue in the `getFood` method of `Student` and  return the string `"Hamburger and Taco"`.

 **Check your understanding**

**❓ 選擇題 `qoo_6s`**

Given the following class declarations, and assuming that the following declaration appears in a client program: `Base b = new Derived();`, what is the result of the call `b.methodOne();`?

```java
public class Base
{
   public void methodOne()
   {
     System.out.print("A");
     methodTwo();
   }

   public void methodTwo()
   {
     System.out.print("B");
   }
}

public class Derived extends Base
{
   public void methodOne()
   {
      super.methodOne();
      System.out.print("C");
   }

   public void methodTwo()
   {
     super.methodTwo();
     System.out.print("D");
   }
}
```

- 　 (a) AB  — *This would be true if the object was created of type Base using new Base. But the object is really a Derived object. So all methods are looked for starting with the Derived class.*
- ✔ (b) ABDC  — *Even though b is declared as type Base it is created as an object of the Derived class, so all methods to it will be resolved starting with the Derived class. So the methodOne() in Derived will be called. This method first calls super.methodOne so this will invoke the method in the superclass (which is Base). So next the methodOne in Base will execute. This prints the letter "A" and invokes this.methodTwo(). Since b is really a Derived object, we check there first to see if it has a methodTwo. It does, so execution continues in Derived's methodTwo. This method invokes super.methodTwo. So this will invoke the method in the super class (Base) named methodTwo. This method prints the letter "B" and then returns. Next the execution returns from the call to the super.methodTwo and prints the letter "D". We return to the Base class methodOne and return from that to the Derived class methodOne and print the letter "C".*
- 　 (c) ABCD  — *After the call to methodOne in the super class printing "A", the code continues with the implicit this.methodTwo which resolves from the current object's class which is Derived. methodTwo in the Derived class is executed which then calls super.methodTwo which invokes printin "B" from methodTwo in the Base class. Then the "D" in the Derive methodTwo is printed. Finally the program returns to methodOne in the Derived class are prints "C".*
- 　 (d) ABC  — *The call to methodTwo in super.methodOne is to this.methodTwo which is the method from the Derived class. Consequently the "D" is also printed.*
- 　 (e) Nothing is printed.  — *Remember that it will first look for a method in its own class.*

You can step through this example using the Java Visualizer by clicking on the following link: [Super Example](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=public+class+Base%0A%7B%0A+++public+void+methodOne()%0A+++%7B%0A+++++System.out.print(%22A%22)%3B%0A+++++methodTwo()%3B%0A+++%7D%0A%0A+++public+void+methodTwo()%0A+++%7B%0A+++++System.out.print(%22B%22)%3B%0A+++%7D%0A+++%0A+++public+static+void+main(String%5B%5D+args)%0A+++%7B%0A++++++Base+b+%3D+new+Derived()%3B%0A++++++b.methodOne()%3B%0A+++%7D%0A%7D%0A%0Aclass+Derived+extends+Base%0A%7B%0A+++public+void+methodOne()%0A+++%7B%0A++++++super.methodOne()%3B%0A++++++System.out.print(%22C%22)%3B%0A+++%7D%0A%0A+++public+void+methodTwo()%0A+++%7B%0A+++++super.methodTwo()%3B%0A+++++System.out.print(%22D%22)%3B%0A+++%7D%0A%7D&mode=display&curInstr=10).

The toString() method is a common method that is overriden. A subclass can override the superclass toString() method and call the super.toString() before adding on its own instance variables.

```java
// overriden toString() in subclass
public String toString()
{
  return super.toString() + "\n" + subclassInstanceVariables;
}
```

###  Programming Challenge : Customer Info

The Customer class below keeps track of the names and addresses of customers. It has a toString() method that prints out the name and address of the object.

1. Create a subclass OnlineCustomer that inherits from the Customer class and adds a new instance variable for the email address of a online customer.

2. Override the toString() method in the OnlineCustomer class to call the super class toString() method and then add on the email address. See the example above for help.

3. Test the class by uncommenting the OnlineCustomer objects in the main method.

**▶ ActiveCode `challenge-9-4-Customer-super`**（Programming Challenge）

Complete the OnlineCustomer class below which inherits from Customer and adds an email address and override the toString() method.
```java
public class Customer
{
    private String name;
    private String address;

    public Customer(String n, String a)
    {
       name = n;
       address = a;
    }

    public String toString()
    {
       return "Name: " + name + "\nAddress: " + address;
    }

    public static void main(String[] args)
    {
       Customer c = new Customer("Fran Santiago", "123 Main St., Anytown, USA");
       System.out.println(c);
      // OnlineCustomer c2 = new OnlineCustomer("Jasper Smith", "456 High St., Anytown, USA", "jsmith456@gmail.com");
       // System.out.println(c2);
    }
 }

 // Complete the OnlineCustomer class to inherit from Customer
 class OnlineCustomer
 {

 }
```

### Summary

- The keyword super can be used to call a superclass’s constructors and methods.

- The superclass method can be called in a subclass by using the keyword super with the method name and passing appropriate parameters.

---

<!-- source: Unit10-Inheritance/topic-10-5-hierarchies.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/topic-10-5-hierarchies.html)

## Inheritance Hierarchies

If you have multiple subclasses that inherit from a superclass, you can form an **inheritance hierarchy**. Every subclass is-a or is a kind of the superclass. For example, here is an inheritance hierarchy of Shapes. Square is-a Rectangle and a subclass of Rectangle. Rectangle is-a Shape and a subclass of Shape. In Java, the class **Object** is at the top of hierarchy. Every class in Java inherits from Object and is-an Object.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/shapes.png)
*Figure 1: An Inheritance Hierarchy of Shapes*

One of the main reasons to use an inheritance hierarchy is that the
instance variables and methods from a superclass are inherited and can be used in a subclass without rewriting or copying code.

**✏️ 簡答題 `hierarchy1`**
What variables and methods might be inherited from the superclass Shape in the inheritance hierarchy above?

**✏️ 簡答題 `hierarchy2`**
Can you make a 3 level inheritance hierarchy for living things on Earth?

### Superclass References

A superclass reference variable can hold an object of that superclass or of any of its subclasses. For example, a Shape reference variable can hold a Rectangle or Square object. (This is a type of **polymorphism** which will be defined in the next lesson).

```java
// The variables declared of type Shape can hold objects of its subclasses
Shape s1 = new Shape();
Shape s2 = new Rectangle();
Shape s3 = new Square();
```

Notice that the opposite is not true. You cannot declare a variable of the subclass and put in a superclass object. For example, a Square reference cannot hold a Shape object because not all Shapes are Squares. The code below will give an "Incompatible types: Shape cannot be converted to Square" error (although you could use a type-cast to get it to be a (Square)).

```java
// A subclass variable cannot hold the superclass object!
// A Square is-a Shape, but not all Shapes are Squares.
// Square q = new Shape(); // ERROR!!
```

Why is using a superclass reference for subclass objects useful? Because now, we can write methods with parameters of type Shape or have arrays of type Shape and use them with any of its subclasses as seen in the next sections.

 **Check your understanding**

**❓ 選擇題 `qinherRef`**

A class Student inherits from the superclass Person. Which of the following assignment statements will give a compiler error?

- 　 (a) Person p = new Person();  — *This declares and creates an object of the same class Person.*
- 　 (b) Person p = new Student();  — *This is allowed because a Student is-a Person.*
- 　 (c) Student s = new Student();  — *This declares and creates an object of the same class Student.*
- ✔ (d) Student s = new Person();  — *This is not allowed because a Person is not always a Student. *

### Superclass Method Parameters

Another advantage of an inheritance hierarchy is that we can write methods with parameters of the superclass type and pass in subclass objects to them. For example, the print(Shape) method below could be called with many different Shape subclasses and work for Rectangles, Squares, etc.

```java
// This will work with all Shape subclasses (Squares, Rectangles, etc.) too
public void print(Shape s)
{
   ...
}
```

 **Coding Exercise**

Notice that in the following code, the print method has a parameter of type Person, but it can be called with Student or Person objects in the main method. Which toString() method is called? It depends on whether a Person or Student is passed in at runtime. What would happen if you commented out the Student toString() method? Which one would be called now?

**▶ ActiveCode `superclassMethod`**（課文內練習）

Which toString() method is called below? What would happen if you commented out the Student toString() method? Which one would be called now?
```java
public class Tester
{
     // This will implicitly call the toString() method of object p
     public void print(Person p)
     {
        System.out.println(p);
     }
     public static void main(String[] args)
     {
        Person p = new Person("Sila");
        Student s = new Student("Tully", 1001);
        Tester t = new Tester();
        t.print(p); //call print with a Person
        t.print(s); //call print with a Student
     }
  }

  class Person
  {
     private String name;
     public Person(String name)
     {
        this.name = name;
     }
     public String toString()
     {
        return name;
     }
  }

  class Student extends Person
  {
     private int id;
     public Student(String name, int id)
     {
        super(name);
        this.id = id;
     }
     public String toString()
     {
        return super.toString() + " " + id;
     }
  }
```

### Superclass Arrays and ArrayLists

Using inheritance hierarchies, we can create arrays and ArrayLists using the superclass type and put in values that are of the subclass type. This can be very useful! For example, here is a Shape array and a Shape ArrayList that can hold any objects of the Shape subclasses.

```java
// This shape array can hold the subclass objects too
Shape[] shapeArray = { new Rectangle(), new Square(), new Shape() };
// The shape ArrayList can add subclass objects too
ArrayList<Shape> shapeList = new ArrayList<Shape>();
shapeList.add(new Shape());
shapeList.add(new Rectangle());
shapeList.add(new Square());
```

Notice that the add method in ArrayLists actually has a parameter type of Object, add(Object), but we can use it with any subclass object!

 **Coding Exercise**

The code below has an ArrayList of Pets that can hold Pet or Dog objects. Notice that the loop works with a variable of type Pet because Dogs are Pets too!

**▶ ActiveCode `superclassArray`**（課文內練習）

Scroll down to look at the Dog class and add a similar Cat class that extends Pet. Scroll back to the main method and add some Cat objects to the ArrayList too. Does the petList work with Cats too?
```java
import java.util.*; // for ArrayList

 public class Pet
 {
     private String name;
     private String type;

     public Pet(String n, String t)
     {
        name = n;
        type = t;
     }
     public String toString()
     {
        return name + " is a " + type;
     }

     public static void main(String[] args)
     {
         ArrayList<Pet> petList = new ArrayList<Pet>();
         petList.add(new Pet("Sammy","hamster"));
         petList.add(new Dog("Fido"));
         // This loop will work for all subclasses of Pet
         for(Pet p : petList)
         {
            System.out.println(p);
         }
     }
  }
  class Dog extends Pet
  {
     public Dog(String n)
     {
       super(n, "dog");
     }
  }
```

 **Check your understanding**

**❓ 選擇題 `qoo_4`**

 Which of the following reasons for using an inheritance hierarchy are valid?
 I.   Object methods from a superclass can be used in a subclass without rewriting or copying code.
 II.  Objects from subclasses can be passed as arguments to a method that takes an argument of the parent type.
 III. Objects from subclasses can be stored in the same array of the parent type.
 IV.  All of the above
 V.   None of the above

- 　 (a) V  — *In fact, all of the reasons listed are valid. Subclasses can reuse object methods written for superclasses without code replication, subclasses can be stored in the same array when the array is declared to be of the parent type, and objects of subclasses can passed as arguments of the superclass type. All of which make writing code more streamlined.*
- ✔ (b) IV  — *All of these are valid reasons to use an inheritance hierarchy.*
- 　 (c) I and II  — *III is also valid. In some cases you might want to store objects of subclasses together in a single array declared to be of the parent type, and inheritance allows for this.*
- 　 (d) I and III  — *II is also valid. In some cases a single method is applicable for a number of subclasses, and inheritance allows you to pass objects of the subclasses to the same method if it takes an argument of the parent type, instead of writing individual methods for each subclass.*
- 　 (e) I only  — *I and III are also valid, in some cases a single method is applicable for a number of subclasses, and inheritance allows you to pass all the subclasses to the same method instead of writing individual methods for each subclass and you might want to store subclasses together in a single array, and inheritance allows for this.*

###  Programming Challenge : Shopping Cart

![Shopping](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/shoppingcart.png)

The following code contains a class called ShoppingCart that simulates a grocery store or an online store's shopping cart. It has an ArrayList called order that you can use to add Items to the shopping cart. The Item class keeps track of the name and the price of each Item. If you run the code below, you will see that it adds 2 items to the cart and then prints out the total order. It may be easier to follow and change the code in this repl.it link. We encourage you to work in pairs.

In this challenge, you will add a new class called DiscountedItem that extends the Item class. The ArrayList of Items will still work since it can hold the subclasses of Items too! The ShoppingCart printOrder() method will work with Items and DiscountedItems but note that it has an if statement that treats DiscountedItems differently.

In the DiscountedItem subclass,

1. Add an instance variable for the discount amount.

2. Add constructors that call the super constructor Item.

3. Add get/set methods for discount. The get method is given below but you should modify it.

4. Add a toString() method that returns a string that includes a call to the super toString() method that will print out the price as well as the discount amount using the super.valueToString() method to format it. You could put the discount in parentheses with a minus sign in front of it like "(- $.50)".

5. Uncomment the code in the main method to test adding DiscountedItems to the cart.

6. If you used repl.it or another IDE to complete this challenge, copy the code for DiscountedItem into the ActiveCode below so that it is saved for the next lesson.

**▶ ActiveCode `challenge-9-5-shopping`**（Programming Challenge）

Complete the class DiscountedItem below that inherits from Item and adds an discount instance variable with a constructor, get/set, and a toString method. Try adding discounted items to the cart in main.
```java
import java.util.*;

  /**
     The ShoppingCart class has an ArrayList of Items.
     You will write a new class DiscountedItem that extends Item.
     This code is adapted from https://practiceit.cs.washington.edu/problem/view/bjp4/chapter9/e10-DiscountBill
  */

  public class Tester
  {
    public static void main(String[] args) {
      ShoppingCart cart = new ShoppingCart();
      cart.add(new Item("bread", 3.25));
      cart.add(new Item("milk", 2.50));
      //cart.add(new DiscountedItem("ice cream", 4.50, 1.50));
      //cart.add(new DiscountedItem("apples", 1.35, 0.25));

      cart.printOrder();
    }
  }

  // DiscountedItem inherits from Item
  class DiscountedItem extends Item
  {
      // add an instance variable for the discount

      // Add constructors that call the super constructor

      // Add get/set methods for discount
      public double getDiscount()
      {
        return 0.0; // return discount here instead of 0
      }

      // Add a toString() method that returns a call to the super toString
      // and then the discount in parentheses using the super.valueToString() method

  }

  class ShoppingCart
  {
      private ArrayList<Item> order;
      private double total;
      private double internalDiscount;

      public ShoppingCart()
      {
          order = new ArrayList<Item>();
          total = 0.0;
          internalDiscount = 0.0;
      }

      public void add(Item i) {
          order.add(i);
          total += i.getPrice();
          if (i instanceof DiscountedItem)
             internalDiscount += ((DiscountedItem) i).getDiscount();
      }

     /** printOrder() will call toString() to print */
      public void printOrder() {
          System.out.println(this);
      }

      public String toString() {
          return discountToString();
      }

      public String discountToString() {
          return orderToString() + "\nSub-total: " + valueToString(total) + "\nDiscount: " + valueToString(internalDiscount) + "\nTotal: " + valueToString(total - internalDiscount);
      }

      private String valueToString(double value) {
          value = Math.rint(value * 100) / 100.0;
          String result = "" + Math.abs(value);
          if(result.indexOf(".") == result.length() - 2) {
              result += "0";
          }
          result = "$" + result;
          return result;
      }

      public String orderToString() {
          String build = "\nOrder Items:\n";
          for(int i = 0; i < order.size(); i++) {
              build += "   " + order.get(i);
              if(i != order.size() - 1) {
                  build += "\n";
              }
          }
          return build;
      }
    }

    class Item {
      private String name;
      private double price;

      public Item()
      {
        this.name = "";
        this.price = 0.0;
      }

      public Item(String name, double price) {
              this.name = name;
              this.price = price;
      }

      public double getPrice() {
              return price;
      }

      public String valueToString(double value) {
              String result = "" + Math.abs(value);
              if(result.indexOf(".") == result.length() - 2) {
                  result += "0";
              }
              result = "$" + result;
              return result;
      }

      public String toString() {
              return name + " " + valueToString(price);
      }
     }
```

### Summary

- An **inheritance hierarchy** of subclasses inheriting from superclasses can be formed with Object being the top of the hierarchy.

- When a class S "is-a" class T, T is referred to as a superclass, and S is referred to as a subclass.

- If S is a subclass of T, then a reference of type T can be used to refer to an object of type T or S. This is called polymorphism, defined more in the next lesson.

- Declaring references of type T, when S is a subclass of T, is useful in the declaring formal method parameters of type T, arrays of type T[], and ArrayList<T> of type T so that all the subclasses of T can also be used with these.

---

<!-- source: Unit10-Inheritance/topic-10-6-polymorphism.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/topic-10-6-polymorphism.html)

## Polymorphism

**Polymorphism** is a big word that you can break down into "poly" which means many and "morphism" which means form.  So, it just means many forms.  In Java it means that the method that gets called at **run-time** (when the code is run) depends on the *type* of the object at run-time.

This is simliar to a toddler toy that has pictures of animals and when a handle is pulled an arrow spins.  When the arrow stops the toy plays the sound associated with that animal.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/SeeNSay.jpg)
*Figure 1: A see n say toy*

If you were simulating this toy in software you could create an Animal class that had a makeNoise method. Each subclass of Animal would override the makeNoise method to make the correct noise for that type.  This type of polymorphism is called **inheritance-based polymorphism**.  You have a common parent class, but the behavior is specified in the child class.

> **Note**
> In Java an object variable has both a **declared (compile-time) type** and an **actual (run-time) type**.  The *declared (compile-time) type*  of a variable is the type that is used in the declaration.  The *actual (run-time) type* is the class that actually creates the object using new.

The variable `nameList` declared below has a **declared type** of `List` and an **actual** or **run-time type** of `ArrayList`.  The complier will check if the declared type has the methods or inherits the methods being used in the code and give an error if it doesn't find the method(s).  The List interface does have an `add` method so this code will compile.  At run-time the execution environment will first look for the `add` method in the `ArrayList` class since that is the actual or run-time type. If it doesn't find it there it will look in the parent class and keep looking up the inheritance tree until it finds the method. It may go up all the way to the Object class.  The method will be found, since otherwise the code would not have compiled.

```java
List<String> nameList = new ArrayList<String>();
nameList.add("Hi");
```

The variable `message` declared below has a **declared type** of `Object` and an **actual** or **run-time type** of `String`.  Since the declared type of `message` is `Object` the code `message.indexOf("h");` will cause a compiler error since the `Object` class does not have an `indexOf` method.

```java
Object message = new String("hi");
message.indexOf("h"); // ERROR!! Objects don't have indexOf!
```

At compile time, the compiler uses the declared type to check that the methods you are trying to use are available to an object of that type.  The code won't compile if the methods don't exist in that class or some parent class of that class.  At run-time, the actual method that is called depends on the actual type of the object.  Remember that an object keeps a reference to the class that created it (an object of the class called `Class`).  When a method is called at run-time the first place that is checked for that method is the class that created the object.  If the method is found there it will be executed.  If not, the parent of that class will be checked and so on until the method is found.

In the last lesson on inheritance hierarchies, we were actually seeing polymorphic behavior at run-time in the following ways.

1. Polymorphic assignment statements such as `Shape s = new Rectangle();`
2. Polymorphic parameters such as `print(Shape)` being called with different subclass types.
3. Polymorphic array and ArrayList types such as `Shape[] shapeArray = { new Rectangle(), new Square() };`

In all of these cases, there are no errors at compile-time because the compiler checks that the "subclass is-a superclass" relationship is true. But at run-time, the Java interpreter will use the object's actual subclass type and call the subclass methods for any overriden methods. This is why they are polymorphic -- the same code can have different results depending on the object's actual type at run-time.

 **Check your understanding**

**❓ 選擇題 `qoo_10`**

What is the output from running the main method in the Shape class?

```java
public class Shape {
   public void what() { System.out.print("Shape ");}

   public static void main(String[] args) {

      Shape[] shapes = {new Shape(), new Rectangle(), new Square(),
                        new Circle()};
      for (Shape s : shapes)
      {
         s.what();
         System.out.print(" ");
      }
   }

}

class Rectangle extends Shape {
   public void what() { System.out.print("Rectangle "); }
}

class Square extends Rectangle {
}

class Oval extends Shape {
   public void what() { System.out.print("Oval "); }
}

class Circle extends Oval {
   public void what() { System.out.print("Circle ");}
}
```

- 　 (a) Shape Shape Shape Shape  — *The Rectangle subclass of Shape overrides the what method so this can't be right.*
- 　 (b) Shape Rectangle Square Circle  — *The Square subclass doesn't not override the what method so it will use the one in Rectangle.  *
- 　 (c) There will be a compile time error  — *This code will compile.  The declared type can hold objects of that type or any subclass of the type.*
- ✔ (d) Shape Rectangle Rectangle Circle  — *The Shape object will print Shape.  The Rectangle object will print Rectangle.  The Square object will also print Rectangle since it doesn't overrride the what method.  The Circle object will print Circle.  *
- 　 (e) Shape Rectangle Rectangle Oval  — *The Circle class does override the what method so this can't be right.  *

You can step through this code using the Java Visualizer by clicking on the following link [Shape Example](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=public+class+Shape+%7B%0A+++public+void+what()+%7B+System.out.print(%22Shape+%22)%3B%7D%0A+++++++++%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A+++++++++%0A++++++Shape%5B%5D+shapes+%3D+%7Bnew+Shape(),+new+Rectangle(),+new+Square(),+%0A++++++++++++++++++++++++++++++new+Circle()%7D%3B%0A++++++for+(Shape+s+%3A+shapes)%0A++++++%7B%0A+++++++++s.what()%3B%0A+++++++++System.out.print(%22+%22)%3B%0A++++++%7D%0A+++%7D%0A%0A%7D+%0A%0Aclass+Rectangle+extends+Shape+%7B%0A+++public+void+what()+%7B+System.out.print(%22Rectangle+%22)%3B+%7D%0A%7D%0A%0Aclass+Square+extends+Rectangle+%7B%0A%7D%0A++++++%0Aclass+Oval+extends+Shape+%7B%0A+++public+void+what()+%7B+System.out.print(%22Oval+%22)%3B+%7D%0A%7D%0A%0Aclass+Circle+extends+Oval+%7B%0A+++public+void+what()+%7B+System.out.print(%22Circle+%22)%3B%7D%0A%7D%0A%0A&mode=display&curInstr=38).

**❓ 選擇題 `qoo_11`**

What is the output from running the main method in the Student class?

```java
public class Student {

   public String getFood() {
      return "Pizza";
   }

   public String getInfo()  {
     return this.getFood();
   }

   public static void main(String[] args)
   {
     Student s1 = new GradStudent();
     s1.getInfo();
   }
}

class GradStudent extends Student {

  public String getFood() {
     return "Taco";
  }

}
```

- 　 (a) Pizza  — *This would be true if s1 was actually a Student, but it is a GradStudent.  Remember that the run-time will look for the method first in the class that created the object.*
- ✔ (b) Taco  — *Even though the getInfo method is in Student when getFood is called the run-time will look for that method first in the class that created this object which in this case is the GradStudent class.*
- 　 (c) You will get a compile time error  — *This code will compile.  The student class does have a getInfo method.  *
- 　 (d) You will get a run-time error  — *There is no problem at run-time. *

You can step through this code using the Java Visualizer by clicking on the following link [Student Example](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=public+class+Student+%7B%0A+++%0A+++public+String+getFood()+%7B%0A++++++return+%22Pizza%22%3B%0A+++%7D%0A+++%0A+++public+String+getInfo()++%7B+%0A++++++return+this.getFood()%3B+%0A+++%7D%0A+++%0A+++public+static+void+main(String%5B%5D+args)%0A+++%7B%0A++++++Student+s1+%3D+new+GradStudent()%3B%0A++++++System.out.println(s1.getInfo())%3B%0A+++%7D%0A%7D%0A%0Aclass+GradStudent+extends+Student+%7B%0A+++%0A+++public+String+getFood()+%7B%0A++++++return+%22Taco%22%3B%0A+++%7D%0A++++++++%0A+++%0A%7D%0A&mode=display&curInstr=10).

**❓ 選擇題 `qoo_12`**

What is the output from running the main method in the RaceCar class?

```java
public class Car
{
  private int fuel;

  public Car() { fuel = 0; }
  public Car(int g) { fuel = g; }

  public void addFuel() { fuel++; }
  public void display() { System.out.print(fuel + " "); }

  public static void main(String[] args)
  {
     Car car = new Car(5);
     Car fastCar = new RaceCar(5);
     car.display();
     car.addFuel();
     car.display();
     fastCar.display();
     fastCar.addFuel();
     fastCar.display();
  }

}

class RaceCar extends Car
{
  public RaceCar(int g) { super(2*g); }
}
```

- ✔ (a) 5 6 10 11  — *The code compiles correctly, and because RaceCar extends the Car class, all the public object methods of Car can be used by RaceCar objects.*
- 　 (b) 5 6 5 6  — *RaceCar, while it inherits object methods from Car via inheritance, has a separate and different constructor that sets the initial fuel amount to 2 * g, thus in this case, fuel for fastCar is set to 10 initially.*
- 　 (c) 10 11 10 11  — *The variable car is a Car object, so the constructor used is not the same as the fastCar object which is a RaceCar. The car constructor does not change the passed in parameter, so it is set to 5 initially. *
- 　 (d) The code won't compile.    — *RaceCar inherits from the Car class so all the public object methods in Car can be accessed by any object of the RaceCar class.*

You can step through the code using the Java Visualizer by clicking on the following link: [Car Example](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=public+class+Car%0A%7B%0A+++private+int+fuel%3B%0A%0A+++public+Car()+%7B+fuel+%3D+0%3B+%7D+%0A+++public+Car(int+g)+%7B+fuel+%3D+g%3B+%7D%0A%0A+++public+void+addFuel()+%7B+fuel%2B%2B%3B+%7D%0A+++public+void+display()+%7B+System.out.print(fuel+%2B+%22+%22)%3B+%7D%0A+++%0A+++public+static+void+main(String%5B%5D+args)%0A+++%7B%0A++++++Car+car+%3D+new+Car(5)%3B%0A++++++Car+fastCar+%3D+new+RaceCar(5)%3B%0A++++++car.display()%3B%0A++++++car.addFuel()%3B%0A++++++car.display()%3B%0A++++++fastCar.display()%3B%0A++++++fastCar.addFuel()%3B%0A++++++fastCar.display()%3B%0A++++%7D%0A%7D%0A%0Aclass+RaceCar+extends+Car%0A%7B%0A+++public+RaceCar(int+g)+%7B+super(2*g)%3B+%7D%0A%7D+%0A&mode=display&curInstr=0).

**❓ 選擇題 `qoo_13`**

Given the following class definitions and a declaration of Book b = new Dictionary which of the following will cause a compile-time error?

```java
public class Book
{
   public String getISBN()
   {
      // implementation not shown
   }

   // constructors, fields, and other methods not shown
}

public class Dictionary extends Book
{
   public String getDefinition()
   {
      // implementation not shown
   }
}
```

- 　 (a) b.getISBN();  — *The b object is actually a Dictionary object which inherits the getISBN method from Book.*
- ✔ (b) b.getDefintion();  — *At compile time the declared type is Book and the Book class does not have or inherit a getDefintion method.*
- 　 (c) ((Dictionary) b).getDefinition();  — *Casting to Dictionary means that the compiler will check the Dictionary class for the getDefinition method.*

###  Programming Challenge : Shopping Cart 2

![Shopping](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/shoppingcart.png)

In the last lesson, you created a class called DiscountedItem as part of a Shopping Cart application. Please copy your solutions from the last lesson into the Active Code window below (or in repl or another IDE) before completing this challenge.

The ShoppingCart contains a polymorphic ArrayList called order that you can use to add Items or DiscountedItems to the shopping cart. The Item class keeps track of the name and the price of each Item. The DiscountedItem class you wrote in the last lesson adds on a discount amount.

In this challenge, you will write a method called `int countDiscountedItems()` in the ShoppingCart class.

- This method will use a loop to traverse the ArrayList of Items called order.
- In the loop, you will test if each Item is a DiscountedItem by using the `instanceof` keyword ((object instanceof Class) returns true or false) similar to its use in the add(Item) method.
- If it is a DiscountedItem, then you will count it.
- At the end of the loop, the method will return the count.
- Make sure you print out the number of discounted items in the main method or in printOrder(), so that you can test your method. Add more items to the order to test it.

**▶ ActiveCode `challenge-9-6-shopping2`**（Programming Challenge）

Copy in your code for DiscountedItem below and then write a method called countDiscountedItems which traverses the polymorphic ArrayLists of Items. Use instanceOf to test items to see see if they are a DiscountedItem.
```java
import java.util.*;

  /**
     The ShoppingCart class has an ArrayList of Items.
     You will write a new class DiscountedItem that extends Item.
     This code is adapted https://practiceit.cs.washington.edu/problem/view/bjp4/chapter9/e10-DiscountBill
  */

  public class Tester
  {
    public static void main(String[] args) {
      ShoppingCart cart = new ShoppingCart();
      cart.add(new Item("bread", 3.25));
      cart.add(new Item("milk", 2.50));
      //cart.add(new DiscountedItem("ice cream", 4.50, 1.50));
      //cart.add(new DiscountedItem("apples", 1.35, 0.25));

      cart.printOrder();
    }
  }

  class DiscountedItem extends Item
  {
      // Copy your code from the last lesson's challenge here!
  }

  // Add a method called countDiscountedItems()
  class ShoppingCart
  {
      private ArrayList<Item> order;
      private double total;
      private double internalDiscount;

      public ShoppingCart()
      {
          order = new ArrayList<Item>();
          total = 0.0;
          internalDiscount = 0.0;
      }

      public void add(Item i) {
          order.add(i);
          total += i.getPrice();
          if (i instanceof DiscountedItem)
             internalDiscount += ((DiscountedItem) i).getDiscount();
      }

     /** printOrder() will call toString() to print */
      public void printOrder() {
          System.out.println(this);
      }

      public String toString() {
          return discountToString();
      }

      public String discountToString() {
          return orderToString() + "\nSub-total: " + valueToString(total) + "\nDiscount: " + valueToString(internalDiscount) + "\nTotal: " + valueToString(total - internalDiscount);
      }

      private String valueToString(double value) {
          value = Math.rint(value * 100) / 100.0;
          String result = "" + Math.abs(value);
          if(result.indexOf(".") == result.length() - 2) {
              result += "0";
          }
          result = "$" + result;
          return result;
      }

      public String orderToString() {
          String build = "\nOrder Items:\n";
          for(int i = 0; i < order.size(); i++) {
              build += "   " + order.get(i);
              if(i != order.size() - 1) {
                  build += "\n";
              }
          }
          return build;
      }
    }

    class Item {
      private String name;
      private double price;

      public Item()
      {
        this.name = "";
        this.price = 0.0;
      }

      public Item(String name, double price) {
              this.name = name;
              this.price = price;
      }

      public double getPrice() {
              return price;
      }

      public String valueToString(double value) {
              String result = "" + Math.abs(value);
              if(result.indexOf(".") == result.length() - 2) {
                  result += "0";
              }
              result = "$" + result;
              return result;
      }

      public String toString() {
              return name + " " + valueToString(price);
      }
     }
```

### Summary

- At compile time, methods in or inherited by the **declared type** determine the correctness of a non-static method call.

- At run-time, the method in the **actual object type** is executed for a non-static method call. This is called **polymorphism**.

---

<!-- source: Unit10-Inheritance/topic-10-7-Object.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/topic-10-7-Object.html)

## Object Superclass

The **Object** class is the superclass of all other classes in Java and a part of the
built-in java.lang package. If a parent class isn't specified using the **extends** keyword, the
class will inherit from the `Object` class.
What does a class inherit from the `Object` class?
There are two main methods that are most used, toString() and equals(Object), from the
Object class at the bottom, which are covered in more detail below.

- String toString()
- boolean equals(Object other)

### toString() method

One commonly overriden Object method is toString(), which is often used to print out the attributes of an object. It is a good idea to write your own toString() method in every class. In a subclass, toString() can call the superclass toString() method using super.toString() and then add on its own attributes.

 **Coding Exercise**

In the following code, the Person class overrides the Object toString() method and the Student class overrides the Person toString() method. They each add on their attributes.

**▶ ActiveCode `toStringDemo`**（課文內練習）

After trying the code below, add another subclass called APStudent that extends Student with a new attribute called APscore and override the toString() method to call the superclass method and then add on the APscore. Create an APStudent object in the main method to test it.
```java
public class Person
{
   private String name;
   public Person(String name)
   {
      this.name = name;
   }
   public String toString()
   {
      return name;
   }
   public static void main(String[] args)
   {
      Person p = new Person("Sila");
      Student s = new Student("Tully", 1001);
      System.out.println(p); //call Person toString
      System.out.println(s);  //call Student toString
   }
}

class Student extends Person
{
   private int id;
   public Student(String name, int id)
   {
      super(name);
      this.id = id;
   }
   public String toString()
   {
      return super.toString() + " " + id;
   }
}
```

### equals Method

One of the important things that gets inherited from the Object superclass is the `equals(Object obj)` method.  This method is used to test if the current object and the passed object called `obj` are equal. But what does that mean?

As seen in the code below, the `equals` method that is inherited from the `Object` class only returns true if the two objects references refer to the same object.

 **Coding Exercise**

**▶ ActiveCode `ObjEquals`**（課文內練習）

Try to guess what this code will print out before running it.
```java
public class Person
{
   private String name;

   public Person(String theName)
   {
      this.name = theName;
   }

   public static void main(String[] args)
   {
      Person p1 = new Person("Kairen");
      Person p2 = new Person("Jewel");
      Person p3 = new Person("Kairen");
      Person p4 = p3;
      System.out.println(p1.equals(p2));
      System.out.println(p2.equals(p3));
      System.out.println(p1.equals(p3));
      System.out.println(p3.equals(p4));

   }
}
```

The `equals` method inherited from the `Object` class only returns true when the two references point to the same object as shown in the code above and figure 1 below.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/equalsEx.png)
*Figure 1: A picture from the Java Visualizer showing that only p3 and p4 refer to the same object.*

### Overriding the equals Method

If you want to change how the inherited `equals` method works you can **override** it so that the new method is called instead of the inherited one.  The `String` class **overrides** the inherited equals method to return true when the two objects have the same characters in the same order as shown in the code below.

 **Coding Exercise**

**▶ ActiveCode `StringTest1`**（課文內練習）

Try to guess what this code will print out before running it.
```java
public class StringTest
{
   public static void main(String[] args)
   {
      String s1 = "hi";
      String s2 = "Hi";
      String s3 = new String("hi");
      System.out.println(s1.equals(s2));
      System.out.println(s2.equals(s3));
      System.out.println(s1.equals(s3));
   }
}
```

Any class can override the inherited `equals` method by providing a method with the same method signature (method name and parameter list) and return type.  The provided method will be called instead of the inherited one, which is why we say that the new method **overrides** the inherited method.  The `Person` class below **overrides** the inherited `equals` method.

 **Coding Exercise**

**▶ ActiveCode `OverrideEquals`**（課文內練習）

Try to guess what this code will print out before running it.
```java
public class Person
{
   private String name;

   public Person(String theName)
   {
      this.name = theName;
   }

   /** Overriden equals method that checks if names are equal
       in this Person object and an the other Object.
       */
   public boolean equals(Object other)
   {
      // Type cast other to a Person
      Person otherPerson = (Person) other;
      // Check if names are equal
      return this.name.equals(otherPerson.name);
   }

   public static void main(String[] args)
   {
      Person p1 = new Person("Gabe");
      Person p2 = new Person("Gus");
      Person p3 = new Person("Gabe");
      Person p4 = p3;
      System.out.println(p1.equals(p2));
      System.out.println(p2.equals(p3));
      System.out.println(p1.equals(p3));
      System.out.println(p3.equals(p4));
   }
}
```

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/overrideEquals.png)
*Figure 2: A picture from the Java Visualizer showing the object references and objects.*

You can step through this code in the Java Visualizer by clicking on the following link: [OverrideEquals Ex](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=public+class+Person%0A%7B%0A++++++private+String+name%3B%0A++++++%0A++++++public+Person(String+theName)%0A++++++%7B%0A+++++++++this.name+%3D+theName%3B%0A++++++%7D%0A++++++%0A++++++public+boolean+equals(Object+other)%0A++++++%7B%0A+++++++++Person+otherPerson+%3D+(Person)+other%3B%0A+++++++++return+this.name.equals(otherPerson.name)%3B%0A++++++%7D%0A++++++%0A++++++public+static+void+main(String%5B%5D+args)%0A++++++%7B%0A+++++++++Person+p1+%3D+new+Person(%22Gabe%22)%3B%0A+++++++++Person+p2+%3D+new+Person(%22Gus%22)%3B%0A+++++++++Person+p3+%3D+new+Person(%22Gabe%22)%3B%0A+++++++++Person+p4+%3D+p3%3B%0A+++++++++System.out.println(p1.equals(p2))%3B%0A+++++++++System.out.println(p2.equals(p3))%3B%0A+++++++++System.out.println(p1.equals(p3))%3B%0A+++++++++System.out.println(p3.equals(p4))%3B%0A+++++++++%0A++++++%7D%0A%7D&mode=display&curInstr=23).

To write your own equals method, you must:

1. Use the `public boolean equals(Object other)` method signature
2. Type cast other to your Classname
3. Return whether this object's attribute(s) equals the other object's attribute(s) with == for primitive types like int and double, or equals for reference types like String or another class.

```java
public boolean equals(Object other)
{
   // Type cast other to your Classname
   Classname otherObj = (Classname) other;
   // Check if attributes are equal
   return (this.attribute == otherObj.attribute);
   // or this.attribute.equals(otherObj.attribute) if attribute a String
}
```

If you need to check multiple attributes, for example a name and an address for Person objects, you can use && to combine tests.

```java
return (this.attribute1 == otherObj.attribute1) &&
       this.attribute2.equals(otherObj.attribute2)
```

If you are writing an equals method for a subclass, you can call the superclass equals using the **super** keyword to check the attributes in the superclass and then check the attributes in the subclass.

```java
return super.equals(otherObj) &&
       (this.attribute == otherObj.attribute)
```

###  Programming Challenge : Savings Account

In the following code, a bank account class contains the account holder's name and the money balance in the account.

Work in pairs to write the following code and test each part before moving on to the next step:

1. Write a toString() method for Account that returns the name and balance with a comma in between.

2. Write an equals method for Account that checks that the name and balance are equal.

3. Write a subclass called SavingsAccount that extends Account and  adds an interest rate variable.

4. Write a toString() method for SavingsAccount that returns a call to the super toString() method and the interest rate.

5. Write an equals method for SavingsAccount that calls the superclass equals method and checks that the interest rates are equal.

**▶ ActiveCode `challenge-9-7-savingsaccount`**（Programming Challenge）

Complete the subclass SavingsAccount below which inherits from Account and adds an interest rate variable. Write a toSTring and an equals method for it.
```java
public class Account
{
    private String name;
    private double balance;

    public Account(String name, double balance)
    {
       this.name = name;
       this.balance = balance;
    }
    public static void main(String[] args)
    {

    }
}

class SavingsAccount
{

}
```

### Summary

- The Object class is the superclass of all other classes in Java and a part of the built-in java.lang package.

- The following Object class methods and constructors, including what they do and when they are used, are part of the Java Quick Reference:

  - String toString()
  - boolean equals(Object other)

- Subclasses of Object often override the equals and toString methods with class-specific implementations.

---

<!-- source: Unit10-Inheritance/ooSummary.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/ooSummary.html)

## Inheritance Summary

In this chapter you learned about **inheritance**.  In an object-oriented program you write classes that define what objects of each class know (instance variables) and can do (methods).  One class can inherit object instance variables and methods from another, which makes the amount of code that you have to write smaller and makes the classes easier to test and extend.

### Concept Summary

- **object** - Objects do the action in an object-oriented program. An object can have things it knows (attributes) and things it can do (methods).  An object is created by a class and keeps a reference to the class that created it.
- **class** - A class defines what all objects of that class know (attributes) and can do (methods).  You can also have data and behavior in the object that represents the class (class instance variables and methods).  All objects of a class have access to class instance variables and class methods, but these can also be accessed using `className.variable` or `className.method()`.
- **inheritance** - One class can inherit object instance variables and methods from another.  This makes it easy to reuse another class by extending it (inheriting from it).  This is called specialization.  You can also pull out common instance variables and/or methods from several related classes and put those in a common parent class.  This is called generalization.
- **polymorphism** - The runtime type of an object can be that type or any subclass of the declared type. All method calls are resolved starting with the class that created the object.  If the method isn't found in the class that created the object, then it will look in the parent class and keep looking up the inheritance tree until it finds the method.  The method must exist, or the code would not have complied.
- **parent class** - One class can inherit from another and the class that it is inheriting from is called the parent class.  The parent class is specified in the class declaration using the `extends` keyword followed by the parent class name.
- **child class** - The class that is doing the inheriting is called the child class.  It inherits access to the object instance variables and methods in the parent class.
- **subclass** - A child class is also called a subclass.
- **superclass** - A parent class is also called a superclass.
- **declared type** - The type that was used in the declaration.  `List aList = new ArrayList()` has a declared type of `List`.  This is used at compile time to check that the object has the methods that are being used in the code.
- **run-time type** - The type of the class that created the object. `List aList = new ArrayList()` has a run-time type of `ArrayList`.  This is used at run-time to find the method to execute.
- **overrides** - A child class can have the same method signature (method name and parameter list) as a parent class. Since methods are resolved starting with the class that created the object, that method will be called instead of the inherited parent method, so the child method overrides the parent method.
- **overload** - At least two methods with the same name but different parameter lists.  The parameter lists can differ by the number of parameters and/or the types.
- **getter** - A method that returns the value of an instance variable in an object.
- **setter** - A method that sets the value of am instance variable in an object.
- **accessor** - Another name for a getter method - one that returns the value of a instance variable.
- **mutator** - Another name for a setter method - one that changes the value of a instance variable.

### Java Keyword Summary

- **extends** - Used to specify the parent class to inherit from.  It is followed by the name of the parent class, like this: `public class ChildName extends ParentName`.  If no `extends` keyword is used in the class declaration, then the class will automatically inherit from the `Object` class.
- **static** - Keyword used to indicate that a instance variable or method is part of the class and not part of each object created by the class.
- **super** - Keyword used to call a method in a parent class.  This is useful if a child class overrides an inherited method, but still wants to call it.

### Vocabulary Practice

**✏️ 配對題 `ch10oo_match_1`**
Drag the item from the left and drop it on its corresponding answer on the right.  Click the "Check Me" button to see if you are correct.
- A class that extends another class ↔ child class
- A class that is being extended ↔ parent class
- Using the run-time type of an object to determine which method to call ↔ polymorphism
- Providing a method in a child class with the same declaration as a parent method ↔ override

**✏️ 配對題 `ch10oo_match_2`**
Drag the description from the left and drop it on the correct code on the right.  Click the "Check Me" button to see if you are correct.
- What does the actual work in an object-oriented program ↔ object
- Defines what all objects of the class know and can do ↔ class
- Returns the value of an instance variable ↔ getter
- Sets the value of an instance variable ↔ setter

**✏️ 配對題 `ch10oo_match_3`**
Drag the description from the left and drop it on the correct code on the right.  Click the "Check Me" button to see if you are correct.
- A class that inherits from the specified class ↔ subclass
- Two methods with the same method name in a class, but with different parameters ↔ overload
- The type the object was declared as ↔ declared type
- The class that created the object ↔ actual type

For more practice, see this Quizlet.

### Common Mistakes

  -  Using inheritance (is a kind of) when you should use association (has a).  A school has classes, it is not a type of class.  A high school is a kind of school.
  -  Using an instance variable for a type of class instead of subclasses.  If you ever find yourself creating conditionals based on the type of object use subclasses instead.
  -  Copying code instead of creating a subclass or pulling out a common superclass.  If you ever find yourself copying object attributes or methods try creating a subclass instead or pull out a common superclass.

---

<!-- source: Unit10-Inheritance/ooParsonsPractice.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/ooParsonsPractice.html)

## Mixed Up Code Practice

Try to solve each of the following. Click the *Check Me* button to check each solution.  You will be told if your solution is too short, has a block in the wrong order, or you are using the wrong block.  Some of the problems have an extra block or two that aren't needed in the correct solution.  Try to solve these on your phone or other mobile device!

**🧩 Mixed Up（Parsons）`oopex2muc`**

The following program segment should create an empty Dog class that is a child of the Animal class. But, the blocks have been mixed up and may include extra blocks that are not needed in a correct solution. Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Dog extends Animal {
// ✗ 干擾方塊：public Animal class Dog {
// ✗ 干擾方塊：public class Animal extends Dog {
// ✗ 干擾方塊：public class Dog implements Animal {
} // end class
```

**🧩 Mixed Up（Parsons）`oopex3muc`**

The following program should overload a void method talk with no parameters. But, the blocks have been mixed up and may include extra blocks that are not needed in a correct solution. Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class GenericPerson
{
   public void talk()
   {
      System.out.println("Hello!");
   }
}

public class Person extends GenericPerson {
    public void talk(String name) {
        System.out.println("Hello" + name);
    }
// ✗ 干擾方塊：public String talk() {
//   return "Hello!";
//   }
// ✗ 干擾方塊：public char talk() {
//   return 'y';
//   }
} // end class
```

---

<!-- source: Unit10-Inheritance/ooCodePractice.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/ooCodePractice.html)

## Code Practice with Object Oriented Concepts

**【Tab：Question】**
Write a method that overloads the talk method by taking in a name and printing "Hello" with that name.

**▶ ActiveCode `ooEx1q`**（Coding Practice）

```java
public class Test1
{
    public static void talk()
    {
        System.out.println("hello there!");
    }

    public static // FINISH THE METHOD HERE //

    public static void main(String[] args)
    {
        talk("Matthew");
    }
}
```

**【Tab：Answer】**
Overloading is when several methods have the same name but different parameter types, order, or number.
In this case, the original method had no parameters and we overloaded it by creating a talk method with a String parameter.

**▶ ActiveCode `ooEx1a`**（解答）

```java
public class Test1
{
    public static void talk()
    {
        System.out.println("hello there!");
    }

    public static void talk(String name)
    {
        System.out.println("Hello " + name);
    }

    public static void main(String[] args)
    {
        talk("Matthew");
    }
}
```

**【Tab：Discussion】**

Edit this code so the class Beagle is a subclass of the Dog class.  When you run the code it should print "woof!" and then "arf arf"

**▶ ActiveCode `ooEx3q`**（Coding Practice）

```java
public class Dog
{
    public void speak()
    {
        System.out.println("woof!");
    }

    public static void main(String[] args)
    {
        Dog d = new Dog();
        d.speak();
        Dog b = new Beagle();
        b.speak();
    }
}

class Beagle
{
    public void speak()
    {
        System.out.println("arf arf");
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
In order to specify the parent class, use the extends keyword in the class header of the child class.

**▶ ActiveCode `ooEx3a`**（解答）

```java
public class Dog
{
    public void speak()
    {
        System.out.println("woof!");
    }

    public static void main(String[] args)
    {
        Dog d = new Dog();
        d.speak();
        Dog b = new Beagle();
        b.speak();
    }
}

class Beagle extends Dog
{
    public void speak()
    {
        System.out.println("arf arf");
    }
}
```

Add an equals method to this class that returns true if the current Dog and passed Dog have the same name.  The code should print false twice then true twice.

**▶ ActiveCode `ooEx4q`**（Coding Practice）

```java
public class Dog
{
    private String name;

    public Dog(String name)
    {
        this.name = name;
    }

    public boolean equals(Object other)
    {
        // ADD CODE HERE
    }

    public static void main(String[] args)
    {
        Dog d1 = new Dog("Rufus");
        Dog d2 = new Dog("Sally");
        Dog d3 = new Dog("Rufus");
        Dog d4 = d3;
        System.out.println(d1.equals(d2));
        System.out.println(d2.equals(d3));
        System.out.println(d1.equals(d3));
        System.out.println(d3.equals(d4));
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
In order to override the equals method,
the method header has to have the same return type and parameters as the equals method for the Object class.  The code should print false twice then true twice.

**▶ ActiveCode `ooEx4a`**（解答）

```java
public class Dog
{
    private String name;

    public Dog(String name)
    {
        this.name = name;
    }

    public boolean equals(Object other)
    {
        Dog d1 = (Dog) other;
        return this.name.equals(d1.name);
    }

    public static void main(String[] args)
    {
        Dog d1 = new Dog("Rufus");
        Dog d2 = new Dog("Sally");
        Dog d3 = new Dog("Rufus");
        Dog d4 = d3;
        System.out.println(d1.equals(d2));
        System.out.println(d2.equals(d3));
        System.out.println(d1.equals(d3));
        System.out.println(d3.equals(d4));
    }
}
```

Override the taste method from the Candy class in the Chocolate class to return "tastes chocolately".  It should print "tastes sweet!" and then "tastes chocolately".

**▶ ActiveCode `ooEx5q`**（Coding Practice）

```java
public class Candy
{
    public String taste()
    {
        return "tastes sweet!";
    }

    public static void main(String[] args)
    {
        Candy c1 = new Candy();
        System.out.println(c1.taste());
        Candy c2 = new Chocolate();
        System.out.println(c2.taste());
    }
}

class Chocolate extends Candy
{
    // ADD CODE HERE
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
To override a method in a child class, you must have the same return types and parameters as the parent class's method

**▶ ActiveCode `ooEx5a`**（解答）

```java
public class Candy
{
    public String taste()
    {
        return "tastes sweet!";
    }

    public static void main(String[] args)
    {
        Candy c1 = new Candy();
        System.out.println(c1.taste());
        Candy c2 = new Chocolate();
        System.out.println(c2.taste());
    }
}

class Chocolate extends Candy
{
    public String taste()
    {
        return ("tastes chocolately");
    }
}
```

Overload the greet method to just print "Hello" if not given any parameters.  It should print "Hello" and then "Hello Sansa".

**▶ ActiveCode `ooEx6q`**（Coding Practice）

```java
public class Student
{
    public static void greet(String name)
    {
        System.out.println("Hello " + name);
    }

    public static void main(String[] args)
    {
       greet();
       greet("Sansa");
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
To overload a method, you use the same name as the method but change the parameters or return type.

**▶ ActiveCode `ooEx6a`**（解答）

```java
public class Student
{

    public static void greet()
    {
        System.out.println("Hello");
    }

    public static void greet(String name)
    {
        System.out.println("Hello " + name);
    }

    public static void main(String[] args)
    {
       greet();
       greet("Sansa");
    }
}
```

Add a call to Pet's brag method before printing anything in Dog's brag method (hint: use super to call an overridden method).  It should print "I have the best pet!" and then "I have the best dog".

**▶ ActiveCode `ooEx7q`**（Coding Practice）

```java
public class Pet
{

    public void brag()
    {
        System.out.println("I have the best pet!");
    }

    public static void main(String[] args)
    {
        Dog d1 = new Dog();
        d1.brag();
    }
}

class Dog extends Pet
{
    public void brag()
    {
        // ADD CODE HERE

        System.out.println("I have the best dog!");
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
In order to use a method that has been overwritten in a subclass, you can use super.methodName().

**▶ ActiveCode `ooEx7a`**（解答）

```java
public class Pet
{

    public void brag()
    {
        System.out.println("I have the best pet!");
    }

    public static void main(String[] args)
    {
        Dog d1 = new Dog();
        d1.brag();
    }
}

class Dog extends Pet
{
    public void brag()
    {
        super.brag();
        System.out.println("I have the best dog!");
    }
}
```

Finish the Teacher constructor.  Use super to use the Person construtor to set the fields inherited from Person.  It should print "Destini 20" followed by "Erica 55 Masters in Teaching".

**▶ ActiveCode `ooEx8q`**（Coding Practice）

```java
public class Person
{
    private String name;
    private int age;

    public Person(String name, int age)
    {
        this.name = name;
        this.age = age;
    }

    public String getName() { return this.name; }

    public int getAge() { return this.age; }

    public String toString()
    {
        return getName() + " " + getAge();
    }

    public static void main(String[] args)
    {
       Person p = new Person("Destini", 20);
       System.out.println(p);
       Teacher p2 = new Teacher("Erica", 55, "Masters in Teaching");
       System.out.println(p2);
    }
}

class Teacher extends Person
{
    String degree;

    public String getDegree() { return this.degree; }

    public String toString()
    {
        return getName() + " " + getAge() + " " + getDegree();
    }

    public Teacher(String name, int age, String theDegree)
    {
        // ADD CODE HERE
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Use super(parm1,parm2) to call the parent's constructor.  This is especially useful to initialize inherited fields.

**▶ ActiveCode `ooEx8a`**（解答）

```java
public class Person
{
    private String name;
    private int age;

    public Person(String name, int age)
    {
        this.name = name;
        this.age = age;
    }

    public String getName() { return this.name; }

    public int getAge() { return this.age; }

    public String toString()
    {
        return getName() + " " + getAge();
    }

    public static void main(String[] args)
    {
       Person p = new Person("Destini", 20);
       System.out.println(p);
       Teacher p2 = new Teacher("Erica", 55, "Masters in Teaching");
       System.out.println(p2);
    }
}

class Teacher extends Person
{
    String degree;

    public String getDegree() { return this.degree; }

    public String toString()
    {
        return getName() + " " + getAge() + " " + getDegree();
    }

    public Teacher(String name, int age, String theDegree)
    {
        super(name,age);
        this.degree = theDegree;
    }
}
```

Add public getter and setter methods to the Store class so its variables can be accessed by other classes.  It should print the store's name and address and then change both and print the new values.

**▶ ActiveCode `ooEx9q`**（Coding Practice）

```java
public class Store
{
    private String name;
    private String address;

    public Store(String theName, String theAddress)
    {
        this.name = theName;
        this.address = theAddress;
    }

    // ADD CODE HERE

    public String toString() { return this.name + "\n" + this.address; }

    public static void main(String[] args)
    {
        Store myStore = new Store("Barb's Store", "333 Main St.");
        System.out.println(myStore);
        myStore.setName("Barbara's Store");
        myStore.setAddress("555 Pine St.");
        System.out.println(myStore);

    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
A getter method is one that returns the value of a private variable and a setter method allows one to change the value of a private variable without having direct access to it.

**▶ ActiveCode `ooEx9a`**（解答）

```java
public class Store
{
    private String name;
    private String address;

    public Store(String theName, String theAddress)
    {
        this.name = theName;
        this.address = theAddress;
    }

    public String getName() { return this.name; }
    public String getAddress() { return this.address; }
    public void setName(String theName) { this.name = theName; }
    public void setAddress(String theAddress) { this.address = theAddress; }

    public String toString() { return this.name + "\n" + this.address; }

    public static void main(String[] args)
    {
        Store myStore = new Store("Barb's Store", "333 Main St.");
        System.out.println(myStore);
        myStore.setName("Barbara's Store");
        myStore.setAddress("555 Pine St.");
        System.out.println(myStore);

    }
}
```

Correctly finish the Dog subclass for the following Animal class.  Override the methods speak() to print "woof" and eat() to print "num num".

**▶ ActiveCode `ooEx10q`**（Coding Practice）

```java
class Animal
{
    public String name;
    public int numLegs;
    public void speak() { System.out.println("sniff");}
    public void eat() { System.out.println("crunch"); }

    public static void main(String[] args)
    {
       Dog myDog = new Dog();
       myDog.speak();
       myDog.eat();
    }
}

public class Dog extends Animal
{
    // ADD CODE HERE

    public static void main(String[] args)
    {
        Dog myDog = new Dog();
        myDog.speak();
        myDog.eat();
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**

**▶ ActiveCode `ooEx10a`**（解答）

```java
class Animal
{
    public String name;
    public int numLegs;
    public void speak() { System.out.println("sniff");}
    public void eat() { System.out.println("crunch"); }
}

public class Dog extends Animal
{
    public void speak()
    {
        System.out.println("woof");
    }

    public void eat()
    {
        System.out.println("nom nom");
    }

    public static void main(String[] args)
    {
       Dog myDog = new Dog();
       myDog.speak();
       myDog.eat();
    }
}
```

Override the compareTo method so that it returns a postive number if the current Person is older than the passed other and a negative number if they are younger. If their age is the same then return the compareTo result on the names.

**▶ ActiveCode `ooEx11q`**（Coding Practice）

```java
public class Person implements Comparable<Person>
{
    private String name;
    private int age;

    public Person(String name, int age)
    {
        this.name = name;
        this.age = age;
    }

    public int compareTo(Person other)
    {
        // ADD CODE HERE
    }

    public static void main(String[] args)
    {
        Person p1 = new Person("Carlos",17);
        Person p2 = new Person("Lia",18);
        Person p3 = new Person("Asraf", 17);
        Person p4 = new Person("Lia", 17);
        Person p5 = new Person("Karla", 17);
        System.out.println(p1.compareTo(p2));
        System.out.println(p2.compareTo(p3));
        System.out.println(p3.compareTo(p1));
        System.out.println(p4.compareTo(p3));
        System.out.println(p4.compareTo(p5));
     }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
By overriding the compareTo method you are able to compare objects based on specified factors.

**▶ ActiveCode `ooEx11a`**（解答）

```java
public class Person implements Comparable<Person>
{
    private String name;
    private int age;

    public Person(String name, int age)
    {
        this.name = name;
        this.age = age;
    }

    public int compareTo(Person other)
    {
        if (this.age != other.age)
        {
            return this.age - other.age;
        }

        else
        {
            return this.name.compareTo(other.name);
        }
    }

    public static void main(String[] args)
    {
        Person p1 = new Person("Carlos",17);
        Person p2 = new Person("Lia",18);
        Person p3 = new Person("Asraf", 17);
        Person p4 = new Person("Lia", 17);
        Person p5 = new Person("Karla", 17);
        System.out.println(p1.compareTo(p2));
        System.out.println(p2.compareTo(p3));
        System.out.println(p3.compareTo(p1));
        System.out.println(p4.compareTo(p3));
        System.out.println(p4.compareTo(p5));
     }
}
```

Override the Person class's speak function inside the Student class. Make the function print "I'm a student".

**▶ ActiveCode `ooEx12q`**（Coding Practice）

```java
public class Person
{
    public void speak()
    {
        System.out.println("I'm a person");
    }

    public static void main(String[] args)
    {
        Person p1 = new Student();
        p1.speak();
    }
}

class Student extends Person
{
    // ADD CODE HERE
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
In the Student class we add a public void method called speak() and print "I'm a student" inside. It is important to remember that in order to override a function you must have the same method header and parameters!

**▶ ActiveCode `ooEx12a`**（解答）

```java
public class Person
{
    public void speak()
    {
        System.out.println("I'm a person");
    }

    public static void main(String[] args)
    {
        Person p1 = new Student();
        p1.speak();
    }
}

class Student extends Person
{
    public void speak()
    {
        System.out.println("I'm a student");
    }
}
```

---

<!-- source: Unit10-Inheritance/Exercises.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Exercises.html)

## Multiple-Choice Exercises

### Easier Multiple Choice Questions

**❓ 選擇題 `qooe_1`**

What best describes the purpose of a class's constructor?

- ✔ (a) Initialize the fields in the object.  — *A constructor is often used to initialize the fields to their default values or in the case of a parameterized constructor, to the values passed in to the constructor.*
- 　 (b) Determines the amount of space needed for an object and creates the object.  — *The object is already created before the constructor is called.*
- 　 (c) Names the new object.  — *Constructors do not name the object.*

**❓ 選擇題 `qooe_2`**

Under which of these conditions is it appropriate to overload a method (ie: the class will contain two methods with the same name)?

- 　 (a) The methods do different things.  — *Methods that do different things should be named differently.*
- 　 (b) The methods have different parameter names.  — *There is no reason the parameter names ought to be different if the two methods are performing the same action.*
- 　 (c) The methods have different post-conditions.  — *If the methods have different post-conditions, they are performing different functions, and should be named differently.*
- 　 (d) Two methods with the same name can never be included in the same class.  — *If two methods perform the same function, they can be named the same.  However, the number of parameters, type of parameters, or order of parameter types must be different.*
- ✔ (e) The methods have different numbers of parameters  — *Overloading occurs when two methods perform the same essential operation, but take a different number and/or type of parameters.*

**❓ 選擇題 `qooe_5`**

 A car dealership needs a program to store information about the cars for sale. For each car, they want to keep track of the following information: number of doors (2 or 4), whether the car has air conditioning, and its average number of miles per gallon. Which of the following is the best design?

- 　 (a) Use four unrelated classes: `Car`, `Doors`, `AirConditioning`, and `MilesPerGallon`.  — *Only `Car` should be a class. The number of doors, flag if it has air conditioning, and the average number of miles per gallon are attributes of a car so they belong in a `Car` class.*
- 　 (b) Use a class `Car` with three subclasses: `Doors`, `AirConditioning`, and `MilesPerGallon`.  — *Doors, air conditioning, and miles per gallon are not a kind of car. Child classes need to be able to be substituted for the parent class.*
- ✔ (c) Use a class `Car`, with fields: `numDoors`, `hasAir`, and `milesPerGallon`.  — *The number of doors, flag if it has air conditioning, and the average number of miles per gallon are attributes of a car. Each of these is a simple value so they can just be fields of a `Car` class.*
- 　 (d) Use a class `Car`, with subclasses of `Doors`, `AirConditioning`, and `MilesPerGallon`.  — *A door is not a type of car. A flag for air conditioning is not a type of door, and a miles per gallon is not a type of air conditioning flag. Child classes need to be able to be substituted for the parent class.*
- 　 (e) Use classes: `Doors`, `AirConditioning`, and `MilesPerGallon`, each with a subclass `Car`.  — *A class `Car` can't be a subclass of three different classes. Each class can only have one parent class. Also a car is not a type of door, air conditioning flag, or miles per gallon. Child classes need to be able to be substituted for the parent class.*

**❓ 選擇題 `qooe_6`**

 A program is being written by a team of programmers. One programmer is implementing a class called `Employee`; another programmer is writing code that will use the `Employee` class. Which of the following aspects of the public methods and fields of the `Employee` class does not need to be known by both programmers?

- ✔ (a) How the methods are implemented.  — *Only the programmer of the `Employee` class must know how the public methods work. The programmer that is using the `Employee` class can just use the public methods and not worry about how they are implemented.*
- 　 (b) The method names.  — *The programmer who writes the methods will need to know what the names are. The programmer who will use the public methods will also need to know the names of the methods in order to invoke them.*
- 　 (c) The method return types.  — *In order to use the public methods of the `Employee` class, a programmer must know the method return types.*
- 　 (d) Constants  — *Constants are public fields and are meant to be used by people using a class.*
- 　 (e) The number and types of the method parameters.  — *In order to use the public methods of the `Employee` class, a programmer must know the number of parameters and the type for each parameter.*

**❓ 選擇題 `qooe_7`**

A bookstore is working on an on-line ordering system. For each type of published material (books, movies, audio tapes) they need to track the id, title, author(s), date published, and price. Which of the following would be the best design?

- 　 (a) Create one class `PublishedMaterial` with the requested fields plus type.  — *This will complicate the process of retrieving objects based on their type. Also if we need to add information that is specific to `Book` or `Movie` or `AudioTape` it would be best if these were subclasses of `PublishedMaterial`.*
- 　 (b) Create classes `Book`, `Movie`, and `AudioTape` with the requested fields.  — *This involves writing more code than is necessary (usually people copy and paste the shared code) and makes it harder to fix errors. It would be better to put common fields and methods in the superclass `PublishedMaterial` and have `Book`, `Movie`, and `AudioTape` be subclasses.*
- 　 (c) Create one class `BookStore` with the requested fields plus type.  — *The class name, `BookStore`, seems to imply the thing that keeps track of the store. This would be an appropriate class name for an object that handles the items in the `Bookstore`. However, for the published material, it would be better to use a superclass `PublishedMaterial` and subclasses for `Book`, `Movie` and `AudioTape`.*
- 　 (d) Create classes for each.  — *This is more classes than is necessary. Items such as `Title`, `Price`, `ID`, `Author` and `DatePublished` are simple variables that do not need a class of their own but should be fields in a `PublishedMaterial` superclass, with `Movie`, `AudioTape` and `Book` as subclasses.*
- ✔ (e) Create the class `PublishedMaterial` with children classes of `Book`, `Movie`, and `AudioTape`.  — *We will need to get objects based on their type so we should create classes for `Book`, `Movie`, and `AudioTape`. They have common fields so we should put these in a common superclass `PublishedMaterial`.*

### Medium Multiple Choice Questions

**❓ 選擇題 `qoom_1`**

Given the following class declarations, what is the output from `Student s1 = new GradStudent();` followed by `s1.getInfo();`?

```java
public class Student {
   public String getFood() {
      return "Pizza";
   }
   public String getInfo()  {
      return this.getFood();
   }
}

public class GradStudent extends Student {
   public String getFood() {
      return "Taco";
   }
}
```

- 　 (a) Won't compile since `GradStudent` doesn't have a `getInfo` method  — *`GradStudent` will inherit the `getInfo` method from `Student`. This would be true if `getInfo` was a private method.*
- ✔ (b) Taco  — *Objects know what class they are created as and all methods are resolved starting with that class at run time. If the method isn't found in that class the parent class is checked (and so on until it is found). So it will first look for `getInfo` in `GradStudent` and when it doesn't find it it will look in `Student`. In `getInfo` it calls `this.getFood`. Again, it will first look for this method in `GradStudent`. It will find the `getFood` method there and return "Taco".*
- 　 (c) Pizza  — *This would be true if it was `Student s1 = new Student();`*
- 　 (d) Won't compile since you are creating a `GradStudent`, not a `Student`  — *An object of a subclass can be substituted for a parent class object. A `GradStudent` is a `Student`.*
- 　 (e) Won't compile since you use `this.getFood()`  — *In object methods if you leave off the `this.` when invoking an object method it will be added for you by the compiler. The keyword `this` refers to the current object which is implicitly passed to all object methods.  *

**❓ 選擇題 `qoom_2`**

Given the following class declarations, and `EnhancedItem enItemObj = new EnhancedItem();` in a client class, which of the following statements would compile?

```java
public class Item
{
   private int x;

   public void setX(int theX)
   {
      x = theX;
   }
   // ... other methods not shown
}

public class EnhancedItem extends Item
{
   private int y;

   public void setY(int theY)
   {
      y = theY;
   }

  // ... other methods not shown
}

I. enItemObj.y = 32;
II. enItemObj.setY(32);
III. enItemObj.setX(52);
```

- 　 (a) I only  — *I is wrong because `y` is a private field and thus can not be directly accessed from code in a client class.*
- 　 (b) II only  — *I is wrong because `y`  is a private field and thus can not be directly accessed from code in a client class. II is correct because `EnhancedItem` has `setY` as a public method. III is correct because `EnhancedItem` inherits the public method `setX` from `Item`.*
- 　 (c) I and II only  — *I is wrong because `y`  is a private field and thus can not be directly accessed from code in a client class.*
- ✔ (d) II and III only  — *I is wrong because `y`  is a private field and thus can not be directly accessed from code in a client class.  II is correct because `EnhancedItem` has `setY` as a public method.  III is correct because `EnhancedItem` inherits the public method `setX` from `Item`.*
- 　 (e) I, II, and III  — *I is wrong because `y`  is a private field and thus can not be directly accessed from code in a client class.*

**❓ 選擇題 `qoom_3`**

Given the following class declarations and initializations in a client program, which of the following is a correct call to `method1`?

```java
public class Test1
{
   public void method1(Test2 v1, Test3 v2)
   {
      // rest of method not shown
   }
}

public class Test2 extends Test1
{
}

public class Test3 extends Test2
{
}

The following initializations appear in a different class.
Test1 t1 = new Test1();
Test2 t2 = new Test2();
Test3 t3 = new Test3();
```

- 　 (a) t1.method1(t1,t1);  — *You can't pass an object of class `Test1` since it is not either an object of type `Test2` or an object of type `Test3`. You can pass the specified type or an object that is a subclass of the specified type but `Test1` is not a subclass of `Test2` or `Test3`.*
- 　 (b) t2.method1(t2,t2);  — *You can't pass an object of class `Test2` as a parameter of type `Test3`. `Test2` is the parent class of `Test3` not a subclass. You can pass an object of the specified type or an object of any subclass.*
- 　 (c) t3.method1(t1,t1);  — *You can't pass an object of class `Test1` since it is not either an object of type `Test2` or an object of type `Test3`. You can pass the specified type or an object that is a subclass of the specified type but `Test1` is not a subclass of `Test2` or `Test3`.*
- 　 (d) t2.method1(t3,t2);  — *You can't pass `t2` as an object of type `Test3` since it is an object of class `Test2` and class `Test2` is not either class `Test3` or a subclass of class `Test3`. Class `Test2` is the parent of class `Test3`.*
- ✔ (e) t3.method1(t3,t3);  — *Since `method1` is a public method of class `Test1` objects of any subclasses of `Test1` can invoke the method. So, it can be invoked on `t3` since it is an object of `Test3` and this is a subclass of `Test1`.  And, since `method1` takes an object of class `Test2` and `Test3` as parameters. This actually means it can take an object of `Test2` or any subclass of `Test2` and an object of `Test3` or any subclass of `Test3`. So it can take `t3` which is an object of class `Test3` as an object of `Test2` since `Test3` is a subclass of `Test2`.*

**❓ 選擇題 `qoom_4`**

 If you have a parent class `Animal` that has a method `speak()` which returns: Awk. `Cat` has a `speak` method that returns: Meow.  `Bird` does not have a `speak` method.  `Dog` has a `speak` method that returns: Woof.  `Pig` does not have a `speak` method.  `Cow` has a `speak` method that returns: Moo.   What is the output from looping through the array `a` created below and asking each element to `speak()`?

```java
Animal[] a = { new Cat(), new Cow(), new Dog(), new Pig(), new Bird() }
```

- ✔ (a) Meow Moo Woof Awk Awk  — *Objects keep a reference to the class that created them. So, even if you put them in an array of `Animal` objects, they know what they are and all methods are resolved starting with the class of the object. `Bird` and `Pig` do not override speak so the `speak` method in `Animal` will execute.*
- 　 (b) Awk Awk Awk Awk Awk  — *Methods are always resolved starting with the class of the object, so `Cat`, `Cow`, and `Dog` will all execute their overridden `speak` methods, so the output will be: Meow Moo Woof Awk Awk.*
- 　 (c) This will not compile  — *Because `Bird`, `Cow`, `Cat`, `Dog`, and `Pig` are subclasses of `Animal`, they can be stored in an array declared as `Animal` without any compile time errors.*
- 　 (d) This will have runtime errors  — *Because `Bird`, `Cow`, `Cat`, `Dog`, and `Pig` are subclasses of `Animal`, they can be stored in an array declared as `Animal` without any runtime errors.*
- 　 (e) Meow Moo Woof Oink Awk  — *The `Pig` class did not override the `speak` method, so it will use the method from `Animal`, thus the output should be: Meow Moo Woof Awk Awk*

**❓ 選擇題 `qoom_5`**

Given the following class declarations and code, what is the result when the code is run?

```java
public class Car
{
   private int fuel;

   public Car() { fuel = 0; }
   public Car(int g) { fuel = g; }

   public void addFuel() { fuel++; }
   public void display() { System.out.print(fuel + " "); }
}

public class RaceCar extends Car
{
   public RaceCar(int g) { super(2*g); }
}

What is the result when the following code is compiled and run?

Car car = new Car(5);
Car fastCar = new RaceCar(5);
car.display()
car.addFuel();
car.display();
fastCar.display();
fastCar.addFuel();
fastCar.display();
```

- 　 (a) The code compiles and runs with no errors, the output is 5 6 5 6  — *`RaceCar`, while it inherits methods from `Car` via inheritance, has a separate and different constructor that sets the initial fuel amount to `2 * g`, thus in this case, `fuel` for `fastCar` is set to `10` initially.*
- ✔ (b) The code compiles and runs with no errors, the output is: 5 6 10 11  — *The code compiles correctly, and because `RaceCar` extends the `Car` class, all the public methods of `Car` can be used by `RaceCar` objects. Also, a variable `Car` can refer to a `Car` object or an object of any subclass of `Car`. An object always knows the class that created it, so even though `fastCar` is declared to be a `Car` the constructor that is executed is the one for `RaceCar`.*
- 　 (c) The code compiles and runs with no errors, the output is 10 11 10 11  — *The variable `car` is a `Car` object, so the constructor used is not the same as the `fastCar` object which is a `RaceCar`. The `car` constructor does not change the passed in parameter, so it is set to `5` initially.*
- 　 (d) The code won't compile.  — *`RaceCar` inherits from the `Car` class so all the public methods in `Car` can be accessed by any object of the `RaceCar` class.*
- 　 (e) You get a runtime error `ClassCastException`, when `fastCar.addFuel()` is executed.  — *`RaceCar` inherits from the `Car` class so all the public methods in `Car` can be accessed by any object of the `RaceCar` class.*

**❓ 選擇題 `qoom_6`**

Given the following class declarations and code, what is the result when the code is run?

```java
public class Book
{
   public String getISBN()
   {
      // implementation not shown
   }

   // constructors, fields, and other methods not shown
}

public class Dictionary extends Book
{
   public String getDefinition(String word)
   {
      // implementation not shown
   }

   // constructors, fields, and methods not shown
}

Assume that the following declaration appears in a client class.

Book b = new Dictionary();

Which of the following statements would compile without error?
I.  b.getISBN();
II. b.getDefinition("wonderful");
III. ((Dictionary) b).getDefinition("wonderful");
```

- 　 (a) I only  — *Both I and III are correct. I is correct because variable `b` has been declared to be an object of the class `Book` so you can invoke any public methods that are defined in the `Book` class or in parents of `Book`. II is not correct because you can't invoke methods in the `Dictionary` class directly on `b` since `b` is declared to be of type `Book` not type `Dictionary` and `Dictionary` is a subclass of `Book` not a parent class of `Book`. III is correct because you can cast `b` to type `Dictionary` and then invoke public methods in `Dictionary`.*
- 　 (b) II only  — *You can't invoke methods in the `Dictionary` class directly on `b` since `b` is declared to be of type `Book` not type `Dictionary` and `Dictionary` is a subclass of `Book` not a parent class of `Book`. The compiler checks that the method exists on the declared class type, not the run-time type of the object.*
- ✔ (c) I and III only  — *I is correct because variable `b` has been declared to be an object of the class `Book` so you can invoke any public methods that are defined in the `Book` class or in parents of `Book`. II is not correct because you can't invoke methods in the `Dictionary` class directly on `b` since `b` is declared to be of type `Book` not type `Dictionary` and `Dictionary` is a subclass of `Book` not a parent class of `Book`. III is correct because you can cast `b` to type `Dictionary` and then invoke public methods in `Dictionary`.*
- 　 (d) III only  — *I is also correct.*
- 　 (e) I, II, and III  — *You can't invoke methods in the `Dictionary` class directly on `b` since `b` is declared to be of type `Book` not type `Dictionary` and `Dictionary` is a subclass of `Book` not a parent class of `Book`. The compiler checks that the method exists on the declared class, not the run-time class.*

**❓ 選擇題 `qsh_3`**

What is the output of the following code?

```java
class Animal
{
    void someSound()
    {
        System.out.print("Screeech ");
    }
}

class Cat extends Animal
{
    public Cat()
    {
        System.out.print("Meow ");
        super.someSound();
    }
}

class Garfield extends Cat
{
    public Garfield()
    {
        System.out.print("Lasagna ");
    }
}
public class MainClass
{
    public static void main(String[] args)
    {
        Garfield garfield = new Garfield();
    }
}
```

- 　 (a) Lasagna Meow Screeech  — *The baseclass constructor runs first so Animal doesn't have one so then it goes to Cat's constructor and then Garfield's constructor*
- ✔ (b) Meow Screeech Lasagna  — *The baseclass constructor runs first so Animal doesn't have one so then it goes to Cat's constructor and then Garfield's constructor*
- 　 (c) Screeech Meow Lasagna  — *The baseclass constructor runs first so Animal doesn't have one so then it goes to Cat's constructor and then Garfield's constructor*
- 　 (d) Lasagna Screeech Meow  — *The baseclass constructor runs first so Animal doesn't have one so then it goes to Cat's constructor and then Garfield's constructor*

### Hard Multiple Choice Questions

**❓ 選擇題 `qooh_1`**

Assume that `Base b = new Derived();` appears in a client program.  What is the result of the call `b.methodOne();`?

```java
public class Base
{
   public void methodOne()
   {
      System.out.print("A");
      methodTwo();
   }

   public void methodTwo()
   {
      System.out.print("B");
   }
}

public class Derived extends Base
{
   public void methodOne()
   {
      super.methodOne();
      System.out.print("C");
   }

   public void methodTwo()
   {
      super.methodTwo();
      System.out.print("D");
   }
}
```

- ✔ (a) ABDC  — *Even though b is declared as type `Base` it is created as an object of the `Derived` class, so all methods to it will be resolved starting with the `Derived` class. So the `methodOne()` in `Derived` will be called. This method first calls `super.methodOne` so this will invoke the method in the superclass (which is `Base`). So next the `methodOne` in `Base` will execute. This prints the letter "A" and invokes `this.methodTwo()`. Since `b` is really a `Derived` object, we check there first to see if it has a `methodTwo`. It does, so execution continues in the `Derived` class `methodTwo`. This method invokes `super.methodTwo`. So this will invoke the method in the super class (`Base`) named `methodTwo`. This method prints the letter "B" and then returns. Next the execution returns from the call to the `super.methodTwo` and prints the letter "D". We return to the `Base` class `methodOne` and return from that to the `Derived` class `methodOne` and print the letter "C". *
- 　 (b) AB  — *This would be true if the object was created of type `Base`. But the object is really a `Derived`  object. So all methods are looked for starting with the `Derived`  class.*
- 　 (c) ABCD  — *After the call to `methodOne` in the super class printing "A", the code continues with the implicit `this.methodTwo` which resolves from the current object's class which is `Derived`. Next, `methodTwo` in the `Derived` class is executed which then calls `super.methodTwo` which invokes `println` "B" from `methodTwo` in the `Base` class. Then the "D" in the `Derived` `methodTwo` is printed. Finally the program returns to `methodOne` in the `Derived` class are prints "C".*
- 　 (d) ABC  — *The call to `methodTwo` in `super.methodOne` is to `this.methodTwo` which is the method from the `Derived` class. Consequently the "D" is also printed. *

**❓ 選擇題 `qooh_2`**

If you have the following classes.  Which of the following constructors would be valid for `Point3D`?

```java
public class Point2D {
   public int x;
   public int y;

   public Point2D() {}

   public Point2D(int x,int y) {
      this.x = x;
      this.y = y;
   }
  // other methods
}

public class Point3D extends Point2D
{
   public int z;

   // other code
}

I.  public Point3D() {}
II. public Point3D(int x, int y, int z)
    {
       super(x,y);
       this.z = z;
    }
III. public Point3D(int x, int y)
     {
        this.x = x;
        this.y = y;
        this.z = 0;
     }
```

- 　 (a) II only  — *`Point2D` does have a constructor that takes an `x` and `y` value so this is okay. Also the call to super is the first line of code in the child constructor as required. However, both I and III are okay as well.*
- 　 (b) III only  — *The `x` and `y` values in `Point2D` are public and so can be directly accessed by all classes including subclasses. Also there is a no-arg constructor in `Point2D` so the super no-arg constructor will be called before the first line of code in this constructor.*
- ✔ (c) I, II, and III  — *I is true because `Point2D` does have a no-arg constructor. II is true because `Point2D` does have a constructor that takes `x` and `y`. III is true because `Point2D` does have a no-arg constructor which will be called before the first line of code is executed in this constructor. The fields `x` and `y` are public in `Point2D` and thus can be directly accessed by all classes.*
- 　 (d) I and II only  — *This would be true if `x` and `y` were private in `Point2D`, but they are public.*
- 　 (e) I only  — *`Point2D` does have a no-arg constructor and since the constructor in `Point3D` doesn't have an explicit call to super as the first line of code in the constructor one will be added for the no-arg constructor. However, both II and III are okay as well.  *

---

<!-- source: Unit10-Inheritance/topic-10-12-lesson-workspace.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/topic-10-12-lesson-workspace.html)

## Lesson Workspace

**▶ ActiveCode `code10_12_1`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code10_12_2`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code10_12_3`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code10_12_4`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code10_12_5`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code10_12_6`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code10_12_7`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code10_12_8`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code10_12_9`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code10_12_10`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```
