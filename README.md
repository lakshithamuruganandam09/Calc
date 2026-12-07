# Ex.06 Design of a Standard Calculator
## Date:1/12/26

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calc.html
<html>
<head>
    <title>Calculator</title>
    <link href="style.css" rel="stylesheet">
    <script src="index.js"></script>
</head>
<body>
    <h1>CALCULATOR</h1>
    <h2>LAKSHITHA M  -  26018363</h2>

    <div class="container">
        <input type="text" disabled id="t1">
        <br>
        <div class="parent">
            <div class="child">
                <button onclick="append('1')">1</button>
                <button onclick="append('2')">2</button>
                <button onclick="append('3')">3</button>
                <button onclick="AC()">AC</button>
            </div>
            <br>
            <div class="child">
                <button onclick="append('4')">4</button>
                <button onclick="append('5')">5</button>
                <button onclick="append('6')">6</button>
                <button onclick="append('+')">+</button>
            </div>
            <br>
            <div class="child">
                <button onclick="append('7')">7</button>
                <button onclick="append('8')">8</button>
                <button onclick="append('9')">9</button>
                <button onclick="append('-')">-</button>
            </div>
            <br>
            <div class="child">
                
                <button onclick="append('0')">0</button>
                <button onclick="append('*')">X</button>
                <button onclick="append('/')">/</button>
                <button onclick="Result()">=</button>
            </div>
            
        </div>
    </div>
</body>
</html>
index.js
function append(x)
{
    document.getElementById('t1').value += x;
}
function appendOperator(y)
{
    document.getElementById('t1').value += y;
}
function Result()
{
    var expr = document.getElementById('t1').value;
    document.getElementById('t1').value = eval(expr);
}
function AC()
{
    document.getElementById('t1').value = "";
}
window.AC = AC;
style.css
body
{
    text-align: center;
    justify-content: center;
}
h1
{
    color: black;
}
h2
{
    color: darkblue;
}
.container
{
    border: 3px solid palevioletred;
    width: 30%;
    padding: 15px;
    background: linear-gradient(60deg, deeppink);
    border-radius: 10px;
    text-align: center;
}
input
{
    width: 90%;
    padding: 12px;
    font-size: 22px;
    background:lightcoral;
    border: 2px solid black;
}
button
{
    border-radius: 50%;
    border: 2px solid plum;
    background:burlywood;
    width: 55px;
    height: 55px;
    font-size: 20px;
    box-shadow: 10px 10px 10px goldenrod;
}
.parent
{
    display: flex;
    flex-direction: column;
    justify-content: space-around;
}
.child
{
    display: flex;
    justify-content: space-around;
}
```
## OUTPUT:
![alt text](<Screenshot (55).png>)
![alt text](<Screenshot (56).png>)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
