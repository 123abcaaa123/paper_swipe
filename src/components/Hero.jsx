import styles from './Hero.module.css';

const Hero = () => {
  const scrollToFeatures = () => {
    const featuresElement = document.getElementById('features');
    if (featuresElement) {
      featuresElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            构建出色的
            <span className={styles.highlight}>现代网站</span>
          </h1>
          <p className={styles.subtitle}>
            快速、响应式、可访问的网站解决方案。使用最新技术栈，为您的业务提供最佳的在线体验。
          </p>
          <div className={styles.actions}>
            <button 
              className={styles.ctaButton}
              onClick={scrollToFeatures}
              aria-label="查看我们的特性"
            >
              了解特性
            </button>
            <button className={styles.secondaryButton}>
              立即开始
            </button>
          </div>
        </div>
        <div className={styles.visual}>
          <div className={styles.illustration}>
            <div className={styles.shape1}></div>
            <div className={styles.shape2}></div>
            <div className={styles.shape3}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;