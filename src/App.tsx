import {useEffect, useState} from "react";
import TodoItem from "./TodoItem";
import { Construction } from "lucide-react";

type Todo = {
    id: number;
    text: string;
    priority: Priority;
    completed: boolean;
}

type Priority = "Urgente" | "Moyenne" | "Basse"

function App(){
    const [input, setInput] = useState("");
    const [priority, setPriority] = useState<Priority>("Moyenne");

    const savedTodos = localStorage.getItem("todos");
    const parsed = savedTodos ? JSON.parse(savedTodos) : [];
    const initialTodos = parsed.map((t: any) => ({ ...t, completed: t.completed ?? false }));
    const [todos, setTodos] = useState<Todo[]>(initialTodos);
    const [filter, setFilter] = useState<Priority | "Tous">("Tous");

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    },[todos])

    function addTodo(){
        if(input.trim() == ""){
            return;
        }

        const newTodo:Todo = {
            id: Date.now(),
            text: input.trim(),
            priority: priority
            ,completed: false
        }

        const newTodos = [newTodo, ...todos];
        setTodos(newTodos);

        setInput("")
        setPriority("Moyenne")
        console.log(newTodos);
    }

    let filteredTodos: Todo [] = []

    if(filter === "Tous"){
        filteredTodos = todos
    }else {
        filteredTodos = todos.filter((todo) => todo.priority === filter)
    }

    const urgenteCount = todos.filter((todo) => todo.priority === "Urgente").length;
    const mediumCount = todos.filter((todo) => todo.priority === "Moyenne").length;
    const lowCount = todos.filter((todo) => todo.priority === "Basse").length;
    const totalCount = todos.length;

    const deleteTodo = (id: number) => {
        const newTodos = todos.filter((todo) => todo.id !== id);
        setTodos(newTodos);
    }

    const toggleCompleted = (id: number) => {
        const newTodos = todos.map((todo) => todo.id === id ? {...todo, completed: !todo.completed} : todo);
        setTodos(newTodos);
    }

    const completedCount = todos.filter((t) => t.completed).length;

    const deleteCompleted = () => {
        if(completedCount === 0) return;
        const confirmMsg = `Supprimer ${completedCount} tâche(s) cochée(s) ?`;
        if(!window.confirm(confirmMsg)) return;
        const newTodos = todos.filter((todo) => !todo.completed);
        setTodos(newTodos);
    }

    return (
        <div className="flex justify-center">
            <div className="w-2/3 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-2xl">
                <div className="flex gap-4">
                    <input
                        type="text"
                        className="input w-full"
                        placeholder="Ajouter une tâche"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <select
                        className="select w-2/5"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value as Priority)}
                    >
                        <option value="Urgente">Urgente</option>
                        <option value="Moyenne">Moyenne</option>
                        <option value="Basse">Basse</option>
                    </select>
                    <button className="btn btn-primary" onClick={addTodo}>Ajouter</button>
                </div>
                <div className="space-y-2 flex-1 h-fit">
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex flex-wrap gap-4">
                            <button
                                className={`btn btn-soft ${filter === "Tous"? "btn-primary": ""}`}
                                onClick={() => setFilter("Tous")}>
                            Tous ({totalCount})
                            </button>
                            <button
                                className={`btn btn-soft ${filter === "Urgente"? "btn-primary": ""}`}
                                onClick={() => setFilter("Urgente")}>
                            Urgente ({urgenteCount})
                            </button>
                            <button
                                className={`btn btn-soft ${filter === "Moyenne"? "btn-primary": ""}`}
                                onClick={() => setFilter("Moyenne")}>
                            Moyenne ({mediumCount})
                            </button>
                            <button
                                className={`btn btn-soft ${filter === "Basse"? "btn-primary": ""}`}
                                onClick={() => setFilter("Basse")}>
                            Basse ({lowCount})
                            </button>
                        </div>
                        <button
                            className={`btn btn-soft ml-auto ${completedCount === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                            onClick={deleteCompleted}
                            disabled={completedCount === 0}
                        >
                            Supprimer cochées ({completedCount})
                        </button>
                    </div>
                    <div>
                        {filteredTodos.length > 0 ?
                            (
                                <ul className="divide-y divide-primary/20">
                                    {filteredTodos.map((todo)=>(
                                        <li key={todo.id}>
                                            <TodoItem todo={todo}
                                            onDelete={() => deleteTodo(todo.id)}
                                            onToggle={() => toggleCompleted(todo.id)} />
                                        </li>
                                    ))}
                                </ul>
                            ):(
                                <div className="flex justify-center items-center flex-col p-5">
                                    <div>
                                        <Construction strokeWidth={1} className="w-40 h-40 text-primary"/>
                                    </div>
                                    <p className="text-sm ">Aucune tâche</p>
                                </div>
                            )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App;