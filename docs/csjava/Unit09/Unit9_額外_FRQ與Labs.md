# Unit9-2DArray：額外頁面（側欄的 FRQ、Labs、練習考）

---

<!-- source: Unit9-2DArray/CBLabs.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/CBLabs.html)

## College Board  Labs for 2D Arrays

The Picture Lab is a fun lab that you started in 8.2 and could finish now. There is also a new College Board 2019 extension of this lab called the Steganography lab. The teacher guide and the code files are available in the AP Course Audit Portal. This page will eventually include tips to complete the labs.

---

<!-- source: Unit9-2DArray/freeResponse.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/freeResponse.html)

## Free Response Questions

---

<!-- source: Unit9-2DArray/grayImageA.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/grayImageA.html)

## Free Response - Gray Image A

The following is part a of a free response question from 2012.  It was question 4 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 4.**  A grayscale image is represented by a 2-dimensional rectangular array of pixels (picture elements). A pixel is an integer value that represents a shade of gray. In this question, pixel values can be in the range from 0 through 255, inclusive. A black pixel is represented by 0, and a white pixel is represented by 255. The declaration of the `GrayImage` class is shown below.

```java
public class GrayImage
{
   public static final int BLACK = 0;
   public static final int WHITE = 255;

   /** The 2-dimensional representation of this image.
    *  Guaranteed not to be null.
    *  All values in the array are within the range
    *  [BLACK, WHITE], inclusive.
    */
   private int[][] pixelValues;

   /** @return the total number of white pixels in
    *    this image.
    * Postcondition: this image has not been changed.
    */
   public int countWhitePixels()
   { /* to be implemented in part (a) */ }
}
```

**Part a.**  Write the method `countWhitePixels` that returns the number of pixels in the image that contain the value `WHITE`.  For example, assume that `pixelValues` contains the following image.

![](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/Figures/grayImageA.png)
*Figure 1: Example 2D array*

A call to `countWhitePixels` method would return 5 because there are 5 entries (shown in boldface)
that have the value `WHITE`.

```java
public class GrayImage
{
   public static final int BLACK = 0;
   public static final int WHITE = 255;

   /** The 2-dimensional representation of this image.
    *  Guaranteed not to be null.
    *  All values in the array are within the range
    *  [BLACK, WHITE], inclusive.
    */
   private int[][] pixelValues;

   /** @return the total number of white pixels in
    *    this image.
    * Postcondition: this image has not been changed.
    */
   public int countWhitePixels()
   { /* to be implemented in part (a) */ }
}
```

### How to solve this problem

To solve this problem, we will need to loop through the entire 2D array, looking for instances of a `WHITE` pixel, keeping track of our count during the loop.

**❓ 選擇題 `frgia_1`**

Which loop should you use to solve this problem?

- 　 (a) single for each loop  — *This is a two-dimensional array so you would need a nested for-each loop. *
- ✔ (b) nested for loop  — *For a two-dimensional array you can use a nested for loop or you could also use a nested for-each loop.    *
- 　 (c) nested while loop  — *You could use a nested while loop, but since you know the numbers of rows and columns a nested for loop is usually better since with a while loop you could forget to increment the row or column index.*

Looping through a 2D array is more complicated than the simple arrays we usually see, requiring nested for loops. Check out the code below, which displays how nested for loops work to display a block of numbers.

**▶ ActiveCode `lcfrgia1`**（FRQ）

```java
public class Test
{
   public static void main(String[] args)
   {
     for (int i = 0; i < 5; i++) {
       for (int j = 0; j < 5; j++) {
         System.out.print(j);
       }
       System.out.println();
     }
   }
}
```

Try to write the code for the method `countWhitePixels`. When you are ready click "Run" to test your solution.

**▶ ActiveCode `lcfrgia2`**（FRQ）

```java
public class GrayImage
{
   public static final int BLACK = 0;
   public static final int WHITE = 255;

   /** The 2-dimensional representation of this image.
    *  Guaranteed not to be null.
    *  All values in the array are within the range
    *  [BLACK, WHITE], inclusive.
    */
   private int[][] pixelValues;

   /** constructor that takes a 2D array */
   public GrayImage(int[][] theArray)
   {
      pixelValues = theArray;
   }

   /** @return the total number of white pixels in
    *    this image.
    * Postcondition: this image has not been changed.
    */
   public int countWhitePixels()
   {

   }

   /** main for testing */
   public static void main (String[] args)
   {
     int[][] values = { {255, 184, 178, 84, 129},
                       {84, 255, 255, 130, 94},
                       {78, 255, 0, 0, 78},
                       {84, 130, 255, 130, 84}};
     GrayImage image = new GrayImage(values);
     System.out.println("count white should be 5 and is " +
                        image.countWhitePixels());
   }
}
```

