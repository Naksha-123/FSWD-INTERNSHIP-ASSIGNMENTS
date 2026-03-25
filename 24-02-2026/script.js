
// ============================================
// COMPLETE CALCULATOR SUITE
// All calculator types in one file
// ============================================

const CalculatorSuite = {
    // Current calculator instance
    currentCalc: null,
    
    // ========================================
    // 1. BASIC CALCULATOR
    // ========================================
    basicCalculator() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     BASIC CALCULATOR           ║");
        console.log("╚════════════════════════════════╝");
        
        const num1 = parseFloat(prompt("Enter first number:"));
        const num2 = parseFloat(prompt("Enter second number:"));
        const operator = prompt("Enter operator (+, -, *, /):");
        
        let result;
        
        switch(operator) {
            case '+':
                result = num1 + num2;
                break;
            case '-':
                result = num1 - num2;
                break;
            case '*':
                result = num1 * num2;
                break;
            case '/':
                result = num2 !== 0 ? num1 / num2 : "Error: Division by zero";
                break;
            default:
                result = "Invalid operator";
        }
        
        console.log(`\n📊 Result: ${num1} ${operator} ${num2} = ${result}`);
        return result;
    },

    // ========================================
    // 2. SCIENTIFIC CALCULATOR
    // ========================================
    scientificCalc: {
        add: (a, b) => a + b,
        subtract: (a, b) => a - b,
        multiply: (a, b) => a * b,
        divide: (a, b) => b !== 0 ? a / b : "Cannot divide by zero",
        power: (a, b) => Math.pow(a, b),
        sqrt: (a) => Math.sqrt(a),
        sin: (a) => Math.sin(a * Math.PI / 180),
        cos: (a) => Math.cos(a * Math.PI / 180),
        tan: (a) => Math.tan(a * Math.PI / 180),
        log: (a) => Math.log10(a),
        ln: (a) => Math.log(a),
        factorial: (n) => {
            if (n === 0 || n === 1) return 1;
            for (let i = n - 1; i >= 1; i--) {
                n *= i;
            }
            return n;
        }
    },

    runScientific() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║   SCIENTIFIC CALCULATOR        ║");
        console.log("╚════════════════════════════════╝");
        
        const operations = [
            "1. Addition (+)",
            "2. Subtraction (-)",
            "3. Multiplication (*)",
            "4. Division (/)",
            "5. Power (^)",
            "6. Square Root (√)",
            "7. Sine (sin)",
            "8. Cosine (cos)",
            "9. Tangent (tan)",
            "10. Logarithm (log10)",
            "11. Natural Log (ln)",
            "12. Factorial (!)"
        ];
        
        console.log("\nAvailable Operations:");
        operations.forEach(op => console.log(`   ${op}`));
        
        const choice = prompt("\nSelect operation (1-12):");
        let num1, num2, result;
        
        switch(choice) {
            case '1':
                num1 = parseFloat(prompt("Enter first number:"));
                num2 = parseFloat(prompt("Enter second number:"));
                result = this.scientificCalc.add(num1, num2);
                console.log(`\n📊 ${num1} + ${num2} = ${result}`);
                break;
            case '2':
                num1 = parseFloat(prompt("Enter first number:"));
                num2 = parseFloat(prompt("Enter second number:"));
                result = this.scientificCalc.subtract(num1, num2);
                console.log(`\n📊 ${num1} - ${num2} = ${result}`);
                break;
            case '3':
                num1 = parseFloat(prompt("Enter first number:"));
                num2 = parseFloat(prompt("Enter second number:"));
                result = this.scientificCalc.multiply(num1, num2);
                console.log(`\n📊 ${num1} × ${num2} = ${result}`);
                break;
            case '4':
                num1 = parseFloat(prompt("Enter dividend:"));
                num2 = parseFloat(prompt("Enter divisor:"));
                result = this.scientificCalc.divide(num1, num2);
                console.log(`\n📊 ${num1} ÷ ${num2} = ${result}`);
                break;
            case '5':
                num1 = parseFloat(prompt("Enter base:"));
                num2 = parseFloat(prompt("Enter exponent:"));
                result = this.scientificCalc.power(num1, num2);
                console.log(`\n📊 ${num1} ^ ${num2} = ${result}`);
                break;
            case '6':
                num1 = parseFloat(prompt("Enter number:"));
                result = this.scientificCalc.sqrt(num1);
                console.log(`\n📊 √${num1} = ${result}`);
                break;
            case '7':
                num1 = parseFloat(prompt("Enter angle in degrees:"));
                result = this.scientificCalc.sin(num1);
                console.log(`\n📊 sin(${num1}°) = ${result}`);
                break;
            case '8':
                num1 = parseFloat(prompt("Enter angle in degrees:"));
                result = this.scientificCalc.cos(num1);
                console.log(`\n📊 cos(${num1}°) = ${result}`);
                break;
            case '9':
                num1 = parseFloat(prompt("Enter angle in degrees:"));
                result = this.scientificCalc.tan(num1);
                console.log(`\n📊 tan(${num1}°) = ${result}`);
                break;
            case '10':
                num1 = parseFloat(prompt("Enter number:"));
                result = this.scientificCalc.log(num1);
                console.log(`\n📊 log10(${num1}) = ${result}`);
                break;
            case '11':
                num1 = parseFloat(prompt("Enter number:"));
                result = this.scientificCalc.ln(num1);
                console.log(`\n📊 ln(${num1}) = ${result}`);
                break;
            case '12':
                num1 = parseInt(prompt("Enter non-negative integer:"));
                result = this.scientificCalc.factorial(num1);
                console.log(`\n📊 ${num1}! = ${result}`);
                break;
            default:
                console.log("❌ Invalid selection");
        }
    },

    // ========================================
    // 3. MENU CALCULATOR
    // ========================================
    menuCalculator() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     MENU CALCULATOR            ║");
        console.log("╚════════════════════════════════╝");
        
        let running = true;
        
        while(running) {
            console.log("\n┌───────── MENU ─────────┐");
            console.log("│ 1. Addition            │");
            console.log("│ 2. Subtraction         │");
            console.log("│ 3. Multiplication      │");
            console.log("│ 4. Division            │");
            console.log("│ 5. Power                │");
            console.log("│ 6. Square Root          │");
            console.log("│ 7. Percentage           │");
            console.log("│ 8. Back to Main Menu    │");
            console.log("└────────────────────────┘");
            
            const choice = prompt("\nEnter your choice (1-8):");
            
            if (choice === '8') {
                running = false;
                break;
            }
            
            let num1, num2, result;
            
            switch(choice) {
                case '1':
                    num1 = parseFloat(prompt("Enter first number:"));
                    num2 = parseFloat(prompt("Enter second number:"));
                    result = num1 + num2;
                    console.log(`\n📊 ${num1} + ${num2} = ${result}`);
                    break;
                    
                case '2':
                    num1 = parseFloat(prompt("Enter first number:"));
                    num2 = parseFloat(prompt("Enter second number:"));
                    result = num1 - num2;
                    console.log(`\n📊 ${num1} - ${num2} = ${result}`);
                    break;
                    
                case '3':
                    num1 = parseFloat(prompt("Enter first number:"));
                    num2 = parseFloat(prompt("Enter second number:"));
                    result = num1 * num2;
                    console.log(`\n📊 ${num1} × ${num2} = ${result}`);
                    break;
                    
                case '4':
                    num1 = parseFloat(prompt("Enter dividend:"));
                    num2 = parseFloat(prompt("Enter divisor:"));
                    if (num2 !== 0) {
                        result = num1 / num2;
                        console.log(`\n📊 ${num1} ÷ ${num2} = ${result}`);
                    } else {
                        console.log("\n❌ Error: Cannot divide by zero");
                    }
                    break;
                    
                case '5':
                    num1 = parseFloat(prompt("Enter base:"));
                    num2 = parseFloat(prompt("Enter exponent:"));
                    result = Math.pow(num1, num2);
                    console.log(`\n📊 ${num1} ^ ${num2} = ${result}`);
                    break;
                    
                case '6':
                    num1 = parseFloat(prompt("Enter number:"));
                    if (num1 >= 0) {
                        result = Math.sqrt(num1);
                        console.log(`\n📊 √${num1} = ${result}`);
                    } else {
                        console.log("\n❌ Error: Cannot calculate square root of negative number");
                    }
                    break;
                    
                case '7':
                    num1 = parseFloat(prompt("Enter total value:"));
                    num2 = parseFloat(prompt("Enter percentage:"));
                    result = (num1 * num2) / 100;
                    console.log(`\n📊 ${num2}% of ${num1} = ${result}`);
                    break;
                    
                default:
                    console.log("\n❌ Invalid choice. Please try again.");
            }
            
            if (choice !== '8') {
                prompt("\nPress Enter to continue...");
            }
        }
    },

    // ========================================
    // 4. CHAIN CALCULATOR
    // ========================================
    ChainCalculator: class {
        constructor() {
            this.result = 0;
            this.history = [];
        }
        
        add(num) {
            this.result += num;
            this.history.push(`+${num}`);
            return this;
        }
        
        subtract(num) {
            this.result -= num;
            this.history.push(`-${num}`);
            return this;
        }
        
        multiply(num) {
            this.result *= num;
            this.history.push(`*${num}`);
            return this;
        }
        
        divide(num) {
            if (num !== 0) {
                this.result /= num;
                this.history.push(`/${num}`);
            } else {
                console.log("❌ Error: Division by zero");
            }
            return this;
        }
        
        power(num) {
            this.result = Math.pow(this.result, num);
            this.history.push(`^${num}`);
            return this;
        }
        
        clear() {
            this.result = 0;
            this.history = [];
            return this;
        }
        
        getResult() {
            console.log(`\n📊 Final Result: ${this.result}`);
            console.log(`   Operations: ${this.history.join(' ')}`);
            return this.result;
        }
    },

    runChain() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     CHAIN CALCULATOR           ║");
        console.log("╚════════════════════════════════╝");
        
        const calc = new this.ChainCalculator();
        console.log("\n📝 Enter operations one by one");
        console.log("Commands: add, sub, mul, div, pow, show, clear, done");
        
        let running = true;
        
        while(running) {
            const command = prompt(`\nCurrent value: ${calc.result}\nEnter command:`).toLowerCase();
            
            switch(command) {
                case 'add':
                case 'sub':
                case 'mul':
                case 'div':
                case 'pow':
                    const num = parseFloat(prompt("Enter number:"));
                    if (command === 'add') calc.add(num);
                    else if (command === 'sub') calc.subtract(num);
                    else if (command === 'mul') calc.multiply(num);
                    else if (command === 'div') calc.divide(num);
                    else if (command === 'pow') calc.power(num);
                    break;
                    
                case 'show':
                    calc.getResult();
                    break;
                    
                case 'clear':
                    calc.clear();
                    console.log("✅ Calculator cleared");
                    break;
                    
                case 'done':
                    running = false;
                    calc.getResult();
                    break;
                    
                default:
                    console.log("❌ Unknown command");
            }
        }
    },

    // ========================================
    // 5. RPN CALCULATOR
    // ========================================
    rpnCalculator() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║     RPN CALCULATOR             ║");
        console.log("╚════════════════════════════════╝");
        
        console.log("\n📝 Instructions:");
        console.log("• Enter numbers to push to stack");
        console.log("• Enter operators (+, -, *, /) to calculate");
        console.log("• Type 'show' to see stack");
        console.log("• Type 'clear' to clear stack");
        console.log("• Type '=' to get result");
        console.log("• Type 'quit' to exit");
        
        const stack = [];
        let running = true;
        
        while(running) {
            const input = prompt(`\nStack: [${stack.join(', ')}]\nEnter:`);
            
            if (input === 'quit') {
                running = false;
                break;
            }
            
            if (input === 'show') {
                console.log(`Current stack: [${stack.join(', ')}]`);
                continue;
            }
            
            if (input === 'clear') {
                stack.length = 0;
                console.log("✅ Stack cleared");
                continue;
            }
            
            if (input === '=') {
                if (stack.length === 1) {
                    console.log(`\n📊 Final Result: ${stack[0]}`);
                } else {
                    console.log("❌ Incomplete expression");
                }
                continue;
            }
            
            if (!isNaN(parseFloat(input))) {
                stack.push(parseFloat(input));
                console.log(`✅ Pushed: ${input}`);
            } else if (['+', '-', '*', '/'].includes(input)) {
                if (stack.length < 2) {
                    console.log("❌ Not enough operands");
                    continue;
                }
                
                const b = stack.pop();
                const a = stack.pop();
                
                switch(input) {
                    case '+': 
                        stack.push(a + b);
                        console.log(`✅ ${a} + ${b} = ${a + b}`);
                        break;
                    case '-': 
                        stack.push(a - b);
                        console.log(`✅ ${a} - ${b} = ${a - b}`);
                        break;
                    case '*': 
                        stack.push(a * b);
                        console.log(`✅ ${a} × ${b} = ${a * b}`);
                        break;
                    case '/': 
                        if (b !== 0) {
                            stack.push(a / b);
                            console.log(`✅ ${a} ÷ ${b} = ${a / b}`);
                        } else {
                            console.log("❌ Division by zero");
                            stack.push(a, b);
                        }
                        break;
                }
            } else {
                console.log("❌ Invalid input");
            }
        }
    },

    // ========================================
    // MAIN MENU
    // ========================================
    showMainMenu() {
        console.clear();
        console.log("╔════════════════════════════════╗");
        console.log("║    COMPLETE CALCULATOR SUITE   ║");
        console.log("╚════════════════════════════════╝");
        
        console.log("\n┌───────── MAIN MENU ─────────┐");
        console.log("│ 1. Basic Calculator         │");
        console.log("│ 2. Scientific Calculator    │");
        console.log("│ 3. Menu Calculator          │");
        console.log("│ 4. Chain Calculator         │");
        console.log("│ 5. RPN Calculator           │");
        console.log("│ 6. Exit                      │");
        console.log("└────────────────────────────┘");
    },

    // ========================================
    // MAIN PROGRAM
    // ========================================
    start() {
        let running = true;
        
        while(running) {
            this.showMainMenu();
            
            const choice = prompt("\nSelect calculator type (1-6):");
            
            switch(choice) {
                case '1':
                    this.basicCalculator();
                    break;
                    
                case '2':
                    this.runScientific();
                    break;
                    
                case '3':
                    this.menuCalculator();
                    break;
                    
                case '4':
                    this.runChain();
                    break;
                    
                case '5':
                    this.rpnCalculator();
                    break;
                    
                case '6':
                    console.log("\n👋 Thank you for using Calculator Suite!");
                    running = false;
                    break;
                    
                default:
                    console.log("\n❌ Invalid selection. Please try again.");
            }
            
            if (choice !== '6') {
                prompt("\nPress Enter to return to main menu...");
            }
        }
    }
};

// ============================================
// START THE CALCULATOR SUITE
// ============================================

// Auto-start when pasted in console
console.log("%c🚀 Calculator Suite Loaded! 🚀", "color: green; font-size: 16px; font-weight: bold");
console.log("Type: CalculatorSuite.start() to begin\n");

// Optional: Auto-start after 1 second
setTimeout(() => {
    console.log("Starting Calculator Suite in 3 seconds...");
    setTimeout(() => {
        CalculatorSuite.start();
    }, 3000);
}, 1000);
