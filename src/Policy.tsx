import React from "react";

const Policy: React.FC = () => {
  return (
    <div style={styles.page}>
      {/* Hero Section */}
      <div style={styles.heroSection}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Policy</h1>
          
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.contentWrapper}>
        <div style={styles.container}>
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>1. Introduction</h2>
            <p style={styles.paragraph}>
              Manifest Dreams ("Company", "we", "our", "us") is committed to
              protecting your Policy. This Policy Policy explains how we collect,
              use, store, and protect your personal information when you use our
              services.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>2. Information We Collect</h2>
            <p style={styles.paragraph}>
              We may collect personal and non-personal information including name,
              email address, contact details, and usage data when you interact with
              our platform.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>3. How We Use Information</h2>
            <p style={styles.paragraph}>We use the collected information for the following purposes:</p>
            <ul style={styles.list}>
              <li style={styles.listItem}>To provide and maintain our services</li>
              <li style={styles.listItem}>To improve user experience and platform performance</li>
              <li style={styles.listItem}>To communicate important updates and notifications</li>
              <li style={styles.listItem}>To ensure security and prevent fraudulent activity</li>
            </ul>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>4. Data Protection</h2>
            <p style={styles.paragraph}>
              We implement appropriate technical and organizational security measures
              to protect your personal data. However, no method of transmission over
              the internet is 100% secure.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>5. Data Sharing</h2>
            <p style={styles.paragraph}>
              We do not sell or rent your personal data. We may share information
              only with trusted third-party service providers or legal authorities
              when required by law.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>6. Cookies</h2>
            <p style={styles.paragraph}>
              Our platform may use cookies to enhance user experience, analyze
              traffic, and improve service functionality.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>7. Your Rights</h2>
            <ul style={styles.list}>
              <li style={styles.listItem}>Access your personal data</li>
              <li style={styles.listItem}>Request correction or deletion of your data</li>
              <li style={styles.listItem}>Withdraw consent for communications</li>
            </ul>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>8. Third-Party Links</h2>
            <p style={styles.paragraph}>
              Our services may contain links to external websites. We are not
              responsible for the Policy practices or content of such third-party
              sites.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>9. Changes to This Policy</h2>
            <p style={styles.paragraph}>
              We may update this Policy Policy from time to time. Continued use of
              our services after changes means you accept the updated policy.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>10. Contact</h2>
            <p style={styles.paragraph}>Policy@manifestdreams.com</p>
          </section>
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    width: "100%",
    margin: 0,
    padding: 0,
  },
  heroSection: {
    background: "linear-gradient(135deg, #5b21b6 0%, #6366f1 100%)",
    padding: "80px 20px",
    textAlign: "center",
    color: "#fff",
  } as React.CSSProperties,
  heroContent: {
    maxWidth: "800px",
    margin: "0 auto",
  } as React.CSSProperties,
  heroTitle: {
    fontSize: "56px",
    fontWeight: "800",
    margin: "0 0 16px 0",
    letterSpacing: "-1px",
    fontFamily: "'Segoe UI', 'Roboto', sans-serif",
  },
  heroSubtitle: {
    fontSize: "18px",
    fontWeight: "400",
    margin: 0,
    opacity: 0.95,
  },
  contentWrapper: {
    backgroundColor: "#fff",
    padding: "60px 20px",
  } as React.CSSProperties,
  container: {
    maxWidth: "900px",
    margin: "0 auto",
  } as React.CSSProperties,
  section: {
    marginBottom: "48px",
  },
  sectionTitle: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#2d3748",
    margin: "0 0 16px 0",
    fontFamily: "'Segoe UI', 'Roboto', sans-serif",
    borderLeft: "4px solid #6366f1",
    paddingLeft: "16px",
  },
  paragraph: {
    fontSize: "16px",
    lineHeight: "1.8",
    color: "#4a5568",
    margin: "0 0 16px 0",
    fontFamily: "'Segoe UI', 'Roboto', sans-serif",
  },
  list: {
    listStylePosition: "inside",
    margin: "16px 0",
    padding: 0,
  } as React.CSSProperties,
  listItem: {
    fontSize: "16px",
    lineHeight: "1.8",
    color: "#4a5568",
    margin: "8px 0",
    fontFamily: "'Segoe UI', 'Roboto', sans-serif",
  },
};

export default Policy;