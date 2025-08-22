const btn = document.querySelector("button");
btn.addEventListener("click", function addtask(e) {
  e.preventDefault();

  const taskvalue = document.querySelector("#task");
  const tasklist = document.querySelector(".list");
  let render = taskvalue.value;

  if (render == "") {
    alert("plz enter task");
  } else {
    let newlist = document.createElement("li");
    newlist.className = "flex flex-col sm:flex-row items-center justify-center gap-3 mt-4 bg-gradient-to-r from-indigo-200 via-cyan-200 to-green-200 p-4 rounded-xl shadow-md"; 
    // ✅ responsive, centered, gradient background for each task

    newlist.innerHTML = `
      <span class="text-task text-black font-semibold text-lg sm:text-xl px-4 py-2 rounded-lg bg-white bg-opacity-70 w-full sm:flex-1 text-center shadow">
        ${render}
      </span>
      <button class="edit-btn px-4 py-2 bg-gradient-to-r from-teal-400 to-blue-600 text-white font-medium rounded-lg w-full sm:w-auto shadow hover:opacity-90 transition">
        ✏️ Edit
      </button>
      <button class="delete-btn px-4 py-2 bg-gradient-to-r from-rose-400 to-red-600 text-white font-medium rounded-lg w-full sm:w-auto shadow hover:opacity-90 transition">
        🗑 Delete
      </button>`;

    // ✅ Edit button functionality
    const editbtn = newlist.querySelector(".edit-btn");
    editbtn.addEventListener("click", function () {
      const taskspan = newlist.querySelector(".text-task");
      const newtaskspan = prompt("edit your task:", taskspan.textContent);
      if (newtaskspan !== null && newtaskspan.trim() !== "") {
        taskspan.textContent = newtaskspan;
      }
    });

    // ✅ Delete button functionality
    const deleteBtn = newlist.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", function () {
      newlist.remove();
    });

    tasklist.appendChild(newlist);

    taskvalue.value = "";
  }
});
