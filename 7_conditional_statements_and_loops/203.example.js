// filename: 203.example.js

if ("0") console.log("This runs");       // "0" is truthy
if ([]) console.log("This runs too");    // [] is truthy
if ({}) console.log("Also runs");        // {} is truthy
if (0) console.log("Won't run");         // 0 is falsy