### Video - One way to code the solution

The following video is also on YouTube at https://youtu.be/Rx4bPs0wkxU.  It walks through coding a solution.

▶ 影片：https://www.youtube.com/watch?v=Rx4bPs0wkxU

---

<!-- source: Unit9-2DArray/grayImageB.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/grayImageB.html)

## Free Response - Gray Image B

The following is part b of a free response question from 2012.  It was question 4 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 4.**  A grayscale image is represented by a 2-dimensional rectangular array of pixels (picture elements). A pixel is an integer value that represents a shade of gray. In this question, pixel values can be in the range from 0 through 255, inclusive. A black pixel is represented by 0, and a white pixel is represented by 255. The declaration of the `GrayImage` class is shown below.

```java
public class GrayImage
{
   public static final int BLACK = 0;
   public static final int WHITE = 255;

   /** The 2-dimensional representation of this image.
    *  Guaranteed not to be null.
    *  All values in the array are within the range
    *  [BLACK, WHITE], inclusive.
    */
   private int[][] pixelValues;

   /** Processes this image in row-major order and
    *  decreases the value of each pixel at position (row, col)
    *  by the value of the pixel at position (row + 2, col + 2)
    *  if it exists.
    * Resulting values that would be less than BLACK are replaced
    *   by BLACK.
    * Pixels for which there is no pixel at
    *   position (row + 2, col + 2) are unchanged.
    */
   public void processImage()
   { /* to be implemented in part (b) */ }
}
```

**Part b.**  Write the method `processImage` that modifies the image by changing the values in the instance variable `pixelValues` according to the following description. The pixels in the image are processed one at a time in row-major order. Row-major order processes the first row in the array from left to right and then processes the second row from left to right, continuing until all rows are processed from left to right. The first index of `pixelValues` represents the row number, and the second index represents the column number.

The pixel value at position (row, col) is decreased by the value at position (row + 2, col + 2) if such a position exists. If the result of the subtraction is less than the value `BLACK`, the pixel is assigned the value of `BLACK`. The values of the pixels for which there is no pixel at position (row + 2, col + 2) remain unchanged. You may assume that all the original values in the array are within the range [`BLACK`, `WHITE`], inclusive.

The following diagram shows the contents of the instance variable `pixelValues` before and after a call
to `processImage`. The values shown in boldface represent the pixels that could be modified in a
grayscale image with 4 rows and 5 columns.

![](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/Figures/grayImageB.png)
*Figure 1: Example before and after a call to processImage*

```java
public class GrayImage
{
   public static final int BLACK = 0;
   public static final int WHITE = 255;

   /** The 2-dimensional representation of this image.
    *  Guaranteed not to be null.
    *  All values in the array are within the range
    *  [BLACK, WHITE], inclusive.
    */
   private int[][] pixelValues;

   /** Processes this image in row-major order and
    *  decreases the value of each pixel at position (row, col)
    *  by the value of the pixel at position (row + 2, col + 2)
    *  if it exists.
    * Resulting values that would be less than BLACK are replaced
    *   by BLACK.
    * Pixels for which there is no pixel at
    *   position (row + 2, col + 2) are unchanged.
    */
   public void processImage()
   { /* to be implemented in part (b) */ }
}
```

### How to solve this problem

Once again, this problem starts with looping through the array of pixels, using a nested for loop for the 2D array. As we loop we will need to subtract pixel values from one another.

**❓ 選擇題 `frgib_1`**

Which is the simplest way to subtract one integer value from another integer value?

- 　 (a) result = int1 - int2;  — *While the syntax here is correct, there's an even simpler way to execute subtraction that doesn't create a new variable.*
- ✔ (b) int1 -= int2;  — *The "-=" syntax correct subtracts int2 from int1, without creating an additional variable, which is ideal in our solution for this problem.*
- 　 (c) int1.subtract(int2);  — *Because the pixels are of primitive type "int,"  there is not subtract() method which can be executed in this case.*

When comparing our pixel values to values deeper in the array, we need to be careful to correctly set the terminating conditions on the for loops. The code below prints out the pixel value at position (row, col) after it is decreased by the value at position (row + 2, col + 2), but what if (row+2,col+2) is beyond the array bounds? Can you fix the terminating conditions of the loops so that we do not go beyond the array bounds? You can step through the code using the Java Visualizer.

**▶ ActiveCode `lcfrgib3`**（FRQ）

