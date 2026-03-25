// Advanced AI Engine for LION AI - Complete Programming Knowledge Base
export class LionAIEngine {
  private conversations: Map<string, any[]> = new Map();
  private knowledgeBase: Map<string, any> = new Map();

  constructor() {
    this.initializeKnowledgeBase();
  }

  // Initialize comprehensive knowledge base
  private initializeKnowledgeBase() {
    // Programming Languages Knowledge
    this.knowledgeBase.set('programming', {
      javascript: {
        syntax: 'JavaScript syntax, ES6+ features, async/await, promises, closures',
        frameworks: 'React, Vue, Angular, Node.js, Express, Next.js',
        concepts: 'Hoisting, prototypes, event loop, DOM manipulation'
      },
      python: {
        syntax: 'Python syntax, decorators, generators, list comprehensions',
        frameworks: 'Django, Flask, FastAPI, Pandas, NumPy, TensorFlow',
        concepts: 'OOP, functional programming, data structures, algorithms'
      },
      java: {
        syntax: 'Java syntax, generics, streams, lambda expressions',
        frameworks: 'Spring, Hibernate, Maven, Gradle',
        concepts: 'OOP, multithreading, JVM, garbage collection'
      },
      cpp: {
        syntax: 'C++ syntax, templates, STL, smart pointers',
        concepts: 'Memory management, RAII, polymorphism, inheritance'
      },
      csharp: {
        syntax: 'C# syntax, LINQ, async/await, generics',
        frameworks: '.NET, ASP.NET, Entity Framework, Blazor',
        concepts: 'OOP, delegates, events, garbage collection'
      },
      go: {
        syntax: 'Go syntax, goroutines, channels, interfaces',
        concepts: 'Concurrency, error handling, packages'
      },
      rust: {
        syntax: 'Rust syntax, ownership, borrowing, lifetimes',
        concepts: 'Memory safety, pattern matching, traits'
      },
      php: {
        syntax: 'PHP syntax, namespaces, traits, closures',
        frameworks: 'Laravel, Symfony, CodeIgniter',
        concepts: 'Web development, sessions, databases'
      },
      ruby: {
        syntax: 'Ruby syntax, blocks, metaprogramming',
        frameworks: 'Ruby on Rails, Sinatra',
        concepts: 'OOP, duck typing, gems'
      },
      swift: {
        syntax: 'Swift syntax, optionals, protocols, closures',
        frameworks: 'SwiftUI, UIKit, Combine',
        concepts: 'iOS development, memory management'
      },
      kotlin: {
        syntax: 'Kotlin syntax, null safety, coroutines',
        frameworks: 'Android development, Spring Boot',
        concepts: 'Interoperability with Java, functional programming'
      },
      typescript: {
        syntax: 'TypeScript syntax, interfaces, generics, decorators',
        concepts: 'Type safety, compilation, JavaScript enhancement'
      }
    });

    // Web Technologies
    this.knowledgeBase.set('web', {
      html: 'HTML5 semantic elements, forms, accessibility, SEO',
      css: 'CSS3, Flexbox, Grid, animations, responsive design, preprocessors',
      react: 'Components, hooks, state management, JSX, virtual DOM',
      vue: 'Vue.js components, directives, Vuex, Vue Router',
      angular: 'Angular components, services, dependency injection, RxJS'
    });

    // Databases
    this.knowledgeBase.set('databases', {
      sql: 'SQL queries, joins, indexes, normalization, stored procedures',
      mysql: 'MySQL specific features, optimization, replication',
      postgresql: 'PostgreSQL advanced features, JSON support, extensions',
      mongodb: 'NoSQL, document databases, aggregation, indexing',
      redis: 'In-memory databases, caching, pub/sub'
    });

    // DevOps and Tools
    this.knowledgeBase.set('devops', {
      git: 'Version control, branching, merging, workflows',
      docker: 'Containerization, Dockerfile, Docker Compose',
      kubernetes: 'Container orchestration, pods, services, deployments',
      aws: 'Cloud services, EC2, S3, Lambda, RDS',
      linux: 'Command line, shell scripting, system administration'
    });

    // Data Science and AI
    this.knowledgeBase.set('datascience', {
      machinelearning: 'Algorithms, supervised/unsupervised learning, neural networks',
      statistics: 'Statistical analysis, probability, hypothesis testing',
      dataanalysis: 'Data cleaning, visualization, pandas, numpy'
    });
  }

