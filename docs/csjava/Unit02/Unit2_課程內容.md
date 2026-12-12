# Unit2-Using-Objects：課程內容（本書正式章節，依目錄順序）

來源：RunestoneInteractive/csjava（Runestone CSJava 的原始檔），自動轉成 Markdown。互動元件（程式、選擇題、Parsons、填空）都保留了題目與答案。

---

<!-- source: Unit2-Using-Objects/topic-2-1-objects-intro-turtles.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/topic-2-1-objects-intro-turtles.html)

## Objects - Instances of Classes

![](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/turtleOOD.png)

Java is an **object-oriented programming** language.  In object-oriented programming, we group the
data attributes and the behaviors/methods that use them together into objects, like the Turtle object on the left.

**Objects** are created from a **class** definition in the code, and they are **instances** of a class.
In this unit, you will learn to use objects created from classes like Turtle and String that were
written by other programmers. You will learn to write code to create your own classes in a later lesson.

### Intro to Objects with Turtles

![](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/mindstorms_turtle.jpg)

In the 1960s, an educational programming language called **Logo** was developed. It is best known for teaching programming with turtles! The turtles were graphical or robotic turtles that were controlled with simple commands like go forward or turn right. Here's a photo of a robot turtle from the 1960s.  The turtle had a pen attached to it. The student-programmers would steer the robot around using simple commands to create drawings with their code.

 **Coding Exercise:**

Today, we can play with virtual turtles in a graphical world. Below is a sample Java program that works with Turtle objects.

**▶ ActiveCode `code2_1_1`**（課文內練習，有自動測試）

Run the code below to see what the following program does.
If the code below does not work for you, you can also see the code in
action at this repl link (refresh page after forking if it gets stuck).
Repl.it prefers the class to be named "Main".   You can also
download the files github to use in your own IDE.

NOTE: The CodeLens Visualizer will not work with graphics programs.
```java
public class TurtleGraphics
{
  public static void main(String[] args)
  {
      World world = new World(300,300);
      Turtle yertle = new Turtle(world);

      yertle.forward();
      yertle.turnLeft();
      yertle.forward();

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
        super("TurtleTest1");
    }

    @Test
    public void test1()
    {
        boolean passed = getResults("true", "true", "main()");
        assertTrue(passed);
    }
}
```

</details>

The program above creates a `World` object, which is a
graphical window of size 300x300 pixels.  The program then creates a `Turtle` object
named `yertle` and places the turtle in the center of the world.  The code
asks `yertle` to go forward, turn left, and then go forward again.
The code does not indicate how much to go forward, so the turtle moves 100 pixels by default. A turtle
has a pen that traces its path as it moves. Notice that a world was first
created and then a turtle.  Turtles are created to draw in a specific graphical window.
`World` and `Turtle` are two Java classes that are not part of the core Java language.
The program relies on a separate library of Java code that defines both classes.

> **Note**
> The last line of code `world.show(true);` is important.
> If you forget this line of code, the program won't display the graphical window.

 **Check your understanding**

**❓ 選擇題 `q2_1_1`**

Each turtle has an attribute to keep track of its heading, which is the direction it is facing.
Which way does a turtle face when it is first created?  Run the program and notice the direction
when it first moves forward.

- ✔ (a) North  — *Turtles start off facing north which is toward the top of the page.*
- 　 (b) South  — *Which way does yertle first move in the example above?*
- 　 (c) East  — *Which way does yertle first move in the example above?*
- 　 (d) West  — *Which way does yertle first move in the example above?*

A computer doesn't automatically know what we mean by a turtle or world.  We have to write Java classes to define what we
mean.  You can think of a **class** as a classification or blueprint. A class defines the data (attributes) and behavior (methods) of a set of objects.
The following picture has lots of cats.  Each cat is a different object, but they share the same attributes and behaviors that make up a cat.

![](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/cats2.png)

In our program we use a Java class called `Turtle`, which defines the data that every drawing-capable turtle knows about
itself called **attributes**,
such as its position (x,y coordinates), heading, pen color, width,
height, shell color, and visibility. The set of attribute values for an object is also referred to as object state.  The `Turtle` class also defines
what turtle objects can do using **methods** like `turnLeft()` and `forward()`, as well as many other methods that we will
eventually explore. Methods are often used to change the attribute values.

The **dot operator** (.) is used to run an object's method.
For example, `yertle.forward()` tells the turtle referenced by the variable `yertle` to go `forward`.
It doesn't say how much to go forward, so it goes 100 pixels by default.
The parentheses `()` after a method name are there in case you need to give
the method some data to do its job, for example to go forward 50 pixels
instead of 100. You would do this using the code `yertle.forward(50);`.

 **Coding Exercise:**

**▶ ActiveCode `code2_1_2`**（課文內練習，有自動測試）

You can create many objects of a class. In the code below, two turtle objects are created and
referenced by different variable names: `yertle` and `myrtle`.  Each turtle object
is automatically given a different color pen for drawing its path.
Notice each method call to forward, turnLeft and
turnRight is prefaced with either variable `yertle` or variable `myrtle`, which allows each
turtle to move and turn independently.
```java
public class TurtleGraphics2
{
  public static void main(String[] args)
  {
      World world = new World(300,300);
      Turtle yertle = new Turtle(world);
      Turtle myrtle = new Turtle(world);

      yertle.forward();
      yertle.turnLeft();
      yertle.forward();

      myrtle.turnRight();
      myrtle.forward();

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
        super("TurtleGraphics2");
    }

    @Test
    public void test1()
    {
        boolean passed = getResults("true", "true", "main()");
        assertTrue(passed);
    }

}
```

</details>

 **Check your understanding**

**❓ 選擇題 `q2_1_2`**

What specifies the behavior for objects of a class in Java?

- 　 (a) attributes  — *attributes specify the data that an object keeps track of.*
- ✔ (b) methods  — *Methods specify the behavior of all objects of a class.*
- 　 (c) class  — *While the class does specify the behavior of all objects created by that class, what part of a class specifies the behavior?*
- 　 (d) object  — *The object behavior is specified by the methods in the class that created the object.*

**❓ 選擇題 `q2_1_3`**

What specifies the data or state for an object in Java?

- ✔ (a) attributes  — *attributes specify the data that an object keeps track of.*
- 　 (b) methods  — *Methods specify the behavior of all objects of a class.*
- 　 (c) class  — *While the class does specify the data or state that all objects of the class keep track of, what part of the class stores the data?*
- 　 (d) object  — *The object data or state is stored in the attributes of the object.  The attributes are defined in the class.*

**❓ 選擇題 `q2_1_4`**

What type of thing is referenced by the variable yertle?

- ✔ (a) object  — *Yes, yertle is an object of the Turtle class.*
- 　 (b) class  — *A class defines the data and behavior for all objects of that type.*
- 　 (c) attribute  — *An attribute is something the object knows about itself.*
- 　 (d) method  — *A method is something an object can do like go forward.*

**❓ 選擇題 `q2_1_5`**

What type of thing is turnLeft?

- 　 (a) object  — *An object has data and behavior.*
- 　 (b) class  — *A class defines the data and behavior for all objects of that type.*
- 　 (c) attribute  — *An attribute is something the object knows about itself.*
- ✔ (d) method  — *A method is something an object can do like turn right.*

**❓ 選擇題 `q2_1_6`**

What type of thing is the position of a turtle in a world?

- 　 (a) object  — *An object has data and behavior.*
- 　 (b) class  — *A class defines the data and behavior for all objects of that type.*
- ✔ (c) attribute  — *An attribute is something the object knows about itself like its position.*
- 　 (d) method  — *A method is something an object can do like turn left.*

**❓ 選擇題 `q2_1_7`**

Which attribute does the turnLeft method alter?

- 　 (a) Position  — *Incorrect. Position (x,y coordinate) is not altered when the turtle turns.*
- ✔ (b) Heading  — *Correct. *
- 　 (c) Pen Color  — *Incorrect. Pen color is not altered when the turtle turns.*
- 　 (d) Visible  — *Incorrect. Visibility is not altered when the turtle turns.*

**❓ 選擇題 `q2_1_8`**

Which attribute does the forward method alter?

- ✔ (a) Position  — *Correct. *
- 　 (b) Heading  — *Incorrect. Heading (direction) is not altered when the turtle moves forward.*
- 　 (c) Pen Color  — *Incorrect. Pen color is not altered when the turtle moves forward.*
- 　 (d) Visible  — *Incorrect. Visibility is not altered when the turtle moves forward.*

**❓ 選擇題 `q2_1_9`**

How many objects can you create from a class in Java?

- 　 (a) 1  — *There is one definition of a class, but the class can create as many objects as are needed.*
- 　 (b) 10  — *There is no limit on the number of objects you can create from a class.*
- 　 (c) 1000  — *There is no limit on the number of objects you can create from a class.*
- ✔ (d) As many as you need  — *You can create as many objects as you need from one class.*

**🧩 Mixed Up（Parsons）`q2_1_10`**

The following program uses a turtle to draw a sort-of sideways capital L as shown to the
left, <img src="../_static/turtleForwardLeftForward.png" width="150" align="left" hspace="10" vspace="5" />
but the lines are mixed up.  The program should do all necessary
set-up: start the class definition, start the main method, and create a world and turtle.
Then it should ask the turtle to turn right, go forward, turn left, and then go forward 50 pixels.
Next, it should ask the world to show itself.  Finally, it should close the main method
and class definition. We have added a compass to the picture to indicate the directions
north, south, west, and east.   Drag the needed blocks of statements from the left column to the right column and put them in the right order.
There are **three extra blocks** that are not needed in a correct solution.
Then click on *Check Me* to see if you are right. You will be told if
any of the lines are in the wrong order or are the wrong blocks.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class TurtleExample3 {
    public static void main(String[] args) {
        World world = new World(300,300);
        Turtle yertle = new Turtle(world);
        yertle.turnRight();
// ✗ 干擾方塊：yertle.right();
        yertle.forward();
// ✗ 干擾方塊：yertle.forward()
        yertle.turnLeft();
        yertle.forward(50);
        world.show(true);
// ✗ 干擾方塊：world.show(True);
    } // end main
} // end class
```

**🧩 Mixed Up（Parsons）`q2_1_11`**

The following program uses a turtle to draw the picture shown to the left, <img src="../_static/turtleTurnForwardRightForward.png" width="150" align="left" hspace="10" vspace="5" /> but the lines are mixed up.  The program should do all necessary set-up: start the class definition, start the main method, and create a world and turtle. Then it should ask the turtle to turn 45 degrees, go forward 100 pixels, turn right, and then go forward 50 pixels. Next, it should ask the world to show itself. Finally, it should close the main method and class definition. We have added a compass to the picture to indicate the directions north, south, west, and east.   Drag the needed blocks of statements from the left column to the right column and put them in the right order.  There are **three extra blocks** that are not needed in a correct solution.  Then click on *Check Me* to see if you are right. You will be told if any of the lines are in the wrong order or are the wrong blocks.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class TurtleExample4 {
    public static void main(String[] args) {
        World world = new World(300,300);
        Turtle yertle = new Turtle(world);
        yertle.turn(45);
// ✗ 干擾方塊：yertle.turnRight(45);
        yertle.forward(100);
        yertle.turnRight();
        yertle.forward(50);
// ✗ 干擾方塊：yertle.forward(50;
        world.show(true);
// ✗ 干擾方塊：world.show(true)
    } // end main
} // end class
```

###  Programming Challenge : Turtle Drawing

Create a `Turtle` object below and have it draw a shape.
For example, have it draw a square. In the next lessons, we will
draw more complicated shapes. Here are some simple turtle methods that you could use:

- `forward();`
- `turnLeft();`
- `turnRight();`
- `backward();`

After writing your code below, if you'd like your own copy, you can open this repl link,
copy in your code, and save it in your own repl.it account.  Keep in mind Repl.it prefers the class to be named "Main".

**▶ ActiveCode `code2_1_3`**（Programming Challenge，有自動測試）

```java
public class TurtleChallenge
{
  public static void main(String[] args)
  {
      World world = new World(500,500);
      // 1. Create a Turtle object in the world

      // 2. Have the turtle draw a square

      // 3. Play around!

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
        super("TurtleChallenge");
    }

    @Test
    public void test1()
    {
        String code = getCode();
        String expect = "new Turtle(world)";

        int count = countOccurences(code, expect);

        boolean passed = count >= 1;

        passed = getResults("1+ Turtle(s)", "" + count  + " Turtle(s)", "At least 1 Turtle", passed);
        assertTrue(passed);
    }

    @Test
    public void test2()
    {
        String code = getCode();
        String right = ".turnRight()";
        String left  = ".turnLeft()";

        int countR = countOccurences(code, right);
        int countL = countOccurences(code, left);
        int count = countR + countL;

        boolean passed = countR >= 3 || countL >= 3;

        passed = getResults("3+ turns", "" + count  + " turns(s)", " square (3 right or left turns)", passed);
        assertTrue(passed);
    }

    @Test
    public void test3()
    {
        String code = getCode();
        String forwards = ".forward";
        String backwards = ".backward";

        int forward = countOccurences(code, forwards);
        int backward = countOccurences(code, backwards);
        int moves = forward + backward;

        boolean passed = forward >= 4 || backward >= 4 ;

        passed = getResults("4+ moves", "" + moves  + " move(s)", " square (4 moves total)", passed);
        assertTrue(passed);
    }

}
```

</details>

### Summary

There are many classes that are part of the Java language,
in this textbook we will work with a subset of Java classes (`String`, `Math`, `System`, `ArrayList`).
The `Turtle` and `World` classes belong to a separate library and are not part of the standard Java library classes.

The real power of Java is the ability to create your own classes (define your own types).
A subsequent lesson covers how to create your own classes.

- A **class** defines a new data type (a classification). It is the formal implementation, or blueprint, of the *attributes* and *behaviors* of the objects of that class.

- An **object** is a specific instance of a class with defined attributes. Objects are declared as variables of a class type.

- An **attribute** is data the object knows about itself. For example a turtle object knows the direction it is facing.

- A **method** is something that an object can do.  For example a turtle object can go forward 100 pixels.

- An **abstract data type** is a definition of the attributes and methods for all objects of a type (of the same class).

- An **instance variable** is another name for an attribute, which is data an object knows about itself such as its position.

