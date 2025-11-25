$(document).ready(function () {
  const all_notes = $("li a");

  // Save notes when user types
  all_notes.on("keyup", function () {
    const note_title = $(this).find("h2").text();
    const note_content = $(this).find("p").text();
    const item_key = "list_" + $(this).parent().index();

    const data = {
      title: note_title,
      content: note_content,
    };

    // Store note in localStorage
    window.localStorage.setItem(item_key, JSON.stringify(data));
  });

  // Load notes when page opens
  all_notes.each(function (index) {
    const data = JSON.parse(window.localStorage.getItem("list_" + index));

    if (data !== null) {
      const note_title = data.title;
      const note_content = data.content;
      $(this).find("h2").text(note_title);
      $(this).find("p").text(note_content);
    }
  });
});
