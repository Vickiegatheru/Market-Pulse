const Card = ({ children, className = "" }) => {
  return (
    <div className={`bg-gray-800/50 backdrop-blur-md border border-gray-700/50 rounded-xl shadow-lg p-6 ${className}`}>
      {children}
    </div>
  );
};

export default Card;