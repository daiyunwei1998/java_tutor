# Unit3-If-Statements：額外頁面（側欄的 FRQ、Labs、練習考）

---

<!-- source: Unit3-If-Statements/magpie-exercises.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/magpie-exercises.html)

## Mixed Up Code Practice

**🧩 Mixed Up（Parsons）`chat-labp1`**

The following program segment should print 4 random responses using if/else statements,  but the blocks have been mixed up.  Drag the blocks from the left and put them in the correct order on the right.  Click the *Check Me* button to check your solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
private String getRandomResponse()
{
    final int NUMBER_OF_RESPONSES = 4;
    double r = Math.random();
    int whichResponse = (int)(r * NUMBER_OF_RESPONSES);
    String response = "";
    if (whichResponse == 0) {
        response = "Interesting, tell me more.";
    } else if (whichResponse == 1) {
        response = "Hmmm.";
    } else if (whichResponse == 2) {
        response = "Do you really think so?";
    } else if (whichResponse == 3) {
        response = "You don't say.";
    }
    return response;
}
```

---

<!-- source: Unit3-If-Statements/magpie1.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/magpie1.html)

## Magpie ChatBot Lab

### Lab Requirement

As of 2014-2015 the Advanced Placement Computer Science A course must include at least 20 hours of hands-on labs.  In 2014, 3 recommended labs were created, Magpie, Picture, and Elevens, and in 2019-20, 4 more labs were created, Consumer Review, Steganography (an extension of PictureLab), Celebrity, and Data. Your teacher may choose to do any of these labs or their own labs to complete at least 20 hours of labs. See https://apcentral.collegeboard.org/courses/ap-computer-science-a/classroom-resources/lab-resource-page for the student guides for each of these labs.

If your class does all or part of the Magpie Lab, here is the College Board student guide for the Magpie Chatbot Lab as a pdf. Your teacher will provide the lab code for you which is also in the next pages. The particular code in each of these labs will not be on the exam, but the concepts covered by the labs will be on the exam.

### Magpie Lab Description

The Magpie lab allows you to work with the `String` class and conditionals with a **chatbot**.  A **chatbot** is a computer program that tries to hold a conversation with a user.  This chapter will walk you through the activities in the Magpie chatbot lab.

The first activity in Magpie is to explore some existing chatbots.  We encourage you to work in pairs or groups on this activity.

### Activity 1: Exploring Chatbots

1. Working in pairs or groups, try out some chatbots.

2. Record the chatbot response to each of the following.

* Where do you come from?
* asdfghjkl;
* My mother and I talked last night.
* The weather is nice.
* I said no!

3. Ask the chatbot other questions.

* Record the most interesting response.
* Record the most peculiar response.

4. Work with another student or group to have two chatbots chat with each other.  Type the responses from one chatbot into the input area for the other and vice-versa.

5. **Keywords**: Some chatbots look for particular keywords and respond based on those keywords.  What are some of the keywords that your chatbot seems to be responding to?  Why do you think it responds to those keywords?

---

<!-- source: Unit3-If-Statements/magpie2.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/magpie2.html)

## Activity 2: Running Simplified Magpie Code

The College Board activity asks you to enter input using the `Scanner` class and record the responses.  But, instead you can run this simplified version below and just call the `getResponse` method with each string as input as shown in the `main` method below.

Up until now, all our code has been in the main method. In this lab, there are a couple methods. The main method creates a Magpie object called maggie, and calls its methods maggie.getGreeting() and maggie.getResponse(input) giving one of the following strings as input and printing its response.

* My mother and I talked last night.
* I said no!
* The weather is nice.
* Do you know my brother?

Run the following code and see the responses to these 4 inputs.

**▶ ActiveCode `lc-magpie2`**（Lab）

```java
public class Magpie2
{
   public String getGreeting()
   {
     return "Hello, let's talk.";
   }

   public String getResponse(String statement)
   {
     String response = "";
     if (statement.indexOf("no") >= 0) {
       response = "Why so negative?";
     } else if (statement.indexOf("mother") >= 0
                 || statement.indexOf("father") >= 0
                 || statement.indexOf("sister") >= 0
                 || statement.indexOf("brother") >= 0) {
       response = "Tell me more about your family.";
     } else {
       response = getRandomResponse();
     }
     return response;
   }

   private String getRandomResponse()
   {
     final int NUMBER_OF_RESPONSES = 4;
     double r = Math.random();
     int whichResponse = (int)(r * NUMBER_OF_RESPONSES);
     String response = "";

     if (whichResponse == 0) {
       response = "Interesting, tell me more.";
     } else if (whichResponse == 1) {
       response = "Hmmm.";
     } else if (whichResponse == 2) {
       response = "Do you really think so?";
     } else if (whichResponse == 3) {
       response = "You don't say.";
     }
     return response;
     }

   public static void main(String[] args)
   {
     Magpie2 maggie = new Magpie2();

     System.out.println(maggie.getGreeting());
     System.out.println(">My mother and I talked last night.");
     System.out.println(maggie.getResponse("My mother and I talked last night."));
     System.out.println(">I said no.");
     System.out.println(maggie.getResponse("I said no!"));
     System.out.println(">The weather is nice.");
     System.out.println(maggie.getResponse("The weather is nice."));
     System.out.println(">Do you know my brother?");
     System.out.println(maggie.getResponse("Do you know my brother?"));
   }
}
```

When different methods are called from the main method, the control flows to these methods and then comes back to main exactly where it was left when the methods finish.

Click on this cool Java visualizer Chatbot to step through the code. Click on the Forward button at the bottom of the code to step through the code to see the flow of control from the main method to the other methods and back.

You can also run a version of the Magpie lab on repl.it that uses the Scanner class for input so that you can type in your own input to interact with it.

As you can see the `getResponse` method of Magpie2 looks for certain keywords like `"mother"` and `"brother"`.  Why do you think the response to "Do you know my brother?" isn't "Tell me more about your family."?  Discuss this with partner in pairs and see if you can figure it out. See if you can modify the code above to respond correctly.

The response to "The weather is nice." is one of the random responses. Look at the code to see how the `if` statement assigns a value to the response and returns that response.
The method `getRandomResponse` generates a random number and uses that to assign the response. Modify the code above to add other random responses.

### Exercises

Alter the code above or in your own IDE (see section below) to do the following. We encourage you to work in pairs.

* Have it respond "Tell me more about your pets" when the statement contains the word "dog" or "cat". For example, a possible statement and response would be:

  * Statement: I like my cat Mittens.
  * Response: Tell me more about your pets.

* Have it respond favorably when it sees the name of your teacher. Be sure to use appropriate pronouns! For example, a possible statement and response would be:

  * Statement: Mr. Finkelstein is telling us about robotics.
  * Response: He sounds like a good teacher.

* Have the code check that the statement has at least one character. You can do this by using the `trim` method to remove spaces from the beginning and end, and then checking the length of the trimmed string. If there are no characters, the response should tell the user to enter something. For example, a possible statement and response would be:

  * Statement:
  * Response: Say something, please.

* Add two more noncommittal responses to the possible random responses.

* Pick three more keywords, such as “no” and “brother” and edit the `getResponse` method to respond to each of these.

* What happens when more than one keyword appears in a string? Try the input “My **mother** has a **dog** but **no** cat.” Which response did you get -- was it the one about family or the one about pets or the negative one for no?  Change the order of your if-else-if statements to make it so that one of the other responses is selected and try running it again.

**✏️ 簡答題 `short-lab1b1`**
What happens when a keyword is included in another word? Consider statements like “I know all the state capitals” which contains no and “I like vegetables smothered in cheese” which contains mother. Explain the problem with the responses to these statements.

### Activity 2: Actual Code - (Optional)

You can do all of Activity 2 with the actual code using the Scanner class for input instead if you prefer.

Here is the actual code for the Magpie lab on repl.it.  It uses the `Scanner` class to read input from the user.  The `Scanner` class is not on the AP CS A exam. You can log in to repl.it and use this code and change it to do this lab.

Or you can copy and paste in the code from below into any Integrated Development Environment (IDE) like DrJava or JGrasp to run on your computer.

Here is the code for MagpieRunner2.java.

```java
import java.util.Scanner;

