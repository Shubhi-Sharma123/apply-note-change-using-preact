import '@shopify/ui-extensions/preact';
import { render } from 'preact';
import { useState } from 'preact/hooks';
import { useApplyNoteChange } from '@shopify/ui-extensions/checkout/preact';

export default function extension() {
  render(<Extension />, document.body);
}

function Extension() {
  const applyNoteChange = useApplyNoteChange();
  const [note, setNote] = useState('');

  const handleNoteChange = async (input) => {
    const value = typeof input === 'string' ? input : input?.target?.value || '';
    setNote(value);

    const result = await applyNoteChange({
      type: 'updateNote',
      note: value,
    });

    console.log('applyNoteChange result:', result);
  };

  return (
    <s-text-field
      label="Order Notes"
      value={note}
      onChange={handleNoteChange}
    />
  );
}