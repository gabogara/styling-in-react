import styles from "./button.module.css";

const Button = ({ buttonText }) => {
  return <button className={styles.btnName}>{buttonText}</button>;
};

export default Button;
