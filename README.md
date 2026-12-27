# Expense Analyser

## Project Description

A Node.js application that reads expense data from a text file and analyses spending by category. It demonstrates synchronous and asynchronous file handling, higher-order functions, closures, and JavaScript fundamentals.

## How to Run

1. Clone this repository.

2. Open the project folder in the terminal.

3. Install dependencies:

   npm install

4. Run the analyser:

   node analyser.js

5. Run the warm-up exercises:

   node Warmup.js


## Deliverables Questions

### 1. What did you predict for Warmup.js, and what did it print? Explain the first line and the error from Part B.

I predicted that the first line would print undefined because JavaScript hoists var declarations but does not initialize their values until execution reaches the declaration. The Part B error occurs because let variables cannot be accessed before initialization due to the Temporal Dead Zone (TDZ).

### 2. Why did Loop finished print before Async read finished? Who did the reading while your loop was running?

The fs.readFile() method is asynchronous, so Node.js does not block the main thread while waiting for the file to be read. Node.js handles the file I/O using its underlying asynchronous I/O facilities, allowing the JavaScript loop to execute while the read is in progress.

### 3. How does tracker remember spent after createBudgetTracker has returned?

The tracker remembers spent because of a JavaScript closure. The returned inner function retains access to the spent variable from its outer function even after createBudgetTracker() has finished executing.

### 4. What does the ^ in front of the lodash version in package.json mean, and why is package-lock.json created?

The caret (^) allows npm to install compatible newer minor and patch versions of the package while staying within the same major version. The package-lock.json file records the exact dependency versions installed so that installations can be reproduced consistently.
