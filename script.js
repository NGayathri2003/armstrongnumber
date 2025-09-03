// DOM Elements
const numberInput = document.getElementById('numberInput');
const checkButton = document.getElementById('checkButton');
const singleResult = document.getElementById('singleResult');
const startRange = document.getElementById('startRange');
const endRange = document.getElementById('endRange');
const findRangeButton = document.getElementById('findRangeButton');
const rangeResult = document.getElementById('rangeResult');
const armstrongList = document.getElementById('armstrongList');
const calculationSteps = document.getElementById('calculationSteps');

// Function to check if a number is Armstrong number
function isArmstrongNumber(num) {
    const numStr = num.toString();
    const numberOfDigits = numStr.length;
    let sum = 0;
    const steps = [];
    
    // Calculate sum of each digit raised to power of number of digits
    for (let i = 0; i < numStr.length; i++) {
        const digit = parseInt(numStr[i]);
        const power = Math.pow(digit, numberOfDigits);
        sum += power;
        steps.push({
            digit: digit,
            power: numberOfDigits,
            result: power
        });
    }
    
    return {
        isArmstrong: sum === num,
        originalNumber: num,
        numberOfDigits: numberOfDigits,
        calculatedSum: sum,
        steps: steps
    };
}

// Display calculation steps
function displayCalculationSteps(calculation) {
    let stepsHTML = '';
    
    stepsHTML += `<div class="step">Number: <span class="highlight">${calculation.originalNumber}</span></div>`;
    stepsHTML += `<div class="step">Number of digits: <span class="highlight">${calculation.numberOfDigits}</span></div>`;
    stepsHTML += `<div class="step">Calculation:</div>`;
    
    let calculationString = '';
    calculation.steps.forEach((step, index) => {
        stepsHTML += `<div class="step">  ${step.digit}^${step.power} = ${step.result}</div>`;
        calculationString += `${step.digit}^${step.power}`;
        if (index < calculation.steps.length - 1) {
            calculationString += ' + ';
        }
    });
    
    stepsHTML += `<div class="step">Sum: ${calculationString} = <span class="highlight">${calculation.calculatedSum}</span></div>`;
    stepsHTML += `<div class="step">Result: ${calculation.calculatedSum} ${calculation.isArmstrong ? '===' : '!=='} ${calculation.originalNumber} → <span class="highlight">${calculation.isArmstrong ? 'ARMSTRONG NUMBER ✓' : 'NOT ARMSTRONG NUMBER ✗'}</span></div>`;
    
    calculationSteps.innerHTML = stepsHTML;
}

// Check single number
function checkSingleNumber() {
    const num = parseInt(numberInput.value);
    
    if (isNaN(num) || num < 0) {
        singleResult.textContent = 'Please enter a valid positive number';
        singleResult.className = 'result-box not-armstrong';
        calculationSteps.innerHTML = 'Enter a valid number to see calculation steps';
        return;
    }
    
    const calculation = isArmstrongNumber(num);
    
    if (calculation.isArmstrong) {
        singleResult.innerHTML = `🎉 <strong>${num}</strong> is an <strong>Armstrong Number</strong>! 🎉`;
        singleResult.className = 'result-box armstrong';
    } else {
        singleResult.innerHTML = `❌ <strong>${num}</strong> is <strong>NOT</strong> an Armstrong Number`;
        singleResult.className = 'result-box not-armstrong';
    }
    
    displayCalculationSteps(calculation);
}

// Find Armstrong numbers in range
function findArmstrongInRange() {
    const start = parseInt(startRange.value) || 1;
    const end = parseInt(endRange.value) || 1000;
    
    if (start < 0 || end < 0 || start >= end) {
        armstrongList.innerHTML = 'Please enter a valid range (start < end, both positive)';
        return;
    }
    
    if (end - start > 10000) {
        armstrongList.innerHTML = 'Range too large! Please use a range smaller than 10,000 numbers.';
        return;
    }
    
    const armstrongNumbers = [];
    
    // Show loading message for large ranges
    if (end - start > 100) {
        armstrongList.innerHTML = 'Searching... Please wait.';
    }
    
    // Use setTimeout to prevent UI blocking for large ranges
    setTimeout(() => {
        for (let i = start; i <= end; i++) {
            if (isArmstrongNumber(i).isArmstrong) {
                armstrongNumbers.push(i);
            }
        }
        
        if (armstrongNumbers.length === 0) {
            armstrongList.innerHTML = `No Armstrong numbers found between ${start} and ${end}`;
        } else {
            armstrongList.innerHTML = '';
            armstrongNumbers.forEach((num, index) => {
                setTimeout(() => {
                    const numberElement = document.createElement('div');
                    numberElement.className = 'armstrong-number';
                    numberElement.textContent = num;
                    numberElement.style.animationDelay = `${index * 0.1}s`;
                    
                    // Add click event to show calculation
                    numberElement.addEventListener('click', () => {
                        numberInput.value = num;
                        checkSingleNumber();
                        numberElement.style.transform = 'scale(1.2)';
                        setTimeout(() => {
                            numberElement.style.transform = 'scale(1)';
                        }, 200);
                    });
                    
                    armstrongList.appendChild(numberElement);
                }, index * 100);
            });
        }
        
        console.log(`Found ${armstrongNumbers.length} Armstrong numbers between ${start} and ${end}:`, armstrongNumbers);
    }, 10);
}

