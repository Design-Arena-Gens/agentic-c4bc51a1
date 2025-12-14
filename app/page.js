'use client';

import { useState } from 'react';

const lyricsTemplates = {
  prem: [
    "ମୋ ପ୍ରେମର ଗୀତ ଗାଇବି\nତୋ ନାମରେ ସଜାଇବି\nହୃଦୟର ସ୍ବର ଉଠିବ\nତୋ ପାଇଁ ମୋ ଜୀବନ ଉତ୍ସର୍ଗିତ",
    "ତୋ ସ୍ମରଣରେ ମନ ଗାଏ\nପ୍ରେମର ଏ ମଧୁର ଗୀତ\nଦୂର ରହିଲେ ବି ପାଖେ\nତୋର ସ୍ବପ୍ନ ମୋ ପ୍ରୀତି",
    "ମୁଁ ତୋର, ତୁ ମୋର\nଏ ବନ୍ଧନ ଅଟୁଟ\nପ୍ରେମର ଡୋରିରେ ବନ୍ଧା\nଦୁଇ ହୃଦୟ ଏକସାଥେ"
  ],
  prakriti: [
    "ଶୀତଳ ବାୟୁ ବହୁଛି\nପ୍ରକୃତିର ସୁର ଗାଉଛି\nନୀଳ ଆକାଶ ତଳେ\nସବୁଜ ଧରଣୀ ମୋହୁଛି",
    "ପକ୍ଷୀରା କୁହୁକୁହୁ କରେ\nନଦୀ କଳକଳ ବହେ\nପ୍ରକୃତିର ଏ ସୁନ୍ଦରତା\nମନକୁ ମୋହି ନେଇଯାଏ",
    "ସବୁଜ ପାହାଡ଼, ନୀଳ ଜଳଧାରା\nପ୍ରକୃତିର ଅପାର ସୌନ୍ଦର୍ଯ୍ୟ\nଏହି ସୃଷ୍ଟିର ମାଝେ\nଖୋଜୁଛି ଶାନ୍ତି ଆଜି"
  ],
  bhakti: [
    "ଜଗନ୍ନାଥ ମୋର ପ୍ରଭୁ\nତୁମେ ମୋର ସମସ୍ତ\nଚରଣେ ମୁଁ ପଡ଼ିଛି\nତୁମେ ମୋର ଆଶ୍ରୟ",
    "ହେ ପ୍ରଭୁ ତୁମେ ମହାନ\nତୁମର କୃପା ଅପାର\nଭକ୍ତି ଭାବରେ ଗାଉଛି\nତୁମର ଜୟ ଗାନ",
    "ମନ୍ଦିରର ଘଣ୍ଟା ବାଜେ\nଆରତୀର ଜ୍ୟୋତି ଜଳେ\nପ୍ରଭୁଙ୍କ ନାମ ଜପୁଛି\nଶାନ୍ତି ମିଳେ ହୃଦୟରେ"
  ],
  maa: [
    "ମା' ମୋର ଧନ ଜୀବନ\nତୋର ସ୍ନେହ ଅପାର\nମୋ ସଂସାର ତୁ\nତୋରି ଛାଇଁରେ ମୁଁ ବଡ଼",
    "ମା'ର ମମତା ପାଖେ\nଏ ଦୁନିଆ ସୁନ୍ଦର\nତୋର ଆଶୀର୍ବାଦ ଛାତି\nମୁଁ ଜୟୀ ହେବି ସଦା",
    "ମାଆ ତୁ ମୋର ସବୁକିଛି\nତୋ ବିନା କିଛି ନାହିଁ\nତୋର ଚରଣତଳେ\nମିଳେ ମୋତେ ସୁଖ ଶାନ୍ତି"
  ],
  deshaprem: [
    "ଓଡ଼ିଶା ମୋ ଜନ୍ମଭୂମି\nତୋର ମାଟି ମୋର ପରିଚୟ\nଏହି ଧରଣୀ ପାଇଁ\nଉତ୍ସର୍ଗ କରିବି ଜୀବନ",
    "ସ୍ବାଧୀନତାର ଗୀତ ଗାଉଛି\nମାତୃଭୂମି ପାଇଁ ଛାତି ଠୋକି\nଦେଶ ପ୍ରେମର ଏ ପଥେ\nଚାଲିବୁ ଆମେ ସାହସେ",
    "ଓଡ଼ିଆ ଅସ୍ମିତାର ଗର୍ବ\nମାତୃଭାଷା ମୋର ପରିଚୟ\nଏହି ସଂସ୍କୃତି ରକ୍ଷା କରିବା\nଆମର ପବିତ୍ର କର୍ତ୍ତବ୍ୟ"
  ],
  ananda: [
    "ଖୁସି ମନେ ଗାଇବି ଗୀତ\nଆନନ୍ଦର ଏ ଉତ୍ସବ\nହସ ହସ ବଞ୍ଚିବା\nଜୀବନର ମଜା ଏହି",
    "ମନ ଉଲ୍ଲାସିତ ଆଜି\nଆନନ୍ଦ ଛାଇଯାଏ ଚାରିପଟେ\nଜୀବନ ଏକ ଉତ୍ସବ\nପ୍ରତିଦିନ ଏକ ନୂଆ ଖୁସି",
    "ନାଚୁଛି ଗାଉଛି ମନ\nଆନନ୍ଦରେ ଭରି ଯାଉଛି\nଜୀବନକୁ ଉପଭୋଗ କର\nଏହା ଏକ ଉପହାର ସୁନ୍ଦର"
  ]
};

