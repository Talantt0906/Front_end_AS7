$(document).ready(function() {
    // Task 8: Basic Animation ----------------
    $("#animateBtn1").click(function() {
        $("#box1").animate({
            width: "200px",
            height: "200px",
            left: "100px"
        }, 1000);
    });

    // Task 9: Sequential Animations ----------------
    $("#animateBtn2").click(function() {
        $("#box2")
            .animate({ left: "150px" }, 500)
            .animate({ top: "100px" }, 500)
            .animate({ width: "50px", height: "50px" }, 500)
            .animate({ left: "0px", top: "0px", width: "100px", height: "100px" }, 500);
    });

    // Task 10: Combined Animation ----------------
    $("#animateBtn3").click(function() {
        $("#box3").animate({
            left: "150px",
            top: "50px",
            width: "150px",
            height: "150px",
            opacity: 0.5
        }, 1000).animate({
            left: "0px",
            top: "0px",
            width: "100px",
            height: "100px",
            opacity: 1
        }, 1000);
    });
});
