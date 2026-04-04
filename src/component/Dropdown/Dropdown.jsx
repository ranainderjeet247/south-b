import { useCallback, useEffect, useId, useRef, useState } from "react";
import OptionList from "../OptionList/OptionList";
import "./Dropdown.css";

export default function Dropdown({
  items = [],
  label = "Open",
  className = "",
  listClassName = "",
  align = "left",
  showDividers = false,
  dividerColor,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const listId = useId();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return undefined;
    const onDocMouseDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        close();
      }
    };
    const onEscape = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("mousedown", onDocMouseDown);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onDocMouseDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open, close]);

  return (
    <div
      className={`dropdown ${align === "right" ? "dropdown--align-right" : ""} ${className}`.trim()}
      ref={rootRef}
    >
      <button
        type="button"
        className="dropdown__trigger"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listId}
        onClick={() => setOpen((prev) => !prev)}
      >
        {label}
        <span className="dropdown__chevron" aria-hidden>
          ▾
        </span>
      </button>
      {open && (
        <OptionList
          id={listId}
          className={`dropdown__list ${listClassName}`.trim()}
          items={items}
          listRole="listbox"
          showDividers={showDividers}
          dividerColor={dividerColor}
          onItemClick={(item) => {
            item.onClick?.(item);
            close();
          }}
        />
      )}
    </div>
  );
}
