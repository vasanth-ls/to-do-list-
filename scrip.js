

var names=document.getElementById("name");
var number=document.getElementById("number");
var course=document.getElementById("course");
var email=document.getElementById("email");
var save=document.getElementById("save");

var container=document.getElementById("container");
var container=document.getElementById("container1")
// eithu eathuku na ella value uhhh add panni yachu nu chekc panrom oru vela oru field pannnalana alert message varuam 
save.addEventListener("click",function(event){
    var gender=document.querySelector('input[name="gender"]:checked')
    if(
        names.value==="" || number.value===""||course.value==="" || email.value===""|| gender.value===""
    ){
        alert("Plese enter the fidels fully")
        return;
    }
    //creating a new table ;why na mela annupura value antha heading killa store agua so oru tow for create
    var tr=document.createElement("tr");
    //dates one one col row la 
    var td1=document.createElement("td");
    td1.textContent=names.value;
    var td2=document.createElement("td");
    td2.textContent=number.value;
    var td3=document.createElement("td");
    td3.textContent=course.value;
    var td4=document.createElement("td");
    td4.textContent=gender.value;
    var td5=document.createElement("td");
    td5.textContent=email.value;
    var td6=document.createElement("td");

    var del=document.createElement("button");
    del.textContent="delete";
    del.className="deletes";
    //delete functinality
    del.addEventListener("click",function(event){
        event.target.parentElement.parentElement.remove();
        
    })
    td6.append(del);
    tr.append(td1);
    tr.append(td2);
    tr.append(td3);
    tr.append(td4);
    tr.append(td5);
    tr.append(td6);
    container1.append(tr);
    //clearing all dates on update first row 
    names.value="";
    number.value="";
    course.value="";
    email.value="";

    




    

})
