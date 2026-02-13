const Toast = ({ message, type = "success" }) => {
  return (
    <div className={`toast toast-${type}`}>
      <span>{message}</span>
    </div>
  );
};

export default Toast;
