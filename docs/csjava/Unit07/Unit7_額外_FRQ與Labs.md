# Unit7-Arrays：額外頁面（側欄的 FRQ、Labs、練習考）

---

<!-- source: Unit7-Arrays/array-algorithms.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/array-algorithms.html)

## Array Algorithms (FRQs)

In this lesson, you will study different algorithms using arrays.   Here are a few common tasks involving arrays:

- Determine the minimum or maximum value in an array
- Compute a sum, average, or mode of array elements
- Search for a particular element in the array
- Determine if at least one element has a particular property
- Determine if all elements have a particular property
- Access all consecutive pairs of elements
- Determine the presence or absence of duplicate elements
- Determine the number of elements meeting specific criteria
- Shift or rotate elements left or right
- Reverse the order of the elements

Here are two common array traversal loops that can be used for these algorithms:

```java
for (int value : array)
{
    if (value ....)
        ...
}

for(int i=0; i < array.length; i++)
{
   if (array[i] ....)
       ...
}
```

 **Coding Exercise**

**▶ ActiveCode `minmax`**（課文內練習）

The code below finds the minimum (smallest element) in an array. Try it in the Java visualizer with the CodeLens button. Can you change it to find the maximum element instead? Can you also compute the average of the elements?
```java
public class MinMax
{
   public static void main(String[] args)
   {
     int[ ] values = {6, 2, 1, 7, 12, 5};
     int min = values[0]; // initialize min to the first element
     for (int val : values)
     {
       if (val < min) // found a new min!
           min = val;
     }
     System.out.println("Min is " + min );
   }
}
```

 **Coding Exercise**

**▶ ActiveCode `rotate`**（課文內練習）

The code below rotates array elements to the left. Note that you need to use an indexed loop for this because you need to change the array and access two elements at different indices. Try it in the visualizer with the CodeLens button. Can you change it to rotate the elements to the right instead?
```java
public class Rotate
{
   public static void main(String[] args)
   {
     int[ ] values = {6, 2, 1, 7, 12, 5};
     int first = values[0];
     for (int i=0; i < values.length; i++)
     {
        // if it's not the last element, copy the next one over
       if (i < values.length - 1)
           values[i] = values[i+1];
       else {
          // last element gets first
          values[i] = first;
         }
     }
     // print them out to see the results
     for (int val : values)
     {
        System.out.print(val + " ");
     }

 }
}
```

We encourage you to work in pairs or groups to tackle the following challenging FRQ problems and take them one step at a time. These will get easier with practice!

---

<!-- source: Unit7-Arrays/horseBarnA.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/horseBarnA.html)

## Free Response - Horse Barn A

The following FRQ is a great example of working with an array of objects. It is a variation of part a of a free response question from 2012.  It was question 3 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

The original question had an interface called Horse, but the problem below has been changed to a class Horse instead of the interface. Interfaces are no longer covered on the AP CS A exam. However, you can still solve problems that have interfaces in them by changing them to a class, since an interface just describes the methods that a class must have.

**Question 3.**  Consider a software system that models a horse barn.

```java
public class Horse
{
   /** @return the horse's name */
   public String getName()
   { implementation not shown }

   /** @return the horse's weight */
   public int getWeight()
   { implementation not shown }

   // There may be other methods that are not shown

}
```

Another class called HorseBarn consists of N numbered spaces where each space can hold at most one horse. The spaces are indexed starting from 0; the index of the last space is N - 1. No two horses in the barn have the same name. The declaration of the HorseBarn class is shown below.

```java
public class HorseBarn
{
   /** The spaces in the barn. Each array element holds a reference to the horse
   * that is currently occupying the space. A null value indicates an empty space.
   */
   private Horse[] spaces;

   /** Returns the index of the space that contains the horse with the specified
    *  name.
    * Precondition: No two horses in the barn have the same name.
    * @param name the name of the horse to find
    * @return the index of the space containing the horse with the specified
    *      name;
    *      -1 if no horse with the specified name is in the barn.
    */
   public int findHorseSpace(String name)
   { /* to be implemented in part (a) */ }
}
```

**Part a.**  Write the HorseBarn method findHorseSpace. This method returns the index of the space in which the horse with the specified name is located. If there is no horse with the specified name in the barn, the method returns -1.

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/horseBarnA.png)
*Figure 1: Example calls and results*

### How to solve this problem

In order to find the index of the horse with the same name we are looking for, we will need to loop through the array `spaces`. As we loop, we will compare the name we are looking for with the `Horse` object's name at the current index.
We will have to watch out for spaces that are empty (are null).

