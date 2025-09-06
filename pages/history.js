import { useState } from 'react';
import Head from 'next/head';
import Navbar from '../styles/NavBar.module.css';
import styles from '../styles/History.module.css';

export default function HistoryPage() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedCamera, setSelectedCamera] = useState('all');

  const handleGenerateReport = () => {
    // Lógica para gerar relatório
    alert('Relatório gerado para o período selecionado');
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Histórico - Monitoramento</title>
        <meta name="description" content="Histórico de temperaturas" />
      </Head>

      <Navbar />
      
      <main className={styles.main}>
        <h1 className={styles.title}>Histórico de Temperaturas</h1>
        
        <div className={styles.filters}>
          <div className={styles.filterGroup}>
            <label htmlFor="camera-select">Câmara:</label>
            <select 
              id="camera-select"
              value={selectedCamera} 
              onChange={(e) => setSelectedCamera(e.target.value)}
            >
              <option value="all">Todas as Câmaras</option>
              <option value="1">Câmara de Congelados</option>
              <option value="2">Câmara de Resfriados</option>
              <option value="3">Câmara de Hortifruti</option>
              <option value="4">Câmara de Bebidas</option>
            </select>
          </div>

          <div className={styles.filterGroup}>
            <label htmlFor="start-date">De:</label>
            <input 
              id="start-date"
              type="date" 
              value={startDate} 
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className={styles.filterGroup}>
            <label htmlFor="end-date">Até:</label>
            <input 
              id="end-date"
              type="date" 
              value={endDate} 
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <button 
            className={styles.generateButton}
            onClick={handleGenerateReport}
          >
            Gerar Relatório
          </button>
        </div>

        <div className={styles.reportSection}>
          <h2>Relatório de Temperaturas</h2>
          <p>Selecione os filtros e gere o relatório desejado.</p>
          {/* Aqui viria o componente de relatório com dados históricos */}
        </div>
      </main>
    </div>
  );
}