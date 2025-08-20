import FeatureCard from './FeatureCard';
import styles from './Features.module.css';

const Features = () => {
  const features = [
    {
      icon: "⚡",
      title: "超快速度",
      description: "采用最新的性能优化技术，确保您的网站加载速度极快，为用户提供出色的体验。"
    },
    {
      icon: "📱",
      title: "响应式设计",
      description: "完美适配所有设备，从手机到桌面，您的网站在任何屏幕上都能完美显示。"
    },
    {
      icon: "🔒",
      title: "安全可靠",
      description: "企业级安全保护，SSL加密，定期备份，让您的数据和用户信息得到最佳保护。"
    }
  ];

  return (
    <section id="features" className={styles.features}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>为什么选择我们</h2>
          <p>我们提供一站式的网站解决方案，让您专注于业务发展</p>
        </div>
        
        <div className={styles.grid}>
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 200}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;