**❓ 選擇題 `frhba_1`**

Which of the following correctly retrieves the name of a "Horse" object from the "spaces" array?

- 　 (a) spaces[index].name;  — *Getter methods are needed to access private class variables.*
- ✔ (b) spaces[index].getName();  — *This is the syntax for getting the value of an element in an array.  *
- 　 (c) spaces.get(index).getName();  — *This is the syntax for getting the value of an element in an arrayList.   *

Once we have the name of the current `Horse` object, we need to compare this name to the name we are looking for.

**❓ 選擇題 `frhba_2`**

What is the best way to compare two strings for equality?

- 　 (a) str.compareTo(anotherString);  — *This String method is used for comparing two strings alphabetically. It returns 0 if they are equal so you would need to check the return value.*
- 　 (b) str == anotherString;  — *This would only return true if the two variables refer to the same object.  *
- ✔ (c) str.equals(anotherString);  — *This String method will compare the characters in both strings and return true if they are the same.*

### Try It!

Try to write the code for the method `findHorseSpace` in the `HorseBarn` class. When you are ready click "Run" to test your solution.  There are 3 tests so if you only see output for 1 or 2 check for errors below the code.

**▶ ActiveCode `lcfrhba1`**（FRQ）

```java
class Horse
{
   private String name;
   private int weight;

   public Horse(String theName, int theWeight)
   {
      this.name = theName;
      this.weight = theWeight;
   }

   public String getName() { return this.name;}

   public int getWeight() { return this.weight; }

   public String toString()
   {
      return "name: " + this.name + " weight: " + this.weight;
   }
}

public class HorseBarn
{
   private Horse[] spaces;

   /** Constructor that takes the number of stalls
    * @param numStalls - the number of stalls in the barn
    */
   public HorseBarn(int numStalls)
   {
     spaces = new Horse[numStalls];
   }

   /** Returns the index of the space that contains the horse with the specified name.
    * * Precondition: No two horses in the barn have the same name.
    * @param name the name of the horse to find
    * @return the index of the space containing the horse with the specified name;
    * -1 if no horse with the specified name is in the barn.
    */
   public int findHorseSpace(String name)
   {

   }

   public String toString()
   {
     String result = "";
     Horse h = null;
     for (int i = 0; i < spaces.length; i++) {
       h = spaces[i];
       result = result + "space " + i + " has ";
       if (h == null) result = result + " null \n";
       else result = result + h.toString() + "\n";
     }
     return result;
   }

   public static void main (String[] args)
   {
     HorseBarn barn = new HorseBarn(7);
     barn.spaces[0] = new Horse("Trigger", 1340);
     barn.spaces[2] = new Horse("Silver",1210);
     barn.spaces[3] = new Horse("Lady", 1575);
     barn.spaces[5] = new Horse("Patches", 1350);
     barn.spaces[6] = new Horse("Duke", 1410);

     // print out what is in the barn
     System.out.println(barn);

     // test
     System.out.println("Index of Trigger should be 0 and is " +
                        barn.findHorseSpace("Trigger"));
     System.out.println("Index of Silver should be 2 and is " +
                        barn.findHorseSpace("Silver"));
     System.out.println("Index of Coco should be -1 and is " +
                        barn.findHorseSpace("Coco"));
   }
}
```

### Video - One way to code the solution

The following video is also on YouTube at https://youtu.be/sk9i_mhrc5M.  It walks through coding a solution.

▶ 影片：https://www.youtube.com/watch?v=sk9i_mhrc5M

---

<!-- source: Unit7-Arrays/horseBarnB.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/horseBarnB.html)

## Free Response - Horse Barn B

The following is a variation of part b of a free response question from 2012.  It was question 3 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

The original question had an interface called Horse, but the problem below has been changed to a class Horse instead of the interface. Interfaces are no longer covered on the AP CS A exam. However, you can still solve problems that have interfaces in them by changing them to a class, since an interface just describes the methods that a class must have.

**Question 3.**  Consider a software system that models a horse barn.

```java
public class Horse
{
   /** @return the horse's name */
   public String getName()
   { implementation not shown }

   /** @return the horse's weight */
   public int getWeight()
   { implementation not shown }

   // There may be other methods that are not shown

}
```

A horse barn consists of N numbered spaces. Each space can hold at most one horse. The spaces are indexed starting from 0; the index of the last space is N - 1. No two horses in the barn have the same name. The declaration of the HorseBarn class is shown below.

