
var notes = JSON.parse(localStorage.getItem("studentNotes")) || [];

function addNote() {
    var subject = document.getElementById("subject").value.trim();
    var title = document.getElementById("title").value.trim();
    var content = document.getElementById("content").value.trim();

    if (subject === "" || title === "" || content === "") {
        alert("Please fill all fields!");
        return;
    }

    var note = {
        subject: subject,
        title: title,
        content: content
    };

    notes.push(note);
    localStorage.setItem("studentNotes", JSON.stringify(notes));

    document.getElementById("subject").value = "";
    document.getElementById("title").value = "";
    document.getElementById("content").value = "";

    displayNotes();
}

function displayNotes() {
    var list = document.getElementById("notesList");
    var search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    notes.forEach(function(note, index) {

        var subject = note.subject || "";
        var title = note.title || "";
        var content = note.content || note.message || "";

        if (
            subject.toLowerCase().includes(search) ||
            title.toLowerCase().includes(search) ||
            content.toLowerCase().includes(search)
        ) {
            var div = document.createElement("div");
            div.className = "note";

            var heading = document.createElement("h3");
            heading.textContent = title || "Untitled Note";

            var sub = document.createElement("p");
            sub.innerHTML = "<b>Subject:</b> ";
            sub.appendChild(document.createTextNode(subject));

            var para = document.createElement("p");
            para.textContent = content;

            var btn = document.createElement("button");
            btn.className = "delete";
            btn.textContent = "Delete";

            btn.onclick = function() {
                deleteNote(index);
            };

            div.appendChild(heading);
            div.appendChild(sub);
            div.appendChild(para);
            div.appendChild(btn);

            list.appendChild(div);
        }
    });
}

function deleteNote(index) {
    if (confirm("Do you want to delete this note?")) {
        notes.splice(index, 1);
        localStorage.setItem("studentNotes", JSON.stringify(notes));
        displayNotes();
    }
}

displayNotes();
