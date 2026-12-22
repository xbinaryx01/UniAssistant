// =============================================================================
// EPU — 3rd Semester OOP Java (IOP301 / IOP302 / ISE 204)
// Extended Past Theoretical Exams, Quizzes & Practical Lab Finals (2016–2026)
// Every Java code snippet and solution compiled & verified with OpenJDK 21
// =============================================================================
window.buildExtraOopExams = function (mcq, openQ) {
  return [
    // =========================================================================
    // NEW THEORETICAL FINALS & MIDTERMS (CHRONOLOGICAL, NEWEST FIRST)
    // =========================================================================

    // 2025–2026 Final Theoretical — 1st Attempt (IOP301, 22/12/2025) — 25 Qs
    {
      id: 'iop-2025-2026-final-1st-theory',
      year: '2025–2026',
      title: '2025–2026 Final Theoretical — 1st Attempt (IOP301)',
      track: 'Theoretical',
      category: 'Final',
      badge: 'Final',
      date: '22/12/2025',
      code: 'IOP301',
      lecturer: 'Dr. Dana Farhad Doghramachi',
      questions: [
        mcq('Q1: Multiple Choice (20 Marks)', '1) Which file type is generated after Java compilation?', ['A. .exe', 'B. .class', 'C. .java', 'D. .bin'], 1, 'javac compiles .java source files into .class bytecode files.'),
        mcq('Q1: Multiple Choice (20 Marks)', '2) Which statement is used for decision-making?', ['A. Loop', 'B. switch-case only', 'C. if', 'D. return'], 2, 'The if statement performs conditional decision-making.'),
        mcq('Q1: Multiple Choice (20 Marks)', '3) Correct syntax of a for loop:', ['A. for (init; condition; update)', 'B. for (condition; update; init)', 'C. for {init, condition, update}', 'D. for (update; init; condition)'], 0, 'A Java for header follows for (initialization; condition; update).'),
        mcq('Q1: Multiple Choice (20 Marks)', '4) Result of 5 > 3 && 2 < 1:', ['A. False', 'B. True', 'C. 1', 'D. Error'], 0, '5 > 3 is true, 2 < 1 is false; true && false evaluates to false.'),
        mcq('Q1: Multiple Choice (20 Marks)', '5) Modifier restricting access to the same class only:', ['A. public', 'B. static', 'C. protected', 'D. private'], 3, 'private restricts visibility exclusively to the declaring class.'),
        mcq('Q1: Multiple Choice (20 Marks)', '6) Method overloading means:', ['A. Same name, different parameters', 'B. Same name, same parameters', 'C. Same code in many classes', 'D. Multiple constructors only'], 0, 'Overloaded methods share a name but differ in parameter count, types, or order.'),
        mcq('Q1: Multiple Choice (20 Marks)', '7) An array in Java is:', ['A. A dynamic size structure', 'B. A fixed-size list', 'C. A database table', 'D. A package'], 1, 'Java arrays have a fixed size set at creation (unlike ArrayList).'),
        mcq('Q1: Multiple Choice (20 Marks)', '8) A 2D array is also known as:', ['A. list', 'B. table', 'C. matrix', 'D. object array'], 2, 'A 2D array arranges elements in rows and columns, commonly called a matrix.'),
        mcq('Q1: Multiple Choice (20 Marks)', '9) Create an ArrayList of Strings:', ['A. ArrayList<String> list = new ArrayList<>();', 'B. ArrayList list = new ArrayList(int);', 'C. List = new ArrayList();', 'D. list = ArrayList[];'], 0, 'Standard generic instantiation uses ArrayList<String> list = new ArrayList<>(); (exam paper wrote ArrayList list = new ArrayList<>();).'),
        mcq('Q1: Multiple Choice (20 Marks)', '10) Method that returns ArrayList size:', ['A. length()', 'B. number()', 'C. count()', 'D. size()'], 3, 'ArrayList uses .size(); arrays use .length; Strings use .length().'),

        openQ(
          'Q2: Java Code Output (15 Marks)',
          'What will be the output of the following Java program?',
          '01 \n02 \n10 \n20 \n21 ',
          `public class Main {
    public static void main(String[] args) {
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                if (i == j) {
                    continue;
                }
                if (i == 1 && j == 2) {
                    break;
                }
                System.out.println(i + "" + j + " ");
            }
        }
    }
}`,
          'i=0: j=0 skipped (i==j), prints 01 and 02. i=1: prints 10, j=1 skipped, j=2 triggers break (exits inner loop). i=2: prints 20 and 21, j=2 skipped.',
          'Main.java',
          true
        ),

        openQ('Q3: Complete the Blanks (20 Marks)', '1) The Java Virtual Machine (JVM) is responsible for __________ Java programs.', 'running / executing', '', 'javac compiles source code to bytecode; the JVM executes (runs) that bytecode.'),
        openQ('Q3: Complete the Blanks (20 Marks)', '2) The keyword used to declare a constant variable is __________.', 'final', '', 'final prevents reassignment once a variable is initialized.'),
        openQ('Q3: Complete the Blanks (20 Marks)', '3) A __________ loop is used when the number of iterations is known in advance.', 'for', '', 'The counter-controlled for loop is designed for known iteration counts.'),
        openQ('Q3: Complete the Blanks (20 Marks)', '4) The keyword __________ is used to exit a loop immediately.', 'break', '', 'break terminates the enclosing loop or switch immediately.'),
        openQ('Q3: Complete the Blanks (20 Marks)', '5) A method in Java must be defined inside a __________.', 'class', '', 'Every method in Java belongs to a class (or interface).'),
        openQ('Q3: Complete the Blanks (20 Marks)', '6) An __________ is an instance of a class.', 'object', '', 'Objects are runtime instances constructed from a class blueprint.'),
        openQ('Q3: Complete the Blanks (20 Marks)', '7) The class __________ is used to create a dynamic array in Java.', 'ArrayList', '', 'ArrayList automatically grows and shrinks as elements are added or removed.'),
        openQ('Q3: Complete the Blanks (20 Marks)', '8) Constructors are called automatically when an object is __________.', 'created (instantiated)', '', 'Using new ClassName() creates the object and invokes its constructor.'),
        openQ('Q3: Complete the Blanks (20 Marks)', '9) The property used to find the size of an array is __________.', 'length', '', 'Arrays use the .length property (without parentheses!).'),
        openQ('Q3: Complete the Blanks (20 Marks)', '10) ArrayList belongs to the __________ package.', 'java.util', '', 'Import ArrayList via import java.util.ArrayList;'),

        openQ(
          'Q4: Java Code Output (12 Marks)',
          'What will be the output of the following Java program?',
          'Name: Unknown, ID: 0, GPA: 0.0\nName: Ahmed Ali, ID: 12345, GPA: 3.75',
          `class Student {
    private String name;
    private int id;
    private double gpa;

    public Student() {
        name = "Unknown";
        id = 0;
        gpa = 0.0;
    }

    public Student(String stuName, int stuId, double stuMark) {
        name = stuName;
        id = stuId;
        gpa = stuMark;
    }

    public void display() {
        System.out.println("Name: " + name + ", ID: " + id + ", GPA: " + gpa);
    }
}

public class arrayquiz {
    public static void main(String[] args) {
        Student s1 = new Student();
        Student s2 = new Student("Ahmed Ali", 12345, 3.75);
        s1.display();
        s2.display();
    }
}`,
          's1 calls the no-argument constructor ("Unknown", 0, 0.0); s2 calls the 3-parameter constructor ("Ahmed Ali", 12345, 3.75).',
          'arrayquiz.java',
          true
        ),

        openQ(
          'Q5: Theory (9 Marks)',
          'Explain briefly why a class might provide a set method and a get method for an instance variable.',
          'To enforce encapsulation (data hiding):\n• Instance variables are declared private so external code cannot directly corrupt or assign invalid values.\n• A set (mutator) method provides controlled write access and can validate data before storing it.\n• A get (accessor) method provides controlled read access to the private field.',
          '',
          'Classic EPU OOP theory question — mention private fields, encapsulation, validation in set, and controlled read in get.'
        ),
        openQ(
          'Q6: Theory (8 Marks)',
          'What is the difference between a parameter and an argument?',
          '• Parameter: A variable declared in a method\'s header/signature (e.g., int a, int b in add(int a, int b)) that specifies the type and name of input the method expects.\n• Argument: The actual value or expression passed into the method when calling/invoking it (e.g., 10, 20 in add(10, 20)).',
          '',
          'Parameters = definition header; Arguments = values passed at the call site.'
        ),

        openQ(
          'Q7: Java Code Output (16 Marks)',
          'What will be the output of the following Java program?',
          'System Status: Operational [Static Check]\nSum Result (Static): 30\n--------------------------------\nHello, Student! Welcome to the system.\nArea Result (Non-Static): 78.5',
          `class MathTools {
    public static int addNumbers(int a, int b) {
        return a + b;
    }

    public void printWelcome(String name) {
        System.out.println("Hello, " + name + "! Welcome to the system.");
    }

    public static void showSystemStatus() {
        System.out.println("System Status: Operational [Static Check]");
    }

    public double calculateArea(double radius) {
        return 3.14 * radius * radius;
    }
}

public class MainExam {
    public static void main(String[] args) {
        MathTools.showSystemStatus();
        int sum = MathTools.addNumbers(10, 20);
        System.out.println("Sum Result (Static): " + sum);

        System.out.println("--------------------------------");
        MathTools toolObject = new MathTools();
        toolObject.printWelcome("Student");

        double area = toolObject.calculateArea(5.0);
        System.out.println("Area Result (Non-Static): " + area);
    }
}`,
          'Static methods (showSystemStatus, addNumbers) are called on the class MathTools directly (10 + 20 = 30). Non-static methods (printWelcome, calculateArea) are called on toolObject (3.14 * 5.0 * 5.0 = 78.5).',
          'MainExam.java',
          true
        )
      ]
    },

    // 2024–2025 Final Theoretical — 2nd Attempt (IOP301, 12/01/2025) — 19 Qs
    {
      id: 'iop-2024-2025-final-2nd-theory',
      year: '2024–2025',
      title: '2024–2025 Final Theoretical — 2nd Attempt (IOP301)',
      track: 'Theoretical',
      category: 'Final',
      badge: 'Final',
      date: '12/01/2025',
      code: 'IOP301',
      lecturer: 'Dr. Dana Farhad Doghramachi',
      questions: [
        mcq('Q1: Multiple Choice (24 Marks)', '1) On which platforms does Java run?', ['A) Windows', 'B) Mac OS', 'C) UNIX', 'D) All of these'], 3, 'Java bytecode is platform-independent ("Write Once, Run Anywhere").'),
        mcq('Q1: Multiple Choice (24 Marks)', '2) Which of the following would be illegal identifiers for a Java variable?', ['A) my_stuff', 'B) _yourStuff', 'C) $money', 'D) 2enchantedEvening'], 3, 'Java identifiers cannot begin with a digit.'),
        mcq('Q1: Multiple Choice (24 Marks)', '3) What is the output of the following code?', ['A) 100', 'B) 90', 'C) 99', 'D) 80'], 3, 'a-- evaluates to 10 (then a becomes 9); --a decrements a to 8 and evaluates to 8; 10 * 8 = 80.', 'public class Exam {\n    public static void main(String[] args) {\n        int a = 10;\n        System.out.println(a-- * --a);\n    }\n}', 'Exam.java'),
        mcq('Q1: Multiple Choice (24 Marks)', '4) After String[] types = new String[20]; executes, what will the first element contain?', ['A) An empty string.', 'B) The null value.', 'C) Zero.', 'D) None of them.'], 1, 'Reference-type array elements default to null.'),
        mcq('Q1: Multiple Choice (24 Marks)', '5) Given the following code fragment, what is the value of A[3]?', ['A) 3', 'B) 0', 'C) 10', 'D) unknown'], 2, 'The loop runs for i = 0, 1, 2, 3 and assigns 10 to every slot including A[3].', 'int i = 0;\nint[] A = new int[4];\nwhile (i < 4) {\n    A[i] = 10;\n    i = i + 1;\n}', 'ArrayLoop.java'),
        mcq('Q1: Multiple Choice (24 Marks)', '6) The Java compiler translates source code into:', ['A) Machine code.', 'B) Assembly code.', 'C) JVM code.', 'D) Byte code.'], 3, 'javac translates .java source files into bytecode (.class).'),
        mcq('Q1: Multiple Choice (24 Marks)', '7) Evaluate the Java expression if x = 3, y = 5, and z = 10: ++z + y - y + z + x++', ['A) 24', 'B) 23', 'C) 20', 'D) 25'], 3, '++z -> 11; 11 + 5 - 5 + 11 + 3 = 25.'),
        mcq('Q1: Multiple Choice (24 Marks)', '8) What is the process of defining more than one method in a class differentiated by method signature?', ['A) Method overriding.', 'B) Method overloading.', 'C) Method doubling.', 'D) None of the mentioned.'], 1, 'Defining multiple methods with the same name and different parameter lists is method overloading.'),

        openQ(
          'Q2: Theory (15 Marks)',
          'We have three ways to call a method — determine each of them.',
          '1. Using a method name by itself to call another method of the same class (e.g., display();).\n2. Using an object reference variable followed by a dot (.) and the method name to call a non-static method (e.g., obj.display();).\n3. Using the class name followed by a dot (.) and the method name to call a static method of a class (e.g., ClassName.staticMethod();).',
          '',
          'Directly tested across multiple EPU IOP midterms and finals.'
        ),

        openQ('Q3: Fill in the Blanks (30 Marks)', '1) The __________ statement is used to execute one action when a condition is true and another when that condition is false.', 'if...else', ''),
        openQ('Q3: Fill in the Blanks (30 Marks)', '2) The __________ allows you to iterate through an array\'s elements without using a counter.', 'enhanced for statement (for-each loop)', ''),
        openQ('Q3: Fill in the Blanks (30 Marks)', '3) If a method contains a local variable with the same name as one of its class\'s fields, the local variable __________ the field in that method\'s scope.', 'shadows (hides)', ''),
        openQ('Q3: Fill in the Blanks (30 Marks)', '4) Keyword __________ requests memory from the system to store an object, then calls the corresponding class\'s constructor to initialize the object.', 'new', ''),
        openQ('Q3: Fill in the Blanks (30 Marks)', '5) Instance variables of type boolean are given the value __________ by default.', 'false', ''),
        openQ('Q3: Fill in the Blanks (30 Marks)', '6) Return type __________ indicates that a method will not return a value.', 'void', ''),
        openQ('Q3: Fill in the Blanks (30 Marks)', '7) A __________ begins the body of every method, and a __________ ends the body of every method.', 'left brace ({)  |  right brace (})', ''),
        openQ('Q3: Fill in the Blanks (30 Marks)', '8) Java provides two primitive types for storing floating-point numbers in memory: __________ and __________.', 'float and double', ''),

        openQ(
          'Q4: Java Code Output (15 Marks)',
          'What will be the output of the following Java program?',
          '6\n6\n7\n8\n8',
          `class MethodArray {
    static void max(int arr[]) {
        int max = arr[0];
        for (int i = 1; i < arr.length; i++) {
            if (max < arr[i])
                max = arr[i];
            System.out.println(max);
        }
    }

    public static void main(String args[]) {
        int a[] = {3, 6, 3, 7, 8, 2};
        max(a);
    }
}`,
          'Notice System.out.println(max) is INSIDE the for loop! Starting with max=3: i=1 (6 -> prints 6), i=2 (3 -> prints 6), i=3 (7 -> prints 7), i=4 (8 -> prints 8), i=5 (2 -> prints 8).',
          'MethodArray.java',
          true
        ),

        openQ(
          'Q5: Java Code Output (16 Marks)',
          'What will be the output of the following Java program?',
          '25\nAli\n0\nThird Semester',
          `public class FinalExam {
    static int x;
    static String exam = "MidTerm Exam";

    static void display(int y) {
        System.out.println(view(y));
        display("Ali");
        System.out.println(x);
        exam = "Third Semester";
    }

    static void display(String x) {
        System.out.println(x);
    }

    public static void main(String args[]) {
        int x = 5;
        display(x);
        System.out.println(exam);
    }

    static int view(int z) {
        int a = 5 * z;
        return a;
    }
}`,
          'Local x = 5 shadows static x (default 0). display(5) prints view(5)=25, prints "Ali", prints static x=0, updates exam to "Third Semester", and main prints "Third Semester".',
          'FinalExam2025.java',
          true
        )
      ]
    },

    // 2024–2025 Final Theoretical — 1st Attempt (IOP301, 21/12/2024) — 28 Qs
    {
      id: 'iop-2024-2025-final-1st-theory',
      year: '2024–2025',
      title: '2024–2025 Final Theoretical — 1st Attempt (IOP301)',
      track: 'Theoretical',
      category: 'Final',
      badge: 'Final',
      date: '21/12/2024',
      code: 'IOP301',
      lecturer: 'Dr. Dana Farhad Doghramachi',
      questions: [
        mcq('Q1: Multiple Choice (20 Marks)', '1) Which of the following is a valid if-else statement in Java?', ['A) if (x > 5) y = 10; else y = 5;', 'B) if x > 5 y = 10 else y = 5;', 'C) if (x > 5) { y = 10; } else { y = 5; }', 'D) Both A and C'], 3, 'Single-statement branches work with or without braces as long as the condition is in parentheses.'),
        mcq('Q1: Multiple Choice (20 Marks)', '2) What will be the output of the following code?', ['A) 0 1 2', 'B) 0 1 2 3 4', 'C) 1 2 3 4', 'D) Compilation Error'], 0, 'Loop prints 0, 1, 2 and exits via break when i reaches 3.', 'for (int i = 0; i < 5; i++) {\n    if (i == 3) {\n        break;\n    }\n    System.out.print(i + " ");\n}', 'BreakLoop.java'),
        mcq('Q1: Multiple Choice (20 Marks)', '3) Which of the following is true about Java classes?', ['A) A class can only contain methods, not variables.', 'B) A class can only contain one constructor.', 'C) A class can define multiple methods with the same name but different parameters.', 'D) Classes cannot be instantiated.'], 2, 'Java classes support method overloading (and constructor overloading).'),
        mcq('Q1: Multiple Choice (20 Marks)', '4) Which keyword is used to create a class in Java?', ['A) className.', 'B) class().', 'C) MyClass.', 'D) class (Class).'], 3, 'The lowercase keyword class declares a class in Java.'),
        mcq('Q1: Multiple Choice (20 Marks)', '5) What is the purpose of a constructor in Java?', ['A) To initialize an object.', 'B) To destroy an object.', 'C) To define static methods.', 'D) To handle error.'], 0, 'Constructors initialize newly created objects.'),
        mcq('Q1: Multiple Choice (20 Marks)', '6) After String[] types = new String[20]; executes, what will the first element contain?', ['A) An empty string.', 'B) The null value.', 'C) Zero.', 'D) None of them.'], 1, 'Object reference arrays initialize every element to null.'),
        mcq('Q1: Multiple Choice (20 Marks)', '7) Which of the following loops executes at least once?', ['A) While loop', 'B) For loop', 'C) Do-while loop', 'D) All of the above'], 2, 'do-while evaluates its condition after the first iteration.'),
        mcq('Q1: Multiple Choice (20 Marks)', '8) Which Java keyword cannot appear in method definitions?', ['A) Private.', 'B) Void', 'C) Final.', 'D) Implements.'], 3, 'implements is only valid in class declarations, never on methods.'),
        mcq('Q1: Multiple Choice (20 Marks)', '9) What is method overloading?', ['A) A method calling another method.', 'B) Using static methods.', 'C) Using private methods.', 'D) Defining multiple methods with the same name but different parameters.'], 3, 'Overloading means same method name with different parameter lists.'),
        mcq('Q1: Multiple Choice (20 Marks)', '10) Package inside a package is called the __________.', ['A) Subclass.', 'B) Sub package.', 'C) Package.', 'D) Import package.'], 1, 'A nested package (e.g., java.util) is a sub package.'),

        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '1) The if statement in Java must always be followed by an else statement.', ['True', 'False'], 1, 'False — The else clause is optional.'),
        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '2) A break statement is required after every case in a switch block to prevent fall-through.', ['True', 'False'], 0, 'True — Without break, execution falls through to the next case.'),
        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '3) The number of arguments in the method call must match the number of parameters in the method declaration\'s parameter list.', ['True', 'False'], 0, 'True — Argument count and compatible types must match the declared parameters (except varargs).'),
        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '4) Keyword final specifies that a variable is not modifiable.', ['True', 'False'], 0, 'True — final variables act as constants.'),
        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '5) A constructor must always have a return type specified in its declaration.', ['True', 'False'], 1, 'False — Constructors never have a return type, not even void.'),
        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '6) A static method can directly access instance variables of the class.', ['True', 'False'], 1, 'False — Static methods cannot directly access non-static instance variables without an object reference.'),
        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '7) An array can store many different types of values.', ['True', 'False'], 1, 'False — An array can only store values of the same data type.'),
        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '8) You can overload constructors in Java by using different parameter lists.', ['True', 'False'], 0, 'True — A class can define multiple constructors with distinct parameter lists.'),

        openQ('Q3: Fill in the Blanks (24 Marks)', '1) In a for loop, the __________ part specifies how the loop variable is modified after each iteration.', 'update / increment', ''),
        openQ('Q3: Fill in the Blanks (24 Marks)', '2) The default case in a switch statement is executed when __________ of the case labels match the switch expression.', 'none', ''),
        openQ('Q3: Fill in the Blanks (24 Marks)', '3) The __________ allows you to iterate through an array\'s elements without using a counter.', 'enhanced for statement (for-each loop)', ''),
        openQ('Q3: Fill in the Blanks (24 Marks)', '4) An __________ is a specific instance of a class, containing its own values for the class\'s fields.', 'object', ''),
        openQ('Q3: Fill in the Blanks (24 Marks)', '5) A constructor is a special method used to __________ an object when it is created.', 'initialize', ''),
        openQ('Q3: Fill in the Blanks (24 Marks)', '6) In Java, arrays are fixed in __________, meaning their size cannot be changed after creation.', 'size / length', ''),
        openQ('Q3: Fill in the Blanks (24 Marks)', '7) The index of the first element in a Java array is __________.', '0', ''),
        openQ('Q3: Fill in the Blanks (24 Marks)', '8) To add an element to an ArrayList, use the __________ method.', 'add()', ''),

        openQ(
          'Q4: Java Code Output (16 Marks)',
          'What will be the output of the following Java program?',
          '20\nJohn\n0\nUpdated Message',
          `public class FinalExam {
    static int value;
    static String message = "Initial Message";

    static void process(int num) {
        System.out.println(compute(num));
        process("John");
        System.out.println(value);
        message = "Updated Message";
    }

    static void process(String name) {
        System.out.println(name);
    }

    public static void main(String[] args) {
        int value = 10;
        process(value);
        System.out.println(message);
    }

    static int compute(int num) {
        int result = num * 2;
        return result;
    }
}`,
          'Local value=10 shadows static value (0). process(10) prints compute(10)=20, calls overloaded process("John") -> "John", prints static value=0, sets message="Updated Message", then main prints "Updated Message".',
          'FinalExam2024.java',
          true
        ),

        openQ(
          'Q5: Java Code Output (16 Marks)',
          'What will be the output of the following Java program?',
          'Before calling modifyArray:\n1 2 3 4 5 \nInside modifyArray method:\n2 4 6 8 10 \nAfter calling modifyArray:\n2 4 6 8 10 \nmodifyValue, after change:20',
          `public class ArrayPass {
    static void modifyArray(int[] arr) {
        System.out.println("Inside modifyArray method:");
        for (int i = 0; i < arr.length; i++) {
            arr[i] = arr[i] * 2;
        }
        for (int value : arr) {
            System.out.print(value + " ");
        }
        System.out.println();
    }

    static void modifyValue(int number) {
        number = number * 4;
        System.out.println("modifyValue, after change:" + number);
    }

    public static void main(String[] args) {
        int[] numbers = {1, 2, 3, 4, 5};
        int number = 5;

        System.out.println("Before calling modifyArray:");
        for (int value : numbers) {
            System.out.print(value + " ");
        }
        System.out.println();

        modifyArray(numbers);

        System.out.println("After calling modifyArray:");
        for (int value : numbers) {
            System.out.print(value + " ");
        }
        System.out.println();
        modifyValue(number);
    }
}`,
          'Arrays are passed by reference, so doubling elements inside modifyArray mutates the original numbers array (2 4 6 8 10 persists). modifyValue prints 5 * 4 = 20.',
          'ArrayPass.java',
          true
        )
      ]
    },

    // 2024–2025 Midterm Theoretical (IOP301, 27/10/2024) — 17 Qs
    {
      id: 'iop-2024-2025-midterm-theory',
      year: '2024–2025',
      title: '2024–2025 Midterm Theoretical (IOP301)',
      track: 'Theoretical',
      category: 'Midterm',
      badge: 'Midterm',
      date: '27/10/2024',
      code: 'IOP301',
      lecturer: 'Dr. Dana Farhad Doghramachi',
      questions: [
        mcq('Q1: Multiple Choice (32 Marks)', '1) Evaluate the following Java expression if x = 3, y = 5, and z = 10: ++z + y - y + z + x++', ['A) 24', 'B) 23', 'C) 20', 'D) 25'], 3, '++z becomes 11; 11 + 5 - 5 + 11 + 3 = 25.'),
        mcq('Q1: Multiple Choice (32 Marks)', '2) Which of the following is the correct if-else syntax in Java?', ['A) if {// code} else {// code}', 'B) if(condition) {// code} else {// code}', 'C) if(condition) {// code} {else // code}', 'D) if else {// code block} (condition) {// code}'], 1, 'if(condition) { ... } else { ... } is the valid Java syntax.'),
        mcq('Q1: Multiple Choice (32 Marks)', '3) What happens if a break statement is not included in a case block of a switch statement?', ['A) The program terminates.', 'B) The next case block is executed.', 'C) An error is thrown.', 'D) The default case block is executed.'], 1, 'Execution falls through into the next case block.'),
        mcq('Q1: Multiple Choice (32 Marks)', '4) What is the return type of a method that does not return any value?', ['A) Void.', 'B) Private.', 'C) Static.', 'D) Final.'], 0, 'void indicates no return value.'),
        mcq('Q1: Multiple Choice (32 Marks)', '5) What is true about a constructor?', ['A) It can contain return type.', 'B) It can take any number of parameters.', 'C) It does not have access modifier.', 'D) It does not provide default constructor.'], 1, 'Constructors can take 0, 1, or any number of parameters (and can be overloaded).'),
        mcq('Q1: Multiple Choice (32 Marks)', '6) Which method can be defined only once in a program?', ['A) Static method.', 'B) Non-Static method.', 'C) Main method.', 'D) Private method.'], 2, 'The main entry-point method.'),
        mcq('Q1: Multiple Choice (32 Marks)', '7) Which of the following primitive data types is an integer type?', ['A) Type Boolean.', 'B) Type long.', 'C) Type float.', 'D) Type double.'], 1, 'byte, short, int, and long are Java integer primitive types.'),
        mcq('Q1: Multiple Choice (32 Marks)', '8) If a method does not access instance variables, it can be declared as:', ['A) Public.', 'B) Void.', 'C) Private.', 'D) Static.'], 3, 'Methods that do not use instance fields can be declared static.'),

        openQ(
          'Q2A: Java Code Output (12 Marks)',
          'What will be the output of the following Java program?',
          'your number : 0\nyour number : 2\nyour number : 4\nyour number : 6',
          `class Number {
    static int count = 0;

    Number() {
        count += 2;
        System.out.println("your number : " + count);
    }

    public static void main(String args[]) {
        System.out.println("your number : " + count);
        Number c1 = new Number();
        Number c2 = new Number();
        Number c3 = new Number();
    }
}`,
          'First println prints static count = 0. Because count is static (shared across all instances), each new Number() increments count by 2: 2, 4, 6.',
          'Number.java',
          true
        ),
        openQ(
          'Q2B: Java Code Output (12 Marks)',
          'What will be the output of the following Java program?',
          'Number is 100\nString is ISE Department\nNumber is 100\nString is oop Exam',
          `public class Exam {
    static int num = 100;
    static String str = "ISE Department";

    static void display() {
        System.out.println("Number is " + num);
        System.out.println("String is " + str);
    }

    void nonstatic() {
        display();
    }

    public static void main(String args[]) {
        Exam s = new Exam();
        s.nonstatic();
        str = "oop Exam";
        display();
    }
}`,
          's.nonstatic() calls display() while str is "ISE Department". Then str is changed to "oop Exam", and display() prints the updated static string.',
          'Exam2024Mid.java',
          true
        ),

        openQ('Q3: Fill in the Blanks (20 Marks)', '1) The Java compiler translates source code into __________.', 'bytecode', ''),
        openQ('Q3: Fill in the Blanks (20 Marks)', '2) Given int i=0; int[] A=new int[4]; while(i<4) { A[i] = 4; i = i + 1; } — What is the value of A[2]?', '4', '', 'Every element A[0]..A[3] is assigned 4.'),
        openQ('Q3: Fill in the Blanks (20 Marks)', '3) Variables or methods declared with access modifier __________ are accessible only to methods of the class in which they\'re declared.', 'private', ''),
        openQ('Q3: Fill in the Blanks (20 Marks)', '4) The __________ statement, when executed in a repetition statement, skips the remaining statements in the loop body and proceeds with the next iteration of the loop.', 'continue', ''),
        openQ('Q3: Fill in the Blanks (20 Marks)', '5) If a method contains a local variable with the same name as one of its class\'s fields, the local variable __________ the field in that method\'s scope.', 'shadows (hides)', ''),

        openQ(
          'Q4A: Java Code Output (12 Marks)',
          'What will be the output of the following Java program?',
          'Lanya is 5\nJenny is 8\nDalen is 21',
          `public class Main {
    static void myMethod(String fname, int age) {
        System.out.println(fname + " is " + age);
    }

    public static void main(String[] args) {
        myMethod("Lanya", 5);
        myMethod("Jenny", 8);
        myMethod("Dalen", 21);
    }
}`,
          'myMethod is invoked 3 times with different String/int arguments, printing each formatted line in order.',
          'MainMethod.java',
          true
        ),
        openQ(
          'Q4B: Java Code Output (12 Marks)',
          'What will be the output of the following Java program?',
          'I am Here\nThird Semester\nMidterm Exam',
          `public class Message {
    public Message() {
        System.out.println("I am Here");
    }

    public void myMethod() {
        System.out.println("Third Semester");
        display();
    }

    public void display() {
        System.out.println("Midterm Exam");
    }

    public static void main(String[] args) {
        Message ob = new Message();
        ob.myMethod();
    }
}`,
          'Constructor runs first ("I am Here"), then myMethod() prints "Third Semester" and invokes display() ("Midterm Exam").',
          'Message2024.java',
          true
        )
      ]
    },

    // 2023–2024 Final Theoretical — 2nd Trial (IOP301, 22/01/2024) — 24 Qs
    {
      id: 'iop-2023-2024-final-2nd-theory',
      year: '2023–2024',
      title: '2023–2024 Final Theoretical — 2nd Trial (IOP301)',
      track: 'Theoretical',
      category: 'Final',
      badge: 'Final',
      date: '22/01/2024',
      code: 'IOP301',
      lecturer: 'Dr. Dana Farhad Doghramachi',
      questions: [
        mcq('Q1: Multiple Choice (10 Marks)', '1) Which Java keyword cannot appear in method definitions?', ['A- Implements.', 'B- Void', 'C- Static.', 'D- Private.'], 0, 'implements is only used in class declarations.'),
        mcq('Q1: Multiple Choice (10 Marks)', '2) On which platforms does Java run?', ['A- Windows', 'B- Mac OS', 'C- UNIX', 'D- All of these'], 3, 'Java runs across Windows, macOS, and UNIX via the JVM.'),
        mcq('Q1: Multiple Choice (10 Marks)', '3) After String[] types = new String[20]; executes, what will the first element contain?', ['A- An empty string.', 'B- The null value.', 'C- Zero.', 'D- None of them.'], 1, 'Reference-type array slots default to null.'),
        mcq('Q1: Multiple Choice (10 Marks)', '4) What is the output of the following program?', ['A- 7.0', 'B- 7.5', 'C- 5.0', 'D- None of the above'], 0, 'value / 2 performs integer division (5 / 2 = 2); 5 + 2 = 7; widened to float 7.0.', 'public class Test {\n    public static void main(String[] args) {\n        final int value = 5;\n        float total;\n        total = value + value / 2;\n        System.out.println(total);\n    }\n}', 'TestFloat.java'),
        mcq('Q1: Multiple Choice (10 Marks)', '5) Evaluate ++z + y - y + z + x++ if x = 3, y = 5, and z = 10:', ['A) 24', 'B) 20', 'C) 25', 'D) 23'], 2, '11 + 5 - 5 + 11 + 3 = 25.'),

        openQ('Q2: Fill in the Blanks (21 Marks)', '1) Java applications begin execution at method __________.', 'main', ''),
        openQ('Q2: Fill in the Blanks (21 Marks)', '2) Keyword public is an access __________.', 'modifier', ''),
        openQ('Q2: Fill in the Blanks (21 Marks)', '3) Scanner method __________ reads characters until it encounters a newline character, then returns those characters as a String.', 'nextLine()', ''),
        openQ('Q2: Fill in the Blanks (21 Marks)', '4) If a method contains a local variable with the same name as one of its class\'s fields, the local variable __________ the field in that method\'s scope.', 'shadows (hides)', ''),
        openQ('Q2: Fill in the Blanks (21 Marks)', '5) Each parameter must specify both a __________ and a __________.', 'type and name', ''),
        openQ('Q2: Fill in the Blanks (21 Marks)', '6) Keyword __________ requests memory from the system to store an object, then calls the corresponding class\'s constructor to initialize the object.', 'new', ''),

        mcq('Q3: True or False — If False, Explain Why (24 Marks)', '1) The keyword void indicates that a method returns a value.', ['True', 'False'], 1, 'False — void indicates a method does NOT return a value.'),
        mcq('Q3: True or False — If False, Explain Why (24 Marks)', '2) The enhanced for statement allows you to iterate through an array\'s elements without using a counter.', ['True', 'False'], 0, 'True — Enhanced for (for-each) requires no index counter.'),
        mcq('Q3: True or False — If False, Explain Why (24 Marks)', '3) Keyword private specifies that a variable is not modifiable.', ['True', 'False'], 1, 'False — Keyword final makes a variable unmodifiable; private restricts access.'),
        mcq('Q3: True or False — If False, Explain Why (24 Marks)', '4) All variables must be given a type when they\'re declared.', ['True', 'False'], 0, 'True — Java is a statically typed language.'),
        mcq('Q3: True or False — If False, Explain Why (24 Marks)', '5) Primitive-type local variables are initialized by default.', ['True', 'False'], 1, 'False — Local variables have NO default values and must be explicitly initialized before use.'),
        mcq('Q3: True or False — If False, Explain Why (24 Marks)', '6) An array can store many different types of values.', ['True', 'False'], 1, 'False — An array only stores values of the same data type.'),
        mcq('Q3: True or False — If False, Explain Why (24 Marks)', '7) Everything in the first line of the method is typically called parameter.', ['True', 'False'], 1, 'False — The first line is called the method header; parameters are only the declarations inside parentheses.'),
        mcq('Q3: True or False — If False, Explain Why (24 Marks)', '8) The finalize method is called by the Garbage Collector just before it reclaims an object\'s memory.', ['True', 'False'], 0, 'True — In classic Java/Deitel syllabus, finalize() is called before garbage collection.'),

        openQ(
          'Q4: Java Code Output (9 Marks)',
          'What is the output of the following code?',
          '1\n2\n3',
          `class counter {
    static int count = 0;

    counter() {
        count++;
        System.out.println(count);
    }

    public static void main(String args[]) {
        counter c1 = new counter();
        counter c2 = new counter();
        counter c3 = new counter();
    }
}`,
          'static int count is shared across all 3 counter objects, incrementing on each constructor call: 1, 2, 3.',
          'counter.java',
          true
        ),
        openQ(
          'Q5: Java Code Output (10 Marks)',
          'What will be the output of the following Java program?',
          '3',
          `class Exam {
    static void num(int arr[]) {
        int val = arr[0];
        for (int i = 1; i < arr.length; i++)
            if (val > arr[i])
                val = arr[i];
        System.out.println(val);
    }

    public static void main(String args[]) {
        int a[] = {6, 33, 3, 4, 5, 8};
        num(a);
    }
}`,
          'num() finds the minimum value in {6, 33, 3, 4, 5, 8} and prints it once after the loop -> 3.',
          'ExamMin.java',
          true
        ),
        openQ('Q6A: Theory (7 Marks)', 'Explain why a class might provide a set method and a get method for an instance variable.', 'To enforce encapsulation (data hiding): private fields prevent uncontrolled direct modification, set() allows validated updates, and get() provides safe read access.', ''),
        openQ('Q6B: Theory (9 Marks)', 'We have three ways to call a method — determine each of them.', '1. Using the method name by itself within the same class.\n2. Using an object reference followed by a dot (.) and the method name.\n3. Using the class name followed by a dot (.) and the method name for static methods.', ''),
        openQ(
          'Q7: Java Code Output (10 Marks)',
          'What will be the output of the following Java program?',
          '18\n29.5',
          `class Adder {
    static int add(int a, int b) {
        return a + b;
    }

    static double add(double a, double b) {
        return a + b;
    }
}

class TestOver {
    public static void main(String[] args) {
        System.out.println(Adder.add(10, 8));
        System.out.println(Adder.add(17.1, 12.4));
    }
}`,
          'Method overloading picks add(int, int) for (10, 8) -> 18, and add(double, double) for (17.1, 12.4) -> 29.5.',
          'TestOver.java',
          true
        )
      ]
    },

    // 2023–2024 Final Theoretical — 1st Attempt (IOP301, 06/01/2024) — 27 Qs
    {
      id: 'iop-2023-2024-final-1st-theory',
      year: '2023–2024',
      title: '2023–2024 Final Theoretical — 1st Attempt (IOP301)',
      track: 'Theoretical',
      category: 'Final',
      badge: 'Final',
      date: '06/01/2024',
      code: 'IOP301',
      lecturer: 'Dr. Dana Farhad Doghramachi',
      questions: [
        mcq('Q1: Multiple Choice (16 Marks)', '1) What is the size of a double variable in Java?', ['A- 4 bytes.', 'B- 8 bytes.', 'C- 16 bytes.', 'D- It depends on the compiler setting.'], 1, 'double is always 64-bit (8 bytes) in Java.'),
        mcq('Q1: Multiple Choice (16 Marks)', '2–3) Given int i=0; int[] A=new int[4]; while(i<4) { A[i]=10; i=i+1; } — What is the value of A[3]?', ['A- 3.', 'B- 10.', 'C- 0.', 'D- unknown.'], 1, 'Loop fills indices 0, 1, 2, and 3 with 10.'),
        mcq('Q1: Multiple Choice (16 Marks)', '4) What is the output of int a = 10; System.out.println(a-- * --a);?', ['A- 100', 'B- 80', 'C- 99', 'D- 90'], 1, 'a-- yields 10 (a becomes 9); --a makes a 8; 10 * 8 = 80.'),
        mcq('Q1: Multiple Choice (16 Marks)', '5) Which of the following would be illegal identifiers for a Java variable?', ['A- my_stuff', 'B- _yourStuff', 'C- $money', 'D- 2enchantedEvening'], 3, 'Identifiers cannot begin with a digit.'),
        mcq('Q1: Multiple Choice (16 Marks)', '6) Select the odd one out about local variables:', ['A- Local variables are declared in methods, constructors, or blocks', 'B- Local variables are created when the method, constructor or block is entered', 'C- The variable will be destroyed once it exits the method, constructor, or block', 'D- We can\'t create reference variables of Local variables.'], 3, 'D is false — local reference variables (like String s = "hi";) are completely valid.'),
        mcq('Q1: Multiple Choice (16 Marks)', '7) What is the output of System.out.println(sum(sum(1, 2), 3)); where sum(a, b) returns a + b?', ['A- Compilation Error.', 'B- 3', 'C- 5', 'D- 6'], 3, 'sum(1, 2) = 3, then sum(3, 3) = 6.'),
        mcq('Q1: Multiple Choice (16 Marks)', '8) Which data type is used to create a variable that should store text?', ['A- String.', 'B- Txt.', 'C- string.', 'D- myString.'], 0, 'Java uses String (with a capital S).'),

        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '1) Keyword private specifies that a variable is not modifiable.', ['True', 'False'], 1, 'False — Keyword final makes a variable unmodifiable; private restricts access.'),
        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '2) Scanner method next reads characters until a white-space character is encountered.', ['True', 'False'], 0, 'True — Scanner.next() reads the next whitespace-delimited token.'),
        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '3) Every method\'s body is delimited by left and right braces ({ and }).', ['True', 'False'], 0, 'True — Method bodies are enclosed in { ... }.'),
        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '4) The expression ((x > y) && (a < b)) is true if either x > y is true or a < b is true.', ['True', 'False'], 1, 'False — && (AND) requires BOTH conditions to be true; || (OR) requires either.'),
        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '5) Static method can be called without first creating an object of the class in which the method is declared.', ['True', 'False'], 0, 'True — Static methods are invoked directly via ClassName.methodName().'),
        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '6) The default case is required in the switch selection statement.', ['True', 'False'], 1, 'False — The default case is optional.'),
        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '7) Declaring instance variables private is known as data hiding or information hiding.', ['True', 'False'], 0, 'True — Private fields hide internal state (encapsulation).'),
        mcq('Q2: True or False — If False, Explain Why (24 Marks)', '8) Java considers the variables number and NuMbEr to be identical.', ['True', 'False'], 1, 'False — Java is case-sensitive.'),

        openQ('Q3: Fill in the Blanks (24 Marks)', '1) The __________ allows you to iterate through an array\'s elements without using a counter.', 'enhanced for statement', ''),
        openQ('Q3: Fill in the Blanks (24 Marks)', '2) The file produced by the Java compiler contains __________ that are executed by the Java Virtual Machine.', 'bytecodes', ''),
        openQ('Q3: Fill in the Blanks (24 Marks)', '3) The __________ statement, when executed in a repetition statement, skips the remaining statements in the loop body and proceeds with the next iteration of the loop.', 'continue', ''),
        openQ('Q3: Fill in the Blanks (24 Marks)', '4) Keyword __________ specifies that a variable is not modifiable.', 'final', ''),
        openQ('Q3: Fill in the Blanks (24 Marks)', '5) A Java program file must end with the __________ file extension.', '.java', ''),
        openQ('Q3: Fill in the Blanks (24 Marks)', '6) Each class declaration that begins with keyword __________ must be stored in a file that has exactly the same name as the class and ends with the .java file-name extension.', 'public', ''),
        openQ('Q3: Fill in the Blanks (24 Marks)', '7) The __________ is called by the Garbage Collector just before it reclaims an object\'s memory.', 'finalize() method', ''),
        openQ('Q3: Fill in the Blanks (24 Marks)', '8) Keyword public is an access __________.', 'modifier', ''),

        openQ(
          'Q4: Java Code Output (12 Marks)',
          'What will be the output of the following Java program?',
          'The out put: 1\n20 \nThe out put: 0\n\nThe out put: 5\n1 2 3 4 5 ',
          `class Elipses {
    static void val(int... a) {
        System.out.println("The out put: " + a.length);
        for (int i : a)
            System.out.print(i + " ");
        System.out.println();
    }

    public static void main(String args[]) {
        val(20);
        val();
        val(1, 2, 3, 4, 5);
    }
}`,
          'Varargs (int... a) receives an array of arguments: val(20) -> length 1; val() -> length 0 (prints an empty line from println()); val(1,2,3,4,5) -> length 5.',
          'Elipses.java',
          true
        ),
        openQ('Q5A: Theory (4 Marks)', 'Write four different Java statements that each add 1 to integer variable x.', '1. x = x + 1;\n2. x += 1;\n3. x++;\n4. ++x;', ''),
        openQ('Q5B: Theory (5 Marks)', 'There are five keywords utilized in Java for exception handling; please list them.', '1. try\n2. catch\n3. finally\n4. throw\n5. throws', ''),
        openQ(
          'Q6: Java Code Output (15 Marks)',
          'What will be the output of the following Java program?',
          '2\n2\n2\n1\n9\n4\n2\n2\n2\n2',
          `class ArrayNum {
    static void val(int arr[]) {
        int num = arr[0];
        for (int i = 1; i < arr.length; i++) {
            if (num < arr[i] && num % 2 == 0)
                num = 2;
            else
                num = arr[i];
            System.out.println(num);
        }
    }

    public static void main(String args[]) {
        int a[] = {4, 5, 6, 7, 1, 9, 4, 2, 7, 3, 5};
        val(a);
    }
}`,
          'Verified with OpenJDK 21! Note System.out.println(num) is INSIDE the loop (10 iterations for i=1..10): num starts 4 -> (4<5 & even -> 2), (2<6 & even -> 2), (2<7 & even -> 2), (2<1 false -> 1), (1<9 but odd -> 9), (9<4 false -> 4), (4<2 false -> 2), (2<7 & even -> 2), (2<3 & even -> 2), (2<5 & even -> 2).',
          'ArrayNum2024.java',
          true
        )
      ]
    },

    // 2022–2023 Final Theoretical (IOP 302, 11/12/2022) — 11 Qs
    {
      id: 'iop-2022-2023-final-theory',
      year: '2022–2023',
      title: '2022–2023 Final Theoretical (IOP 302)',
      track: 'Theoretical',
      category: 'Final',
      badge: 'Final',
      date: '11/12/2022',
      code: 'IOP302',
      lecturer: 'Dr. Dana Farhad Doghramachi',
      questions: [
        mcq('Q1: Multiple Choice (25 Marks)', '1) Which Java keyword cannot appear in a method declaration?', ['A) private', 'B) extends', 'C) void', 'D) static'], 1, 'extends is only used in class/interface inheritance declarations.'),
        mcq('Q1: Multiple Choice (25 Marks)', '2) Package inside the package is called the __________.', ['A) Subclass.', 'B) Sub package.', 'C) Package.', 'D) Import package.'], 1, 'Nested packages are sub packages.'),
        mcq('Q1: Multiple Choice (25 Marks)', '3) On which platforms does Java run?', ['A) Windows', 'B) Mac OS', 'C) UNIX', 'D) All of these'], 3, 'Java runs on Windows, macOS, and UNIX.'),
        mcq('Q1: Multiple Choice (25 Marks)', '4) What kind of variables can a class consist of?', ['A) Class variables.', 'B) Class variables, local variables, instance variables.', 'C) Class variables, local variables.', 'D) Class variables, instance variables.'], 1, 'A Java class can contain class (static) variables, instance variables, and local variables inside its methods.'),
        mcq('Q1: Multiple Choice (25 Marks)', '5) Which of the following would be illegal identifiers for a Java variable?', ['A) my_stuff', 'B) _yourStuff', 'C) $money', 'D) 2enchantedEvening'], 3, 'Identifiers cannot start with a number.'),
        mcq('Q1: Multiple Choice (25 Marks)', '6) What is the output of int a = 10; System.out.println(a-- * --a);?', ['A) 100', 'B) 80', 'C) 99', 'D) 90'], 1, '10 * 8 = 80.'),
        mcq('Q1: Multiple Choice (25 Marks)', '7) What is the output of System.out.println(sum(sum(1, 2), 3));?', ['A) Compilation Error', 'B) 3', 'C) 5', 'D) 6'], 3, 'sum(1, 2) = 3; sum(3, 3) = 6.'),
        mcq('Q1: Multiple Choice (25 Marks)', '8) After String[] types = new String[20]; executes, what will the first element contain?', ['A) An empty string.', 'B) The null value.', 'C) Zero.', 'D) None of them.'], 1, 'String array elements default to null.'),
        mcq('Q1: Multiple Choice (25 Marks)', '9) Select the odd one out about local variables:', ['A) Local variables are declared in methods, constructors, or blocks', 'B) Local variables are created when the method, constructor or block is entered', 'C) The variable will be destroyed once it exits the method, constructor, or block', 'D) We can\'t create reference variables of Local variables'], 3, 'Local reference variables ARE allowed in Java.'),

        openQ(
          'Q4: Identify Errors & Output After Correction (20 Marks)',
          'Identify the errors in the following Exam program and write the output after correcting them:',
          'Errors fixed:\n1. Remove "static" from simpleDisplay() (or make int b static), because a static method cannot directly access non-static instance variable b.\n2. Replace "Object Exam = new Object();" with "Exam obj = new Exam();" so obj is a valid Exam reference.\n3. Change "valueDisplay();" to "obj.valueDisplay();" because valueDisplay() is a non-static method called from static main.\n\nOutput after correction:\n40\n50\n40',
          `public class Exam {
    static int a = 40;
    int b = 50;

    static void simpleDisplay() {
        System.out.println(a);
        System.out.println(b);
    }

    void valueDisplay() {
        System.out.println(a);
    }

    public static void main(String[] args) {
        Object Exam = new Object();
        obj.simpleDisplay();
        valueDisplay();
    }
}`,
          'After making simpleDisplay() non-static (void simpleDisplay()), creating Exam obj = new Exam(), and calling obj.simpleDisplay() and obj.valueDisplay(), it prints 40, 50, 40.',
          'ExamError2022.java',
          true
        ),

        openQ(
          'Q5: Java Code Output (20 Marks)',
          'What is the output of the following matrix multiplication code?',
          '6 6 6 \n12 12 12 \n16 16 16 ',
          `public class TwoDimensional {
    public static void main(String args[]) {
        int a[][] = {{1,1,1}, {2,2,2}, {3,2,3}};
        int b[][] = {{1,1,1}, {2,2,2}, {3,3,3}};

        int c[][] = new int[3][3];
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                c[i][j] = 0;
                for (int k = 0; k < 3; k++) {
                    c[i][j] += a[i][k] * b[k][j];
                }
                System.out.print(c[i][j] + " ");
            }
            System.out.println();
        }
    }
}`,
          'Watch Row 2 of matrix a carefully: it is {3, 2, 3} (not {3, 3, 3})! Row 0: 1*1+1*2+1*3 = 6; Row 1: 2*1+2*2+2*3 = 12; Row 2: 3*1+2*2+3*3 = 3+4+9 = 16.',
          'TwoDimensional2022.java',
          true
        )
      ]
    },

    // 2022–2023 Midterm Theoretical (IOP 302, 10/11/2022) — 12 Qs
    {
      id: 'iop-2022-2023-midterm-theory',
      year: '2022–2023',
      title: '2022–2023 Midterm Theoretical (IOP 302)',
      track: 'Theoretical',
      category: 'Midterm',
      badge: 'Midterm',
      date: '10/11/2022',
      code: 'IOP302',
      lecturer: 'Dr. Dana Farhad Doghramachi',
      questions: [
        mcq('Q1: Multiple Choice (20 Marks)', '1) Which of the following primitive data types is an integer type?', ['A- Type short.', 'B- Type float.', 'C- Type Boolean.', 'D- Type double.'], 0, 'byte, short, int, and long are integer types.'),
        mcq('Q1: Multiple Choice (20 Marks)', '2) The Java compiler translates source code into:', ['A- Machine code.', 'B- Byte code.', 'C- Assembly code.', 'D- JVM code.'], 1, 'javac translates source code into bytecode.'),
        mcq('Q1: Multiple Choice (20 Marks)', '3) Keyword that specifies a variable is not modifiable:', ['A- Static', 'B- Const', 'C- private', 'D- Final'], 3, 'final declares a non-modifiable constant.'),
        mcq('Q1: Multiple Choice (20 Marks)', '4) Given the following code fragment, what is the value of A[3]?', ['A- 3', 'B- 10', 'C- 0', 'D- unknown'], 2, 'Watch the loop condition: while (i < 3) only fills A[0], A[1], and A[2]! A[3] remains at its default value 0!', 'int i = 0;\nint[] A = new int[4];\nwhile (i < 3) {\n    A[i] = 10;\n    i = i + 1;\n}', 'ArrayA3.java'),

        openQ('Q2: Fill in the Blanks (25 Marks)', '1) Scanner method __________ reads characters until it encounters a newline character, then returns those characters as a String.', 'nextLine', ''),
        openQ('Q2: Fill in the Blanks (25 Marks)', '2) Methods that perform common tasks and do not require objects are called __________ methods.', 'static', ''),
        openQ('Q2: Fill in the Blanks (25 Marks)', '3) Instance variables of type boolean are given the value __________ by default.', 'false', ''),
        openQ('Q2: Fill in the Blanks (25 Marks)', '4) An __________ can store many values (exam key: Array).', 'Array (Note: strictly values of the same data type in Java)', '', 'The official 2022 answer sheet listed "Array" here, though remember in True/False exams that a Java array stores elements of the SAME type.'),
        openQ('Q2: Fill in the Blanks (25 Marks)', '5) The __________ allows you to iterate through an array\'s elements without using a counter.', 'Enhanced for statement', ''),

        openQ('Q3: Theory (15 Marks)', 'We have three ways to call a method — determine each of them.', '• Using a method name by itself to call another method of the same class.\n• Using a variable that contains a reference to an object, followed by a dot (.) and the method name to call a method of the referenced object.\n• Using the class name and a dot (.) to call a static method of a class.', ''),

        openQ(
          'Q4: Identify Error & Output (20 Marks)',
          'Identify the errors in the following program and write the output after correcting them:',
          'Errors fixed:\n1. Remove "static" from simpleDisplay() -> void simpleDisplay(), so it can access non-static instance variable b.\n2. Remove "Object Exam = new Object();" (already have Exam obj = new Exam();).\n\nOutput:\n40\n50\n40',
          `public class Exam {
    static int a = 40;
    int b = 50;

    static void simpleDisplay() {
        System.out.println(a);
        System.out.println(b);
    }

    static void staticDisplay() {
        System.out.println(a);
    }

    public static void main(String[] args) {
        Object Exam = new Object();
        Exam obj = new Exam();
        obj.simpleDisplay();
        staticDisplay();
    }
}`,
          'Once simpleDisplay() is non-static and the invalid Object Exam line is removed, obj.simpleDisplay() prints 40 and 50, then staticDisplay() prints 40.',
          'ExamMid2022.java',
          true
        ),

        openQ(
          'Q5: Java Code Output (20 Marks)',
          'What is the output of the following matrix multiplication code?',
          '6 6 6 \n12 12 12 \n18 18 18 ',
          `public class TwoDimensional {
    public static void main(String args[]) {
        int a[][] = {{1,1,1}, {2,2,2}, {3,3,3}};
        int b[][] = {{1,1,1}, {2,2,2}, {3,3,3}};

        int c[][] = new int[3][3];
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                c[i][j] = 0;
                for (int k = 0; k < 3; k++) {
                    c[i][j] += a[i][k] * b[k][j];
                }
                System.out.print(c[i][j] + " ");
            }
            System.out.println();
        }
    }
}`,
          'Row 0: 1*1+1*2+1*3 = 6; Row 1: 2*1+2*2+2*3 = 12; Row 2: 3*1+3*2+3*3 = 18.',
          'TwoDimensionalMid2022.java',
          true
        )
      ]
    },

    // =========================================================================
    // NEW QUIZZES (QUIZ 1 & QUIZ 2)
    // =========================================================================

    // IOOP Quiz 1 — Methods & Parameters (Groups A, AA & B) — 11 Qs
    {
      id: 'iop-quiz-1-methods',
      year: '3rd Semester',
      title: 'IOOP Quiz 1 — Methods & Parameters (Groups A, AA & B)',
      track: 'Theoretical',
      category: 'Quiz',
      badge: 'Quiz',
      date: 'Quiz 1',
      code: 'IOOP',
      lecturer: 'Dr. Dana Farhad Doghramachi',
      questions: [
        mcq('Group B — Methods MCQ & Blanks', '1) What is the return type of a method that does not return any value?', ['A. null', 'B. void', 'C. 0', 'D. empty'], 1, 'void means no return value.'),
        mcq('Group B — Methods MCQ & Blanks', '2) In Java, every method must be part of ...?', ['A. an object', 'B. a class', 'C. a package', 'D. a project'], 1, 'Every Java method must be declared inside a class.'),
        openQ('Group B — Methods MCQ & Blanks', '3) The number of __________ in a method call must match the number of parameters in the parameter list of the method\'s declaration.', 'arguments', ''),
        openQ(
          'Group B — Code Output',
          '4) What is the output of the following code?',
          'The sum of a and b is= 24',
          `public class Addition {
    public static void main(String[] args) {
        int a = 19;
        int b = 5;
        int c = add(a, b);
        System.out.println("The sum of a and b is= " + c);
    }

    public static int add(int n1, int n2) {
        int s;
        s = n1 + n2;
        return s;
    }
}`,
          'add(19, 5) returns 24, stored in c and printed as "The sum of a and b is= 24".',
          'Addition.java',
          true
        ),

        mcq('Group A — Syntax & Code Output', '1) Which of the following is the correct syntax for writing a method with parameters?', ['A. public void example (x: int, y: int) {}', 'B. public void example (x, y) {}', 'C. public void example (int x, int y) {}', 'D. public void example (int x, y) {}'], 2, 'Each parameter must explicitly declare its own data type and name: (int x, int y).'),
        openQ('Group A — Syntax & Code Output', '2) Each parameter must specify both __________ and __________.', 'a type and a name', ''),
        openQ(
          'Group A — Code Output',
          '3) What is the output of the following code?',
          '25 is odd',
          `public class EvenOdd {
    public static void main(String args[]) {
        int num = 25;
        findEvenOdd(num);
    }

    public static void findEvenOdd(int num) {
        if (num % 2 == 0)
            System.out.println(num + " is even");
        else
            System.out.println(num + " is odd");
    }
}`,
          '25 % 2 is 1 (not 0), so the else branch runs -> "25 is odd".',
          'EvenOdd25.java',
          true
        ),

        mcq('Group AA — Headers & Code Output', '1) What are the variables defined in a method header called?', ['A. local variable', 'B. parameters', 'C. values', 'D. instance variable'], 1, 'Variables listed inside a method header\'s parentheses are parameters.'),
        mcq('Group AA — Headers & Code Output', '2) Which of these is NOT a valid method name in Java?', ['A. myMethod', 'B. _myMethod', 'C. 2myMethod', 'D. myMethod2'], 2, 'Method/identifier names cannot start with a digit.'),
        openQ('Group AA — Headers & Code Output', '3) Java applications begin execution at method __________.', 'main', ''),
        openQ(
          'Group AA — Code Output',
          '4) What is the output of the following code?',
          '16 is even',
          `public class EvenOdd {
    public static void main(String args[]) {
        int num = 16;
        findEvenOdd(num);
    }

    public static void findEvenOdd(int num) {
        if (num % 2 == 0)
            System.out.println(num + " is even");
        else
            System.out.println(num + " is odd");
    }
}`,
          '16 % 2 == 0 is true -> prints "16 is even".',
          'EvenOdd16.java',
          true
        )
      ]
    },

    // IOOP Quiz 2 — Arrays, ArrayList & Matrix Addition (Groups A & B) — 4 Code Output Qs
    {
      id: 'iop-quiz-2-arrays-arraylist',
      year: '3rd Semester',
      title: 'IOOP Quiz 2 — Arrays, ArrayList & 2D Matrix (Groups A & B)',
      track: 'Theoretical',
      category: 'Quiz',
      badge: 'Quiz',
      date: 'Quiz 2',
      code: 'IOOP',
      lecturer: 'Dr. Dana Farhad Doghramachi',
      questions: [
        openQ(
          'Group A — Array Minimum & break',
          'What is the output of the following code? (Group A)',
          '9\n5\n3\n3\n2',
          `public class ArrayExam {
    static void array2(int arr[]) {
        int val = arr[0];
        for (int i = 0; i < arr.length; i++) {
            if (val > arr[i])
                val = arr[i];
            System.out.println(val);
            if (val == 2)
                break;
        }
    }

    public static void main(String args[]) {
        int a[] = {9, 5, 3, 8, 2, 4, 1};
        array2(a);
    }
}`,
          'Loop starts at i=0! i=0 (val=9 -> prints 9), i=1 (5<9 -> prints 5), i=2 (3<5 -> prints 3), i=3 (8 not <3 -> prints 3), i=4 (2<3 -> prints 2, then val==2 triggers break!).',
          'ArrayExamA.java',
          true
        ),
        openQ(
          'Group A — ArrayList remove()',
          'What is the output of the following code? (Group A)',
          'ArrayList: [Dog, Cat, Horse]\nUpdated ArrayList: [Dog, Cat]\nRemoved Element: Horse',
          `import java.util.ArrayList;

class ArrayListExam {
    public static void main(String[] args) {
        ArrayList<String> animals = new ArrayList<>();
        animals.add("Dog");
        animals.add("Cat");
        animals.add("Horse");
        System.out.println("ArrayList: " + animals);
        String str = animals.remove(2);
        System.out.println("Updated ArrayList: " + animals);
        System.out.println("Removed Element: " + str);
    }
}`,
          'Indices are 0=Dog, 1=Cat, 2=Horse. animals.remove(2) removes and returns "Horse", leaving [Dog, Cat].',
          'ArrayListExam.java',
          true
        ),
        openQ(
          'Group B — 2D Matrix Addition',
          'What is the output of the following code? (Group B)',
          '2 6 8 \n6 8 10 ',
          `class ArrayList {
    public static void main(String args[]) {
        int a[][] = {{1, 3, 4}, {3, 4, 5}};
        int b[][] = {{1, 3, 4}, {3, 4, 5}};
        int c[][] = new int[2][3];
        for (int i = 0; i < 2; i++) {
            for (int j = 0; j < 3; j++) {
                c[i][j] = a[i][j] + b[i][j];
                System.out.print(c[i][j] + " ");
            }
            System.out.println();
        }
    }
}`,
          'Adds matching elements of two identical 2x3 matrices: Row 0 -> 2, 6, 8; Row 1 -> 6, 8, 10.',
          'MatrixAddB.java',
          true
        ),
        openQ(
          'Group B — Array Sum & Integer Average',
          'What is the output of the following code? (Group B)',
          'Sum = 49\nAverage = 6',
          `public class ArrayExam {
    public static void main(String[] args) {
        int[] numbers = {2, -9, 0, 5, 22, 9, 8, 12};
        int sum = 0;
        int average;
        for (int number : numbers) {
            sum += number;
        }
        int arrayLength = numbers.length;
        average = (sum / arrayLength);
        System.out.println("Sum = " + sum);
        System.out.println("Average = " + average);
    }
}`,
          'Sum = 2 - 9 + 0 + 5 + 22 + 9 + 8 + 12 = 49. arrayLength = 8. Since both sum and arrayLength are int, 49 / 8 = 6 (integer division truncates .125!).',
          'ArraySumAvgB.java',
          true
        )
      ]
    },

    // Classic EPU OOP Archive Pack (2016–2019 ISE 204 Finals & Quizzes) — 16 Curated Questions
    {
      id: 'iop-2016-2019-classic-archive',
      year: '2016–2019',
      title: 'Classic EPU OOP Archive Pack (2016–2019 ISE 204)',
      track: 'Theoretical',
      category: 'Final',
      badge: 'Final',
      date: '2016–2019 Archive',
      code: 'ISE 204',
      lecturer: 'Dr. Dana Farhad Doghramachi',
      questions: [
        mcq('Classic MCQs (2016–2019)', '1) What is the value of z after executing the nested if-else fragment?', ['A) 9', 'B) 11', 'C) 5', 'D) 7'], 1, 'Dangling else binds to the nearest if! x>3 (true), y>4 (true), z>5 (false) -> hits first else (z += 2 -> z = 7), skips second else, then z += 4 -> 11!', 'int x = 5; int y = 5; int z = 5;\nif (x > 3)\nif (y > 4)\nif (z > 5)\n    z += 1;\nelse z += 2;\nelse z += 3;\nz += 4;', 'DanglingElse.java'),
        mcq('Classic MCQs (2016–2019)', '2) Which of the following is NOT a key component of object-oriented programming?', ['A) Inheritance.', 'B) Polymorphism.', 'C) Parallelism.', 'D) Encapsulation.'], 2, 'The pillars of OOP are Encapsulation, Inheritance, Polymorphism, and Abstraction — not Parallelism.'),
        mcq('Classic MCQs (2016–2019)', '3) Which statement about abstract classes in Java is NOT true?', ['A) A class must be declared abstract if one or more methods are abstract.', 'B) An abstract class can be instantiated.', 'C) A class can be declared abstract if one or more methods are abstract.', 'D) A class can be declared abstract without abstract methods.'], 1, 'Abstract classes CANNOT be directly instantiated with new.'),
        mcq('Classic MCQs (2016–2019)', '4) All classes in Java are directly or indirectly subclasses of the __________ class.', ['A- Object.', 'B- This.', 'C- Reference.', 'D- Wrapper.'], 0, 'java.lang.Object is the root of the entire Java class hierarchy.'),
        mcq('Classic MCQs (2016–2019)', '5) The instruction super(); does which of the following?', ['A- calls the method super as defined in the current class', 'B- calls the method super as defined in the current class\' parent class', 'C- calls the method super as defined in java.lang', 'D- calls the constructor as defined in the current class\' parent class'], 3, 'super() invokes the immediate superclass constructor.'),
        mcq('Classic MCQs (2016–2019)', '6) Which Java keyword cannot appear in a class declaration?', ['A) Void.', 'B) Private.', 'C) Extends.', 'D) Abstract.'], 0, 'void is a method return type, never a class modifier.'),
        mcq('Classic MCQs (2016–2019)', '7) Which layout manager uses NORTH, SOUTH, EAST, and WEST regions?', ['A) BorderLayout', 'B) GridLayout', 'C) FlowLayout', 'D) BoxLayout'], 0, 'BorderLayout divides a Swing container into NORTH, SOUTH, EAST, WEST, and CENTER.'),
        mcq('Classic MCQs (2016–2019)', '8) To prevent any method from overriding, we declare the method as:', ['A) abstract', 'B) const', 'C) void', 'D) final'], 3, 'Declaring a method final prevents subclasses from overriding it.'),

        openQ('Classic Theory (2016–2019)', 'What happens if you declare a variable, a method, or a class as final?', '• final variable: Becomes a constant; its value cannot be changed after initialization.\n• final method: Cannot be overridden by any subclass.\n• final class: Cannot be extended / inherited by any subclass (e.g., String).', ''),
        openQ('Classic Theory (2016–2019)', 'What is the difference between Method Overloading and Method Overriding?', '• Overloading: Same class, same method name, DIFFERENT parameter lists (compile-time polymorphism).\n• Overriding: Subclass redefines a superclass method with the EXACT same name and parameter signature (runtime polymorphism).', ''),

        openQ(
          'Archive Code Output — Constructor Chaining (this())',
          'What is the output of the following worker constructor chaining code?',
          'Name is Akam \nAkam\'s salary is : 1300 $\nName is Mr.Akam & salary is 1300 $',
          `class worker {
    worker(int salary) {
        this();
        System.out.println("Akam's salary is : " + salary + " $");
    }

    worker() {
        System.out.println("Name is Akam ");
    }

    worker(String name, int salary) {
        this(salary);
        System.out.println("Name is " + name + " & salary is " + salary + " $");
    }

    public static void main(String args[]) {
        worker workerOb = new worker("Mr.Akam", 1300);
    }
}`,
          'worker("Mr.Akam", 1300) calls this(1300), which calls this() first! So bodies finish from innermost to outermost.',
          'worker.java',
          true
        ),
        openQ(
          'Archive Code Output — Array Reference Reassignment',
          'What is the output of the following code?',
          '4\n4\n3',
          `public class Array {
    static void arr(int[] a) {
        int[] b = new int[4];
        a = b;
        System.out.println(b.length);
        System.out.println(a.length);
    }

    public static void main(String[] args) {
        int[] a = new int[3];
        arr(a);
        System.out.println(a.length);
    }
}`,
          'Java passes object references BY VALUE! Reassigning local parameter a = b inside arr() changes only the local copy (4, 4), leaving main\'s a pointing to its length-3 array (3).',
          'ArrayRef.java',
          true
        ),
        openQ(
          'Archive Code Output — Static String & DisMessage',
          'What is the output of the following code?',
          'null\nOOP EXAM\nOOP EXAM\nSECOND YEAR\nSECOND YEAR',
          `class DisMessage {
    static String name;

    public static void main(String args[]) {
        System.out.println(name);
        String msg = "OOP EXAM";
        dis(msg);
        System.out.println(name);
    }

    static void view(String newVal) {
        System.out.println(newVal);
        name = "SECOND YEAR";
        System.out.println(name);
    }

    static void dis(String val) {
        System.out.println(val);
        view(val);
    }
}`,
          '1) name is initially null. 2) dis() prints "OOP EXAM", calls view() which prints "OOP EXAM", sets static name="SECOND YEAR", prints "SECOND YEAR". 3) Back in main, prints "SECOND YEAR".',
          'DisMessage.java',
          true
        ),
        openQ(
          'Archive Code Output — Abstract Inheritance & Constructors',
          'What is the output of the following Animal / Lion / Monkey code?',
          'Short Essay on Animals...\nLions king of the jungle...\nShort Essay on Animals...\nLions king of the jungle...\nMonkey is playing...\nLion is eating...',
          `abstract class Animal {
    abstract void eat();
    void play() { System.out.println("Monkey is playing..."); }
    Animal() { System.out.println("Short Essay on Animals..."); }
}

class Lion extends Animal {
    void eat() { System.out.println("Lion is eating..."); }
    Lion() { System.out.println("Lions king of the jungle..."); }
}

class Monkey extends Lion {
    public static void main(String args[]) {
        Animal obj1 = new Monkey();
        Lion obj2 = new Monkey();
        obj2.play();
        obj1.eat();
    }
}`,
          'Creating each new Monkey() invokes Animal() then Lion() constructors (twice total!). Then obj2.play() and polymorphic obj1.eat() execute.',
          'Monkey.java',
          true
        ),
        openQ(
          'Archive Code Output — postpone Array Loop',
          'What is the output of the following postpone code?',
          '3\n6\n6\n8\n23',
          `class postpone {
    static void val(int copy[]) {
        int val = copy[1];
        for (int i = 4; i < copy.length - 1; i++) {
            if (val <= copy[i] + 1)
                val = copy[i] + 1;
            System.out.println(val);
        }
    }

    public static void main(String args[]) {
        int arr[] = {2, 1, 21, 1, 2, 5, 4, 7, 22, 1};
        val(arr);
    }
}`,
          'val starts at copy[1]=1. Loop runs i=4..8 (elements 2, 5, 4, 7, 22): i=4 (1<=3 -> 3), i=5 (3<=6 -> 6), i=6 (6<=5 false -> 6), i=7 (6<=8 -> 8), i=8 (8<=23 -> 23).',
          'postpone.java',
          true
        ),
        openQ(
          'Archive Code Output — valArray Running Maximum',
          'What is the output of the following valArray code?',
          '4\n7\n7\n8\n8',
          `class valArray {
    static void max(int arr[]) {
        int max = arr[0];
        for (int i = 1; i < arr.length; i++) {
            if (max < arr[i])
                max = arr[i];
            System.out.println(max);
        }
    }

    public static void main(String args[]) {
        int a[] = {4, 3, 7, 5, 8, 7};
        max(a);
    }
}`,
          'Prints running maximum at each step i=1..5: 4, 7, 7, 8, 8.',
          'valArray.java',
          true
        )
      ]
    },

    // =========================================================================
    // NEW PRACTICAL LAB FINAL EXAMS (2024–2025 & 2023–2024)
    // =========================================================================

    // 2024–2025 Final Practical — 2nd Attempt (Group A: Product Inventory CLI)
    {
      id: 'iop-2024-2025-final-2nd-practical-a',
      year: '2024–2025',
      title: '2024–2025 Final Practical — 2nd Attempt (Group A: Product Inventory)',
      track: 'Practical',
      category: 'Final',
      badge: 'Final',
      date: '12/01/2025',
      code: 'OOP 301',
      lecturer: 'Dr. Dana Farhad, Mr. Kosrat Dilshad',
      questions: [
        openQ(
          'Step 1 & 2: Product Class (Attributes, sell & getDetails)',
          'Define a Product class with three attributes: name, price, and inStock (true by default), plus:\n• sell(): marks product as sold out and prints a sold message.\n• getDetails(): returns a formatted string with name, price, and stock status.',
          `class Product {
    String name;
    double price;
    boolean inStock;

    public Product(String name, double price) {
        this.name = name;
        this.price = price;
        this.inStock = true;
    }

    public void sell() {
        if (inStock) {
            inStock = false;
            System.out.println("Product '" + name + "' has been sold.");
        } else {
            System.out.println("Product '" + name + "' is already sold out.");
        }
    }

    public String getDetails() {
        String status = inStock ? "In Stock" : "Sold Out";
        return "Name: " + name + " | Price: $" + price + " | Status: " + status;
    }
}`,
          '',
          'Check if (inStock) inside sell() so selling an already sold-out item gives a clear message.',
          'Product.java',
          false,
          true
        ),
        openQ(
          'Step 3 & 4: Complete Runnable Product Inventory CLI',
          'Initialize the program with several products and create a CLI loop allowing the user to:\n• View all products with stock status\n• Sell a product by entering its name\n• Continue running until the user enters 0 to exit.',
          `import java.util.ArrayList;
import java.util.Scanner;

class Product {
    String name;
    double price;
    boolean inStock;

    public Product(String name, double price) {
        this.name = name;
        this.price = price;
        this.inStock = true;
    }

    public void sell() {
        if (inStock) {
            inStock = false;
            System.out.println("Product '" + name + "' has been sold.");
        } else {
            System.out.println("Product '" + name + "' is already sold out.");
        }
    }

    public String getDetails() {
        String status = inStock ? "In Stock" : "Sold Out";
        return "Name: " + name + " | Price: $" + price + " | Status: " + status;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        ArrayList<Product> products = new ArrayList<>();
        products.add(new Product("Laptop", 850.0));
        products.add(new Product("Mouse", 25.0));
        products.add(new Product("Keyboard", 45.0));

        int choice;
        do {
            System.out.println("\\n--- Product Inventory Menu ---");
            System.out.println("1. View all products");
            System.out.println("2. Sell a product by name");
            System.out.println("0. Exit");
            System.out.print("Enter choice: ");
            choice = input.nextInt();
            input.nextLine();

            if (choice == 1) {
                for (Product p : products) {
                    System.out.println(p.getDetails());
                }
            } else if (choice == 2) {
                System.out.print("Enter product name to sell: ");
                String search = input.nextLine();
                boolean found = false;
                for (Product p : products) {
                    if (p.name.equalsIgnoreCase(search)) {
                        p.sell();
                        found = true;
                        break;
                    }
                }
                if (!found) System.out.println("Product not found.");
            }
        } while (choice != 0);

        System.out.println("Goodbye!");
        input.close();
    }
}`,
          '',
          'Verified on OpenJDK 21: entering 1 shows all products In Stock; entering 2 -> "Mouse" marks Mouse Sold Out; entering 0 exits cleanly.',
          'ProductInventoryMain.java',
          false,
          true
        )
      ]
    },

    // 2024–2025 Final Practical — 2nd Attempt (Group B: Movie Ticket Booking CLI)
    {
      id: 'iop-2024-2025-final-2nd-practical-b',
      year: '2024–2025',
      title: '2024–2025 Final Practical — 2nd Attempt (Group B: Movie Ticket Booking)',
      track: 'Practical',
      category: 'Final',
      badge: 'Final',
      date: '12/01/2025',
      code: 'OOP 301',
      lecturer: 'Dr. Dana Farhad, Mr. Kosrat Dilshad',
      questions: [
        openQ(
          'Step 1 & 2: Movie Class (Attributes, bookTicket & getDetails)',
          'Define a Movie class with three attributes: title, genre, and isAvailable (true by default), plus:\n• bookTicket(): marks movie as unavailable and prints a booked message.\n• getDetails(): returns a formatted string with title, genre, and availability status.',
          `class Movie {
    String title;
    String genre;
    boolean isAvailable;

    public Movie(String title, String genre) {
        this.title = title;
        this.genre = genre;
        this.isAvailable = true;
    }

    public void bookTicket() {
        if (isAvailable) {
            isAvailable = false;
            System.out.println("Ticket for '" + title + "' has been booked.");
        } else {
            System.out.println("Movie '" + title + "' is currently unavailable.");
        }
    }

    public String getDetails() {
        String status = isAvailable ? "Available" : "Booked";
        return "Title: " + title + " | Genre: " + genre + " | Status: " + status;
    }
}`,
          '',
          'isAvailable defaults to true in the constructor and flips to false when bookTicket() succeeds.',
          'Movie.java',
          false,
          true
        ),
        openQ(
          'Step 3 & 4: Complete Runnable Movie Ticket Booking CLI',
          'Initialize several movies and create a CLI loop letting users:\n• View all movies with availability status\n• Book a ticket by entering its title\n• Continue running until entering 0 to exit.',
          `import java.util.ArrayList;
import java.util.Scanner;

class Movie {
    String title;
    String genre;
    boolean isAvailable;

    public Movie(String title, String genre) {
        this.title = title;
        this.genre = genre;
        this.isAvailable = true;
    }

    public void bookTicket() {
        if (isAvailable) {
            isAvailable = false;
            System.out.println("Ticket for '" + title + "' has been booked.");
        } else {
            System.out.println("Movie '" + title + "' is currently unavailable.");
        }
    }

    public String getDetails() {
        String status = isAvailable ? "Available" : "Booked";
        return "Title: " + title + " | Genre: " + genre + " | Status: " + status;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        ArrayList<Movie> movies = new ArrayList<>();
        movies.add(new Movie("Inception", "Sci-Fi"));
        movies.add(new Movie("Interstellar", "Sci-Fi"));
        movies.add(new Movie("Gladiator", "Action"));

        int choice;
        do {
            System.out.println("\\n--- Movie Ticket Booking Menu ---");
            System.out.println("1. View all movies");
            System.out.println("2. Book a ticket by title");
            System.out.println("0. Exit");
            System.out.print("Enter choice: ");
            choice = input.nextInt();
            input.nextLine();

            if (choice == 1) {
                for (Movie m : movies) {
                    System.out.println(m.getDetails());
                }
            } else if (choice == 2) {
                System.out.print("Enter movie title to book: ");
                String search = input.nextLine();
                boolean found = false;
                for (Movie m : movies) {
                    if (m.title.equalsIgnoreCase(search)) {
                        m.bookTicket();
                        found = true;
                        break;
                    }
                }
                if (!found) System.out.println("Movie not found.");
            }
        } while (choice != 0);

        System.out.println("Goodbye!");
        input.close();
    }
}`,
          '',
          'Verified on OpenJDK 21: equalsIgnoreCase() makes movie title search case-insensitive.',
          'MovieBookingMain.java',
          false,
          true
        )
      ]
    },

    // 2024–2025 Final Practical — 1st Attempt (Group A: Library Management CLI)
    {
      id: 'iop-2024-2025-final-1st-practical-a',
      year: '2024–2025',
      title: '2024–2025 Final Practical — 1st Attempt (Group A: Library System)',
      track: 'Practical',
      category: 'Final',
      badge: 'Final',
      date: 'Dec 2024',
      code: 'OOP 302',
      lecturer: 'Dr. Dana Doghramachi, Mr. Kosrat Dilshad',
      questions: [
        openQ(
          'Step 1 & 2: Book Class (Attributes, borrowBook & getDetails)',
          'Define a Book class with three attributes: title, author, and isAvailable (true by default), plus:\n• borrowBook(): marks book as borrowed and prints a confirmation message.\n• getDetails(): returns a formatted string with title, author, and availability status.',
          `class Book {
    String title;
    String author;
    boolean isAvailable;

    public Book(String title, String author) {
        this.title = title;
        this.author = author;
        this.isAvailable = true;
    }

    public void borrowBook() {
        if (isAvailable) {
            isAvailable = false;
            System.out.println("Book '" + title + "' has been borrowed.");
        } else {
            System.out.println("Book '" + title + "' is already borrowed.");
        }
    }

    public String getDetails() {
        String status = isAvailable ? "Available" : "Borrowed";
        return "Title: " + title + " | Author: " + author + " | Status: " + status;
    }
}`,
          '',
          'isAvailable initializes to true by default inside the constructor.',
          'Book.java',
          false,
          true
        ),
        openQ(
          'Step 3 & 4: Complete Runnable Library Management CLI',
          'Initialize several books and create a CLI loop allowing the user to:\n• View a list of all books with availability status\n• Borrow a book by entering its title\n• Exit by entering 0.',
          `import java.util.ArrayList;
import java.util.Scanner;

class Book {
    String title;
    String author;
    boolean isAvailable;

    public Book(String title, String author) {
        this.title = title;
        this.author = author;
        this.isAvailable = true;
    }

    public void borrowBook() {
        if (isAvailable) {
            isAvailable = false;
            System.out.println("Book '" + title + "' has been borrowed.");
        } else {
            System.out.println("Book '" + title + "' is already borrowed.");
        }
    }

    public String getDetails() {
        String status = isAvailable ? "Available" : "Borrowed";
        return "Title: " + title + " | Author: " + author + " | Status: " + status;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        ArrayList<Book> books = new ArrayList<>();
        books.add(new Book("Java OOP", "Dr. Dana"));
        books.add(new Book("Clean Code", "Robert Martin"));
        books.add(new Book("Algorithms", "CLRS"));

        int choice;
        do {
            System.out.println("\\n--- Library Menu ---");
            System.out.println("1. View all books");
            System.out.println("2. Borrow a book by title");
            System.out.println("0. Exit");
            System.out.print("Enter choice: ");
            choice = input.nextInt();
            input.nextLine();

            if (choice == 1) {
                for (Book b : books) {
                    System.out.println(b.getDetails());
                }
            } else if (choice == 2) {
                System.out.print("Enter book title to borrow: ");
                String search = input.nextLine();
                boolean found = false;
                for (Book b : books) {
                    if (b.title.equalsIgnoreCase(search)) {
                        b.borrowBook();
                        found = true;
                        break;
                    }
                }
                if (!found) System.out.println("Book not found.");
            }
        } while (choice != 0);

        System.out.println("Goodbye!");
        input.close();
    }
}`,
          '',
          'Verified on OpenJDK 21: borrowing "Java OOP" changes its status from Available to Borrowed in subsequent menu listings.',
          'LibraryMain.java',
          false,
          true
        )
      ]
    },

    // 2024–2025 Final Practical — 1st Attempt (Group B: Student Enrollment CLI)
    {
      id: 'iop-2024-2025-final-1st-practical-b',
      year: '2024–2025',
      title: '2024–2025 Final Practical — 1st Attempt (Group B: Student Enrollment)',
      track: 'Practical',
      category: 'Final',
      badge: 'Final',
      date: 'Dec 2024',
      code: 'OOP 302',
      lecturer: 'Dr. Dana Doghramachi, Mr. Kosrat Dilshad',
      questions: [
        openQ(
          'Step 1 & 2: Student Class (Attributes, withdraw & getDetails)',
          'Define a Student class with three attributes: name, id, and isEnrolled (true by default), plus:\n• withdraw(): marks student as unenrolled and prints a withdrawal message.\n• getDetails(): returns a formatted string with name, ID, and enrollment status.',
          `class Student {
    String name;
    int id;
    boolean isEnrolled;

    public Student(String name, int id) {
        this.name = name;
        this.id = id;
        this.isEnrolled = true;
    }

    public void withdraw() {
        if (isEnrolled) {
            isEnrolled = false;
            System.out.println("Student " + name + " (ID: " + id + ") has withdrawn.");
        } else {
            System.out.println("Student " + name + " is already withdrawn.");
        }
    }

    public String getDetails() {
        String status = isEnrolled ? "Enrolled" : "Withdrawn";
        return "ID: " + id + " | Name: " + name + " | Status: " + status;
    }
}`,
          '',
          'Remember: withdraw looks up students by integer ID (s.id == targetId), not by String title.',
          'StudentEnroll.java',
          false,
          true
        ),
        openQ(
          'Step 3 & 4: Complete Runnable Student Enrollment CLI',
          'Initialize several students and create a CLI loop allowing users to:\n• View all students with enrollment status\n• Withdraw a student by entering their ID\n• Continue running until entering 0 to exit.',
          `import java.util.ArrayList;
import java.util.Scanner;

class Student {
    String name;
    int id;
    boolean isEnrolled;

    public Student(String name, int id) {
        this.name = name;
        this.id = id;
        this.isEnrolled = true;
    }

    public void withdraw() {
        if (isEnrolled) {
            isEnrolled = false;
            System.out.println("Student " + name + " (ID: " + id + ") has withdrawn.");
        } else {
            System.out.println("Student " + name + " is already withdrawn.");
        }
    }

    public String getDetails() {
        String status = isEnrolled ? "Enrolled" : "Withdrawn";
        return "ID: " + id + " | Name: " + name + " | Status: " + status;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        ArrayList<Student> students = new ArrayList<>();
        students.add(new Student("Ahmad", 101));
        students.add(new Student("Lezan", 102));
        students.add(new Student("Sara", 103));

        int choice;
        do {
            System.out.println("\\n--- Student Management Menu ---");
            System.out.println("1. View all students");
            System.out.println("2. Withdraw a student by ID");
            System.out.println("0. Exit");
            System.out.print("Enter choice: ");
            choice = input.nextInt();

            if (choice == 1) {
                for (Student s : students) {
                    System.out.println(s.getDetails());
                }
            } else if (choice == 2) {
                System.out.print("Enter student ID to withdraw: ");
                int targetId = input.nextInt();
                boolean found = false;
                for (Student s : students) {
                    if (s.id == targetId) {
                        s.withdraw();
                        found = true;
                        break;
                    }
                }
                if (!found) System.out.println("Student ID not found.");
            }
        } while (choice != 0);

        System.out.println("Goodbye!");
        input.close();
    }
}`,
          '',
          'Verified on OpenJDK 21: entering 2 -> 102 marks Lezan as Withdrawn cleanly.',
          'StudentEnrollMain.java',
          false,
          true
        )
      ]
    },

    // 2023–2024 Final Practical — 2nd Attempt (Student Grade Converter & Pass Counter)
    {
      id: 'iop-2023-2024-final-2nd-practical',
      year: '2023–2024',
      title: '2023–2024 Final Practical — 2nd Attempt (Grade Converter & Pass Count)',
      track: 'Practical',
      category: 'Final',
      badge: 'Final',
      date: '22/01/2024',
      code: 'IOP301',
      lecturer: 'Dr. Dana Farhad Doghramachi, Mr. Ibrahim Abdulkhaleq',
      questions: [
        openQ(
          'Step 1–4: Student Class (Getters/Setters, Pass Counter & Grade Conversion)',
          'Write a Student class that:\n1) Stores and retrieves ("student_name", "subject", "age", "degree") with get and set methods.\n2) Returns the number of passed students (degree >= 50).\n3) Prints student information.\n4) Prints student information with converted letter grade (90–100: "A", 80–89: "B", 70–79: "C", 60–69: "D", 50–59: "E", <50: "Fail").',
          `class Student {
    private String student_name;
    private String subject;
    private int age;
    private int degree;
    private static int passedCount = 0;

    public void setStudentInfo(String name, String subject, int age, int degree) {
        this.student_name = name;
        this.subject = subject;
        this.age = age;
        this.degree = degree;
        if (degree >= 50) {
            passedCount++;
        }
    }

    public String getStudentName() { return student_name; }
    public String getSubject() { return subject; }
    public int getAge() { return age; }
    public int getDegree() { return degree; }

    public static int getPassedStudentsCount() {
        return passedCount;
    }

    public void printInfo() {
        System.out.println("Name: " + student_name + " | Subject: " + subject + " | Age: " + age + " | Degree: " + degree);
    }

    public String convertToGrade() {
        if (degree >= 90) return "A";
        else if (degree >= 80) return "B";
        else if (degree >= 70) return "C";
        else if (degree >= 60) return "D";
        else if (degree >= 50) return "E";
        else return "Fail";
    }

    public void printInfoWithGrade() {
        System.out.println("Name: " + student_name + " | Subject: " + subject + " | Age: " + age + " | Degree: " + degree + " | Grade: " + convertToGrade());
    }
}`,
          '',
          'A static counter passedCount tracks total passed students across all Student instances cleanly.',
          'StudentGrade.java',
          false,
          true
        ),
        openQ(
          'Step 5: Complete Runnable Program (Register >= 3 Students & Call All Methods)',
          'Inside Main, register at least three students using the setter and call printInfo(), printInfoWithGrade(), and getPassedStudentsCount().',
          `class Student {
    private String student_name;
    private String subject;
    private int age;
    private int degree;
    private static int passedCount = 0;

    public void setStudentInfo(String name, String subject, int age, int degree) {
        this.student_name = name;
        this.subject = subject;
        this.age = age;
        this.degree = degree;
        if (degree >= 50) {
            passedCount++;
        }
    }

    public String getStudentName() { return student_name; }
    public String getSubject() { return subject; }
    public int getAge() { return age; }
    public int getDegree() { return degree; }

    public static int getPassedStudentsCount() {
        return passedCount;
    }

    public void printInfo() {
        System.out.println("Name: " + student_name + " | Subject: " + subject + " | Age: " + age + " | Degree: " + degree);
    }

    public String convertToGrade() {
        if (degree >= 90) return "A";
        else if (degree >= 80) return "B";
        else if (degree >= 70) return "C";
        else if (degree >= 60) return "D";
        else if (degree >= 50) return "E";
        else return "Fail";
    }

    public void printInfoWithGrade() {
        System.out.println("Name: " + student_name + " | Subject: " + subject + " | Age: " + age + " | Degree: " + degree + " | Grade: " + convertToGrade());
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.setStudentInfo("Ahmad", "OOP", 20, 92);

        Student s2 = new Student();
        s2.setStudentInfo("Lezan", "OOP", 21, 84);

        Student s3 = new Student();
        s3.setStudentInfo("Ali", "OOP", 20, 42);

        System.out.println("--- Student Info ---");
        s1.printInfo();
        s2.printInfo();
        s3.printInfo();

        System.out.println("--- Student Info With Grade ---");
        s1.printInfoWithGrade();
        s2.printInfoWithGrade();
        s3.printInfoWithGrade();

        System.out.println("Total Passed Students: " + Student.getPassedStudentsCount());
    }
}`,
          '',
          'Verified on OpenJDK 21: prints Ahmad (Grade A), Lezan (Grade B), Ali (Fail), and Total Passed Students: 2.',
          'MainGrade2024.java',
          false,
          true
        )
      ]
    },

    // 2023–2024 Final Practical — 1st Attempt (2D Array Student Records & Method Overloading)
    {
      id: 'iop-2023-2024-final-1st-practical',
      year: '2023–2024',
      title: '2023–2024 Final Practical — 1st Attempt (2D Array & Overloading)',
      track: 'Practical',
      category: 'Final',
      badge: 'Final',
      date: '17/12/2023',
      code: 'IOP301',
      lecturer: 'Dr. Dana Farhad Doghramachi, Ibrahim Abdulkhaleq',
      questions: [
        openQ(
          'Step 1–4: Student Class with 2D Array, Overloaded getStudents(), Filter & Update',
          'Create class Student storing ("StudentId", "StudentName", "Subject", "Grade", "Dept") in a 2D String[][] array with:\n• Constructor taking int numStudents\n• addStudent(...) to insert into array\n• Overloaded getStudents() (all) and getStudents(dept) (specific department)\n• getNumberOfStudents(subject, grade) returning count\n• updateStudent(id, newGrade) updating grade by ID.',
          `class Student {
    String[][] students;
    int count = 0;

    public Student(int numStudents) {
        students = new String[numStudents][5]; // StudentId, StudentName, Subject, Grade, Dept
    }

    public void addStudent(String id, String name, String subject, String grade, String dept) {
        if (count < students.length) {
            students[count][0] = id;
            students[count][1] = name;
            students[count][2] = subject;
            students[count][3] = grade;
            students[count][4] = dept;
            count++;
        }
    }

    // Overloaded: show all students
    public void getStudents() {
        for (int i = 0; i < count; i++) {
            System.out.println(students[i][0] + " | " + students[i][1] + " | " + students[i][2] + " | " + students[i][3] + " | " + students[i][4]);
        }
    }

    // Overloaded: show students in a specific department
    public void getStudents(String dept) {
        for (int i = 0; i < count; i++) {
            if (students[i][4].equalsIgnoreCase(dept)) {
                System.out.println(students[i][0] + " | " + students[i][1] + " | " + students[i][2] + " | " + students[i][3] + " | " + students[i][4]);
            }
        }
    }

    public int getNumberOfStudents(String subject, String grade) {
        int matches = 0;
        for (int i = 0; i < count; i++) {
            if (students[i][2].equalsIgnoreCase(subject) && students[i][3].equalsIgnoreCase(grade)) {
                matches++;
            }
        }
        return matches;
    }

    public void updateStudent(String id, String newGrade) {
        for (int i = 0; i < count; i++) {
            if (students[i][0].equals(id)) {
                students[i][3] = newGrade;
                System.out.println("Updated student " + id + " grade to " + newGrade);
                return;
            }
        }
    }
}`,
          '',
          'Use String[numStudents][5] so all 5 columns (ID, Name, Subject, Grade, Dept) live cleanly in one 2D array.',
          'Student2D.java',
          false,
          true
        ),
        openQ(
          'Step 5: Complete Runnable Program (Enter 4 Students & Call All Methods)',
          'Inside Main, read 4 students from the keyboard using Scanner and invoke getStudents(), getStudents(dept), getNumberOfStudents(subject, grade), and updateStudent(id, newGrade).',
          `import java.util.Scanner;

class Student {
    String[][] students;
    int count = 0;

    public Student(int numStudents) {
        students = new String[numStudents][5];
    }

    public void addStudent(String id, String name, String subject, String grade, String dept) {
        if (count < students.length) {
            students[count][0] = id;
            students[count][1] = name;
            students[count][2] = subject;
            students[count][3] = grade;
            students[count][4] = dept;
            count++;
        }
    }

    public void getStudents() {
        for (int i = 0; i < count; i++) {
            System.out.println(students[i][0] + " | " + students[i][1] + " | " + students[i][2] + " | " + students[i][3] + " | " + students[i][4]);
        }
    }

    public void getStudents(String dept) {
        for (int i = 0; i < count; i++) {
            if (students[i][4].equalsIgnoreCase(dept)) {
                System.out.println(students[i][0] + " | " + students[i][1] + " | " + students[i][2] + " | " + students[i][3] + " | " + students[i][4]);
            }
        }
    }

    public int getNumberOfStudents(String subject, String grade) {
        int matches = 0;
        for (int i = 0; i < count; i++) {
            if (students[i][2].equalsIgnoreCase(subject) && students[i][3].equalsIgnoreCase(grade)) {
                matches++;
            }
        }
        return matches;
    }

    public void updateStudent(String id, String newGrade) {
        for (int i = 0; i < count; i++) {
            if (students[i][0].equals(id)) {
                students[i][3] = newGrade;
                System.out.println("Updated student " + id + " grade to " + newGrade);
                return;
            }
        }
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        Student s = new Student(4);

        for (int i = 0; i < 4; i++) {
            System.out.println("--- Enter Student " + (i + 1) + " ---");
            System.out.print("ID: ");      String id = input.nextLine();
            System.out.print("Name: ");    String name = input.nextLine();
            System.out.print("Subject: "); String subject = input.nextLine();
            System.out.print("Grade: ");   String grade = input.nextLine();
            System.out.print("Dept: ");    String dept = input.nextLine();
            s.addStudent(id, name, subject, grade, dept);
        }

        System.out.println("\\nAll Students:");
        s.getStudents();

        System.out.println("\\nISE Students:");
        s.getStudents("ISE");

        System.out.println("\\nOOP Grade A Count: " + s.getNumberOfStudents("OOP", "A"));

        s.updateStudent("2", "A");
        System.out.println("\\nAfter Update:");
        s.getStudents();

        input.close();
    }
}`,
          '',
          'Verified on OpenJDK 21: entering 4 students lists all 4, filters ISE students, counts OOP grade A matches, and updates student 2 to grade A.',
          'Main2DStudent.java',
          false,
          true
        )
      ]
    },

    // =========================================================================
    // 18. 2026–2027 Final Practical — 1st Attempt (Group A: Library Book System)
    // =========================================================================
    {
      id: 'iop-2026-2027-final-1st-practical-a',
      year: '2026–2027',
      title: '2026–2027 Final Practical — 1st Attempt (Group A: Library Book System)',
      track: 'Practical',
      category: 'Final',
      badge: 'Final',
      date: '08/12/2026',
      code: 'OOP (A)',
      lecturer: 'Dr. Dana Farhad, Glena Azeez, Hezha Ahmad',
      questions: [
        openQ(
          'Steps 1–3: Book Class, Constructor & Methods',
          'Write a class called Book with:\n1) 4 attributes: int id, String name, boolean available, String[] authors.\n2) Constructor taking (id, name, available, authors) and assigning them to the class attributes.\n3) Three methods inside Book:\n   A. getAuthorCount(): int — returns the number of authors.\n   B. printAuthors(): void — prints each author in the format: Author: author name\n   C. hasAuthor(String authorName): boolean — returns true if the book has the given author, otherwise false.',
          `class Book {
    int id;
    String name;
    boolean available;
    String[] authors;

    public Book(int id, String name, boolean available, String[] authors) {
        this.id = id;
        this.name = name;
        this.available = available;
        this.authors = authors;
    }

    public int getAuthorCount() {
        return authors.length;
    }

    public void printAuthors() {
        for (int i = 0; i < authors.length; i++) {
            System.out.println("Author: " + authors[i]);
        }
    }

    public boolean hasAuthor(String authorName) {
        for (int i = 0; i < authors.length; i++) {
            if (authors[i].equalsIgnoreCase(authorName)) {
                return true;
            }
        }
        return false;
    }
}`,
          '',
          'Use equalsIgnoreCase() (or equals()) rather than == when comparing String author names in Java.',
          'Book.java',
          false,
          true
        ),
        openQ(
          'Steps 4–7: LibraryDemo Complete Runnable Program',
          'Create a second class named LibraryDemo with main():\n4) Create an ArrayList of books and add at least 2 Book objects.\n5) Display Results: print all books including author count and author names.\n6) Display Available Books: print available books only.\n7) Search Books:\n   • Print books written by a given author (e.g. "James Gosling").\n   • Search for a book by its ID and print its information, or print "Not found".',
          `import java.util.ArrayList;

class Book {
    int id;
    String name;
    boolean available;
    String[] authors;

    public Book(int id, String name, boolean available, String[] authors) {
        this.id = id;
        this.name = name;
        this.available = available;
        this.authors = authors;
    }

    public int getAuthorCount() {
        return authors.length;
    }

    public void printAuthors() {
        for (int i = 0; i < authors.length; i++) {
            System.out.println("Author: " + authors[i]);
        }
    }

    public boolean hasAuthor(String authorName) {
        for (int i = 0; i < authors.length; i++) {
            if (authors[i].equalsIgnoreCase(authorName)) {
                return true;
            }
        }
        return false;
    }
}

public class LibraryDemo {
    public static void main(String[] args) {
        // 4. Create an ArrayList of books and add at least 2 Book objects
        ArrayList<Book> books = new ArrayList<>();
        books.add(new Book(101, "The Java Language", true, new String[]{"James Gosling", "Bill Joy"}));
        books.add(new Book(102, "Clean Code", false, new String[]{"Robert C. Martin"}));
        books.add(new Book(103, "Java OOP Essentials", true, new String[]{"James Gosling", "Dana Farhad"}));

        // 5. Display Results (all books, author count, and author names)
        System.out.println("=== All Books ===");
        for (Book b : books) {
            System.out.println("ID: " + b.id + " | Name: " + b.name + " | Available: " + b.available + " | Authors Count: " + b.getAuthorCount());
            b.printAuthors();
        }

        // 6. Display Available Books only
        System.out.println("\\n=== Available Books ===");
        for (Book b : books) {
            if (b.available) {
                System.out.println("ID: " + b.id + " | Name: " + b.name + " | Authors Count: " + b.getAuthorCount());
            }
        }

        // 7a. Search Books by Author
        String searchAuthor = "James Gosling";
        System.out.println("\\n=== Books by " + searchAuthor + " ===");
        for (Book b : books) {
            if (b.hasAuthor(searchAuthor)) {
                System.out.println("ID: " + b.id + " | Name: " + b.name);
            }
        }

        // 7b. Search for a book by ID (or print "Not found")
        int searchId = 102;
        System.out.println("\\n=== Search Book by ID: " + searchId + " ===");
        boolean found = false;
        for (Book b : books) {
            if (b.id == searchId) {
                System.out.println("Found -> ID: " + b.id + " | Name: " + b.name + " | Available: " + b.available);
                b.printAuthors();
                found = true;
                break;
            }
        }
        if (!found) {
            System.out.println("Not found");
        }
    }
}`,
          '',
          'Compiled & verified on OpenJDK 21: prints all 3 books with authors, filters to 2 available books (101 & 103), matches 2 books by "James Gosling", and finds book ID 102 (prints "Not found" if no ID matches).',
          'LibraryDemo.java',
          false,
          true
        )
      ]
    },

    // =========================================================================
    // 19. 2026–2027 Final Practical — 1st Attempt (Group B: School Staff System)
    // =========================================================================
    {
      id: 'iop-2026-2027-final-1st-practical-b',
      year: '2026–2027',
      title: '2026–2027 Final Practical — 1st Attempt (Group B: School Staff System)',
      track: 'Practical',
      category: 'Final',
      badge: 'Final',
      date: '08/12/2026',
      code: 'OOP (B)',
      lecturer: 'Dr. Dana Farhad, Glena Azeez, Hezha Ahmad',
      questions: [
        openQ(
          'Steps 1–3: Teacher Class, Constructor & Methods',
          'Write a class called Teacher with:\n1) 4 attributes: int id, String name, boolean fullTime, String[] subjects.\n2) Constructor taking (id, name, fullTime, subjects) and assigning them to the class attributes.\n3) Three methods inside Teacher:\n   A. getSubjectCount(): int — returns the number of subjects.\n   B. printSubjects(): void — prints each subject in the format: Subject: subject name\n   C. teachesSubject(String subject): boolean — returns true if the teacher teaches the given subject, otherwise false.',
          `class Teacher {
    int id;
    String name;
    boolean fullTime;
    String[] subjects;

    public Teacher(int id, String name, boolean fullTime, String[] subjects) {
        this.id = id;
        this.name = name;
        this.fullTime = fullTime;
        this.subjects = subjects;
    }

    public int getSubjectCount() {
        return subjects.length;
    }

    public void printSubjects() {
        for (int i = 0; i < subjects.length; i++) {
            System.out.println("Subject: " + subjects[i]);
        }
    }

    public boolean teachesSubject(String subject) {
        for (int i = 0; i < subjects.length; i++) {
            if (subjects[i].equalsIgnoreCase(subject)) {
                return true;
            }
        }
        return false;
    }
}`,
          '',
          'No Scanner is needed — instantiate Teacher objects directly in SchoolDemo and use equalsIgnoreCase() inside teachesSubject().',
          'Teacher.java',
          false,
          true
        ),
        openQ(
          'Steps 4–7: SchoolDemo Complete Runnable Program',
          'Create a second class named SchoolDemo with main():\n4) Create an ArrayList of teachers and add at least 2 Teacher objects.\n5) Display Results: print all teachers including subject count and subject names.\n6) Display Full-time Teachers: print full-time teachers only.\n7) Search Teachers:\n   • Print teachers who teach a given subject (e.g. "Java").\n   • Search for a teacher by its ID and print its information, or print "Not found".',
          `import java.util.ArrayList;

class Teacher {
    int id;
    String name;
    boolean fullTime;
    String[] subjects;

    public Teacher(int id, String name, boolean fullTime, String[] subjects) {
        this.id = id;
        this.name = name;
        this.fullTime = fullTime;
        this.subjects = subjects;
    }

    public int getSubjectCount() {
        return subjects.length;
    }

    public void printSubjects() {
        for (int i = 0; i < subjects.length; i++) {
            System.out.println("Subject: " + subjects[i]);
        }
    }

    public boolean teachesSubject(String subject) {
        for (int i = 0; i < subjects.length; i++) {
            if (subjects[i].equalsIgnoreCase(subject)) {
                return true;
            }
        }
        return false;
    }
}

public class SchoolDemo {
    public static void main(String[] args) {
        // 4. Create an ArrayList of teachers and add at least 2 Teacher objects
        ArrayList<Teacher> teachers = new ArrayList<>();
        teachers.add(new Teacher(201, "Dr. Dana Farhad", true, new String[]{"Java", "OOP", "Data Structures"}));
        teachers.add(new Teacher(202, "Glena Azeez", false, new String[]{"Web Design", "Java"}));
        teachers.add(new Teacher(203, "Hezha Ahmad", true, new String[]{"Database", "Networking"}));

        // 5. Display Results (all teachers, subject count, and subject names)
        System.out.println("=== All Teachers ===");
        for (Teacher t : teachers) {
            System.out.println("ID: " + t.id + " | Name: " + t.name + " | Full-time: " + t.fullTime + " | Subjects Count: " + t.getSubjectCount());
            t.printSubjects();
        }

        // 6. Display Full-time Teachers only
        System.out.println("\\n=== Full-time Teachers ===");
        for (Teacher t : teachers) {
            if (t.fullTime) {
                System.out.println("ID: " + t.id + " | Name: " + t.name + " | Subjects Count: " + t.getSubjectCount());
            }
        }

        // 7a. Search Teachers by Subject
        String searchSubject = "Java";
        System.out.println("\\n=== Teachers Teaching " + searchSubject + " ===");
        for (Teacher t : teachers) {
            if (t.teachesSubject(searchSubject)) {
                System.out.println("ID: " + t.id + " | Name: " + t.name);
            }
        }

        // 7b. Search for a teacher by ID (or print "Not found")
        int searchId = 202;
        System.out.println("\\n=== Search Teacher by ID: " + searchId + " ===");
        boolean found = false;
        for (Teacher t : teachers) {
            if (t.id == searchId) {
                System.out.println("Found -> ID: " + t.id + " | Name: " + t.name + " | Full-time: " + t.fullTime);
                t.printSubjects();
                found = true;
                break;
            }
        }
        if (!found) {
            System.out.println("Not found");
        }
    }
}`,
          '',
          'Compiled & verified on OpenJDK 21: lists all 3 teachers with subject counts, filters to 2 full-time teachers (201 & 203), finds 2 teachers teaching "Java", and locates teacher ID 202 (prints "Not found" if ID does not exist).',
          'SchoolDemo.java',
          false,
          true
        )
      ]
    }
  ];
};
