import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Sistema de Monitoramento - Supermercados</title>
        <meta name="description" content="Sistema de monitoramento de temperaturas para câmaras frias" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>
          Sistema de Monitoramento de <span>Temperaturas</span>
        </h1>

        <p className={styles.description}>
          Controle em tempo real das câmaras frias do seu supermercado
        </p>

        <div className={styles.grid}>
          <Link href="/dashboard" className={styles.card}>
            <h2>Painel de Controle &rarr;</h2>
            <p>Visualize em tempo real as temperaturas de todas as câmaras frias</p>
          </Link>

          <Link href="/history" className={styles.card}>
            <h2>Histórico &rarr;</h2>
            <p>Consulte o histórico de temperaturas e gere relatórios</p>
          </Link>

          <Link href="/alerts" className={styles.card}>
            <h2>Alertas &rarr;</h2>
            <p>Verifique os alertas e notificações do sistema</p>
          </Link>

          <Link href="/settings" className={styles.card}>
            <h2>Configurações &rarr;</h2>
            <p>Configure limites e parâmetros do sistema</p>
          </Link>
        </div>
      </main>
    </div>
  );
}