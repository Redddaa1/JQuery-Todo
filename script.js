$(function () {
  // State
  const data = [];

  // Cache DOM elements
  const $myTodo = $("#myTodo");
  const $validasiInput = $("#validasiInput");
  const $toDo = $("#to_do");
  const $done = $("#done");
  const $submit = $("#submit");

  // Helpers
  function updateData(id, isDone) {
    const item = data.find((x) => x.id === id);
    if (item) item.done = isDone;
  }

  function removeFromData(id) {
    const idx = data.findIndex((x) => x.id === id);
    if (idx !== -1) data.splice(idx, 1);
  }

  function addTodo(text) {
    const id = Date.now();
    data.push({ id, text, done: false });

    const $li = $("<li>")
      .addClass("d-flex align-items-center gap-2 my-1")
      .attr("data-id", id);

    const $chk = $("<input type='checkbox'>").addClass("form-check-input todo-check");
    const $span = $("<span>").addClass("flex-grow-1").text(text);
    const $btn = $("<button>").addClass("btn btn-sm btn-danger remove").text("Delete");

    $li.append($chk, $span, $btn);
    $toDo.append($li);
  }

  function moveToDone($li, id) {
    $li.find(".todo-check").prop("checked", true);
    $li.appendTo($done);
    updateData(id, true);
  }

  function moveToTodo($li, id) {
    $li.find(".todo-check").prop("checked", false);
    $li.appendTo($toDo);
    updateData(id, false);
  }

  function hideModal() {
    const modalEl = document.getElementById("exampleModal");
    if (!modalEl) return;
    // Bootstrap 5 native API (no jQuery plugin)
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.hide();
  }

  // Events
  $submit.on("click", function () {
    const text = $.trim($myTodo.val());
    if (!text) {
      $validasiInput.text("Field tidak boleh kosong");
      return;
    }

    $validasiInput.empty();
    addTodo(text);
    $myTodo.val("");
    hideModal();
  });

  $myTodo.on("input", function () {
    if ($.trim($myTodo.val())) {
      $validasiInput.empty();
    }
  });

  $myTodo.on("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      $submit.trigger("click");
    }
  });

  // Delegate checkbox toggle between lists
  $toDo.on("change", ".todo-check", function () {
    const $li = $(this).closest("li");
    const id = Number($li.data("id"));
    if (this.checked) {
      moveToDone($li, id);
    }
  });

  $done.on("change", ".todo-check", function () {
    const $li = $(this).closest("li");
    const id = Number($li.data("id"));
    if (!this.checked) {
      moveToTodo($li, id);
    }
  });

  // Delegate delete buttons
  $toDo.on("click", ".remove", function () {
    const $li = $(this).closest("li");
    const id = Number($li.data("id"));
    removeFromData(id);
    $li.remove();
  });

  $done.on("click", ".remove", function () {
    const $li = $(this).closest("li");
    const id = Number($li.data("id"));
    removeFromData(id);
    $li.remove();
  });
});
