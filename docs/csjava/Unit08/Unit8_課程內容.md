# Unit8-ArrayList：課程內容（本書正式章節，依目錄順序）

來源：RunestoneInteractive/csjava（Runestone CSJava 的原始檔），自動轉成 Markdown。互動元件（程式、選擇題、Parsons、填空）都保留了題目與答案。

---

<!-- source: Unit8-ArrayList/topic-8-1-arraylist-basics.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/topic-8-1-arraylist-basics.html)

## Intro to ArrayLists

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/lists.jpg)
*Figure 1: A couple of lists*

In the last unit, we learned about arrays to hold collections of related data. But arrays have limitations. The size of an array is established at the time of creation and cannot be changed. What if you don't know how big the collection of data will be? What if you want to add and remove items from the collection and change the size of the collection while the program is running? For example, if you wanted to represent a shopping list, you might add to the list throughout the week and remove things from the list while you are shopping. You probably would not know how many items will be on the list at the beginning of the week.

Luckily, Java has a class  called **ArrayList** which is a re-sizable array. An ArrayList has an underlying array that grows or shrinks as needed. You can use ArrayList instead of arrays whenever you don't know the size of the array you need or you know that you will add and remove items and may need to change the array's size dynamically during run time. An ArrayList is **mutable**, meaning it can change during runtime by adding and removing objects from it.

**❓ 選擇題 `qloopList`**

Which of the following is a reason to use an ArrayList instead of an array?

- 　 (a) A list will always use less memory than an array.  — *No, an ArrayList grows as needed so it will typically be bigger than the data you put it in. If you try to add more data and the array is full, it usually doubles in size.*
- 　 (b) A list can store objects, but arrays can only store primitive types.  — *No, you can have an array of objects.*
- 　 (c) A list has faster access to the last element than an array.  — *No, an ArrayList is implemented using an array so it has the same access time to any index as an array does.*
- ✔ (d) A list resizes itself as necessary as items are added, but an array does not.  — *An ArrayList is really a dynamic array (one that can grow or shrink as needed).*

### Import Package

The `ArrayList` class is in the `java.util` package.  A **package** is a set or library of related classes. The java.lang package is the main Java language classes that you get automatically without importing it. The java.util package has a lot of utility classes that you can use if you import the package.    If you want to use any class other than those in `java.lang` you will need to either use the full name (packageName.ClassName) like (`java.util.ArrayList`) or use one or more import statements to import in that package.

Import statements have to be the first code in a Java source file.  An import statement tells Java which class you mean when you use a short name (like `ArrayList`).  It tells Java where to find the definition of that class.

You can import just the classes you need from a package as shown below.  Just provide an `import` statement for each class that you want to use.

```java
import java.util.ArrayList; // import just the ArrayList class
```

Another option is to import everything at the same level in a package using `import packageName.*`.

```java
import java.util.*; // import everything in package including ArrayList
```

 **Check your understanding**

**❓ 選擇題 `qlib_1`**

Which of the following is true about import statements?

- 　 (a) You can only have one import statement in a source file.  — *You can have an many import statements as you need.*
- 　 (b) You must specify the class to import.  — *You can use * to import all classes at the specified level.*
- ✔ (c) Import statements must be before other code in a Java source file.    — *Import statements have to be the first Java statements in a source file.  *
- 　 (d) You must import java.lang.String to use the short name of String.  — *You do not have to import any classes that are in the java.lang package.*

### Declaring and Creating ArrayLists

To declare a ArrayList use `ArrayList<Type> name`  Change the *Type* to be whatever type of objects you want to store in the ArrayList, for example `String` as shown in the code below.  You don't have to specify the **generic type** `<Type>`, since it will default to `Object`, but it is good practice to specify it to restrict what to allow in your ArrayList.  Using a type ArrayList<Type> is preferred over just using ArrayList because it allows the compiler to find errors that would otherwise be missed until run-time.

```java
// ArrayList<Type> name = new ArrayList<Type>();
// An ArrayList of Strings:
ArrayList<String> shoppingList = new ArrayList<String>();
```

> **Note**
> ArrayLists can only hold objects like String and the wrapper classes Integer and Double. They cannot hold primitive types like int, double, etc.

 **Coding Exercise**

**▶ ActiveCode `ArrayListDeclare`**（課文內練習，有自動測試）

In the code below we are declaring a variable called `nameList` that can refer to a ArrayList of strings, but currently doesn't refer to any ArrayList yet (it's set to `null`).
```java
import java.util.*; // import for ArrayList

public class ArrayListDeclare
{
    public static void main(String[] args)
    {
       ArrayList<String> nameList = null;
       System.out.println(nameList);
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
        super("ArrayListDeclare");
    }

    @Test
    public void test1()
    {
        String output = getMethodOutput("main");
        String expect = "null";

        boolean passed = getResults(expect, output, "main()", true);
        assertTrue(passed);
    }

}
```

</details>

Declaring a ArrayList doesn't actually create a ArrayList. It only creates a variable that can refer to a ArrayList.  To actually create a ArrayList use `new ArrayList<Type>()`. If you leave off the `<Type>` it will default to `Object`.

You can get the number of items in a ArrayList using the `size()` method.  Notice that an empty ArrayList has a size of 0 because the ArrayList constructor constructs an empty list.  Also notice that you can't get the size of a ArrayList that is currently set to `null` on line 9.  You will get a `NullPointerException` instead, which means that you tried to do something with an object reference that was `null` (doesn't exist).

**▶ ActiveCode `ArrayListCreateStr`**（課文內練習）

The following code demonstrates a NullPointerException. Change list2 so that it creates a new Arraylist to remove the NullPointerException.
```java
import java.util.*; // import everything at this level
public class ArrayListCreateStr
{
    public static void main(String[] args)
    {
       ArrayList<String> nameList = new ArrayList<String>();
       System.out.println("The size of nameList is: " + nameList.size());
       ArrayList<String> list2 = null;
       System.out.println("The size of list2 is: " + list2.size());
    }
}
```

You can also create ArrayLists of integer values.  However, you have to use `Integer` as the type because ArrayLists can only hold objects, not primitive values.  All primitive types must be **wrapped** in objects before they are added to an ArrayList.  For example, `int` values can be wrapped in `Integer` objects, `double` values can be wrapped in `Double` objects. You can actually put in any kind of Objects in an ArrayList, even for a class that you wrote in Unit 5 like Student or Person or Pet.

Here's an example of a Integer ArrayList:

**▶ ActiveCode `ArrayListCreateInt`**（課文內練習）

```java
import java.util.*; // import everything at this level
public class ArrayListCreateInt
{
    public static void main(String[] args)
    {
       ArrayList<Integer> numList = new ArrayList<Integer>();
       System.out.println(numList.size());
    }
}
```

 **Check your understanding**

**❓ 選擇題 `qArrayListInteger`**

Which of the following is the correct way to create an ArrayList of integers?

- 　 (a) ArrayList[int] numbers = new ArrayList();  — *The square brackets [] are only used with arrays, not ArrayLists.*
- 　 (b) ArrayList&lt;String&gt; numbers = new ArrayList();  — *String is not the correct type since this is for an array of integers, and the type should be next to ArrayList on both sides.*
- 　 (c) ArrayList&lt;int&gt; numbers = new ArrayList&lt;int&gt;();  — *ArrayLists cannot hold primitive types like int. You must use the wrapper class Integer.   *
- ✔ (d) ArrayList&lt;Integer&gt; numbers = new ArrayList&lt;Integer&gt;();  — *The wrapper class Integer is used to hold integers in an ArrayList.*

Although it is not on the AP exam, you can convert arrays to ArrayLists using its constructor with an argument Arrays.asList(arrayname) like the following. Note that ArrayLists have a toString() method that is automatically called to print the list in a nice format.

**▶ ActiveCode `ArrayListFromArray`**（課文內練習）

```java
import java.util.*;
public class ArrayListFromArray
{
    public static void main(String[] args)
    {
       String[] names = {"Dakota", "Madison", "Brooklyn"};
       ArrayList<String> namesList = new ArrayList<String>(Arrays.asList(names));
       System.out.println(namesList);
    }
}
```

 **Coding Exercise**

You can add values to an ArrayList by using its **add** method, described in detail in the next lesson. Try the code below. Note that the type of the ArrayList, String or Integer, also determines the type of parameters and return types for all of its methods, so add and print work for any type of ArrayList.

**▶ ActiveCode `listAdd`**（課文內練習，有自動測試）

Can you add another item to the shopping list?
```java
import java.util.*;
public class Shopping
{
   public static void main(String[] args)
   {
      ArrayList<String> shoppingList = new ArrayList<String>();
      System.out.println("Size: " + shoppingList.size());
      shoppingList.add("carrots");
      System.out.println(shoppingList);
      shoppingList.add("bread");
      System.out.println(shoppingList);
      shoppingList.add("chocolate");
      System.out.println(shoppingList);
      System.out.println("Size: " + shoppingList.size());
      ArrayList<Integer> quantities = new ArrayList<Integer>();
      quantities.add(2);
      quantities.add(4);
      System.out.println(quantities);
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
         super("Shopping");
     }

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "Size: 0\n[carrots]\n[carrots, bread]\n[carrots, bread, chocolate]\nSize: 3\n[2, 4]";

         boolean passed = !output.equals(expect);

         passed = getResults(expect, output, "Changes to main()", passed);
         assertTrue(passed);
     }

 }
```

</details>

###  Programming Challenge : FRQ Digits

In this question, you are asked to write a constructor for a class called Digits. This constructor takes an integer number as its argument and divides it up into its digits and puts the digits into an ArrayList. For example, new Digits(154) creates an ArrayList with the digits [1, 5, 4].

First, let's discuss how to break up a number into its digits. Try the code below. What happens if you divide an integer by 10? Remember that in integer division the result truncates (cuts off) everything to the right of the decimal point. Which digit can you get by using mod 10 which returns the remainder after dividing by 10? Try a different number and guess what it will print and then run to check.

**▶ ActiveCode `divideby10`**（Programming Challenge，有自動測試）

Set number to a different number and guess what number / and % will return. Which operator gives you a digit in number?
```java
public class DivideBy10
{
   public static void main(String[] args)
   {
      int number = 154;
      System.out.println(number / 10);
      System.out.println(number % 10);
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
         super("DivideBy10");
     }

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "15\n4";

         boolean passed = !output.equals(expect);

         passed = getResults(expect, output, "Try another number", passed);
         assertTrue(passed);
     }
 }
```

</details>

We can us a while loop to print out each digit in reverse order starting from the right (4, 5, 1 for the number 154) while dividing it by 10. You can try it in the active code above. Here is the pseudocode:

    - while number is greater than 0

      - print out the last digit using %
      - change the number to cut off the last digit using /

Now, let's write a constructor for the Digits class that uses this loop and adds each found digit to the ArrayList instead of printing it out. You can use a special method called **Collections.reverse(digitsList);** to reverse the order of the digits in the ArrayList after the loop to get them in the right order. In the next lesson, we will also learn how to use a different add method that adds in elements at any index instead of the end.

**▶ ActiveCode `challenge-7-1-digits`**（Programming Challenge，有自動測試）

Complete the challenge below to put the digits of a number in an ArrayList.
```java
import java.util.*;

public class Digits
{
   /** A list of digits */
   private ArrayList<Integer> digitList;

   /** Constructs a list of digits from the given number */
   public Digits(int number)
   {
      // initialize digitList to an empty ArrayList of Integers

      // Use a while loop to add each digit in number to digitList

      //Use Collections.reverse(digitList); to reverse the digits

   }

   /** returns the string representation of the digits list */
   public String toString()
   {
      return digitList.toString();
   }

   public static void main(String[] args)
   {
      Digits d1 = new Digits(154);
      System.out.println(d1);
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
         super("Digits");
     }

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "[1, 5, 4]";

         boolean passed = getResults(expect, output, "Digits(154)");
         assertTrue(passed);
     }

     @Test
     public void test2()
     {
         Digits test = new Digits(123456);
         String output = test.toString();
         String expect = "[1, 2, 3, 4, 5, 6]";

         boolean passed = getResults(expect, output, "Digits(123456)");
         assertTrue(passed);
     }
 }
```

</details>

### Summary

- ArrayList are re-sizable arrays that allow adding and removing items to change their size during run time.

- The ArrayList class is in the java.util package. You must import java.util.* to use it.

- An ArrayList object contains object references and is mutable, meaning it can change (by adding and removing items from it).

- The ArrayList constructor ArrayList() constructs an empty list of size 0.

- Java allows the generic type ArrayList<E>, where the generic type E specifies the type of the elements, like String or Integer. Without it, the type will be Object.

- ArrayList<E> is preferred over ArrayList because it allows the compiler to find errors that would otherwise be found at run-time.

- When ArrayList<E> is specified, the types of the reference parameters and return type when using its methods are type E.

- ArrayLists cannot hold primitive types like int or double, so you must use the wrapper classes Integer or Double to put numerical values into an ArrayList.

---

<!-- source: Unit8-ArrayList/topic-8-2-arraylist-methods.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/topic-8-2-arraylist-methods.html)

## ArrayList Methods

The following are `ArrayList` methods that are often used in programs.

    -  **int size()** returns the number of elements in the list

    -  **boolean add(E obj)** appends obj to the end of the list and returns true

    -   **E remove(int index)** removes the item at the index and shifts remaining items to the left (to a lower index)

    -  **void add(int index, E obj)**  moves any current objects at index or beyond to the right (to a higher index) and inserts obj at the index

    -   **E get(int index)** returns the item in the list at the index

    -   **E set(int index, E obj)** replaces the item at index with obj

### Size()

As we saw in the last lesson, you can get the number of items in a ArrayList using its `size()` method.  The ArrayList starts out empty with a size of 0.

```java
ArrayList<String> list = new ArrayList<String>();
System.out.println( list.size() );
```

> **Note**
> With arrays, you use the `length` field to get the number of items in the array.  But, with an `ArrayList` you use the `size()` method to get the number of items in the ArrayList. You will not be penalized if you mix up length and size() in the CS A exam. The number of items in an empty ArrayList is 0.

### Add(obj) to an ArrayList

You can add values to an ArrayList by using the method `add(obj)` which will add the object to the end of the list, just like you would join the end of the line to board a bus.

 **Coding Exercise**

**▶ ActiveCode `listAdd1`**（課文內練習，有自動測試）

Run the code below to see how the list changes as each object is added to the end.  Notice that we added the same string to the list more than once.  Lists can hold duplicate objects. Can you add your name to the list and then print out the list?
```java
import java.util.*;  // import all classes in this package.
public class listAdd1
{
   public static void main(String[] args)
   {
      ArrayList<String> nameList = new ArrayList<String>();
      nameList.add("Diego");
      System.out.println(nameList);
      nameList.add("Grace");
      System.out.println(nameList);
      nameList.add("Diego");
      System.out.println(nameList);
      System.out.println(nameList.size());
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
         super("listAdd1");
     }

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "[Diego, Grace, Diego, Your name]";
         String searchString = "\\[Diego, Grace, Diego, [A-Za-z0-9 '-,]+\\]";

         String[] lines = output.split("\n");
         String longest = lines[0];
         for (int i = 0; i < lines.length; i++) {
             if (lines[i].length() > longest.length())
                 longest = lines[i];
         }

         boolean passed = output.matches("[\\s\\S]+" + searchString + "[\\s\\S]+");

         passed = getResults(expect, longest, "Add your name to the list", passed);
         assertTrue(passed);
     }
 }
```

</details>

When adding Integer objects to the list, you can use the Integer constructor like `add(new Integer(5))` in Java version 7 which is used on the exam (although this is deprecated and no longer used in Java version 9)  or you can just add the int value directly like `add(5)` in any Java version and it will be changed into an `Integer` object automatically.  This is called **autoboxing**. When you pull an `int` value out of a list of `Integers` that is called **unboxing**.

```java
ArrayList<Integer> list = new ArrayList<Integer>();
list.add(new Integer(5)); // this will only work in Java 7
list.add(5); // this will work in all Java versions
```

You can put any kind of Objects into an ArrayList. Even objects for a class that you wrote. For example, here is an ArrayList of Students.

**▶ ActiveCode `StudentArrayList`**（課文內練習）