// Predefined Armstrong numbers for quick testing
const knownArmstrongNumbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 153, 371, 407, 1634, 8208, 9474, 54748, 92727, 93084];

// Function to get random Armstrong number for testing
function getRandomArmstrongNumber() {
    return knownArmstrongNumbers[Math.floor(Math.random() * knownArmstrongNumbers.length)];
}

// Function to demonstrate different Armstrong numbers
function demonstrateArmstrongNumbers() {
    const examples = [153, 371, 407, 1634, 9474];
    let currentIndex = 0;
    
    const showNext = () => {
        if (currentIndex < examples.length) {
            numberInput.value = examples[currentIndex];
            checkSingleNumber();
            currentIndex++;
            setTimeout(showNext, 2000);
        }
    };
    
    showNext();
}

// Advanced: Check for Armstrong numbers with specific digit count
function findArmstrongByDigitCount(digitCount) {
    const armstrongNumbers = [];
    const start = Math.pow(10, digitCount - 1);
    const end = Math.pow(10, digitCount) - 1;
    
    for (let i = start; i <= end; i++) {
        if (isArmstrongNumber(i).isArmstrong) {
            armstrongNumbers.push(i);
        }
    }
    
    return armstrongNumbers;
}

// Utility function to format large numbers
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Event Listeners
checkButton.addEventListener('click', checkSingleNumber);
findRangeButton.addEventListener('click', findArmstrongInRange);

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    if (event.target === numberInput && event.key === 'Enter') {
        checkSingleNumber();
    } else if ((event.target === startRange || event.target === endRange) && event.key === 'Enter') {
        findArmstrongInRange();
    } else if (event.ctrlKey && event.key === 'd') {
        event.preventDefault();
        demonstrateArmstrongNumbers();
    } else if (event.ctrlKey && event.key === 'r') {
        event.preventDefault();
        numberInput.value = getRandomArmstrongNumber();
        checkSingleNumber();
    }
});

// Auto-check when typing (with debounce)
let typingTimer;
numberInput.addEventListener('input', function() {
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => {
        if (numberInput.value && numberInput.value.length <= 6) {
            checkSingleNumber();
        }
    }, 1000);
});

// Initialize page with example
document.addEventListener('DOMContentLoaded', function() {
    console.log('Armstrong Number Checker Loaded');
    console.log('Keyboard shortcuts:');
    console.log('- Enter: Check number/Find in range');
    console.log('- Ctrl+D: Demonstrate examples');
    console.log('- Ctrl+R: Random Armstrong number');
    
    // Set example values
    startRange.value = 1;
    endRange.value = 1000;
    
    // Auto-load example Armstrong number
    setTimeout(() => {
        numberInput.value = 153;
        checkSingleNumber();
    }, 500);
});

// Performance testing function
function performanceTest() {
    console.log('Armstrong Number Performance Test:');
    
    const testCases = [
        { range: [1, 1000], name: '1-1000' },
        { range: [1, 10000], name: '1-10000' },
        { range: [100000, 110000], name: '100000-110000' }
    ];
    
    testCases.forEach(testCase => {
        const start = performance.now();
        const armstrong = [];
        
        for (let i = testCase.range[0]; i <= testCase.range[1]; i++) {
            if (isArmstrongNumber(i).isArmstrong) {
                armstrong.push(i);
            }
        }
        
        const end = performance.now();
        console.log(`Range ${testCase.name}: ${(end - start).toFixed(2)}ms, Found: ${armstrong.length} numbers`);
    });
}

// Export functions for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isArmstrongNumber,
        findArmstrongByDigitCount,
        knownArmstrongNumbers,
        performanceTest
    };
}