/**
 * A simple class to run the Magpie class.
 * @author Laurie White
 * @version April 2012
 */
public class MagpieRunner2
{

   /**
    * Create a Magpie, give it user input, and print its replies.
      */
   public static void main(String[] args)
   {
      Magpie2 maggie = new Magpie2();

      System.out.println (maggie.getGreeting());
      Scanner in = new Scanner (System.in);
      String statement = in.nextLine();

      while (!statement.equals("Bye"))
      {
          System.out.println (maggie.getResponse(statement));
          statement = in.nextLine();
      }
   }
}
```

Here is the code for Magpie2.java.

```java
public class Magpie2
{
  /**
   * Get a default greeting
   * @return a greeting
   */
  public String getGreeting()
  {
      return "Hello, let's talk.";
  }

  /**
   * Gives a response to a user statement
   *
   * @param statement
   *            the user statement
   * @return a response based on the rules given
   */
  public String getResponse(String statement)
  {
      String response = "";
      if (statement.indexOf("no") >= 0)
      {
          response = "Why so negative?";
      }
      else if (statement.indexOf("mother") >= 0
              || statement.indexOf("father") >= 0
              || statement.indexOf("sister") >= 0
              || statement.indexOf("brother") >= 0)
      {
          response = "Tell me more about your family.";
      }
      else
      {
          response = getRandomResponse();
      }
      return response;
  }

  /**
   * Pick a default response to use if nothing else fits.
   * @return a non-committal string
   */
  private String getRandomResponse()
  {
      final int NUMBER_OF_RESPONSES = 4;
      double r = Math.random();
      int whichResponse = (int)(r * NUMBER_OF_RESPONSES);
      String response = "";

      if (whichResponse == 0)
      {
          response = "Interesting, tell me more.";
      }
      else if (whichResponse == 1)
      {
          response = "Hmmm.";
      }
      else if (whichResponse == 2)
      {
          response = "Do you really think so?";
      }
      else if (whichResponse == 3)
      {
          response = "You don't say.";
      }

      return response;
   }
 }
```

---

<!-- source: Unit3-If-Statements/magpie3.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/magpie3.html)

## Activity 3: Better Keyword Detection

This activity introduces you to some new String methods including some that are not on the exam, but are useful.  Your teacher will tell you whether your class is doing this activity or not.

### More String Methods

Run the StringExplorer below. It currently has code to illustrate the use of the `indexOf`
and `toLowerCase` methods.  Do they do what you thought they would?  The method `indexOf` is on the exam and the method `toLowerCase` is not.  Why do you think you might want to change the string to all lowercase characters? Why doesn't the value of `sample` change?

**▶ ActiveCode `lc-strEx`**（Lab）

```java
/**
 * A program to allow students to try out different
 * String methods.
 * @author Laurie White
 * @version April 2012
 */
public class StringExplorer
{

   public static void main(String[] args)
   {
      String sample = "The quick brown fox jumped over the lazy dog.";

      //  Demonstrate the indexOf method.
      int position = sample.indexOf("quick");
      System.out.println ("sample.indexOf(\"quick\") = " + position);

      //  Demonstrate the toLowerCase method.
      String lowerCase = sample.toLowerCase();
      System.out.println ("sample.toLowerCase() = " + lowerCase);
      System.out.println ("After toLowerCase(), sample = " + sample);

      //  Try other methods here:

  }

}
```

Open the API for String in Java documentation in another tab. Scroll down to the Method Summary section and find the
`indexOf(String str)` method. Follow the link and read the description of the `indexOf` method.

**✏️ 填空題 `fill-lab1b1`**
What value is returned by `indexOf` if the substring does not occur in the string?

- 答案（regex）`-1`：Correct.  If the substring isn't found it returns -1

Copy the following lines to `StringExplorer` in the ActiveCode above in the `main` method above to see for yourself that `indexOf` behaves as
specified:

```java
int notFoundPsn = sample.indexOf("slow");
System.out.println("sample.indexOf(\"slow\") = " + notFoundPsn);
```

Read the description of `indexOf(String str, int fromIndex)`. Add lines to
`StringExplorer` that illustrate how this version of `indexOf` differs from the one with
one parameter.

### Better Keyword Detection

In activity 2, you discovered that simply searching for collections of letters in a string does
not always work as intended. For example, the word "cat" is in the string "Let’s play catch!", but the
string has nothing to do with the animal. In this activity, you will trace a method that searches for a full
word in the string. It will check the substring before and after the string to ensure that the keyword is
actually found.

Take a look at the `findKeyword` method below.  It has a `while` loop in it which we haven't seen before.  A `while` loop repeats the code in the block below it while a condition is true.  A block is all the code inside of an open curly brace `{` and a close curly brace `}`.

```java
private int findKeyword(String statement, String goal,
        int startPos)
{
   String phrase = statement.trim();
   // The only change to incorporate the startPos is in
   // the line below
   int psn = phrase.toLowerCase().indexOf(goal.toLowerCase(),
                                          startPos);

   // Refinement--make sure the goal isn't part of a word
   while (psn >= 0)
   {
      // Find the string of length 1 before and after
      // the word
      String before = " ", after = " ";
      if (psn > 0)
      {
         before = phrase.substring(psn - 1, psn).toLowerCase();
      }
      if (psn + goal.length() < phrase.length())
      {
         after = phrase.substring(
                  psn + goal.length(),
                  psn + goal.length() + 1)
                  .toLowerCase();
      }

      /* determine the values of psn, before, and after at this point */

      // If before and after aren't letters, we've
      // found the word
      if (((before.compareTo("a") < 0) ||
           (before.compareTo("z") > 0)) // before is not a letter
          && ((after.compareTo("a") < 0) ||
              (after.compareTo("z") > 0)))
      {
          return psn;
      }

      // The last position didn't work, so let's find
      // the next, if there is one.
      psn = phrase.indexOf(goal.toLowerCase(),psn + 1);

   }

   return -1;
}
```

Run the code below or this repl.it version 3 to see this new method findKeyWord in action.

Try replacing the call in main at line 178 below with each of the following

* `maggie.findKeyword("She's my sister", "sister", 0);`
* `maggie.findKeyword("Brother Tom is helpful", "brother", 0);`
* `maggie.findKeyword("I can't catch wild cats.", "cat", 0);`
* `maggie.findKeyword("I know nothing about snow plows.", "no", 0);`

You can also step through the code in the Java Visualizer. It may take a minute or two to load.  Click the forward button at the bottom of the code to execute the next statement.

Modify the code below to print the values of `psn`, `before`, and `after` right after the comment on line 100 in the `findKeyword` method below. Record each of the values in a table. The College Board student guide for the Magpie Chatbot Lab has a table on page 8 that can be printed.

**▶ ActiveCode `lc-magpie3`**（Lab）

```java
/**
 * A program to carry on conversations with a human user.
 * This version:
 * <ul><li>
 *    Uses advanced search for keywords
 * </li></ul>
 *
 * @author Laurie White
 * @version April 2012
 */