```java
public class HorseBarn
{
   /** The spaces in the barn. Each array element holds a reference to the horse
    * that is currently occupying the space. A null value indicates an empty
    * space.
    */
   private Horse[] spaces;

   /** Consolidates the barn by moving horses so that the horses are in
    *  adjacent spaces, starting at index 0, with no empty space between
    *  any two horses.
    * Postcondition: The order of the horses is the same as before the
    *  consolidation.
    */
   public void consolidate()
   { /* to be implemented in part (b) */ }
}
```

**Part b.**  Write the HorseBarn method consolidate. This method consolidates the barn by moving horses so that the horses are in adjacent spaces, starting at index 0, with no empty spaces between any two horses. After the barn is consolidated, the horses are in the same order as they were before the consolidation.

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/horseBarnB.png)
*Figure 1: Example calls and results*

### How to solve this problem

One way to solve this problem is to create a temporary array the same size as `spaces` and then loop through the current `spaces` array and if the current element isn't null copy it to the temporary array. What kind of loop should you use? A for loop or an enhanced for loop would work for this problem. You will need an index for at least the temporary array.

While we are looping through the `spaces` array, we need to check for non-null positions.

**❓ 選擇題 `frhbb_2`**

How do we check if the space at the current index isn't null?

- 　 (a) if (spaces.get(index) != null)  — *This is the syntax for checking an element within an ArrayList.*
- 　 (b) if (!spaces[index].null())  — *Is null() a standard Java method? Comparing an object with a null value is simpler.*
- ✔ (c) if (spaces[index] != null)  — *"!=" is the best way to compare an element with a null value.*

Try to write the code for the method `consolidate` in the `HorseBarn` class. When you are ready click "Run" to test your solution.

**▶ ActiveCode `lcfrhbb1`**（FRQ）

```java
class Horse
{
   private String name;
   private int weight;

   public Horse(String theName, int theWeight)
   {
      this.name = theName;
      this.weight = theWeight;
   }

   public String getName() { return this.name;}

   public int getWeight() { return this.weight; }

   public String toString()
   {
      return "name: " + this.name + " weight: " + this.weight;
   }
}

public class HorseBarn
{
   private Horse[] spaces;

   /** Constructor that takes the number of stalls
    * @param numStalls - the number of stalls in the barn
    */
   public HorseBarn(int numStalls)
   {
     spaces = new Horse[numStalls];
   }

   /** Consolidates the barn by moving horses so that the horses are
    *  in adjacent spaces, starting at index 0, with no empty space
    *  between any two horses.
    * Postcondition: The order of the horses is the same as before
    *  the consolidation.
    */
   public void consolidate()
   {

   }

   public String toString()
   {
     String result = "";
     Horse h = null;
     for (int i = 0; i < spaces.length; i++) {
       h = spaces[i];
       result = result + "space " + i + " has ";
       if (h == null) result = result + " null \n";
       else result = result + h.toString() + "\n";
     }
     return result;
   }

   public static void main (String[] args)
   {
     HorseBarn barn = new HorseBarn(7);
     barn.spaces[0] = new Horse("Trigger", 1340);
     barn.spaces[2] = new Horse("Silver",1210);
     barn.spaces[5] = new Horse("Patches", 1350);
     barn.spaces[6] = new Horse("Duke", 1410);
     System.out.println("before consolidate");
     System.out.println(barn);
     barn.consolidate();
     System.out.println("after consolidate");
     System.out.println(barn);
   }
}
```

### Video - One way to code the solution

The following video is also on YouTube at https://youtu.be/3HytvgdLCNI.  It walks through coding a solution.

▶ 影片：https://www.youtube.com/watch?v=3HytvgdLCNI

---

<!-- source: Unit7-Arrays/selfDivisorB.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/selfDivisorB.html)

## Free Response - Self Divisor B

The following is part b of a free response question from 2007.  It was question 1 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 1.**  A positive integer is called a "self-divisor" if every decimal digit of the number is a divisor of the number, that is, the number is evenly divisible by each and every one of its digits. For example, the number 128 is a self-divisor because it is evenly divisible by 1, 2, and 8. However, 26 is not a self-divisor because it is not evenly divisible by the digit 6. Note that 0 is not considered to be a divisor of any number, so any number containing a 0 digit is NOT a self-divisor. There are infinitely many self-divisors.

**Part b.**  Write method firstNumSelfDivisors, which takes two positive integers as parameters, representing a start value and a number of values. Method firstNumSelfDivisors returns an array of size num that contains the first num self-divisors that are greater than or equal to start.
For example, the call firstNumSelfDivisors(10, 3) should return an array containing the values 11, 12, and 15, because the first three self-divisors that are greater than or equal to 10 are 11, 12, and 15.  Be sure to use the method isSelfDivisor in your answer which we wrote in a Unit 4.10.