```java
public class Test
{
   public static void main(String[] args)
   {
     int[][] values = { {9, 8, 7, 6, 5},
                       {7, 6, 5, 4, 3},
                       {4, 3, 2, 1, 0},
                       {4, 3, 2, 1, 0}};
     for (int i = 0; i < values.length; i++)
     {
       for (int j = i; j < values[i].length; j++)
       {
         System.out.print(values[i][j] - values[i+2][j+2]);
       }
       System.out.println();
     }
   }
}
```

Try to write the code for the method `processImage`. When you are ready click "Run" to test your solution.

**▶ ActiveCode `lcfrgib4`**（FRQ）

```java
public class GrayImage
{
   public static final int BLACK = 0;
   public static final int WHITE = 255;

   /** The 2-dimensional representation of this image.
    *  Guaranteed not to be null.
    *  All values in the array are within the range
    *  [BLACK, WHITE], inclusive.
    */
   private int[][] pixelValues;

   /** constructor that takes a 2D array */
   public GrayImage(int[][] theArray)
   {
      pixelValues = theArray;
   }

   /** Processes this image in row-major order and
    *  decreases the value of each pixel at position (row, col)
    *  by the value of the pixel at position (row + 2, col + 2)
    *  if it exists.
    * Resulting values that would be less than BLACK are replaced
    *   by BLACK.
    * Pixels for which there is no pixel at
    *   position (row + 2, col + 2) are unchanged.
    */
   public void processImage()
   {

   }

   public void printValues()
   {
     for (int r = 0; r < pixelValues.length; r++)
     {
       for (int c = 0; c < pixelValues[0].length; c++)
       {
         System.out.print(pixelValues[r][c] + ", ");
       }
       System.out.println();
     }
   }

   /** main for testing */
   public static void main (String[] args)
   {
     int[][] values = { {221, 184, 178, 84, 135},
                       {84, 255, 255, 130, 84},
                       {78, 255, 0, 0, 78},
                       {84, 130, 255, 130, 84}};
     GrayImage image = new GrayImage(values);
     image.printValues();
     image.processImage();
     System.out.println("after process image");
     image.printValues();
   }
}
```

### Video - One way to code the solution

The following video is also on YouTube at https://youtu.be/8j34xQkjsJI.  It walks through coding a solution.

▶ 影片：https://www.youtube.com/watch?v=8j34xQkjsJI

---

<!-- source: Unit9-2DArray/routeCipherA.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/routeCipherA.html)

## Free Response - Route Cipher A

The following is a free response question from 2011.  It was question 4 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 4.**  In this question you will write two methods for a class `RouteCipher` that encrypts (puts into a coded form) a message by changing the order of the characters in the message. The route cipher fills a two-dimensional array with single-character substrings of the original message in row-major order, encrypting the message by retrieving the single-character substrings in column-major order.

For example, the word "Surprise" can be encrypted using a 2-row, 4-column array as follows.

![](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/Figures/routeCipherFig.png)

An incomplete implementation of the `RouteCipher` class is shown below.

```java
public class RouteCipher
{
  /** A two-dimensional array of single-character strings,
   instantiated in the constructor */
  private String[][] letterBlock;

  /** The number of rows of letterBlock, set by the constructor */
  private int numRows;

  /** The number of columns of letterBlock, set by the constructor */
  private int numCols;

  /** Places a string into letterBlock in row-major order.
  *   @param str the string to be processed
  *   Postcondition:
  *     if str.length() < numRows * numCols, "A" in each unfilled cell
  *     if str.length() > numRows * numCols, trailing characters are ignored
  */
  private void fillBlock(String str)
  { /* to be implemented in part (a) */ }

  /** Extracts encrypted string from letterBlock in column-major order.
  *   Precondition: letterBlock has been filled
  *   @return the encrypted string from letterBlock
  */
  private String encryptBlock()
  { /* implementation not shown */ }

  /** Encrypts a message.
  *   @param message the string to be encrypted
  *   @return the encrypted message;
  *           if message is the empty string, returns the empty string
  */
  public String encryptMessage(String message)
  { /* to be implemented in part (b) */ }

  // There may be instance variables, constructors, and methods that are not shown
}
```

**Part a.**
Write the method `fillBlock` that fills the two-dimensional array `letterBlock` with one-character strings from the string passed as parameter `str`.

The array must be filled in row-major order—the first row is filled from left to right, then the second row is filled from left to right, and so on, until all rows are filled.

If the length of the parameter `str` is smaller than the number of elements of the array, the string "A" is placed in each of the unfilled cells. If the length of `str` is larger than the number of elements in the array, the trailing characters are ignored.

