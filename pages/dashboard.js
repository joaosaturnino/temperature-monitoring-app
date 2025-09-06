import { useState, useEffect } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar.js';
import Dashboard from '../components/Dashboard.js';
import styles from '../styles/Dashboard.module.css';

export default function DashboardPage() {
  const [cameras, setCameras] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulação de dados - em produção, viria de uma API
    const mockCameras = [
      { id: 1, name: 'Câmara de Congelados', currentTemp: -22.5, minTemp: -25, maxTemp: -18, status: 'normal' },
      { id: 2, name: 'Câmara de Resfriados', currentTemp: 4.2, minTemp: 2, maxTemp: 6, status: 'normal' },
      { id: 3, name: 'Câmara de Hortifruti', currentTemp: 8.5, minTemp: 6, maxTemp: 10, status: 'alerta' },
      { id: 4, name: 'Câmara de Bebidas', currentTemp: 7.1, minTemp: 5, maxTemp: 8, status: 'normal' },
    ];

    setCameras(mockCameras);
    setIsLoading(false);

    // Simular atualização em tempo real
    const interval = setInterval(() => {
      setCameras(prevCameras => 
        prevCameras.map(camera => ({
          ...camera,
          currentTemp: parseFloat((parseFloat(camera.currentTemp) + (Math.random() - 0.5)).toFixed(1))
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.container}>
      <Head>
        <title>Painel de Controle - Monitoramento</title>
        <meta name="description" content="Painel de monitoramento de temperaturas" />
      </Head>

      <Navbar />
      
      <main className={styles.main}>
        <h1 className={styles.title}>Painel de Monitoramento</h1>
        <p className={styles.description}>Temperaturas em tempo real das câmaras frias</p>
        
        {isLoading ? (
          <div className={styles.loading}>Carregando dados...</div>
        ) : (
          <Dashboard cameras={cameras} />
        )}
      </main>
    </div>
  );
}