import { useState } from 'react';
import TemperatureChart from './TemperatureChart.js';
import CameraStatus from './CameraStatus.js';
import styles from '../styles/Dashboard.module.css';

export default function Dashboard({ cameras }) {
  const [selectedCamera, setSelectedCamera] = useState(cameras[0]?.id || null);

  return (
    <div className={styles.dashboard}>
      <div className={styles.statusGrid}>
        {cameras.map(camera => (
          <CameraStatus 
            key={camera.id} 
            camera={camera} 
            isSelected={selectedCamera === camera.id}
            onSelect={() => setSelectedCamera(camera.id)}
          />
        ))}
      </div>

      <div className={styles.chartSection}>
        <h2>Variação de Temperatura - Últimas 24 horas</h2>
        {selectedCamera ? (
          <TemperatureChart cameraId={selectedCamera} />
        ) : (
          <p>Selecione uma câmara para visualizar o gráfico</p>
        )}
      </div>
    </div>
  );
}