```java
public class SelfDivisor
{

   /** @param number the number to be tested
    *         Precondition: number > 0
    *  @return true if every decimal digit of
    *          number is a divisor of number;
    *          false otherwise
    */
   public static boolean isSelfDivisor(int number)
   {
     int currNumber = number;
     int digit = 0;
     while (currNumber > 0)
     {
        digit = currNumber % 10;
        if (digit == 0) return false;
        if (number % digit != 0) return false;
        currNumber = currNumber / 10;
     }
     return true;
   }

   /**
    * @param start starting point for values to be checked
    * Precondition: start > 0
    * @param num the size of the array to be returned
    * Precondition: num > 0
    * @return an array containing the first num
    * integers >= start that are self-divisors
    */
   public static int[] firstNumSelfDivisors(int start,
                                            int num)
   { /* to be implemented in part (b) */ }

   public static void main (String[] args)
   {
     System.out.println("Self divisors for firstNumSelfDivisors(10, 3):");
     for (int n : firstNumSelfDivisors(10, 3))
        System.out.print(n + " ");
     System.out.println();

     System.out.println("Self divisors for firstNumSelfDivisors(22, 5)");
     for (int n : firstNumSelfDivisors(22, 5))
        System.out.print(n + " ");
     System.out.println();
   }
 }
```

### How to solve this problem

The first thing to do is try to solve the example by hand.  The question tells us to return an array of size num so we need to create an array of that size.  We need
to loop as long as we haven't found 3 self divisors and try the current value.  If the current value is a self-divisor then we add it to the array.  When we have found 3 self divisors then return the array. We will need to keep track of the number of self divisors that we have found.  We would try 10 (false), 11 (true so add to the array), 12 (true so add to the array), 13 (false), 14 (false), 15 (true so add to the array and return the array since we found 3).

**❓ 選擇題 `frsdb_1`**

Which loop should you use to solve this problem?

- 　 (a) for  — *Use a for loop when you know how many times a loop needs to execute.  Do you know that here?*
- 　 (b) for each  — *Use a for each loop when you want to loop through all values in a collection.  Do we have a collection here?*
- ✔ (c) while  — *Use a while loop when you don't know how many times a loop needs to execute.  *

**❓ 選擇題 `frsdb_2`**

Which of the following correctly declares and creates the array to return?

- 　 (a) int[] retArray = new int[3];  — *Don't just use the size for the array from the example.  The question says to return an array of size num and num could be anything.*
- 　 (b) retArray = new int[num];  — *Don't forget to declare your variables.*
- 　 (c) int retArray = new int[num];  — *Don't forget that it is an array.*
- ✔ (d) int[] retArray = new int[num];  — *This declares an array of ints called retArray and creates it with a size of num.*
- 　 (e) int[] retArray;  — *This declares the array, but doesn't create it. *

Try to write the code for firstNumSelfDivisors.  Run the main to check your answer. It should print 11, 12, and 15, and then 22, 24, 33, 36, and 44.

**▶ ActiveCode `lcfrsdb`**（FRQ）

```java
public class SelfDivisor
{

   /** @param number the number to be tested
    *         Precondition: number > 0
    *  @return true if every decimal digit of
    *          number is a divisor of number;
    *          false otherwise
    */
   public static boolean isSelfDivisor(int number)
   {
     int currNumber = number;
     int digit = 0;
     while (currNumber > 0)
     {
        digit = currNumber % 10;
        if (digit == 0) return false;
        if (number % digit != 0) return false;
        currNumber = currNumber / 10;
     }
     return true;
   }

   /**
    * @param start starting point for values to be checked
    * Precondition: start > 0
    * @param num the size of the array to be returned
    * Precondition: num > 0
    * @return an array containing the first num
    * integers >= start that are self-divisors
    */
   public static int[] firstNumSelfDivisors(int start,
                                            int num)
   { /* to be implemented in part (b) */ }

   public static void main (String[] args)
   {
     System.out.println("Self divisors for firstNumSelfDivisors(10, 3):");
     for (int n : firstNumSelfDivisors(10, 3))
        System.out.print(n + " ");
     System.out.println();

     System.out.println("Self divisors for firstNumSelfDivisors(22, 5):");
     for (int n : firstNumSelfDivisors(22, 5))
        System.out.print(n + " ");
     System.out.println();
   }
 }
```

### Video - One way to code the solution

