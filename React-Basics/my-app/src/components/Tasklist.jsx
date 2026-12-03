function Tasklist() {
  const tasks = [
    {
      id: 1,
      name: "Title1",
      message: "This is the first message",
      age: 20,
    },
    {
      id: 2,
      name: "Title2",
      message: "This is the second message",
      age: 25,
    },
    {
      id: 3,
      name: "Title3",
      message: "This is the third message",
      age: 20,
    },
  ];
  return (
    <>
      <h1>Task List</h1>
      <ul>
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            title={task.name}
            message={task.message}
            age={task.age}
          />
        ))}
      </ul>
    </>
  );
}
