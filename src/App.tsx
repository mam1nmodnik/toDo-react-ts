import { useState, type FormEvent } from "react";
import "./App.css";
type toDoType = {
  key: number;
  title: string;
  date: string;
};

function App() {
  const [toDo, setToDo] = useState<toDoType[]>([]);
  const [inpTitle, setInpTitle] = useState<string>("");
  const [inpDate, setInpDate] = useState<string>("");

  function addToDo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const task: toDoType = {
      key: Date.now(),
      title: inpTitle,
      date: inpDate,
    };
    if (toDo.length == 0) return setToDo([task]);
    setToDo([...toDo, task]);
  } 
  function deleteTask(key: number){
    const newToDo = toDo.filter(task => task.key != key)
    setToDo([...newToDo])
  }
  return (
    <>
      <form className="flex flex-col gap-2 p-[10px]" onSubmit={addToDo}>
        <input
          type="text"
          onChange={(event) => setInpTitle(event.target.value)}
          className="p-[10px] bg-white text-black"
        />
        <input
          type="datetime-local"
          onChange={(event) => setInpDate(event.target.value)}
          className="p-[10px] bg-white text-black"
        />
        <button >Прикрепить задачу</button>
      </form>
      <div className="flex flex-col">
        {toDo.length === 0 ? (
          <p>Вы еще не опубликовали задачи</p>
        ) : (
          toDo.map((task) => (
            <div key={task.key} className="w-20 flex gap-2  align-center">
              <div className="w-[150px] flex gap-2">
                <p>{task.title}</p>
                <p>{task.date}</p>
              </div>
              <button onClick={() => deleteTask(task.key)}>Remove</button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default App;