An example of an ArrayList of Student objects. Add a new student with your name and info in it.
```java
import java.util.*;

public class StudentList
{
   // main method for testing
   public static void main(String[] args)
   {
      ArrayList<Student> roster = new ArrayList<Student>();
      roster.add(new Student("Skyler", "skyler@sky.com", 123456));
      roster.add(new Student("Ayanna", "ayanna@gmail.com", 789012));

      System.out.println(roster);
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

### Add(index,obj) in an ArrayList

There are actually two different `add` methods in the `ArrayList` class.  The `add(obj)` method adds the passed object to the end of the list. The `add(index,obj)` method adds the passed object at the passed index, but first moves over any existing values to higher indicies to make room for the new object.

 **Coding Exercise**

**▶ ActiveCode `listAddInt2`**（課文內練習）

What will the code below print out? Try figuring it out before running it. Remember that ArrayLists start at index 0 and that the add(index,obj) always has the index as the first argument.
```java
import java.util.*;  // import all classes in this package.
public class listAddInt2
{
   public static void main(String[] arts)
   {
      ArrayList<Integer> list1 = new ArrayList<Integer>();
      list1.add(1);
      System.out.println(list1);
      // adds the number 2 to the end of the list
      list1.add(2);
      System.out.println(list1);
      // This will add the number 3 at index 1
      list1.add(1, 3);
      System.out.println(list1);
      // This will add the number 4 at index 1
      list1.add(1, 4);
      System.out.println(list1);
      System.out.println(list1.size());
   }
}
```

> **Note**
> ArrayLists like arrays start numbering their elements from 0.

 **Check your understanding**

**❓ 選擇題 `qalAdd1`**

What will print when the following code executes?

```java
ArrayList<Integer> list1 = new ArrayList<Integer>();
list1.add(1);
list1.add(2);
list1.add(3);
list1.add(2, 4);
list1.add(5);
System.out.println(list1);
```

- 　 (a) [1, 2, 3, 4, 5]  — *This would be true if all the `add` method calls were `add(value)`, but at least one is not.*
- 　 (b) [1, 4, 2, 3, 5]  — *This would be true if it was `add(1, 4)`*
- ✔ (c) [1, 2, 4, 3, 5]  — *The `add(2, 4)` will put the 4 at index 2, but first move the 3 to index 3.*
- 　 (d) [1, 2, 4, 5]  — *This would be true if the `add(2, 4)` replaced what was at index 2, but it actually moves the value currently at index 2 to index 3.*

You can step through the code above by clicking on this Java Visualizer 1.

**❓ 選擇題 `qalAdd2`**

What will print when the following code executes?

```java
ArrayList<String> list1 = new ArrayList<String>();
list1.add("Anaya");
list1.add("Layla");
list1.add("Sharrie");
list1.add(1, "Sarah");
System.out.println(list1);
```

- ✔ (a) ["Anaya", "Sarah", "Layla", "Sharrie"]  — *The `add(1, "Sarah")` will move any current items to the right and then put "Sarah" at index 1.*
- 　 (b) ["Anaya", "Layla", "Sharrie", "Sarah"]  — *This would be true if the last one was `add("Sarah")`*
- 　 (c) ["Sarah", "Anaya", "Layla", "Sharrie"]  — *This would be true if the last one was `add(0, "Sarah")`*
- 　 (d) ["Anaya", "Layla", "Sarah", "Sharrie"]  — *This would be true if the last one was `add(2, "Sarah")`*

You can step through the code above by clicking on the following Java visualizer 2.

### Remove(index) from ArrayList

You can also remove values from an ArrayList by using **remove(index)** to remove the item at the given index from the list. This will move all the other items over in the underlying array and decrease the size of the ArrayList by 1.

 **Coding Exercise**

**▶ ActiveCode `listRem`**（課文內練習）

What will the following code print out? Try to guess before you run it. Were you surprised? Read the note below.
```java
import java.util.*;  // import all classes in this package.
public class listRem
{
   public static void main(String[] arts)
   {
      ArrayList<Integer> list1 = new ArrayList<Integer>();
      list1.add(1);
      list1.add(2);
      list1.add(3);
      System.out.println(list1);
      list1.remove(1);
      System.out.println(list1);
   }
}
```

> **Note**
> The `remove(int index)` method will remove the object at the index and shift left any values to the right of the current index.  It doesn't remove the object that matches the integer value given. In the example above it doesn't remove the value 1.  It removes the value 2 at index 1.

**❓ 選擇題 `qListRem`**

What will print when the following code executes?

```java
List<Integer> list1 = new ArrayList<Integer>();
list1.add(1);
list1.add(2);
list1.add(3);
list1.remove(2);
System.out.println(list1);
```

- 　 (a) [2, 3]  — *This would be true if it was `remove(0)`*
- 　 (b) [1, 2, 3]  — *The `remove` will remove a value from the list, so this can't be correct.*
- ✔ (c) [1, 2]  — *The 3 (at index 2) is removed*
- 　 (d) [1, 3]  — *This would be true if it was `remove(1)`*

You can step through the code above by clicking on the following [RemoveExample](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=import+java.util.*%3B%0A%0Apublic+class+ClassNameHere+%7B%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++List%3CInteger%3E+list1+%3D+new+ArrayList%3CInteger%3E()%3B%0A++++++list1.add(new+Integer(1))%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(new+Integer(2))%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(new+Integer(3))%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.remove(2)%3B%0A++++++System.out.println(list1)%3B%0A+++%7D%0A%7D&mode=display&curInstr=0).

### ArrayList get/set Methods

You can get the object at an index using `obj = listName.get(index)` and set the object at an index using `listName.set(index,obj)`. Set/Get are used after you add and remove elements to an ArrayList to change or retrieve them.

Notice that ArrayLists use set/get methods instead of using the square brackets array[index] that arrays use. This is because ArrayList is a class with methods that provide access to the underlying array.

 **Coding Exercise**

**▶ ActiveCode `listGetSet`**（課文內練習，有自動測試）

Try to guess what the code below will print before running it. Can you get the last element in the nameList to print it out? Can you set the first element in the list to your name and print out the list?
```java
import java.util.*;  // import all classes in this package.
public class listGetSet
{
   public static void main(String[] args)
   {
      ArrayList<String> nameList = new ArrayList<String>();
      nameList.add("Diego");
      nameList.add("Grace");
      nameList.add("Deja");
      System.out.println(nameList);
      System.out.println(nameList.get(0));
      System.out.println(nameList.get(1));
      nameList.set(1, "John");
      System.out.println(nameList);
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
         super("listGetSet");
     }

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String expect = "[Your name, John, Deja]";
         String searchString = "\\[[A-Za-z0-9 '-,]+, John, Deja\\]";

         String[] lines = output.split("\n");
         String longest = lines[0];
         for (int i = 0; i < lines.length; i++) {
             if (lines[i].length() > longest.length())
                 longest = lines[i];
         }

         boolean passed = output.matches("[\\s\\S]+" + searchString + "[\\s\\S]+");

         passed = getResults(expect, longest, "Add your name to the list", passed);
         assertTrue(passed);
     }

     @Test
     public void test2()
     {
         String output = getMethodOutput("main");
         String searchString = "Deja";

         boolean passed = output.contains("\n" + searchString + "\n") || output.matches("[\\s]+" + searchString + "[\\s]+");

         passed = getResults("true", "" + passed, "Prints last item in list (Deja)", passed);
         assertTrue(passed);
     }
 }
```

</details>

 **Check your understanding**

**❓ 選擇題 `qListRem1`**

What will print when the following code executes?

```java
List<Integer> list1 = new ArrayList<Integer>();
list1.add(1);
list1.add(2);
list1.add(3);
list1.set(2, 4);
list1.add(2, 5);
list1.add(6);
System.out.println(list1);
```

- 　 (a) [1, 2, 3, 4, 5]  — *The `set` will replace the item at index 2 so this can not be right.*
- 　 (b) [1, 2, 4, 5, 6]  — *The `add` with an index of 2 and a value of 5 adds the 5 at index 2 not 3. Remember that the first index is 0.*
- ✔ (c) [1, 2, 5, 4, 6]  — *The `set` will change the item at index 2 to 4.  The add of 5 at index 2 will move everything else to the right and insert 5.  The last `add` will be at the end of the list.*
- 　 (d) [1, 5, 2, 4, 6]  — *The `add` with an index of 2 and a value of 5 adds the 5 at index 2 not 1. Remember that the first index is 0.*

You can step through the code above by clicking on the following [Example1](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=import+java.util.*%3B%0A%0Apublic+class+ClassNameHere+%7B%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++%0A++++++ArrayList%3CInteger%3E+list1+%3D+new+ArrayList%3CInteger%3E()%3B%0A++++++list1.add(1)%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(2)%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(3)%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.set(2,4)%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(2,5)%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(6)%3B%0A++++++System.out.println(list1)%3B%0A++++++%0A+++%7D%0A%7D&mode=display&curInstr=0).

**❓ 選擇題 `qListRem2`**

What will print when the following code executes?

```java
List<String> list1 = new ArrayList<String>();
list1.add("Anaya");
list1.add("Layla");
list1.add("Sharrie");
list1.set(1, "Destini");
list1.add(1, "Sarah");
System.out.println(list1);
```

- 　 (a) ["Sarah", "Destini", "Layla", "Sharrie"]  — *Remember that the first index is 0 not 1.*
- 　 (b) ["Sarah", "Destini", "Anaya", "Layla", "Sharrie"]  — *`set` changes the value and the first index is 0 not 1.*
- 　 (c) ["Anaya", "Sarah", "Sharrie"]  — *`add` at index 1 adds the new value at that index but moves right any existing values.*
- ✔ (d) ["Anaya", "Sarah", "Destini", "Sharrie"]  — *The list is first ["Anaya", "Layla", "Sharrie"] and then changes to ["Anaya", Destini", "Sharrie"] and then to ["Anaya", "Sarah", "Destini", "Sharrie"]*

You can step through the code above by clicking on the following [Example2](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=import+java.util.*%3B%0A%0Apublic+class+ClassNameHere+%7B%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++%0A++++++List%3CString%3E+list1+%3D+new+ArrayList%3CString%3E()%3B%0A++++++list1.add(%22Anaya%22)%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(%22Layla%22)%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(%22Sharrie%22)%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.set(1,+%22Destini%22)%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(1,+%22Sarah%22)%3B%0A++++++System.out.println(list1)%3B%0A++++++%0A+++%7D%0A%7D&mode=display&curInstr=0).

### Comparing arrays and ArrayLists

When do you use arrays and when do you use ArrayLists? Use an array when you want to store several items of the same type and you know how many items will be in the array and the items in the array won't change in order or number.  Use an ArrayList when you want to store several items of the same type and you don't know how many items you will need in the list or when you want to remove items from the list or add items to the list while the program is running.

Here is a comparison of how to create arrays and ArrayLists:

```java
// arrays must specify a size!
int[ ] highScores = new int[5];
String[ ] names = new String[5];

// ArrayLists are empty to start with
ArrayList<Integer> highScoreList = new ArrayList<Integer>();
ArrayList<String> nameList = new ArrayList<String>();
```

Here is a comparison of how to access and change elements in arrays and ArrayLists.

=========== ========================  ========================
Operation   array                     ArrayList
=========== ========================  ========================
length/size array.length              list.size()
----------- ------------------------  ------------------------
Access      value = array[index];     value = list.get(index);
----------- ------------------------  ------------------------
Modify      array[index] = value;     list.set(index,value);
----------- ------------------------  ------------------------
=========== ========================  ========================

Note that the ArrayList methods add and remove do not have a simple equivalent in arrays because they actually change the size of the underlying array and move elements over.

###  Programming Challenge : Array to ArrayList

**▶ ActiveCode `challenge-7-2-array-to-arraylist`**（Programming Challenge）

Rewrite the following code that uses an array to use an ArrayList instead. In the comments write why you think an ArrayList is a better data structure to use than an array for this problem.
```java
import java.util.*;

public class ToDoList
{
   public static void main(String[] args)
   {
      // Rewrite this code to use an ArrayList instead of an array
      String[] toDoList = new String[3];
      toDoList[0] = "Do homework";
      toDoList[1] = "Help make dinner";
      toDoList[2] = "Call grandma";

      // changing element 1
      toDoList[1] = "Order pizza";

      System.out.println(toDoList.length + " things to do!");
      System.out.println("Here's the first thing to do: "
           + toDoList[0] );

      // remove item 0 and move everything down
      //  (this can be done in 1 command with ArrayList)
      toDoList[0] = toDoList[1];
      toDoList[1] = toDoList[2];
      toDoList[2] = "";

      System.out.println("Here's the next thing to do: "
           + toDoList[0] );

      // Why is an ArrayList better than an array for a toDoList?
      // Answer:
   }
}
```

### Summary

- The following ArrayList methods, including what they do and when they are used, are part of the Java Quick Reference:

  - **int size()** : Returns the number of elements in the list
  - **boolean add(E obj)** : Appends obj to end of list; returns true
  - **void add(int index, E obj)** : Insertss obj at position index (0 <= index <= size), moving elements at position index and higher to the right (adds 1 to their indices) and adds 1 to size
  - remove(int index) — Removes element from position index, moving elements at position index + 1 and higher to the left (subtracts 1 from their indices) and subtracts 1 from size; returns the element formerly at position index
  - **E get(int index)** : Returns the element at position index in the list
  - **E set(int index, E obj)** : Replaces the element at position index with obj; returns the element formerly at position index

---

<!-- source: Unit8-ArrayList/topic-8-3-arraylist-loops.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/topic-8-3-arraylist-loops.html)

## Traversing ArrayLists with Loops

While loops, for loops, and enhanced for each loops can all be used to traverse an ArrayList just like an array.

### Enhanced For Each Loop

You can use a enhanced for-each loop to traverse through all of the items in a list, just like you do with an array as shown in the main method below.

 **Coding Exercise**

**▶ ActiveCode `listForEachLoop`**（課文內練習）

What does the following code do? Guess before you run it. Then, add another enhanced for each loop that computes the product of all the elements in myList by multiplying them and prints it out.
```java
import java.util.*;  // import all classes in this package.
public class Test
{
    public static void main(String[] args)
    {
        ArrayList<Integer> myList = new ArrayList<Integer>();
        myList.add(50);
        myList.add(30);
        myList.add(20);
        int total = 0;
        for (Integer value: myList)
        {
            total = total + value;
        }
        System.out.println(total);
    }
}
```

### For Loop

You can also use a     `while` or `for` loop to process list elements using the index. The ArrayList index starts at 0 just like arrays, but instead of using the square brackets [] to access elements, you  use the `get(index)` to get the value at the index and `set(index,value)` to set the element at an index to a new value.
If you try to use an index that is outside of the range of 0 to the number of elements − 1 in an ArrayList, your code will throw an **ArrayIndexOutOfBoundsException**, just like in arrays.

 **Coding Exercise**

**▶ ActiveCode `listForLoop`**（課文內練習）

The following code will throw an ArrayIndexOutOfBoundsException. Can you fix it?
```java
import java.util.*;
public class TestForLoop
{
    public static void main(String[] args)
    {
        ArrayList<Integer> myList = new ArrayList<Integer>();
        myList.add(50);
        myList.add(30);
        myList.add(20);
        int total = 0;
        for (int i=0; i <= myList.size(); i++)
        {
            total = total + myList.get(i);
        }
        System.out.println(total);
    }
}
```

### While Loop

The example below demonstrates a while loop and an object-oriented approach where the list is a field of the current object and you use an object method rather than a class (static) method to loop through the list.

 **Coding Exercise**

**▶ ActiveCode `listForEachLoopObj`**（課文內練習）

What does the following code do? Guess what it does before running it. Can you change the code so that it only removes the first name it finds in the list that matches? (Hint: use the found variable).
```java
import java.util.*;
public class ListWorker
{
   private ArrayList<String> nameList;

   public ListWorker(ArrayList<String> theNames)
   {
       nameList = theNames;
   }

   public boolean removeName(String name)
   {
       boolean found = false;
       int index = 0;
       while (index < nameList.size())
       {
           if (name.equals(nameList.get(index)))
           {
               nameList.remove(index);
               found = true;
           }
           else index++;
       }
       return found;
    }

    public static void main(String[] args)
    {
        ArrayList<String> myList = new ArrayList<String>();
        myList.add("Amun");
        myList.add("Ethan");
        myList.add("Donnie");
        myList.add("Ethan");
        ListWorker listWorker = new ListWorker(myList);
        System.out.println(listWorker.nameList);
        listWorker.removeName("Ethan");
        System.out.println("After removing Ethan: "
                  + listWorker.nameList);
    }
}
```

Be careful when you remove items from a list as you loop through it.  Remember that removing an item from a list will shift the remaining items to the left.   Notice that the method above only increments the current index if an item was not removed from the list.  If you increment the index in all cases you will miss checking some of the elements since the rest of the items shift left when you remove one.

Do not use the enhanced for each loop if you want to add or remove elements when traversing a list because it will throw a **ConcurrentModificationException** error. Since for each loops do not use an index, you cannot do this special case of incrementing only if it is changed. So if you are going to add or remove items or you need the index, use a regular for loop or a while loop.

 **Check your understanding**

**❓ 選擇題 `qloopList_1`**

Assume that `nums` has been created as an `ArrayList` object and it initially contains the following `Integer` values [0, 0, 4, 2, 5, 0, 3, 0]. What will `nums` contain as a result of executing `numQuest`?

```java
ArrayList<Integer> list1 = new ArrayList<Integer>();
private ArrayList<Integer> nums;

// precondition: nums.size() > 0;
// nums contains Integer objects
public void numQuest()
{
   int k = 0;
   Integer zero = new Integer(0);
   while (k < nums.size())
   {
      if (nums.get(k).equals(zero))
         nums.remove(k);
      k++;
   }
}
```

- ✔ (a) [0, 4, 2, 5, 3]  — *Incrementing the index each time through the loop will miss when there are two zeros in a row.*
- 　 (b) [3, 5, 2, 4, 0, 0, 0, 0]  — *This would be true if the code moved the zeros to the end, but that is not what it does.*
- 　 (c) [0, 0, 0, 0, 4, 2, 5, 3]  — *This would be true if the code moved the zeros to the font, but that is not what it does.*
- 　 (d) [4, 2, 5, 3]  — *This would be correct if `k` was only incremented when an item was not removed from the list.*

You can step through the code above by clicking on the following [Example](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=import+java.util.*%3B%0A%0A%0Apublic+class+ListWorker+%7B%0A%0A+++private+List%3CInteger%3E+nums%3B%0A+++%0A+++public+ListWorker(List%3CInteger%3E+theNums)%0A+++%7B%0A++++++nums+%3D+theNums%3B%0A+++%7D%0A%0A+++//+precondition%3A+nums.size()+%3E+0%3B%0A+++//+nums+contains+Integer+objects%0A+++public+void+numQuest()%0A+++%7B%0A++++++int+k+%3D+0%3B%0A++++++Integer+zero+%3D+new+Integer(0)%3B%0A++++++while+(k+%3C+nums.size())%0A++++++%7B%0A+++++++++if+(nums.get(k).equals(zero))%0A++++++++++++nums.remove(k)%3B%0A+++++++++k%2B%2B%3B%0A++++++%7D%0A+++%7D%0A+++%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++List%3CInteger%3E+numList+%3D+new+ArrayList%3CInteger%3E()%3B%0A++++++numList.add(0)%3B%0A++++++numList.add(0)%3B%0A++++++numList.add(4)%3B%0A++++++numList.add(2)%3B%0A++++++numList.add(5)%3B%0A++++++numList.add(0)%3B%0A++++++numList.add(3)%3B%0A++++++numList.add(0)%3B%0A++++++System.out.println(numList)%3B%0A++++++ListWorker+listW+%3D+new+ListWorker(numList)%3B%0A++++++listW.numQuest()%3B%0A++++++System.out.println(numList)%3B%0A+++++%0A+++%7D%0A%7D&mode=display&curInstr=11).

**🧩 Mixed Up（Parsons）`list_1`**

The following has the correct code for the method `getScore` plus at least one extra unneeded code statement.  This method will calculate and return the score for a word game.  The code should loop through all of the elements in `wordList` and if the length of the current word is 3 it should add one to the `score`, if the length of the word is 4 it should add 2 to the `score`, and if the length is greater than 4 it should add 3 to the `score`.  The method should return the `score`.  Drag the needed blocks from the left into the correct order on the right. Check your solution by clicking on the *Check Me* button.  You will be told if any of the blocks are in the wrong order or if you need to remove one or more blocks.  There is one extra block that is not needed in a correct solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int getScore(List<String> wordList)
{
  int score = 0;

  for (String word : wordList)
  {
    if (word.length() == 3)
    {
      score++;
    }
    else if (word.length() == 4)
    {
      score = score + 2;
    }
    else if (word.length() > 4)
    {
      score = score + 3;
    }
  } // end for
  return score;

} // end method
// ✗ 干擾方塊：if (word.length == 3)
```

**🧩 Mixed Up（Parsons）`list_2`**

The following has the correct code for a method called `insertInOrder` plus at least one extra unneeded code statement. This method should add the passed `name` in alphabetic order to a private list field called `nameList`.  Drag the needed blocks from the left into the correct order on the right. Check your solution by clicking on the *Check Me* button.  You will be told if any of the blocks are in the wrong order or if you need to remove one or more blocks.  There is one extra block that is not needed in a correct solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public void insertInOrder(String name)
{
  int index = 0;
  while (index < nameList.size() &&
         nameList.get(index).compareTo(name) < 0)
  {
    index++;
  } // end while
  nameList.add(index,name);
} // end method
// ✗ 干擾方塊：nameList.add(name);
```

### ArrayList of Student Objects

 **Coding Exercise**

You can put any kind of Objects into an ArrayList. For example, here is an ArrayList of Students. Although the print statement works here, you may want a nicer printout.

**▶ ActiveCode `StudentList`**（課文內練習）

Add a loop that prints out each student and then a new line.
```java
import java.util.*;

