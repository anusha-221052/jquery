$(document).ready(function(){ 
 
    // Selectors 
    // BASIC SELECTORS 
$("#basicBtn").click(function(){ 
 
    // $("element") 
    $("h3").css("color","blue"); 
 
    // $("#id") 
    $("#mainHeading").css("background","yellow"); 
 
    // $(".class") 
    $(".para").css("font-weight","bold"); 
 
    // $("element, element") 
    $("h1, h2").css("color","green"); 
 
}); 
// HIERARCHY SELECTORS 
$("#hierarchyBtn").click(function(){ 
 
    // $("parent child") 
    $("div p").css("color","red"); 
 
    // $("parent > child") 
    $("ul > li").css("background","lightblue"); 
 
    // $("prev + next") 
    $("h3 + ul").css("border","3px solid black"); 
 
    // $("prev ~ siblings") 
    $("h3 ~ button").css("background","orange"); 
 
}); 
// FILTER SELECTORS 
$("#filterBtn").click(function(){ 
 
    $("li:first").css("color","red"); 
    $("li:last").css("color","green"); 
    $("li:eq(1)").css("font-size","25px"); 
    $("li:even").css("background","pink"); 
    $("li:odd").css("background","lightgray"); 
    $("li:not(:first)").css("font-style","italic"); 
 
}); 
// ATTRIBUTE SELECTORS 
$("#attrBtn").click(function(){ 
 
    // $("[attribute]") 
    $("[type]").css("background","lightyellow"); 
 
    // $("[attribute=value]") 
    $("[type='password']").css("border","3px solid red"); 
 
    // $("[attribute^=value]")  → starts with 
    $("a[href^='https']").css("color","green"); 
 
    // $("[attribute$=value]") → ends with 
    $("img[src$='.jpg']").css("border","3px solid blue"); 
 
    // $("[attribute*=value]") → contains 
    $("img[src*='dog']").css("border","3px solid orange"); 
 
}); 
 
// ATTRIBUTE METHODS 
 
// attr() → change image source 
$("#changeImageBtn").click(function(){ 
    $("#myImage").attr("src","https://via.placeholder.com/300"); 
}); 
 
// prop() → disable checkbox 
$("#disableCheckBtn").click(function(){ 
    $("#myCheck").prop("disabled", true); 
}); 
 
// prop() → enable checkbox 
$("#enableCheckBtn").click(function(){ 
    $("#myCheck").prop("disabled", false); 
}); 
 
// val() → get input value 
$("#getValueBtn").click(function(){ 
    let name = $("#nameInput").val(); 
    $("#result").text("Entered Name: " + name); 
}); 
 
// removeAttr() → remove link 
$("#removeLinkBtn").click(function(){ 
    $("#myLink").removeAttr("href"); 
}); 
 
 
// CLICK 
$("#clickBtn").click(function(){ 
    $("#mouseOutput").text("Button Clicked"); 
}); 
 
// DOUBLE CLICK 
$("#dblclickBtn").dblclick(function(){ 
    $("#mouseOutput").text("Button Double Clicked"); 
}); 
 
// MOUSEENTER & MOUSELEAVE 
$("#hoverBtn").mouseenter(function(){ 
    $("#mouseOutput").text("Mouse Entered"); 
}); 
$("#hoverBtn").mouseleave(function(){ 
    $("#mouseOutput").text("Mouse Left"); 
}); 
 
// HOVER() 
$("#hoverBtn").hover(function(){ 
    $(this).css("background","yellow"); 
}); 
 
// MOUSEDOWN 
$("#mouseDownBtn").mousedown(function(){ 
    $("#mouseOutput").text("Mouse Down"); 
}); 
 
// MOUSEUP 
$("#mouseUpBtn").mouseup(function(){ 
    $("#mouseOutput").text("Mouse Up"); 
}); 
 
$("#keyboardInput").keypress(function(){ 
    $("#keyboardOutput").text("Key Pressed"); 
}); 
 
$("#keyboardInput").keydown(function(){ 
    $("#keyboardOutput").text("Key Down"); 
}); 
 
$("#keyboardInput").keyup(function(){ 
    $("#keyboardOutput").text("Key Up: " + $(this).val()); 
}); 
 
// FOCUS 
$("#nameField").focus(function(){ 
    $(this).css("background","lightblue"); 
}); 
 
// BLUR 
$("#nameField").blur(function(){ 
    $(this).css("background","white"); 
}); 
 
// CHANGE 
$("#course").change(function(){ 
    $("#formOutput").text("Selected: " + $(this).val()); 
}); 
 
// SUBMIT 
$("#myForm").submit(function(e){ 
    e.preventDefault(); 
    $("#formOutput").text("Form Submitted!"); 
}); 
 
function testClick(){ 
    $("#onOffOutput").text("Test Button Clicked!"); 
} 
 
// Attach event 
$("#onBtn").click(function(){ 
    $("#testBtn").on("click", testClick); 
}); 
 
// Remove event 
$("#offBtn").click(function(){ 
    $("#testBtn").off("click"); 
}); 
});