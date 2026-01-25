# The Programmer's Path

Learn JavaScript

Build · Break · Master

# Beginner Level – Volume I


Start your journey into real-world programming. This beginner-focused Volume I doesn’t just teach syntax. It teaches you how to think like a developer. Write code, break it, fix it, and understand why it works.


**Installing Visual Studio Code and Node.js**
========================================================

This chapter walks you step by step through installing Visual Studio Code (VS Code) and Node.js on the three most common operating systems. It’s written for beginners, follow the steps in order, and you’ll be ready to start coding.

The code editor, Node.js, and other tools set up on your computer to help you write code are collectively referred to as your development environment. You may skip this chapter if you already have a code editor (such as VS Code, Sublime Text, or Atom) and [Node.js](http://node.js) v22.x.x installed.

What You’ll Install

    • Visual Studio Code (VS Code) – a free, lightweight code editor

    • Node.js – is a free, open-source, cross-platform JavaScript runtime environment that lets developers create servers, web apps, command line tools and scripts.

Official sites:

    • VS Code: [https://code.visualstudio.com](https://code.visualstudio.com) 

    • Node.js: [https://nodejs.org/en](https://nodejs.org/en) 

**Installing Visual Studio Code**
---------------------------------

### **Windows**

Open your browser and go to:

[https://code.visualstudio.com](https://code.visualstudio.com) 

    1. Click Download for Windows.

    2. Run the downloaded file (VSCodeUserSetup-x64.exe).

    3. In the installer:

        ◦ Accept the license agreement

        ◦ Keep default options

        ◦ Check:

            ▪ “Add to PATH”

            ▪ “Open with Code” (optional but useful)

    4. Click Install, then Finish.  VS Code is now installed.

5\. Open VS Code from the Start Menu.

### **macOS**

Open your browser and go to:

[https://code.visualstudio.com](https://code.visualstudio.com) 

    1. Click Download for macOS.

    2. Open the downloaded .zip file.

    3. Drag Visual Studio Code.app into the Applications folder.

    4. Open Applications ➜ Visual Studio Code.

    5. If macOS warns about security, click Open.

VS Code is now installed.

### **Ubuntu Linux**

    1. Open your browser and go to:

[https://code.visualstudio.com](https://code.visualstudio.com) 

    2. Set your web browser to download to your download folder.

    3. Click Download for Linux ➜  .deb. 

    4. Open the Terminal and Install VS Code (Ubuntu)

        1. Open the Terminal

            1. Click the Show Applications button (usually at the bottom-left).

            2. Type Terminal.

            3. Click Terminal to open it.

            4. A window with text will appear. This is called the Terminal.

        2. Go to the Downloads Folder

            1. When you downloaded VS Code, it was saved in your Downloads folder.

            2. Click inside the Terminal window.

            3. Type this exactly cd Downloads as in the screenshot below and Press Enter. on your keyboard

**Install Visual Studio Code**

    1. Now type this command sudo apt install ./code\_\*.deb as seen in the screen below and Press Enter on your keyboard

    2. You may be asked for your password.

        ◦ When typing the password, nothing will appear on the screen (this is normal).

        ◦ Type your password and press Enter.

What this command does

    • sudo  - allows a user to temporarily run commands with administrator (root) privileges, such as installing software

    • apt install -  installs a program or software

    • code\_\*.deb - the VS Code installer file you downloaded

If you see the question :

Do you want to continue? \[Y/n\]

    • Type Y and press Enter.

    • Once it finishes:

    • VS Code is installed

Open the Application from the Applications Menu

    1. Click Show Applications (the grid of dots, usually at the bottom-left of the screen).

    2. A list of programs will appear.

    3. Look for the application you just installed (for example, Visual Studio Code).

    4. Click its name or icon to open it.

**Installing** [**Node.js**](http://node.js)
--------------------------------------------

### **Windows**

**Install via the official Node.js installer**

1.  Go to the Node.js downloads page.
    
2.  Download the **LTS** Windows installer (.msi).
    
3.  Run the installer:
    
    *   Keep the default options
        
    *   Make sure **npm** is included (it is by default)
        
4.  Open **PowerShell** or **Command Prompt** and verify:
    

node -v

npm -v

### **macOS**

**Install via the official Node.js installer**

1.  Go to the Node.js downloads page.
    
2.  Download the **LTS** macOS installer (.pkg).
    
3.  Run the installer and accept the defaults.
    
4.  Quit and reopen Terminal (sometimes needed so your PATH updates), then verify:
    

node -v

npm -v

### **Ubuntu Linux**

**Install via Ubuntu’s default apt**

1.  Update package lists:
    

sudo apt update

1.  Install Node.js and npm:
    

sudo apt install -y nodejs npm

1.  Verify:
    

node -v

npm -v

**Hello World ! - Test Your Setup**
-----------------------------------

    1. Launch Visual Studio Code from your computer

        1. Create a folder for your project

        ◦ Click File ➜ Open Folder…

        ◦ Create/select a folder like:

            ▪ learn-js

        ◦ Click Select Folder / Open

        ◦ This makes VS Code treat it as a project workspace.

    2. Create the file hello-world.js

        ◦ In the left sidebar (Explorer), click New File (paper icon) or right-click inside the folder ➜ New File

        ◦ Type the filename:

            ▪ hello-world.js

        3. Write the code

        ◦ Click inside the editor and type:

        ◦ console.log("Hello, World!")

        ◦ Then save:

            ▪ File ➜ Save or press:

                • Windows/Linux: Ctrl + S

                • macOS: Cmd + S

### **Run using the VS Code Terminal**

**Steps**

1.  Open your  hello-world.js file in VS Code.
    
2.  Open the terminal:
    
    *   **Windows/Linux:** \`Ctrl + \`\`
        
    *   **macOS:** \`Cmd + \`\`
        
3.  Make sure you’re in the file’s directory.
    
4.  Type the command below in the terminal:
    

node [hello-world.js](http://hello-world.js)

OrWithout the .js filename extension

node [hello-world](http://hello-world.js)

5 .  Press Enter

### **Run with the VS Code Debugger**

**Steps**

1.  Open the hello-world.js file.
    
2.  Click **Run Without Debugging** (top menu bar) or **Ctrl + F5.**
    
3.  Choose **Node.js**.
    

If you see "Hello, World!" printed on the vs code terminal, it means your first program worked.

This small success is an important first step in learning how to program in JavaScript.

**What does** "**Hello, World!**"**; mean in programming?**

In programming, "Hello, World!" is a traditional first example used when learning a new programming language.

It is usually the simplest program possible, designed to do just one thing:

display a message on the screen or terminal.

When beginners see "Hello, World!" appear as output, it confirms three important things:

    1. The programming language is installed correctly

    2. The code was written correctly

    3. The program ran successfully

Because it is simple and familiar, "Hello, World!" helps new learners focus on how programs work, without being distracted by complex logic.

**Why do programmers use it?**

Programmers use "Hello, World!" because it:

    • Is easy to understand

    • Requires very little code

    • Provides immediate feedback

    • Builds confidence for beginners

Once this first program works, learners can move on to more advanced concepts knowing their setup is correct.

Before proceeding, please ensure that you have completed the following steps:

*   You have installed **Node.js** and **Visual Studio Code (VS Code)**.
    

*   Your hello\_world.js script runs successfully without any errors
    
*   You can launch VS Code, create a new folder, and create a JavaScript file with the correct .js extension
    
*   You are able to run JavaScript code using **any of the two methods**
    
*   All JavaScript source code files are named using the .js file extension
    
*   You may henceforth copy and paste, or manually type, the source code into a file and execute the file to observe the output.
    
*   Make it a consistent practice to write the code from this book examples directly into the file, run it, and review the results. Regular practice is essential for building proficiency and achieving mastery.
    

**Troubleshooting**
-------------------

When a programmer encounters an error, the most important thing to remember is that **you are not alone**. Programming has been around for many years, and **most errors have already been encountered and solved by other programmers**. Troubleshooting is a skill used by **both beginners and experienced programmers**.

**1\. Stack Overflow**

**Stack Overflow** is one of the most popular places where programmers ask and answer questions.

*   Search your error message exactly as it appears
    
*   Read answers written by experienced programmers
    
*   Try the suggested solutions step by step
    

Many JavaScript errors already have **multiple solutions** on Stack Overflow.

**2\. Google Search**

Using **Google** is often the fastest way to understand an error.

*   Copy and paste the error message
    
*   Add words like _JavaScript_ or _beginner_
    
*   Read blog posts, documentation, and tutorials
    

 Often, the first few results already explain the issue clearly.

**3\. ChatGPT**

**ChatGPT** can help explain errors in simple terms.

*   Paste your code and error message
    
*   Ask for a beginner-friendly explanation
    
*   Try the suggested fixes and test them yourself
    

ChatGPT is especially helpful when you don’t understand the error message.

**How to Use These Sources Effectively**

Troubleshooting usually involves:

1.  **Finding the error** using Stack Overflow, Google, or ChatGPT
    
2.  **Reading the explanations**
    
3.  **Trying out the solutions**
    
4.  **Testing your code again**
    

**Sometimes the first solution won’t work and that’s okay. Try another one.**

**Troubleshooting Is for Everyone**

Troubleshooting is not just for beginners. Even **experienced programmers troubleshoot every day**.

No matter your skill level:

*   Errors will happen
    
*   Debugging is normal
    
*   Learning how to fix issues makes you a better programmer
    

**When** "**Hello, World!**" **Doesn’t Work**

If your simple **Hello, World** program does not work, the problem may be:

*   Incorrect Node.js installation or setup
    
*   Typographical errors (typos)
    
*   Missing parentheses or quotation marks
    
*   Incorrect indentation
    
*   Case-sensitive mistakes (Console.Log("Hello, World") instead of console.log("Hello, World"))
    
*   Running the file in the wrong environment
    

**Example:**

Console.Log("Hello, World")

**Fix:**

console.log("Hello, world")

JavaScript is **case-sensitive**, so small mistakes matter.

**Why Troubleshooting Is Important**

It is very important to:

*   **Troubleshoot and fix errors before moving forward**
    
*   Make sure your setup works correctly
    
*   Understand why something failed
    

Skipping errors can cause **bigger problems later** and make learning more confusing.

**Final Thought**

Troubleshooting is not a sign of failure. It is a sign that you are **actively learning and improving**.

Every programmer beginner or expert learns by:

*   Making mistakes
    
*   Researching solutions
    
*   Testing fixes
    
*   Growing through experience
    

**Embracing Unfamiliar Terms on Your Programming Journey**
----------------------------------------------------------

When learning a new programming language, it’s normal to encounter unfamiliar keywords or terms used in explanations that don’t immediately make sense. Often, programming concepts depend on other ideas that are introduced later, which can make early chapters feel confusing or overwhelming.

The key is to keep going. If a word or keyword doesn’t make sense at the moment, do a quick search to understand its basic meaning, then continue learning. As you progress, those same terms will be explained in more detail, and their purpose will become clearer through repeated use and examples.

For instance, words like _import_, _function_, or _variable_ may seem meaningless if you’ve never programmed before. However, by briefly looking them up and continuing forward, you’ll eventually encounter full explanations that tie everything together. This cycle, confusion, curiosity, clarification, is a natural part of learning any programming language. With time and experience, what once felt unfamiliar will become second nature.



------------------

Where to Buy the Book


1. [Amazon](https://www.amazon.co.uk/s?k=d.k+julius&crid=3T6JCHHTI0QZV&sprefix=%2Caps%2C412&ref=nb_sb_ss_recent_2_0_recent)
2. [Barnes & Noble](https://www.barnesandnoble.com/w/the-programmers-path-dk-julius/1149224291?ean=2940183281262)
3. [Apple Books](https://books.apple.com)
4. [Google Play Books](https://play.google.com/store/search?q=D.K%20Julius&c=books)
5. [Kobo](https://www.kobo.com/gb/en/ebook/the-programmer-s-path-learn-python?sId=fb166971-6564-4b8c-8282-a2913c7c5c40&ssId=xbsTUAswPcvIMIY6-qyUd&cPos=1)


![Book Cover](./assets/learn_js_cover.png)

---

About the Book

 This book explores **JavaScript Programming** and is designed for **beginners**.
 It focuses on:

*   Setting up development environment
*   JavaScript Syntax Fundamentals
*   Variables
*   Primitive Data Types
*   Numbers & Maths
*   Conditional Statements & Loops
*   Functions

This repository source code is intended to **complement the book**, not replace it.


About This Repository

This repository contains **source code, examples, and supporting materials** referenced throughout the book.

What you'll find here:

*  Chapter-based folders that mirror the book structure
*  Runnable examples and experiments
*  Supplementary notes, fixes, and updates
*  References and external resources

Each folder or file is labeled to match the corresponding chapter or section in the book.


Getting Started (for Code)

```bash
# Clone the repository
git clone https://github.com/coderealm/learn_js_beginner_level.git

# Navigate into the project
cd your-repo
```

Additional setup instructions may be found in chapter-specific folders.


How the Code Maps to the Book

| Book Chapter | Folder |
|--------------|---------------|
| Chapter 1    | `1_introduction` |
| Chapter 2    | `2_programming_syntax_fundamentals` |
| Chapter 3    | `3_naming_conventions` |
| Chapter 4    | `4_variables` |
| Chapter 5    | `5_primitive_data_types` |
| Chapter 6    | `6_numbers_and_maths` |
| Chapter 7    | `7_conditional_statements_and_loops` |
| Chapter 8    | `8_functions` |

 If code changes or improvements occur after publication, they will be documented here.

---
**Chapter 4: Variables**
========================

**1\. What Is a Variable?**
---------------------------

A **variable** in JavaScript is a container used to **store data values**. You can think of a variable as a **labeled box** that holds information. The label is the variable’s name, and the information inside is the value. 

In JavaScript, creating a variable requires using a keyword such as let, const, or var, not a data type. Unlike some other programming languages, JavaScript is **dynamically typed**, which means you do not declare the data type of a variable explicitly. Instead, the variable’s type is determined automatically based on the value assigned to it.

This flexible approach allows JavaScript to adapt easily to different kinds of data, but it also means developers must be mindful of how values change throughout a program. A variable can hold a number, a string, an object, or even a function, and its type can change over time.

Use let and const in modern JavaScript; var is kept mainly for legacy code and generally avoided in modern JavaScript.

The basic syntax for creating (declaring) a variable in JavaScript is:

let variableName = value;

or

const variableName = value;

You **do not specify a data type** when creating a variable.

**Creating Variables**

For example, if you want to store a user’s age, you can use a variable:

```
// filename: 27.[example.js](http://example-1.js)

let age = 20;

console.log(age);

```

Here:

*   age is the **variable name**
    
*   20 is the **value**
    
*   \= is the **assignment operator**
    

The assignment operator (=) is used to assign a value to a variable. It updates or sets the value of a variable.

JavaScript also provides **compound assignment operators** that combine an operation with assignment:

```

// filename: 28.[example.js](http://example-1.js)

let x = 10;

console.log(x -= 2);  // same as x = x - 2

console.log(x += 5);  // same as x = x + 5

console.log(x \*= 3);  // same as x = x \* 3

console.log(x /= 4);  // same as x = x / 4

```

**Output:**

```

8

13

39

9.75

```

**Explanation:**

*   x starts at 10.
    
*   x -= 2 ➝ x = 10 - 2 = 8 ➝ logs 8
    
*   x += 5 ➝ x = 8 + 5 = 13 ➝ logs 13
    
*   x \*= 3 ➝ x = 13 × 3 = 39 ➝ logs 39
    
*   x /= 4 ➝ x = 39 ÷ 4 = 9.75 ➝ logs 9.75
    

In JavaScript, a variable can be declared without assigning a value. When this happens, JavaScript automatically gives the variable a default value of undefined.

**Example:**

```
// filename: 29.[example.js](http://example-1.js)

let result;

console.log(result); // undefined
```
**Output:**

```
undefined
```

**Explanation:**

The variable result is declared with let but not assigned any value.

In JavaScript, an uninitialized variable has the value undefined, so console.log(result) prints undefined.

undefined indicates that a variable **exists** but has **not been assigned a value**. This behavior is part of JavaScript’s dynamic nature and allows variables to be declared first and assigned values later as the program runs.

**2\. Why Do We Need Variables?**
---------------------------------

Variables allow us to:

*   Store data
    
*   Reuse data
    
*   Change data later
    
*   Make programs dynamic and flexible
    

Without variables, programs would be static and repetitive.

**Example:  Without variables**

```
// filename: 30.example.js

console.log(10 + 10);

console.log(10 + 10);
```

**Output:**

```
20

20
```

**Example: With variables**

```
// filename: 31.example.js

let number = 10;

console.log(number + number);
```

**Output:**

```
20

20
```

If the value changes, we only update it in one place.

**3\. Declaring Variables in JavaScript**
-----------------------------------------

JavaScript provides **three keywords** to declare variables:

1.  var (old way)
    
2.  let (modern and recommended)
    
3.  const (for constant values)
    

**4\. Using var**
-----------------

4.1 What is var?

var is the **oldest** way to declare variables in JavaScript. It was used before modern JavaScript (ES6).

Some Integrated Development Environments (IDE) or code editors, example **Visual Studio Code**, may flag var as deprecated or discouraged because modern JavaScript prefers let and const for clearer scope and safer variable handling.

**Example:**

```
// filename: 32.example.js

var name = "John";

console.log(name);
```

**Output:**

```
John
```

**Explanation:**

The variable name is assigned the string "John", and console.log(name) prints its value to the console.

**4.2 Problems with var**

*   Can be redeclared
    
*   Has function scope instead of block scope
    
*   Can cause unexpected bugs
    

**Example:**

```
// filename: 33.example.js

var x = 10;

var x = 20; // No error

console.log(x); // 20
```

**Output:**

```
20
```

**Explanation:**

In JavaScript, var allows **redeclaring the same variable in the same scope** without throwing an error.

The second declaration var x = 20 overwrites the previous value of x, so when console.log(x) runs, it prints 20.

Because of these issues, **var is not recommended**.

**5\. Using let**
-----------------

**5.1 What is let?**

let is the **modern way** to declare variables. It was introduced in ES6 (2015).

**Example:**

```
// filename: 34.example.js

let city = "London";

console.log(city);
```

**Output:**

```
London
```

**Explanation:**

The variable city is declared using let and assigned the string "London".

console.log(city) prints the value of the variable to the console.

**5.2 Reassigning Values**

With let, you can **change** the value later:

**Example:**

```
// filename: 35.example.js

let score = 50;

score = 80;

console.log(score);
```

**Output:**

```
80
```

**Explanation:**

The variable score is declared with let, which allows its value to be reassigned.

After setting score to 80, console.log(score) prints the updated value 80.

**5.3 Block Scope**

Variables declared with let exist **only inside the block {}** where they are created.

**Example:**

```
// filename: 36.example.js

{

  let message = "Hello";

  console.log(message); // Works

}

console.log(message); // Error
```

**Output:**

```
Hello

ReferenceError: message is not defined
```

**Explanation:**

*   The variable message is declared with let inside a block { ... }, so it has **block scope**.
    
*   console.log(message) inside the block works and prints "Hello".
    
*   Outside the block, message no longer exists, so attempting to access it causes a ReferenceError.
    

This makes code safer and easier to manage.

**6\. Using const**
-------------------

**6.1 What is const?**

const is used to declare **constant values**—values that **cannot be reassigned**.

**Example:**

```
// filename: 37.example.js

const pi = 3.14;

console.log(pi);
```

**Output:**

```
3.14
```

**Explanation:**

The variable pi is declared using const and assigned the value 3.14.

Since const variables cannot be reassigned, the value remains unchanged, and console.log(pi) prints 3.14.

**6.2 Cannot Reassign**

```
// filename: 38.example.js

const country = "India";

country = "USA"; // Error

console.log(country);
```

**Output:**

```
TypeError: Assignment to constant variable.
```

**Explanation:**

The variable country is declared using const, which means its value **cannot be reassigned**.

The line country = "USA" attempts to change the value, causing a TypeError.

Because the error occurs before console.log(country), the console.log line is never executed.

**6.3 const with Objects and Arrays**

Even though const variables cannot be reassigned, **their contents can be changed**.

**Example: With array**

```
// filename: 39.example.js

const numbers = [1, 2, 3];

numbers.push(4);

console.log(numbers);
```

**Output:**

```
[ 1, 2, 3, 4 ]
```

**Explanation:**

The variable numbers is declared with const, which means the **reference to the array cannot change**, but the **contents of the array can be modified**.

Calling numbers.push(4) adds 4 to the array, so console.log(numbers) prints \[1, 2, 3, 4\].

**Example: With object**

```
// filename: 40.example.js

const user = { name: "Alice", age: 25 };

user.age = 26;

console.log(user);
```

**Output:**

```
{ name: 'Alice', age: 26 }
```

**Explanation:**

The object user is declared with const, which prevents reassignment of the variable itself but **does not make the object immutable**.

Updating user.age changes a property of the object, which is allowed, so the updated object is printed.

**7\. Differences Between var, let, and const**
-----------------------------------------------

**Feature**| **var**| **let**| **const** |
|----------|----------|----------|----------|
| Scope    | Function| Block | Block |
| Redeclare  | Yes | No | No |
| Reassign | Yes  | Yes | No |
| Recommended | No | Yes | Yes |


**8\. Variable Naming Rules**
-----------------------------

JavaScript variable names must follow these rules:

**8.1 Allowed**

*   Letters (a-z, A-Z)
    
*   Digits (0-9)
    
*   Underscore (\_)
    
*   Dollar sign ($)
    
```
// filename: 41.example.js

let userName;

let _count;

let $price;

console.log(userName, _count, $price);
```

**Output:**

```
undefined undefined undefined
```

**Explanation:**

All three variables (userName, _count, and $price) are declared but not assigned any values.

In JavaScript, uninitialized variables have the value undefined, so console.log prints undefined for each one.

**8.2 Not Allowed**

*   Cannot start with a number
    
*   Cannot use spaces
    
*   Cannot use reserved keywords
    

**Invalid examples:**

```
// filename: 42.example.js

let 1name;

let user name;

let let;

console.log(1name,  user name, let);
```

**Output:**

```
SyntaxError
```

**Explanation:** This code causes a syntax error because the variable names are **invalid identifiers** in JavaScript:

*   let 1name;  ➝ variable names cannot start with a number
    
*   let user name;   ➝  variable names cannot contain spaces
    
*   let let;  ➝  let is a reserved keyword and cannot be used as a variable name
    

Because of these syntax errors, the program **fails to run**, and console.log is never executed.

**9\. Best Practices for Naming Variables**
-------------------------------------------

*   Use **meaningful names**
    
*   Use **camelCase**
    
*   Avoid short, unclear names
    

**Bad:**

```
// filename: 43.example.js

let x = 10;

console.log(x);
```

**Output:**

```
10
```

**Good:**

```
// filename: 44.example.js

let totalMarks = 10;

console.log(totalMarks);
```

**Output:**
```
10
```

**10\. Declaring Multiple Variables**
-------------------------------------

You can declare multiple variables in one line:

```
// filename: 45.example.js

let a = 1, b = 2, c = 3;

console.log(a, b, c);
```

**Output:**

```
1 2 3
```

Or in separate lines, recommended for readability.

```
// filename: 46.example.js

let a = 1;

let b = 2;

let c = 3;

console.log(a, b, c);
```

**Output:**

```
1 2 3
```

**11\. Undefined Variables**
----------------------------

If a variable is declared but not assigned a value, it becomes 

```
// filename: 47.example.js

let result;

console.log(result);
```

**Output:**

```
undefined
```

**12\. JavaScript Is Case-Sensitive**
-------------------------------------

Variable names are **case-sensitive**:

```
// filename: 48.example.js

let name = "John";

let Name = "Mike";

console.log(name); // John

console.log(Name); // Mike
```

**Output:**

```
John

Mike
```

**Explanation:**

JavaScript is case-sensitive, so name and Name are treated as two different variables.

Each variable holds its own value, and console.log prints them separately

**13\. Dynamic Typing in JavaScript**

JavaScript is **dynamically typed**, meaning a variable can change its data type.

```
// filename: 49.[example.js](http://example-1.js)

let data = 10;        // Number

console.log(data);

data = "Hello";      // String

console.log(data);

data = true;         // Boolean

console.log(data);
```

**Output:**
```
10

Hello

true
```

**Explanation:**

JavaScript is **dynamically typed**, meaning a variable can hold values of different data types at different times.

The variable data is first a number (10), then reassigned to a string ("Hello"), and finally to a boolean (true), and each value is printed in order.

**14\. Real-World Example**
---------------------------

```
// filename: 50.example.js

const companyName = "Tech Corp";

let employeeName = "Sara";

let salary = 50000;

salary = 55000;

console.log("Company:", companyName);

console.log("Employee:", employeeName);

console.log("Salary:", salary);
```

**Output:**
```
Company: Tech Corp

Employee: Sara

Salary: 55000
```

**Explanation:**

*   companyName is declared with const, so its value ("Tech Corp") cannot be changed.
    
*   employeeName and salary are declared with let, which allows reassignment.
    
*   salary is updated from 50000 to 55000.
    
*   Each console.log prints a label and the current value of the variable.
    

**15\. When to Use let and const**
----------------------------------

*   Use const by default
    
*   Use let when the value needs to change
    
*   Avoid var
    

**Example:**

```
// filename: 51.example.js

const birthYear = 2000;

let currentYear = 2026;

let age = currentYear - birthYear;

console.log(age);
```

**Output:**

```
26
```

**Explanation:** The code calculates age by subtracting birthYear from currentYear.

*   birthYear = 2000
    
*   currentYear = 2026
    
*   age = 2026 - 2000 = 26
    

console.log(age) then prints the result, which is 26.
---------------------------------------

License

The **source code** in this repository is licensed under the **MIT License**

The **book content** is © 2026 **D.K. Julius**. All rights reserved.


Author

**D.K. Julius**


Support

If you find this book helpful:

*  Star this repository
*  Leave a review where you purchased the book
*  Share it with others who might benefit

Thank you for reading!