public class Magpie3
{
   /**
    * Get a default greeting
    *
    * @return a greeting
    */
   public String getGreeting()
   {
      return "Hello, let's talk.";
   }

   /**
    * Gives a response to a user statement
    *
    * @param statement
    *            the user statement
    * @return a response based on the rules given
    */
   public String getResponse(String statement)
   {
      String response = "";
      if (statement.length() == 0)
      {
         response = "Say something, please.";
      }
      else if (findKeyword(statement, "no") >= 0)
      {
         response = "Why so negative?";
      }
      else if (findKeyword(statement, "mother") >= 0
             || findKeyword(statement, "father") >= 0
             || findKeyword(statement, "sister") >= 0
             || findKeyword(statement, "brother") >= 0)
      {
         response = "Tell me more about your family.";
      }
      else
      {
         response = getRandomResponse();
      }
      return response;
   }

   /**
    * Search for one word in phrase. The search is not case
    * sensitive. This method will check that the given goal
    * is not a substring of a longer string (so, for
    * example, "I know" does not contain "no").
    *
    * @param statement
    *            the string to search
    * @param goal
    *            the string to search for
    * @param startPos
    *            the character of the string to begin the
    *            search at
    * @return the index of the first occurrence of goal in
    *         statement or -1 if it's not found
    */
   private int findKeyword(String statement, String goal,
         int startPos)
   {
      String phrase = statement.trim();
      // The only change to incorporate the startPos is in
      // the line below
      int psn = phrase.toLowerCase().indexOf(
             goal.toLowerCase(), startPos);

      // Refinement--make sure the goal isn't part of a
      // word
      while (psn >= 0)
      {
         // Find the string of length 1 before and after
         // the word
         String before = " ", after = " ";
         if (psn > 0)
         {
             before = phrase.substring(psn - 1, psn)
                     .toLowerCase();
         }
         if (psn + goal.length() < phrase.length())
         {
             after = phrase.substring(
                     psn + goal.length(),
                     psn + goal.length() + 1)
                     .toLowerCase();
         }

         /* determine the values of psn, before, and after at this point */

         // If before and after aren't letters, we've
         // found the word
         if (((before.compareTo("a") < 0) || (before
                 .compareTo("z") > 0)) // before is not a
                                         // letter
                 && ((after.compareTo("a") < 0) || (after
                         .compareTo("z") > 0)))
         {
             return psn;
         }

         // The last position didn't work, so let's find
         // the next, if there is one.
         psn = phrase.indexOf(goal.toLowerCase(),
                 psn + 1);

      }

     return -1;
   }

   /**
    * Search for one word in phrase. The search is not case
    * sensitive. This method will check that the given goal
    * is not a substring of a longer string (so, for
    * example, "I know" does not contain "no"). The search
    * begins at the beginning of the string.
    *
    * @param statement
    *            the string to search
    * @param goal
    *            the string to search for
    * @return the index of the first occurrence of goal in
    *         statement or -1 if it's not found
    */
   private int findKeyword(String statement, String goal)
   {
      return findKeyword(statement, goal, 0);
   }

   /**
    * Pick a default response to use if nothing else fits.
    *
    * @return a non-committal string
    */
   private String getRandomResponse()
   {
      final int NUMBER_OF_RESPONSES = 4;
      double r = Math.random();
      int whichResponse = (int) (r * NUMBER_OF_RESPONSES);
      String response = "";

      if (whichResponse == 0)
      {
          response = "Interesting, tell me more.";
      }
      else if (whichResponse == 1)
      {
          response = "Hmmm.";
      }
      else if (whichResponse == 2)
      {
          response = "Do you really think so?";
      }
      else if (whichResponse == 3)
      {
          response = "You don't say.";
      }

      return response;
   }

   public static void main(String[] args)
   {
     Magpie3 maggie = new Magpie3();

     maggie.findKeyword("yesterday is today's day before.", "day", 0);

   }

}
```

### Exercise: Use the new method

Repeat the changes you made to the program in Activity 2, using this new method to detect keywords. You can use the active code window above, or the repl.it version 3 or your own IDE.

### Questions: Prepare for the next activity

Single keywords are interesting, but better chatbots look for groups of words. Consider statements like “I
like cats,” “I like math class,” and “I like Spain.” All of these have the form “I like something.” The
response could be “What do you like about something?” The next activity will expand on these groups.
You will get to add one of your own, so it’s a good idea to start paying close attention to common phrases in your own conversations.

---

<!-- source: Unit3-If-Statements/magpie4.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/magpie4.html)

## Activity 4: Responses that Transform Statements

If your class has time, your teacher may have you do Activity 4 below.

As stated previously, single keywords are interesting, but better chatbots look for groups of words.
Statements like "I like cats", "I like math class", and "I like Spain" all have the form "I like something".
The response could be "What do you like about something?" This activity will respond to groupings
of words.

Try each of the following as the value for the `statement` in the main method and see what they print.  Or you can try it on repl.it version 4.

* I want to understand French.
* Do you like me?
* You confuse me.

You can also step through the code in the Java Visualizer. It may take a minute or two to load.  Click the forward button at the bottom of the code to execute the next statement.

**▶ ActiveCode `lc-magpie4`**（Lab）

```java
/**
 * A program to carry on conversations with a human user.
 * This version:
 *<ul><li>
 *   Uses advanced search for keywords
 *</li><li>
 *   Will transform statements as well as react to keywords
 *</li></ul>
 * @author Laurie White
 * @version April 2012
 *
 */
public class Magpie4
{

   /**
    * Get a default greeting
    * @return a greeting
    */
   public String getGreeting()
   {
      return "Hello, let's talk.";
   }

   /**
    * Gives a response to a user statement
    *
    * @param statement
    *            the user statement
    * @return a response based on the rules given
    */
   public String getResponse(String statement)
   {
      String response = "";
      if (statement.length() == 0)
      {
         response = "Say something, please.";
      }

      else if (findKeyword(statement, "no") >= 0)
      {
         response = "Why so negative?";
      }
      else if (findKeyword(statement, "mother") >= 0
               || findKeyword(statement, "father") >= 0
               || findKeyword(statement, "sister") >= 0
               || findKeyword(statement, "brother") >= 0)
      {
         response = "Tell me more about your family.";
      }

      // Responses which require transformations
      else if (findKeyword(statement, "I want to", 0) >= 0)
      {
         response = transformIWantToStatement(statement);
      }

      // ADD Responses which require transformations!

      else
      {
         // Look for a two word (you <something> me)
         // pattern
         int psn = findKeyword(statement, "you", 0);

         if (psn >= 0
             && findKeyword(statement, "me", psn) >= 0)
         {
            response = transformYouMeStatement(statement);
         }
         else
         {
            response = getRandomResponse();
         }
      }
      return response;
   }