**資料檔 `turtleClasses.jar`**
```
  import java.awt.Image;
  import java.awt.image.BufferedImage;

  /**
   * Interface to describe a digital picture.  A digital picture can have an
   * associated file name.  It can have a title.  It has pixels
   * associated with it and you can get and set the pixels.  You
   * can get an Image from a picture or a BufferedImage.  You can load
   * it from a file name or image.  You can show a picture.  You can
   * explore a picture.  You can create a new image for it.
   *
   * @author Barb Ericson ericson@cc.gatech.edu
   */
  public interface DigitalPicture
  {
    public String getFileName(); // get the file name that the picture came from
    public String getTitle(); // get the title of the picture
    public void setTitle(String title); // set the title of the picture
    public int getWidth(); // get the width of the picture in pixels
    public int getHeight(); // get the height of the picture in pixels
    public Image getImage(); // get the image from the picture
    public BufferedImage getBufferedImage(); // get the buffered image
    public int getBasicPixel(int x, int y); // get the pixel information as an int
    public void setBasicPixel(int x, int y, int rgb); // set the pixel information
    public Pixel getPixel(int x, int y); // get the pixel information as an object
    public Pixel[] getPixels(); // get all pixels in row-major order
    public Pixel[][] getPixels2D(); // get 2-D array of pixels in row-major order
    public void load(Image image); // load the image into the picture
    public boolean load(String fileName); // load the picture from a file
    public void show(); // show the picture
    public boolean write(String fileName); // write out a file
  }
  import java.awt.Graphics;

  /**
   * Interface to used to communicate between a model
   * and its display
   *
   * Copyright Georgia Institute of Technology 2004
   * @author Barb Ericson ericson@cc.gatech.edu
   */
  public interface ModelDisplay
  {
    /** method to notify the thing that displays that
     * the model has changed */
    public void modelChanged();

    /** method to add the model to the world
     * @param model the model object to add */
    public void addModel(Object model);

    /**
     * Method to remove the model from the world
     * @param model the model object to remove */
    public void remove(Object model);

    /**
     * Method that returns the graphics context
     * for this model display
     * @return the graphics context
     */
    public Graphics getGraphics();

    /**
     * Method to clear the background
     */
    public void clearBackground();

    /** Method to get the width of the display
     * @return the width in pixels of the display
     */
    public int getWidth();

    /** Method to get the height of the display
     * @return the height in pixels of the display
     */
    public int getHeight();
  }
  import java.awt.*;
  import java.awt.geom.*;

  /**
   * This class represents a displayable path segment
   * it has a color, width, and a Line2D object
   * Copyright Georgia Institute of Technology 2005
   * @author Barb Ericson ericson@cc.gatech.edu
   */
  @SuppressWarnings("unchecked")
  public class PathSegment
  {
    //////////////// fields /////////////////////
    private Color color;
    private int width;
    private Line2D.Float line;

    //////////////// constructors ///////////////

    /**
     * Constructor that takes the color, width,
     * and line
     */
    public PathSegment (Color theColor, int theWidth,
                        Line2D.Float theLine)
    {
      this.color = theColor;
      this.width = theWidth;
      this.line = theLine;
    }

    //////////////// methods ////////////////////

    /**
     * Method to paint this path segment
     * @param g the graphics context
     */
    public void paintComponent(Graphics g)
    {
      Graphics2D g2 = (Graphics2D) g;
      BasicStroke penStroke = new BasicStroke(this.width);
      g2.setStroke(penStroke);
      g2.setColor(this.color);
      g2.draw(this.line);
    }

  } // end of class
  import java.awt.*;
  import java.awt.geom.*;
  import javax.swing.*;
  import java.util.List;
  import java.util.ArrayList;
  import java.util.Iterator;

  /**
   * Class to represent a pen which has a color, width,
   * and a list of path segments that it should draw.
   * A pen also knows if it is up or down
   *
   * Copyright Georgia Institute of Technology 2004
   * @author Barb Ericson ericson@cc.gatech.edu
   */
  @SuppressWarnings("unchecked")
  public class Pen
  {
    ////////////////// fields //////////////////////

    /** track if up or down */
    private boolean penDown = true;

    /** color of ink */
    private Color color = Color.green;

    /** width of stroke */
    private int width = 1;

    /** list of path segment objects to draw */
    private List<PathSegment> pathSegmentList =
      new ArrayList<PathSegment>();

    //////////////// constructors ///////////////////

    /**
     * Constructor that takes no arguments
     */
    public Pen() { }

    /**
     * Constructor that takes all the ink color, and width
     * @param color the ink color
     * @param width the width in pixels
     */
    public Pen(Color color, int width)
    {
      this.color = color;
      this.width = width;
    }

    /**
     * Constructor that takes the ink color, width, and penDown flag
     * @param color the ink color
     * @param width the width in pixels
     * @param penDown the flag if the pen is down
     */
    public Pen(Color color, int width, boolean penDown)
    {
      // use the other constructor to set these
      this(color,width);

      // set the pen down flag
      this.penDown = penDown;
    }

    ////////////////// methods ///////////////////////

    /**
     * Method to get pen down status
     * @return true if the pen is down else false
     */
    public boolean isPenDown() { return penDown; }

    /**
     * Method to set the pen down value
     * @param value the new value to use
     */
    public void setPenDown(boolean value) { penDown = value; }

    /**
     * Method to get the pen (ink) color
     * @return the ink color
     */
    public Color getColor() { return color; }

    /**
     * Method to set the pen (ink) color
     * @param color the color to use
     */
    public void setColor(Color color) { this.color = color;}

    /**
     * Method to get the width of the pen
     * @return the width in pixels
     */
    public int getWidth() { return width; }

    /**
     * Method to set the width of the pen
     * @param width the width to use in pixels
     */
    public void setWidth(int width) { this.width = width; }

    /**
     * Method to add a path segment if the pen is down
     * @param x1 the first x
     * @param y1 the first y
     * @param x2 the second x
     * @param y2 the second y
     */
    public synchronized void addMove(int x1, int y1, int x2, int y2)
    {
      if (penDown)
      {
        PathSegment pathSeg =
          new PathSegment(this.color,this.width,
                          new Line2D.Float(x1,y1,x2,y2));
        pathSegmentList.add(pathSeg);
      }
    }

    /**
     * Method to clear the path stored for this pen
     */
    public void clearPath()
    {
      pathSegmentList.clear();
    }

    /**
     * Metod to paint the pen path
     * @param g the graphics context
     */
    public synchronized void paintComponent(Graphics g)
    {

      Color oldcolor = g.getColor();

      // loop through path segment list and
      Iterator iterator = pathSegmentList.iterator();
      PathSegment pathSeg = null;

      // loop through path segments
      while (iterator.hasNext())
      {
        pathSeg = (PathSegment) iterator.next();
        pathSeg.paintComponent(g);
      }

      g.setColor(oldcolor);
    }

  } // end of class
  import java.awt.*;
  import java.awt.font.*;
  import java.awt.geom.*;
  import java.awt.image.BufferedImage;
  import java.text.*;
  import java.util.*;
  import java.util.List; // resolves problem with java.awt.List and java.util.List

  /**
   * A class that represents a picture.  This class inherits from
   * SimplePicture and allows the student to add functionality to
   * the Picture class.
   *
   * @author Barbara Ericson ericson@cc.gatech.edu
   */
  @SuppressWarnings("unchecked")
  public class Picture extends SimplePicture
  {
    ///////////////////// constructors //////////////////////////////////

    /**
     * Constructor that takes no arguments
     */
    public Picture ()
    {
      /* not needed but use it to show students the implicit call to super()
       * child constructors always call a parent constructor
       */
      super();
    }

    /**
     * Constructor that takes a file name and creates the picture
     * @param fileName the name of the file to create the picture from
     */
    public Picture(String fileName)
    {
      // let the parent class handle this fileName
      super(fileName);
    }

    /**
     * Constructor that takes the height and width
     * @param height the height of the desired picture
     * @param width the width of the desired picture
     */
    public Picture(int width, int height)
    {
      // let the parent class handle this width and height
      super(width,height);
    }

    /**
     * Constructor that takes a picture and creates a
     * copy of that picture
     * @param copyPicture the picture to copy
     */
    public Picture(Picture copyPicture)
    {
      // let the parent class do the copy
      super(copyPicture);
    }

    /**
     * Constructor that takes a buffered image
     * @param image the buffered image to use
     */
    public Picture(BufferedImage image)
    {
      super(image);
    }

    ////////////////////// methods ///////////////////////////////////////

    /**
     * Method to return a string with information about this picture.
     * @return a string with information about the picture such as fileName,
     * height and width.
     */
    public String toString()
    {
      String output = "Picture, filename " + getFileName() +
        " height " + getHeight()
        + " width " + getWidth();
      return output;

    }

  } // this } is the end of class Picture, put all new methods before this

  import java.awt.Color;

  /**
   * Class that references a pixel in a picture. Pixel
   * stands for picture element where picture is
   * abbreviated pix.  A pixel has a column (x) and
   * row (y) location in a picture.  A pixel knows how
   * to get and set the red, green, blue, and alpha
   * values in the picture.  A pixel also knows how to get
   * and set the color using a Color object.
   *
   * @author Barb Ericson ericson@cc.gatech.edu
   */
  @SuppressWarnings("unchecked")
  public class Pixel
  {

    ////////////////////////// fields ///////////////////////////////////

    /** the digital picture this pixel belongs to */
    private DigitalPicture picture;

    /** the x (column) location of this pixel in the picture; (0,0) is top left */
    private int x;

    /** the y (row) location of this pixel in the picture; (0,0) is top left */
    private int y;

    ////////////////////// constructors /////////////////////////////////

    /**
     * A constructor that takes the x and y location for the pixel and
     * the picture the pixel is coming from
     * @param picture the picture that the pixel is in
     * @param x the x location of the pixel in the picture
     * @param y the y location of the pixel in the picture
     */
    public Pixel(DigitalPicture picture, int x, int y)
    {
      // set the picture
      this.picture = picture;

      // set the x location
      this.x = x;

      // set the y location
      this.y = y;

    }

    ///////////////////////// methods //////////////////////////////

    /**
     * Method to get the x location of this pixel.
     * @return the x location of the pixel in the picture
     */
    public int getX() { return x; }

    /**
     * Method to get the y location of this pixel.
     * @return the y location of the pixel in the picture
     */
    public int getY() { return y; }

    /**
     * Method to get the row (y value)
     * @return the row (y value) of the pixel in the picture
     */
    public int getRow() { return y; }

    /**
     * Method to get the column (x value)
     * @return the column (x value) of the pixel
     */
    public int getCol() { return x; }

    /**
     * Method to get the amount of alpha (transparency) at this pixel.
     * It will be from 0-255.
     * @return the amount of alpha (transparency)
     */
    public int getAlpha() {

      /* get the value at the location from the picture as a 32 bit int
       * with alpha, red, green, blue each taking 8 bits from left to right
       */
      int value = picture.getBasicPixel(x,y);

      // get the alpha value (starts at 25 so shift right 24)
      // then and it with all 1's for the first 8 bits to keep
      // end up with from 0 to 255
      int alpha = (value >> 24) & 0xff;

      return alpha;
    }

    /**
     * Method to get the amount of red at this pixel.  It will be
     * from 0-255 with 0 being no red and 255 being as much red as
     * you can have.
     * @return the amount of red from 0 for none to 255 for max
     */
    public int getRed() {

      /* get the value at the location from the picture as a 32 bit int
       * with alpha, red, green, blue each taking 8 bits from left to right
       */
      int value = picture.getBasicPixel(x,y);

      // get the red value (starts at 17 so shift right 16)
      // then AND it with all 1's for the first 8 bits to
      // end up with a resulting value from 0 to 255
      int red = (value >> 16) & 0xff;

      return red;
    }

    /**
     * Method to get the red value from a pixel represented as an int
     * @param value the color value as an int
     * @return the amount of red
     */
    public static int getRed(int value)
    {
      int red = (value >> 16) & 0xff;
      return red;
    }

    /**
     * Method to get the amount of green at this pixel.  It will be
     * from 0-255 with 0 being no green and 255 being as much green as
     * you can have.
     * @return the amount of green from 0 for none to 255 for max
     */
    public int getGreen() {

      /* get the value at the location from the picture as a 32 bit int
       * with alpha, red, green, blue each taking 8 bits from left to right
       */
      int value = picture.getBasicPixel(x,y);

      // get the green value (starts at 9 so shift right 8)
      int green = (value >>  8) & 0xff;

      return green;
    }

    /**
     * Method to get the green value from a pixel represented as an int
     * @param value the color value as an int
     * @return the amount of green
     */
    public static int getGreen(int value)
    {
      int green = (value >> 8) & 0xff;
      return green;
    }

    /**
     * Method to get the amount of blue at this pixel.  It will be
     * from 0-255 with 0 being no blue and 255 being as much blue as
     * you can have.
     * @return the amount of blue from 0 for none to 255 for max
     */
    public int getBlue() {

      /* get the value at the location from the picture as a 32 bit int
       * with alpha, red, green, blue each taking 8 bits from left to right
       */
      int value = picture.getBasicPixel(x,y);

      // get the blue value (starts at 0 so no shift required)
      int blue = value & 0xff;

      return blue;
    }

    /**
     * Method to get the blue value from a pixel represented as an int
     * @param value the color value as an int
     * @return the amount of blue
     */
    public static int getBlue(int value)
    {
      int blue = value & 0xff;
      return blue;
    }

    /**
     * Method to get a color object that represents the color at this pixel.
     * @return a color object that represents the pixel color
     */
    public Color getColor()
    {
       /* get the value at the location from the picture as a 32 bit int
       * with alpha, red, green, blue each taking 8 bits from left to right
       */
      int value = picture.getBasicPixel(x,y);

      // get the red value (starts at 17 so shift right 16)
      // then AND it with all 1's for the first 8 bits to
      // end up with a resulting value from 0 to 255
      int red = (value >> 16) & 0xff;

      // get the green value (starts at 9 so shift right 8)
      int green = (value >>  8) & 0xff;

      // get the blue value (starts at 0 so no shift required)
      int blue = value & 0xff;

      return new Color(red,green,blue);
    }

    /**
     * Method to set the pixel color to the passed in color object.
     * @param newColor the new color to use
     */
    public void setColor(Color newColor)
    {
      // set the red, green, and blue values
      int red = newColor.getRed();
      int green = newColor.getGreen();
      int blue = newColor.getBlue();

      // update the associated picture
      updatePicture(this.getAlpha(),red,green,blue);
    }

    /**
     * Method to update the picture based on the passed color
     * values for this pixel
     * @param alpha the alpha (transparency) at this pixel
     * @param red the red value for the color at this pixel
     * @param green the green value for the color at this pixel
     * @param blue the blue value for the color at this pixel
     */
    public void updatePicture(int alpha, int red, int green, int blue)
    {
      // create a 32 bit int with alpha, red, green blue from left to right
      int value = (alpha << 24) + (red << 16) + (green << 8) + blue;

      // update the picture with the int value
      picture.setBasicPixel(x,y,value);
    }

    /**
     * Method to correct a color value to be within 0 to 255
     * @param the value to use
     * @return a value within 0 to 255
     */
    private static int correctValue(int value)
    {
      if (value < 0)
        value = 0;
      if (value > 255)
        value = 255;
      return value;
    }

    /**
     * Method to set the red to a new red value
     * @param value the new value to use
     */
    public void setRed(int value)
    {
      // set the red value to the corrected value
      int red = correctValue(value);

      // update the pixel value in the picture
      updatePicture(getAlpha(), red, getGreen(), getBlue());
    }

    /**
     * Method to set the green to a new green value
     * @param value the value to use
     */
    public void setGreen(int value)
    {
      // set the green value to the corrected value
      int green = correctValue(value);

      // update the pixel value in the picture
      updatePicture(getAlpha(), getRed(), green, getBlue());
    }

    /**
     * Method to set the blue to a new blue value
     * @param value the new value to use
     */
    public void setBlue(int value)
    {
      // set the blue value to the corrected value
      int blue = correctValue(value);

      // update the pixel value in the picture
      updatePicture(getAlpha(), getRed(), getGreen(), blue);
    }

     /**
     * Method to set the alpha (transparency) to a new alpha value
     * @param value the new value to use
     */
    public void setAlpha(int value)
    {
      // make sure that the alpha is from 0 to 255
      int alpha = correctValue(value);

      // update the associated picture
      updatePicture(alpha, getRed(), getGreen(), getBlue());
    }

    /**
    * Method to get the distance between this pixel's color and the passed color
    * @param testColor the color to compare to
    * @return the distance between this pixel's color and the passed color
    */
   public double colorDistance(Color testColor)
   {
     double redDistance = this.getRed() - testColor.getRed();
     double greenDistance = this.getGreen() - testColor.getGreen();
     double blueDistance = this.getBlue() - testColor.getBlue();
     double distance = Math.sqrt(redDistance * redDistance +
                                 greenDistance * greenDistance +
                                 blueDistance * blueDistance);
     return distance;
   }

   /**
    * Method to compute the color distances between two color objects
    * @param color1 a color object
    * @param color2 a color object
    * @return the distance between the two colors
    */
   public static double colorDistance(Color color1,Color color2)
   {
     double redDistance = color1.getRed() - color2.getRed();
     double greenDistance = color1.getGreen() - color2.getGreen();
     double blueDistance = color1.getBlue() - color2.getBlue();
     double distance = Math.sqrt(redDistance * redDistance +
                                 greenDistance * greenDistance +
                                 blueDistance * blueDistance);
     return distance;
   }

   /**
    * Method to get the average of the colors of this pixel
    * @return the average of the red, green, and blue values
    */
   public double getAverage()
   {
     double average = (getRed() + getGreen() + getBlue()) / 3.0;
     return average;
   }

    /**
     * Method to return a string with information about this pixel
     * @return a string with information about this pixel
     */
    public String toString()
    {
      return "Pixel row=" + getRow() +
        " col=" + getCol() +
        " red=" + getRed() +
        " green=" + getGreen() +
        " blue=" + getBlue();
    }

  }
  import javax.imageio.ImageIO;
  import java.awt.image.BufferedImage;
  import javax.swing.ImageIcon;
  import java.awt.*;
  import java.io.*;
  import java.awt.geom.*;

  import java.io.ByteArrayOutputStream;
//  import javax.xml.bind.DatatypeConverter;
  // Using java.util.Base64 instead of javax.xml.bind
import java.util.Base64;
  import java.util.Scanner;

  /**
   * A class that represents a simple picture.  A simple picture may have
   * an associated file name and a title.  A simple picture has pixels,
   * width, and height.  A simple picture uses a BufferedImage to
   * hold the pixels. You can also explore a simple picture.
   *
   * @author Barb Ericson ericson@cc.gatech.edu
   */
  @SuppressWarnings("unchecked")
  public class SimplePicture implements DigitalPicture
  {

    /////////////////////// Fields /////////////////////////

    /**
     * the file name associated with the simple picture
     */
    private String fileName;

    /**
     * the path name for the file
     */
    private String pathName;

    /**
     * the title of the simple picture
     */
    private String title;

    /**
     * buffered image to hold pixels for the simple picture
     */
    private BufferedImage bufferedImage;

    /**
     * extension for this file (jpg or bmp)
     */
    private String extension;

   /////////////////////// Constructors /////////////////////////

   /**
    * A Constructor that takes no arguments.  It creates a picture with
    * a width of 200 and a height of 100 that is all white.
    * A no-argument constructor must be given in order for a class to
    * be able to be subclassed.  By default all subclasses will implicitly
    * call this in their parent's no-argument constructor unless a
    * different call to super() is explicitly made as the first line
    * of code in a constructor.
    */
   public SimplePicture()
   {this(200,100);}

   /**
    * A Constructor that takes a file name and uses the file to create
    * a picture
    * @param fileName the file name to use in creating the picture
    */
   public SimplePicture(String fileName)
   {

     // load the picture into the buffered image
     load(fileName);

   }

   /**
    * A constructor that takes the width and height desired for a picture and
    * creates a buffered image of that size.  This constructor doesn't
    * show the picture.  The pixels will all be white.
    * @param width the desired width
    * @param height the desired height
    */
   public  SimplePicture(int width, int height)
   {
     bufferedImage = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
     title = "None";
     fileName = "None";
     extension = "jpg";
     setAllPixelsToAColor(Color.white);
   }

   /**
    * A constructor that takes the width and height desired for a picture and
    * creates a buffered image of that size.  It also takes the
    * color to use for the background of the picture.
    * @param width the desired width
    * @param height the desired height
    * @param theColor the background color for the picture
    */
   public  SimplePicture(int width, int height, Color theColor)
   {
     this(width,height);
     setAllPixelsToAColor(theColor);
   }

   /**
    * A Constructor that takes a picture to copy information from
    * @param copyPicture the picture to copy from
    */
   public SimplePicture(SimplePicture copyPicture)
   {
     if (copyPicture.fileName != null)
     {
        this.fileName = new String(copyPicture.fileName);
        this.extension = copyPicture.extension;
     }
     if (copyPicture.title != null)
        this.title = new String(copyPicture.title);
     if (copyPicture.bufferedImage != null)
     {
       this.bufferedImage = new BufferedImage(copyPicture.getWidth(),
                                              copyPicture.getHeight(), BufferedImage.TYPE_INT_RGB);
       this.copyPicture(copyPicture);
     }
   }

   /**
    * A constructor that takes a buffered image
    * @param image the buffered image
    */
   public SimplePicture(BufferedImage image)
   {
     this.bufferedImage = image;
     title = "None";
     fileName = "None";
     extension = "jpg";
   }

   ////////////////////////// Methods //////////////////////////////////

   /**
    * Method to get the extension for this picture
    * @return the extension (jpg, bmp, giff, etc)
    */
   public String getExtension() { return extension; }

   /**
    * Method that will copy all of the passed source picture into
    * the current picture object
    * @param sourcePicture  the picture object to copy
    */
   public void copyPicture(SimplePicture sourcePicture)
   {
     Pixel sourcePixel = null;
     Pixel targetPixel = null;

     // loop through the columns
     for (int sourceX = 0, targetX = 0;
          sourceX < sourcePicture.getWidth() &&
          targetX < this.getWidth();
          sourceX++, targetX++)
     {
       // loop through the rows
       for (int sourceY = 0, targetY = 0;
            sourceY < sourcePicture.getHeight() &&
            targetY < this.getHeight();
            sourceY++, targetY++)
       {
         sourcePixel = sourcePicture.getPixel(sourceX,sourceY);
         targetPixel = this.getPixel(targetX,targetY);
         targetPixel.setColor(sourcePixel.getColor());
       }
     }

   }

   /**
    * Method to set the color in the picture to the passed color
    * @param color the color to set to
    */
   public void setAllPixelsToAColor(Color color)
   {
     // loop through all x
     for (int x = 0; x < this.getWidth(); x++)
     {
       // loop through all y
       for (int y = 0; y < this.getHeight(); y++)
       {
         getPixel(x,y).setColor(color);
       }
     }
   }

   /**
    * Method to get the buffered image
    * @return the buffered image
    */
   public BufferedImage getBufferedImage()
   {
      return bufferedImage;
   }

   /**
    * Method to get a graphics object for this picture to use to draw on
    * @return a graphics object to use for drawing
    */
   public Graphics getGraphics()
   {
     return bufferedImage.getGraphics();
   }

   /**
    * Method to get a Graphics2D object for this picture which can
    * be used to do 2D drawing on the picture
    */
   public Graphics2D createGraphics()
   {
     return bufferedImage.createGraphics();
   }

   /**
    * Method to get the file name associated with the picture
    * @return  the file name associated with the picture
    */
   public String getFileName() { return fileName; }

   /**
    * Method to set the file name
    * @param name the full pathname of the file
    */
   public void setFileName(String name)
   {
     fileName = name;
   }

   /**
    * Method to get the title of the picture
    * @return the title of the picture
    */
   public String getTitle()
   { return title; }

   /**
    * Method to set the title for the picture
    * @param title the title to use for the picture
    */
   public void setTitle(String title)
   {
     this.title = title;
   }

   /**
    * Method to get the width of the picture in pixels
    * @return the width of the picture in pixels
    */
   public int getWidth() { return bufferedImage.getWidth(); }

   /**
    * Method to get the height of the picture in pixels
    * @return  the height of the picture in pixels
    */
   public int getHeight() { return bufferedImage.getHeight(); }

   /**
    * Method to get an image from the picture
    * @return  the buffered image since it is an image
    */
   public Image getImage()
   {
     return bufferedImage;
   }

   /**
    * Method to return the pixel value as an int for the given x and y location
    * @param x the x coordinate of the pixel
    * @param y the y coordinate of the pixel
    * @return the pixel value as an integer (alpha, red, green, blue)
    */
   public int getBasicPixel(int x, int y)
   {
      return bufferedImage.getRGB(x,y);
   }

   /**
    * Method to set the value of a pixel in the picture from an int
    * @param x the x coordinate of the pixel
    * @param y the y coordinate of the pixel
    * @param rgb the new rgb value of the pixel (alpha, red, green, blue)
    */
   public void setBasicPixel(int x, int y, int rgb)
   {
     bufferedImage.setRGB(x,y,rgb);
   }

   /**
    * Method to get a pixel object for the given x and y location
    * @param x  the x location of the pixel in the picture
    * @param y  the y location of the pixel in the picture
    * @return a Pixel object for this location
    */
   public Pixel getPixel(int x, int y)
   {
     // create the pixel object for this picture and the given x and y location
     Pixel pixel = new Pixel(this,x,y);
     return pixel;
   }

   /**
    * Method to get a one-dimensional array of Pixels for this simple picture
    * @return a one-dimensional array of Pixel objects starting with y=0
    * to y=height-1 and x=0 to x=width-1.
    */
   public Pixel[] getPixels()
   {
     int width = getWidth();
     int height = getHeight();
     Pixel[] pixelArray = new Pixel[width * height];

     // loop through height rows from top to bottom
     for (int row = 0; row < height; row++)
       for (int col = 0; col < width; col++)
         pixelArray[row * width + col] = new Pixel(this,col,row);

     return pixelArray;
   }

   /**
    * Method to get a two-dimensional array of Pixels for this simple picture
    * @return a two-dimensional array of Pixel objects in row-major order.
    */
   public Pixel[][] getPixels2D()
   {
     int width = getWidth();
     int height = getHeight();
     Pixel[][] pixelArray = new Pixel[height][width];

     // loop through height rows from top to bottom
     for (int row = 0; row < height; row++)
       for (int col = 0; col < width; col++)
         pixelArray[row][col] = new Pixel(this,col,row);

     return pixelArray;
   }

   /**
    * Method to load the buffered image with the passed image
    * @param image  the image to use
    */
   public void load(Image image)
   {
     // get a graphics context to use to draw on the buffered image
     Graphics2D graphics2d = bufferedImage.createGraphics();

     // draw the image on the buffered image starting at 0,0
     graphics2d.drawImage(image,0,0,null);

     // show the new image
     show();
   }

   /**
    * Method to show the picture in a picture frame
    */
   public void show()
   {
       try {
           ByteArrayOutputStream output = new ByteArrayOutputStream();
           ImageIO.write(this.bufferedImage, "png", output);
           String result =
       // DatatypeConverter.printBase64Binary(output.toByteArray());
           // using java.util.Base64 instead of java.xml.bind.DataTypeConverter
            Base64.getEncoder().encodeToString(output.toByteArray());
       System.out.println("&lt;img src=\'data:image/" + this.extension + ";base64," + result + "\'/>");
       } catch (IOException e) {
           System.out.println("Errors occured in image conversion");
       }
   }

   /**
    * Method to load the picture from the passed file name
    * @param fileName the file name to use to load the picture from
    * @throws IOException if the picture isn't found
    */
   public void loadOrFail(String fileName) throws IOException
   {
      // set the current picture's file name
     this.fileName = fileName;

     // set the extension
     int posDot = fileName.lastIndexOf('.');
     if (posDot >= 0)
       this.extension = fileName.substring(posDot + 1);

      //get file location
      String[] paths = fileName.split("/");
      this.pathName = "";
      if(paths.length != 1) {
          for(int i = 0; i < paths.length - 1; i++) {
              this.pathName = this.pathName + paths[i] + "/";
          }
      }
     // if the current title is null use the file name
     if (title == null)
       title = fileName;

     File file = new File(this.fileName);

     if (!file.canRead())
     {
       throw new IOException(this.fileName +
                           " could not be opened. Check that you specified the path");
     }
     bufferedImage = ImageIO.read(file);

   }

   /**
    * Method to read the contents of the picture from a filename
    * without throwing errors
    * @param fileName the name of the file to write the picture to
    * @return true if success else false
    */
   public boolean load(String fileName)
   {
       try {
           this.loadOrFail(fileName);
           return true;

       } catch (Exception ex) {
           System.out.println("There was an error trying to open " + fileName);
           bufferedImage = new BufferedImage(600,200,
                                             BufferedImage.TYPE_INT_RGB);
           addMessage("Couldn't load " + fileName,5,100);
           return false;
       }

   }

   /**
    * Method to load the picture from the passed file name
    * this just calls load(fileName) and is for name compatibility
    * @param fileName the file name to use to load the picture from
    * @return true if success else false
    */
   public boolean loadImage(String fileName)
   {
       return load(fileName);
   }

   /**
    * Method to draw a message as a string on the buffered image
    * @param message the message to draw on the buffered image
    * @param xPos  the x coordinate of the leftmost point of the string
    * @param yPos  the y coordinate of the bottom of the string
    */
   public void addMessage(String message, int xPos, int yPos)
   {
     // get a graphics context to use to draw on the buffered image
     Graphics2D graphics2d = bufferedImage.createGraphics();

     // set the color to white
     graphics2d.setPaint(Color.white);

     // set the font to Helvetica bold style and size 16
     graphics2d.setFont(new Font("Helvetica",Font.BOLD,16));

     // draw the message
     graphics2d.drawString(message,xPos,yPos);

   }

   /**
    * Method to draw a string at the given location on the picture
    * @param text the text to draw
    * @param xPos the left x for the text
    * @param yPos the top y for the text
    */
   public void drawString(String text, int xPos, int yPos)
   {
     addMessage(text,xPos,yPos);
   }

   /**
     * Method to create a new picture by scaling the current
     * picture by the given x and y factors
     * @param xFactor the amount to scale in x
     * @param yFactor the amount to scale in y
     * @return the resulting picture
     */
    public Picture scale(double xFactor, double yFactor)
    {
      // set up the scale transform
      AffineTransform scaleTransform = new AffineTransform();
      scaleTransform.scale(xFactor,yFactor);

      // create a new picture object that is the right size
      Picture result = new Picture((int) (getHeight() * yFactor),
                                   (int) (getWidth() * xFactor));

      // get the graphics 2d object to draw on the result
      Graphics graphics = result.getGraphics();
      Graphics2D g2 = (Graphics2D) graphics;

      // draw the current image onto the result image scaled
      g2.drawImage(this.getImage(),scaleTransform,null);

      return result;
    }

    /**
     * Method to create a new picture of the passed width.
     * The aspect ratio of the width and height will stay
     * the same.
     * @param width the desired width
     * @return the resulting picture
     */
    public Picture getPictureWithWidth(int width)
    {
      // set up the scale transform
      double xFactor = (double) width / this.getWidth();
      Picture result = scale(xFactor,xFactor);
      return result;
    }

    /**
     * Method to create a new picture of the passed height.
     * The aspect ratio of the width and height will stay
     * the same.
     * @param height the desired height
     * @return the resulting picture
     */
    public Picture getPictureWithHeight(int height)
    {
      // set up the scale transform
      double yFactor = (double) height / this.getHeight();
      Picture result = scale(yFactor,yFactor);
      return result;
    }

   /**
    * Method to load a picture from a file name and show it in a picture frame
    * @param fileName the file name to load the picture from
    * @return true if success else false
    */
   public boolean loadPictureAndShowIt(String fileName)
   {
     boolean result = true;  // the default is that it worked

     // try to load the picture into the buffered image from the file name
     result = load(fileName);

     // show the picture in a picture frame
     show();

     return result;
   }

   /**
    * Method to write the contents of the picture to a file with
    * the passed name
    * @param fileName the name of the file to write the picture to
    */
   public void writeOrFail(String fileName) throws IOException
   {
     String extension = this.extension; // the default is current

     // create the file object
     File file = new File(fileName);

     // get the extension
     int posDot = fileName.indexOf('.');
     if (posDot >= 0)
         extension = fileName.substring(posDot + 1);

     // write the contents of the buffered image to the file
     ImageIO.write(bufferedImage, extension, file);

   }

   /**
    * Method to write the contents of the picture to a file with
    * the passed name without throwing errors
    * @param fileName the name of the file to write the picture to
    * @return true if success else false
    */
   public boolean write(String fileName)
   {
       try {
           this.writeOrFail(fileName);
           return true;
       } catch (Exception ex) {
           System.out.println("There was an error trying to write " + fileName);
           ex.printStackTrace();
           return false;
       }

   }

    /**
     * Method to get the coordinates of the enclosing rectangle after this
     * transformation is applied to the current picture
     * @return the enclosing rectangle
     */
    public Rectangle2D getTransformEnclosingRect(AffineTransform trans)
    {
      int width = getWidth();
      int height = getHeight();
      double maxX = width - 1;
      double maxY = height - 1;
      double minX, minY;
      Point2D.Double p1 = new Point2D.Double(0,0);
      Point2D.Double p2 = new Point2D.Double(maxX,0);
      Point2D.Double p3 = new Point2D.Double(maxX,maxY);
      Point2D.Double p4 = new Point2D.Double(0,maxY);
      Point2D.Double result = new Point2D.Double(0,0);
      Rectangle2D.Double rect = null;

      // get the new points and min x and y and max x and y
      trans.deltaTransform(p1,result);
      minX = result.getX();
      maxX = result.getX();
      minY = result.getY();
      maxY = result.getY();
      trans.deltaTransform(p2,result);
      minX = Math.min(minX,result.getX());
      maxX = Math.max(maxX,result.getX());
      minY = Math.min(minY,result.getY());
      maxY = Math.max(maxY,result.getY());
      trans.deltaTransform(p3,result);
      minX = Math.min(minX,result.getX());
      maxX = Math.max(maxX,result.getX());
      minY = Math.min(minY,result.getY());
      maxY = Math.max(maxY,result.getY());
      trans.deltaTransform(p4,result);
      minX = Math.min(minX,result.getX());
      maxX = Math.max(maxX,result.getX());
      minY = Math.min(minY,result.getY());
      maxY = Math.max(maxY,result.getY());

      // create the bounding rectangle to return
      rect = new Rectangle2D.Double(minX,minY,maxX - minX + 1, maxY - minY + 1);
      return rect;
    }

    /**
     * Method to get the coordinates of the enclosing rectangle after this
     * transformation is applied to the current picture
     * @return the enclosing rectangle
     */
    public Rectangle2D getTranslationEnclosingRect(AffineTransform trans)
    {
      return getTransformEnclosingRect(trans);
    }

   /**
    * Method to return a string with information about this picture
    * @return a string with information about the picture
    */
   public String toString()
   {
     String output = "Simple Picture, filename " + fileName +
       " height " + getHeight() + " width " + getWidth();
     return output;
   }

  } // end of SimplePicture class
  import javax.swing.*;
  import java.awt.*;
  import java.awt.font.*;
  import java.awt.geom.*;
  import java.util.Observer;
  import java.util.Random;

  /**
   * Class that represents a Logo-style turtle.  The turtle
   * starts off facing north.
   * A turtle can have a name, has a starting x and y position,
   * has a heading, has a width, has a height, has a visible
   * flag, has a body color, can have a shell color, and has a pen.
   * The turtle will not go beyond the model display or picture
   * boundaries.
   *
   * You can display this turtle in either a picture or in
   * a class that implements ModelDisplay.
   *
   * Copyright Georgia Institute of Technology 2004
   * @author Barb Ericson ericson@cc.gatech.edu
   */
  @SuppressWarnings("unchecked")
  public class SimpleTurtle
  {
    ///////////////// fields ////////////////////////

    /** count of the number of turtles created */
    private static int numTurtles = 0;

    /** array of colors to use for the turtles */
    private static Color[] colorArray = { Color.green, Color.cyan, new Color(204,0,204), Color.gray};

    /** who to notify about changes to this turtle */
    private ModelDisplay modelDisplay = null;

    /** picture to draw this turtle on */
    private Picture picture = null;

    /** width of turtle in pixels */
    private int width = 15;

    /** height of turtle in pixels */
    private int height = 18;

    /** current location in x (center) */
    private int xPos = 0;

    /** current location in y (center) */
    private int yPos = 0;

    /** heading angle */
    private double heading = 0;  // default is facing north

    /** pen to use for this turtle */
    private Pen pen = new Pen();

    /** color to draw the body in */
    private Color bodyColor = null;

    /** color to draw the shell in */
    private Color shellColor = null;

    /** color of information string */
    private Color infoColor = Color.black;

    /** flag to say if this turtle is visible */
    private boolean visible = true;

    /** flag to say if should show turtle info */
    private boolean showInfo = false;

    /** the name of this turtle */
    private String name = "No name";

    ////////////////// constructors ///////////////////

    /**
     * Constructor that takes the x and y position for the
     * turtle
     * @param x the x pos
     * @param y the y pos
     */
    public SimpleTurtle(int x, int y)
    {
      xPos = x;
      yPos = y;
      bodyColor = colorArray[numTurtles % colorArray.length];
      setPenColor(bodyColor);
      numTurtles++;
    }

    /**
     * Constructor that takes the x and y position and the
     * model displayer
     * @param x the x pos
     * @param y the y pos
     * @param display the model display
     */
    public SimpleTurtle(int x, int y, ModelDisplay display)
    {
      this(x,y); // invoke constructor that takes x and y
      modelDisplay = display;
      display.addModel(this);
    }

    /**
     * Constructor that takes a model display and adds
     * a turtle in the middle of it
     * @param display the model display
     */
    public SimpleTurtle(ModelDisplay display)
    {
      // invoke constructor that takes x and y
      this((int) (display.getWidth() / 2),
           (int) (display.getHeight() / 2));
      modelDisplay = display;
      display.addModel(this);

    }

    /**
     * Constructor that takes the x and y position and the
     * picture to draw on
     * @param x the x pos
     * @param y the y pos
     * @param picture the picture to draw on
     */
    public SimpleTurtle(int x, int y, Picture picture)
    {
      this(x,y); // invoke constructor that takes x and y
      this.picture = picture;
      this.visible = false; // default is not to see the turtle
    }

    /**
     * Constructor that takes the
     * picture to draw on and will appear in the middle
     * @param picture the picture to draw on
     */
    public SimpleTurtle(Picture picture)
    {
      // invoke constructor that takes x and y
      this((int) (picture.getWidth() / 2),
           (int) (picture.getHeight() / 2));
      this.picture = picture;
      this.visible = false; // default is not to see the turtle
    }

    //////////////////// methods /////////////////////////

    /**
     * Get the distance from the passed x and y location
     * @param x the x location
     * @param y the y location
     */
    public double getDistance(int x, int y)
    {
      int xDiff = x - xPos;
      int yDiff = y - yPos;
      return (Math.sqrt((xDiff * xDiff) + (yDiff * yDiff)));
    }

    /**
     * Method to turn to face another simple turtle
     */
    public void turnToFace(SimpleTurtle turtle)
    {
      turnToFace(turtle.xPos,turtle.yPos);
    }

     /**
     * Method to turn towards the given x and y
     * @param x the x to turn towards
     * @param y the y to turn towards
     */
    public void turnToFace(int x, int y)
    {
      double dx = x - this.xPos;
      double dy = y - this.yPos;
      double arcTan = 0.0;
      double angle = 0.0;

      // avoid a divide by 0
      if (dx == 0)
      {
        // if below the current turtle
        if (dy > 0)
          heading = 180;

        // if above the current turtle
        else if (dy < 0)
          heading = 0;
      }
      // dx isn't 0 so can divide by it
      else
      {
        arcTan = Math.toDegrees(Math.atan(dy / dx));
        if (dx < 0)
          heading = arcTan - 90;
        else
          heading = arcTan + 90;
      }

      // notify the display that we need to repaint
      updateDisplay();
    }

    /**
     * Method to get the picture for this simple turtle
     * @return the picture for this turtle (may be null)
     */
    public Picture getPicture() { return this.picture; }

    /**
     * Method to set the picture for this simple turtle
     * @param pict the picture to use
     */
    public void setPicture(Picture pict) { this.picture = pict; }

    /**
     * Method to get the model display for this simple turtle
     * @return the model display if there is one else null
     */
    public ModelDisplay getModelDisplay() { return this.modelDisplay; }

    /**
     * Method to set the model display for this simple turtle
     * @param theModelDisplay the model display to use
     */
    public void setModelDisplay(ModelDisplay theModelDisplay)
    { this.modelDisplay = theModelDisplay; }

    /**
     * Method to get value of show info
     * @return true if should show info, else false
     */
    public boolean getShowInfo() { return this.showInfo; }

    /**
     * Method to show the turtle information string
     * @param value the value to set showInfo to
     */
    public void setShowInfo(boolean value) { this.showInfo = value; }

    /**
     * Method to get the shell color
     * @return the shell color
     */
    public Color getShellColor()
    {
      Color color = null;
      if (this.shellColor == null && this.bodyColor != null)
        color = bodyColor.darker();
      else color = this.shellColor;
      return color;
    }

    /**
     * Method to set the shell color
     * @param color the color to use
     */
    public void setShellColor(Color color) {  this.shellColor = color; }

    /**
     * Method to get the body color
     * @return the body color
     */
    public Color getBodyColor() { return this.bodyColor; }

    /**
     * Method to set the body color which
     * will also set the pen color
     * @param color the color to use
     */
    public void setBodyColor(Color color)
    {
      this.bodyColor = color;
      setPenColor(this.bodyColor);
    }

    /**
     * Method to set the color of the turtle.
     * This will set the body color
     * @param color the color to use
     */
    public void setColor(Color color) { this.setBodyColor(color); }

    /**
     * Method to get the information color
     * @return the color of the information string
     */
    public Color getInfoColor() { return this.infoColor; }

    /**
     * Method to set the information color
     * @param color the new color to use
     */
    public void setInfoColor(Color color) { this.infoColor = color; }

    /**
     * Method to return the width of this object
     * @return the width in pixels
     */
    public int getWidth() { return this.width; }

    /**
     * Method to return the height of this object
     * @return the height in pixels
     */
    public int getHeight() { return this.height; }

    /**
     * Method to set the width of this object
     * @param theWidth in width in pixels
     */
    public void setWidth(int theWidth) { this.width = theWidth; }

    /**
     * Method to set the height of this object
     * @param theHeight the height in pixels
     */
    public void setHeight(int theHeight) { this.height = theHeight; }

    /**
     * Method to get the current x position
     * @return the x position (in pixels)
     */
    public int getXPos() { return this.xPos; }

    /**
     * Method to get the current y position
     * @return the y position (in pixels)
     */
    public int getYPos() { return this.yPos; }

    /**
     * Method to get the pen
     * @return the pen
     */
    public Pen getPen() { return this.pen; }

    /**
     * Method to set the pen
     * @param thePen the new pen to use
     */
    public void setPen(Pen thePen) { this.pen = thePen; }

    /**
     * Method to check if the pen is down
     * @return true if down else false
     */
    public boolean isPenDown() { return this.pen.isPenDown(); }

    /**
     * Method to set the pen down boolean variable
     * @param value the value to set it to
     */
    public void setPenDown(boolean value) { this.pen.setPenDown(value); }

    /**
     * Method to lift the pen up
     */
    public void penUp() { this.pen.setPenDown(false);}

    /**
     * Method to set the pen down
     */
    public void penDown() { this.pen.setPenDown(true);}

    /**
     * Method to get the pen color
     * @return the pen color
     */
    public Color getPenColor() { return this.pen.getColor(); }

    /**
     * Method to set the pen color
     * @param color the color for the pen ink
     */
    public void setPenColor(Color color) { this.pen.setColor(color); }

    /**
     * Method to set the pen width
     * @param width the width to use in pixels
     */
    public void setPenWidth(int width) { this.pen.setWidth(width); }

    /**
     * Method to get the pen width
     * @return the width of the pen in pixels
     */
    public int getPenWidth() { return this.pen.getWidth(); }

    /**
     * Method to clear the path (history of
     * where the turtle has been)
     */
    public void clearPath()
    {
      this.pen.clearPath();
    }

    /**
     * Method to get the current heading
     * @return the heading in degrees
     */
    public double getHeading() { return this.heading; }

    /**
     * Method to set the heading
     * @param heading the new heading to use
     */
    public void setHeading(double heading)
    {
      this.heading = heading;
    }

    /**
     * Method to get the name of the turtle
     * @return the name of this turtle
     */
    public String getName() { return this.name; }

    /**
     * Method to set the name of the turtle
     * @param theName the new name to use
     */
    public void setName(String theName)
    {
      this.name = theName;
    }

    /**
     * Method to get the value of the visible flag
     * @return true if visible else false
     */
    public boolean isVisible() { return this.visible;}

    /**
     * Method to hide the turtle (stop showing it)
     * This doesn't affect the pen status
     */
    public void hide() { this.setVisible(false); }

    /**
     * Method to show the turtle (doesn't affect
     * the pen status
     */
    public void show() { this.setVisible(true); }

    /**
     * Method to set the visible flag
     * @param value the value to set it to
     */
    public void setVisible(boolean value)
    {
      // if the turtle wasn't visible and now is
      if (visible == false && value == true)
      {
        // update the display
        this.updateDisplay();
      }

      // set the visibile flag to the passed value
      this.visible = value;
    }

    /**
     * Method to update the display of this turtle and
     * also check that the turtle is in the bounds
     */
    public synchronized void updateDisplay()
    {
      // check that x and y are at least 0
      if (xPos < 0)
        xPos = 0;
      if (yPos < 0)
        yPos = 0;

      // if picture
      if (picture != null)
      {
        if (xPos >= picture.getWidth())
          xPos = picture.getWidth() - 1;
        if (yPos >= picture.getHeight())
          yPos = picture.getHeight() - 1;
        Graphics g = picture.getGraphics();
        paintComponent(g);
      }
      else if (modelDisplay != null)
      {
        if (xPos >= modelDisplay.getWidth())
          xPos = modelDisplay.getWidth() - 1;
        if (yPos >= modelDisplay.getHeight())
          yPos = modelDisplay.getHeight() - 1;
        modelDisplay.modelChanged();
      }
    }

    /**
     * Method to move the turtle foward 100 pixels
     */
    public void forward() { forward(100); }

    /**
     * Method to move the turtle forward the given number of pixels
     * @param pixels the number of pixels to walk forward in the heading direction
     */
    public void forward(int pixels)
    {
      int oldX = xPos;
      int oldY = yPos;

      // change the current position
      xPos = oldX + (int) (pixels * Math.sin(Math.toRadians(heading)));
      yPos = oldY + (int) (pixels * -Math.cos(Math.toRadians(heading)));

      // add a move from the old position to the new position to the pen
      pen.addMove(oldX,oldY,xPos,yPos);

      // update the display to show the new line
      updateDisplay();
    }

    /**
     * Method to go backward by 100 pixels
     */
    public void backward()
    {
      backward(100);
    }

    /**
     * Method to go backward a given number of pixels
     * @param pixels the number of pixels to walk backward
     */
    public void backward(int pixels)
    {
      forward(-pixels);
    }

    /**
     * Method to move to turtle to the given x and y location
     * @param x the x value to move to
     * @param y the y value to move to
     */
    public void moveTo(int x, int y)
    {
      this.pen.addMove(xPos,yPos,x,y);
      this.xPos = x;
      this.yPos = y;
      this.updateDisplay();
    }

    /**
     * Method to turn left
     */
    public void turnLeft()
    {
     this.turn(-90);
    }

    /**
     * Method to turn right
     */
    public void turnRight()
    {
      this.turn(90);
    }

    /**
     * Method to turn the turtle the passed degrees
     * use negative to turn left and pos to turn right
     * @param degrees the amount to turn in degrees
     */
    public void turn(double degrees)
    {
      this.heading = (heading + degrees) % 360;
      this.updateDisplay();
    }

    /**
     * Method to draw a passed picture at the current turtle
     * location and rotation in a picture or model display
     * @param dropPicture the picture to drop
     */
    public synchronized void drop(Picture dropPicture)
    {
      Graphics2D g2 = null;

      // only do this if drawing on a picture
      if (picture != null)
        g2 = (Graphics2D) picture.getGraphics();
      else if (modelDisplay != null)
        g2 = (Graphics2D) modelDisplay.getGraphics();

      // if g2 isn't null
      if (g2 != null)
      {

        // save the current tranform
        AffineTransform oldTransform = g2.getTransform();

        // rotate to turtle heading and translate to xPos and yPos
        g2.rotate(Math.toRadians(heading),xPos,yPos);

        // draw the passed picture
        g2.drawImage(dropPicture.getImage(),xPos,yPos,null);

        // reset the tranformation matrix
        g2.setTransform(oldTransform);

        //  draw the pen
        pen.paintComponent(g2);
      }
    }

    /**
     * Method to paint the turtle
     * @param g the graphics context to paint on
     */
    public synchronized void paintComponent(Graphics g)
    {
      // cast to 2d object
      Graphics2D g2 = (Graphics2D) g;

      // if the turtle is visible
      if (visible)
      {
        // save the current tranform
        AffineTransform oldTransform = g2.getTransform();

        // rotate the turtle and translate to xPos and yPos
        g2.rotate(Math.toRadians(heading),xPos,yPos);

        // determine the half width and height of the shell
        int halfWidth = (int) (width/2); // of shell
        int halfHeight = (int) (height/2); // of shell
        int quarterWidth = (int) (width/4); // of shell
        int thirdHeight = (int) (height/3); // of shell
        int thirdWidth = (int) (width/3); // of shell

        // draw the body parts (head)
        g2.setColor(bodyColor);
        g2.fillOval(xPos - quarterWidth,
                    yPos - halfHeight - (int) (height/3),
                    halfWidth, thirdHeight);
        g2.fillOval(xPos - (2 * thirdWidth),
                    yPos - thirdHeight,
                    thirdWidth,thirdHeight);
        g2.fillOval(xPos - (int) (1.6 * thirdWidth),
                    yPos + thirdHeight,
                    thirdWidth,thirdHeight);
        g2.fillOval(xPos + (int) (1.3 * thirdWidth),
                    yPos - thirdHeight,
                    thirdWidth,thirdHeight);
        g2.fillOval(xPos + (int) (0.9 * thirdWidth),
                    yPos + thirdHeight,
                    thirdWidth,thirdHeight);

        // draw the shell
        g2.setColor(getShellColor());
        g2.fillOval(xPos - halfWidth,
                    yPos - halfHeight, width, height);

        // draw the info string if the flag is true
        if (showInfo)
          drawInfoString(g2);

        // reset the tranformation matrix
        g2.setTransform(oldTransform);
      }

      //  draw the pen
      pen.paintComponent(g);
    }

    /**
     * Method to draw the information string
     * @param g the graphics context
     */
    public synchronized void drawInfoString(Graphics g)
    {
      g.setColor(infoColor);
      g.drawString(this.toString(),xPos + (int) (width/2),yPos);
    }

    /**
     * Method to return a string with informaiton
     * about this turtle
     * @return a string with information about this object
     */
    public String toString()
    {
      return this.name + " turtle at " + this.xPos + ", " +
        this.yPos + " heading " + this.heading + ".";
    }

  } // end of class
  import java.util.*;
  import java.awt.*;

  /**
   * Class that represents a turtle which is similar to a Logo turtle.
   * This class inherts from SimpleTurtle and is for students
   * to add methods to.
   *
   * Copyright Georgia Institute of Technology 2004
   * @author Barb Ericson ericson@cc.gatech.edu
   */
  @SuppressWarnings("unchecked")
  public class Turtle extends SimpleTurtle
  {
    ////////////////// constructors ///////////////////////

    /** Constructor that takes the x and y and a picture to
     * draw on
     * @param x the starting x position
     * @param y the starting y position
     * @param picture the picture to draw on
     */
    public Turtle (int x, int y, Picture picture)
    {
      // let the parent constructor handle it
      super(x,y,picture);
    }

    /** Constructor that takes the x and y and a model
     * display to draw it on
     * @param x the starting x position
     * @param y the starting y position
     * @param modelDisplayer the thing that displays the model
     */
    public Turtle (int x, int y,
                   ModelDisplay modelDisplayer)
    {
      // let the parent constructor handle it
      super(x,y,modelDisplayer);
    }

    /** Constructor that takes the model display
     * @param modelDisplay the thing that displays the model
     */
    public Turtle (ModelDisplay modelDisplay)
    {
      // let the parent constructor handle it
      super(modelDisplay);
    }

    /**
     * Constructor that takes a picture to draw on
     * @param p the picture to draw on
     */
    public Turtle (Picture p)
    {
      // let the parent constructor handle it
      super(p);
    }

  } // this is the end of class Turtle, put all new methods before this
  /**
   * https://github.com/ha-shine/Giffer
   */
  import java.awt.Graphics2D;
  import java.awt.Image;
  import java.awt.image.BufferedImage;
  import java.io.File;
  import java.io.IOException;
  import java.util.Iterator;

  import javax.imageio.IIOException;
  import javax.imageio.IIOImage;
  import javax.imageio.ImageIO;
  import javax.imageio.ImageTypeSpecifier;
  import javax.imageio.ImageWriter;
  import javax.imageio.metadata.IIOInvalidTreeException;
  import javax.imageio.metadata.IIOMetadata;
  import javax.imageio.metadata.IIOMetadataNode;
  import javax.imageio.stream.ImageOutputStream;

  /*
   * Giffer is a simple java class to make my life easier in creating gif images.
   *
   * Usage :
   * There are two methods for creating gif images
   * To generate from files, just pass the array of filename Strings to this method
   * Giffer.generateFromFiles(String[] filenames, String output, int delay, boolean loop)
   *
   * Or as an alternative you can use this method which accepts an array of BufferedImage
   * Giffer.generateFromBI(BufferedImage[] images, String output, int delay, boolean loop)
   *
   * output is the name of the output file
   * delay is time between frames, accepts hundredth of a time. Yeah it's weird, blame Oracle
   * loop is the boolean for whether you want to make the image loopable.
   */

  public abstract class Giffer {

      // Generate gif from an array of filenames
      // Make the gif loopable if loop is true
      // Set the delay for each frame according to the delay (ms)
      // Use the name given in String output for output file
      public static void generateFromFiles(String[] filenames, String output, int delay, boolean loop)
          throws IIOException, IOException
      {
          int length = filenames.length;
          BufferedImage[] img_list = new BufferedImage[length];

          for (int i = 0; i < length; i++)
          {
              BufferedImage img = ImageIO.read(new File(filenames[i]));
              img_list[i] = img;
          }

          generateFromBI(img_list, output, delay, loop);
      }

      // Generate gif from BufferedImage array
      // Make the gif loopable if loop is true
      // Set the delay for each frame according to the delay, 100 = 1s
      // Use the name given in String output for output file
      public static void generateFromBI(BufferedImage[] images, String output, int delay, boolean loop)
              throws IIOException, IOException
      {
          int maxWidth = 0;
          int maxHeight = 0;
          ImageWriter gifWriter = getWriter();
          ImageOutputStream ios = getImageOutputStream(output);
          IIOMetadata metadata = getMetadata(gifWriter, delay, loop);

          //Get bigger Width and Height
          for (BufferedImage img: images)
          {
              if(img.getHeight() > maxHeight){
                  maxHeight = img.getHeight();
              }
              if(img.getWidth() > maxWidth){
                  maxWidth = img.getWidth();
              }
          }

          gifWriter.setOutput(ios);
          gifWriter.prepareWriteSequence(null);
          for (BufferedImage img: images)
          {
              BufferedImage dimg = new BufferedImage(maxWidth, maxHeight, BufferedImage.TYPE_INT_ARGB);
              Image tmp = img.getScaledInstance(img.getWidth(), img.getHeight(), Image.SCALE_DEFAULT);
              Graphics2D g2d = dimg.createGraphics();
              int centerWidth = (maxWidth / 2) - (img.getWidth()/2) ;
              g2d.drawImage(tmp, centerWidth, 0, null);
              g2d.dispose();

              IIOImage temp = new IIOImage(dimg, null, metadata);
              gifWriter.writeToSequence(temp, null);
          }

          gifWriter.endWriteSequence();
      }

      // Retrieve gif writer
      private static ImageWriter getWriter() throws IIOException
      {
          Iterator<ImageWriter> itr = ImageIO.getImageWritersByFormatName("gif");
          if(itr.hasNext())
              return (ImageWriter)itr.next();

          throw new IIOException("GIF writer doesn't exist on this JVM!");
      }

      // Retrieve output stream from the given file name
      private static ImageOutputStream getImageOutputStream(String output) throws IOException
      {
          File outfile = new File(output);
          return ImageIO.createImageOutputStream(outfile);
      }

      // Prepare metadata from the user input, add the delays and make it loopable
      // based on the method parameters
      private static IIOMetadata getMetadata(ImageWriter writer, int delay, boolean loop)
          throws IIOInvalidTreeException
      {
          // Get the whole metadata tree node, the name is javax_imageio_gif_image_1.0
          // Not sure why I need the ImageTypeSpecifier, but it doesn't work without it
          ImageTypeSpecifier img_type = ImageTypeSpecifier.createFromBufferedImageType(BufferedImage.TYPE_INT_ARGB);
          IIOMetadata metadata = writer.getDefaultImageMetadata(img_type, null);
          String native_format = metadata.getNativeMetadataFormatName();
          IIOMetadataNode node_tree = (IIOMetadataNode)metadata.getAsTree(native_format);

          // Set the delay time you can see the format specification on this page
          // https://docs.oracle.com/javase/7/docs/api/javax/imageio/metadata/doc-files/gif_metadata.html
          IIOMetadataNode graphics_node = getNode("GraphicControlExtension", node_tree);
          graphics_node.setAttribute("delayTime", String.valueOf(delay));
          graphics_node.setAttribute("disposalMethod", "none");
          graphics_node.setAttribute("userInputFlag", "FALSE");

          if(loop)
              makeLoopy(node_tree);

          metadata.setFromTree(native_format, node_tree);

          return metadata;
      }

      // Add an extra Application Extension node if the user wants it to be loopable
      // I am not sure about this part, got the code from StackOverflow
      // TODO: Study about this
      private static void makeLoopy(IIOMetadataNode root)
      {
          IIOMetadataNode app_extensions = getNode("ApplicationExtensions", root);
          IIOMetadataNode app_node = getNode("ApplicationExtension", app_extensions);

          app_node.setAttribute("applicationID", "NETSCAPE");
          app_node.setAttribute("authenticationCode", "2.0");
          app_node.setUserObject(new byte[]{ 0x1, (byte) (0 & 0xFF), (byte) ((0 >> 8) & 0xFF)});

          app_extensions.appendChild(app_node);
          root.appendChild(app_extensions);
      }

      // Retrieve the node with the name from the parent root node
      // Append the node if the node with the given name doesn't exist
      private static IIOMetadataNode getNode(String node_name, IIOMetadataNode root)
      {
          IIOMetadataNode node = null;

          for (int i = 0; i < root.getLength(); i++)
          {
              if(root.item(i).getNodeName().compareToIgnoreCase(node_name) == 0)
              {
                  node = (IIOMetadataNode) root.item(i);
                  return node;
              }
          }

          // Append the node with the given name if it doesn't exist
          node = new IIOMetadataNode(node_name);
          root.appendChild(node);

          return node;
      }
  }
  import javax.swing.*;
  import java.util.List;
  import java.util.ArrayList;
  import java.util.Iterator;
  import java.util.Observer;
  import java.awt.*;

  import java.net.*;
  import java.io.*;
  // import javax.xml.bind.DatatypeConverter;
  // Using java.util.Base64 instead of javax.xml.bind
  import java.util.Base64;
  import javax.imageio.*;
  import java.awt.image.*;
  import javax.imageio.stream.*;

  /**
   * Class to represent a 2d world that can hold turtles and
   * display them
   *
   * Copyright Georgia Institute of Technology 2004
   * @author Barb Ericson ericson@cc.gatech.edu
   */
  @SuppressWarnings("unchecked")
  public class World implements ModelDisplay
  {
    ////////////////// fields ///////////////////////

    /** should automatically repaint when model changed */
    private boolean autoRepaint = true;

    /** the background color for the world */
    private Color background = Color.white;

    /** the width of the world */
    private int width = 640;

    /** the height of the world */
    private int height = 480;

    /** the list of turtles in the world */
    private List<Turtle> turtleList = new ArrayList<Turtle>();

    /** background picture */
    private Picture picture = null;

    /* All world changes*/
    private List<Picture> worldHistory = new ArrayList<Picture>();

    ////////////////// the constructors ///////////////

    /**
     * Constructor that takes no arguments
     */
    public World()
    {
      // set up the world and make it visible
      initWorld(true);
    }

    /**
     * Constructor that takes a boolean to
     * say if this world should be visible
     * or not
     * @param visibleFlag if true will be visible
     * else if false will not be visible
     */
    public World(boolean visibleFlag)
    {
      initWorld(visibleFlag);
    }

    /**
     * Constructor that takes a width and height for this
     * world
     * @param w the width for the world
     * @param h the height for the world
     */
    public World(int w, int h)
    {
      width = w;
      height = h;

      // set up the world and make it visible
      initWorld(true);
    }

    ///////////////// methods ///////////////////////////

    /**
     * Method to initialize the world
     * @param visibleFlag the flag to make the world
     * visible or not
     */
    private void initWorld(boolean visibleFlag)
    {
      // create the background picture
      picture = new Picture(width,height);
      this.modelChanged();
    }

    /**
     * Method to get the graphics context for drawing on
     * @return the graphics context of the background picture
     */
    public Graphics getGraphics() { return picture.getGraphics(); }

    /**
     * Method to clear the background picture
     */
    public void clearBackground() { picture = new Picture(width,height); }

    /**
     * Method to get the background picture
     * @return the background picture
     */
    public Picture getPicture() { return picture; }

    /**
     * Method to set the background picture
     * @param pict the background picture to use
     */
    public void setPicture(Picture pict) { picture = pict; }

    /**
     * Method to paint this component
     * @param g the graphics context
     */
    public synchronized void paintComponent(Graphics g)
    {
      Turtle turtle = null;

      // draw the background image
      g.drawImage(picture.getImage(),0,0,null);

      // loop drawing each turtle on the background image
      Iterator iterator = turtleList.iterator();
      while (iterator.hasNext())
      {
        turtle = (Turtle) iterator.next();
        turtle.paintComponent(g);
      }
    }

    /**
     * Metod to get the last turtle in this world
     * @return the last turtle added to this world
     */
    public Turtle getLastTurtle()
    {
      return (Turtle) turtleList.get(turtleList.size() - 1);
    }

    /**
     * Method to add a model to this model displayer
     * @param model the model object to add
     */
    public void addModel(Object model)
    {
      turtleList.add((Turtle) model);
    }

    /**
     * Method to check if this world contains the passed
     * turtle
     * @return true if there else false
     */
    public boolean containsTurtle(Turtle turtle)
    {
      return (turtleList.contains(turtle));
    }

    /**
     * Method to remove the passed object from the world
     * @param model the model object to remove
     */
    public void remove(Object model)
    {
      turtleList.remove(model);
    }

    /**
     * Method to get the width in pixels
     * @return the width in pixels
     */
    public int getWidth() { return width; }

    /**
     * Method to get the height in pixels
     * @return the height in pixels
     */
    public int getHeight() { return height; }

    /**
     * Method that allows the model to notify the display
     */
    public void modelChanged()
    {
       Picture p = new Picture(this.width, this.height);
       this.paintComponent(p.getGraphics());
       this.worldHistory.add(p);
    }

    /**
     * Method to set the automatically repaint flag
     * @param value if true will auto repaint
     */
    public void setAutoRepaint(boolean value) { autoRepaint = value; }

    /**
     * Method to show the frame
     */
    public void show()
   {
      this.show(false);
    }

    public void show(boolean showHistory) {
        this.paintComponent(this.picture.getGraphics());
        if(showHistory) {
            try {
                BufferedImage[] images = new BufferedImage[this.worldHistory.size()];
                for(int i = 0; i < this.worldHistory.size(); i++) {
                    images[i] = ((Picture) this.worldHistory.get(i)).getBufferedImage();
                }
                Giffer.generateFromBI(images, "history.gif", 100, false);

                File history = new File("history.gif");

                URL url = history.toURI().toURL();

                byte[] imageBytes = downloadUrl(url);
                String result =
                //DatatypeConverter.printBase64Binary(imageBytes);
                //BH: using java.util.Base64 instead of javax.xml.bind.DataTypeConverter
                Base64.getEncoder().encodeToString(imageBytes);

                System.gc();
                history.delete();
                double rand = Math.random();
                System.out.println("&lt;img src=\'data:image/gif;base64," + result + "\'/>");

            } catch (IOException e) {
                e.printStackTrace();
            }

        } else {
            this.picture.show();
        }
    }

    private byte[] downloadUrl(URL toDownload) {
      ByteArrayOutputStream outputStream = new ByteArrayOutputStream();

      try {
          byte[] chunk = new byte[4096];
          int bytesRead;
          InputStream stream = toDownload.openStream();

          while ((bytesRead = stream.read(chunk)) > 0) {
              outputStream.write(chunk, 0, bytesRead);
          }
          //toDownload.close();

      } catch (IOException e) {
          e.printStackTrace();
          return null;
      }

      return outputStream.toByteArray();
  }

    /**
     * Method to get the list of turtles in the world
     * @return a list of turtles in the world
     */
    public List getTurtleList()
    { return turtleList;}

    /**
     * Method to get an iterator on the list of turtles
     * @return an iterator for the list of turtles
     */
    public Iterator getTurtleIterator()
    { return turtleList.iterator();}

    /**
     * Method that returns information about this world
     * in the form of a string
     * @return a string of information about this world
     */
    public String toString()
    {
      return "A " + getWidth() + " by " + getHeight() +
        " world with " + turtleList.size() + " turtles in it.";
    }

  } // end of World class
```