For example, if `letterBlock` has 3 rows and 5 columns and `str` is the string "Meet at noon", the resulting contents of `letterBlock` would be as shown in the following table.

![](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/Figures/routeCipherTable.png)

If `letterBlock` has 3 rows and 5 columns and `str` is the string "Meet at midnight", the resulting contents of `letterBlock` would be as shown in the following table.

![](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/Figures/routeCipherTable2.png)

The following expression may be used to obtain a single-character string at position `k` of the string `str`.

```java
str.substring(k, k + 1)
```

### How to Solve This

1. You will need to access each element in the `letterBlock` array. What type of loop will you use?
2. The `letterBlock` array has two dimensions. How many loops will you use?
3. Remember the String methods.

### The Algorithm

**🧩 Mixed Up（Parsons）`RouteCipherA`**

The method fillBlock below contains the correct code for one solution to this problem, but it is mixed up and contains extra blocks that are not needed.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.

正確順序（標 ✗ 的是干擾方塊）：
```java
private void fillBlock(String str) {
  int pos = 0;
  for (int r = 0; r < this.numRows; r++ ) {
      for (int c = 0; c < this.numCols; c++ ) {
          if (pos < str.length()) {
              String subStr = str.substring(pos, pos+1);
              this.letterBlock[r][c] = subStr;
              pos++;
          } else {
              this.letterBlock[r][c] = "A";
          } // end else block
      } // end inner for
  } // end outer for
} // end method
```

### Solve Part A

Complete the method `fillBlock` below.

**▶ ActiveCode `FRQRouteCipherA`**（FRQ）

```java
public class RouteCipher
{
  /** A two-dimensional array of single-character strings, instantiated in the constructor */
  public String[][] letterBlock;

  /** The number of rows of letterBlock, set by the constructor */
  private int numRows;

  /** The number of columns of letterBlock, set by the constructor */
  private int numCols;

  public RouteCipher(int r, int c){
   this.letterBlock = new String[r][c];
   this.numRows = r;
   this.numCols = c;
  }

  /** Places a string into letterBlock in row-major order.
  *   @param str the string to be processed
  *   Postcondition:
  *     if str.length() < numRows * numCols, "A" in each unfilled cell
  *     if str.length() > numRows * numCols, trailing characters are ignored
  */
  public void fillBlock(String str){
   // Complete this method
  }

  /** Extracts encrypted string from letterBlock in column-major order.
  *   Precondition: letterBlock has been filled
  *   @return the encrypted string from letterBlock
  */
  private String encryptBlock()
  { return ""; }

  /** Encrypts a message.
  *   @param message the string to be encrypted
  *   @return the encrypted message;
  *           if message is the empty string, returns the empty string
  */
  public String encryptMessage(String message)
  { return ""; }

  public static void main(String[] args){

   boolean test1 = false;
   RouteCipher ciph = new RouteCipher(3, 3);

   ciph.fillBlock("There's 1");

   if((ciph.letterBlock[0][2]).equals("e") && (ciph.letterBlock[2][1]).equals(" "))
     test1 = true;
   else
     System.out.println("Oops! Looks like your code doesn't properly insert the given String.\n");

   if(test1)
     System.out.println("Looks like your code works well!");
   else
     System.out.println("Make a few changes, please.");

  }
}
```

---

<!-- source: Unit9-2DArray/routeCipherB.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/routeCipherB.html)

## Free Response - Route Cipher B

The following is a free response question from 2011.  It was question 4 on the exam.  You can see all the free response questions from past exams at https://apstudents.collegeboard.org/courses/ap-computer-science-a/free-response-questions-by-year.

**Question 4.**  In this question you will write two methods for a class `RouteCipher` that encrypts (puts into a coded form) a message by changing the order of the characters in the message. The route cipher fills a two-dimensional array with single-character substrings of the original message in row-major order, encrypting the message by retrieving the single-character substrings in column-major order.

For example, the word "Surprise" can be encrypted using a 2-row, 4-column array as follows.

![](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/Figures/routeCipherFig.png)

An incomplete implementation of the `RouteCipher` class is shown below.