public class StudentList
{
   // main method for testing
   public static void main(String[] args)
   {
      ArrayList<Student> roster = new ArrayList<Student>();
      roster.add(new Student("Skyler", "skyler@sky.com", 123456));
      roster.add(new Student("Ayanna", "ayanna@gmail.com", 789012));
      // Replace this with a loop that prints out each student on a separate line
      System.out.println(roster);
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

###  Programming Challenge : FRQ Word Pairs

You are given a class called WordPair that can store pairs of words.

```java
class WordPair {
    private String word1;
    private String word2;

    public WordPair(String w1, String w2) {
        word1 = w1;
        word2 = w2;
    }
    public String getFirst() {
        return word1;
    }
    public String getSecond() {
        return word2;
    }
    public String toString() {
        return "(" + word1 + ", " + word2 + ")";
    }
}
```

First, see if you can create an ArrayList of WordPair Objects below. Look at the StudentList example above for help.

**▶ ActiveCode `ArrayListWordPair1`**（Programming Challenge）

Create an Arraylist of WordPair objects.
```java
import java.util.*;

public class WordPairTest {
     public static void main(String[] args)
     {
         // Create an ArrayList of WordPair objects called pairs

         pairs.add(new WordPair("hi","there"));
         pairs.add(new WordPair("hi","bye"));
         System.out.println(pairs);
     }
 }

 class WordPair {
     private String word1;
     private String word2;

     public WordPair(String w1, String w2) {
         word1 = w1;
         word2 = w2;
     }
     public String getFirst() {
         return word1;
     }
     public String getSecond() {
         return word2;
     }
     public String toString() {
         return "(" + word1 + ", " + word2 + ")";
     }
 }
```

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/wordpairs.png)

In this FRQ, you are given an array of words and you will create pairs of them by taking the first word and pairing it with all the other words, then taking the second word and pairing it with all but the first one, and so on. For example, if the word array is ["Hi", "there", "Tyler", "Sam"], this figure shows how the word pairs are formed.

In the class WordPairsList below, you will write the constructor which takes the array of words and pairs them up as shown in the figure. You will need nested loops to pair each element with the rest of the elements in the list. Here is the pseudocode.

    - Initialize the allPairs list to an empty ArrayList of WordPair objects.
    - Loop through the words array for the first word in the word pair (for loop from index i = 0 to length-1)

      - Loop through the rest of the word array starting from index i+1 for the second word in the word pair (for loop from index j = i+1 to length)

        - Add the new WordPair formed from the ith word and the jth word to the allPairs ArrayList.

**▶ ActiveCode `challenge-7-3-WordPairs`**（Programming Challenge）

FRQ WordPairs Challenge: Complete the constructor for WordPairsList below which will add pairs of words from a given array to the ArrayList. Then, complete the method numMatches().
```java
import java.util.*;

 public class WordPairsList
 {
     private ArrayList<WordPair> allPairs;

     public WordPairsList(String[] words)
     {
        // WRITE YOUR CODE HERE
        // initialize allPairs to an empty ArrayList of WordPair objects

        // nested loops through the words array to add each pair to allPairs

     }

     public int numMatches()
     {
       //Write the code for the second part described below
       return 0;
     }

     public String toString() {
         return allPairs.toString();
     }

     public static void main(String[] args)
     {
         String[] words = {"Hi", "there", "Tyler", "Sam"};
         WordPairsList list = new WordPairsList(words);
         System.out.println(list);
         // For second part below
         //System.out.println("The number of matched pairs is: " + list.numMatches());
     }
 }

 class WordPair {
     private String word1;
     private String word2;

     public WordPair(String w1, String w2) {
         word1 = w1;
         word2 = w2;
     }
     public String getFirst() {
         return word1;
     }
     public String getSecond() {
         return word2;
     }
     public String toString() {
         return "(" + word1 + ", " + word2 + ")";
     }
 }
```

In the next part of the FRQ challenge, you are asked to write a method called numMatches() that counts and returns the number of pairs where the first word is the same as the second word. For example, if the word array is ["hi","bye","hi"], the pairs generated would be ["hi","bye"], ["hi","hi"], and ["bye","hi"]. In the second pair ["hi","hi"], the first word is the same as the second word, so numMatches() would return 1.

For this method, you will need a loop that goes through the ArrayList allPairs and for each WordPair in allPairs, it checks to see if its first word (using the getFirst() method) equals the second word (using the getSecond() method). If there is a match, it increments a counter which it returns at the end of the method. To test this method, add another "there" into the words array and then uncomment the call to numMatches().

### Summary

- ArrayLists can be traversed with an enhanced for each loop, or a while or for loop using an index.

- Deleting elements during a traversal of an ArrayList requires using special techniques to avoid skipping elements, since remove moves all the elements down.

- Since the indices for an ArrayList start at 0 and end at the number of elements − 1, accessing an index value outside of this range will result in an ArrayIndexOutOfBoundsException being thrown.

- Changing the size of an ArrayList while traversing it using an enhanced for loop can result in a ConcurrentModificationException being thrown. Therefore, when using an enhanced for loop to traverse an ArrayList, you should not add or remove elements.

---

<!-- source: Unit8-ArrayList/topic-8-4-arraylist-algorithms.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/topic-8-4-arraylist-algorithms.html)

## ArrayList Algorithms

There are standard ArrayList algorithms that utilize traversals to:

  - Insert elements
  - Delete elements
  - Determine the minimum or maximum value
  - Compute a sum, average, or mode of elements
  - Search for a particular element in the array
  - Determine if at least one element has a particular property
  - Determine if all elements have a particular property
  - Access all consecutive pairs of elements
  - Determine the presence or absence of duplicate elements
  - Determine the number of elements meeting specific criteria
  - Shift or rotate elements left or right
  - Reverse the order of the elements

Here are two common ArrayList traversal loops that can be used for these algorithms:

```java
for (Type obj : list)
{
    if (obj ....)
        ...
}

for(int i=0; i < list.size(); i++)
{
   if (list.get(i) ....)
       ...
}
```

You should be able to trace through code that uses all the basic ArrayList methods like the following.

 **Check Your Understanding**

**❓ 選擇題 `qListRem3`**

What will print when the following code executes?

```java
List<Integer> numList = new ArrayList<Integer>();
numList.add(new Integer(1));
numList.add(new Integer(2));
numList.add(new Integer(3));
numList.set(2,new Integer(4));
numList.add(1, new Integer(5));
numList.add(new Integer(6));
System.out.println(numList);
```

- 　 (a) [1, 2, 3, 4, 5]  — *The `set` will replace the 3 at index 2 so this isn't correct.*
- 　 (b) [1, 2, 4, 5, 6]  — *The `add` with an index of 1 and a value of 5 adds the 5 at index 1 not 3. Remember that the first index is 0.*
- 　 (c) [1, 2, 5, 4, 6]  — *The `set` will change the item at index 2 to 4.  The `add` of 5 at index 1 will move everything else to the right and insert 5.  The last `add` will be at the end of the list.*
- ✔ (d) [1, 5, 2, 4, 6]  — *`add` without an index adds at the end, `set` will replace the item at that index, `add` with an index will move all current values at that index or beyond to the right.*

You can step through the code above by clicking on the following [Example1](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=import+java.util.*%3B%0A%0Apublic+class+ClassNameHere+%7B%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++%0A++++++List%3CInteger%3E+list1+%3D+new+ArrayList%3CInteger%3E()%3B%0A++++++list1.add(new+Integer(1))%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(new+Integer(2))%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(new+Integer(3))%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.set(2,+new+Integer(4))%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(1,+new+Integer(5))%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(new+Integer(6))%3B%0A++++++System.out.println(list1)%3B%0A++++++%0A+++%7D%0A%7D&mode=display&curInstr=0).

**❓ 選擇題 `qListRem4`**

What will print when the following code executes?

```java
List<Integer> list1 = new ArrayList<Integer>();
list1.add(new Integer(1));
list1.add(new Integer(2));
list1.add(new Integer(3));
list1.remove(1);
System.out.println(list1);
```

- 　 (a) [2, 3]  — *The `remove` will remove the item at the given index.*
- 　 (b) [1, 2, 3]  — *The item at index 1 will be removed and all the other values shifted left.*
- 　 (c) [1, 2]  — *The 3 is at index 2.  The item at index 1 will be removed.*
- ✔ (d) [1, 3]  — *The item at index 1 is removed and the 3 is moved left.*

You can step through the code above by clicking on the following [Example2](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=import+java.util.*%3B%0A%0Apublic+class+ClassNameHere+%7B%0A+++public+static+void+main(String%5B%5D+args)+%7B%0A++++++List%3CInteger%3E+list1+%3D+new+ArrayList%3CInteger%3E()%3B%0A++++++list1.add(new+Integer(1))%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(new+Integer(2))%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.add(new+Integer(3))%3B%0A++++++System.out.println(list1)%3B%0A++++++list1.remove(1)%3B%0A++++++System.out.println(list1)%3B%0A+++%7D%0A%7D&mode=display&curInstr=0).

**▶ ActiveCode `arrayListRemoveInLoop`**（課文內練習）

The following code is supposed to initialize the ArrayList arr to [0,1,2,3,4] and then remove every other element to get [1,3]. However, when you remove an element the size of the array changes and elements move up an index! See if you can figure out why you get the unexpected result.
```java
import java.util.*;

public class ArrayListLoop
{
 public static void main(String[] args)
 {
   ArrayList<Integer> arr = new ArrayList<Integer>();
   for(int i=0; i < 5; i++)
   {
      arr.add(i);

   }
   for(int i=0; i < arr.size(); i++)
   {
      if (i % 2 == 0)
      {
         System.out.println("Removing element " + i + " : " + arr.get(i));
         arr.remove(i);
      }
   }
   System.out.println(arr);
 }
}
```

> **Note**
> If you use add or remove inside a loop that traverses an ArrayList, you may get unexpected results because the size of the ArrayList has changed!

Some algorithms require multiple String, array, or ArrayList objects to be traversed simultaneously. For example, the following code traverses two parallel ArrayLists that hold the grades for different tests.

**▶ ActiveCode `parallelArrayLists`**（課文內練習）

Demonstration of parallel ArrayLists.
```java
import java.util.*;

 public class ParallelTests
 {
     public static void main(String[] args)
     {
         ArrayList<Integer> test1Grades = new ArrayList<Integer>();
         ArrayList<Integer> test2Grades = new ArrayList<Integer>();
         test1Grades.add(100);
         test2Grades.add(100);
         test1Grades.add(80);
         test2Grades.add(70);
         test1Grades.add(70);
         test2Grades.add(90);
         double total = 0;
         for (int i = 0; i < test1Grades.size(); i++)
         {
             total +=  test1Grades.get(i) + test2Grades.get(i);
         }
         int numberOfGrades = test1Grades.size() * 2;
         System.out.println("Average over two tests: " + total/numberOfGrades);
     }
 }
```

---

<!-- source: Unit8-ArrayList/topic-8-5-searching.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/topic-8-5-searching.html)

## Searching Algorithms

Computers store vast amounts of data.
One of the strengths of computers is their ability to find things quickly.
This ability is called **searching**.

The following video is also on YouTube at https://youtu.be/DHLCXXX1OtE.  It introduces the concept of searching including sequential search and binary search.

▶ 影片：https://www.youtube.com/watch?v=DHLCXXX1OtE

* **Sequential or Linear search** typically starts at the first element in an array or ArrayList and looks through all the items one by one until it either finds the desired value and then it returns the index it found the value at or if it searches the entire array or list without finding the value it returns -1.
* **Binary search** can only be used on data that has been **sorted** or stored in order.  It checks the middle of the data to see if that middle value is less than, equal, or greater than the desired value and then based on the results of that it narrows the search. It cuts the search space in half each time.

If binary search requires the values in an array or list to be sorted, how can you do that?  There are many sorting algorithms which are covered in the next lesson.

### Sequential Search

Sequential or linear search is the only method that can be used to find a value in unsorted data. It usually starts at the first element and walks through the array or list until it finds the value it is looking for and returns the index it found it at, or it loops until the end of the array or list and then it returns a -1 to show that it didn't find the value in the array or list.

**▶ ActiveCode `seqSearch`**（課文內練習）

```java
public class ArraySearcher
{

   /** Finds the index of a value in an array of integers.
     * @param elements an array containing the items to be searched.
     * @param target the item to be found in elements.
     * @return an index of target in elements if found; -1 otherwise.
     */
   public static int sequentialSearch(int[] elements, int target)
   {
     for (int j = 0; j < elements.length; j++)
     {
       if (elements[j] == target)
       {
         return j;
       }
     }
     return -1;
   }

   public static void main(String[] args)
   {
     int[] numArray = {3, -2, 9, 38, -23};
     System.out.println("Tests of sequentialSearch");
     System.out.println(sequentialSearch(numArray,3));
     System.out.println(sequentialSearch(numArray,9));
     System.out.println(sequentialSearch(numArray,-23));
     System.out.println(sequentialSearch(numArray,99));
   }

}
```

To see this executing using the Java Visualizer click on the following link [SequentialSearch](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=public+class+ArraySearcher%0A%7B%0A++%0A++/**+Finds+the+index+of+a+value+in+an+array+of+integers.%0A++++*+%40param+elements+an+array+containing+the+items+to+be+searched.+%0A++++*+%40param+target+the+item+to+be+found+in+elements.+%0A++++*+%40return+an+index+of+target+in+elements+if+found%3B+-1+otherwise.+%0A++++*/%0A++public+static+int+sequentialSearch(int%5B%5D+elements,+int+target)+%0A++%7B+%0A++++for+(int+j+%3D+0%3B+j+%3C+elements.length%3B+j%2B%2B)+%0A++++%7B+%0A++++++if+(elements%5Bj%5D+%3D%3D+target)+%0A++++++%7B+%0A++++++++return+j%3B+%0A++++++%7D+%0A++++%7D+%0A++++return+-1%3B+%0A++%7D%0A++%0A++public+static+void+main(String%5B%5D+args)%0A++%7B%0A++++int%5B%5D+numArray+%3D+%7B3,+-2,+9,+38,+-23%7D%3B%0A++++System.out.println(%22Tests+of+sequentialSearch%22)%3B%0A++++System.out.println(sequentialSearch(numArray,3))%3B%0A++++System.out.println(sequentialSearch(numArray,9))%3B%0A++++System.out.println(sequentialSearch(numArray,-23))%3B%0A++++System.out.println(sequentialSearch(numArray,99))%3B%0A++%7D%0A++%0A%7D&mode=display&curInstr=3)

Here is the same search with an ArrayList.
The same algorithms can be used with arrays or ArrayLists, but notice that size() and get(i) is used with ArrayLists instead of length and [i] which are used in arrays. Many of our examples will use arrays for simplicity since with arrays, we know how many items we have and the size won't change during runtime. There are methods such as contains that can be used in ArrayLists instead of writing your own algorithms.

**▶ ActiveCode `seqSearchList`**（課文內練習）

Here is a linear search using ArrayLists. Notice that size() and get(i) is used with ArrayLists instead of length and [i] which are used in arrays.
```java
import java.util.*;

public class ArrayListSearcher
{

  /** Finds the index of a value in an ArrayList of integers.
    * @param elements an array containing the items to be searched.
    * @param target the item to be found in elements.
    * @return an index of target in elements if found; -1 otherwise.
    */
  public static int sequentialSearch(ArrayList<Integer> elements, int target)
  {
    for (int j = 0; j < elements.size(); j++)
    {
      if (elements.get(j) == target)
      {
        return j;
      }
    }
    return -1;
  }

  public static void main(String[] args)
  {
    ArrayList<Integer> numList = new ArrayList<Integer>();
    numList.add(3);
    numList.add(-2);
    numList.add(9);
    numList.add(38);
    numList.add(-23);
    System.out.println("Tests of sequentialSearch");
    System.out.println(sequentialSearch(numList,3));
    System.out.println(sequentialSearch(numList,9));
    System.out.println(sequentialSearch(numList,-23));
    System.out.println(sequentialSearch(numList,99));
  }

}
```

 **Check Your Understanding**

**❓ 選擇題 `qss_1`**

Which will cause the *longest* execution of a sequential search looking for a value in an array of integers?

- 　 (a) The value is the first one in the array  — *This would be true for the shortest execution. This would only take one execution of the loop.*
- 　 (b) The value is in the middle of the array  — *Why would this be the longest execution?*
- 　 (c) The value is the last one in the array  — *There is one case that will take longer.*
- ✔ (d) The value isn't in the array  — *A sequential search loops through the elements of an array or list starting with the first and ending with the last and returns from the loop as soon as it finds the passed value. It has to check every value in the array when the value it is looking for is not in the array.*

**❓ 選擇題 `qss_2`**

Which will cause the *shortest* execution of a sequential search looking for a value in an array of integers?

- ✔ (a) The value is the first one in the array  — *This would only take one execution of the loop.*
- 　 (b) The value is in the middle of the array  — *Are you thinking of binary search?*
- 　 (c) The value is the last one in the array  — *This would be true if you were starting at the last element, but the algorithm in the course description starts with the first element.*
- 　 (d) The value isn't in the array  — *This is true for the longest execution time, but we are looking for the shortest.*

Of course you can also look for a string in an array or list.  But, when you look for a string be sure to use `equals` rather than `==`.  Remember that `==` is only true when the two references refer to the same object, while `equals` returns true if the characters in the two objects are the same.

**▶ ActiveCode `seqSearchStr`**（課文內練習）

Demonstration of a linear search for a String.
```java
public class SearchTest
{

   public static int sequentialSearch(String[] elements, String target)
   {
      for (int j = 0; j < elements.length; j++)
      {
         if (elements[j].equals(target))
         {
            return j;
         }
     }
     return -1;
   }

   public static void main(String[] args)
   {
      String[] arr1 = {"blue", "red", "purple", "green"};

      // test when the target is in the array
      int index = sequentialSearch(arr1,"red");
      System.out.println(index);

      // test when the target is not in the array
      index = sequentialSearch(arr1,"pink");
      System.out.println(index);
   }
}
```

