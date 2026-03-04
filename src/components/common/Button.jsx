import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  href, 
  onClick,
  className = '',
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = 'right',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-[#4a2c14] text-white hover:bg-[#6b3d1f] focus-visible:ring-[#4a2c14] active:bg-[#2d1a0d]",
    secondary: "bg-[#2d5a3d] text-white hover:bg-[#3d7a52] focus-visible:ring-[#2d5a3d] active:bg-[#1a3a28]",
    outline: "border-2 border-[#4a2c14] text-[#4a2c14] hover:bg-[#4a2c14] hover:text-white focus-visible:ring-[#4a2c14]",
    ghost: "text-[#4a2c14] hover:bg-[#f5f0e8] focus-visible:ring-[#4a2c14]",
    gold: "bg-[#d4a84b] text-[#2d1a0d] hover:bg-[#b8860b] focus-visible:ring-[#d4a84b]",
    "outline-gold": "border-2 border-[#d4a84b] text-[#d4a84b] hover:bg-[#d4a84b] hover:text-[#2d1a0d] focus-visible:ring-[#d4a84b]",
    white: "bg-white text-[#4a2c14] hover:bg-gray-100 focus-visible:ring-white",
    "outline-white": "border-2 border-white text-white hover:bg-white hover:text-[#4a2c14] focus-visible:ring-white"
  };
  
  const sizes = {
    xs: "px-3 py-1.5 text-sm",
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const buttonStyles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {Icon && iconPosition === 'left' && <Icon className="w-5 h-5 mr-2" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="w-5 h-5 ml-2" />}
    </>
  );

  if (href) {
    return (
      <Link to={href} className={buttonStyles} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <motion.button
      className={buttonStyles}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      {...props}
    >
      {content}
    </motion.button>
  );
};

export default Button;