   /**
    * Take a statement with "I want to <something>." and transform it into
    * "What would it mean to <something>?"
    * @param statement the user statement, assumed to contain "I want to"
    * @return the transformed statement
    */
   private String transformIWantToStatement(String statement)
   {
      //  Remove the final period, if there is one
      statement = statement.trim();
      String lastChar = statement.substring(statement
                                            .length() - 1);
      if (lastChar.equals("."))
      {
         statement = statement.substring(0, statement
                                            .length() - 1);
      }
      int psn = findKeyword (statement, "I want to", 0);
      String restOfStatement = statement.substring(psn + 9).trim();
      return "What would it mean to " + restOfStatement + "?";
   }

   /**  ADD CODE HERE!
    * Take a statement with "I want <something>." and transform it into
    * Would you really be happy if you had <something>?
    * @param statement the user statement, assumed to contain "I want"
    * @return the transformed statement
    */
   private String transformIWantStatement(String statement)
   {
      // ADD CODE HERE

      return "Would you really be happy if you had ...";
   }

   /**
    * Take a statement with "you <something> me" and transform it into
    * "What makes you think that I <something> you?"
    * @param statement the user statement, assumed to contain "you" followed by "me"
    * @return the transformed statement
    */
   private String transformYouMeStatement(String statement)
   {
      //  Remove the final period, if there is one
      statement = statement.trim();
      String lastChar = statement.substring(statement
                                            .length() - 1);
      if (lastChar.equals("."))
      {
         statement = statement.substring(0, statement
                                            .length() - 1);
      }

      int psnOfYou = findKeyword (statement, "you", 0);
      int psnOfMe = findKeyword (statement, "me", psnOfYou + 3);

      String restOfStatement = statement.substring(psnOfYou + 3, psnOfMe).trim();
      return "What makes you think that I " + restOfStatement + " you?";
   }

  /**  ADD THIS
    * Take a statement with "I <something> you" and transform it into
    * "Why do you <something> me?"
    * @param statement the user statement, assumed to contain "I" followed by something "you"
    * @return the transformed statement
    */
   private String transformIMeStatement(String statement)
   {
     // ADD CODE HERE
     return "Why do you...";
   }

   /**
    * Search for one word in phrase.  The search is not case sensitive.
    * This method will check that the given goal is not a substring of a longer string
    * (so, for example, "I know" does not contain "no").
    * @param statement the string to search
    * @param goal the string to search for
    * @param startPos the character of the string to begin the search at
    * @return the index of the first occurrence of goal in statement or -1 if it's not found
    */
   private int findKeyword(String statement, String goal, int startPos)
   {
      String phrase = statement.trim();
      //  The only change to incorporate the startPos is in the line below
      int psn = phrase.toLowerCase().indexOf(goal.toLowerCase(), startPos);

      //  Refinement--make sure the goal isn't part of a word
      while (psn >= 0)
      {
         //  Find the string of length 1 before and after the word
         String before = " ", after = " ";
         if (psn > 0)
         {
            before = phrase.substring (psn - 1, psn).toLowerCase();
         }
         if (psn + goal.length() < phrase.length())
         {
            after = phrase.substring(psn + goal.length(), psn + goal.length() + 1).toLowerCase();
         }

         //  If before and after aren't letters, we've found the word
         if (((before.compareTo ("a") < 0 ) || (before.compareTo("z") > 0))  //  before is not a letter
         && ((after.compareTo ("a") < 0 ) || (after.compareTo("z") > 0)))
         {
            return psn;
         }

         //  The last position didn't work, so let's find the next, if there is one.
         psn = phrase.indexOf(goal.toLowerCase(), psn + 1);

      }

      return -1;
   }

   /**
    * Search for one word in phrase.  The search is not case sensitive.
    * This method will check that the given goal is not a substring of a longer string
    * (so, for example, "I know" does not contain "no").  The search begins at the beginning of the string.
    * @param statement the string to search
    * @param goal the string to search for
    * @return the index of the first occurrence of goal in statement or -1 if it's not found
    */
   private int findKeyword(String statement, String goal)
   {
      return findKeyword (statement, goal, 0);
   }

   /**
    * Pick a default response to use if nothing else fits.
    * @return a non-committal string
    */
   private String getRandomResponse()
   {
      final int NUMBER_OF_RESPONSES = 4;
      double r = Math.random();
      int whichResponse = (int)(r * NUMBER_OF_RESPONSES);
      String response = "";

      if (whichResponse == 0)
      {
         response = "Interesting, tell me more.";
      }
      else if (whichResponse == 1)
      {
         response = "Hmmm.";
      }
      else if (whichResponse == 2)
      {
         response = "Do you really think so?";
      }
      else if (whichResponse == 3)
      {
         response = "You don't say.";
      }

      return response;
   }

   public static void main(String[] args)
   {
     Magpie4 maggie = new Magpie4();
     String statement = "I want to build a robot.";
     System.out.println("Statement: " + statement);
     System.out.println("Response: " + maggie.getResponse(statement));
   }

}
```

### Exercises:

In this activity, the chatbot is altered to look not only for keywords, but also specific phrases.  Magpie4.java adds two new methods, transformIWantToStatement and transformYouMeStatement and getResponse has been modified to add tests to find "I want to something" statements and "You something me" statements.

Look at the code. See how it handles “I want to” and you/me statements.

Then add two new methods, transformIWantStatement and transformIYouStatement, and calls to each as described below. Alter the code either above in the active code window or on repl.it version 4 or in an IDE of your choice:

* In a method transformIWantStatement, have it respond to “I want something” statements with “Would you really be happy if you had something?” You can use the already written transformIWantToStatement method as a guide. In doing this, you need to be careful about where you place the call to the method so it calls the right one. Test with the following:

  * Statement: I want fried chicken.
  * Response: Would you really be happy if you had fried chicken?

* In a method transformIYouStatement, have it respond to statements of the form "I something you" with the restructuring "Why do you something me?". You can use the transformYouMeStatement method as a guide. Test with the following:

  * Statement: I like you.
  * Response: Why do you like me?

Find an example of when this structure does not work well. How can you improve it?

---

<!-- source: Unit3-If-Statements/magpieindex.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/magpieindex.html)

## Magpie Chatbot Lab

---

---

---

---

---

---

<!-- source: Unit3-If-Statements/topic-3-13-experiment-posttest.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-13-experiment-posttest.html)

## Posttest

**▶ ActiveCode `most-common-posttest-work`**（課文內練習，有自動測試）

You and your project partner are deciding whether to work overtime based on your remaining workload. The parameter `yourWorkload` represents how much work you have left, and `partnerWorkload` represents how much work your project partner has left, both in the range from 0 to 20. The result is an `int` value indicating whether you both should work overtime. Return:
 * If either workload is 5 or less (i.e., there's little work left), return 0 (no need to work overtime);
 * With the exception that if eithr workload is 18 or more, return 2 (i.e., a large amount of work to complete);
 * Otherwise, return 1 (maybe).

+----------------------------------------------------+-----------------+
 Example Input                                       Expected Output |
+====================================================+=================+
 `needOvertime(4, 3)`                              `0`           |
+----------------------------------------------------+-----------------+
 `needOvertime(4, 18)`                             `2`           |
+----------------------------------------------------+-----------------+
 `needOvertime(6, 15)`                             `1`           |
+----------------------------------------------------+-----------------+
```java
public class OvertimeDecision
{
    public static int needOvertime(int yourWorkload, int partnerWorkload)
    {
        // Your Code Here //
    }