To see this executing using the Java Visualizer click on this [String-SeqSearch](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=++public+class+SearchTest%0A++%7B%0A%0A+++++public+static+int+sequentialSearch(String%5B%5D+elements,+String+target)%0A+++++%7B%0A++++++++for+(int+j+%3D+0%3B+j+%3C+elements.length%3B+j%2B%2B)%0A++++++++%7B%0A+++++++++++if+(elements%5Bj%5D.equals(target))%0A+++++++++++%7B%0A++++++++++++++return+j%3B%0A+++++++++++%7D+%0A+++++++%7D%0A+++++++return+-1%3B%0A+++++%7D%0A+++++%0A+++++public+static+void+main(String%5B%5D+args)%0A+++++%7B%0A++++++++String%5B%5D+arr1+%3D+%7B%22blue%22,+%22red%22,+%22purple%22,+%22green%22%7D%3B%0A++++++++%0A++++++++//+test+when+the+target+is+in+the+array%0A++++++++int+index+%3D+sequentialSearch(arr1,%22red%22)%3B%0A++++++++System.out.println(index)%3B%0A++++++++%0A++++++++//+test+when+the+target+is+not+in+the+array%0A++++++++index+%3D+sequentialSearch(arr1,%22pink%22)%3B%0A++++++++System.out.println(index)%3B%0A+++++%7D%0A++%7D&mode=display&curInstr=0)

### Binary Search

A binary search can only be used if the data is sorted.

It compares a target value to the value in the middle of a range of indices.  If the value isn't found it looks again in either the left or right half of the current range. Each time through the loop it eliminates half the values in the search area until either the value is found or there is no more data to look at.  Click on this [Binary Search Animation](http://cs.armstrong.edu/liang/animation/web/BinarySearch.html) to see how it works.

Binary search calculates the middle index as `left + right / 2` where left starts out at 0 and right starts out at the array length - 1 (the index of the last element).   Remember that integer division gives an integer result so 2.5 becomes 2.  It compares the value at the middle index with the target value (the value you are searching for).  If the target value is less than the value at the middle it sets right to middle minus one.  If the target value is greater than the value at the middle it sets left to middle plus one. Otherwise the values match and it returns the middle index.    It also stops when left is greater than right which indicates that the value wasn't found and it returns -1.

A recursive version of this algorithm will be covered in Unit 11.

**▶ ActiveCode `binSearch`**（課文內練習）

Demonstration of iterative binary search.
```java
public class SearchTest
{
   public static int binarySearch(int[] elements, int target) {
      int left = 0;
      int right = elements.length - 1;
      while (left <= right)
      {
         int middle = (left + right) / 2;
         if (target < elements[middle])
         {
            right = middle - 1;
         }
         else if (target > elements[middle])
         {
            left = middle + 1;
         }
         else {
            return middle;
         }
       }
       return -1;
   }

   public static void main(String[] args)
   {
      int[] arr1 = {-20, 3, 15, 81, 432};

      // test when the target is in the middle
      int index = binarySearch(arr1,15);
      System.out.println(index);

      // test when the target is the first item in the array
      index = binarySearch(arr1,-20);
      System.out.println(index);

      // test when the target is in the array - last
      index = binarySearch(arr1,432);
      System.out.println(index);

      // test when the target is not in the array
      index = binarySearch(arr1,53);
      System.out.println(index);
   }
}
```

To see this executing using the Java Visualizer click on the following link: [BinarySearch Ex](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=++public+class+SearchTest%0A++%7B%0A+++++%0A+++++/**+%0A++++++*+Find+the+index+of+a+value+in+an+array+of+integers+sorted+in+ascending+order.%0A++++++*+%40param+elements+an+array+containing+the+items+to+be+searched.+Precondition%3A+items+in+elements+are+sorted+in+ascending+order.%0A++++++*+%40param+target+the+item+to+be+found+in+elements.%0A++++++*+%40return+an+index+of+target+in+elements+if+target+found%3B%0A++++++*+-1+other+wise.%0A++++++*/%0A+++++public+static+int+binarySearch(int%5B%5D+elements,+int+target)+%7B%0A++++++++int+left+%3D+0%3B%0A++++++++int+right+%3D+elements.length+-+1%3B%0A++++++++while+(left+%3C%3D+right)+%0A++++++++%7B%0A+++++++++++int+middle+%3D+(left+%2B+right)+/+2%3B+%0A+++++++++++if+(target+%3C+elements%5Bmiddle%5D)%0A+++++++++++%7B%0A++++++++++++++right+%3D+middle+-+1%3B%0A+++++++++++%7D%0A+++++++++++else+if+(target+%3E+elements%5Bmiddle%5D)+%0A+++++++++++%7B%0A++++++++++++++left+%3D+middle+%2B+1%3B+%0A+++++++++++%7D%0A+++++++++++else+%7B%0A++++++++++++++return+middle%3B+%0A+++++++++++%7D%0A+++++++++%7D%0A+++++++++return+-1%3B%0A++++++%7D%0A++++++%0A++++++public+static+void+main(String%5B%5D+args)%0A++++++%7B%0A+++++++++int%5B%5D+arr1+%3D+%7B-20,+3,+15,+81,+432%7D%3B%0A++++++++%0A+++++++++//+test+when+the+target+is+in+the+array%0A+++++++++int+index+%3D+binarySearch(arr1,-20)%3B%0A+++++++++System.out.println(index)%3B%0A++++++++%0A+++++++++//+test+when+the+target+is+not+in+the+array%0A+++++++++index+%3D+binarySearch(arr1,53)%3B%0A+++++++++System.out.println(index)%3B%0A+++++++%7D%0A++%7D%0A&mode=display&curInstr=0)

You can also use binary search with a string array.  But, when you look for a string be sure to use `compareTo()` method rather than `<` or `>` which can only be used with primitive types.  Remember how the String method compareTo() works:

   -  **int compareTo(String other)** returns a negative value if the current string is less than the `other` string, 0 if they have the same characters in the same order, and a positive value if the current string is greater than the `other` string.

**▶ ActiveCode `binSearchStrings`**（課文內練習）

Demonstration of binary search with strings using compareTo.
```java
public class BinSearchStrings
{
   public static int binarySearch(String[] elements, String target) {
      int left = 0;
      int right = elements.length - 1;
      while (left <= right)
      {
         int middle = (left + right) / 2;
         if (target.compareTo(elements[middle]) < 0)
         {
            right = middle - 1;
         }
         else if (target.compareTo(elements[middle]) > 0)
         {
            left = middle + 1;
         }
         else {
            return middle;
         }
       }
       return -1;
   }

   public static void main(String[] args)
   {
      String[] arr1 = {"apple","banana","cherry","kiwi","melon"};

      // test when the target is in the middle
      int index = binarySearch(arr1,"cherry");
      System.out.println(index);

      // test when the target is the first item in the array
      index = binarySearch(arr1,"apple");
      System.out.println(index);

      // test when the target is in the array - last
      index = binarySearch(arr1,"melon");
      System.out.println(index);

      // test when the target is not in the array
      index = binarySearch(arr1,"pear");
      System.out.println(index);
   }
}
```

### Runtimes

How do we choose between two algorithms that solve the same problem? They usually have different characteristics and **runtimes** which measures how fast they run. For the searching problem, it depends on your data.

Binary search is much faster than linear search, especially on large data sets, but it can only be used on sorted data. Often with runtimes, computer scientist think about the **worst case behavior**. With searching, the worst case is usually if you cannot find the item. With linear search, you would have to go through the whole array before realizing that it is not there, but binary search is much faster even in this case because it eliminates half the data set in each step. We can measure an informal runtime by just counting the number of steps.

Here is a table that compares the worst case runtime of each search algorithm given an array of n elements. The runtime here is measured as the number of times the loop runs in each algorithm or the number of elements we need to check in the worst case when we don't find the item we are looking for. Notice that with linear search, the worst case runtime is the size of the array n, because it has to look through the whole array. For the binary search runtime, we can calculate the number of times you can divide n in half until you get to 1. So, for example 8 elements can be divided in half to narrow down to 4 elements, which can be further divided in half to narrow down to 2 elements, which can be further divided in half to get down to 1 element, and then if that is wrong, to 0 elements, so that is 4 divisions or guesses to get the answer (8->4->2->1->0). In the table below, every time we double the size of N, we need at most one more guess or comparison with binary search. It's much faster than linear search!

==== ============== ==============
N    Linear Search  Binary Search
==== ============== ==============
2    2 comparisons  2 comparisons
---- -------------- --------------
4    4              3
---- -------------- --------------
8    8              4
---- -------------- --------------
16   16             5
---- -------------- --------------
100  100            7
==== ============== ==============

Runtimes can be described with mathematical functions. For an array of size n, linear search runtime is a linear function, and binary search runtime is a function of log base 2 of n (or log n + 1 comparisons). This is called the big-O runtime function in computer science, for example O(log n) vs. O(n). You can compare the growth of functions like n and log\ :sub:`2`\ n as n, the data size, grows and see that binary search runs much faster for any n.  You don't need to know the log n runtime growth function for the AP exam, but you should be able to calculate how many steps binary search takes for a given n by counting how many times you can divide it in half. Or you can start at 1 and keep a count of how many times you can double it with the powers of two (1, 2, 4, 8, 16, 32, 64, 128, 512, 1024, etc.) until you reach a number that is slightly above n.

 **Check Your Understanding**

**❓ 選擇題 `qbs_1`**

Which will cause the *shortest* execution of a binary search looking for a value in an array of integers?

- 　 (a) The value is the first one in the array  — *This would be true for sequential search, not binary.*
- ✔ (b) The value is in the middle of the array  — *If the value is in the middle of the array the binary search will return after one iteration of the loop.*
- 　 (c) The value is the last one in the array  — *How would that be the shortest in a binary search?*
- 　 (d) The value isn't in the array  — *This is true for the longest execution time, but we are looking for the shortest.*

**❓ 選擇題 `qbs_2`**

Which of the following conditions must be true in order to search for a value using binary search?

```java
I. The values in the array must be integers.
II. The values in the array must be in sorted order.
III. The array must not contain duplicate values.
```

- 　 (a) I only  — *You can use a binary search on any type of data that can be compared, but the data must be in order.*
- 　 (b) I and II  — *You can use a binary search on any type of data that can be compared.*
- ✔ (c) II only  — *The only requirement for using a Binary Search is that the values must be ordered.*
- 　 (d) II and III  — *The array can contain duplicate values.*

**❓ 選擇題 `qbs_3`**

How many times would the loop in the binary search run for an array  int[] arr = {2, 10, 23, 31, 55, 86} with binarySearch(arr,55)?

- ✔ (a) 2  — *It will first compare with the value at index 2 and then index 4 and then return 4.*
- 　 (b) 1  — *This would be true if we were looking for 23.*
- 　 (c) 3  — *This would be true if we were looking for 31.*

**❓ 選擇題 `qbs_4`**

If you had an ordered array of size 500, what is the maximum number of iterations required to find an element with binary search?

- 　 (a) approximately 15 times  — *How many times can you divide 500 in half?*
- ✔ (b) approximately 9 times  — *You can divide 500 in half, 9 times, or you can observe that 2^9 = 512 which is slightly bigger than 500. *
- 　 (c) 500 times  — *How many times can you divide 500 in half?*
- 　 (d) 2 times  — *How many times can you divide 500 in half?*

###  Programming Challenge : Search Runtimes

Let's go back to the spell checker that we programmed in Unit 6. Remember that it used linear search to find a word in the dictionary. The dictionary file was actually in alphabetical order though, so we could have used a much faster binary search.

Here is a version of the spellchecker on repl.it that uses an ArrayList for the dictionary and a linear search method. Notice that get(i) is used instead of [] to get an element in the ArrayList dictionary at index i. The search also prints out the index where it found the word. This is an informal runtime that tells us how many words it had to check.  Run the code in the window below or on repl.it with the following test cases and record the runtime for each word in this Google doc (do File/Make a Copy) also seen below to record your answers.

Now, login to repl and start changing the code to save the repl.it  as your own project. The SpellChecker.java file also has a binarySpellCheck(word) method defined, but it does not print out the number of words checked. Looking at the linearSpellCheck(word) method as a guide, add in a counter variable, and increment it in the binary search loop after finding the middle of the list, and print it out before returning true or false. Change the Main.java code to call the binarySpellCheck method instead of the linearSpellCheck method, and try all the same test case words again. Record the runtimes for binary search and compare with the linear search times. What do you notice? Which one was faster in general? Were there some cases where each was faster? How fast were they with misspelled words? Record your answers in the window below.

**✏️ 簡答題 `challenge7-5-binary-search`**
After you complete your code on repl, paste in a link (click on share) here. Also, write in your comparison of the linear vs. binary search runtimes based on your test cases. Were there any cases where one was faster than the other? How did each perform in the worst case when a word is misspelled?

### Summary

- There are standard algorithms for searching.

- Sequential/linear search algorithms check each element in order until the desired value is found or all elements in the array or ArrayList have been checked.

- The binary search algorithm starts at the middle of a sorted array or ArrayList and eliminates half of the array or ArrayList in each iteration until the desired value is found or all elements have been eliminated.

- Data must be in sorted order to use the binary search algorithm. This algorithm will be covered more in Unit 10.

- Informal run-time comparisons of program code segments can be made using statement execution counts.

---

<!-- source: Unit8-ArrayList/topic-8-6-sorting.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/topic-8-6-sorting.html)

## Sorting Algorithms

There are many sorting algorithms to put an array or ArrayList elements in alphabetic or numerical order.
We will show these algorithms below for arrays.
Three basic sorting algorithms are:

* Selection Sort - Select the smallest item from the current location on to the end of the array and swap it with the value at the current position.  Do this from index 0 to the array length - 2.  You don't have to process the last element in the array, it will already be sorted when you compare the prior element to the last element.
* Insertion Sort - Insert the next unsorted element in the already sorted part of the array by moving larger values to the right.  Start at index 1 and loop through the entire array.
* Merge sort - Break the elements into two parts and recursively sort each part.  An array of one item is sorted (base case).  Then merge the two sorted arrays into one. MergeSort will be covered in Unit 10.

### Selection Sort

The selection sort that you need to know for the exam starts at index 0 and looks through the entire array keeping track of the the index of the smallest value in the array and then swaps the value at the smallest index with the value at index 0.  Then it does the same thing for index 1, then 2, and so on until it reaches the length of the array minus one.  At this point the array is sorted in ascending order.

Here is a folk dance video that shows the selection sort process.

▶ 影片：https://www.youtube.com/watch?v=Ns4TPTC8whw

And a short video that describes how selection sort works.

▶ 影片：https://www.youtube.com/watch?v=g-PGLbMth_g

To identify a selection sort look for the following:

* a nested for loop with the outer loop starting at 0 and ending when the index reaches length - 1 (see line 7 below)
* the index of the smallest value should start at the outer loop index (see line 9 below)
* the inner loop should start at the outer loop index + 1 and loop through the whole array (see line 10 below)

* if the value in the array at the index of the inner loop is less than the value at the smallest index then set the smallest index to the index of the inner loop (see lines 12 - 15)
* swap the value at the outer loop index and the smallest value (the one at the smallest value index) (see lines 17-19)

**▶ ActiveCode `selSort`**（課文內練習）

Demonstration of selection sort.
```java
import java.util.Arrays;

public class SortTest
{
   public static void selectionSort(int[] elements)
   {
      for (int j = 0; j < elements.length - 1; j++)
      {
         int minIndex = j;
         for (int k = j + 1; k < elements.length; k++)
         {
            if (elements[k] < elements[minIndex])
            {
               minIndex = k;
            }
         }
         int temp = elements[j];
         elements[j] = elements[minIndex];
         elements[minIndex] = temp;
       }
   }

   public static void main(String[] args)
   {
      int[] arr1 = {3, 86, -20, 14, 40};
      System.out.println(Arrays.toString(arr1));
      selectionSort(arr1);
      System.out.println(Arrays.toString(arr1));
   }
}
```

To see this executing using the Java Visualizer click on the following [SelectionSort](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=+import+java.util.Arrays%3B%0A+%0A+public+class+SortTest%0A++%7B%0A+++++public+static+void+selectionSort(int%5B%5D+elements)+%0A+++++%7B%0A++++++++for+(int+j+%3D+0%3B+j+%3C+elements.length+-+1%3B+j%2B%2B)+%0A++++++++%7B%0A+++++++++++int+minIndex+%3D+j%3B%0A+++++++++++for+(int+k+%3D+j+%2B+1%3B+k+%3C+elements.length%3B+k%2B%2B)+%0A+++++++++++%7B%0A++++++++++++++if+(elements%5Bk%5D+%3C+elements%5BminIndex%5D)+%0A++++++++++++++%7B%0A+++++++++++++++++minIndex+%3D+k%3B+%0A++++++++++++++%7D%0A+++++++++++%7D%0A+++++++++++int+temp+%3D+elements%5Bj%5D%3B+%0A+++++++++++elements%5Bj%5D+%3D+elements%5BminIndex%5D%3B+%0A+++++++++++elements%5BminIndex%5D+%3D+temp%3B%0A+++++++++%7D%0A+++++%7D%0A++++++%0A+++++public+static+void+main(String%5B%5D+args)%0A+++++%7B%0A++++++++int%5B%5D+arr1+%3D+%7B3,+86,+-20,+14,+40%7D%3B%0A++++++++System.out.println(Arrays.toString(arr1))%3B%0A++++++++selectionSort(arr1)%3B%0A++++++++System.out.println(Arrays.toString(arr1))%3B%0A+++++%7D%0A++%7D&mode=display&curInstr=0)

 **Check Your Understanding**

**❓ 選擇題 `qsel_1`**

Under what condition will a selection sort execute faster?

- 　 (a) If the data is already sorted in ascending order  — *How would this be faster?  Look at the code.*
- 　 (b) If the data is already sorted in descending order  — *How would this be faster?  Look at the code.*
- ✔ (c) It will always take the same amount of time to execute  — *A selection sort always does the same number of comparisons and always takes the same time to execute regardless of the order of the data.*

**❓ 選擇題 `qsel_2`**

This method should sort the numbers in the passed array into ascending order. But, it does not work. Which of the following lines is wrong?

```java
public static void selectionSort(int[] elements)
{
  for (int j = 0; j < elements.length − 1; j++)      // line 1
  {
     int minIndex = j;                               // line 2
     for (int k = 0; k < elements.length; k++)       // line 3
     {
        if (elements[k] < elements[minIndex])        // line 4
        {
           minIndex = k;                             // line 5
        }
     }
     int temp = elements[j];
     elements[j] = elements[minIndex];
     elements[minIndex] = temp;
   }
}
```

- 　 (a) line 1  — *The outer loop starts at 0 and ends when it reaches the length - 1.*
- 　 (b) line 2  — *The min index should be set to the outer loop index before the start of the inner loop.*
- ✔ (c) line 3  — *The inner loop should start at the outer loop index + 1.*
- 　 (d) line 4  — *You should compare the element at the inner loop index to the element at the min index to see if it is smaller.*
- 　 (e) line 5  — *You should save the new min index as the inner loop index.*

You can step through the code above by clicking on the following [Ex-12-4-2](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=import+java.util.Arrays%3B%0A%0Apublic+class+SortTest2%0A%7B%0A+++%0A+++public+static+void+selectionSort(int%5B%5D+elements)%0A+++%7B%0A++++++for+(int+j+%3D+0%3B+j+%3C+elements.length+-+1%3B+j%2B%2B)++++++//+line+1%0A++++++%7B%0A+++++++++int+minIndex+%3D+j%3B+++++++++++++++++++++++++++++++//+line+2%0A+++++++++for+(int+k+%3D+0%3B+k+%3C+elements.length%3B+k%2B%2B)+++++++//+line+3%0A+++++++++%7B%0A++++++++++++if+(elements%5Bk%5D+%3C+elements%5BminIndex%5D)++++++++//+line+4%0A++++++++++++%7B%0A+++++++++++++++minIndex+%3D+k%3B+++++++++++++++++++++++++++++//+line+5%0A++++++++++++%7D%0A+++++++++%7D%0A+++++++++int+temp+%3D+elements%5Bj%5D%3B%0A+++++++++elements%5Bj%5D+%3D+elements%5BminIndex%5D%3B%0A+++++++++elements%5BminIndex%5D+%3D+temp%3B%0A++++++%7D%0A+++%7D%0A+++%0A+++public+static+void+main(String%5B%5D+args)%0A+++%7B%0A++++++int%5B%5D+arr1+%3D+%7B3,+86,+-20,+14,+40%7D%3B%0A++++++System.out.println(Arrays.toString(arr1))%3B%0A++++++selectionSort(arr1)%3B%0A++++++System.out.println(Arrays.toString(arr1))%3B%0A+++%7D%0A++++++%0A%7D&mode=display&curInstr=0).

### Insertion Sort

The insertion sort that you need to know for the exam starts at index 1 and inserts the value at index 1 into its correct place in the already sorted part (the part to the left of the current index). It moves any value larger than the value stored in temp to the right until it either finds the appropriate place to put temp or gets to the front of the array.

Here is a folk dance video that shows the insertion sort process.

▶ 影片：https://www.youtube.com/watch?v=ROalU379l3U

And a short video that describes how insertion sort works.

▶ 影片：https://www.youtube.com/watch?v=JU767SDMDvA

To identify an insertion sort look for the following:

* an outer for loop that starts at 1 and loops through the entire array (see line 7)
* storing the element value at the outer loop index in temp (see line 9)
* setting the possible index to the outer loop index (see line 10)
* an inner while loop that loops while the possible index is greater than 0 and the value in temp is less than the value at the possible index minus one (see line 11)
* set the value at the possible index to the one to the left of it (the one at possible index minus one) (see line 13)
* decrement the possible index (subtract one from it) (see line 14)
* when the while loop ends set the value at the possible index to temp (see line 16)

**▶ ActiveCode `insertionSort`**（課文內練習）

Demonstration of insertion sort.
```java
import java.util.Arrays;

public class SortTest
{
   public static void insertionSort(int[] elements)
   {
      for (int j = 1; j < elements.length; j++)
      {
         int temp = elements[j];
         int possibleIndex = j;
         while (possibleIndex > 0 && temp < elements[possibleIndex - 1])
         {
            elements[possibleIndex] = elements[possibleIndex - 1];
            possibleIndex--;
         }
         elements[possibleIndex] = temp;
      }
  }

   public static void main(String[] args)
   {
      int[] arr1 = {3, 86, -20, 14, 40};
      System.out.println(Arrays.toString(arr1));
      insertionSort(arr1);
      System.out.println(Arrays.toString(arr1));
   }
}
```

To see this executing using the Java Visualizer click on the following [Insertion-Sort](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=++import+java.util.Arrays%3B%0A++%0A++public+class+SortTest%0A++%7B%0A+++++public+static+void+insertionSort(int%5B%5D+elements)+%0A+++++%7B%0A++++++++for+(int+j+%3D+1%3B+j+%3C+elements.length%3B+j%2B%2B)+%0A++++++++%7B%0A+++++++++++int+temp+%3D+elements%5Bj%5D%3B%0A+++++++++++int+possibleIndex+%3D+j%3B%0A+++++++++++while+(possibleIndex+%3E+0+%26%26+temp+%3C+elements%5BpossibleIndex+-+1%5D)+%0A+++++++++++%7B%0A++++++++++++++elements%5BpossibleIndex%5D+%3D+elements%5BpossibleIndex+-+1%5D%3B%0A++++++++++++++possibleIndex--%3B+%0A+++++++++++%7D%0A+++++++++++elements%5BpossibleIndex%5D+%3D+temp%3B%0A++++++++%7D%0A++++%7D%0A++++++%0A+++++public+static+void+main(String%5B%5D+args)%0A+++++%7B%0A++++++++int%5B%5D+arr1+%3D+%7B3,+86,+-20,+14,+40%7D%3B%0A++++++++System.out.println(Arrays.toString(arr1))%3B%0A++++++++insertionSort(arr1)%3B%0A++++++++System.out.println(Arrays.toString(arr1))%3B%0A+++++%7D%0A++%7D&mode=display&curInstr=0)

 **Check Your Understanding**

**❓ 選擇題 `qins_1`**

Under what condition will an insertion sort execute faster?

- ✔ (a) If the data is already sorted in ascending order  — *If the data is already sorted in the correct order you don't need to move any values.*
- 　 (b) If the data is already sorted in descending order  — *This would actually result in the longest execution.*
- 　 (c) It will always take the same amount of time to execute  — *This would be true if it was a selection sort.*

**❓ 選擇題 `qins_2`**

This method should sort the numbers in the passed array into ascending order. But, it does not work. Which of the following lines is wrong?

```java
public static void insertionSort(int[] elements)
{
  for (int j = 1; j < elements.length - 1; j++)                       // line 1
  {
     int temp = elements[j];                                          // line 2
     int possibleIndex = j;                                           // line 3
     while (possibleIndex > 0 && temp < elements[possibleIndex - 1])  // line 4
     {
        elements[possibleIndex] = elements[possibleIndex - 1];        // line 5
        possibleIndex--;
     }
     elements[possibleIndex] = temp;
  }
}
```

- ✔ (a) line 1  — *It should loop through the entire array.*
- 　 (b) line 2  — *The value at the outer loop index should be stored in temp.*
- 　 (c) line 3  — *The possible index should be set to the outer loop index before the inner loop executes.*
- 　 (d) line 4  — *Loop while the possible index is greater than 0 and the temp value is less than the value at the possible index minus one.*
- 　 (e) line 5  — *Move the value at possible index minus one to the possible index (move to the right).*

You can step through the code above by clicking on the following [Visualization](http://cscircles.cemc.uwaterloo.ca/java_visualize/#code=import+java.util.Arrays%3B%0A++%0A++public+class+SortTest%0A++%7B%0A+++++public+static+void+insertionSort(int%5B%5D+elements)+%0A+++++%7B%0A++++++++for+(int+j+%3D+1%3B+j+%3C+elements.length+-+1%3B+j%2B%2B)+++++++++++++++++++++++//+line+1%0A++++++++%7B%0A+++++++++++int+temp+%3D+elements%5Bj%5D%3B++++++++++++++++++++++++++++++++++++++++++//+line+2%0A+++++++++++int+possibleIndex+%3D+j%3B+++++++++++++++++++++++++++++++++++++++++++//+line+3%0A+++++++++++while+(possibleIndex+%3E+0+%26%26+temp+%3C+elements%5BpossibleIndex+-+1%5D)++//+line+4%0A+++++++++++%7B%0A++++++++++++++elements%5BpossibleIndex%5D+%3D+elements%5BpossibleIndex+-+1%5D%3B++++++++//+line+5%0A++++++++++++++possibleIndex--%3B+%0A+++++++++++%7D%0A+++++++++++elements%5BpossibleIndex%5D+%3D+temp%3B%0A++++++++%7D%0A+++++%7D%0A++++++%0A+++++public+static+void+main(String%5B%5D+args)%0A+++++%7B%0A++++++++int%5B%5D+arr1+%3D+%7B3,+86,+-20,+14,+40%7D%3B%0A++++++++System.out.println(Arrays.toString(arr1))%3B%0A++++++++insertionSort(arr1)%3B%0A++++++++System.out.println(Arrays.toString(arr1))%3B%0A+++++%7D%0A++%7D&mode=display&curInstr=0).

###  Programming Challenge : Sort Runtimes

Selection sort and Insertion sort have similar runtimes. They both have nested loops that run through the data of size n approximately n squared times. However, they perform differently on some data.

In the Active code windows for Selection sort and Insertion sort above, add in a counter and increment it inside the inner loop to count the number of iterations. Add in print statements that will print the counter value after the loops. Run the code on the following data and record the runtimes in this Google doc (do File/Make a Copy) also seen below.

**✏️ 簡答題 `challenge7-6-sorting`**
Compare the runtimes of selection and insertion sort on the same data. There should be some data where one performed better than the other. Can you explain why this is? Trace through the code to figure out why. Discuss in pairs or groups.  Using the space provided below, summarize the key discussion points and include a link to your Google document with the table of runtimes.

### Summary

- Selection sort and insertion sort are iterative sorting algorithms that can be used to sort elements in an array or ArrayList.

- Informal run-time comparisons of program code segments can be made using statement execution counts.

---

<!-- source: Unit8-ArrayList/topic-8-7-data-ethics.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/topic-8-7-data-ethics.html)

## Ethics of Data Collection and Data Privacy

Watch the following video1 about the massive amounts of data our smart phones and computers collect about us.

▶ 影片：https://www.youtube.com/watch?v=bqWuioPHhz0

 **Activity**

Try the following activity. If you use GPS location on an Android smartphone for driving directions or games, Google keeps track of your location history and you can see it at https://www.google.com/maps/timeline. You can also turn off location tracking, but it is useful when you want directions and it's free. Do the benefits of apps that provide driving directions outweigh the lack of privacy for you? In what situations would it be beneficial or harmful for the app to track your location?

![](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Figures/googletimeline.png)

As users, we often don't realize how much personal data we are giving away. As computer programmers, we must be aware of the risks to data privacy when our code collects and stores personal data on computer systems. Legally and ethically, we must ask the users for permission to access and store their data. And if there are data breaches where the data is stolen, we must inform the affected users. The laws are slowly catching up to our technology, and many places, like Europe and California, are passing laws to protect data privacy.

Computer use and programs have beneficial and/or harmful impacts on personal security. Software apps for maps and driving directions are very useful, but they have impacts on personal security and privacy if they keep track of your location. This information could be beneficial, for example if you are lost and need to be found, but could be harmful and unsafe if someone unauthorized gains access to your location.

Here are some interesting video resources about data collection and data privacy:

###  Groupwork: Data Privacy

Explore a popular app or web site and its data collecting practices. Explain the risks to privacy
from collecting and storing personal data on computer
systems.  Discuss the ethical and legal problems that may arise and how programmers can try to avoid them. Design a poster describing the data privacy issues for your chosen app or web site  for your class.

### Summary

- When using the computer, personal privacy is at risk. There are risks to privacy from collecting and storing personal data on computer systems. Programmers need to safeguard personal privacy.

- Computer use and the creation of programs have an impact on personal security and data privacy. These impacts can be beneficial and/or harmful.

---

<!-- source: Unit8-ArrayList/topic-8-8-summary.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/topic-8-8-summary.html)

## ArrayList Summary

In this chapter you learned about **ArrayLists** which are dynamic re-sizable arrays.  You learned how to declare and create ArrayLists, add and remove objects from them, set the object at an index, and get the object at an index.

List are like arrays in that you can store many objects of the same type in a list, just as you can in an array.  Lists are different from arrays in that they can grow or shrink as needed. You can also add an element anywhere in a list and remove an element from any index. The first element in a list is at index 0 just like arrays.

Lists also differ from arrays in that you can have an array of any of the primitive types: int, double, or boolean, but you can only put objects in a list.   You can use the wrapper classes `Integer`, `Double`, and `Boolean` to wrap a primitive value in an object so that you can put it in a list. Java will also do this automatically for you if you try to add a primitive value to a list or set a primitive variable to an item of a list.  This is called **autoboxing** and **unboxing**.

### Concept Summary

- **Autoboxing** - Automatically wrapping a primitive type in a wrapper class object.  For instance if you try to add an `int` value to a list, it will automatically be converted to an `Integer` object.
- **Abstract Method** - A method that only has a declaration and no method body (no code inside the method).
- **ArrayList** -  An ArrayList can hold many objects of the same type.  It can grow or shrink as needed.  You can add and remove items at any index.
- **Add** - You can add an object to the end of a list using `listName.add(obj)`.  You can add an object at an index of a list using `add(index,obj)`.  This will first move any objects at that index or higher to the right one position to make room for the new object.
- **Declaration** - To declare an ArrayList use `ArrayList<Type> name`, where `Type` is the class name for the type of objects in the list.  If you leave off the `<Type>` it will default to `Object`.
- **Creation** - To create an ArrayList use `new ArrayList<Type>`, where `Type` is the class name for the type of objects you want to store in the list. There are other classes that implement the `List` interface, but you only need to know the `ArrayList` class for the exam.
- **Get** - To get an object at an index from a list use `listName.get(index)`.
- **Index** - You can access and set values in a list using an index.  The first element in a list called `list1` is at index 0 `list1.get(0)`.  The last element in a list is at the length minus one - `list1[list1.size() - 1]`.
- **Remove** - To remove the object at an index use `ListName.remove(index)`.  This will move all object past that index to the left one index.
- **Set** - To set the value at an index in a list use `listName.set(index,obj)`.
- **Size** - Use `listName.size()` to get the number of objects in the list.
- **Wrapper Class** - Classes used to create objects that hold primitive type values like `Integer` for `int`, `Double` for `double` and `Boolean` for `boolean`.
- **Unboxing** - Automatically converting a wrapper object like an `Integer` into a primitive type such as an `int`.

### Vocabulary Practice

**✏️ 配對題 `ch10_17_match_1`**
Drag the item from the left and drop it on its corresponding answer on the right.  Click the "Check Me" button to see if you are correct.
- The index of the last element ↔ size() - 1
- The number of elements in the list ↔ size()
- The index of the first element ↔ 0
- The index of the second element ↔ 1

**✏️ 配對題 `ch10_17_match_2`**
Drag the description from the left and drop it on the correct code on the right.  Click the "Check Me" button to see if you are correct.
- Declare an integer list named numList ↔ List&lt;Integer&gt; numList = null;
- Declare and create a list of strings named list1 ↔ List&lt;String&gt; list1 = new ArrayList&lt;String&gt;();
- Declare and create a list of integers named list1 ↔ List&lt;Integer&gt; list1 = new ArrayList&lt;Integer&gt;();
- Get the first object in a list named list1 ↔ list1.get(0);
- Get the last object in a list named list1 ↔ list1.get(list1.size() - 1);

For more practice, see this Quizlet.

### Common Mistakes

  -  forgetting that `set` replaces the item at the index
  -  forgetting that `remove` at an index moves all items that were to the right of that index left one index
  -  forgetting that `add` at an index moves everything that was at the index and greater to the right one index
  -  incrementing an index when looping through a list even though you removed an item from the list
  -  using `nameList[0]` instead of `nameList.get(0)`.
  -  using `nameList.length` instead of `nameList.size()` to get the number of elements in a list

---

<!-- source: Unit8-ArrayList/ListParsonsPractice.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/ListParsonsPractice.html)

