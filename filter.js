$(document).ready(function() {
    $("#projectSearch").on("keyup", function() {
        var value = $(this).val().toLowerCase();
        $(".project-time").filter(function() {
          $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1)
        });
    });
  });