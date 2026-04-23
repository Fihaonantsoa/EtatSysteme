import { useEffect, useState } from 'react';

export default function SInfo32() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const eventSource = new EventSource('http://localhost:3001/events');

    eventSource.onmessage = (e) => {
      // Extraire le niveau de log depuis la chaîne
      const logText = e.data;
      let level = 'Information'; // par défaut
      if (logText.includes('Error')) level = 'Error';
      else if (logText.includes('Warning')) level = 'Warning';

      const logItem = { text: logText, level };
      setLogs(prev => [logItem, ...prev].slice(0, 50)); // garde les 50 derniers
    };

    return () => eventSource.close();
  }, []);

  // Fonction pour choisir la couleur selon le niveau
  const getColor = (level) => {
    switch(level) {
      case 'Error': return '#ff4d4f';      // rouge
      case 'Warning': return '#faad14';    // orange
      default: return '#1890ff';           // bleu info
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h2>Logs système en direct</h2>
      <div style={{ maxHeight: '500px', overflowY: 'scroll', background: '#f0f0f0', padding: '10px', borderRadius: '8px' }}>
        {logs.map((log, idx) => (
          <div key={idx} style={{ color: getColor(log.level), marginBottom: '4px' }}>
            {log.text}
          </div>
        ))}
      </div>
    </div>
  );
}
