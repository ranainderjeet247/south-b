import { normalizeOptionItems } from "./normalizeOptionItems";
import "./OptionList.css";

export default function OptionList({
  items = [],
  showDividers = false,
  dividerColor,
  id,
  className = "",
  listRole = "list",
  optionRole,
  onItemClick,
}) {
  const normalized = normalizeOptionItems(items);
  const resolvedOptionRole =
    optionRole ?? (listRole === "listbox" ? "option" : undefined);

  const dividerStyle =
    dividerColor != null && dividerColor !== ""
      ? { "--option-list-divider-color": dividerColor }
      : undefined;

  return (
    <ul
      id={id}
      className={`option-list ${showDividers ? "option-list--divided" : ""} ${className}`.trim()}
      role={listRole}
      style={dividerStyle}
    >
      {normalized.map((item) => (
        <li
          key={item.key}
          className="option-list__row"
          role={resolvedOptionRole}
        >
          <button
            type="button"
            className="option-list__item"
            onClick={() => onItemClick?.(item)}
          >
            {item.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
