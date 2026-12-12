# Unit10-Inheritance：額外頁面（側欄的 FRQ、Labs、練習考）

---

<!-- source: Unit10-Inheritance/CBLabs.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/CBLabs.html)

## College Board Celebrity Lab

The new AP CS A Celebrity Lab Activity 4 and 5 involve inheritance. The teacher guide and the code files are available in the AP Course Audit Portal. This page will eventually include tips to complete the labs.

---

<!-- source: Unit10-Inheritance/TrioA.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/TrioA.html)

## Free Response - Trio A

The following is a free response question from 2014.  It was question 4 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 4.**  The menu at a lunch counter includes a variety of sandwiches, salads, and drinks. The menu also allows a
customer to create a "trio," which consists of three menu items: a sandwich, a salad, and a drink. The price
of the trio is the sum of the two highest-priced menu items in the trio; one item with the lowest price is free.
Each menu item has a name and a price. The four types of menu items are represented by the four classes
`Sandwich`, `Salad`, `Drink`, and `Trio`. All four classes implement the following `MenuItem` interface.

Interfaces are no longer on the AP CSA exam, but you can just treat an interface like a superclass. Just substitute the word class instead of interface below and your TrioClass can extend MenuItem instead of implementing the interface.

```java
public interface MenuItem
{
  /** @return the name of the menu item */
  String getName();

  /** @return the price of the menu item */
  double getPrice();
}
```

The following diagram shows the relationship between the `MenuItem` interface and the `Sandwich`, `Salad`, `Drink`, and `Trio` classes.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/trioUML.png)
*Figure 1: UML class diagram showing MenuItem is implemented by Sandwich, Salad, Drink, and Trio.*

For example, assume that the menu includes the following items. The objects listed under each heading are instances of the class indicated by the heading.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/menuItemObjs.png)
*Figure 2: Example objects *

The menu allows customers to create Trio menu items, each of which includes a sandwich, a salad, and a
drink. The name of the Trio consists of the names of the sandwich, salad, and drink, in that order, each
separated by "/" and followed by a space and then "Trio". The price of the Trio is the sum of the two
highest-priced items in the Trio; one item with the lowest price is free.
A trio consisting of a cheeseburger, spinach salad, and an orange soda would have the name
`"Cheeseburger/Spinach Salad/Orange Soda Trio"`
and a price of $4.00 (the two highest prices
are $2.75 and $1.25). Similarly, a trio consisting of a club sandwich, coleslaw, and a cappuccino would have the
name `"Club Sandwich/Coleslaw/Cappuccino Trio"`
and a price of $6.25 (the two highest prices
are $2.75 and $3.50).

### Try and Solve It

Write the Trio class (near the end of the code below) that implements the MenuItem interface. Your implementation must include a
constructor that takes three parameters representing a sandwich, salad, and drink.  The main method has code to test the result.

**▶ ActiveCode `frqTrio`**（FRQ）

```java
import java.util.List;
import java.util.ArrayList;
import java.text.*;

interface MenuItem
{
   /** @return the name of the menu item */
   String getName();

   /** @return the price of the menu item */
   double getPrice();
}

class SimpleLunchItem implements MenuItem
{
   private String name;
   private double price;

   public SimpleLunchItem(String aName, double aPrice)
   {
      name = aName;
      price = aPrice;
   }

   public String getName() { return name; }
   public double getPrice() { return price; }

   public String toString ()
   {
      DecimalFormat money = new DecimalFormat("0.00");
      return getName() + " " + money.format(getPrice());
   }
}

class Drink extends SimpleLunchItem
{
   public Drink(String name, double price)
   { super(name, price); }
}

class Salad extends SimpleLunchItem
{
   public Salad(String name, double price)
   { super(name, price); }
}

class Sandwich extends SimpleLunchItem
{
   public Sandwich(String name, double price)
   { super(name, price); }
}

// Declare the Trio class.  It must implement the MenuItem interface.

{
   // declare the fields that you need for a trio object

   // write a constructor that takes a Sandwich, Salad, and a Drink, in that order

   // write the getName method it should return
   // sandwich name/salad name/drink name Trio

   // write the getPrice method
   // it should return the price of the two highest price items in the trio.

   public static void main(String[] args)
   {
      Sandwich burger = new Sandwich("Cheeseburger",2.75);
      Sandwich club = new Sandwich("Club Sandwich", 2.75);
      Salad spinachSalad = new Salad("Spinach Salad",1.25);
      Salad coleslaw = new Salad("Coleslaw", 1.25);
      Drink orange = new Drink("Orange Soda", 1.25);
      Drink cap = new Drink("Cappuccino", 3.50);
      Trio trio1 = new Trio(burger,spinachSalad, orange);
      System.out.println("It should print Cheeseburger/Spinach Salad/Orange Soda Trio and it prints: " + trio1.getName());
      System.out.println("It should print 4.0 and it prints: " + trio1.getPrice());
      Trio trio2 = new Trio(club,coleslaw,cap);
      System.out.println("It should print Club Sandwich/Coleslaw/Capuccino Trio and it prints: " + trio2.getName());
      System.out.println("It should print 6.25 and it prints: " + trio2.getPrice());
   }
}
```

