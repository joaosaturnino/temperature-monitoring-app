import styles from '../styles/Dashboard.module.css';

export default function CameraStatus({ camera, isSelected, onSelect }) {
  const getStatusClass = () => {
    if (camera.status === 'alerta') return styles.statusAlert;
    if (camera.currentTemp > camera.maxTemp || camera.currentTemp < camera.minTemp) {
      return styles.statusCritical;
    }
    return styles.statusNormal;
  };

  const getStatusText = () => {
    if (camera.status === 'alerta') return 'Em Alerta';
    if (camera.currentTemp > camera.maxTemp) return 'Acima do Limite';
    if (camera.currentTemp < camera.minTemp) return 'Abaixo do Limite';
    return 'Normal';
  };

  return (
    <div 
      className={`${styles.cameraCard} ${isSelected ? styles.selected : ''}`}
      onClick={onSelect}
    >
      <h3>{camera.name}</h3>
      <div className={styles.temperature}>
        {camera.currentTemp}°C
      </div>
      <div className={styles.limits}>
        <span>Min: {camera.minTemp}°C</span>
        <span>Max: {camera.maxTemp}°C</span>
      </div>
      <div className={`${styles.status} ${getStatusClass()}`}>
        {getStatusText()}
      </div>
    </div>
  );
}