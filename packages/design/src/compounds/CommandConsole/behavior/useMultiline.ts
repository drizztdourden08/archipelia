/* @layer renderer-app @kind hook */
import { useCallback } from 'react';
import type { ClipboardEvent, KeyboardEvent } from 'react';
import { spliceText } from './splice-text';

type Field = HTMLInputElement | HTMLTextAreaElement;

const focusTextarea = (root: HTMLElement): void => {
  requestAnimationFrame(() => {
    const area = root.querySelector('textarea');
    if (!area) return;
    area.focus();
    area.setSelectionRange(area.value.length, area.value.length);
  });
};

const useMultiline = (value: string, onValueChange: ((value: string) => void) | undefined) => {
  const insert = useCallback((event: { currentTarget: HTMLElement; target: EventTarget }, text: string): void => {
    const field = event.target as Field;
    const start = field.selectionStart ?? value.length;
    const end = field.selectionEnd ?? value.length;
    onValueChange?.(spliceText(value, start, end, text));
    focusTextarea(event.currentTarget);
  }, [value, onValueChange]);

  const onPasteCapture = useCallback((event: ClipboardEvent<HTMLElement>): void => {
    const text = event.clipboardData.getData('text');
    if (!/[\r\n]/.test(text)) return;
    event.preventDefault();
    insert(event, text);
  }, [insert]);

  const onKeyDownCapture = useCallback((event: KeyboardEvent<HTMLElement>): void => {
    const onInput = (event.target as HTMLElement).tagName === 'INPUT';
    if (event.key !== 'Enter' || !event.shiftKey || !onInput || event.nativeEvent.isComposing) return;
    event.preventDefault();
    event.stopPropagation();
    insert(event, '\n');
  }, [insert]);

  return { onKeyDownCapture, onPasteCapture };
};

export { useMultiline };