---

<!-- source: Unit2-Using-Objects/topic-2-2-constructors.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/topic-2-2-constructors.html)

## Creating and Initializing Objects: Constructors

A Java class defines the data (attributes) and behavior (methods) of a set of similar objects.
Each class has a special type of method called a
**constructor**  that is used to initialize the attributes in a newly created object.

> **Note**
> A constructor is a special method that has the same name as the class and is used to initialize attributes of a new object.

A new object is created with the `new` keyword followed by the class name.
For example, `new World()` calls the World constructor to initialize a new object of the `World` class,
which results in the creation of a graphical window used for drawing.
The code `new Turtle(world)` calls the Turtle constructor to initialize the
attributes of a new `Turtle` object that is placed within the drawing window of the specified world.

```java
// To create a new object and call a constructor write:
// ClassName variableName = new ClassName(parameters);
World world = new World();    // create a new World object
Turtle t = new Turtle(world); // create a new Turtle object
```

### World Class Constructors

The `World` class has 2 constructors, which means there are two different ways to create a World object.
You can create a World using default values for the size of the graphical window, or you can provide
a specific width and height.

In Java, **formal parameters** are variables that act as value placeholders that you
define for a method.  When you place values between the
parentheses of a method call, the values get copied into the formal parameter variables.
The values placed between the parentheses of a method call are called **arguments** or **actual parameters**.

