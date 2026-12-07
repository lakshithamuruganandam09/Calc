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