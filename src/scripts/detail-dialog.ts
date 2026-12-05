export function bindDetailDialog(id: string) {
  const dialog = document.getElementById(id);
  if (!(dialog instanceof HTMLDialogElement)) throw new Error(`Missing detail dialog: ${id}`);

  let returnFocus: HTMLElement | undefined;
  dialog.addEventListener('close', () => {
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    returnFocus = undefined;
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  return {
    dialog,
    open(trigger?: HTMLElement) {
      if (dialog.open) return;
      returnFocus = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : undefined);
      dialog.showModal();
    },
  };
}
