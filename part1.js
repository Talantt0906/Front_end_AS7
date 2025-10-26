// ---------------- Task 0 ----------------
$(document).ready(function() {
    console.log("jQuery is ready!");

    // ---------------- Task 1 ----------------

    
    $("#demo").text("Text changed by jQuery using ID");

    
    $(".example").html("<b>HTML changed using class selector</b>");

    
    $("span").css("color", "red");  
    $("span").css("font-weight", "bold");  
});