```java
public class RouteCipher
{
  /** A two-dimensional array of single-character strings,
  instantiated in the constructor */
  private String[][] letterBlock;

  /** The number of rows of letterBlock, set by the constructor */
  private int numRows;

  /** The number of columns of letterBlock, set by the constructor */
  private int numCols;

  /** Places a string into letterBlock in row-major order.
  *   @param str the string to be processed
  *   Postcondition:
  *     if str.length() < numRows * numCols, "A" in each unfilled cell
  *     if str.length() > numRows * numCols, trailing characters are ignored
  */
  private void fillBlock(String str)
  { /* to be implemented in part (a) */ }

  /** Extracts encrypted string from letterBlock in column-major order.
  *   Precondition: letterBlock has been filled
  *   @return the encrypted string from letterBlock
  */
  private String encryptBlock()
  { /* implementation not shown */ }

  /** Encrypts a message.
  *   @param message the string to be encrypted
  *   @return the encrypted message;
  *           if message is the empty string, returns the empty string
  */
  public String encryptMessage(String message)
  { /* to be implemented in part (b) */ }

  // There may be instance variables, constructors, and methods that are not shown
}
```

**Part b.**
Write the method `encryptMessage` that encrypts its string parameter message. The method builds an encrypted version of message by repeatedly calling `fillBlock` with consecutive, non-overlapping substrings of `message` and concatenating the results returned by a call to `encryptBlock` after each call to `fillBlock`. When all of `message` has been processed, the concatenated string is returned. Note that if `message` is the empty string, `encryptMessage` returns an empty string.

The following example shows the process carried out if `letterBlock` has 2 rows and 3 columns and `encryptMessage("Meet at midnight")` is executed.

![](https://runestone.academy/ns/books/published/csjava/Unit9-2DArray/Figures/routeCipherFig2.png)

In this example, the method returns the string "Mte eati dmnitgAhA".

Assume that `fillBlock` and `encryptBlock` methods work as specified. Solutions that reimplement the functionality of one or both of these methods will not receive full credit.

### How to Solve This

1. You will need to loop through the message. What type of loop will you use?
2. Remember that you will need to call the `encryptBlock` method.

### The Algorithm

**🧩 Mixed Up（Parsons）`RouteCipherB`**

The method encryptMessage below contains the correct code for one solution to this problem, but it is mixed up and contains extra blocks that are not needed.  Drag the needed code from the left to the right and put them in order with the correct indention so that the code would work correctly.

正確順序（標 ✗ 的是干擾方塊）：
```java
public String encryptMessage(String message) {
  String encryptedMessage = "";
  int chunkSize = this.numRows * this.numCols;
  while (message.length() > 0) {
    if (chunkSize > message.length()) {
      chunkSize = message.length();
    } // end if
    fillBlock(message);
    encryptedMessage += encryptBlock();
    message = message.substring(chunkSize);
  } // end while
  return encryptedMessage;
} // end method
```

### Solve Part B

Complete method `encryptMessage` below.

**▶ ActiveCode `FRQRouteCipherB`**（FRQ）

```java
public class RouteCipher
{
  /** A two-dimensional array of single-character strings,
  instantiated in the constructor */
  private String[][] letterBlock;

  /** The number of rows of letterBlock, set by the constructor */
  private int numRows;

  /** The number of columns of letterBlock, set by the constructor */
  private int numCols;

  private int counter = 0;

  public RouteCipher(int r, int c){
   letterBlock = new String[r][c];
   this.fillBlock("Meet at midnight");
   this.numRows = r;
   this.numCols = c;
  }

  /** Places a string into letterBlock in row-major order.
  *   @param str the string to be processed
  *   Postcondition:
  *     if str.length() < numRows * numCols, "A" in each unfilled cell
  *     if str.length() > numRows * numCols, trailing characters are ignored
  */
  private void fillBlock(String str)
  {
  int pos = 0;
  for (int r = 0; r < this.numRows; r++ ) {
    for (int c = 0; c < this.numCols; c++ ) {
      if (pos < str.length()) {
        this.letterBlock[r][c] = str.substring(pos, pos+1);
        pos++;
      } else {
        this.letterBlock[r][c] = "A";
      } // end else block
    } // end inner for
  } // end outer for
  }

  /** Extracts encrypted string from letterBlock in column-major order.
  *   Precondition: letterBlock has been filled
  *   @return the encrypted string from letterBlock
  */
  private String encryptBlock()
  {
   return "Mte ea";
  }

  /** Encrypts a message.
  *   @param message the string to be encrypted
  *   @return the encrypted message;
  *           if message is the empty string, returns the empty string
  */
  public String encryptMessage(String message){
   // Complete this method
  }

  public static void main(String[] args){

   RouteCipher ciph = new RouteCipher(2, 3);
   if(ciph.encryptMessage("Meet at midnight").substring(0, 6).equals("Mte ea"))
     System.out.println("Looks like your code works well!");
   else
     System.out.println("Oops! Make a few changes to your code, please.");
  }
}
```

---

---

---

---
