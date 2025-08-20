import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.brand}>
            <h3>LandingPage</h3>
            <p>构建现代化的网站解决方案</p>
          </div>
          
          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <h4>产品</h4>
              <ul>
                <li><a href="#features">特性</a></li>
                <li><a href="#pricing">定价</a></li>
                <li><a href="#docs">文档</a></li>
              </ul>
            </div>
            
            <div className={styles.linkGroup}>
              <h4>公司</h4>
              <ul>
                <li><a href="#about">关于我们</a></li>
                <li><a href="#contact">联系我们</a></li>
                <li><a href="#careers">招聘</a></li>
              </ul>
            </div>
            
            <div className={styles.linkGroup}>
              <h4>支持</h4>
              <ul>
                <li><a href="#help">帮助中心</a></li>
                <li><a href="#community">社区</a></li>
                <li><a href="#status">状态页面</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <div className={styles.copyright}>
            <p>&copy; {currentYear} LandingPage. 保留所有权利。</p>
          </div>
          <div className={styles.social}>
            <a 
              href="#" 
              className={styles.socialLink}
              aria-label="GitHub"
            >
              <span>GitHub</span>
            </a>
            <a 
              href="#" 
              className={styles.socialLink}
              aria-label="Twitter"
            >
              <span>Twitter</span>
            </a>
            <a 
              href="#" 
              className={styles.socialLink}
              aria-label="LinkedIn"
            >
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;