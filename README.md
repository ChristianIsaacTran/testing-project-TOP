# practicing TDD (test driven development)

- like the articles describe, TDD involves 3 
looping steps: 

1. make a test that makes the code fail (red)
2. do EVERYTHING to make the test pass (green)
3. refactor the code to get rid of any duplicate code 
(refactor)

4. repeat steps 1-3 until code is done 

# notes: 

- make sure that each test case that I write only test that 
one thing. If it tries to check 2 things, make it a different individual test. 

- in video guides that I watched, tests are grouped inside 
describe(). it improves readability of the tests whenever they appear in the terminal after running.

- in order to prevent VScode from autocompleting everytime I type in 
test(), I installed another npm package called @types/jest, then 
made a jsconfig.json file to configure VScode to recognize the 
jest types in their autocomplete instead of TextDecoderAPI thing.

project page: ![requirement screenshot](./Screenshot_2025-08-11_17-52-52.png)