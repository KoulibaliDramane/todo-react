import { Trash } from "lucide-react";

type Todo = {
    id: number;
    text: string;
    priority: Priority;
    completed: boolean;
}

type Priority = "Urgente" | "Moyenne" | "Basse"

type Props = {
    todo : Todo;
    onDelete: () => void;
    onToggle: () => void;
}

function TodoItem({todo, onDelete, onToggle}: Props) {
    return (
        <li className="p-3">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <input 
                    type="checkbox" 
                    className="checkbox checkbox-primary checkbox-sm"
                    checked={todo.completed}
                    onChange={onToggle}
                    />
                    <span className="text-md font-bold">
                    <span>{todo.text}</span>
                </span>
                <span 
                    className={`badge badge-sm badge-soft
                    ${todo.priority === "Urgente" ? "badge-error" : ""} 
                    ${todo.priority === "Moyenne" ? "badge-warning" : ""} 
                    ${todo.priority === "Basse" ? "badge-success" : ""} 
                    badge-md`}>
                    {todo.priority}
                </span>

                </div>
                <button
                className="btn btn-sm btn-error btn-soft"
                onClick={onDelete}
                >
                    <Trash className="w-4 h-4"/>
                </button>
            </div>
        </li>
    )
}

export default TodoItem;