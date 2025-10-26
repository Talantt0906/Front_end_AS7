$(document).ready(function() {
    // ---------------- Task 5: Add & Remove Elements ----------------
    let itemCount = 2;
    $("#addItemBtn").click(function() {
        itemCount++;
        $("#itemList").append("<li>Item " + itemCount + "</li>");
    });

    $("#removeItemBtn").click(function() {
        $("#itemList li:last").remove();
        if(itemCount > 0) itemCount--;
    });

    // ---------------- Task 6: Modifying Attributes ----------------
    $("#changeImgBtn").click(function() {
        $("#myImage").attr("src", "2.jpeg");
    });

    $("#changeLinkBtn").click(function() {
        $("#myLink").attr("href", "https://www.wikipedia.org");
        $("#myLink").text("Go to Wikipedia");
    });

    // ---------------- Task 7: Form Interaction ----------------
    $("#nameInput").on("input", function() {
        $("#displayName").text($(this).val());
    });

    $("#emailInput").on("input", function() {
        $("#displayEmail").text($(this).val());
    });
});