    public static void main(String[] args)
    {
        System.out.println(needOvertime(4, 3)); // Output: 0

        System.out.println(needOvertime(4, 18));  // Output: 2

        System.out.println(needOvertime(6, 15)); // Output: 1

   }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.Test;
import java.io.IOException;
import java.util.Arrays;

public class RunestoneTests extends CodeTestHelper {
    public RunestoneTests() {
        super();
    }

    @Test
    public void testValue1() throws IOException {
        OvertimeDecision c = new OvertimeDecision();
        assertTrue(getResults(0, c.needOvertime(4, 3), "needOvertime(4, 3)"));
    }

    @Test
    public void testValue2() throws IOException {
        OvertimeDecision c = new OvertimeDecision();
        assertTrue(getResults(2, c.needOvertime(4, 18), "needOvertime(4, 18)"));
    }

    @Test
    public void testValue3() throws IOException {
        OvertimeDecision c = new OvertimeDecision();
        assertTrue(getResults(1, c.needOvertime(6, 15), "needOvertime(6, 15)"));
    }

    @Test
    public void testValue4() throws IOException {
        OvertimeDecision c = new OvertimeDecision();
        assertTrue(getResults(1, c.needOvertime(10, 15), "Hidden test"));
    }

    @Test
    public void testValue5() throws IOException {
        OvertimeDecision c = new OvertimeDecision();
        assertTrue(getResults(2, c.needOvertime(18, 3), "Hidden test"));
    }
}
```

</details>

---

<!-- source: Unit3-If-Statements/topic-3-13-experiment-practice-P-lib.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-13-experiment-practice-P-lib.html)

## Practice Problems (Mixed Code)

**🧩 Mixed Up（Parsons）`most-common-practice-alarmclock-mixed`**

Given a `day` of the week encoded as 0=Sun, 1=Mon, 2=Tue, ...6=Sat, and a `boolean` indicating if we are on `vacation`, return a string of the form `"7:00"` indicating when the alarm clock should ring. Weekdays, the alarm should be `"7:00"` and on the weekend it should be `"10:00"`. Unless we are on vacation -- then on weekdays it should be `"10:00"` and weekends it should be `"off"`.

+

正確順序（標 ✗ 的是干擾方塊）：
```java
-----------------------------------------------+-----------------+
   | Example Input                                      | Expected Output |
   +====================================================+=================+
   |      ``alarmClock(1, false)``                      | ``7:00``        |
   +----------------------------------------------------+-----------------+
   |      ``alarmClock(5, false)``                      | ``7:00``        |
   +----------------------------------------------------+-----------------+
   |      ``alarmClock(0, false)``                      | ``10:00``       |
   +----------------------------------------------------+-----------------+

-----
public class VacayAlarmClock {
   public static String alarmClock(int day, boolean vacation) {
      if (day >= 1 && day <= 5 && (vacation == false)){
         return "7:00";
      } else if ((day == 0 || day == 6 && (vacation == false)) || (day >= 1 && day <= 5 && (vacation == true))){
         return "10:00";
      } else {
         return "off";
      }
   }
 }
```

**🧩 Mixed Up（Parsons）`most-common-practice-datefashion-mixed`**

You and your date are trying to get a table at a restaurant. The parameter `you` is the stylishness of your clothes, in the range 0..10, and `date` is the stylishness of your date's clothes. The result getting the table is encoded as an int value with 0=no, 1=maybe, 2=yes. If either of you is very stylish, 8 or more, then the result is `2` (yes). With the exception that if either of you has style of 2 or less, then the result is `0` (no). Otherwise the result is `1` (maybe).

+

正確順序（標 ✗ 的是干擾方塊）：
```java
-----------------------------------------------+-----------------+
   | Example Input                                      | Expected Output |
   +====================================================+=================+
   |      ``dateFashion(5, 10)``                        |     ``2``       |
   +----------------------------------------------------+-----------------+
   |      ``dateFashion(8, 2)``                         |     ``0``       |
   +----------------------------------------------------+-----------------+
   |      ``dateFashion(5, 5)``                         |     ``1``       |
   +----------------------------------------------------+-----------------+
-----
public class DateStylishness {
   public static int dateFashion(int you, int date) {
      if (you <= 2 || date <= 2) {
         return 0; }
      if (you >= 8 || date >= 8) {
         return 2; }
      return 1; }
}
```

**🧩 Mixed Up（Parsons）`most-common-practice-frontback-mixed`**

Create the method `front_back(str, start, end)` that takes three strings and returns
a string based on the following conditions.

* If `str` contains `start` at the beginning and `end` at the end then return  `"s_e"`.
* If `str` contains `start` at the beginning of the string return `"s"`.
* if `str` contains `end` at the end of the string return `"e"`.
* Otherwise return `"n"`.

+

正確順序（標 ✗ 的是干擾方塊）：
```java
-----------------------------------------------+-----------------+
   | Example Input                                      | Expected Output |
   +====================================================+=================+
   | ``front_back("Open at noon", "Open", "noon")``     | ``"s_e"``       |
   +----------------------------------------------------+-----------------+
   | ``front_back("Opening time", "Open", "noon")``     | ``"s"``         |
   +----------------------------------------------------+-----------------+
   | ``front_back("Afternoon", "Open", "noon")``        | ``"e"``         |
   +----------------------------------------------------+-----------------+
   | ``front_back("Closed", "Open", "noon")``           | ``"n"``         |
   +----------------------------------------------------+-----------------+
   | ``front_back("It is noon now", "open", "noon")``   | ``"n"``         |
   +----------------------------------------------------+-----------------+

-----
public class FrontBack { #tag:0; depends:;
    public static String front_back(String str, String start, String end) { #tag:1; depends:0;
       Boolean beginWithStart = str.indexOf(start) == 0;
       Boolean endWithEnd = str.indexOf(end) == (str.length() - end.length()); #tag:2; depends:1;
       if (beginWithStart && endWithEnd) { #tag:3; depends:2;
           return "s_e"; } #tag:4; depends:3;
       else if (beginWithStart && !endWithEnd) {
           return "s";} #tag:5; depends:4;
       else if (!beginWithStart && endWithEnd) {
           return "e";} #tag:6; depends:4;
       else { #tag:7; depends:5,6;
           return "n"; #tag:8; depends:7;
       } #tag:9; depends:8;
    } #tag:10; depends:9;
}  #tag:11; depends:10;
```

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/experiment/pretest-gym1.png)

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/experiment/pretest-gym2.png)

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/experiment/pretest-lucky-1.png)

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/experiment/pretest-lucky-2.png)

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/experiment/posttest-theme1.png)

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/experiment/posttest-theme2.png)

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/experiment/posttest-unlucky-1.png)

![](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/Figures/experiment/posttest-unlucky-2.png)

**🧩 Mixed Up（Parsons）`intro-sample-puzzle-triple-csjava`**

Write a function that takes a number `num` and returns the number times 3. For example, `tripleNum(2)` should return 6 and
`tripleNum(-1)` should return -3.  Look below the code to check for any compiler errors or the results from the test cases.  Be sure to `return` the result.

正確順序（標 ✗ 的是干擾方塊）：
```java
public class Main {
    public static int tripleNum(int num) {
        return num * 3;
    } # end of tripleNum method
} # end of class Main
```

**▶ ActiveCode `intro-sample-write-code-triple-csjava`**（Coding Practice，有自動測試）

Write a function that takes a number `num` and returns the number times 3. For example, `tripleNum(2)` should return 6 and
`tripleNum(-1)` should return -3.  Look below the code to check for any compiler errors or the results from the test cases.  Be sure to `return` the result.
```java
public class Main {

