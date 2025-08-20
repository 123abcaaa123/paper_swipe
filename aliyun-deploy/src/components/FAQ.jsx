import { useState } from 'react';
import styles from './FAQ.module.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "这个产品适合什么样的用户？",
      answer: "我们的产品适合个人开发者、小型团队以及企业用户。无论您是想要构建个人网站、商业网站还是复杂的 Web 应用，我们都能为您提供合适的解决方案。"
    },
    {
      question: "如何开始使用？",
      answer: "非常简单！您只需要注册账户，选择合适的模板，然后通过我们的可视化编辑器进行自定义。整个过程只需要几分钟，不需要任何编程知识。"
    },
    {
      question: "是否支持移动端？",
      answer: "是的，我们所有的模板都是完全响应式的，在手机、平板和桌面设备上都能完美显示。我们采用移动优先的设计理念，确保最佳的用户体验。"
    },
    {
      question: "技术支持如何？",
      answer: "我们提供 24/7 的技术支持。您可以通过在线聊天、邮件或电话联系我们的技术团队。我们还提供详细的文档和视频教程帮助您快速上手。"
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleKeyDown = (event, index) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleFAQ(index);
    }
  };

  return (
    <section id="faq" className={styles.faq}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>常见问题</h2>
          <p>找到您问题的答案</p>
        </div>
        
        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <div key={index} className={styles.faqItem}>
              <button
                className={styles.faqQuestion}
                onClick={() => toggleFAQ(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span>{faq.question}</span>
                <span 
                  className={`${styles.faqIcon} ${openIndex === index ? styles.faqIconOpen : ''}`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
              
              <div
                id={`faq-answer-${index}`}
                className={`${styles.faqAnswer} ${openIndex === index ? styles.faqAnswerOpen : ''}`}
                aria-hidden={openIndex !== index}
              >
                <div className={styles.faqContent}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;