```java
World world1 = new World();        // creates a 640x480 world
World world2 = new World(300,400); // creates a 300x400 world
```

The first `World()` constructor has no parameters (there is nothing between the parentheses) and
initializes a graphical window with a default size of 640x480 pixels.

The second constructor `World(int width, int height)`  has two formal parameters to initialize the
graphical window to a specific width and height.  When you call the second constructor, you must provide actual integer values
for the width and height.
For example, `new World(300,400)` creates a world with a graphical window sized 300x400  pixels.

![Two World constructors](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/worldConstructors.png)
*Figure 1: Two World constructors*

Classes frequently have more
than one constructor, which is called **constructor overloading**.
There is usually a constructor that has no parameters like the `World()` constructor above.  This is also
called the **no-argument constructor** and it sets the
attributes to default values.   There can also be  constructors with formal parameters to
initialize the attributes, such as the `World(int width, int height)`  constructor.  The World constructor is overloaded
since there are two versions available, each with a different parameter list.

 **Check your understanding**

**❓ 選擇題 `q2_2_1`**

Which of these is overloading?

- 　 (a) When a constructor takes one parameter.  — *For a constructor to be overloaded there must be more than one constructor.*
- 　 (b) When a constructor takes more than one parameter.  — *For a constructor to be overloaded there must be more than one constructor.*
- 　 (c) When one constructor is defined in a class.  — *For a constructor to be overloaded there must be more than one constructor.*
- ✔ (d) When more than one constructor is defined in a class.  — *Overloading means that there is more than one constructor.  The parameter lists must differ in either number, order, or type of parameters.*

**❓ 選擇題 `q2_2_2`**

Which of these is valid syntax for creating and initializing a World object?

- 　 (a) World w = null;  — *This declares a variable w that refers to a World object, but it doesn't create a World object or initialize it.*
- 　 (b) World w = new World;  — *You must include parentheses () to call a constructor.*
- ✔ (c) World w = new World();  — *Use the new keyword followed by the classname and parentheses to create a new object and call the constructor.*
- 　 (d) World w = World();  — *You must use the new keyword to create a new object.*

**❓ 選擇題 `q2_2_3`**

Which of these is valid syntax for creating and initializing a World object with size 300x400?

- 　 (a) World w = (300,400);  — *This is missing the keyword new and the constructor method name World.*
- ✔ (b) World w = new World(300,400);  — *Use the new keyword followed by the classname and parentheses to create a new object and call the constructor.*
- 　 (c) World w = World(300,400);  — *This is missing the keyword new.*
- 　 (d) World  = new World(300,400);  — *The lefthand size of the assignment is missing the variable name.*

![](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/coords.png)
*Figure 2: The coordinate (0,0) is at the top left of the Turtle world.*

### The Turtle Class Constructors

When you use a class that someone has already written for you in a **library**  like the `Turtle` class, you can look up how to use the constructors and
methods in the turtle documentation for that class.  The documentation will
list the **signatures** (or headers) of the constructors or methods which will tell you
their name and parameter list. The **parameter list**, in the **header** of a constructor,
lists the **formal parameters**, declaring the variables that will be passed in as values and their data types.
A no-arguments constructor will have an empty parameter list.

![Turtle Class Constructor Signatures and Parameters](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/TurtleClassDefn.png)
*Figure 3: Turtle Class Constructor Signatures and Parameters*

The `Turtle` class has multiple constructors, although it always requires a World as a parameter
in order to have a place to draw.  The first constructor places the turtle in a default location in the middle of the world.
The second constructor places the turtle at a certain (x,y) location in the world.

```java
World world = new World();
Turtle t1 = new Turtle(world);           //place in center of world
Turtle t2 = new Turtle(50, 100, world);  //place at 50, 100
```

> **Note**
> The order of the argument values matter.
> The `Turtle` constructor takes `(x,y,world)` as parameters in that order.
> If you mix up the order of the parameters it will cause an error, because the parameters will not be the data types that it expects. This is one reason why programming languages have data types -- to allow for error-checking.

 **Check your understanding**

**❓ 選擇題 `q2_2_4`**

Which of these is valid syntax for creating and initializing a Turtle object in the center of the world?

- 　 (a) Turtle t = Turtle(world);  — *You must use the new keyword to create a new Turtle.*
- 　 (b) Turtle t = new Turtle();  — *All turtle constructors must take a world as a parameter.*
- ✔ (c) Turtle t = new Turtle(world);  — *This creates a Turtle object and places it in the center of the world.*
- 　 (d) World t = new Turtle(world);  — *You can not assign a Turtle object to a variable declared to have type World.*

**❓ 選擇題 `q2_2_5`**

Given the Turtle class and a World object referenced by variable world1,
which of the following code segments will correctly create an instance of a
Turtle object at (x,y) coordinates (50,75)?

- 　 (a) Turtle t = new Turtle();  — *There is no Turtle constructor that takes no parameters according to the figure above.*
- 　 (b) Turtle t = new Turtle(50,75);  — *There is no Turtle constructor that takes 2 parameters according to the figure above.*
- 　 (c) Turtle t = new Turtle(world1);  — *This would initialize the Turtle to the middle of the world, not necessarily coordinates (50,150).*
- 　 (d) Turtle t = new Turtle(world1,50,75);  — *Make sure the order of the parameters match the constructor signature above.*
- ✔ (e) Turtle t = new Turtle(50,75,world1);  — *This matches the second constructor above with the parameters of x, y, and world.*

 **Coding Exercise:**

**▶ ActiveCode `code2_2_1`**（課文內練習，有自動測試）

Try changing the code below to create a `World` object with 300x400 pixels.
Where is the turtle placed by default? What parameters do you need to
pass to the `Turtle` constructor to put the turtle near the top right corner? Recall that (0,0) is
the top left corner and y increases as you go down the window. Experiment with different initial locations for the turtle. What happens if you mix up the order of the parameters?

(If the code below does not work in your browser, you can also copy the code into
this repl link (refresh page after forking if it gets stuck) or download the files github to use
in your own IDE.)
```java
public class TurtleConstructorTest
{
  public static void main(String[] args)
  {
      // Change the World constructor to 300x400
      World world = new World(300,300);

      // Change the Turtle constructor to put the turtle in the top right corner
      Turtle t1 = new Turtle(world);

      t1.turnLeft();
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
        super("TurtleConstructorTest");
    }

    @Test
    public void test1()
    {
        String code = getCode();
        String expect = "new World(300,400)";

        int count = countOccurences(code, expect);

        boolean passed = count >= 1;

        passed = getResults("1 new World(300,400)", "" + count  + " new World(300,400)", "Create 300x400 World", passed);
        assertTrue(passed);
    }

    @Test
    public void test2()
    {
        String code = getCode();
        String expect = ",world)";

        int count = countOccurences(code, expect);

        boolean passed = count >= 1;

        passed = getResults("1 new Turtle(x, y, world)", "" + count  + " new Turtle(x, y, world)", "Create Turtle at some x,y position", passed);
        assertTrue(passed);
    }

}
```

</details>

### Object Variables and References

An object is created when you call a constructor. You need to declare an **object variable** to
reference the newly created object.  An object variable has a type that is a class, rather than a primitive
such as int, double or boolean.  `Turtle t1` and `World world` are both object variable declarations since Turtle and World are classes and not primitive types.

You assign an object variable by calling a constructor on the right hand side of an equal sign, for example `World world = new World();` or
`Turtle t1 = new Turtle(world);`.

 **Coding Exercise:**

**▶ ActiveCode `code2_2_2`**（課文內練習，有自動測試）

Run the code below, which creates two instances of the Turtle class.
Add a third turtle object that draws a square by repeatedly turning left and moving forward.
Make sure you give your new turtle a unique variable name.
```java
public class TurtleTest3
{
  public static void main(String[] args)
  {
      World world = new World(300,300);
      Turtle yertle = new Turtle(world);
      Turtle myrtle = new Turtle(world);

      yertle.forward();
      yertle.turnLeft();
      yertle.forward();

      myrtle.turnRight();
      myrtle.forward();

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
        super("TurtleTest3");
    }

    @Test
    public void test1()
    {
        String code = getCode();
        String expect = "new Turtle(world)";

        int count = countOccurences(code, expect);

        boolean passed = count >= 3;
        passed = getResults("3+ Turtles", "" + count  + " Turtles", "Add a new Turtle(s)", passed);
        assertTrue(passed);
    }
}
```

</details>

### Formal Parameters and Pass By Value

In a later lesson you will learn to write your own classes.
However, if you see a class definition like the one below for a class
called `Date`, you should be able to pick out the attributes (instance variables)
and the constructors and know how to use them.

![A Date class showing attributes and constructors](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/DateClass.png)
*Figure 4: A Date class showing attributes and constructors*

 **Check your understanding**

**❓ 選擇題 `q2_2_6`**

Given the `Date` class in the figure above and assuming that months in the `Date` class are numbered starting at 1, which of the following code segments will create a `Date` object for the date September 20, 2020 using the correct constructor?

- 　 (a) Date d = new Date();  — *This would initialize the date attributes to today's date according to the constructor comment above, which might not be Sept. 20, 2020.*
- 　 (b) Date d = new Date(9,20);  — *There is no Date constructor that takes 2 parameters according to the figure above.*
- 　 (c) Date d = new Date(9,20,2020);  — *The comment for the second constructor in the Date class above says that the first parameter must be the year.*
- ✔ (d) Date d = new Date(2020,9,20);  — *This matches the second constructor above with the parameters year, month, day.*
- 　 (e) Date d = new Date(2020,20,9);  — *Make sure the order of the parameters match the constructor signature above.*

When a constructor like `Date(2005,9,1)` is called, the formal parameters, (year, month, day), are set
to copies of the  actual parameters, which are (2005,9,1).  This is **pass by value** which means that
copies of the actual parameter values are passed to the constructor.
These values are used to initialize the object's attributes.

![Parameter Mapping](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/parameterMappingDate.png)
*Figure 5: Parameter Mapping*

The type of the values being passed in as arguments have to match the type of the formal parameter variables.
We cannot give a constructor a `String` object when it is expecting an `int`.
The order of the arguments also matters.
If you mix up the month and the day in the `Date` constructor, you will get a
completely different date, for example January 9th (1/9) instead of Sept. 1st (9/1).

 **Check your understanding**

**❓ 選擇題 `q2_2_7`**

Given the constructor signature `public World(int width, int height)`, what are `width` and `height`?

- 　 (a) objects  — *Objects have attributes and behavior.*
- 　 (b) classes  — *A class defines the data and behavior for all objects of that type.*
- ✔ (c) formal parameters  — *A formal parameter is in the constructor's signature.*
- 　 (d) actual parameters  — *A actual parameter (argument) is the value that is passed into the constructor.*

**❓ 選擇題 `q2_2_8`**

Given the constructor call `new World(150, 200)`, what are `150` and `200`?

- 　 (a) objects  — *Objects have attributes and behavior.*
- 　 (b) classes  — *A class defines the data and behavior for all objects of that type.*
- 　 (c) formal parameters  — *A formal parameter is in the constructor's signature.*
- ✔ (d) actual parameters  — *A actual parameter (argument) is the value that is passed into the constructor.*

This lesson introduces a lot of vocabulary, but don't worry if you don't
understand everything about classes and constructors yet.
You will learn more about how this all works in a later lesson when you write your
own classes and constructors.

### Summary

- **Constructors** initialize the attributes in newly created objects.  They have the same name as the class.

- A **constructor signature** is the constructor name followed by the parameter list which is a list of the types of the parameters and the variable names used to refer to them in the constructor.

- **Overloading** is when there is more than one constructor.  They must differ in the number, type, or order of parameters.

- **New** is a keyword that is used to create a new object of a class.  The syntax is `new ClassName()`.  It creates a new object of the specified class and calls a constructor.

- A **no-argument constructor** is a constructor that doesn't take any passed in values (arguments).

- **Parameters** allow values to be passed to the constructor to initialize the newly created object's attributes.

- The **parameter list**, in the header of a constructor, is a list of the type of the value being passed and a variable name. These variables are called the **formal parameters**.

- **Actual parameters** are the values being passed to a constructor.  The formal parameters are set to a copy of the value of the actual parameters.

- **Formal parameters** are the specification of the parameters in the constructor header.  In Java this is a list of the type and name for each parameter (`World(int width, int height`).

- **Call by value** means that when you pass a value to a constructor or method it passes a copy of the value.

---

<!-- source: Unit2-Using-Objects/topic-2-3-methods-no-params.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/topic-2-3-methods-no-params.html)

## Calling Object Methods Without Parameters

Methods define common behavior for all objects of the class.
In the `Turtle` class, methods
like `forward()` and `turnRight()` give turtle objects the ability to
move forward 100 pixels and turn 90 degrees right.

The methods written for the Turtle class are called **object methods** or **non-static methods**.
An object method *must* be called on an object of the class.
Object methods work with the **attributes** of the object, such as the
direction the turtle is heading or its position.

To call an object method, you must use a variable that references an object, along with the dot (.) operator followed
by the method name.  For example, `yertle.forward();` calls the "forward" method on the turtle referenced
by the variable "yertle", which results in a change to yertle's location.
On the other hand, `myrtle.turnRight()` calls the "turnRight" method on a different turtle object
referenced by the "myrtle" variable, resulting in a change to myrtle's heading.