    // Function to triple a number
    public static int tripleNum(int num) {
        // ADD CODE HERE //

    }

    public static void main(String[] args)
    {
        System.out.println(tripleNum(3));
        System.out.println(tripleNum(-4));
        System.out.println(tripleNum(0));
    }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.Test;
import java.io.IOException;
import java.util.Arrays;

public class RunestoneTests extends CodeTestHelper {
    public RunestoneTests() {
        super();
    }

    @Test
    public void testBoundarySum() throws IOException {
            String output = getMethodOutput("main");
            String expect = "9, -12, 0";
        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);

    }
}
```

</details>

---

<!-- source: Unit3-If-Statements/topic-3-13-experiment-practice-P.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-13-experiment-practice-P.html)

## Practice Problems (Mixed Code Help)

> （隨機抽題 `most-common-practice-alarmclock-toggle`：most-common-practice-alarmclock-written, most-common-practice-alarmclock-mixed）

> （隨機抽題 `most-common-practice-datefashion-toggle`：most-common-practice-datefashion-written, most-common-practice-datefashion-mixed）

> （隨機抽題 `most-common-practice-frontback-toggle`：most-common-practice-frontback-written, most-common-practice-frontback-mixed）

---

<!-- source: Unit3-If-Statements/topic-3-13-experiment-practice-W.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-13-experiment-practice-W.html)

## Practice Problems (Write Code)

**▶ ActiveCode `most-common-practice-alarmclock-written`**（Coding Practice，有自動測試）

Given a `day` of the week encoded as 0=Sun, 1=Mon, 2=Tue, ...6=Sat, and a `boolean` indicating if we are on `vacation`, return a string of the form `"7:00"` indicating when the alarm clock should ring. Weekdays, the alarm should be `"7:00"` and on the weekend it should be `"10:00"`. Unless we are on vacation -- then on weekdays it should be `"10:00"` and weekends it should be `"off"`.

+----------------------------------------------------+-----------------+
 Example Input                                       Expected Output |
+====================================================+=================+
      `alarmClock(1, false)`                       `7:00`        |
+----------------------------------------------------+-----------------+
      `alarmClock(5, false)`                       `7:00`        |
+----------------------------------------------------+-----------------+
      `alarmClock(0, false)`                       `10:00`       |
+----------------------------------------------------+-----------------+
```java
public class VacayAlarmClock
{
   public static String alarmClock(int day, boolean vacation)
   {
           // ADD CODE HERE //
   }

   public static void main(String[] args)
   {
      System.out.println(alarmClock(1, false));
      System.out.println(alarmClock(5, false));
      System.out.println(alarmClock(0, false));
  }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.Test;
import java.io.IOException;
import java.util.Arrays;

public class RunestoneTests extends CodeTestHelper {
    public RunestoneTests() {
        super();
    }

    @Test
    public void testBoundarySum() throws IOException {
         String output = getMethodOutput("main");
         String expect = "7:00, 7:00, 10:00";
        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);

    }

 }
```

</details>

**▶ ActiveCode `most-common-practice-datefashion-written`**（Coding Practice，有自動測試）

You and your date are trying to get a table at a restaurant. The parameter `you` is the stylishness of your clothes, in the range 0..10, and `date` is the stylishness of your date's clothes. The result getting the table is encoded as an int value with 0=no, 1=maybe, 2=yes. If either of you is very stylish, 8 or more, then the result is `2` (yes). With the exception that if either of you has style of 2 or less, then the result is `0` (no). Otherwise the result is `1` (maybe).

+----------------------------------------------------+-----------------+
 Example Input                                       Expected Output |
+====================================================+=================+
      `dateFashion(5, 10)`                             `2`       |
+----------------------------------------------------+-----------------+
      `dateFashion(8, 2)`                              `0`       |
+----------------------------------------------------+-----------------+
      `dateFashion(5, 5)`                              `1`       |
+----------------------------------------------------+-----------------+
```java
public class DateStylishness
{
   public static int dateFashion(int you, int date)
   {
       // ADD CODE HERE //
   }

   public static void main(String[] args)
   {
      System.out.println(dateFashion(5, 10));
      System.out.println(dateFashion(8, 2));
      System.out.println(dateFashion(5, 5));
  }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.Test;
import java.io.IOException;
import java.util.Arrays;

public class RunestoneTests extends CodeTestHelper {
    public RunestoneTests() {
        super();
    }

    @Test
    public void testBoundarySum() throws IOException {
         String output = getMethodOutput("main");
         String expect = "2, 0, 1";
        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);

    }

 }
```

</details>

**▶ ActiveCode `most-common-practice-frontback-written`**（Coding Practice，有自動測試）

Create the method `front_back(str, start, end)` that takes three strings and returns
a string based on the following conditions.

* If `str` contains `start` at the beginning and `end` at the end then return  `"s_e"`.
* If `str` contains `start` at the beginning of the string return `"s"`.
* if `str` contains `end` at the end of the string return `"e"`.
* Otherwise return `"n"`.

+----------------------------------------------------+-----------------+
 Example Input                                       Expected Output |
+====================================================+=================+
 `front_back("Open at noon", "Open", "noon")`      `"s_e"`       |
+----------------------------------------------------+-----------------+
 `front_back("Opening time", "Open", "noon")`      `"s"`         |
+----------------------------------------------------+-----------------+
 `front_back("Afternoon", "Open", "noon")`         `"e"`         |
+----------------------------------------------------+-----------------+
 `front_back("Closed", "Open", "noon")`            `"n"`         |
+----------------------------------------------------+-----------------+
 `front_back("It is noon now", "open", "noon")`    `"n"`         |
+----------------------------------------------------+-----------------+
```java
public class FrontBack
{
   public static String front_back(String str, String start, String end)
   {
       // ADD CODE HERE //
   }

   public static void main(String[] args)
   {
      String str1 = "Opening time";
      String start1 = "Open";
      String end1 = "noon";
      System.out.println(front_back(str1, start1, end1));

      String str2 = "Afternoon";
      String start2 = "Open";
      String end2 = "noon";
      System.out.println(front_back(str2, start2, end2));

      String str3 = "Open at noon";
      String start3 = "Open";
      String end3 = "noon";
      System.out.println(front_back(str3, start3, end3));
  }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.Test;
import java.io.IOException;
import java.util.Arrays;

public class RunestoneTests extends CodeTestHelper {
    public RunestoneTests() {
        super();
    }

