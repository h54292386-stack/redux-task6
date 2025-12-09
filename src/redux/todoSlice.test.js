import todoReducer, { addTodo, deleteTodo, editTodo } from "./todoSlice";
import { describe, expect, it } from "vitest";



describe("Todo Reducer Tests", () => {
  it("adds todo", () => {
    const state = [];
    const result = todoReducer(state, addTodo("Learn Redux"));
    expect(result.length).toBe(1);
  });

  it("deletes todo", () => {
    const state = [{ id: 1, text: "Test" }];
    const result = todoReducer(state, deleteTodo(1));
    expect(result.length).toBe(0);
  });

  it("edits todo", () => {
    const state = [{ id: 1, text: "Old Text" }];
    const result = todoReducer(
      state,
      editTodo({ id: 1, text: "New Text" })
    );
    expect(result[0].text).toBe("New Text");
  });
});


