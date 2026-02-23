import TodoList from "@/components/TodoList";

export default function Home() {
  return (
    <main
      className="relative max-h-screen overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://cdn.pixabay.com/photo/2020/11/07/01/28/abstract-5719221_1280.jpg')",
      }}
    >
      <div className="relative z-10">
        <TodoList />
      </div>
    </main>
  );
}
