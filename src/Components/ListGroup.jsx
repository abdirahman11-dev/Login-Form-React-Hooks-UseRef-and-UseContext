import { useState } from "react";

function ListGroup({ items }) {
  const [selectedIndex, setSelectedIndex] = useState(-1);
  return (
    <div>
      <ul className="list-group">
        {items.length == 0 && <p>No item found!</p>}
        {items.map((item, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={item}
            onClick={() => setSelectedIndex(index)}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ListGroup;