    @Test
    public void testBoundarySum() throws IOException {
         String output = getMethodOutput("main");
         String expect = "s\ne\ns_e\n";
        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);
   }
}
```

</details>

---

<!-- source: Unit3-If-Statements/topic-3-13-experiment-practice.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-13-experiment-practice.html)

## Practice Problems

---

<!-- source: Unit3-If-Statements/topic-3-13-experiment-pretest.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-13-experiment-pretest.html)

## Pretest

**▶ ActiveCode `most-common-pretest-clean`**（課文內練習，有自動測試）

You and your roommate are deciding whether to clean the apartment. The parameter `yourMessiness` represents how messy your side of the apartment is, and `roommateMessiness` represents how messy your roommate's side is, both in the range from 0 to 20. The result is an `int` value indicating whether it's time to clean. Return:
 * If either messiness is 5 or less (i.e., it's still relatively clean), return 0 (no need to clean);
 * With the exception that if either messiness is 18 or more (i.e. the apartment is very messy), return 2 (definitely needs to clean);
 * Otherwise, return 1 (maybe).

+----------------------------------------------------+-----------------+
 Example Input                                       Expected Output |
+====================================================+=================+
 `shouldClean(4, 3)`                               `0`           |
+----------------------------------------------------+-----------------+
 `shouldClean(4, 18)`                              `2`           |
+----------------------------------------------------+-----------------+
 `shouldClean(6, 15)`                              `1`           |
+----------------------------------------------------+-----------------+
```java
public class CleaningDecision
{
    public static int shouldClean(int yourMessiness, int roommateMessiness)
    {
        // Your Code Here //
    }

    public static void main(String[] args)
    {
        System.out.println(shouldClean(4, 3)); // Output: 0

        System.out.println(shouldClean(4, 18));  // Output: 2

        System.out.println(shouldClean(6, 15)); // Output: 1

    }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.Test;
import java.io.IOException;
import java.util.Arrays;

public class RunestoneTests extends CodeTestHelper {
    public RunestoneTests() {
        super();
    }

    @Test
    public void testValue1() throws IOException {
        CleaningDecision c = new CleaningDecision();
        assertTrue(getResults(0, c.shouldClean(4, 3), "shouldClean(4, 3)"));
    }

    @Test
    public void testValue2() throws IOException {
        CleaningDecision c = new CleaningDecision();
        assertTrue(getResults(2, c.shouldClean(4, 18), "shouldClean(4, 18)"));
    }

    @Test
    public void testValue3() throws IOException {
        CleaningDecision c = new CleaningDecision();
        assertTrue(getResults(1, c.shouldClean(6, 15), "shouldClean(6, 15)"));
    }

    @Test
    public void testValue4() throws IOException {
        CleaningDecision c = new CleaningDecision();
        assertTrue(getResults(1, c.shouldClean(10, 15), "Hidden test"));
    }

    @Test
    public void testValue5() throws IOException {
        CleaningDecision c = new CleaningDecision();
        assertTrue(getResults(2, c.shouldClean(18, 3), "Hidden test"));
    }
}
```

</details>

---

<!-- source: Unit3-If-Statements/topic-3-13-more-practice-coding.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-13-more-practice-coding.html)

## FRQ Style Coding Practice

In the following exercises which are similar to the Free Response Questions (FRQs) in the AP exam, you will write code inside a method with parameters and return values. Make sure that you use the parameter variables given in the method header and return a value.

```java
public static return-type method-name(param-type param-var1, param-type param-var2, ...)
{
    // ADD CODE HERE using the param-variables //
    return result;
}
```

**▶ ActiveCode `front_back_written`**（Coding Practice，有自動測試）

Create the method `front_back(str, start, end)` that takes three strings and returns
a string based on the following conditions.

* If `str` contains `start` at the beginning and `end` at the end then return  `"s_e"`.
* If `str` contains `start` at the beginning of the string return `"s"`.
* if `str` contains `end` at the end of the string return `"e"`.
* Otherwise return `"n"`.

+----------------------------------------------------+-----------------+
 Example Input                                       Expected Output |
+====================================================+=================+
 `front_back("Open at noon", "Open", "noon")`      `"s_e"`       |
+----------------------------------------------------+-----------------+
 `front_back("Opening time", "Open", "noon")`      `"s"`         |
+----------------------------------------------------+-----------------+
 `front_back("Afternoon", "Open", "noon")`         `"e"`         |
+----------------------------------------------------+-----------------+
 `front_back("Closed", "Open", "noon")`            `"n"`         |
+----------------------------------------------------+-----------------+
 `front_back("It is noon now", "open", "noon")`    `"n"`         |
+----------------------------------------------------+-----------------+
```java
public class FrontBack
{
   public static String front_back(String str, String start, String end)
   {
       // ADD CODE HERE //
   }

   public static void main(String[] args)
   {
      String str1 = "Opening time";
      String start1 = "Open";
      String end1 = "noon";
      System.out.println(front_back(str1, start1, end1));

      String str2 = "Afternoon";
      String start2 = "Open";
      String end2 = "noon";
      System.out.println(front_back(str2, start2, end2));

      String str3 = "Open at noon";
      String start3 = "Open";
      String end3 = "noon";
      System.out.println(front_back(str3, start3, end3));
  }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.Test;
import java.io.IOException;
import java.util.Arrays;

public class RunestoneTests extends CodeTestHelper {
    public RunestoneTests() {
        super();
    }

    @Test
    public void testBoundarySum() throws IOException {
         String output = getMethodOutput("main");
         String expect = "s\ne\ns_e\n";
        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);
   }
}
```

</details>

**▶ ActiveCode `squirrelPlay_written`**（Coding Practice，有自動測試）

The squirrels in Palo Alto spend most of the day playing. In particular, they play if the temperature is between 60 and 90 (inclusive). Unless it is summer, then the upper limit is 100 instead of 90. Given an `int temperature` and a `boolean isSummer`, return `true` if the squirrels play and `false` otherwise.

+----------------------------------------------------+-----------------+
 Example Input                                       Expected Output |
+====================================================+=================+
  `squirrelPlay(70, false)`                        `true`        |
+----------------------------------------------------+-----------------+
  `squirrelPlay(95, false)`                        `false`       |
+----------------------------------------------------+-----------------+
  `squirrelPlay(95, true)`                         `true`        |
+----------------------------------------------------+-----------------+
```java
public class SquirrelParty
{
   public static boolean squirrelPlay(int temp, boolean isSummer)
   {
       // ADD CODE HERE //
   }

   public static void main(String[] args)
   {
      System.out.println(squirrelPlay(70, false));
      System.out.println(squirrelPlay(95, false));
      System.out.println(squirrelPlay(95, true));
  }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.Test;
import java.io.IOException;
import java.util.Arrays;

public class RunestoneTests extends CodeTestHelper {
    public RunestoneTests() {
        super();
    }