Every method call is followed by parentheses.
The parentheses `()` after method names are there in case you need to give the
method parameters (data) to do its job.
You must always include the parentheses after the method name.

 **Check Your Understanding: Mixed-up Code**

**🧩 Mixed Up（Parsons）`q2_3_1`**

The following code uses a turtle to draw the digital number 7, but the lines are mixed up.
Drag the code blocks to the right and put them in the correct order to first
draw the line going up (towards the top of the page) and then turn and draw a
line to the left to make a 7. Remember that the turtle is facing the top of the
page when it is first created.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Draw7
{
    public static void main(String[] args)
    {
        World world = new World(300,300);
        Turtle yertle = new Turtle(world);
        yertle.forward();
        yertle.turnLeft();
        yertle.forward();
        world.show(true);
    } // end main
} // end class
```

 **Coding Exercise:**

**▶ ActiveCode `code2_3_1`**（課文內練習，有自動測試）

Can you make yertle draw the digital number 8, as 2 squares on top of each other?
```java
public class TurtleDraw8
{
  public static void main(String[] args)
  {
      World world = new World(300,300);
      Turtle yertle = new Turtle(world);
      // Make yertle draw an 8 with 2 squares
      yertle.forward();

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
        super("TurtleDraw8");
    }

    @Test
    public void test1()
    {
        String orig = "public class TurtleDraw8\n{\n  public static void main(String[] args)\n  {\n      World world = new World(300,300);\n      Turtle yertle = new Turtle(world);\n      // Make yertle draw an 8 with 2 squares\n      yertle.forward();\n\n\n      world.show(true);\n  }\n}\n";
        boolean passed = codeChanged(orig);
        assertTrue(passed);
    }

    @Test
    public void test2() {
        String code = getCode();
        int numForward = countOccurences(code, "forward()");

        boolean passed = numForward >= 7;

        passed = getResults("7 or more", ""+numForward, "Calls to forward()", passed);
        assertTrue(passed);
    }

    @Test
    public void test3() {
        String code = getCode();
        int numTurn = countOccurences(code, ".turn");

        boolean passed = numTurn >= 5;

        passed = getResults("5 or more", ""+numTurn, "Calls to turnRight() or turnLeft()", passed);
        assertTrue(passed);
    }
}
```

</details>

###  Programming Challenge : Draw two letters

Write code in the editor window below (or use the repl link) to create  2 turtles to draw
a pair of simple block-style letters that use just straight lines (no curves or diagonals).
Each turtle should draw a different letter at a different location.
Go back to the previous lesson and look over the various Turtle constructors if you forget how to create a turtle at a particular x,y location.

Here are some simple turtle methods that you can use:

- `forward();`
- `turnLeft();`
- `turnRight();`
- `backward();`
- `penUp();`
- `penDown();`

**▶ ActiveCode `code2_3_2`**（Programming Challenge，有自動測試）

You can make the world larger if you need more space to draw.
```java
public class Turtle2Letters
{
  public static void main(String[] args)
  {
      World world = new World(500,500);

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
        super("Turtle2Letters");
    }

    @Test
    public void test1()
    {
        String code = getCode();
        String expect = "new Turtle(";

        int count = countOccurences(code, expect);

        boolean passed = count >= 2;
        passed = getResults("2+ Turtles", "" + count  + " Turtles", "Add two Turtles", passed);
        assertTrue(passed);
    }

    @Test
    public void test2()
    {
        String code = getCode();
        String[] lines = code.split("\n");

        boolean passed = lines.length >= 20;
        passed = getResults("20 or more lines", lines.length + " lines", "Adding a reasonable amount of lines to code", passed);
        assertTrue(passed);
    }
}
```

</details>

You may notice that it is challenging to have your turtles draw with these simple methods, which do
not have formal parameters (there is nothing between the left and right parenthesis).
In the next lesson, we will use more complex methods that include formal parameters,
where you can indicate how many pixels the turtle should move or what angle to turn!

### Summary

- **Methods** are a set of instructions that define the behaviors for objects of the class.

- Use **dot notation** to execute an object's method.  This is the object's name followed by the dot (.) operator followed by the method name and parentheses: **object.method();**

- A **method signature** is the method name followed by the parameter list which gives the type and name for each parameter.

- If a method has no parameters, you still need the parentheses after the name when you call the method.

- An **object method** or **non-static method** is one that must be called on an object of a class.  It usually works with the object's attributes.

- A **static method** or **class method** method is one that doesn't need to be called on an object of a class.

---

<!-- source: Unit2-Using-Objects/topic-2-4-methods-with-params.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/topic-2-4-methods-with-params.html)

## Calling Methods With Parameters

In the last lesson, we used methods like forward() and turnRight() to make the turtle draw lines.
You may have noticed that forward() and backward() always move the same number of
pixels (100 pixels), and turnRight() and turnLeft() always turn at right angles (90 degrees).
This is a little limiting. What if we wanted to draw a triangle or the letter A?
These require smaller angles to draw diagonal lines and different length lines.

Luckily, there are more complex methods in the Turtle class that let you specify the number of
pixels to move forward or the number of degrees to turn.  For example, we can use `forward(25)` to make the turtle go
forward 25 pixels or `turn(30)` to make the turtle turn 30 degrees.
The methods signatures define **formal parameters**, which are placeholders for values that will be passed into the
method when it is called.  The values passed in are **arguments** or **actual parameters**.

Although some people use the words parameters and arguments interchangeably, there is a subtle difference.
When a method is defined, the method signature will list the formal parameters.  The method implementation will
use the formal parameters to customize the object behavior. The code below
shows the signature for the forward method, which has a
parameter variable called pixels (the method implementation is not shown).  The subsequent code block
shows the method call forward(25).  The actual parameter
value 25  will get copied into the formal parameter variable pixels.

```java
// The method signature has one formal parameter of type int.
public void forward(int pixels) // parameter pixels
```

```java
// Method call must pass an argument (also called actual parameter) that is an int value
yertle.forward(25);
```

 **Check your understanding**

**✏️ 配對題 `q2_4_1`**
Drag the definition from the left and drop it on the correct word on the right.  Click the "Check Me" button to see if you are correct.
- an object's behaviors or functions that can be used or called to do its job ↔ methods
- the values or data passed to an object's method ↔ arguments or actual parameters
- the variables in a method's definition that hold the arguments ↔ formal parameters
- asking to run the method ↔ method call

The Turtle class inherits many attributes and methods from another class called SimpleTurtle.  You will learn about
inheritance in a later lesson.  But for now you can look at the  Turtle class diagram listed in the figure below that shows
some (not all) of the attributes and methods inherited from the SimpleTurtle class.    The formal parameters
are shown between the parentheses that follow the method name, and list the type after the parameter name.
While the notation might be different that what you are used to for Java code,
the class model should give you some ideas about new ways to move your turtle objects.
You can see all the methods that are inherited in Turtle in this javadoc (documentation) file.

![Turtle class diagram](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/turtleUMLClassDiagram.png)
*Figure 1: Turtle Class Diagram*

Methods are said to be **overloaded** when there
are multiple methods with the same name but a different number or type of parameters.
For example, the Turtle class diagram lists two different forward methods, one with no parameters
and one that has a formal parameter of type int that tells the turtle how much to move forward.

> **Note**
> A class diagram may list the parameter type after the variable name, such as `pixels : int`.
> However, when you write Java code you always list the type before the variable `int pixels`.

 **Coding Exercise**

Experiment with using some turtle methods that take parameters.
If the code below does not work in your browser, you can also use the Turtle code
at this repl link (refresh page after forking and if it gets stuck) or download
the files github to use in your own IDE.

**▶ ActiveCode `code2_4_1`**（課文內練習，有自動測試）

1. Can you make yertle draw a square and change the pen color for each side of the square?
Try something like: yertle.setColor(Color.red);
This uses the Color class in Java which has some colors predefined like
red, yellow, blue, magenta, cyan.
You can also use more specific methods like setPenColor, setBodyColor, and setShellColor.
2. Can you draw a triangle? The turnRight() method always does 90 degree turns, but you'll need 60 degree angles for a equilateral triangle. Use the turn method which has a parameter for the angle of the turn in degrees. For example, turn(90) is the same as turnRight(). Try drawing a triangle with different colors.
```java
import java.awt.Color;   //import Color class

public class TurtleTestMethods
{
  public static void main(String[] args)
  {
      World world = new World(300,300);
      Turtle yertle = new Turtle(world);

      yertle.forward(100);
      yertle.turnLeft();
      yertle.forward(75);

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
        super("TurtleTestMethods");
    }

    @Test
    public void test1()
    {
        String orig = "public class TurtleTestMethods\n{\n  public static void main(String[] args)\n  {\n      World world = new World(300,300);\n      Turtle yertle = new Turtle(world);\n\n      yertle.forward(100);\n      yertle.turnLeft();\n      yertle.forward(75);\n\n      world.show(true);\n  }\n}\n";
        boolean passed = codeChanged(orig);
        assertTrue(passed);
    }

    @Test
    public void test2()
    {
        String code = getCode();
        int numColors = countOccurences(code, "Color(");

        boolean passed = numColors >= 4;
        passed = getResults("4 or more", ""+numColors, "Changing color at least 4 times", passed);
        assertTrue(passed);
    }

    @Test
    public void test3()
    {
        String code = getCode();
        int numTurns = countOccurences(code, ".turn");

        boolean passed = numTurns >= 4;
        passed = getResults("4 or more", ""+numTurns, "Number of turns", passed);
        assertTrue(passed);
    }

    @Test
    public void test4()
    {
        String code = getCode();
        int numTurns = countOccurences(code, ".turn(");

        boolean passed = numTurns >= 1;
        passed = getResults("1 or more", ""+numTurns, "Calls to turn(...)", passed);
        assertTrue(passed);
    }

    @Test
    public void test5()
    {
        String code = getCode();
        int numForward = countOccurences(code, ".forward(");

        boolean passed = numForward >= 4;
        passed = getResults("4 or more", ""+numForward, "Calls to forward()", passed);
        assertTrue(passed);
    }
}
```

</details>

 **Test your understanding - mixed up code**

Try the following mixed up code to draw a simple house made of a square and a triangle roof.

![simple house](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/house.png)

**🧩 Mixed Up（Parsons）`q2_4_2`**

The following code uses a turtle to draw a simple house, but the lines are mixed up.
Note that the turtle variable name is "builder"
rather than "yertle" or "myrtle". Drag the code blocks to the right and put them in the correct order to first draw a square for the house and then a red triangle for the roof.  Click on the "Check Me" button to check your solution.  You can copy and paste this code in the Active Code window above to see it in action.

正確順序（標 ✗ 的是干擾方塊）：
```java
import java.awt.Color;   //import Color class
public class TurtleDrawHouse
{
   public static void main(String[] args)
   {
      World world = new World(300,300);
      Turtle builder = new Turtle(world);
      // Draw a square
      builder.turnRight();
      builder.forward(100);
      builder.turnRight();
      builder.forward(100);
      builder.turnRight();
      builder.forward(100);
      builder.turnRight();
      builder.forward(100);
      builder.setColor(Color.red);
      // Draw a triangle
      builder.turn(30);
      builder.forward(100);
      builder.turn(120);
      builder.forward(100);
      builder.turn(120);
      builder.forward(100);
      world.show(true);
   }
}
```

###  Programming Challenge : Turtle House

![simple house](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/houseWithWindows.png)

Design a house and have the turtle draw it with different colors
below (or with this repl link). Can you add windows and a door?

To draw a window, you will need to do penUp() to walk the turtle into position.  For example, given a turtle named "builder":

```java
builder.penUp();
builder.moveTo(120,200);
builder.penDown();
```

It may help to act out the code pretending you are the turtle.
Remember that the angles you turn depend on which direction you are facing,
and the turtle begins facing up.

**▶ ActiveCode `code2_4_2`**（Programming Challenge，有自動測試）

```java
import java.awt.Color;   //import Color class
public class TurtleHouseChallenge
{
  public static void main(String[] args)
  {
      World world = new World(300,300);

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
        super("TurtleHouseChallenge");
    }

    @Test
    public void test1()
    {
        String orig = "public class TurtleHouseChallenge\n{\n  public static void main(String[] args)\n  {\n      World world = new World(300,300);\n\n\n\n      world.show(true);\n  }\n}\n";
        boolean passed = codeChanged(orig);
        assertTrue(passed);
    }

    @Test
    public void test2()
    {
        String code = getCode();
        int num = countOccurences(code, "moveTo(");

        boolean passed = num >= 3;
        passed = getResults("3 or more", ""+num, "Calls moveTo(...)", passed);
        assertTrue(passed);
    }

    @Test
    public void test3()
    {
        String code = getCode();
        int num = countOccurences(code, ".penUp()");

        boolean passed = num >= 3;
        passed = getResults("3 or more", ""+num, "Calls penUp()", passed);
        assertTrue(passed);
    }

    @Test
    public void test4()
    {
        String code = getCode();
        int num = countOccurences(code, ".penDown(");

        boolean passed = num >= 3;
        passed = getResults("3 or more", ""+num, "Calls penDown()", passed);
        assertTrue(passed);
    }
    @Test
    public void test5()
    {
        String code = getCode();
        int numTurns = countOccurences(code, ".turn");

        boolean passed = numTurns >= 12;
        passed = getResults("12 or more", ""+numTurns, "turns", passed);
        assertTrue(passed);
    }

    @Test
    public void test6()
    {
        String code = getCode();
        int numForward = countOccurences(code, ".forward(");

        boolean passed = numForward >= 12;
        passed = getResults("12 or more", ""+numForward, "Calls to forward()", passed);
        assertTrue(passed);
    }
}
```

</details>

### Summary

- **Methods** define the behaviors or functions for objects.

- To use an object's method, you must use the object name and the dot (.) operator followed by the method name, for example **object.method();**

- Some methods take parameters/arguments that are placed inside the parentheses **object.method(arguments)**.

- Values provided in the parameter list need to correspond to the order and type in the method signature.

---

<!-- source: Unit2-Using-Objects/topic-2-5-methods-return.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/topic-2-5-methods-return.html)

## Calling Methods that Return Values

Formal parameters allow you to pass a value into a method.  A method can also pass a value out when it is finished.
If a method is a **void method**,
like most of the methods we have seen so far, it does not return a value when called.
But some methods **return** a value when called.

You can see all the methods that are inherited in Turtle in this javadoc (documentation) file.
The first column in the method summary indicates the **return type** of the method.
Most of the Turtle methods have a void return type.
A void method is often used to modify an object's attributes.
For example, the `forward()` method changes the
turtle location, while the `turnLeft()` method changes the direction.

Now look at the methods in the first column having a return type that is *not* void.  The non-void
methods tend to start
with the word "get" or "is".
Rather than changing an object's attribute, these methods
return an attribute value.
For example, the `getXPos()` method will return a turtle's x position.
We refer to non-void methods that return an attribute value as **getter** methods.

When you use a method that returns a value, you need to save what it
returns in a variable or use the value in some way for example by printing it out.
The data type of the variable must match the data type of the return value of the method.
In the example below the `getWidth()` method returns an int, so we need to assign the result
into an int variable `int width = yertle.getWidth();`.

Here are some examples of using getter methods for a particular turtle object.  Notice the value returned
from each getter method is either stored in a variable or used in a print statement.

```java
Turtle yertle = new Turtle(world);
int width = yertle.getWidth();
int height = yertle.getHeight();
System.out.println("Yertle's width is: " + width);
System.out.println("Yertle's height is: " + height);
System.out.println("Yertle's x position is: " + yertle.getXPos() );
System.out.println("Yertle's y position is: " + yertle.getYPos() );
```

> **Note**
> A common error is forgetting to do something with the value returned from a method.
> When you call a method that returns a value, you should do something with that value
> like saving it into a variable or printing it out.

 **Coding Exercise:**

**▶ ActiveCode `code2_5_1`**（課文內練習，有自動測試）

Try the code below that changes the turtle's width and height. How big or small can you make yertle?

(If the code below does not work in your browser, you can also copy in the code below into the Turtle code at this repl link (refresh page after forking and if it gets stuck) or download the files github to use in your own IDE.)
```java
public class TurtleTestGetSet
{
  public static void main(String[] args)
  {
      World world = new World(300,300);
      Turtle yertle = new Turtle(world);
      System.out.println("Yertle's original width is: " + yertle.getWidth());
      System.out.println("Yertle's original height is: " + yertle.getHeight());
      yertle.setWidth(200);
      yertle.setHeight(200);
      System.out.println("Yertle's new width is: " + yertle.getWidth());
      System.out.println("Yertle's new height is: " + yertle.getHeight());
      yertle.turnRight();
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
        super("TurtleTestGetSet");
    }

    @Test
    public void test1()
    {
        String orig = "public class TurtleTestGetSet\n{\n  public static void main(String[] args)\n  {\n      World world = new World(300,300);\n      Turtle yertle = new Turtle(world);\n      System.out.println(\"Yertle's width is: \" + yertle.getWidth());\n      yertle.setWidth(200);\n      yertle.setHeight(200);\n      System.out.println(\"Yertle's width is: \" + yertle.getWidth());\n      yertle.turnRight();\n      world.show(true);\n  }\n}\n";
        boolean passed = codeChanged(orig);
        assertTrue(passed);
    }
}
```

</details>

 **Coding Exercise:**

**▶ ActiveCode `code2_5_2`**（課文內練習，有自動測試）

Fix the errors in the code below so that it prints out the area of the space that the turtle occupies by multiplying its width and height. Remember that you have to do something with the values that the get methods return.
```java
public class TurtleArea
{
  public static void main(String[] args)
  {
      World world = new World(300,300);
      Turtle yertle = new Turtle(world);

      int area;
      yertle.getWidth() * getHeight;
      System.out.println("Yertle's area is: ");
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
        super("TurtleArea");
    }

    @Test
    public void test1()
    {
        String actual = getMethodOutput("main");
        String expected = "Yertle's area is: 270";
        boolean passed = getResults(expected, actual, "Prints correct answer");
        assertTrue(passed);
    }
}
```

</details>

### toString() Methods

Another common method that returns a value is the **toString()** method. This method is called automatically to try to convert an object to a String when it is needed, for example in a print statement. In the Turtle class, the toString() method returns a String description of the turtle.

```java
Turtle yertle = new Turtle(world);
yertle.setName("yertle"); // set name before you use toString()
System.out.println(yertle.toString());
// Or you can just use the object here and it will call toString() automatically!
System.out.println(yertle);
```

 **Coding Exercise:**

**▶ ActiveCode `code2_5_3`**（課文內練習，有自動測試）

Try some of the get methods and the toString() method in the program below. Note that you have to print out what the get methods return in order to see what they do!
```java
public class TurtleTestMethods2
{
  public static void main(String[] args)
  {
      World world = new World(300,300);
      Turtle yertle = new Turtle(world);

      // Try some get methods here!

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
        super("TurtleTestMethods2");
    }

    @Test
    public void test1()
    {
        String code = getCode();
        int num = countOccurences(code, "getWidth()");

        boolean passed = num > 0;
        getResults(">=1", "" + num, "Calls to getWidth()");
        assertTrue(passed);
    }

    @Test
    public void test2()
    {
        String code = getCode();
        int num = countOccurences(code, "getHeight()");

        boolean passed = num > 0;
        getResults(">=1", "" + num, "Calls to getHeight()");
        assertTrue(passed);
    }

    @Test
    public void test3()
    {
        String code = getCode();
        int num = countOccurences(code, "toString()") + countOccurences(code, "System.out.println(yertle)");

        boolean passed = num > 0;
        getResults(">=1", "" + num, "Calls to toString()");
        assertTrue(passed);
    }
}
```

</details>

### Methods with Arguments and Return Values

Methods that have argument values and return values are like mathematical functions.
Given some input value, the functions computes and returns another value as a result.

![function](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/function.png)
*Figure 1: Method that takes arguments (actual parameters) and returns a value*

For example, the Turtle class has a function method `public double getDistance(int x, int y)`.  The  function computes the
distance between the turtle's current location and  the location passed to the x and y formal parameters.
You will not write your own methods until Unit 5, but you should be able to trace through
method calls that return a value such as the Turtle getter and function methods.

###  Programming Challenge : Turtle Distances

1. The Turtle class has a method called getDistance(x,y) which will return the turtle's distance from a point (x,y).
Can you find yertle's distance from the point (0,0)?   Keep in mind the signature for the function  `public double getDistance(int x, int y)`.
The function returns a double, so you need a variable to store the result.

2. Add another turtle named mertle and make both turtles move. Then find the distance between them.
You must use the getXPos() and getYPos() methods as well as the getDistance() method.  Ask mertle for their x and y values, then
call the getDistance on yertle passing in mertle's x and y values.  Keep in mind getXPos() and getYPos() both return an int.

**▶ ActiveCode `code2_5_4`**（Programming Challenge，有自動測試）

```java
public class TurtleTestDistance
{
  public static void main(String[] args)
  {
      World world = new World(300,300);
      Turtle yertle = new Turtle(world);

      // Can you find yertle's distance from the point (0,0)?

      // Can you find the distance between 2 turtles?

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
        super("TurtleTestDistance");
    }

    @Test
    public void test2()
    {
        String code = getCode();
        int num = countOccurences(code, ".getXPos()");

        boolean passed = num > 0;
        getResults(">=1", "" + num, "Calls to getXPos()");
        assertTrue(passed);
    }

    @Test
    public void test3()
    {
        String code = getCode();
        int num = countOccurences(code, ".getYPos()");

        boolean passed = num > 0;
        getResults(">=1", "" + num, "Calls to getYPos()");
        assertTrue(passed);
    }

    @Test
    public void test4()
    {
        String code = getCode();
        int num = countOccurences(code, ".getDistance(");

        boolean passed = num >= 2;
        getResults(">=2", "" + num, "Calls to getDistance(...)");
        assertTrue(passed);
    }