There are many possible solutions to this problem.  The video below shows one solution.

▶ 影片：v_selfDivBSol

---

<!-- source: Unit7-Arrays/soundA.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/soundA.html)

## Free Response - Sound A

The following is a free response question from 2011.  It was question 1 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 1.**  Digital sounds can be represented as an array of integer values. For this question, you will write two unrelated methods of the *Sound* class.

A partial declaration of the `Sound` class is shown below.

```java
public class Sound
{
    /** the array of values in this sound; guaranteed not to be null */
    private int[] samples;

    /** Changes those values in this sound that have an amplitude
     *  greater than limit */
     *  Values greater than limit are changed to limit.
     *  @param limit the amplitude limit
     *         Precondition: limit >= 0
     *  @return the number of values in this sound that this
     *         method changed
     */
    public int limitAmplitude(int limit)
    { /* to be implemented in part (a) */ }

    /** Removes all silence from the beginning of this sound.
     *  Silence is represented by a value of 0.
     *  Precondition: samples contains at least one nonzero value
     *  Postcondition: the length of samples reflects the removal
     *               of starting silence
     */
    public void trimSilenceFromBeginning()
    { /* to be implemented in part (b) */ }

    // There may be instance variables, constructors, and methods
    // that are not shown.
}
```

**Part a.** The volume of a sound depends on the amplitude of each value in the sound. The amplitude of a value is its absolute value. For example, the amplitude of -2300 is 2300 and the amplitude of 4000 is 4000.

Write the method `limitAmplitude` that will change any value that has an amplitude greater than the
given limit. Values that are greater than `limit` are replaced with `limit`, and values that are less than
`-limit` are replaced with `–limit`. The method returns the total number of values that were changed in
the array. For example, assume that the array samples has been initialized with the following values.

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/soundTable.png)

When the statement

```java
int numChanges = limitAmplitude(2000);
```

is executed, the value of `numChanges` will be 5, and the array `samples` will contain the following values.

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/soundTable2.png)

### How to Solve This

We will have to loop through each value in the array and compare the value to the limit. We will need to keep track of the number of values changed.

If the current value is greater than the
limit, it should be reset to the limit and the count of the values changed should be incremented.

If the current value is less than the negative of the limit, then it should be reset to the negative of the limit and the count of values should be incremented.

We will have to return the count of values changed.

**❓ 選擇題 `fr_sounda_1`**

Which loop would be best for this problem?

- 　 (a) while  — *You could use a while loop, but if you are looping through all values in an array it is better to use a for loop.  It is easier to make mistakes with a while loop and forget to increment a value in the body of the loop so that the loop eventually stops.*
- ✔ (b) for  — *Use a for loop when you want to loop through all or part of an array and need to change some of the values in the array.*
- 　 (c) for-each  — *You could use a for-each loop to loop through all of the values in the array, but you wouldn't be able to change the values. *

**❓ 選擇題 `fr_sounda_2`**

Which is the correct code for changing the current value to the negative of the limit?

- 　 (a) samples[i].set(-limit);  — *There is no set method on arrays.*
- 　 (b) samples[i] = limit;  — *This would set the value at index i to limit rather than the negative of the limit.  *
- ✔ (c) samples[i] = -limit;  — *This will set the value at index i to the negative of the limit.*

### Mixed Up Code

**🧩 Mixed Up（Parsons）`SoundA`**

The method `limitAmplitude` below contains the correct code for a solution to this problem, but the code blocks are mixed up.  Drag the blocks from the left to the right and put them in order with the correct indentation so that the code would work correctly.

正確順序（標 ✗ 的是干擾方塊）：
```java
public int limitAmplitude(int limit)
{
    int numChanged = 0;
    for (int i = 0; i < samples.length; i++)
    {
        if (samples[i] > limit)
        {
            samples[i] = limit;
            numChanged++;
        } // end first if
        if (samples[i] < -limit)
        {
            samples[i] = -limit;
            numChanged++;
        } // end second if
    } // end for
    return numChanged;
} // end method
```

### Try and Solve Part A

Write the method `limitAmplitude` that will change any value that has an amplitude greater than the
given limit. Values that are greater than `limit` are replaced with `limit`, and values that are less than
`-limit` are replaced with `–limit`. The method returns the total number of values that were changed in
the array.  The `main` method has code to test your solution.

**▶ ActiveCode `FRQSoundA`**（FRQ）