  // Mathematical calculation engine
  private evaluateExpression(expression: string): string {
    try {
      // Clean the expression
      const cleanExpression = expression
        .replace(/[^0-9+\-*/().\s]/g, '')
        .replace(/\s+/g, '');

      // Basic security check
      if (!/^[0-9+\-*/().\s]+$/.test(cleanExpression)) {
        throw new Error('Invalid mathematical expression');
      }

      // Evaluate using Function constructor (safer than eval)
      const result = Function(`"use strict"; return (${cleanExpression})`)();
      
      if (typeof result !== 'number' || !isFinite(result)) {
        throw new Error('Invalid calculation result');
      }

      return result.toString();
    } catch (error) {
      throw new Error('Unable to calculate this expression');
    }
  }

  // Advanced mathematical operations
  private handleAdvancedMath(input: string): string | null {
    const mathPatterns = [
      { pattern: /square root of (\d+(?:\.\d+)?)/i, fn: (n: number) => Math.sqrt(n) },
      { pattern: /(\d+(?:\.\d+)?)\s*\^\s*(\d+(?:\.\d+)?)/g, fn: (base: number, exp: number) => Math.pow(base, exp) },
      { pattern: /sin\((\d+(?:\.\d+)?)\)/i, fn: (n: number) => Math.sin(n * Math.PI / 180) },
      { pattern: /cos\((\d+(?:\.\d+)?)\)/i, fn: (n: number) => Math.cos(n * Math.PI / 180) },
      { pattern: /tan\((\d+(?:\.\d+)?)\)/i, fn: (n: number) => Math.tan(n * Math.PI / 180) },
      { pattern: /log\((\d+(?:\.\d+)?)\)/i, fn: (n: number) => Math.log10(n) },
      { pattern: /ln\((\d+(?:\.\d+)?)\)/i, fn: (n: number) => Math.log(n) },
      { pattern: /factorial of (\d+)/i, fn: (n: number) => this.factorial(n) },
      { pattern: /(\d+)!/g, fn: (n: number) => this.factorial(n) },
    ];

    for (const { pattern, fn } of mathPatterns) {
      const match = input.match(pattern);
      if (match) {
        try {
          const nums = match.slice(1).map(Number);
          const result = fn(...nums);
          return `The result is **${result}**`;
        } catch (error) {
          return 'Unable to calculate this expression';
        }
      }
    }

    return null;
  }

  // Factorial calculation
  private factorial(n: number): number {
    if (n < 0) throw new Error('Factorial of negative number is undefined');
    if (n === 0 || n === 1) return 1;
    if (n > 170) throw new Error('Number too large for factorial calculation');
    
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  }