    @Test
    public void test1()
    {
        String code = getCode();
        int num = countOccurences(code, ".getDistance(0,0)");

        boolean passed = num >= 1;
        getResults(">=1", "" + num, "Calls getDistance(0,0)");
        assertTrue(passed);
    }
}
```

</details>

### Summary

- Some methods return values.
- To use the return value when calling a method, it must be stored in a variable or used as part of an expression. The variable data type must match the return type of the method.

---

<!-- source: Unit2-Using-Objects/topic-2-6-strings.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/topic-2-6-strings.html)

## Strings

**Strings** in Java are objects of the `String` class that hold sequences of characters (a, b, c, $, etc). Remember that a class (or classification) in Java defines the data that all objects of the class have (the fields) and the behaviors, the things that objects know how to do (the methods).

You can declare a variable to be of type `String`.

> **Note**
> Class names in Java, like `String`, begin with a capital letter.  All primitive types: `int`, `double`, and `boolean`, begin with a lowercase letter.  This is one easy way to tell the difference between primitive types and class types.

**▶ ActiveCode `code2_6_1`**（課文內練習，有自動測試）

Run the following code.  What does it print?
```java
public class Test1
{
   public static void main(String[] args)
   {
     String greeting = null;
     System.out.println(greeting);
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
         String expect = "null";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

The code above declares an object variable named `greeting` and sets the value of greeting to the Java keyword `null` to show that it doesn't refer to any object yet.  So `System.out.println(greeting);` will print `null`.

Object variables **refer** to objects in memory.  A reference is a way to find the actual object, like adding a contact to your phone lets you reach someone without knowing exactly where they are.  The value of greeting is null since the string object has not been created yet.

![](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/greeting.png)
*Figure 1: Initial value for an object reference*

In Java there are two ways to create an object of the `String` class.  You can use the `new` keyword followed by a space and then the class constructor and then in parentheses you can include values used to initialize the fields of the object.  This is the standard way to create a new object of a class in Java.

```java
greeting = new String("Hello");
```

In Java you can also use just a **string literal**, which is a set of characters enclosed in double quotes (`"`), to create a `String` object.

```java
greeting = "Hello";
```

In both cases an object of the `String` class will be created in memory and the value of the variable greeting will be set to an object reference, a way to find that object.

 **Coding Exercise:**

**▶ ActiveCode `code2_6_2`**（課文內練習，有自動測試）

Here is an active code sample that creates two greeting strings: one using a string literal and the other using new
and the String constructor. Change the code to add 2 new strings called firstName and lastName,
one using a string literal and the other using new, and print them out with the greetings.
```java
public class StringTest
{
   public static void main(String[] args)
   {
     String greeting1 = "Hello!";
     String greeting2 = new String("Welcome!");
     System.out.println(greeting1);
     System.out.println(greeting2);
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
        String origCode = "public class StringTest {      public static void main(String[] args)      { String greeting1 = \"Hello!\";        String greeting2 = new String(\"Welcome!\");System.out.println(greeting1); System.out.println(greeting2); }    }";
        boolean changed = codeChanged(origCode);
        assertTrue(changed);
    }
}
```

</details>

**▶ ActiveCode `code2_6_3`**（課文內練習，有自動測試）

Now that greeting refers to an actual object we can ask the object what class created it. Try the following.  What does it print?
```java
public class Test2
{
   public static void main(String[] args)
   {
     String greeting = "Hello";
     Class currClass = greeting.getClass();
     System.out.println(currClass);
     Class parentClass = currClass.getSuperclass();
     System.out.println(parentClass);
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
         String expect = "class java.lang.String\nclass java.lang.Object";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

The code above will first print `class java.lang.String` since `greeting` was created by the `String` class.  The full name for the `String` class is `java.lang.String`.  The `java.lang` part is the **package** name.  Every class in the Java language is in a package and the standard classes like `String` are in the `java.lang` package.  Every object in Java knows the class that created it.  Also, every class knows its **parent** class.  Yes, a class can have a parent class, just as people have parents.  But, in Java a class can only have one parent.  A class can `inherit` object fields and methods from a parent class, just like you might inherit musical ability from a parent.  The fourth line will print `class java.lang.Object` because the parent class (**superclass**) of the String class is the Object class.  All classes in Java inherit from the Object class at some point in their ancestry.

![](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/stringObject.png)
*Figure 2: Object variable of type String with a reference to a String object which has a reference to the String class which has a reference to the Object class.*

### String Operators - Concatenation

Strings can be **appended** to each other to create a new string using the `+` or `+=` operator . This is also called **concatenation**.

**▶ ActiveCode `code2_6_4`**（課文內練習，有自動測試）

Try the following code. Add another variable lastName that is "Hernandez". Use += or + to add the lastname variable after name
to the result, with a space between first and last name. Add 2 more exclamation points (!) to the end of the happy birthday greeting in result.
```java
public class Test1
{
   public static void main(String[] args)
   {
     String start = "Happy Birthday";
     String name = "Jose";
     String result = start + " " + name;  // add together strings
     result += "!"; // add on to the same string
     System.out.println(result);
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
         String expect = "Happy Birthday Jose Hernandez!!!";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }

     @Test
     public void testPrintStringsB() throws IOException
     {

                  String code = getCode();
                  int count = countOccurences(code, "+ lastName") ;
                  boolean passed = count >= 1;

                  passed = getResults("1 count", "" + count  + " count", "string concatenation with lastName variable", passed);
                  assertTrue(passed);
     }
 }
```

</details>

> **Note**
> Note that spaces are not added between strings automatically.  If you want a space between two strings then add one using + " " +. If you forget to add spaces, you will get smushed output like "HiJose" instead of "Hi Jose".  And remember that variables are never put inside the quotes ("") since this would print the variable name out letter by letter instead of its value.

 **Check Your Understanding**

**❓ 選擇題 `q2_6_1`**

Given the following code segment, what is in the string referenced by s1?

```java
String s1 = "xy";
String s2 = s1;
s1 = s1 + s2 + "z";
```

- 　 (a) xyz  — *s1 will equal "xy" plus another "xy" then z at the end.*
- ✔ (b) xyxyz  — *s1 contains the original value, plus itself, plus "z"*
- 　 (c) xy xy z  — *No spaces are added during concatenation.*
- 　 (d) xy z  — *No spaces are added during concatenation, and an additional "xy" should be included at the beginning.*
- 　 (e) z  — *s1 was set to "xy" initially, so the final answer will be "xyxyz"*

You can even add other items to a string using the `+` operator.  The other item will be converted to a string using the `toString` operator if it is an object and then appended to the current string.  All objects inherit a `toString` method that returns a string representation of the object.

 **Coding Exercise:**

**▶ ActiveCode `code2_6_5`**（課文內練習，有自動測試）

What do you think the following will print? Guess before you hit run. If you want the addition to take place before the numbers are turned into a string what should you do? Try to modify the code  so that it adds 4 + 3 before appending the value to the string. Hint: you used this to do addition before multiplication in arithmetic expressions.
```java
public class Test2
{
   public static void main(String[] args)
   {
     String message = "12" + 4 + 3;
     System.out.println(message);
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
         String expect = "127";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
 }
```

</details>

> **Note**
> If you are appending a number to a string it will be converted to a string first before being appended.

Since the same operators are processed from left to right this will print `1243`.  First 4 will be turned into a string and appended to 12 and then 3 will be turned into a string and appended to 124.  If you want to do addition instead, try using parentheses!

What if you wanted to print out a double quote " character? Since the double quote " is a special character with meaning in Java, we put in a backslash in front of the quote to signal that we want just the character. This is called a **backslash escape sequence**. And if you wanted to print out a backslash, you would have to backslash it too in order to escape its special meaning. Another useful backslashed character is backslash \\n which will put in a newline.

**▶ ActiveCode `code2_6_7`**（課文內練習，有自動測試）

```java
public class TestEscape
{
   public static void main(String[] args)
   {
     String message = "Here is a backslash quote \" " +
       " and a backslashed backslash (\\) " +
       "Backslash n \n prints out a new line.";
     System.out.println(message);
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
         String expect = output;
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

###  Programming Challenge : Mad Libs

Have you ever played MAD LIBS? In this game, you first choose a bunch of words without looking at the story and then those words are filled into the story to make it sound very wacky! Fill in the variables below with Strings for each word, and then run to see the wacky story.

Then, come up with another story that uses at least 5 new String variables.
When you're done, try another team's mad libs code.
If you create this program in a Java IDE,  you can use input to read in the words (see input examples using the Scanner).

**▶ ActiveCode `code2_6_8`**（Programming Challenge，有自動測試）

If you used repl.it for this challenge, copy the url of your repl here to turn in.
```java
public class MadLibs1
{
   public static void main(String[] args)
   {
     // fill these in with silly words/strings (don't read the poem yet)
     String pluralnoun1 =
     String color1 =
     String color2 =
     String food =
     String pluralnoun2 =

     // Run to see the silly poem!
     System.out.println("Roses are " + color1);
     System.out.println(pluralnoun1 + " are " + color2);
     System.out.println("I like " + food);
     System.out.println("Do " + pluralnoun2 + " like them too?");

     // Now come up with your own silly poem!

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
         String expect = "Roses are *\n* are *\nI like *\nDo * like them too?";

         boolean passed = getResultsRegEx(expect, output, "Expected output from main");
         assertTrue(passed);
     }

     @Test
     public void testNull() throws IOException
     {
         String output = getMethodOutput("main");
         String expect = "null";

         String actual = countOccurences(output, expect) + " null values";

         boolean passed = getResults("0 null values", actual, "No null values");
         assertTrue(passed);
     }
 }
```

</details>

### Summary

- **Strings** in Java are objects of the `String` class that hold sequences of characters.

- String objects can be created by using string literals (String s = "hi";) or by calling the String class constructor (String t = new String("bye");).

- **new** is used to create a new object of a class.
- **null** is used to indicate that an object reference doesn't refer to any object yet.

- String objects can be concatenated using the + or += operator, resulting in a new String object.

- Primitive values can be concatenated with a String object. This causes implicit conversion of the values to String objects.

- Escape sequences start with a backslash \\ and have special meaning in Java. Escape sequences used in this course include \", \\, and  \\n to print out a quote, backslash, and a new line.

---

<!-- source: Unit2-Using-Objects/topic-2-7-string-methods.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/topic-2-7-string-methods.html)

## String Methods

A string holds characters in a sequence.  Each character is at a position or **index** which starts with 0 as shown below.  An **index** is a number associated with a position in a string.  The length of a string is the number of characters in it including any spaces or special characters.  The string below has a length of 14.

![a string with the position (index) shown above each character](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/stringIndicies.png)
*Figure 1: A string with the position (index) shown above each character*

> **Note**
> The first character in a string is at index 0 and the last characters is at **length** - 1.

The String class which is built into the default java.lang library simplifies a
lot of complex programming tasks for us.
Classes are grouped together into a **package** like java.lang.
Many other useful library packages can be imported in. Programmers
provide **Application Program Interfaces (APIs)** to allow other programmers
to use their code. Documentation for APIs and libraries are essential to understanding the
attributes and behaviors of an object of a class.

The String class has many useful methods that you can view in the String api.  This unit explores a few of the methods.

-  **int length()** method returns the number of characters in the string, including spaces and special characters like punctuation.

-  **String substring(int from, int to)** method returns a new string with the characters in the current string starting with the character at the `from` index and ending at the character *before* the `to` index (if the `to` index is specified, and if not specified it will contain the rest of the string).

-  **int indexOf(String str)** method returns the index of the beginning of `str` in the current string or -1 if it isn't found.

-  **int compareTo(String other)** returns a negative value if the current string is less than the `other` string alphabetically, 0 if they have the same characters in the same order, and a positive value if the current string is greater than the `other` string alphabetically.

-  **boolean equals(String other)** returns true when the characters in the current string are the same as the ones in the `other` string.  This method is inherited from the Object class, but is **overriden** which means that the String class has its own version of that method.

### String Methods: length, substring, indexOf

Run the code below to see the output from the String methods `length`, `substring`, and `indexOf`. The length method returns the number of characters in the string, not the last index which is length-1. The `str.substring(from,to)` method returns the substring from the `from` index up to (but not including) the `to` index. The method `str.indexOf(substring)` returns the index of where it finds substring in str or -1 if it is not there.

**▶ ActiveCode `code2_7_1`**（課文內練習，有自動測試）

This code shows the output from String methods length, substring, and indexOf. How many letters does substring(0,3) return? What does indexOf return when its argument is not found?
```java
public class Test1
{
   public static void main(String[] args)
   {
     String message1 = "This is a test";
     String message2 = "Hello Class";

     System.out.println(message1.length());
     System.out.println(message2.length());

     System.out.println(message1.substring(0,3));
     System.out.println(message2.substring(4,5));
     System.out.println(message1.substring(5));

     System.out.println(message1.indexOf("is")); // This will match the is in "This"!
     System.out.println(message1.indexOf("Hello"));
     System.out.println(message2.indexOf("Hello"));

     System.out.println(message2.toLowerCase());
     System.out.println(message2.toUpperCase());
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
         String expect = "14\n11\nThi\no\nis a test\n2\n-1\n0\nhello class\nHELLO CLASS";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

> **Note**
> Remember that substring(from,to) does not include the character at the `to` index! To return a single character at index i, use `str.substring(index, index + 1)`.

 **Check your understanding**

**❓ 選擇題 `q2_7_1`**

What is the value of pos after the following code executes?

```java
String s1 = "abccba";
int pos = s1.indexOf("b");
```

- 　 (a) 2  — *The first character is at index 0 in a string.*
- ✔ (b) 1  — *The method indexOf returns the first position of the passed str in the current string starting from the left (from 0).*
- 　 (c) 4  — *Does indexOf start from the left or right?*
- 　 (d) -1  — *Does the string contain a b?*

**❓ 選擇題 `q2_7_2`**

What is the value of len after the following code executes?

```java
String s1 = "baby";
int len = s1.length();
```

- 　 (a) 2  — *Length returns the number of characters in the string, not the number of characters in the name of the string.*
- 　 (b) 3  — *The position of the last character is 3, but the length is 4.*
- ✔ (c) 4  — *Length returns the number of characters in the string.*
- 　 (d) -1  — *Length is never negative.*

**❓ 選擇題 `q2_7_3`**

What is the value of s2 after the following code executes?

```java
String s1 = "baby";
String s2 = s1.substring(0,3);
```

- 　 (a) baby  — *This would be true if substring returned all the characters from the first index to the last inclusive, but it does not include the character at the last index.*
- 　 (b) b  — *This would be true if it was s1.substring(0,1)*
- 　 (c) ba  — *This would be true if it was s1.substring(0,2)*
- ✔ (d) bab  — *Substring returns all the characters from the starting index to the last index - 1.*

**❓ 選擇題 `q2_7_4`**

What is the value of len after the following executes?

```java
String s1 = "Miss you!";
int len = s1.length();
```

- 　 (a) 7  — *Count spaces and punctuation in the length.*
- 　 (b) 8  — *Did you forget to count a space or punctuation?*
- ✔ (c) 9  — *The length method returns the number of characters including spaces and punctuation.*

**❓ 選擇題 `q2_7_5`**

What is the value of s2 after the following code executes?

```java
String s1 = "baby";
String s2 = s1.substring(2);
```

- ✔ (a) by  — *The method substring(index) will return all characters starting the index to the end of the string.*
- 　 (b) aby  — *This would be true if it was substring(1);*
- 　 (c) a  — *This would be true if it was substring(1,2);*
- 　 (d) b  — *This would be true if it was substring(2,3);*
- 　 (e) ba  — *This would be ture if it was substring(0,2);*

### CompareTo and Equals

We can compare primitive types like int and double using operators like == and < or >, which you will learn about in the next unit. However, with reference types like String, you must use the methods equals and compareTo, not == or < or >.

The method `compareTo` compares two strings character by character. If they are equal, it returns 0. If the first string is alphabetically ordered before the second string (which is the argument of compareTo), it returns a negative number. And if the first string is alphabetically ordered after the second string, it returns a positive number. (The actual number that it returns does not matter, but it is the distance in the first letter that is different, e.g. A is 7 letters away from H.)

![compareTo](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/compareTo.png)
*Figure 2: compareTo returns a negative or positive value or 0 based on alphabetical order*

The equals method compares the two strings character by character and returns true or false. Both compareTo and equals are case-sensitive. There are case-insensitive versions of these methods, `compareToIgnoreCase` and `equalsIgnoreCase`.

Run the example below to see the output from `compareTo` and `equals`. Since "Hello!" would be alphabetically ordered after "And", compareTo returns a positive number. Since "Hello!" would be alphabetically ordered before "Zoo", compareTo returns a negative number.  Notice that equals is case-sensitive.

**▶ ActiveCode `code2_7_2`**（課文內練習，有自動測試）

Run the code to see how the String methods equals and compareTo work. Is equals case-sensitive? When does compareTo return a negative number?
```java
public class Test2
{
   public static void main(String[] args)
   {
     String message = "Hello!";

     System.out.println(message.compareTo("Hello there"));
     System.out.println(message.compareTo("Hello!"));
     System.out.println(message.compareTo("And"));
     System.out.println(message.compareTo("Zoo"));

     System.out.println(message.equals("Hello!"));
     System.out.println(message.equals("hello!"));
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
         String expect = "1\n0\n7\n-18\ntrue\nfalse";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

> **Note**
> Strings are **immutable** which means that they can't change. Anything that you do to modify a string (like creating a substring or appending strings) returns a new string.

 **Check your understanding**

**✏️ 配對題 `q2_7_6`**
Drag the definition from the left and drop it on the correct concept on the right.  Click the "Check Me" button to see if you are correct
- the position of a character in a string ↔ index
- a new string that is a part of another string with 0 to all characters copied from the original string ↔ substring
- doesn't change ↔ immutable
- the number of characters in a string ↔ length

**✏️ 配對題 `q2_7_7`**
Drag the definition from the left and drop it on the correct method on the right.  Click the "Check Me" button to see if you are correct.
- Returns true if the characters in two strings are the same ↔ equals
- Returns the position of one string in another or -1 ↔ indexOf
- Returns a number to indicate if one string is less than, equal to, or greater than another ↔ compareTo
- Returns a string representing the object called with this method ↔ toString

**❓ 選擇題 `q2_7_8`**

What is the value of s2 after the following code executes?

```java
String s1 = new String("hi there");
int pos = s1.indexOf("e");
String s2 = s1.substring(0,pos);
```

- ✔ (a) hi th  — *The substring method returns the string starting at the first index and not including the last index.  The method indexOf returns the index of the first place the string occurs.*
- 　 (b) hi the  — *This would be correct if substring returned all characters between the first index and last index, but does it?*
- 　 (c) hi ther  — *This would be correct if indexOf returned the last position the string str was found in the current string, does it?*
- 　 (d) hi there  — *This would be correct if indexOf returned the last position the string str was found in the current string and if substring included all characters between the start and end index.  Check both of these.*

**❓ 選擇題 `q2_7_9`**

What is the value of s1 after the following code executes?

```java
String s1 = "Hi";
String s2 = s1.substring(0,1);
String s3 = s2.toLowerCase();
```

- ✔ (a) Hi  — *Strings are immutable, meaning they don't change.  Any method that changes a string returns a new string.  So s1 never changes.*
- 　 (b) hi  — *This would be true if the question was what is the value of s2 and it was substring(0,2) not (0,1)*
- 　 (c) H  — *This would be true if the question was what is the value of s2, not s1.*
- 　 (d) h  — *This would be true if the question was what is the value of s3, not s1.*

**❓ 選擇題 `q2_7_10`**

What is the value of s3 after the following code executes?

```java
String s1 = "Hi";
String s2 = s1.substring(0,1);
String s3 = s2.toLowerCase();
```

- 　 (a) Hi  — *Is this the value of s3?  What does toLowerCase do?*
- 　 (b) hi  — *How does substring work?  Does it include the character at the end index?*
- 　 (c) H  — *What does toLowerCase do?*
- ✔ (d) h  — *s2 is set to just "H" and s3 is set to changing all characters in s2 to lower case.*

**❓ 選擇題 `q2_7_11`**

What is the value of answer after the following code executes?

```java
String s1 = "Hi";
String s2 = "Bye";
int answer = s1.compareTo(s2);
```

- ✔ (a) positive (> 0)  — *H is after B in the alphabet so s1 is greater than s2.*
- 　 (b) 0  — *The method compareTo will only return 0 if the strings have the same characters in the same order.*
- 　 (c) negative (< 0)  — *This would be true if it was s2.compareTo(s1)*

### Common Mistakes with Strings

The following code shows some common mistakes with strings.

**▶ ActiveCode `code2_7_3`**（課文內練習，有自動測試）

This code contains some common mistakes with strings. Fix the code to use the string methods correctly.
```java
public class StringMistakes
{
   public static void main(String[] args)
   {
     String str1 = "Hello!";

     // Print out the first letter?
     System.out.println("The first letter in " + str1 + ":" + str1.substring(1,1) );

     // Print out the last character?
     System.out.println("The last char. in " + str1 + ":" + str1.substring(8) );

     // Print str1 in lower case? Will str1 change?
     str1.toLowerCase();
     System.out.println("In lowercase: " + str1);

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
         String expect = "The first letter in Hello!:H\nThe last char. in Hello!:!\nIn lowercase: hello!";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
 }
```

</details>

Here is a list of common mistakes made with Strings.

-  Thinking that substrings include the character at the last index when they don't.

-  Thinking that strings can change when they can't.  They are immutable.

- Trying to access part of a string that is not between index 0 and length - 1. This will throw an IndexOutOfBoundsException.

-  Trying to call a method like `indexOf` on a string reference that is null.  You will get a null pointer exception.

-  Using `==` to test if two strings are equal.  This is actually a test to see if they refer to the same object.  Usually you only want to know if they have the same characters in the same order.  In that case you should use `equals` or `compareTo` instead.
-  Treating upper and lower case characters the same in Java.  If `s1 = "Hi"` and `s2 = "hi"` then `s1.equals(s2)` is false.

### Summary

- **index** - A number that represents the position of a character in a string.  The first character in a string is at index 0.
- **length** - The number of characters in a string.
- **substring** - A new string that contains a copy of part of the original string.

- A String object has index values from 0 to length – 1. Attempting to access indices outside this range will result in an IndexOutOfBoundsException.

- String objects are **immutable**, meaning that String methods do not change the String object. Any method that seems to change a string actually creates a new string.

- The following String methods and constructors are used in many programs:

  - **String(String str)** : Constructs a new String object that represents the same sequence of characters as str.

  - **int length()** : returns the number of characters in a String object.

  - **String substring(int from, int to)** : returns the substring beginning at index from  and ending at index (to – 1).

  - **String substring(int from)** : returns substring(from, length()).

  - **int indexOf(String str)** : returns the index of the first occurrence of str; returns -1 if not found.

  - **boolean equals(String other)** : returns true if this (the calling object) is equal to other; returns false otherwise.

  - **int compareTo(String other)** : returns a value < 0 if this is less than other; returns zero if this is equal to other; returns a value > 0 if this is greater than other.

  - **str.substring(index, index + 1)** returns a single character at index in string str.

---

<!-- source: Unit2-Using-Objects/topic-2-8-IntegerDouble.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/topic-2-8-IntegerDouble.html)

## Wrapper Classes - Integer and Double

For every primitive type in Java, there is a built-in object type called a wrapper class.
The wrapper class for int is called Integer, and for double it is called Double.
Sometimes you may need to create a wrapped object for a primitive type so that
you can give it to a method that is expecting an object. To wrap a value,
call the constructor for the wrapper class in earlier versions of Java.
In Java 9 on, this is **deprecated** which means it's not the best way to do this
anymore, and you should instead just set it equal to a value.

```java
// in older versions of Java
Integer i = new Integer(2); // create an object with 2 in it
Double d = new Double(3.5); // create an object with 3.5 in it

// in newer versions of Java (9+)
Integer i = 2;
Double d = 3.5;
```

These wrapper classes (defined in the java.lang package) are also useful because they have some special values (like the minimum and maximum values for the type) and methods that you can use. Try the following code to see the minimum and maximum values possible for the type int.

**▶ ActiveCode `code2_8_1`**（課文內練習，有自動測試）

What's the minimum and maximum numbers for an int? What happens if you go beyond these limits with - 1 or + 1?
```java
public class Test1
{
   public static void main(String[] args)
   {
     System.out.println(Integer.MIN_VALUE);
     System.out.println(Integer.MAX_VALUE);
     System.out.println(Integer.MIN_VALUE - 1);
     System.out.println(Integer.MAX_VALUE + 1);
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
         String expect = "-2147483648\n2147483647\n2147483647\n-2147483648";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

The int type in Java can be used to represent any whole number from -2147483648 to 2147483647.  Why those numbers?  Integers in Java are represented in 2's complement binary and each integer gets 32 bits of space.  In 32 bits of space with one bit used to represent the sign you can represent that many values.  Why is there one more negative number than positive number?  It is because 0 is considered a positive number.

What do the last two lines print out?  Did this surprise you?  Java will actually return the maximum integer value if you try to subtract one from the minimum value. This is called **underflow**. And, Java will return the minimum integer value if you try to add one to the maximum.  This is called **overflow**.  It is similar to how odometers work -- in a really old car that reaches the maximum miles possible on the odometer, the odometer rolls over back to 0, the minimum value. In Java, any int value that surpasses 32 bits gets rolled over, so that  the Integer.MAX_VALUE 2147483647 incremented (+1) returns -2147483648 which is the Integer.MIN_VALUE.

When would you ever use Integer.MIN_VALUE or Integer.MAX_VALUE?  They are handy if you want to initialize a variable to the smallest possible value and then search a sequence of values for a larger value.

**Autoboxing** is the automatic conversion that the Java compiler makes between primitive types and their corresponding object wrapper classes. This includes converting an int to an Integer and a double to a Double. The Java compiler applies autoboxing when a primitive value is passed as a parameter to a method that expects an object of the corresponding wrapper class or assigned to a variable of the corresponding wrapper class. Here's an example of autoboxing.

```java
Integer i = 2;
Double d = 3.5;
```

**Unboxing** is the automatic conversion that the Java compiler makes  from the wrapper class to the primitive type. This includes converting an Integer to an int and a Double to a double. The Java compiler applies unboxing when a wrapper class object is passed as a parameter to a method that expects a value of the corresponding primitive type or assigned to a variable of the corresponding primitive type. Here's an example of unboxing:

```java
Integer i = 2;  // autoboxing - wrap 2
int number = i; // unboxing - back to primitive type
```

 **Check your understanding**

**✏️ 配對題 `q2_8_1`**
Drag the definition from the left and drop it on the correct word on the right.  Click the "Check Me" button to see if you are correct.
- automatic conversion from the primitive type to the wrapper object ↔ autoboxing
- automatic conversion from the wrapper object to the primitive type ↔ unboxing
- Integer ↔ wrapper class
- int ↔ primitive type
- Integer.MAX_VALUE + 1 ↔ overflow
- Integer.MIN_VALUE - 1 ↔ underflow

Here are some more useful methods in the Integer and  Double classes:

**▶ ActiveCode `code2_8_2`**（課文內練習，有自動測試）

Run the code below to see useful methods in the Integer and Double wrapper classes.
```java
public class Test2
{
   public static void main(String[] args)
   {
     Integer i = 2;
     Double d = 3.5;
     System.out.println( i.intValue() ); // intValue() returns the primitive value
     System.out.println( d.doubleValue() );

     String ageStr = "16";
     // Integer.parseInt and Double.parseDouble are often used to
     // convert an input string to a number so you can do math on it.
     System.out.println("Age " + ageStr + " in 10 years is " + (Integer.parseInt(ageStr) + 10) );
     System.out.println("Note that + with strings does concatenation, not addition: " + (ageStr + 10));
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
         String expect = "2\n3.5\nAge 16 in 10 years is 26\nNote that + with strings does concatenation, not addition: 1610";
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

###  Programming Challenge : Debugging

Can you find and fix all the bugs in the following code to use the correct Integer and Double methods and variables?

**▶ ActiveCode `code2_8_3`**（Programming Challenge，有自動測試）

Find and fix the bugs below to use the correct Integer and Double methods and variables.
Integer i should be assigned the value 2, while d should be assigned the value 5.0.
```java
public class Debug
{
   public static void main(String[] args)
   {
     integer i = 2.3;
     Double d = 5;
     System.out.println( i.intValue );
     System.out.println( doubleValue() );
     // Print out the min and max values possible for integers
     System.out.println(Integer.min_value);
     System.out.println( i.MAX_VALUE() );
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
         String expect = "2\n5.0\n-2147483648\n2147483647";
         boolean passed = getResults(expect, output, "Expected output from main");
         assertTrue(passed);
     }
     @Test
     public void testCode() throws IOException
     {
        String target = "Integer.MAX_VALUE";
        boolean passed = checkCodeContains("MAX_VALUE", target);
        assertTrue(passed);
     }
 }
```

</details>

### Summary

- The Integer class and Double class are **wrapper classes** that create objects from primitive types.

- The following Integer methods and constructors are available.

  - Integer(value): Constructs a new Integer object that represents the specified int value.
  - Integer.MIN_VALUE : The minimum value represented by an int or Integer.
  - Integer.MAX_VALUE : The maximum value represented by an int or Integer.
  - int intValue() : Returns the value of this Integer as an int.
  - Double(double value) : Constructs a new Double object that represents the specified double value.
  - double doubleValue() : Returns the value of this Double as a double.

- **Autoboxing** is the automatic conversion that the Java compiler makes between primitive types and their corresponding object wrapper classes. This includes converting an int to an Integer and a double to a Double.

- The Java compiler applies autoboxing when a primitive value is:

  - Passed as a parameter to a method that expects an object of the corresponding wrapper class.
  - Assigned to a variable of the corresponding wrapper class.

- **Unboxing** is the automatic conversion that the Java compiler makes  from the wrapper class to the primitive type. This includes converting an Integer to an int and a Double to a double.

- The Java compiler applies unboxing when a wrapper class object is:

  - Passed as a parameter to a method that expects a value of the corresponding primitive type.
  - Assigned to a variable of the corresponding primitive type.

---

<!-- source: Unit2-Using-Objects/topic-2-9-Math.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/topic-2-9-Math.html)

## Using the Math Class

Games would be boring if the same thing happened each time you played the game.  Games often use random numbers
to generate different possibilities.  You need to know how to use the `Math.random()` method to generate a random number.

There are lots of mathematical methods
that you might want to use in your programs like `Math.abs` (absolute value).  These methods are in the **Math** class defined in the java.lang package. These are **static methods** which means you can call them by just using `ClassName.methodName()` without creating an object or just the method name if they are called from within the same class.

> **Note**
> **Static methods** (also called class methods) are called using the class name and the dot operator `.` followed by the method name,
> for example `Math.random()`. You do not need to create an object of the class to use them.

The `Math.random()` method returns a number greater than or equal to 0.0, and less than 1.0.

**▶ ActiveCode `code2_9_1`**（課文內練習，有自動測試）

Try out the following code.  Run it several times to see what it prints each time.
```java
public class Test3
{
   public static void main(String[] args)
   {
     System.out.println(Math.random());
     System.out.println(Math.random());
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
         String expect = output;
         boolean passed = getResults(expect, output, "Expected output from main", true);
         assertTrue(passed);
     }
 }
```

</details>

You can use `Math.random` and a cast to integer to return a random integer between some starting and ending value.  The code below will create a random integer from 0 to 9. Remember that casting a double value to integer `(int)` will throw away any values after the decimal point.

 **Coding Exercise**

**▶ ActiveCode `code2_9_2`**（課文內練習，有自動測試）

Run the code below several times to see how the value changes each time. The program returns a random integer between 0 and 9, inclusive.
How could you change the code to return a random integer from 1 to 10, inclusive?  Modify the code and see if your answer is correct.
```java
public class Test4
{
   public static void main(String[] args)
   {
     System.out.println((int) (Math.random() * 10));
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
    public void testContainsRange() throws IOException
    {
        String target = "+ 1";
        boolean passed = checkCodeContains("Math.random in range 1 to 10", target);
        assertTrue(passed);
    }
 }
```

</details>

> **Note**
> - Math.random() returns a random number between 0.0-0.99.
>
> - **(int)(Math.random()*range) + min** moves the random number into a range starting from a minimum number.
>
> - The range is the **(max number - min number + 1)**.

Here are some examples that move a random number into a specific range.

```java
// Math.random() returns a random number between 0.0-0.99.
double rnd = Math.random();

// rnd1 is an integer in the range 0-9 (including 9).
int rnd1 = (int)(Math.random()*10);

// rnd2 is in the range 1-10 (including 10). The parentheses are necessary!
int rnd2 = (int)(Math.random()*10) + 1;

// rnd3 is in the range 5-10 (including 10). The range is 10-5+1 = 6.
int rnd3 = (int)(Math.random()*6) + 5;

// rnd4 is in the range -10 up to 9 (including 9). The range is doubled (9 - -10 + 1 = 20) and the minimum is -10.
int rnd4 = (int)(Math.random()*20) - 10;
```

 **Check your understanding**

**❓ 選擇題 `q2_9_1`**

Which of the following would be true about 40% of the time?

- ✔ (a) Math.random() < 0.4  — *This is true about 40% of the time since Math.random returns a value from 0 to not quite 1.*
- 　 (b) Math.random() > 0.4  — *This will be true about 60% of the time. *
- 　 (c) Math.random() == 0.4  — *Do not use == with double values!  Remember that Math.random can return any number between 0 and not quite 1 (about .99999999).  *

**❓ 選擇題 `q2_9_2`**

Which of the following would return a random number from 1 to 5 inclusive?

- 　 (a) ((int) (Math.random() * 5))  — *This would be a number between 0 and 4. *
- 　 (b) ((int) (Math.random() * 6))  — *This would be a number between 0 and 5.*
- ✔ (c) ((int) (Math.random() * 5) + 1)  — *The first part would return a number between 0 and 4 and when you add 1 you get a number from 1 to 5 inclusive. *

**❓ 選擇題 `q2_9_3`**

Which of the following would return a random number from 0 to 10 inclusive?

- 　 (a) ((int) (Math.random() * 10))  — *This would be a number between 0 and 9.*
- ✔ (b) ((int) (Math.random() * 11))  — *This would be a number between 0 and 10.*
- 　 (c) ((int) (Math.random() * 10) + 1)  — *The first part would return a number between 0 and 9 and when you add 1 you get a number from 1 to 10 inclusive. *

**❓ 選擇題 `q2_9_4`**

Which of the following would be true about 75% of the time?

- 　 (a) Math.random() < 0.25  — *This is true about 25% of the time, since it will be a number from 0 to not quite 1.*
- ✔ (b) Math.random() > 0.25  — *This is true about 75% of the time, since it will be a number from 0 to not quite 1.*
- 　 (c) Math.random() == 0.25  — *Do not use == with double values!  Remember that Math.random can return any number between 0 and not quite 1 (about .99999999).  *

 **Sample Problem**

**❓ 選擇題 `q2_9_5`**

Which of the following statements assigns a random integer between 25 and 60, inclusive, to rn?

- 　 (a) int rn = (int) (Math.random() * 25) + 36;  — *Remember that (int)(Math.random()*range) + min moves the random number into a range starting from a minimum number. We want the minimum number to be 25, but the minimum number here would be 36. *
- 　 (b) int rn = (int) (Math.random() * 25) + 60;  — *Remember that (int)(Math.random()*range) + min moves the random number into a range starting from a minimum number. We want the minimum number to be 25, but the minimum number here would be 60. *
- 　 (c) int rn = (int) (Math.random() * 26) + 60;  — *Remember that (int)(Math.random()*range) + min moves the random number into a range starting from a minimum number. Here the min is 25. We want the minimum number to be 25, but the minimum number here would be 60. *
- ✔ (d) int rn = (int) (Math.random() * 36) + 25;  — *Yes, (int)(Math.random()*36) + 25 moves the random number into a range of 36 numbers starting from a minimum number 25 up to 60. The range is (max number - min number + 1) which is (60-25 +1) = 36.*
- 　 (e) int rn = (int) (Math.random() * 60) + 25;  — *This would give us random numbers from 25 to 85. Remember that you can compute the range you need with (max number - min number + 1).*

Other Math functions that you can use are:

- int abs(int) : Returns the absolute value of an int value (which is the value of a number without its sign, for example Math.abs(-4) = 4).

- double abs(double) : Returns the absolute value of a double value.

- double pow(double, double) : Returns the value of the first parameter raised to the power of the second parameter.

- double sqrt(double) :  Returns the positive square root of a double value.

- double random() :  Returns a double value greater than or equal to 0.0 and less than 1.0 (not including 1.0!).

###  Programming Challenge : Random Numbers

![lock](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Figures/lock.jpg)

You may have a combination lock on your locker at school where you have to spin the dial to 3 separate numbers from 0 up to 40. What if you forgot your combination? Would you be able to guess it?

1. Write code that will generate 3 random integers from 0 up to 40 (but not including 40) using **Math.random()** in the Active Code window below. Run it a couple times to see it generate different numbers.

2. How many times would you need to run it to guess your combination correctly? Let's have the code compute the number of permutations possible in your combination lock using **Math.pow(number,exponent)**. For example, if you had 2 dials on your combination lock where each dial can be set to a digit from 0-9 (10 digits), there are 10\ :sup:`2` possible permutations. In Java, this would be written as **Math.pow(10,2)** which means 10 to the power of 2. If you start listing all the permutations possible, you can tell that there are 10\ :sup:`2` or 100 possible permutations for a 2 dial lock from 0-9.

Now what about the combination lock for this challenge? It has 3 dials with 0-40 (not including 40) numbers possible on each dial. In general, the formula to use is NumbersPerDial\ :sup:`numberOfDials`. Write this using the **Math.pow()** method in your code and save it into a variable and print out.

**▶ ActiveCode `code2_9_3`**（Programming Challenge，有自動測試）

Complete the combination lock challenge below.
```java
public class MathChallenge
{
   public static void main(String[] args)
   {
     // 1. Use Math.random() to generate 3 integers from 0-40 (not including 40) and print them out.

     // 2. Calculate the number of combinations to choose 3 numbers between 0-40 (not including 40) using Math.pow() and print it out.
     // For example, Math.pow(10,2) is 10^2 and the number of permutations to choose 2 numbers between 0-9.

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

     @Test
     public void test1()
     {
         String output = getMethodOutput("main");
         String[] lines = output.split("\\s+");

         boolean passed = lines.length >= 2;

         passed = getResults("2+ lines of output", lines.length + " lines of output", "Expected output", passed);
         assertTrue(passed);
     }

     @Test
     public void test2()
     {
         String output = getMethodOutput("main");

         boolean passed = output.contains("6400");

         passed = getResults("true", "" + passed, "Prints 40^3", passed);
         assertTrue(passed);
     }

     @Test
     public void test3()
     {
         String code = getCode();
         int num = countOccurences(code, "Math.random()");

         boolean passed = num >= 3;
         passed = getResults("3 or more", ""+num, "Calls to Math.random()", passed);
         assertTrue(passed);
     }

     @Test
     public void test4()
     {
         String code = getCode();
         int num = countOccurences(code, "Math.pow(");

         boolean passed = num >= 1;
         passed = getResults("1 or more", ""+num, "Calls to Math.pow(...)", passed);
         assertTrue(passed);
     }

     @Test
     public void test5() {
         int min = Integer.MAX_VALUE, max = Integer.MIN_VALUE;

         String output = "";
         String[] lines;
         int[] nums = new int[4];
         int countUniqueNums = 0;

         for (int i = 0; i < 1000; i++) {
             output = getMethodOutput("main");
             lines = output.split("\\s+");

             if (lines.length == nums.length) {
                 nums[0] = Integer.parseInt(lines[0]);
                 nums[1] = Integer.parseInt(lines[1]);
                 nums[2] = Integer.parseInt(lines[2]);

                 min = Math.min(min, Math.min(nums[0], Math.min(nums[1], nums[2])));
                 max = Math.max(max, Math.max(nums[0], Math.max(nums[1], nums[2])));

                 if (nums[0] != nums[1] && nums[1] != nums[2])
                     countUniqueNums++;
             }
         }

         boolean passed = min == 0 && max == 39 && countUniqueNums > 5;
         getResults("Min: " + 0 + "\nMax: " + 39, "Min: " + min + "\nMax: " + max, "Checking random results", passed);
         assertTrue(passed);
     }
 }
```

</details>

Here's another challenge that is a lot of fun! Can you use random numbers to make dancing turtles?
This idea was suggested by Zac Martin's class.

**▶ ActiveCode `code2_9_4`**（Programming Challenge，有自動測試）

Complete the random numbers using Math.random() in the correct ranges to choose x, y coordinates for the turtle.
```java
import java.util.*;
import java.awt.*;

public class DancingTurtles
{
  public static void main(String[] args)
  {

      World world = new World(500,400);
      Turtle yertle = new Turtle(world);

      // This is a loop that runs 10 times (you will learn to write loops in Unit 4)
     for(int i=1; i <= 10; i++)
     {
       // Can you choose a randomX between 0-500?
       // Can you adjust for the 20 pixel width of the turtle,
       // so it doesn't get cut off at the edges?
       // Move the range from 20 to 480.
       int randomX =
       // Can you choose a randomY between 0-400?
       // Can you adjust for the 20 pixel height of the turtle,
       // so it doesn't get cut off at the edges?
       // Move the range from 20 to 380.
       int randomY =

       yertle.moveTo(randomX, randomY);
       yertle.turnRight();

       // Can you choose a random red, green, and blue value between 0-255?
       int randomR =
       int randomG =
       int randomB =

       yertle.setColor(new Color(randomR, randomG, randomB));

      } // end of loop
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
        super("DancingTurtles");
    }

    @Test
    public void test1()
    {
        String code = getCode();
        int numRandom = countOccurences(code, "Math.random()");

        boolean passed = numRandom >= 5;
        passed = getResults("5+", ""+numRandom, "5+ calls to Math.random()", passed);
        assertTrue(passed);
    }

    @Test
    public void test2()
    {
       boolean passed = checkCodeContainsNoRegex("Random numbers for 0-255 colors (256 values)","Math.random() * 256");
       assertTrue(passed);
    }
}
```

</details>

### Summary

- Static Math methods can be called using **Math**.method(); for each method.

- The following static Math methods are part of the Java Quick Reference:

  - **int abs(int)** : Returns the absolute value of an int value (which means no negatives).
  - **double abs(double)** : Returns the absolute value of a double value.
  - **double pow(double, double)** : Returns the value of the first parameter raised to the power of the second parameter.
  - **double sqrt(double)** :  Returns the positive square root of a double value.
  - **double random()** :  Returns a double value greater than or equal to 0.0 and less than 1.0 (not including 1.0)!

- The values returned from Math.random can be manipulated to produce a random int or double in a defined range.

- **(int)(Math.random()*range) + min** moves the random number into a range starting from a minimum number. The range is the **(max number - min number + 1)**. For example, to get a number in the range of 5 to 10, use the range 10-5+1 = 6 and the min number 5: (int)(Math.random()*6) + 5).

---

<!-- source: Unit2-Using-Objects/topic-2-10-summary.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/topic-2-10-summary.html)

## Unit 2 Summary

In this unit, you learned to use objects (variables of a class type)  that have been written for you in Java. You learned to use constructors and methods with and without parameters of objects, and built-in Java classes like String, Integer, Double, and Math.

### Concept Summary

- **class** - defines a new data type. It is the formal implementation, or blueprint, of the *attributes* and *behaviors* of the objects of that class.

- **object** - a specific instance of a class with defined attributes. Objects are declared as variables of a class type.

- **constructors** - code that is used to create new objects and initialize the object's attributes.

- **new** -  keyword used to create objects with a call to one of the class’s constructors.

- **instance variables** - define the attributes for objects.

- **methods** - define the behaviors or functions for objects.

- **dot (.) operator** - used to access an object's methods.

- **parameters (arguments)** - the values or data passed to an object's method inside the parentheses in the method call to help the method do its job.

- **return values** - values returned by methods to the calling method.

- **immutable** - String methods do not change the String object. Any method that seems to change a string actually creates a new string.

- **wrapper classes** - classes that create objects from primitive types, for example the Integer class and Double class.

### Java Keyword Summary

- **new** is used to create a new object.
- **null** is used to indicate that an object reference doesn't refer to any object yet.
- The following String methods and constructors, including what they do and when they are used, are part of the Java Quick Reference in the AP exam:

  - **String(String str)** : Constructs a new String object that represents the same sequence of characters as str.

  - **int length()** : returns the number of characters in a String object.

  - **String substring(int from, int to)** : returns the substring beginning at index from  and ending at index (to – 1).

  - **String substring(int from)** : returns substring(from, length()). A string identical to the single element substring at position index can be created by calling substring(index, index + 1

  - **int indexOf(String str)** : returns the index of the first occurrence of str; returns -1 if not found.

  - **boolean equals(String other)** : returns true if this (the calling object) is equal to other; returns false otherwise.

  - **int compareTo(String other)** : returns a value < 0 if this is less than other; returns zero if this is equal to other; returns a value > 0 if this is greater than other.

- The following Integer methods and constructors, including what they do and when they are used, are part of the Java Quick Reference.

  - Integer(value): Constructs a new Integer object that represents the specified int value.
  - Integer.MIN_VALUE : The minimum value represented by an int or Integer.
  - Integer.MAX_VALUE : The maximum value represented by an int or Integer.
  - int intValue() : Returns the value of this Integer as an int.

- The following Double methods and constructors, including what they do and when they are used, are part of the Java Quick Reference Guide given during the exam:

  - Double(double value) : Constructs a new Double object that represents the specified double value.
  - double doubleValue() : Returns the value of this Double as a double.

- The following static Math methods are part of the Java Quick Reference:

  - **int abs(int)** : Returns the absolute value of an int value (which means no negatives).
  - **double abs(double)** : Returns the absolute value of a double value.
  - **double pow(double, double)** : Returns the value of the first parameter raised to the power of the second parameter.
  - **double sqrt(double)** :  Returns the positive square root of a double value.
  - **double random()** :  Returns a double value greater than or equal to 0.0 and less than 1.0 (not including 1.0)!

- **(int)(Math.random()*range) + min** moves the random number into a range starting from a minimum number. The range is the **(max number - min number + 1)**. For example, to get a number in the range of 5 to 10, use the range 10-5+1 = 6 and the min number 5: (int)(Math.random()*6) + 5).

### Vocabulary Practice

**✏️ 配對題 `q2_10_1`**
Drag the definition from the left and drop it on the correct concept on the right.  Click the "Check Me" button to see if you are correct.
- a specific instance of a class with defined attributes ↔ object
- defines a new data type with instance variables and methods ↔ class
- define the behaviors or functions for objects ↔ methods
- code that is used to create new objects and initialize the object's attributes ↔ constructors
- the values or data passed to an object's method ↔ parameters

For more practice, see this Quizlet embedded below.

### Common Mistakes

  - Forgetting to declare an object to call a method from main or from outside of the class, for example object.method();

  - Forgetting () after method names when calling methods, for example object.method();

  - Forgetting to give the right parameters in the right order to a method that requires them.

  - Forgetting to save, print, or use the return value from a method that returns a value, for example int result = Math.pow(2,3);

  -  Using `==` to test if two strings or objects are equal.  This is actually a test to see if they refer to the same object.  Usually you only want to know if they have the same characters in the same order.  In that case you should use `equals` or `compareTo` instead.

  -  Treating upper and lower case characters the same in Java.  If `s1 = "Hi"` and `s2 = "hi"` then `s1.equals(s2)` is false.

  -  Thinking that substrings include the character at the last index when they don't.

  -  Thinking that strings can change when they can't.  They are immutable.

  -  Trying to invoke a method like `indexOf` on a string reference that is null.  You will get a null pointer exception.

---

<!-- source: Unit2-Using-Objects/topic-2-11-practice-mixed-code.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/topic-2-11-practice-mixed-code.html)

## Mixed Up Code Practice

The coding problems below are mostly about Strings, but more problems on other topics in this unit will be added in the future.

Try to solve each of the following. Click the *Check Me* button to check each solution.  You will be told if your solution is too short, has a block in the wrong order, or you are using the wrong block.  Some of the problems have an extra block that isn't needed in the correct solution.

**🧩 Mixed Up（Parsons）`q2_11_1`**

The main method in the following class should print a random number from 1 to 50. But, the blocks have been mixed up and may include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        int num = (int)(Math.random() * 50) + 1;
        System.out.println(num);
    } // end main method
} // end of class
// ✗ 干擾方塊：int num = Math.random() * 50;
```

**🧩 Mixed Up（Parsons）`q2_11_2`**

The main method in the following class should print the first 2 characters of the message followed by the last 2 characters of the message. But, the blocks have been mixed up and include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        String message = "I hope this works";
        String part1 = message.substring(0,2);
        String part2 = message.substring(message.length() - 2);
        System.out.println(part1 + part2);
    } // end main method
} // end class
// ✗ 干擾方塊：System.out.println(part1 * part2);
```

**🧩 Mixed Up（Parsons）`q2_11_3`**

The main method in the following class should print the initials in lowercase letters. But, the blocks have been mixed up and include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        String first = "Gerald";
        String middle = "Foster";
        String last= "Jones";
        String initials = first.substring(0,1) +
                          middle.substring(0,1) +
                          last.substring(0,1);
        String lowerInitials = initials.toLowerCase();
        System.out.println(lowerInitials);
    }
}
// ✗ 干擾方塊：System.out.println(initials);
```

**🧩 Mixed Up（Parsons）`q2_11_4`**

The main method in the following class should print the message in all uppercase letters. But, the blocks have been mixed up and include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        String message = "Don't Pokemon and drive!";
        String upperMessage = message.toUpperCase();
        System.out.println(upperMessage);
    }
}
// ✗ 干擾方塊：System.print(upperMessage);
```