---

<!-- source: Unit10-Inheritance/TrioScore1.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/TrioScore1.html)

## Trio Student Solution 1

The following is a free response question from 2014.  It was question 4 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 4.**  The menu at a lunch counter includes a variety of sandwiches, salads, and drinks. The menu also allows a
customer to create a "trio," which consists of three menu items: a sandwich, a salad, and a drink. The price
of the trio is the sum of the two highest-priced menu items in the trio; one item with the lowest price is free.
Each menu item has a name and a price. The four types of menu items are represented by the four classes
`Sandwich`, `Salad`, `Drink`, and `Trio`. All four classes implement the following `MenuItem` interface.

```java
public interface MenuItem
{
  /** @return the name of the menu item */
  String getName();

  /** @return the price of the menu item */
  double getPrice();
}
```

The following diagram shows the relationship between the `MenuItem` interface and the `Sandwich`, `Salad`, `Drink`, and `Trio` classes.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/trioUML.png)
*Figure 1: UML class diagram showing MenuItem is implemented by Sandwich, Salad, Drink, and Trio.*

For example, assume that the menu includes the following items. The objects listed under each heading are instances of the class indicated by the heading.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/menuItemObjs.png)
*Figure 2: Example objects *

The menu allows customers to create Trio menu items, each of which includes a sandwich, a salad, and a
drink. The name of the Trio consists of the names of the sandwich, salad, and drink, in that order, each
separated by "/" and followed by a space and then "Trio". The price of the Trio is the sum of the two
highest-priced items in the Trio; one item with the lowest price is free.
A trio consisting of a cheeseburger, spinach salad, and an orange soda would have the name
`"Cheeseburger/Spinach Salad/Orange Soda Trio"`
and a price of $4.00 (the two highest prices
are $2.75 and $1.25). Similarly, a trio consisting of a club sandwich, coleslaw, and a cappuccino would have the
name `"Club Sandwich/Coleslaw/Cappuccino Trio"`
and a price of $6.25 (the two highest prices
are $2.75 and $3.50).

### Grading Rubric

Below is the grading rubric for the Trio class problem.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/TrioGrading.png)
*Figure 3: The grading rubric for the Trio class problem.*

### Practice Grading

The following is the first sample student response.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/TrioStudentSol1.png)
*Figure 4: The first sample student response to the Trio class problem.*

Apply the grading rubric shown above as you answer the following questions.

*Apply the Grading Rubric*

**❓ 選擇題 `qtrio1_1`**

Should the student earn 1 point for the correct declaration of the `Trio` class?

- ✔ (a) Yes  — *This declares the class correctly as `public class Trio implements MenuItem`*
- 　 (b) No  — *What do you think is wrong with the class declaration?*

**❓ 選擇題 `qtrio1_2`**

Should the student earn 1 point for declaring the private instance variables (sandwich, salad, and drink or name and price)?

- ✔ (a) Yes  — *All instance variables are declared private (sand, sal, and dri) and are of the appropriate type (Sandwich, Salad, and Drink)*
- 　 (b) No  — *What do you think is wrong with the instance variables declaration?*

**❓ 選擇題 `qtrio1_3`**

Should the student earn 1 point for declaring the the constructor correctly?

- ✔ (a) Yes  — *This solution declares the constructor as `public Trio(Sandwich a, Salad b, Drink c)`*
- 　 (b) No  — *What do you think is wrong with the constructor declaration?*

**❓ 選擇題 `qtrio1_4`**

Should the student earn 1 point for correctly initializing the appropriate instance variables in the constructor?

- ✔ (a) Yes  — *This solution initializes the private instance variables (sand, sal, and dri) correctly with the values from the parameters (a,b, and c).*
- 　 (b) No  — *What do you think is wrong with the initialization of the instance variables in the constructor?*

**❓ 選擇題 `qtrio1_5`**

Should the student earn 1 point for correctly declaring the methods in the `MenuItem` interface (`getName` and `getPrice`)?