  // Programming language specific responses
  private handleProgrammingQuery(input: string): string | null {
    const lowerInput = input.toLowerCase();

    // JavaScript queries
    if (/javascript|js|node\.?js|react|vue|angular/.test(lowerInput)) {
      if (/function|arrow function/.test(lowerInput)) {
        return `**JavaScript Functions:**

**Regular Function:**
\`\`\`javascript
function greet(name) {
    return "Hello, " + name + "!";
}
\`\`\`

**Arrow Function:**
\`\`\`javascript
const greet = (name) => {
    return \`Hello, \${name}!\`;
}

// Or shorter:
const greet = name => \`Hello, \${name}!\`;
\`\`\`

**Key Differences:**
• Arrow functions don't have their own \`this\`
• Cannot be used as constructors
• More concise syntax for simple functions`;
      }

      if (/async|await|promise/.test(lowerInput)) {
        return `**JavaScript Async/Await:**

\`\`\`javascript
// Using Promises
function fetchData() {
    return fetch('/api/data')
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.error(error));
}

// Using Async/Await
async function fetchData() {
    try {
        const response = await fetch('/api/data');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}
\`\`\`

**Benefits of Async/Await:**
• Cleaner, more readable code
• Better error handling with try/catch
• Avoids callback hell`;
      }

      return `**JavaScript** is a versatile programming language used for:

• **Frontend Development:** React, Vue, Angular
• **Backend Development:** Node.js, Express
• **Mobile Apps:** React Native
• **Desktop Apps:** Electron

**Key Features:**
• Dynamic typing
• First-class functions
• Prototype-based OOP
• Event-driven programming
• Asynchronous programming with Promises/Async-Await`;
    }

    // Python queries
    if (/python|django|flask|pandas|numpy/.test(lowerInput)) {
      if (/list comprehension/.test(lowerInput)) {
        return `**Python List Comprehensions:**

\`\`\`python
# Basic syntax: [expression for item in iterable]
numbers = [1, 2, 3, 4, 5]
squares = [x**2 for x in numbers]
# Result: [1, 4, 9, 16, 25]

# With condition
even_squares = [x**2 for x in numbers if x % 2 == 0]
# Result: [4, 16]

# Nested comprehensions
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flattened = [num for row in matrix for num in row]
# Result: [1, 2, 3, 4, 5, 6, 7, 8, 9]
\`\`\``;
      }

      if (/decorator/.test(lowerInput)) {
        return `**Python Decorators:**

\`\`\`python
# Basic decorator
def my_decorator(func):
    def wrapper(*args, **kwargs):
        print("Before function call")
        result = func(*args, **kwargs)
        print("After function call")
        return result
    return wrapper

@my_decorator
def greet(name):
    return f"Hello, {name}!"

# Usage
greet("Alice")  # Prints before/after messages

# Decorator with parameters
def repeat(times):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def say_hello():
    print("Hello!")
\`\`\``;
      }

      return `**Python** is a powerful, readable programming language:

**Popular Frameworks:**
• **Web:** Django, Flask, FastAPI
• **Data Science:** Pandas, NumPy, Matplotlib
• **Machine Learning:** TensorFlow, PyTorch, Scikit-learn
• **GUI:** Tkinter, PyQt, Kivy

**Key Features:**
• Clean, readable syntax
• Extensive standard library
• Strong community support
• Cross-platform compatibility
• Excellent for beginners and experts`;
    }

    // Java queries
    if (/java(?!script)|spring|hibernate/.test(lowerInput)) {
      if (/oop|object.oriented/.test(lowerInput)) {
        return `**Java Object-Oriented Programming:**

\`\`\`java
// Class definition
public class Car {
    private String brand;
    private int year;
    
    // Constructor
    public Car(String brand, int year) {
        this.brand = brand;
        this.year = year;
    }
    
    // Getter methods
    public String getBrand() { return brand; }
    public int getYear() { return year; }
    
    // Method
    public void start() {
        System.out.println(brand + " is starting...");
    }
}

// Inheritance
public class ElectricCar extends Car {
    private int batteryCapacity;
    
    public ElectricCar(String brand, int year, int battery) {
        super(brand, year);
        this.batteryCapacity = battery;
    }
    
    @Override
    public void start() {
        System.out.println("Electric " + getBrand() + " starting silently...");
    }
}
\`\`\`

**OOP Principles:**
• **Encapsulation:** Private fields, public methods
• **Inheritance:** Extending classes
• **Polymorphism:** Method overriding
• **Abstraction:** Abstract classes and interfaces`;
      }

      return `**Java** is a robust, platform-independent language:

**Popular Frameworks:**
• **Web:** Spring Boot, Spring MVC
• **ORM:** Hibernate, JPA
• **Build Tools:** Maven, Gradle
• **Testing:** JUnit, Mockito

**Key Features:**
• Write once, run anywhere (WORA)
• Strong type system
• Automatic memory management
• Rich ecosystem and libraries
• Enterprise-grade applications`;
    }

    // C++ queries
    if (/c\+\+|cpp/.test(lowerInput)) {
      if (/pointer|memory/.test(lowerInput)) {
        return `**C++ Pointers and Memory Management:**

\`\`\`cpp
#include <memory>

// Raw pointers (use with caution)
int* ptr = new int(42);
delete ptr;  // Don't forget to delete!

// Smart pointers (recommended)
std::unique_ptr<int> uniquePtr = std::make_unique<int>(42);
std::shared_ptr<int> sharedPtr = std::make_shared<int>(42);

// Arrays
int arr[5] = {1, 2, 3, 4, 5};
int* arrPtr = arr;  // Points to first element

// Dynamic arrays
int* dynamicArr = new int[10];
delete[] dynamicArr;  // Use delete[] for arrays

// Modern C++ with vectors (preferred)
std::vector<int> vec = {1, 2, 3, 4, 5};
\`\`\`

**Best Practices:**
• Use smart pointers instead of raw pointers
• Follow RAII (Resource Acquisition Is Initialization)
• Prefer containers over raw arrays
• Always match new/delete and new[]/delete[]`;
      }

      return `**C++** is a powerful systems programming language:

**Key Features:**
• Low-level memory control
• High performance
• Object-oriented and generic programming
• Standard Template Library (STL)
• Direct hardware access

**Common Use Cases:**
• System software
• Game development
• Embedded systems
• High-performance applications
• Operating systems`;
    }

    // Database queries
    if (/sql|database|mysql|postgresql|mongodb/.test(lowerInput)) {
      if (/join/.test(lowerInput)) {
        return `**SQL Joins:**

\`\`\`sql
-- INNER JOIN (returns matching records)
SELECT users.name, orders.total
FROM users
INNER JOIN orders ON users.id = orders.user_id;

-- LEFT JOIN (all records from left table)
SELECT users.name, orders.total
FROM users
LEFT JOIN orders ON users.id = orders.user_id;

-- RIGHT JOIN (all records from right table)
SELECT users.name, orders.total
FROM users
RIGHT JOIN orders ON users.id = orders.user_id;

-- FULL OUTER JOIN (all records from both tables)
SELECT users.name, orders.total
FROM users
FULL OUTER JOIN orders ON users.id = orders.user_id;
\`\`\`

**Join Types:**
• **INNER:** Only matching records
• **LEFT:** All from left + matching from right
• **RIGHT:** All from right + matching from left
• **FULL OUTER:** All records from both tables`;
      }

      return `**SQL and Databases:**

**Popular Database Systems:**
• **Relational:** MySQL, PostgreSQL, SQLite, SQL Server
• **NoSQL:** MongoDB, Redis, Cassandra, DynamoDB
• **Graph:** Neo4j, Amazon Neptune
• **Time-series:** InfluxDB, TimescaleDB

**SQL Fundamentals:**
• SELECT, INSERT, UPDATE, DELETE
• Joins and relationships
• Indexes for performance
• Stored procedures and functions
• Transactions and ACID properties`;
    }

    return null;
  }