**🧩 Mixed Up（Parsons）`q2_11_5`**

The main method in the following class should print the first 3 letters of message in uppercase letters. But, the blocks have been mixed up and include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        String message = "Have a nice day!";
        String part = message.substring(0,3);
        String upper = part.toUpperCase();
        System.out.println(upper);
    }
}
// ✗ 干擾方塊：String part = message.substring(0,4);
```

**🧩 Mixed Up（Parsons）`q2_11_6`**

The main method in the following class should print the part of the message starting with the word "nice".  But, the blocks have been mixed up and include an extra block that isn't needed in the solution.  Drag the needed blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Test1
{
    public static void main(String[] args)
    {
        String message = "Have a nice day!";
        int pos = message.indexOf("nice");
        System.out.println(message.substring(pos));
    }
}
// ✗ 干擾方塊：int pos = message.indexof("nice");
```

---

<!-- source: Unit2-Using-Objects/topic-2-12-practice-coding.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/topic-2-12-practice-coding.html)

## Coding Practice

The coding problems below are mostly about Strings, but more problems on other topics in this unit will be added in the future.

**【Tab：Question】**

**▶ ActiveCode `code2_12_1`**（Coding Practice，有自動測試）

Write the code to print a random number from 1 to 100.  You can use `Math.random()` to get a value between 0 and not quite 1.
```java
public class Test1
{
    public static void main(String[] args)
    {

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
      public void testCheckCodeContains1()
      {
          boolean passed = checkCodeContainsNoRegex("random number up to 100", "Math.random()*100");
          assertTrue(passed);
      }

       @Test
      public void testCheckCodeContains2()
      {
          boolean passed = checkCodeContainsNoRegex("random number starting at 1", "+1");
          assertTrue(passed);
      }

       @Test
      public void testCheckCodeContains3()
      {
          boolean passed = checkCodeContains("casting to int", "(int)");
          assertTrue(passed);
      }
  }
```

