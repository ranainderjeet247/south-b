export function normalizeOptionItems(items) {
  return items.map((item, index) => {
    if (typeof item === "string") {
      return {
        label: item,
        value: item,
        onClick: undefined,
        key: `${item}-${index}`,
      };
    }
    return {
      label: item.label ?? String(item.value ?? index),
      value: item.value ?? item.label,
      onClick: item.onClick,
      key: String(item.value ?? item.label ?? index),
    };
  });
}
