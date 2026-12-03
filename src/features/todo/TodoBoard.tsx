import { useAutoReturnList } from './useAutoReturnList';
import type { TodoItem } from './data';

interface ItemButtonProps {
  item: TodoItem;
  onClick: (item: TodoItem) => void;
  destination?: boolean;
}

function ItemButton({ item, onClick, destination = false }: ItemButtonProps) {
  return (
    <button
      className="item-button"
      onClick={() => onClick(item)}
      type="button"
      aria-label={destination ? `Return ${item.name} to list` : `Move ${item.name} to ${item.type}`}
    >
      {item.name}
    </button>
  );
}

export default function TodoBoard() {
  const { available, fruits, vegetables, moveToColumn, returnToList } = useAutoReturnList();

  return (
    <div className="todo-grid">
      <section className="todo-column" aria-label="Available items">
        <div className="column-heading">
          <h2>Items</h2>
          <span>{available.length}</span>
        </div>
        <div className="item-list">
          {available.map((item) => (
            <ItemButton key={item.id} item={item} onClick={moveToColumn} />
          ))}
        </div>
      </section>

      <section className="todo-column" aria-label="Fruit items">
        <div className="column-heading">
          <h2>Fruit</h2>
          <span>{fruits.length}</span>
        </div>
        <div className="item-list">
          {fruits.map((item) => (
            <ItemButton key={item.id} item={item} destination onClick={returnToList} />
          ))}
        </div>
      </section>

      <section className="todo-column" aria-label="Vegetable items">
        <div className="column-heading">
          <h2>Vegetables</h2>
          <span>{vegetables.length}</span>
        </div>
        <div className="item-list">
          {vegetables.map((item) => (
            <ItemButton key={item.id} item={item} destination onClick={returnToList} />
          ))}
        </div>
      </section>
    </div>
  );
}