```java
import java.util.Arrays;
public class Sound
{
    // the array of values in this sound; guaranteed not to be null
    private int[] samples = { 40, 2532, 17, -2300, -17, -4000, 2000, 1048, -420, 33, 15, -32, 2030, 3223};

    /** Changes those values in this sound that have an amplitude greater than limit
     *  Values greater than limit are changed to limit.
     *  @param limit the amplitude limit
     *         Precondition: limit >= 0
     *  @return the number of values in this sound that this method changed
     */
    public int limitAmplitude(int limit){
     // Complete this method
    }

    public static void main(String[] args){

        Sound s = new Sound();
        System.out.println("The original array is: " + Arrays.toString(s.samples));
        System.out.println("limitAmplitude(2000) should return 5 " +
                           "and returned " + s.limitAmplitude(2000));
        System.out.println("The changed array is: " + Arrays.toString(s.samples));

    }
}
```

---

<!-- source: Unit7-Arrays/soundB.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/soundB.html)

## Free Response - Sound B

The following is a free response question from 2011.  It was question 1 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 1.**  Digital sounds can be represented as an array of integer values. For this question, you will write two unrelated methods of the *Sound* class.

A partial declaration of the `Sound` class is shown below.

```java
public class Sound
{
 /** the array of values in this sound; guaranteed not to be null */
 private int[] samples;

 /** Changes those values in this sound that have an amplitude
  *  greater than limit */
  *  Values greater than limit are changed to limit.
  *  @param limit the amplitude limit
  *         Precondition: limit >= 0
  *  @return the number of values in this sound that this
  *    method changed
  */
 public int limitAmplitude(int limit)
 { /* to be implemented in part (a) */ }

 /** Removes all silence from the beginning of this sound.
  *  Silence is represented by a value of 0.
  *  Precondition: samples contains at least one nonzero value
  *  Postcondition: the length of samples reflects the
  *                  removal of starting silence
  */
 public void trimSilenceFromBeginning()
 { /* to be implemented in part (b) */ }

 // There may be instance variables, constructors, and methods
 // that are not shown.
}
```

**Part b.** Recorded sound often begins with silence. Silence in a sound is represented by a value of 0.

Write the method `trimSilenceFromBeginning` that removes the silence from the beginning of a
sound. To remove starting silence, a new array of values is created that contains the same values as the
original `samples` array in the same order but without the leading zeros. The instance variable `samples`
is updated to refer to the new array. For example, suppose the instance variable `samples` refers to the
following array.

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/soundTable3.png)

After `trimSilenceFromBeginning` has been called, the instance variable `samples` will refer to the following array.

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/soundTable4.png)

### How to Solve This

1. You will need to loop through each element in the array until you reach a non-zero element. You will also need to keep track of the number of leading zeros.
2. Remember that you must replace the samples array with a new array without the leading zeros.  How do you create an array of a particular size?

**❓ 選擇題 `fr_soundb_1`**

Which loop would be best for this problem?

- ✔ (a) while  — *A while loop is the best choice when you don't know the number of times you need to loop.*
- 　 (b) for  — *You could use a for loop, but typically a while loop is used when you want to loop while a condition is true.*
- 　 (c) for-each  — *A for-each loop would only allow you to loop through all the values, but you first want to loop while there are leading zeros. *

**❓ 選擇題 `fr_soundb_2`**

Which is the correct code for creating an integer array variable named `samples2` and setting it to refer to an array of integers of size `count`?

- 　 (a) int[] samples2;  — *This only declares the variable samples2 which will refer to an array of integers, it doesn't create the array object.*
- 　 (b) int[] samples2 = new Array(count);  — *The new keyword is not used to create an array.*
- ✔ (c) int[] samples2 = new int[count];  — *This will create an array of integers of size count and a variable named samples2 which will refer to that array.*

### Mixed Up Code

**🧩 Mixed Up（Parsons）`SoundB`**

The method `trimSilenceFromBeginning` below contains correct code for one solution to this problem, but it is mixed up.  Drag the code blocks from the left to the right and put them in order with the correct indention so that the code would work correctly.

正確順序（標 ✗ 的是干擾方塊）：
```java
public void trimSilenceFromBeginning()
{
    int i = 0;
    while (this.samples[i] == 0)
    {
        i++;
    } // end while
    int samplesLen = this.samples.length;
    int[] newSamples = new int[samplesLen - i];
    for (int j = 0; j < newSamples.length; j++)
    {
        newSamples[j] = this.samples[j+i];
    } // end for
    this.samples = newSamples;
} // end method
```

### Try and Solve Part B

