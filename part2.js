$(document).ready(function() {
    // ---------------- Task 2: Visibility Methods ----------------
    $("#hideBtn").click(function() {
        $("#para").hide();
    });
    $("#showBtn").click(function() {
        $("#para").show();
    });
    $("#toggleBtn").click(function() {
        $("#para").toggle();
    });

    // ---------------- Task 3: Fade Methods ----------------
    $("#fadeInBtn").click(function() {
        $("#myImage").fadeIn();
    });
    $("#fadeOutBtn").click(function() {
        $("#myImage").fadeOut();
    });
    $("#fadeToggleBtn").click(function() {
        $("#myImage").fadeToggle();
    });

    // ---------------- Task 4: Slide Methods ----------------
    $("#slideUpBtn").click(function() {
        $("#collapsiblePanel").slideUp();
    });
    $("#slideDownBtn").click(function() {
        $("#collapsiblePanel").slideDown();
    });
    $("#slideToggleBtn").click(function() {
        $("#collapsiblePanel").slideToggle();
    });
});