## Mixed Up Code Practice

Try to solve each of the following. Click the *Check Me* button to check each solution.  You will be told if your solution is too short, has a block in the wrong order, or you are using the wrong block.  Some of the problems have an extra block or two that aren't needed in the correct solution.  Try to solve these on your phone or other mobile device!

**🧩 Mixed Up（Parsons）`ch8ex1muc`**

The following program segment should be a class that adds some Strings of conversational phrases to a List and then prints them out.  But, the blocks have been mixed up and include **one extra block** that is not needed in a correct solution.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
import java.util.List;
import java.util.ArrayList;
// ✗ 干擾方塊：import java.util.List;
public class ListTest {
   public static void main(String[] args) {
       List<String> conversation;
       conversation = new ArrayList<String>();
       conversation.add("hello");
       conversation.add("goodbye");
       conversation.add("how are you");
       conversation.add("see you later");
       for (String element: conversation) {
           System.out.print(element + ", ");
       } //end for loop
   } //end main method
} //end class
```

**🧩 Mixed Up（Parsons）`ch8ex2muc`**

The following program segment should be a method that traverses through an ArrayList of Strings (the parameter) and print out the elements in reverse order -- so  {"cat", "dog", "mouse"} should print "mouse, dog, cat, " as output.  Assume the ArrayList "myList" has been instantiated and filled with Strings.  But, the blocks have been mixed up and include **two extra blocks** that are not needed in a correct solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void printBackwards(ArrayList<String> myList) {
    for (int i = myList.size() - 1; i >= 0; i--) {
// ✗ 干擾方塊：for (int i = myList.size() - 1; i > 0; i--) {
        System.out.print(myList.get(i) + ", ");
// ✗ 干擾方塊：System.out.print(myList[i] + ", ");
    } //end for loop
} //end printBackwards method
```

**🧩 Mixed Up（Parsons）`ch8ex3muc`**

The following program segment should remove all the zeros from an ArrayList of Integers.  Assume the ArrayList "listOfNums" has been instantiated and filled with Integers.  But, the blocks have been mixed up and include **two extra blocks** that are not needed in a correct solution.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
Integer zero = new Integer(0);
int i = 0;
while (i < listOfNums.size()) {
    if (listOfNums.get(i).equals(zero)) {
// ✗ 干擾方塊：if (listOfNums.get(i) == zero) {
        listOfNums.remove(i);
    } //end if
    else {
        i++;
    }
// ✗ 干擾方塊：i++;
} //end while loop
```

**🧩 Mixed Up（Parsons）`ch8ex4muc`**

The following program segment is a method that should return the smallest int given an ArrayList of Integers (the parameter).  But, the blocks have been mixed up and include **one extra block** that is not needed in a correct solution.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int findSmallest(ArrayList<Integer> nums) {
    int smallest = nums.get(0);
// ✗ 干擾方塊：int smallest = nums[0];
    for (int i = 0; i < nums.size(); i++) {
        if (nums.get(i) < smallest) {
            smallest = nums.get(i);
        }
    } //end for loop
    return smallest;
} //end findSmallest method
```

**🧩 Mixed Up（Parsons）`ch8ex5muc`**

The following program segment is a method that should remove all the positive and negative odd values in an ArrayList of Integers (the parameter).  But, the blocks have been mixed up and include **one extra block** that is not needed in a correct solution.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void removeOdd(ArrayList<Integer> nums) {
    int i = 0;
    while (i < nums.size()) {
        if (Math.abs(nums.get(i)) % 2 == 1) {
// ✗ 干擾方塊：if (nums.get(i) % 2 == 1) {
            nums.remove(i);
        } else {
            i++;
        }
    } //end while loop
} //end removeOdd method
```

**🧩 Mixed Up（Parsons）`ch8ex6muc`**

The following method should calculate the average from an ArrayList of Integers (the parameter).  But, the blocks have been mixed up and include **one extra block** that is not needed in a correct solution.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static double average(ArrayList<Integer> nums) {
   double sum = 0;
   for (int i = 0; i < nums.size(); i++) {
// ✗ 干擾方塊：for (int i = 0; i < nums.length; i++) {
       sum += nums.get(i);
   } //end for loop
   return (sum / nums.size());
} //end average method
```