- ✔ (a) Yes  — *This solution contains correct declarations for `public String getName()` and `public double getPrice()`.*
- 　 (b) No  — *To implement an interface the class must have a getName and getPrice method as defined by the MenuItem interface.  *

**❓ 選擇題 `qtrio1_6`**

Should the student earn 1 point for correctly constructing the string to return from `getName` and making it available to be returned?

- 　 (a) Yes  — *This solution doesn't include the "Trio" at the end of the name so it loses this point.*
- ✔ (b) No  — *While the name is mostly correct, it is missing the word "Trio" at the end which means it loses this point.  *

**❓ 選擇題 `qtrio1_7`**

Should the student earn 1 point for returning a constructed string from `getName`?

- ✔ (a) Yes  — *This solution does return the constructed string.*
- 　 (b) No  — *Even though the string is not correct it was constructed and returned.  *

**❓ 選擇題 `qtrio1_8`**

Should the student earn 1 point for correctly calculating the price and making it available to be returned from `getPrice`?

- ✔ (a) Yes  — *This solution does compute the price correctly.*
- 　 (b) No  — *There are only 3 possibilities for which is the cheapest item and this correctly deals with the 3 cases. *

**❓ 選擇題 `qtrio1_9`**

Should the student earn 1 point for returning the calculated price in `getPrice`?

- ✔ (a) Yes  — *This solution does return the calculated price.*
- 　 (b) No  — *What do you think is wrong with the return statement?*

**✏️ 填空題 `qtrio1_total`**
What should the total score be for this student response (out of 9 points)?  Enter it as a number (like 3).

- 答案（regex）`^8$`：Correct.  This solution lost one point

---

<!-- source: Unit10-Inheritance/TrioScore2.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/TrioScore2.html)

## Trio Student Solution 2

The following is a free response question from 2014.  It was question 4 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 4.**  The menu at a lunch counter includes a variety of sandwiches, salads, and drinks. The menu also allows a
customer to create a "trio," which consists of three menu items: a sandwich, a salad, and a drink. The price
of the trio is the sum of the two highest-priced menu items in the trio; one item with the lowest price is free.
Each menu item has a name and a price. The four types of menu items are represented by the four classes
`Sandwich`, `Salad`, `Drink`, and `Trio`. All four classes implement the following `MenuItem` interface.

```java
public interface MenuItem
{
  /** @return the name of the menu item */
  String getName();

  /** @return the price of the menu item */
  double getPrice();
}
```

The following diagram shows the relationship between the `MenuItem` interface and the `Sandwich`, `Salad`, `Drink`, and `Trio` classes.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/trioUML.png)
*Figure 1: UML class diagram showing MenuItem is implemented by Sandwich, Salad, Drink, and Trio.*

For example, assume that the menu includes the following items. The objects listed under each heading are instances of the class indicated by the heading.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/menuItemObjs.png)
*Figure 2: Example objects *

The menu allows customers to create Trio menu items, each of which includes a sandwich, a salad, and a
drink. The name of the Trio consists of the names of the sandwich, salad, and drink, in that order, each
separated by "/" and followed by a space and then "Trio". The price of the Trio is the sum of the two
highest-priced items in the Trio; one item with the lowest price is free.
A trio consisting of a cheeseburger, spinach salad, and an orange soda would have the name
`"Cheeseburger/Spinach Salad/Orange Soda Trio"`
and a price of $4.00 (the two highest prices
are $2.75 and $1.25). Similarly, a trio consisting of a club sandwich, coleslaw, and a cappuccino would have the
name `"Club Sandwich/Coleslaw/Cappuccino Trio"`
and a price of $6.25 (the two highest prices
are $2.75 and $3.50).

### Grading Rubric

Below is the grading rubric for the Trio class problem.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/TrioGrading.png)
*Figure 3: The grading rubric for the Trio class problem.*

### Practice Grading

The following is the second sample student response.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/TrioStudentSol2a.png)
*Figure 4: The start of the second sample student response to the Trio class problem.*

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/TrioStudentSol2b.png)
*Figure 5: The end of the second sample student response to the Trio class problem.*

Apply the grading rubric shown above as you answer the following questions.

*Apply the Grading Rubric*

**❓ 選擇題 `qtrio2_1`**

Should the student earn 1 point for the correct declaration of the `Trio` class?

- ✔ (a) Yes  — *This declares the class correctly as `public class Trio implements MenuItem`*
- 　 (b) No  — *What do you think is wrong with the class declaration?*

**❓ 選擇題 `qtrio2_2`**

