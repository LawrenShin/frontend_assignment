import TodoBoard from './features/todo/TodoBoard';
import UsersApiActions from './features/users/UsersApiActions';

export default function App() {
  return (
    <main className="page-shell">
      <TodoBoard />
      <UsersApiActions />
    </main>
  );
}