    @Test
    public void testBoundarySum() throws IOException {
         String output = getMethodOutput("main");
         String expect = "true, false, true";
        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);

    }

 }
```

</details>

**▶ ActiveCode `alarmClock_written`**（Coding Practice，有自動測試）

Given a `day` of the week encoded as 0=Sun, 1=Mon, 2=Tue, ...6=Sat, and a `boolean` indicating if we are on `vacation`, return a string of the form `"7:00"` indicating when the alarm clock should ring. Weekdays, the alarm should be `"7:00"` and on the weekend it should be `"10:00"`. Unless we are on vacation -- then on weekdays it should be `"10:00"` and weekends it should be `"off"`.

+----------------------------------------------------+-----------------+
 Example Input                                       Expected Output |
+====================================================+=================+
      `alarmClock(1, false)`                       `7:00`        |
+----------------------------------------------------+-----------------+
      `alarmClock(5, false)`                       `7:00`        |
+----------------------------------------------------+-----------------+
      `alarmClock(0, false)`                       `10:00`       |
+----------------------------------------------------+-----------------+
```java
public class VacayAlarmClock
{
   public static String alarmClock(int day, boolean vacation)
   {
           // ADD CODE HERE //
   }

   public static void main(String[] args)
   {
      System.out.println(alarmClock(1, false));
      System.out.println(alarmClock(5, false));
      System.out.println(alarmClock(0, false));
  }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.Test;
import java.io.IOException;
import java.util.Arrays;

public class RunestoneTests extends CodeTestHelper {
    public RunestoneTests() {
        super();
    }

    @Test
    public void testBoundarySum() throws IOException {
         String output = getMethodOutput("main");
         String expect = "7:00, 7:00, 10:00";
        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);

    }

 }
```

</details>

**▶ ActiveCode `dateFashion_written`**（Coding Practice，有自動測試）

You and your date are trying to get a table at a restaurant. The parameter `you` is the stylishness of your clothes, in the range 0..10, and `date` is the stylishness of your date's clothes. The result getting the table is encoded as an int value with 0=no, 1=maybe, 2=yes. If either of you is very stylish, 8 or more, then the result is `2` (yes). With the exception that if either of you has style of 2 or less, then the result is `0` (no). Otherwise the result is `1` (maybe).

+----------------------------------------------------+-----------------+
 Example Input                                       Expected Output |
+====================================================+=================+
      `dateFashion(5, 10)`                             `2`       |
+----------------------------------------------------+-----------------+
      `dateFashion(8, 2)`                              `0`       |
+----------------------------------------------------+-----------------+
      `dateFashion(5, 5)`                              `1`       |
+----------------------------------------------------+-----------------+
```java
public class DateStylishness
{
   public static int dateFashion(int you, int date)
   {
       // ADD CODE HERE //
   }

   public static void main(String[] args)
   {
      System.out.println(dateFashion(5, 10));
      System.out.println(dateFashion(8, 2));
      System.out.println(dateFashion(5, 5));
  }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.Test;
import java.io.IOException;
import java.util.Arrays;

public class RunestoneTests extends CodeTestHelper {
    public RunestoneTests() {
        super();
    }

    @Test
    public void testBoundarySum() throws IOException {
         String output = getMethodOutput("main");
         String expect = "2, 0, 1";
        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);

    }

 }
```

</details>

---

<!-- source: Unit3-If-Statements/topic-3-13-problem-intro.rst -->
[原網頁](https://runestone.academy/ns/books/published/csjava/Unit3-If-Statements/topic-3-13-problem-intro.html)

## Introduction to Problem Types

Please read the following, watch the videos, and try to solve the problems.

### Solving Mixed-up Code Problems

If you see a problem like the one below you will need to put the mixed-up
code in the correct order on the right side. You may need to indent the blocks as well.  There may also be extra blocks that are not
needed in a correct solution that you can leave on the left side. Click the "Check" button
to check your solution.

See the video below for an example.

▶ 影片：https://www.youtube.com/watch?v=0x4yWQ9ZJAg

Try to solve the following mixed-up code problem.  This problem doesn't require any indentation.

**🧩 Mixed Up（Parsons）`intro-simple-parsons-no-indent-java`**

Drag the blocks from the left and put them in the correct order on the right. The text in each block
defines the order.

正確順序（標 ✗ 的是干擾方塊）：
```java
First block
Second block
Third block
```

Try to solve the following mixed-up code problem. This problem requires indentation.

**🧩 Mixed Up（Parsons）`intro-simple-parsons-indent-java`**

Drag the blocks from the left and put them in the correct order on the right with the correct indentation.
The text in each block defines the order and indentation.

正確順序（標 ✗ 的是干擾方塊）：
```java
First block
Second block
    Third block that needs to be indented
```

Try to solve the following mixed-up code problem. This problem requires indentation and has extra blocks that are not needed in a correct solution.

**🧩 Mixed Up（Parsons）`intro-simple-parsons-indent-with-dist-java`**

Drag the blocks from the left and put them in the correct order on the right with the correct indentation.
There is an extra block that is not needed in the correct solution.

正確順序（標 ✗ 的是干擾方塊）：
```java
First block
Second block
// ✗ 干擾方塊：Extra block that is not needed
    Third block that needs to be indented
```

The mixed-up code problems have a "Help me" button at the bottom of the
problem. Once you have checked at least three incorrect solutions you can
click the button for help.  It will remove an incorrect code block, if you used
one in your solution, or combine two blocks into one if there are more
than three blocks left.

See the video below for an example.

▶ 影片：https://www.youtube.com/watch?v=jkKp9V_Z22E

### Solving Write Code Problems

If you see a problem like the one below, you will need to write code.  The problem
will have unit tests that you can run to check that your code is working
correctly.  Click on the "Run" button to compile and run your code.  Look after
the code area for compiler errors and/or unit test results.

See the video below for an example.

▶ 影片：https://www.youtube.com/watch?v=tQZrw8yUiSs

Finish writing the code for the following problem.

**▶ ActiveCode `intro-sample-write-code-double-csjava-intro`**（課文內練習，有自動測試）

Write a function that takes a number `num` and returns the number times 2. For example, `doubleNum(2)` should return 4 and
`doubleNum(-1)` should return -2.  Look below the code to check for any compiler errors or the results from the test cases.  Be sure to `return` the result.
```java
public class Main {

    // Function to double a number
    public static int doubleNum(int num) {
        // ADD CODE HERE //

    }

    public static void main(String[] args)
    {
        System.out.println(doubleNum(3));
        System.out.println(doubleNum(-4));
        System.out.println(doubleNum(0));
    }
}
```

<details><summary>自動測試</summary>

```java
import static org.junit.Assert.*;
import org.junit.Test;
import java.io.IOException;
import java.util.Arrays;

public class RunestoneTests extends CodeTestHelper {
    public RunestoneTests() {
        super();
    }

    @Test
    public void testBoundarySum() throws IOException {
            String output = getMethodOutput("main");
            String expect = "6, -8, 0";
        boolean passed = getResults(expect, output, "Expected output from main");
        assertTrue(passed);

    }
}
```

</details>

### Solving Write Code Problems with Pop-Up Mixed-up Code Puzzles to Help

If you see a problem like the one below, you will need to write code. You can go to the **toggle bar** above the problem description to open a mixed-up puzzle that will help you write the code.
The mixed-up puzzle will have blocks of code that you can drag and drop to create a solution. You can also use the "Help me" button to get additional assistance within the puzzle if needed.

▶ 影片：https://www.youtube.com/watch?v=MsGDozb0jsk

> （隨機抽題 `intro-sample-toggle-java`：intro-sample-write-code-triple-csjava, intro-sample-puzzle-triple-csjava）

## What to do next