</details>

**【Tab：Answer】**
First multiply the output from Math.random() times 100 and then cast it to an integer.  This will result in a random number from 0 to 99.  Add one to make it from 1 to 100.

**▶ ActiveCode `ch3Ex9a`**（解答）

Answer: This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        System.out.println(((int) (Math.random() * 100)) + 1);
    }
}
```

**▶ ActiveCode `code2_12_2`**（Coding Practice，有自動測試）

The following code should get the first letter of the first name, middle name, and last name and append (concatenate) them together and then return them all in lowercase.  However, the code has errors.  Fix the code so that it compiles and runs correctly.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String firstName = "Sofia';
        String middleName = "Maria";
        String lastName  "Hernandez";
        String initials = firstname.substring(0,1) +
                          middleName.subString(0,1) +
                          lastName.substring(0,1);
        System.out.println(initials.toLowerCase();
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
          String expect = "smh";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }

       @Test
      public void testCodeContains()
      {
          String target = ".substring(0,1)";
          boolean passed = checkCodeContains("substring method", target);
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Line 5 has an ending `'` instead of `"`.  Line 7 is missing a `=`.  Line 8 has `firstname`, but it should be `firstName`.  Remember that you should uppercase the first letter of each new word, after the first word, to make the variable name easier to read (use camel case).  Line 9 has `subString`, but the method name is `substring`.  Line 11 is missing a `)`.

**▶ ActiveCode `ch4Ex1a`**（解答）

Answer: This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String firstName = "Sofia";
        String middleName = "Maria";
        String lastName = "Hernandez";
        String initials = firstName.substring(0,1) +
                          middleName.substring(0,1) +
                          lastName.substring(0,1);
        System.out.println(initials.toLowerCase());
    }
}
```

**▶ ActiveCode `code2_12_3`**（Coding Practice，有自動測試）

The following code should print the first 3 letters of the string `message` all in lowercase letters. However, the code has errors.  Fix the errors so that the code runs as intended.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String message = "Meet me by the bridge":
        String part = message.substring(1,3);
        String lower = message.toLowerCase();
        System.println(lower);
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
          String expect = "mee";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
        @Test
      public void testCodeContains()
      {
          String target = ".substring(0,3)";
          boolean passed = checkCodeContains("substring method fixed", target);
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**

Line 5 ends with `:` when it should be `;`.  Line 6 should be `substring(0,3)`.  Line 7 should be `part` not `message`.  Line 8 should be `System.out.println`.

**▶ ActiveCode `ch4Ex4a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String message = "Meet me by the bridge";
        String part = message.substring(0,3);
        String lower = part.toLowerCase();
        System.out.println(lower);
    }
}
```

**▶ ActiveCode `code2_12_4`**（Coding Practice，有自動測試）

The following code starts with `String name1 = ALEX;` and should print `Alex`.
Use the `toLowerCase` and `substring` methods to assign the variable finalName to the value Alex.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String name1 = "ALEX";
        String finalName;

        System.out.println(finalName);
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
          String expect = "Alex";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }

      @Test
      public void testCodeContains()
      {
          String target = ".substring(";
          boolean passed = checkCodeContains("substring method", target);
          assertTrue(passed);
      }
      @Test
      public void testCodeContains2()
      {
          String target = ".toLowerCase(";
          boolean passed = checkCodeContains("toLowerCase method", target);
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Create a string that is all lowercase.  Create a new string from a substring of the original string (first letter) and  a substring of the rest of the string that is all lowercase (all except the first letter).  Print that string.

**▶ ActiveCode `ch4Ex10a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String name1 = "ALEX";
        String nameLower= name1.toLowerCase();
        String finalName = name1.substring(0,1) +
                           nameLower.substring(1);
        System.out.println(finalName);
    }
}
```

**▶ ActiveCode `code2_12_5`**（Coding Practice，有自動測試）

The following code should remove the word "very " (and following space) from the message and print the new message.  You can use `indexOf` to find the position of a substring in your string.  You can use `substring` to create a new string removing the word.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String message = "I am very happy!";
        String target = "very ";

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
          String expect = "I am happy!";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }
       @Test
      public void testCodeContains()
      {
          String target = ".substring(";
          boolean passed = checkCodeContains("substring method", target);
          assertTrue(passed);
      }
       @Test
      public void testCodeContains2()
      {
          String target = ".indexOf(";
          boolean passed = checkCodeContains("indexOf method", target);
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Use `indexOf` to find the position and then create a new message up to the pos and again after the target string.

**▶ ActiveCode `ch4Ex11a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String message = "I am very happy!";
        String target = "very ";
        int pos = message.indexOf(target);
        String newMessage = message.substring(0,pos) +
                            message.substring(pos+target.length());
        System.out.println(newMessage);
    }
}
```

**▶ ActiveCode `code2_12_6`**（Coding Practice，有自動測試）

The following code should replace `lol` in the message with `laugh out loud` and print the new message using indexOf and substring.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String message = "That was great - lol.";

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
          String expect = "That was great - laugh out loud";
          boolean passed = getResults(expect, output, "Expected output from main");
          assertTrue(passed);
      }

       @Test
      public void testCodeContains()
      {
          String target = ".substring(";
          boolean passed = checkCodeContains("substring method", target);
          assertTrue(passed);
      }
       @Test
      public void testCodeContains2()
      {
          String target = ".indexOf(";
          boolean passed = checkCodeContains("indexOf method", target);
          assertTrue(passed);
      }
  }
```

</details>

**【解答（網站上隱藏）】**

**【Tab：Answer】**
Use `indexOf` to find the position of the "lol" then create a new string from up to that position and append the "laugh out loud" and the substring after it.

**▶ ActiveCode `ch4Ex12a`**（解答）

This is the answer to the previous question.
```java
public class Test1
{
    public static void main(String[] args)
    {
        String message = "That was great - lol.";
        String target = "lol";
        int pos = message.indexOf(target);
        String newMessage = message.substring(0,pos) +
                            "laugh out loud" +
                            message.substring(pos + target.length());
        System.out.println(newMessage);
    }
}
```

For more practice with Strings see problems at http://codingbat.com/java/String-1.

* http://codingbat.com/prob/p161056
* http://codingbat.com/prob/p147483
* http://codingbat.com/prob/p108853
* http://codingbat.com/prob/p130896
* http://codingbat.com/prob/p130781

---

<!-- source: Unit2-Using-Objects/Exercises.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/Exercises.html)

## Multiple Choice Exercises

These questions are mostly about Strings, but more questions on using other objects will be added in the future.

### Easier Multiple Choice Questions

**❓ 選擇題 `q2_13_1`**

 A student has created a Cat class. The class contains variables to represent the following.
 - A String variable called color to represent the color of the cat
 - A String variable called breed to represent the breed of the cat
 - An int variable called age to represent the age of the cat

 The object myCat will be declared as type Cat.
 Which of the following descriptions is accurate?

- 　 (a) An attribute of breed is String.  — *The data type of breed is String.  *
- 　 (b) color, breed, and age are instances of the Cat class.  — *color, breed, and age are attributes of the Cat class.*
- 　 (c) Cat is an instance of the myCat class.  — *myCat is an instance of the Cat class.*
- ✔ (d) age is an attribute of the myCat object.  — *Attributes of the Cat class and myCat object are color, breed, age.*
- 　 (e) An attribute of Cat is myCat.  — *Attributes of the Cat class are color, breed, age.*

**❓ 選擇題 `q2_13_2`**

 A student has created a Movie class. The class contains variables to represent the following.
 - A String variable called title to represent the title of the movie
 - A String variable called director to represent the director of the movie
 - A double variable called rating to represent the rating of the movie

 The object scaryMovie will be declared as type Movie.
 Which of the following descriptions is accurate?

- 　 (a) An attribute of the scaryMovie class is title.  — *scaryMovie is an object, not a class. *
- ✔ (b) scaryMovie is an instance of the Movie class.  — *scaryMovie is an object which is an instance of the Movie class.*
- 　 (c) Title, director, and rating are instances of the scaryMovie object.  — *These are attributes of the object or class.*
- 　 (d) An attribute of the Movie instance is scaryMovie  — *scaryMovie is an instance of the Movie class.*
- 　 (e) Movie is an instance of scaryMovie.  — *scaryMovie is an instance of the Movie class.*

**❓ 選擇題 `q2_13_3`**

What is the value of len after the following executes?

```java
String s1 = "Hey, buddy!";
int len = s1.length();
```

- 　 (a) 8  — *Be sure to count spaces and punctuation in the length (the number of characters in the string).*
- 　 (b) 10  — *Did you forget to count a space or punctuation?*
- ✔ (c) 11  — *The length method returns the number of characters in the string, including spaces and punctuation.*

**❓ 選擇題 `q2_13_4`**

What is the value of pos after the following code executes?

```java
String s1 = "ac ded ca";
int pos = s1.indexOf("d");
```

- ✔ (a) 3  — *The method indexOf returns the first position of the passed str in the current string starting from the left (from 0).*
- 　 (b) 4  — *The first character is at index 0 in a string, not 1.*
- 　 (c) 5  — *Does the indexOf method find the first occurrence of the character, or the last?*
- 　 (d) -1  — *Does the string contain a d?  The pos method will return the first index that the character is at in the string.*

**❓ 選擇題 `q2_13_5`**

What is the value of s1 after the following code executes?

```java
String s1 = "Hey";
String s2 = s1.substring(0,1);
String s3 = s2.toLowerCase();
```

- ✔ (a) Hey  — *Strings are immutable, meaning they don't change.  Any method that that changes a string returns a new string.  So s1 never changes unless you set it to a different string.*
- 　 (b) he  — *The substring method returns a new string starting at the first index and ending before the second index.*
- 　 (c) H  — *This would be true if we asked what the value of s2 was after the code executes.  What is the value of s1?*
- 　 (d) h  — *This would be true if we asked what the value of s3 was after the code executes.  What is the value of s1?*

### Medium Multiple Choice Questions

**❓ 選擇題 `q2_13_6`**

Given the following code segment, what is the value of `num` when it finishes executing? Math.random() returns a random decimal number between 0 and up to 1, for example 0.4.

```java
double value = Math.random();
int num = (int) (value * 5) + 5;
```

- 　 (a) a random number from 0 to 4  — *This would be true if it was (int) (Math.random * 5)*
- 　 (b) a random number from 1 to 5  — *This would be true if it was ((int) (Math.random * 5)) + 1*
- ✔ (c) a random number from 5 to 9  — *Math.random returns a value from 0 to not quite 1.  When you multiply it by 5 you get a value from 0 to not quite 5.  When you cast to int you get a value from 0 to 4.  Adding 5 gives a value from 5 to 9.*
- 　 (d) a random number from 5 to 10  — *This would be true if Math.random returned a value between 0 and 1, but it won't ever return 1.  The cast to int results in a number from 0 to 4.  Adding 5 gives a value from 5 to 9.  *

**❓ 選擇題 `q2_13_7`**

Given the following code segment, what is the value of `num` when it finishes executing? Math.random() returns a random decimal number between 0 and up to 1, for example 0.4.

```java
double value = Math.random();
int num = (int) (value * 11) - 5;
```

- 　 (a) a random number from 0 to 10  — *This would be true if it was (int) (value * 11)*
- 　 (b) a random number from 0 to 9  — *This would be true if it was (int) (value * 10)*
- 　 (c) a random number from -5 to 4  — *This would be true if it was (int) (value * 10) - 5*
- ✔ (d) a random number from -5 to 5  — *Math.random returns a random value from 0 to not quite 1.  After it is multipied by 11 and cast to integer it will be a value from 0 to 10.  Subtracting 5 means it will range from -5 to 5.  *

**❓ 選擇題 `q2_13_8`**

After the following code is executed, which of I, II and/or III will evaluate to true?

```java
String s1 = "xyz";
String s2 = s1;
String s3 = s2;

I.   s1.equals(s3)
II.  s1 == s2
III. s1 == s3
```

- ✔ (a) I, II, III  — *The "equals" operation on strings returns true when the strings have the same characters.  The == operator returns true when they refer to the same object.  In this case all three references actually refer to the same object so both == and equals will be true.*
- 　 (b) I only  — *This is true, since s1 and s3 contain the same characters since s1 and s3 actually refer to the same string object. But, it isn't the only thing that is true.*
- 　 (c) II only  — *This is true since s2 == s1.  But, it isn't the only thing that is true.*
- 　 (d) III only  — *This is true since s3 == s2, and s2 == s1 so it follows that s1 == s3.  But, it isn't the only thing that is true.*
- 　 (e) II and III only  — *This is true since they all refer to the same string object.  But, they also contain the same characters so equals is also true.*

**❓ 選擇題 `q2_13_9`**

What is output from the following code?

```java
String s = "Georgia Tech";
String s1 = s.substring(0,7);
String s2 = s1.substring(2);
String s3 = s2.substring(0,3);
System.out.println(s3);
```

- ✔ (a) org  — *The method substring(a,b) means start at a and stop before b. The method substring(a) means start at a and go to the end of the string. The first character in a string is at index 0.*
- 　 (b) eor  — *This can't be true since the e is at index 1 and s2 = s1.substring(2) will start at index 2 and take all characters till the end of the string.*
- 　 (c) eorg  — *This can't be true since the e is at index 1 and s2 = s1.substring(2) will start at index 2 and take all characters till the end of the string.*
- 　 (d) orgi  — *This would be true if substring(a,b) included the character at index b, but it doesn't.*
- 　 (e) You will get an index out of bounds exception  — *This would be true if the starting index was invalid or the ending index was past 2 past the last valid index.*

**❓ 選擇題 `q2_13_10`**

Given the following code segment, what is the value of s1 after the code executes?

```java
String s1 = "Hi There";
String s2 = s1;
String s3 = s2;
String s4 = s1;
s2 = s2.toLowerCase();
s3 = s3.toUpperCase();
s4 = null;
```

- 　 (a) null  — *This would be true if we had s1 = s4 after s4 = null was executed. Strings are immutable and so any changes to a string returns a new string.*
- 　 (b) hi there  — *This would only be correct if we had s1 = s2 after s2.toLowerCaase() was executed. Strings are immutable and so any change to a string returns a new string.*
- 　 (c) HI THERE  — *This would be correct if we had s1 = s3 after s3.toUpperCase() was executed. String are immutable and so any change to a string returns a new string.*
- ✔ (d) Hi There  — *Strings are immutable meaning that any changes to a string creates and returns a new string, so the string referred to by s1 does not change.*
- 　 (e) hI tHERE  — *Strings are immutable and so any changes to a string returns a new string.*

**❓ 選擇題 `q2_13_11`**

There is a method called checkString that determines whether a string is the same forwards and backwards. The following data set inputs can be used for testing the method. What advantage does Data Set 2 have over Data Set 1?

```java
Data Set 1    Data Set 2
aba            bcb
abba            bcd
aBa
```

- ✔ (a) Data Set 2 contains one string which should return true and one that should return false.  — *All of the strings in Data Set 1 should return true, so the false condition is never tested.*
- 　 (b) All strings in Data Set 2 have the same number of characters.  — *Variety is always good in testing, so this is not an advantage.*
- 　 (c) The strings in Data Set 2 are all lowercase  — *It would be better to include both upper and lower case for testing, so this is not an advantage.*
- 　 (d) Data Set 2 contains fewer values than Data Set 1.  — *More test conditions is usually better, so this is not an advantage.*
- 　 (e) There are no advantages.  — *All the values in Data Set 1 are true, so the false condition is not tested.*

**❓ 選擇題 `q2_13_12`**

A car dealership needs a program to store information about the cars for sale.For each car, they want to keep track of the following information: the number of doors (2 or 4),its average number of miles per gallon, and whether the car has air conditioning. Which of the following is the best design?

- ✔ (a) Use one class, Car, which has three attributes: int numDoors, double mpg, and boolean hasAir.  — *Having one class with all the attributes needed is the most efficient design in this case.*
- 　 (b) Use four unrelated classes: Car, Doors, MilesPerGallon, and AirConditioning  — *The point of storing the car information is so we can easily access the attributes related to a car.*
- 　 (c) Use a class, Car, which has three subclasses: Doors, MilesPerGallon, and AirConditioning  — *In this case, the information only refers to a couple of basic attributes so it is better to store that data as fields within a single class.*
- 　 (d) Use a class Car, which has a subclass Doors, with a subclass AC, with a subclass MPG.  — *It doesn't really make sense for AC to be a subclass of MPG, and that being a subclass of Doors.*
- 　 (e) Use three classes: Doors, AirConditioning, and MilesPerGallon, each with a subclass Car.  — *A car doesn't really make sense to be a subclass of AC, and so on. It would also be better to group a couple of pieces of data into a single class.*

### Hard Multiple Choice Questions

**❓ 選擇題 `q2_13_13`**

Given the following code segment, which of the following is true?

```java
String s1 = new String("Hi There");
String s2 = new String("Hi There");
String s3 = s1;

I.   (s1 == s2)
II.  (s1.equals(s2))
III. (s1 == s3)
IV.  (s2.equals(s3))
```

- 　 (a) II and IV  — *III is also correct.*
- ✔ (b) II, III, and IV  — *String overrides equals to check if the two string objects have the same characters. The == operator checks if two object references refer to the same object. So II is correct since s1 and s2 have the same characters. Number II is correct since s3 and s1 are referencing the same string, so they will be ==. And s2 and s3 both refer to string that have the same characters so equals will be true in IV. The only one that will not be true is I, since s1 and s2 are two different objects (even though they have the same characters).*
- 　 (c) I, II, III, IV  — *I is not correct since s1 and s2 are two different objects (even though they have the same characters). If s1 and s2 were both referring to literals, then I would be correct, but the new operator forces a new object to be created.*
- 　 (d) II only  — *III and IV are also correct.*
- 　 (e) IV only  — *II and III are also correct.*

**❓ 選擇題 `q2_13_14`**

What does the following code print?

```java
System.out.println("13" + 5 + 3);
```

- 　 (a) 21  — *This would be correct if it was System.out.println(13 + 5 + 3), but the 13 is a string.*
- ✔ (b) 1353  — *This is string concatenation.  When you append a number to a string it get turned into a string and processing is from left to right.*
- 　 (c) It will give a run-time error  — *You can append a number to a string in Java. It turns the number into a string and then appends the second string to the first string.*
- 　 (d) 138  — *This would be correct if it was System.out.println("13" + (5 + 3)), but the 5 is turned into a string and appended to the 13 and then the same is done with the 3.*
- 　 (e) It will give a compile-time error  — *You can append a number to a string in Java.  It will compile.*

---

<!-- source: Unit2-Using-Objects/JavaSwingGUIs.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/JavaSwingGUIs.html)

## Java Swing GUIs (optional)

Java has a library called **Swing** which is a
graphical user interface (GUI) toolkit that includes buttons and other
standard graphical components.
This lesson is an optional introduction to Java Swing and using its classes.

The graphical components in Java Swing are all classes, and to use them, you must declare objects of those classes. In this lesson, we will show the following Swing classes:

    - JFrame : a window or container for the GUI.
    - JButton : a button that can be clicked.
    - JLabel : a label that can be used to print output to the GUI.

To use Java Swing, you usually need to import the following libraries:

```java
import java.swing.*;
import java.awt.*;
import java.awt.event.*;
```

To set up a JFrame window for your UI, declare an object of type JFrame, set its size in pixels, its layout, and make it visible:

```java
JFrame frame = new JFrame("My app");
frame.setSize(500, 500);
frame.setLayout(null);
frame.setVisible(true); // usually at the end of the main method
```

Once you have a JFrame, you can create graphical objects like buttons and labels and add them to the JFrame. You can look up more information about these Java Swing Components and what methods they have. For example, here's more information on the JButton Class.

```java
JButton button1 = new JButton("Click Me!");
// if using null layout, set position and size for components
// setBounds(x position, y position, width, height)
button1.setBounds(10, 10, 100, 50);
frame.add(button1);
```

If you set the layout of the frame to null, you must use setBounds(x position, y position, width, height) for each component to set their position and size on the frame. Remember that the top left corner has the (x,y) coordinates (0,0). The bottom right corner coordinates are the size of your frame, for example (500,500). The width 100 and the height 50 are good sizes for most components. Some Java IDEs have GUI Visual Designers where you can drag and drop in and resize components.

In repl, there is no GUI designer available, but it can display Java Swing GUIs. When creating a new repl, you can choose Java Swing as the file type, instead of just Java, to use a Java Swing UI.

 **Coding Exercise**

Here's a Java Swing Example on repl that sets up a JFrame with a JButton and a JLabel. It calls a special method called addActionListener where you can put the code to be executed when you click on a button. Can you add another button to it? Remember that you will need to create a JButton object, setBounds for it, and add it to the frame. Copy the addActionListener code and change it to work for your new button to say Good Bye instead of hello.

To learn more about Java Swing, click on the different Swing components in the left navigation column of https://www.javatpoint.com/java-swing and try them out!

---

<!-- source: Unit2-Using-Objects/topic-2-15-lesson-workspace.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit2-Using-Objects/topic-2-15-lesson-workspace.html)

## Lesson Workspace

**▶ ActiveCode `code2_15_1`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code2_15_2`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code2_15_3`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code2_15_4`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code2_15_5`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code2_15_6`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code2_15_7`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code2_15_8`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code2_15_9`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```

**▶ ActiveCode `code2_15_10`**（課文內練習）

```java
public class Example {

    public static void main(String[] args) {

    }

}
```
