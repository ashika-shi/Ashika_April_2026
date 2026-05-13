
//reverse each word in the sentence without changing the order

import { test } from '@playwright/test';

test('reverse string test', async () => {

let str = "Hello! My name is Ashika";
let words = str.split(" ");
let reversedWords = words.map(word => {
    let reversed = "";
    for (let i = word.length - 1; i >= 0; i--) {
        reversed += word[i];
    }
    return reversed;
});
console.log(reversedWords.join(" "));
});
//i = 5 → !  
//i = 4 → o  
//i = 3 → l  
//i = 2 → l  
//i = 1 → e  
//i = 0 → H

//i = 1 → y  
//i = 0 → M

//i = 1 → s  
//i = 0 → i

//i = 5 → a  
//i = 4 → k  
//i = 3 → i  
//i = 2 → h  
//i = 1 → s  
//i = 0 → A



//Count the occurrence of each character in the string and print the result
import { test } from '@playwright/test';

test('counting the occurrence of each character', async () => {

let str = "Ashika";
let charCount = {};
for (let char of str) {
    if (charCount[char]) {charCount[char]++;
    } 
    else 
        {
        charCount[char] = 1;
    }
}
console.log(charCount);
});
//A → add → {A:1}
//s→ add → {A:1, s:1}
//h → add → {A:1, s:1, h:1}
//i → add → {A:1, s:1, h:1, i:1}
//k → add → {A:1, s:1, h:1, i:1, k:1}
//a → add → {A:1, s:1, h:1, i:1, k:1, a:1}