**🧩 Mixed Up（Parsons）`ch8ex7muc`**

The following program segment is a method that should find the largest value given an ArrayList of Integers (the parameter) and move it to the back of the list.  But, the blocks have been mixed up and include **two extra blocks** that are not needed in a correct solution.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void moveLargest(ArrayList<Integer> nums) {
    int largest = 0;
    for (int i = 0; i < nums.size(); i++) {
        if (nums.get(i) > nums.get(largest)) {
// ✗ 干擾方塊：if (nums[i] > nums[largest]) {
            largest = i;
        }
    } //end for loop
    Integer largestVal = nums.remove(largest);
    nums.add(largestVal);
// ✗ 干擾方塊：nums.add(largest);
} //end moveLargest method
```

**🧩 Mixed Up（Parsons）`ch8ex8muc`**

The following method should remove all the Strings that have length 3 or shorter from an ArrayList of Strings (the parameter) -- so {"catch", "dog", "tree", "me"} should return {"catch", "tree"}.  But, the blocks have been mixed up and include **one extra block** that is not needed in a correct solution.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void removeShort(ArrayList<String> words) {
    int i = 0;
    while (i < words.size()) {
        if (words.get(i).length() <= 3) {
// ✗ 干擾方塊：if (words.get(i).length <= 3) {
            words.remove(i);
        } else {
            i++;
        }
    } //end while loop
} //end removeShort method
```

**🧩 Mixed Up（Parsons）`ch8ex9muc`**

The following program segment is a method that should take each String from an ArrayList of Strings (the parameter) and add it again to the list -- so {"cat", "ribbon", "house"} should become {"cat", "cat", "ribbon", "ribbon", "house", "house"}.  But, the blocks have been mixed up and include **two extra blocks** that are not needed in a correct solution.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void doubleList(ArrayList<String> words) {
    int count = 0;
    while (count < words.size()) {
// ✗ 干擾方塊：while (count <= words.size()) {
        String toAdd = words.get(count);
        words.add(count, toAdd);
        count += 2;
// ✗ 干擾方塊：count++;
    } //end while loop
} //end doubleList method
```

**🧩 Mixed Up（Parsons）`ch8ex10muc`**

The following method should remove a specific Integer (specified in parameter) whenever it occurs in a given ArrayList of Integers (the parameter).  But, the blocks have been mixed up and include **three extra blocks** that are not needed in a correct solution.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static void removeElement(ArrayList<Integer> nums,
                                 int toRemove) {
   int i = 0;
   while (i < nums.size()) {
// ✗ 干擾方塊：while (i < nums.length) {
       if (nums.get(i) == toRemove) {
// ✗ 干擾方塊：if (nums.get(i) == nums(toRemove)) {
        nums.remove(i);
       } //end if
       else {
           i++;
       }
// ✗ 干擾方塊：i++;
   } //end while loop
} //end average method
```

---

<!-- source: Unit8-ArrayList/listPractice.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/listPractice.html)

## Code Practice with ArrayLists

**【Tab：Question】**
Fix the following code so that it compiles. The code should instantiate an ArrayList of Strings `names` and fill it with the Strings from the array `friends`. It should then print out `names`.

**▶ ActiveCode `ch8Ex1q`**（Coding Practice）

```java
import java.util.List;
import java.util.Arraylist;

public class Test
{
    public static void main(String[] args)
    {
        List<String> names = new ArrayList<String>();
        String[] friends = {"Sam", "Jessica", "Mark", "Alexis"};
        for (int i = 0; i <= friends.length; i++)
        {
            names.add(friends[i]);
        }
        System.out.println(names);
    }
}
```

**【Tab：Answer】**
In line 2, capitalize the `l` in `Arraylist` so that the proper library is imported.  In line 10, change the terminating condition to `i < friends.length` so that you don't go out of bounds of the array.

**▶ ActiveCode `ch8Ex1a`**（解答）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static void main(String[] args)
    {
        List<String> names = new ArrayList<String>();
        String[] friends = {"Sam", "Jessica", "Mark", "Alexis"};
        for (int i = 0; i < friends.length; i++)
        {
            names.add(friends[i]);
        }
        System.out.println(names);
    }
}
```

Fix the following class so that it will compile and the method `reverse` will return an ArrayList containing Integers in the reversed order of the ArrayList parameter `list`. Hint: for this solution, only one line needs to be added to the for-loop inside of the `reverse` method.

**▶ ActiveCode `ch8Ex2q`**（Coding Practice）

```java
import java.util.list;
import java.util.ArrayList;

public class Test
{
    public static ArrayList<Integer> reverse(ArrayList<Integer> list)
    {
        ArrayList<int> reversed = new ArrayList<int>();
        for (Integer element: list)
        {

        }
        return reversed;
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<Integer> values = new ArrayList<Integer>();
        int[] nums = {1, 5, 7, 9, -2, 3, 2};
        for (int i = 0; i < nums.length; i ++)
        {
            values.add(nums[i]);
        }
        ArrayList<Integer> result = reverse(values);
        System.out.println("Expected Result:\t [2, 3, -2, 9, 7, 5, 1]");
        System.out.println("Your Result:\t\t " + result);
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
In line 1, capitalize the`l` in `list` so that the proper library is imported.  Change line 8 `int` to `Integer` because ArrayLists only store objects and int is a primitive.  Add in line 11 `reversed.add(0, element);` so that each element of the ArrayList `list`, the parameter, is added in front of the previously added element (thereby reversing the order).

Note that there are other equally correct ways to reverse the order of the ArrayList without creating a new Array or by traversing through it backwards.

**▶ ActiveCode `ch8Ex2a`**（解答）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static ArrayList<Integer> reverse(ArrayList<Integer> list)
    {
        ArrayList<Integer> reversed = new ArrayList<Integer>();
        for (Integer element: list)
        {
            reversed.add(0, element);
        }
        return reversed;
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<Integer> values = new ArrayList<Integer>();
        int[] nums = {1, 5, 7, 9, -2, 3, 2};
        for (int i = 0; i < nums.length; i ++)
        {
            values.add(nums[i]);
        }
        ArrayList<Integer> result = reverse(values);
        System.out.println("Expected Result:\t [2, 3, -2, 9, 7, 5, 1]");
        System.out.println("Your Result:\t\t " + result);
    }
}
```

Fix the following method `printEvenIndex` so that it will print out the Integers at even indices of the passed-in ArrayList `list`.

**▶ ActiveCode `ch8Ex3q`**（Coding Practice）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static void printEvenIndex(ArrayList<Integer> list)
    {
        for (int i)
        {
            if (i % 2 == 1)
            {
                System.out.print(list.get(i) + ", ");
            }
        }
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<Integer> values = new ArrayList<Integer>();
        int[] nums = {1, 5, 7, 9, -2, 3, 2};
        for (int i = 0; i < nums.length; i ++)
        {
            values.add(nums[i]);
        }
        System.out.println("Expected Result:\t 1, 7, -2, 2,");
        System.out.print("Your Result:\t\t ");
        printEvenIndex(values);
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
In line 8, the for loop should be written as `for (int i = 0; i < list.size(); i++)` so that the method will traverse through all elements of the ArrayList `list`.  In the line 10 conditional, it should be checking when the index, `i` is even - in other words, checking if it is divisible by 2 with no remainder: `i % 2 == 0`.

**▶ ActiveCode `ch8Ex3a`**（解答）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static void printEvenIndex(ArrayList<Integer> list)
    {
        for (int i = 0; i < list.size(); i++)
        {
            if (i % 2 == 0)
            {
                System.out.print(list.get(i) + ", ");
            }
        }
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<Integer> values = new ArrayList<Integer>();
        int[] nums = {1, 5, 7, 9, -2, 3, 2};
        for (int i = 0; i < nums.length; i ++)
        {
            values.add(nums[i]);
        }
        System.out.println("Expected Result:\t 1, 7, -2, 2,");
        System.out.print("Your Result:\t\t ");
        printEvenIndex(values);
    }
}
```

Fix the following method `printEvenElements` so that it will print out all of the even Integers that are in the passed-in ArrayList `list`.

**▶ ActiveCode `ch8Ex4q`**（Coding Practice）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static void printEvenElements(ArrayList<Integer> list)
    {
        for (int i = 0; i < list.length; i++)
        {
            if (list.get(i) % 2 == 0)
            {
                System.out.print(list.get(i) + ", ");
            }
        }
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<Integer> values = new ArrayList<Integer>();
        int[] nums = {1, 44, 7, 9, -16, 3, 2};
        for (int i = 0; i < nums.length; i ++)
        {
            values.add(nums[i]);
        }
        System.out.println("Expected Result:\t 44, -16, 2,");
        System.out.print("Your Result:\t\t ");
        printEvenElements(values);
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
In line 7, ArrayLists do not have a length property; instead, call the `size()` method to find out how long an ArrayList is.  In line 9, there must be an `(int)` cast to the get() method since `values` holds Integers.

**▶ ActiveCode `ch8Ex4a`**（解答）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static void printEvenElements(ArrayList<Integer> list)
    {
        for (int i = 0; i < list.size(); i++)
        {
            if ((int) list.get(i) % 2 == 0)
            {
                System.out.print(list.get(i) + ", ");
            }
        }
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<Integer> values = new ArrayList<Integer>();
        int[] nums = {1, 44, 7, 9, -16, 3, 2};
        for (int i = 0; i < nums.length; i ++)
        {
            values.add(nums[i]);
        }
        System.out.println("Expected Result:\t 44, -16, 2,");
        System.out.print("Your Result:\t\t ");
        printEvenElements(values);
    }
}
```

Rewrite the following code so that it fills the ArrayList `values` with the elements of the array `nums` using a for-each loop instead of a `for` loop.

**▶ ActiveCode `ch8Ex5q`**（Coding Practice）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static void main(String[] args)
    {
        ArrayList<Integer> values = new ArrayList<Integer>();
        int[] nums = {1, 44, 7, 9, -16, 3};
        for (int i = 0; i < nums.length; i ++)
        {
            values.add(nums[i]);
        }
        System.out.println("Expected Result:\t [1, 44, 7, 9, -16, 3]");
        System.out.println("Your Result:\t\t " + values);
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
In a for-each loop you specify the type of the values in the array, a name for the current value, and then a `:` and then the name of the array.  You then want to `add` each element to the `values` ArrayList.

**▶ ActiveCode `ch8Ex5a`**（解答）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static void main(String[] args)
    {
        ArrayList<Integer> values = new ArrayList<Integer>();
        int[] nums = {1, 44, 7, 9, -16, 3};
        for (int element: nums)
        {
            values.add(element);
        }
        System.out.println("Expected Result:\t [1, 44, 7, 9, -16, 3]");
        System.out.println("Your Result:\t\t " + values);
    }
}
```

Finish the following method `sumNegVal` to return the sum of all of the negative numbers in the ArrayList `list`, the parameter.

**▶ ActiveCode `ch8Ex6q`**（Coding Practice）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static int sumNegValues(ArrayList<Integer> list)
    {
        //code here
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<Integer> values = new ArrayList<Integer>();
        int[] nums = {-2, 34, -11, 9, -6, 3};
        for (int i = 0; i < nums.length; i ++)
        {
            values.add(nums[i]);
        }
        System.out.println("Expected Result:\t -19");
        System.out.print("Your Result:\t\t ");
        System.out.println(sumNegValues(values));
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**

Declare a variable to hold the `sum` and initialize it to zero.  Loop through all the values in the ArrayList.  If the current value is negative (less than 0) then add it to the `sum`.  Return the `sum`.

**▶ ActiveCode `ch8Ex6a`**（解答）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static int sumNegValues(ArrayList<Integer> list)
    {
        int sum = 0;
        for(Integer element: list)
        {
            if (element < 0) {
                sum += element;
            }
        }
        return sum;
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<Integer> values = new ArrayList<Integer>();
        int[] nums = {-2, 34, -11, 9, -6, 3};
        for (int i = 0; i < nums.length; i ++)
        {
            values.add(nums[i]);
        }
        System.out.println("Expected Result:\t -19");
        System.out.print("Your Result:\t\t ");
        System.out.println(sumNegValues(values));
    }
}
```

Finish the following method ''removeLongStrings'' that checks each element of the passed in ArrayList `list` and removes any that are strictly longer than 4 characters.

**▶ ActiveCode `ch8Ex7q`**（Coding Practice）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static void removeLongStrings(ArrayList<String> list)
    {
        //code here
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<String> values = new ArrayList<String>();
        String[] words = {"bathtub", "fish", "computer", "cat", "foo"};
        for (int i = 0; i < words.length; i ++)
        {
            values.add(words[i]);
        }
        removeLongStrings(values);
        System.out.println("Expected Result:\t [fish, cat, foo]");
        System.out.println("Your Result:\t\t " + values);
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Loop through all of the elements of the ArrayList `list`. In each iteration, check if the length of each element is strictly greater `>` than 4; if it is, remove that element.

**▶ ActiveCode `ch8Ex7a`**（解答）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static void removeLongStrings(ArrayList<String> list)
    {
        int count = 0;
        while(count < list.size())
        {
            if (list.get(count).length() > 4)
            {
                list.remove(count);

            }
            count++;
        }
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<String> values = new ArrayList<String>();
        String[] words = {"bathtub", "fish", "computer", "cat", "foo"};
        for (int i = 0; i < words.length; i ++)
        {
            values.add(words[i]);
        }
        removeLongStrings(values);
        System.out.println("Expected Result:\t [fish, cat, foo]");
        System.out.println("Your Result:\t\t " + values);
    }
}
```

Fill in the method `shiftLeftOne` below to shift all of the elements of the passed-in ArrayList `list` left by one. The original first element should be wrapped to the back of the list after the shift. Ex: {1, 2, 3, 4} should turn turn into {2, 3, 4, 1}

**▶ ActiveCode `ch8Ex8q`**（Coding Practice）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static void shiftLeftOne(ArrayList<Integer> list)
    {
        //code here
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<Integer> values = new ArrayList<Integer>();
        int[] nums = {1, 2, 3, 4, 5};
        for (int i = 0; i < nums.length; i ++)
        {
            values.add(nums[i]);
        }
        shiftLeftOne(values);
        System.out.println("Expected Result:\t [2, 3, 4, 5, 1]");
        System.out.println("Your Result:\t\t " + values);
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Remove the first element of `list` and save it to a new variable of type `Integer`. Because of the nature of remove, everything else in the ArrayList will shift left accordingly. The only thing left to do after that is add this value to the back of the ArrayList.

**▶ ActiveCode `ch8Ex8a`**（解答）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static void shiftLeftOne(ArrayList<Integer> list)
    {
        Integer firstVal = list.remove(0);
        list.add(firstVal);
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<Integer> values = new ArrayList<Integer>();
        int[] nums = {1, 2, 3, 4, 5};
        for (int i = 0; i < nums.length; i ++)
        {
            values.add(nums[i]);
        }
        shiftLeftOne(values);
        System.out.println("Expected Result:\t [2, 3, 4, 5, 1]");
        System.out.println("Your Result:\t\t " + values);
    }
}
```

Finish the method `moveSmallest` so that it finds the smallest value in the passed-in ArrayList `list` and moves it to the front of the list.

**▶ ActiveCode `ch8Ex9q`**（Coding Practice）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static void moveSmallest(ArrayList<Integer> list)
    {
        int smallestIndex = 0;
        for ()
        {
            if ()
            {
                smallestIndex = i;
            }
        }
        //move smallest to front
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<Integer> values = new ArrayList<Integer>();
        int[] nums = {3, 11, 54, 7, 1, 22};
        for (int i = 0; i < nums.length; i ++)
        {
            values.add(nums[i]);
        }
        moveSmallest(values);
        System.out.println("Expected Result:\t [1, 3, 11, 54, 7, 22]");
        System.out.println("Your Result:\t\t " + values);
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Fill-in the for loop so that it will traverse through the entire ArrayList. The conditional should check if the current element at index `i` is less than the element at `smallestIndex`. After the for-loop has completed, the method must remove the value at `smallestIndex` and save it to a variable, and then add it to the front of the ArrayList

**▶ ActiveCode `ch8Ex9a`**（解答）

```java
import java.util.List;
import java.util.ArrayList;

public class Test
{
    public static void moveSmallest(ArrayList<Integer> list)
    {
        int smallestIndex = 0;
        for (int i = 0; i < list.size(); i++)
        {
            if (list.get(i) < list.get(smallestIndex))
            {
                smallestIndex = i;
            }
        }
        Integer smallest = list.remove(smallestIndex);
        list.add(0, smallest);
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<Integer> values = new ArrayList<Integer>();
        int[] nums = {3, 11, 54, 7, 1, 22};
        for (int i = 0; i < nums.length; i ++)
        {
            values.add(nums[i]);
        }
        moveSmallest(values);
        System.out.println("Expected Result:\t [1, 3, 11, 54, 7, 22]");
        System.out.println("Your Result:\t\t " + values);
    }
}
```

Finish the method `findLongest` to find and return the longest String in the ArrayList of Strings `list`.

**▶ ActiveCode `ch8Ex10q`**（Coding Practice）

```java
import java.util.List;
import java.util.ArrayList;

public class Test1 {
    public static String findLongest(ArrayList<String> list)
    {
        //code here
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<String> values = new ArrayList<String>();
        String[] words = {"singapore", "cattle", "metropolitan", "turnstile"};
        for (int i = 0; i < words.length; i ++)
        {
            values.add(words[i]);
        }
        System.out.println("Expected Result:\t metropolitan");
        System.out.print("Your Result:\t\t ");
        System.out.println(findLongest(values));
    }
}
```

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Declare a variable to hold the `longest` String. Initialize it to the empty string `""`.  Loop through all the values in the ArrayList and compare its length to the length of `longest`. Return `longest`.

**▶ ActiveCode `ch8Ex10a`**（解答）

```java
import java.util.List;
import java.util.ArrayList;
public class Test2 {
    public static String findLongest(ArrayList<String> list)
    {
        String longest = "";
        for (String element: list)
        {
            if (element.length() > longest.length())
            {
                longest = element;
            }
        }
        return longest;
    }