Should the student earn 1 point for declaring the private instance variables (sandwich, salad, and drink or name and price)?

- 　 (a) Yes  — *Remember that all instance variables should be declared private so that the class controls access to the variables.  *
- ✔ (b) No  — *The student did not make the instance variables private, so the student does not get this point.*

**❓ 選擇題 `qtrio2_3`**

Should the student earn 1 point for declaring the the constructor correctly?

- ✔ (a) Yes  — *This solution declares the constructor as `public Trio(Sandwich s, Salad sa, Drink d)`*
- 　 (b) No  — *What do you think is wrong with the constructor declaration?*

**❓ 選擇題 `qtrio2_4`**

Should the student earn 1 point for correctly initializing the appropriate instance variables in the constructor?

- ✔ (a) Yes  — *This solution initializes the instance variables (sandwich, salad, and drink) correctly with the values from the parameters (s, sa, and d).*
- 　 (b) No  — *What do you think is wrong with the initialization of the instance variables in the constructor?*

**❓ 選擇題 `qtrio2_5`**

Should the student earn 1 point for correctly delcaring the methods in the `MenuItem` interface (getName and getPrice)?

- ✔ (a) Yes  — *This solution contains correct declarations for `public String getName()` and `public double getPrice()`.*
- 　 (b) No  — *To implement an interface the class must have a getName and getPrice method as defined by the MenuItem interface.  *

**❓ 選擇題 `qtrio2_6`**

Should the student earn 1 point for correctly constructing the string to return from `getName` and making it available to be returned?

- 　 (a) Yes  — *Look at what `getName` is supposed to return. *
- ✔ (b) No  — *This solution doesn't include the "/" between the sandwich and salad and between the salad and the drink and is also missing the "Trio" at the end of the name, so it loses this point. *

**❓ 選擇題 `qtrio2_7`**

Should the student earn 1 point for returning a constructed string from `getName`?

- ✔ (a) Yes  — *This solution does return the constructed string, even if the string is not completely correct.*
- 　 (b) No  — *Even though the string is not correct it was constructed and returned.  *

**❓ 選擇題 `qtrio2_8`**

Should the student earn 1 point for correctly calculating the price and making it available to be returned from `getPrice`?

- 　 (a) Yes  — *What if b is equal to c but both are greater than a?*
- ✔ (b) No  — *This does not always compute the price correctly (when b is equal to c and they are both greater than a, it should return b+c, not a+b).  *

**❓ 選擇題 `qtrio2_9`**

Should the student earn 1 point for returning the calculated price in `getPrice`?

- ✔ (a) Yes  — *This solution does return the calculated price, even if that price is not always correct.*
- 　 (b) No  — *This point is earned if the student attempted to calculate the price and returned what was calculated.*

**✏️ 填空題 `qtrio2_total`**
What should the total score be for this student response (out of 9 points)?  Enter it as a number (like 3).

- 答案（regex）`^6$`：Correct.  The answer lost a total of 3 points.

---

<!-- source: Unit10-Inheritance/TrioScore3.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/TrioScore3.html)

## Trio Student Solution 3

The following is a free response question from 2014.  It was question 4 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 4.**  The menu at a lunch counter includes a variety of sandwiches, salads, and drinks. The menu also allows a
customer to create a "trio," which consists of three menu items: a sandwich, a salad, and a drink. The price
of the trio is the sum of the two highest-priced menu items in the trio; one item with the lowest price is free.
Each menu item has a name and a price. The four types of menu items are represented by the four classes
`Sandwich`, `Salad`, `Drink`, and `Trio`. All four classes implement the following `MenuItem` interface.

```java
public interface MenuItem
{
  /** @return the name of the menu item */
  String getName();

  /** @return the price of the menu item */
  double getPrice();
}
```

The following diagram shows the relationship between the `MenuItem` interface and the `Sandwich`, `Salad`, `Drink`, and `Trio` classes.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/trioUML.png)
*Figure 1: UML class diagram showing MenuItem is implemented by Sandwich, Salad, Drink, and Trio.*

For example, assume that the menu includes the following items. The objects listed under each heading are instances of the class indicated by the heading.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/menuItemObjs.png)
*Figure 2: Example objects *

The menu allows customers to create Trio menu items, each of which includes a sandwich, a salad, and a
drink. The name of the Trio consists of the names of the sandwich, salad, and drink, in that order, each
separated by "/" and followed by a space and then "Trio". The price of the Trio is the sum of the two
highest-priced items in the Trio; one item with the lowest price is free.
A trio consisting of a cheeseburger, spinach salad, and an orange soda would have the name
`"Cheeseburger/Spinach Salad/Orange Soda Trio"`
and a price of $4.00 (the two highest prices
are $2.75 and $1.25). Similarly, a trio consisting of a club sandwich, coleslaw, and a cappuccino would have the
name `"Club Sandwich/Coleslaw/Cappuccino Trio"`
and a price of $6.25 (the two highest prices
are $2.75 and $3.50).

