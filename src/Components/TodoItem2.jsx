import React from "react";

function TodoItem2() {
  let todoName = "buy car";
  let todoDate = "12/4/2025";
  return (
    <div class="row kg-row">
      <div class="col-6">{todoName}</div>
      <div class="col-4">{todoDate}</div>
      <div class="col-2">
        <button type="button" class="btn btn-danger">
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem2;