    public static void main(String[] args)
    {
        //instantiate ArrayList and fill with Integers
        ArrayList<String> values = new ArrayList<String>();
        String[] words = {"singapore", "cattle", "metropolitan", "turnstile"};
        for (int i = 0; i < words.length; i ++)
        {
            values.add(words[i]);
        }
        System.out.println("Expected Result:\t metropolitan");
        System.out.print("Your Result:\t\t ");
        System.out.println(findLongest(values));
    }
}
```

---

<!-- source: Unit8-ArrayList/Exercises.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/Exercises.html)

## Multiple-Choice Exercises

### Easier Multiple Choice Questions

**❓ 選擇題 `qale_1`**

Which index is the last element in a list called `nums` at?

- 　 (a) nums.length  — *You can't use length on lists and the last index is one less than the size.*
- 　 (b) nums.length - 1  — *You can't use length on lists, use size instead.*
- 　 (c) nums.size()  — *Since the first element in a list is at index 0 the last element is at the size minus 1.*
- ✔ (d) nums.size() - 1  — *The last element is at the size of the list minus 1.*

**❓ 選擇題 `qale_2`**

Which of the following is a reason to use an array instead of an ArrayList?

- 　 (a) An array has faster access to its elements than a list does.  — *Since an ArrayList is implemented by an array, it has the same access time.*
- 　 (b) An array knows it length, but a list doesn't know its length.  — *Lists do know their length, but they don't make it public.*
- ✔ (c) An ArrayList can allocate more space than it needs.  — *Every time an ArrayList fills up a new array is created that is twice as big.  This can lead to extra space that is wasted.*

**❓ 選擇題 `qale_3`**

Which of the following is a reason to use an ArrayList instead of an array?

- ✔ (a) An ArrayList can grow or shrink as needed, while an array is always the same size.  — *This is the main advantage to an ArrayList.*
- 　 (b) You can use a for-each loop on an ArrayList, but not in an array.  — *You can use a for-each loop on either an ArrayList or array.*
- 　 (c) You can store objects in an ArrayList, but not in an array.  — *Arrays can also store objects of the same type.*

**❓ 選擇題 `qale_4`**

Which of the following is the correct way to get the first value in a list called `nums`?

- 　 (a) nums[0]  — *This is how you get the first value in an array, but not in a list.*
- 　 (b) nums[1]  — *This is how you get the second value in an array.  Remember that this is a list and that the first item in an array is at index 0.*
- 　 (c) nums.first()  — *The `List`  doesn't have a `first` method.*
- ✔ (d) nums.get(0)  — *Use the `get` method to get a value from a list and the first element in a list is at index 0.*
- 　 (e) nums.get(1)  — *This would return the second element in a list.  Remember that the first element in a list or array is at index 0.*

**❓ 選擇題 `qale_5`**

Which of the following is the correct way to set the second value in a list called `nums` to 5?

- 　 (a) nums[1] = 5;  — *This is how you set the second value in an array, but not in a list.*
- 　 (b) nums[2] = 5;  — *This is how you set the third value in an array, but not in a list.*
- 　 (c) nums.set(5, 1);  — *This would the value at index 5 to 1.*
- ✔ (d) nums.set(1, 5);  — *This sets the second value in the list to 5.*
- 　 (e) nums.set(2, 5);  — *This would set the third value in the list to 5.  Remember that the first value is at index 0.*

**❓ 選擇題 `qale_6`**

Which of the following is the correct way to remove the value 3 from the list `nums = [5, 3, 2, 1]`?

- 　 (a) nums.remove(3);  — *This would remove the value at index 3 which is 1.*
- 　 (b) nums.remove(0);  — *This would remove the value at index 0 which is 5. *
- ✔ (c) nums.remove(1);  — *This would remove the value at index 1 which is 3.*
- 　 (d) nums.remove(2);  — *This would remove the value at index 2 which is 2.*

**❓ 選擇題 `qale_7`**

Which of the following is the correct way to add 2 between the 1 and 3 in the following list `nums = [1, 3, 4]`?

- 　 (a) nums.add(2, 0);  — *This would add 0 at index 2.  Remember that the method is `add(index, obj)`.*
- 　 (b) nums.add(2, 1);  — *This would add 1 at index 2.  Remember that the method is `add(index, obj)`*
- 　 (c) nums.add(0, 2);  — *This would add 2 at index 0 which would result in `[2, 1, 3, 4]`*
- ✔ (d) nums.add(1, 2);  — *This would add 2 at index 1 which would result in `[1, 2, 3, 4]`*
- 　 (e) nums.add(2, 2);  — *This would add 2 at index 2 which would result in `[1, 3, 2, 4]`*

**❓ 選擇題 `qale_9`**

What will print when the following code executes?

```java
List<Integer> list1 = new ArrayList<Integer>();
list1.add(new Integer(1));
list1.add(new Integer(2));
list1.add(new Integer(3));
list1.remove(1);
System.out.println(list1);
```

- 　 (a) [2, 3]  — *This would be true if it was `remove(0)`*
- 　 (b) [1, 2, 3]  — *The `remove` will remove a value from the list, so this can't be correct.*
- 　 (c) [1, 2]  — *This would be true if it was `remove(2)`*
- ✔ (d) [1, 3]  — *This removes the value at index 1 which is 2.*

**❓ 選擇題 `qale_10`**

What will print when the following code executes?

```java
List<String> list1 = new ArrayList<String>();
list1.add("Anaya");
list1.add("Layla");
list1.add("Sharrie");
list1.set(0, "Destini");
list1.add(0, "Sarah");
System.out.println(list1);
```

- ✔ (a) ["Sarah", "Destini", "Layla", "Sharrie"]  — *The list is first ["Anaya", "Layla", "Sharrie"] and then ["Destini, "Layla", "Sharrie"] and finally ["Sarah", "Destini, "Layla", "Sharrie"]*
- 　 (b) ["Sarah", "Destini", "Anaya", "Layla", "Sharrie"]  — *The set replaces the value at index 0.*
- 　 (c) ["Sarah", "Layla", "Sharrie"]  — *This would be true if the second add was a set.*
- 　 (d) ["Destini", "Layla", "Sharrie", "Sarah"]  — *This would be true if the last add didn't have an index of 0.*

### Easier Search/Sort Multiple Choice Questions

**❓ 選擇題 `qsearchse_1`**

What would the following code return from mystery([90, -30, 50], 50)?

```java
 public static int mystery(int[] elements, int target)
 {
   for (int j = 0; j < elements.length; j++)
   {
      if (elements[j] == target)
      {
         return j;
      }
  }
  return -1;
}
```

- 　 (a) -1  — *This value is returned if the target is not in the list since this is a sequential search.*
- 　 (b) 0  — *This would be true if the target was 90 since this is a sequential search.*
- 　 (c) 1  — *This would be true if the target was -30 since this is a sequential search.*
- ✔ (d) 2  — *This is a sequential search that returns the index where the target appears in the elements list*
- 　 (e) 50  — *A sequential search returns the index, not the value.  What is the index of the 50?*

**❓ 選擇題 `qsearchse_2`**

What would the following code return from mystery([90, -30, 50], -20)?

```java
 public static int mystery(int[] elements, int target)
 {
   for (int j = 0; j < elements.length; j++)
   {
      if (elements[j] == target)
      {
         return j;
      }
  }
  return -1;
}
```

- ✔ (a) -1  — *A sequential search returns -1 if the target value is not found in the list.*
- 　 (b) 0  — *This would be true if the target was 90 since this is a sequential search.*
- 　 (c) 1  — *This would be true if the target was -30 since this is a sequential search.*
- 　 (d) 2  — *This would be true if the target was*
- 　 (e) -20  — *A sequential search returns negative one when the value isn't found in the list.*

**❓ 選擇題 `qsearchse_3`**

Consider the `binarySearch` method below.  How many times would the while loop execute if you first do int[] arr = {2, 10, 23, 31, 55, 86} and then call  binarySearch(arr,2)?

```java
public static int binarySearch(int[] elements, int target) {
   int left = 0;
   int right = elements.length - 1;
   while (left <= right)
   {
      int middle = (left + right) / 2;
      if (target < elements[middle])
      {
         right = middle - 1;
      }
      else if (target > elements[middle])
      {
         left = middle + 1;
      }
      else {
         return middle;
      }
    }
    return -1;
}
```

- 　 (a) 1  — *This would be true if we were looking for 23.*
- ✔ (b) 2  — *It first compares 23 at index 2 (5 / 2 is 2) to 2.  The second time it compares the 2 at index 0 (1 / 2 = 0) to 2 and returns 0.*
- 　 (c) 3  — *This would be true if we were looking for 10.*

**❓ 選擇題 `qsearchse_4`**

Which sort contains a recursive call?

- 　 (a) selection sort  — *A selection sort has nested for loops.*
- 　 (b) insertion sort  — *An insertion sort has a while loop inside a for loop.*
- ✔ (c) merge sort  — *A merge sort has a recursive call to mergeSortHelper in mergeSortHelper.*

**❓ 選擇題 `qsearchse_5`**

Under what condition will an ascending insertion sort execute the slowest?

- 　 (a) If the data is already sorted in ascending order  — *If the data is already sorted in the correct order you don't need to move any values.*
- ✔ (b) If the data is already sorted in descending order  — *All values will have to be moved multiple times since the data was sorted into descending order.*
- 　 (c) It will always take the same amount of time to execute  — *This would be true if it was a selection sort.*

### Medium Multiple Choice Questions

**❓ 選擇題 `qalm_1`**

What is printed as a result of executing the following code segment?

```java
List<Integer> list1 = new ArrayList<Integer>();
list1.add(new Integer(1));
list1.add(new Integer(2));
list1.add(new Integer(3));
list1.set(2, new Integer(4));
list1.add(2, new Integer(5));
list1.add(new Integer(6));
System.out.println(list1);
```

- 　 (a) [1, 2, 3, 4, 5]  — *The set replaces the 3 at index 2 with the 4 so this can't be right.*
- 　 (b) [1, 2, 4, 5, 6]  — *The add with an index of 2 and a value of 5 adds the 5 at index 2 not 3.  Remember that the first index is 0. *
- ✔ (c) [1, 2, 5, 4, 6]  — *The add method that takes just an object as a parameter adds that object to the end of the list.  The set replaces the value at that index with the new value.  The add with parameters of an index and an object puts the passed object at that index and moves any existing values by one index to the right (increments the index).  *
- 　 (d) [1, 5, 2, 4, 6]  — *The add with an index of 2 and a value of 5 adds the 5 at index 2 not 1.  Remember that the first index is 0.   *

**❓ 選擇題 `qalm_2`**

Given the following code and assume that `nums` initially contains [0, 0, 4, 2, 5, 0, 3], what will `nums` contain as a result of executing numQuest?

```java
private List<Integer> nums;

// precondition: nums.size() > 0;
// nums contains Integer objects
public void numQuest()
{
  int k = 0;
  Integer zero = new Integer(0);
  while (k < nums.size())
  {
   if (nums.get(k).equals(zero))
     nums.remove(k);
   else
      k++;
  }
}
```

- 　 (a) [0, 4, 2, 5, 3]     — *This code will loop through the array list and if the current value at the current index (k) is 0 it will remove it.  When you remove a value from an array list it moves all values to the right of that one to the the left. It only increments the index when it doesn't find a zero so it work work correctly.*
- 　 (b) [3, 5, 2, 4, 0, 0, 0]     — *This shows all zeros at the end and this code removes 0's so this can't be right.     *
- 　 (c) [0, 0, 0, 4, 2, 5, 3]    — *This shows all zeros at the beginning and this code removes zeros so this can't be right.  *
- ✔ (d) [4, 2, 5, 3]       — *This shows all zeros removed.  Since k is only incremented if a value wasn't removed this will work correctly. *
- 　 (e) [0, 0, 4, 2, 5, 0, 3]       — *This shows the original values, but this code does remove some zeros so this can't be right.*

**❓ 選擇題 `qalm_3`**

Which of the following best describes the behavior of process1 and process2 (shown below)?

```java
public static List<Integer> process1(int n)
{
   List<Integer> someList = new ArrayList<Integer>();
   for (int k = 0; k < n; k++)
      someList.add(k);
   return someList;
}

public static List<Integer> process2(int n)
{
   List<Integer> someList = new ArrayList<Integer>();
   for (int k = 0; k < n; k++)
      someList.add(k, k);
   return someList;
}
```

- 　 (a) Both methods produce the same result, and process1 is faster than process2.      — *In this case they do the same thing.  The only difference would be if there were values in the list in process2. *
- 　 (b) The two methods produce different results and take the same amount of time.    — *These produce the same result on an empty list when you add to the end. *
- 　 (c) The two methods produce different results, and process1 is faster than process2.   — *These produce the same result on an empty list when you add to the end.   *
- 　 (d) The two methods produce different results, and process2 is faster than process1.      — *These produce the same result on an empty list when you add to the end.  *
- ✔ (e) Both methods produce the same result and take the same amount of time.     — *The method process1 adds to the end of the list each time through the loop.  The method process2 also adds to the end of the list each time through the loop.  The only difference would be if there were values in the list in process2.  Any existing values would be moved to the right.  But, there are no existing values in the list at that index or beyond.  *

**❓ 選擇題 `qalm_4`**

What is printed as a result of executing the following code segment?

```java
List<Integer> aList = new ArrayList<Integer>();
aList.add(new Integer(1));
aList.add(new Integer(2));
aList.add(1, new Integer(5));
aList.set(1, new Integer(4));
aList.add(new Integer(6));
aList.add(new Integer(3));
System.out.println(aList);
```

- 　 (a) [1, 2, 5, 4, 6, 3]  — *The set replaces the 3 with the 4 so this can't be right.*
- 　 (b) [6, 5, 4, 3, 2, 1]  — *The add with an index of 2 and a value of 5 adds the 5 at index 2 not 3.  Remember that the first index is 0. *
- 　 (c) [1, 2, 3, 4, 5, 6]  — *The add method that takes just a value as a parameter adds that value to the end of the list.  The set replaces the value at that index with the new value.  The add with parameters of an index and a value puts the passed value at that index and moves any existing values by one index to the right (increments the index).  *
- ✔ (d) [1, 4, 2, 6, 3]  — *The add with an index of 2 and a value of 5 adds the 5 at index 2 not 1.  Remember that the first index is 0.   *
- 　 (e) [1, 2, 4, 6, 3]  — *When you declare and create a collection class you can specify the type of the items in it.  *

**❓ 選擇題 `qalm_5`**

What is printed as a result of executing the following code segment?

```java
List<Integer> aList = new ArrayList<Integer>();
aList.add(new Integer(1));
aList.add(new Integer(2));
aList.remove(1);
aList.add(1, new Integer(3));
aList.set(1, new Integer(4));
aList.add(new Integer(5));
System.out.println(list);
```

- 　 (a) [1, 2, 3, 4, 5]  — *This would be true if the code just added each integer at the end of the list.  But, that is not what it does.*
- ✔ (b) [1, 4, 5]  — *The list is [1], then [1, 2], then [1], then [1, 3], then [1, 4], then [1, 4, 5].*
- 　 (c) [1, 4, 3, 5]  — *This would be true if the `set` was an add.  *
- 　 (d) [2, 4, 5]  — *This would be true it it was `remove(0)`.  Remember that it removes the object at the given index.  *
- 　 (e) [2, 4, 3, 5]  — *This would be true if the `set` was an add and if it was `remove(0)`.*

**❓ 選擇題 `qalm_6`**

What is printed as a result of executing the following code segment?

```java
List<String> list1 = new ArrayList<String>();
list1.add("a");
list1.add("b");
list1.add(0,"c");
list1.add(1, "d");
list1.set(2, "e");
list1.add("f");
System.out.println(list1);

What is printed as a result of executing the following code segment?
```

- 　 (a) [c, d, e, b]  — *What happened to the f?*
- ✔ (b) [c, d, e, b, f]  — *This list is [a], then [a, b], then [c, a, b], then [c, d, a, b], then [c, d, e, b], then [c, d, e, b, f]*
- 　 (c) [c, a, e, b, f]  — *The a is pushed to position 2 and then replaced with the e.  *
- 　 (d) [c, d, e, a, b, f]  — *This would be true if it was `list1.add(2,"e")`*
- 　 (e) [c, a, e, d, b, f]  — *Remember that the set will replace the value at index 2.*

**❓ 選擇題 `qalm_7`**

Given the list `nums = [4, 2, 3, 4, 5]` what is the result after executing `nums.remove(4)`?

- 　 (a) [2, 3, 4, 5]  — *This would be true if it removed the first 4 but it removes the value at index 4.  *
- 　 (b) [2, 3, 5]  — *This would be true if it removed all the 4 values, but it removes the value at index 4.*
- 　 (c) [4, 2, 3, 5]  — *This would be true if it removed the value at index 3.  *
- ✔ (d) [4, 2, 3, 4]  — *This removes the value at index 4 which is 5.  *

**❓ 選擇題 `qalm_8`**

What is printed as a result of executing the following code segment?

```java
List<String> list1 = new ArrayList<String>();
list1.add("a");
list1.add("b");
list1.add(0,"c");
list1.set(1, "d");
list1.set(0, "e");
list1.add("b");
System.out.println(list1);

What is printed as a result of executing the following code segment?
```

- 　 (a) [e, d, b]  — *This would be true if you couldn't add a duplicate object to a list, but you can.*
- ✔ (b) [e, d, b, b]  — *The list is [a], [a, b], [c, a, b], [c, d, b], [e, d, b], and then [e, d, b, b]*
- 　 (c) [e, d, a, b, b]  — *This would be true it `list1.set(1,"d");` was `list1.add(1,"d");` *
- 　 (d) [e, d, a, b]  — *This would be true it `list1.set(1,"d");` was `list1.add(1,"d");` and if lists didn't allow duplicate objects.  *

**❓ 選擇題 `qalm_9`**

Assume that `numList` has been initialized with the following Integer objects: [0, 1, 2, 3, 4].  What is the value of `numList` after `mystery(5)` executes?

```java
private List<Integer> numList;
public void mystery(int n)
{
    for (int i = 0; i < n; i++)
    {
        Integer obj = numList.remove(0);
        numList.add(obj);
    }
}
```

- 　 (a) [4, 3, 2, 1, 0]  — *This would be true if it was `numList.add(numList.size() - i, obj)`*
- 　 (b) [1, 2, 3, 4, 0]  — *This would be true if it was `mystery(1)`   *
- ✔ (c) [0, 1, 2, 3, 4]  — *Each value is removed one at a time and added to the end of the list which results in the same list.*
- 　 (d) [2, 3, 4, 0, 1]  — *This would be true if it was `mystery(2)`  *
- 　 (e) [4, 0, 1, 2, 3]  — *This would be true if it was `mystery(4)`  *

**❓ 選擇題 `qalm_10`**

Assume that `numList` has been initialized with the following Integer objects: [5, 7, 8, 12].  Which of the following shows the values in `numList` after a call to `mystery(11)`?

```java
private List<Integer> numList;
public void mystery(int value)
{
    int i = 0;
    while (i < numList.size() && numList.get(i) < value)
    {
        i++;
    }
    numList.add(i, value);
}
```

- 　 (a) [5, 7, 8, 12]  — *What about the 11?*
- ✔ (b) [5, 7, 8, 11, 12]  — *This will add the value at the correct location in a list in ascending order.*
- 　 (c) [11, 5, 7, 8, 12]  — *This would be true if it was `numList.add(0, value)`*
- 　 (d) [5, 7, 8, 12, 11]  — *This would be true if the while loop was from 0 to one less than the size of the list.*
- 　 (e) [5, 7, 11, 8, 12]  — *This would be true if it was `numList.add(i-1, value)` *

### Medium Search/Sort Multiple Choice Questions

**❓ 選擇題 `qsearchsm_1`**

Which of the following correctly shows the iterations of an ascending (from left to right) insertion sort on an array with the following elements: {7,3,8,5,2}?

- ✔ (a) {3,7,8,5,2}, {3,7,8,5,2}, {3,5,7,8,2}, {2,3,5,7,8}  — *The insertion sort starts at index 1 and inserts each value into the sorted list to the left by moving any larger values right.*
- 　 (b) {2,3,8,5,7}, {2,3,8,5,7}, {2,3,5,8,7}, {2,3,5,7,8}  — *This would be true if it was a selection sort.*
- 　 (c) {3,7,8,5,2}, {3,5,7,8,2}, {2,3,5,7,8}  — *This looks like an insertion sort, but it is missing one step.*
- 　 (d) {2,3,8,5,7}, {2,3,5,8,7}, {2,3,5,7,8}  — *This looks like a selection sort, but it is missing one step.*
- 　 (e) {2,7,3,8,5}, {2,3,7,8,5}, {2,3,5,7,8}  — *This is more like a selection sort, but not a correct one.*

**❓ 選擇題 `qsearchsm_2`**

What is printed when the following main method is executed?

```java
public class Searcher
{
    private int[] arr = {1,3,5,8,9};

