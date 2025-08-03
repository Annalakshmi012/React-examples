import React, { useState } from 'react';

const EmojiReplacer = () => {
  const [text, setText] = useState('');

  const replaceEmojis = (input) => {
    return input.replace(/:\)/g, '🙂').replace(/:\(/g, '🙁');
  };

  return (
    <div>
      <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
      <h2>{replaceEmojis(text)}</h2>
    </div>
  );
};

export default EmojiReplacer;
