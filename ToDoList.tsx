let NoteNumberArray: string[] = []


const NoteInfo = {
  title: "",
  message: ""
}


export function Note() {
  return( <textarea style={{ color: "blue", backgroundColor: "yellow", width: 400, height :400 }} />



 );
}


const ExampleInfo = {
title:'Example Task',
message: "This is an example task"
}

export function ExampleTask() {
return (
<div style= {{backgroundColor: "blue", width:60, height: 60}}>
<h2 style= {{fontSize: 8}}>{ExampleInfo.title}</h2>
<p>{ExampleInfo.message}</p>
</div>

)}



export function CreateButton() {
   <button type="button" className="TheCreateButton" >MakeANote</button>;
  addEventListener("click", () => {
alert("success");  })
return <Note />
}

    



export default function MyApp() {
  return (
   <div>
    <title>To Do List</title>
      <ExampleTask />
      <CreateButton />
      
    </div>
  );
}

