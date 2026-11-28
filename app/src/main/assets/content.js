/* Full Stack Quest v2 — course content. Edit lessons, quizzes and glossary here. */
window.COURSE = {
levels: [
{id:'student', name:'Student', emoji:'🎒', color:'#2f9e44', tag:'How the web works and your first code',
lessons:[
{e:'🌐', t:'How the web works', lang:'text',
 b:`When you type a web address, your browser first asks DNS (the internet's phone book) for the server's IP address. It then opens a secure connection (HTTPS) and sends an HTTP request. The server replies with HTML, CSS, JavaScript and images, and the browser turns them into the page you see.

Full stack developers work on both sides: the frontend (what runs in the browser) and the backend (servers, APIs and databases).`,
 c:`You → type "shop.com"
   1️⃣ DNS lookup:   shop.com → 104.21.3.7
   2️⃣ HTTPS:        secure connection opened
   3️⃣ Request:      GET /products  HTTP/1.1
   4️⃣ Server:       runs code, reads database
   5️⃣ Response:     200 OK + HTML/JSON
   6️⃣ Browser:      parses HTML → CSS → runs JS → paints`,
 k:['Frontend = browser, backend = server + database','DNS turns names into IP addresses','HTTPS encrypts traffic between browser and server'],
 p:{type:'mcq', q:'What does DNS do?', o:['Styles web pages','Turns a domain name into an IP address','Stores passwords','Runs JavaScript'], a:1, w:'DNS is the internet phone book: names → IP addresses.'}},
{e:'💻', t:'Terminal basics', lang:'bash',
 b:`The terminal lets you control your computer by typing commands. Developers use it every day to create projects, run code, use Git and connect to servers. On Windows use PowerShell or Git Bash; on Mac and Linux use Terminal.`,
 c:`pwd                 # where am I?
ls                  # list files (dir on Windows cmd)
mkdir my-app        # make a folder
cd my-app           # go into it
touch index.html    # create a file
cd ..               # go up one level
cat notes.txt       # print a file
rm old.txt          # delete a file (no recycle bin!)`,
 k:['Tab key auto-completes names','Up arrow repeats earlier commands','Be careful with rm — it is permanent'],
 p:{type:'mcq', q:'Which command shows the folder you are currently in?', o:['ls','cd','pwd','mkdir'], a:2, w:'pwd = print working directory.'}},
{e:'🧱', t:'HTML: the skeleton', lang:'html',
 b:`HTML describes the structure of a page with tags. A page has a head (information about the page) and a body (what people see). Use meaningful tags such as header, nav, main, section and button so browsers, search engines and screen readers understand your page.`,
 c:`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>My first page</title>
  </head>
  <body>
    <header><h1>Hello, world! 👋</h1></header>
    <main>
      <p>I am learning <strong>full stack</strong>.</p>
      <img src="me.jpg" alt="Photo of me smiling">
      <button id="hi">Say hi</button>
    </main>
  </body>
</html>`,
 k:['One h1 per page for the main heading','Semantic tags beat plain divs','Every meaningful image needs alt text'],
 p:{type:'mcq', q:'Which tag should hold the page\'s main heading?', o:['<head>','<h1>','<title>','<header>'], a:1, w:'<h1> is the main visible heading; <title> is the browser tab text.'}},
{e:'🎨', t:'CSS & responsive design', lang:'css',
 b:`CSS controls colours, spacing and layout. Every element is a box: content, padding, border and margin. Flexbox arranges items in a row or a column; Grid handles rows and columns together. Media queries change the layout on small screens so your page works on phones.`,
 c:`.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.card {
  padding: 16px;
  border-radius: 12px;
  background: #f1f3f5;
}
/* Phones: one column */
@media (max-width: 600px) {
  .cards { grid-template-columns: 1fr; }
}`,
 k:['Design mobile-first, then add wider layouts','Flexbox = 1-D, Grid = 2-D','Use rem/% units instead of fixed pixels where you can'],
 p:{type:'mcq', q:'Which CSS rule turns an element into a flex container?', o:['position: flex','display: flex','flex: on','layout: flex'], a:1, w:'display: flex makes its children flex items.'}},
{e:'📦', t:'JavaScript: variables & types', lang:'js',
 b:`JavaScript makes pages interactive and also runs on servers. Store values in variables: use const by default and let when the value will change. The main types are string, number, boolean, array, object, null and undefined.`,
 c:`const name = "Pankaj";            // string
let score = 0;                    // number
const isReady = true;             // boolean
const skills = ["HTML", "CSS"];   // array
const user = { name: name, level: 1 }; // object

score = score + 10;
skills.push("JavaScript");
console.log(name, score, skills.length, typeof isReady);`,
 k:['Prefer const; use let only when reassigning','Avoid var in modern code','typeof tells you a value\'s type'],
 p:{type:'code', task:'Create a const called city with the value "Mumbai" and a let called visits with the value 3. Then add 1 to visits.',
   starter:`// Write your code here\n`,
   test:`if (typeof city !== "string" || city !== "Mumbai") throw "city should be the string \\"Mumbai\\"";
if (visits !== 4) throw "visits should start at 3 and then become 4";
return true;`,
   solution:`const city = "Mumbai";\nlet visits = 3;\nvisits = visits + 1;`}},
{e:'🔁', t:'Conditions & loops', lang:'js',
 b:`Programs make decisions with if / else and repeat work with loops. Always compare with === because it checks both the value and the type. Use for...of to walk through every item in an array.`,
 c:`const marks = [92, 74, 51];

for (const m of marks) {
  if (m >= 90) {
    console.log(m, "→ Grade A 🏆");
  } else if (m >= 60) {
    console.log(m, "→ Grade B 👍");
  } else {
    console.log(m, "→ Keep practising 💪");
  }
}`,
 k:['=== is strict, == converts types (avoid it)','for, while and for...of are the common loops','Make sure every loop can end'],
 p:{type:'code', task:'Write a function grade(m) that returns "A" for 90 or more, "B" for 60–89, and "C" for anything lower.',
   starter:`function grade(m) {\n  // your code\n}\n\nconsole.log(grade(95), grade(70), grade(40));`,
   test:`if (grade(95) !== "A" || grade(90) !== "A") throw "90 and above should be A";
if (grade(89) !== "B" || grade(60) !== "B") throw "60–89 should be B";
if (grade(59) !== "C" || grade(0) !== "C") throw "below 60 should be C";
return true;`,
   solution:`function grade(m) {\n  if (m >= 90) return "A";\n  if (m >= 60) return "B";\n  return "C";\n}`}},
{e:'🧩', t:'Functions', lang:'js',
 b:`A function is a named, reusable block of code. It takes inputs (parameters) and returns an output. Small functions that do one job are easier to test and reuse. Arrow functions are a shorter way to write them.`,
 c:`function add(a, b) {
  return a + b;
}

const square = (n) => n * n;
const greet = (name = "friend") => "Hello, " + name + "!";

console.log(add(2, 3));   // 5
console.log(square(4));   // 16
console.log(greet());     // Hello, friend!`,
 k:['One function = one job','return sends a value back to the caller','Default parameters: (name = "friend")'],
 p:{type:'code', task:'Write a function add(a, b) that returns the sum, and an arrow function square that returns n × n.',
   starter:`function add(a, b) {\n  \n}\n\nconst square = (n) => 0; // fix me\n`,
   test:`if (add(2,3) !== 5 || add(-1,1) !== 0) throw "add(2,3) should be 5";
if (square(4) !== 16 || square(0) !== 0) throw "square(4) should be 16";
return true;`,
   solution:`function add(a, b) {\n  return a + b;\n}\nconst square = (n) => n * n;`}},
{e:'🐞', t:'Debugging with DevTools', lang:'js',
 b:`Every developer writes bugs — good ones find them fast. Open browser DevTools with F12. The Console shows errors and your console.log output, Sources lets you pause code on a breakpoint and inspect variables, and Network shows every request your page makes.

Read the error message first: it tells you what went wrong and on which line.`,
 c:`function priceWithTax(price) {
  console.log("price is", price, typeof price); // inspect values
  debugger;                // pauses here when DevTools is open
  return price * 1.18;
}

priceWithTax("100");  // string! "100" * 1.18 works, but "100" + 18 would not
// TypeError: x is not a function  → you called something that isn't a function
// ReferenceError: y is not defined → typo or missing variable`,
 k:['Read the error and the line number first','console.log the values you are unsure about','Use breakpoints instead of guessing'],
 p:{type:'code', task:'This function should double a number but has a bug. Fix it.',
   starter:`function double(n) {\n  return n * 3;\n}\n\nconsole.log(double(5)); // should be 10`,
   test:`if (double(5) !== 10 || double(0) !== 0 || double(-2) !== -4) throw "double(5) should return 10";
return true;`,
   solution:`function double(n) {\n  return n * 2;\n}`}},
{e:'🌳', t:'Git basics', lang:'bash',
 b:`Git records snapshots of your code so you can go back in time and work with others. You stage changes, commit them with a message, and push them to a remote such as GitHub. Branches let you build a feature without breaking the main code.`,
 c:`git init                  # start tracking this folder
git status                # what changed?
git add .                 # stage all changes
git commit -m "Add home page"
git log --oneline         # history
git switch -c feature-login   # new branch
git push -u origin feature-login`,
 k:['Commit small and often','Write messages that say what and why','Never commit passwords or API keys'],
 p:{type:'mcq', q:'Which command saves your staged changes as a snapshot?', o:['git push','git add','git commit -m "msg"','git clone'], a:2, w:'commit records the snapshot; push uploads it.'}}
],
capstone:{e:'🪪', t:'Your personal portfolio page', brief:'Build and publish a one-page portfolio about yourself.',
 steps:['Write the HTML: header, about me, skills list, contact section','Style it with CSS: colours, spacing, a card grid','Make it responsive with a media query for phones','Add a JavaScript button that switches light/dark mode','Commit it with Git and push to a GitHub repository','Publish it free with GitHub Pages and share the link']},
quiz:[
{q:'Which keyword should you use for a variable that will not be reassigned?', o:['var','let','const','static'], a:2, w:'const prevents reassignment and makes intent clear.'},
{q:'What does CSS Flexbox mainly help with?', o:['Storing data','Laying out items in a row or column','Sending requests','Version control'], a:1, w:'Flexbox is a one-dimensional layout system.'},
{q:'What is the result of 5 === "5"?', o:['true','false','An error','undefined'], a:1, w:'=== also compares type: number vs string is false.'},
{q:'Which HTML tag is best for a clickable action?', o:['<div>','<button>','<span>','<b>'], a:1, w:'<button> works with keyboards and screen readers by default.'},
{q:'What does HTTPS add on top of HTTP?', o:['Faster images','Encryption','Bigger pages','A database'], a:1, w:'The S means the connection is encrypted with TLS.'},
{q:'Which part of the stack is the "frontend"?', o:['The database','The server','What runs in the browser','The DNS'], a:2, w:'Frontend = HTML, CSS and JS running in the browser.'},
{q:'Which terminal command moves you into a folder called app?', o:['mkdir app','cd app','ls app','pwd app'], a:1, w:'cd = change directory.'},
{q:'What does a CSS media query let you do?', o:['Play videos','Change styles based on screen size','Query a database','Load fonts'], a:1, w:'Media queries apply styles under conditions such as max-width.'},
{q:'What will typeof [] return?', o:['"array"','"object"','"list"','"undefined"'], a:1, w:'Arrays are objects in JavaScript; use Array.isArray() to check.'},
{q:'What does the return keyword do inside a function?', o:['Restarts the function','Sends a value back and stops the function','Prints to the console','Creates a variable'], a:1, w:'return ends the function and hands back a value.'},
{q:'Where do you see console.log output in a browser?', o:['Network tab','Console tab in DevTools','Address bar','Page title'], a:1, w:'Open DevTools (F12) → Console.'},
{q:'Which Git command uploads commits to GitHub?', o:['git commit','git push','git init','git status'], a:1, w:'push sends local commits to the remote.'},
{q:'What is the alt attribute on an image for?', o:['Animation','Describing the image for screen readers and when it fails to load','Image size','Linking'], a:1, w:'alt text makes images accessible.'},
{q:'Which loop is best for going through every item of an array?', o:['for...of','if','switch','return'], a:0, w:'for...of visits each value in order.'},
{q:'"ReferenceError: total is not defined" usually means…', o:['The internet is down','You used a variable that doesn\'t exist (often a typo)','The CSS is wrong','The server crashed'], a:1, w:'Check spelling and where the variable is declared.'}
]},

{id:'analyst', name:'Analyst', emoji:'📊', color:'#1971c2', tag:'Data, APIs and everyday scripting',
lessons:[
{e:'🖱️', t:'DOM & events', lang:'js',
 b:`The DOM is the browser's live tree of your page. JavaScript can find elements, change their text and styles, add new ones and react to events such as clicks, typing and form submits.`,
 c:`const form = document.querySelector("#todo-form");
const list = document.querySelector("#list");

form.addEventListener("submit", (event) => {
  event.preventDefault();               // stop page reload
  const text = form.elements.task.value.trim();
  if (!text) return;
  const li = document.createElement("li");
  li.textContent = text;                // safe: no HTML injection
  list.append(li);
  form.reset();
});`,
 k:['querySelector finds elements with CSS selectors','addEventListener reacts to events','Use textContent for user text, not innerHTML'],
 p:{type:'mcq', q:'Why use textContent instead of innerHTML for text typed by users?', o:['It is faster to type','It prevents users injecting HTML/script (XSS)','It adds colours','It works offline'], a:1, w:'textContent treats input as plain text, so injected tags never run.'}},
{e:'🗂️', t:'map, filter & reduce', lang:'js',
 b:`Most data work is transforming lists. map changes every item, filter keeps the items that match, and reduce combines them into one value such as a total. Chaining them gives clean, readable data pipelines.`,
 c:`const sales = [
  { region: "West", amount: 1200 },
  { region: "East", amount: 800 },
  { region: "West", amount: 500 }
];

const westTotal = sales
  .filter(s => s.region === "West")
  .map(s => s.amount)
  .reduce((sum, a) => sum + a, 0);

console.log(westTotal); // 1700`,
 k:['map → same length, new values','filter → fewer items','reduce → one result (give it a start value)'],
 p:{type:'code', task:'Write totalOfEvens(nums) that returns the sum of only the even numbers. Use filter and reduce.',
   starter:`function totalOfEvens(nums) {\n  // your code\n}\n\nconsole.log(totalOfEvens([1, 2, 3, 4])); // 6`,
   test:`if (totalOfEvens([1,2,3,4]) !== 6) throw "[1,2,3,4] should give 6";
if (totalOfEvens([]) !== 0) throw "an empty list should give 0";
if (totalOfEvens([1,3,5]) !== 0) throw "no even numbers should give 0";
if (totalOfEvens([10,-2,7]) !== 8) throw "[10,-2,7] should give 8";
return true;`,
   solution:`function totalOfEvens(nums) {\n  return nums.filter(n => n % 2 === 0).reduce((s, n) => s + n, 0);\n}`}},
{e:'🛟', t:'Error handling & modules', lang:'js',
 b:`Things go wrong: bad input, missing files, network failures. Wrap risky code in try / catch, throw clear errors, and use finally for clean-up. Split big programs into modules with export and import so each file has one purpose.`,
 c:`// math.js
export function divide(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}

// app.js
import { divide } from "./math.js";

try {
  console.log(divide(10, 0));
} catch (err) {
  console.error("Oops:", err.message);
} finally {
  console.log("Done either way");
}`,
 k:['Throw Error objects with clear messages','Catch errors where you can handle them','One module = one responsibility'],
 p:{type:'code', task:'Write safeParse(text) that returns the parsed JSON object, or null if the text is not valid JSON.',
   starter:`function safeParse(text) {\n  // use try / catch\n}\n\nconsole.log(safeParse('{"a":1}'), safeParse("oops"));`,
   test:`const r = safeParse('{"a":1}');
if (!r || r.a !== 1) throw "valid JSON should return the object";
if (safeParse("oops") !== null) throw "invalid JSON should return null";
if (safeParse("") !== null) throw "empty text should return null";
return true;`,
   solution:`function safeParse(text) {\n  try {\n    return JSON.parse(text);\n  } catch (e) {\n    return null;\n  }\n}`}},
{e:'⏳', t:'Async JavaScript', lang:'js',
 b:`Network calls and file reads take time. A Promise represents a value that will arrive later, and async / await lets you write that code top to bottom. Use Promise.all to run independent tasks at the same time, and always handle failures.`,
 c:`async function loadDashboard() {
  try {
    const [users, orders] = await Promise.all([
      fetch("/api/users").then(r => r.json()),
      fetch("/api/orders").then(r => r.json())
    ]);
    console.log(users.length, "users,", orders.length, "orders");
  } catch (err) {
    console.error("Failed to load:", err.message);
  }
}`,
 k:['await only works inside async functions','fetch does not throw on 404 — check res.ok','Promise.all runs tasks in parallel'],
 p:{type:'code', task:'Write an async function sumPrices(ids, getPrice). getPrice(id) returns a Promise of a number. Return the total of all prices.',
   starter:`async function sumPrices(ids, getPrice) {\n  // await each price (or use Promise.all)\n}\n`,
   test:`const fake = async (id) => id * 10;
const t = await sumPrices([1, 2, 3], fake);
if (t !== 60) throw "prices 10+20+30 should total 60, got " + t;
if ((await sumPrices([], fake)) !== 0) throw "no ids should total 0";
return true;`,
   solution:`async function sumPrices(ids, getPrice) {\n  const prices = await Promise.all(ids.map(getPrice));\n  return prices.reduce((s, p) => s + p, 0);\n}`}},
{e:'🔌', t:'JSON & REST APIs', lang:'http',
 b:`APIs let programs talk to each other. REST APIs use HTTP methods on URLs: GET reads, POST creates, PUT or PATCH updates, DELETE removes. Data travels as JSON, and status codes tell you what happened.`,
 c:`GET    /api/orders        → list orders        200 OK
GET    /api/orders/42     → one order          200 / 404 Not Found
POST   /api/orders        → create             201 Created
PATCH  /api/orders/42     → update part        200 OK
DELETE /api/orders/42     → remove             204 No Content

Request body (JSON):
{ "item": "Laptop", "qty": 1 }

401 = not logged in · 403 = not allowed · 500 = server bug`,
 k:['2xx success · 4xx client mistake · 5xx server failure','Nouns in URLs, verbs in methods','JSON.parse reads JSON, JSON.stringify writes it'],
 p:{type:'mcq', q:'An API returns 401. What does that usually mean?', o:['Success','You are not logged in / missing credentials','The server crashed','The item was created'], a:1, w:'401 Unauthorized = authentication missing or invalid; 403 = logged in but not allowed.'}},
{e:'🔤', t:'Regular expressions', lang:'js',
 b:`Regular expressions (regex) are patterns for finding and checking text: emails, phone numbers, codes in log files. They look cryptic at first, but a few symbols cover most needs: \\d digit, \\w word character, + one or more, * zero or more, ^ start, $ end.`,
 c:`const phone = /^[6-9]\\d{9}$/;           // Indian mobile: 10 digits starting 6–9
console.log(phone.test("9876543210"));  // true

const log = "ERROR 2026-11-28 disk full; ERROR 2026-11-29 timeout";
const dates = log.match(/\\d{4}-\\d{2}-\\d{2}/g);
console.log(dates);  // ["2026-11-28", "2026-11-29"]

console.log("a  b   c".replace(/\\s+/g, " ")); // "a b c"`,
 k:['test() checks, match() extracts, replace() edits','g flag = find all matches','Test patterns on regex101.com'],
 p:{type:'code', task:'Write isValidEmail(s) that returns true for simple emails like "a@b.com" and false for "abc" or "a@b".',
   starter:`function isValidEmail(s) {\n  return /your-pattern/.test(s);\n}\n`,
   test:`const good = ["a@b.com", "pankaj.m@tcs.co.in"], bad = ["abc", "a@b", "@b.com", "a b@c.com"];
for (const g of good) if (!isValidEmail(g)) throw g + " should be valid";
for (const b of bad) if (isValidEmail(b)) throw b + " should be invalid";
return true;`,
   solution:`function isValidEmail(s) {\n  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(s);\n}`}},
{e:'🐍', t:'Python scripting', lang:'python',
 b:`Python is the most popular language for scripting, automation and data. Its clean syntax makes it ideal for reading files, cleaning data, calling APIs and creating reports. Indentation is part of the syntax, so keep it consistent.`,
 c:`import csv
from collections import defaultdict

totals = defaultdict(float)
with open("sales.csv", newline="") as f:
    for row in csv.DictReader(f):
        totals[row["region"]] += float(row["amount"])

for region, amount in sorted(totals.items()):
    print(f"{region:10} {amount:>12,.2f}")

# Install packages in a virtual environment:
#   python -m venv .venv && pip install pandas requests`,
 k:['Indentation defines code blocks','Use a virtual environment per project','pandas for tables, requests for APIs'],
 p:{type:'mcq', q:'What does this print?  nums = [3, 1, 2]; print(sorted(nums)[-1])', o:['1','2','3','[1, 2, 3]'], a:2, w:'sorted → [1, 2, 3]; index -1 is the last item, 3.'}},
{e:'🐚', t:'Bash scripting', lang:'bash',
 b:`Shell scripts automate repetitive tasks on Linux and Mac servers: backups, deployments, log clean-ups. Start with a shebang line, turn on strict mode, quote your variables, and loop over files.`,
 c:`#!/usr/bin/env bash
set -euo pipefail        # stop on errors and unset variables

BACKUP_DIR="backup_$(date +%Y%m%d)"
mkdir -p "$BACKUP_DIR"

for f in *.csv; do
  echo "Copying $f"
  cp "$f" "$BACKUP_DIR/"
done

COUNT=$(ls "$BACKUP_DIR" | wc -l)
echo "✅ Backed up $COUNT files"`,
 k:['chmod +x backup.sh, then ./backup.sh','Always quote variables: "$f"','Schedule scripts with cron'],
 p:{type:'mcq', q:'What does "set -e" do in a Bash script?', o:['Enables colours','Exits as soon as a command fails','Edits a file','Exports variables'], a:1, w:'-e stops the script at the first failing command.'}},
{e:'🪟', t:'PowerShell for Windows', lang:'powershell',
 b:`PowerShell is the scripting shell for Windows and works on Mac and Linux too. Unlike Bash, it passes objects (not plain text) through the pipeline, so you can filter and sort by properties directly. It is widely used in enterprises to automate servers, Azure and Office 365.`,
 c:`# Find the 5 biggest files in Downloads
Get-ChildItem "$HOME\\Downloads" -File |
  Sort-Object Length -Descending |
  Select-Object -First 5 Name, @{n="MB"; e={[math]::Round($_.Length/1MB,1)}}

# Read a CSV and filter rows
Import-Csv .\\sales.csv |
  Where-Object { [double]$_.amount -gt 1000 } |
  Export-Csv .\\big-sales.csv -NoTypeInformation`,
 k:['Commands are Verb-Noun: Get-Process, Set-Location','The pipeline passes objects; $_ is the current item','Get-Help <command> -Examples shows usage'],
 p:{type:'mcq', q:'In a PowerShell pipeline, what does $_ refer to?', o:['The previous command','The current object in the pipeline','A temporary file','The home folder'], a:1, w:'$_ (or $PSItem) is the item currently flowing through the pipeline.'}},
{e:'🗃️', t:'SQL basics & joins', lang:'sql',
 b:`SQL asks questions of relational databases. SELECT picks columns, WHERE filters rows, GROUP BY summarises and ORDER BY sorts. JOIN combines related tables: an INNER JOIN keeps only matching rows; a LEFT JOIN keeps every row from the left table even when there is no match.`,
 c:`SELECT c.name,
       COUNT(o.id)          AS orders,
       COALESCE(SUM(o.total), 0) AS spent
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE c.country = 'IN'
GROUP BY c.name
HAVING COUNT(o.id) >= 0
ORDER BY spent DESC
LIMIT 10;`,
 k:['WHERE filters rows, HAVING filters groups','LEFT JOIN keeps customers with no orders','Run a SELECT before any UPDATE or DELETE'],
 p:{type:'mcq', q:'You want ALL customers, including those with no orders. Which join?', o:['INNER JOIN','LEFT JOIN customers → orders','CROSS JOIN','No join'], a:1, w:'LEFT JOIN keeps every row from the left table.'}}
],
capstone:{e:'💸', t:'Expense tracker + report script', brief:'A web app for daily expenses, plus a script that summarises them.',
 steps:['Build a form to add expenses (amount, category, date) using DOM events','Show a list and a total per category with map/filter/reduce','Save expenses in localStorage so they survive a refresh','Add an Export button that copies the data as JSON or CSV','Fetch live currency rates from a free public API with async/await and handle errors','Write a Python (or PowerShell) script that reads the CSV and prints a monthly summary','Load the CSV into SQLite and answer 3 questions with SQL']},
quiz:[
{q:'Which array method returns only the items that match a condition?', o:['map','filter','reduce','forEach'], a:1, w:'filter keeps items for which the callback returns true.'},
{q:'Which HTTP method normally creates a new resource?', o:['GET','POST','DELETE','HEAD'], a:1, w:'POST creates; GET only reads.'},
{q:'In SQL, which clause filters grouped results?', o:['WHERE','ORDER BY','HAVING','LIMIT'], a:2, w:'HAVING runs after GROUP BY; WHERE runs before.'},
{q:'Does fetch() throw an error on a 404 response?', o:['Yes, always','No — you must check res.ok','Only in Chrome','Only for POST'], a:1, w:'fetch only rejects on network failure.'},
{q:'What does event.preventDefault() do on a form submit?', o:['Deletes the form','Stops the browser reloading the page','Sends the form twice','Clears errors'], a:1, w:'It cancels the browser\'s default action.'},
{q:'What does reduce need to safely handle an empty array?', o:['A start (initial) value','A loop','A callback named sum','Nothing'], a:0, w:'Without an initial value, reduce on [] throws.'},
{q:'Where should cleanup code go so it runs whether or not an error happened?', o:['catch','finally','throw','return'], a:1, w:'finally always runs.'},
{q:'Promise.all([a, b]) …', o:['Runs a then b, one at a time','Runs both together and waits for all','Runs only the fastest','Cancels both'], a:1, w:'It waits for all promises and fails if any fails.'},
{q:'Which regex matches one or more digits?', o:['\\d+','\\w?','[a-z]*','^$'], a:0, w:'\\d = digit, + = one or more.'},
{q:'Status code 500 means…', o:['Not found','Created','The server had an error','Not logged in'], a:2, w:'5xx codes are server-side failures.'},
{q:'In Python, what defines a block of code?', o:['Curly braces','Indentation','Semicolons','The word end'], a:1, w:'Python uses indentation instead of braces.'},
{q:'In Bash, why write "$file" with quotes?', o:['For colour','So names with spaces are treated as one value','It is faster','It is required by Git'], a:1, w:'Unquoted variables split on spaces.'},
{q:'PowerShell commands follow which naming style?', o:['noun_verb','Verb-Noun','ALLCAPS','camelCase only'], a:1, w:'Get-Process, Import-Csv, Set-Location…'},
{q:'An INNER JOIN between customers and orders returns…', o:['All customers','Only customers that have matching orders','Only orders without customers','Every combination'], a:1, w:'INNER JOIN keeps matching rows only.'},
{q:'Which is valid JSON?', o:["{name: 'Ana'}",'{"name": "Ana"}',"{'name': 'Ana'}",'(name = "Ana")'], a:1, w:'JSON needs double-quoted keys and strings.'}
]},

{id:'specialist', name:'Specialist', emoji:'🛠️', color:'#e8590c', tag:'Build and ship real full stack apps',
lessons:[
{e:'🟩', t:'Node.js & npm', lang:'bash',
 b:`Node.js runs JavaScript on servers. npm installs packages and runs project scripts defined in package.json. Keep configuration and secrets in environment variables, not in your code.`,
 c:`npm init -y
npm install express dotenv
npm install --save-dev nodemon jest

# package.json → "scripts"
#   "dev":  "nodemon server.js"
#   "test": "jest"
#   "start": "node server.js"

npm run dev`,
 k:['package-lock.json pins exact versions — commit it','dependencies vs devDependencies','Read config from process.env'],
 p:{type:'mcq', q:'Where should a database password live?', o:['In server.js','In an environment variable / secret store','In the README','In the frontend code'], a:1, w:'Secrets go in environment variables or a secrets manager, never in Git.'}},
{e:'🚏', t:'REST API with Express', lang:'js',
 b:`Express maps URLs to handler functions. Middleware runs before your handlers for JSON parsing, logging and authentication. Validate every input and return the right status code, and send errors to one central error handler.`,
 c:`const express = require("express");
const app = express();
app.use(express.json());

const todos = [];

app.get("/api/todos", (req, res) => res.json(todos));

app.post("/api/todos", (req, res) => {
  const title = (req.body.title || "").trim();
  if (!title) return res.status(400).json({ error: "title is required" });
  const todo = { id: todos.length + 1, title, done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

app.use((err, req, res, next) => {        // central error handler
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT || 3000);`,
 k:['Middleware = (req, res, next) => {}','400 for bad input, 201 for created','Never leak stack traces to clients'],
 p:{type:'mcq', q:'A client sends a POST without the required "title". Best response?', o:['200 OK','201 Created','400 Bad Request with an error message','500 Internal Server Error'], a:2, w:'Missing input is the client\'s mistake → 400.'}},
{e:'🌍', t:'CORS & configuration', lang:'js',
 b:`Browsers block a page from calling an API on a different origin (domain, port or protocol) unless the API allows it. That rule is CORS. Allow only the origins you trust, and keep settings like allowed origins, ports and database URLs in per-environment configuration.`,
 c:`const cors = require("cors");

const allowed = (process.env.ALLOWED_ORIGINS || "").split(",");
// e.g. ALLOWED_ORIGINS=https://myapp.com,http://localhost:5173

app.use(cors({
  origin: (origin, cb) =>
    !origin || allowed.includes(origin) ? cb(null, true) : cb(new Error("Blocked by CORS")),
  credentials: true
}));`,
 k:['CORS is enforced by browsers, not servers','Never use origin "*" together with cookies','Separate config for dev, test and prod'],
 p:{type:'mcq', q:'Your React app on localhost:5173 can\'t call your API on localhost:3000. Most likely cause?', o:['Wrong CSS','CORS — different port means different origin','Git conflict','The database is full'], a:1, w:'A different port is a different origin; the API must allow it.'}},
{e:'🐘', t:'SQL databases, indexes & ORMs', lang:'js',
 b:`Relational databases like PostgreSQL keep data in tables linked by keys, with transactions that keep data consistent. Indexes make lookups fast. An ORM such as Prisma lets you work with tables as typed objects and manages schema changes (migrations), while still using safe, parameterised queries.`,
 c:`// schema.prisma
// model Customer { id Int @id @default(autoincrement())  name String  orders Order[] }
// model Order    { id Int @id @default(autoincrement())  total Decimal
//                  customer Customer @relation(fields: [customerId], references: [id])
//                  customerId Int  @@index([customerId]) }

const top = await prisma.customer.findMany({
  include: { orders: true },
  where: { orders: { some: { total: { gt: 1000 } } } },
  take: 10
});`,
 k:['Primary key = unique id; foreign key links tables','Index the columns you filter and join on','Use migrations, never edit prod schemas by hand'],
 p:{type:'mcq', q:'Why use database migrations?', o:['To move servers','To version and repeat schema changes safely in every environment','To compress data','To speed up CSS'], a:1, w:'Migrations are version control for your schema.'}},
{e:'🍃', t:'NoSQL with MongoDB', lang:'js',
 b:`Document databases such as MongoDB store flexible JSON-like documents instead of rows. They shine when data is naturally nested, changes shape often, or is read as a whole (a product with variants, a user profile). Relational databases remain the better fit for many-to-many relationships and strict transactions.`,
 c:`await db.collection("products").insertOne({
  name: "Running shoe",
  price: 2999,
  sizes: [7, 8, 9, 10],
  reviews: [{ user: "asha", stars: 5, text: "Super comfy" }]
});

const cheap = await db.collection("products")
  .find({ price: { $lt: 3000 }, sizes: 9 })
  .sort({ price: 1 })
  .toArray();

await db.collection("products").createIndex({ price: 1 });`,
 k:['Model data the way the app reads it','Embed data that is read together; reference data shared widely','Indexes matter in NoSQL too'],
 p:{type:'mcq', q:'Which data suits a document database best?', o:['Bank ledger with strict transactions across accounts','Product catalogue with varying attributes per product','A many-to-many enrolment system','Payroll tax tables'], a:1, w:'Flexible, nested product data fits documents well.'}},
{e:'⚛️', t:'React components & state', lang:'jsx',
 b:`React builds interfaces from components: functions that return markup (JSX). Props pass data down; state holds data that changes. When state updates, React re-renders that component. useEffect runs side effects such as fetching data.`,
 c:`import { useState, useEffect } from "react";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetch("/api/todos").then(r => r.json()).then(setTodos);
  }, []);                                    // [] = run once

  const add = () => {
    setTodos([...todos, { id: Date.now(), title: text }]); // new array, not push
    setText("");
  };

  return (
    <div>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={add} disabled={!text}>Add ➕</button>
      <ul>{todos.map(t => <li key={t.id}>{t.title}</li>)}</ul>
    </div>
  );
}`,
 k:['Props flow down, events flow up','Never mutate state — create new arrays/objects','Lists need a stable key'],
 p:{type:'mcq', q:'Why is todos.push(item) followed by setTodos(todos) a bug?', o:['push is slow','It mutates the same array, so React may not detect a change','push deletes items','It is not a bug'], a:1, w:'React compares references; create a new array: [...todos, item].'}},
{e:'🧭', t:'Routing & app state', lang:'jsx',
 b:`Real apps have many screens. React Router maps URLs to components. For data shared across screens, lift state up, use Context for simple global values (theme, user), and a data library such as TanStack Query to fetch, cache and refresh server data.`,
 c:`import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";

function Orders() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["orders"],
    queryFn: () => fetch("/api/orders").then(r => r.json())
  });
  if (isLoading) return <p>Loading… ⏳</p>;
  if (error) return <p>Could not load orders 😕</p>;
  return <ul>{data.map(o => <li key={o.id}>{o.item}</li>)}</ul>;
}

export default function App() {
  return (
    <QueryClientProvider client={new QueryClient()}>
      <BrowserRouter>
        <nav><Link to="/">Home</Link> <Link to="/orders">Orders</Link></nav>
        <Routes>
          <Route path="/" element={<h1>Home</h1>} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}`,
 k:['Server data ≠ UI state — treat them differently','Always design loading, empty and error states','Context for a few global values, not everything'],
 p:{type:'mcq', q:'Which three states should every data screen design for?', o:['Red, green, blue','Loading, error and empty/success','Small, medium, large','Login, logout, reset'], a:1, w:'Users need feedback while loading, on failure and when there is no data.'}},
{e:'🔐', t:'Authentication', lang:'js',
 b:`Store passwords only as slow, salted hashes (bcrypt or argon2). After login, identify the user with a secure session cookie or a short-lived signed token (JWT). Check permissions on the server for every protected request — hiding a button is not security.`,
 c:`const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

app.post("/api/login", async (req, res) => {
  const user = await findUserByEmail(req.body.email);
  const ok = user && await bcrypt.compare(req.body.password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid email or password" });
  const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "15m" });
  res.cookie("token", token, { httpOnly: true, secure: true, sameSite: "strict" });
  res.json({ ok: true });
});

function requireRole(role) {
  return (req, res, next) => req.user?.role === role ? next() : res.status(403).end();
}`,
 k:['Never store or log plain-text passwords','HttpOnly + Secure + SameSite cookies','Same error for wrong email or password'],
 p:{type:'mcq', q:'A logged-in user tries to open an admin-only API. Correct status?', o:['200','401','403','404 always'], a:2, w:'403 Forbidden: authenticated, but not allowed.'}},
{e:'🧪', t:'Automated testing', lang:'js',
 b:`Tests prove your code works and keeps working as it changes. Unit tests check small functions, integration tests check parts working together (API + database), and end-to-end tests drive the real app in a browser (Playwright). Run them automatically on every push.`,
 c:`// slugify.test.js
const { slugify } = require("./slugify");

test("lowercases and joins words with dashes", () => {
  expect(slugify("Hello World")).toBe("hello-world");
});

test("trims and collapses spaces", () => {
  expect(slugify("  Full   Stack  ")).toBe("full-stack");
});`,
 k:['Testing pyramid: many unit, some integration, few E2E','Arrange → Act → Assert','A bug fix should come with a test'],
 p:{type:'code', task:'Make the tests pass: slugify(title) lowercases, trims, and joins words with single dashes.',
   starter:`function slugify(title) {\n  // your code\n}\n\nconsole.log(slugify("  Full   Stack Quest "));`,
   test:`if (slugify("Hello World") !== "hello-world") throw '"Hello World" → "hello-world"';
if (slugify("  Full   Stack  ") !== "full-stack") throw '"  Full   Stack  " → "full-stack"';
if (slugify("API") !== "api") throw '"API" → "api"';
return true;`,
   solution:`function slugify(title) {\n  return title.trim().toLowerCase().split(/\\s+/).join("-");\n}`}},
{e:'🚀', t:'Deploy your app', lang:'bash',
 b:`An app is not finished until people can use it. Build the frontend into static files and host them on a CDN (Vercel, Netlify, Cloudflare Pages). Run the API on a platform such as Render, Railway or a cloud VM, use a managed database, set environment variables on the host, and serve everything over HTTPS with your own domain.`,
 c:`# Frontend
npm run build            # → dist/ static files → upload to CDN host

# Backend checklist
✅ PORT and DATABASE_URL from environment variables
✅ npm ci && npm run migrate && npm start
✅ Health check endpoint: GET /health → 200
✅ HTTPS + custom domain (api.myapp.com)
✅ Logs and error alerts switched on
✅ Daily database backups`,
 k:['Static frontend on a CDN, API on an app host','Separate dev / staging / production','Add a /health endpoint for monitoring'],
 p:{type:'mcq', q:'Why add a /health endpoint?', o:['For SEO','So hosts and monitors can check the app is alive','To store passwords','To build CSS'], a:1, w:'Load balancers and monitors call it to know if the app is healthy.'}}
],
capstone:{e:'✅', t:'Full stack task manager — live', brief:'Design, build, test and deploy a complete multi-user app.',
 steps:['Design the data model (users, projects, tasks) and draw it','Build the Express (or Node) REST API with validation and error handling','Use PostgreSQL with an ORM and migrations','Add sign-up / login with hashed passwords and protected routes','Build the React frontend with routing, loading, empty and error states','Write unit tests for logic and integration tests for the API','Deploy frontend + API + database with HTTPS and share the live link']},
quiz:[
{q:'Which status code fits a successful POST that created a record?', o:['200 OK','201 Created','204 No Content','302 Found'], a:1, w:'201 Created signals a new resource.'},
{q:'How should passwords be stored?', o:['Plain text','Base64','Hashed with bcrypt/argon2','Encrypted in localStorage'], a:2, w:'Slow salted hashes protect passwords if data leaks.'},
{q:'In React, what happens when state changes?', o:['Nothing until refresh','The component re-renders','The server restarts','The DOM is deleted'], a:1, w:'Updating state triggers a re-render.'},
{q:'Why add an index to a column?', o:['To encrypt it','To speed up lookups on it','To back it up','To make it optional'], a:1, w:'Indexes speed reads on filtered/joined columns.'},
{q:'What is Express middleware?', o:['A database','A function that runs between the request and the response','A CSS library','A test runner'], a:1, w:'(req, res, next) functions can inspect or change requests.'},
{q:'CORS rules are enforced by…', o:['The database','The browser','Git','The CDN only'], a:1, w:'Browsers block cross-origin calls unless the server allows them.'},
{q:'When is MongoDB usually a better fit than PostgreSQL?', o:['Strict multi-table financial transactions','Flexible nested documents that change shape','Complex reporting joins','Never'], a:1, w:'Documents suit flexible, nested data.'},
{q:'Why must every list item in React have a key?', o:['For styling','So React can track items between renders','For SEO','Keys are optional'], a:1, w:'Stable keys let React update lists correctly.'},
{q:'Which tool caches and refreshes server data in React?', o:['TanStack Query','Prettier','Webpack','ESLint'], a:0, w:'TanStack Query handles fetching, caching and refetching.'},
{q:'Where should you check a user\'s permissions?', o:['Only by hiding buttons','On the server for every request','In CSS','In localStorage'], a:1, w:'The server must enforce access; the UI can be bypassed.'},
{q:'What does an HttpOnly cookie protect against?', o:['Slow networks','JavaScript (e.g. XSS) reading the cookie','Large files','Typos'], a:1, w:'Scripts cannot read HttpOnly cookies.'},
{q:'Which test type drives the real app in a browser?', o:['Unit','Integration','End-to-end','Linting'], a:2, w:'E2E tools like Playwright click through the real UI.'},
{q:'What is a database migration?', o:['Moving to a new laptop','A versioned script that changes the schema','A backup','A query optimiser'], a:1, w:'Migrations apply schema changes the same way everywhere.'},
{q:'Where is the best place to host a built React frontend?', o:['On the database server','A static host / CDN','Inside Git only','In an email'], a:1, w:'Static files are fast and cheap on a CDN.'},
{q:'npm install --save-dev jest puts jest in…', o:['dependencies','devDependencies','peerDependencies','The OS'], a:1, w:'Tools only needed while developing go to devDependencies.'}
]},

{id:'consultant', name:'Consultant', emoji:'💼', color:'#c2255c', tag:'Quality, security, teamwork and client impact',
lessons:[
{e:'🔷', t:'TypeScript', lang:'ts',
 b:`TypeScript adds types to JavaScript so whole classes of bugs are caught before code runs, and editors can autocomplete and refactor safely. Describe your data with interfaces and types, and turn on strict mode.`,
 c:`interface Invoice {
  id: number;
  customer: string;
  amount: number;
  status: "draft" | "sent" | "paid";   // union of allowed values
  paidOn?: Date;                       // optional
}

function totalDue(items: Invoice[]): number {
  return items
    .filter(i => i.status !== "paid")
    .reduce((sum, i) => sum + i.amount, 0);
}

totalDue([{ id: 1, customer: "Acme", amount: 500, status: "sent" }]);`,
 k:['Turn on "strict": true','Prefer unknown over any','Union types model allowed values'],
 p:{type:'mcq', q:'Which type is the safer choice when you truly don\'t know a value\'s type?', o:['any','unknown','never','void'], a:1, w:'unknown forces you to check the type before using it.'}},
{e:'🤝', t:'Git team workflow', lang:'bash',
 b:`In a team, nobody pushes straight to main. Create a branch per feature, open a pull request (PR), get a review, let CI run the tests, then merge. A merge conflict means two people changed the same lines — open the file, keep the right code, remove the markers and commit.`,
 c:`git switch -c feature/export-excel
# ...work, commit...
git fetch origin
git rebase origin/main        # replay your commits on the latest main
# CONFLICT in report.js → edit file, remove <<<<<<< ======= >>>>>>>
git add report.js
git rebase --continue
git push -u origin feature/export-excel
# open a Pull Request → review → CI green → squash & merge`,
 k:['Small PRs get reviewed faster and better','Protect main: require review + passing CI','Rebase your own branch; never rewrite shared history'],
 p:{type:'mcq', q:'What do <<<<<<< and >>>>>>> markers in a file mean?', o:['A syntax highlight','A merge conflict to resolve','A comment','A new branch'], a:1, w:'Git marks both versions; you choose the final code.'}},
{e:'🛡️', t:'Web security (OWASP)', lang:'js',
 b:`The OWASP Top 10 lists the most common web risks: broken access control, injection, security misconfiguration, vulnerable dependencies and more. Defend with server-side permission checks, parameterised queries, output escaping, secure headers, and patched dependencies.`,
 c:`// ❌ SQL injection risk
db.query("SELECT * FROM users WHERE email = '" + email + "'");

// ✅ Parameterised query
db.query("SELECT * FROM users WHERE email = $1", [email]);

// ✅ Secure headers
app.use(require("helmet")());

// ✅ Check access on the server
if (invoice.ownerId !== req.user.id) return res.status(403).end();

// ✅ Scan dependencies
// npm audit   ·   GitHub Dependabot`,
 k:['Never trust client input','Least privilege for users and services','Patch dependencies regularly'],
 p:{type:'mcq', q:'User A changes the URL from /invoices/7 to /invoices/8 and sees User B\'s invoice. Which risk is this?', o:['XSS','Broken access control','Slow query','CORS'], a:1, w:'The server failed to check ownership — the #1 OWASP risk.'}},
{e:'⚡', t:'Performance & caching', lang:'js',
 b:`Measure before you optimise: use Lighthouse for pages and query plans (EXPLAIN) for databases. Common wins are caching expensive results, paginating big lists, compressing and lazy-loading assets, and removing N+1 queries (one query per row in a loop).`,
 c:`function memoize(fn) {
  const cache = new Map();
  return (x) => {
    if (cache.has(x)) return cache.get(x);   // ⚡ cache hit
    const result = fn(x);
    cache.set(x, result);
    return result;
  };
}

// N+1 ❌: for each order → SELECT customer ...
// Fixed ✅: one JOIN, or fetch all customers with WHERE id IN (...)`,
 k:['Profile first, then optimise the real bottleneck','Caches need an expiry (TTL) and invalidation','Paginate with LIMIT or cursors'],
 p:{type:'code', task:'Write memoize(fn): it returns a function that calls fn only once per argument and reuses the cached result after that.',
   starter:`function memoize(fn) {\n  // use a Map\n}\n`,
   test:`let calls = 0;
const slowSquare = (n) => { calls++; return n * n; };
const fast = memoize(slowSquare);
if (fast(4) !== 16 || fast(4) !== 16) throw "fast(4) should return 16";
if (calls !== 1) throw "fn should be called once for the same argument, was called " + calls + " times";
fast(5);
if (calls !== 2) throw "a new argument should call fn again";
return true;`,
   solution:`function memoize(fn) {\n  const cache = new Map();\n  return (x) => {\n    if (!cache.has(x)) cache.set(x, fn(x));\n    return cache.get(x);\n  };\n}`}},
{e:'📡', t:'GraphQL & WebSockets', lang:'graphql',
 b:`GraphQL lets the client ask for exactly the fields it needs in one request — handy for mobile apps and complex screens. WebSockets keep a connection open so the server can push updates instantly: chat, live dashboards, notifications. Plain REST stays the simplest default.`,
 c:`# GraphQL query
query {
  customer(id: 42) {
    name
    orders(last: 3) { id total status }
  }
}

// WebSocket (browser)
const ws = new WebSocket("wss://api.myapp.com/live");
ws.onmessage = (e) => {
  const update = JSON.parse(e.data);
  console.log("📈 New price", update.symbol, update.price);
};`,
 k:['REST: simple and cache-friendly','GraphQL: flexible queries, needs care with cost and caching','WebSockets: real-time push from server'],
 p:{type:'mcq', q:'Which fits a live chat feature best?', o:['Polling a CSV file','WebSockets','A nightly batch job','Email'], a:1, w:'WebSockets push messages instantly in both directions.'}},
{e:'📘', t:'API documentation (OpenAPI)', lang:'yaml',
 b:`An API is only as good as its documentation. OpenAPI (formerly Swagger) describes endpoints, inputs, outputs and errors in a standard file. From it you can generate interactive docs, client code and tests — and agree the contract with other teams before building.`,
 c:`openapi: 3.0.3
info: { title: Orders API, version: 1.0.0 }
paths:
  /orders/{id}:
    get:
      summary: Get one order
      parameters:
        - { name: id, in: path, required: true, schema: { type: integer } }
      responses:
        "200": { description: The order }
        "404": { description: Order not found }`,
 k:['Design the contract first, then build','Version your API: /v1/ or a header','Document errors, not just success'],
 p:{type:'mcq', q:'What is OpenAPI used for?', o:['Styling web pages','Describing an API\'s endpoints, inputs and outputs','Hosting servers','Encrypting data'], a:1, w:'It\'s the standard format for REST API contracts.'}},
{e:'♿', t:'Accessibility (a11y)', lang:'html',
 b:`About 1 in 6 people live with a disability, and in many countries accessibility is a legal requirement (WCAG standards). Use real buttons and labels, keep colour contrast high, make everything work with a keyboard, and test with a screen reader such as TalkBack or NVDA.`,
 c:`<!-- ❌ Not accessible -->
<div onclick="save()">Save</div>
<input placeholder="Email">

<!-- ✅ Accessible -->
<button type="submit">Save</button>
<label for="email">Email</label>
<input id="email" type="email" autocomplete="email" required>

<img src="chart.png" alt="Sales rose 20% from March to June">
<button aria-label="Close dialog">✖</button>`,
 k:['Every input needs a visible label','Contrast at least 4.5 : 1 for body text','Tab through your page — can you reach everything?'],
 p:{type:'mcq', q:'Why is <div onclick> a poor substitute for <button>?', o:['It is red','Keyboard and screen-reader users cannot use it properly','It loads slower','It is not valid HTML'], a:1, w:'Buttons are focusable and announced; divs are not.'}},
{e:'🐳', t:'Docker & CI/CD', lang:'dockerfile',
 b:`Docker packages your app with everything it needs so it runs the same on every machine. A CI/CD pipeline (GitHub Actions, GitLab CI, Jenkins) builds, tests, scans and deploys automatically on every change, so releases become boring and safe.`,
 c:`FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
USER node
EXPOSE 3000
CMD ["node", "server.js"]

# .github/workflows/ci.yml (idea)
# on push → npm ci → lint → test → docker build → push image → deploy to staging`,
 k:['Image = recipe, container = running copy','Small base images, no secrets baked in','Pipeline fails fast when tests fail'],
 p:{type:'mcq', q:'In Docker, what is an image?', o:['A running process','A packaged template that containers start from','A screenshot','A database'], a:1, w:'Containers are running instances of images.'}},
{e:'📋', t:'Logging & monitoring', lang:'js',
 b:`When something breaks at 2 a.m., logs tell you why. Write structured logs (JSON) with a level, message, time and a request id so you can search and correlate them. Never log passwords, tokens or personal data. Send errors to a tool like Sentry and alert on user-facing problems.`,
 c:`function logEvent(level, msg, data = {}) {
  return JSON.stringify({ time: new Date().toISOString(), level, msg, ...data });
}

console.log(logEvent("info", "order created", { orderId: 42, requestId: "r-9f1" }));
// {"time":"2026-11-28T10:00:00.000Z","level":"info","msg":"order created","orderId":42,"requestId":"r-9f1"}`,
 k:['Levels: debug, info, warn, error','Include a request id to trace one user journey','Mask secrets and personal data'],
 p:{type:'code', task:'Write logEvent(level, msg, data) that returns a JSON string with level, msg, a time field, and every key from data.',
   starter:`function logEvent(level, msg, data = {}) {\n  // return a JSON string\n}\n\nconsole.log(logEvent("info", "hello", { user: 7 }));`,
   test:`const out = JSON.parse(logEvent("warn", "disk low", { pct: 91 }));
if (out.level !== "warn" || out.msg !== "disk low") throw "level and msg are required";
if (out.pct !== 91) throw "keys from data should be included";
if (!out.time) throw "include a time field";
return true;`,
   solution:`function logEvent(level, msg, data = {}) {\n  return JSON.stringify({ time: new Date().toISOString(), level, msg, ...data });\n}`}},
{e:'💬', t:'Requirements, estimates & stakeholders', lang:'text',
 b:`A consultant turns business needs into working software and keeps everyone aligned. Ask "why" before "how", write user stories with testable acceptance criteria, estimate in ranges with stated assumptions, and communicate risks early. Demo working software often — it beats status reports.`,
 c:`User story
  As a finance manager
  I want to export monthly costs to Excel
  So that I can share them with leadership

Acceptance criteria
  ✅ Includes all cost centres for the chosen month
  ✅ Downloads in under 5 seconds for 50k rows
  ✅ Only managers can export

Estimate: 3–5 days (assumes existing report API; excludes formatting changes)
Risk: data volume unknown → spike 0.5 day first`,
 k:['Clarify the problem before the solution','Ranges + assumptions, never a single guess','Escalate risks early with options'],
 p:{type:'mcq', q:'A client asks for "a quick change". Best first step?', o:['Start coding immediately','Clarify the goal, scope and acceptance criteria','Say no','Double the estimate silently'], a:1, w:'Understanding the real need avoids rework.'}}
],
capstone:{e:'🏅', t:'Client-ready upgrade', brief:'Take your Specialist app and make it production-grade for a client.',
 steps:['Convert the codebase to TypeScript with strict mode','Work in branches with pull requests and code reviews','Run a security review against the OWASP Top 10 and fix findings','Fix accessibility issues (labels, contrast, keyboard) and test with a screen reader','Add caching and pagination; measure before and after with Lighthouse','Document the API with OpenAPI','Containerise with Docker and add a CI/CD pipeline','Add structured logging and error alerts','Write a one-page handover for the client: scope, decisions, risks, next steps']},
quiz:[
{q:'What is the best defence against SQL injection?', o:['Hiding the database','Parameterised queries','HTTPS','Minifying code'], a:1, w:'Parameters keep data separate from SQL commands.'},
{q:'What should you do before optimising performance?', o:['Rewrite it','Measure and profile','Add servers','Remove tests'], a:1, w:'Fix the real bottleneck, not a guess.'},
{q:'Which TypeScript type is safer than any for unknown values?', o:['never','object','unknown','void'], a:2, w:'unknown forces a check before use.'},
{q:'Good acceptance criteria are…', o:['Vague','Specific and testable','Written after release','Only about colours'], a:1, w:'Testable criteria make "done" clear.'},
{q:'Which is the #1 OWASP risk in recent lists?', o:['Broken access control','Slow pages','Missing favicons','Large images'], a:0, w:'Users accessing data or actions they shouldn\'t.'},
{q:'What is an N+1 query problem?', o:['A typo','Running one extra query per row in a loop','Too many indexes','A missing JOIN keyword'], a:1, w:'Replace the loop of queries with one JOIN or IN query.'},
{q:'Why keep pull requests small?', o:['Git limits size','Faster, more careful reviews and fewer conflicts','To get more commits','Not important'], a:1, w:'Small PRs are easier to review and safer to merge.'},
{q:'What does a CI pipeline typically do on every push?', o:['Sends emails only','Builds, tests and checks the code automatically','Deletes branches','Writes documentation'], a:1, w:'CI catches problems before merging.'},
{q:'Which is a good structured log?', o:['"something broke"','{"level":"error","msg":"payment failed","orderId":42}','A screenshot','console.log(password)'], a:1, w:'Structured fields are searchable.'},
{q:'Minimum contrast ratio for normal body text under WCAG AA?', o:['1.5 : 1','3 : 1','4.5 : 1','10 : 1'], a:2, w:'4.5 : 1 for normal text, 3 : 1 for large text.'},
{q:'GraphQL is especially useful when…', o:['Clients need flexible, exact sets of fields','You need a static website','You are writing CSS','You need a database backup'], a:0, w:'Clients request precisely the data they need.'},
{q:'What should never be in a Docker image?', o:['App code','Secrets like passwords and keys','A start command','A base image'], a:1, w:'Inject secrets at runtime instead.'},
{q:'An OpenAPI file mainly describes…', o:['The database disk','The API contract: endpoints, inputs, outputs, errors','CSS styles','Git history'], a:1, w:'It is the standard REST API description.'},
{q:'How should you present an estimate to a client?', o:['A single exact number','A range with assumptions and risks','"It depends" only','Refuse to estimate'], a:1, w:'Ranges set honest expectations.'},
{q:'Running git rebase on a branch others already pulled is risky because…', o:['It is slow','It rewrites shared history','It deletes main','It is always safe'], a:1, w:'Rewriting shared commits breaks teammates\' copies.'}
]},

{id:'architect', name:'Solution Architect', emoji:'🏛️', color:'#5f3dc4', tag:'Design systems that scale, survive and evolve',
lessons:[
{e:'🧭', t:'Monolith vs microservices', lang:'text',
 b:`A monolith is one deployable application: simple to build, test and run. Microservices split a system into independently deployable services owned by separate teams: flexible, but they add network failures, distributed data and heavy operations. Most products should start as a well-structured modular monolith and split only where there is a clear reason.`,
 c:`Modular monolith            Microservices
────────────────            ─────────────
1 deployment                many deployments
1 database (per module)     database per service
easy debugging              needs tracing & service discovery
best for 1–3 teams          scales to many teams

Split when: different scaling needs · different release speeds ·
            separate team ownership · strong business boundary`,
 k:['Choose by team size and change rate, not hype','Split along business capabilities (DDD bounded contexts)','Avoid a "distributed monolith"'],
 p:{type:'mcq', q:'A 4-person startup is building its first product. A sensible default?', o:['30 microservices','A modular monolith','No database','One service per developer'], a:1, w:'Start simple; split later when there is a real need.'}},
{e:'📈', t:'Scalability & availability', lang:'text',
 b:`Scale vertically (a bigger machine) or horizontally (more machines behind a load balancer). Horizontal scaling needs stateless app servers, with sessions and files kept in shared stores. Availability comes from removing single points of failure: multiple instances, zones and database replicas.`,
 c:`Users → CDN → Load balancer → [App] [App] [App]   (auto-scaling)
                                 │
                 Redis cache ─── Primary DB ──▶ Read replicas
                                 │
                         Object storage (files)

Availability targets
  99.9%   ≈ 8.8 hours downtime / year
  99.99%  ≈ 53 minutes downtime / year`,
 k:['Stateless services scale easily','Every extra "9" costs much more','Cache reads, queue slow writes'],
 p:{type:'mcq', q:'Why should app servers be stateless?', o:['To save disk','So any instance can serve any request and you can add or remove instances','To avoid databases','HTML requires it'], a:1, w:'Stateless instances can scale freely behind a load balancer.'}},
{e:'🗄️', t:'Data at scale', lang:'text',
 b:`Data usually becomes the bottleneck first. Read replicas spread read traffic; sharding splits data across databases by a key such as customer id; CQRS separates the write model from read-optimised views. Analytics belongs in a data warehouse (BigQuery, Snowflake, Redshift) fed by pipelines, not on the live database.`,
 c:`Writes ──▶ Primary DB ──replicate──▶ Replica 1, Replica 2  (reads)

Sharding by customer_id:
  shard A: ids 0–999k     shard B: 1M–1.99M     shard C: 2M+

OLTP (app database)  ──ETL/CDC──▶  Data warehouse ──▶ BI dashboards

CAP: during a network split choose Consistency OR Availability`,
 k:['Pick shard keys that spread load evenly','Replicas can lag — design for slightly stale reads','Keep heavy analytics off the live database'],
 p:{type:'mcq', q:'What does sharding do?', o:['Encrypts data','Splits data across multiple databases by a key','Backs up data','Compresses images'], a:1, w:'Each shard holds part of the data, spreading load.'}},
{e:'📨', t:'Queues & event-driven design', lang:'text',
 b:`Message queues and event streams (RabbitMQ, Kafka, SQS) decouple services: a producer publishes an event, and consumers process it at their own pace. This absorbs traffic spikes and lets new features subscribe without changing the producer. Messages can arrive twice or out of order, so design for it.`,
 c:`OrderService ──"OrderPlaced"──▶ [ Kafka / Queue ]
                                  ├─▶ BillingService
                                  ├─▶ EmailService
                                  └─▶ AnalyticsService

Rules
  • Consumers are idempotent (processing twice = same result)
  • Failed messages go to a dead-letter queue
  • Retry with exponential backoff
  • Outbox pattern: save data + event in one DB transaction`,
 k:['Async = resilient but eventually consistent','Make consumers idempotent','Monitor queue depth and age'],
 p:{type:'mcq', q:'What does "idempotent consumer" mean?', o:['It runs faster','Processing the same message twice has the same effect as once','It never fails','It uses less memory'], a:1, w:'Queues may redeliver, so repeats must be safe.'}},
{e:'🚪', t:'API gateway & integration', lang:'text',
 b:`An API gateway is the single front door to your services. It handles authentication, rate limiting, routing, request logging and versioning, so each service doesn't repeat that work. For enterprise integration, choose between synchronous APIs, async events, and scheduled file or batch transfers based on timeliness and reliability needs.`,
 c:`Mobile / Web / Partners
        │
   ┌────▼─────────────── API Gateway ───────────────┐
   │ auth · rate limit · routing · logging · /v1 /v2 │
   └────┬───────────┬──────────────┬────────────────┘
     Orders      Payments       Catalogue

Integration choices
  Real-time need → REST/gRPC     Many listeners → events
  Large nightly volume → batch/files (SFTP, ETL)`,
 k:['Centralise cross-cutting concerns at the edge','Rate-limit to protect services','Use a backend-for-frontend when web and mobile differ a lot'],
 p:{type:'mcq', q:'Which job belongs in an API gateway?', o:['Rendering React components','Authentication and rate limiting for all services','Storing invoices','Running database migrations'], a:1, w:'Gateways handle cross-cutting edge concerns.'}},
{e:'🪪', t:'Identity at scale: OAuth2, OIDC & SSO', lang:'text',
 b:`Enterprises don't want a new password per app. Single sign-on (SSO) uses an identity provider (Microsoft Entra ID, Okta, Google, Auth0). OpenID Connect (OIDC) proves who the user is; OAuth2 grants an app limited access to an API through tokens and scopes. Use the authorization code flow with PKCE for web and mobile apps.`,
 c:`1. User clicks "Sign in with Microsoft"
2. App → Identity Provider (login + MFA)
3. IdP → App: authorization code
4. App exchanges code (+ PKCE verifier) for tokens
      id_token      → who the user is (OIDC)
      access_token  → call APIs with scopes, e.g. orders.read
      refresh_token → get new access tokens
5. API validates the token signature, expiry, audience and scopes`,
 k:['Don\'t build your own login system for enterprises','Short-lived access tokens, least-privilege scopes','Turn on MFA'],
 p:{type:'mcq', q:'What does OpenID Connect add on top of OAuth2?', o:['Faster networks','A standard way to verify the user\'s identity (id token)','Database replication','CSS themes'], a:1, w:'OAuth2 is for access; OIDC adds authentication.'}},
{e:'☸️', t:'Kubernetes & containers at scale', lang:'yaml',
 b:`Kubernetes runs and heals containers across a cluster of machines. You declare the desired state — how many copies, which image, how much CPU — and it keeps reality matching: restarting crashed containers, rolling out new versions and scaling on load. It is powerful but complex; managed services (EKS, AKS, GKE) or simpler platforms are often enough.`,
 c:`apiVersion: apps/v1
kind: Deployment
metadata: { name: orders-api }
spec:
  replicas: 3
  selector: { matchLabels: { app: orders-api } }
  template:
    metadata: { labels: { app: orders-api } }
    spec:
      containers:
        - name: api
          image: registry.example.com/orders-api:1.4.2
          resources: { requests: { cpu: 250m, memory: 256Mi } }
          readinessProbe: { httpGet: { path: /health, port: 3000 } }`,
 k:['Declare desired state; Kubernetes reconciles','Set resource requests and health probes','Prefer managed clusters or simpler platforms when you can'],
 p:{type:'mcq', q:'If a container in a Deployment crashes, Kubernetes…', o:['Emails you and waits','Restarts it to match the desired replica count','Deletes the cluster','Does nothing'], a:1, w:'It continuously reconciles to the declared state.'}},
{e:'☁️', t:'Cloud, IaC & cost (FinOps)', lang:'hcl',
 b:`Cloud gives you compute, storage and managed services on demand. Infrastructure as Code (Terraform, Bicep, CloudFormation) defines environments in version-controlled files, so they can be reviewed and recreated. Cost is an architecture concern: right-size resources, auto-scale, use reserved or spot pricing, and tag everything to see who spends what.`,
 c:`resource "aws_s3_bucket" "reports" {
  bucket = "acme-finance-reports"
  tags = {
    env         = "prod"
    owner       = "finance-platform"
    cost_centre = "CC-1042"
  }
}

# terraform plan   → preview changes (review in a PR)
# terraform apply  → create / update

# Cost levers: right-size · auto-scale · reserved/spot · storage tiers · turn off dev at night`,
 k:['Prefer managed services over self-run ones','Same IaC code for dev, test and prod','Tag resources and set budgets with alerts'],
 p:{type:'mcq', q:'Why define infrastructure as code?', o:['It looks nicer','Environments become reviewable, repeatable and version-controlled','It is free','It removes the need for security'], a:1, w:'IaC turns infrastructure changes into reviewed code.'}},
{e:'🆘', t:'Resilience & disaster recovery', lang:'js',
 b:`Everything fails eventually: servers, networks, whole regions. Add timeouts to every call, retry with backoff, and use circuit breakers so one slow service doesn't take down the rest. For disaster recovery, agree RPO (how much data you can lose) and RTO (how long you can be down) with the business, then design backups and failover to meet them — and practise restores.`,
 c:`async function retry(fn, times = 3, delayMs = 200) {
  for (let attempt = 1; attempt <= times; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt === times) throw err;
      await new Promise(r => setTimeout(r, delayMs * 2 ** (attempt - 1))); // backoff
    }
  }
}

// RPO 15 min → point-in-time backups every few minutes
// RTO 1 hour  → warm standby in a second region`,
 k:['Timeouts everywhere; no call waits forever','An untested backup is not a backup','RPO = data loss, RTO = downtime'],
 p:{type:'code', task:'Write async retry(fn, times): call fn; if it throws, try again up to "times" attempts in total, then throw the last error. (No delay needed here.)',
   starter:`async function retry(fn, times = 3) {\n  // your code\n}\n`,
   test:`let n = 0;
const flaky = async () => { n++; if (n < 3) throw new Error("fail " + n); return "ok"; };
if ((await retry(flaky, 3)) !== "ok") throw "should succeed on the 3rd attempt";
let m = 0, threw = false;
try { await retry(async () => { m++; throw new Error("always"); }, 2); } catch (e) { threw = true; }
if (!threw) throw "should throw after all attempts fail";
if (m !== 2) throw "should try exactly 'times' attempts, tried " + m;
return true;`,
   solution:`async function retry(fn, times = 3) {\n  for (let i = 1; i <= times; i++) {\n    try {\n      return await fn();\n    } catch (err) {\n      if (i === times) throw err;\n    }\n  }\n}`}},
{e:'🤖', t:'AI-powered systems', lang:'js',
 b:`Most new products now include AI features. Architects decide where a large language model (LLM) adds value and how to make it safe and affordable. Retrieval-augmented generation (RAG) gives the model your company's documents at question time, so answers are grounded. Add guardrails: no secrets in prompts, validate outputs, log usage and cost, and keep a human in the loop for important decisions.`,
 c:`// RAG flow
// 1. Split documents into chunks → create embeddings → store in a vector database
// 2. User asks a question → find the most similar chunks
// 3. Send question + chunks to the LLM with clear instructions

const context = await vectorDb.search(embed(question), { topK: 5 });
const answer = await llm.generate({
  system: "Answer only from the context. If unsure, say you don't know.",
  messages: [{ role: "user", content: question + "\\n\\nContext:\\n" + context.join("\\n") }],
  maxTokens: 500
});`,
 k:['Ground answers in your data with RAG','Treat model output as untrusted input','Track latency, quality and cost per request'],
 p:{type:'mcq', q:'What problem does RAG mainly solve?', o:['Slow CSS','Grounding AI answers in your own up-to-date documents','Database backups','Faster Wi-Fi'], a:1, w:'Retrieved context reduces made-up answers and adds company knowledge.'}},
{e:'🔭', t:'Observability', lang:'text',
 b:`You can't fix what you can't see. Combine logs (what happened), metrics (how much and how fast) and traces (where time went across services), linked by a trace id. Define SLOs with the business and alert on user-facing symptoms, not every small blip.`,
 c:`Golden signals
  ⏱️ Latency     – how long requests take (p95, p99)
  📶 Traffic     – requests per second
  ❌ Errors      – failure rate
  🔋 Saturation  – how full CPU, memory, queues are

SLO example: 99% of checkout calls < 300 ms over 30 days
Error budget: 1% → if spent, pause features and fix reliability`,
 k:['Structured logs + metrics + traces (OpenTelemetry)','Alert on symptoms users feel','Error budgets balance speed and reliability'],
 p:{type:'mcq', q:'Which is NOT one of the three pillars of observability?', o:['Logs','Metrics','Traces','Wireframes'], a:3, w:'Logs, metrics and traces.'}},
{e:'⚖️', t:'Trade-offs & decision records', lang:'markdown',
 b:`Architecture is the art of trade-offs: cost vs speed, consistency vs availability, build vs buy. There is no "best", only "best for this context now". Record important choices in Architecture Decision Records (ADRs) and communicate them with simple diagrams (C4 model) that executives and engineers both understand.`,
 c:`# ADR-007: Use PostgreSQL for the billing service

Status: Accepted (2026-11-28)
Context: Strong consistency and complex reporting needed; team knows SQL.
Options: PostgreSQL · MongoDB · DynamoDB
Decision: Managed PostgreSQL with read replicas.
Consequences:
  + ACID transactions, mature tooling, easy hiring
  − Write scaling limited; revisit at 10x volume`,
 k:['Write down context, options and consequences','Diagrams: context → containers → components (C4)','Revisit decisions as needs change'],
 p:{type:'mcq', q:'What should an ADR always include?', o:['Only the final choice','Context, options considered, decision and consequences','Source code','Team salaries'], a:1, w:'The "why" helps future teams understand and revisit it.'}}
],
capstone:{e:'🍱', t:'Architect a food-delivery platform', brief:'Produce a full solution design for a city-scale food-delivery app and present it.',
 steps:['Gather requirements: users, restaurants, riders; peak orders per minute; SLAs','Estimate capacity: requests per second, storage per year, bandwidth','Draw C4 context and container diagrams','Choose architecture (modular monolith vs services) and write ADRs for key choices','Design the data model, caching, and event flow (order placed → kitchen → rider)','Plan identity (SSO for staff, social login for customers) and the API gateway','Define observability: SLOs, dashboards and alerts','Write the disaster-recovery plan with RPO / RTO and a monthly cost estimate','Add one AI feature (e.g. delivery-time prediction or support assistant) with guardrails','Present the design to peers and capture feedback']},
quiz:[
{q:'Why keep application servers stateless?', o:['To save disk','So any instance can handle any request and you can scale horizontally','To avoid a database','HTML requires it'], a:1, w:'Stateless instances scale behind a load balancer.'},
{q:'What does an idempotent consumer guarantee?', o:['Speed','Processing a message twice has the same effect as once','No failures','Less memory'], a:1, w:'Queues can redeliver messages.'},
{q:'Which is NOT an observability pillar?', o:['Logs','Metrics','Traces','Wireframes'], a:3, w:'Logs, metrics, traces.'},
{q:'What is an ADR?', o:['A database type','A record of an architecture decision and its reasons','A deployment tool','An API standard'], a:1, w:'Context, decision and consequences.'},
{q:'For a small team building a new product, a sensible default is…', o:['50 microservices','A modular monolith','No database','Rewrite yearly'], a:1, w:'Split later when needed.'},
{q:'RPO describes…', o:['Maximum acceptable data loss (time)','Maximum downtime','Requests per second','Number of replicas'], a:0, w:'Recovery Point Objective = how much data you can lose.'},
{q:'RTO describes…', o:['Maximum acceptable downtime to recover','Data loss','Cost','Latency'], a:0, w:'Recovery Time Objective = how fast you must be back.'},
{q:'What does a circuit breaker do?', o:['Cuts power to servers','Stops calling a failing service for a while to prevent cascading failure','Encrypts traffic','Compresses logs'], a:1, w:'It fails fast and gives the broken service time to recover.'},
{q:'OAuth2 is mainly for…', o:['Granting apps limited access to APIs via tokens','Styling pages','Database sharding','Image compression'], a:0, w:'OIDC adds identity on top.'},
{q:'Which belongs in an API gateway?', o:['Business rules for invoices','Auth, rate limiting and routing','Database backups','Frontend rendering'], a:1, w:'Cross-cutting edge concerns.'},
{q:'Where should heavy analytics queries run?', o:['On the live app database','In a data warehouse fed by pipelines','In the browser','In the API gateway'], a:1, w:'Keep analytics load off production OLTP.'},
{q:'In Kubernetes you mainly declare…', o:['Every command step by step','The desired state (replicas, image, resources)','CSS rules','User passwords'], a:1, w:'Kubernetes reconciles reality to the desired state.'},
{q:'A key way to control cloud cost is…', o:['Never tagging resources','Right-sizing, auto-scaling and tagging with budgets','Running everything at max size','Avoiding IaC'], a:1, w:'FinOps makes spend visible and optimised.'},
{q:'With RAG, an AI assistant answers using…', o:['Only its training data','Relevant chunks retrieved from your documents','Random web pages','CSS files'], a:1, w:'Retrieval grounds answers in your content.'},
{q:'The CAP theorem says that during a network partition you must choose between…', o:['Cost and performance','Consistency and availability','CPU and memory','REST and GraphQL'], a:1, w:'Partition tolerance is a given; pick C or A.'}
]}
],

placement:[
{lv:0, q:'Which tag links an external CSS file?', o:['<style src>','<link rel="stylesheet" href="...">','<css>','<script href>'], a:1, w:'<link rel="stylesheet"> loads a stylesheet.'},
{lv:0, q:'What does this log?  let x = 2; x = x * 3; console.log(x)', o:['2','5','6','23'], a:2, w:'2 × 3 = 6.'},
{lv:0, q:'Which command creates a new Git branch and switches to it?', o:['git branch -d x','git switch -c x','git push x','git log x'], a:1, w:'switch -c creates and switches.'},
{lv:1, q:'What does [1, 2, 3].map(n => n * 2) return?', o:['[1, 2, 3]','6','[2, 4, 6]','[1, 4, 9]'], a:2, w:'map doubles each item.'},
{lv:1, q:'Which SQL returns customers with no orders?', o:['INNER JOIN orders','LEFT JOIN orders … WHERE orders.id IS NULL','SELECT * FROM orders','GROUP BY customer'], a:1, w:'LEFT JOIN + IS NULL finds non-matches.'},
{lv:1, q:'Inside an async function, what does await do?', o:['Blocks the whole browser','Pauses that function until the Promise settles','Creates a thread','Ignores errors'], a:1, w:'Other code keeps running meanwhile.'},
{lv:2, q:'Your API on port 3000 is called from a page on port 5173 and the browser blocks it. What must the API configure?', o:['Indexes','CORS allowed origins','A CDN','A cron job'], a:1, w:'Different port = different origin.'},
{lv:2, q:'Where should a JWT for a web app ideally be stored to resist XSS?', o:['localStorage','An HttpOnly, Secure cookie','A global JS variable','The URL'], a:1, w:'Scripts cannot read HttpOnly cookies.'},
{lv:2, q:'In React, what does useEffect(fn, []) do?', o:['Runs fn on every keystroke','Runs fn once after the first render','Never runs','Runs on the server only'], a:1, w:'An empty dependency array means run once.'},
{lv:3, q:'A page lists 500 orders and runs one query per order to load its customer. Best fix?', o:['Add more RAM','Use one JOIN or a single IN query','Cache CSS','Turn off logging'], a:1, w:'That is the N+1 problem.'},
{lv:3, q:'Which change most improves screen-reader access to a form?', o:['Placeholder text only','Visible <label for> tied to each input','Smaller fonts','More colours'], a:1, w:'Labels are announced and clickable.'},
{lv:3, q:'Where should secrets come from when a Docker container starts?', o:['Baked into the image','Runtime environment variables / secret manager','The Dockerfile comments','Git history'], a:1, w:'Never bake secrets into images.'},
{lv:4, q:'Orders must never be lost even if the email service is down for an hour. Best design?', o:['Call email synchronously and fail the order','Publish an event to a durable queue that the email service consumes later','Skip emails','Retry forever in the request'], a:1, w:'Durable queues decouple and absorb outages.'},
{lv:4, q:'The business can lose at most 5 minutes of data. Which number did they give you?', o:['RTO','RPO','SLA','TTL'], a:1, w:'RPO = acceptable data loss.'},
{lv:4, q:'Read traffic is 20× writes and the database CPU is maxed. First scaling step?', o:['Shard immediately','Add caching and read replicas','Switch to microservices','Buy a bigger CDN'], a:1, w:'Cheaper, simpler wins before sharding.'}
],

glossary:[
['API','Application Programming Interface — a defined way for programs to talk to each other.'],
['REST','A style of API using HTTP methods (GET, POST…) on resource URLs.'],
['JSON','JavaScript Object Notation — the common text format for data exchange.'],
['DNS','Domain Name System — translates domain names into IP addresses.'],
['HTTPS','HTTP over TLS — encrypted web traffic.'],
['DOM','Document Object Model — the browser\'s live tree of the page that JS can change.'],
['Frontend','The part of an app that runs in the browser or on the device.'],
['Backend','Servers, APIs and databases behind the app.'],
['Promise','An object representing a value that will be available later.'],
['async / await','Syntax for writing asynchronous code that reads top to bottom.'],
['Regex','Regular expression — a pattern for matching text.'],
['SQL','Structured Query Language for relational databases.'],
['JOIN','SQL operation that combines rows from related tables.'],
['Index','A database structure that speeds up lookups on columns.'],
['ORM','Object-Relational Mapper — work with tables as objects in code (e.g. Prisma).'],
['Migration','A versioned script that changes a database schema.'],
['NoSQL','Non-relational databases such as document stores (MongoDB).'],
['CORS','Cross-Origin Resource Sharing — browser rule for calling APIs on other origins.'],
['Middleware','Function that runs between a request and the final handler.'],
['JWT','JSON Web Token — a signed token carrying claims about a user.'],
['Hashing','One-way transformation; used to store passwords safely.'],
['XSS','Cross-site scripting — injecting scripts into pages other users see.'],
['SQL injection','Attack that alters a query through unsafe string concatenation.'],
['OWASP','Open Worldwide Application Security Project — publishes the Top 10 web risks.'],
['TypeScript','JavaScript with static types.'],
['Pull request','A proposed change that teammates review before merging.'],
['CI/CD','Continuous integration and delivery — automated build, test and deploy.'],
['Docker','Tool that packages apps into portable containers.'],
['Kubernetes','System that runs and heals containers across a cluster.'],
['IaC','Infrastructure as Code — defining cloud resources in files (Terraform).'],
['CDN','Content Delivery Network — servers worldwide that serve files fast.'],
['Load balancer','Spreads incoming traffic across several servers.'],
['Cache','Fast storage of results to avoid repeating slow work.'],
['Sharding','Splitting data across databases by a key.'],
['Replica','A copy of a database kept in sync for reads or failover.'],
['Message queue','Buffer that passes messages between services asynchronously.'],
['Idempotent','Doing it twice gives the same result as doing it once.'],
['API gateway','Single entry point that handles auth, routing and rate limits.'],
['OAuth2','Standard for granting apps limited access to APIs via tokens.'],
['OIDC','OpenID Connect — identity layer on OAuth2 used for SSO.'],
['SSO','Single sign-on — one login for many apps.'],
['SLO','Service Level Objective — a target such as 99.9% success.'],
['RPO','Recovery Point Objective — maximum acceptable data loss.'],
['RTO','Recovery Time Objective — maximum acceptable downtime.'],
['Circuit breaker','Pattern that stops calling a failing service temporarily.'],
['ADR','Architecture Decision Record — documents a decision and its reasons.'],
['RAG','Retrieval-augmented generation — giving an AI model relevant documents at question time.'],
['LLM','Large language model — AI model that understands and generates text.'],
['WebSocket','Persistent two-way connection for real-time updates.'],
['GraphQL','Query language letting clients ask for exactly the data they need.'],
['OpenAPI','Standard format for describing REST APIs.'],
['WCAG','Web Content Accessibility Guidelines.']
]
};