const topicNames = {
  prem: 'ପ୍ରେମ (Love)',
  prakriti: 'ପ୍ରକୃତି (Nature)',
  bhakti: 'ଭକ୍ତି (Devotion)',
  maa: 'ମା (Mother)',
  deshaprem: 'ଦେଶପ୍ରେମ (Patriotism)',
  ananda: 'ଆନନ୍ଦ (Joy)'
};

export default function Home() {
  const [topic, setTopic] = useState('prem');
  const [length, setLength] = useState('short');
  const [lyrics, setLyrics] = useState('');

  const generateLyrics = () => {
    const templates = lyricsTemplates[topic];
    let result = '';

    if (length === 'short') {
      result = templates[Math.floor(Math.random() * templates.length)];
    } else if (length === 'medium') {
      const idx1 = Math.floor(Math.random() * templates.length);
      let idx2 = Math.floor(Math.random() * templates.length);
      while (idx2 === idx1) idx2 = Math.floor(Math.random() * templates.length);
      result = templates[idx1] + '\n\n' + templates[idx2];
    } else {
      result = templates.join('\n\n');
    }

    setLyrics(result);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: '#667eea',
          marginBottom: '10px',
          fontSize: '2.5rem'
        }}>🎵 Odia Song Lyrics Generator</h1>

        <p style={{
          textAlign: 'center',
          color: '#666',
          marginBottom: '40px',
          fontSize: '1.1rem'
        }}>ଓଡ଼ିଆ ଗୀତ ସୃଷ୍ଟି କରନ୍ତୁ</p>

        <div style={{ marginBottom: '30px' }}>
          <label style={{
            display: 'block',
            marginBottom: '10px',
            fontWeight: 'bold',
            color: '#333',
            fontSize: '1.1rem'
          }}>
            Topic (ବିଷୟ):
          </label>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            style={{
              width: '100%',
              padding: '15px',
              fontSize: '16px',
              borderRadius: '10px',
              border: '2px solid #ddd',
              cursor: 'pointer',
              background: 'white'
            }}
          >
            {Object.entries(topicNames).map(([key, name]) => (
              <option key={key} value={key}>{name}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <label style={{
            display: 'block',
            marginBottom: '10px',
            fontWeight: 'bold',
            color: '#333',
            fontSize: '1.1rem'
          }}>
            Length (ଲମ୍ବ):
          </label>
          <select
            value={length}
            onChange={(e) => setLength(e.target.value)}
            style={{
              width: '100%',
              padding: '15px',
              fontSize: '16px',
              borderRadius: '10px',
              border: '2px solid #ddd',
              cursor: 'pointer',
              background: 'white'
            }}
          >
            <option value="short">ଛୋଟ (Short) - 1 ପଦ</option>
            <option value="medium">ମଧ୍ୟମ (Medium) - 2 ପଦ</option>
            <option value="long">ଲମ୍ବା (Long) - 3 ପଦ</option>
          </select>
        </div>

        <button
          onClick={generateLyrics}
          style={{
            width: '100%',
            padding: '18px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            color: 'white',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            marginBottom: '30px',
            transition: 'transform 0.2s'
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >
          🎼 Generate Lyrics (ଗୀତ ସୃଷ୍ଟି କରନ୍ତୁ)
        </button>

        {lyrics && (
          <div style={{
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            padding: '30px',
            borderRadius: '15px',
            marginTop: '20px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{
              color: '#667eea',
              marginBottom: '20px',
              fontSize: '1.5rem'
            }}>✨ Your Odia Lyrics:</h2>
            <div style={{
              whiteSpace: 'pre-wrap',
              fontSize: '1.3rem',
              lineHeight: '2',
              color: '#333',
              fontWeight: '500',
              textAlign: 'center'
            }}>
              {lyrics}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
