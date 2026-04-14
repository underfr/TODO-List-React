import { useState } from "react";
import { Button } from "./Button";
import { Input } from "./Input";
import type { Todo } from "../types";

type Props = {
  id: Todo["id"];
  title: Todo["title"];
  completed: Todo["completed"];
  editTodo: (id: number, newTitle: string) => void;
  deleteTodo: (id: number) => void;
  toggleTodo: (id: number) => void;
};

export function TodoRow({
  id,
  title,
  completed,
  editTodo,
  deleteTodo,
  toggleTodo,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);

  return (
    <tr
      className={
        completed
          ? "bg-green-50 line-through text-gray-400"
          : "hover:bg-gray-50"
      }
    >
      <td className="px-4 py-3">
        {isEditing ? (
          <div className="flex items-center gap-2">
            <Input
              value={editedTitle}
              onChange={setEditedTitle}
              placeholder=""
            />
            <Button
              content="Valider"
              action={() => {
                if (editedTitle.trim() !== "") editTodo(id, editedTitle);
                setIsEditing(false);
              }}
            />
            <Button
              content="Annuler"
              action={() => {
                setEditedTitle(title);
                setIsEditing(false);
              }}
            />
          </div>
        ) : (
          <span>{title}</span>
        )}
      </td>
      <td className="px-4 py-3">
        {!isEditing && (
          <Button content="Modifier" action={() => setIsEditing(true)} />
        )}
      </td>
      <td className="px-4 py-3">
        <Button
          content="Supprimer"
          action={() => deleteTodo(id)}
          className="bg-red-500 hover:bg-red-600"
        />
      </td>
      <td className="px-4 py-3">
        <Button
          content={completed ? "Undo" : "Done"}
          action={() => toggleTodo(id)}
          className={
            completed
              ? "bg-yellow-400 hover:bg-yellow-500"
              : "bg-green-500 hover:bg-green-600"
          }
        />
      </td>
    </tr>
  );
}