    public int mystery(int low, int high, int num)
    {
        int mid = (low + high) / 2;
        if (low > high) {
            return -1;   }
        else if (arr[mid] < num) {
            return mystery(mid + 1, high, num);   }
        else if (arr[mid] > num) {
            return mystery(low, mid - 1, num);   }
        else
            return mid;
    }

    public static void main(String[] args)
    {
        Searcher s = new Searcher();
        System.out.println(s.mystery(0,4,3));
    }
}
```

- 　 (a) -1  — *This would be true if the third value was something that wasn't in the array.*
- 　 (b) 0  — *This would be true if the third value was 1*
- ✔ (c) 1  — *This is a binary search and it returns the index of the value 3, which is 1.*
- 　 (d) 2  — *This would be true if the third value was 5.*
- 　 (e) 3  — *This would be true if the third value was 8.*

**❓ 選擇題 `qsearchsm_3`**

Which of the following correctly shows the iterations of an ascending (from left to right) selection sort on an array with the following elements: {10, 6, 3, 2, 8}?

- 　 (a) {6,10,3,2,8}, {3,6,10,2,8}, {2,3,6,10,8}, {2,3,6,8,10}  — *This would be true if it was an insertion sort.*
- 　 (b) {6,10,3,2,8}, {3,6,10,2,8}, {2,3,6,8,10}  — *This would be true if it was an insertion sort, but you are also missing a step.*
- 　 (c) {2,6,3,10,8}, {2,3,6,10,8}, {2,3,6,8,10}  — *This is almost right, but is missing one step.*
- ✔ (d) {2,6,3,10,8}, {2,3,6,10,8}, {2,3,6,10,8}, {2,3,6,8,10}  — *This is the result from a selection sort.*

**❓ 選擇題 `qsearchsm_4`**

Which of the following could be used to replace // missing code // in the code so that the method always sorts the array `elem` in ascending order?

```java
public class Searcher
{

    public static void sort(int[] elem)
       {
        for (int j = 0; j < elem.length - 1; j++)
        {
            int minIndex = j;

            for (// missing code //)
            {
                if (elem [k] < elem [minIndex])
                {
                    minIndex = k;
                }
            }
            int temp = elem[j];
            elem[j] = elem[minIndex];
            elem[minIndex] = temp;
        }
    }

    public static void main(String[] args)
    {
        int[] nums = {28, -3, 2, 14, 30};
        Searcher.sort(nums);
    }
}
```

- 　 (a) int k = j - 1; k >= 0; k--  — *The inner loop starts at the outer loop value plus one, not minus one.*
- ✔ (b) int k = j + 1; k < elem.length; k++  — *The inner loop starts at the outer loop value plus one and ends at the last element.*
- 　 (c) int k = j; k < elem.length; k++  — *The inner loop should start at the outer loop value plus one.*
- 　 (d) int k = j; k >= 0; k--  — *The inner loop should start at the outer loop value plus one and increment.*
- 　 (e) int k = j - 1; k > 0; k--  — *The inner loop should start at the outer loop value plus one and increment.*

**❓ 選擇題 `qsearchsm_5`**

What would test return if a = {1,2,3,4} and v =  3?

```java
public static int test(int[] a, int v)
{
    for (int i = 0; i < a.length; i++)
    {
        if (a[i] == v)
            return i;
        else return -1;
    }
}
```

- 　 (a) -1  — *This would be true if the sequential search code was okay and v was a value that wasn't in the array, but the code is incorrect.  The `return -1` should be outside of the for loop.*
- 　 (b) 0  — *This would be true if v was 1 and the code was correct for a sequential search.*
- 　 (c) 1  — *This would be true if v was 2 and the code was correct for a sequential search.*
- 　 (d) 2  — *This would be true if the code was correct for a sequential search, but it returns -1 inside the for loop instead of outside of it.*
- ✔ (e) The code will not compile  — *This method won't compile because it is supposed to return an integer and if the for loop doesn't execute it will not return anything.  The `return -1` should be outside the for loop to make this sequential search work as intended.*

### Hard Multiple Choice Questions

**❓ 選擇題 `qalh_1`**

What is in the list `nums` if it initially contained {5, 3, 1} and the following code is executed?

```java
nums.add(6);
nums.add(0,4);
nums.remove(1);
```

- 　 (a) [5, 3, 1, 6]  — *The remove(1) removes the item at index 1 which will be 5 after the 4 is added at index 0.  *
- ✔ (b) [4, 3, 1, 6]  — *The add(6) adds the 6 at the end of the list. The add(0,4) will add 4 at index 0. The remove(1) removes the 5 at index 1. *
- 　 (c) [4, 3, 6]  — *The remove(1) doesn't remove the 1, it removes the value at index 1.*
- 　 (d) [5, 3, 6]  — *The 5 will be removed with the remove(1).  *
- 　 (e) [4, 5, 3, 6]  — *This would be true if remove(1) removed the item with that value, but it removes the item at that index.*

**❓ 選擇題 `qalh_2`**

Assume that nums has been created as an ArrayList object and initially contains the following Integer values: [0, 0, 4, 2, 5, 0, 3, 0]. What will nums contain as a result of executing the following method numQuest?

```java
private List<Integer> nums;

//precondition: nums.size() > 0
//nums contains Integer objects
public void numQuest() {
   int k = 0;
   Integer zero = new Integer(0);
   while (k < nums.size()) {
      if (nums.get(k).equals(zero))
         nums.remove(k);
      k++;
   }
}
```

- 　 (a) [0, 0, 4, 2, 5, 0, 3, 0]  — *This shows the original values but this code does remove some zeros so this can't be right.*
- 　 (b) [3, 5, 2, 4, 0, 0, 0, 0]  — *This shows all zeros at the end, but this code removes 0's so this can't be right.*
- 　 (c) [0, 0, 0, 0, 4, 2, 5, 3]  — *This shows all zeros at the beginning, but this code removes zeros so this can't be right.*
- 　 (d) [4, 2, 5, 3]  — *This shows all zeros removed. This would be correct if k was only incremented if a value wasn't removed.*
- ✔ (e) [0, 4, 2, 5, 3]  — *This code will loop through the array list and if the current value at the current index (k) is 0, it will remove it. When you remove a value from an array list, it moves all values to the right of that down one. So the first 0 will be deleted but the second one will not since k is incremented even if you remove something. You should only increment k if you didn't remove something and then you would remove all 0's from the list.*

### Hard Search/Sort Multiple Choice Questions

**❓ 選擇題 `qssm_1`**

What is printed when the following main method is executed? The break; statement used in this code breaks out of or terminates the loop at that point. It is not used on the AP CS A exam.

```java
public class AlphaSort
{

    public static void main(String[] args)
    {
        int i, j;
        String key;
        String[] letters = {"E","D","C","B","A","B"};
        for (j = 1; j < letters.length; j++)
        {
            key = letters[j];
            i = j - 1;
            while (i >= 0)
            {
                if (key.compareTo(letters[i]) > 0)
                {
                    break;
                }
                letters[i + 1] = letters[i];
                i--;
            }
            letters[i + 1] = key;
        }
        for (int t = 0; t < letters.length; t++)
        {
            System.out.print((letters[t]) + "");
        }
    }
}
```

- 　 (a) A B B C D  — *This would be true if the for loop inside the main method did not interate through every value in the array.*
- 　 (b) E D C B B A  — *This would be true if the conditional statement inside the for loop stated "if (key.compareTo(letters[i]) < 0)", because that would put the array in a reverse alphabetical order.*
- ✔ (c) A B B C D E  — *This is an insertion sort which sorts the array in alphabetical order using the compareTo() method.*
- 　 (d) E D C B A B  — *This would be true if array was not modified at all in the main method.*
- 　 (e) E D C B B  — *This would be true if the conditional statement inside the for loop stated "if (key.compareTo(letters[i]) < 0)" and if the loop did not iterate through every item of the letters array, because that would put the array in a reverse alphabetical order.*

**❓ 選擇題 `qssm_2`**

What is printed when the following main method is executed?

```java
public class NumberCount
{
    public static void main(String[] args)
    {
        int count = 0;
        int[] numbers = {-5,4,-5,3,-2,-4};
        for (int j = 0; j < numbers.length; j++)
        {
            if(numbers[j] < 0 && numbers[j] % 2 != 0)
            {
                count++;
            }
        }
    System.out.println(count);
    }
}
```

- 　 (a) 4  — *This would be true if the if statement was not trying to check if the numbers in the array were negative and odd.*
- ✔ (b) 2  — *This answer is correct because the for loop iterates through every element and increments the count if the current number is negative and odd.*
- 　 (c) 12  — *This may be a result of misunderstanding the question, as 12 cannot be an answer because the array length itself is only 6.*
- 　 (d) 1  — *This would be true if the code was looking for the numbers in the array that were positive and odd.*

You can step through the code above by clicking on the following link [Ex-12-8-2](https://goo.gl/MGwTeT).

**❓ 選擇題 `qssm_3`**

What is printed when the following main method is executed?

```java
public class GuestList
{
    public static void main(String[] args)
    {
        int count = 0;
        String[] guestList = {"Anna", "Briana", "Alex", "John"};
        String subj1 = null;
        String subj2 = null;
        for (int j = 0; j < guestList.length; j++)
        {
            subj1 = guestList[j].substring(0,1);
            subj2 = guestList[j].substring(guestList[j].length()-1);
            if(subj1.equalsIgnoreCase(subj2))
            {
                count--;
            }
            else if(subj1.equalsIgnoreCase("a"))
            {
                count++;
            }
        }
        System.out.println(count);
    }
}
```

- 　 (a) -3  — *This would be true if there were three strings in the array that had the same first letter as the last letter.*
- 　 (b) -4  — *This would be true if there were four strings in the array that had the same first letter as the last letter.*
- 　 (c) 4  — *This would be true if there had been four strings in the array that had the first letter as an A and those strings' last letter was not an A.*
- ✔ (d) 0  — *This is the correct answer. The for loop is iterating through every element in the guestList array and the first if statement is checking to see if the current element in the array starts with the same letter and ends with the same letter. The variable, count decreases by one if that is true. However if that is false, the program goes to the else if statment and checks to see if the first letter is an A. If that is true count increases by one.*

You can step through the code above by clicking on the following link [Ex-12-8-3](https://goo.gl/MGXSF2).

**❓ 選擇題 `qssm_4`**

What is printed when the following main method is executed?

```java
public class OddEvenMod
{
    public static void main(String[] args)
    {
        int[] arr = {8,7,7,3,4,1};
        for (int i = 0; i < arr.length; i++)
        {
            if(arr[i] % 2 == 0)
            {
                int temp = arr[0];
                arr[0] = arr[i];
                arr[i] = temp;
            }
        }
        for (int t = 0; t < arr.length; t++)
        {
            System.out.print((arr[t]) + ",");
        }
    }
}
```

- 　 (a) 8,7,7,3,4,1  — *This would be true if the array was not modified at all.*
- ✔ (b) 4,7,7,3,8,1  — *This is the correct answer. The for loop is iterating through every element in the array. The if statement is checking to see if the current element is even or odd. If it is even, then the first element of the array and the current element will swap places in the array.*
- 　 (c) 4,8,7,1,3,7  — *This would be true if the loop had brought all the even numbers to the beginning of the array.*
- 　 (d) 1,8,7,7,4,3  — *This would be true if the if statement had said: if(arr[i] % 2 == 1).*

You can step through the code above by clicking on the following link [Ex-12-8-4](https://goo.gl/Rpc4o4).

**❓ 選擇題 `qssm_5`**

What is printed when the following main method is executed?

```java
public class PrimeOrNot
{
    private static boolean check(int n)
    {
        for(int i = 2; i < n; i++)
        {
            if(n % i == 0)
                return false;
        }
        return true;
    }

    public static void main(String[] args)
    {
        int[] arr = {5,3,2,9,3,4};
        for (int i = 0; i < arr.length; i++)
        {
            if(check(arr[i]))
            {
                int temp = arr[0];
                arr[0] = arr[i];
                arr[i] = temp;
            }
        }
        for (int t = 0; t < arr.length; t++)
        {
            System.out.print((arr[t]) + ",");
        }
    }
}
```

- ✔ (a) 3,5,3,9,2,4,  — *This is the correct answer. The check method is using a for loop and an if statement to return true if the parameter is prime and false if it is not prime. In the main method, the for loop iterates through every element in the array and checks to see if it is prime. If it is prime, then the program will swap that element with the first element in the array.*
- 　 (b) 4,5,2,3,9,3,  — *This would be true if the if statement had said: if(!check(arr[i])).*
- 　 (c) 5,3,2,9,3,4,  — *This would be true if the array had not been modified at all.*
- 　 (d) 2,3,5,9,3,  — *This would be true if the final for loop did not iterate through every element in the array.*

You can step through the code above by clicking on the following link [Ex-12-8-5](http://www.pythontutor.com/java.html#code=public%20class%20PrimeOrNot%0A%7B%0A%20%20%20%20private%20static%20boolean%20check%28int%20n%29%0A%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20for%28int%20i%20%3D%202%3B%20i%20%3C%20n%3B%20i%2B%2B%29%0A%20%20%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20if%28n%20%25%20i%20%3D%3D%200%29%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20return%20false%3B%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20return%20true%3B%0A%20%20%20%20%7D%0A%0A%20%20%20%20public%20static%20void%20main%28String%5B%5D%20args%29%0A%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20int%5B%5D%20arr%20%3D%20%7B5,3,2,9,3,4%7D%3B%0A%20%20%20%20%20%20%20%20for%20%28int%20i%20%3D%200%3B%20i%20%3C%20arr.length%3B%20i%2B%2B%29%0A%20%20%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20if%28check%28arr%5Bi%5D%29%29%0A%20%20%20%20%20%20%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20int%20temp%20%3D%20arr%5B0%5D%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20arr%5B0%5D%20%3D%20arr%5Bi%5D%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20arr%5Bi%5D%20%3D%20temp%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20%20%20for%20%28int%20t%20%3D%200%3B%20t%20%3C%20arr.length%3B%20t%2B%2B%29%0A%20%20%20%20%20%20%20%20%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20System.out.print%28%28arr%5Bt%5D%29%20%2B%20%22,%22%29%3B%0A%20%20%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%0A%7D&cumulative=false&curInstr=111&heapPrimitives=false&mode=display&origin=opt-frontend.js&py=java&rawInputLstJSON=%5B%5D&textReferences=false).

**❓ 選擇題 `qssm_6`**

What is printed when the following main method is executed?

```java
public class GradeSort
{
   public static void main(String[] args)
   {
    String[] names = {"Anna","John","Billy","Bob","Roger","Dominic"};
    int[] grades = {93,100,67,84,86, 93};
    int i, j, first, temp;
    String temp2;
    for (i = grades.length - 1; i > 0; i--)
    {
        first = 0;
        for (j = 1; j <= i; j++)
        {
            if (grades[j] < grades[first])
                first = j;
        }
        temp = grades[first];
        grades[first] = grades[i];
        grades[i] = temp;
        temp2 = names[first];
        names[first] = names[i];
        names[i] = temp2;
    }
    for (int t = 0; t < names.length; t++)
    {
        System.out.print((names[t]) + " ");
    }
   }
}
```

- 　 (a) Anna John Billy Bob Roger Dominic  — *This would be true if the program did not modify the names array at all.*
- ✔ (b) John Dominic Anna Roger Bob Billy  — *This is the correct answer. The program is ordering the grades array from greatest to least as well as keeping the names with the grades.*
- 　 (c) Billy Bob Roger Anna Dominic John  — *This would be true if the program sorted the grades array from the smallest value to the largest value.*
- 　 (d) Anna John Billy Bob Roger  — *This would be true if the program did not modify the names array and if the for loop at the end of the program did not output all the values of the array.*

You can step through the code above by clicking on the following link [Ex-12-8-6](https://goo.gl/rXzB1c).

**❓ 選擇題 `qssm_7`**

What is printed when the following main method is executed?

```java
public class DivisibleBy2or3
{
    private static boolean divCheck(int n)
    {
        if(n % 2 == 0 || n % 3 == 0)
        {
          return true;
        }
        return false;
    }

    public static void main(String[] args)
    {
        int[] arr = {6,7,17,3,2,9,1,5};
        for (int i = 0; i < arr.length; i++)
        {
            if(divCheck(arr[i]))
            {
                int temp = arr[0];
                arr[0] = arr[i];
                arr[i] = temp;
            }
        }
        for (int t = 0; t < arr.length; t++)
        {
            System.out.print((arr[t]) + " ");
        }
    }
}
```

- 　 (a) 6 7 17 3 2 9 1 5  — *This would be true if the program had not modified the array at all.*
- 　 (b) 9 6 3 2 3 1 5 17  — *This would be true if the loop was moving the position of odd numbers in the array to arr.length-1.*
- 　 (c) 5 1 2 3 6 17 7 9  — *This would be true if the array was printed in the reversed order.*
- ✔ (d) 9 7 17 6 3 2 1 5  — *This is the correct answer, because the divCheck method is checking to see if the values in the array are divisible by 2 or 3. If they are, they are swapped with the value at the first position (index 0).*

You can step through the code above by clicking on the following link [Ex-12-8-7](https://goo.gl/LrbUuu).

---

<!-- source: Unit8-ArrayList/topic-8-12-lesson-workspace.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit8-ArrayList/topic-8-12-lesson-workspace.html)

## Lesson Workspace

**▶ ActiveCode `code8_12_1`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code8_12_2`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code8_12_3`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code8_12_4`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code8_12_5`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code8_12_6`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code8_12_7`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code8_12_8`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code8_12_9`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code8_12_10`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```