Finish writing the method `trimSilenceFromBeginning` below that removes the silence from the beginning of a
sound. To remove starting silence, a new array of values is created that contains the same values as the
original `samples` array in the same order but without the leading zeros. The instance variable `samples`
is updated to refer to the new array.

**▶ ActiveCode `FRQSoundB`**（FRQ）

```java
import java.util.Arrays;
public class Sound
{
    /** the array of values in this sound; guaranteed not to be null */
    private int[] samples = {0, 0, 0, 0, -14, 0, -35, -39, 0, -7, 16, 32, 37, 29, 0, 0};

    /** Removes all silence from the beginning of this sound.
     *  Silence is represented by a value of 0.
     *  Precondition: samples contains at least one nonzero value
     *  Postcondition: the length of samples reflects the removal of starting silence
     */
    public void trimSilenceFromBeginning()
    {
      // Complete this method
    }

    public static void main(String[] args)
    {

      Sound s = new Sound();

      System.out.println("The original array of samples is " + Arrays.toString(s.samples));
      s.trimSilenceFromBeginning();
      System.out.println("The new array of samples is " + Arrays.toString(s.samples));
      System.out.println("The length of the new array should be 12 and is " + s.samples.length);
    }
}
```

---

<!-- source: Unit7-Arrays/numberCubeA.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/numberCubeA.html)

## Free Response - Number Cube A

The following is a free response question from 2009.  It was question 1 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 1.**  A statistician is studying sequences of numbers obtained by repeatedly tossing a six-sided number cube. On each side of the number cube is a single number in the range of 1 to 6, inclusive, and no number is repeated on the cube. The statistician is particularly interested in runs of numbers. A run occurs when two or more consecutive tosses of the cube produce the same value. For example, in the following sequence of cube tosses, there are runs starting at positions 1, 6, 12, and 14.

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/numberLine.png)

```java
public class NumberCube
{
    /** @return an integer value between 1 and 6, inclusive
     */
    public int toss()
    { /* implementation not shown */ }

    // There may be instance variables, constructors, and methods not shown.
}
```

**Part a.** Write the method `getCubeTosses` that takes a number cube and a number of tosses as parameters. The
method should return an array of the values produced by tossing the number cube the given number of times.

### How to Solve

You will need to create an array to hold the results of each cube toss.  The size of the array should be the passed number of times you will call `toss`.  You will need to loop that number of times and each time set the value of the array at that index to the result of the `toss`.  Return the array.

**❓ 選擇題 `numbercubea_1`**

Which Java expression correctly generates a random number between 1 and 6?

- ✔ (a) (int) (Math.random() * 6) + 1)  — *This expression correctly generates a random number between 1 and 6.*
- 　 (b) (int) (Math.random() * 6)  — *This expression generates a random number from 0 to 5.  *
- 　 (c) Math.random(6);  — *This isn't valid*

**❓ 選擇題 `numbercubea_2`**

Which of the following correctly creates an array of size numTosses?

- 　 (a) int[] tossArray = new int[];  — *You need to specify the size of the array when you create it.*
- 　 (b) int[] tossArray = new int(numTosses);  — *It should be new int[numTosses].*
- ✔ (c) int[] tossArray = new int[numTosses];  — *This will create an array of size numTosses.*

**❓ 選擇題 `numbercubea_3`**

Which of the following correctly loops numTosses number of times?

- 　 (a) for (int i = 0; i <= numTosses; i++)  — *This will execute numTosses + 1 times.*
- 　 (b) for (int i = 1; i < numTosses; i++)  — *This will execute numTosses - 1 times.*
- ✔ (c) for (int i = 0; i < numTosses; i++)  — *This will execute numTosses times.*

### Mixed Up Code

**🧩 Mixed Up（Parsons）`NumberCubeA`**

The method getCubeTosses below contains the correct code for one solution to this problem, but it is mixed up.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int[] getCubeTosses(NumberCube cube,
                                  int numTosses)
{
    int[] cubeTosses = new int[numTosses];
    for (int i = 0; i < numTosses; i++)
    {
        cubeTosses[i] = cube.toss();
    } // end for
    return cubeTosses;
} // end method
```

### Try and Solve Part A

Write the method `getCubeTosses` that takes a number cube and a number of tosses as parameters. The method should return an array of the values produced by tossing the number cube the given number of times.

**▶ ActiveCode `FRQNumberCubeA`**（FRQ）

```java
import java.util.Arrays;
public class NumberCube
{

    public int toss()
    {
        return (int)( (Math.random() * 6) + 1 );
    }

    public static int[] getCubeTosses(NumberCube cube, int numTosses)
    {
        // Complete this method
    }