  // Enhanced contextual response generation
  private generateContextualResponse(input: string): string {
    const lowerInput = input.toLowerCase();

    // Check for programming queries first
    const programmingResponse = this.handleProgrammingQuery(input);
    if (programmingResponse) {
      return programmingResponse;
    }

    // Greeting responses
    if (/^(hi|hello|hey|good morning|good afternoon|good evening)/.test(lowerInput)) {
      return "Hello! I'm **LION AI**, your advanced AI assistant. I can help you with:\n\n• **Programming** in any language (Python, JavaScript, Java, C++, etc.)\n• **Mathematical calculations** and complex equations\n• **Web development** (HTML, CSS, React, Node.js)\n• **Database queries** and design\n• **Algorithms** and data structures\n• **DevOps** and cloud technologies\n\nWhat would you like to explore today?";
    }

    // Math-related queries
    if (/calculate|compute|solve|math|equation|formula/.test(lowerInput)) {
      return "I'd be happy to help with calculations! I can handle:\n\n• **Basic arithmetic:** 2 + 2, 15 * 8, 100 / 4\n• **Advanced functions:** square root of 16, sin(30), log(100)\n• **Complex expressions:** (5 + 3) * 2^3 - 10\n• **Factorials:** 5! or factorial of 5\n• **Scientific calculations:** trigonometry, logarithms\n\nWhat would you like me to calculate?";
    }

    // Programming questions
    if (/code|programming|javascript|python|react|html|css|java|cpp|c\+\+/.test(lowerInput)) {
      return "I can help with programming in any language! Here's what I cover:\n\n**Languages:** Python, JavaScript, Java, C++, C#, Go, Rust, PHP, Ruby, Swift, Kotlin\n**Web Tech:** HTML, CSS, React, Vue, Angular, Node.js\n**Databases:** SQL, MySQL, PostgreSQL, MongoDB\n**DevOps:** Git, Docker, Kubernetes, AWS\n\nWhat specific programming topic would you like help with?";
    }

    // Algorithm questions
    if (/algorithm|data structure|sorting|searching/.test(lowerInput)) {
      return "I can explain algorithms and data structures! Topics include:\n\n**Data Structures:**\n• Arrays, Linked Lists, Stacks, Queues\n• Trees, Graphs, Hash Tables\n• Heaps, Tries, Sets, Maps\n\n**Algorithms:**\n• Sorting (Quick, Merge, Bubble, etc.)\n• Searching (Binary, Linear, DFS, BFS)\n• Dynamic Programming\n• Graph algorithms\n\nWhich algorithm or data structure would you like to learn about?";
    }

    // Web development
    if (/web development|frontend|backend|fullstack/.test(lowerInput)) {
      return "I can guide you through web development! Here's what I cover:\n\n**Frontend:**\n• HTML5, CSS3, JavaScript ES6+\n• React, Vue.js, Angular\n• Responsive design, animations\n• State management, routing\n\n**Backend:**\n• Node.js, Express, Python Django/Flask\n• RESTful APIs, GraphQL\n• Authentication, security\n• Database integration\n\n**DevOps:**\n• Git, CI/CD, Docker\n• Cloud deployment (AWS, Vercel, Netlify)\n\nWhat aspect of web development interests you?";
    }

    // General knowledge
    if (/what is|define|explain|tell me about/.test(lowerInput)) {
      return "I can explain concepts across many domains:\n\n• **Programming & Technology**\n• **Mathematics & Science**\n• **Web Development**\n• **Data Science & AI**\n• **Software Engineering**\n• **Computer Science Theory**\n\nCould you be more specific about what you'd like to know?";
    }

    // Help requests
    if (/help|assist|support/.test(lowerInput)) {
      return "I'm here to help! I'm **LION AI**, and I can assist with:\n\n🔢 **Mathematics:** Calculations, equations, advanced math functions\n💻 **Programming:** All major languages, frameworks, best practices\n🌐 **Web Development:** Frontend, backend, full-stack solutions\n🗄️ **Databases:** SQL, NoSQL, query optimization\n⚙️ **DevOps:** Git, Docker, cloud deployment\n🧠 **Algorithms:** Data structures, problem-solving techniques\n📊 **Data Science:** Analysis, machine learning concepts\n\nWhat specific area would you like help with?";
    }

    // Default response for unclear queries
    return "I'm ready to help with programming, mathematics, web development, and much more! Could you provide more details about what you'd like to know? \n\nFor example:\n• Ask me to calculate something: \"What's 15 * 8?\"\n• Programming questions: \"How do I create a function in Python?\"\n• Web development: \"Explain React hooks\"\n• Algorithms: \"How does binary search work?\"";
  }

