export function safeText(value: unknown) {
  return String(value ?? '');
}

export function isSelected(item: any, selected: unknown) {
  return item.id === selected || item.label === selected || item.selected === true;
}