    public static void main(String[] args) {
        NumberCube cube = new NumberCube();
        int numTosses = 9;
        int[] tosses = getCubeTosses(cube, numTosses);

        if(tosses.length < numTosses) {
          System.out.println("It looks like you are not returning an array of the correct size:");
          System.out.println(Arrays.toString(tosses));
        } else {
          System.out.println("You returned an array of the correct size:");
          System.out.println(Arrays.toString(tosses));
        }
    }
}
```

---

<!-- source: Unit7-Arrays/numberCubeB.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/numberCubeB.html)

## Free Response - Number Cube B

The following is a free response question from 2009.  It was question 1 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 1.**  A statistician is studying sequences of numbers obtained by repeatedly tossing a six-sided number cube. On each side of the number cube is a single number in the range of 1 to 6, inclusive, and no number is repeated on the cube. The statistician is particularly interested in runs of numbers. A run occurs when two or more consecutive tosses of the cube produce the same value. For example, in the following sequence of cube tosses, there are runs starting at positions 1, 6, 12, and 14.

![](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/Figures/numberLine.png)

```java
public class NumberCube
{
    /** @return an integer value between 1 and 6, inclusive
     */
    public int toss()
    { /* implementation not shown */ }

    // There may be instance variables, constructors, and methods not shown.
}
```

**Part b.** Write the method `getLongestRun` that takes as its parameter an array of integer values representing a
series of number cube tosses. The method returns the starting index in the array of a run of maximum size. A
run is defined as the repeated occurrence of the same value in two or more consecutive positions in the
array.  In the example array shown above there are two runs of length 4.  One starts at index 6 and one at index 14.  The method
may return either of those indicies.

If there are no runs of any value, the method returns -1.

### How to Solve

You are going to need to keep track of the current run length, the maximum run length, the index where the max run started (which should start at -1).  You want to compare one value to an adjacent value
so you will need to be careful that you don't go out of bounds.  If you find two values that are adjacent that are equal then increment the current run length and set the start index.  If the two adjacent values
are not equal then reset the current run length to 0.  Return the starting index of the maximum length run.

### Mixed Up Code

**🧩 Mixed Up（Parsons）`NumberCubeB`**

The method getLongestRun below contains the correct code for one solution to this problem, but it is mixed up.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.

正確順序（標 ✗ 的是干擾方塊）：
```java
public static int getLongestRun(int[] values)
{
    int currentLen = 0;
    int maxLen = 0;
    int maxStart = -1;
    for (int i = 0; i < values.length-1; i++)
    {
        if (values[i] == values[i+1])
        {
            currentLen++;
            if (currentLen > maxLen)
            {
                maxLen = currentLen;
                maxStart = i - currentLen + 1;
            }
        } else {
            currentLen = 0;
        }
    } // end for
    return maxStart;
} // end method
```

### Try and Solve Part B

Write the method `getLongestRun` that takes as its parameter an array of integer values representing a series of number cube tosses. The method returns the starting index in the array of a run of maximum size. A run is defined as the repeated occurrence of the same value in two or more consecutive positions in the array.

**▶ ActiveCode `FRQNumberCubeB`**（FRQ）

```java
public class NumberCube
{

    public static int getLongestRun(int[] values)
    {
        // Complete this method
    }

    public static void main(String[] args){
        int[] values = {3, 5, 6, 6, 3, 6, 4, 4, 4, 2, 6, 4, 1, 1, 1, 1};
        int longestRunIdx = getLongestRun(values);

        if(longestRunIdx != 12){
           System.out.println("Your code does not return the correct index.");

           if(longestRunIdx == 2 || longestRunIdx == 6)
               System.out.println("It is returning the start index of a run, but that run is not the longest.");

           System.out.println("Remember that your code must return the start index of the longest run of tosses.");
        } else {
           System.out.println("Looks like your code works well!");
        }
    }
}
```

---

<!-- source: Unit7-Arrays/arrayExam.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit7-Arrays/arrayExam.html)

## Practice Exam for Arrays

The following problems come from research in computer science education and test your ability to
trace and understand complex code with loops, arrays, and conditionals.
They are used with permission from Raymond Lister of the University of Technology, Sydney, Australia.

Please answer each to the best of your ability.

Click the "Start" button when you are ready to begin the exam, but only then as you can only take the exam once.  Click the "Pause" button to pause the exam (you will not be able to see the questions when the exam is paused).  Click on the "Finish Exam" button at the end only when you are done.  It will display the number correct, number wrong, and number skipped after the "Finish Exam" button.

---

---

---

---

---

---

---