  // Main response processing
  async processInput(input: string, conversationId: string): Promise<string> {
    const trimmedInput = input.trim();
    
    if (!trimmedInput) {
      return "I'm ready to help! Please ask me anything about programming, mathematics, or technology.";
    }

    // Store conversation context
    if (!this.conversations.has(conversationId)) {
      this.conversations.set(conversationId, []);
    }
    this.conversations.get(conversationId)!.push({ role: 'user', content: trimmedInput });

    try {
      // Check for mathematical expressions first
      if (/[\d+\-*/().]/.test(trimmedInput) && !/^[a-zA-Z]/.test(trimmedInput.trim())) {
        try {
          const result = this.evaluateExpression(trimmedInput);
          const response = `The calculation result is: **${result}**`;
          this.conversations.get(conversationId)!.push({ role: 'assistant', content: response });
          return response;
        } catch (error) {
          // Fall through to other processing
        }
      }

      // Check for advanced mathematical operations
      const advancedMathResult = this.handleAdvancedMath(trimmedInput);
      if (advancedMathResult) {
        this.conversations.get(conversationId)!.push({ role: 'assistant', content: advancedMathResult });
        return advancedMathResult;
      }

      // Generate contextual response
      const response = this.generateContextualResponse(trimmedInput);
      this.conversations.get(conversationId)!.push({ role: 'assistant', content: response });
      return response;

    } catch (error) {
      const errorResponse = "I encountered an issue processing your request. Could you please try rephrasing your question or calculation?";
      this.conversations.get(conversationId)!.push({ role: 'assistant', content: errorResponse });
      return errorResponse;
    }
  }
}

export const lionAI = new LionAIEngine();