### Grading Rubric

Below is the grading rubric for the Trio class problem.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/TrioGrading.png)
*Figure 3: The grading rubric for the Trio class problem.*

### Practice Grading

The following is the third sample student response.

![](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/Figures/TrioStudentSol3.png)
*Figure 4: The start of the second sample student response to the Trio class problem.*

Apply the grading rubric shown above as you answer the following questions.

*Apply the Grading Rubric*

**❓ 選擇題 `qtrio3_1`**

Should the student earn 1 point for the correct declaration of the `Trio` class?

- ✔ (a) Yes  — *This declares the class correctly as `public class Trio implements MenuItem`*
- 　 (b) No  — *What do you think is wrong with the class declaration?*

**❓ 選擇題 `qtrio3_2`**

Should the student earn 1 point for declaring the private instance variables (sandwich, salad, and drink or name and price)?

- 　 (a) Yes  — *Do you see any instance variables declared here? *
- ✔ (b) No  — *The student did not declare any instance variables.*

**❓ 選擇題 `qtrio3_3`**

Should the student earn 1 point for declaring the the constructor correctly?

- ✔ (a) Yes  — *This solution declares the constructor as `public Trio(Sandwich sandwich, Salad salad, Drink drink)`*
- 　 (b) No  — *What do you think is wrong with the constructor declaration?*

**❓ 選擇題 `qtrio3_4`**

Should the student earn 1 point for correctly initializing the appropriate instance variables in the constructor?

- 　 (a) Yes  — *This solution doesn't have any instance variables declared and doesn't try to use the parameter values.*
- ✔ (b) No  — *There is no attempt to set the instance variables (which haven't been declared) to the parameter values.*

**❓ 選擇題 `qtrio3_5`**

Should the student earn 1 point for correctly declaring the methods in the `MenuItem` interface (getName and getPrice)?

- 　 (a) Yes  — *To implement an interface the class must have both a `getName` and `getPrice` method.*
- ✔ (b) No  — *This class is missing both the interface methods.  *

**❓ 選擇題 `qtrio3_6`**

Should the student earn 1 point for correctly constructing the string to return from `getName` and making it available to be returned?

- 　 (a) Yes  — *While the `toString` method exists and correctly creates the name string, it is not called by a `getName` method.*
- ✔ (b) No  — *Since there is no `getName` method this point can not be awarded.   *

**❓ 選擇題 `qtrio3_7`**

Should the student earn 1 point for returning a constructed string from `getName`?

- 　 (a) Yes  — *While the `toString` method exists and correctly creates and returns the name string, it is not called by a `getName` method.*
- ✔ (b) No  — *Since there is no `getName` method this point can not be awarded.  *

**❓ 選擇題 `qtrio3_8`**

Should the student earn 1 point for correctly calculating the price and making it available to be returned from `getPrice`?

- 　 (a) Yes  — *While there is a method that calculates the price correctly, it is the wrong method.*
- ✔ (b) No  — *There is no `getPrice` method so the student can not earn this point.   *

**❓ 選擇題 `qtrio3_9`**

Should the student earn 1 point for returning the calculated price in `getPrice`?

- 　 (a) Yes  — *While there is a method that calculates the price correctly and returns it, it is the wrong method.*
- ✔ (b) No  — *There is no `getPrice` method so the student can not earn this point. *

**✏️ 填空題 `qtrio3_total`**
What should the total score be for this student response (out of 9 points)?  Enter it as a number (like 3).

- 答案（regex）`^2$`：Correct.  This solution only got 2 points

---

<!-- source: Unit10-Inheritance/freeResponse.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/freeResponse.html)

## Free Response Questions

---

---

---

---

---

<!-- source: Unit10-Inheritance/ooPractice.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit10-Inheritance/ooPractice.html)

## More Practice

For practice with inheritance see Chapter 9: Inheritance and Interfaces at the Practice-It website.  This website requires a login but it is free.
Click on the following link: [Practice-It](http://practiceit.cs.washington.edu/list.jsp).

For practice with Free Response Questions see question 2 from 2010, question 4 from 2014, and questions 2 and 4 from the 2015 exam.  See past free response questions by clicking on the following link: [exam info](https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year).
