import styles from './FeatureCard.module.css';

const FeatureCard = ({ icon, title, description, delay = 0 }) => {
  return (
    <div 
      className={styles.card}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={styles.icon} aria-hidden="true">
        {icon}
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
};

export default FeatureCard;