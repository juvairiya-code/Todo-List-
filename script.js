
var ul=document.getElementById("list")
var input=document.getElementById("input")
function adding()
{
  var listitem=document.createElement("li")
  listitem.innerHTML=input.value+"<button onclick='deleting(event)'>Delete</button>"
  ul.append(listitem)
}
function deleting(event)
{
event.target.parentElement.remove()
}
