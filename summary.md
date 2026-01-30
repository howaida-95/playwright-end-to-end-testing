- unit testing: testing individual components in isolation
- end to end testing: real human testing behavior from start to finish (playwright by microsoft)
steps:
======
- install playwright
- test folder directory in playwright.config.ts
- tests run in 3 engings (chromium, webkit, firefox) by default 
test provides:
==============
* Test definition
* Test isolation (each test runs independently)
* Fixtures (like page, browser, context)
* Hooks (beforeEach, afterEach)

syntax:
=======
## describe(): 
used for grouping related test cases
## test():
used for defining a test case
## test.only():
used for running only specific test case
## test.skip() => skip the test
ex:
skipping specific testing for certain browsers 
like: 
chrome extensions that need to be tested only on chrome 

## test.fail() 
is used to mark a test as an expected failure.
It’s useful for tracking known bugs without breaking CI.
The test still runs, but Playwright treats a failure as success.
If the test unexpectedly passes, Playwright reports it, which helps detect when a bug is fixed.
## test.slow()
test.slow() marks a test as expected to run longer than normal.
Playwright increases its timeout automatically, without changing global settings.
It’s useful for heavy E2E flows or slow CI environments, and keeps fast tests strict.

## hooks ##
set of methods that let us perform some actions at various intervals of the test 
They are used for:
------------------
Setup
Cleanup
Shared preparation
Repeated logic

- beforeEach(): run before each test case 
    ex: set sth before each test  
- beforeAll(): run before all tests 
    ex: like: global config, backend connection
- afterEach(): run after each test executed 
- afterAll(): run after all tests executed 

beforeAll
  beforeEach
    test
  afterEach
  beforeEach
    test
  afterEach
afterAll

commands:
========
- npx playwright test
- npx playwright show-report
- npx playwright "folder_name" "file_name" --> to test specific file 
- npx playwright "folder_name" "file_name" "chromium" --> to test specific engine 
(or just comment the engines in playwright.config.ts)
- playwright codegen --> generate the testing code
extensions used:
================
- @playwright/test

======================================================================================

tag your test
=============
usages:
- run specific tests based on their tags 
    ues this command: npx playwright test --grep "tag_name| other_tag_name" / or for exclude specific tag: 
- filter logs based on their tags 
    in report

annotation
===========
An annotation is metadata you attach to a test to describe or control its behavior.
Built-in Annotations:
- test.skip()
- test.only()
- test.fixme()
- test.slow()
- test.fail()